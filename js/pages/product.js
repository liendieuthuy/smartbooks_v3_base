/* js/pages/product.js */
'use strict';

/* ---------- Pricing ---------- */
function pricingHTML(p) {
        if (!isPriced(p.slug)) {
          return '<section class="blk"><div class="quote"><div><div class="qv">Liên hệ báo giá</div>' +
            '<p class="mb0">SmartBooks tư vấn phương án và báo giá theo nhu cầu, quy mô của từng đơn vị. Gọi tổng đài <a href="tel:19001821"><b>' + SITE.hotline + '</b></a> hoặc gửi yêu cầu.</p></div>' +
            '<div style="display:grid;gap:10px"><a class="btn btn-p" href="#/dung-thu?sp=' + p.slug + '&amp;hinh-thuc=bao-gia">Yêu cầu báo giá</a><a class="btn btn-o" href="#/dung-thu?sp=' + p.slug + '">' + (p.badge === 'idea' ? 'Đăng ký tư vấn' : 'Đăng ký dùng thử') + '</a></div></div></section>';
        }
        return '<section class="blk"><p class="muted">Thuê bao dịch vụ theo năm · Tính phí theo số người sử dụng của đơn vị</p>' +
          '<div class="price-grid"><div class="price"><span class="pk">Người dùng đầu tiên</span><div class="pv">' + fmt(PRICING.first) + '</div><div class="pu">/người/năm</div><ul><li>Áp dụng cho người dùng thứ nhất của đơn vị</li><li>Thanh toán theo năm</li></ul><a class="btn btn-p" href="#/dung-thu?sp=' + p.slug + '">Dùng thử ngay</a></div>' +
          '<div class="price hl"><span class="pk">Từ người dùng thứ 2</span><div class="pv">' + fmt(PRICING.next) + '</div><div class="pu">/người/năm</div><ul><li>Bằng 50% giá người dùng đầu tiên</li><li>Áp dụng cho mỗi người dùng tăng thêm</li></ul><a class="btn btn-p" href="#/dung-thu?sp=' + p.slug + '">Dùng thử ngay</a></div>' +
          '<div class="price"><span class="pk">Đơn vị quy mô lớn</span><div class="pv">Liên hệ</div><div class="pu">báo giá theo đơn vị</div><ul><li>Mức giá xây dựng theo nhu cầu, quy mô của từng đơn vị</li><li>Tổng đài: ' + SITE.hotline + '</li></ul><a class="btn btn-o" href="#/dung-thu?sp=' + p.slug + '&amp;hinh-thuc=bao-gia">Yêu cầu báo giá</a></div></div>' +
          '<div class="calc" data-calc><div><h3>Ước tính chi phí thuê bao</h3><label for="calc-n" class="muted" style="display:block;margin-bottom:8px">Số người sử dụng</label>' +
          '<div class="stepper"><button type="button" data-d="-1" aria-label="Giảm số người sử dụng">−</button><input id="calc-n" type="number" min="1" max="999" value="3" inputmode="numeric"><button type="button" data-d="1" aria-label="Tăng số người sử dụng">+</button></div></div>' +
          '<div class="calc-out" aria-live="polite"><div><span>Người dùng đầu tiên</span><b data-o="a"></b></div><div><span data-o="lb"></span><b data-o="b"></b></div><div class="tot"><span>Tổng chi phí/năm</span><span data-o="t"></span></div></div></div></section>';
      }

/* ---------- Danh sách sản phẩm ---------- */
var FEATURED = ['pfmis', 'smart-hospital', 'truong-hoc-thong-minh'];
function productsOrdered() {
  return FEATURED.map(function (s) { return P[s]; }).concat(PRODUCTS.filter(function (p) { return FEATURED.indexOf(p.slug) < 0; }));
}

var PCARD_IMG = {
  'pabmis': 'assets/pabmis_sanpham1.png', 'smart-hospital': 'assets/eco/eco-benh-vien.png', 'truong-hoc-thong-minh': 'assets/eco/eco-nha-truong.png',
  'project-finance': 'assets/eco/eco-project-finance.png', 'anu-online': 'assets/eco/eco-hcsn.png', 'plus-2018': 'assets/eco/eco-hcsn.png',
  'plus-plus-2018': 'assets/eco/eco-hcsn.png', 'sme-2017': 'assets/eco/eco-sme.png'
};

