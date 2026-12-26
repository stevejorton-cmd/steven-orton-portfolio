const projects = [
  {
    id: 'field-crew',
    name: 'Detasseling App / Dashboard',
    shortName: 'Detasseling',
    category: 'business',
    type: 'App & dashboard',
    status: 'Live application',
    audience: 'Crew leaders & office staff',
    summary: 'Field assignments, attendance, pay, and communication for crews and the office.',
    intro: 'A desktop- and phone-friendly app that brings field assignments, attendance, pay workflows, and communication together for crews and the office.',
    image: 'field-crew-opening-poster.webp',
    cropCenter: true,
    video: 'field-crew-opening.mp4',
    caption: '23-second opening overview · Sample data, not real pay or tracking.',
    problem: 'A detasseling crew has work happening across fields, phones, and the office. As a crew leader myself, I understood how much depends on getting the details recorded clearly.',
    build: 'I built a desktop- and phone-friendly app around the needs of crew leaders and office staff: field assignments, attendance, pay workflows, and communication, all in one place.',
    result: 'Crews can record work and coordinate from a phone, while office staff can manage the same connected information on a desktop. The opening video introduces the app and the everyday problems it brings together.',
    role: 'Concept, product direction, AI-assisted development, testing, and iteration, informed by my own crew-leading experience.',
    url: 'https://sloup-thorell-app.vercel.app/about',
    linkLabel: 'Open live app',
    note: 'The application has sign-in and role-based access. This portfolio shows a sample-data demonstration; no private crew records are included.'
  },
  {
    id: 'hustlebuilder',
    name: 'HustleBuilder',
    shortName: 'HustleBuilder',
    category: 'business',
    type: 'Family business tool',
    status: 'Live website',
    audience: 'Young entrepreneurs & parents',
    summary: 'Business ideas, seasonal photo flyers, templates, billing setup, and parent-managed bookings for a kid’s first business.',
    intro: 'HustleBuilder helps kids turn an idea into a first business, with models, templates, seasonal photo flyers, inspiration, and billing setup—plus websites, parent-managed bookings, and transparent family pricing.',
    image: 'hustle-prep.webp',
    cropCenter: true,
    caption: 'Original artwork from the current HustleBuilder website.',
    problem: 'Starting a neighborhood business involves more than choosing a name. A family needs a way to explain the service, share it, and manage the requests that come back.',
    build: 'I developed a starting point for young entrepreneurs: business ideas and models, ready-made templates, website and seasonal photo flyer creation, one-time/one-job booking flows, parent-own-phone management, and billing setup. I kept parents involved and refined multi-kid navigation, clear plan pricing, quotes, cancellations, and communication.',
    result: 'Kids and their parents have a practical framework for taking the next step from an idea to a neighborhood business, with connected tools for presenting and managing the work.',
    role: 'Product concept, family workflow design, AI-assisted development, visual direction, testing, and ongoing iteration.',
    url: 'https://hustlebuilder.org',
    linkLabel: 'Visit HustleBuilder',
    note: 'The public website explains the current features and plans. Account and parent verification steps apply to family workflows.'
  },
  {
    id: 'freeprimarysources',
    name: 'FreePrimarySources',
    shortName: 'Primary Sources',
    category: 'learning',
    type: 'Teaching library',
    status: 'Live teaching resource',
    audience: 'Teachers & students',
    summary: 'Primary sources, ready-to-teach material, and playable learning.',
    intro: 'A free history-teaching resource built from the perspective of someone who actually has to make tomorrow’s lesson work.',
    image: 'freeprimarysources-homepage.png',
    fullImage: true,
    caption: 'The FreePrimarySources homepage, from Steven’s screenshot.',
    secondaryImage: 'us-history-student-hub.png',
    secondaryCaption: 'Companion U.S. History Student Support Hub, created alongside the teaching library.',
    problem: 'Teachers need more than a link to a historical document. They need a clear route from a source to something students can investigate, discuss, and understand.',
    build: 'I brought together source collections, classroom-ready materials, lesson resources, and interactive experiences. I also built a companion student hub and keep creating new classroom experiences.',
    result: 'Teachers can find teaching material and source-based experiences in one ecosystem. My own students use the interactives as part of learning classroom material.',
    role: 'Teaching perspective, content and experience direction, AI-assisted website development, classroom use, testing, and iteration.',
    url: 'https://freeprimarysources.com',
    linkLabel: 'Visit FreePrimarySources',
    examples: [
      ['Equilibrium', 'https://freeprimarysources.com/interactives/equilibrium/'],
      ['Atlas Quest', 'https://freeprimarysources.com/interactives/atlas-quest/'],
      ['Lewis & Clark', 'https://freeprimarysources.com/interactives/lewis-and-clark/']
    ],
    note: 'Explore the main teaching library or try one of the classroom interactives linked above.'
  },
  {
    id: 'adventure-golf',
    name: 'Adventure Golf',
    shortName: 'Adventure Golf',
    category: 'business',
    type: 'Website & app demo',
    status: 'Demonstration build',
    audience: 'Guests & business owners',
    summary: 'A guest website, phone scorecard, and owner dashboard for a local small business.',
    intro: 'A connected guest website, phone scorecard, and owner review dashboard for a local small business.',
    image: 'adventure-golf-center-owner-review.png',
    caption: 'Actual Adventure Golf demonstration website. Online payments are disabled in this preview.',
    problem: 'A guest wants to plan a visit and enjoy the round. An owner needs useful information and a manageable set of tools. Those needs belong in the same product conversation.',
    build: 'I built a guest-facing website and connected phone scorecard experience, alongside an owner review dashboard. The work explores a more complete digital experience around the visit.',
    result: 'Visitors can explore the demonstration website and scorecard, while the review area shows the owner-side concept. It is a working showcase of the proposed experience.',
    role: 'Experience concept, website and app direction, AI-assisted development, visual design direction, and testing.',
    url: 'https://adventure-golf-center-owner-review.familiarpetunia2.chatgpt.site/',
    linkLabel: 'Open website demo',
    examples: [
      ['Phone scorecard', 'https://adventure-golf-phone-scorecard.familiarpetunia2.chatgpt.site/']
    ],
    note: 'This is an independent demonstration and owner review build. It is not presented as a commissioned client engagement or proof of customer adoption.'
  },
  {
    id: 'piano-studio',
    name: 'Piano Studio',
    shortName: 'Piano Studio',
    category: 'business',
    type: 'Studio hub prototype',
    status: 'Working prototype',
    audience: 'Studio teacher & families',
    summary: 'Rearrange lessons, organize music, review technique videos, and prepare recital handouts.',
    intro: 'Piano Studio tackles the scheduling headache with an AI-developed framework for rearranging lessons, organizing music, commenting on technique videos, and generating recital handouts.',
    image: 'piano-studio-private-hub.png',
    caption: 'Actual prototype teacher overview with sample studio content.',
    problem: 'Scheduling can be one of a music teacher’s biggest administrative headaches. Lesson changes need to work for the teacher and the family, alongside music resources, technique feedback, and recital preparation.',
    build: 'I created a studio framework with lesson-change requests and teacher approval, a place to organize music, comments on technique videos, and recital-handout generation.',
    result: 'The prototype connects scheduling and teaching resources in one studio workflow, keeping the teacher in control of changes and helping families prepare between lessons.',
    role: 'Product concept, workflow and interface direction, AI-assisted development, media integration, and testing.',
    url: 'https://piano-studio-private-hub.familiarpetunia2.chatgpt.site/',
    linkLabel: 'Open studio prototype',
    note: 'A working prototype with sample content. It is not presented as a deployed commercial studio system or a paid client engagement.'
  },
  {
    id: 'equilibrium',
    name: 'Equilibrium',
    shortName: 'Equilibrium',
    category: 'learning',
    type: 'Civics interactive',
    status: 'Classroom experience',
    audience: 'History & civics students',
    summary: 'Keep the nation in balance through the Founders’ system of checks and balances.',
    intro: 'Students learn to keep the nation in balance and explore the brilliance of the Founders’ system of checks and balances.',
    image: 'equilibrium-thumb.webp',
    cropCenter: true,
    caption: 'Original Equilibrium project artwork.',
    problem: 'The relationship between branches of government can feel like a diagram students memorize instead of a system they understand.',
    build: 'I created an interactive experience to make the balance of power something students can explore as part of a civics lesson.',
    result: 'Students have a hands-on way to work with classroom material rather than only reading about it.',
    role: 'Learning design, concept, AI-assisted development, and classroom use.',
    url: 'https://freeprimarysources.com/interactives/equilibrium/',
    linkLabel: 'Try Equilibrium'
  },
  {
    id: 'atlas-quest',
    name: 'Atlas Quest',
    shortName: 'Atlas Quest',
    category: 'learning',
    type: 'Geography interactive',
    status: 'Classroom experience',
    audience: 'Geography students',
    summary: 'Learn the countries of the world in an approachable challenge.',
    intro: 'Students challenge themselves to learn the countries of the world in an approachable, easy-to-use format.',
    image: 'atlas-quest-thumb.webp',
    caption: 'Actual Atlas Quest map interface.',
    problem: 'Geography needs practice, but practice does not have to be a static worksheet.',
    build: 'I built an interactive geography experience within the FreePrimarySources collection.',
    result: 'Students can engage with geography through an experience they actively use.',
    role: 'Learning design, product direction, AI-assisted development, and classroom use.',
    url: 'https://freeprimarysources.com/interactives/atlas-quest/',
    linkLabel: 'Try Atlas Quest'
  },
  {
    id: 'lewis-clark',
    name: 'Lewis & Clark: Corps of Discovery',
    shortName: 'Lewis & Clark',
    category: 'learning',
    type: 'History adventure',
    status: 'Classroom experience',
    audience: 'History students',
    summary: 'Tall-tale fun meets real history on the trail with Lewis and Clark.',
    intro: 'A mix of tall-tale fun and real history on the trail with Lewis and Clark.',
    image: 'lewis-and-clark-thumb.webp',
    cropCenter: true,
    caption: 'Original Corps of Discovery title screen.',
    problem: 'Students can know the name of an expedition without feeling the choices and uncertainty involved in traveling through unfamiliar territory.',
    build: 'I developed an exploration adventure around the journey, refining movement, progression, and the experience of discovering the next place.',
    result: 'A historical topic becomes something students can explore through interactive discovery.',
    role: 'Learning concept, story and visual direction, AI-assisted development, and playtesting.',
    url: 'https://freeprimarysources.com/interactives/lewis-and-clark/',
    linkLabel: 'Try Lewis & Clark'
  },
  {
    id: 'hall-pass',
    name: 'Hall Pass',
    shortName: 'Hall Pass',
    category: 'learning',
    type: 'Classroom escape adventure',
    status: 'Interactive project',
    audience: 'Students',
    summary: 'Escape school by shouting brainrot at teachers—with classroom review built in.',
    intro: 'A student’s mission: escape the school by shouting brainrot at the teachers—with classroom review questions built in.',
    problem: 'Classroom review works better when students want to keep participating. This project wraps review practice in a playful school-escape mission.',
    build: 'I built a school-escape adventure in which players shout brainrot at the teachers, with classroom review questions embedded in the experience. I refined movement, character animation, and modern and retro visual styles through playtesting.',
    result: 'Students can play through an escape mission while encountering classroom review questions along the way.',
    role: 'Creative direction, AI-assisted development, sprite feedback, and playtesting.',
    image: 'hall-pass-thumb.png',
    cropCenter: true,
    caption: 'Original Hall Pass game screenshot.',
    url: 'https://freeprimarysources.com/interactives/hall-pass/',
    linkLabel: 'Play Hall Pass',
    examples: [
      ['Pitch deck (Figma Slides)', 'https://www.figma.com/slides/XVuvEqrsz46kZ8OagWMnZs'],
      ['Source code (GitHub)', 'https://github.com/stevejorton-cmd/hall-pass']
    ]
  },
  {
    id: 'brackeroo',
    name: 'Brackeroo',
    shortName: 'Brackeroo',
    category: 'learning',
    type: 'Classroom tournament tool',
    status: 'Live website',
    audience: 'Teachers, clubs & leagues',
    summary: 'Build and present tournament brackets people can follow.',
    intro: 'A tournament tool with the classroom and large-screen experience in mind.',
    problem: 'A bracket can quickly become unreadable when there are many participants or it is projected for a class.',
    build: 'I developed and refined bracket creation, saving, teacher-friendly naming, and fit-to-screen presentation so a tournament is easier to run and follow.',
    result: 'An organizer can create a bracket and display its progress for participants.',
    role: 'Product direction, AI-assisted development, interface refinement, and testing.',
    url: 'https://brackeroo.vercel.app/',
    linkLabel: 'Try Brackeroo',
    image: 'brackeroo-poster.jpg',
    caption: 'Actual Brackeroo teacher-walkthrough interface.'
  },
  {
    id: 'survive-jamestown',
    name: 'Survive Jamestown',
    shortName: 'Jamestown',
    category: 'learning',
    type: 'History survival',
    status: 'Classroom project',
    audience: 'History students',
    summary: 'Historical survival becomes a series of choices.',
    intro: 'An interactive learning experience about the challenges of early Jamestown.',
    problem: 'Reading about a settlement’s challenges is different from having to make a choice under those conditions.',
    build: 'I built a survival-oriented classroom experience and refined its visual presentation around the historical setting.',
    result: 'Students can approach the topic through decisions, consequences, and a story they take part in.',
    role: 'Learning concept, story and visual direction, AI-assisted development, and classroom use.',
    image: 'survive-jamestown-thumb.webp',
    cropCenter: true,
    caption: 'Original Survive Jamestown title artwork.',
    url: 'https://freeprimarysources.com/interactives/survive-jamestown/',
    linkLabel: 'Play Survive Jamestown'
  },
  {
    id: 'canal-town',
    name: 'Canal Town: New Crossings',
    shortName: 'Canal Town',
    category: 'learning',
    type: 'History strategy',
    status: 'Interactive project',
    audience: 'History students',
    summary: 'Trade routes, canal towns, and the choices behind growth.',
    intro: 'A strategy experience set around canal trade and transportation in 1835.',
    image: 'canal-town-new-crossings.png',
    caption: 'Actual Canal Town opening screen.',
    problem: 'Transportation history becomes more meaningful when students see why a route, a connection, or a shipment matters.',
    build: 'I created a canal-trade experience with route choices, cargo, destination contracts, a rival shipping company, and a historical setting.',
    result: 'Students can explore the relationship between transportation, trade, and growing communities through decisions.',
    role: 'Learning concept, gameplay and story direction, AI-assisted development, and iteration.',
    url: 'https://freeprimarysources.com/interactives/canal-town/',
    linkLabel: 'Open Canal Town'
  },
  {
    id: 'inventors-workshop',
    name: 'The Inventor’s Workshop',
    shortName: 'Inventor’s Lab',
    category: 'learning',
    type: 'Engineering & history',
    status: 'Live interactive',
    audience: 'History students',
    summary: 'Explore Civil War-era inventions by building and testing.',
    intro: 'A story-led workshop experience connecting engineering choices with Civil War history.',
    image: 'stevens-inventors-workshop.png',
    caption: 'Actual workshop introduction featuring the project’s narrator character.',
    problem: 'A list of inventions does not explain how a technology works or why its design matters.',
    build: 'I developed a workshop concept around the telegraph, wagon bridge, train, balloon, and ironclad, using engineering interactions and a continuing story.',
    result: 'The project gives students an active way to investigate inventions and their historical setting.',
    role: 'Learning concept, engineering-interaction and story direction, AI-assisted development, and classroom testing.',
    url: 'https://freeprimarysources.com/interactives/inventors-workshop/',
    linkLabel: 'Open The Inventor’s Workshop',
    note: 'An evolving interactive experience; the showcase image documents the workshop introduction.'
  },
  {
    id: 'county-brink',
    name: 'County on the Brink',
    shortName: 'County Brink',
    category: 'learning',
    type: 'History simulation',
    status: 'Live interactive',
    audience: 'History students',
    summary: 'Manage a community through the Great Depression.',
    intro: 'A town-management simulation that turns historical conditions into choices with consequences.',
    image: 'county-on-the-brink.png',
    caption: 'Actual County on the Brink opening and challenge-selection screen.',
    problem: 'Economic history can feel distant until students have to consider what a decision means for a community.',
    build: 'I created a Depression-era town-management concept with difficulty choices, guided help, and a continuing community story.',
    result: 'Students can weigh decisions and explore how a town responds to changing conditions.',
    role: 'Learning design, simulation and story direction, AI-assisted development, and playtesting.',
    url: 'https://freeprimarysources.com/interactives/county-on-the-brink/',
    linkLabel: 'Open County on the Brink'
  },
  {
    id: 'frontier-town',
    name: 'Frontier Town Lab',
    shortName: 'Frontier Lab',
    category: 'learning',
    type: 'Town-building simulation',
    status: 'Live interactive',
    audience: 'History students',
    summary: 'Build a frontier community and watch its needs grow.',
    intro: 'A town-building experience connecting development, resources, and change over time.',
    image: 'frontier-crossroads-town-lab.png',
    caption: 'Actual Frontier Crossroads / Town Lab project introduction.',
    problem: 'A growing town is a system of connected needs, not just a set of buildings.',
    build: 'I developed town-building mechanics around unlocks, production chains, changing needs, and disruptions.',
    result: 'A classroom topic becomes a system students can investigate through choices and replay.',
    role: 'Learning concept, systems and visual direction, AI-assisted development, and iteration.',
    url: 'https://freeprimarysources.com/interactives/frontier-town-lab/',
    linkLabel: 'Open Frontier Town Lab'
  },
  {
    id: 'guardians',
    name: 'Guardians of the Great Tree',
    shortName: 'Guardians',
    category: 'worlds',
    type: 'Narrative RPG · ATB 2.0',
    status: 'Playable build',
    audience: 'Adventure & strategy players',
    summary: 'A story-led owl adventure rebuilt as a seamless Chrono Trigger–style ATB 2.0 RPG.',
    intro: 'An ambitious multi-chapter role-playing project combining illustrated worlds, character-driven story, exploration, and seamless on-map Active Time Battle (ATB 2.0) combat.',
    image: 'guardians-map.webp',
    cropCenter: true,
    caption: 'Original map artwork from the game project.',
    secondaryImage: 'guardians-canyon.webp',
    secondaryCaption: 'Original canyon encounter backdrop from the Chrono Trigger Edition build.',
    problem: 'A story-driven world needs its movement, characters, art, and progression to feel like one cohesive experience.',
    build: 'I’ve directed the story, visual development, exploration feel, and the Chrono Trigger Edition combat overhaul—featuring seamless on-map ATB gauges, WAIT/ACTIVE modes, a 3-owl Active Trio with 75% bench EXP, synchronized Dual/Triple/Quad Techs, boss telegraphs, Bubo’s Forge, Lv 7 promotions, Parliament Trials, a 3-stage Siege, and New Game+.',
    result: 'A playable Chrono Trigger Edition runs offline as a self-contained HTML file and builds for Cloudflare Pages, with automated unit and browser end-to-end tests.',
    role: 'Creative and product direction, AI-assisted code and art workflows, playtesting, and iterative feedback.',
    url: 'https://github.com/stevejorton-cmd/guardians-of-the-great-tree-ct',
    linkLabel: 'View source on GitHub',
    note: 'An independent creative development project shared as an open playable build and source repository rather than a commercially released game.'
  },
  {
    id: 'nebaa-refresh',
    name: 'NeBAA.org Refresh Preview',
    shortName: 'NeBAA Concept',
    category: 'business',
    type: 'Association website redesign',
    status: 'Interactive prototype',
    audience: 'Nebraska Business Aviation Association',
    summary: 'A 15-page visual and copy refresh preview—plus an aerospace Concept Edition—for NeBAA.org.',
    intro: 'An interactive multi-page redesign preview for the Nebraska Business Aviation Association, offering both a standard Wild Apricot-friendly refresh and a luxury aerospace Concept Edition.',
    image: 'nebaa-ultra-preview.webp',
    cropCenter: false,
    caption: 'Live Concept Edition (/ultra/) hero preview for NeBAA.org.',
    problem: 'Member associations often need to modernize clarity, event discovery, and visual polish across a dozen pages without losing familiar navigation or membership workflows.',
    build: 'I built a 15-page static refresh preview covering Home, About, Board, Committees, Events, Golf Tournament, Scholarships, Partners, Join, Donations, News, and more—plus the /ultra/ Concept Edition featuring a full-screen drop-screen menu, palette and copy switches, 8° diagonal transitions, and slide-over Director Dossiers.',
    result: 'Stakeholders can click through every page in the browser, compare executive and original copy live, and evaluate both the practical refresh and the bolder concept direction side by side.',
    role: 'Visual and copy direction, AI-assisted frontend development, interactive prototyping, and browser review.',
    url: 'https://stevejorton-cmd.github.io/nebaa-refresh-preview/ultra/',
    linkLabel: 'Open Concept Edition',
    examples: [
      ['Standard 15-page refresh', 'https://stevejorton-cmd.github.io/nebaa-refresh-preview/'],
      ['Source code (GitHub)', 'https://github.com/stevejorton-cmd/nebaa-refresh-preview']
    ],
    note: 'This is an independent cosmetic and copy refresh preview, not the official live NeBAA website.'
  },
  {
    id: 'stacksmiths',
    name: 'Stacksmiths: One Night in the Library',
    shortName: 'Stacksmiths',
    category: 'learning',
    type: 'Library-skills browser game',
    status: 'Local prototype',
    audience: 'Grades 5–8 · Chromebooks',
    summary: 'A no-login, offline library-skills story where every shelved book builds your automaton.',
    intro: 'A no-login, offline library-skills adventure for grades 5–8. Students sort, shelve, and look up books by call number—and every correct placement flies onto a workbench to build a book automaton that defends the stacks before sunrise.',
    image: 'stacksmiths-bot.webp',
    cropCenter: true,
    fitContain: true,
    caption: 'Original Stacksmith book-automaton illustration from the v2 build.',
    secondaryImage: 'stacksmiths-bench.webp',
    secondaryCaption: 'The late-night library workbench where shelved books assemble the automaton.',
    problem: 'Practicing Fiction alphabetical order, near-matches, catalog lookup, and Dewey decimals can feel dry when taught purely as worksheets.',
    build: 'I designed a split-screen Chromebook game with short rounds (3 to 7 books), 50 bot types, and 3,200 automatically tested fight builds—plus a printable Bot Card at sunrise. It runs with zero student accounts, zero typed student text, zero telemetry, and zero runtime network calls.',
    result: 'A complete v2 playable build stored locally as an offline prototype, with automated fight simulations confirming every build can win fairly.',
    role: 'Game and learning concept, AI-assisted development, art direction, and simulation-backed playtesting.',
    url: 'https://github.com/stevejorton-cmd/stacksmiths-last-librarian',
    linkLabel: 'View source on GitHub',
    note: 'Kept as a local, unpublished prototype—not deployed online—with progress stored only on the student’s browser.'
  }
];

