(function () {
  'use strict';

  var config = window.PORTFOLIO_CONFIG || {};
  var apiBase = String(config.apiBaseUrl || 'http://localhost:3000').replace(/\/+$/, '');

  var list = document.querySelector('[data-blog-list]');
  var status = document.querySelector('[data-blog-status]');

  if (!list || !status) {
    return;
  }

  var dateFormatter = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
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

  function formatDate(value) {
    var date = new Date(value);
    return Number.isNaN(date.getTime()) ? '' : dateFormatter.format(date);
  }

  function postDate(post) {
    return post.publishedAt || post.createdAt || post.updatedAt || null;
  }

  function isoDay(value) {
    var date = new Date(value);
    return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10);
  }

  function buildRow(post) {
    var row = document.createElement('a');
    row.className = 'blog-row';
    row.href = 'post.html?slug=' + encodeURIComponent(post.slug);

    var meta = element('div', 'row-meta');
    meta.append(element('span', 'tag', post.category));

    var time = document.createElement('time');
    var posted = postDate(post);
    time.dateTime = isoDay(posted);
    time.textContent = formatDate(posted);
    meta.append(time);

    if (post.readingMinutes) {
      meta.append(element('span', 'read-time', post.readingMinutes + ' min'));
    }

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

  function setStatus(message) {
    status.textContent = message || '';
    status.hidden = !message;
  }

  function render(posts) {
    list.replaceChildren();

    if (posts.length === 0) {
      setStatus('No posts published yet.');
      return;
    }

    var fragment = document.createDocumentFragment();

    posts.forEach(function (post) {
      fragment.append(buildRow(post));
    });

    list.append(fragment);
    setStatus('');
  }

  function renderError() {
    setStatus('');
    status.append(document.createTextNode("Couldn't load posts right now. "));

    var retry = element('button', 'retry-button', 'Retry');
    retry.type = 'button';
    retry.addEventListener('click', load);
    status.append(retry);

    status.hidden = false;
  }

  function load() {
    setStatus('Loading posts…');

    // Hosted free tiers sleep when idle; say so instead of looking stuck.
    var slowTimer = setTimeout(function () {
      setStatus('Waking the blog service…');
    }, 6000);

    function done() {
      clearTimeout(slowTimer);
    }

    fetch(apiBase + '/api/posts', { headers: { Accept: 'application/json' } })
      .then(function (response) {
        if (!response.ok) {
          throw new Error('Request failed with status ' + response.status);
        }

        return response.json();
      })
      .then(function (data) {
        done();
        render(Array.isArray(data.posts) ? data.posts : []);
      })
      .catch(function () {
        done();
        renderError();
      });
  }

  load();
})();
