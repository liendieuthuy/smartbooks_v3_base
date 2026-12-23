/* js/chat.js — cụm nút Zalo, gọi điện, Chat ngay. Chat chưa kết nối máy chủ: thông tin không được gửi hay lưu lại. */
'use strict';

(function () {
  var field = function (name, label, type) { return '<label><input name="' + name + '" type="' + (type || 'text') + '" placeholder="' + label + ' *" aria-label="' + label + '"><small></small></label>'; };
  var ava = '<img src="assets/img-ava.png" alt="">';
  var box = document.createElement('div');
  box.className = 'fl';
  box.innerHTML = '<a class="fl-b fl-zalo" href="https://zalo.me/0936334366" target="_blank" rel="noopener" aria-label="Nhắn Zalo"><img src="assets/ic-zalo.svg" alt=""></a>' +
    '<a class="fl-b fl-call" href="tel:' + SITE.hotline.replace(/\s/g, '') + '" aria-label="Gọi ' + SITE.hotline + '"><img src="assets/ic-phone.svg" alt=""></a>' +
    '<div class="fl-row"><span class="fl-tip">CHAT NGAY</span><button type="button" class="fl-b fl-bot" data-chat aria-expanded="false" aria-label="Mở khung chat">' + ava + '</button></div>' +
    '<div class="fl-pop" hidden role="dialog" aria-label="Chat với SmartBooks"><div class="fl-head">' + ava + '<b>Chat với SmartBooks<small>Điền thông tin để bắt đầu</small></b><button type="button" data-chat aria-label="Đóng">×</button></div>' +
    '<form class="fl-form" novalidate>' + field('ten', 'Họ và tên') + field('sdt', 'Số điện thoại', 'tel') + field('mst', 'Mã số thuế') +
    '<label><select name="nc" aria-label="Nhu cầu"><option value="">Nhu cầu của anh/chị *</option><option>Tư vấn mua phần mềm</option><option>Hỗ trợ sử dụng</option><option>Đăng ký tập huấn</option><option>Khác</option></select><small></small></label>' +
    '<label class="fl-ok"><input name="ok" type="checkbox"> Tôi đồng ý cung cấp dữ liệu cá nhân để được hỗ trợ<small></small></label><button class="btn btn-p" type="submit">Xác nhận</button></form>' +
    '<div class="fl-chat" hidden><div class="fl-log" aria-live="polite"></div><form class="fl-send"><input name="q" autocomplete="off" aria-label="Nhập tin nhắn" placeholder="Nhập tin nhắn..."><button class="btn btn-p btn-sm" type="submit">Gửi</button></form></div></div>';
  document.body.appendChild(box);

  var pop = box.querySelector('.fl-pop'), form = box.querySelector('.fl-form'), chat = box.querySelector('.fl-chat'), log = box.querySelector('.fl-log');
  var toggle = function (on) { pop.hidden = !on; box.classList.toggle('open', on); box.querySelector('.fl-bot').setAttribute('aria-expanded', on ? 'true' : 'false'); place(); };
  var say = function (cls, html) { log.insertAdjacentHTML('beforeend', '<div class="' + cls + '">' + html + '</div>'); log.scrollTop = log.scrollHeight; };

  /* kéo cụm 3 nút tới vị trí khác; nhích dưới 6px vẫn tính là bấm */
  var drag = null, moved = false;
  var clamp = function (v, max) { return Math.max(8, Math.min(v, Math.max(8, max))); };
  var vw = function () { return document.documentElement.clientWidth; };
  var moveTo = function (x, y) {
    box.style.left = clamp(x, vw() - box.offsetWidth - 8) + 'px';
    box.style.top = clamp(y, window.innerHeight - box.offsetHeight - 8) + 'px';
    box.style.right = box.style.bottom = 'auto';
  };
  /* khung chat mở về phía còn chỗ, không lọt ra ngoài màn hình */
  var place = function () {
    pop.style.left = pop.style.top = pop.style.right = pop.style.bottom = '';
    if (pop.hidden || !box.style.left || window.matchMedia('(max-width: 640px)').matches) return;
    var b = box.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight;
    var x = b.right - 70 - w; if (x < 8) x = b.right + 14;
    pop.style.left = clamp(x, vw() - w - 8) - b.left + 'px';
    pop.style.top = clamp(b.bottom - h, window.innerHeight - h - 8) - b.top + 'px';
    pop.style.right = pop.style.bottom = 'auto';
  };
  box.addEventListener('pointerdown', function (e) {
    moved = false;
    if (e.button || !e.target.closest('.fl-b, .fl-tip')) return;
    var b = box.getBoundingClientRect();
    drag = { x: e.clientX, y: e.clientY, left: b.left, top: b.top };
  });
  window.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!moved && Math.abs(dx) + Math.abs(dy) < 6) return;
    moved = true; box.classList.add('dragging');
    moveTo(drag.left + dx, drag.top + dy); place();
  });
  var drop = function () { drag = null; box.classList.remove('dragging'); };
  window.addEventListener('pointerup', drop);
  window.addEventListener('pointercancel', drop);
  window.addEventListener('resize', function () { if (box.style.left) { moveTo(parseFloat(box.style.left), parseFloat(box.style.top)); place(); } });
  box.addEventListener('dragstart', function (e) { e.preventDefault(); });
  box.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);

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
    place();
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
