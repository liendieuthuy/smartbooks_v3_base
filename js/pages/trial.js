/* js/pages/trial.js */
'use strict';

function fld(id, label, req, type, extra) {
        var r = req ? ' <span class="req" aria-hidden="true">*</span>' : '';
        var input = type === 'textarea' ? '<textarea id="' + id + '" name="' + id + '"' + (req ? ' required aria-required="true"' : '') + ' aria-describedby="' + id + '-e"></textarea>'
          : type === 'select' ? '<select id="' + id + '" name="' + id + '"' + (req ? ' required aria-required="true"' : '') + ' aria-describedby="' + id + '-e">' + extra + '</select>'
            : '<input id="' + id + '" name="' + id + '" type="' + type + '"' + (req ? ' required aria-required="true"' : '') + ' aria-describedby="' + id + '-e"' + (extra || '') + '>';
        return '<div class="fld' + (type === 'textarea' ? ' full' : '') + '"><label for="' + id + '">' + label + r + '</label>' + input + '<div class="err" id="' + id + '-e"></div></div>';
      }

function okBox() {
        return '<div class="ok" role="status" aria-live="polite"><div class="tick" aria-hidden="true">✓</div><h3>Yêu cầu đã được soạn thành email gửi tới SmartBooks</h3><p>Vui lòng bấm Gửi trong ứng dụng email vừa mở. Nếu cần hỗ trợ ngay, xin gọi tổng đài ' + SITE.hotline + '.</p><button type="button" class="btn btn-o" data-reset>Gửi yêu cầu khác</button></div>';
      }

function pTrial(mode, q) {
        var demo = mode === 'demo';
        var sp = q.sp && P[q.sp] ? q.sp : '';
        var hinh = q['hinh-thuc'] === 'bao-gia' ? 'bao-gia' : (demo ? 'demo' : 'dung-thu');
        var opts = '<option value="">— Chọn sản phẩm —</option>' + GROUPS.map(function (g) { return '<optgroup label="' + esc(g.name) + '">' + PRODUCTS.filter(function (p) { return p.group === g.id; }).map(function (p) { return '<option value="' + p.slug + '"' + (sp === p.slug ? ' selected' : '') + '>' + esc(p.name) + '</option>'; }).join('') + '</optgroup>'; }).join('');
        var title = demo ? 'Đặt lịch demo' : 'Đăng ký dùng thử';
        return pageHead([[title]], title, demo ? 'Chọn sản phẩm và thời gian mong muốn, SmartBooks sẽ liên hệ xác nhận lịch trình diễn.' : 'Điền thông tin, SmartBooks sẽ liên hệ xác nhận nhu cầu và cấp tài khoản dùng thử hoặc trình diễn sản phẩm.') +
          '<section class="sec-s"><div class="wrap split split-form"><div class="form-box"><form id="f-trial" class="form" novalidate data-kind="' + (demo ? 'demo' : 'trial') + '">' +
          fld('t-prod', 'Sản phẩm quan tâm', true, 'select', opts) +
          '<div class="fld full"><span style="display:block;font-weight:600;font-size:14.5px;margin-bottom:6px" id="t-mode-l">Hình thức mong muốn</span><div class="seg" role="radiogroup" aria-labelledby="t-mode-l">' +
          [['dung-thu', 'Dùng thử trực tuyến'], ['demo', 'Trình diễn (demo)'], ['bao-gia', 'Nhận báo giá']].map(function (o) { return '<label><input type="radio" name="t-mode" value="' + o[0] + '"' + (hinh === o[0] ? ' checked' : '') + '> ' + o[1] + '</label>'; }).join('') + '</div></div>' +
          fld('t-name', 'Họ và tên', true, 'text', ' autocomplete="name"') + '<div class="fld"><label for="t-pos">Chức vụ</label><input id="t-pos" name="t-pos" type="text" autocomplete="organization-title"></div>' +
          fld('t-org', 'Tên đơn vị', true, 'text', ' autocomplete="organization"') + '<div class="fld"><label for="t-prov">Tỉnh/Thành phố</label><input id="t-prov" name="t-prov" type="text" autocomplete="address-level1"></div>' +
          fld('t-phone', 'Số điện thoại', true, 'tel', ' autocomplete="tel"') + fld('t-email', 'Email', true, 'email', ' autocomplete="email"') +
          '<div class="fld"><label for="t-users">Số người sử dụng dự kiến</label><input id="t-users" name="t-users" type="number" min="1" inputmode="numeric"></div>' +
          '<div class="fld" data-demo-only' + (demo || hinh === 'demo' ? '' : ' hidden') + '><label for="t-date">Thời gian mong muốn</label><input id="t-date" name="t-date" type="date"></div>' +
          '<div class="fld full"><label for="t-msg">Nội dung cần tư vấn</label><textarea id="t-msg" name="t-msg"></textarea></div>' +
          '<div class="full"><button class="btn btn-p" type="submit">' + (demo ? 'Gửi yêu cầu đặt lịch' : 'Gửi yêu cầu dùng thử') + '</button><p class="muted" style="font-size:13.5px;margin:10px 0 0">Thông tin được soạn thành email gửi tới ' + SITE.email + '.</p></div></form>' + okBox() + '</div>' +
          '<aside><div class="card"><h3>Quy trình</h3><ol class="plist"><li>Gửi thông tin đăng ký</li><li>SmartBooks liên hệ xác nhận nhu cầu</li><li>Cấp tài khoản dùng thử hoặc trình diễn sản phẩm</li><li>Tư vấn phương án và báo giá</li></ol></div><div class="card mt2"><h3>Liên hệ trực tiếp</h3>' + contactInfo() + '</div></aside></div></section>';
      }

