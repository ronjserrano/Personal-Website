(function () {
  'use strict';

  var root = document.documentElement;
  var themeToggle = document.querySelector('[data-theme-toggle]');
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  var navToggle = document.querySelector('[data-nav-toggle]');
  var header = document.querySelector('.site-header');
  var nav = document.getElementById('primary-nav');
  var year = document.getElementById('year');

  function setTheme(theme) {
    var isDark = theme === 'dark';

    root.setAttribute('data-theme', theme);

    try {
      localStorage.setItem('theme', theme);
    } catch (error) {
      /* Storage can be unavailable; the page still works. */
    }

    if (themeToggle) {
      themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
      themeToggle.setAttribute('aria-pressed', String(isDark));
    }

    if (themeMeta) {
      themeMeta.setAttribute('content', isDark ? '#080808' : '#f4f2ed');
    }
  }

  if (themeToggle) {
    setTheme(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

    themeToggle.addEventListener('click', function () {
      setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
  }

  function closeNav() {
    if (!header || !navToggle) return;

    header.classList.remove('nav-open');
    document.body.classList.remove('nav-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
  }

  function openNav() {
    if (!header || !navToggle) return;

    header.classList.add('nav-open');
    document.body.classList.add('nav-open');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Close menu');
  }

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      if (header.classList.contains('nav-open')) {
        closeNav();
      } else {
        openNav();
      }
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        closeNav();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape' || !header.classList.contains('nav-open')) return;

      closeNav();
      navToggle.focus();
    });

    var desktop = window.matchMedia('(min-width: 921px)');

    if (typeof desktop.addEventListener === 'function') {
      desktop.addEventListener('change', function (event) {
        if (event.matches) closeNav();
      });
    }
  }

  if (year) {
    year.textContent = new Date().getFullYear();
  }
})();
