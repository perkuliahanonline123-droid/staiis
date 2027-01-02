(function () {
  function tampilkanLinkAdmin() {
    var footer = document.querySelector('footer');
    if (!footer) return;
    if (footer.getAttribute('data-staiis-admin-footer') === '1') return;
    if (document.getElementById('staiisAdminFooterLinks')) return;

    var wrap = document.createElement('div');
    wrap.id = 'staiisAdminFooterLinks';
    wrap.style.cssText = 'width:100%;flex:0 0 100%;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 10px;margin-top:8px;font-size:10px;font-weight:700;line-height:1.4;';

    function buatLink(teks, href) {
      var a = document.createElement('a');
      a.href = href;
      a.textContent = teks;
      a.style.cssText = 'display:inline-block;padding:2px 9px;border:1px solid currentColor;border-radius:999px;color:inherit;text-decoration:none;opacity:.78;white-space:nowrap;';
      a.addEventListener('mouseenter', function () { a.style.opacity = '1'; });
      a.addEventListener('mouseleave', function () { a.style.opacity = '.78'; });
      return a;
    }

    wrap.appendChild(buatLink('Admin Unggah Artikel', '/kelulusan/?admin=syarat'));
    wrap.appendChild(buatLink('Admin Sumbangan Buku', '/kelulusan/?admin=buku'));
    footer.appendChild(wrap);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', tampilkanLinkAdmin);
  } else {
    tampilkanLinkAdmin();
  }
})();
