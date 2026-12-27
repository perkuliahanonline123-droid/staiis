/* ===== Domain verifikasi: utama staiis.web.id, cadangan staiis.vercel.app ===== */
(function () {
  var PRIMARY_HOST = 'staiis.web.id';
  var FALLBACK_HOST = 'staiis.vercel.app';
  var PRIMARY_BASE = 'https://' + PRIMARY_HOST + '/';
  var FALLBACK_BASE = 'https://' + FALLBACK_HOST + '/';

  window.STAIIS_VERIF_PRIMARY = PRIMARY_BASE;
  window.STAIIS_VERIF_FALLBACK = FALLBACK_BASE;

  window.staiisVerifUrl = function (path) {
    var p = String(path || '').replace(/^\/+/, '');
    return PRIMARY_BASE + p;
  };

  window.staiisFallbackVercel = function () {
    var host = String(location.hostname || '').toLowerCase();
    if (host === PRIMARY_HOST || host === 'www.' + PRIMARY_HOST) {
      location.replace(FALLBACK_BASE.replace(/\/$/, '') + location.pathname + location.search + location.hash);
    }
  };

  var host = String(location.hostname || '').toLowerCase();
  if (host === PRIMARY_HOST || host === 'www.' + PRIMARY_HOST) {
    // Bila aset/script penting dari domain utama gagal dimuat, pindah otomatis ke Vercel.
    window.addEventListener('error', function (ev) {
      if (ev && ev.target && ev.target.tagName === 'SCRIPT') {
        var src = String(ev.target.src || '');
        if (src.indexOf(PRIMARY_HOST) >= 0) window.staiisFallbackVercel();
      }
    }, true);
  }
})();
