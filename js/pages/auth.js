/* js/pages/auth.js — đăng nhập / đăng ký. Chưa có máy chủ tài khoản: mật khẩu không được gửi hay lưu lại. */
'use strict';

function pAuth(mode) {
  var reg = mode === 'dang-ky';
  var pass = function (id, label, auto) {
    return '<div class="fld"><label for="' + id + '">' + label + ' <span class="req" aria-hidden="true">*</span></label><div class="au-pass"><input id="' + id + '" type="password" required autocomplete="' + auto + '" aria-describedby="' + id + '-e"><button type="button" data-eye aria-label="Hiện mật khẩu" aria-pressed="false">Hiện</button></div><div class="err" id="' + id + '-e"></div></div>';
  };
  var tab = function (href, label, on) { return '<a href="#/' + href + '"' + (on ? ' class="on" aria-current="page"' : '') + '>' + label + '</a>'; };
  var fields = reg
    ? fld('a-name', 'Họ và tên', true, 'text', ' autocomplete="name"') + fld('a-org', 'Tên đơn vị', true, 'text', ' autocomplete="organization"') +
      fld('a-phone', 'Số điện thoại', true, 'tel', ' autocomplete="tel"') + fld('a-email', 'Email', true, 'email', ' autocomplete="email"') +
      pass('a-pw', 'Mật khẩu', 'new-password') + pass('a-pw2', 'Nhập lại mật khẩu', 'new-password')
    : fld('a-email', 'Email', true, 'email', ' autocomplete="username"') + pass('a-pw', 'Mật khẩu', 'current-password') +
      '<p class="au-forgot"><a href="#/lien-he">Quên mật khẩu?</a></p>';
  return '<section class="au-sec"><div class="wrap"><div class="au">' +
    '<aside class="au-side"><h2>Tài khoản SmartBooks</h2><p>Dành cho khách hàng đang sử dụng hoặc muốn dùng thử phần mềm của SmartBooks.</p>' +
    '<ul><li><a href="#/dat-lich-demo?hinh-thuc=dung-thu">Đăng ký dùng thử phần mềm</a></li><li><a href="#/dat-lich-demo">Đặt lịch demo</a></li><li><a href="#/tin-tuc-tai-lieu/tai-lieu">Xem tài liệu hướng dẫn</a></li></ul>' +
    '<p>Tổng đài hỗ trợ: <a href="tel:19001821">' + SITE.hotline + '</a></p></aside>' +
    '<div class="au-main"><nav class="au-tabs" aria-label="Tài khoản">' + tab('dang-nhap', 'Đăng nhập', !reg) + tab('dang-ky', 'Đăng ký', reg) + '</nav>' +
    '<h1 class="sr">' + (reg ? 'Đăng ký tài khoản' : 'Đăng nhập') + '</h1>' +
    '<form class="form au-form' + (reg ? '' : ' au-one') + '" novalidate data-auth="' + mode + '">' + fields +
    '<div class="full"><button class="btn btn-p au-go" type="submit">' + (reg ? 'Đăng ký' : 'Đăng nhập') + '</button></div></form>' +
    '<div class="au-note" role="status" aria-live="polite" hidden></div>' +
    '<p class="au-alt">' + (reg ? 'Đã có tài khoản? <a href="#/dang-nhap">Đăng nhập</a>' : 'Chưa có tài khoản? <a href="#/dang-ky">Đăng ký ngay</a>') + '</p></div></div></div></section>';
}

function bindAuth(root) {
  var f = $('form[data-auth]', root); if (!f) return;
  var reg = f.getAttribute('data-auth') === 'dang-ky', note = $('.au-note', root);
  $$('[data-eye]', f).forEach(function (b) {
    b.addEventListener('click', function () {
      var i = b.previousElementSibling, show = i.type === 'password';
      i.type = show ? 'text' : 'password'; b.textContent = show ? 'Ẩn' : 'Hiện';
      b.setAttribute('aria-pressed', show); b.setAttribute('aria-label', show ? 'Ẩn mật khẩu' : 'Hiện mật khẩu');
    });
  });
  var check = function (el) {
    var ok = validate(el), msg = '';
    if (ok && reg && el.id === 'a-pw' && el.value.length < 8) msg = 'Mật khẩu cần ít nhất 8 ký tự.';
    if (ok && el.id === 'a-pw2' && el.value !== $('#a-pw', f).value) msg = 'Mật khẩu nhập lại chưa khớp.';
    if (msg) { var w = el.closest('.fld'); w.classList.add('bad'); $('.err', w).textContent = msg; el.setAttribute('aria-invalid', 'true'); return false; }
    return ok;
  };
  $$('input', f).forEach(function (el) { el.addEventListener('input', function () { note.hidden = true; if (el.closest('.fld').classList.contains('bad')) check(el); }); });
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = $$('input[required]', f).filter(function (el) { return !check(el); });
    if (bad.length) { bad[0].focus(); return; }
    var v = function (id) { return $('#' + id, f).value.trim(); };
    if (reg) {
      /* email yêu cầu cấp tài khoản: không kèm mật khẩu */
      var href = 'mailto:' + SITE.email + '?subject=' + encodeURIComponent('[Website] Đăng ký tài khoản') + '&body=' + encodeURIComponent(['Họ và tên: ' + v('a-name'), 'Đơn vị: ' + v('a-org'), 'Điện thoại: ' + v('a-phone'), 'Email: ' + v('a-email')].join('\n'));
      note.innerHTML = 'Hệ thống tài khoản trực tuyến chưa kết nối nên tài khoản chưa được tạo, mật khẩu không được gửi hay lưu. <a href="' + href + '">Gửi yêu cầu cấp tài khoản qua email</a>';
    } else {
      note.innerHTML = 'Hệ thống đăng nhập chưa kết nối, mật khẩu không được gửi hay lưu. Cần hỗ trợ, vui lòng gọi ' + SITE.hotline + '.';
    }
    $$('[data-eye]', f).forEach(function (b) { b.previousElementSibling.value = ''; });
    note.hidden = false;
  });
}
