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
    videoBlock: article.querySelector('[data-project-video-block]'),
    video: article.querySelector('[data-project-video]'),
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

  function videoSource(value) {
    var url = safeHttpUrl(value);

    if (!url) {
      return null;
    }

    var parsed = new URL(url);
    var host = parsed.hostname.replace(/^www\./i, '').toLowerCase();
    var path = parsed.pathname;

    if (host === 'youtu.be') {
      var shortId = path.slice(1).split('/')[0];

      if (shortId) {
        return {
          type: 'iframe',
          src: 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(shortId)
        };
      }
    }

    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      var youtubeId = parsed.searchParams.get('v');
      var shorts = path.match(/^\/shorts\/([^/]+)/);
      var embed = path.match(/^\/embed\/([^/]+)/);
      var live = path.match(/^\/live\/([^/]+)/);

      if (shorts) {
        youtubeId = shorts[1];
      } else if (embed) {
        youtubeId = embed[1];
      } else if (live) {
        youtubeId = live[1];
      }

      if (youtubeId) {
        return {
          type: 'iframe',
          src: 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(youtubeId)
        };
      }
    }

    if (host === 'vimeo.com' || host === 'player.vimeo.com') {
      var vimeo = path.match(/\/(\d+)(?:\/|$)/);

      if (vimeo) {
        return {
          type: 'iframe',
          src: 'https://player.vimeo.com/video/' + vimeo[1]
        };
      }
    }

    if (/\.(mp4|webm)$/i.test(path)) {
      return { type: 'video', src: url };
    }

    return { type: 'link', src: url };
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

  function renderVideo(project) {
    var source = videoSource(project.videoUrl);

    parts.video.replaceChildren();

    if (!source) {
      parts.videoBlock.hidden = true;
      return;
    }

    if (source.type === 'iframe') {
      var frame = element('iframe', 'project-video-frame');
      frame.src = source.src;
      frame.title = 'Project video';
      frame.loading = 'lazy';
      frame.setAttribute(
        'allow',
        'accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
      );
      frame.setAttribute('allowfullscreen', '');
      frame.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      parts.video.append(frame);
    } else if (source.type === 'video') {
      var video = element('video', 'project-video-media');
      video.src = source.src;
      video.controls = true;
      video.preload = 'metadata';
      video.playsInline = true;
      parts.video.append(video);
    } else {
      parts.video.append(buildAction(source.src, 'Watch video', false));
    }

    parts.videoBlock.hidden = false;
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

    renderVideo(project);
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
