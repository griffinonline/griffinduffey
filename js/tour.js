// Welcome note: a small card in the bottom-right corner on first visit,
// saying this is the full work index and pointing to the shorter ways in.
// It closes itself after CV.welcome.seconds (a thin bar shows the time left;
// hovering or focusing the card pauses it). Content lives in CV.welcome
// (js/cv-data.js). Loaded before cv.js, which calls cvTour.auto() on load and
// cvTour.start() from the "guide" link (#start).
(function () {
  const KEY = 'cv-welcome-seen';
  let wrap = null;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // Outside links and PDFs open in a new tab.
  const ext = (h) => (/^https?:|\.pdf$/.test(h) ? ' target="_blank" rel="noopener noreferrer"' : '');
  // [text](#tab) → in-page link
  const rich = (s) => esc(s).replace(/\[([^\]]+)\]\((#[\w\/-]+|\/[\w\/.-]*)\)/g, (_, t, h) => `<a href="${h}">${t}</a>`);

  function build(w) {
    wrap = document.createElement('aside');
    wrap.className = 'welcome';
    wrap.hidden = true;
    wrap.setAttribute('aria-label', 'welcome');
    const links = (w.links || []).filter(([, h]) => h);
    wrap.innerHTML = `
      <div class="welcome-card" tabindex="-1">
        <button class="comment-close" type="button" data-close aria-label="Close">
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 3l14 14M17 3L3 17" stroke="currentColor" stroke-width="1.2"/></svg>
        </button>
        ${w.hi ? `<p class="welcome-hi">${esc(w.hi)}</p>` : ''}
        <p>${esc(w.text)}</p>
        ${links.length && w.linksLabel ? `<p class="welcome-label">${esc(w.linksLabel)}</p>` : ''}
        ${links.length ? `<p class="welcome-links">${links.map(([l, h]) => `<a href="${esc(h)}"${ext(h)}>${esc(l)}</a>`).join('')}</p>` : ''}
        ${w.featured ? `<p>${rich(w.featured)}</p>` : ''}
        <button class="welcome-go" type="button" data-close>${esc(w.button || 'okay')}</button>
        <span class="welcome-timer" aria-hidden="true"></span>
      </div>`;
    // The X, the button or any link closes it (links still go where they point).
    wrap.addEventListener('click', (e) => {
      if (e.target.closest('[data-close], a')) end();
    });
    // The timer bar's animation is the clock: when it finishes, the note closes.
    wrap.querySelector('.welcome-timer').addEventListener('animationend', end);
    document.body.append(wrap);
  }

  function start({ focus = false } = {}) {
    const w = window.CV && CV.welcome;
    if (!w) return;
    if (!wrap) build(w);
    const bar = wrap.querySelector('.welcome-timer');
    bar.style.animationDuration = (w.seconds || 7) + 's';
    // Restart the clock each time it opens.
    bar.style.animationName = 'none'; void bar.offsetWidth; bar.style.animationName = '';
    wrap.hidden = false;
    place();
    try { localStorage.setItem(KEY, '1'); } catch (e) {}
    if (focus) wrap.querySelector('.welcome-card').focus({ preventScroll: true });
  }

  // Sit just under the quick links (top right of the header), with a small
  // notch pointing up at them. Placed in page coordinates so it scrolls away
  // with the header instead of following the reader down the page.
  function place() {
    const qs = [...document.querySelectorAll('.cell.quick')];
    if (!qs.length || !wrap) return;
    const r = qs[0].parentElement.getBoundingClientRect(); // the book a call + quick links row
    // Point at the middle of the quick link cells together.
    const qr = { left: qs[0].getBoundingClientRect().left, right: qs[qs.length - 1].getBoundingClientRect().right };
    const vw = document.documentElement.clientWidth;
    const w = wrap.offsetWidth;
    const right = Math.max(8, vw - r.right + 8);
    wrap.style.top = r.bottom + window.scrollY + 10 + 'px';
    wrap.style.right = right + 'px';
    // Notch under the middle of the quick links, measured from the card's right edge.
    const notch = Math.min(Math.max(vw - right - (qr.left + qr.right) / 2, 16), w - 16);
    wrap.style.setProperty('--notch', (w - notch) + 'px');
  }
  window.addEventListener('resize', () => { if (wrap && !wrap.hidden) place(); });
  // Fonts loading can shift the header after it opens; follow it.
  if (document.fonts) document.fonts.ready.then(() => { if (wrap && !wrap.hidden) place(); });
  // …and any later header reflow (phone font swaps in after load).
  if ('ResizeObserver' in window) {
    const top = document.getElementById('top');
    if (top) new ResizeObserver(() => { if (wrap && !wrap.hidden) place(); }).observe(top);
  }

  function end() {
    if (!wrap || wrap.hidden) return;
    const hadFocus = wrap.contains(document.activeElement);
    wrap.hidden = true;
    if (hadFocus) document.activeElement.blur();
  }

  // On load: every time while CV.welcome.replayEveryLoad is on (testing), else once.
  function auto() {
    const w = window.CV && CV.welcome;
    if (!w) return;
    let seen = false;
    try { seen = !!localStorage.getItem(KEY); } catch (e) { seen = true; }
    // ?welcome in the address shows it again (for checking it after it's been seen).
    const force = /[?&]welcome\b/.test(location.search);
    if (w.replayEveryLoad || force || !seen) start();
  }

  document.addEventListener('keydown', (e) => {
    if (wrap && !wrap.hidden && e.key === 'Escape' && wrap.contains(document.activeElement)) { e.stopPropagation(); end(); }
  }, true);

  // From the "guide" link: someone asked for it, so it takes focus.
  window.cvTour = { start: () => start({ focus: true }), auto, end };
})();
