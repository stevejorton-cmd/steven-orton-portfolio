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

const roomOrder = [
  { key: 'cover', num: '00', label: 'Cover' },
  { key: 'work', num: 'I', label: 'Flagship' },
  { key: 'classroom', num: 'II', label: 'Classroom' },
  { key: 'all', num: 'III', label: 'All 18' },
  { key: 'story', num: 'IV', label: 'Story' }
];

const flagshipIds = [
  'field-crew',
  'hustlebuilder',
  'nebaa-refresh',
  'freeprimarysources',
  'adventure-golf',
  'piano-studio'
];

const audienceLenses = {
  all: {
    label: 'CURATED REEL',
    note: 'Five builds that span operations, small business, aviation, and the classroom—each built around real workflows.',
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
const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

/* ==========================================================================
   5-Room Exhibition Router & Floating Dock Controller
   ========================================================================== */

let currentRoom = 'cover';
const roomSections = [...document.querySelectorAll('.room[data-room]')];
const roomTriggers = [...document.querySelectorAll('[data-go-room]')];
const dockPrev = document.querySelector('#dock-prev');
const dockNext = document.querySelector('#dock-next');
const dockMobileLabel = document.querySelector('#dock-mobile-indicator');

const menuButton = document.querySelector('#menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');

function closeMobileNav() {
  if (!mobileNav || !menuButton) return;
  mobileNav.hidden = true;
  menuButton.setAttribute('aria-expanded', 'false');
}

function pauseStageVideo() {
  const vid = document.querySelector('#flagship-viewport video');
  if (vid && !vid.paused) vid.pause();
}

function goToRoom(roomKey, updateHash = true, subAnchorId = null) {
  const valid = roomOrder.find(r => r.key === roomKey);
  if (!valid) return;

  if (currentRoom !== roomKey) {
    pauseStageVideo();
    hideHoverPreview();
  }

  currentRoom = roomKey;
  closeMobileNav();

  roomSections.forEach(sec => {
    const active = sec.dataset.room === roomKey;
    sec.classList.toggle('is-active', active);
  });

  roomTriggers.forEach(btn => {
    const active = btn.dataset.goRoom === roomKey;
    btn.classList.toggle('active', active);
    if (btn.classList.contains('nav-room-btn') || btn.classList.contains('dock-btn')) {
      if (active) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    }
  });

  const idx = roomOrder.findIndex(r => r.key === roomKey);
  if (dockMobileLabel && idx !== -1) {
    dockMobileLabel.innerHTML = `<strong>${valid.num}</strong> · ${esc(valid.label)} (${idx + 1}/${roomOrder.length})`;
  }

  if (updateHash && !location.hash.startsWith('#project/')) {
    const nextHash = `#${roomKey}`;
    if (location.hash !== nextHash) {
      history.pushState(null, '', nextHash);
    }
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

function stepRoom(delta) {
  const idx = roomOrder.findIndex(r => r.key === currentRoom);
  const next = roomOrder[(idx + delta + roomOrder.length) % roomOrder.length];
  goToRoom(next.key);
}

roomTriggers.forEach(btn => {
  btn.addEventListener('click', () => goToRoom(btn.dataset.goRoom));
});

dockPrev?.addEventListener('click', () => stepRoom(-1));
dockNext?.addEventListener('click', () => stepRoom(1));

/* ==========================================================================
   ROOM 00: Audience Lens & Cover Living Reel
   ========================================================================== */

const heroReel = document.querySelector('#hero-reel');
const reelLensLabel = document.querySelector('#reel-lens-label');
const lensNote = document.querySelector('#lens-note');
const lensBtns = [...document.querySelectorAll('.lens-btn')];
const stageViewport = document.querySelector('#stage-viewport');
const stageImg = document.querySelector('#stage-img');
const stageCounter = document.querySelector('#stage-counter');
const stageTitle = document.querySelector('#stage-title');
const stageStatus = document.querySelector('#stage-status');
const stageSummary = document.querySelector('#stage-summary');
const stageOpenBtn = document.querySelector('#stage-open-btn');
const stageBtnLabel = document.querySelector('#stage-btn-label');
const stageLiveLink = document.querySelector('#stage-live-link');
const stageLiveLabel = document.querySelector('#stage-live-label');
const stagePrev = document.querySelector('#stage-prev');
const stageNext = document.querySelector('#stage-next');
const reelTabsWrap = document.querySelector('#reel-tabs');
const progressFill = document.querySelector('#reel-progress-fill');

const REEL_DURATION_MS = 7500;
let stageProjects = audienceLenses.all.ids.map(id => byId[id]).filter(Boolean);
let stageIndex = 0;
let reelPausedByUser = false;
let reelHovered = false;
let reelStartTime = performance.now();

function renderReelTabs() {
  if (!reelTabsWrap) return;
  reelTabsWrap.innerHTML = stageProjects
    .map(
      (p, idx) => `
      <button class="reel-tab${idx === stageIndex ? ' active' : ''}" type="button" role="tab" aria-selected="${idx === stageIndex}" data-stage-index="${idx}">
        <span class="reel-tab-num">${pad2(idx + 1)}</span>
        <span class="reel-tab-name">${esc(p.shortName || p.name)}</span>
      </button>`
    )
    .join('');

  reelTabsWrap.querySelectorAll('.reel-tab').forEach(tab => {
    tab.addEventListener('click', () => setHeroStage(Number(tab.dataset.stageIndex), true));
  });
}

function setHeroStage(index, userTriggered = false) {
  const nextIndex = (index + stageProjects.length) % stageProjects.length;
  const project = stageProjects[nextIndex];
  if (!project) return;

  stageIndex = nextIndex;
  reelStartTime = performance.now();
  if (progressFill) progressFill.style.transform = 'scaleX(0)';
  if (userTriggered) reelPausedByUser = true;

  stageViewport.classList.add('is-transitioning');
  const apply = () => {
    stageImg.src = `assets/${project.image}`;
    stageImg.alt = project.caption || `${project.name} preview`;
    stageViewport.dataset.project = project.id;
    stageViewport.dataset.crop = project.cropCenter ? 'center' : 'top';
    stageViewport.dataset.fit = project.fitContain ? 'contain' : 'cover';
    stageViewport.setAttribute('aria-label', `Open ${project.name} case study`);
    stageCounter.textContent = `${pad2(nextIndex + 1)} / ${pad2(stageProjects.length)}`;
    stageTitle.textContent = project.name;
    stageStatus.textContent = project.status;
    stageSummary.textContent = project.summary;
    stageOpenBtn.dataset.project = project.id;
    stageBtnLabel.textContent = project.video ? 'Watch 23s overview' : 'Explore build';

    const openIcon = stageOpenBtn.querySelector('svg');
    if (openIcon) {
      openIcon.innerHTML = project.video
        ? '<path d="m7 4 9 6-9 6Z" fill="currentColor" stroke="none"/>'
        : '<path d="M4 10h12M11 5l5 5-5 5"/>';
    }

    if (stageLiveLink && project.url) {
      stageLiveLink.href = project.url;
      stageLiveLink.hidden = false;
      const isGh = project.url.includes('github.com/');
      if (stageLiveLabel) stageLiveLabel.textContent = isGh ? 'View on GitHub' : 'Open live site';
    } else if (stageLiveLink) {
      stageLiveLink.hidden = true;
    }

    reelTabsWrap?.querySelectorAll('.reel-tab').forEach((tab, idx) => {
      const active = idx === nextIndex;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    requestAnimationFrame(() => stageViewport.classList.remove('is-transitioning'));
  };

  if (prefersReducedMotion.matches) apply();
  else window.setTimeout(apply, 120);
}

function setAudienceLens(lensKey) {
  const lens = audienceLenses[lensKey];
  if (!lens) return;
  stageProjects = lens.ids.map(id => byId[id]).filter(Boolean);
  stageIndex = 0;
  reelPausedByUser = false;
  reelStartTime = performance.now();

  if (reelLensLabel) reelLensLabel.textContent = lens.label;
  if (lensNote) lensNote.textContent = lens.note;

  lensBtns.forEach(btn => {
    const active = btn.dataset.lens === lensKey;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  renderReelTabs();
  setHeroStage(0, false);
}

lensBtns.forEach(btn => btn.addEventListener('click', () => setAudienceLens(btn.dataset.lens)));
stagePrev?.addEventListener('click', () => setHeroStage(stageIndex - 1, true));
stageNext?.addEventListener('click', () => setHeroStage(stageIndex + 1, true));

if (heroReel && !prefersReducedMotion.matches) {
  heroReel.addEventListener('mouseenter', () => { reelHovered = true; });
  heroReel.addEventListener('mouseleave', () => {
    reelHovered = false;
    reelStartTime = performance.now();
  });
  heroReel.addEventListener('focusin', () => { reelHovered = true; });
  heroReel.addEventListener('focusout', () => {
    reelHovered = false;
    reelStartTime = performance.now();
  });

  const tickReel = now => {
    if (currentRoom === 'cover' && !reelPausedByUser && !reelHovered && !dialog.open && !document.hidden) {
      const elapsed = now - reelStartTime;
      const ratio = Math.min(1, elapsed / REEL_DURATION_MS);
      if (progressFill) progressFill.style.transform = `scaleX(${ratio})`;
      if (elapsed >= REEL_DURATION_MS) setHeroStage(stageIndex + 1, false);
    } else if (reelPausedByUser && progressFill) {
      progressFill.style.transform = 'scaleX(1)';
    }
    requestAnimationFrame(tickReel);
  };
  requestAnimationFrame(tickReel);
}

renderReelTabs();

/* ==========================================================================
   ROOM 01 · ACT I: FLAGSHIP 6-BUILD INTERACTIVE CINEMA STAGE
   ========================================================================== */

const flagshipProjects = flagshipIds.map(id => byId[id]).filter(Boolean);
let flagshipIdx = 0;

const flagshipBarLabel = document.querySelector('#flagship-bar-label');
const flagshipViewport = document.querySelector('#flagship-viewport');
const flagshipCaption = document.querySelector('#flagship-caption');
const flagshipDossierLink = document.querySelector('#flagship-dossier-link');
const flagshipKicker = document.querySelector('#flagship-kicker');
const flagshipStatus = document.querySelector('#flagship-status');
const flagshipTitle = document.querySelector('#flagship-title');
const flagshipLead = document.querySelector('#flagship-lead');
const flagshipDesc = document.querySelector('#flagship-desc');
const flagshipAudience = document.querySelector('#flagship-audience');
const flagshipRole = document.querySelector('#flagship-role');
const flagshipExtras = document.querySelector('#flagship-extras');
const flagshipLiveBtn = document.querySelector('#flagship-live-btn');
const flagshipLiveText = document.querySelector('#flagship-live-text');
const flagshipCaseBtn = document.querySelector('#flagship-case-btn');
const flagshipFilmstrip = document.querySelector('#flagship-filmstrip');
const flagshipPrevBtn = document.querySelector('#flagship-prev');
const flagshipNextBtn = document.querySelector('#flagship-next');

function renderFlagshipFilmstrip() {
  if (!flagshipFilmstrip) return;
  flagshipFilmstrip.innerHTML = flagshipProjects
    .map(
      (p, idx) => `
      <button class="filmstrip-btn${idx === flagshipIdx ? ' active' : ''}" type="button" role="tab" aria-selected="${idx === flagshipIdx}" data-flagship-idx="${idx}">
        <img class="filmstrip-thumb" src="assets/${p.image}" alt="" loading="lazy">
        <span class="filmstrip-meta">
          <span class="filmstrip-num">${pad2(idx + 1)}</span>
          <span class="filmstrip-title">${esc(p.shortName || p.name)}</span>
        </span>
      </button>`
    )
    .join('');

  flagshipFilmstrip.querySelectorAll('.filmstrip-btn').forEach(btn => {
    btn.addEventListener('click', () => setFlagshipSlide(Number(btn.dataset.flagshipIdx)));
  });
}

function setFlagshipSlide(index) {
  pauseStageVideo();
  flagshipIdx = (index + flagshipProjects.length) % flagshipProjects.length;
  const p = flagshipProjects[flagshipIdx];
  if (!p) return;

  if (flagshipBarLabel) {
    flagshipBarLabel.textContent = p.video
      ? `${pad2(flagshipIdx + 1)} / ${pad2(flagshipProjects.length)} · CREW OPERATIONS · 0:23 CAPTIONED`
      : `${pad2(flagshipIdx + 1)} / ${pad2(flagshipProjects.length)} · ${p.type.toUpperCase()}`;
  }

  if (flagshipViewport) {
    if (p.video) {
      flagshipViewport.innerHTML = `
        <button class="flagship-poster-btn" id="inline-play-field-crew" type="button" data-crop="center" aria-label="Play 23-second detasseling app opening overview video">
          <img src="assets/${p.image}" width="1440" height="810" alt="${esc(p.caption)}">
          <span class="cinema-play-pill" aria-hidden="true">
            <svg viewBox="0 0 20 20"><path d="m6 4 10 6-10 6Z"/></svg>
            <span>Play 23s overview</span>
          </span>
        </button>`;
      document.querySelector('#inline-play-field-crew')?.addEventListener('click', () => {
        flagshipViewport.innerHTML = `
          <video class="flagship-inline-video" controls autoplay playsinline preload="metadata" poster="assets/${p.image}" aria-label="Detasseling app narrated opening overview">
            <source src="assets/${p.video}" type="video/mp4">
            <track kind="captions" src="assets/field-crew-opening.vtt" srclang="en" label="English" default>
            Your browser does not support this video. <a href="assets/${p.video}">Download the demonstration</a>.
          </video>`;
        flagshipViewport.querySelector('video')?.focus({ preventScroll: true });
      });
    } else {
      flagshipViewport.innerHTML = `
        <button class="flagship-poster-btn" type="button" data-project="${p.id}" data-crop="${p.cropCenter ? 'center' : 'top'}" aria-label="Open ${esc(p.name)} full case study">
          <img src="assets/${p.image}" alt="${esc(p.caption || p.name)}">
        </button>`;
    }
  }

  if (flagshipCaption) flagshipCaption.textContent = p.caption || p.summary;
  if (flagshipDossierLink) flagshipDossierLink.dataset.project = p.id;
  if (flagshipKicker) flagshipKicker.textContent = `${pad2(flagshipIdx + 1)} · ${categoryLabels[p.category].toUpperCase()} · ${p.type.toUpperCase()}`;
  if (flagshipStatus) flagshipStatus.textContent = p.status;
  if (flagshipTitle) flagshipTitle.textContent = p.name;
  if (flagshipLead) flagshipLead.textContent = p.intro;
  if (flagshipDesc) flagshipDesc.textContent = p.build;
  if (flagshipAudience) flagshipAudience.textContent = p.audience;
  if (flagshipRole) flagshipRole.textContent = p.role;

  if (flagshipExtras) {
    const extraLinks = [];
    if (p.fullImage) extraLinks.push(['Open full screenshot', `assets/${p.image}`]);
    if (p.examples) extraLinks.push(...p.examples);
    if (extraLinks.length) {
      flagshipExtras.hidden = false;
      flagshipExtras.innerHTML = extraLinks
        .map(([label, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ↗</a>`)
        .join('');
    } else {
      flagshipExtras.hidden = true;
      flagshipExtras.innerHTML = '';
    }
  }

  if (flagshipLiveBtn && p.url) {
    flagshipLiveBtn.href = p.url;
    if (flagshipLiveText) flagshipLiveText.textContent = p.linkLabel || 'Open live site';
  }
  if (flagshipCaseBtn) flagshipCaseBtn.dataset.project = p.id;

  flagshipFilmstrip?.querySelectorAll('.filmstrip-btn').forEach((btn, idx) => {
    const active = idx === flagshipIdx;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
}

flagshipPrevBtn?.addEventListener('click', () => setFlagshipSlide(flagshipIdx - 1));
flagshipNextBtn?.addEventListener('click', () => setFlagshipSlide(flagshipIdx + 1));

renderFlagshipFilmstrip();
setFlagshipSlide(0);

/* ==========================================================================
   ROOM 02 · ACT II: CLASSROOM & WORLDS SUB-FILTER
   ========================================================================== */

const cwBtns = [...document.querySelectorAll('[data-cw-filter]')];
const cwWorlds = document.querySelector('#cw-worlds');
const cwClassroom = document.querySelector('#cw-classroom');

cwBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.cwFilter;
    cwBtns.forEach(b => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    if (cwWorlds) cwWorlds.hidden = mode === 'classroom';
    if (cwClassroom) cwClassroom.hidden = mode === 'worlds';
  });
});

/* ==========================================================================
   ROOM 03 · ACT III: ALL 18 DIRECTORY (Index Default + Grid + Hover Preview)
   ========================================================================== */

const archive = document.querySelector('#archive');
const search = document.querySelector('#project-search');
const clearSearchBtn = document.querySelector('#clear-search-input');
const filters = [...document.querySelectorAll('.filter')];
const viewButtons = [...document.querySelectorAll('.view-btn')];
const countEl = document.querySelector('#result-count');
const emptyState = document.querySelector('#empty-state');

const hoverPreview = document.querySelector('#index-hover-preview');
const hoverPreviewImg = document.querySelector('#index-preview-img');
const hoverPreviewCap = document.querySelector('#index-preview-cap');

let currentFilter = 'all';
let currentView = 'index';

function hideHoverPreview() {
  hoverPreview?.classList.remove('visible');
}

function updateFilterCounts() {
  const totals = {
    all: projects.length,
    business: projects.filter(p => p.category === 'business').length,
    learning: projects.filter(p => p.category === 'learning').length,
    worlds: projects.filter(p => p.category === 'worlds').length
  };
  document.querySelectorAll('[data-count-for]').forEach(el => {
    const key = el.dataset.countFor;
    if (key in totals) el.textContent = String(totals[key]);
  });
}

function renderArchive() {
  hideHoverPreview();
  const rawQuery = search.value.trim();
  const query = rawQuery.toLowerCase();
  if (clearSearchBtn) clearSearchBtn.hidden = rawQuery.length === 0;

  const selected = projects.filter(p => {
    const matchesCategory = currentFilter === 'all' || p.category === currentFilter;
    if (!matchesCategory) return false;
    if (!query) return true;
    return [p.name, p.summary, p.type, p.audience, p.status, categoryLabels[p.category]]
      .join(' ')
      .toLowerCase()
      .includes(query);
  });

  archive.className = `archive view-${currentView}`;

  if (currentView === 'gallery') {
    archive.innerHTML = selected
      .map(p => {
        const globalIdx = projects.findIndex(item => item.id === p.id) + 1;
        const thumbClasses = ['gallery-thumb', p.cropCenter ? 'crop-center' : '', p.fitContain ? 'fit-contain' : '']
          .filter(Boolean)
          .join(' ');
        const isGitHub = p.url && p.url.includes('github.com/');
        const extLabel = isGitHub ? 'GitHub' : 'Open site';
        const liveLink = p.url
          ? `<a class="live-pill" href="${esc(p.url)}" target="_blank" rel="noopener" aria-label="${extLabel} for ${esc(p.name)}">${extLabel} <span aria-hidden="true">↗</span></a>`
          : '';
        return `
          <article class="gallery-card">
            <button class="${thumbClasses}" type="button" data-project="${p.id}" aria-label="View ${esc(p.name)} case study">
              <img src="assets/${p.image}" alt="" loading="lazy">
              <span class="gallery-num" aria-hidden="true">${pad2(globalIdx)}</span>
            </button>
            <div class="gallery-body">
              <div class="gallery-meta">
                <span>${esc(p.type)}</span>
                <span class="gallery-status">${esc(p.status)}</span>
              </div>
              <button class="gallery-title-btn" type="button" data-project="${p.id}">
                <strong>${esc(p.name)}</strong>
              </button>
              <p>${esc(p.summary)}</p>
              <div class="gallery-foot">
                <button class="gallery-study-btn" type="button" data-project="${p.id}">Case study +</button>
                ${liveLink}
              </div>
            </div>
          </article>`;
      })
      .join('');
  } else {
    archive.innerHTML = selected
      .map(p => {
        const globalIdx = projects.findIndex(item => item.id === p.id) + 1;
        const thumbClass = p.fitContain ? 'archive-thumb fit-contain' : 'archive-thumb';
        const isGitHub = p.url && p.url.includes('github.com/');
        const extLabel = isGitHub ? 'GitHub' : 'Open';
        const liveLink = p.url
          ? `<a class="live-pill" href="${esc(p.url)}" target="_blank" rel="noopener" aria-label="${extLabel} ${esc(p.name)}">${extLabel} <span aria-hidden="true">↗</span></a>`
          : '';
        return `
          <article class="archive-row" data-preview-id="${p.id}">
            <span class="archive-idx" aria-hidden="true">${pad2(globalIdx)}</span>
            <button class="archive-row-main" type="button" data-project="${p.id}" aria-label="View ${esc(p.name)} case study">
              <img class="${thumbClass}" src="assets/${p.image}" alt="" loading="lazy">
              <span class="archive-name">
                <strong>${esc(p.name)}</strong>
                <small>${esc(p.type)}</small>
              </span>
              <span class="archive-desc">${esc(p.summary)}</span>
              <span class="archive-type">${esc(p.status)}</span>
            </button>
            <span class="archive-actions">
              ${liveLink}
              <button class="archive-plus" type="button" data-project="${p.id}" aria-label="Read ${esc(p.name)} case study">+</button>
            </span>
          </article>`;
      })
      .join('');
  }

  countEl.textContent = `${selected.length} of ${projects.length} builds${rawQuery ? ` matching “${rawQuery}”` : ''}`;
  emptyState.hidden = selected.length > 0;
}

if (hoverPreview && isFinePointer.matches && !prefersReducedMotion.matches) {
  archive.addEventListener('pointermove', event => {
    if (currentView !== 'index' || currentRoom !== 'all') {
      hideHoverPreview();
      return;
    }
    const row = event.target.closest('.archive-row[data-preview-id]');
    if (!row) {
      hideHoverPreview();
      return;
    }
    const project = byId[row.dataset.previewId];
    if (!project || !project.image) return;

    const src = `assets/${project.image}`;
    if (!hoverPreviewImg.src.endsWith(src)) hoverPreviewImg.src = src;
    hoverPreviewCap.textContent = `${project.name} · ${project.status}`;
    hoverPreview.classList.toggle('fit-contain', Boolean(project.fitContain));

    const pad = 22;
    const x = Math.min(window.innerWidth - 300, event.clientX + 24);
    const y = Math.min(window.innerHeight - 280, Math.max(80, event.clientY - 90));
    hoverPreview.style.left = `${x}px`;
    hoverPreview.style.top = `${y}px`;
    hoverPreview.classList.add('visible');
  });

  archive.addEventListener('pointerleave', hideHoverPreview);
  window.addEventListener('scroll', hideHoverPreview, { passive: true });
}

filters.forEach(button => {
  button.addEventListener('click', () => {
    currentFilter = button.dataset.filter;
    filters.forEach(b => {
      const active = b === button;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    renderArchive();
  });
});

viewButtons.forEach(button => {
  button.addEventListener('click', () => {
    currentView = button.dataset.view;
    viewButtons.forEach(b => {
      const active = b === button;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    renderArchive();
  });
});

search.addEventListener('input', renderArchive);

clearSearchBtn?.addEventListener('click', () => {
  search.value = '';
  renderArchive();
  search.focus();
});

document.querySelector('#reset-search').addEventListener('click', () => {
  currentFilter = 'all';
  search.value = '';
  filters.forEach(b => {
    const isAll = b.dataset.filter === 'all';
    b.classList.toggle('active', isAll);
    b.setAttribute('aria-pressed', String(isAll));
  });
  renderArchive();
  search.focus();
});

/* ==========================================================================
   CASE-STUDY DOSSIER MODAL (Works from Any Room + Deep-Link Preserved)
   ========================================================================== */

const dialog = document.querySelector('#project-dialog');
const dialogContent = document.querySelector('#dialog-content');
const dialogPosition = document.querySelector('#dialog-position');
const dialogPrevBtn = document.querySelector('#dialog-prev');
const dialogNextBtn = document.querySelector('#dialog-next');
const dialogCloseBtn = document.querySelector('#dialog-close');

let currentDialogIndex = 0;
let returnFocus = null;
let priorHash = '#cover';

function projectMarkup(p) {
  let media = '';
  if (p.video) {
    media = `
      <figure class="dialog-media">
        <video controls playsinline preload="none" poster="assets/${p.image}" aria-label="Detasseling app narrated opening overview">
          <source src="assets/${p.video}" type="video/mp4">
          <track kind="captions" src="assets/field-crew-opening.vtt" srclang="en" label="English" default>
          Your browser does not support this video. <a href="assets/${p.video}">Download the demonstration</a>.
        </video>
        <figcaption><span>${esc(p.caption)}</span></figcaption>
      </figure>`;
  } else if (p.image) {
    const mediaClasses = ['dialog-media', p.fitContain ? 'fit-contain' : ''].filter(Boolean).join(' ');
    media = `
      <figure class="${mediaClasses}">
        <img src="assets/${p.image}" alt="${esc(p.caption || `${p.name} project visual`)}" width="1200" height="750">
        <figcaption>
          <span>${esc(p.caption || 'Project visual')}</span>
          ${p.fullImage ? `<a class="media-full-link" href="assets/${p.image}" target="_blank" rel="noopener">Open full screenshot ↗</a>` : ''}
        </figcaption>
      </figure>`;
  }

  const secondaryPlate = p.secondaryImage
    ? `
      <figure class="dialog-secondary-plate">
        <img src="assets/${p.secondaryImage}" alt="${esc(p.secondaryCaption || p.name)}" loading="lazy">
        <figcaption><span>${esc(p.secondaryCaption || '')}</span></figcaption>
      </figure>`
    : '';

  const exampleLinks = p.examples
    ? `
      <div class="case-example-links">
        <span class="case-example-label">Also explore:</span>
        ${p.examples
          .map(([label, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ↗</a>`)
          .join('')}
      </div>`
    : '';

  return `
    <div class="dialog-main">
      <div class="dialog-heading">
        <div>
          <p class="folio-label">${esc(categoryLabels[p.category])} · ${esc(p.type)}</p>
          <h2 id="dialog-title">${esc(p.name)}</h2>
        </div>
        <span class="project-status">${esc(p.status)}</span>
      </div>

      <p class="dialog-intro">${esc(p.intro)}</p>

      <dl class="dialog-specs">
        <div class="dialog-spec"><dt>Designed for</dt><dd>${esc(p.audience)}</dd></div>
        <div class="dialog-spec"><dt>Format</dt><dd>${esc(p.type)}</dd></div>
        <div class="dialog-spec"><dt>Current status</dt><dd>${esc(p.status)}</dd></div>
      </dl>

      ${media}
      ${secondaryPlate}

      <div class="case-text-grid">
        <div class="case-text"><h3>The starting point</h3><p>${esc(p.problem)}</p></div>
        <div class="case-text"><h3>What I built</h3><p>${esc(p.build)}</p></div>
      </div>

      <div class="case-result"><h3>What this makes possible</h3><p>${esc(p.result)}</p></div>

      <p class="case-role"><strong>My contribution:</strong> ${esc(p.role)}</p>

      ${exampleLinks}

      <div class="case-actions">
        ${
          p.url
            ? `<a class="btn btn-primary" href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.linkLabel || 'Open project')} <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 13L14 6M8 6h6v6"/></svg></a>`
            : ''
        }
        <button type="button" class="btn btn-outline" data-copy-project="${p.id}">Copy case-study link</button>
      </div>

      ${p.note ? `<p class="case-note">${esc(p.note)}</p>` : ''}
      <p class="copy-status" role="status" id="case-copy-status"></p>
    </div>`;
}

function openProject(id, trigger, fromHash = false, replaceHistory = false) {
  const idx = projects.findIndex(item => item.id === id);
  if (idx === -1) return;
  const p = projects[idx];

  hideHoverPreview();
  pauseStageVideo();
  const oldVideo = dialog.querySelector('video');
  if (oldVideo) oldVideo.pause();

  if (trigger) returnFocus = trigger;
  if (!dialog.open) {
    priorHash = location.hash.startsWith('#project/') ? `#${currentRoom}` : location.hash || `#${currentRoom}`;
  }

  currentDialogIndex = idx;
  if (dialogPosition) dialogPosition.textContent = `${pad2(idx + 1)} / ${pad2(projects.length)}`;

  dialogContent.innerHTML = projectMarkup(p);
  if (!dialog.open) dialog.showModal();
  document.body.classList.add('dialog-open');
  dialog.scrollTop = 0;

  if (!fromHash) {
    const targetHash = `#project/${id}`;
    if (replaceHistory) history.replaceState(null, '', targetHash);
    else history.pushState(null, '', targetHash);
  }

  dialogCloseBtn.focus({ preventScroll: true });
}

function stepDialog(delta) {
  const nextIndex = (currentDialogIndex + delta + projects.length) % projects.length;
  openProject(projects[nextIndex].id, null, false, true);
}

function closeProject(updateUrl = true) {
  const video = dialog.querySelector('video');
  if (video) video.pause();
  if (dialog.open) dialog.close();
  document.body.classList.remove('dialog-open');
  if (updateUrl && location.hash.startsWith('#project/')) {
    history.replaceState(null, '', priorHash);
  }
  if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
}

async function copyText(value, statusEl) {
  if (!statusEl) return;
  try {
    await navigator.clipboard.writeText(value);
    statusEl.textContent = 'Link copied to clipboard.';
  } catch {
    statusEl.textContent = `Copy this link: ${value}`;
  }
}

/* ==========================================================================
   Global Event Wiring & URL Hash Sync
   ========================================================================== */

document.addEventListener('click', event => {
  const projectTrigger = event.target.closest('[data-project]');
  if (projectTrigger) {
    openProject(projectTrigger.dataset.project, projectTrigger);
    return;
  }

  const copyTrigger = event.target.closest('[data-copy-project]');
  if (copyTrigger) {
    copyText(
      `${location.origin}${location.pathname}#project/${copyTrigger.dataset.copyProject}`,
      document.querySelector('#case-copy-status')
    );
  }
});

dialogCloseBtn.addEventListener('click', () => closeProject());
dialogPrevBtn?.addEventListener('click', () => stepDialog(-1));
dialogNextBtn?.addEventListener('click', () => stepDialog(1));

dialog.addEventListener('cancel', event => {
  event.preventDefault();
  closeProject();
});

dialog.addEventListener('click', event => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    const outside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;
    if (outside) closeProject();
  }
});

document.addEventListener('keydown', event => {
  if (dialog.open) {
    if (document.activeElement?.tagName === 'VIDEO') return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepDialog(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepDialog(1);
    }
    return;
  }

  if (event.key === 'Escape' && mobileNav && !mobileNav.hidden) {
    closeMobileNav();
    menuButton?.focus();
  }
});

document.querySelector('#copy-portfolio')?.addEventListener('click', () => {
  copyText('https://steven-orton-portfolio.vercel.app', document.querySelector('#copy-status'));
});

menuButton?.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  mobileNav.hidden = expanded;
});

function syncFromHash() {
  const hash = location.hash;
  if (hash.startsWith('#project/')) {
    openProject(hash.slice(9), null, true);
    return;
  }
  if (dialog.open) closeProject(false);

  const map = {
    '': ['cover', null],
    '#home': ['cover', null],
    '#cover': ['cover', null],
    '#work': ['work', null],
    '#classroom': ['classroom', null],
    '#all': ['all', null],
    '#collection': ['all', null],
    '#story': ['story', null],
    '#about': ['story', null],
    '#openworks': ['story', 'openworks-anchor'],
    '#connect': ['story', 'connect-anchor']
  };
  const target = map[hash] || ['cover', null];
  goToRoom(target[0], false, target[1]);
}

window.addEventListener('popstate', syncFromHash);
window.addEventListener('hashchange', syncFromHash);

/* Initial Render */
updateFilterCounts();
renderArchive();
syncFromHash();
