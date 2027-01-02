(function () {
  function aktifkanTeksAdmin() {
    var footer = document.querySelector('footer');
    if (!footer) return;
    if (footer.getAttribute('data-staiis-admin-footer') === '1') return;
    if (footer.getAttribute('data-staiis-admin-ready') === '1') return;
    footer.setAttribute('data-staiis-admin-ready', '1');

    var kandidat = footer.querySelectorAll('strong, b, span, p, div, small');
    var target = null;
    for (var i = 0; i < kandidat.length; i++) {
      var el = kandidat[i];
      if (el.closest && el.closest('a')) continue;
      if (el.children && el.children.length > 0) continue;
      var txt = String(el.textContent || '');
      if (txt.indexOf("STAI Imam Syafi") !== -1) {
        target = el;
        if (txt.indexOf('STAI Imam Syafi\'i Cianjur') !== -1) break;
      }
    }
    if (!target) return;

    target.style.cursor = 'pointer';
    target.title = 'Buka Panel Admin';
    target.addEventListener('mouseenter', function () {
      target.style.textDecoration = 'underline';
      target.style.textUnderlineOffset = '3px';
    });
    target.addEventListener('mouseleave', function () {
      target.style.textDecoration = '';
    });
    target.addEventListener('click', function () {
      window.location.href = '/kelulusan/?admin=1';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', aktifkanTeksAdmin);
  } else {
    aktifkanTeksAdmin();
  }
})();
