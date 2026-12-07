// Studio-tools slide: three small code-built mock-ups of the ops tools Griffin
// built at the studio. No real client names: projects are described by kind.
// They play with CSS (see .tv-* in pm.css), keyed to the slide's .is-in, so
// they replay each time the slide comes up and sit still in the end state.
window.CVVisuals = window.CVVisuals || {};

(function () {
  const frame = (title, body) =>
    `<div class="tv-win"><div class="tv-bar"><i></i><i></i><i></i><span>${title}</span></div><div class="tv-body">${body}</div></div>`;

  // Project dashboard: rows fill in, then the AI status rollup lands in Slack.
  window.CVVisuals['pm-dashboard'] = (el) => {
    const rows = [
      ['ai security site', 'build', 0.72, 'on track'],
      ['data tool site', 'review', 0.55, 'client review'],
      ['dev tool brand', 'direction', 0.3, 'on track'],
      ['fintech site', 'launch', 0.92, 'launching fri'],
    ];
    el.classList.add('tv', 'tv-dash');
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', 'Mock-up of the project dashboard: four projects with their phase and progress, and an automatic status summary posted to Slack.');
    el.innerHTML = frame('dashboard', `
      <div class="tv-head"><span>project</span><span>phase</span><span>week</span></div>
      ${rows.map(([n, ph, p, st], i) => `
        <div class="tv-row" style="--d:${i}">
          <span class="tv-name">${n}</span>
          <span class="tv-phase">${ph}</span>
          <span class="tv-prog"><b style="--p:${p}"></b></span>
          <span class="tv-st${st === 'client review' ? ' wait' : ''}">${st}</span>
        </div>`).join('')}
      <div class="tv-slack">
        <span class="tv-av">ai</span>
        <p><b>status rollup</b> · 4 active: 2 on track, 1 waiting on client feedback, 1 launching friday.</p>
      </div>`);
  };

  // Client intake: the short version, answers filling in, count ticking up.
  window.CVVisuals['pm-intake'] = (el) => {
    const qs = [
      ['what does a great launch look like?', 'a site sales can send on day one'],
      ['who signs off on design?', 'founder + head of marketing'],
      ['what do you already have?', 'logo, rough copy, a figma file'],
      ['hard dates?', 'live before the conference, week 6'],
    ];
    el.classList.add('tv', 'tv-intake');
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', 'Mock-up of the short client intake: questions about launch goals, sign-off, existing assets and dates, answered one by one.');
    el.innerHTML = frame('intake · short version', `
      <div class="tv-qhead"><span>sprint intake</span><span class="tv-count"><i></i> / 17</span></div>
      <div class="tv-meter"><b></b></div>
      ${qs.map(([q, a], i) => `
        <div class="tv-q" style="--d:${i}">
          <span class="tv-qn">${i + 1}</span>
          <span class="tv-qt">${q}</span>
          <span class="tv-qa"><span>${a}</span></span>
        </div>`).join('')}`);
  };

  // Handoff checklist: items tick off, then the sign-off line.
  window.CVVisuals['pm-handoff'] = (el) => {
    const items = [
      'domain + dns moved to the client',
      'cms owner invited, our seats removed',
      'secrets rotated, env vars handed over',
      'analytics + forms on their accounts',
      'nothing still running on our side',
    ];
    el.classList.add('tv', 'tv-hand');
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', 'Mock-up of the handoff checklist: domain, CMS, secrets, analytics and leftover services each checked off before the client takes over.');
    el.innerHTML = frame('handoff checklist', `
      ${items.map((t, i) => `
        <div class="tv-item" style="--d:${i}">
          <span class="tv-box"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.2l2.3 2.3 4.7-5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></span>
          <span>${t}</span>
        </div>`).join('')}
      <div class="tv-sign"><span>ready for handoff</span><b>5 / 5</b></div>`);
  };
})();

