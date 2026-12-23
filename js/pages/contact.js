/* js/pages/contact.js */
'use strict';

function contactInfo() {
        var socialLinks = [
          { label: 'Zalo', href: 'https://zalo.me/smartbooks' },
          { label: 'Facebook', href: 'https://facebook.com/smartbooks' },
          { label: 'YouTube', href: 'https://www.youtube.com/@SmartBooksMeeting' },
          { label: 'TikTok', href: 'https://tiktok.com/@smartbooks.vn' }
        ];
        var socialHtml = socialLinks.map(function(s){ return '<a href="' + s.href + '" target="_blank" rel="noopener">' + esc(s.label) + '</a>'; }).join(' · ');

        var general = '<li><span class="ci">' + icon('phone') + '</span>' +
          '<div><b>Tổng đài tư vấn, hỗ trợ khách hàng</b><span><a href="tel:19001821">' + SITE.hotline + '</a></span></div></li>' +
          '<li><span class="ci">' + icon('mail') + '</span><div><b>Email</b><span>' +
          [['Văn phòng', 'ho'], ['Kế toán', 'ketoan'], ['Nhân sự', 'hr'], ['Truyền thông', 'pr'], ['Mua hàng', 'sales'], ['Tư vấn hỗ trợ', 'support']].map(function (m) { return m[0] + ': <a href="mailto:' + m[1] + '@smartbooks.vn">' + m[1] + '@smartbooks.vn</a>'; }).join('<br>') +
          '</span></div></li>' +
          '<li><span class="ci">' + icon('users') + '</span><div><b>Mạng xã hội</b><span>' + socialHtml + '</span></div></li>';

        var offices = SITE.offices.map(function(o) {
          return '<li><span class="ci">' + icon('pin') + '</span><div><b>' +
            (o.name === 'Trụ sở chính' ? o.name : 'Văn phòng đại diện ' + o.name) + '</b><span>' +
            (o.addr ? esc(o.addr) + '<br>' : '') +
            'ĐT: ' + o.phones.map(function(t){ return '<a href="tel:' + t.replace(/\s/g,'') + '">' + t + '</a>'; }).join('; ') +
            '</span></div></li>';
        }).join('');

        return '<ul class="contact-list">' + general + offices + '</ul>';
      }

function pContact() {
        return '<h1 class="sr">Liên hệ SmartBooks</h1><section class="sec-s"><div class="wrap"><p class="ct-lead">Gọi tổng đài ' + SITE.hotline + ' hoặc gửi lời nhắn, SmartBooks sẽ phản hồi sớm.</p></div><div class="wrap split" style="align-items:start"><div>' + contactInfo() + '</div>' +
          '<div class="form-box"><h2 style="font-size:1.4rem">Gửi lời nhắn</h2><form id="f-contact" class="form" novalidate data-kind="contact">' +
          fld('c-name', 'Họ và tên', true, 'text', ' autocomplete="name"') + fld('c-org', 'Đơn vị', false, 'text', ' autocomplete="organization"') +
          fld('c-phone', 'Số điện thoại', true, 'tel', ' autocomplete="tel"') + fld('c-email', 'Email', true, 'email', ' autocomplete="email"') +
          '<div class="fld full"><label for="c-subj">Tiêu đề</label><input id="c-subj" name="c-subj" type="text"></div>' +
          fld('c-msg', 'Lời nhắn', true, 'textarea') +
          '<div class="full"><button class="btn btn-p" type="submit">Gửi lời nhắn</button><p class="muted" style="font-size:13.5px;margin:10px 0 0">Thông tin được soạn thành email gửi tới ' + SITE.email + '.</p></div></form>' + okBox() + '</div></div></section>';
      }
