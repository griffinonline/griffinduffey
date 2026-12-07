// PM work deck (/pm): one slide at a time, like a presentation.
//
//   next:  → ↓ PageDown Space Enter, wheel/trackpad flick, swipe left, bar arrow
//   back:  ← ↑ PageUp Shift+Space, swipe right
//   jump:  1–9 (0 = 10), Home / End, a sheet tab, or #3 in the URL (deep links)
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

  const COLS = N > 9 ? 4 : 3;
  let cur = -1;
  let grid = false;
  let pick = 0;

  // ---------- setup ----------
  const tabs = slides.map((s, i) => {
    s.id = 's' + (i + 1);
    s.setAttribute('aria-roledescription', 'slide');
    // all-slides grid: COLS across, rows centered on the stage
    const rows = Math.ceil(N / COLS), g = 0.03, sc = Math.min((1 - (COLS - 1) * g) / COLS, (1 - (rows - 1) * g) / rows);
    const top = (1 - (rows * sc + (rows - 1) * g)) / 2;
    s.style.setProperty('--gx', ((i % COLS) * (sc + g) * 100).toFixed(3) + '%');
    s.style.setProperty('--gy', ((top + Math.floor(i / COLS) * (sc + g)) * 100).toFixed(3) + '%');
    s.style.setProperty('--gs', sc.toFixed(4));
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

  // ---------- chapters: a label pops up above the active group of tabs ----------
  const chapters = [];
  slides.forEach((s, i) => {
    const name = s.dataset.chapter || '';
    const g = chapters[chapters.length - 1];
    if (g && g.name === name) g.last = i; else chapters.push({ name, first: i, last: i });
  });
  const chapEl = document.createElement('div');
  chapEl.className = 'b-chaps';
  chapEl.setAttribute('aria-hidden', 'true');
  chapters.forEach((g) => {
    g.el = document.createElement('span');
    g.el.className = 'b-chap' + (g.first === g.last ? ' one' : '');
    g.el.innerHTML = `<b>${g.name}</b>`;
    chapEl.append(g.el);
  });
  document.getElementById('bar').after(chapEl);
  function placeChapters() {
    const box = tabsEl.getBoundingClientRect();
    chapters.forEach((g) => {
      const a = tabs[g.first].getBoundingClientRect(), b = tabs[g.last].getBoundingClientRect();
      const l = Math.max(a.left, box.left), r = Math.min(b.right, box.right);
      g.el.style.left = l + 'px';
      g.el.style.width = Math.max(0, r - l) + 'px';
      g.el.style.visibility = r - l > 8 ? '' : 'hidden';
    });
  }
  window.addEventListener('resize', placeChapters);
  tabsEl.addEventListener('scroll', placeChapters, { passive: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeChapters);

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

  // Demos start from the top each time their slide comes up. Slides that
  // aren't showing are parked (display: none), so their demos pause.
  // Numbers marked data-count count up once each time their slide lands.
  const RMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  function countUp(s) {
    s.querySelectorAll('[data-count]').forEach((el) => {
      const to = +el.dataset.count;
      if (RMQ.matches) { el.textContent = to; return; }
      const t0 = performance.now() + 450, dur = 1100;
      el.textContent = '0';
      const tick = (now) => {
        const p = Math.min(1, Math.max(0, (now - t0) / dur));
        el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1 && s.classList.contains('is-on')) requestAnimationFrame(tick); else el.textContent = to;
      };
      requestAnimationFrame(tick);
    });
  }
  function restart(s) {
    countUp(s);
    s.querySelectorAll('[data-visual]').forEach((st) => {
      if (st.__vmSeek) st.__vmSeek(0);
      if (st.__vsheaf) { st.__vsheaf.seek(0); st.__vsheaf.play(); }
      if (st.__restart) st.__restart();
    });
  }
  function parkOthers(delay) {
    setTimeout(() => {
      if (grid) return;
      slides.forEach((s, k) => { if (k !== cur) s.classList.add('is-parked'); });
    }, delay);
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
      parkOthers(620);
    }

    // Arrive: start offset, then let go on the next frame so it transitions in.
    next.classList.remove('to-l', 'to-r', 'is-in', 'is-parked');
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
    restart(next);
    hideHelp(prev >= 0);
  }
  function ui(i) {
    tabs.forEach((t, k) => {
      t.classList.toggle('on', k === i);
      t.setAttribute('aria-selected', k === i ? 'true' : 'false');
    });
    tabs[i].scrollIntoView({ block: 'nearest', inline: 'nearest' });
    countEl.textContent = `${i + 1} / ${N}`;
    chapters.forEach((g) => g.el.classList.toggle('on', i >= g.first && i <= g.last));
    placeChapters();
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
    slides.forEach((s) => { s.classList.remove('is-parked', 'to-l', 'to-r', 'from-l', 'from-r'); s.removeAttribute('aria-hidden'); s.inert = false; });
    void deck.offsetWidth;
    deck.classList.add('is-grid');
    gridBtn.setAttribute('aria-pressed', 'true');
    hideHelp(true);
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
    parkOthers(600);
  }
  function markPick() { slides.forEach((s, k) => s.classList.toggle('is-pick', k === pick)); }
  const toggleGrid = () => (grid ? closeGrid(cur) : openGrid());

  // ---------- help: how to get around, shown on load ----------
  const help = document.getElementById('help');
  const helpBtn = document.getElementById('b-help');
  const touch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  document.body.classList.toggle('is-touch', touch);
  let helpTimer = 0;
  function showHelp() {
    help.hidden = false;
    void help.offsetWidth;
    help.classList.add('on');
    helpBtn.setAttribute('aria-expanded', 'true');
  }
  // After a first move the tip has done its job: let it go.
  function hideHelp(moved) {
    if (!help.classList.contains('on')) return;
    clearTimeout(helpTimer);
    helpTimer = setTimeout(() => {
      help.classList.remove('on');
      helpBtn.setAttribute('aria-expanded', 'false');
      setTimeout(() => { if (!help.classList.contains('on')) help.hidden = true; }, 300);
    }, moved ? 700 : 0);
  }
  document.getElementById('help-close').addEventListener('click', () => hideHelp(false));
  helpBtn.addEventListener('click', () => (help.classList.contains('on') ? hideHelp(false) : showHelp()));

  // ---------- input ----------
  prevBtn.addEventListener('click', () => step(-1));
  nextBtn.addEventListener('click', () => step(1));
  gridBtn.addEventListener('click', toggleGrid);

  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key;
    if (k === '?') { e.preventDefault(); help.classList.contains('on') ? hideHelp(false) : showHelp(); return; }
    if (k === 'Escape' && help.classList.contains('on') && !grid) { hideHelp(false); return; }
    if (grid) {
      const moves = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: COLS, ArrowUp: -COLS };
      if (k in moves) { e.preventDefault(); pick = Math.max(0, Math.min(N - 1, pick + moves[k])); markPick(); return; }
      if (k === 'Enter' || k === ' ') { e.preventDefault(); closeGrid(pick); return; }
      if (k === 'Escape' || k === 'o' || k === 'O') { e.preventDefault(); closeGrid(cur); return; }
      if (/^[0-9]$/.test(k) && (+k || 10) <= N) { closeGrid((+k || 10) - 1); return; }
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
    else if (/^[0-9]$/.test(k) && (+k || 10) <= N) go((+k || 10) - 1);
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
  slides.forEach((s) => { s.setAttribute('aria-hidden', 'true'); s.inert = true; s.classList.add('is-parked'); });
  go(start >= 1 && start <= N ? start - 1 : 0);
  if (wantGrid) openGrid();
  else setTimeout(showHelp, 900);
})();

// Availability month on the contact slide. For now it's always the current
// month; later this can read a real "booking from" date.
(() => {
  const el = document.querySelector('[data-avail-month]');
  if (el) el.textContent = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
})();
