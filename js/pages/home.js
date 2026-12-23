/* js/pages/home.js */
'use strict';

var SLIDES = [
        { k: 'top2026', h: 'Top 100 doanh nghiệp Công nghiệp, Thương mại, Dịch vụ Việt Nam tiêu biểu năm 2026', p: 'SmartBooks được vinh danh ngày 14/12/2026 tại Lễ tôn vinh do Bộ Công Thương tổ chức.', btn: 'Xem giải thưởng' },
        { k: 'sk2025', h: 'PABMIS Ecosystem được trao giải Sao Khuê 2025', p: 'Lĩnh vực "Quản trị, Điều hành", nhóm "Chính phủ, Chính quyền, Khu vực công".', btn: 'Xem giải thưởng' },
        { k: 'top2016', h: 'Giải thưởng Thương mại dịch vụ Việt Nam 2016 (Vietnam Top Trade Services Awards 2016)', p: 'SmartBooks là một trong 82 doanh nghiệp thương mại, dịch vụ tiêu biểu được Bộ Công Thương trao giải; lễ trao giải tổ chức ngày 22/4/2017.', btn: 'Xem giải thưởng' },
        { k: 'sk2016', h: 'Giải thưởng Sao Khuê 2016', p: 'Phần mềm quản lý dự án và ngân sách PABMIS được vinh danh trong lĩnh vực Chính phủ điện tử. Đơn vị trao: Hiệp hội Phần mềm và Dịch vụ CNTT Việt Nam.', btn: 'Xem giải thưởng' }
      ];

function heroSlider() {
        var sl = SLIDES.map(function (s, i) {
          var a = AWARDS[s.k], img = s.img || (a && a.img), href = s.href || '#/ve-smartbooks/giai-thuong?gt=' + s.k;
          return '<a class="hs-s' + (s.img ? ' hs-shot' : '') + '" href="' + href + '" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + ' / ' + SLIDES.length + ': ' + esc(s.h) + '"' + (i ? ' aria-hidden="true" tabindex="-1"' : '') + '>' +
            '<span class="hs-ph" aria-hidden="true">' + icon('award') + '</span>' +
            (img ? '<img src="' + img + '" alt="' + esc(s.img ? 'Giao diện PFMIS Ecosystem' : (a ? a.alt : s.h)) + '" ' + (i ? 'loading="lazy" ' : '') + 'onerror="this.remove()">' : '') +
            '<div class="hs-c"><h2>' + esc(s.h) + '</h2><p>' + esc(s.p) + '</p><span class="btn btn-p btn-sm">' + esc(s.btn) + ' →</span></div></a>';
        }).join('');
        return '<section class="hs" aria-roledescription="carousel" aria-label="Tin nổi bật"><div class="hs-track" aria-live="off">' + sl + '</div>' +
          '<button type="button" class="hs-btn hs-prev" data-hs="-1" aria-label="Trang trước">‹</button><button type="button" class="hs-btn hs-next" data-hs="1" aria-label="Trang sau">›</button>' +
          '<div class="hs-dots">' + SLIDES.map(function (s, i) { return '<button type="button" data-hs-go="' + i + '" aria-label="Đến trang ' + (i + 1) + '"' + (i ? '' : ' aria-current="true"') + '></button>'; }).join('') + '</div></section>';
      }

var CUST_ROW1 = [['Văn phòng Chính phủ', 'bank'], ['Văn phòng Trung ương Đảng', 'bank'], ['Bộ Tài chính', 'bank'], ['Tổng cục Thuế', 'bank'], ['Bộ Nông nghiệp', 'bank'], ['Bộ Xây dựng', 'bank'], ['Đài Truyền hình Việt Nam', 'spark'], ['Bộ Y tế', 'bank'], ['Bộ Giao thông vận tải', 'bank']];

var CUST_ROW2 = ['Lai Châu', 'Thái Nguyên', 'Bắc Kạn', 'Hà Giang', 'Gia Lai', 'Khánh Hòa', 'Vĩnh Phúc', 'Hòa Bình', 'Bắc Ninh', 'Hà Tĩnh', 'Nghệ An', 'Đà Nẵng', 'Kiên Giang', 'Cà Mau'];

