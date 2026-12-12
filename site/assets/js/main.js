(function () {
  'use strict';

  var header = document.querySelector('.site-head');
  var navToggle = document.getElementById('nav-toggle');
  var navLinks = document.getElementById('nav-links');
  var i18n = window.DXC_I18N || { t: function (s) { return s; } };

  /* Sticky header state */
  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Mobile navigation */
  function setMenu(open) {
    if (!header || !navToggle) return;
    header.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.setAttribute('aria-label', i18n.t(open ? '关闭导航菜单' : '打开导航菜单'));
  }

  if (navToggle) {
    navToggle.addEventListener('click', function () {
      setMenu(!header.classList.contains('is-open'));
    });
  }

  if (navLinks) {
    navLinks.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') setMenu(false);
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 980) setMenu(false);
  });

  /* UTC clock in the hero dial */
  var clock = document.getElementById('utc-clock');
  function tick() {
    if (!clock) return;
    var now = new Date();
    var hh = String(now.getUTCHours()).padStart(2, '0');
    var mm = String(now.getUTCMinutes()).padStart(2, '0');
    var ss = String(now.getUTCSeconds()).padStart(2, '0');
    clock.textContent = hh + ':' + mm + ':' + ss;
  }
  if (clock) {
    tick();
    window.setInterval(tick, 1000);
  }

  /* Footer year */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* Copy install command */
  var copyBtn = document.querySelector('.copy-btn');
  if (copyBtn) {
    var copyLabel = copyBtn.querySelector('span');
    var copyIcon = copyBtn.querySelector('svg');
    var originalIcon = copyIcon ? copyIcon.innerHTML : '';
    var resetTimer = null;

    function setCopyLabel(text) {
      if (!copyLabel) return;
      var node = copyLabel.firstChild;
      if (node && node.nodeType === 3) node.nodeValue = i18n.t(text);
      else copyLabel.appendChild(document.createTextNode(i18n.t(text)));
    }

    function fallbackCopy(text) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      document.body.removeChild(area);
      return ok;
    }

    copyBtn.addEventListener('click', function () {
      var text = copyBtn.getAttribute('data-copy') || '';
      var done = function (ok) {
        if (!ok) return;
        copyBtn.classList.add('is-copied');
        if (copyIcon) copyIcon.innerHTML = '<path d="M5 12.5l4.5 4.5L19 7"/>';
        setCopyLabel('已复制');
        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(function () {
          copyBtn.classList.remove('is-copied');
          if (copyIcon) copyIcon.innerHTML = originalIcon;
          setCopyLabel('复制');
        }, 1800);
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
      } else {
        done(fallbackCopy(text));
      }
    });
  }

  /* Scroll reveal */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (!revealItems.length) return;

  if (!('IntersectionObserver' in window)) {
    revealItems.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

  revealItems.forEach(function (el) { observer.observe(el); });
})();