/* ---------- Forms ---------- */
var RX_MAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, RX_TEL = /^[0-9+().\s-]{8,20}$/;

function bindForms(root) {
        $$('form[data-kind]', root).forEach(function (f) {
          var box = f.parentNode, ok = $('.ok', box);
          $$('input[name=t-mode]', f).forEach(function (r) { r.addEventListener('change', function () { var d = $('[data-demo-only]', f); if (d) d.hidden = !(f.getAttribute('data-kind') === 'demo' || r.value === 'demo'); }); });
          $$('input,select,textarea', f).forEach(function (el) { el.addEventListener('input', function () { var w = el.closest('.fld'); if (w && w.classList.contains('bad')) validate(el); }); });
          f.addEventListener('submit', function (e) {
            e.preventDefault();
            var bad = $$('[required]', f).filter(function (el) { return !validate(el); });
            if (bad.length) { bad[0].focus(); return; }
            var lines = [], get = function (n) { var el = f.elements[n]; return el ? (el.value || '').trim() : ''; };
            var subj;
            if (f.getAttribute('data-kind') === 'contact') {
              subj = '[Website] ' + (get('c-subj') || 'Liên hệ từ website');
              lines = ['Họ và tên: ' + get('c-name'), 'Đơn vị: ' + get('c-org'), 'Điện thoại: ' + get('c-phone'), 'Email: ' + get('c-email'), '', get('c-msg')];
            } else {
              var mode = (f.querySelector('input[name=t-mode]:checked') || {}).value || '';
              var ml = { 'dung-thu': 'Dùng thử trực tuyến', demo: 'Trình diễn (demo)', 'bao-gia': 'Nhận báo giá' }[mode] || '';
              var pn = P[get('t-prod')] ? P[get('t-prod')].name : '';
              subj = '[Website] ' + (f.getAttribute('data-kind') === 'demo' ? 'Đặt lịch demo' : 'Đăng ký dùng thử') + ' - ' + pn;
              lines = ['Sản phẩm: ' + pn, 'Hình thức: ' + ml, 'Họ và tên: ' + get('t-name'), 'Chức vụ: ' + get('t-pos'), 'Đơn vị: ' + get('t-org'), 'Tỉnh/Thành phố: ' + get('t-prov'), 'Điện thoại: ' + get('t-phone'), 'Email: ' + get('t-email'), 'Số người sử dụng dự kiến: ' + get('t-users'), 'Thời gian mong muốn: ' + get('t-date'), '', 'Nội dung: ' + get('t-msg')];
            }
            var href = 'mailto:' + SITE.email + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(lines.join('\n'));
            window.SB_lastMailto = href;
            try { window.location.href = href; } catch (err) { }
            f.hidden = true; ok.classList.add('show'); ok.setAttribute('tabindex', '-1'); ok.focus();
          });
          $('[data-reset]', box).addEventListener('click', function () { f.reset(); f.hidden = false; ok.classList.remove('show'); f.elements[0].focus(); });
        });
      }

function validate(el) {
        var v = (el.value || '').trim(), msg = '';
        if (!v) msg = 'Vui lòng ' + (el.tagName === 'SELECT' ? 'chọn ' : 'nhập ') + el.closest('.fld').querySelector('label').childNodes[0].textContent.trim().toLowerCase() + '.';
        else if (el.type === 'email' && !RX_MAIL.test(v)) msg = 'Email chưa đúng định dạng.';
        else if (el.type === 'tel' && !RX_TEL.test(v)) msg = 'Số điện thoại chưa đúng định dạng.';
        var w = el.closest('.fld'); w.classList.toggle('bad', !!msg); $('.err', w).textContent = msg;
        el.setAttribute('aria-invalid', msg ? 'true' : 'false');
        return !msg;
      }
