// ===== PENGHITUNG PENGUNJUNG DAN KLIK WHATSAPP =====
// Isi ID di antara tanda kutip. Selama kosong, layanan itu tidak dimuat sama sekali.
const GA4 = '';          // Google Analytics, contoh 'G-ABC123XYZ9'
const META_PIXEL = '';   // iklan Facebook/Instagram, contoh '123456789012345'
const TIKTOK_PIXEL = ''; // iklan TikTok, contoh 'C4ABCDEFGHIJ'

(() => {
  const muat = (src) => {
    const s = document.createElement('script');
    s.async = true;
    s.src = src;
    document.head.append(s);
  };

  if (GA4) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', GA4);
    muat(`https://www.googletagmanager.com/gtag/js?id=${GA4}`);
  }

  if (META_PIXEL) {
    const f = window.fbq = window._fbq = function () {
      f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments);
    };
    f.push = f; f.loaded = true; f.version = '2.0'; f.queue = [];
    fbq('init', META_PIXEL);
    fbq('track', 'PageView');
    muat('https://connect.facebook.net/en_US/fbevents.js');
  }

  if (TIKTOK_PIXEL) {
    window.TiktokAnalyticsObject = 'ttq';
    const t = window.ttq = window.ttq || [];
    t.methods = ['page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once', 'ready', 'alias', 'group', 'enableCookie', 'disableCookie'];
    t.setAndDefer = (o, m) => { o[m] = function () { o.push([m, ...arguments]); }; };
    for (const m of t.methods) t.setAndDefer(t, m);
    t.instance = (id) => { const e = t._i[id] || []; for (const m of t.methods) t.setAndDefer(e, m); return e; };
    const url = 'https://analytics.tiktok.com/i18n/pixel/events.js';
    t._i = { [TIKTOK_PIXEL]: Object.assign([], { _u: url }) };
    t._t = { [TIKTOK_PIXEL]: Date.now() };
    t._o = { [TIKTOK_PIXEL]: {} };
    ttq.page();
    muat(`${url}?sdkid=${TIKTOK_PIXEL}&lib=ttq`);
  }

  // Klik WhatsApp dicatat per paket: wa_ipad, wa_newspaper, wa_photobox, wa_umum
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-lacak]');
    if (!a) return;
    const nama = a.dataset.lacak;
    if (GA4) gtag('event', `wa_${nama}`);
    if (META_PIXEL) fbq('track', 'Contact', { content_name: nama });
    if (TIKTOK_PIXEL) ttq.track('Contact', { content_name: nama });
  });
})();
