/* js/router.js */
'use strict';

function bindVideos(root) {
        $$('[data-yt]', root).forEach(function (b) {
          b.addEventListener('click', function () {
            var f = document.createElement('iframe');
            f.src = 'https://www.youtube-nocookie.com/embed/' + b.getAttribute('data-yt') + '?autoplay=1&rel=0';
            f.title = b.getAttribute('aria-label').replace('Phát video: ', '');
            f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen = true;
            b.parentNode.replaceChild(f, b);
          });
        });
      }

function bindCalc(root) {
        var c = $('[data-calc]', root); if (!c) return;
        var inp = $('input', c);
        var upd = function () {
          var n = Math.min(999, Math.max(1, parseInt(inp.value, 10) || 1));
          $('[data-o=a]', c).textContent = fmt(PRICING.first);
          $('[data-o=lb]', c).textContent = (n - 1) + ' người dùng tiếp theo × ' + fmt(PRICING.next);
          $('[data-o=b]', c).textContent = fmt((n - 1) * PRICING.next);
          $('[data-o=t]', c).textContent = fmt(calcCost(n));
        };
        $$('button', c).forEach(function (b) { b.addEventListener('click', function () { inp.value = Math.min(999, Math.max(1, (parseInt(inp.value, 10) || 1) + +b.getAttribute('data-d'))); upd(); }); });
        inp.addEventListener('input', upd); inp.addEventListener('blur', function () { inp.value = Math.min(999, Math.max(1, parseInt(inp.value, 10) || 1)); upd(); });
        upd();
      }

function bindCounters(root) {
        var boxes = Array.prototype.slice.call(root ? root.querySelectorAll('.count-num') : []);
        if (!boxes.length) return;
        var done = false;
        var run = function () {
          if (done) return; done = true;
          boxes.forEach(function (el) {
            var to = +el.getAttribute('data-to'), disp = el.getAttribute('data-disp') || String(to);
            var dur = 1400, start = null;
            var step = function (ts) {
              if (!start) start = ts;
              var prog = Math.min(1, (ts - start) / dur);
              var ease = 1 - Math.pow(1 - prog, 3);
              var val = Math.round(ease * to);
              if (to >= 1000000) el.textContent = (val / 1000000).toFixed(1).replace('.', ',') + ' triệu';
              else if (to >= 10000) el.textContent = val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
              else el.textContent = val;
              if (prog < 1) requestAnimationFrame(step);
              else el.textContent = disp;
            };
            requestAnimationFrame(step);
          });
        };
        var sec = boxes[0].closest('.stats-sec');
        if (!sec) { run(); return; }
        if ('IntersectionObserver' in window) {
          var obs = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) { if (e.isIntersecting) { run(); obs.disconnect(); } });
          }, { threshold: 0.25 });
          obs.observe(sec);
        } else { run(); }
      }

function bindCarousels(root) {
        function makeCarousel(trackId, prevId, nextId, dotSel, visCount, autoPlay) {
          var track = root ? root.querySelector('#' + trackId) : null;
          if (!track) return;
          var slides = Array.prototype.slice.call(track.children);
          var total = slides.length;
          var idx = 0;
          var prev = root.querySelector('#' + prevId);
          var next = root.querySelector('#' + nextId);
          var dots = root ? Array.prototype.slice.call(root.querySelectorAll(dotSel)) : [];
          function gap() { return 14; }
          function slideW() {
            var tw = track.parentNode ? track.parentNode.offsetWidth : 0;
            if (tw < 1) tw = 800;
            var w = window.innerWidth || 800;
            var vis = w <= 540 ? 1 : w <= 860 ? 2 : visCount;
            return (tw - gap() * (vis - 1)) / vis;
          }
          function getVis() {
            var w = window.innerWidth || 800;
            return w <= 540 ? 1 : w <= 860 ? 2 : visCount;
          }
          function update() {
            var sw = slideW();
            var vis = getVis();
            var max = Math.max(0, total - vis);
            if (idx > max) idx = max;
            track.style.transform = 'translateX(-' + (idx * (sw + gap())) + 'px)';
            if (prev) prev.disabled = idx === 0;
            if (next) next.disabled = idx >= max;
            dots.forEach(function (d, i) { d.classList.toggle('active', i === idx); });
          }
          if (prev) prev.addEventListener('click', function () { if (idx > 0) { idx--; update(); } });
          if (next) next.addEventListener('click', function () { var vis = getVis(); if (idx < total - vis) { idx++; update(); } });
          dots.forEach(function (d, i) { d.addEventListener('click', function () { idx = i; update(); }); });
          setTimeout(update, 60);
          if (autoPlay) { setInterval(function () { var vis = getVis(); if (idx < total - vis) { idx++; } else { idx = 0; } update(); }, 3000); }
          window.addEventListener('resize', function () { update(); }, { passive: true });
        }
        makeCarousel('ecoTrack', 'ecoPrev', 'ecoNext', '.eco-dot', 4, true);
        makeCarousel('awTrack', 'awPrev', 'awNext', '.aw-dot', 4, true);
      }