const byId = Object.fromEntries(projects.map(p => [p.id, p]));

const categoryLabels = {
  business: 'Business & everyday',
  learning: 'Learning',
  worlds: 'Interactive worlds'
};

const viewOrder = [
  { key: 'overview', label: 'Overview', sub: 'Start & interactive deck' },
  { key: 'showcase', label: 'Showcase', sub: '6 featured builds up close' },
  { key: 'classroom', label: 'Classroom', sub: 'Stacksmiths, Guardians & 6 classroom tools' },
  { key: 'index', label: 'All 18', sub: 'Live contact sheet & clickable directory' },
  { key: 'about', label: 'About', sub: '16 years teaching & OpenWorks' }
];

const showcaseIds = [
  'field-crew',
  'hustlebuilder',
  'nebaa-refresh',
  'freeprimarysources',
  'adventure-golf',
  'piano-studio'
];

const audienceLenses = {
  all: {
    label: 'EVERYTHING',
    note: 'Five builds spanning operations, small business, aviation, and the classroom—click any stacked plate to pull it forward.',
    ids: ['field-crew', 'hustlebuilder', 'nebaa-refresh', 'freeprimarysources', 'stacksmiths']
  },
  openworks: {
    label: 'OPENWORKS & HIRING',
    note: 'Proof of both sides of the work: building software with AI for real operational needs and helping people understand it.',
    ids: ['field-crew', 'hustlebuilder', 'freeprimarysources', 'nebaa-refresh', 'piano-studio']
  },
  business: {
    label: 'LOCAL BUSINESSES',
    note: 'Practical apps, redesigns, and prototypes built for crews, associations, neighborhood services, and studio owners.',
    ids: ['field-crew', 'nebaa-refresh', 'adventure-golf', 'piano-studio', 'hustlebuilder']
  },
  schools: {
    label: 'SCHOOLS & FAMILIES',
    note: 'Weekly classroom interactives, primary-source libraries, and kid-friendly tools built from 16 years of teaching.',
    ids: ['freeprimarysources', 'hall-pass', 'stacksmiths', 'equilibrium', 'lewis-clark']
  }
};

