// Tiếng Việt lớp 4 – ôn tập Luyện từ và câu cuối học kì 1.
// Lưu ý: đáp án theo kiến thức đúng, không theo bài làm tay trong phiếu (vd "vững vàng" là tính từ).
const wt = ['Danh từ.', 'Động từ.', 'Tính từ.'];
const def = ['Gọi tên người, vật, hiện tượng hoặc khái niệm.', 'Chỉ hoạt động hoặc trạng thái.', 'Chỉ đặc điểm hoặc tính chất.', 'Nối các từ ngữ trong một liên danh.'];
const s1 = '<i>“Hai mẹ con Lan ghé vào một hiệu sách gần trường mua vở.”</i>';
const s2 = '<i>“Dù con đường đến trường gập ghềnh và xa xôi, bạn nhỏ vẫn bước đi thật vững vàng.”</i>';
const R1 = [
{q:'<b>Danh từ</b> là từ:',o:def,a:0,e:'Danh từ gọi tên người, vật, hiện tượng hoặc khái niệm.'},
{q:'<b>Động từ</b> là từ:',o:def,a:1,e:'Động từ chỉ hoạt động hoặc trạng thái.'},
{q:'<b>Tính từ</b> là từ:',o:def,a:2,e:'Tính từ chỉ đặc điểm hoặc tính chất.'},
{q:'Từ <b>“chiếc chổi”</b> thuộc từ loại nào?',o:wt,a:0,e:'“Chiếc chổi” gọi tên đồ vật nên là danh từ.'},
{q:'Từ <b>“lau”</b> thuộc từ loại nào?',o:wt,a:1,e:'“Lau” chỉ hoạt động nên là động từ.'},
{q:'Từ <b>“sáng bóng”</b> thuộc từ loại nào?',o:wt,a:2,e:'“Sáng bóng” chỉ đặc điểm nên là tính từ.'},
{q:'Từ <b>“giá sách”</b> thuộc từ loại nào?',o:wt,a:0,e:'“Giá sách” gọi tên đồ vật nên là danh từ.'},
{q:'Từ <b>“gọn gàng”</b> thuộc từ loại nào?',o:wt,a:2,e:'“Gọn gàng” chỉ đặc điểm nên là tính từ.'},
{q:'Nhóm nào gồm <u>toàn động từ</u>?',o:['quét, lau, xếp','chiếc chổi, cửa sổ, giá sách','sạch sẽ, sáng bóng, gọn gàng','quét, cửa sổ, gọn gàng'],a:0,e:'Quét, lau, xếp đều chỉ hoạt động.'},
{q:'Chọn từ điền vào chỗ trống: “Nhóm em chuẩn bị ___ làm thiệp.”',o:['giấy màu','gấp','vuông vắn'],a:0,e:'Nhóm em chuẩn bị giấy màu (danh từ) làm thiệp.'},
{q:'Chọn từ điền vào chỗ trống: “An ___ đôi tờ giấy.”',o:['giấy màu','gấp','vuông vắn'],a:1,e:'An gấp (động từ) đôi tờ giấy.'},
{q:'Chọn từ điền vào chỗ trống: “Tấm thiệp có hình dáng ___.”',o:['giấy màu','gấp','vuông vắn'],a:2,e:'Tấm thiệp có hình dáng vuông vắn (tính từ).'},
{q:`${s1}<br>Hai <b>động từ</b> trong câu là:`,o:['ghé, mua','hiệu sách, vở','gần, trường','mẹ, con'],a:0,e:'“Ghé” và “mua” chỉ hoạt động.'},
{q:`${s1}<br>Từ nào là <b>tính từ</b>?`,o:['gần','trường','mua','vở'],a:0,e:'“Gần” chỉ đặc điểm (khoảng cách) nên là tính từ. “Trường” là danh từ.'},
{q:`${s1}<br>Từ nào là <b>danh từ</b>?`,o:['hiệu sách','ghé','mua','gần'],a:0,e:'“Hiệu sách” gọi tên sự vật nên là danh từ.'},
{q:`${s2}<br>Từ nào là <b>động từ</b>?`,o:['bước đi','gập ghềnh','xa xôi','vững vàng'],a:0,e:'“Bước đi” chỉ hoạt động. Gập ghềnh, xa xôi, vững vàng đều là tính từ.'},
{q:`${s2}<br>Từ <b>“vững vàng”</b> thuộc từ loại nào?`,o:wt,a:2,e:'“Vững vàng” chỉ đặc điểm của bước đi nên là tính từ.'},
{q:'“Đàn chim sẻ ríu rít <b>___</b> trên cành cây trước sân trường.” Động từ trong câu là:',o:['trò chuyện','chim sẻ','cành cây','sân trường'],a:0,e:'“Trò chuyện” chỉ hoạt động.'},
{q:'“Mấy bạn cá vàng tung tăng bơi lội, vui vẻ trò chuyện dưới làn nước trong xanh.” Các động từ là:',o:['bơi lội, trò chuyện','cá vàng, làn nước','vui vẻ, trong xanh','làn nước, trong xanh'],a:0,e:'“Bơi lội” và “trò chuyện” chỉ hoạt động.'},
{q:'“Em đang đọc một cuốn sách rất hay.” Từ nào là <b>tính từ</b>?',o:['hay','đọc','sách','em'],a:0,e:'“Hay” chỉ tính chất của cuốn sách. “Đọc” là động từ, “sách” là danh từ.'},
];

