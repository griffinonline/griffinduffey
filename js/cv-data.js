// CV content. Sources: the CV Google Sheet (Work, Work abridged, About,
// Education tabs), career/cv-draft.md, project notes, and oratory-ops
// (kickoff/handoff dates). Lines marked `// check:` are facts the sources
// disagree on or that need Griffin's OK.
//
// Each entry:
//   id       url hash (/cv#votive-chai), lowercase, no spaces, unique
//   title    shows in the row
//   sub      role, shown in the role column and the panel
//   year     start year (used when there are no months)
//   years    free text for year-only entries. "2021–2023" or "2024–now"
//            draws a timeline bar.
//   start    optional 'YYYY-MM'. With it, the bar is month-accurate.
//   end      optional 'YYYY-MM' or 'now'. Missing = a single month.
//   img      optional. Only for good non-site images (no site screenshots).
//   site     optional [label, href]. Shows as a link where the timeline
//            starts ("less.tech ↗").
//   featured optional. Shows in the overview's selected projects.
//   body     array of paragraphs
//   links    array of [label, href]
//   stack    optional short line (tools used)
//
// moment + oratory entries also carry the table columns:
//   what, studio ('oratory' | 'moment'), type, status, see.
//   [oratory] / [moment] anywhere in text = an inline link (oratory.co,
//   moment.so); the case written is the case shown.
//   No `see` = "walkthrough on request".

