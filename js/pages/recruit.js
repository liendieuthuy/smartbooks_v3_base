/* js/pages/recruit.js */
'use strict';

/* Tin lấy từ smartbooks.vn/Tuyen-dung; nội dung rút từ tin gốc, chỉ ghi điều tin gốc có. */
var JOBS = [
  {
    "id": "tu-van-trien-khai-ke-toan",
    "group": "Tư vấn triển khai",
    "title": "Tuyển dụng nhân viên tư vấn triển khai phần mềm kế toán",
    "posted": "26/10/2021",
    "count": "06 người",
    "locs": [
      "Hà Nội",
      "TP. Hồ Chí Minh"
    ],
    "income": "Thỏa thuận",
    "deadline": "31/12/2021",
    "body": "tvkt"
  },
  {
    "id": "nhan-vien-tu-van-trien-khai",
    "group": "Tư vấn triển khai",
    "title": "Nhân viên tư vấn triển khai tại HN & HCM",
    "posted": "02/03/2016",
    "count": "06 người",
    "locs": [
      "Hà Nội",
      "TP. Hồ Chí Minh"
    ],
    "income": "Thỏa thuận",
    "deadline": "13/05/2016",
    "body": "tv"
  },
  {
    "id": "truong-phong-tu-van",
    "group": "Tư vấn triển khai",
    "title": "Trưởng phòng Tư vấn triển khai tại HN & HCM",
    "posted": "02/03/2016",
    "locs": [
      "Hà Nội",
      "TP. Hồ Chí Minh"
    ],
    "body": "tp",
    "count": "02 người",
    "income": "Thỏa thuận",
    "deadline": "10/04/2016"
  },
  {
    "id": "truong-phong-tu-van-ha-noi",
    "group": "Tư vấn triển khai",
    "title": "Tuyển trưởng phòng tư vấn triển khai làm việc tại Hà Nội",
    "posted": "15/09/2015",
    "count": "01 người",
    "locs": [
      "Hà Nội"
    ],
    "deadline": "30/09/2015",
    "body": "tp",
    "income": "Lương cứng + lương tư vấn + thưởng"
  },
  {
    "id": "pr-marketing",
    "group": "PR - Marketing",
    "title": "Tuyển dụng nhân viên PR-Marketing",
    "posted": "23/12/2026",
    "count": "02 người",
    "locs": [
      "Hà Nội",
      "TP. Hồ Chí Minh"
    ],
    "income": "Thỏa thuận",
    "deadline": "31/01/2027",
    "body": "pr"
  }
];