const esc = value =>
  String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));

const pad2 = n => String(n).padStart(2, '0');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ==========================================================================
   View Router (Overview, Showcase, Classroom, All 18, About)
   ========================================================================== */

let currentView = 'overview';
const viewSections = [...document.querySelectorAll('.view[data-view]')];
const viewTriggers = [...document.querySelectorAll('[data-go-view]')];
const menuButton = document.querySelector('#menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');

function closeMobileNav() {
  if (!mobileNav || !menuButton) return;
  mobileNav.hidden = true;
  menuButton.setAttribute('aria-expanded', 'false');
}

function pauseStageVideo() {
  const vid = document.querySelector('#showcase-viewport video');
  if (vid && !vid.paused) vid.pause();
}

function goToView(viewKey, updateHash = true, subAnchorId = null) {
  const valid = viewOrder.find(v => v.key === viewKey);
  if (!valid) return;

  if (currentView !== viewKey) pauseStageVideo();
  currentView = viewKey;
  closeMobileNav();

  viewSections.forEach(sec => {
    sec.classList.toggle('is-active', sec.dataset.view === viewKey);
  });

  viewTriggers.forEach(btn => {
    const active = btn.dataset.goView === viewKey;
    if (btn.classList.contains('nav-tab') || btn.classList.contains('mobile-tab') || btn.closest('.mobile-nav-links')) {
      btn.classList.toggle('active', active);
    }
    if (btn.classList.contains('nav-tab') || btn.classList.contains('mobile-tab')) {
      if (active) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    }
  });

  if (updateHash && !location.hash.startsWith('#project/')) {
    const nextHash = `#${viewKey}`;
    if (location.hash !== nextHash) history.pushState(null, '', nextHash);
  }

  if (subAnchorId) {
    requestAnimationFrame(() => {
      const target = document.getElementById(subAnchorId);
      if (target) target.scrollIntoView({ behavior: 'instant', block: 'start' });
    });
  } else {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
}

viewTriggers.forEach(btn => {
  btn.addEventListener('click', () => goToView(btn.dataset.goView));
});

menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  mobileNav.hidden = open;
});

