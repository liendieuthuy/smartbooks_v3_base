/* js/components.js */
'use strict';

function newsCard(n, short) {
        var tags = n[5].map(function (s) { return P[s] ? '<span class="pill">' + esc(P[s].name) + '</span>' : ''; }).join('');
        return '<a class="ncard" href="' + newsUrl(n) + '" target="_blank" rel="noopener"><div class="ni">' + newsThumb(n) + '</div><div class="nb">' +
          '<div class="nm"><time>' + n[1] + '</time><span class="pill pill-or">' + TYPE[n[2]] + '</span>' + tags + '</div>' +
          '<h3>' + esc(n[3]) + '</h3>' + (!short && n[7] ? '<p>' + esc(n[7]) + '</p>' : '') + '<span class="ext">Đọc bài viết <span class="sr">(mở trang mới)</span>↗</span></div></a>';
      }

function newsRowWithDl(n) {
        return '<a class="nrow doc" href="' + newsUrl(n) + '" target="_blank" rel="noopener"><time>' + n[1] + '</time><h3>' + esc(n[3]) + '</h3><span class="dl"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Tải về<span class="sr"> (mở trang mới)</span></span></a>';
      }

function newsRow(n) {
        return '<a class="nrow" href="' + newsUrl(n) + '" target="_blank" rel="noopener"><time>' + n[1] + '</time><h3>' + esc(n[3]) + '</h3><span class="ext">Xem ↗<span class="sr"> (mở trang mới)</span></span></a>';
      }

function awardCard(k) {
        var a = AWARDS[k];
        var imgEl = a.img ? '<img src="' + a.img + '" alt="' + esc(a.alt) + '" loading="lazy" onerror="this.style.display=\'none\'">' : '';
        var fallback = '<div class="aw-ph"><span>' + icon('award') + '</span><span class="aw-ph-yr">' + esc(a.y) + '</span></div>';
        return '<a class="award" href="#/ve-smartbooks/giai-thuong?gt=' + k + '"><div class="aw-i">' + fallback + imgEl + '</div><div class="aw-b"><span class="yr">' + a.y + '</span><h4>' + esc(a.name) + '</h4><p>' + esc(a.d.substring(0, 80)) + '...</p></div></a>';
      }

function videoCard(v) {
  /* YouTube chặn khung nhúng (lỗi 153) khi trang mở trực tiếp từ file, nên lúc đó hiện ảnh bìa dẫn sang YouTube */
  var frame = location.protocol === 'file:'
    ? '<a class="vthumb" href="https://www.youtube.com/watch?v=' + v[0] + '" target="_blank" rel="noopener" aria-label="Xem trên YouTube: ' + esc(v[1]) + '"><img src="https://i.ytimg.com/vi/' + v[0] + '/hqdefault.jpg" alt=""></a>'
    : '<iframe src="https://www.youtube.com/embed/' + v[0] + '" title="' + esc(v[1]) + '" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
  return '<article class="vcard"><div class="vbox">' + frame + '</div><div class="vb"><h3>' + esc(v[1]) + '</h3><p>' + esc(v[2]) + ' · PABMIS Ecosystem</p></div></article>';
}

