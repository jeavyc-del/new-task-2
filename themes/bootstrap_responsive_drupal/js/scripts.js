/* Theme JS: theme switcher, lazy-load images, small UX helpers */
(function () {
  'use strict';

  var lsKey = 'brd-theme';
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem(lsKey, theme); } catch (e) {}
  }

  document.addEventListener('DOMContentLoaded', function () {
    var saved = 'light';
    try { saved = localStorage.getItem(lsKey) || saved; } catch (e) {}
    applyTheme(saved);

    var toggle = document.querySelector('[data-theme-toggle]');
    if (toggle) {
      toggle.addEventListener('click', function (e) {
        e.preventDefault();
        var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        toggle.setAttribute('aria-pressed', next === 'dark' ? 'true' : 'false');
      });
    }

    // Lazy load images using data-src
    var imgs = [].slice.call(document.querySelectorAll('img[data-src]'));
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var img = entry.target;
            img.src = img.getAttribute('data-src');
            img.removeAttribute('data-src');
            obs.unobserve(img);
          }
        });
      });
      imgs.forEach(function (img) { io.observe(img); });
    } else {
      imgs.forEach(function (img) { img.src = img.getAttribute('data-src'); img.removeAttribute('data-src'); });
    }
  });
})();
/**
 * Theme JS for BootstrapResponsiveDrupal
 * - toggles theme mode (light/dark)
 * - lazy loads images with data-src
 * - small accessibility helpers
 */
(function () {
  'use strict';

  // Theme switcher
  var toggle = document.querySelector('[data-theme-toggle]');
  var lsKey = 'brd-theme';
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(lsKey, theme);
  }
  document.addEventListener('DOMContentLoaded', function () {
    var saved = localStorage.getItem(lsKey) || 'light';
    applyTheme(saved);
    if (toggle) {
      toggle.addEventListener('click', function (e) {
        e.preventDefault();
        var current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(current);
      });
    }

    // Lazy load images: look for data-src
    var lazy = [].slice.call(document.querySelectorAll('img[data-src]'));
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var img = entry.target;
            img.src = img.getAttribute('data-src');
            img.removeAttribute('data-src');
            obs.unobserve(img);
          }
        });
      });
      lazy.forEach(function (img) { observer.observe(img); });
    } else {
      // Fallback: load all
      lazy.forEach(function (img) {
        img.src = img.getAttribute('data-src');
        img.removeAttribute('data-src');
      });
    }
  });
})();
