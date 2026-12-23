/* js/nav.js */
'use strict';

function renderHeader() {
  document.getElementById('hdr').innerHTML = `
    <div class="wrap hdr-in">
      <a class="logo" href="#/" aria-label="SmartBooks – Trang chủ"><img src="assets/logo-smartbooks.png"
          alt="SmartBooks" width="288" height="22"></a>
      <nav class="mainnav" aria-label="Điều hướng chính">
        <ul class="nav">
          <li><button class="nav-a" type="button" data-menu="mega" data-top="sp" aria-expanded="false"
              aria-controls="mega">Sản phẩm <svg class="chev" viewBox="0 0 10 10" aria-hidden="true">
                <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" />
              </svg></button></li>
          <li><a class="nav-a" data-top="gp" href="#/giai-phap">Giải pháp</a></li>
          <li><button class="nav-a" type="button" data-menu="drop-tn" data-top="tn" aria-expanded="false"
              aria-controls="drop-tn">Tin tức &amp; Tài liệu <svg class="chev" viewBox="0 0 10 10" aria-hidden="true">
                <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" />
              </svg></button>
            <div class="drop" id="drop-tn">
              <div class="drop-sub">
                <a href="#/tin-tuc-tai-lieu/noi-bo">Tin tức <span aria-hidden="true">▾</span></a>
                <div class="drop-fly">
                  <a href="#/tin-tuc-tai-lieu/noi-bo">Tin tức nội bộ</a>
                  <a href="#/tin-tuc-tai-lieu/chinh-sach">Chính sách pháp luật</a>
                </div>
              </div>
              <a href="#/tin-tuc-tai-lieu/tai-lieu">Tài liệu</a>
              <a href="#/tin-tuc-tai-lieu/video">Video</a>
            </div>
          </li>
          <li><a class="nav-a" data-top="ve" href="#/ve-smartbooks">Giới thiệu</a></li>
          <li><a class="nav-a" data-top="td" href="#/tuyen-dung">Tuyển dụng</a></li>
          <li><a class="nav-a" data-top="lh" href="#/lien-he">Liên hệ</a></li>
        </ul>
      </nav>
      <div class="hdr-cta"><a class="btn btn-o btn-sm" href="#/dang-nhap">Đăng nhập</a><a class="btn btn-p btn-sm"
          href="#/dat-lich-demo">Đặt lịch demo</a></div>
      <button class="burger" id="burger" type="button" aria-expanded="false" aria-controls="drawer"
        aria-label="Mở menu"><span></span><span></span><span></span></button>
    </div>
    <div class="mega" id="mega"></div>
  `;
}

/* ---------- Header / menu ---------- */
function buildMega() {
        $('#mega').innerHTML = '<div class="mega-list">' + productsOrdered().map(function (p) {
          return '<a href="#/san-pham/' + p.slug + '">' + esc(p.name) + (p.badge === 'new' ? badge(p) : '') + '</a>';
        }).join('') + '</div>';

        var sub = productsOrdered().map(function (p) { return '<a href="#/san-pham/' + p.slug + '">' + esc(p.name) + '</a>'; }).join('');
        $('#drawer').innerHTML =
          '<details><summary>Sản phẩm</summary><div class="sub"><a href="#/san-pham">Tất cả sản phẩm</a>' + sub + '</div></details>' +
          '<a href="#/giai-phap">Giải pháp</a>' +
          '<details><summary>Tin tức &amp; Tài liệu</summary><div class="sub">' +
          '<a href="#/tin-tuc-tai-lieu">Tất cả tin tức &amp; tài liệu</a><a href="#/tin-tuc-tai-lieu/noi-bo">Tin tức</a>' +
          '<div style="padding-left:16px"><a href="#/tin-tuc-tai-lieu/noi-bo">Tin tức nội bộ</a><a href="#/tin-tuc-tai-lieu/chinh-sach">Chính sách pháp luật</a></div>' +
          '<a href="#/tin-tuc-tai-lieu/tai-lieu">Tài liệu</a>' +
          '<a href="#/tin-tuc-tai-lieu/video">Video</a>' +
          '</div></details>' +
          '<a href="#/ve-smartbooks">Giới thiệu</a>' +
          '<a href="#/tuyen-dung">Tuyển dụng</a>' +
          '<a href="#/lien-he">Liên hệ</a>' +
          '<div class="cta"><a class="btn btn-o" href="#/dang-nhap">Đăng nhập</a><a class="btn btn-p" href="#/dat-lich-demo">Đặt lịch demo</a><a class="btn btn-w" style="border-color:var(--line)" href="tel:19001821">Gọi ' + SITE.hotline + '</a></div>';
      }

function closeMenus() {
        $$('[data-menu]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
        $('#mega').classList.remove('open'); $$('.drop').forEach(function (d) { d.classList.remove('open'); });
      }

function bindHoverMenu(b, link) {
  var mega = $('#' + b.getAttribute('data-menu')), timer = null;
  var open = function () {
    clearTimeout(timer); closeMenus();
    b.setAttribute('aria-expanded', 'true'); mega.classList.add('open');
    if (mega.id !== 'mega') return;
    var hdr = mega.offsetParent ? mega.offsetParent.getBoundingClientRect() : { left: 0, width: window.innerWidth };
    mega.style.left = Math.max(16, Math.min(b.getBoundingClientRect().left - hdr.left, hdr.width - mega.offsetWidth - 16)) + 'px';
  };
  var later = function () { clearTimeout(timer); timer = setTimeout(closeMenus, 200); };
  b.addEventListener('click', function (e) { e.stopPropagation(); clearTimeout(timer); closeMenus(); location.hash = link; });
  b.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') open(); });
  b.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown') { e.preventDefault(); open(); mega.querySelector('a').focus(); } });
  b.addEventListener('pointerleave', later);
  mega.addEventListener('pointerenter', function () { clearTimeout(timer); });
  mega.addEventListener('pointerleave', later);
  mega.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenus(); });
}

