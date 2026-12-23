/* js/pages/contact.js */
'use strict';

function contactInfo() {
  var tel = function (t) { return '<a href="tel:' + t.replace(/\s/g, '') + '">' + t + '</a>'; };
  var mails = [['Văn phòng', 'ho'], ['Kế toán', 'ketoan'], ['Nhân sự', 'hr'], ['Truyền thông', 'pr'], ['Mua hàng', 'sales'], ['Tư vấn hỗ trợ', 'support']];
  var tile = function (ic, title, body) { return '<div class="ct-box"><h2>' + icon(ic) + title + '</h2>' + body + '</div>'; };
  return '<div class="ct-info">' +
    tile('phone', 'Tổng đài tư vấn, hỗ trợ', '<div class="ct-row"><p class="ct-hot">' + tel(SITE.hotline) + '</p>' + socialButtons() + '</div>') +
    tile('mail', 'Email', '<ul class="ct-mails">' + mails.map(function (m) { return '<li><span>' + m[0] + ':</span> <a href="mailto:' + m[1] + '@smartbooks.vn">' + m[1] + '@smartbooks.vn</a></li>'; }).join('') + '</ul>') +
    tile('pin', 'Văn phòng', ['Trụ sở chính', 'Đà Nẵng', 'TP. Hồ Chí Minh'].map(function (name) {
      var o = SITE.offices.filter(function (x) { return x.name === name; })[0];
      return '<div class="ct-off"><b>' + (name === 'Trụ sở chính' ? name : 'Văn phòng đại diện ' + name) + '</b>' +
        (o.addr ? '<p>' + esc(o.addr) + '</p>' : '') + '<p>Hotline: ' + o.phones.map(tel).join('; ') + '</p></div>';
    }).join('')) + '</div>';
}

function pContact() {
        return '<h1 class="sr">Liên hệ SmartBooks</h1><section class="sec-s ct-page"><div class="wrap"><p class="ct-lead">Gọi tổng đài hoặc gửi lời nhắn, SmartBooks sẽ phản hồi sớm.</p></div><div class="wrap ct-grid">' + contactInfo() + '<div class="form-box"><h2>Gửi lời nhắn</h2><form id="f-contact" class="form" novalidate data-kind="contact">' +
          fld('c-name', 'Họ và tên', true, 'text', ' autocomplete="name"') + fld('c-org', 'Đơn vị', false, 'text', ' autocomplete="organization"') +
          fld('c-phone', 'Số điện thoại', true, 'tel', ' autocomplete="tel"') + fld('c-email', 'Email', true, 'email', ' autocomplete="email"') +
          '<div class="fld full"><label for="c-subj">Tiêu đề</label><input id="c-subj" name="c-subj" type="text"></div>' +
          fld('c-msg', 'Lời nhắn', true, 'textarea') +
          '<div class="full"><button class="btn btn-p" type="submit">Gửi lời nhắn</button><p class="muted" style="font-size:13.5px;margin:10px 0 0">Thông tin được soạn thành email gửi tới ' + SITE.email + '.</p></div></form>' + okBox() + '</div></div></section>';
      }
