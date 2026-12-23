/* js/utils.js */
'use strict';

var $ = function (s, r) { return (r || document).querySelector(s); };

var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

var fmt = function (n) { return n.toLocaleString('vi-VN').replace(/,/g, '.') + ' đ'; };

var isPriced = function (slug) { return PRICING.products.indexOf(slug) > -1; };

var calcCost = function (n) { n = Math.max(1, Math.floor(n || 1)); return PRICING.first + (n - 1) * PRICING.next; };

window.SB_calcCost = calcCost;

var newsUrl = function (n) { return SITE.old + '/Tin-tuc/' + encodeURI(n[4]).replace(/#/g, '%23') + '.html'; };

/* ---------- Icons ---------- */
var IC = {
        bank: '<path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
        ledger: '<path d="M6 3h11a2 2 0 012 2v14a2 2 0 01-2 2H6zM6 3a2 2 0 00-2 2v14a2 2 0 002 2M9 8h7M9 12h7M9 16h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
        case: '<path d="M4 8h16v11H4zM9 8V5h6v3M4 13h16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
        spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
        phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
        mail: '<path d="M3 6h18v12H3zM3 7l9 7 9-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
        pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="10" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/>',
        shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
        users: '<circle cx="9" cy="8" r="3.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 19a6 6 0 0112 0M16 5a3 3 0 010 6M21 19a5 5 0 00-4-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
        tool: '<path d="M14 6a4 4 0 005 5l-8 8a2 2 0 01-3-3l8-8a4 4 0 01-2-2z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
        book: '<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM4 19V5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
        award: '<circle cx="12" cy="9" r="5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8.5 13l-1.5 8 5-3 5 3-1.5-8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>'
      };

var icon = function (k) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (IC[k] || IC.spark) + '</svg>'; };

var chev = '<svg class="chev" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';

var badge = function (p) { return p.badge === 'new' ? '<span class="tag tag-new">Mới</span>' : ''; };

var mono = function (p) {
        if (p.logo && !p.logoBox) return '<span class="mono" style="background:' + p.color + '"><span aria-hidden="true">' + esc(p.mono) + '</span><img src="' + p.logo + '" alt="Logo ' + esc(p.name) + '" width="44" height="44" loading="lazy" onerror="this.remove()"></span>';
        return '<span class="mono" style="background:' + p.color + '" aria-hidden="true">' + esc(p.mono) + '</span>';
      };

/* ---------- Shared pieces ---------- */
function ctaBand(title, text, sp) {
        var q = sp ? '?sp=' + sp : '';
        return '<section class="sec-s"><div class="wrap"><div class="cta-band"><div><h2>' + esc(title) + '</h2><p>' + esc(text) + '</p></div>' +
          '<div class="acts"><a class="btn btn-p" href="#/dat-lich-demo' + q + (q ? '&amp;' : '?') + 'hinh-thuc=dung-thu">Đăng ký dùng thử</a><a class="btn btn-o" href="#/dat-lich-demo' + q + '">Đặt lịch demo</a></div></div></div></section>';
      }

function pageHead(crumbs, title, lead, extra) {
        return '<header class="phead"><div class="wrap"><h1>' + title + '</h1></div></header>' +
          (lead || extra ? '<div class="wrap plead">' + (lead ? '<p>' + lead + '</p>' : '') + (extra || '') + '</div>' : '');
      }

function allVideos() { var out = []; PRODUCTS.forEach(function (p) { if (p.res && p.res.videos) p.res.videos.forEach(function (v) { out.push(v.concat([p.slug])); }); }); return out; }

/* ---------- Pages ---------- */
function newsThumb(n) {
        var ph = '<div class="nph nph-' + n[2] + '"><span class="nph-i">' + icon(n[2] === 'tailieu' ? 'book' : n[2] === 'taphuan' ? 'users' : 'spark') + '</span><b>' + esc(TYPE[n[2]]) + '</b><small>' + n[1].slice(3) + '</small></div>';
        var imgSrc = n[6] ? (n[6].indexOf('/') === 0 ? IMGB + n[6] : n[6]) : '';
        return imgSrc ? ph + '<img src="' + imgSrc + '" alt="' + esc(n[3]) + '" loading="lazy" onerror="this.remove()">' : ph;
      }

function productNews(slug) { return NEWS.filter(function (n) { return n[5].indexOf(slug) > -1; }); }

function pager(base, page, pages) {
        if (pages < 2) return '';
        var link = function (p, label, extra) { return '<a href="' + base + (base.indexOf('?') > -1 ? '&' : '?') + 'trang=' + p + '"' + (extra || '') + '>' + label + '</a>'; };
        var out = '<nav class="pager" aria-label="Phân trang">' + (page > 1 ? link(page - 1, '‹ Trước', ' rel="prev"') : '<span class="off">‹ Trước</span>');
        for (var i = 1; i <= pages; i++) {
          if (i === 1 || i === pages || Math.abs(i - page) <= 1) out += i === page ? '<span class="cur" aria-current="page">' + i + '</span>' : link(i, i);
          else if (Math.abs(i - page) === 2) out += '<span class="gap">…</span>';
        }
        return out + (page < pages ? link(page + 1, 'Sau ›', ' rel="next"') : '<span class="off">Sau ›</span>') + '</nav>';
      }

function emptyRes() { return '<div class="empty">Chưa có nội dung cho lựa chọn này. <a href="' + RES + '">Xem tất cả</a></div>'; }

function pNotFound() {
        return '<section class="nf"><div class="wrap"><h1>Không tìm thấy trang</h1><p class="lead">Đường dẫn không tồn tại hoặc đã thay đổi.</p><div class="hero-cta" style="justify-content:center"><a class="btn btn-p" href="#/">Về trang chủ</a><a class="btn btn-o" href="#/san-pham">Xem sản phẩm</a></div></div></section>';
      }
