/* js/pages/solutions.js */
'use strict';

function pSolutions() {
        var SERVICES = [
          {
            img: 'assets/eco/eco-pabmis.png',
            t: 'Tư vấn & Triển khai',
            sub: 'Trực tiếp tại đơn vị hoặc trực tuyến',
            d: 'Khảo sát nghiệp vụ và hiện trạng. Cài đặt, cấu hình phần mềm. Chuyển đổi số liệu đầu kỳ. Đào tạo người sử dụng tại đơn vị hoặc trực tuyến. Bảo hành 12 tháng, nâng cấp miễn phí khi chính sách Nhà nước thay đổi.',
            items: ['Khảo sát quy mô và nghiệp vụ','Cài đặt, cấu hình hệ thống','Chuyển đổi số liệu đầu kỳ','Đào tạo tại đơn vị hoặc trực tuyến','Bảo hành 12 tháng']
          },
          {
            img: 'assets/eco/eco-hcsn.png',
            t: 'Nhập liệu kế toán outsource',
            sub: 'Thuê dịch vụ kế toán trọn gói',
            d: 'Nhập số liệu đầu kỳ, đối chiếu và cân đối số liệu kế toán. Phù hợp với đơn vị không có nhân sự kế toán chuyên trách hoặc cần xử lý dứt điểm tồn đọng số liệu cũ.',
            items: ['Nhập số liệu đầu kỳ','Đối chiếu số liệu','Cân đối tài khoản kế toán','Hỗ trợ lập báo cáo định kỳ']
          },
          {
            img: 'assets/eco/eco-pfmis.png',
            t: 'Hỗ trợ & Bảo trì',
            sub: 'Tổng đài 1900 1821',
            d: 'Hỗ trợ khách hàng qua tổng đài, email và chat. Nâng cấp phần mềm khi chế độ, chính sách Nhà nước thay đổi. Hỗ trợ trực tiếp tại đơn vị theo yêu cầu (chi phí thỏa thuận ngoài bảo hành).',
            items: ['Hỗ trợ qua tổng đài 1900 1821','Hỗ trợ qua email và chat','Nâng cấp theo chính sách mới','Hỗ trợ trực tiếp tại đơn vị']
          }
        ];

        var cards = SERVICES.map(function(s) {
          return '<article class="sol-card">' +
            '<div class="sol-card-media"><img src="' + s.img + '" alt="" loading="lazy" decoding="async">' +
            '<span class="sol-card-veil"></span><h3>' + esc(s.t) + '</h3></div>' +
            '<div class="sol-card-body">' +
            '<p class="svc-sub">' + esc(s.sub) + '</p>' +
            '<p>' + esc(s.d) + '</p>' +
            '<ul class="vlist">' + s.items.map(function(i){ return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>' +
            '</div></article>';
        }).join('');

        var FLOW = [
          ['01', 'Khảo sát', 'Nắm quy mô, nghiệp vụ và hiện trạng dữ liệu.', '#FF8A3D'],
          ['02', 'Triển khai', 'Cài đặt, cấu hình, chuyển đổi số liệu đầu kỳ.', '#F2601A'],
          ['03', 'Đào tạo', 'Tại đơn vị, trực tuyến hoặc tập huấn tập trung.', '#1E9E7A'],
          ['04', 'Đồng hành', 'Hỗ trợ nghiệp vụ, nâng cấp khi chính sách đổi.', '#2E7FB8']
        ];
        var flow = '<ol class="sol-flow">' + FLOW.map(function(f) {
          return '<li style="--sc:' + f[3] + '"><span class="sol-step">' + f[0] + '</span>' +
            '<h4>' + esc(f[1]) + '</h4><p>' + esc(f[2]) + '</p><span class="sol-flow-bar"></span></li>';
        }).join('') + '</ol>';

        return '<section class="sec-s"><div class="wrap">' +
          '<div class="sol-grid">' + cards + '</div>' +
          '<section class="blk mt3"><h2>Lộ trình triển khai</h2>' + flow + '</section>' +
          '</div></section>' +
          ctaBand('Cần tư vấn dịch vụ cho đơn vị?', 'Mô tả nhu cầu, SmartBooks sẽ liên hệ tư vấn và báo giá phù hợp.');
      }
