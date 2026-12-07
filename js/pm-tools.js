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
// "How I run it" slide: one big frame, six scenes that play in turn, each a
// believable app moment (Slack, a call with Figma, the studio dashboard,
// Vercel comments + a Slack canvas, a handoff call into Sheaf). Generic
// example client ("Acme"), no real names. Scenes are display:none until
// active, so their CSS animations restart each time. Tabs above the frame
// show progress and can be clicked; hovering the frame pauses it.
// pm.js calls el.__restart() when the slide comes up.
// ---------------------------------------------------------------------------
(function () {
  const SCENE_MS = 8500;
  const ic = (d, w = 2) => `<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I = {
    hash: ic('<path d="M5 9h14M5 15h14M10 4 8 20M16 4l-2 16"/>'), form: ic('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>'),
    sheet: ic('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/>'), check: ic('<path d="m5 12 5 5 9-10"/>'),
    mic: ic('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'), cam: ic('<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>'),
    share: ic('<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M12 14V8M9 11l3-3 3 3M8 21h8"/>'), end: ic('<path d="M3 15c5-5 13-5 18 0l-2 3-4-2v-3c-2-1-4-1-6 0v3l-4 2z"/>'),
    gh: '<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.7.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/></svg>',
    canvas: ic('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h3M8 12h8M8 16h8"/>'), comment: ic('<path d="M4 5h16v11H9l-5 4z"/>'),
  };
  const av = (t, c) => `<span class="sk-av" style="--c:${c}">${t}</span>`;
  const ME = '<span class="sk-av sk-photo"><img src="/assets/pm/griffin-avatar.png" alt=""></span>';
  // a made-up workspace mark for "studio"
  const LOGO = '<svg class="sk-logo" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#f2c94c"/><path d="M7 15.5c1.2 1.3 2.9 2 4.9 2 2.6 0 4.2-1.2 4.2-3 0-4-8.8-2.2-8.8-6.3 0-1.7 1.6-2.9 4-2.9 1.7 0 3.1.6 4.1 1.6" fill="none" stroke="#1d1c1d" stroke-width="2.2" stroke-linecap="round"/></svg>';
  const G = ME, C = av('D', '#7a5af8'), DS = av('S', '#1a0dff'), DV = av('J', '#e0702e'), BOT = av('◆', '#1f8a4c');
  const RAIL = ['<path d="M3 11 12 4l9 7v9h-6v-6H9v6H3z"/>', '<path d="M4 5h16v11H9l-5 4z"/>', '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0"/>', '<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>'];
  const slack = (title, side, body, cls = '') => `
    <div class="sk ${cls}">
      <div class="sk-top"><span class="sk-nav">‹ ›</span><span class="sk-search">${ic('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>')}Search studio</span><span class="sk-me">${ME}</span></div>
      <nav class="sk-rail">${LOGO}${RAIL.map((d, i) => `<i class="${i === 0 ? 'on' : ''}">${ic(d)}</i>`).join('')}</nav>
      <aside class="sk-side"><p class="sk-ws">studio <span>▾</span></p>
        <p class="sk-sec">▾ Channels</p>${side.map(([n, on, b]) => `<p class="sk-ch${on ? ' on' : ''}">${I.hash}<span>${n}</span>${b ? `<b>${b}</b>` : ''}</p>`).join('')}
        <p class="sk-sec">▾ Direct messages</p><p class="sk-ch sk-dm">${av('D', '#7a5af8')}<span>Dana (Acme)</span></p><p class="sk-ch sk-dm">${av('S', '#1a0dff')}<span>Sam</span></p></aside>
      <main class="sk-main"><header class="sk-head"><b>${I.hash} ${title}</b><span class="sk-mem">${av('D', '#7a5af8')}${av('S', '#1a0dff')}${ME}<em>6</em></span></header>
        <p class="sk-tabs"><span class="on">Messages</span><span>Canvas</span><span>Files</span></p>
        <div class="sk-feed">${body}</div>
        <div class="sk-input"><span>Message #${title}</span><p><i>B</i><i><em>I</em></i><i>⌁</i><i>@</i><b>➤</b></p></div></main>
    </div>`;
  const msg = (a, name, time, html, cls = '', d = 0) => `<div class="sk-msg ${cls}" style="--d:${d}">${a}<div><p class="sk-who"><b>${name}</b><span>${time}</span></p>${html}</div></div>`;
  const CH = (on) => [['acme-moment', on === 0], ['acme-internal', on === 1], ['team-roundup', false], ['brand-reviews', false], ['qa-canvas', on === 2]];

  // 1 · intake: welcome message with the intake form, then the client submits it
  const intake = () => slack('acme-moment', CH(0), `
    <p class="sk-day"><span>Monday</span></p>
    <div class="sk-typing" style="--d:0">${G}<span><i></i><i></i><i></i></span></div>
    ${msg(G, 'Griffin Duffey', '9:02 AM', `<p>Welcome to the channel, Dana! Before Thursday’s kickoff, three quick things:</p>
      <ol class="sk-ol"><li><b>Intake form:</b> 17 questions, about 15 minutes</li><li><b>Inspiration sheet:</b> drop in sites you love and why</li><li>I’ll start a thread per homepage section for product imagery</li></ol>
      <div class="sk-cards"><a class="sk-unfurl">${I.form}<span><b>Sprint intake · short version</b><em>17 questions · goals, sign-off, assets, dates</em></span></a><a class="sk-unfurl">${I.sheet}<span><b>Inspiration sheet</b><em>Google Sheets · Acme × MOMENT</em></span></a></div>`, 'sk-in', 1)}
    ${msg(C, 'Dana (Acme)', '9:20 AM', `<p>Love this. Filling it out today!</p>`, 'sk-in', 2)}
    ${msg(BOT, 'Intake', '2:47 PM', `<div class="sk-done">${I.check}<span><b>Sprint intake submitted</b><em>Dana · 17 of 17 answered · sign-off, assets and launch date captured</em></span></div>`, 'sk-in', 3)}`);

  // 2 · kickoff: a call with Figma shared, cursors walking the directions
  const kickoff = () => `
    <div class="mt">
      <div class="mt-stage">
        <div class="fg"><div class="fg-bar"><span class="fg-logo"></span><span>Acme × MOMENT · Concepts</span><span class="fg-share">Presenting</span></div>
          <div class="fg-canvas">
            ${['A · Signal', 'B · Ledger', 'C · Field'].map((t, i) => `<figure class="fg-frame fg-f${i}"><figcaption>${t}</figcaption><div><i></i><i></i><i></i><b></b></div></figure>`).join('')}
            <span class="fg-cur fg-c1"><svg viewBox="0 0 12 16"><path d="M1 1v12l3-3 2 5 2-1-2-5h4z"/></svg><em>Griffin</em></span>
            <span class="fg-cur fg-c2"><svg viewBox="0 0 12 16"><path d="M1 1v12l3-3 2 5 2-1-2-5h4z"/></svg><em>Dana</em></span>
            <span class="fg-note">Dana: B feels most like us ✦</span>
            <div class="fg-plan"><b>Timeline confirmed</b><span>wk 1 concepts · wk 2 homepage · wk 3–4 build · wk 5 extra pages · wk 6 qa + launch</span><span>Review dates sent to everyone’s calendar</span></div>
          </div></div>
      </div>
      <div class="mt-tiles">${[['G', '#111', 'Griffin'], ['D', '#7a5af8', 'Dana · Acme'], ['S', '#1a0dff', 'Designer'], ['M', '#0e7490', 'Marcus · Acme']].map(([t, c, n], i) => `<div class="mt-tile${i === 1 ? ' talk' : ''}">${i === 0 ? '<img src="/assets/pm/griffin-avatar.png" alt="">' : `<span style="--c:${c}">${t}</span>`}<em>${n}</em></div>`).join('')}</div>
      <div class="mt-bar"><span>Kickoff · Acme × MOMENT · 32:14</span><i>${I.mic}</i><i>${I.cam}</i><i class="on">${I.share}</i><i class="mt-end">${I.end}</i></div>
    </div>`;

  // 3 · assigning work: briefs in Slack update the studio dashboard
  const assign = () => `
    <div class="as2">
      ${slack('acme-internal', CH(1), `
        ${msg(G, 'Griffin Duffey', '10:14 AM', `<p><span class="sk-at">@Sam</span> can you take <b>homepage v2</b>? Kickoff notes + Figma in the thread. Due Thu.</p><p class="sk-thread">3 replies · brief, figma link, client notes</p>`, 'sk-in', 0)}
        ${msg(BOT, 'Dashboard', '10:14 AM', `<p class="sk-sys">Assigned <b>Homepage v2</b> → Sam · due Thu · Acme</p>`, 'sk-in', 1)}
        ${msg(G, 'Griffin Duffey', '10:21 AM', `<p><span class="sk-at">@Jo</span> build starts Fri once v2 is signed off. Stack is Next.js + Sanity.</p>`, 'sk-in', 2)}
        ${msg(BOT, 'Dashboard', '10:21 AM', `<p class="sk-sys">Scheduled <b>Homepage build</b> → Jo · starts Fri · Acme</p>`, 'sk-in', 3)}`, 'sk-narrow')}
      <div class="db">
        <div class="db-head"><b>Studio dashboard</b><span>Acme · week 2 of 6</span><em class="db-sync">↻ synced from Slack</em></div>
        <div class="db-tl"><span class="db-wk">${[1, 2, 3, 4, 5, 6].map((w) => `<i${w === 2 ? ' class="now"' : ''}>wk ${w}</i>`).join('')}</span></div>
        <div class="db-rows">
          <div class="db-row"><span>Concept boards</span><em class="ok">done</em><i style="--a:0;--b:1"></i></div>
          <div class="db-row db-new" style="--d:0"><span>Homepage v2</span>${DS}<em>due Thu</em><i style="--a:1;--b:2"></i></div>
          <div class="db-row db-new" style="--d:1"><span>Homepage build</span>${DV}<em>starts Fri</em><i style="--a:2;--b:4"></i></div>
          <div class="db-row"><span>Extra pages</span><em class="mut">wk 5</em><i style="--a:4;--b:5"></i></div>
          <div class="db-row"><span>QA + launch</span><em class="mut">wk 6</em><i style="--a:5;--b:6"></i></div>
        </div>
        <p class="db-roll"><b>AI status rollup</b> Acme on track: v2 with design, build queued for Fri, client owes logo files.</p>
      </div>
    </div>`;

  // 4 · client update: the recap, a staging link, the client replies in thread
  const updates = () => slack('acme-moment', CH(0), `
    <p class="sk-day"><span>Wednesday</span></p>
    ${msg(G, 'Griffin Duffey', '4:30 PM', `<p class="sk-l" style="--d:0"><b>What we did</b> Homepage v2 is in Figma with your notes from Monday folded in.</p>
      <p class="sk-l" style="--d:1"><b>What we need</b> Final logo files and your sign-off on v2 by <b>Fri</b>.</p>
      <p class="sk-l" style="--d:2"><b>What’s next</b> Build starts Fri; staging link early next week.</p>
      <div class="sk-cards sk-l" style="--d:3"><a class="sk-unfurl">${I.share}<span><b>Homepage v2 · Figma</b><em>Acme × MOMENT · 3 frames</em></span></a></div>
      <div class="sk-reacts sk-l" style="--d:4"><span>seen · 2</span><span class="mine">✓ 1</span></div>`, 'sk-in', 0)}
    ${msg(C, 'Dana (Acme)', '4:52 PM', `<p>Super clear, thanks! Logo files coming tonight, sign-off by Thursday.</p>`, 'sk-in sk-reply', 1)}`);

  // 5 · QA: Vercel comments on the preview, rolled into a Slack canvas list
  const QA = ['Hero spacing 24 → 32px', 'Button radius matches Figma', 'Logo strip on mobile', 'Footer links 404', 'Image crop on /about', 'Form success state'];
  const qa = () => `
    <div class="vq">
      <div class="vq-site">
        <div class="vq-bar"><i></i><i></i><i></i><span>acme-git-staging.vercel.app</span></div>
        <div class="vq-page"><div class="vq-nav"><b>acme</b><span></span><span></span><span></span></div>
          <div class="vq-hero"><i class="h1"></i><i class="h2"></i><i class="p"></i><i class="btn"></i></div><div class="vq-grid"><i></i><i></i><i></i></div>
          ${[[64, 22, 1], [16, 52, 2], [48, 78, 3]].map(([x, y, n], i) => `<span class="vq-pin" style="left:${x}%;top:${y}%;--d:${i}">${n}</span>`).join('')}
          <div class="vq-pop"><p>${av('D', '#7a5af8')}<b>Dana</b><em>on Button</em></p><span>Corners look rounder than the Figma, should be 8px?</span><p class="vq-act"><i>Reply</i><i class="res">Resolve</i></p></div>
          <div class="vq-tool"><i>${I.comment}</i><i></i><i></i><span>3 comments</span></div>
        </div>
      </div>
      <div class="cv"><div class="cv-head">${I.canvas}<b>QA · Acme homepage</b><span class="cv-count"><i></i> / 6</span></div>
        ${QA.map((t, i) => `<div class="cv-item" style="--d:${i}"><span class="cv-box">${I.check}</span><span>${t}</span><em>${['Vercel #1', 'Vercel #2', 'Vercel #3', 'Griffin', 'Griffin', 'Dana'][i]}</em></div>`).join('')}
        <p class="cv-foot">Everything closed before launch day.</p></div>
    </div>`;

  // 6 · handoff: call + repo link, then the client edits in Sheaf by
  // prompt (the headline) and visually (clicks the button, retypes it)
  const handoff = () => `
    <div class="ho">
      <div class="ho-call">
        <div class="ho-tiles"><span class="ho-t"><img src="/assets/pm/griffin-avatar.png" alt=""></span>${[['D', '#7a5af8'], ['M', '#0e7490']].map(([t, c], i) => `<span class="ho-t${i === 0 ? ' talk' : ''}"><b style="--c:${c}">${t}</b></span>`).join('')}</div>
        <div class="ho-chat"><p class="ho-ch">In-call messages</p>
          <div class="ho-m" style="--d:0"><b>Griffin</b><span>Here’s your repo. It’s yours now:</span>
            <a class="ho-gh">${I.gh}<span><b>acme/acme-site</b><em>Next.js + Sanity · main</em></span></a></div>
          <div class="ho-m" style="--d:1"><b>Griffin</b><span>Plus HANDOVER.md, UPDATING.md and a starter prompt for your editor.</span></div>
          <div class="ho-m" style="--d:2"><b>Dana</b><span>Connected, trying an edit now.</span></div>
        </div>
      </div>
      <div class="sf">
        <div class="sf-bar"><i></i><i></i><i></i><span>Sheaf · acme/acme-site</span></div>
        <div class="sf-app">
          <main class="sf-chat">
            <div class="sf-you">Change the hero headline to “Payments, without the paperwork.”</div>
            <div class="sf-ai"><span class="sf-step">Edited <b>app/page.tsx</b> · preview rebuilt</span><p>Done. Updated on the preview.</p></div>
            <div class="sf-vis"><span class="sf-step">Visual edit · <b>Hero button</b> text</span><p>Saved to your branch.</p></div>
            <div class="sf-in">Ask for a change, or click anything in the preview</div>
          </main>
          <div class="sf-prev">
            <p class="sf-pbar"><span>Preview</span><em>acme-site-git-edits.vercel.app</em></p>
            <div class="sf-site"><p class="sf-snav"><b>acme</b><i></i><i></i><i></i></p>
              <h4 class="sf-h"><span class="a">Invoicing for modern teams.</span><span class="b">Payments, without the paperwork.</span></h4>
              <p class="sf-sub">Send, track and reconcile in one place.</p>
              <span class="sf-btn"><span class="a">Book a demo</span><span class="b">Start free trial</span><i class="sf-sel"><em>Edit text</em></i></span>
              <div class="sf-cards"><i></i><i></i><i></i></div>
              <span class="sf-cur"><svg viewBox="0 0 12 16"><path d="M1 1v12l3-3 2 5 2-1-2-5h4z"/></svg></span>
            </div>
          </div>
        </div>
      </div>
    </div>`;

  window.CVVisuals['pm-ops'] = (el) => {
    const slide = el.closest('.slide');
    const tabs = Array.from(slide.querySelectorAll('.ops-tabs li'));
    const caps = Array.from(slide.querySelectorAll('.ops-cap'));
    el.classList.add('ops-frame');
    const build = [intake, kickoff, assign, updates, qa, handoff];
    // Scenes are drawn on a fixed 1280x840 canvas (real desktop-app
    // proportions) and scaled as a whole to fit the frame, so they never
    // stretch or squash with the window.
    el.innerHTML = `<div class="ops-canvas">${build.map((f, i) => `<div class="ops-scene ops-s${i}">${f()}</div>`).join('')}</div>`;
    const canvas = el.firstElementChild;
    const scenes = Array.from(canvas.children);
    const W = 1180, H = 780;
    const fit = () => {
      const w = el.clientWidth, h = el.clientHeight;
      if (!w || !h) return;
      // Fill the column edge to edge (flush with the stage tabs): scale by
      // width, then give the canvas whatever height fits, so the app keeps
      // its proportions and just shows a little more or less of itself.
      const k = w / W;
      canvas.style.height = Math.floor(Math.max(H * 0.55, Math.min(H * 1.3, h / k - 3))) + "px";
      canvas.style.transform = `scale(${k.toFixed(4)})`;
    };
    if (window.ResizeObserver) new ResizeObserver(fit).observe(el);
    fit();
    let cur = 0, timer = 0, startedAt = 0, left = SCENE_MS, paused = false;
    const arm = (ms) => { clearTimeout(timer); startedAt = performance.now(); left = ms; timer = setTimeout(() => { if (el.isConnected && slide.classList.contains('is-on')) show(cur + 1); }, ms); };
    // Switching scenes scrolls sideways: the new one slides in from the right
    // while the old one slides out left (reversed when jumping back). The old scene keeps
    // .on while it leaves, so its contents hold their end state.
    let outTimer = 0;
    const show = (i, opts = {}) => {
      const prev = cur;
      cur = (i + scenes.length) % scenes.length;
      const back = !opts.first && (cur < prev && !(prev === scenes.length - 1 && cur === 0));
      canvas.style.setProperty('--dy', back ? '-140px' : '140px');
      clearTimeout(outTimer);
      scenes.forEach((s) => s.classList.remove('out'));
      scenes.forEach((s, k) => {
        if (k === prev && k !== cur && !opts.first) { s.classList.add('out'); return; }
        s.classList.toggle('on', k === cur);
      });
      outTimer = setTimeout(() => scenes.forEach((s, k) => { if (k !== cur) s.classList.remove('on', 'out'); }), 560);
      caps.forEach((c, k) => c.classList.toggle('on', k === cur));
      tabs.forEach((t, k) => { t.classList.toggle('on', k === cur); t.classList.toggle('done', k < cur); t.classList.remove('run'); });
      void el.offsetWidth;
      tabs[cur] && tabs[cur].classList.add('run');
      if (!paused) arm(SCENE_MS);
    };
    tabs.forEach((t, k) => t.addEventListener('click', () => show(k)));
    el.addEventListener('mouseenter', () => { paused = true; slide.classList.add('ops-paused'); clearTimeout(timer); left = Math.max(800, left - (performance.now() - startedAt)); });
    el.addEventListener('mouseleave', () => { paused = false; slide.classList.remove('ops-paused'); arm(left); });
    el.__restart = () => { paused = false; slide.classList.remove('ops-paused'); cur = 0; show(0, { first: true }); };
    show(0, { first: true });
  };
})();
