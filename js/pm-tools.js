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