var CV_TV = ['Học, nắm vững và sử dụng thành thạo sản phẩm của công ty', 'Chuyển giao phần mềm kế toán, phần mềm quản lý dự án đầu tư cho khách hàng', 'Tư vấn, hỗ trợ khách hàng qua điện thoại, email và trực tiếp sau chuyển giao', 'Tham gia các khóa tập huấn hướng dẫn khách hàng', 'Nghiên cứu chế độ kế toán, chính sách thuế, tài chính', 'Hỗ trợ bộ phận lập trình và bộ phận kinh doanh'];
var CV_TP = ['Tư vấn, hỗ trợ khách hàng sử dụng phần mềm kế toán và quản lý dự án đầu tư', 'Chuyển giao, đào tạo khách hàng sử dụng sản phẩm', 'Tập huấn, giới thiệu, triển khai sản phẩm tại các hội thảo', 'Nghiên cứu chế độ kế toán, thuế, tài chính, quản lý dự án đầu tư', 'Tư vấn bộ phận lập trình phát triển sản phẩm; kiểm thử phần mềm', 'Quản lý, đào tạo đội ngũ nhân viên tư vấn'];
var YC_CHUNG = ['Kiến thức vững về nghiệp vụ kế toán, biết tin học văn phòng', 'Kỹ năng giao tiếp tốt, biết lắng nghe và hỗ trợ khách hàng', 'Sẵn sàng đi công tác ngoại tỉnh'];
var QL_CU = ['Lương cứng + lương tư vấn + thưởng', 'BHXH, BHYT theo luật lao động; nghỉ mát, lễ tết', 'Được tham gia nhiều khóa đào tạo, nhiều cơ hội thăng tiến'];
var HS = ['Đơn xin việc (ghi rõ kinh nghiệm, khả năng, mong muốn)', 'Sơ yếu lý lịch, giấy khám sức khỏe, giấy khai sinh, chứng minh thư', '02 ảnh 4x6', 'Bản sao văn bằng, chứng chỉ và bảng điểm'];
var BODY = {
  tvkt: [['Mô tả công việc', CV_TV], ['Yêu cầu', ['Tốt nghiệp Cao đẳng trở lên khối kinh tế, tài chính kế toán, CNTT', 'Độ tuổi 22–29; không yêu cầu kinh nghiệm'].concat(YC_CHUNG)], ['Quyền lợi', ['Lương cứng khởi điểm lên đến 10 triệu/tháng + lương triển khai + thưởng lễ tết + lương tháng 13', 'Tăng lương 2 lần/năm; phụ cấp điện thoại, công tác phí', 'BHXH, BHYT, BHTN; nghỉ mát, lễ tết', 'Nhiều khóa đào tạo và cơ hội thăng tiến']], ['Hồ sơ', HS.concat(['Sổ hộ khẩu'])]],
  tv: [['Mô tả công việc', CV_TV], ['Yêu cầu', ['Trình độ Đại học; độ tuổi 22–30; tiếng Anh giao tiếp cơ bản', 'Không yêu cầu kinh nghiệm'].concat(YC_CHUNG)], ['Quyền lợi', QL_CU], ['Hồ sơ', HS]],
  tp: [['Mô tả công việc', CV_TP], ['Yêu cầu', ['Trình độ Đại học; từ 03 năm kinh nghiệm trở lên', 'Ưu tiên đã từng làm Trưởng phòng tư vấn, hỗ trợ phần mềm kế toán'].concat(YC_CHUNG)], ['Quyền lợi', QL_CU], ['Hồ sơ', HS]],
  pr: [['Mô tả công việc', ['Tổ chức sự kiện tập huấn, hội thảo, giới thiệu sản phẩm', 'Triển khai chiến dịch quảng cáo, truyền thông, marketing', 'Viết tài liệu công ty, tài liệu/clip sản phẩm, thông cáo báo chí', 'Cập nhật tin tức lên website; tổ chức sự kiện nội bộ', 'Hỗ trợ giao dịch đối ngoại với khách hàng và đối tác']], ['Yêu cầu', ['Nữ, 22–28 tuổi, ngoại hình ưa nhìn', 'Tốt nghiệp Cao đẳng trở lên khối truyền thông, báo chí, đối ngoại, kinh tế, marketing', 'Ưu tiên có kinh nghiệm PR, marketing, thiết kế tài liệu/clip', 'Năng động, giao tiếp tốt, tổ chức sự kiện, sẵn sàng đi công tác']], ['Quyền lợi', ['Lương cứng khởi điểm lên đến 12 triệu/tháng, thưởng doanh số, lễ tết, tháng 13', 'Tăng lương 2 lần/năm; phụ cấp điện thoại, công tác phí', 'BHXH, BHYT theo luật lao động']], ['Hồ sơ', HS.concat(['03 ảnh ngoại hình'])]]
};
var JOB_LOCS = ['Hà Nội', 'Đà Nẵng', 'TP. Hồ Chí Minh'];
var JOB_GROUPS = ['Tư vấn triển khai', 'PR - Marketing'];

var jobPage = 1, jobAll = false;

function jobTime(d) { var a = d.split('/'); return new Date(+a[2], a[1] - 1, +a[0], 23, 59, 59).getTime(); }
function jobOpen(j) { return jobTime(j.deadline) >= Date.now(); }
function jobNew(j) { return jobOpen(j) && Date.now() - jobTime(j.posted) < 30 * 864e5; }
function jobSorted() { return JOBS.slice().sort(function (a, b) { return jobOpen(b) - jobOpen(a) || jobTime(b.posted) - jobTime(a.posted); }); }
function jobState(j) { return jobNew(j) ? '<span class="job-tag is-new">Mới</span>' : jobOpen(j) ? '<span class="job-tag is-open">Còn hạn</span>' : '<span class="job-tag is-end">Hết hạn</span>'; }

function jobCard(j) {
  return '<a class="job-card' + (jobNew(j) ? ' new' : jobOpen(j) ? '' : ' end') + '" href="#/tuyen-dung/' + j.id + '" data-group="' + esc(j.group) + '" data-loc="' + esc(j.locs.join('|')) + '" data-title="' + esc(j.title.toLowerCase()) + '">' +
    '<span class="job-top"><span class="job-group">' + esc(j.group) + '</span>' + jobState(j) + '</span><h2>' + esc(j.title) + '</h2>' +
    '<p class="job-chips"><span>' + esc(j.income || 'Thỏa thuận') + '</span><span>' + esc(j.locs.join(', ')) + '</span></p><p class="job-date">Hạn nộp: <b>' + j.deadline + '</b></p></a>';
}