/* ==========================================================================
   VIEW 1 · KINETIC 5-PLATE ARTIFACT FAN DECK + 18-BUILD HORIZON RIBBON
   ========================================================================== */

const deckContainer = document.querySelector('#artifact-deck');
const deckDotsWrap = document.querySelector('#deck-dots');
const deckCounter = document.querySelector('#deck-counter');
const deckLensLabel = document.querySelector('#deck-lens-label');
const lensNote = document.querySelector('#lens-note');
const lensBtns = [...document.querySelectorAll('.lens-btn')];
const deckPrevBtn = document.querySelector('#deck-prev');
const deckNextBtn = document.querySelector('#deck-next');

let deckProjects = audienceLenses.all.ids.map(id => byId[id]).filter(Boolean);
let deckActiveIndex = 0;

function renderDeck() {
  if (!deckContainer) return;

  deckContainer.innerHTML = deckProjects
    .map((p, idx) => {
      const slot = (idx - deckActiveIndex + deckProjects.length) % deckProjects.length;
      const isGh = p.url && p.url.includes('github.com/');
      const liveText = isGh ? 'View on GitHub' : 'Open live';
      const primaryLabel = p.video ? 'Watch 23s film' : 'Case study';
      const primaryIcon = p.video
        ? '<path d="m7 4 9 6-9 6Z" fill="currentColor" stroke="none"/>'
        : '<path d="M4 10h12M11 5l5 5-5 5"/>';

      return `
        <article class="deck-plate" data-deck-idx="${idx}" data-slot="${slot}" aria-hidden="${slot !== 0}">
          <span class="plate-peek-tab" aria-hidden="true">${pad2(idx + 1)} · ${esc(p.shortName || p.name)}</span>
          <button class="plate-art-btn" type="button" data-project="${p.id}" data-crop="${p.cropCenter ? 'center' : 'top'}" data-fit="${p.fitContain ? 'contain' : 'cover'}" aria-label="Open ${esc(p.name)} case study" tabindex="${slot === 0 ? 0 : -1}">
            <img src="assets/${p.image}" alt="${esc(p.caption || p.name)}">
          </button>
          <div class="plate-body">
            <div>
              <div class="plate-head">
                <h2>${esc(p.name)}</h2>
                <span class="status-badge">${esc(p.status)}</span>
              </div>
              <p class="plate-summary">${esc(p.summary)}</p>
            </div>
            <div class="plate-actions">
              <button class="btn btn-primary" type="button" data-project="${p.id}" tabindex="${slot === 0 ? 0 : -1}">
                <span>${primaryLabel}</span>
                <svg viewBox="0 0 20 20" aria-hidden="true">${primaryIcon}</svg>
              </button>
              ${p.url ? `
                <a class="btn btn-outline" href="${esc(p.url)}" target="_blank" rel="noopener" tabindex="${slot === 0 ? 0 : -1}">
                  <span>${liveText}</span>
                  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 13L14 6M8 6h6v6"/></svg>
                </a>
              ` : ''}
            </div>
          </div>
        </article>`;
    })
    .join('');

  // Clicking any tucked card pulls it smoothly to the front
  deckContainer.querySelectorAll('.deck-plate').forEach(plate => {
    plate.addEventListener('click', e => {
      const idx = Number(plate.dataset.deckIdx);
      if (idx !== deckActiveIndex) {
        e.preventDefault();
        e.stopPropagation();
        setDeckActive(idx);
      }
    });
  });

  renderDeckDots();
  updateDeckCounter();
}

function renderDeckDots() {
  if (!deckDotsWrap) return;
  deckDotsWrap.innerHTML = deckProjects
    .map(
      (p, idx) => `
      <button class="deck-dot${idx === deckActiveIndex ? ' active' : ''}" type="button" role="tab" aria-selected="${idx === deckActiveIndex}" data-deck-dot="${idx}">
        ${pad2(idx + 1)} ${esc(p.shortName || p.name)}
      </button>`
    )
    .join('');

  deckDotsWrap.querySelectorAll('.deck-dot').forEach(btn => {
    btn.addEventListener('click', () => setDeckActive(Number(btn.dataset.deckDot)));
  });
}

function updateDeckCounter() {
  if (deckCounter) deckCounter.textContent = `${pad2(deckActiveIndex + 1)} / ${pad2(deckProjects.length)}`;
}

