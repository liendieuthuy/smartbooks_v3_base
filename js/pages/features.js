/* js/pages/features.js — tab Tính năng của trang sản phẩm, trình bày một cột theo chiều dọc.
   Nội dung rút gọn từ data.js; phân hệ của PFMIS đối chiếu thêm tài liệu PL03 (chỉ lấy tên nhóm nghiệp vụ chung).
   Hình: ['img', src] là ảnh giao diện thật, còn lại là sơ đồ vẽ bằng HTML/CSS. */
'use strict';

var FEAT = {
  'pfmis': {
    modules: [
      { name: 'Phân hệ Đầu tư', lead: 'Quản lý dự án đầu tư công, từ danh mục đầu tư đến quyết toán vốn. Áp dụng cho dự án có và không có cấu phần xây dựng.',
        steps: [
          ['Danh mục đầu tư', 'Dự án, gói thầu, hợp đồng, chương trình mục tiêu dùng chung cho cả phân hệ.'],
          ['Chủ trương đầu tư', 'Hồ sơ đề xuất chủ trương của từng dự án.', ['Lập', 'Thẩm định', 'Phê duyệt']],
          ['Báo cáo nghiên cứu khả thi, kinh tế - kỹ thuật', 'Hồ sơ dự án đầu tư.', ['Lập', 'Thẩm định', 'Phê duyệt']],
          ['Thiết kế dự toán đầu tư', 'Dự toán theo thiết kế của dự án.', ['Lập', 'Thẩm định', 'Phê duyệt']],
          ['Hợp đồng và khối lượng thực hiện', 'Theo dõi hợp đồng và khối lượng hoàn thành.', ['Kế hoạch thực hiện', 'Tiến độ', 'Nghiệm thu', 'Bàn giao']],
          ['Kế hoạch vốn trung hạn, hằng năm', 'Bố trí vốn cho dự án theo giai đoạn và theo năm.', ['Lập', 'Xem xét', 'Phê duyệt', 'Giao vốn']],
          ['Cấp vốn và giải ngân', 'Từ đề nghị cấp vốn đến khi vốn được giải ngân.', ['Đề nghị', 'Xem xét', 'Phê duyệt', 'Cấp vốn', 'Giải ngân']],
          ['Quyết toán theo niên độ', 'Quyết toán vốn đầu tư của từng năm ngân sách.', ['Đề nghị', 'Xét duyệt', 'Phê duyệt']],
          ['Quyết toán dự án hoàn thành', 'Quyết toán vốn đầu tư và chi phí của cả dự án.', ['Đề nghị', 'Thẩm tra', 'Phê duyệt']]
        ], end: 'Báo cáo và dashboard đầu tư' },
      { name: 'Phân hệ Mua sắm', lead: 'Quản lý mua sắm vật tư, hàng hóa, dịch vụ bằng nguồn dự toán được giao.',
        steps: [
          ['Danh mục mua sắm', 'Nhiệm vụ, dự toán mua sắm, hàng hóa, dịch vụ và hợp đồng.'],
          ['Nhu cầu mua sắm', 'Đơn vị sử dụng ngân sách lập theo từng hàng hóa, dịch vụ và nguồn kinh phí.', ['Lập', 'Xem xét', 'Phê duyệt']],
          ['Dự toán mua sắm', 'Dự toán được lập và giao cho đơn vị.', ['Lập', 'Thẩm định', 'Phê duyệt', 'Giao dự toán']],
          ['Hợp đồng và nghiệm thu', 'Theo dõi khối lượng hợp đồng và kết quả nghiệm thu.', ['Hợp đồng', 'Khối lượng', 'Nghiệm thu']],
          ['Cấp dự toán và giải ngân', 'Thanh toán theo dự toán được cấp.', ['Đề nghị', 'Xem xét', 'Phê duyệt', 'Cấp dự toán', 'Giải ngân']],
          ['Quyết toán hằng năm', 'Quyết toán kinh phí mua sắm theo năm.', ['Đề nghị', 'Xét duyệt', 'Phê duyệt']]
        ], end: 'Báo cáo và dashboard mua sắm' }
    ]
  },
  'pabmis': {
    groups: [
      ['Quản lý suốt vòng đời dự án', 'Mọi hoạt động của dự án trên môi trường số.', ['flow', ['Chuẩn bị đầu tư', 'Thực hiện đầu tư', 'Kết thúc đầu tư']], ['Kế hoạch vốn', 'Giải phóng mặt bằng', 'Tiến độ', 'Giám sát']],
      ['Quyết toán dự án hoàn thành', 'Theo dõi hồ sơ quyết toán cùng nguồn vốn, chi phí, công nợ và tài sản.', ['img', 'assets/pabmis_sanpham.png'], ['Đề nghị', 'Thẩm tra', 'Phê duyệt']],
      ['Bốn thành phần theo vai trò', 'Làm việc liên thông trên mạng.', ['hub', 'PABMIS', [['bank', 'PABMIS uni: cơ quan quản lý'], ['case', 'PABMIS pmu: ban quản lý dự án'], ['ledger', 'SmartBooks pmu: kế toán ban QLDA'], ['book', 'SmartBooks anu: kế toán HCSN']]]],
      ['Điều hành và phân tích dữ liệu', 'Điều hành công việc và tổng hợp số liệu trên cùng hệ thống.', ['img', 'assets/pabmis_sanpham1.png'], ['Phân tích BI', 'Chia sẻ dữ liệu', 'Ký số']]
    ]
  },
  'project-finance': {
    groups: [
      ['Chứng từ và giải ngân', 'Tự động định khoản và kết nối Kho bạc Nhà nước.', ['flow', ['Hợp đồng', 'Đề nghị thanh toán', 'Kho bạc', 'Hạch toán']], ['Tạm ứng', 'Thực chi', 'Thu hồi tạm ứng']],
      ['Phân bổ chi phí và quyết toán', 'Tự động phân bổ và kết chuyển khi dự án hoàn thành.', ['merge', ['Tổng mức đầu tư', 'Kế hoạch vốn', 'Giá trị giải ngân'], 'Phân bổ chi phí', 'Theo tiêu thức lựa chọn']],
      ['Quản lý dự án và kế toán', 'Quản lý dự án và sổ sách kế toán trên cùng phần mềm.', ['hub', 'Project Finance', [['case', 'Tổng mức, dự toán, kế hoạch vốn'], ['shield', 'Hợp đồng, hồ sơ pháp lý'], ['ledger', 'Tiền, công nợ, tiền lương'], ['tool', 'Vật tư, tài sản cố định']]]],
      ['Báo cáo theo quy định', 'Báo cáo tài chính, quyết toán theo các thông tư của Bộ Tài chính.', ['flow', ['Chứng từ', 'Sổ kế toán', 'Báo cáo tài chính', 'Quyết toán']], ['Kế hoạch vốn', 'Nợ đọng XDCB', 'Hợp đồng']]
    ]
  },
  'anu-online': {
    groups: [
      ['Dự toán và quản lý thu', 'Số hóa lập dự toán thu, chi theo giai đoạn và hằng năm.', ['flow', ['Lập', 'Xem xét', 'Phê duyệt', 'Giao dự toán']], ['Cảnh báo vượt định mức', 'Báo cáo thu']],
      ['Dự án đầu tư và tài sản', 'Hạch toán dự án đầu tư và quản lý tài sản cố định.', ['hub', 'Danh mục dùng chung', [['ledger', 'Tài khoản, mục lục ngân sách'], ['case', 'Dự án, hợp đồng'], ['users', 'Khách hàng, nhà cung cấp'], ['tool', 'Tài sản cố định']]]],
      ['Làm việc trên nền web', 'Cấp tài khoản cho từng người sử dụng.', ['flow', ['Cấp tài khoản', 'Làm việc trực tuyến', 'Sao lưu, phục hồi']], ['Số liệu liên năm', 'Unicode TCVN 6909:2001']]
    ]
  },
  'plus-2018': {
    groups: [
      ['Dự toán ngân sách', 'Lập dự toán và đối chiếu tình hình sử dụng tại Kho bạc.', ['flow', ['Thông báo dự toán', 'Lập dự toán', 'Giấy rút dự toán', 'Đối chiếu Kho bạc']], ['Mục lục ngân sách', 'Chương trình, dự án']],
      ['Tìm kiếm và báo cáo', 'Tra ngược từ kết quả tìm đến chứng từ gốc.', ['flow', ['Chứng từ', 'Tìm kiếm', 'Báo cáo', 'Kết xuất']], ['Excel', 'XML', 'Mã vạch']],
      ['Máy đơn hoặc mạng nội bộ', 'Chạy trên một máy hoặc mạng LAN.', ['hub', 'Dữ liệu kế toán', [['tool', 'Máy đơn lẻ'], ['users', 'Mạng LAN'], ['shield', 'Phân quyền'], ['book', 'Báo cáo']]]]
    ]
  },
  'plus-plus-2018': {
    groups: [
      ['Ba cách đưa dữ liệu vào', 'Chọn theo khối lượng chứng từ.', ['merge', ['Quét mã vạch', 'Nhập từ tệp mềm', 'Nhập trực tiếp'], 'SmartBooks Plus+', 'Dữ liệu tổng hợp']],
      ['Hợp nhất báo cáo tài chính', 'Sổ và báo cáo theo chế độ kế toán.', ['flow', ['Nhận dữ liệu', 'Tổng hợp', 'Sổ kế toán', 'Báo cáo']]],
      ['Đào tạo và hỗ trợ', 'Đồng hành từ cài đặt đến sử dụng.', ['time', [['Cài đặt', 'Tại máy khách hàng'], ['Đào tạo', '2 ngày tại đơn vị'], ['Nhập liệu', 'Hỗ trợ số liệu thực tế'], ['Bảo hành', '12 tháng']]]]
    ]
  },
  'sme-2017': {
    groups: [
      ['14 phân hệ nghiệp vụ', 'Từ ngân sách, tiền, mua bán đến kế toán tổng hợp.', ['hub', 'SME 2017', [['ledger', 'Ngân sách'], ['bank', 'Tiền mặt, tiền gửi'], ['case', 'Mua hàng'], ['users', 'Công nợ']]]],
      ['Truy ngược từ báo cáo', 'Từ số tổng hợp về đến chứng từ đầu vào.', ['flow', ['Báo cáo tổng hợp', 'Dữ liệu chi tiết', 'Chứng từ gốc']], ['Word, Excel, PDF', 'Ảnh quét']],
      ['Công nợ và hóa đơn', 'Tự động kiểm tra công nợ và báo cho khách hàng.', ['flow', ['Kiểm tra công nợ', 'Lập thông báo', 'Gửi email kèm PDF']], ['Hóa đơn GTGT']]
    ]
  },
  'smart-hospital': {
    groups: [
      ['Liên lạc đa kênh', 'Hợp nhất tổng đài, ứng dụng người bệnh, tin nhắn, email.', ['merge', ['Cuộc gọi', 'Zalo, Messenger, chat', 'SMS, email'], 'Một đầu mối tiếp nhận', 'Lễ tân AI, không chẩn đoán']],
      ['Thiết bị tại điểm chạm', 'Người bệnh tự phục vụ khi đến khám.', ['flow', ['Robot tiếp đón', 'Kiosk check-in', 'POS thanh toán', 'Nhà thuốc tự động']], ['Nút gọi đầu giường']],
      ['Trung tâm điều hành IOC', 'Giao việc, cảnh báo và theo dõi chỉ tiêu.', ['flow', ['Kết nối dữ liệu', 'Tổng hợp, phân tích', 'Dashboard', 'Giao việc']], ['Chỉ lấy dữ liệu, không thay phần mềm đang dùng']]
    ]
  },
  'truong-hoc-thong-minh': {
    groups: [
      ['Kết nối nhà trường và phụ huynh', 'Thông báo theo lớp, khối, toàn trường.', ['flow', ['Nhà trường gửi', 'Phụ huynh nhận', 'Phản ánh', 'Trả lời đúng hạn']], ['Ứng dụng phụ huynh']],
      ['Thiết bị tại điểm chạm', 'Ghi nhận chuyên cần và đưa thông tin đến đúng nơi.', ['flow', ['Học sinh đến trường', 'Ghi nhận tại cổng', 'Điểm danh lớp', 'Báo phụ huynh']], ['Màn hình thông tin', 'Thiết bị lớp học']],
      ['Trung tâm điều hành', 'Ban Giám hiệu giao việc trên dữ liệu tổng hợp.', ['merge', ['Học sinh, kết quả', 'Tài chính, kế toán', 'Tài sản'], 'Trung tâm điều hành', 'Dashboard, báo cáo']],
      ['Các bước triển khai', 'Triển khai từng phần, hệ thống cũ vẫn chạy.', ['time', [['Khảo sát', 'Hiện trạng và chỉ tiêu'], ['Triển khai', 'Theo từng lớp'], ['Điều hành', 'Bàn giao dashboard']]]]
    ]
  }
};

