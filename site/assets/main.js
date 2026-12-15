(function () {
  var STORAGE_KEY = 'seakee-theme';
  var root = document.documentElement;
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

  function currentTheme() {
    var explicit = root.getAttribute('data-theme');
    if (explicit === 'dark' || explicit === 'light') return explicit;
    return darkQuery.matches ? 'dark' : 'light';
  }

  function setTheme(theme, persist) {
    root.setAttribute('data-theme', theme);
    var btn = document.getElementById('themeBtn');
    if (btn) {
      btn.setAttribute('aria-pressed', String(theme === 'dark'));
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, theme);
      } catch (e) {}
    }
  }

  var themeBtn = document.getElementById('themeBtn');
  if (themeBtn) {
    themeBtn.setAttribute('aria-pressed', String(currentTheme() === 'dark'));
    themeBtn.addEventListener('click', function () {
      setTheme(currentTheme() === 'dark' ? 'light' : 'dark', true);
    });
  }

  // Click Hero emblem to gently replay the Wave & Crown draw animation
  var heroEmblem = document.getElementById('heroEmblem');
  if (heroEmblem) {
    heroEmblem.addEventListener('click', function () {
      heroEmblem.classList.remove('logo-anim');
      void heroEmblem.offsetWidth;
      heroEmblem.classList.add('logo-anim');
    });
  }

  // Accessible tablists (CPAMP & MaskRail stages)
  function bindTabs(tabAttr, paneAttr, onActivate) {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('[' + tabAttr + ']'));
    var panes = Array.prototype.slice.call(document.querySelectorAll('[' + paneAttr + ']'));
    if (!tabs.length) return;

    function activate(tab) {
      var id = tab.getAttribute(tabAttr);
      tabs.forEach(function (t) {
        var active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
        t.setAttribute('tabindex', active ? '0' : '-1');
      });
      panes.forEach(function (p) {
        p.classList.toggle('is-active', p.getAttribute(paneAttr) === id);
      });
      if (onActivate) onActivate(id);
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () {
        activate(tab);
      });
      tab.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          var next = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
          next.focus();
          activate(next);
        }
      });
    });
  }

  bindTabs('data-cpamp-tab', 'data-cpamp-pane');

  // MaskRail interactive local redaction sweep
  var mrCodebox = document.getElementById('mrCodebox');
  var mrBtn = document.getElementById('mrReplayBtn');
  var mrMasked = true;

  function runMaskSweep(toMasked) {
    if (!mrCodebox) return;
    mrMasked = toMasked;
    mrCodebox.classList.remove('is-scanning');
    void mrCodebox.offsetWidth;
    if (toMasked && !reducedMotion.matches) {
      mrCodebox.classList.add('is-scanning');
    }
    var tokens = mrCodebox.querySelectorAll('.mr-token');
    tokens.forEach(function (tok, idx) {
      var delay = toMasked && !reducedMotion.matches ? 110 + idx * 100 : 0;
      window.setTimeout(function () {
        tok.classList.toggle('is-masked', toMasked);
        tok.classList.toggle('is-raw', !toMasked);
        tok.textContent = toMasked ? tok.getAttribute('data-masked') : tok.getAttribute('data-raw');
      }, delay);
    });
    if (mrBtn) {
      mrBtn.textContent = toMasked ? 'Show original input' : 'Redact locally';
    }
  }

  if (mrBtn) {
    mrBtn.addEventListener('click', function () {
      runMaskSweep(!mrMasked);
    });
  }

  bindTabs('data-mr-tab', 'data-mr-pane', function (id) {
    if (id === 'text') runMaskSweep(true);
  });

  // CPAMP live request stream
  var streamEl = document.getElementById('cpampStream');
  var reqCountEl = document.getElementById('cpampReqCount');
  var costEl = document.getElementById('cpampCost');

  if (streamEl) {
    var events = [
      { model: 'claude-sonnet-4', acct: 'claude-pro', tok: '14.2k', ms: '420ms', cost: 0.08 },
      { model: 'gemini-2.5-pro', acct: 'vertex-hk', tok: '26.4k', ms: '380ms', cost: 0.05 },
      { model: 'gpt-5-codex', acct: 'codex-team', tok: '9.1k', ms: '310ms', cost: 0.04 },
      { model: 'deepseek-v3', acct: 'direct-api', tok: '18.7k', ms: '490ms', cost: 0.01 },
      { model: 'claude-opus-4', acct: 'claude-pro', tok: '11.3k', ms: '640ms', cost: 0.14 }
    ];
    var idx = 0;
    var reqCount = 1423;
    var spend = 14.54;

    function pushRequest() {
      var ev = events[idx % events.length];
      idx += 1;
      var ts = new Date().toTimeString().slice(0, 8);
      var row = document.createElement('div');
      row.className = 'stream-item';
      row.innerHTML =
        '<span class="s-muted">' + ts + '</span>' +
        '<span class="s-model">' + ev.model + '</span>' +
        '<span class="s-muted hide-sm">' + ev.acct + '</span>' +
        '<span class="s-muted hide-sm">' + ev.tok + '</span>' +
        '<span class="s-ok">' + ev.ms + '</span>';
      streamEl.prepend(row);
      while (streamEl.children.length > 5) {
        streamEl.lastElementChild.remove();
      }
      reqCount += 1;
      spend += ev.cost;
      if (reqCountEl) reqCountEl.textContent = reqCount.toLocaleString();
      if (costEl) costEl.textContent = '$' + spend.toFixed(2);
    }

    for (var i = 0; i < 5; i += 1) pushRequest();

    if (!reducedMotion.matches) {
      window.setInterval(function () {
        if (!document.hidden) pushRequest();
      }, 2800);
    }
  }

  // Scroll reveal + first-time MaskRail sweep on view
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          if (entry.target.id === 'maskrailCard') {
            window.setTimeout(function () {
              runMaskSweep(false);
              window.setTimeout(function () {
                runMaskSweep(true);
              }, 620);
            }, 260);
          }
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach(function (el) {
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }
})();