function setDeckActive(index) {
  deckActiveIndex = (index + deckProjects.length) % deckProjects.length;
  deckContainer?.querySelectorAll('.deck-plate').forEach(plate => {
    const idx = Number(plate.dataset.deckIdx);
    const slot = (idx - deckActiveIndex + deckProjects.length) % deckProjects.length;
    plate.dataset.slot = String(slot);
    plate.setAttribute('aria-hidden', String(slot !== 0));
    plate.querySelectorAll('a, button').forEach(el => {
      el.tabIndex = slot === 0 ? 0 : -1;
    });
  });
  deckDotsWrap?.querySelectorAll('.deck-dot').forEach((btn, idx) => {
    const active = idx === deckActiveIndex;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  updateDeckCounter();
}

function setAudienceLens(lensKey) {
  const lens = audienceLenses[lensKey];
  if (!lens) return;
  deckProjects = lens.ids.map(id => byId[id]).filter(Boolean);
  deckActiveIndex = 0;

  if (deckLensLabel) deckLensLabel.textContent = lens.label;
  if (lensNote) lensNote.textContent = lens.note;

  lensBtns.forEach(btn => {
    const active = btn.dataset.lens === lensKey;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  if (deckContainer && !prefersReducedMotion.matches) {
    deckContainer.classList.add('is-dealing');
    window.setTimeout(() => {
      renderDeck();
      requestAnimationFrame(() => deckContainer.classList.remove('is-dealing'));
    }, 150);
  } else {
    renderDeck();
  }
}

lensBtns.forEach(btn => btn.addEventListener('click', () => setAudienceLens(btn.dataset.lens)));
deckPrevBtn?.addEventListener('click', () => setDeckActive(deckActiveIndex - 1));
deckNextBtn?.addEventListener('click', () => setDeckActive(deckActiveIndex + 1));

renderDeck();

// Horizon 18-Build Quick-Launch Ribbon
const horizonTrack = document.querySelector('#horizon-track');
if (horizonTrack) {
  const chipsHtml = projects
    .map(
      (p, idx) => `
      <button class="horizon-chip" type="button" data-project="${p.id}">
        <em>${pad2(idx + 1)}</em>
        <span>${esc(p.name)}</span>
      </button>`
    )
    .join('');
  // Duplicate once for seamless loop when motion is enabled
  horizonTrack.innerHTML = prefersReducedMotion.matches ? chipsHtml : chipsHtml + chipsHtml;
}

/* ==========================================================================
   VIEW 2 · SHOWCASE (Vertical Spine Shelf + Full-Stage Cinema Preview)
   ========================================================================== */

const showcaseProjects = showcaseIds.map(id => byId[id]).filter(Boolean);
let showcaseIdx = 0;

const spineRail = document.querySelector('#spine-rail');
const showcaseBarLabel = document.querySelector('#showcase-bar-label');
const showcaseStatus = document.querySelector('#showcase-status');
const showcaseViewport = document.querySelector('#showcase-viewport');
const showcaseCaption = document.querySelector('#showcase-caption');
const showcaseDossierLink = document.querySelector('#showcase-dossier-link');
const showcaseKicker = document.querySelector('#showcase-kicker');
const showcaseTitle = document.querySelector('#showcase-title');
const showcaseLead = document.querySelector('#showcase-lead');
const showcaseDesc = document.querySelector('#showcase-desc');
const showcaseAudience = document.querySelector('#showcase-audience');
const showcaseRole = document.querySelector('#showcase-role');
const showcaseExtras = document.querySelector('#showcase-extras');
const showcaseLiveBtn = document.querySelector('#showcase-live-btn');
const showcaseLiveText = document.querySelector('#showcase-live-text');
const showcaseCaseBtn = document.querySelector('#showcase-case-btn');
const showcasePrevBtn = document.querySelector('#showcase-prev');
const showcaseNextBtn = document.querySelector('#showcase-next');

function renderSpineRail() {
  if (!spineRail) return;
  spineRail.innerHTML = showcaseProjects
    .map(
      (p, idx) => `
      <button class="spine-item${idx === showcaseIdx ? ' active' : ''}" type="button" role="tab" aria-selected="${idx === showcaseIdx}" data-spine-idx="${idx}">
        <img class="spine-thumb" src="assets/${p.image}" alt="" loading="lazy">
        <span class="spine-text">
          <span class="spine-num-row">
            <span>${pad2(idx + 1)}</span>
            <span>${esc(p.type)}</span>
          </span>
          <span class="spine-name">${esc(p.shortName || p.name)}</span>
        </span>
      </button>`
    )
    .join('');

  spineRail.querySelectorAll('.spine-item').forEach(btn => {
    btn.addEventListener('click', () => setShowcaseSlide(Number(btn.dataset.spineIdx)));
  });
}

function setShowcaseSlide(index) {
  pauseStageVideo();
  showcaseIdx = (index + showcaseProjects.length) % showcaseProjects.length;
  const p = showcaseProjects[showcaseIdx];
  if (!p) return;

  if (showcaseBarLabel) {
    showcaseBarLabel.textContent = p.video
      ? `${pad2(showcaseIdx + 1)} / ${pad2(showcaseProjects.length)} · CREW OPERATIONS · 0:23 CAPTIONED`
      : `${pad2(showcaseIdx + 1)} / ${pad2(showcaseProjects.length)} · ${p.type.toUpperCase()}`;
  }
  if (showcaseStatus) showcaseStatus.textContent = p.status;

  if (showcaseViewport) {
    if (p.video) {
      showcaseViewport.innerHTML = `
        <button class="cinema-poster-btn" id="inline-play-field-crew" type="button" data-crop="center" aria-label="Play 23-second detasseling app opening overview video">
          <img src="assets/${p.image}" width="1440" height="810" alt="${esc(p.caption)}">
          <span class="cinema-play-pill" aria-hidden="true">
            <svg viewBox="0 0 20 20"><path d="m6 4 10 6-10 6Z"/></svg>
            <span>Play 23s overview</span>
          </span>
        </button>`;
      document.querySelector('#inline-play-field-crew')?.addEventListener('click', () => {
        showcaseViewport.innerHTML = `
          <video class="cinema-inline-video" controls autoplay playsinline preload="metadata" poster="assets/${p.image}" aria-label="Detasseling app narrated opening overview">
            <source src="assets/${p.video}" type="video/mp4">
            <track kind="captions" src="assets/field-crew-opening.vtt" srclang="en" label="English" default>
            Your browser does not support this video. <a href="assets/${p.video}">Download the demonstration</a>.
          </video>`;
        showcaseViewport.querySelector('video')?.focus({ preventScroll: true });
      });
    } else {
      showcaseViewport.innerHTML = `
        <button class="cinema-poster-btn" type="button" data-project="${p.id}" data-crop="${p.cropCenter ? 'center' : 'top'}" aria-label="Open ${esc(p.name)} case study">
          <img src="assets/${p.image}" alt="${esc(p.caption || p.name)}">
        </button>`;
    }
  }

  if (showcaseCaption) showcaseCaption.textContent = p.caption || p.summary;
  if (showcaseDossierLink) showcaseDossierLink.dataset.project = p.id;
  if (showcaseKicker) showcaseKicker.textContent = `${categoryLabels[p.category].toUpperCase()} · ${p.type.toUpperCase()}`;
  if (showcaseTitle) showcaseTitle.textContent = p.name;
  if (showcaseLead) showcaseLead.textContent = p.intro;
  if (showcaseDesc) showcaseDesc.textContent = p.build;
  if (showcaseAudience) showcaseAudience.textContent = p.audience;
  if (showcaseRole) showcaseRole.textContent = p.role;

  if (showcaseExtras) {
    const extraLinks = [];
    if (p.fullImage) extraLinks.push(['Open full screenshot', `assets/${p.image}`]);
    if (p.examples) extraLinks.push(...p.examples);
    if (extraLinks.length) {
      showcaseExtras.hidden = false;
      showcaseExtras.innerHTML = extraLinks
        .map(([label, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ↗</a>`)
        .join('');
    } else {
      showcaseExtras.hidden = true;
      showcaseExtras.innerHTML = '';
    }
  }

  if (showcaseLiveBtn && p.url) {
    showcaseLiveBtn.href = p.url;
    if (showcaseLiveText) showcaseLiveText.textContent = p.linkLabel || 'Open live site';
  }
  if (showcaseCaseBtn) showcaseCaseBtn.dataset.project = p.id;

  spineRail?.querySelectorAll('.spine-item').forEach((btn, idx) => {
    const active = idx === showcaseIdx;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
}

showcasePrevBtn?.addEventListener('click', () => setShowcaseSlide(showcaseIdx - 1));
showcaseNextBtn?.addEventListener('click', () => setShowcaseSlide(showcaseIdx + 1));

renderSpineRail();
setShowcaseSlide(0);

/* ==========================================================================
   VIEW 3 · CLASSROOM & WORLDS (Dual-Plate Switcher + Sub-Filter)
   ========================================================================== */

const cwFilterBtns = [...document.querySelectorAll('[data-cw-filter]')];
const worldsDuo = document.querySelector('#worlds-duo');
const playWall = document.querySelector('#play-wall');

cwFilterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.cwFilter;
    cwFilterBtns.forEach(b => {
      const active = b.dataset.cwFilter === mode;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    if (worldsDuo) worldsDuo.hidden = mode === 'classroom';
    if (playWall) playWall.hidden = mode === 'worlds';
  });
});

document.querySelectorAll('.plate-toggle-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    e.stopPropagation();
    const target = btn.dataset.plateTarget;
    const img = document.querySelector(`#plate-img-${target}`);
    const wrap = document.querySelector(`[data-plate-card="${target}"]`);
    if (img) {
      img.src = btn.dataset.src;
      img.alt = btn.dataset.alt || '';
    }
    if (wrap) {
      wrap.classList.toggle('parchment-bg', btn.dataset.mode === 'parchment');
    }
    btn.closest('.plate-toggle')?.querySelectorAll('.plate-toggle-btn').forEach(b => {
      b.classList.toggle('active', b === btn);
    });
  });
});

/* ==========================================================================
   VIEW 4 · ALL 18 DIRECTORY (Two-Pane Sticky Live Contact Sheet + Visual Wall)
   ========================================================================== */

const archiveEl = document.querySelector('#archive');
const contactSheetLayout = document.querySelector('#contact-sheet-layout');
const filterBtns = [...document.querySelectorAll('.filter-btn')];
const searchInput = document.querySelector('#project-search');
const countLabel = document.querySelector('#collection-count');
const layoutBtns = [...document.querySelectorAll('.view-btn')];

const pedestalNum = document.querySelector('#pedestal-num');
const pedestalStatus = document.querySelector('#pedestal-status');
const pedestalFrame = document.querySelector('#pedestal-frame');
const pedestalImg = document.querySelector('#pedestal-img');
const pedestalMeta = document.querySelector('#pedestal-meta');
const pedestalTitle = document.querySelector('#pedestal-title');
const pedestalSummary = document.querySelector('#pedestal-summary');
const pedestalAudience = document.querySelector('#pedestal-audience');
const pedestalLiveBtn = document.querySelector('#pedestal-live-btn');
const pedestalLiveLabel = document.querySelector('#pedestal-live-label');
const pedestalCaseBtn = document.querySelector('#pedestal-case-btn');

let activeFilter = 'all';
let activeQuery = '';
let activeLayout = 'directory';
let activePedestalId = projects[0].id;

function updatePedestal(projectId) {
  const p = byId[projectId];
  if (!p) return;
  activePedestalId = projectId;
  const globalIdx = projects.findIndex(item => item.id === projectId) + 1;

  if (pedestalNum) pedestalNum.textContent = `${pad2(globalIdx)} / ${projects.length}`;
  if (pedestalStatus) pedestalStatus.textContent = p.status;
  if (pedestalFrame) {
    pedestalFrame.dataset.project = p.id;
    pedestalFrame.dataset.crop = p.cropCenter ? 'center' : 'top';
    pedestalFrame.dataset.fit = p.fitContain ? 'contain' : 'cover';
    pedestalFrame.setAttribute('aria-label', `Open ${p.name} case study`);
  }
  if (pedestalImg) {
    pedestalImg.src = `assets/${p.image}`;
    pedestalImg.alt = p.caption || p.name;
  }
  if (pedestalMeta) pedestalMeta.textContent = `${categoryLabels[p.category].toUpperCase()} · ${p.type.toUpperCase()}`;
  if (pedestalTitle) pedestalTitle.textContent = p.name;
  if (pedestalSummary) pedestalSummary.textContent = p.summary;
  if (pedestalAudience) pedestalAudience.textContent = `Designed for: ${p.audience}`;
  if (pedestalLiveBtn && p.url) {
    pedestalLiveBtn.href = p.url;
    const isGh = p.url.includes('github.com/');
    if (pedestalLiveLabel) pedestalLiveLabel.textContent = p.linkLabel || (isGh ? 'View on GitHub' : 'Open live site');
  }
  if (pedestalCaseBtn) pedestalCaseBtn.dataset.project = p.id;

  archiveEl?.querySelectorAll('.dir-row').forEach(row => {
    row.classList.toggle('is-selected', row.dataset.rowId === projectId);
  });
}

function getFilteredProjects() {
  const q = activeQuery.trim().toLowerCase();
  return projects.filter(p => {
    if (activeFilter !== 'all' && p.category !== activeFilter) return false;
    if (!q) return true;
    const haystack = [p.name, p.type, p.status, p.summary, p.audience, categoryLabels[p.category]].join(' ').toLowerCase();
    return haystack.includes(q);
  });
}

function renderArchive() {
  if (!archiveEl) return;
  const list = getFilteredProjects();
  if (countLabel) {
    countLabel.textContent = `${list.length} of ${projects.length} builds`;
  }

  contactSheetLayout?.classList.toggle('is-wall', activeLayout === 'wall');
  archiveEl.className = `archive ${activeLayout === 'wall' ? 'view-wall' : 'view-directory'}`;

  if (!list.length) {
    archiveEl.innerHTML = `<div class="empty-state">No builds match “${esc(activeQuery)}”. Clear the search to see all 18 projects.</div>`;
    return;
  }

  if (!list.some(p => p.id === activePedestalId)) {
    activePedestalId = list[0].id;
  }

  if (activeLayout === 'wall') {
    archiveEl.innerHTML = list
      .map(p => {
        const isGh = p.url && p.url.includes('github.com/');
        const pillText = isGh ? 'GitHub ↗' : 'Open ↗';
        return `
          <article class="grid-card">
            <button class="grid-art-btn${p.fitContain ? ' parchment' : ''}" type="button" data-project="${p.id}" aria-label="Open ${esc(p.name)} case study">
              <img src="assets/${p.image}" alt="${esc(p.caption || p.name)}" loading="lazy">
            </button>
            <div class="grid-body">
              <span class="world-kicker">${esc(p.type)}</span>
              <h3>${esc(p.name)}</h3>
              <p>${esc(p.summary)}</p>
              <div class="grid-actions">
                ${p.url ? `<a class="live-pill" href="${esc(p.url)}" target="_blank" rel="noopener">${pillText}</a>` : ''}
                <button class="card-details-link" type="button" data-project="${p.id}">Case study +</button>
              </div>
            </div>
          </article>`;
      })
      .join('');
    return;
  }

  archiveEl.innerHTML = list
    .map(p => {
      const num = pad2(projects.findIndex(item => item.id === p.id) + 1);
      const isGh = p.url && p.url.includes('github.com/');
      const pillText = isGh ? 'GitHub ↗' : 'Open ↗';
      const selected = p.id === activePedestalId ? ' is-selected' : '';
      return `
        <div class="dir-row${selected}" data-row-id="${p.id}">
          <span class="dir-num">${num}</span>
          <button class="dir-main" type="button" data-project="${p.id}" aria-label="Open ${esc(p.name)} case study">
            <img class="dir-thumb${p.fitContain ? ' parchment' : ''}" src="assets/${p.image}" alt="" loading="lazy">
            <span class="dir-text">
              <span class="dir-title-line">
                <span class="dir-title">${esc(p.name)}</span>
                <span class="dir-type">${esc(p.type)}</span>
              </span>
              <span class="dir-summary">${esc(p.summary)}</span>
            </span>
          </button>
          <div class="dir-actions">
            ${p.url ? `<a class="live-pill" href="${esc(p.url)}" target="_blank" rel="noopener" aria-label="${esc(p.linkLabel || p.name)}">${pillText}</a>` : ''}
            <button class="dir-plus" type="button" data-project="${p.id}" aria-label="Read ${esc(p.name)} case study">+</button>
          </div>
        </div>`;
    })
    .join('');

  archiveEl.querySelectorAll('.dir-row').forEach(row => {
    const id = row.dataset.rowId;
    row.addEventListener('mouseenter', () => updatePedestal(id));
    row.addEventListener('focusin', () => updatePedestal(id));
  });

  updatePedestal(activePedestalId);
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    activeFilter = btn.dataset.filter;
    filterBtns.forEach(b => {
      const active = b.dataset.filter === activeFilter;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    renderArchive();
  });
});

searchInput?.addEventListener('input', () => {
  activeQuery = searchInput.value;
  renderArchive();
});

layoutBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    activeLayout = btn.dataset.layout;
    layoutBtns.forEach(b => {
      const active = b.dataset.layout === activeLayout;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    renderArchive();
  });
});

renderArchive();

/* ==========================================================================
   SMOKED OBSIDIAN CASE-STUDY MODAL
   ========================================================================== */

const dialog = document.querySelector('#project-dialog');
const dialogContent = document.querySelector('#dialog-content');
const dialogPos = document.querySelector('#dialog-position');
const dialogPrev = document.querySelector('#dialog-prev');
const dialogNext = document.querySelector('#dialog-next');
const dialogClose = document.querySelector('#dialog-close');

let activeModalIdx = 0;
let lastFocusEl = null;

function projectMarkup(project) {
  const media = project.video
    ? `
      <figure class="dialog-media">
        <video controls playsinline preload="metadata" poster="assets/${project.image}" aria-label="${esc(project.name)} demonstration video">
          <source src="assets/${project.video}" type="video/mp4">
          <track kind="captions" src="assets/field-crew-opening.vtt" srclang="en" label="English" default>
          Your browser does not support this video. <a href="assets/${project.video}">Download the demonstration</a>.
        </video>
        <figcaption><span>${esc(project.caption || '')}</span></figcaption>
      </figure>`
    : `
      <figure class="dialog-media${project.fitContain ? ' fit-contain' : ''}">
        <img src="assets/${project.image}" alt="${esc(project.caption || project.name)}">
        <figcaption>
          <span>${esc(project.caption || '')}</span>
          ${project.fullImage ? `<a class="media-full-link" href="assets/${project.image}" target="_blank" rel="noopener">Open full screenshot ↗</a>` : ''}
        </figcaption>
      </figure>`;

  const secondary = project.secondaryImage
    ? `
      <figure class="dialog-secondary-plate">
        <img src="assets/${project.secondaryImage}" alt="${esc(project.secondaryCaption || '')}" loading="lazy">
        <figcaption><span>${esc(project.secondaryCaption || '')}</span></figcaption>
      </figure>`
    : '';

  const examples = project.examples && project.examples.length
    ? `
      <div class="case-example-links">
        <span class="case-example-label">Related links:</span>
        ${project.examples.map(([label, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ↗</a>`).join('')}
      </div>`
    : '';

  return `
    <div class="dialog-heading">
      <div>
        <p class="kicker"><strong>${esc(categoryLabels[project.category])}</strong> · ${esc(project.type)}</p>
        <h2 id="dialog-title">${esc(project.name)}</h2>
      </div>
      <span class="status-badge">${esc(project.status)}</span>
    </div>

    <p class="dialog-intro">${esc(project.intro)}</p>

    <dl class="dialog-specs">
      <div class="dialog-spec"><dt>Designed for</dt><dd>${esc(project.audience)}</dd></div>
      <div class="dialog-spec"><dt>Format</dt><dd>${esc(project.type)}</dd></div>
      <div class="dialog-spec"><dt>Current status</dt><dd>${esc(project.status)}</dd></div>
    </dl>

    ${media}

    <div class="case-text-grid">
      <div class="case-text">
        <h3>The real problem</h3>
        <p>${esc(project.problem)}</p>
      </div>
      <div class="case-text">
        <h3>What I built</h3>
        <p>${esc(project.build)}</p>
      </div>
    </div>

    <div class="case-result">
      <h3>What it unlocks</h3>
      <p>${esc(project.result)}</p>
    </div>

    <p class="case-role"><strong>My role:</strong> ${esc(project.role)}</p>

    ${secondary}
    ${examples}

    <div class="case-actions">
      ${project.url ? `
        <a class="btn btn-primary" href="${esc(project.url)}" target="_blank" rel="noopener">
          <span>${esc(project.linkLabel || 'Open live project')}</span>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 13L14 6M8 6h6v6"/></svg>
        </a>
      ` : ''}
      <button class="btn btn-outline" type="button" id="dialog-copy-project-link">Copy project link</button>
    </div>

    ${project.note ? `<p class="case-note">${esc(project.note)}</p>` : ''}
  `;
}

function openProject(projectId, updateHash = true) {
  const idx = projects.findIndex(p => p.id === projectId);
  if (idx === -1 || !dialog) return;

  pauseStageVideo();
  if (!dialog.open) lastFocusEl = document.activeElement;
  activeModalIdx = idx;
  const project = projects[idx];

  if (dialogPos) dialogPos.textContent = `${pad2(idx + 1)} / ${projects.length}`;
  if (dialogContent) dialogContent.innerHTML = projectMarkup(project);

  document.querySelector('#dialog-copy-project-link')?.addEventListener('click', async e => {
    const btn = e.currentTarget;
    const shareUrl = `${location.origin}${location.pathname}#project/${project.id}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      btn.textContent = 'Link copied ✓';
    } catch {
      btn.textContent = shareUrl;
    }
    window.setTimeout(() => { btn.textContent = 'Copy project link'; }, 2200);
  });

  if (!dialog.open) {
    dialog.showModal();
    document.body.classList.add('dialog-open');
  }
  dialog.scrollTop = 0;

  if (updateHash) {
    const hash = `#project/${project.id}`;
    if (location.hash !== hash) history.pushState(null, '', hash);
  }
}

