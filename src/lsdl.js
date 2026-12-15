// Lịch sử và Địa lí lớp 4 – ôn tập cuối học kì 1 (bài 4–9 và bài 12).
const R1 = [
{q:'Vùng Trung du và miền núi phía Bắc, phía bắc giáp với nước nào?',o:['Trung Quốc và Lào.','Lào và Cam-pu-chia.','Cam-pu-chia và Thái Lan.','Không giáp nước nào.'],a:0,e:'Phía bắc của vùng giáp Trung Quốc và Lào.'},
{q:'Điểm đặc biệt nào <u>chỉ có</u> ở vùng Trung du và miền núi phía Bắc?',o:['Là vùng duy nhất không giáp biển.','Là vùng đông dân nhất cả nước.','Là vùng trồng lúa lớn nhất.','Là vùng có nhiều đảo nhất.'],a:0,e:'Đây là vùng duy nhất của nước ta không giáp biển.'},
{q:'Địa hình của vùng Trung du và miền núi phía Bắc chủ yếu là:',o:['Đồng bằng.','Đồi núi.','Bãi cát ven biển.','Đầm lầy.'],a:1,e:'Địa hình của vùng chủ yếu là đồi núi.'},
{q:'Dãy núi cao và đồ sộ nhất nước ta là:',o:['Dãy Trường Sơn.','Dãy Hoàng Liên Sơn.','Dãy Bạch Mã.','Dãy Tam Đảo.'],a:1,e:'Hoàng Liên Sơn là dãy núi cao và đồ sộ nhất nước ta.'},
{q:'Đỉnh Phan-xi-păng, đỉnh núi cao nhất nước ta, cao bao nhiêu mét?',o:['3 147 m','2 147 m','1 147 m','4 147 m'],a:0,e:'Phan-xi-păng cao 3 147 m, nằm trên dãy Hoàng Liên Sơn.'},
{q:'Mùa đông ở vùng Trung du và miền núi phía Bắc có đặc điểm gì?',o:['Ấm áp, nhiều nắng.','Lạnh nhất cả nước, đôi khi có tuyết rơi.','Nóng và khô hạn.','Không có mùa đông.'],a:1,e:'Vùng có mùa đông lạnh nhất cả nước, đôi khi có tuyết rơi.'},
{q:'Sông ở vùng Trung du và miền núi phía Bắc có nhiều thác ghềnh, thuận lợi để:',o:['Phát triển thủy điện.','Làm muối.','Nuôi tôm nước mặn.','Tắm biển.'],a:0,e:'Sông nhiều thác ghềnh nên có khả năng phát triển thủy điện.'},
{q:'Khoáng sản chính của vùng Trung du và miền núi phía Bắc là:',o:['Dầu mỏ, khí đốt.','Sắt, a-pa-tít, đá vôi.','Vàng, kim cương.','Muối, cát trắng.'],a:1,e:'Vùng có khoáng sản phong phú bậc nhất nước ta: sắt, a-pa-tít, đá vôi,…'},
{q:'Việc làm nào giúp phòng chống cháy rừng?',o:['Đốt nương làm rẫy bất cứ lúc nào.','Vứt tàn thuốc lá trong rừng.','Phát hiện cháy rừng thì báo ngay cho cơ quan chức năng.','Đốt lửa trại xong rồi bỏ đi.'],a:2,e:'Thấy cháy rừng phải báo ngay để kịp thời xử lí.'},
{q:'Dân cư ở vùng Trung du và miền núi phía Bắc có đặc điểm gì?',o:['Đông đúc, phân bố đều.','Thưa thớt, phân bố không đồng đều.','Chỉ có người Kinh sinh sống.','Sống tập trung ở ven biển.'],a:1,e:'Dân cư thưa thớt và phân bố không đồng đều. Có nhiều dân tộc cùng sinh sống.'},
{q:'Người dân miền núi làm ruộng bậc thang để:',o:['Trồng lúa nước trên đất dốc.','Nuôi cá.','Làm đường đi lên núi.','Xây nhà ở.'],a:0,e:'Xẻ sườn núi thành ruộng bậc thang để trồng lúa nước trên đất dốc.'},
{q:'Lễ hội Gầu Tào là lễ hội của dân tộc nào?',o:['Dân tộc Mông.','Dân tộc Tày.','Dân tộc Kinh.','Dân tộc Mường.'],a:0,e:'Gầu Tào là lễ hội của người Mông, tổ chức vào đầu năm mới.'},
{q:'Nghi thức quan trọng trong lễ hội Lồng Tồng của người Tày, Nùng là:',o:['Đua thuyền.','Cày ruộng.','Thả diều.','Rước kiệu vua.'],a:1,e:'Lồng Tồng là nghi lễ nông nghiệp cổ xưa, cày ruộng là nghi thức quan trọng.'},
{q:'Ở chợ phiên vùng cao, hàng hóa nhiều nhất là:',o:['Hàng thổ cẩm, công cụ sản xuất.','Ti vi, tủ lạnh.','Hải sản tươi sống.','Ô tô, xe máy.'],a:0,e:'Hàng hóa chủ yếu là sản phẩm của người dân địa phương, nhiều nhất là thổ cẩm và công cụ sản xuất.'},
{q:'Khu di tích Đền Hùng thuộc tỉnh nào?',o:['Phú Thọ.','Hà Nội.','Bắc Ninh.','Lào Cai.'],a:0,e:'Đền Hùng nằm trên núi Nghĩa Lĩnh, tỉnh Phú Thọ.'},
{q:'Trong khu di tích Đền Hùng, ngôi đền nằm ở vị trí cao nhất là:',o:['Đền Hạ.','Đền Trung.','Đền Thượng.','Đền Giếng.'],a:2,e:'Đền Thượng là ngôi đền nằm ở vị trí cao nhất.'},
{q:'Lễ giỗ Tổ Hùng Vương được tổ chức vào ngày nào?',o:['10 tháng Ba (âm lịch).','10 tháng Ba (dương lịch).','15 tháng Tám (âm lịch).','1 tháng Giêng (âm lịch).'],a:0,e:'Giỗ Tổ Hùng Vương vào ngày 10 tháng Ba âm lịch hằng năm.'},
{q:'Lễ giỗ Tổ Hùng Vương thể hiện đạo lí nào?',o:['Uống nước nhớ nguồn.','Có công mài sắt, có ngày nên kim.','Học thầy không tày học bạn.','Một cây làm chẳng nên non.'],a:0,e:'Lễ giỗ Tổ tôn vinh công lao dựng nước của các Vua Hùng, thể hiện đạo lí uống nước nhớ nguồn.'},
{q:'Truyện nào là truyền thuyết thời Hùng Vương?',o:['Sơn Tinh, Thủy Tinh.','Tấm Cám.','Cây khế.','Sọ Dừa.'],a:0,e:'Truyền thuyết thời Hùng Vương: Con Rồng cháu Tiên; Bánh chưng, bánh giầy; Sơn Tinh, Thủy Tinh;…'},
];

