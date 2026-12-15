import { DurableObject } from 'cloudflare:workers';
import { buildQuestions, SUBJECTS, SUBJECT_META } from './questions.js';

export default {
  async fetch(req, env) {
    const path = new URL(req.url).pathname;
    if (path === '/api/rooms') return Response.json(await lobby(env).list());
    const m = path.match(/^\/ws\/([A-Z0-9]{4,8})$/);
    if (!m) return new Response('Not found', { status: 404 }); // trang tĩnh do assets phục vụ
    if (req.headers.get('Upgrade') !== 'websocket') return new Response('Expected websocket', { status: 426 });
    return env.ROOM.get(env.ROOM.idFromName(m[1])).fetch(req);
  },
};

const MAX_PLAYERS = 60;
const ROOM_TTL = 3 * 3600e3;
const NEXT_DELAY = 8000; // phòng tự chơi: xem đáp án 8 giây rồi sang câu mới
const MIN_READY = 2;
const READY_DELAY = 10000; // tất cả sẵn sàng thì đếm ngược 10 giây: bạn vào muộn vẫn kịp bấm sẵn sàng
const lobby = (env) => env.LOBBY.get(env.LOBBY.idFromName('all'));

// Sổ đăng ký các phòng đang mở, để trang chủ hiện danh sách. Lưu vào storage của DO nên không mất khi DO ngủ.
export class Lobby extends DurableObject {
  async set(code, info) {
    if (info) await this.ctx.storage.put(code, info);
    else await this.ctx.storage.delete(code);
  }
  async list() {
    const now = Date.now(), out = [];
    for (const [k, v] of await this.ctx.storage.list()) {
      if (now - v.at > ROOM_TTL) this.ctx.storage.delete(k); // phòng chết bất thường, không kịp báo đóng
      else out.push(v);
    }
    return out.sort((a, b) => b.at - a.at);
  }
}