const dg = ['Đánh dấu lời nói trực tiếp của nhân vật.', 'Đánh dấu các ý trong một đoạn liệt kê.', 'Nối các từ ngữ trong một liên danh.'];
const R2 = [
{q:'Theo bài học, dấu gạch ngang có mấy công dụng?',o:['3','1','2','5'],a:0,e:'Ba công dụng: lời nói trực tiếp, các ý liệt kê, nối từ ngữ trong liên danh.'},
{q:'Đâu <u>không phải</u> công dụng của dấu gạch ngang?',o:['Kết thúc một câu hỏi.',...dg],a:0,e:'Kết thúc câu hỏi là việc của dấu chấm hỏi.'},
{q:'“Tuyến đường sắt Hà Nội – Thành phố Hồ Chí Minh chạy dọc theo chiều dài đất nước.” Dấu gạch ngang dùng để:',o:dg,a:2,e:'Nối hai địa danh Hà Nội và Thành phố Hồ Chí Minh thành một liên danh.'},
{q:'“Để học tốt môn Toán, em cần:<br>– Đọc kĩ đề bài.<br>– Xác định cái đã cho và cái cần tìm.<br>– Tính toán cẩn thận.”<br>Dấu gạch ngang dùng để:',o:dg,a:1,e:'Mỗi ý trên một dòng, đánh dấu bằng gạch ngang: đó là đoạn liệt kê.'},
{q:'“Tan học, Lan vui vẻ khoe với mẹ:<br>– Hôm nay con được cô giáo khen vì viết chữ rất tiến bộ mẹ ạ!”<br>Dấu gạch ngang dùng để:',o:dg,a:0,e:'Dấu gạch ngang mở đầu lời nói của Lan.'},
{q:'“Giải bóng đá giao hữu giữa hai trường Việt Mỹ – Phùng Hưng diễn ra rất sôi nổi.” Dấu gạch ngang có công dụng:',o:['Đánh dấu phần trích dẫn nguyên văn.','Nối các từ ngữ trong một liên danh.','Đánh dấu các ý trong một đoạn liệt kê.','Đánh dấu lời nói trực tiếp của nhân vật.'],a:1,e:'Nối tên hai trường Việt Mỹ và Phùng Hưng.'},
{q:'“Bà hỏi em:<br>☐ Cháu có muốn cùng bà làm bánh không?”<br>Ô trống cần điền dấu gì?',o:['Dấu gạch ngang (–)','Dấu chấm (.)','Dấu phẩy (,)','Dấu chấm than (!)'],a:0,e:'Đầu lời nói trực tiếp của nhân vật dùng dấu gạch ngang.'},
{q:'“Tàu chạy trên tuyến đường sắt Hà Nội ☐ Hải Phòng.” Ô trống cần điền dấu gì?',o:['Dấu gạch ngang (–)','Dấu phẩy (,)','Dấu hai chấm (:)','Dấu chấm hỏi (?)'],a:0,e:'Nối hai địa danh trong liên danh: Hà Nội – Hải Phòng.'},
{q:'“Em cần chuẩn bị hai thứ để gieo hạt:<br>– Một chậu đất nhỏ.<br>– Một ít hạt giống.”<br>Dấu gạch ngang ở đây dùng để:',o:dg,a:1,e:'Mỗi thứ cần chuẩn bị là một ý liệt kê.'},
{q:'Khi viết một đoạn liệt kê, mỗi ý viết trên một dòng và đánh dấu bằng:',o:['Dấu gạch ngang.','Dấu chấm than.','Dấu ngoặc kép.','Dấu chấm hỏi.'],a:0,e:'Vd: – Nhặt giấy vụn. – Lau bảng. – Xếp bàn ghế ngay ngắn.'},
];