const crafts = ['Làm gốm.', 'Đúc đồng.', 'Thêu ren.', 'Chạm bạc.'];
const R2 = [
{q:'Phía đông của vùng Đồng bằng Bắc Bộ là:',o:['Vùng biển rộng lớn.','Nước Lào.','Nước Cam-pu-chia.','Vùng Tây Nguyên.'],a:0,e:'Phía đông của vùng là vùng biển rộng lớn và giàu tiềm năng.'},
{q:'Độ cao trung bình của Đồng bằng Bắc Bộ là:',o:['Dưới 25 m.','Trên 1 000 m.','Khoảng 500 m.','Trên 3 000 m.'],a:0,e:'Địa hình tương đối bằng phẳng, độ cao trung bình dưới 25 m.'},
{q:'Nhiệt độ trung bình năm ở Đồng bằng Bắc Bộ là:',o:['Trên 23°C.','Dưới 10°C.','Khoảng 0°C.','Trên 40°C.'],a:0,e:'Khí hậu nhiệt đới gió mùa, nhiệt độ trung bình năm trên 23°C.'},
{q:'Hai hệ thống sông lớn ở Đồng bằng Bắc Bộ là:',o:['Sông Hồng và sông Thái Bình.','Sông Tiền và sông Hậu.','Sông Đà và sông Lô.','Sông Cả và sông Gianh.'],a:0,e:'Hệ thống sông Hồng và sông Thái Bình cung cấp nhiều nước và phù sa.'},
{q:'Loại đất chủ yếu ở Đồng bằng Bắc Bộ là:',o:['Đất phù sa màu mỡ.','Đất phèn, đất mặn.','Đất cát khô cằn.','Đất phe-ra-lít.'],a:0,e:'Chủ yếu là đất phù sa màu mỡ, thuận lợi trồng lúa nước.'},
{q:'Số dân của vùng Đồng bằng Bắc Bộ năm 2024 là khoảng:',o:['Gần 25 triệu người.','Gần 2,5 triệu người.','Gần 250 nghìn người.','Gần 100 triệu người.'],a:0,e:'Đây là vùng đông dân, gần 25 triệu người (năm 2024).'},
{q:'Ở Đồng bằng Bắc Bộ, dân tộc nào đông nhất?',o:['Kinh.','Sán Dìu.','Nùng.','Dao.'],a:0,e:'Có nhiều dân tộc cùng sinh sống, người Kinh đông nhất.'},
{q:'Đồng bằng Bắc Bộ là vùng trồng lúa lớn thứ mấy của nước ta?',o:['Thứ nhất.','Thứ hai, sau vùng Nam Bộ.','Thứ ba.','Thứ tư.'],a:1,e:'Đồng bằng Bắc Bộ là vùng trồng lúa lớn thứ hai, sau vùng Nam Bộ.'},
{q:'Thứ tự đúng các công đoạn trồng lúa là:',o:['Gieo mạ → làm đất → cấy lúa → thu hoạch → chăm sóc.','Làm đất → gieo mạ → cấy lúa → chăm sóc → thu hoạch.','Cấy lúa → làm đất → gieo mạ → chăm sóc → thu hoạch.','Làm đất → cấy lúa → gieo mạ → thu hoạch → chăm sóc.'],a:1,e:'Làm đất, gieo mạ, cấy lúa, chăm sóc lúa, rồi mới thu hoạch.'},
{q:'Làng Bát Tràng (Hà Nội) nổi tiếng với nghề:',o:crafts,a:0,e:'Bát Tràng chuyên làm gốm.'},
{q:'Làng Đại Bái (Bắc Ninh) nổi tiếng với nghề:',o:crafts,a:1,e:'Đại Bái chuyên đúc đồng.'},
{q:'Làng Đồng Xâm (Hưng Yên) nổi tiếng với nghề:',o:crafts,a:3,e:'Đồng Xâm chuyên chạm bạc.'},
{q:'Đê sông Hồng dài khoảng bao nhiêu?',o:['Hơn 1 000 km.','Hơn 100 km.','Khoảng 10 km.','Hơn 10 000 km.'],a:0,e:'Đê sông Hồng là hệ thống đê lớn nhất nước ta, dài hơn 1 000 km.'},
{q:'Đâu <u>KHÔNG</u> phải là vai trò của đê sông Hồng?',o:['Ngăn lũ, bảo vệ làng xã, ruộng đồng.','Giảm thiệt hại do lũ lụt.','Giúp trồng nhiều vụ lúa trong năm.','Đưa nước biển vào đồng ruộng.'],a:3,e:'Đê ngăn lũ, giảm thiệt hại và điều tiết nước để trồng nhiều vụ lúa.'},
];