/* Giới thiệu chung: mỗi phần tử là một đoạn văn */
var FEAT_INTRO = {
  "pfmis": [
    "PFMIS Ecosystem là hệ thống quản lý tài chính công được SmartBooks phát triển theo mô hình nền tảng, trong đó hai phân hệ Đầu tư và Mua sắm dùng chung công nghệ, dữ liệu danh mục và cách xử lý hồ sơ. Chủ đầu tư, đơn vị sử dụng ngân sách, cơ quan quản lý và cơ quan kiểm soát thanh toán cùng làm việc trên hệ thống để lập, thẩm định, phê duyệt hồ sơ, cấp vốn, giải ngân và quyết toán.",
    "Thông tin của bước trước được kế thừa sang bước sau, hạn chế việc nhập lại số liệu và giúp cơ quan quản lý tổng hợp tình hình thực hiện phục vụ chỉ đạo, điều hành."
  ],
  "pabmis": [
    "PABMIS Ecosystem, một thành phần của PFMIS Ecosystem, là nền tảng quản lý dự án đầu tư sử dụng vốn ngân sách nhà nước trong suốt vòng đời dự án, từ chuẩn bị đầu tư, thực hiện đầu tư đến kết thúc và quyết toán. Hệ thống kết nối HĐND, UBND, cơ quan tài chính, Kho bạc Nhà nước với chủ đầu tư và ban quản lý dự án.",
    "Việc dùng chung một cơ sở dữ liệu dự án giúp các bên theo dõi kế hoạch vốn, tiến độ, thanh toán và nhận cảnh báo khi vượt định mức, vượt kế hoạch vốn hoặc chậm tiến độ."
  ],
  "project-finance": [
    "SmartBooks Project Finance 2025 phục vụ công tác kế toán tại các Ban quản lý dự án, bao gồm dự án sử dụng vốn ngân sách nhà nước, vốn ODA và dự án do doanh nghiệp nhà nước làm chủ đầu tư. Kế toán lập chứng từ, theo dõi nguồn vốn, chi phí, hợp đồng và lập báo cáo theo Thông tư 24/2024/TT-BTC cùng các quy định liên quan của Bộ Tài chính."
  ],
  "anu-online": [
    "Các đơn vị hành chính sự nghiệp và cơ quan nhà nước sử dụng SmartBooks Anu Online để hạch toán kế toán, lập dự toán và lập báo cáo trên trình duyệt web. Do không phải cài đặt, mỗi kế toán viên chỉ cần tài khoản được cấp để làm việc; hệ thống tuân thủ quy định, chuẩn mực kế toán Việt Nam và hỗ trợ lãnh đạo đơn vị theo dõi số liệu."
  ],
  "plus-2018": [
    "SmartBooks Plus 2018 là phần mềm kế toán dành cho đơn vị hành chính sự nghiệp làm việc trên máy đơn hoặc mạng nội bộ. Khi kế toán cập nhật chứng từ gốc, phần mềm thực hiện việc ghi sổ, đối chiếu dự toán và lập báo cáo tài chính, thay cho cách làm thủ công; người dùng có thể tra cứu đến từng dòng chứng từ."
  ],
  "plus-plus-2018": [
    "Đơn vị hành chính sự nghiệp cấp I và cấp II phải tổng hợp báo cáo tài chính từ nhiều đơn vị trực thuộc. SmartBooks Plus+ 2018 tiếp nhận dữ liệu do các đơn vị này lập trên SmartBooks Plus và hợp nhất thành báo cáo chung, hạn chế việc cộng gộp số liệu bằng tay."
  ],
  "sme-2017": [
    "SmartBooks SME 2017 đáp ứng công tác kế toán của doanh nghiệp nhỏ và vừa theo chế độ do Bộ Tài chính ban hành. Phần mềm ghi nhận chứng từ phát sinh hằng ngày, theo dõi tiền, hàng hóa, công nợ, từ đó lập báo cáo tài chính và báo cáo quản trị cho chủ doanh nghiệp."
  ],
  "smart-hospital": [
    "Smart Hospital là mô hình giải pháp SmartBooks đề xuất cho bệnh viện, Sở Y tế và cơ sở chăm sóc sức khỏe, tập trung vào khâu liên lạc và tiếp đón người bệnh vốn còn phụ thuộc nhiều vào điện thoại bàn, ghi chép tay. Mô hình gồm trung tâm liên lạc AI, thiết bị tại điểm chạm và trung tâm điều hành; phần mềm HIS, EMR của bệnh viện được giữ nguyên và kết nối để lấy dữ liệu."
  ],
  "truong-hoc-thong-minh": [
    "Trường học thông minh là mô hình giải pháp đề xuất cho công tác quản lý, điều hành nhà trường. Mô hình hướng tới việc chuyển thông báo và phản ánh giữa nhà trường với phụ huynh về một kênh thống nhất, đồng thời tập hợp dữ liệu chuyên cần, học tập, thu chi để Ban Giám hiệu theo dõi và giao việc."
  ]
};