function pRecruit() {
  jobPage = 1; jobAll = false;
  var opts = function (all, values) { return '<option value="">' + all + '</option>' + values.map(function (v) { return '<option>' + v + '</option>'; }).join(''); };
  setTimeout(jobRender);
  return '<h1 class="sr">Tuyển dụng</h1><section class="sec-s"><div class="wrap">' +
    filterBar('job-q', 'Tìm vị trí tuyển dụng...', '<select id="job-group" class="select" aria-label="Nhóm vị trí">' + opts('Tất cả nhóm vị trí', JOB_GROUPS) + '</select><select id="job-loc" class="select" aria-label="Địa điểm">' + opts('Tất cả địa điểm', JOB_LOCS) + '</select>') +
    '<div class="job-grid">' + jobSorted().map(jobCard).join('') + '</div><p class="muted" id="job-empty" hidden>Không có tin phù hợp.</p><nav class="job-pager" id="job-pager" aria-label="Phân trang tin tuyển dụng"></nav></div></section>';
}

function jobRender() {
  if (!$('#job-q')) return;
  var q = $('#job-q').value.trim().toLowerCase(), g = $('#job-group').value, l = $('#job-loc').value;
  jobPage = showPage($$('.job-card'), function (c) {
    return c.getAttribute('data-title').indexOf(q) > -1 && (!g || c.getAttribute('data-group') === g) && (!l || c.getAttribute('data-loc').split('|').indexOf(l) > -1);
  }, jobPage, jobAll, $('#job-pager'), $('#job-empty'));
}
function jobFilter(e) { if (e.type === 'change' && e.target.id === 'job-q') return; if (['job-q', 'job-group', 'job-loc'].indexOf(e.target.id) > -1) { jobPage = 1; jobAll = false; jobRender(); } }
document.addEventListener('input', jobFilter);
document.addEventListener('change', jobFilter);
document.addEventListener('click', function (e) {
  if (!e.target.closest('#job-pager')) return;
  var b = e.target.closest('[data-page]');
  if (b) jobPage = +b.getAttribute('data-page');
  if (e.target.closest('[data-all]')) { $('#job-q').value = ''; $('#job-group').value = ''; $('#job-loc').value = ''; jobAll = true; }
  jobRender();
});

function pRecruitDetail(id) {
  var j = JOBS.filter(function (x) { return x.id === id; })[0];
  if (!j) return pNotFound();
  var facts = [['Địa điểm', j.locs.join(', ')], ['Mức lương', j.income || 'Thỏa thuận'], ['Số lượng', j.count], ['Hạn nộp hồ sơ', j.deadline]];
  var apply = 'mailto:hr@smartbooks.vn?subject=' + encodeURIComponent('Ứng tuyển: ' + j.title);
  var others = jobSorted().filter(function (x) { return x !== j; });
  return '<article class="sec-s"><div class="wrap jd"><div>' +
    '<header class="jd-head"><span class="job-top"><span class="job-group">' + esc(j.group) + '</span>' + jobState(j) + '</span><h1>' + esc(j.title) + '</h1></header>' +
    '<dl class="jd-facts">' + facts.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('') + '</dl>' +
    BODY[j.body].map(function (s) { return '<section class="jd-sec"><h2>' + s[0] + '</h2><ul>' + s[1].map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul></section>'; }).join('') +
    '</div><aside class="jd-side"><div class="jd-box"><h2>Ứng tuyển</h2>' + (jobOpen(j) ? '' : '<p class="jd-end">Tin đã hết hạn ngày ' + j.deadline + '</p>') +
    '<p>Gửi hồ sơ qua email hr@smartbooks.vn</p><a class="btn btn-p" href="' + apply + '">Gửi hồ sơ</a></div>' +
    '<div class="jd-box"><h2>Vị trí khác</h2>' + others.map(function (o) { return '<a class="jd-other" href="#/tuyen-dung/' + o.id + '"><b>' + esc(o.title) + '</b>' + jobState(o) + '</a>'; }).join('') + '</div></aside></div></article>';
}