function bindHeader() {
        $$('[data-menu]').forEach(function (b) {
          var link = { mega: '#/san-pham', 'drop-tn': RES }[b.getAttribute('data-menu')];
          if (link) { bindHoverMenu(b, link); return; }
          b.addEventListener('click', function (e) {
            e.stopPropagation();
            var id = b.getAttribute('data-menu'), el = $('#' + id), open = b.getAttribute('aria-expanded') === 'true';
            closeMenus();
            if (!open) { b.setAttribute('aria-expanded', 'true'); el.classList.add('open'); }
          });
        });
        document.addEventListener('click', function (e) { if (!e.target.closest('.mega, .drop')) closeMenus(); });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeMenus(); toggleDrawer(false); } });
        $('#burger').addEventListener('click', function () { toggleDrawer($('#burger').getAttribute('aria-expanded') !== 'true'); });
      }

function toggleDrawer(on) {
        $('#burger').setAttribute('aria-expanded', on ? 'true' : 'false');
        $('#burger').setAttribute('aria-label', on ? 'Đóng menu' : 'Mở menu');
        $('#drawer').classList.toggle('open', on);
        document.body.style.overflow = on ? 'hidden' : '';
      }

function setActiveNav(top) {
        $$('.nav-a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-top') === top); });
      }

/* ---------- Footer ---------- */
var ICO = {
  zalo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5C6.2 2.5 1.5 6.4 1.5 11.2c0 2.7 1.5 5.1 3.8 6.7L4.4 21.5l3.9-2.1c1.1.3 2.2.4 3.7.4 5.8 0 10.5-3.9 10.5-8.7S17.8 2.5 12 2.5z" fill="currentColor"/><text x="12" y="15" text-anchor="middle" font-size="7.5" font-weight="700" font-family="Arial" fill="#0068FF">Zalo</text></svg>',
  facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4h-3V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z" fill="currentColor"/></svg>',
  youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" fill="currentColor"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .5 0 .8.1V9.1a6.3 6.3 0 1 0 5.5 6.3V8.9a8 8 0 0 0 4.7 1.5V7a4.7 4.7 0 0 1-4.7-4.7z" fill="currentColor"/></svg>'
};
var socials = [
  { k: 'zalo', n: 'Zalo', href: 'https://zalo.me/0936334366' },
  { k: 'facebook', n: 'Facebook', href: 'https://facebook.com/smartbooks' },
  { k: 'youtube', n: 'YouTube', href: 'https://www.youtube.com/@SmartBooksMeeting' },
  { k: 'tiktok', n: 'TikTok', href: 'https://tiktok.com/@smartbooks.vn' }
];
/* Nút mạng xã hội có logo, dùng ở footer và trang Liên hệ */
function socialButtons() {
  return '<div class="ftr-soc">' + socials.map(function (s) {
    return '<a class="ftr-soc-' + s.k + '" href="' + s.href + '" target="_blank" rel="noopener" title="' + s.n + '" aria-label="' + s.n + ' SmartBooks">' + ICO[s.k] + '</a>';
  }).join('') + '</div>';
}

function renderFooter() {
        var main = SITE.offices.filter(function (o) { return o.name === 'Trụ sở chính'; })[0];
        var order = ['Đà Nẵng', 'TP. Hồ Chí Minh'];
        var branches = SITE.offices.filter(function (o) { return o.name !== 'Trụ sở chính'; })
          .sort(function (a, b) { return order.indexOf(a.name) - order.indexOf(b.name); });
        var telLinks = function (phones) { return phones.map(function (t) { return '<a href="tel:' + t.replace(/\s/g, '') + '">' + t + '</a>'; }).join(' / '); };
        var col = function (title, addr, rows) { return '<div class="ftr-col"><b>' + esc(title) + '</b><p>' + esc(addr) + '</p>' + rows.map(function (r) { return '<p><span>' + r[0] + '</span> ' + r[1] + '</p>'; }).join('') + '</div>'; };
        var head = '<div class="ftr-logo"><a class="flogo" href="#/"><img src="' + IMG.logo + '" alt="SmartBooks" width="200" height="16"></a></div><div class="ftr-cols">' +
          col('Công ty TNHH SmartBooks', main.addr, [['Hotline', '<a href="tel:19001821">' + SITE.hotline + '</a>'], ['Email', '<a href="mailto:' + SITE.email + '">' + SITE.email + '</a>'], ['Website', '<a href="' + SITE.old + '">smartbooks.vn</a>']]) +
          branches.map(function (o) { return col(o.name, o.addr, [['Hotline', telLinks(o.phones)]]); }).join('') + '</div>';
        var social = socialButtons();
        $('#ftr').innerHTML = '<div class="wrap">' + head +
          '<div class="ftr-b"><span>© ' + new Date().getFullYear() + ' Công ty TNHH SmartBooks</span>' + social + '</div></div>';
      }

(function initNav() {
  renderHeader();
  buildMega();
  renderFooter();
  bindHeader();
})();