function closeProjectDialog() {
  if (!dialog?.open) return;
  const vid = dialog.querySelector('video');
  if (vid && !vid.paused) vid.pause();
  dialog.close();
  document.body.classList.remove('dialog-open');
  if (location.hash.startsWith('#project/')) {
    history.replaceState(null, '', `#${currentView}`);
  }
  if (lastFocusEl && typeof lastFocusEl.focus === 'function') {
    lastFocusEl.focus({ preventScroll: true });
  }
}

dialogClose?.addEventListener('click', closeProjectDialog);
dialogPrev?.addEventListener('click', () => openProject(projects[(activeModalIdx - 1 + projects.length) % projects.length].id));
dialogNext?.addEventListener('click', () => openProject(projects[(activeModalIdx + 1) % projects.length].id));

dialog?.addEventListener('click', e => {
  if (e.target === dialog) closeProjectDialog();
});

dialog?.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  const vid = dialog.querySelector('video');
  if (vid && !vid.paused) vid.pause();
  if (location.hash.startsWith('#project/')) {
    history.replaceState(null, '', `#${currentView}`);
  }
});

// Delegated project case-study trigger across the entire page
document.addEventListener('click', e => {
  const trigger = e.target.closest('[data-project]');
  if (!trigger) return;
  if (e.target.closest('a[href]')) return;
  const id = trigger.dataset.project;
  if (id && byId[id]) {
    e.preventDefault();
    openProject(id);
  }
});

