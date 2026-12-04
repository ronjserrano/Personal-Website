(function () {
  'use strict';

  var config = window.PORTFOLIO_CONFIG || {};
  var apiBase = String(config.apiBaseUrl || 'http://localhost:3000').replace(/\/+$/, '');

  var list = document.querySelector('[data-radar-list]');

  if (!list) {
    return;
  }

  var dateFormatter = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric'
  });

  function element(tag, className, text) {
    var node = document.createElement(tag);

    if (className) {
      node.className = className;
    }

    if (text !== undefined && text !== null) {
      node.textContent = text;
    }

    return node;
  }

  function isoDay(value) {
    var date = new Date(value);
    return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10);
  }

  function buildRow(post) {
    var row = document.createElement('a');
    row.className = 'editorial-row';
    row.href = 'post.html?slug=' + encodeURIComponent(post.slug);
    row.setAttribute('data-radar-post', '');

    var meta = element('div', 'row-meta');

    var posted = post.publishedAt || post.createdAt || post.updatedAt || null;
    var time = document.createElement('time');
    var date = posted ? new Date(posted) : null;
    var valid = date && !Number.isNaN(date.getTime());
    time.dateTime = valid ? isoDay(posted) : '';
    time.textContent = valid ? dateFormatter.format(date) : '';
    meta.append(time, element('span', 'tag', post.category));

    var body = element('div', 'row-body');
    body.append(element('h3', null, post.title));

    if (post.description) {
      body.append(element('p', null, post.description));
    }

    var arrow = element('span', 'row-arrow', '↗');
    arrow.setAttribute('aria-hidden', 'true');

    row.append(meta, body, arrow);
    return row;
  }

  function render(posts) {
    var existing = list.querySelectorAll('[data-radar-post]');
    existing.forEach(function (node) {
      node.remove();
    });

    if (posts.length === 0) {
      return;
    }

    var fragment = document.createDocumentFragment();

    posts.forEach(function (post) {
      fragment.append(buildRow(post));
    });

    list.insertBefore(fragment, list.firstChild);
  }

  fetch(apiBase + '/api/radar', { headers: { Accept: 'application/json' } })
    .then(function (response) {
      if (!response.ok) {
        throw new Error('Request failed with status ' + response.status);
      }

      return response.json();
    })
    .then(function (data) {
      render(Array.isArray(data.posts) ? data.posts : []);
    })
    .catch(function () {
      // The static discoveries stay visible when the API is unreachable.
    });
})();
