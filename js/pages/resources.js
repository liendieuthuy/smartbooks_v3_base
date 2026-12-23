/* js/pages/resources.js — mọi mục Tin tức, Tài liệu, Video dùng chung một bố cục */
'use strict';

function pResources(type, q) {
  var views = { '': ['', ''], 'noi-bo': ['noi-bo', ''], 'tin-tuc': ['noi-bo', ''], 'tap-huan': ['noi-bo', 'taphuan'], 'bao-chi': ['noi-bo', 'bao-chi'], 'chinh-sach': ['chinh-sach', ''], 'giai-thuong': ['noi-bo', 'giai-thuong'], 'tai-lieu': ['tai-lieu', ''], 'video': ['video', ''] };
  var v = views[type || ''];
  if (!v) return pNotFound();
  return pResHub(q.sp && P[q.sp] ? q.sp : '', v[0], v[1]);
}

/* ---------- Trang tổng hợp: Tin tức, Tài liệu, Video ---------- */
var HUB = { kind: '', cat: '', sp: '', q: '', page: 1, all: false };
var HUB_KINDS = [['', 'Tất cả'], ['noi-bo', 'Tin tức nội bộ'], ['chinh-sach', 'Chính sách pháp luật'], ['tai-lieu', 'Tài liệu'], ['video', 'Video']];

function hubCard(n) {
  var doc = n[2] === 'tailieu';
  return '<a class="pl-card" href="' + newsUrl(n) + '" target="_blank" rel="noopener"><span class="pl-img hub-img">' + newsThumb(n) + '</span>' +
    '<span class="pl-b"><time>' + n[1] + ' · ' + hubLabel(n) + '</time><span>' + esc(n[3]) + '</span><em>' + (doc ? 'Tải về' : 'Xem chi tiết') + ' →</em></span></a>';
}

var AWARD_NEWS = { top2026: /Top 100 doanh nghiệp/, sk2025: /được trao giải Sao Khuê 2025/, top2016: /Thương mại dịch vụ Việt Nam 2016/i, sk2016: /Sao Khuê 2016/, sk2014: /Sao Khuê 2014/ };

function awardArticle(k) { return NEWS.filter(function (x) { return x[2] !== 'tailieu' && AWARD_NEWS[k].test(x[3]); })[0]; }
function awardHref(k) { var n = awardArticle(k); return n ? 'href="' + newsUrl(n) + '" target="_blank" rel="noopener"' : 'href="' + RES + '/giai-thuong"'; }

function awardNewsCard(k) {
  var a = AWARDS[k], n = awardArticle(k);
  var link = ' ' + awardHref(k);
  return '<a class="pl-card aw-card"' + link + '><span class="pl-img aw-img"><i>' + icon('award') + '</i>' + (a.img ? '<img src="' + a.img + '" alt="" loading="lazy" onerror="this.remove()">' : '') + '</span>' +
    '<span class="pl-b"><time>Năm ' + a.y + '</time><b>' + esc(a.name) + '</b><span>' + esc(a.d) + '</span>' + (n ? '<em>Xem bài viết →</em>' : '') + '</span></a>';
}

function hubBody() {
  var words = HUB.q.toLowerCase().split(/\s+/).filter(Boolean);
  var hit = function (t) { t = t.toLowerCase(); return words.every(function (w) { return t.indexOf(w) > -1; }); };
  var news = NEWS.filter(function (n) { return (!HUB.sp || n[5].indexOf(HUB.sp) > -1) && hit(n[3]); });
  var vids = allVideos().filter(function (v) { return (!HUB.sp || v[3] === HUB.sp) && hit(v[1]); });
  var tin = news.filter(function (n) { return n[2] !== 'tailieu'; });
  var docs = news.filter(function (n) { return n[2] === 'tailieu'; });
  var list;
  if (HUB.kind === 'video') list = vids.map(videoCard);
  else if (HUB.kind === 'tai-lieu') list = docs.map(newsRowWithDl);
  else if (HUB.kind === 'chinh-sach') list = news.filter(isPolicy).map(newsRowWithDl);
  else if (HUB.kind !== 'noi-bo') list = news.map(hubCard).concat(vids.map(videoCard));
  else if (HUB.cat === 'bao-chi') list = PRESS.filter(function (a) { return !HUB.sp && hit(a.title); }).map(pressHubCard);
  else if (HUB.cat === 'giai-thuong') list = AWARD_ORDER.filter(function (k) { return !HUB.sp && hit(AWARDS[k].name); }).map(awardNewsCard);
  else list = tin.filter(function (n) { return !HUB.cat || n[2] === HUB.cat; }).map(hubCard)
    .concat(HUB.cat || HUB.sp ? [] : PRESS.filter(function (a) { return hit(a.title); }).map(pressHubCard));
  return '<div class="hub-list ' + (HUB.kind === 'tai-lieu' || HUB.kind === 'chinh-sach' ? 'doclist' : 'pl-grid') + '">' + list.join('') + '</div><p class="muted" id="hub-empty" hidden>Không có kết quả phù hợp.</p><nav class="job-pager" id="hub-pager" aria-label="Phân trang"></nav>';
}

function hubPaginate() {
  if (!$('#hub')) return;
  HUB.page = showPage($$('#hub .hub-list > *'), function () { return true; }, HUB.page, HUB.all, $('#hub-pager'), $('#hub-empty'));
}

function filterBar(id, placeholder, controls) {
  return '<div class="hub-bar"><input id="' + id + '" type="search" autocomplete="off" placeholder="' + placeholder + '" aria-label="' + placeholder + '">' + controls + '</div>';
}