/* ---------- Block renderer ---------- */
function mockHTML(kind) {
        if (kind === 'hospital') {
          return '<div class="two"><figure class="mock" style="margin:0"><span class="mk-tag">MINH HỌA</span><div class="mk-ioc">' +
            '<div class="mk-side"><b>IOC · Bệnh viện thông minh</b><span class="on">Tổng thể toàn viện</span><span>Khám chữa bệnh</span><span>Bệnh án điện tử</span><span>Tài chính</span><span>Nhân sự, lịch trực</span><span>Dược – vật tư</span><span>Chất lượng, sự cố</span><span>Dịch vụ người bệnh</span></div>' +
            '<div class="mk-main"><div class="mk-kpis"><div>Lượt khám hôm nay<em></em></div><div>Người đang chờ khám<em></em></div><div>Cuộc gọi nhỡ<em></em></div><div>Phản ánh quá hạn<em></em></div></div>' +
            '<div class="mk-row"><div class="mk-panel"><b>Người chờ theo khu vực</b><div class="mk-bars"><span style="height:55%"></span><span style="height:80%"></span><span style="height:40%"></span><span style="height:65%"></span><span style="height:30%"></span><span style="height:50%"></span></div></div>' +
            '<div class="mk-panel mk-list"><b>Cảnh báo & giao việc</b><span>Chỉ số vượt ngưỡng</span><span>Nhiệm vụ sắp đến hạn</span><span>Nhiệm vụ quá hạn</span><span>Đã xử lý xong</span></div></div></div></div>' +
            '<figcaption class="muted" style="padding:10px 14px;font-size:13.5px">Minh họa dashboard Trung tâm điều hành IOC</figcaption></figure>' +
            '<figure class="mock" style="margin:0;display:grid;grid-template-columns:1fr 1fr;gap:0"><span class="mk-tag">MINH HỌA</span><div style="padding:18px;background:var(--bg2)"><div class="mk-phone"><b>App người bệnh</b><span>Đặt lịch khám</span><span>Kết quả khám</span><span>Nhắc tái khám, lĩnh thuốc</span><span>Danh bạ khoa, phòng ban</span><span>Tư vấn từ xa · Gọi qua internet</span></div></div>' +
            '<div class="mk-chat"><b style="display:block;margin-bottom:10px">Chatbot AI cho lãnh đạo</b><div class="q">Hôm nay tiếp nhận bao nhiêu lượt khám?</div><div class="a">Trả lời từ dữ liệu HIS, trong phạm vi quyền của người dùng…</div><div class="q">Khoa nào đang có nhiều người chờ nhất?</div><div class="q">Nhiệm vụ nào đang quá hạn?</div></div>' +
            '<figcaption class="muted" style="grid-column:1/-1;padding:10px 14px;font-size:13.5px">Minh họa App người bệnh và Chatbot AI cho lãnh đạo</figcaption></figure></div>';
        }
        return '<div class="two"><figure class="mock" style="margin:0"><span class="mk-tag">MINH HỌA</span><div class="mk-ioc">' +
          '<div class="mk-side"><b>Trung tâm điều hành nhà trường</b><span class="on">Tổng quan</span><span>Học sinh</span><span>Giáo viên</span><span>Lớp học</span><span>Thông báo</span><span>Tài chính</span><span>Cơ sở vật chất</span></div>' +
          '<div class="mk-main"><div class="mk-kpis"><div>Chuyên cần<em></em></div><div>Thông báo đã gửi<em></em></div><div>Ý kiến phụ huynh<em></em></div><div>Lớp học<em></em></div></div>' +
          '<div class="mk-panel"><b>Theo dõi theo khối, lớp</b><div class="mk-bars"><span style="height:70%"></span><span style="height:55%"></span><span style="height:85%"></span><span style="height:60%"></span><span style="height:75%"></span><span style="height:50%"></span><span style="height:65%"></span></div></div></div></div>' +
          '<figcaption class="muted" style="padding:10px 14px;font-size:13.5px">Minh họa Trung tâm điều hành nhà trường</figcaption></figure>' +
          '<figure class="mock" style="margin:0;padding:18px;background:var(--bg2)"><span class="mk-tag">MINH HỌA</span><div class="mk-phone"><b>Ứng dụng phụ huynh</b><span>Thông báo từ nhà trường</span><span>Thời khóa biểu</span><span>Kết quả học tập</span><span>Gửi ý kiến</span></div>' +
          '<figcaption class="muted" style="padding-top:12px;font-size:13.5px;text-align:center">Minh họa ứng dụng phụ huynh</figcaption></figure></div>';
      }

