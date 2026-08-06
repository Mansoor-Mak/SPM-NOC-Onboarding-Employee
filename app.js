/* ── app.js ── */
(function () {
  'use strict';

  const STORAGE_KEY = 'noc_onboarding_v1';
  const CIRCUMFERENCE = 2 * Math.PI * 34; // r=34

  /* ── persistence ── */
  function load() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
    catch { return {}; }
  }
  function save(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  /* ── progress ── */
  function calcProgress() {
    const data = load();
    const done = ALL_KEYS.filter(k => data[k]).length;
    return { done, total: ALL_KEYS.length, pct: Math.round((done / ALL_KEYS.length) * 100) };
  }

  function updateProgressUI() {
    const { done, total, pct } = calcProgress();
    const ringFill = document.getElementById('ringFill');
    const ringLabel = document.getElementById('ringLabel');
    if (ringFill) {
      const offset = CIRCUMFERENCE - (pct / 100) * CIRCUMFERENCE;
      ringFill.style.strokeDashoffset = offset;
    }
    if (ringLabel) ringLabel.textContent = pct + '%';

    // mark nav links done
    PAGES.forEach(p => {
      const data = load();
      const allDone = p.checks.every(k => data[k]);
      const link = document.querySelector(`.nav-link[data-page="${p.key}"]`);
      if (link) link.classList.toggle('done', allDone);
    });
  }

  /* ── checklist wiring ── */
  function wireChecklist() {
    const data = load();
    document.querySelectorAll('.chk-list input[type=checkbox]').forEach(cb => {
      const key = cb.dataset.key;
      if (!key) return;
      cb.checked = !!data[key];
      cb.closest('li').classList.toggle('ticked', !!data[key]);

      cb.addEventListener('change', function () {
        const d = load();
        d[key] = this.checked;
        save(d);
        this.closest('li').classList.toggle('ticked', this.checked);
        updateProgressUI();
      });
    });
  }

  /* ── navigation ── */
  let currentPage = 'laptop';

  window.goTo = function (key) {
    const page = PAGES.find(p => p.key === key);
    if (!page) return;
    currentPage = key;

    // inject content
    document.getElementById('pageContent').innerHTML = page.html;

    // update breadcrumb / step badge
    const idx = PAGES.findIndex(p => p.key === key);
    document.getElementById('topbarTitle').textContent = page.title;
    document.getElementById('topbarStep').textContent = `Step ${idx + 1} / ${PAGES.length}`;

    // active nav link
    document.querySelectorAll('.nav-link').forEach(a => {
      a.classList.toggle('active', a.dataset.page === key);
    });

    // hash
    history.replaceState(null, '', '#' + key);

    // wire checkboxes
    wireChecklist();
    updateProgressUI();

    // scroll top
    document.getElementById('pageContent').scrollIntoView({ behavior: 'smooth', block: 'start' });

    // close sidebar on mobile
    if (window.innerWidth <= 768) {
      document.getElementById('sidebar').classList.remove('open');
      document.getElementById('overlay').classList.remove('show');
    }
  };

  /* ── sidebar toggle ── */
  function toggleSidebar() {
    const sb = document.getElementById('sidebar');
    const ov = document.getElementById('overlay');
    const mw = document.getElementById('mainWrap');
    if (window.innerWidth <= 768) {
      sb.classList.toggle('open');
      ov.classList.toggle('show');
    } else {
      sb.classList.toggle('collapsed');
      mw.classList.toggle('full');
    }
  }

  /* ── init ── */
  document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('menuBtn').addEventListener('click', toggleSidebar);
    document.getElementById('sidebarClose').addEventListener('click', toggleSidebar);
    document.getElementById('overlay').addEventListener('click', function () {
      document.getElementById('sidebar').classList.remove('open');
      document.getElementById('overlay').classList.remove('show');
    });

    // nav click delegation
    document.getElementById('navList').addEventListener('click', function (e) {
      const link = e.target.closest('.nav-link');
      if (link) { e.preventDefault(); goTo(link.dataset.page); }
    });

    // resolve starting page from hash
    const hash = location.hash.replace('#', '');
    const start = PAGES.find(p => p.key === hash) ? hash : 'laptop';
    goTo(start);
  });
})();
