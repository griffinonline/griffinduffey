// PM work deck (/pm): one slide at a time, like a presentation.
//
//   next:  → ↓ PageDown Space Enter, wheel/trackpad flick, swipe left, bar arrow
//   back:  ← ↑ PageUp Shift+Space, swipe right
//   jump:  1–9, Home / End, a sheet tab, or #3 in the URL (deep links)
//   all slides:  O (or the grid button) shrinks the deck into a 3 x 3 grid on
//          the same stage; arrows move the pick, Enter / click opens, Esc closes.
//
// Live-site demos (window.CVVisuals from js/visuals/*) mount the first time
// their slide is near (the slide or a neighbour is shown), so the cover loads
// light.
(function () {
  const deck = document.getElementById('deck');
  const slides = Array.from(document.querySelectorAll('.slide'));
  const tabsEl = document.getElementById('b-tabs');
  const countEl = document.getElementById('b-count');
  const prevBtn = document.getElementById('b-prev');
  const nextBtn = document.getElementById('b-next');
  const gridBtn = document.getElementById('b-grid');
  const N = slides.length;
  const phone = window.matchMedia('(max-width: 720px) and (orientation: portrait)');

  let cur = -1;
  let grid = false;
  let pick = 0;

  // ---------- setup ----------
  const tabs = slides.map((s, i) => {
    s.id = 's' + (i + 1);
    s.setAttribute('aria-roledescription', 'slide');
    s.style.setProperty('--c', i % 3);
    s.style.setProperty('--r', Math.floor(i / 3));
    s.querySelectorAll('[data-in]').forEach((el, j) => el.style.setProperty('--i', j));
    const a = document.createElement('a');
    a.className = 'b-tab';
    a.href = '#' + (i + 1);
    a.setAttribute('role', 'tab');
    a.innerHTML = `<i>${i + 1}</i><span>${s.dataset.tab}</span>`;
    a.addEventListener('click', (e) => { e.preventDefault(); if (grid) closeGrid(i); else go(i); });
    tabsEl.append(a);
    s.addEventListener('click', (e) => { if (grid) { e.preventDefault(); closeGrid(i); } });
    return a;
  });

  const mounted = new Set();
  function mountNear(i) {
    for (const k of [i, i - 1, i + 1]) {
      const s = slides[k];
      if (!s || mounted.has(k)) continue;
      mounted.add(k);
      s.querySelectorAll('[data-visual]').forEach((stage) => {
        const fn = window.CVVisuals && window.CVVisuals[stage.dataset.visual];
        if (fn) { try { fn(stage); } catch (err) { console.error(err); } }
      });
    }
  }

  // ---------- moving between slides ----------
  function go(i, opts = {}) {
    i = Math.max(0, Math.min(N - 1, i));
    if (i === cur) return;
    const prev = cur;
    const fwd = prev === -1 || i > prev;
    cur = i;
    const next = slides[i];

    if (prev >= 0) {
      const old = slides[prev];
      old.classList.remove('is-on', 'is-in', 'from-r', 'from-l');
      old.classList.add(fwd ? 'to-l' : 'to-r');
      old.setAttribute('aria-hidden', 'true');
      old.inert = true;
      setTimeout(() => { if (cur !== prev) old.classList.remove('to-l', 'to-r'); }, 600);
    }

    // Arrive: start offset, then let go on the next frame so it transitions in.
    next.classList.remove('to-l', 'to-r', 'is-in');
    next.removeAttribute('aria-hidden');
    next.inert = false;
    if (prev >= 0 && !opts.instant) {
      next.classList.add(fwd ? 'from-r' : 'from-l');
      void next.offsetWidth;
    }
    next.classList.add('is-on');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      next.classList.remove('from-r', 'from-l');
      next.classList.add('is-in');
    }));
    if (phone.matches) next.scrollTop = 0;

    ui(i);
  }
  function ui(i) {
    tabs.forEach((t, k) => {
      t.classList.toggle('on', k === i);
      t.setAttribute('aria-selected', k === i ? 'true' : 'false');
    });
    tabs[i].scrollIntoView({ block: 'nearest', inline: 'nearest' });
    countEl.textContent = `${i + 1} / ${N}`;
    prevBtn.disabled = i === 0;
    nextBtn.disabled = i === N - 1;
    if (location.hash !== '#' + (i + 1)) history.replaceState(null, '', '#' + (i + 1));
    mountNear(i);
  }
  const step = (d) => go(cur + d);

  // ---------- all-slides view ----------
  function openGrid() {
    grid = true;
    pick = cur;
    deck.classList.add('is-grid');
    gridBtn.setAttribute('aria-pressed', 'true');
    slides.forEach((s) => { s.removeAttribute('aria-hidden'); s.inert = false; s.classList.remove('to-l', 'to-r', 'from-l', 'from-r'); });
    for (let k = 0; k < N; k++) mountNear(k);
    markPick();
  }
  function closeGrid(i = pick) {
    grid = false;
    deck.classList.remove('is-grid');
    gridBtn.setAttribute('aria-pressed', 'false');
    // Zoom back into the chosen slide; the others fade where they sit.
    slides.forEach((s, k) => {
      s.classList.remove('is-pick');
      const on = k === i;
      s.classList.toggle('is-on', on);
      s.classList.toggle('is-in', on);
      if (on) s.removeAttribute('aria-hidden'); else s.setAttribute('aria-hidden', 'true');
      s.inert = !on;
    });
    cur = i;
    ui(i);
  }
  function markPick() { slides.forEach((s, k) => s.classList.toggle('is-pick', k === pick)); }
  const toggleGrid = () => (grid ? closeGrid(cur) : openGrid());

  // ---------- input ----------
  prevBtn.addEventListener('click', () => step(-1));
  nextBtn.addEventListener('click', () => step(1));
  gridBtn.addEventListener('click', toggleGrid);

  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key;
    if (grid) {
      const moves = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 3, ArrowUp: -3 };
      if (k in moves) { e.preventDefault(); pick = Math.max(0, Math.min(N - 1, pick + moves[k])); markPick(); return; }
      if (k === 'Enter' || k === ' ') { e.preventDefault(); closeGrid(pick); return; }
      if (k === 'Escape' || k === 'o' || k === 'O') { e.preventDefault(); closeGrid(cur); return; }
      if (/^[1-9]$/.test(k) && +k <= N) { closeGrid(+k - 1); return; }
      return;
    }
    // Let links and buttons keep Enter / Space
    const onControl = e.target.closest && e.target.closest('a, button');
    if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'PageDown' || (k === ' ' && !e.shiftKey && !onControl) || (k === 'Enter' && !onControl)) {
      if (phone.matches && (k === 'ArrowDown' || k === ' ') && canScroll(slides[cur], 1)) return;
      e.preventDefault(); step(1);
    } else if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'PageUp' || (k === ' ' && e.shiftKey)) {
      if (phone.matches && k === 'ArrowUp' && canScroll(slides[cur], -1)) return;
      e.preventDefault(); step(-1);
    } else if (k === 'Home') { e.preventDefault(); go(0); }
    else if (k === 'End') { e.preventDefault(); go(N - 1); }
    else if (k === 'o' || k === 'O' || k === 'Escape') { if (k !== 'Escape' || grid) { e.preventDefault(); toggleGrid(); } }
    else if (/^[1-9]$/.test(k) && +k <= N) go(+k - 1);
  });

  function canScroll(el, dir) {
    if (!el) return false;
    return dir > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 2 : el.scrollTop > 2;
  }

  // Wheel / trackpad: one flick = one slide. Trackpads keep sending momentum
  // events after the flick, so after a move we wait for the stream to go quiet.
  let wheelSum = 0, wheelLock = false, wheelQuiet = 0;
  window.addEventListener('wheel', (e) => {
    if (grid) return;
    const s = slides[cur];
    const d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (phone.matches && canScroll(s, Math.sign(d))) return;
    e.preventDefault();
    clearTimeout(wheelQuiet);
    wheelQuiet = setTimeout(() => { wheelLock = false; wheelSum = 0; }, 180);
    if (wheelLock) return;
    wheelSum += d;
    if (Math.abs(wheelSum) > 40) { step(Math.sign(wheelSum)); wheelLock = true; wheelSum = 0; }
  }, { passive: false });

  // Touch: horizontal swipe changes slides (vertical scrolls the slide on phones).
  let tx = 0, ty = 0, tt = 0;
  deck.addEventListener('touchstart', (e) => { const t = e.touches[0]; tx = t.clientX; ty = t.clientY; tt = Date.now(); }, { passive: true });
  deck.addEventListener('touchend', (e) => {
    if (grid) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - tx, dy = t.clientY - ty;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4 && Date.now() - tt < 800) step(dx < 0 ? 1 : -1);
  }, { passive: true });

  window.addEventListener('hashchange', () => {
    const n = parseInt(location.hash.slice(1), 10);
    if (n >= 1 && n <= N) { if (grid) closeGrid(n - 1); else go(n - 1); }
  });

  // ---------- start ----------
  const start = parseInt(location.hash.slice(1), 10);
  const wantGrid = location.hash === '#all';
  slides.forEach((s) => { s.setAttribute('aria-hidden', 'true'); s.inert = true; });
  go(start >= 1 && start <= N ? start - 1 : 0);
  if (wantGrid) openGrid();
})();