const names = ['Thăng Long.', 'Đông Đô.', 'Đông Quan.', 'Đông Kinh.'];
const R3 = [
{q:'Năm 1010, ai dời đô về Đại La và đổi tên thành Thăng Long?',o:['Lý Thái Tổ.','Lê Lợi.','Vua Hùng.','Lý Thường Kiệt.'],a:0,e:'Năm 1010, Lý Thái Tổ dời đô về Đại La, đổi tên thành Thăng Long.'},
{q:'Tên gọi “Thăng Long” có nghĩa là gì?',o:['Rồng bay lên.','Rồng nằm nghỉ.','Rồng xuống biển.','Mặt trời mọc.'],a:0,e:'Thăng Long nghĩa là “Rồng bay lên”.'},
{q:'Năm 1397, kinh thành có tên gọi là gì?',o:names,a:1,e:'1010 Thăng Long → 1397 Đông Đô → 1408 Đông Quan → 1428 Đông Kinh → 1831 Hà Nội.'},
{q:'Năm 1408, kinh thành có tên gọi là gì?',o:names,a:2,e:'1010 Thăng Long → 1397 Đông Đô → 1408 Đông Quan → 1428 Đông Kinh → 1831 Hà Nội.'},
{q:'Năm 1428, kinh thành có tên gọi là gì?',o:names,a:3,e:'1010 Thăng Long → 1397 Đông Đô → 1408 Đông Quan → 1428 Đông Kinh → 1831 Hà Nội.'},
{q:'Tên gọi Hà Nội có từ năm nào?',o:['1010.','1428.','1831.','1999.'],a:2,e:'Từ năm 1831, kinh thành có tên gọi Hà Nội.'},
{q:'Ngày 16 – 7 – 1999, Hà Nội được UNESCO tặng danh hiệu gì?',o:['Thành phố vì hòa bình.','Thành phố biển.','Thành phố công nghiệp.','Thành phố hoa.'],a:0,e:'Hà Nội được UNESCO tặng danh hiệu “Thành phố vì hòa bình”.'},
{q:'Khi đến thăm di tích ở Thủ đô, em nên làm gì?',o:['Vẽ lên tường di tích để làm kỉ niệm.','Chen lấn, xô đẩy để vào trước.','Giữ vệ sinh, nói năng nhẹ nhàng, bảo vệ hiện vật.','Mang hiện vật về nhà.'],a:2,e:'Giữ vệ sinh, không xả rác, không vẽ bậy, ăn mặc lịch sự, bảo vệ di tích.'},
];