/* ==========================================================================
   ⌘K QUICK JUMP COMMAND PALETTE
   ========================================================================== */

const cmdDialog = document.querySelector('#cmd-dialog');
const cmdInput = document.querySelector('#cmd-input');
const cmdResults = document.querySelector('#cmd-results');
const cmdTrigger = document.querySelector('#cmd-trigger');
const mastheadJumpBtn = document.querySelector('#masthead-jump-btn');
const cmdCloseBtn = document.querySelector('#cmd-close');

let cmdItems = [];
let cmdActiveIdx = 0;

function renderCmdResults(query = '') {
  if (!cmdResults) return;
  const q = query.trim().toLowerCase();

  const matchedViews = viewOrder.filter(
    v => !q || v.label.toLowerCase().includes(q) || v.sub.toLowerCase().includes(q)
  );
  const matchedProjects = projects.filter(p => {
    if (!q) return true;
    const text = [p.name, p.type, p.status, p.summary, p.audience, categoryLabels[p.category]].join(' ').toLowerCase();
    return text.includes(q);
  });

  cmdItems = [
    ...matchedProjects.map(p => ({ kind: 'project', id: p.id, title: p.name, sub: p.summary, tag: p.type })),
    ...matchedViews.map(v => ({ kind: 'view', id: v.key, title: v.label, sub: v.sub, tag: 'Section' }))
  ];
  cmdActiveIdx = 0;

  if (!cmdItems.length) {
    cmdResults.innerHTML = `<div class="empty-state" style="border:0;padding:28px;">No matching builds or sections for “${esc(query)}”.</div>`;
    return;
  }

  let idx = 0;
  let html = '';

  if (matchedProjects.length) {
    html += `<div class="cmd-group-label">Builds (${matchedProjects.length})</div>`;
    html += matchedProjects
      .map(p => {
        const i = idx++;
        return `
          <button class="cmd-item${i === 0 ? ' is-active' : ''}" type="button" role="option" data-cmd-idx="${i}">
            <span class="cmd-item-left">
              <span>
                <span class="cmd-item-title">${esc(p.name)}</span>
                <span class="cmd-item-sub" style="display:block;">${esc(p.summary)}</span>
              </span>
            </span>
            <span class="cmd-item-tag">${esc(p.type)}</span>
          </button>`;
      })
      .join('');
  }

  if (matchedViews.length) {
    html += `<div class="cmd-group-label">Sections</div>`;
    html += matchedViews
      .map(v => {
        const i = idx++;
        return `
          <button class="cmd-item${i === 0 ? ' is-active' : ''}" type="button" role="option" data-cmd-idx="${i}">
            <span class="cmd-item-left">
              <span>
                <span class="cmd-item-title">${esc(v.label)}</span>
                <span class="cmd-item-sub" style="display:block;">${esc(v.sub)}</span>
              </span>
            </span>
            <span class="cmd-item-tag">Section</span>
          </button>`;
      })
      .join('');
  }

  cmdResults.innerHTML = html;
  cmdResults.querySelectorAll('.cmd-item').forEach(btn => {
    btn.addEventListener('click', () => executeCmdItem(Number(btn.dataset.cmdIdx)));
    btn.addEventListener('mouseenter', () => setCmdHighlight(Number(btn.dataset.cmdIdx)));
  });
}

