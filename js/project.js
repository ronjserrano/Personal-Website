(function () {
  'use strict';

  var config = window.PORTFOLIO_CONFIG || {};
  var apiBase = String(config.apiBaseUrl || 'http://localhost:3000').replace(/\/+$/, '');

  var article = document.querySelector('[data-project]');
  var statePanel = document.querySelector('[data-project-state]');

  if (!article || !statePanel) {
    return;
  }

  var parts = {
    pill: article.querySelector('[data-project-pill]'),
    title: article.querySelector('[data-project-title]'),
    summary: article.querySelector('[data-project-summary]'),
    purposeBlock: article.querySelector('[data-project-purpose-block]'),
    purpose: article.querySelector('[data-project-purpose]'),
    functionBlock: article.querySelector('[data-project-function-block]'),
    functionText: article.querySelector('[data-project-function]'),
    stackBlock: article.querySelector('[data-project-stack-block]'),
    stack: article.querySelector('[data-project-stack]'),
    actions: article.querySelector('[data-project-actions]')
  };

  var statusLabels = {
    in_progress: 'In progress',
    completed: 'Completed'
  };

  function element(tag, className) {
    var node = document.createElement(tag);

    if (className) {
      node.className = className;
    }

    return node;
  }

  function safeHttpUrl(value) {
    if (!value) {
      return null;
    }

    try {
      var url = new URL(value);
      return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : null;
    } catch (error) {
      return null;
    }
  }

  function backLink() {
    var link = element('a', 'post-state-link');
    link.href = 'index.html#projects';
    link.textContent = 'Back to projects';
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

  function setTextBlock(block, node, value) {
    if (value) {
      node.textContent = value;
      block.hidden = false;
    } else {
      node.textContent = '';
      block.hidden = true;
    }
  }

  function buildAction(href, label, primary) {
    var link = element('a', 'project-action' + (primary ? ' project-action--primary' : ''));
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(document.createTextNode(label + ' '));

    var arrow = element('span');
    arrow.textContent = '↗';
    arrow.setAttribute('aria-hidden', 'true');
    link.append(arrow);

    return link;
  }

  function renderActions(project) {
    var liveUrl = safeHttpUrl(project.liveUrl);
    var repoUrl = safeHttpUrl(project.repoUrl);

    parts.actions.replaceChildren();

    if (liveUrl) {
      parts.actions.append(buildAction(liveUrl, 'Visit project', true));
    }

    if (repoUrl) {
      parts.actions.append(buildAction(repoUrl, 'View source', false));
    }

    if (!liveUrl && !repoUrl) {
      var note = element('p', 'project-actions-note');
      note.textContent = 'No public links for this project yet.';
      parts.actions.append(note);
    }

    parts.actions.hidden = false;
  }

  function render(project) {
    document.title = project.title + ' — Ronald John S. Serrano';

    var description = project.summary || 'A project by Ronald John S. Serrano.';
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', project.title);
    setMeta('property', 'og:description', description);
    setCanonical(project.slug);

    parts.title.textContent = project.title;

    if (project.summary) {
      parts.summary.textContent = project.summary;
      parts.summary.hidden = false;
    } else {
      parts.summary.hidden = true;
    }

    parts.pill.replaceChildren();

    var dot = element('span', 'status-dot status-dot--small');
    dot.setAttribute('aria-hidden', 'true');
    parts.pill.append(
      dot,
      document.createTextNode(statusLabels[project.status] || project.status)
    );

    setTextBlock(parts.purposeBlock, parts.purpose, project.purpose);
    setTextBlock(parts.functionBlock, parts.functionText, project.functionText);

    parts.stack.replaceChildren();

    if (Array.isArray(project.stack) && project.stack.length > 0) {
      project.stack.forEach(function (tag) {
        var item = element('li', 'tag');
        item.textContent = tag;
        parts.stack.append(item);
      });

      parts.stackBlock.hidden = false;
    } else {
      parts.stackBlock.hidden = true;
    }

    renderActions(project);

    article.hidden = false;
    statePanel.hidden = true;
  }

  function load() {
    var slug = new URLSearchParams(window.location.search).get('slug');

    if (!slug) {
      showState('No project was specified.');
      return;
    }

    showState('Loading project…', { back: false });

    // Hosted free tiers sleep when idle; say so instead of looking stuck.
    var slowTimer = setTimeout(function () {
      if (!statePanel.hidden) {
        showState('Waking the project service…', { back: false });
      }
    }, 6000);

    function done() {
      clearTimeout(slowTimer);
    }

    fetch(apiBase + '/api/projects/' + encodeURIComponent(slug), {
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
        if (!data || !data.project) {
          throw new Error('Malformed response');
        }

        done();
        render(data.project);
      })
      .catch(function (error) {
        done();

        if (error && error.notFound) {
          showState("That project doesn't exist, or it isn't published.");
          return;
        }

        showState("Couldn't load this project. Check that the API is running.", {
          retry: true
        });
      });
  }

  load();
})();