function block(b) {
        var h = b.h ? '<h2>' + esc(b.h) + '</h2>' : '';
        var body = '';
        switch (b.t) {
          case 'p': body = '<p class="lead mb0">' + b.text + '</p>'; break;
          case 'note': body = '<div class="note">' + b.text + '</div>'; break;
          case 'list': body = '<ul class="plist"' + (b.cols ? ' style="columns:2 320px;column-gap:32px"' : '') + '>' + b.items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>'; break;
          case 'vlist': body = '<ul class="vlist">' + b.items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>'; break;
          case 'aud': body = '<div class="aud">' + b.items.map(function (i) { return '<div class="card"><h4>' + esc(i[0]) + '</h4><p>' + esc(i[1]) + '</p></div>'; }).join('') + '</div>'; break;
          case 'chips': body = '<div class="chips">' + b.items.map(function (i) { return '<span class="chip">' + esc(i) + '</span>'; }).join('') + '</div>'; break;
          case 'flow': body = '<ol class="flow">' + b.items.map(function (i) { return '<li><span>' + esc(i) + '</span></li>'; }).join('') + '</ol>'; break;
          case 'fgroups': if (b.items.every(function (i) { return !i[1]; })) { body = (b.note ? '<p class="mod-note">' + esc(b.note) + '</p>' : '') + '<ol class="fgtags">' + b.items.map(function (i) { return '<li>' + esc(i[0]) + '</li>'; }).join('') + '</ol>'; break; } body = (b.note ? '<p class="mod-note">' + esc(b.note) + '</p>' : '') + '<ol class="fgroups"' + (b.plain ? ' style="counter-reset:none"' : '') + '>' + b.items.map(function (i) { return '<li' + (b.plain ? ' style="counter-increment:none"' : '') + '><h4' + (b.plain ? ' class="plain"' : '') + '>' + esc(i[0]) + '</h4>' + (i[1] ? '<p>' + esc(i[1]) + '</p>' : '') + '</li>'; }).join('') + '</ol>'; break;
          case 'law': {
            var li = b.items.map(function (i) { return '<li>' + esc(i) + '</li>'; });
            if (li.length > 8) {
              body = '<ul class="law">' + li.slice(0, 5).join('') + '</ul>' +
                '<details class="more law-more"><summary>Xem đầy đủ ' + li.length + ' văn bản</summary><div><ul class="law mb0">' + li.slice(5).join('') + '</ul></div></details>';
            } else { body = '<ul class="law">' + li.join('') + '</ul>'; }
            break;
          }
          case 'steps': body = '<div class="steps3">' + b.items.map(function (i, k) { return '<div><span class="st-n">' + (k + 1) + '</span><b>' + esc(i[0]) + '</b><small>' + esc(i[1]) + '</small></div>'; }).join('') + '</div>'; break;
          case 'module': body = (b.note ? '<p class="mod-note">' + esc(b.note) + '</p>' : '') + '<div class="mod">' +
            '<div class="mod-col"><h3>Luồng vận hành</h3><div class="mod-flow"><ol class="flow">' + b.flow.map(function (i) { return '<li><span>' + esc(i) + '</span></li>'; }).join('') + '</ol></div></div>' +
            '<div class="mod-col"><h3>Nhóm chức năng</h3><div class="mod-grid">' + b.fns.map(function (f, k) { return '<article><h4><i>' + (k < 9 ? '0' : '') + (k + 1) + '</i>' + esc(f[0]) + '</h4><p>' + esc(f[1]) + '</p></article>'; }).join('') + '</div></div>' +
            '</div>'; break;
          case 'kv': body = '<div class="kv">' + b.items.map(function (i) { return '<div><b>' + esc(i[0]) + '</b>' + esc(i[1]) + '</div>'; }).join('') + '</div>'; break;
          case 'two': body = '<div class="two">' + b.cols.map(function (c) { return '<div class="card"><h3>' + esc(c[0]) + '</h3><ul class="plist mb0">' + c[1].map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</div>'; break;
          case 'details': body = b.items.map(function (i, k) { return '<details class="more"' + (k === 0 ? ' open' : '') + '><summary>' + esc(i[0]) + '</summary><div><ul class="plist mb0">' + i[1].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div></details>'; }).join(''); break;
          case 'layers': body = '<div class="layers">' + b.items.map(function (l) { return '<div class="layer"><b>' + esc(l[0]) + '</b><div>' + l[1].map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div></div>'; }).join('') + '</div>'; break;
          case 'timeline': body = '<ol class="timeline">' + b.items.map(function (i) { return '<li><span class="ty">' + esc(i[0]) + '</span><div><h4>' + esc(i[1]) + '</h4><p>' + esc(i[2]) + '</p></div></li>'; }).join('') + '</ol>'; break;
          case 'shots': body = '<div class="shots">' + b.items.map(function (s) { return '<figure class="shot"><div class="frame"><div class="frame-bar"><i></i><i></i><i></i><span>' + esc(s[1]) + '</span></div><img src="' + s[0] + '" alt="' + esc(s[2]) + '" width="1200" height="542" loading="lazy"></div><figcaption>' + esc(s[1]) + '</figcaption></figure>'; }).join('') + '</div>'; break;
          case 'awards': body = '<div class="awards">' + b.items.map(awardCard).join('') + '</div>'; break;
          case 'cust':
            body = b.big ? '<details class="more" open><summary>Danh sách ' + b.items.length + ' đơn vị tiêu biểu</summary><div><ol class="cust-cols">' + b.items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ol></div></details>'
              : '<div class="chips">' + b.items.map(function (i) { return '<span class="chip">' + esc(i) + '</span>'; }).join('') + '</div>';
            if (b.note) body += '<p class="muted mt2 mb0">' + esc(b.note) + '</p>';
            break;
          case 'mock': body = mockHTML(b.kind); break;
        }
        return '<section class="blk">' + h + body + '</section>';
      }

function awardRow(k, i) {
        var a = AWARDS[k];
        var img = '<div class="aw-ph" aria-hidden="true"><span>' + icon('award') + '</span>' + esc(a.y) + '</div>' + (a.img ? '<img src="' + a.img + '" alt="' + esc(a.alt) + '" loading="lazy" onerror="this.remove()">' : '');
        var n = NEWS.filter(function (x) { return x[0] === a.n; })[0];
        return '<article class="awrow' + (i % 2 ? ' rev' : '') + '" id="aw-' + k + '" tabindex="-1"><div class="awrow-i">' + img + '</div><div class="awrow-b"><span class="yr">' + a.y + '</span><h3>' + esc(a.name) + '</h3><p>' + esc(a.d) + '</p>' +
          (n ? '<a class="link-arrow" href="' + newsUrl(n) + '" target="_blank" rel="noopener">Đọc bài viết<span class="sr"> (mở trang mới)</span></a>' : '') + '</div></article>';
      }

var GV = { 'tai-chinh-cong': ['#FFF1E7', '#FF8040'], 'ke-toan-hcsn': ['#EAF6EA', '#008000'], 'doanh-nghiep': ['#EEF1F4', '#52606D'], 'chuyen-doi-so': ['#FFF1E7', '#008000'] };

function prodVisual(p) {
        var c = GV[p.group] || GV['tai-chinh-cong'], illus = p.group === 'chuyen-doi-so';
        var shot = p.slug === 'pfmis' ? IMG.s0 : '';
        if (shot) return '<div class="pv pv-shot" style="--pv:' + c[0] + '"><img src="' + shot + '" alt="Giao diện ' + esc(p.name) + '" loading="lazy"></div>';
        var v = PRODUCTS.indexOf(p) % 4, f = c[1];
        var frame = '<rect x="40" y="22" width="240" height="136" rx="10" fill="#fff" stroke="' + f + '" stroke-opacity=".35"/><rect x="40" y="22" width="240" height="22" rx="10" fill="' + f + '" fill-opacity=".16"/><circle cx="54" cy="33" r="3.5" fill="' + f + '"/><circle cx="66" cy="33" r="3.5" fill="' + f + '" fill-opacity=".6"/><circle cx="78" cy="33" r="3.5" fill="' + f + '" fill-opacity=".3"/>';
        var bodies = [
          '<rect x="54" y="58" width="64" height="86" rx="6" fill="' + c[0] + '"/><rect x="128" y="58" width="138" height="12" rx="4" fill="' + f + '" fill-opacity=".22"/><rect x="128" y="78" width="108" height="8" rx="4" fill="#DDE3EA"/><rect x="128" y="94" width="122" height="8" rx="4" fill="#DDE3EA"/><rect x="128" y="116" width="26" height="28" rx="3" fill="' + f + '" fill-opacity=".85"/><rect x="160" y="104" width="26" height="40" rx="3" fill="' + f + '" fill-opacity=".55"/><rect x="192" y="124" width="26" height="20" rx="3" fill="' + f + '" fill-opacity=".35"/><rect x="224" y="110" width="26" height="34" rx="3" fill="' + f + '" fill-opacity=".7"/>',
          '<rect x="54" y="56" width="212" height="14" rx="4" fill="' + f + '" fill-opacity=".2"/><g fill="#DDE3EA"><rect x="54" y="78" width="212" height="9" rx="3"/><rect x="54" y="94" width="212" height="9" rx="3"/><rect x="54" y="110" width="212" height="9" rx="3"/><rect x="54" y="126" width="212" height="9" rx="3"/></g><rect x="54" y="78" width="70" height="9" rx="3" fill="' + f + '" fill-opacity=".6"/><rect x="54" y="110" width="110" height="9" rx="3" fill="' + f + '" fill-opacity=".45"/>',
          '<polyline points="56,138 96,112 134,122 176,84 218,96 262,64" fill="none" stroke="' + f + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><g fill="' + f + '"><circle cx="96" cy="112" r="4.5"/><circle cx="176" cy="84" r="4.5"/><circle cx="262" cy="64" r="4.5"/></g><rect x="54" y="144" width="212" height="4" rx="2" fill="#DDE3EA"/><rect x="54" y="54" width="60" height="8" rx="3" fill="' + f + '" fill-opacity=".25"/>',
          '<g stroke="' + f + '" stroke-opacity=".5" stroke-width="2"><line x1="160" y1="100" x2="94" y2="68"/><line x1="160" y1="100" x2="230" y2="68"/><line x1="160" y1="100" x2="94" y2="134"/><line x1="160" y1="100" x2="230" y2="134"/></g><circle cx="160" cy="100" r="17" fill="' + f + '"/><g fill="' + c[0] + '" stroke="' + f + '" stroke-width="2"><circle cx="94" cy="68" r="11"/><circle cx="230" cy="68" r="11"/><circle cx="94" cy="134" r="11"/><circle cx="230" cy="134" r="11"/></g>'
        ];
        var svg = '<svg viewBox="0 0 320 180" aria-hidden="true" focusable="false">' + frame + bodies[v] + '</svg>';
        return '<div class="pv" style="--pv:' + c[0] + '">' + svg + (p.logo ? '<img class="pv-logo" src="' + p.logo + '" alt="Hộp sản phẩm ' + esc(p.name) + '" loading="lazy" onerror="this.remove()">' : '') + (illus ? '<span class="pv-tag">Minh họa</span>' : '') + '</div>';
      }

function prodCard(p) {
        return '<a class="card pcard" href="#/san-pham/' + p.slug + '">' + prodVisual(p) + '<div class="pc-b"><h3>' + esc(p.name) + (p.badge === 'new' ? ' <span class="pill pill-or">Mới</span>' : '') + '</h3><p>' + esc(p.short) + '</p><div class="pc-foot"><span class="link-arrow">Chi tiết</span>' + (isPriced(p.slug) ? '<span class="pill">Từ ' + fmt(PRICING.first) + '/năm</span>' : '') + '</div></div></a>';
      }

function pressCard(a) {
        return '<a class="press-card" href="' + a.url + '" target="_blank" rel="noopener">' +
          '<div class="press-ph"><img src="' + a.img + '" alt="' + esc(a.title) + '" loading="lazy" onerror="this.style.display=\'none\'">' +
          '<div class="press-ph-fallback">' + icon('award') + '</div></div>' +
          '<span class="press-src">' + esc(a.src) + '</span>' +
          '<p class="press-title">' + esc(a.title) + '</p>' +
          '<span class="press-cta">Đọc bài viết ↗</span></a>';
      }
