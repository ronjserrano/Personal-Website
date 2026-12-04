(function () {
  'use strict';

  var config = window.PORTFOLIO_CONFIG || {};
  var apiBase = String(config.apiBaseUrl || 'http://localhost:3000').replace(/\/+$/, '');

  var article = document.querySelector('[data-post]');
  var statePanel = document.querySelector('[data-post-state]');

  if (!article || !statePanel) {
    return;
  }

  var parts = {
    meta: article.querySelector('[data-post-meta]'),
    title: article.querySelector('[data-post-title]'),
    description: article.querySelector('[data-post-description]'),
    cover: article.querySelector('[data-post-cover]'),
    coverImage: article.querySelector('[data-post-cover-image]'),
    body: article.querySelector('[data-post-body]')
  };

  var fullDate = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  function element(tag, className) {
    var node = document.createElement(tag);

    if (className) {
      node.className = className;
    }

    return node;
  }

  function separator() {
    var dot = element('span', 'post-meta-sep');
    dot.setAttribute('aria-hidden', 'true');
    dot.textContent = '·';
    return dot;
  }

  function backLink() {
    var link = element('a', 'post-state-link');
    link.href = 'index.html#blog';
    link.textContent = 'Back to the blog';
    return link;
  }

  function showState(message, options) {
    var settings = options || {};

    statePanel.replaceChildren(document.createTextNode(message));

    if (settings.retry) {
      var retry = element('button', 'post-state-link');
      retry.type = 'button';
      retry.textContent = 'Retry';
      retry.addEventListener('click', load);
      statePanel.append(retry);
    }

    if (settings.back !== false) {
      statePanel.append(backLink());
    }

    statePanel.hidden = false;
    article.hidden = true;
  }

  function setMeta(attribute, key, value) {
    var node = document.head.querySelector('meta[' + attribute + '="' + key + '"]');

    if (!node) {
      node = document.createElement('meta');
      node.setAttribute(attribute, key);
      document.head.append(node);
    }

    node.setAttribute('content', value);
  }

  function setCanonical(slug) {
    if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') {
      return;
    }

    var link = document.head.querySelector('link[rel="canonical"]');

    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.append(link);
    }

    link.href =
      window.location.origin +
      window.location.pathname +
      '?slug=' +
      encodeURIComponent(slug);
  }

  function render(post) {
    document.title = post.title + ' — Ronald John S. Serrano';

    var description = post.description || 'An article by Ronald John S. Serrano.';
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', post.title);
    setMeta('property', 'og:description', description);
    setCanonical(post.slug);

    parts.title.textContent = post.title;

    if (post.description) {
      parts.description.textContent = post.description;
      parts.description.hidden = false;
    } else {
      parts.description.hidden = true;
    }

    parts.meta.replaceChildren();
    parts.meta.append(element('span', 'post-meta-item'));
    parts.meta.lastChild.textContent = post.category;

    var date = new Date(post.publishedAt);

    if (!Number.isNaN(date.getTime())) {
      var time = document.createElement('time');
      time.dateTime = date.toISOString();
      time.textContent = fullDate.format(date);
      parts.meta.append(separator(), time);
    }

    if (post.readingMinutes) {
      parts.meta.append(separator());
      var reading = element('span', 'post-meta-item');
      reading.textContent = post.readingMinutes + ' min read';
      parts.meta.append(reading);
    }

    if (post.coverImageUrl) {
      parts.coverImage.src = post.coverImageUrl;
      parts.coverImage.alt = '';
      parts.cover.hidden = false;
    } else {
      parts.cover.hidden = true;
    }

    // The API sanitizes post HTML before storing it; this is the trusted copy.
    parts.body.innerHTML = post.contentHtml || '';
    parts.body.querySelectorAll('img').forEach(function (image) {
      image.loading = 'lazy';
      image.decoding = 'async';
    });

    article.hidden = false;
    statePanel.hidden = true;
  }

  function load() {
    var slug = new URLSearchParams(window.location.search).get('slug');

    if (!slug) {
      showState('No article was specified.');
      return;
    }

    showState('Loading article…', { back: false });

    // Hosted free tiers sleep when idle; say so instead of looking stuck.
    var slowTimer = setTimeout(function () {
      if (!statePanel.hidden) {
        showState('Waking the blog service…', { back: false });
      }
    }, 6000);

    function done() {
      clearTimeout(slowTimer);
    }

    fetch(apiBase + '/api/posts/' + encodeURIComponent(slug), {
      headers: { Accept: 'application/json' }
    })
      .then(function (response) {
        if (response.status === 404) {
          var missing = new Error('Not found');
          missing.notFound = true;
          throw missing;
        }

        if (!response.ok) {
          throw new Error('Request failed with status ' + response.status);
        }

        return response.json();
      })
      .then(function (data) {
        if (!data || !data.post) {
          throw new Error('Malformed response');
        }

        done();
        render(data.post);
      })
      .catch(function (error) {
        done();

        if (error && error.notFound) {
          showState("That article doesn't exist, or it isn't published.");
          return;
        }

        showState("Couldn't load this article. Check that the blog API is running.", {
          retry: true
        });
      });
  }

  load();
})();
