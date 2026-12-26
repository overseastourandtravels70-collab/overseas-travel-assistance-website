(function () {
  if (window.__GA_INITIALIZED__) return;
  var gaId = 'G-T8BZFFCMHX';
  var gtmId = 'GTM-NQVRBQTN';
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = window.gtag || gtag;
  window.__GA_INITIALIZED__ = true;

  var gtm = document.createElement('script');
  gtm.async = true;
  gtm.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(gtmId);
  document.head.appendChild(gtm);

  var ga = document.createElement('script');
  ga.async = true;
  ga.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gaId);
  document.head.appendChild(ga);

  gtag('js', new Date());
  gtag('config', gaId, { send_page_view: true, anonymize_ip: true });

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
