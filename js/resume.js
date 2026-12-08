// Resume viewer: any link to the resume PDF opens it in a modal (a rendered
// image of the page, so it shows the same on every phone and browser) with a
// download button for the PDF itself. Cmd/ctrl/shift/middle-click still opens
// the PDF directly. The image is assets/griffin-duffey-resume.webp, rendered
// from the PDF; re-render it whenever the PDF changes.
(function () {
  const PDF = '/assets/griffin-duffey-resume.pdf';
  const IMG = '/assets/griffin-duffey-resume.webp';
  const FILE = 'Griffin-Duffey-Resume.pdf';
  let wrap = null, lastFocus = null;

  function build() {
    wrap = document.createElement('div');
    wrap.className = 'resume-modal';
    wrap.hidden = true;
    wrap.innerHTML = `
      <div class="resume-card" role="dialog" aria-modal="true" aria-label="resume" tabindex="-1">
        <div class="resume-bar">
          <span class="resume-title">resume</span>
          <a class="resume-open" href="${PDF}" target="_blank" rel="noopener noreferrer">open pdf<span class="ext-mark">↗</span></a>
          <a class="resume-dl" href="${PDF}" download="${FILE}">download ↓</a>
          <button class="resume-close" type="button" data-close aria-label="Close">
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 3l14 14M17 3L3 17" stroke="currentColor" stroke-width="1.2"/></svg>
          </button>
        </div>
        <div class="resume-page">
          <img src="${IMG}" width="1530" height="1980" alt="Griffin Duffey's resume. Download the PDF for the text version.">
        </div>
      </div>`;
    wrap.addEventListener('click', (e) => {
      if (e.target === wrap || e.target.closest('[data-close]')) close();
    });
    document.body.append(wrap);
  }

  function open() {
    if (!wrap) build();
    lastFocus = document.activeElement;
    wrap.hidden = false;
    wrap.querySelector('.resume-page').scrollTop = 0;
    document.body.classList.add('resume-open-body');
    wrap.querySelector('.resume-card').focus({ preventScroll: true });
  }

  function close() {
    if (!wrap || wrap.hidden) return;
    wrap.hidden = true;
    document.body.classList.remove('resume-open-body');
    if (lastFocus && lastFocus.focus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  }

  // Catch clicks on any resume link (quick links, welcome note, anywhere else).
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || a.closest('.resume-modal')) return;
    if (!a.getAttribute('href').endsWith('griffin-duffey-resume.pdf')) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    open();
  });

  document.addEventListener('keydown', (e) => {
    if (!wrap || wrap.hidden) return;
    if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); close(); return; }
    if (e.key === 'Tab') {
      const f = [...wrap.querySelectorAll('a, button')];
      const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  }, true);

  window.cvResume = { open, close };
})();