window.CV = {
  portrait: '/assets/cv/griffin-id.jpg', // lo-fi scan, top-left corner cell
  title: 'griffin bennett duffey',
  subtitle: 'cv: designer, builder, project lead',
  // Bio: one merged cell to the right of the name block. Draft, Griffin to edit.
  bio: [
    "i design and build websites, tools and the systems behind them, and i'm usually the person on the call with you too. most recently i led projects at [oratory], which became [MOMENT], making sites for ai and software companies: 32 brand and website projects in nine months, from scoping and client calls to launch and handoff, and i often built the sites myself. before that i started votive, a chai company, and built its whole back office. i studied religion and philosophy at clemson and still read philosophy with friends.",
    "i genuinely like working with people. [let's talk](mailto:hey@griffinduffey.com?subject=hi).",
  ],
  // Right-hand header column: what i'm reading (static, update by hand; the
  // Goodreads feed is dead) + top albums (static too: Last.fm's API went
  // Pro-only on 12/1/2026) + links elsewhere.
  bookCall: 'https://cal.com/griffinduffey', // set 12/7; empty = email fallback
  reading: [['2666', 'roberto bolaño', '/assets/cv/book-2666.webp']], // cover: Open Library (Griffin's Anagrama edition)
  // [album, artist, cover]. Name shows on hover (no link). Covers: 500px from Deezer, saved in assets/cv/albums/.
  listening: [
    ['stereo', 'paul westerberg', '/assets/cv/albums/westerberg-stereo.jpg'],
    ['split second', 'renny conti', '/assets/cv/albums/conti-split-second.jpg'],
    ['rocket', 'alex g', '/assets/cv/albums/alex-g-rocket.jpg'],
    ['all set the bone', 'greg freeman', '/assets/cv/albums/freeman-all-set-the-bone.jpg'],
  ],
  elsewhere: [
    ['email', '@nav'], // reuses the email link from nav above
    ['linkedin', 'https://www.linkedin.com/in/griffinduffey/'],
    ['x', 'https://x.com/griffinonline'],
    ['are.na', 'https://www.are.na/griffin-duffey'],
  ],
  // Bio cell carousel: random work artifacts (slow strip, pauses on hover).
  // Off 12/7 (Griffin: too much in the header). Set true to bring it back.
  showArtifacts: false,
  artifacts: [
    ['/assets/visuals/votive/label-chai.webp', 'votive chai label'],
    ['/assets/visuals/votive/wordmark-star.webp', 'votive wordmark'],
    ['/assets/visuals/votive/merch-shirt.webp', 'votive tee'],
    ['/assets/visuals/votive/sticker-bottle.webp', 'bottle sticker'],
    ['/assets/visuals/votive/label-white-peony.webp', 'white peony label'],
    ['/assets/visuals/votive/wordmark-color.webp', 'votive wordmark, color'],
    ['/assets/visuals/votive/merch-hoodie.webp', 'votive hoodie'],
    ['/assets/visuals/votive/wordmark-stacked.webp', 'stacked wordmark'],
    ['/assets/visuals/votive/jug-spin-still.webp', '3d scan, half-gallon chai'],
    ['/assets/visuals/votive/wordmark-chalk.webp', 'chalk wordmark'],
  ],

  // ---------- Featured work (landing tab) ----------
  // Each case: text on the left, visuals on the right. A visual is mounted by
  // name from window.CVVisuals (js/visuals/<file>.js); missing ones show a
  // placeholder. [oratory] / [MOMENT] become links.
  featured: [
    {
      id: 'ft-moment',
      kicker: '[oratory] → [MOMENT] · mar → nov 2026',
      title: 'brand + site sprints for software companies',
      role: 'technical project manager, design + site development support',
      body: [
        "[oratory], which became [MOMENT], sold short brand + site sprints: a few weeks from kickoff to a live site. i ran the projects: scoping, client calls, reviews, then a handoff the client could run without us. i often owned site development too, figma to production in next.js or astro with a real cms, and built the custom project management tools the studio ran on. over about nine months that added up to nearly 30 launched sites.",
      ],
      points: [
        // [name](url) links the project's name to its live site.
        '[g360 technologies](https://www.g360technologies.com): an ai security company. project lead and main builder, figma to a live next.js site.',
        '[less](https://www.less.tech): a data workflow tool, and one of the sprints i’m proudest of.',
        '[tahoe](https://www.tahoelabs.ai/tara): designed and built the launch page for tara, their data tool for ai agents: the visuals, the layout, the story.',
      ],
      links: [['all projects →', '#moment']],
      visuals: [{ name: 'g360', caption: 'g360 technologies' }, { name: 'less', caption: 'less' }],
    },
    {
      id: 'ft-sheaf',
      kicker: 'my own product · 2026 → now',
      title: 'sheaf: a calm front end for working with agents, from anywhere',
      role: 'designer + builder',
      body: [
        "sheaf is how i work every day. it's a web app and server that runs claude code on my home server, so i can start, steer and review agent work from my phone or laptop: chats, a terminal, files, docs, background jobs and notifications. i design it in figma and build it with the agents it runs, which keeps me honest about what actually works. it's in closed beta at sheaf.to.",
      ],
      points: [
        'one bun server and an installable web app, used daily on phone and laptop',
        'runs on an old macbook on my desk; the laptop is just a window onto it',
        'a public release with an email-gated download',
      ],
      links: [['sheaf.to', 'https://sheaf.to']],
      visuals: [{ name: 'sheaf', caption: 'sheaf' }],
    },
    {
      id: 'ft-votive',
      kicker: 'owner · 2023 → now',
      title: 'votive: the brand, the store and the back office',
      role: 'owner, designer + builder',
      body: [
        "votive is a non-alcoholic beverage company i started and run: chai concentrate and tea kombuchas, sold to 15+ cafes and shops across the southeast. i made the brand and labels, then built the system behind it so one person can run it: a storefront on cloudflare with stripe as the source of truth, a wholesale portal with net-terms invoices, ups labels that buy themselves through shippo, and an order sheet that keeps itself up to date.",
      ],
      points: [
        'stripe checkout and invoices, webhooks into a google sheet',
        'shippo live rates at checkout and automatic ups labels',
        'books from bank csvs with a small command-line tool',
      ],
      links: [['drinkvotive.com', 'https://www.drinkvotive.com']],
      visuals: [{ name: 'votive-brand', caption: 'brand' }, { name: 'votive-system', caption: 'orders, stripe + shippo' }],
    },
  ],
  // Info rows under the subtitle, next to the photo. [moment] becomes a link.
  facts: [
    ['currently', 'remote, based in greenville, sc'],
    ['previously at', '[MOMENT] @otw'], // @otw = the open-to-work note (cv.js)
    ['skills:', 'figma · web dev (next.js, astro, sanity, webflow, framer) · ai-native building with claude code · client communication + success · project leadership · brand + identity · integrations + automations'],
    ['good fit for:', '@hats'],
  ],
  // The 'good fit for' titles. Hovering one shows the work that fits it.
  hats: [
    { label: 'technical project manager', blurb: 'scope, timelines, client calls and the handoff.',
      ids: ['moment-job', 'tahoe', 'nps-prism', 'scite', 'less', 'qase', 'netbird', 'emdash'] },
    { label: 'design engineer', blurb: 'figma to production: real sites with a cms, forms and deploys.',
      ids: ['allobrain', 'g360', 'handled', 'suppli', 'musubi', 'devinci', 'throw', 'votive-site', 'wescarroll'] },
    { label: 'forward-deployed engineer', blurb: 'sitting with a client, finding the real problem, shipping the fix.',
      ids: ['tahoe', 'allobrain', 'g360', 'nps-prism', 'votive-back-office', 'handoff-checklist'] },
  ],
  note: 'draft',
  now: '2026-11',
  // Month zoom shows months back to here; older time folds into "earlier".
  monthsFrom: '2024-01',
  nav: [
    ['email', 'mailto:hey@griffinduffey.com?subject=work'],
    ['print', '#print'],
  ],

  // Tabs across the top. Each group pulls a section, a filtered part of a
  // section, or a list of ids. `table: true` = the moment + oratory layout.
  tabs: [
    // Landing tab: three case studies with code-built visuals (js/visuals/*).
    { id: 'featured', label: 'featured work', featured: true, groups: [] },
    {
      id: 'overview', label: 'overview', zoom: 'years',
      groups: [
        { section: 'work' },
        { label: 'selected projects', color: '#b9a4ff', featured: true },
        { label: 'education', color: '#c9c9c9', ids: ['clemson', 'thesis', 'paper', 'logic-ta', 'webflow'] },
      ],
    },
    {
      id: 'moment', label: 'moment + oratory', table: true, zoom: 'months',
      // One paragraph, [oratory] / [moment] become links (see cv.js `rich`).
      // check: "in the fall of 2026" (the rebrand) and "march to november
      // 2026" (my dates there) aren't confirmed yet.
      intro: '[oratory] was a design studio making brands and websites for ai and software companies. in the fall of 2026 it rebranded to [MOMENT], offering the same service: brand + site sprints. i was technical project manager and main point of contact on all of these projects, and routinely worked inside them too, doing design and development.',
      groups: [
        { section: 'moment + oratory', label: 'client projects', kind: 'client' },
        { section: 'moment + oratory', label: 'how i ran projects', kind: 'internal' },
      ],
    },
    {
      id: 'votive', label: 'votive',
      // One paragraph, [votive] becomes a link (see cv.js `rich`).
      intro: '[votive] is a non-alcoholic beverage company i started in greenville, sc in 2023: chai concentrate and single-origin tea kombucha, sold to 15+ cafes and shops across the southeast. i run all of it: recipes, production, labels and merch, the website, and the back office that lets one person run the whole thing.',
      groups: [
        { section: 'work', label: 'the company', ids: ['votive-job'] },
        { section: 'votive', label: 'what i made' },
      ],
    },
    {
      id: 'earlier', label: 'earlier work',
      groups: [
        { section: 'work', label: 'earlier jobs', ids: ['meridian', 'fbg', 'methodical', 'ecb'] },
        { section: 'earlier web work' },
      ],
    },
    {
      id: 'research', label: 'research + education', zoom: 'years',
      groups: [{ section: 'education' }, { section: 'research & writing' }, { section: 'teaching & community' }],
    },
    { id: 'everything', label: 'everything', all: true },
  ],

  sections: [
    // ------------------------------------------------------------------
    {
      name: 'work',
      color: '#7fb6ff',
      items: [
        {
          // check: "fall of 2026" for the rebrand is from memory ("announced ~sept").
          id: 'moment-job', title: '[MOMENT] (formerly [Oratory])', sub: 'Technical project manager, design + site development support', year: 2026,
          start: '2026-03', end: '2026-11',
          body: [
            'A design studio making brands and websites for AI and software companies. [Oratory] became [MOMENT] in the fall of 2026.',
            'As project lead, I ran 32 client projects: scoping, timelines, client calls, reviews. 29 made it to launch or handoff, and the last three were still in their first weeks when I left. On six I was also the main AI-assisted builder: [AlloBrain](#moment/allobrain), [G360](#moment/g360), [Suppli](#moment/suppli), [Handled](#moment/handled), [Scite](#moment/scite) and [NPS Prism](#moment/nps-prism). On others I contributed to the build.',
            'Between client work I built the tools the studio ran on: a project dashboard, an ops system that reads scope and timelines from Slack and the repos, the intake and launch docs, and sales decks.',
          ],
          links: [['every project, with my role', '#moment'], ['moment.so', 'https://moment.so']],
          stack: 'Next.js, Astro, Sanity, Vercel, Cloudflare, Figma, Claude Code',
        },
        {
          // Dates from LinkedIn (Nov 2024 – Feb 2026, contract), confirmed by Griffin 12/7.
          id: 'meridian', title: 'Meridian Design', sub: 'Design engineer', year: 2024, start: '2024-11', end: '2026-02',
          body: [
            'Designed and built websites for clients and agencies, mostly in Webflow, usually from Figma designs.',
            'Led Throw from concept to launch, and co-developed sites for Tabbi, AAA Storage, Sam Acho, Berry and Pitchsafe.',
          ],
          site: ['meridian.design', 'https://www.meridian.design/'],
          links: [['meridian.design', 'https://www.meridian.design/']],
          stack: 'Webflow, Figma',
        },
        {
          // Started Oct 2023 per LinkedIn, confirmed by Griffin 12/7.
          id: 'votive-job', title: 'Votive', sub: 'Owner', year: 2023, start: '2023-10', end: 'now',
          img: '/assets/visuals/votive/wordmark-star.webp',
          body: [
            'A non-alcoholic beverage company in Greenville: chai concentrate and single-origin tea kombucha. 15+ wholesale accounts across the southeast in the first year.',
            'I do all of it: recipes, production, labels, the website, social content, orders and the books.',
          ],
          links: [['drinkvotive.com', 'https://www.drinkvotive.com/'], ['the votive tab', '#votive']],
        },
        {
          // check: the Work tab header says 2025–, but griffinduffey.com and the Votive site are 2024.
          id: 'freelance', title: 'Freelance', sub: 'Designer & developer', year: 2024, years: '2024–now',
          body: [
            'Brands and websites for galleries, musicians, tutors and small businesses. Sites designed in Figma, then built in Webflow, Astro or plain HTML.',
          ],
          links: [['everything i built', '#everything']],
        },
        {
          id: 'fbg', title: 'First Baptist Greenville', sub: 'Ministry assistant, spiritual formation & outreach', year: 2024, start: '2024-05', end: '2026-01',
          body: [
            'Worked with Rev. Camille Loomis Rehnborg to resource the congregation with educational content and organize churchwide events.',
            'FBG champions interfaith community building and a safe place for the marginalized, in the Cooperative Baptist Fellowship.',
          ],
          links: [],
        },
        {
          id: 'methodical', title: 'Methodical Coffee', sub: 'Director of beverage', year: 2021, start: '2021-05', end: '2023-06',
          body: [
            'Hired to start the ready-to-drink program: develop new products, perfect old ones, and scale production. Retrofitted medium-batch beer equipment for coffee and tea.',
            'Products: cold brew, chai concentrate, vegan cold brew horchata, slushies, wholesale 12oz cold brew. Beverage revenue more than doubled while I ran it.',
            'Mostly I learned how to sustain fast growth by adapting the process, as the company went from small-town success to national acclaim.',
          ],
          links: [],
        },
        {
          id: 'ecb', title: 'Electric City Brewing', sub: 'Brewer', year: 2020, start: '2020-09', end: '2021-04',
          body: [
            'After Clemson I wanted something trade-ish and tactile. Did most of the brewing on a 1BBL system under the owner-brewer, plus coffee roasting and a morning coffee bar. Hands-on and gritty, and where I found out how fun it is to develop drinks.',
          ],
          links: [],
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      // Oratory / MOMENT projects, newest kickoff first. Dates: kickoff and
      // handoff months from oratory-ops; memory notes for the MOMENT ones.
      name: 'moment + oratory',
      color: '#b9a4ff',
      items: [
        {
          // check: stack unknown; not public yet.
          // check: Ravera is unannounced, so the product isn't named here.
          // check: confirm Griffin ran the 11/3 kickoff.
          // check: contract paper was Oratory's; branded MOMENT from 11/2.
          id: 'vitally', title: 'Vitally', sub: 'Project lead', year: 2026, start: '2026-11',
          what: 'site for a new vitally product, brand by studio freight', studio: 'moment', type: 'brand + site sprint',
          status: 'still ongoing when i left', see: 'not public yet',
          body: ['Website for a new Vitally product, with the brand by Studio Freight. I ran the kickoff, gathered the client\'s positioning and product UI into one place, and set up the stack conversation. I left a week in.'],
          links: [],
        },
        {
          // check: stack unknown; I left before the build.
          // check: confirm how much of NetBird's kickoff Griffin ran.
          id: 'netbird', title: 'NetBird', sub: 'Project lead', year: 2026, start: '2026-10', end: '2026-11',
          what: 'brand + site for an open-source networking company', studio: 'moment', type: 'brand + site sprint',
          status: 'still ongoing when i left',
          body: ['Brand and website sprint, the first run on the 4-week model. I set up the project hub, booked the reviews and gathered inspiration and product UI for the team. I left before the build.'],
          links: [],
        },
        {
          // check: stack unknown; I left before the build.
          id: 'emdash', title: 'Emdash', sub: 'Project lead', year: 2026, start: '2026-10', end: '2026-11',
          what: 'the first [MOMENT] brand + site sprint', studio: 'moment', type: 'brand + site sprint',
          status: 'still ongoing when i left',
          body: ['The first [MOMENT] brand and site sprint. I wrote the client intake it ran on (a long and a short version) and was on it until I left.'],
          links: [],
        },
        {
          // check: default.com (11/23) is Next.js + Sanity, but the only repo is a static preview; can't tell if the MOMENT homepage shipped. Stack left blank.
          // check: status after Sept; oratory-ops still had it active.
          // Sub-projects alongside the site work, both led by Griffin (12/7–12/8): Default = product imagery, Peec = sales deck design.
          id: 'default', title: 'Default', sub: 'Project lead', year: 2026, start: '2026-08',
          what: 'product imagery for the solution pages', studio: 'moment', type: 'design sub-project', status: 'handed off',
          body: ['Product imagery for Default\'s solution pages: an illustration system for six pages and an MCP page, in light and dark. I ran the project and wrote the briefs for a contract designer.'],
          site: ['default.com', 'https://www.default.com'],
          links: [['default.com', 'https://www.default.com']],
        },
        {
          id: 'peec', title: 'Peec', sub: 'Project lead', year: 2026, start: '2026-08',
          what: 'sales deck design', studio: 'moment', type: 'design sub-project', status: 'handed off',
          body: ['A sales deck system for Peec\'s account executives, designed in Figma in a two-week sprint with a partner studio. I ran the sprint and tracked 111 review threads across four reviewers.'],
          site: ['peec.ai', 'https://peec.ai'],
          links: [['peec.ai', 'https://peec.ai']],
        },
        {
          id: 'allobrain', title: 'AlloBrain', sub: 'Project lead + main builder', year: 2026, start: '2026-08', end: '2026-09',
          what: 'site for an ai contact-center platform', studio: 'oratory', type: 'brand + site sprint', status: 'live',
          site: ['allobrain.com', 'https://www.allobrain.com'], featured: true,
          body: [
            'Marketing site for an AI contact-center platform. Helped shape its positioning, built the site and its Sanity setup, ran motion prototypes for the review calls, and handed it off so a non-technical owner can keep editing it with AI.',
          ],
          links: [['allobrain.com', 'https://www.allobrain.com']],
          stack: 'custom · astro · sanity',
        },
        {
          id: 'g360', title: 'G360 Technologies', sub: 'Project lead + main builder', year: 2026, start: '2026-07', end: '2026-09',
          what: 'site for an ai security company', studio: 'oratory', type: 'brand + site sprint', status: 'live',
          site: ['g360technologies.com', 'https://www.g360technologies.com'], featured: true,
          body: ['Site for an AI security company (PromptVault, Repo Audit). Wrote their positioning, wireframes and copy for the shift from services to products. Others committed too, but I did most of the development, built from the Figma file, then handed the domain, DNS and services over to the client.'],
          links: [['g360technologies.com', 'https://www.g360technologies.com']],
          stack: 'custom · next.js',
        },
        {
          // npsprism.com on 11/23 is still the old site (no Next.js), so the Oratory build isn't live yet. Stack from the repo.
          id: 'nps-prism', title: 'NPS Prism (Bain)', sub: 'Project lead + main builder', year: 2026, start: '2026-07', end: '2026-10',
          what: 'site for bain\'s cx benchmarking product', studio: 'oratory', type: 'brand + site sprint', status: 'launching soon',
          body: [
            'Marketing site for Bain\'s customer-experience benchmarking product. Helped shape its positioning. Only the homepage was designed, so I skinned every interior page from wireframes using the homepage\'s system, plus Sanity, forms and handoff docs. About 158 of roughly 190 commits.',
          ],
          links: [],
          stack: 'custom · next.js · sanity',
        },
        {
          // scite.ai on 11/23 is still the old react app (not the Next.js build), so not live yet. Stack from ~/coding/oratory/scite-oratory.
          id: 'scite', title: 'Scite', sub: 'Project lead + main builder', year: 2026, start: '2026-07', end: '2026-08',
          what: 'site for an ai research assistant', studio: 'oratory', type: 'brand + site sprint', status: 'launching soon',
          body: ['New marketing site for an AI research assistant.'],
          links: [],
          also: 'design + imagery support',
          stack: 'custom · next.js',
        },
        {
          // check: stack + site unknown.
          id: 'sol', title: 'Sol', sub: 'Project lead', year: 2026, start: '2026-06',
          what: 'brand + homepage', studio: 'oratory', type: 'brand + site sprint', status: 'handed off',
          body: ['Brand and homepage.'],
          links: [],
        },
        {
          // itshandled.ai checked 11/23: Next.js on Vercel, matches the oratorydesign/itshandled-marketing-site repo.
          id: 'handled', title: 'Handled', sub: 'Project lead + main builder', year: 2026, start: '2026-06', end: '2026-09',
          what: 'brand + site for an ai teammate for cpg brands', studio: 'oratory', type: 'brand + site sprint', status: 'live',
          site: ['itshandled.ai', 'https://www.itshandled.ai'],
          body: ['Brand and site for an AI teammate made for consumer packaged goods. Worked through batched client feedback and kept changes small and on brand.'],
          links: [['itshandled.ai', 'https://www.itshandled.ai']],
          also: 'design + imagery support',
          stack: 'custom · next.js',
        },
        {
          // Stack from tahoebio/tahoe-marketing-site (Next.js + Sanity on Cloudflare); the live HTML keeps the old Webflow export markup.
          id: 'tahoe', title: 'Tahoe', sub: 'Project lead + design lead on the Tara launch', year: 2026, start: '2026-06', end: '2026-10',
          what: 'the tara launch page for a biology ai lab', studio: 'oratory', type: 'rebuild + campaign launch', status: 'live',
          site: ['tahoelabs.ai/tara', 'https://www.tahoelabs.ai/tara'], featured: true,
          body: ['My main contribution was the launch of Tara, which connects the AI agents people already use to Tahoe’s frontier-scale biology datasets. I designed and built the Tara page: the visuals, layout and story, from concept to launch day.', 'Around it I ran the project and helped move the main site off Webflow into a custom build with Sanity content.'],
          links: [['tahoelabs.ai/tara', 'https://www.tahoelabs.ai/tara'], ['tahoelabs.ai', 'https://tahoelabs.ai']],
          also: 'design, visuals + build of the tara page',
          stack: 'custom · next.js · sanity',
        },
        {
          // check: the client planned its own go-live for 11/9; confirm it's live.
          id: 'suppli', title: 'Suppli', sub: 'Project lead + main builder', year: 2026, start: '2026-06', end: '2026-09',
          what: 'site for a credit platform for the physical economy', studio: 'oratory', type: 'brand + site sprint', status: 'live',
          site: ['gosuppli.com', 'https://www.gosuppli.com'],
          body: ['Site for a credit platform for the physical economy. Built pages and Sanity content, worked the client punchlist down, and handed the repo over.'],
          links: [['gosuppli.com', 'https://www.gosuppli.com']],
          also: 'design + imagery support',
          stack: 'custom · next.js · sanity',
        },
        {
          // check: productschool.com (11/23) shows the refresh's hero ("The learning platform for AI builders"), but on Product School's own Next.js + Contentful site; confirm how much of the refresh shipped.
          id: 'product-school', title: 'Product School', sub: 'Project lead', year: 2026, start: '2026-05', end: '2026-08',
          what: 'site refresh', studio: 'oratory', type: 'brand + site sprint', status: 'live',
          site: ['productschool.com', 'https://productschool.com'],
          body: ['Site refresh.'],
          links: [['productschool.com', 'https://productschool.com']],
          stack: 'custom · next.js',
        },
        {
          // arrows.to (11/23) is Astro; the oratorydesign arrows repos are Next.js/Vite, so the client may have rebuilt it.
          // check: arrows.to is inferred from the client's email domain.
          id: 'arrows', title: 'Arrows', sub: 'Project lead', year: 2026, start: '2026-05', end: '2026-07',
          what: 'site for a sales deal-playbook tool', studio: 'oratory', type: 'brand + site sprint', status: 'live',
          site: ['arrows.to', 'https://arrows.to'],
          body: ['Marketing site for a sales deal-playbook tool.'],
          links: [['arrows.to', 'https://arrows.to']],
          stack: 'custom · astro',
        },
        {
          // check: magentrix.com (11/23) is a Webflow site; no Oratory repo, so confirm it's the Oratory homepage.
          id: 'magentrix', title: 'Magentrix', sub: 'Project lead', year: 2026, start: '2026-05',
          what: 'brand + homepage', studio: 'oratory', type: 'brand + site sprint', status: 'live',
          site: ['magentrix.com', 'https://www.magentrix.com'],
          body: ['Brand and homepage.'],
          links: [['magentrix.com', 'https://www.magentrix.com']],
          stack: 'webflow',
        },
        {
          // check: less.tech is inferred from the client's email domain.
          // check: Griffin called it "Feature Less"; oratory-ops names the client "Less".
          id: 'less', title: 'Less', sub: 'Project lead', year: 2026, start: '2026-05',
          what: 'site for a data workflow tool', studio: 'oratory', type: 'brand + site sprint', status: 'live',
          site: ['less.tech', 'https://www.less.tech'], featured: true,
          body: ['Marketing site for a data workflow tool.'],
          links: [['less.tech', 'https://www.less.tech']],
          stack: 'custom · next.js',
        },
        {
          // check: stack unknown (blindzebra.com is a sports site, not clearly the client).
          id: 'blind-zebra', title: 'Blind Zebra', sub: 'Project lead', year: 2026, start: '2026-05',
          what: 'ongoing site work', studio: 'oratory', type: 'brand + site sprint', status: 'handed off',
          body: ['Ongoing site work, billed hourly.'],
          links: [],
        },
        {
          // check: commodityai.com (11/23) is Next.js on Vercel, but there's no Oratory repo for it; confirm before marking it live. Stack left blank.
          id: 'commodityai', title: 'CommodityAI', sub: 'Project lead', year: 2026, start: '2026-05',
          what: 'marketing site', studio: 'oratory', type: 'brand + site sprint', status: 'handed off',
          body: ['Marketing site.'],
          links: [],
        },
        {
          // flowgenlabs.com (11/23): Next.js; oratory-ops says custom build in the client's FlowGenLabs/flowgenlabs-marketing repo.
          id: 'flowgen', title: 'Flowgen', sub: 'Project lead', year: 2026, start: '2026-04',
          what: 'marketing site', studio: 'oratory', type: 'brand + site sprint', status: 'live',
          site: ['flowgenlabs.com', 'https://flowgenlabs.com'],
          body: ['Marketing site.'],
          links: [['flowgenlabs.com', 'https://flowgenlabs.com']],
          stack: 'custom · next.js',
        },
        {
          // productpartners.com (11/23): Next.js on Vercel, same title as the oratorydesign/product-partners-marketing repo.
          id: 'product-partners', title: 'Product Partners', sub: 'Project lead', year: 2026, start: '2026-04',
          what: 'marketing site', studio: 'oratory', type: 'brand + site sprint', status: 'live',
          site: ['productpartners.com', 'https://productpartners.com'],
          body: ['Marketing site.'],
          links: [['productpartners.com', 'https://productpartners.com']],
          stack: 'custom · next.js',
        },
        {
          // Stack from the oratorydesign/karumi-marketing repo.
          // karumi.com now says the company has closed, so no link.
          id: 'karumi', title: 'Karumi', sub: 'Project lead', year: 2026, start: '2026-04',
          what: 'marketing site', studio: 'oratory', type: 'brand + site sprint', status: 'handed off (company has since closed)',
          body: ['Marketing site. The company has since closed.'],
          links: [],
          stack: 'custom · next.js',
        },
        {
          // check: kyckr.com (11/23) is Framer; no Oratory repo, so confirm it's the Oratory build.
          id: 'kyckr', title: 'Kyckr', sub: 'Project lead + builder', year: 2026, start: '2026-04',
          what: 'marketing site', studio: 'oratory', type: 'brand + site sprint', status: 'live',
          site: ['kyckr.com', 'https://www.kyckr.com'],
          body: ['Marketing site.'],
          links: [['kyckr.com', 'https://www.kyckr.com']],
          stack: 'framer',
        },
        {
          // Stack: live Next.js (11/23) + the oratorydesign/umony-marketing repo (Sanity).
          // check: umony.com is inferred from the client's email domain.
          id: 'umony', title: 'Umony', sub: 'Project lead', year: 2026, start: '2026-04',
          what: 'site for a communications compliance platform', studio: 'oratory', type: 'brand + site sprint', status: 'live',
          site: ['umony.com', 'https://www.umony.com'],
          body: ['Marketing site for a communications compliance platform.'],
          links: [['umony.com', 'https://www.umony.com']],
          stack: 'custom · next.js · sanity',
        },
        {
          // musubilabs.ai sits behind a Vercel bot check; stack from the oratorydesign/musubi-marketing repo.
          // check: musubilabs.ai is inferred from the client's email domain.
          id: 'musubi', title: 'Musubi', sub: 'Project lead, design + dev support', year: 2026, start: '2026-04',
          what: 'marketing site', studio: 'oratory', type: 'brand + site sprint', status: 'live',
          site: ['musubilabs.ai', 'https://www.musubilabs.ai'], featured: true,
          body: ['Marketing site.'],
          links: [['musubilabs.ai', 'https://www.musubilabs.ai']],
          stack: 'custom · next.js · sanity',
        },
        {
          // Stack: live Next.js (11/23) + the oratorydesign/qase-marketing repo (Sanity).
          // check: qase.io is inferred from the client's email domain.
          id: 'qase', title: 'Qase', sub: 'Project lead', year: 2026, start: '2026-04', end: '2026-05',
          what: 'site for a test management platform', studio: 'oratory', type: 'brand + site sprint', status: 'live',
          site: ['qase.io', 'https://qase.io'], featured: true,
          body: ['Marketing site for a test management platform.'],
          links: [['qase.io', 'https://qase.io']],
          stack: 'custom · next.js · sanity',
        },
        {
          // check: passetto.com (11/23) is Webflow (B2B SaaS marketing measurement); confirm it's the Oratory build.
          id: 'passetto', title: 'Passetto', sub: 'Project lead + builder', year: 2026, start: '2026-04',
          what: 'marketing site', studio: 'oratory', type: 'brand + site sprint', status: 'live',
          site: ['passetto.com', 'https://www.passetto.com'],
          body: ['Marketing site.'],
          links: [['passetto.com', 'https://www.passetto.com']],
          stack: 'webflow',
        },
        {
          // check: neuron7.ai (11/23) is Webflow; confirm it's the Oratory build.
          id: 'neuron7', title: 'Neuron7', sub: 'Project lead', year: 2026, start: '2026-03',
          what: 'marketing site', studio: 'oratory', type: 'brand + site sprint', status: 'live',
          site: ['neuron7.ai', 'https://www.neuron7.ai'],
          body: ['Marketing site.'],
          links: [['neuron7.ai', 'https://www.neuron7.ai']],
          stack: 'webflow',
        },
        {
          // check: advancehq.com (11/23, Slack channel #advancehq-oratory-ext) is Framer; confirm it's the Oratory build.
          id: 'advance', title: 'Advance', sub: 'Project lead', year: 2026, start: '2026-03',
          what: 'marketing site', studio: 'oratory', type: 'brand + site sprint', status: 'live',
          site: ['advancehq.com', 'https://advancehq.com'],
          body: ['Marketing site.'],
          links: [['advancehq.com', 'https://advancehq.com']],
          stack: 'framer',
        },
        {
          // articlegalaxy.com (11/23): Next.js + Sanity on Vercel, same stack as the oratorydesign/article-galaxy-marketing-site repo.
          id: 'article-galaxy', title: 'Article Galaxy', sub: 'Project lead', year: 2026, start: '2026-03',
          what: 'marketing site', studio: 'oratory', type: 'brand + site sprint', status: 'live',
          site: ['articlegalaxy.com', 'https://www.articlegalaxy.com'],
          body: ['Marketing site.'],
          links: [['articlegalaxy.com', 'https://www.articlegalaxy.com']],
          stack: 'custom · next.js · sanity',
        },
        {
          // revvue.ai (11/23) is Framer; oratory-ops has a #switch-framer-revvue channel and ownership moved to the client in June.
          id: 'revvue', title: 'RevVue', sub: 'Project lead', year: 2026, start: '2026-03',
          what: 'marketing site', studio: 'oratory', type: 'brand + site sprint', status: 'live',
          site: ['revvue.ai', 'https://www.revvue.ai'],
          body: ['Marketing site.'],
          links: [['revvue.ai', 'https://www.revvue.ai']],
          stack: 'framer',
        },
        {
          // check: neurawork.ai (11/23, German AI consultancy) is Framer; confirm it's the Oratory build.
          id: 'neurawork', title: 'Neurawork', sub: 'Project lead + builder', year: 2026, start: '2026-03',
          what: 'marketing site', studio: 'oratory', type: 'brand + site sprint', status: 'live',
          site: ['neurawork.ai', 'https://neurawork.ai'],
          body: ['Marketing site.'],
          links: [['neurawork.ai', 'https://neurawork.ai']],
          stack: 'framer',
        },
        {
          // check: two Tenzos exist (tenzo.ai, AI recruiter, Next.js; gotenzo.com, restaurant analytics, Webflow); not sure which is the client. Stack + link left blank.
          id: 'tenzo', title: 'Tenzo', sub: 'Project lead', year: 2026, start: '2026-03',
          what: 'marketing site', studio: 'oratory', type: 'brand + site sprint', status: 'handed off',
          body: ['Marketing site.'],
          links: [],
        },
        // ---- how i ran projects (kind: internal) ----
        // 12/7 (Griffin): this group shows how the pm, client success, docs,
        // qa and handoff work went, with the studio dashboards kept below.
        // Facts match the resume (career/resume-pm.md); add nothing it doesn't say.
        {
          id: 'pm-practice', title: 'Project management', sub: 'Project lead', year: 2026, start: '2026-03', end: '2026-11', kind: 'internal',
          what: 'fixed sprints, up to 12 projects at a time', studio: 'moment', type: 'how i ran projects', status: 'every project', see: 'examples on request',
          body: [
            'Each project ran as a fixed sprint: scoping, kickoff, weekly check-ins, approval gates, launch and handoff. I ran up to 12 at a time.',
            'The team was a 5-person core plus a rotating bench of contract designers and developers, fully async across time zones. I turned each day\'s decisions into briefs anyone could pick up cold.',
          ],
          links: [],
        },
        {
          id: 'client-success', title: 'Client success', sub: 'Client contact', year: 2026, start: '2026-03', end: '2026-11', kind: 'internal',
          what: 'the client relationship, kickoff to handoff', studio: 'moment', type: 'how i ran projects', status: 'every project', see: 'examples on request',
          body: ['I owned the client relationship on my projects, working directly with founders, CEOs and marketing teams. When a project outgrew its scope, I worked out a new arrangement with the client.'],
          links: [],
        },
        {
          id: 'intake', title: 'Project docs', sub: 'Writer', year: 2026, start: '2026-03', end: '2026-11', kind: 'internal',
          what: 'intake, launch terms and daily briefs', studio: 'moment', type: 'how i ran projects', status: 'internal', see: 'examples on request',
          body: ['The client intake for [MOMENT] sprints, in a long contract-driven version and a short 17-question one, plus the launch doc that set out delivery terms, and the daily briefs that kept the team in step.'],
          links: [],
        },
        {
          id: 'qa', title: 'QA', sub: 'Reviewer', year: 2026, start: '2026-03', end: '2026-11', kind: 'internal',
          what: 'every build checked against the approved design', studio: 'moment', type: 'how i ran projects', status: 'every project', see: 'examples on request',
          body: ['Before launch, I checked every build against the approved Figma and the design-system rules.'],
          links: [],
        },
        {
          id: 'handoff-checklist', title: 'Handoff', sub: 'Project lead + writer', year: 2026, start: '2026-03', end: '2026-11', kind: 'internal',
          what: 'handoff calls, a checklist, clients set up to run their own site', studio: 'moment', type: 'how i ran projects', status: 'every project', see: 'examples on request',
          body: [
            'Every client was set up to own and run their site after handoff, including non-technical teams who edit with AI tools. Handoff calls walked them through it.',
            'The handoff checklist covered the steps before a site goes to the client: accounts, domains, secrets, what still runs on our side, and a check for what a repo transfer leaves connected.',
          ],
          links: [],
        },
        {
          id: 'oratory-ops', title: 'Studio ops system', sub: 'Developer', year: 2026, start: '2026-09', end: '2026-10', kind: 'internal',
          what: 'measures scope and timelines from repos + slack', studio: 'oratory', type: 'internal tool', status: 'internal (retired)',
          body: ['Measures each project\'s scope and timeline from its repo and Slack instead of asking people to update a tracker. Also held the client intake forms and launch docs.'],
          links: [],
          stack: 'Next.js, Vercel, Claude',
        },
        {
          id: 'pm-app', title: 'Studio PM app', sub: 'Designer & main developer', year: 2026, start: '2026-04', end: '2026-08', kind: 'internal',
          what: 'project dashboard that replaced notion', studio: 'oratory', type: 'internal tool', status: 'internal (retired)',
          body: ['A project dashboard for the studio to replace Notion: projects, timelines and client intake, wired into Slack with AI status rollups. Started with a teammate, then mostly mine.'],
          links: [],
          stack: 'Laravel, Inertia, React, Tailwind, Neon',
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      name: 'design & build',
      color: '#f2a0f2',
      items: [
        {
          // check: wescarroll.com isn't a signed engagement yet; this links the preview build.
          id: 'wescarroll', title: 'wescarroll.com', sub: 'WordPress to Astro migration', year: 2026, start: '2026-10', end: 'now',
          body: ['Migrating a tutoring and coaching site from WordPress to Astro, with Sanity for content. Every old page moves over and every URL keeps working. In progress.'],
          site: ['preview', 'https://wescarroll.vercel.app'],
          links: [['preview', 'https://wescarroll.vercel.app']],
          stack: 'Astro, Sanity, Vercel',
        },
        {
          // check: the workers.dev address may not be the final domain.
          id: 'michael-alan-scott', title: 'Michael Alan Scott', sub: 'Designer & developer', year: 2026, start: '2026-09', end: '2026-10',
          body: ['Site for a Nashville musician and touring guitarist. Early-web energy: raw HTML feel, 35mm film scans, one moving GIF.'],
          site: ['site', 'https://michael-alan-scott.griffinbennettduffey.workers.dev'],
          links: [['site', 'https://michael-alan-scott.griffinbennettduffey.workers.dev']],
          stack: 'Astro, Cloudflare',
        },
        {
          // check: the Sheet puts Throw at the top of the Meridian list (2025).
          id: 'throw', title: 'Throw', sub: 'Project lead, designer, developer, via Meridian', year: 2025, years: '2025',
          body: ['A smaller site service that\'s accessible and custom. I had full rein from concept to publishing. Featured on One Page Love.'],
          site: ['throw-site.webflow.io', 'https://throw-site.webflow.io/'],
          links: [['throw-site.webflow.io', 'https://throw-site.webflow.io/'], ['one page love', 'https://onepagelove.com/throw']],
          stack: 'Webflow',
        },
        {
          // check: the Sheet lists Devinci House first under freelance (2025); the old CV draft said 2023.
          id: 'devinci', title: 'Devinci House', sub: 'Designer & developer', year: 2025, years: '2025',
          body: ['Contemporary art gallery in downtown Greenville. A fun landing page with Windows 98 icons and styles, and clean, minimal pages inside.'],
          site: ['devincihouse.com', 'https://www.devincihouse.com/'],
          links: [['devincihouse.com', 'https://www.devincihouse.com/']],
          stack: 'Figma, Webflow',
        },
        {
          id: 'griffinduffey', title: 'griffinduffey.com', sub: 'Designer & developer', year: 2024, years: '2024–now',
          body: ['My personal site and archive. Simple on purpose, always changing. This CV lives here.'],
          site: ['griffinduffey.com', 'https://griffinduffey.com'],
          links: [['griffinduffey.com', 'https://griffinduffey.com']],
          stack: 'Plain HTML, Cloudflare Pages',
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      name: 'tools',
      color: '#8fe3a8',
      items: [
        {
          id: 'sheaf', title: 'Sheaf', sub: 'Designer & builder', year: 2026, years: '2026',
          featured: true,
          body: [
            'A front end for AI coding agents that runs on your own machine and works from a phone. In beta.',
          ],
          site: ['sheaf.to', 'https://sheaf.to'],
          links: [['sheaf.to', 'https://sheaf.to']],
          stack: 'Bun, TypeScript, SQLite, vanilla JS PWA',
        },
        {
          id: 'booth', title: 'Booth', sub: 'Personal tool', year: 2026, start: '2026-12', end: 'now',
          body: ['A phone remote for Ableton Live, so I can run a recording session from the other room: a mini arrangement view, punch-in over a section with pre-roll, arm and meter tracks, and a take log to rate each take.'],
          links: [],
          stack: 'Bun, TypeScript, OSC, vanilla JS',
        },
        {
          id: 'money-mode', title: 'Money Mode', sub: 'Personal tool', year: 2026, start: '2026-09', end: 'now',
          body: ['A budgeting app built around how I actually spend, with every account linked.'],
          links: [],
          stack: 'Next.js, Neon, Vercel',
        },
        {
          id: 'muscle-mode', title: 'Muscle Mode', sub: 'Personal tool', year: 2026, start: '2026-09', end: '2026-10',
          body: ['Lift logging with automatic progression. Feeds my training dashboard.'],
          links: [],
          stack: 'Next.js, Vercel',
        },
        {
          id: 'training', title: 'Training dashboard', sub: 'Personal tool', year: 2026, years: '2026',
          body: ['Pulls my Garmin data into one page about consistency and recovery.'],
          links: [],
          stack: 'Python, SQLite',
        },
        {
          id: 'hermit-mode', title: 'Hermit Mode', sub: 'Personal tool', year: 2026, start: '2026-08',
          body: ['An Instagram replacement: post and reply without the app, but never cold-start a conversation.'],
          links: [],
          stack: 'Next.js, Neon, Vercel',
        },
        {
          id: 'marker-split', title: 'Ableton marker split', sub: 'Script', year: 2026, years: '2026',
          body: ['Cuts one long live-set render into per-song files using the locators in the Live set.'],
          links: [],
          stack: 'Python, ffmpeg',
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      name: 'votive',
      color: '#ff9e8f',
      items: [
        {
          id: 'votive-back-office', title: 'Votive back office', sub: 'Builder', year: 2025, years: '2025–now',
          body: ['The books, wholesale orders, payroll and shipping, run from a rules-driven ledger and a small command-line tool, with Stripe, Gusto and Shippo wired in.'],
          links: [],
          stack: 'Python, Stripe, Gusto, Shippo, Google Sheets',
        },
        {
          id: 'kombucha-12oz', title: '12oz kombucha', sub: 'Product designer', year: 2026, years: '2026',
          body: ['Label approved by the SC Department of Agriculture. Awaiting bottles.'],
          links: [],
        },
        {
          id: 'votive-merch', title: 'Hats & hoodie', img: '/assets/visuals/votive/hat-spin.webp', sub: 'Product designer', year: 2024, years: '2024–2025',
          body: ['Embroidered patches on 6-panel hats (v2 and camo) and a black hoodie. Camo hat and hoodie sold out.'],
          links: [],
        },
        {
          id: 'kombucha-750', title: '750ml kombucha', img: '/assets/visuals/votive/label-white-peony.webp', sub: 'Product designer', year: 2024, years: '2024',
          body: ['NA wine-style single-origin tea kombucha with rotating teas. Front and back labels. Online, on draft around Greenville and at Swamp Rabbit Cafe.'],
          links: [],
        },
        {
          id: 'votive-chai', title: 'Chai concentrate', sub: 'Product designer', year: 2024, years: '2024',
          img: '/assets/visuals/votive/jug-spin.webp',
          body: ['Recipe, label and a 3D scan of the jug. Served at 15 cafes across the southeast. All labels designed within SC Department of Agriculture requirements.'],
          links: [],
        },
        {
          id: 'votive-site', title: 'drinkvotive.com', img: '/assets/visuals/votive/nav-logo.webp', sub: 'Designer & developer', year: 2024, years: '2024',
          body: ['Where my web work started. I didn\'t want a templated site, so I learned to make my own. Brutalist and functional: GIFs of 3D product scans, marquees, bold color.'],
          site: ['drinkvotive.com', 'https://www.drinkvotive.com/'],
          links: [['drinkvotive.com', 'https://www.drinkvotive.com/']],
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      name: 'earlier web work',
      color: '#e8b8e8',
      items: [
        {
          id: 'tabbi', title: 'Tabbi', sub: 'Co-developer, via Meridian', year: 2025, years: '2025',
          body: ['Site for a nightlife app.'],
          site: ['tabbi.app', 'https://www.tabbi.app/'],
          links: [['tabbi.app', 'https://www.tabbi.app/']],
          stack: 'Webflow',
        },
        {
          id: 'aaa-storage', title: 'AAA Storage', sub: 'Co-developer, via Meridian', year: 2025, years: '2025',
          body: ['Site for a self-storage investment firm.'],
          site: ['aaastorageinvestments.com', 'https://www.aaastorageinvestments.com/'],
          links: [['aaastorageinvestments.com', 'https://www.aaastorageinvestments.com/']],
          stack: 'Webflow',
        },
        {
          id: 'sam-acho', title: 'Sam Acho', sub: 'Co-developer, via Meridian', year: 2025, years: '2025',
          body: ['Site for a speaker, ESPN analyst, author and former NFL player.'],
          site: ['samacho.com', 'https://www.samacho.com/'],
          links: [['samacho.com', 'https://www.samacho.com/']],
          stack: 'Webflow',
        },
        {
          id: 'berry', title: 'Berry Consultants', sub: 'Co-developer, via Meridian', year: 2024, years: '2024',
          body: ['Site for a clinical trial design consultancy.'],
          site: ['berryconsultants.com', 'https://www.berryconsultants.com/'],
          links: [['berryconsultants.com', 'https://www.berryconsultants.com/']],
          stack: 'Webflow',
        },
        {
          id: 'pitchsafe', title: 'Pitchsafe', sub: 'Co-developer, via Meridian', year: 2024, years: '2024',
          body: ['Site for a pitcher training app.'],
          site: ['pitchsafe.co', 'https://pitchsafe.co/'],
          links: [['pitchsafe.co', 'https://pitchsafe.co/']],
          stack: 'Webflow',
        },
        {
          // check: Dripos isn't in the Sheet; year is from the old draft.
          id: 'dripos', title: 'Dripos', sub: 'Development support, via Kinetic Studio', year: 2022, years: '2022',
          body: ['Came in at the end to debug the site and handle last-minute client requests.'],
          site: ['dripos.com', 'https://www.dripos.com/'],
          links: [['dripos.com', 'https://www.dripos.com/']],
          stack: 'Webflow',
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      name: 'art & music',
      color: '#ffe94a',
      items: [
        {
          // check: years for music.
          id: 'music', title: 'Music', sub: 'Songs and live sets', year: 2026, years: 'ongoing',
          body: ['I write, play and record music, including long live sets.'],
          links: [],
          stack: 'Ableton Live',
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      name: 'research & writing',
      color: '#ffb27a',
      items: [
        {
          id: 'thesis', title: 'Memory, Texts, and Change: A Deuteronomistic Tradition', sub: 'Thesis, religious studies, Clemson', year: 2020, years: '2020',
          body: ['How memory becomes text and practice. Advised by Dr. Benjamin L. White and Dr. John T. Thames.'],
          links: [],
        },
        {
          id: 'paper', title: 'Memory, Space, and Textualization in the Priestly Writings', sub: 'Presented paper', year: 2019, years: '2019',
          body: ['Presented at the Psalms, Rituals, & Ancient Israelite Religion conference at Clemson University.'],
          links: [],
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      name: 'teaching & community',
      color: '#7fded3',
      items: [
        {
          id: 'reading-group', title: 'Reading group', sub: 'Member', year: 2020, years: '2020–now', // check: start month (Griffin: 'started in 2020 i believe')
          body: ["i've been a long time member of a private philosophy reading group, where we've delved into various traditions and excursuses of thought. we've hosted todd mcgowan, paul north, todd may, and have members like me who are ex-academic wannabes and some who've found their way into and through the current academic hellscape. it's played a major role in my thinking life."],
          links: [],
          // From Griffin's Goodreads export (11/23); Griffin confirmed which were group reads.
          books: [
            { t: "Ethics of Liberation", a: "Enrique Dussel", d: '2026-08' },
            { t: "What Is Philosophy?", a: "Gilles Deleuze", d: '2026-06' },
            { t: "Infinitely Demanding", a: "Simon Critchley", d: '2026-05' },
            { t: "The Yield: Kafka's Atheological Reformation", a: "Paul North", d: '2026-04' },
            { t: "Inner Experience", a: "Georges Bataille", d: '2025-05' },
            { t: "The Gift of Death", a: "Jacques Derrida", d: '2025-02' },
            { t: "Toward the Critique of Violence", a: "Walter Benjamin", d: '2025-01' },
            { t: "Weird John Brown", a: "Ted Smith", d: '2025-01' },
            { t: "A Thousand Plateaus", a: "Gilles Deleuze", d: '2024-11' },
            { t: "Gender Trouble", a: "Judith Butler", d: '2024-08' },
            { t: "Bizarre-Privileged Items in the Universe", a: "Paul North", d: '2024-06' },
            { t: "Philosophical Investigations", a: "Ludwig Wittgenstein", d: '2024-06' },
            { t: "Tractatus Logico-Philosophicus", a: "Ludwig Wittgenstein", d: '2024-04' },
            { t: "Critique of Pure Reason", a: "Immanuel Kant", d: '2024-04' },
            { t: "On Suicide Bombing", a: "Talal Asad", d: '2023-10' },
            { t: "Discipline and Punish", a: "Michel Foucault", d: '2023-08' }, // a reread, with the group
            { t: "Anti-Oedipus: Capitalism and Schizophrenia", a: "Gilles Deleuze", d: '2023-07' },
            { t: "Beyond the Pleasure Principle", a: "Sigmund Freud", d: '2023-06' },
            { t: "The Arabic Freud", a: "Omnia El Shakry", d: '2023-05' },
            { t: "Why Psychoanalysis: Three Interventions", a: "Alenka Zupančič", d: '2023-05' },
            { t: "The Interpretation of Dreams", a: "Sigmund Freud", d: '2023-05' },
            { t: "Twenty Theses on Politics", a: "Enrique Dussel", d: '2023-04' },
            { t: "Three Essays on the Theory of Sexuality", a: "Sigmund Freud", d: '2023-04' },
            { t: "Marx, Capital and the Madness of Economic Reason", a: "David Harvey", d: '2023-03' },
            { t: "Kant's Philosophical Revolution", a: "Yirmiyahu Yovel", d: '2023-02' },
            { t: "Kant’s Critical Philosophy", a: "Gilles Deleuze", d: '2023-02' },
            { t: "Elite Capture", a: "Olúfẹ́mi O. Táíwò", d: '2023-02' },
            { t: "The Sublime Object of Ideology", a: "Slavoj Žižek", d: '2023-02' },
            { t: "The Lacanian Subject", a: "Bruce Fink", d: '2022-11' },
            { t: "The Origin of Capitalism: A Longer View", a: "Ellen Meiksins Wood", d: '2022-11' },
            { t: "A Clinical Introduction to Lacanian Psychoanalysis", a: "Bruce Fink", d: '2022-09' },
            { t: "The State and Revolution", a: "Vladimir Lenin", d: '2021-03' },
            { t: "Reform or Revolution", a: "Rosa Luxemburg", d: '2021-03' },
            { t: "The Jakarta Method", a: "Vincent Bevins", d: '2021-01' },
          ],
        },
        {
          id: 'logic-ta', title: 'Intro to Logic', sub: 'Teaching assistant, Philosophy 1030, Clemson', year: 2020, start: '2020-01', end: '2020-05',
          body: ['Assisted Dr. Kelly Smith: office hours, content prep and private tutoring, with an emphasis on symbolic logic, analytical writing and critical thinking.'],
          links: [],
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      name: 'education',
      color: '#c9c9c9',
      items: [
        {
          id: 'clemson', title: 'Clemson University', sub: 'BA religious studies, BA philosophy, summa cum laude', year: 2016, years: '2016–2020',
          body: ['Summa cum laude. McCullough Award for Excellent Combined Study in Philosophy and Religion (2020).'],
          links: [],
        },
        {
          // check: the old draft said 2022; the Sheet says 2025.
          id: 'webflow', title: 'Webflow certified', sub: 'Webflow practitioner certification', year: 2025, years: '2025',
          body: ['Certified Webflow practitioner.'],
          links: [['credential', 'https://www.credential.net/82d96f1b-b77f-4222-82e8-da5347f9ae4f#acc.G0dMZnvF']],
        },
        {
          id: 'sql', title: 'SQL Fundamentals', sub: 'DataCamp', year: 2024, years: '2024',
          body: ['SQL fundamentals track.'],
          links: [],
        },
      ],
    },
  ],
};
