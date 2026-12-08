// Walkthrough: a few short steps, each outlining one part of the page with a
// sentence next to it. Steps live in CV.tour (js/cv-data.js). Loaded before
// cv.js, which calls cvTour.auto() on load and cvTour.start() from #start.
(function () {
  const KEY = 'cv-tour-seen';
  const phone = () => window.matchMedia('(max-width: 720px)').matches;
  let ring = null, card = null, steps = [], at = -1, lastFocus = null;
  const ro = 'ResizeObserver' in window ? new ResizeObserver(() => place()) : null;
  if (document.fonts) document.fonts.ready.then(() => place());

  function stepsNow() {
    const all = (window.CV && CV.tour && CV.tour.steps) || [];
    return all.filter((s) => !(phone() && s.phone === false) && document.querySelector(s.target));
  }

  function build() {
    ring = document.createElement('div');
    ring.className = 'tour-ring';
    ring.setAttribute('aria-hidden', 'true');
    card = document.createElement('div');
    card.className = 'tour-card';
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-live', 'polite');
    card.setAttribute('aria-label', 'site walkthrough');
    card.addEventListener('click', (e) => {
      // Clicks inside the card never count as "outside" (next/back redraw the
      // card, so the clicked button is gone by the time the page sees the click).
      e.stopPropagation();
      const b = e.target.closest('[data-tour]');
      if (!b) return;
      if (b.dataset.tour === 'next') go(at + 1);
      else if (b.dataset.tour === 'back') go(at - 1);
      else end();
    });
    document.body.append(ring, card);
  }

  function place() {
    if (at < 0) return;
    const t = document.querySelector(steps[at].target);
    if (!t) return;
    const r = t.getBoundingClientRect();
    const pad = 4;
    // Keep the outline inside the window (targets often touch the right edge).
    const vw = document.documentElement.clientWidth;
    const L = Math.max(2, r.left - pad), R = Math.min(vw - 2, r.right + pad);
    Object.assign(ring.style, {
      top: r.top - pad + 'px', left: L + 'px',
      width: R - L + 'px', height: r.height + pad * 2 + 'px',
    });
    const cw = card.offsetWidth, ch = card.offsetHeight, gap = 12, m = 8;
    const below = r.bottom + pad + gap;
    const top = below + ch < window.innerHeight - m ? below : Math.max(m, r.top - pad - gap - ch);
    const left = Math.min(Math.max(m, r.left), window.innerWidth - cw - m);
    card.style.top = top + 'px';
    card.style.left = left + 'px';
  }

  function go(i) {
    if (i >= steps.length) return end();
    if (i < 0) return;
    at = i;
    const s = steps[i];
    const t = document.querySelector(s.target);
    const last = i === steps.length - 1;
    card.innerHTML = `
      <p class="tour-text">${s.text}</p>
      <p class="tour-nav">
        <span class="tour-count">${i + 1} / ${steps.length}</span>
        ${last ? '' : '<button type="button" data-tour="skip">skip</button>'}
        ${i > 0 ? '<button type="button" data-tour="back">back</button>' : ''}
        <button type="button" data-tour="next" class="tour-next">${last ? 'done' : 'next'}</button>
      </p>`;
    if (t) t.scrollIntoView({ block: 'nearest', behavior: 'auto' });
    // Re-place when the target's box changes (fonts loading shift the header).
    if (ro) { ro.disconnect(); if (t) ro.observe(t); }
    const first = ring.hidden !== false || ring.dataset.on !== '1';
    ring.classList.toggle('no-move', first); // jump to the first target, glide between later ones
    ring.hidden = false; card.hidden = false; ring.dataset.on = '1';
    document.body.classList.add('touring');
    place();
    const next = card.querySelector('.tour-next');
    if (next) next.focus({ preventScroll: true });
  }

  function end() {
    at = -1;
    if (ro) ro.disconnect();
    if (ring) { ring.hidden = true; ring.dataset.on = ''; }
    if (card) card.hidden = true;
    document.body.classList.remove('touring');
    try { localStorage.setItem(KEY, '1'); } catch (e) {}
    if (lastFocus && lastFocus.focus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  }

  function start() {
    steps = stepsNow();
    if (!steps.length) return;
    if (!card) build();
    lastFocus = document.activeElement;
    go(0);
  }

  // On load: every time while CV.tour.replayEveryLoad is on (testing), else once.
  function auto() {
    const t = window.CV && CV.tour;
    if (!t) return;
    let seen = false;
    try { seen = !!localStorage.getItem(KEY); } catch (e) { seen = true; }
    if (t.replayEveryLoad || !seen) requestAnimationFrame(() => requestAnimationFrame(start));
  }

  window.addEventListener('resize', place);
  window.addEventListener('scroll', place, true);
  document.addEventListener('keydown', (e) => {
    if (at < 0) return;
    if (e.key === 'Escape') { e.stopPropagation(); end(); }
  }, true);
  // Clicking the outlined thing itself (a link, a tab) ends the tour and lets the click through.
  document.addEventListener('click', (e) => {
    if (at < 0 || e.target.closest('.tour-card')) return;
    end();
  });

  window.cvTour = { start, auto, end };
})();