function productImg(slug, pfmisShot) { return slug === 'pfmis' ? IMG[pfmisShot] : PCARD_IMG[slug]; }

var prodPage = 1, prodAll = false;

function pProducts() {
  prodPage = 1; prodAll = false;
  var groups = '<select id="prod-group" class="select" aria-label="Lĩnh vực"><option value="">Tất cả lĩnh vực</option>' + GROUPS.map(function (g) { return '<option value="' + g.id + '">' + esc(g.name) + '</option>'; }).join('') + '</select>';
  setTimeout(prodRender);
  return '<h1 class="sr">Sản phẩm</h1><section class="sec-s"><div class="wrap">' + filterBar('prod-q', 'Tìm sản phẩm...', groups) + '<div class="pl-grid">' + productsOrdered().map(function (p) {
      return '<a class="pl-card prod-card" data-group="' + p.group + '" data-text="' + esc((p.name + ' ' + p.short).toLowerCase()) + '" href="#/san-pham/' + p.slug + '"><span class="pl-img"><img src="' + productImg(p.slug, 's0') + '" alt="" loading="lazy"></span>' +
        '<span class="pl-b"><b>' + esc(p.name) + '</b><span>' + esc(p.short) + '</span><em>Xem chi tiết →</em></span></a>';
    }).join('') + '</div><p class="muted" id="prod-empty" hidden>Không có sản phẩm phù hợp.</p><nav class="job-pager" id="prod-pager" aria-label="Phân trang sản phẩm"></nav></div></section>';
}

function prodRender() {
  if (!$('#prod-q')) return;
  var q = $('#prod-q').value.trim().toLowerCase(), g = $('#prod-group').value;
  prodPage = showPage($$('.prod-card'), function (c) { return c.getAttribute('data-text').indexOf(q) > -1 && (!g || c.getAttribute('data-group') === g); }, prodPage, prodAll, $('#prod-pager'), $('#prod-empty'));
}
function prodFilter(e) { if (e.type === 'change' && e.target.id === 'prod-q') return; if (e.target.id === 'prod-q' || e.target.id === 'prod-group') { prodPage = 1; prodAll = false; prodRender(); } }
document.addEventListener('input', prodFilter);
document.addEventListener('change', prodFilter);
document.addEventListener('click', function (e) {
  var nav = e.target.closest('#prod-pager'); if (!nav) return;
  var b = e.target.closest('[data-page]');
  if (b) prodPage = +b.getAttribute('data-page');
  if (e.target.closest('[data-all]')) { $('#prod-q').value = ''; $('#prod-group').value = ''; prodAll = true; }
  prodRender();
});