const R3 = [
{q:'Nhân hóa làm cho sự vật:',o:['Trở nên gần gũi, sinh động.','Trở nên to lớn hơn.','Trở nên khó hiểu hơn.','Biến mất khỏi câu văn.'],a:0,e:'Nhân hóa làm cho sự vật trở nên gần gũi, sinh động.'},
{q:'Cách nào <u>không phải</u> là cách nhân hóa?',o:['Đặt dấu gạch ngang trước tên sự vật.','Gọi sự vật bằng từ dùng để gọi người.','Tả sự vật bằng từ chỉ hoạt động, đặc điểm của người.','Trò chuyện với sự vật như với người.'],a:0,e:'Ba cách nhân hóa: gọi như người, tả như người, trò chuyện như với người.'},
{q:'Câu nào có hình ảnh nhân hóa?',o:['Ngọn đèn thức cùng em suốt buổi tối.','Ngọn đèn tỏa ánh sáng vàng trên bàn học.','Ngọn đèn đặt ở góc bàn học.','Ngọn đèn có chụp màu xanh.'],a:0,e:'“Thức” là hoạt động của người, được dùng để tả ngọn đèn.'},
{q:'“Ngọn đèn <b>thức</b> cùng em suốt buổi tối.” Từ <b>“thức”</b> cho biết điều gì?',o:['Ngọn đèn được tả bằng hoạt động của người.','Ngọn đèn được gọi như gọi người.','Câu có dấu gạch ngang.','Ngọn đèn là danh từ chỉ người.'],a:0,e:'“Thức” là hoạt động của người → ngọn đèn được nhân hóa.'},
{q:'Viết lại “Đồng hồ reo vang mỗi sáng.” theo cách <b>gọi sự vật như gọi người</b>:',o:['Bác đồng hồ reo vang mỗi sáng.','Chiếc đồng hồ reo vang mỗi sáng.','Đồng hồ reo rất to mỗi sáng.','Đồng hồ treo trên tường.'],a:0,e:'“Bác” là từ dùng để gọi người.'},
{q:'Viết lại “Sóng vỗ vào bờ.” bằng <b>từ chỉ hoạt động của người</b>:',o:['Sóng nô đùa với bờ cát.','Sóng vỗ vào bờ rất mạnh.','Sóng biển màu xanh.','Bờ biển có nhiều sóng.'],a:0,e:'“Nô đùa” là hoạt động của người.'},
{q:'“Đàn chim sẻ ríu rít trò chuyện trên cành cây.” Từ nào dùng để nhân hóa chim sẻ?',o:['trò chuyện','ríu rít','cành cây','đàn'],a:0,e:'“Trò chuyện” là hoạt động của người.'},
{q:'“Mấy <b>bạn</b> cá vàng tung tăng bơi lội.” Từ <b>“bạn”</b> nhân hóa cá vàng theo cách nào?',o:['Gọi sự vật bằng từ dùng để gọi người.','Tả sự vật bằng từ chỉ hoạt động của người.','Trò chuyện với sự vật như với người.','Không phải nhân hóa.'],a:0,e:'“Bạn” là từ dùng để gọi người.'},
{q:'“Anh bọ ngựa đang múa võ trên tán lá.” Những từ ngữ nào dùng để nhân hóa?',o:['anh, múa võ','tán lá','bọ ngựa, tán lá','đang, trên'],a:0,e:'“Anh” gọi như gọi người, “múa võ” là hoạt động của người.'},
{q:'Câu nào nhân hóa <b>cây cối</b>?',o:['Chị cây táo đang ngủ say.','Cây táo có rất nhiều quả.','Cây táo cao hai mét.','Lá cây táo màu xanh.'],a:0,e:'“Chị” gọi như người, “ngủ say” là hoạt động của người.'},
{q:'Câu nào <u>không có</u> nhân hóa?',o:['Con khỉ leo lên cây hái quả.','Chú khỉ vui vẻ vẫy tay chào em.','Bác gấu ngồi đọc báo.','Cô mèo đang soi gương chải tóc.'],a:0,e:'Khỉ leo cây hái quả là hoạt động bình thường của con khỉ.'},
];

