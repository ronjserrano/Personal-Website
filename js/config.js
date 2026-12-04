(function () {
  'use strict';

  /**
   * Where the blog API lives.
   *
   * Served from localhost or opened as a local file: talk to the local API.
   * Anywhere else (GitHub Pages): talk to the deployed API.
   */
  var host = window.location.hostname;
  var isLocal =
    window.location.protocol === 'file:' ||
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '[::1]';

  window.PORTFOLIO_CONFIG = {
    apiBaseUrl: isLocal
      ? 'http://localhost:3000'
      : 'https://personal-website-api-2cfd.onrender.com'
  };
})();
