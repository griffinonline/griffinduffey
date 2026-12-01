// On-device check for the featured-work animations. Off unless the URL has
// ?debug, e.g. /?debug. Shows what a phone is actually doing: frame rate
// (Low Power Mode caps it at 30), reduced motion, which font loaded, script
// errors, and whether each visual is updating. "copy" puts it all on the
// clipboard to paste into a chat.
(function () {
  if (!/[?&]debug\b/.test(location.search)) return;

  const errors = [];
  const note = (m) => { errors.push(String(m).slice(0, 200)); if (errors.length > 12) errors.shift(); };
  addEventListener('error', (e) => note(e.message + (e.filename ? ' @ ' + e.filename.split('/').pop() + ':' + e.lineno : '')));
  addEventListener('unhandledrejection', (e) => note('promise: ' + (e.reason && e.reason.message || e.reason)));
  const ce = console.error;
  console.error = function () { note('console: ' + [].map.call(arguments, String).join(' ')); return ce.apply(this, arguments); };

  // Frame rate: frames per second, worst frame, and frames over 50ms.
  let frames = 0, worst = 0, long = 0, last = performance.now(), fps = 0, worstShown = 0, longTotal = 0;
  (function tick(now) {
    const dt = now - last; last = now; frames++;
    if (dt > worst) worst = dt;
    if (dt > 50) long++;
    requestAnimationFrame(tick);
  })(performance.now());

  // Visual activity: DOM changes per second inside each stage.
  const stages = new Map();
  function watchStages() {
    document.querySelectorAll('.ft-stage').forEach((st) => {
      if (stages.has(st)) return;
      const rec = { muts: 0, rate: 0 };
      new MutationObserver((l) => { rec.muts += l.length; }).observe(st, { subtree: true, childList: true, attributes: true, characterData: true });
      stages.set(st, rec);
    });
  }

  const box = document.createElement('div');
  box.setAttribute('style', [
    'position:fixed', 'left:6px', 'right:6px', 'bottom:6px', 'z-index:2147483647',
    'background:rgba(0,0,0,.86)', 'color:#e9e9e9', 'font:11px/1.35 ui-monospace,Menlo,monospace',
    'padding:8px 10px', 'border-radius:8px', 'max-height:46vh', 'overflow:auto',
    'text-transform:none', 'white-space:pre-wrap', '-webkit-user-select:text', 'user-select:text',
  ].join(';'));
  const bar = document.createElement('div');
  bar.setAttribute('style', 'display:flex;gap:8px;margin-bottom:4px');
  const btn = (label, fn) => { const b = document.createElement('button'); b.textContent = label; b.setAttribute('style', 'font:inherit;color:#000;background:#ddd;border:0;border-radius:4px;padding:2px 8px'); b.onclick = fn; bar.append(b); return b; };
  const out = document.createElement('div');
  let open = true;
  btn('hide', function () { open = !open; out.style.display = open ? '' : 'none'; this.textContent = open ? 'hide' : 'show'; });
  const copyBtn = btn('copy', () => {
    const text = report();
    const done = () => { copyBtn.textContent = 'copied'; setTimeout(() => (copyBtn.textContent = 'copy'), 1200); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => fallbackCopy(text, done));
    else fallbackCopy(text, done);
  });
  function fallbackCopy(text, done) {
    const ta = document.createElement('textarea'); ta.value = text; document.body.append(ta); ta.select();
    try { document.execCommand('copy'); done(); } catch (e) {} ta.remove();
  }
  box.append(bar, out);

  const mq = (q) => (window.matchMedia ? matchMedia(q).matches : false);
  function usedFont() {
    // Which face the page text is in: compare widths against each candidate alone.
    const probe = document.createElement('span');
    probe.textContent = 'the quick brown fox jumps over 0123456789';
    probe.setAttribute('style', 'position:absolute;visibility:hidden;white-space:nowrap;font-size:40px');
    document.body.append(probe);
    const w = (f) => { probe.style.fontFamily = f; return probe.getBoundingClientRect().width; };
    const page = w(getComputedStyle(document.body).fontFamily);
    const res = { 'Arial Narrow': w('"Arial Narrow", monospace'), 'ABC Areal': w('"ABC Areal", monospace'), monospace: w('monospace') };
    probe.remove();
    const hit = Object.keys(res).find((k) => k !== 'monospace' && Math.abs(res[k] - page) < 0.5 && Math.abs(res[k] - res.monospace) > 0.5);
    return hit || 'other (' + Math.round(page) + 'px)';
  }

  function report() {
    const lines = [];
    lines.push('ua: ' + navigator.userAgent);
    lines.push('viewport: ' + innerWidth + '×' + innerHeight + ' @' + devicePixelRatio + 'x');
    lines.push('fps: ' + fps + (fps && fps <= 33 ? '  (capped at 30: Low Power Mode?)' : '') + '   worst frame: ' + Math.round(worstShown) + 'ms   frames >50ms: ' + longTotal);
    lines.push('reduce motion: ' + mq('(prefers-reduced-motion: reduce)') + '   hover: ' + mq('(hover: hover)') + '   low data: ' + mq('(prefers-reduced-data: reduce)'));
    lines.push('font: ' + usedFont());
    stages.forEach((rec, st) => {
      const r = st.getBoundingClientRect();
      const onScreen = r.bottom > 0 && r.top < innerHeight;
      lines.push('visual ' + (st.dataset.visual || '?') + ': ' + Math.round(r.width) + '×' + Math.round(r.height) +
        (onScreen ? '  on screen, ' + rec.rate + ' changes/s' + (rec.rate === 0 ? '  ← not animating' : '') : '  off screen'));
    });
    lines.push('errors: ' + (errors.length ? '\n  ' + errors.join('\n  ') : 'none'));
    return lines.join('\n');
  }

  setInterval(() => {
    fps = frames; frames = 0; worstShown = worst; worst = 0; longTotal += long; long = 0;
    watchStages();
    stages.forEach((rec) => { rec.rate = rec.muts; rec.muts = 0; });
    if (open) out.textContent = report();
  }, 1000);

  const mount = () => { document.body.append(box); watchStages(); };
  if (document.body) mount(); else addEventListener('DOMContentLoaded', mount);
})();