function marquee(items, rev) {
        var one = items.map(function (c) { return '<li class="mq-i"><span class="mq-e">' + icon(c[1]) + '</span><span>' + esc(c[0]) + '</span></li>'; }).join('');
        return '<div class="mq' + (rev ? ' mq-rev' : '') + '"><ul class="mq-t">' + one + '</ul><ul class="mq-t" aria-hidden="true">' + one + '</ul></div>';
      }

function pHome() {
        var latest = [NEWS[0], NEWS[1], NEWS[6], NEWS[9]];
        var head = function (title, href, linkText, sub) {
          return '<div class="sec-head"><div><h2 class="mb0">' + esc(title) + '</h2>' +
            (sub ? '<p class="sh-sub">' + esc(sub) + '</p>' : '') + '</div>' +
            (href ? '<a class="link-arrow" href="' + href + '">' + esc(linkText) + '</a>' : '') + '</div>';
        };

        /* ---- Hero ---- */
        var hero = '<section class="bs-hero"><div class="wrap bs-hero-in">' +
          '<div class="bs-hero-l">' +
          '<h1 class="bs-h1 bs-h1-main">Giải pháp số cho <span style="color:var(--pr)">tài chính công, đầu tư công</span> và <span style="color:#008000">kế toán</span></h1>' +
          '<p class="bs-lead bs-lead-ruled">SmartBooks phát triển hệ sinh thái phần mềm quản lý tài chính công, quản lý dự án đầu tư công và kế toán cho cơ quan nhà nước, đơn vị hành chính sự nghiệp và doanh nghiệp.</p>' +
          '<div class="bs-cta"><a class="btn btn-p" href="#/dat-lich-demo?hinh-thuc=dung-thu">Đăng ký dùng thử</a>' +
          '<a class="btn btn-g" href="#/san-pham">Xem sản phẩm</a></div>' +
          '</div>' +
          '<div class="bs-hero-r"><div class="bs-shot"><div class="bs-shot-bar"><i class="bs-dot" data-i="0" style="cursor:pointer;background:var(--or-d)"></i><i class="bs-dot" data-i="1" style="cursor:pointer;background:#CBD5E1"></i><i class="bs-dot" data-i="2" style="cursor:pointer;background:#CBD5E1"></i><span id="bsShotLbl">PFMIS Đầu tư công</span></div>' +
          '<div style="position:relative;overflow:hidden;background:#fff">' +
          '<img class="bs-shot-img" src="assets/pfmis-dautucong.png" alt="PFMIS Đầu tư công" width="1000" height="452" loading="eager" decoding="async" style="display:block;width:100%;height:auto;object-fit:contain;background:#fff;transition:opacity .45s ease;opacity:1">' +
          '<img class="bs-shot-img" src="assets/pfmis-muasamcong.png" alt="PFMIS Mua sắm công" width="1000" height="452" loading="lazy" decoding="async" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#fff;transition:opacity .45s ease;opacity:0">' +
          '<img class="bs-shot-img" src="assets/pabmis_sanpham.png" alt="PABMIS Ecosystem" width="1000" height="452" loading="lazy" decoding="async" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#fff;transition:opacity .45s ease;opacity:0">' +
          '</div></div></div>' +
          '</div></section>';

        /* ---- Ticker ---- */
        var TICK = [
          ['PFMIS Ecosystem', 'bank'], ['PABMIS Ecosystem', 'tool'], ['SmartBooks Project Finance', 'ledger'],
          ['SmartBooks Anu Online', 'ledger'], ['SmartBooks Plus 2018', 'ledger'], ['SmartBooks Plus+ 2018', 'ledger'],
          ['SmartBooks SME 2017', 'case'], ['Bệnh viện thông minh', 'shield'], ['Trường học thông minh', 'users']
        ];
        var TICK2 = [
          ['Kế hoạch vốn trung hạn', 'spark'], ['Kế hoạch vốn hàng năm', 'spark'], ['Thẩm định, phê duyệt', 'spark'],
          ['Đấu thầu', 'spark'], ['Giải phóng mặt bằng', 'spark'], ['Khối lượng, tiến độ', 'spark'],
          ['Giải ngân, thanh toán', 'spark'], ['Quyết toán dự án', 'spark'], ['Mua sắm theo dự toán', 'spark'],
          ['Báo cáo tài chính', 'spark'], ['Ký số', 'spark'], ['Kết nối Kho bạc', 'spark']
        ];
        var band = '<section class="bs-band">' +
          marquee(CUST_ROW1) +
          marquee(CUST_ROW2.map(function (t) { return ['Tỉnh ' + t, 'pin']; }).concat([['Hà Nội', 'pin'], ['TP. Hồ Chí Minh', 'pin']]).slice(0, 14), true) +
          '</section>';

        /* ---- Sản phẩm ---- */
        var TOP4 = ['pfmis', 'pabmis', 'anu-online', 'project-finance'];
        var prodCards = TOP4.map(function(slug) {
          var p = P[slug];
          if (!p) return '';
          return '<a class="card pcard" href="#/san-pham/' + p.slug + '">' +
            prodVisual(p) +
            '<div class="pc-b"><h3>' + esc(p.name) + (p.badge === 'new' ? ' <span class="pill pill-or">Mới</span>' : '') + '</h3>' +
            '<p>' + esc(p.short) + '</p>' +
            '<div class="pc-foot"><span class="link-arrow">Chi tiết</span></div></div></a>';
        }).join('');
        var products = '<section class="sec"><div class="wrap">' +
          head('Sản phẩm nổi bật', '#/san-pham', 'Tất cả sản phẩm') +
          '<div class="grid g4">' + prodCards + '</div></div></section>';
        /* ---- Lĩnh vực ---- */
        var FIELDS = [
          { t: 'Cơ quan quản lý tài chính, đầu tư', d: 'Thẩm định, phê duyệt hồ sơ và kế hoạch vốn.', img: 'assets/eco/eco-pfmis.png', href: '#/giai-phap' },
          { t: 'Chủ đầu tư, Ban quản lý dự án', d: 'Hợp đồng, khối lượng, giải ngân, kế toán dự án.', img: 'assets/eco/eco-pabmis.png', href: '#/giai-phap' },
          { t: 'Đơn vị hành chính sự nghiệp', d: 'Dự toán, thu chi, quyết toán, hợp nhất báo cáo.', img: 'assets/eco/eco-hcsn.png', href: '#/giai-phap' },
          { t: 'Doanh nghiệp nhỏ và vừa', d: 'Kế toán, kho, tài sản, tiền lương và thuế.', img: 'assets/eco/eco-sme.png', href: '#/giai-phap' },
          { t: 'Bệnh viện, cơ sở khám chữa bệnh', d: 'Mô hình bệnh viện thông minh, IoT và IOC.', img: 'assets/eco/eco-benh-vien.png', href: '#/san-pham/smart-hospital' },
          { t: 'Nhà trường', d: 'Mô hình trường học thông minh, kết nối phụ huynh.', img: 'assets/eco/eco-nha-truong.png', href: '#/san-pham/truong-hoc-thong-minh' }
        ];
        var fields = '<section class="sec bs-soft"><div class="wrap">' +
          head('Linh hoạt đáp ứng nhiều nhóm đơn vị', '#/giai-phap', 'Tất cả giải pháp') +
          '<div class="sol-grid">' + FIELDS.map(function (f) {
            return '<a class="sol-card" href="' + f.href + '">' +
              '<div class="sol-card-media"><img src="' + f.img + '" alt="" loading="lazy" decoding="async">' +
              '<span class="sol-card-veil"></span><h3>' + esc(f.t) + '</h3></div>' +
              '<div class="sol-card-body"><p>' + esc(f.d) + '</p>' +
              '<span class="link-arrow">Tìm hiểu thêm</span></div></a>';
          }).join('') + '</div></div></section>';

        /* ---- Số liệu nổi bật ---- */
        var STATS = [
          { num: 19, disp: '19', suf: ' năm', lbl: 'Kinh nghiệm' },
          { num: 4000, disp: '4.000', suf: '+', lbl: 'Đơn vị sử dụng' },
          { num: 34, disp: '34', suf: '', lbl: 'Tỉnh, thành phố' }
        ];
        var figs = '<div class="bs-figs">' + STATS.map(function (x) {
          return '<div class="bs-fig"><span class="bs-fig-v"><b class="count-num" data-to="' + x.num + '" data-disp="' + x.disp + '">' + x.disp + '</b>' + esc(x.suf) + '</span>' +
            '<span class="bs-fig-l">' + esc(x.lbl) + '</span></div>';
        }).join('') + '</div>';
        var statsSec = '<section class="sec" style="padding:24px 0 0"><div class="wrap">' + figs + '</div></section>';

        /* ---- Ghi nhận ---- */
        var AWIMG = { top2026: 'assets/NAM_4198.JPG', sk2025: 'assets/saokhue.jpg' };
        var awSlides = AWARD_ORDER.map(function (k) {
          var a = AWARDS[k], src = AWIMG[k] || a.img || '';
          var m = /Đơn vị trao:\s*([^.]+)\./.exec(a.d || '');
          return '<div class="aw-slide"><a class="bs-aw" href="#/ve-smartbooks/giai-thuong?gt=' + k + '">' +
            '<div class="bs-aw-ph">' +
            '<div class="bs-aw-fb">' + icon('award') + '</div>' +
            (src ? '<img src="' + src + '" alt="' + esc(a.alt || a.name) + '" loading="lazy" decoding="async" onerror="this.style.display=\'none\'">' : '') +
            '<span class="bs-aw-y">' + esc(a.y) + '</span></div>' +
            '<div class="bs-aw-b"><h3>' + esc(a.name) + '</h3>' +
            (m ? '<p>' + esc(m[1].trim()) + '</p>' : '') + '</div></a></div>';
        }).join('');
        var awDots = AWARD_ORDER.map(function (k, i) {
          return '<button class="aw-dot' + (i === 0 ? ' active' : '') + '" data-ai="' + i + '" aria-label="Giải thưởng ' + (i + 1) + '"></button>';
        }).join('');
        var awards = '<section class="sec bs-soft"><div class="wrap">' +
          head('Được ghi nhận bởi các tổ chức uy tín', '#/ve-smartbooks/giai-thuong', 'Tất cả giải thưởng') +
          '<div class="aw-carousel" id="awCarousel"><div class="aw-track-wrap"><div class="aw-track" id="awTrack">' + awSlides + '</div></div>' +
          '<div class="aw-ctrl"><button class="aw-btn" id="awPrev" aria-label="Trước" disabled><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg></button>' +
          '<div class="aw-dots">' + awDots + '</div>' +
          '<button class="aw-btn" id="awNext" aria-label="Tiếp"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg></button></div></div>' +
          '</div></section>';

        /* ---- Báo chí ---- */
        var press = '<section class="sec"><div class="wrap">' +
          head('Báo chí nói về SmartBooks', '#/tin-tuc-tai-lieu/bao-chi', 'Tất cả bài báo') +
          '<div class="press-grid">' + PRESS.map(pressCard).join('') + '</div></div></section>';

        /* ---- Tin tức ---- */
        var news = '<section class="sec bs-soft"><div class="wrap">' +
          head('Tin tức và tập huấn', '#/tin-tuc-tai-lieu', 'Tất cả tin tức, tài liệu') +
          '<div class="grid g4">' + latest.map(function (n) { return newsCard(n, true); }).join('') + '</div></div></section>';

        setTimeout(function () {
          var imgs = document.querySelectorAll('.bs-shot-img');
          var dots = document.querySelectorAll('.bs-dot');
          var lbl = document.getElementById('bsShotLbl');
          if (!imgs.length) return;
          var titles = ['PFMIS Đầu tư công', 'PFMIS Mua sắm công', 'PABMIS Ecosystem'];
          function showShot(n) {
            imgs.forEach(function (im, k) { im.style.opacity = k === n ? '1' : '0'; });
            dots.forEach(function (d, k) { d.style.background = k === n ? 'var(--or-d)' : '#CBD5E1'; });
            if (lbl) lbl.textContent = titles[n];
          }
          dots.forEach(function (d, k) {
            d.addEventListener('click', function () { showShot(k); });
          });
          showShot(0);
        }, 0);
        return hero + statsSec + band + products +
          ctaBand('Bắt đầu với SmartBooks', 'Để lại thông tin, SmartBooks sẽ tư vấn sản phẩm và lộ trình phù hợp với đơn vị.');
      }
