import { LSDL } from './lsdl.js';
import { TV } from './tv.js';

// Đáp án chỉ nằm trên server: học sinh không mở DevTools xem trước được.
const R1=[
{q:'Việc làm nào dưới đây là sử dụng máy tính đúng cách?',o:['Đặt máy tính ở nơi thoáng mát, khô ráo, sạch sẽ.','Để cặp sách hoặc đồ vật khác lên trên bàn phím.','Dùng bút bi viết lên màn hình điện thoại thông minh.','Truy cập tùy tiện vào bất kì trang nào trên Internet.'],a:0,e:'Máy tính cần nơi thoáng mát, khô ráo, sạch sẽ để bền và an toàn.'},
{q:'Các kí tự <span class="kbd">z x c v b n m , . /</span> thuộc hàng phím nào?',o:['Hàng phím trên.','Hàng phím dưới.','Hàng phím chứa dấu cách.','Hàng phím cơ sở.'],a:1,e:'Hàng phím dưới nằm ngay trên hàng có phím cách.'},
{q:'Muốn tìm được thông tin mong muốn, từ khóa nên là:',o:['Các từ khóa liên quan đến thông tin cần tìm.','Các từ khóa liên quan đến trang web.','Địa chỉ của trang web.','Bản quyền.'],a:0,e:'Từ khóa càng sát với điều em muốn tìm thì kết quả càng đúng.'},
{q:'Chuẩn bị gõ bàn phím, 10 ngón tay đặt ở những phím xuất phát nào?',o:['A S D F và J K L ;','A S D F E R U','J K L ; , X Q','A S D F G H'],a:0,e:'Đây là hàng phím cơ sở. Phím F và J có gờ nổi để ngón trỏ tìm vị trí.'},
{q:'Trong nhóm lệnh Font, các nút lệnh <span class="biu"><b>B</b><b>I</b><b>U</b></span> dùng để:',o:['In đậm, in nghiêng, gạch chân văn bản.','In đậm, đổi màu, chỉnh font văn bản.','In đậm, đổi màu, gạch chân văn bản.','In đậm, in nghiêng, đổi màu văn bản.'],a:0,e:'B là Bold (đậm), I là Italic (nghiêng), U là Underline (gạch chân).'},
{q:'Sau khi gõ xong một phím trên hàng phím số, em đặt ngón tay:',o:['Giữ nguyên ngón tay trên hàng phím số.','Di chuyển ngón tay về hàng phím trên.','Di chuyển ngón tay về vị trí xuất phát.','Thả tay xuống.'],a:2,e:'Gõ xong phím nào cũng đưa ngón tay về hàng phím cơ sở.'},
{q:'Sắp xếp các bước tìm kiếm thông tin trên Internet cho đúng thứ tự:<ol><li>Gõ từ khóa vào ô tìm kiếm rồi nhấn Enter.</li><li>Xác định từ khóa cần tìm kiếm.</li><li>Nháy chuột vào một kết quả để xem chi tiết.</li><li>Mở trình duyệt, gõ địa chỉ máy tìm kiếm.</li></ol>',o:['(1) → (2) → (3) → (4)','(2) → (4) → (1) → (3)','(4) → (2) → (3) → (1)','(2) → (1) → (4) → (3)'],a:1,e:'Nghĩ từ khóa trước, mở máy tìm kiếm, gõ từ khóa, rồi mới chọn kết quả.'},
{q:'Lợi ích của việc gõ bàn phím đúng cách là gì?',o:['Tăng khả năng bị các bệnh về mắt.','Giảm hiệu quả thực hiện công việc.','Hạn chế gây đau, mỏi ngón tay, cổ tay...','Gây hỏng thiết bị.'],a:2,e:'Gõ đúng cách giúp tay đỡ mỏi và gõ được lâu hơn.'},
{q:'Đâu <u>KHÔNG</u> phải là phần cứng máy tính?',o:['Bàn phím.','Windows 10.','Thân máy.','Màn hình.'],a:1,e:'Windows 10 là phần mềm (hệ điều hành), không cầm nắm được.'},
{q:'Phần mềm miễn phí là:',o:['Phần mềm người dùng có thể sử dụng mà không phải trả phí.','Phần mềm người dùng phải trả phí khi sử dụng.','Ai cũng dùng, sao chép được nhưng phải xin phép tác giả.','Người dùng không được tự ý sao chép, phổ biến.'],a:0,e:'Miễn phí nghĩa là dùng mà không mất tiền.'},
{q:'Tại sao em chỉ nên thao tác với tệp và thư mục do mình tự tạo ra?',o:['Vì các thư mục khác không thể mở được.','Vì có thể gây mất thông tin, lỗi chương trình hoặc đảo lộn trật tự lưu trữ.','Vì thư mục do em tạo ra không bao giờ bị xóa.','Vì chỉ được tạo thư mục mới chứ không được đổi tên.'],a:1,e:'Đụng vào tệp của người khác hay của hệ thống có thể làm hỏng dữ liệu.'},
{q:'Điểm khác nhau cơ bản giữa sao chép và di chuyển một thư mục:',o:['Sao chép làm mất thư mục ở vị trí cũ; di chuyển giữ lại ở cả hai.','Sao chép chỉ cho tệp; di chuyển chỉ cho thư mục.','Sao chép giữ ở cả chỗ cũ và chỗ mới; di chuyển thì chỗ cũ không còn.','Sao chép chỉ cho thư mục; di chuyển chỉ cho tệp.'],a:2,e:'Sao chép tạo thêm một bản; di chuyển là chuyển nhà.'},
{q:'Phát biểu nào đúng về quyền sử dụng phần mềm <i>Microsoft PowerPoint</i>?',o:['Là phần mềm miễn phí hoàn toàn cho mọi máy tính.','Là phần mềm không có tác giả.','Là phần mềm dùng để luyện tập gõ bàn phím.','Là phần mềm không miễn phí, cần mua quyền sử dụng của Microsoft.'],a:3,e:'PowerPoint là phần mềm có bản quyền của công ty Microsoft.'},
{q:'Trang web tin tức như hình dưới có các loại thông tin chính nào?<div class="web"><div><div class="ph"></div>Quốc hội thông qua chính sách phát triển du lịch...</div><div><div class="ph s"></div>Lịch Tết... <div class="ph s" style="margin-top:4px"></div>Vinh danh...</div></div>',o:['Văn bản, hình ảnh.','Video, âm thanh.','Văn bản, âm thanh.','Video, hình ảnh.'],a:0,e:'Trên trang có chữ (văn bản) và ảnh minh họa (hình ảnh).'},
{q:'Lệnh nào dùng để đổi tên thư mục?',o:['New Folder.','Open.','Rename.','Delete.'],a:2,e:'Rename nghĩa là đặt lại tên.'},
{q:'Đặc điểm nhận biết thông tin dạng âm thanh trên trang web là:',o:['Có thể đọc được.','Có thể nghe được.','Có thể quan sát được.','Gồm cả hình ảnh, âm thanh và chữ.'],a:1,e:'Âm thanh thì dùng tai để nghe.'},
{q:'Để sao chép tệp, thư mục, em chọn rồi bấm tổ hợp phím:',o:['Ctrl + X','Ctrl + V','Ctrl + C','Shift + C'],a:2,e:'Ctrl + C là sao chép (Copy), Ctrl + V là dán, Ctrl + X là cắt.'},
{q:'Để có câu <b>“Cần cù bù siêng năng”</b> theo kiểu gõ Telex, ta gõ:',o:['Caanf cuf buf sieeng nawng','Caans cuf buf sieeng nawng','Ca6n2 cu2 bu2 sie6ng na7ng','Caanr cur bur sieeng nawng'],a:0,e:'aa = â, f = dấu huyền, ee = ê, aw = ă.'},
{q:'Tìm các điểm tham quan ở Đà Nẵng bằng google.com, em nhập từ khóa:',o:['Điểm tham quan.','Đà Nẵng.','Du lịch.','Các điểm tham quan ở Đà Nẵng.'],a:3,e:'Từ khóa đầy đủ cả “điểm tham quan” lẫn “Đà Nẵng” cho kết quả đúng nhất.'},
{q:'Gõ bàn phím đúng cách giúp em tiết kiệm thời gian và công sức vì:',o:['Em gõ nhanh và chính xác hơn.','Máy tính tự động gõ thay cho em.','Em chỉ cần dùng một ngón tay để gõ.','Bàn phím tự động sửa mọi chữ sai.'],a:0,e:'Mười ngón đúng vị trí thì gõ vừa nhanh vừa ít sai.'}];
const tel=(c,a,o)=>({q:`Kiểu gõ Telex: muốn có chữ <span class="kbd">${c}</span> ta gõ?`,o,a,e:`Gõ ${o[a]} được chữ ${c}.`});
const ton=(d,k,o)=>({q:`Kiểu gõ Telex: muốn có <b>${d}</b> ta gõ phím nào?`,o,a:o.indexOf(k),e:'Telex: s = sắc, f = huyền, r = hỏi, x = ngã, j = nặng.'});
const R2=[tel('â',0,['aa','aw','ee','dd']),tel('đ',2,['d','dw','dd','ddd']),tel('ơ',1,['oo','ow','uw','aw']),tel('ư',3,['uu','ww','ow','uw']),tel('ă',1,['aa','aw','ew','ow']),
ton('dấu sắc','s',['f','s','j','x']),ton('dấu huyền','f',['r','x','f','s']),ton('dấu hỏi','r',['r','j','f','x']),ton('dấu ngã','x',['s','r','j','x']),ton('dấu nặng','j',['j','x','s','r'])];
const hw=(n,isHw)=>({q:`<b>${n}</b> là phần cứng hay phần mềm?`,o:['Phần cứng','Phần mềm'],a:isHw?0:1,e:isHw?`${n} cầm nắm được, nên là phần cứng.`:`${n} chạy bên trong máy tính, không cầm nắm được, nên là phần mềm.`});
const R3=[hw('Bàn phím',1),hw('Phần mềm vẽ Paint',0),hw('Màn hình',1),hw('Phần mềm trình chiếu PowerPoint',0),hw('Con chuột',1),hw('Phần mềm luyện gõ bàn phím',0)];