function featDiagram(d, title) {
  var type = d[0];
  if (type === 'img') {
    var src = IMG[d[1]] || d[1];
    return '<figure class="ft-shot"><img src="' + src + '" alt="Giao diện: ' + esc(title) + '" loading="lazy"></figure>';
  }
  var body = '';
  if (type === 'flow') body = '<div class="ft-flow">' + d[1].map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('<i aria-hidden="true"></i>') + '</div>';
  if (type === 'time') body = '<div class="ft-time">' + d[1].map(function (s) { return '<div><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span></div>'; }).join('') + '</div>';
  if (type === 'layers') body = '<div class="ft-layers">' + d[1].map(function (s) { return '<div><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span></div>'; }).join('') + '</div>';
  if (type === 'merge') body = '<div class="ft-merge"><div>' + d[1].map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('') + '</div><i aria-hidden="true"></i><p><b>' + esc(d[2]) + '</b><small>' + esc(d[3]) + '</small></p></div>';
  if (type === 'hub') body = '<div class="ft-hub"><b>' + esc(d[1]) + '</b>' + d[2].map(function (n) {
    var inner = icon(n[0]) + '<span>' + esc(n[1]) + '</span>';
    return n[2] ? '<a href="' + n[2] + '">' + inner + '</a>' : '<div>' + inner + '</div>';
  }).join('') + '</div>';
  return '<div class="ft-dia" role="group" aria-label="Sơ đồ: ' + esc(title) + '">' + body + '</div>';
}