// ---------------------------------------------------------------------------
// "How I run it" slide: one frame, six scenes that play in turn (intake,
// kickoff, assigning work, client updates, QA, handoff). The rail beside it
// (in pm.html) shows which stage is playing and can be clicked. Scenes are
// display:none until active, so their CSS animations restart every time.
// pm.js calls el.__restart() when the slide comes up.
// ---------------------------------------------------------------------------
(function () {
  const frame = (title, body, cls = '') =>
    `<div class="tv-win ${cls}"><div class="tv-bar"><i></i><i></i><i></i><span>${title}</span></div><div class="tv-body">${body}</div></div>`;
  const SCENE_MS = 4200;

  const kickoff = () => {
    const rows = [['concept boards', 0, 1], ['homepage design', 1, 2], ['build + more pages', 2, 3.5], ['qa + launch', 3.4, 4]];
    return frame('kickoff · week-by-week plan', `
      <div class="ok-weeks"><span></span>${['wk 1', 'wk 2', 'wk 3', 'wk 4'].map((w) => `<span>${w}</span>`).join('')}</div>
      ${rows.map(([n, a, b], i) => `<div class="ok-row" style="--d:${i}"><span>${n}</span><span class="ok-track"><b style="left:${(a / 4) * 100}%;width:${((b - a) / 4) * 100}%"></b><i class="ok-rev" style="left:${(b / 4) * 100}%"></i></span></div>`).join('')}
      <div class="ok-foot"><span class="ok-dot"></span>review dates on the client’s calendar · posted in the shared channel</div>`);
  };
  const assign = () => {
    const cols = [
      ['to do', [['more pages: about, careers', 'D']]],
      ['in progress', [['homepage v2 from feedback', 'D'], ['build homepage', 'Dev']]],
      ['review', [['feature imagery', 'C']]],
    ];
    return frame('studio dashboard · this sprint', `
      <div class="as-cols">${cols.map(([h, cards], ci) => `<div class="as-col"><p>${h}</p>${cards.map(([t, who], k) => `<div class="as-card" style="--d:${ci * 2 + k}"><span>${t}</span><i class="as-who as-${who.toLowerCase()}">${who}</i></div>`).join('')}</div>`).join('')}</div>
      <div class="as-brief"><b>brief · homepage v2</b><p>what changed from review, what’s final, where the files are. due thu.</p><span>picked up by <i class="as-who as-d">D</i></span></div>`);
  };
  const updates = () => frame('#client-shared · slack', `
      <div class="up-msg"><span class="up-av">g</span><div><p class="up-h"><b>griffin</b> 10:12</p>
        <p class="up-l" style="--d:0"><b>what we did</b> homepage v2 is up in figma with your notes folded in.</p>
        <p class="up-l" style="--d:1"><b>what we need</b> final logo files and sign-off on v2 by wednesday.</p>
        <p class="up-l" style="--d:2"><b>what’s next</b> build starts thursday; staging link early next week.</p>
        <span class="up-react">✓ seen · 2</span></div></div>
      <div class="up-msg up-reply"><span class="up-av up-c">c</span><div><p class="up-h"><b>client</b> 10:31</p><p>super clear, thanks! files coming this afternoon.</p></div></div>`);
  const qa = () => frame('qa · build vs approved figma', `
      <div class="qa-panes">
        <div class="qa-pane"><p>figma</p><div class="qa-page"><i class="qa-h"></i><i class="qa-l"></i><i class="qa-l s"></i><i class="qa-btn"></i><i class="qa-img"></i></div></div>
        <div class="qa-pane qa-build"><p>staging</p><div class="qa-page"><i class="qa-h"></i><i class="qa-l"></i><i class="qa-l s"></i><i class="qa-btn"></i><i class="qa-img"></i>
          <span class="qa-pin" style="--d:0;left:62%;top:14%">spacing 24 → 32</span><span class="qa-pin" style="--d:1;left:8%;top:52%">button radius</span><span class="qa-pin" style="--d:2;left:40%;top:80%">image crop</span><i class="qa-scan"></i></div></div>
      </div>
      <div class="qa-foot"><span>issues logged and closed before launch</span><b class="qa-count"><i></i> / 12 closed</b></div>`);

  window.CVVisuals['pm-ops'] = (el) => {
    const rail = el.closest('.slide').querySelectorAll('.ops-rail li');
    el.classList.add('ops-frame');
    el.innerHTML = ['intake', 'kickoff', 'assign', 'updates', 'qa', 'handoff'].map((k) => `<div class="ops-scene ops-${k}" data-scene="${k}"></div>`).join('');
    const scenes = Array.from(el.children);
    window.CVVisuals['pm-intake'](scenes[0]);
    scenes[1].innerHTML = kickoff();
    scenes[2].innerHTML = assign();
    scenes[3].innerHTML = updates();
    scenes[4].innerHTML = qa();
    window.CVVisuals['pm-handoff'](scenes[5]);
    scenes.forEach((s) => s.classList.add('tv'));
    let cur = 0, timer = 0;
    const show = (i) => {
      cur = (i + scenes.length) % scenes.length;
      scenes.forEach((s, k) => s.classList.toggle('on', k === cur));
      rail.forEach((r, k) => { r.classList.toggle('on', k === cur); r.classList.remove('run'); });
      void el.offsetWidth;
      if (rail[cur]) rail[cur].classList.add('run');
      clearTimeout(timer);
      timer = setTimeout(() => { if (el.isConnected && el.closest('.slide.is-on')) show(cur + 1); }, SCENE_MS);
    };
    rail.forEach((r, k) => r.addEventListener('click', () => show(k)));
    el.__restart = () => show(0);
    show(0);
  };
})();