/* ---------- Tính năng: mỗi mục [tiêu đề, mô tả, các ý, ảnh] — rút từ dữ liệu sản phẩm ---------- */
var SHOW = {
  'pfmis': [
    ['Phân hệ Đầu tư: Quản lý từ chủ trương đến quyết toán dự án.'],
    ['Phân hệ Mua sắm: Quản lý từ nhu cầu đến quyết toán hằng năm.']
  ],
  'pabmis': [
    ['Quyết toán dự án hoàn thành', 'Theo dõi hồ sơ đề nghị quyết toán cùng nguồn vốn, chi phí đầu tư, công nợ và tài sản.', ['Đề nghị, thẩm tra, phê duyệt quyết toán', 'Đối chiếu với cơ quan thanh toán'], 'assets/pabmis_sanpham.png'],
    ['Bốn thành phần theo vai trò', 'Cơ quan quản lý đầu tư, ban quản lý dự án và kế toán làm việc liên thông.', ['PABMIS uni: cơ quan quản lý đầu tư', 'PABMIS pmu: ban quản lý dự án', 'SmartBooks pmu: kế toán ban quản lý dự án', 'SmartBooks anu: kế toán đơn vị hành chính sự nghiệp']],
    ['Quản lý suốt vòng đời dự án', 'Từ chuẩn bị đầu tư, thực hiện đầu tư đến kết thúc dự án.', ['Kế hoạch vốn, giải phóng mặt bằng', 'Tiến độ, giám sát dự án', 'Kế toán, quyết toán, tài liệu dự án']],
    ['Điều hành và phân tích dữ liệu', 'Điều hành công việc, phân tích tổng hợp và chia sẻ dữ liệu trên cùng hệ thống.', ['Phân tích tổng hợp dữ liệu (BI)', 'Tích hợp chia sẻ dữ liệu', 'Nhắn tin, email, lịch làm việc, ký số']]
  ],
  'project-finance': [
    ['Chứng từ và giải ngân', 'Tự động định khoản, xác định giá trị trên chứng từ và kết nối dịch vụ công Kho bạc Nhà nước.', ['Thực chi, tạm ứng, thu hồi tạm ứng theo hợp đồng', 'Đề nghị thanh toán, giấy rút vốn']],
    ['Phân bổ chi phí và quyết toán', 'Tự động phân bổ chi phí cho các dự án và kết chuyển khi dự án hoàn thành.', ['Chi phí ban quản lý dự án', 'Chi phí XDCB dở dang', 'Thuế GTGT, bảo hành công trình']],
    ['Quản lý dự án và kế toán', 'Theo dõi tổng mức đầu tư, dự toán, kế hoạch vốn và hợp đồng cùng sổ sách kế toán.', ['Tiền mặt, tiền gửi, công nợ', 'Tiền lương, vật tư, tài sản cố định', 'Hồ sơ pháp lý']],
    ['Báo cáo theo quy định', 'Báo cáo tài chính, quyết toán theo Thông tư 24/2024/TT-BTC và các thông tư khác của Bộ Tài chính.', ['Tình hình thực hiện kế hoạch vốn, hợp đồng', 'Nợ đọng xây dựng cơ bản']]
  ],
  'anu-online': [
    ['Làm việc trên nền web', 'Không cần cài đặt, cấp tài khoản cho từng người sử dụng.', ['Sao lưu và phục hồi dữ liệu', 'Xem số liệu liên năm']],
    ['Dự toán và quản lý thu', 'Số hóa quy trình lập dự toán thu, chi theo giai đoạn và hằng năm.', ['Đối chiếu, cảnh báo khi vượt định mức', 'Chứng từ, báo cáo thu theo quy định']],
    ['Dự án đầu tư và tài sản', 'Hạch toán dự án đầu tư và quản lý tài sản cố định theo quy định.', ['Danh mục dùng chung cho các phân hệ', 'Hao mòn, khấu hao tài sản cố định']]
  ],
  'plus-2018': [
    ['Dự toán ngân sách', 'Lập dự toán, giấy rút dự toán và đối chiếu tình hình sử dụng tại Kho bạc.', ['Chi tiết theo mục lục ngân sách', 'Chi tiết theo chương trình, dự án']],
    ['Tìm kiếm và báo cáo', 'Tìm đến từng dòng chứng từ và tra ngược chứng từ gốc.', ['Báo cáo theo chế độ kế toán', 'Kết xuất Excel, XML, mã vạch']],
    ['Máy đơn hoặc mạng nội bộ', 'Chạy trên máy đơn lẻ hoặc mạng LAN, phân quyền đến từng chức năng và báo cáo.', []]
  ],
  'plus-plus-2018': [
    ['Ba cách đưa dữ liệu vào', 'Tổng hợp dữ liệu từ đơn vị cấp dưới theo cách phù hợp với khối lượng chứng từ.', ['Quét mã vạch', 'Nhập từ tệp mềm', 'Nhập trực tiếp']],
    ['Hợp nhất báo cáo tài chính', 'Dành cho đơn vị hành chính sự nghiệp cấp I và cấp II.', ['Sổ và báo cáo theo chế độ kế toán']],
    ['Đào tạo và hỗ trợ', 'Cài đặt, hướng dẫn sử dụng và hỗ trợ nhập số liệu thực tế.', ['Bảo hành 12 tháng']]
  ],
  'sme-2017': [
    ['14 phân hệ nghiệp vụ', 'Từ ngân sách, tiền mặt, tiền gửi đến mua hàng và các phân hệ kế toán khác.', ['Đối chiếu kho bạc, ngân hàng', 'Công nợ theo nhà cung cấp']],
    ['Truy ngược từ báo cáo', 'Từ số liệu tổng hợp đến chứng từ đầu vào chỉ trong vài thao tác.', ['Lưu chứng từ Word, Excel, PDF, ảnh quét', 'Kết xuất Excel, PDF, HTML, XML']],
    ['Công nợ và hóa đơn', 'Tự động kiểm tra công nợ và gửi thông báo cho khách hàng.', ['Gửi email kèm tệp PDF', 'Quản lý xuất hóa đơn GTGT']]
  ],
  'smart-hospital': [
    ['Liên lạc đa kênh', 'Mô hình đề xuất: hợp nhất tổng đài, ứng dụng người bệnh, tin nhắn và email.', ['Lễ tân AI tiếp nhận cuộc gọi, không chẩn đoán', 'Đường dây nóng có phiếu xử lý theo thời hạn']],
    ['Thiết bị tại điểm chạm', 'Người bệnh tự phục vụ khi đăng ký khám, lấy số và thanh toán.', ['Robot tiếp đón, kiosk check-in', 'POS thanh toán, nhà thuốc tự động', 'Nút gọi đầu giường']],
    ['Trung tâm điều hành IOC', 'Kết nối dữ liệu để giao việc, cảnh báo và theo dõi chỉ tiêu.', ['Dashboard, báo cáo điều hành', 'Phân tích xu hướng, hỗ trợ dự báo']],
    ['Kết nối phần mềm bệnh viện', 'Chỉ lấy dữ liệu từ HIS, LIS, PACS, EMR; không thay thế phần mềm đang dùng.', []]
  ],
  'truong-hoc-thong-minh': [
    ['Kết nối nhà trường và phụ huynh', 'Mô hình đề xuất: thông báo theo lớp, khối, toàn trường và tiếp nhận ý kiến.', ['Ứng dụng dành cho phụ huynh', 'Phản ánh có người xử lý và thời hạn trả lời']],
    ['Thiết bị tại điểm chạm', 'Ghi nhận chuyên cần và đưa thông tin đến đúng nơi.', ['Điểm danh, cổng ra vào', 'Màn hình thông tin, thiết bị lớp học']],
    ['Trung tâm điều hành', 'Ban Giám hiệu theo dõi và giao việc trên dữ liệu tổng hợp.', ['Dashboard và báo cáo']]
  ]
};

