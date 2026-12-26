(function () {
  if (window.__GA_INITIALIZED__) return;
  var id = 'G-T8BZFFCMHX';
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = window.gtag || gtag;
  window.__GA_INITIALIZED__ = true;

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
  document.head.appendChild(s);

  gtag('js', new Date());
  gtag('config', id, { send_page_view: true, anonymize_ip: true });

  document.addEventListener(
    'click',
    function (ev) {
      var a = ev.target && ev.target.closest ? ev.target.closest('a[href*="wa.me/"]') : null;
      if (!a) return;
      gtag('event', 'whatsapp_click', { placement: 'static_page', link_url: a.href });
    },
    { passive: true }
  );
})();
