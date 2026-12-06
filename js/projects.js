(function () {
  'use strict';

  var config = window.PORTFOLIO_CONFIG || {};
  var apiBase = String(config.apiBaseUrl || 'http://localhost:3000').replace(/\/+$/, '');

  var list = document.querySelector('[data-project-list]');
  var status = document.querySelector('[data-project-status]');
  var moreWrap = document.querySelector('[data-project-more-wrap]');
  var moreButton = document.querySelector('[data-project-more]');

  if (!list || !status || !moreWrap || !moreButton) {
    return;
  }

  var VISIBLE_LIMIT = 4;
  var expanded = false;

  var statusLabels = {
    in_progress: 'In progress',
    completed: 'Completed'
  };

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

  function projectNumber(index) {
    var value = String(index + 1);

    while (value.length < 3) {
      value = '0' + value;
    }

    return value;
  }

  function buildCard(project, index) {
    var card = document.createElement('a');
    card.className = 'project-card';
    card.href = 'project.html?slug=' + encodeURIComponent(project.slug);

    var top = element('div', 'project-top');
    top.append(element('span', 'mono-meta', 'Project / ' + projectNumber(index)));

    var badge = element('span', 'tag');
    var dot = element('span', 'status-dot status-dot--small');
    dot.setAttribute('aria-hidden', 'true');
    badge.append(dot, document.createTextNode(statusLabels[project.status] || project.status));
    top.append(badge);

    card.append(top, element('h3', null, project.title));

    if (project.summary) {
      card.append(element('p', null, project.summary));
    }

    if (Array.isArray(project.stack) && project.stack.length > 0) {
      var tags = element('ul', 'tag-list');
      tags.setAttribute('aria-label', 'Technologies');

      project.stack.forEach(function (tag) {
        tags.append(element('li', 'tag', tag));
      });

      card.append(tags);
    }

    var action = element('span', 'text-link', 'View project ');
    var arrow = element('span', null, '↗');
    arrow.setAttribute('aria-hidden', 'true');
    action.append(arrow);
    card.append(action);

    return card;
  }

  function setStatus(message) {
    status.textContent = message || '';
    status.hidden = !message;
  }

  function updateMoreButton() {
    moreButton.replaceChildren(
      document.createTextNode(expanded ? 'Show fewer projects' : 'See more projects')
    );

    var arrow = element('span', null, expanded ? '↑' : '↓');
    arrow.setAttribute('aria-hidden', 'true');
    moreButton.append(arrow);
    moreButton.setAttribute('aria-expanded', String(expanded));
  }

  function setExpanded(value) {
    expanded = value;

    var cards = list.querySelectorAll('.project-card');

    for (var index = 0; index < cards.length; index += 1) {
      cards[index].hidden = !expanded && index >= VISIBLE_LIMIT;
    }

    updateMoreButton();
  }

  function render(projects) {
    list.replaceChildren();
    moreWrap.hidden = true;

    if (projects.length === 0) {
      setStatus('No projects published yet.');
      return;
    }

    var fragment = document.createDocumentFragment();

    projects.forEach(function (project, index) {
      fragment.append(buildCard(project, index));
    });

    list.append(fragment);
    moreWrap.hidden = projects.length <= VISIBLE_LIMIT;
    setExpanded(false);
    setStatus('');
  }

  function renderError() {
    moreWrap.hidden = true;
    setStatus('');
    status.append(document.createTextNode("Couldn't load projects right now. "));

    var retry = element('button', 'retry-button', 'Retry');
    retry.type = 'button';
    retry.addEventListener('click', load);
    status.append(retry);

    status.hidden = false;
  }

  moreButton.addEventListener('click', function () {
    setExpanded(!expanded);
  });

  function load() {
    setStatus('Loading projects…');

    // Hosted free tiers sleep when idle; say so instead of looking stuck.
    var slowTimer = setTimeout(function () {
      setStatus('Waking the project service…');
    }, 6000);

    function done() {
      clearTimeout(slowTimer);
    }

    fetch(apiBase + '/api/projects', { headers: { Accept: 'application/json' } })
      .then(function (response) {
        if (!response.ok) {
          throw new Error('Request failed with status ' + response.status);
        }

        return response.json();
      })
      .then(function (data) {
        done();
        render(Array.isArray(data.projects) ? data.projects : []);
      })
      .catch(function () {
        done();
        renderError();
      });
  }

  load();
})();
