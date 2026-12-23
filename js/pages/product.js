/* js/pages/product.js */
'use strict';

/* ---------- Pricing ---------- */
function pricingHTML(p) {
        if (!isPriced(p.slug)) {
          return '<section class="blk"><div class="quote"><div><div class="qv">Liên hệ báo giá</div>' +
            '<p class="mb0">SmartBooks tư vấn phương án và báo giá theo nhu cầu, quy mô của từng đơn vị. Gọi tổng đài <a href="tel:19001821"><b>' + SITE.hotline + '</b></a> hoặc gửi yêu cầu.</p></div>' +
            '<div style="display:grid;gap:10px"><a class="btn btn-p" href="#/dat-lich-demo?sp=' + p.slug + '&amp;hinh-thuc=bao-gia">Yêu cầu báo giá</a><a class="btn btn-o" href="#/dat-lich-demo?sp=' + p.slug + '&amp;hinh-thuc=dung-thu">' + (p.badge === 'idea' ? 'Đăng ký tư vấn' : 'Đăng ký dùng thử') + '</a></div></div></section>';
        }
        return '<section class="blk"><p class="muted">Thuê bao dịch vụ theo năm · Tính phí theo số người sử dụng của đơn vị</p>' +
          '<div class="price-grid"><div class="price"><span class="pk">Người dùng đầu tiên</span><div class="pv">' + fmt(PRICING.first) + '</div><div class="pu">/người/năm</div><ul><li>Áp dụng cho người dùng thứ nhất của đơn vị</li><li>Thanh toán theo năm</li></ul><a class="btn btn-p" href="#/dat-lich-demo?sp=' + p.slug + '&amp;hinh-thuc=dung-thu">Dùng thử ngay</a></div>' +
          '<div class="price hl"><span class="pk">Từ người dùng thứ 2</span><div class="pv">' + fmt(PRICING.next) + '</div><div class="pu">/người/năm</div><ul><li>Bằng 50% giá người dùng đầu tiên</li><li>Áp dụng cho mỗi người dùng tăng thêm</li></ul><a class="btn btn-p" href="#/dat-lich-demo?sp=' + p.slug + '&amp;hinh-thuc=dung-thu">Dùng thử ngay</a></div>' +
          '<div class="price"><span class="pk">Đơn vị quy mô lớn</span><div class="pv">Liên hệ</div><div class="pu">báo giá theo đơn vị</div><ul><li>Mức giá xây dựng theo nhu cầu, quy mô của từng đơn vị</li><li>Tổng đài: ' + SITE.hotline + '</li></ul><a class="btn btn-o" href="#/dat-lich-demo?sp=' + p.slug + '&amp;hinh-thuc=bao-gia">Yêu cầu báo giá</a></div></div>' +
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
  return '<h1 class="sr">Sản phẩm</h1><section class="sec-s"><div class="wrap">' + filterBar('prod-q', 'Tìm sản phẩm...', groups) + '<div class="prow-grid">' + productsOrdered().map(function (p) {
      return '<a class="prod-card prow" data-group="' + p.group + '" data-text="' + esc((p.name + ' ' + p.short).toLowerCase()) + '" href="#/san-pham/' + p.slug + '">' +
        '<span class="prow-logo" style="--c:' + p.color + '"><i>' + esc(p.mono) + '</i>' + (p.logo ? '<img src="' + p.logo + '" alt="" loading="lazy" onerror="this.remove()">' : '') + '</span>' +
        '<span class="prow-b"><b>' + esc(p.name) + '</b><span>' + esc(p.short) + '</span><em>Xem chi tiết →</em></span></a>';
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

/* Đoạn giới thiệu ở đầu trang từng sản phẩm */
var HERO = {
  "pfmis": "PFMIS Ecosystem là hệ thống quản lý tài chính công dành cho chính quyền và đơn vị dùng ngân sách. Đơn vị lập dự toán, theo dõi thu chi, đầu tư, mua sắm, tài sản và quyết toán trên cùng một nền tảng.",
  "pabmis": "PABMIS Ecosystem là nền tảng quản lý dự án đầu tư công, một thành phần của PFMIS Ecosystem. Cơ quan quản lý và ban quản lý dự án theo dõi vốn, tiến độ, thanh toán đến khi dự án được quyết toán.",
  "project-finance": "SmartBooks Project Finance 2025 là phần mềm kế toán dành cho ban quản lý dự án đầu tư công. Kế toán lập chứng từ, theo dõi vốn và hợp đồng, giao dịch với Kho bạc và lập báo cáo theo quy định.",
  "anu-online": "SmartBooks Anu Online là phần mềm kế toán trên nền web dành cho đơn vị hành chính sự nghiệp. Kế toán viên lập dự toán, hạch toán và lập báo cáo qua trình duyệt mà không phải cài đặt trên máy.",
  "plus-2018": "SmartBooks Plus 2018 là phần mềm kế toán hành chính sự nghiệp chạy trên máy đơn hoặc mạng nội bộ. Kế toán cập nhật chứng từ gốc, phần mềm ghi sổ, đối chiếu dự toán và lập báo cáo tài chính.",
  "plus-plus-2018": "SmartBooks Plus+ 2018 là phần mềm hợp nhất báo cáo tài chính cho đơn vị cấp I và cấp II. Đơn vị cấp trên nhận dữ liệu từ đơn vị trực thuộc và tổng hợp tự động, không phải cộng gộp bằng tay.",
  "sme-2017": "SmartBooks SME 2017 là phần mềm kế toán dành cho các doanh nghiệp có quy mô nhỏ và vừa. Kế toán ghi nhận chứng từ, theo dõi tiền, hàng hóa, công nợ và lập báo cáo theo chế độ Bộ Tài chính.",
  "smart-hospital": "Bệnh viện thông minh là mô hình giải pháp đề xuất để bệnh viện tiếp nhận và phục vụ người bệnh. Người bệnh liên lạc qua nhiều kênh, tự làm thủ tục, còn Ban Giám đốc theo dõi số liệu điều hành.",
  "truong-hoc-thong-minh": "Trường học thông minh là mô hình giải pháp đề xuất cho công tác quản lý, điều hành nhà trường. Nhà trường liên lạc với phụ huynh, ghi nhận chuyên cần và tổng hợp số liệu cho Ban Giám hiệu."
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

/* Câu đầu làm nổi bật, các câu sau là phần giải thích */
function heroText(t) {
  var i = t.indexOf('. ') + 1;
  return '<p class="pd-lead">' + esc(i ? t.slice(0, i) : t) + '</p>' + (i ? '<p class="pd-more">' + esc(t.slice(i + 1)) + '</p>' : '');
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
          heroText(HERO[p.slug]) +
          '<div class="ph-acts"><a class="btn btn-p" href="' + '#/dat-lich-demo?sp=' + p.slug + (isDir ? '&amp;hinh-thuc=dung-thu' : '') + '">' + cta + '</a></div></div>' +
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
