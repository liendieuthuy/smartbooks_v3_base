/* js/pages/about.js — ít chữ, bố cục theo trang Công ty của MISA */
'use strict';

function pAbout() {
  var sec = function (title, body, id, more) {
    var link = !more ? '' : more.charAt(0) === '#' ? '<a class="link-arrow" href="' + more + '">Xem tất cả</a>' : '<button type="button" class="link-arrow" data-ab-all="' + more + '" aria-expanded="false">Xem tất cả</button>';
    return '<section class="ab-sec"' + (id ? ' id="' + id + '"' : '') + '><div class="ab-hd"><h2>' + title + '</h2>' + link + '</div>' + body + '</section>';
  };
  var stages = [
    ['2007', 'Thành lập SmartBooks', 'case'],
    ['2014 – 2016', 'Sao Khuê, Top Trade Services', 'award'],
    ['2018', 'Chuyển giao PABMIS tại Khánh Hòa', 'users'],
    ['2024 – 2025', 'Tập huấn TT 24/2024, Sao Khuê 2025', 'book'],
    ['2026', 'PFMIS Ecosystem, Top 100 tiêu biểu', 'spark']
  ];
  var custs = [];
  ['pabmis', 'project-finance', 'plus-2018'].forEach(function (slug) {
    P[slug].overview.filter(function (x) { return x.t === 'cust'; })[0].items.forEach(function (i) { if (custs.indexOf(i) < 0) custs.push(i); });
  });
  var chips = function (list) { return list.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join(''); };
  var servs = [['users', 'Hướng dẫn sử dụng phần mềm'], ['phone', 'Tư vấn, hỗ trợ khách hàng'], ['book', 'Tập huấn chuyên môn nghiệp vụ'], ['ledger', 'Dịch vụ nhập liệu'], ['spark', 'Tư vấn dự án công nghệ thông tin']];

  return '<h1 class="sr">Giới thiệu SmartBooks</h1><div class="wrap ab">' +
    '<header class="ab-intro"><h2>Giải pháp số cho tài chính công và đầu tư công</h2><p>Thành lập từ năm 2007, SmartBooks chuyên nghiên cứu, phát triển phần mềm kế toán, tài chính công và quản lý dự án đầu tư công cho doanh nghiệp, ban quản lý dự án và đơn vị hành chính sự nghiệp.</p></header>' +
    '<div class="bs-figs ab-figs">' + [['19', 19, ' năm', 'Kinh nghiệm'], ['4.000', 4000, '+', 'Đơn vị sử dụng'], ['34', 34, '', 'Tỉnh, thành phố'], ['10', 10, '', 'Bộ, ngành Trung ương']].map(function (s) { return '<div class="bs-fig"><span class="bs-fig-v"><b class="count-num" data-to="' + s[1] + '" data-disp="' + s[0] + '">' + s[0] + '</b>' + s[2] + '</span><span class="bs-fig-l">' + s[3] + '</span></div>'; }).join('') + '</div>' +
    sec('Sản phẩm nổi bật', '<div class="pl-grid">' + ['pfmis', 'pabmis', 'project-finance', 'anu-online'].map(function (slug) {
      var p = P[slug];
      return '<a class="pl-card" href="#/san-pham/' + slug + '"><span class="pl-img"><img src="' + productImg(slug, 's0') + '" alt="" loading="lazy"></span><span class="pl-b"><b>' + esc(p.name) + '</b><span>' + esc(p.short) + '</span><em>Xem chi tiết →</em></span></a>';
    }).join('') + '</div>', '', '#/san-pham') +
    sec('Dịch vụ tiêu biểu', '<ul class="ab-servs">' + servs.map(function (s) { return '<li><a href="#/giai-phap"><span>' + icon(s[0]) + '</span>' + s[1] + '</a></li>'; }).join('') + '</ul>', '', '#/giai-phap') +
    sec('Các mốc phát triển', '<ol class="ab-road">' + stages.map(function (s, i) { return '<li style="--i:' + i + '"><span class="ab-ic">' + icon(s[2]) + '</span><small>Giai đoạn ' + (i + 1) + '</small><b>' + s[0] + '</b><p>' + s[1] + '</p></li>'; }).join('') + '</ol>') +
    sec('Giải thưởng đạt được', '<div class="ab-awards">' + AWARD_ORDER.slice(0, 4).map(function (k) {
      var a = AWARDS[k];
      return '<a class="ab-award" ' + awardHref(k) + '><img src="' + a.img + '" alt="" loading="lazy"><b>' + esc(a.name.replace(/ \(.*\)$/, '')) + '</b></a>';
    }).join('') + '</div>', 'giai-thuong', RES + '/giai-thuong') +
    sec('Khách hàng tiêu biểu', marquee(CUST_ROW1) + marquee(CUST_ROW2.map(function (t) { return ['Tỉnh ' + t, 'pin']; }), true) +
      '<ul class="cu-list" id="ab-clients" hidden>' + chips(custs) + '</ul>', 'khach-hang', 'ab-clients') +
    '</div>';
}

document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-ab-all]'); if (!b) return;
  var list = document.getElementById(b.getAttribute('data-ab-all'));
  list.hidden = !list.hidden;
  b.textContent = list.hidden ? 'Xem tất cả' : 'Thu gọn';
  b.setAttribute('aria-expanded', list.hidden ? 'false' : 'true');
});