const ds = (q, ok, e) => ({ q: `Đúng hay sai: <b>${q}</b>`, o: ['Đúng', 'Sai'], a: ok ? 0 : 1, e });
const R4 = [
ds('Động từ là từ chỉ đặc điểm hoặc tính chất.',false,'Sai. Động từ chỉ hoạt động hoặc trạng thái. Từ chỉ đặc điểm là tính từ.'),
ds('“Sạch sẽ” là tính từ.',true,'Đúng. “Sạch sẽ” chỉ đặc điểm.'),
ds('“Cửa sổ” là động từ.',false,'Sai. “Cửa sổ” gọi tên đồ vật nên là danh từ.'),
ds('Trong câu “Bạn nhỏ bước đi thật vững vàng”, “vững vàng” là động từ.',false,'Sai. “Vững vàng” chỉ đặc điểm nên là tính từ.'),
ds('Trong câu “Hai mẹ con Lan ghé vào hiệu sách”, “ghé” là động từ.',true,'Đúng. “Ghé” chỉ hoạt động.'),
ds('Dấu gạch ngang có thể đánh dấu lời nói trực tiếp của nhân vật.',true,'Đúng. Đó là một trong ba công dụng của dấu gạch ngang.'),
ds('Trong “đường sắt Hà Nội – Hải Phòng”, dấu gạch ngang đánh dấu các ý liệt kê.',false,'Sai. Ở đây dấu gạch ngang nối các từ ngữ trong một liên danh.'),
ds('Trò chuyện với sự vật như với người là một cách nhân hóa.',true,'Đúng. Đó là một trong ba cách nhân hóa.'),
ds('Câu “Ngọn đèn tỏa ánh sáng vàng trên bàn học.” có hình ảnh nhân hóa.',false,'Sai. “Tỏa ánh sáng” là hoạt động bình thường của ngọn đèn.'),
ds('Câu “Anh đồng hồ reo vang mỗi sáng.” có hình ảnh nhân hóa.',true,'Đúng. “Anh” là từ dùng để gọi người.'),
];

export const TV = [
  [R1, 'Vòng 1 · Danh từ, động từ, tính từ'],
  [R2, 'Vòng 2 · Dấu gạch ngang'],
  [R3, 'Vòng 3 · Nhân hóa'],
  [R4, 'Vòng 4 · Đúng hay sai?'],
];
