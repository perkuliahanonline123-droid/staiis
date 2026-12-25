(function () {
  var bar = document.getElementById('staiisBrandBar');
  if (!bar) return;

  var inner = bar.querySelector('.sbb-inner');
  var toggle = bar.querySelector('.sbb-toggle');
  var brand = bar.querySelector('.sbb-brand');
  if (inner && toggle && inner.lastElementChild !== toggle) {
    inner.appendChild(toggle);
  }

  function getScrollTop(target) {
    var top = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    if (target && target !== document && target !== window && typeof target.scrollTop === 'number') {
      top = Math.max(top, target.scrollTop);
    }
    return top;
  }

  function onScroll(e) {
    var y = getScrollTop(e && e.target);
    if (y > 32) bar.classList.add('scrolled');
    else bar.classList.remove('scrolled');
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('scroll', onScroll, true);
  onScroll();
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      document.documentElement.classList.add('sbb-ready');
    });
  });
})();
