// Welcome modal: a short note centered over a blurred page, saying this is
// the full work index and pointing to the shorter ways in. Content lives in
// CV.welcome (js/cv-data.js). Loaded before cv.js, which calls cvTour.auto()
// on load and cvTour.start() from the "guide" link (#start).
(function () {
  const KEY = 'cv-welcome-seen';
  let wrap = null, lastFocus = null;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // Outside links and PDFs open in a new tab.
  const ext = (h) => (/^https?:|\.pdf$/.test(h) ? ' target="_blank" rel="noopener noreferrer"' : '');
  // [text](#tab) → in-page link
  const rich = (s) => esc(s).replace(/\[([^\]]+)\]\((#[\w\/-]+|\/[\w\/.-]*)\)/g, (_, t, h) => `<a href="${h}">${t}</a>`);

  function build(w) {
    wrap = document.createElement('div');
    wrap.className = 'welcome';
    wrap.hidden = true;
    const links = (w.links || []).filter(([, h]) => h);
    wrap.innerHTML = `
      <div class="welcome-card" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="welcome-text">
        <button class="comment-close" type="button" data-close aria-label="Close">
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 3l14 14M17 3L3 17" stroke="currentColor" stroke-width="1.2"/></svg>
        </button>
        ${w.hi ? `<p class="welcome-hi">${esc(w.hi)}</p>` : ''}
        <p id="welcome-text">${esc(w.text)}</p>
        ${links.length && w.linksLabel ? `<p class="welcome-label">${esc(w.linksLabel)}</p>` : ''}
        ${links.length ? `<p class="welcome-links">${links.map(([l, h]) => `<a href="${esc(h)}"${ext(h)}>${esc(l)}</a>`).join('')}</p>` : ''}
        ${w.featured ? `<p>${rich(w.featured)}</p>` : ''}
        <button class="welcome-go" type="button" data-close>${esc(w.button || 'look around')}</button>
      </div>`;
    // Backdrop, the X, the button or any link closes it (links still go where they point).
    wrap.addEventListener('click', (e) => {
      if (e.target === wrap || e.target.closest('[data-close], a')) end();
    });
    document.body.append(wrap);
  }

  function start() {
    const w = window.CV && CV.welcome;
    if (!w) return;
    if (!wrap) build(w);
    lastFocus = document.activeElement;
    wrap.hidden = false;
    document.body.classList.add('welcoming');
    try { localStorage.setItem(KEY, '1'); } catch (e) {}
    // Focus the card itself (no ring drawn on a button nobody chose); Tab moves into it.
    wrap.querySelector('.welcome-card').focus({ preventScroll: true });
  }

  function end() {
    if (!wrap || wrap.hidden) return;
    wrap.hidden = true;
    document.body.classList.remove('welcoming');
    if (lastFocus && lastFocus.focus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  }

  // On load: every time while CV.welcome.replayEveryLoad is on (testing), else once.
  function auto() {
    const w = window.CV && CV.welcome;
    if (!w) return;
    let seen = false;
    try { seen = !!localStorage.getItem(KEY); } catch (e) { seen = true; }
    if (w.replayEveryLoad || !seen) start();
  }

  document.addEventListener('keydown', (e) => {
    if (!wrap || wrap.hidden) return;
    if (e.key === 'Escape') { e.stopPropagation(); end(); }
    // Keep Tab inside the card.
    if (e.key === 'Tab') {
      const f = [...wrap.querySelectorAll('a, button')];
      const i = f.indexOf(document.activeElement); // -1 when the card itself has focus
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  }, true);

  window.cvTour = { start, auto, end };
})();
