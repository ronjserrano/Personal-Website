(function () {
  'use strict';

  var navToggle = document.querySelector('[data-nav-toggle]');
  var header = document.querySelector('.site-header');
  var nav = document.getElementById('primary-nav');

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
})();