// Vòng 4: Đúng hay Sai?
const ds = (q, ok, e) => ({ q: `Đúng hay sai: <b>${q}</b>`, o: ['Đúng', 'Sai'], a: ok ? 0 : 1, e });
const R4 = [
ds('Vùng Trung du và miền núi phía Bắc có giáp biển.',false,'Sai. Đây là vùng duy nhất của nước ta không giáp biển.'),
ds('Phan-xi-păng nằm trên dãy Hoàng Liên Sơn.',true,'Đúng. Phan-xi-păng (3 147 m) là đỉnh cao nhất của dãy Hoàng Liên Sơn.'),
ds('Lễ hội Lồng Tồng là lễ hội của người Tày, Nùng.',true,'Đúng. Lồng Tồng là nghi lễ nông nghiệp cổ xưa của người Tày, Nùng.'),
ds('Lễ giỗ Tổ Hùng Vương tổ chức vào ngày 10 tháng Ba dương lịch.',false,'Sai. Giỗ Tổ vào ngày 10 tháng Ba âm lịch.'),
ds('Dân cư vùng Trung du và miền núi phía Bắc rất đông đúc.',false,'Sai. Dân cư ở đây thưa thớt, phân bố không đồng đều.'),
ds('Đồng bằng Bắc Bộ là vùng có dân cư tập trung đông nhất.',true,'Đúng. Nhờ thuận lợi cho sinh sống, giao thông và sản xuất.'),
ds('Làng Văn Lâm (Bắc Ninh) nổi tiếng với nghề thêu ren.',true,'Đúng. Văn Lâm chuyên thêu ren.'),
ds('Vứt tàn thuốc lá trong rừng không gây nguy hiểm.',false,'Sai. Tàn thuốc lá có thể gây cháy rừng.'),
ds('Đất phù sa ở Đồng bằng Bắc Bộ thuận lợi để trồng lúa nước.',true,'Đúng. Đất phù sa màu mỡ, thuận lợi trồng lúa nước.'),
ds('Năm 1010, Lý Thái Tổ dời đô về Đông Kinh.',false,'Sai. Năm 1010, Lý Thái Tổ dời đô về Đại La và đổi tên thành Thăng Long.'),
];

export const LSDL = [
  [R1, 'Vòng 1 · Trung du và miền núi phía Bắc'],
  [R2, 'Vòng 2 · Đồng bằng Bắc Bộ'],
  [R3, 'Vòng 3 · Thăng Long – Hà Nội'],
  [R4, 'Vòng 4 · Đúng hay sai?'],
];
