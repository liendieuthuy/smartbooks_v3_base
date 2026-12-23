/* js/chat.js — cụm nút Zalo, gọi điện, Chat ngay. Chat chưa kết nối máy chủ: thông tin không được gửi hay lưu lại. */
'use strict';

(function () {
  var field = function (name, label, type) { return '<label><input name="' + name + '" type="' + (type || 'text') + '" placeholder="' + label + ' *" aria-label="' + label + '"><small></small></label>'; };
  var ava = '<img src="assets/img-ava.png" alt="">';
  var box = document.createElement('div');
  box.className = 'fl';
  box.innerHTML = '<a class="fl-b fl-zalo" href="https://zalo.me/smartbooks" target="_blank" rel="noopener" aria-label="Nhắn Zalo"><img src="assets/ic-zalo.svg" alt=""></a>' +
    '<a class="fl-b fl-call" href="tel:' + SITE.hotline.replace(/\s/g, '') + '" aria-label="Gọi ' + SITE.hotline + '"><img src="assets/ic-phone.svg" alt=""></a>' +
    '<div class="fl-row"><span class="fl-tip">CHAT NGAY</span><button type="button" class="fl-b fl-bot" data-chat aria-expanded="false" aria-label="Mở khung chat">' + ava + '</button></div>' +
    '<div class="fl-pop" hidden role="dialog" aria-label="Chat với SmartBooks"><div class="fl-head">' + ava + '<b>Chat với SmartBooks<small>Điền thông tin để bắt đầu</small></b><button type="button" data-chat aria-label="Đóng">×</button></div>' +
    '<form class="fl-form" novalidate>' + field('ten', 'Họ và tên') + field('sdt', 'Số điện thoại', 'tel') + field('mst', 'Mã số thuế') +
    '<label><select name="nc" aria-label="Nhu cầu"><option value="">Nhu cầu của anh/chị *</option><option>Tư vấn mua phần mềm</option><option>Hỗ trợ sử dụng</option><option>Đăng ký tập huấn</option><option>Khác</option></select><small></small></label>' +
    '<label class="fl-ok"><input name="ok" type="checkbox"> Tôi đồng ý cung cấp dữ liệu cá nhân để được hỗ trợ<small></small></label><button class="btn btn-p" type="submit">Xác nhận</button></form>' +
    '<div class="fl-chat" hidden><div class="fl-log" aria-live="polite"></div><form class="fl-send"><input name="q" autocomplete="off" aria-label="Nhập tin nhắn" placeholder="Nhập tin nhắn..."><button class="btn btn-p btn-sm" type="submit">Gửi</button></form></div></div>';
  document.body.appendChild(box);

  var pop = box.querySelector('.fl-pop'), form = box.querySelector('.fl-form'), chat = box.querySelector('.fl-chat'), log = box.querySelector('.fl-log');
  var toggle = function (on) { pop.hidden = !on; box.classList.toggle('open', on); box.querySelector('.fl-bot').setAttribute('aria-expanded', on ? 'true' : 'false'); };
  var say = function (cls, html) { log.insertAdjacentHTML('beforeend', '<div class="' + cls + '">' + html + '</div>'); log.scrollTop = log.scrollHeight; };

  box.addEventListener('click', function (e) { if (e.target.closest('[data-chat]')) toggle(pop.hidden); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggle(false); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var rules = { ten: [/\S/, 'Họ và tên không được để trống'], sdt: [/^0\d{9}$/, 'Số điện thoại gồm 10 số, bắt đầu bằng 0'], mst: [/^\d{10}(-?\d{3})?$/, 'Mã số thuế gồm 10 hoặc 13 số'], nc: [/\S/, 'Vui lòng chọn nhu cầu'] };
    var first = null;
    Object.keys(rules).concat('ok').forEach(function (n) {
      var el = form.elements[n], good = n === 'ok' ? el.checked : rules[n][0].test(el.value.replace(n === 'sdt' ? /[\s.]/g : /^\s+|\s+$/g, ''));
      el.parentNode.querySelector('small').textContent = good ? '' : (n === 'ok' ? 'Vui lòng đánh dấu đồng ý' : rules[n][1]);
      el.setAttribute('aria-invalid', good ? 'false' : 'true');
      if (!good && !first) first = el;
    });
    if (first) { first.focus(); return; }
    form.hidden = true; chat.hidden = false;
    say('fl-a', 'Chào ' + esc(form.elements.ten.value.trim()) + '. Khung chat chưa kết nối tổng đài viên, thông tin chưa được gửi đi. Tôi có thể tìm tài liệu theo từ khóa; cần hỗ trợ ngay vui lòng gọi ' + SITE.hotline + '.');
    chat.querySelector('input').focus();
  });

  box.querySelector('.fl-send').addEventListener('submit', function (e) {
    e.preventDefault();
    var q = this.q.value.trim(); if (!q) return;
    var words = q.toLowerCase().split(/\s+/).filter(function (w) { return w.length > 1; });
    var found = NEWS.filter(function (n) { var t = n[3].toLowerCase(); return n[2] === 'tailieu' && words.length && words.filter(function (w) { return t.indexOf(w) > -1; }).length >= Math.ceil(words.length / 2); }).slice(0, 5);
    say('fl-q', esc(q));
    say('fl-a', found.length ? 'Tài liệu khớp từ khóa:<ul>' + found.map(function (n) { return '<li><a href="' + newsUrl(n) + '" target="_blank" rel="noopener">' + esc(n[3]) + '</a></li>'; }).join('') + '</ul>' : 'Không tìm thấy tài liệu khớp. Vui lòng gọi ' + SITE.hotline + '.');
    this.q.value = '';
  });
})();
