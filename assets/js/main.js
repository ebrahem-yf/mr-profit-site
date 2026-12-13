/* Mr Profit — site script. No external dependencies, no innerHTML. */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('js');

  function $(sel, ctx) { return (ctx || doc).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  /* ---------- Navigation (delegated, survives language swaps) ---------- */
  function closeSubs(except) {
    $$('.has-sub.open').forEach(function (li) {
      if (li === except) return;
      li.classList.remove('open');
      var b = $('.sub-toggle', li); if (b) b.setAttribute('aria-expanded', 'false');
    });
  }
  function closeNav() {
    var nav = $('#site-nav'), bur = $('.burger');
    if (nav) nav.classList.remove('open');
    if (bur) bur.setAttribute('aria-expanded', 'false');
  }

  doc.addEventListener('click', function (e) {
    var t = e.target;
    var sub = t.closest('.sub-toggle');
    if (sub) {
      var li = sub.parentElement, open = !li.classList.contains('open');
      closeSubs(li);
      li.classList.toggle('open', open);
      sub.setAttribute('aria-expanded', String(open));
      return;
    }
    if (!t.closest('.has-sub')) closeSubs();

    var bur = t.closest('.burger');
    if (bur) {
      var nav = $('#site-nav'), o = !nav.classList.contains('open');
      nav.classList.toggle('open', o);
      bur.setAttribute('aria-expanded', String(o));
      return;
    }
    if (t.closest('#site-nav a')) { closeNav(); closeSubs(); }

    var c = t.closest('[data-contact]');
    if (c) {
      var dlg = $('#contact-dialog');
      if (dlg && typeof dlg.showModal === 'function') { e.preventDefault(); dlg.showModal(); }
      return;
    }
    var cc = t.closest('[data-consent]');
    if (cc) {
      if (window.mrpConsent) window.mrpConsent.set(cc.getAttribute('data-consent'));
      var bar = $('#cookie-bar'); if (bar) bar.hidden = true;
      return;
    }
    if (t.closest('[data-consent-open]')) { var cb = $('#cookie-bar'); if (cb) { cb.hidden = false; var fb = cb.querySelector('button'); if (fb) fb.focus(); } return; }
    var po = t.closest('.pf-open');
    if (po) { openLightbox(po); return; }
    var lbn = t.closest('[data-lb]');
    if (lbn) { stepLightbox(parseInt(lbn.getAttribute('data-lb'), 10)); return; }
    if (t.closest('[data-close]')) { var d = t.closest('dialog'); if (d) d.close(); return; }
    if (t.matches && (t.matches('dialog.contact-dialog') || t.matches('dialog.lightbox') || t.matches('.lb-inner'))) { var dd = t.closest('dialog'); if (dd) dd.close(); return; }

    // Any "#audit" button on a page that has the form: scroll to it and put the cursor in the first field
    var au = t.closest('a[href$="#audit"]');
    if (au && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0 && goAudit(au.getAttribute('href'))) {
      e.preventDefault();
      return;
    }
    var sw = t.closest('[data-lang-switch]');
    if (sw && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
      e.preventDefault();
      castLanguage(sw.getAttribute('href'));
    }
  });
  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeSubs(); closeNav(); }
    var lb = $('#lightbox');
    if (lb && lb.open && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      var fwd = e.key === 'ArrowRight' ? 1 : -1;
      stepLightbox(root.dir === 'rtl' ? -fwd : fwd);
    }
  });

  /* ---------- Lightbox for real-work screenshots ---------- */
  var lbItems = [], lbIndex = 0;
  function showLightbox() {
    var lb = $('#lightbox'), b = lbItems[lbIndex];
    if (!lb || !b) return;
    var img = $('.lb-img', lb);
    img.src = b.getAttribute('data-full');
    img.width = parseInt(b.getAttribute('data-w'), 10) || 0;
    img.height = parseInt(b.getAttribute('data-h'), 10) || 0;
    img.alt = b.getAttribute('data-cap') || '';
    $('.lb-cap', lb).textContent = b.getAttribute('data-cap') || '';
    $('.lb-count', lb).textContent = (lbIndex + 1) + ' / ' + lbItems.length;
    var multi = lbItems.length > 1;
    $$('.lb-btn', lb).forEach(function (x) { x.hidden = !multi; });
  }
  function openLightbox(btn) {
    var lb = $('#lightbox');
    if (!lb || typeof lb.showModal !== 'function') { window.open(btn.getAttribute('data-full'), '_blank', 'noopener'); return; }
    var gal = btn.closest('[data-gallery]');
    lbItems = gal ? $$('.pf-open', gal) : [btn];
    lbIndex = Math.max(0, lbItems.indexOf(btn));
    showLightbox();
    lb.showModal();
  }
  function stepLightbox(d) {
    if (!lbItems.length) return;
    lbIndex = (lbIndex + d + lbItems.length) % lbItems.length;
    showLightbox();
  }

  /* ---------- Counters & in-view effects ---------- */
  function fmt(n, f) {
    if (f === 'k') return n >= 1000 ? (Math.round(n / 100) / 10).toLocaleString('en-US') + 'K' : String(Math.round(n));
    return Math.round(n).toLocaleString('en-US');
  }
  function count(el) {
    var end = parseFloat(el.getAttribute('data-count')), f = el.getAttribute('data-format');
    if (isNaN(end) || reduce) return;
    var dur = 1600, t0 = performance.now();
    (function step(now) {
      var p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(end * e, f);
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }
  function observe(scope) {
    if (!('IntersectionObserver' in window)) { $$('.gsc,.ads-board,.journey,.gmc-card', scope).forEach(function (x) { x.classList.add('in', 'on'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target; io.unobserve(el);
        if (el.hasAttribute('data-count')) count(el);
        else if (el.classList.contains('gmc-card')) setTimeout(function () { el.classList.add('on'); }, 500);
        else el.classList.add('in');
      });
    }, { threshold: 0.35 });
    $$('[data-count],.gsc,.ads-board,.journey,.gmc-card', scope).forEach(function (el) { io.observe(el); });
  }

  /* ---------- Audit form ---------- */
  function initForm(scope) {
    var form = $('#audit-form', scope);
    if (!form || form.dataset.bound) return;
    form.dataset.bound = '1';
    var ds = form.dataset, alertEl = $('#form-alert', form), ok = $('#form-ok', scope);
    var btn = $('button[type=submit]', form), label = btn.textContent;
    var KEY = 'mrp_last_submit';

    function setErr(input, msg) {
      var p = doc.getElementById(input.id + '-err');
      if (p) p.textContent = msg || '';
      if (msg) { input.setAttribute('aria-invalid', 'true'); input.setAttribute('aria-describedby', input.id + '-err'); }
      else input.removeAttribute('aria-invalid');
    }
    function check(input) {
      var v = input.value.trim();
      if (!v) return input.tagName === 'SELECT' ? ds.vSelect : ds.vRequired;
      if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return ds.vEmail;
      if (input.type === 'tel' && !/^\+?[0-9 ]{8,19}$/.test(v)) return ds.vPhone;
      if (input.type === 'url') {
        try { var u = new URL(v); if (!/^https?:$/.test(u.protocol) || u.hostname.indexOf('.') < 0) return ds.vUrl; }
        catch (_) { return ds.vUrl; }
      }
      if (input.minLength > 0 && v.length < input.minLength) return input.tagName === 'TEXTAREA' ? ds.vShort : ds.vRequired;
      return '';
    }
    var fields = $$('input:not([name=_honey]),textarea,select', form);
    fields.forEach(function (f) {
      f.addEventListener('blur', function () { if (f.value) setErr(f, check(f)); });
      f.addEventListener('change', function () { if (f.tagName === 'SELECT') setErr(f, check(f)); });
      f.addEventListener('input', function () { if (f.getAttribute('aria-invalid')) setErr(f, check(f)); });
    });
    var site = $('#f-site', form);
    site.addEventListener('blur', function () {
      var v = site.value.trim();
      if (v && !/^https?:\/\//i.test(v)) { site.value = 'https://' + v; setErr(site, check(site)); }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      alertEl.textContent = '';
      var first = null;
      fields.forEach(function (f) { var m = check(f); setErr(f, m); if (m && !first) first = f; });
      if (first) { first.focus(); return; }

      var hp = form.elements._honey;
      if (hp && hp.value) { showOk(); return; } // bot: pretend success, send nothing

      var last = parseInt(sessionStorage.getItem(KEY) || '0', 10);
      if (Date.now() - last < 60000) { alertEl.textContent = ds.wait; return; }

      var w3key = ds.w3key || '';
      var endpoint = 'https://api.web3forms.com/submit';
      if (!/^[A-Za-z0-9-]{20,64}$/.test(w3key)) { alertEl.textContent = ds.err; return; }

      var subject = root.lang === 'en' ? 'Free audit request | mr-profit.net' : 'طلب تدقيق مجاني | mr-profit.net';
      var payload = {
        access_key: w3key,
        subject: subject,
        from_name: 'mr-profit.net',
        botcheck: false,
        name: form.elements.name.value.trim().slice(0, 80),
        email: form.elements.email.value.trim().slice(0, 120),
        whatsapp: form.elements.whatsapp.value.trim().slice(0, 20),
        website: form.elements.website.value.trim().slice(0, 200),
        monthly_sales: form.elements.sales.value.slice(0, 40),
        problem: form.elements.problem.value.trim().slice(0, 1200),
        language: root.lang
      };
      btn.disabled = true; btn.textContent = ds.sending;
      var ctrl = 'AbortController' in window ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 15000) : null;
      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload),
        signal: ctrl ? ctrl.signal : undefined
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (!r.ok || j.success === false || j.success === 'false') {
            // Web3Forms explains the refusal here (e.g. an invalid key)
            if (window.console && j.message) console.warn('Web3Forms:', j.message);
            throw new Error('send');
          }
        });
      }).then(function () {
        sessionStorage.setItem(KEY, String(Date.now()));
        showOk();
      }).catch(function () {
        alertEl.textContent = ds.err;
        btn.disabled = false; btn.textContent = label;
      }).finally(function () { if (timer) clearTimeout(timer); });
    });

    // Success toast: shows for a few seconds, then hides by itself; the form resets for a new request
    var okTimer = null;
    function showOk() {
      form.reset();
      fields.forEach(function (f) { setErr(f, ''); });
      btn.disabled = false; btn.textContent = label;
      if (!ok) return;
      clearTimeout(okTimer);
      ok.hidden = false;
      requestAnimationFrame(function () { ok.classList.add('show'); });
      okTimer = setTimeout(hideOk, 4500);
    }
    function hideOk() {
      if (!ok) return;
      ok.classList.remove('show');
      setTimeout(function () { ok.hidden = true; }, reduce ? 0 : 300);
    }
    if (ok) ok.addEventListener('click', hideOk);
  }

  /* ---------- Magic language switch ---------- */
  function textEls(scope, onlyVisible) {
    var out = [], vh = window.innerHeight;
    var walker = doc.createTreeWalker(scope, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) { return n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT; }
    });
    var seen = new Set(), n;
    while ((n = walker.nextNode()) && out.length < 260) {
      var el = n.parentElement;
      if (!el || seen.has(el) || el.closest('dialog,script,style,.marquee,.sr-only,.skip')) continue;
      seen.add(el);
      if (onlyVisible) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -40 || r.top > vh + 40 || r.width === 0) continue;
      }
      out.push(el);
    }
    return out;
  }
  function stagger(els, cls) {
    els.forEach(function (el) {
      el.style.setProperty('--d', Math.round(Math.random() * 320) + 'ms');
      el.classList.add(cls);
    });
  }
  var casting = false;
  function castLanguage(url) {
    if (casting) return;
    if (reduce || !window.fetch || !window.DOMParser) { location.href = url; return; }
    casting = true;
    var swap = $('#swap');
    var fetched = fetch(url, { credentials: 'same-origin' }).then(function (r) {
      if (!r.ok) throw new Error('nav'); return r.text();
    });
    stagger(textEls(swap, true), 'sw');
    root.classList.add('casting');

    Promise.all([fetched, wait(640)]).then(function (res) {
      var next = new DOMParser().parseFromString(res[0], 'text/html');
      var nswap = next.getElementById('swap');
      if (!nswap) throw new Error('nav');
      var keepScroll = $('.home-layout') && next.body.classList.contains('home-layout');
      var ratio = keepScroll ? window.scrollY / Math.max(1, root.scrollHeight - window.innerHeight) : 0;

      root.lang = next.documentElement.lang;
      root.dir = next.documentElement.dir;
      doc.title = next.title;
      doc.body.className = next.body.className;
      ['meta[name=description]', 'meta[name=keywords]', 'link[rel=canonical]', 'meta[property="og:title"]', 'meta[property="og:description"]', 'meta[property="og:url"]', 'meta[property="og:locale"]'].forEach(function (sel) {
        var a = $(sel, doc.head), b = next.head.querySelector(sel);
        if (a && b) a.replaceWith(doc.importNode(b, true));
      });
      var imported = doc.importNode(nswap, true);
      swap.replaceWith(imported);
      history.pushState({ mrp: 1 }, '', url);
      window.scrollTo(0, keepScroll ? ratio * Math.max(0, root.scrollHeight - window.innerHeight) : 0);

      init(imported);
      var incoming = textEls(imported, true);
      stagger(incoming, 'sw-in');
      var live = $('#live'); if (live) live.textContent = root.lang === 'en' ? 'English' : 'العربية';
      setTimeout(function () {
        incoming.forEach(function (el) { el.classList.remove('sw-in'); el.style.removeProperty('--d'); });
        root.classList.remove('casting');
        casting = false;
      }, 1200);
    }).catch(function () { location.href = url; });
  }
  window.addEventListener('popstate', function () { location.reload(); });

  /* ---------- Jump to the audit form ---------- */
  function goAudit(href) {
    var sec = doc.getElementById('audit'), field = doc.getElementById('f-name');
    if (!sec || !field) return false;
    if (href && href.charAt(0) !== '#') {
      // a link to another page's form: follow it unless it points at this page
      var u; try { u = new URL(href, location.href); } catch (_) { return false; }
      if (u.pathname !== location.pathname) return false;
    }
    sec.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    if (history.replaceState) history.replaceState(history.state, '', '#audit');
    setTimeout(function () { try { field.focus({ preventScroll: true }); } catch (_) { field.focus(); } }, reduce ? 0 : 650);
    return true;
  }
  if (location.hash === '#audit') window.addEventListener('load', function () { goAudit('#audit'); });

  /* ---------- Init ---------- */
  function initConsent(scope) {
    var bar = scope.querySelector ? scope.querySelector('#cookie-bar') : null;
    if (bar && window.mrpConsent && !window.mrpConsent.choice()) bar.hidden = false;
  }
  function init(scope) {
    observe(scope);
    initForm(scope);
    initConsent(scope);
  }
  init(doc);
})();