function bindSlider(root) {
        var hs = $('.hs', root); if (!hs) return;
        var slides = $$('.hs-s', hs), dots = $$('[data-hs-go]', hs), cur = 0, timer = null, paused = false;
        var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
        var go = function (i) {
          cur = (i + slides.length) % slides.length;
          slides.forEach(function (s, k) { var on = k === cur; s.classList.toggle('on', on); s.setAttribute('aria-hidden', on ? 'false' : 'true'); s.tabIndex = on ? 0 : -1; });
          dots.forEach(function (d, k) { if (k === cur) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
        };
        var start = function () { stop(); if (!paused && !reduce) timer = setInterval(function () { if (!document.body.contains(hs)) return stop(); go(cur + 1); }, 3000); };
        var stop = function () { if (timer) clearInterval(timer); timer = null; };
        $$('[data-hs]', hs).forEach(function (b) { b.addEventListener('click', function () { go(cur + +b.getAttribute('data-hs')); start(); }); });
        dots.forEach(function (d) { d.addEventListener('click', function () { go(+d.getAttribute('data-hs-go')); start(); }); });
        hs.addEventListener('mouseenter', stop); hs.addEventListener('mouseleave', start);
        hs.addEventListener('focusin', stop); hs.addEventListener('focusout', start);
        var x0 = null;
        hs.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
        hs.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) { go(cur + (dx < 0 ? 1 : -1)); start(); } x0 = null; });
        window.SB_stopSlider = stop;
        go(0); start();
      }

/* ---------- Router ---------- */
function parse() {
        var h = location.hash.replace(/^#/, '') || '/';
        var qi = h.indexOf('?'), q = {}, path = qi > -1 ? h.slice(0, qi) : h;
        if (qi > -1) h.slice(qi + 1).split('&').forEach(function (kv) { var p = kv.split('='); if (p[0]) q[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || ''); });
        return { parts: path.split('/').filter(Boolean), q: q };
      }

var TITLES = { '': 'Trang chủ' };
var lastProduct = '';

function render() {
        var r = parse(), a = r.parts, html, top = '', title = '';
        closeMenus(); toggleDrawer(false); if (window.SB_stopSlider) window.SB_stopSlider();
        if (!a.length) { html = pHome(); title = 'Giải pháp số cho tài chính công, đầu tư công và kế toán'; }
        else if (a[0] === 'san-pham') { top = 'sp'; if (a.length === 1) { html = pProducts(r.q); title = 'Sản phẩm'; } else if (a.length <= 3) { html = pProduct(a[1], a[2]); title = P[a[1]] ? P[a[1]].name : ''; } else html = pNotFound(); }
        else if (a[0] === 'giai-phap' && a.length === 1) { top = 'gp'; html = pSolutions(); title = 'Giải pháp'; }
        else if (a[0] === 'tin-tuc-tai-lieu' && a.length <= 2) { top = 'tn'; html = pResources(a[1] || '', r.q); title = RES_NAME; }
        else if (a[0] === 've-smartbooks' && a.length <= 2) { top = 've'; html = pAbout(a[1] || '', r.q); title = 'Giới thiệu'; }
        else if (a[0] === 'lien-he' && a.length === 1) { top = 'lh'; html = pContact(); title = 'Liên hệ'; }
        else if (a[0] === 'tuyen-dung' && a.length === 2) { top = 'td'; html = pRecruitDetail(a[1]); title = 'Tuyển dụng'; }
        else if (a[0] === 'tuyen-dung' && a.length === 1) { top = 'td'; html = pRecruit(); title = 'Tuyển dụng'; }
        else if (a[0] === 'dung-thu' && a.length === 1) { html = pTrial('trial', r.q); title = 'Đăng ký dùng thử'; }
        else if (a[0] === 'dat-lich-demo' && a.length === 1) { html = pTrial('demo', r.q); title = 'Đặt lịch demo'; }
        else if ((a[0] === 'dang-nhap' || a[0] === 'dang-ky') && a.length === 1) { html = pAuth(a[0]); title = a[0] === 'dang-ky' ? 'Đăng ký' : 'Đăng nhập'; }
        else html = pNotFound();
        if (!title) title = 'Không tìm thấy trang';
        var slug = a[0] === 'san-pham' ? a[1] : '', sameProduct = !!slug && slug === lastProduct;
        lastProduct = slug;
        var m = $('#main'); m.innerHTML = html;
        var y = 0, ph = sameProduct && $('.pd-hero', m);
        if (ph) { y = ph.getBoundingClientRect().bottom + window.scrollY - $('#hdr').offsetHeight; }
        document.title = title + ' | SmartBooks';
        setActiveNav(top);
        document.body.classList.toggle('is-product', a[0] === 'san-pham' && a.length > 1 && !!P[a[1]]);
        bindVideos(m); bindCalc(m); bindForms(m); bindAuth(m); bindSlider(m); bindCounters(m); bindCarousels(m);
        var sel = $('#res-sp', m);
        if (sel) sel.addEventListener('change', function () { var t = sel.getAttribute('data-type'); location.hash = RES + (t ? '/' + t : '') + (sel.value ? '?sp=' + sel.value : ''); });
        if (!window.SB_noScroll) window.scrollTo({ top: y, behavior: 'instant' });
        m.focus({ preventScroll: true });
        if (r.q.gt && AWARDS[r.q.gt]) { var el = document.getElementById('aw-' + r.q.gt); if (el) { el.classList.add('hl'); el.scrollIntoView({ block: 'center' }); el.focus({ preventScroll: true }); } }
      }

window.addEventListener('hashchange', render);
window.addEventListener('DOMContentLoaded', function () { render(); });