function setCmdHighlight(index) {
  if (!cmdItems.length) return;
  cmdActiveIdx = (index + cmdItems.length) % cmdItems.length;
  cmdResults?.querySelectorAll('.cmd-item').forEach((el, idx) => {
    const active = idx === cmdActiveIdx;
    el.classList.toggle('is-active', active);
    if (active) el.scrollIntoView({ block: 'nearest' });
  });
}

function executeCmdItem(index) {
  const item = cmdItems[index];
  if (!item) return;
  closeCmdPalette();
  if (item.kind === 'view') goToView(item.id);
  else if (item.kind === 'project') openProject(item.id);
}

function openCmdPalette() {
  if (!cmdDialog) return;
  if (dialog?.open) closeProjectDialog();
  if (cmdInput) cmdInput.value = '';
  renderCmdResults('');
  if (!cmdDialog.open) {
    cmdDialog.showModal();
    document.body.classList.add('dialog-open');
  }
  requestAnimationFrame(() => cmdInput?.focus());
}

function closeCmdPalette() {
  if (!cmdDialog?.open) return;
  cmdDialog.close();
  document.body.classList.remove('dialog-open');
}

cmdTrigger?.addEventListener('click', openCmdPalette);
mastheadJumpBtn?.addEventListener('click', openCmdPalette);
cmdCloseBtn?.addEventListener('click', closeCmdPalette);
cmdDialog?.addEventListener('click', e => {
  if (e.target === cmdDialog) closeCmdPalette();
});
cmdDialog?.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
});
cmdInput?.addEventListener('input', () => renderCmdResults(cmdInput.value));
cmdInput?.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    setCmdHighlight(cmdActiveIdx + 1);
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    setCmdHighlight(cmdActiveIdx - 1);
  } else if (e.key === 'Enter') {
    e.preventDefault();
    executeCmdItem(cmdActiveIdx);
  }
});

/* ==========================================================================
   Copy Portfolio Link & Keyboard Shortcuts
   ========================================================================== */

const copyBtn = document.querySelector('#copy-link');
const copyStatus = document.querySelector('#copy-status');

copyBtn?.addEventListener('click', async () => {
  const shareUrl = `${location.origin}${location.pathname}`;
  try {
    await navigator.clipboard.writeText(shareUrl);
    if (copyStatus) copyStatus.textContent = 'Portfolio link copied to clipboard.';
  } catch {
    if (copyStatus) copyStatus.textContent = shareUrl;
  }
  window.setTimeout(() => {
    if (copyStatus) copyStatus.textContent = '';
  }, 3200);
});

document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (cmdDialog?.open) closeCmdPalette();
    else openCmdPalette();
    return;
  }

  const tag = document.activeElement?.tagName;
  const typing = tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement?.isContentEditable;

  if (e.key === '/' && !typing && !dialog?.open && !cmdDialog?.open) {
    e.preventDefault();
    openCmdPalette();
    return;
  }

  if (dialog?.open) {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      openProject(projects[(activeModalIdx - 1 + projects.length) % projects.length].id);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      openProject(projects[(activeModalIdx + 1) % projects.length].id);
    }
    return;
  }

  if (cmdDialog?.open || typing) return;

  if (currentView === 'overview' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
    setDeckActive(deckActiveIndex + (e.key === 'ArrowRight' ? 1 : -1));
  } else if (currentView === 'showcase' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
    setShowcaseSlide(showcaseIdx + (e.key === 'ArrowRight' ? 1 : -1));
  }
});

/* ==========================================================================
   URL Hash Sync (Supports All Clean Routes + Legacy Routes + #project/<id>)
   ========================================================================== */

function routeFromHash() {
  const hash = location.hash.replace(/^#/, '');

  if (hash.startsWith('project/')) {
    const id = hash.slice('project/'.length);
    if (byId[id]) {
      openProject(id, false);
      return;
    }
  } else if (dialog?.open) {
    closeProjectDialog();
  }

  const legacyMap = {
    '': ['overview', null],
    overview: ['overview', null],
    cover: ['overview', null],
    home: ['overview', null],
    showcase: ['showcase', null],
    work: ['showcase', null],
    featured: ['showcase', null],
    classroom: ['classroom', null],
    worlds: ['classroom', null],
    index: ['index', null],
    all: ['index', null],
    collection: ['index', null],
    about: ['about', null],
    story: ['about', null],
    openworks: ['about', 'openworks'],
    connect: ['about', 'connect']
  };

  const mapped = legacyMap[hash] || ['overview', null];
  goToView(mapped[0], false, mapped[1]);
}

window.addEventListener('hashchange', routeFromHash);
routeFromHash();