function pressHubCard(a) {
  return '<a class="pl-card" href="' + a.url + '" target="_blank" rel="noopener"><span class="pl-img hub-img"><img src="' + a.img + '" alt="" loading="lazy"></span>' +
    '<span class="pl-b"><time>' + esc(a.src) + '</time><span>' + esc(a.title) + '</span><em>Xem chi tiết →</em></span></a>';
}

var HUB_CATS = [['', 'Tất cả chuyên mục'], ['tin', 'Tin công ty'], ['taphuan', 'Tập huấn, sự kiện'], ['bao-chi', 'Báo chí'], ['giai-thuong', 'Giải thưởng']];

/* Chính sách pháp luật: văn bản, chế độ kế toán; Tin tức nội bộ: mọi tin còn lại */
function isPolicy(n) { return n[2] === 'tailieu' && /Thông tư|Nghị định|chế độ kế toán/i.test(n[3]); }
function hubLabel(n) { return isPolicy(n) ? 'Chính sách pháp luật' : n[2] === 'tailieu' ? 'Tài liệu' : n[2] === 'taphuan' ? 'Tập huấn, sự kiện' : 'Tin công ty'; }

function pResHub(sp, kind, cat) {
  HUB = { kind: kind || '', cat: cat || '', sp: sp, q: '', page: 1, all: false };
  setTimeout(hubPaginate);
  var option = function (v, label, on) { return '<option value="' + v + '"' + (on ? ' selected' : '') + '>' + esc(label) + '</option>'; };
  var controls = '<select id="hub-sp" class="select" aria-label="Lọc theo sản phẩm">' + option('', 'Tất cả sản phẩm') + PRODUCTS.map(function (p) { return option(p.slug, p.name, sp === p.slug); }).join('') + '</select>' +
    '<select id="hub-cat" class="select" aria-label="Chuyên mục tin"' + (HUB.kind === 'noi-bo' ? '' : ' hidden') + '>' + HUB_CATS.map(function (c) { return option(c[0], c[1], HUB.cat === c[0]); }).join('') + '</select>' +
    '<div class="hub-kinds" role="group" aria-label="Loại nội dung">' + HUB_KINDS.map(function (k) { return '<button type="button" class="chip chip-btn" data-hub-kind="' + k[0] + '" aria-pressed="' + (k[0] === HUB.kind) + '">' + k[1] + '</button>'; }).join('') + '</div>';
  return '<h1 class="sr">Tin tức và Tài liệu</h1><section class="sec-s"><div class="wrap">' + filterBar('hub-q', 'Tìm theo tiêu đề...', controls) + '<div id="hub">' + hubBody() + '</div></div></section>';
}

function hubRefresh() { var h = $('#hub'); h.innerHTML = hubBody(); bindVideos(h); hubPaginate(); }
function hubReset() { HUB.page = 1; HUB.all = false; }

document.addEventListener('click', function (e) {
  var k = e.target.closest('[data-hub-kind]');
  if (k) { HUB.kind = k.getAttribute('data-hub-kind'); HUB.cat = ''; var c = $('#hub-cat'); c.value = ''; c.hidden = HUB.kind !== 'noi-bo'; $$('[data-hub-kind]').forEach(function (b) { b.setAttribute('aria-pressed', b === k ? 'true' : 'false'); }); hubReset(); hubRefresh(); return; }
  if (!e.target.closest('#hub-pager')) return;
  var b = e.target.closest('[data-page]');
  if (e.target.closest('[data-all]')) { HUB.q = ''; HUB.sp = ''; $('#hub-q').value = ''; $('#hub-sp').value = ''; HUB.all = true; hubRefresh(); }
  else if (b) { HUB.page = +b.getAttribute('data-page'); hubPaginate(); window.scrollTo({ top: 0, behavior: 'instant' }); }
});
document.addEventListener('input', function (e) { if (e.target.id === 'hub-q') { HUB.q = e.target.value; hubReset(); hubRefresh(); } });
document.addEventListener('change', function (e) { if (e.target.id === 'hub-sp' || e.target.id === 'hub-cat') { HUB[e.target.id.slice(4)] = e.target.value; hubReset(); hubRefresh(); } });

/* Phân trang 12 mục/trang kèm nút Xem tất cả (Sản phẩm, Tuyển dụng) */
function showPage(cards, match, page, all, nav, empty) {
  var found = cards.filter(function (c) { c.hidden = true; return match(c); });
  var pages = all ? 1 : Math.max(1, Math.ceil(found.length / 12));
  page = Math.min(Math.max(1, page), pages);
  (all ? found : found.slice((page - 1) * 12, page * 12)).forEach(function (c) { c.hidden = false; });
  empty.hidden = found.length > 0;
  var btn = function (p, label, inner, cls) { return '<button type="button" class="' + cls + '" data-page="' + p + '" aria-label="' + label + '"' + (p < 1 || p > pages ? ' disabled' : '') + (cls === 'dot' && p === page ? ' aria-current="page"' : '') + '>' + inner + '</button>'; };
  var dots = '';
  for (var i = 1; i <= pages; i++) dots += btn(i, 'Trang ' + i, '', 'dot');
  nav.innerHTML = btn(page - 1, 'Trang trước', '‹', 'arr') + dots + btn(page + 1, 'Trang sau', '›', 'arr') + '<button type="button" class="all" data-all>Xem tất cả →</button>';
  return page;
}