// Mỗi phòng = 1 Durable Object. State để trong RAM: DO sống chừng nào còn người kết nối.
// ponytail: mọi người thoát hết thì phòng mất; cần lưu lịch sử thì ghi kết quả vào this.ctx.storage.sql lúc 'end'.
export class Room extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.socks = new Map(); // ws -> {host:true} | {id}
    this.players = new Map(); // id -> {id,name,s,star,ans,gain,ok}
    this.hostKey = null; // phòng thầy cô điều khiển
    this.auto = false; // phòng học sinh tự tạo: chủ phòng chọn luật, mọi người sẵn sàng là bắt đầu, tự chuyển câu
    this.cfg = { subject: 'tin', rounds: [true, true, true], shuffle: true, time: 20 };
    this.phase = 'lobby';
    this.qs = [];
    this.qi = -1;
    this.time = 20;
    this.deadline = 0;
    this.timer = null;
  }

  async fetch(req) {
    this.code ??= new URL(req.url).pathname.split('/').pop();
    const [client, ws] = Object.values(new WebSocketPair());
    ws.accept();
    ws.addEventListener('message', (e) => this.onMsg(ws, e.data));
    const bye = () => {
      this.socks.delete(ws);
      this.broadcast();
    };
    ws.addEventListener('close', bye);
    ws.addEventListener('error', bye);
    return new Response(null, { status: 101, webSocket: client });
  }

  onMsg(ws, raw) {
    let m;
    try { m = JSON.parse(raw); } catch { return; }
    if (m.t === 'join') return this.join(ws, m);
    const me = this.socks.get(ws);
    if (!me) return;
    const boss = me.host || (this.auto && me.id === this.ownerId());
    if (m.t === 'cfg' && boss && this.phase === 'lobby') return this.setCfg(m);
    if (m.t === 'again' && this.phase === 'end' && (me.host || this.auto)) return this.toLobby();
    if (me.id) {
      if (m.t === 'ans' && this.phase === 'q') this.answer(me.id, m);
      else if (m.t === 'ready' && this.auto && this.phase === 'lobby') {
        this.players.get(me.id).ready = !!m.v;
        this.broadcast();
      }
      return;
    }
    // chỉ thầy cô (host) tới được đây
    if (m.t === 'start' && this.phase === 'lobby') this.start();
    else if (m.t === 'reveal' && this.phase === 'q') this.reveal();
    else if (m.t === 'next' && this.phase === 'reveal') this.next();
    else if (m.t === 'end' && (this.phase === 'q' || this.phase === 'reveal')) this.finish();
  }

  setCfg(m) {
    const subject = Object.hasOwn(SUBJECTS, m.subject) ? m.subject : this.cfg.subject;
    const n = SUBJECTS[subject].rounds.length;
    const rounds = subject !== this.cfg.subject ? Array(n).fill(true) // đổi môn: chọn sẵn tất cả các vòng
      : Array.isArray(m.rounds) ? Array.from({ length: n }, (_, i) => !!m.rounds[i]) : this.cfg.rounds;
    let time = [0, 15, 20, 30].includes(m.time) ? m.time : 20;
    if (this.auto && !time) time = 20; // không ai bấm "hiện đáp án" nên phòng tự chơi phải có giờ
    if (rounds.some(Boolean)) this.cfg = { subject, rounds, shuffle: !!m.shuffle, time };
    for (const p of this.players.values()) p.ready = false; // đổi luật thì mọi người xác nhận lại
    this.broadcast();
  }

  ownerId() {
    const online = this.onlineIds();
    for (const id of this.players.keys()) if (online.has(id)) return id; // chủ phòng thoát thì bạn vào sớm nhất tiếp quản
  }

  // Gọi mỗi lần state đổi. Tất cả sẵn sàng -> bắt đầu đếm ngược; có bạn mới vào (chưa sẵn sàng),
  // bạn nào huỷ, hoặc chủ phòng đổi luật -> dừng đếm, chờ mọi người sẵn sàng lại rồi đếm lại từ đầu.
  checkReady() {
    if (!this.auto || this.phase !== 'lobby') return void (this.readyAt = 0);
    const online = this.onlineIds();
    const ps = [...this.players.values()].filter((p) => online.has(p.id));
    const all = ps.length >= MIN_READY && ps.every((p) => p.ready);
    if (all && !this.readyAt) {
      this.readyAt = Date.now() + READY_DELAY;
      this.timer = setTimeout(() => { this.readyAt = 0; this.start(); }, READY_DELAY);
    } else if (!all && this.readyAt) {
      clearTimeout(this.timer);
      this.readyAt = 0;
    }
  }

  start() {
    this.qs = buildQuestions(this.cfg.subject, this.cfg.rounds, this.cfg.shuffle);
    if (!this.qs.length) return;
    this.time = this.cfg.time;
    for (const p of this.players.values()) Object.assign(p, { s: 0, t: 0, star: true, ready: false });
    this.qi = 0;
    this.ask();
  }

  next() {
    if (this.phase !== 'reveal') return;
    if (++this.qi >= this.qs.length) this.finish();
    else this.ask();
  }

  toLobby() {
    clearTimeout(this.timer);
    this.phase = 'lobby';
    for (const p of this.players.values()) p.ready = false;
    this.broadcast();
  }

  join(ws, m) {
    if (m.host) {
      const key = String(m.key || '');
      if (!key || (this.hostKey && this.hostKey !== key)) return this.send(ws, { t: 'err', msg: 'Phòng này đã có giáo viên khác.' });
      this.hostKey = key;
      this.title = String(m.title || '').trim().slice(0, 30);
      this.socks.set(ws, { host: true });
    } else {
      const id = String(m.id || '').slice(0, 64);
      const name = String(m.name || '').trim().slice(0, 22);
      if (!id || !name) return this.send(ws, { t: 'err', msg: 'Thiếu tên.' });
      if (!this.hostKey && !this.auto) {
        if (!m.create) return this.send(ws, { t: 'err', msg: 'Không tìm thấy phòng. Kiểm tra lại mã phòng nhé!' });
        this.auto = true;
        this.title = String(m.title || '').trim().slice(0, 30) || `Phòng của ${name}`;
      }
      const p = this.players.get(id);
      if (p) p.name = name; // vào lại: giữ nguyên điểm
      else {
        if (this.players.size >= MAX_PLAYERS) return this.send(ws, { t: 'err', msg: 'Phòng đã đầy.' });
        this.players.set(id, { id, name, s: 0, t: 0, star: true, ready: false, ans: null, gain: null, ok: false });
      }
      this.socks.set(ws, { id });
    }
    this.broadcast();
  }

  ask() {
    this.phase = 'q';
    for (const p of this.players.values()) Object.assign(p, { ans: null, gain: null, ok: false, ms: null });
    clearTimeout(this.timer);
    this.startAt = Date.now();
    this.deadline = this.time ? Date.now() + this.time * 1000 : 0;
    if (this.time) this.timer = setTimeout(() => this.reveal(), this.time * 1000 + 300);
    this.broadcast();
  }

  answer(id, m) {
    const p = this.players.get(id);
    const q = this.qs[this.qi];
    const i = Number(m.i);
    if (!p || p.ans || !Number.isInteger(i) || i < 0 || i >= q.o.length) return;
    p.ans = { i, star: !!m.star && p.star, at: Date.now() };
    const online = this.onlineIds();
    const all = [...this.players.values()].filter((x) => online.has(x.id));
    if (all.every((x) => x.ans)) this.reveal();
    else this.broadcast();
  }

  reveal() {
    if (this.phase !== 'q') return;
    clearTimeout(this.timer);
    const q = this.qs[this.qi];
    for (const p of this.players.values()) {
      const a = p.ans;
      p.ok = !!a && a.i === q.a;
      if (a?.star) p.star = false;
      p.ms = a ? a.at - this.startAt : null;
      if (p.ok) {
        // Đúng: 50 điểm gốc + tối đa 100 điểm tốc độ (giảm dần theo thời gian). Không giới hạn giờ thì tính theo mốc 30 giây.
        const limit = (this.time || 30) * 1000;
        p.gain = Math.round(50 + 100 * Math.max(0, 1 - p.ms / limit)) * (a.star ? 2 : 1);
        p.t += p.ms; // tổng thời gian các câu đúng: dùng để phân hạng khi bằng điểm
      } else p.gain = a?.star ? -Math.min(50, p.s) : 0;
      p.s += p.gain;
    }
    this.phase = 'reveal';
    if (this.auto) this.timer = setTimeout(() => this.next(), NEXT_DELAY);
    this.broadcast();
  }

  finish() {
    clearTimeout(this.timer);
    this.phase = 'end';
    this.broadcast();
  }

  onlineIds() {
    return new Set([...this.socks.values()].map((s) => s.id).filter(Boolean));
  }

  view(sock) {
    const online = this.onlineIds();
    const owner = this.auto && this.ownerId();
    const players = [...this.players.values()]
      .map((p) => ({ name: p.name, s: p.s, t: p.t, gain: p.gain, on: online.has(p.id), done: !!p.ans, ready: p.ready, own: p.id === owner }))
      .sort((a, b) => b.s - a.s || a.t - b.t);
    const v = { t: 'state', phase: this.phase, n: this.qi + 1, total: this.qs.length, players, auto: this.auto, cfg: this.cfg, minReady: MIN_READY };
    if (this.phase === 'lobby') v.meta = SUBJECT_META;
    if (this.phase === 'reveal' && this.auto) v.nextIn = NEXT_DELAY;
    if (this.readyAt) v.startIn = Math.max(0, this.readyAt - Date.now());
    const q = this.qs[this.qi];
    if (q && (this.phase === 'q' || this.phase === 'reveal')) {
      v.q = { r: q.r, q: q.q, o: q.o, time: this.time, left: this.deadline ? Math.max(0, this.deadline - Date.now()) : 0 };
      if (this.phase === 'reveal') Object.assign(v.q, { a: q.a, e: q.e });
    }
    const p = sock.id && this.players.get(sock.id);
    if (p) {
      v.me = {
        name: p.name, s: p.s, star: p.star, gain: p.gain, ok: p.ok, ms: p.ms, ready: p.ready, owner: p.id === owner,
        ans: p.ans && { i: p.ans.i, star: p.ans.star },
        rank: 1 + players.filter((x) => x.s > p.s || (x.s === p.s && x.t < p.t)).length,
      };
    }
    return v;
  }

  send(ws, msg) {
    try { ws.send(JSON.stringify(msg)); } catch {}
  }

  broadcast() {
    this.checkReady();
    for (const [ws, sock] of this.socks) this.send(ws, this.view(sock));
    this.sync();
  }

  // Báo cho Lobby khi thông tin hiện ở trang chủ thay đổi (không phải mỗi lần có người trả lời).
  sync() {
    const open = (this.hostKey || this.auto) && this.socks.size && this.phase !== 'end';
    const ready = [...this.players.values()].filter((p) => p.ready).length;
    const info = open ? { code: this.code, title: this.title, phase: this.phase, n: this.qi + 1, total: this.qs.length, players: this.players.size, auto: this.auto, ready, starting: !!this.readyAt, subject: SUBJECTS[this.cfg.subject].name } : null;
    const key = JSON.stringify(info);
    if (key === this.synced) return;
    this.synced = key;
    const stub = lobby(this.env);
    // xếp hàng để lệnh "đóng phòng" không chạy trước lệnh "mở phòng"
    this.syncing = (this.syncing || Promise.resolve()).then(() => stub.set(this.code, info && { ...info, at: Date.now() })).catch(() => {});
  }
}