function featModule(m) {
  return '<section class="ft-mod"><h2>' + esc(m.name) + '</h2><p>' + esc(m.lead) + '</p>' +
    '<ul class="ft-dash">' + m.steps.map(function (st) {
      return '<li><b>' + esc(st[0]) + ':</b> ' + esc(st[1]) +
        (st[2] ? ' <span class="ft-seq">' + st[2].map(esc).join(' → ') + '</span>' : '') + '</li>';
    }).join('') + '<li><b>' + esc(m.end) + '.</b></li></ul></section>';
}

function featureTab(p) {
  var f = FEAT[p.slug];
  if (!f) return '<p class="pd-empty">Chưa có tính năng cho sản phẩm này.</p>';
  var body = f.modules ? f.modules.map(featModule).join('') : f.groups.map(function (g) {
    return '<article class="ft-block"><h3>' + esc(g[0]) + '</h3><p>' + esc(g[1]) +
      (g[3] ? ' <span class="ft-tags">' + g[3].map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</span>' : '') + '</p>' +
      featDiagram(g[2], g[0]) + '</article>';
  }).join('');
  var intro = FEAT_INTRO[p.slug];
  return '<div class="ft"><section class="ft-about"><h2>Giới thiệu chung</h2>' + intro.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') +
    '</section>' + body + '</div>';
}
