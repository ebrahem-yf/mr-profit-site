/* Cookie consent + Google Analytics 4 (G-GENR6TGEQK, Google Consent Mode v2)
   + Microsoft Clarity (zsjc4c5stm).
   Everything starts denied. gtag.js and Clarity are only loaded after the visitor accepts,
   so nothing is sent to Google before that. Kept in a file so the CSP needs no
   'unsafe-inline'. The banner itself is in _includes/footer.html and wired in main.js. */
(function () {
  var KEY = 'mrp-consent', GA = 'G-GENR6TGEQK', CLARITY = 'zsjc4c5stm', loaded = false;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('consent', 'default', {
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
    analytics_storage: 'denied', functionality_storage: 'granted', security_storage: 'granted'
  });

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function write(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadAnalytics() {
    if (loaded) return;
    loaded = true;
    gtag('consent', 'update', { analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('config', GA);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA;
    document.head.appendChild(s);
    loadClarity();
  }

  function loadClarity() {
    var c = window.clarity = window.clarity || function () { (c.q = c.q || []).push(arguments); };
    c('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
    var t = document.createElement('script');
    t.async = true;
    t.src = 'https://www.clarity.ms/tag/' + CLARITY;
    document.head.appendChild(t);
  }

  function clearGaCookies() {
    var host = location.hostname, parts = host.split('.'), domains = ['', host];
    for (var i = 1; i < parts.length - 1; i++) domains.push('.' + parts.slice(i).join('.'));
    domains.push('.' + host);
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (!/^_ga(_|$)|^_gid$|^_gat|^_clck$|^_clsk$/.test(name)) return;
      domains.forEach(function (d) {
        document.cookie = name + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }

  window.mrpConsent = {
    choice: read,
    set: function (v) {
      v = v === 'granted' ? 'granted' : 'denied';
      write(v);
      if (v === 'granted') { loadAnalytics(); return; }
      gtag('consent', 'update', { analytics_storage: 'denied' });
      clearGaCookies();
      if (loaded) {
        window['ga-disable-' + GA] = true;
        if (window.clarity) window.clarity('consent', false);
      }
    }
  };

  if (read() === 'granted') loadAnalytics();
})();