/* Khối nội dung gốc, dùng cho tab Tính năng mới */
function plainBlock(b) {
  var li = function (a) { return '<ul>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; };
  var pair = function (i) { return '<b>' + i[0] + '</b>' + (i[1] ? ': ' + i[1] : ''); };
  var body = b.text ? '<p>' + b.text + '</p>' : '';
  if (b.note) body += '<p>' + b.note + '</p>';
  if (b.t === 'module') body += li(b.fns.map(pair));
  else if (b.cols && typeof b.cols === 'object') body += b.cols.map(function (c) { return '<h4>' + c[0] + '</h4>' + li(c[1]); }).join('');
  else if (b.t === 'details' || b.t === 'layers') body += b.items.map(function (c) { return '<h4>' + c[0] + '</h4>' + li(c[1]); }).join('');
  else if (b.t === 'timeline') body += li(b.items.map(function (i) { return '<b>' + i[0] + ' · ' + i[1] + '</b>: ' + i[2]; }));
  else if (b.items) body += li(b.items.map(function (i) { return Array.isArray(i) ? pair(i) : i; }));
  return (b.h ? '<h3>' + esc(b.h) + '</h3>' : '') + body;
}
function productTabs() {
        return [['tinh-nang-moi', 'Tính năng mới'], ['tinh-nang', 'Tính năng'], ['gia', 'Giá'], ['khach-hang', 'Khách hàng'], ['tai-lieu', 'Tài liệu'], ['video', 'Video']];
      }

function pProduct(slug, tab) {
        var p = P[slug]; if (!p) return pNotFound();
        var tabs = productTabs(p);
        if (!tab) tab = 'tinh-nang';
        if (!tabs.some(function (t) { return t[0] === tab; })) return pNotFound();
        var tl = tabs.filter(function (t) { return t[0] === tab; })[0][1];
        var isDir = p.badge === 'idea';
        var cta = isDir ? 'Đăng ký tư vấn' : 'Đặt lịch demo';
        var shot = productImg(p.slug, 's1');
        var hero = '<header class="pd-hero"><div class="wrap pd-hero-in"><div><h1>' + esc(p.name) + '</h1>' +
          '<p>' + esc(p.slug === 'pfmis' ? 'Hệ thống quản lý tài chính công cho hai lĩnh vực nghiệp vụ: đầu tư công và mua sắm theo dự toán.' : p.short) + '</p>' + (isDir ? '<p class="pd-note">Mô hình giải pháp đề xuất; phạm vi triển khai thống nhất theo từng đơn vị.</p>' : '') +
          (p.slug === 'pabmis' ? '<p class="pd-note">Thành phần trong hệ sinh thái <a href="#/san-pham/pfmis">PFMIS Ecosystem</a>.</p>' : '') +
          ((SHOW[p.slug] || []).length ? '<ul class="pd-points">' + SHOW[p.slug].slice(0, 4).map(function (s) { return '<li>' + esc(s[0]) + '</li>'; }).join('') + '</ul>' : '') +
          '<div class="ph-acts"><a class="btn btn-p" href="' + (isDir ? '#/dung-thu?sp=' : '#/dat-lich-demo?sp=') + p.slug + '">' + cta + '</a></div></div>' +
          '<figure><img src="' + shot + '" alt="Minh họa ' + esc(p.name) + '"></figure>' + '</div></header>';
        var sub = '<nav class="subnav" aria-label="Mục của ' + esc(p.name) + '"><div class="wrap">' + tabs.map(function (t) {
          return '<a href="#/san-pham/' + p.slug + (t[0] === 'tinh-nang' ? '' : '/' + t[0]) + '"' + (t[0] === tab ? ' aria-current="page"' : '') + '>' + t[1] + '</a>';
        }).join('') + '</div></nav>';
        var body = '';
        if (tab === 'tinh-nang-moi') {
          var newFeats = (p.features || []).concat(p.overview || []).filter(function (b) { return /tính năng mới/i.test(b.h || ''); });
          body = newFeats.length ? '<div class="pd-new">' + newFeats.map(plainBlock).join('') + '</div>' : '<p class="pd-empty">Chưa có tính năng mới cho sản phẩm này.</p>';
        }
        if (tab === 'tinh-nang') body = featureTab(p);
        if (tab === 'gia') body = pricingHTML(p);
        if (tab === 'khach-hang') {
          var cust = (p.overview || []).filter(function (b) { return b.t === 'cust'; })[0];
          body = cust ? '<ul class="cu-list">' + cust.items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>' : '<p class="pd-empty">Chưa có khách hàng cho sản phẩm này.</p>';
        }
        if (tab === 'tai-lieu') {
          var nDoc = productNews(p.slug).filter(function(n){ return n[2]==='tailieu'; });
          if (nDoc.length) { body += '<div class="doclist pdoc-list">' + nDoc.map(newsRowWithDl).join('') + '</div><nav class="job-pager" id="pdoc-pager" aria-label="Phân trang tài liệu"></nav>'; pdocPage = 1; pdocAll = false; setTimeout(pdocRender); }
          if (!body) body = '<p class="pd-empty">Chưa có tài liệu cho sản phẩm này.</p>';
                  }
        if (tab === 'video') {
          var r = p.res || {};
          var vids = r.videos || [];
          body = vids.length ? '<section class="blk"><div class="grid g3">' + vids.map(videoCard).join('') + '</div></section>' : '<p class="pd-empty">Chưa có video cho sản phẩm này.</p>';
        }
        return hero + sub + '<section class="sec-s"><div class="wrap">' + body + '</div></section>' +
          (isDir ? ctaBand(isDir ? 'Trao đổi về ' + p.name : 'Trải nghiệm ' + p.name, isDir ? 'Đăng ký để SmartBooks trình bày mô hình giải pháp phù hợp với đơn vị.' : 'Đăng ký dùng thử hoặc đặt lịch để SmartBooks trình diễn sản phẩm tại đơn vị.', p.slug).replace("Đăng ký dùng thử", "Đăng ký tư vấn") : ctaBand(isDir ? 'Trao đổi về ' + p.name : 'Trải nghiệm ' + p.name, isDir ? 'Đăng ký để SmartBooks trình bày mô hình giải pháp phù hợp với đơn vị.' : 'Đăng ký dùng thử hoặc đặt lịch để SmartBooks trình diễn sản phẩm tại đơn vị.', p.slug));
      }

var pdocPage = 1, pdocAll = false;
function pdocRender() {
  if (!$('#pdoc-pager')) return;
  pdocPage = showPage($$('.pdoc-list > *'), function () { return true; }, pdocPage, pdocAll, $('#pdoc-pager'), document.createElement('p'));
}
document.addEventListener('click', function (e) {
  if (!e.target.closest('#pdoc-pager')) return;
  var b = e.target.closest('[data-page]');
  if (b) pdocPage = +b.getAttribute('data-page');
  if (e.target.closest('[data-all]')) pdocAll = true;
  pdocRender();
});