export const SUBJECTS = {
  tin: { name: 'Tin học', rounds: [[R1,'Vòng 1 · Khởi động'],[R2,'Vòng 2 · Siêu tốc Telex'],[R3,'Vòng 3 · Ai là phần cứng?']] },
  lsdl: { name: 'Lịch sử và Địa lí', rounds: LSDL },
  tv: { name: 'Tiếng Việt', rounds: TV },
};
// gửi xuống phòng chờ để vẽ lựa chọn môn/vòng (không có câu hỏi, không có đáp án)
export const SUBJECT_META = Object.entries(SUBJECTS).map(([id, s]) => ({ id, name: s.name, rounds: s.rounds.map(([qs, label]) => ({ label, n: qs.length })) }));

const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
// Trộn vị trí đáp án để học sinh không đoán "toàn chọn A". Câu 2 lựa chọn (Đúng/Sai, Phần cứng/Phần mềm) giữ nguyên.
const mixOptions=x=>{if(x.o.length<3)return x;const idx=shuffle(x.o.map((_,i)=>i));return{...x,o:idx.map(i=>x.o[i]),a:idx.indexOf(x.a)}};

export function buildQuestions(subject,on,shuf){
  return SUBJECTS[subject].rounds.flatMap(([arr,r],k)=>on[k]?(shuf?shuffle(arr):arr).map(x=>({...mixOptions(x),r})):[]);
}
