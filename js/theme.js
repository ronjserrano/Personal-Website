(function () {
  'use strict';

  var root = document.documentElement;
  var themeToggle = document.querySelector('[data-theme-toggle]');
  var themeMeta = document.querySelector('meta[name="theme-color"]');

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
})();
