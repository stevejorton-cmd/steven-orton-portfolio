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

const openworksPickIds = new Set([
  'field-crew',
  'hustlebuilder',
  'freeprimarysources',
  'nebaa-refresh',
  'piano-studio',
  'adventure-golf'
]);

const viewOrder = [
  { key: 'overview', label: 'Interactive Atlas', sub: '3D constellation, blueprint & gravity physics' },
  { key: 'showcase', label: 'Showcase', sub: '6 featured builds + Build Anatomy X-Ray' },
  { key: 'classroom', label: 'Classroom', sub: 'Draggable scene sliders & 6 live classroom builds' },
  { key: 'index', label: 'All 18', sub: 'Live contact sheet & clickable directory' },
  { key: 'about', label: 'About', sub: '16 years teaching in Lincoln, NE & OpenWorks' }
];

const showcaseIds = [
  'field-crew',
  'hustlebuilder',
  'nebaa-refresh',
  'freeprimarysources',
  'adventure-golf',
  'piano-studio'
];

const classroomLiveIds = [
  'equilibrium',
  'atlas-quest',
  'lewis-clark',
  'hall-pass',
  'brackeroo',
  'survive-jamestown'
];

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
   OPT-IN TACTILE WEB AUDIO SYNTHESIZER (Muted by default!)
   ========================================================================== */

let soundEnabled = false;
let audioCtx = null;
const pentatonicFreqs = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99];
const soundBtn = document.querySelector('#sound-toggle');

function ensureAudio() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
}

function playSynth(kind, idx = 0) {
  if (!soundEnabled) return;
  try {
    ensureAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (kind === 'hover') {
      const f = pentatonicFreqs[idx % pentatonicFreqs.length];
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.032, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.19);
      osc.start(now);
      osc.stop(now + 0.2);
    } else if (kind === 'click') {
      const f = pentatonicFreqs[(idx + 2) % pentatonicFreqs.length] * 1.25;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.exponentialRampToValueAtTime(f * 1.48, now + 0.09);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.045, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      osc.start(now);
      osc.stop(now + 0.17);
    } else if (kind === 'mode') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(196, now);
      osc.frequency.exponentialRampToValueAtTime(392, now + 0.18);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.04, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
      osc.start(now);
      osc.stop(now + 0.25);
    }
  } catch {
    // Ignore audio context autoplay errors
  }
}

soundBtn?.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  soundBtn.setAttribute('aria-pressed', String(soundEnabled));
  if (soundEnabled) playSynth('mode');
});

/* ==========================================================================
   LIVE CURSOR-TRACKING HEADER COMPASS ROSE + BEARING READOUT
   ========================================================================== */

const compassNeedle = document.querySelector('#compass-needle-group');
const headerBearing = document.querySelector('#header-bearing');
const brandMarkEl = document.querySelector('.brand-mark');

let compassAngle = 0;
let compassTargetAngle = 0;
let lastBearingText = '000° N';

function degToCardinal(deg) {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const norm = ((deg % 360) + 360) % 360;
  return `${String(Math.round(norm)).padStart(3, '0')}° ${dirs[Math.round(norm / 45) % 8]}`;
}

if (compassNeedle && isFinePointer.matches && !prefersReducedMotion.matches) {
  window.addEventListener('pointermove', e => {
    if (!brandMarkEl) return;
    const rect = brandMarkEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const rad = Math.atan2(e.clientY - cy, e.clientX - cx);
    compassTargetAngle = (rad * 180) / Math.PI + 90;
  }, { passive: true });

  const tickCompass = () => {
    let diff = ((compassTargetAngle - compassAngle + 540) % 360) - 180;
    compassAngle += diff * 0.12;
    compassNeedle.style.transform = `rotate(${compassAngle.toFixed(2)}deg)`;
    const txt = degToCardinal(compassAngle);
    if (headerBearing && txt !== lastBearingText) {
      lastBearingText = txt;
      headerBearing.textContent = txt;
    }
    requestAnimationFrame(tickCompass);
  };
  requestAnimationFrame(tickCompass);
}

/* ==========================================================================
   VIEW ROUTER (Atlas, Showcase, Classroom, All 18, About)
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

  if (currentView !== viewKey) {
    pauseStageVideo();
    playSynth('click', viewOrder.indexOf(valid));
  }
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

  if (viewKey === 'overview') {
    requestAnimationFrame(() => resizeAtlasCanvas());
  }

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
   VIEW 1 · LIVING 3D CONSTELLATION & MAGNETIC PHYSICS ATLAS ENGINE
   ========================================================================== */

const atlasCanvas = document.querySelector('#atlas-canvas');
const atlasCtx = atlasCanvas?.getContext('2d');
const atlasHud = document.querySelector('#atlas-hud');
const hudIndex = document.querySelector('#hud-index');
const hudSector = document.querySelector('#hud-sector');
const hudMedia = document.querySelector('#hud-media');
const hudImg = document.querySelector('#hud-img');
const hudStatus = document.querySelector('#hud-status');
const hudTitle = document.querySelector('#hud-title');
const hudSummary = document.querySelector('#hud-summary');
const hudInspectBtn = document.querySelector('#hud-inspect-btn');
const hudInspectLabel = document.querySelector('#hud-inspect-label');
const hudLiveBtn = document.querySelector('#hud-live-btn');
const hudLiveLabel = document.querySelector('#hud-live-label');
const hudPrevBtn = document.querySelector('#hud-prev');
const hudNextBtn = document.querySelector('#hud-next');
const surpriseBtn = document.querySelector('#surprise-build-btn');
const atlasModeBtns = [...document.querySelectorAll('[data-atlas-mode]')];
const atlasFilterBtns = [...document.querySelectorAll('[data-atlas-filter]')];
const atlasHint = document.querySelector('#atlas-hint span:last-child');

const modeHints = {
  orbit: 'Drag to spin the 3D sphere · Scroll near sphere to zoom · Hover any star to lock · Click to open',
  blueprint: 'Architectural coordinate matrix · Hover any node for drafting crosshairs · Click to inspect',
  physics: 'Move cursor to sling nodes · Click & hold empty space for a luminous gravity well · Click a node to open'
};

let atlasW = 1440;
let atlasH = 780;
let atlasMode = 'orbit'; // 'orbit' | 'blueprint' | 'physics'
let atlasFilter = 'all';
let lockedIdx = 0;
let hoveredIdx = -1;

// 3D rotation, zoom & momentum
let rotY = -0.35;
let rotX = 0.22;
let velY = 0.0022;
let velX = 0.0;
let targetRotY = null;
let targetRotX = null;
let sphereZoom = 1.0;
let targetSphereZoom = 1.0;
let gimbalTiltX = 0;
let gimbalTiltY = 0;
let sphereFlare = 0;

// Pointer state on canvas
let isDraggingAtlas = false;
let pointerDownTime = 0;
let pointerStartX = 0;
let pointerStartY = 0;
let lastPointerX = 0;
let lastPointerY = 0;
let mouseX = -9999;
let mouseY = -9999;
let isGravityWell = false;

// Ambient background starfield
const bgStars = Array.from({ length: 130 }, (_, i) => ({
  u: (Math.sin(i * 127.1) * 43758.5453) % 1,
  v: (Math.sin(i * 311.7) * 29481.2317) % 1,
  r: 0.6 + (i % 4) * 0.35,
  a: 0.14 + (i % 5) * 0.08,
  twinkle: i * 0.7
})).map(s => ({ ...s, u: Math.abs(s.u), v: Math.abs(s.v) }));

// 3D Luminous micro-motes orbiting the armillary shell
const orbitMotes = Array.from({ length: 52 }, (_, i) => {
  const phi = Math.acos(1 - 2 * ((i + 0.5) / 52));
  const theta = Math.PI * (1 + Math.sqrt(5)) * i;
  const r = 1.03 + ((i * 37) % 100) / 340; // 1.03 .. 1.32
  return {
    ux: Math.sin(phi) * Math.cos(theta),
    uy: Math.cos(phi),
    uz: Math.sin(phi) * Math.sin(theta),
    r,
    size: 0.9 + (i % 3) * 0.55,
    speed: (i % 2 === 0 ? 1 : -1) * (0.08 + (i % 5) * 0.03),
    phase: i * 0.61,
    tone: i % 5 === 0 ? 'hard' : i % 3 === 0 ? 'sent' : 'main'
  };
});

// Expanding golden sonar ripples on click / lock
const ripples = [];
function spawnRipple(x, y, maxR = 110) {
  ripples.push({ x, y, r: 6, maxR, alpha: 0.9 });
}

// 18 Build Nodes distributed on a Fibonacci 3D Sphere + 2D screen-space spring coords
const goldenAngle = Math.PI * (3 - Math.sqrt(5));
const nodes = projects.map((p, i) => {
  const y = 1 - (i / (projects.length - 1)) * 2;
  const r = Math.sqrt(Math.max(0, 1 - y * y));
  const theta = goldenAngle * i;
  const sx = Math.cos(theta) * r;
  const sz = Math.sin(theta) * r;
  return {
    idx: i,
    project: p,
    // Unit sphere coordinates
    ux: sx,
    uy: y * 0.86,
    uz: sz,
    // Projected / physics screen coordinates
    x: 600,
    y: 350,
    vx: 0,
    vy: 0,
    scale: 1,
    depth: 0,
    bearing: Math.round(((i / projects.length) * 360 + 24) % 360)
  };
});

function nodeMatchesFilter(node) {
  if (atlasFilter === 'all') return true;
  if (atlasFilter === 'openworks') return openworksPickIds.has(node.project.id);
  return node.project.category === atlasFilter;
}

function getAtlasCenter() {
  if (atlasW > 1180) {
    return { cx: atlasW * 0.54, cy: atlasH * 0.51, radius: Math.min(atlasW * 0.225, atlasH * 0.335) };
  }
  return { cx: atlasW * 0.5, cy: atlasH * 0.5, radius: Math.min(atlasW * 0.35, atlasH * 0.36) };
}

function resizeAtlasCanvas() {
  if (!atlasCanvas) return;
  const rect = atlasCanvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  atlasW = rect.width;
  atlasH = rect.height;
  atlasCanvas.width = Math.round(atlasW * dpr);
  atlasCanvas.height = Math.round(atlasH * dpr);
  atlasCtx?.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function updateAtlasHud(idx, triggerPulse = false) {
  const node = nodes[idx];
  if (!node) return;
  const p = node.project;
  lockedIdx = idx;

  if (hudIndex) hudIndex.textContent = `${pad2(idx + 1)} / ${projects.length}`;
  if (hudSector) hudSector.textContent = `BEARING ${String(node.bearing).padStart(3, '0')}° · ${categoryLabels[p.category].toUpperCase()}`;
  if (hudImg) {
    hudImg.src = `assets/${p.image}`;
    hudImg.alt = p.caption || p.name;
  }
  if (hudMedia) {
    hudMedia.dataset.project = p.id;
    hudMedia.dataset.crop = p.cropCenter ? 'center' : 'top';
    hudMedia.dataset.fit = p.fitContain ? 'contain' : 'cover';
    hudMedia.setAttribute('aria-label', `Open ${p.name} case study`);
  }
  if (hudStatus) hudStatus.textContent = p.status;
  if (hudTitle) hudTitle.textContent = p.name;
  if (hudSummary) hudSummary.textContent = p.summary;
  if (hudInspectBtn) hudInspectBtn.dataset.project = p.id;
  if (hudInspectLabel) hudInspectLabel.textContent = p.video ? 'Watch 23s film' : 'Inspect build';

  const icon = hudInspectBtn?.querySelector('svg');
  if (icon) {
    icon.innerHTML = p.video
      ? '<path d="m7 4 9 6-9 6Z" fill="currentColor" stroke="none"/>'
      : '<path d="M4 10h12M11 5l5 5-5 5"/>';
  }

  if (hudLiveBtn && p.url) {
    hudLiveBtn.href = p.url;
    hudLiveBtn.hidden = false;
    const isGh = p.url.includes('github.com/');
    if (hudLiveLabel) hudLiveLabel.textContent = isGh ? 'View GitHub' : 'Open live';
  }

  document.querySelectorAll('.horizon-chip').forEach(chip => {
    chip.classList.toggle('is-targeted', chip.dataset.project === p.id);
  });

  if (triggerPulse) {
    spawnRipple(node.x, node.y, 120);
    atlasHud?.classList.add('is-locked');
    window.setTimeout(() => atlasHud?.classList.remove('is-locked'), 600);
  }
}

function aimSphereToNode(idx) {
  const n = nodes[idx];
  if (!n) return;
  // Compute rotation angles that bring (ux, uy, uz) cleanly toward the front (+Z)
  targetRotY = Math.atan2(-n.ux, n.uz);
  targetRotX = Math.asin(Math.max(-0.85, Math.min(0.85, n.uy))) * 0.55;
  velY = 0;
  velX = 0;
}

function getBlueprintLayout() {
  const isWide = atlasW > 1180;
  const cols = 3;
  const rows = Math.ceil(projects.length / cols); // 6 rows on 18 builds
  if (isWide) {
    // Full-height drafting plate aligned cleanly between hero copy (r≈495) and HUD column (x=atlasW-426)
    const hudW = 386;
    const rightMargin = 40;
    const hudX = atlasW - rightMargin - hudW;
    const gap = 20;
    const copyClear = 526;
    const plateX = Math.max(copyClear, hudX - 492);
    const plateW = hudX - gap - plateX;
    const plateY = 82;
    const plateH = Math.max(520, atlasH - 100);
    return {
      isWide: true,
      cols,
      rows,
      plateX,
      plateY,
      plateW,
      plateH,
      panelX: hudX,
      panelY: plateY,
      panelW: hudW,
      panelH: Math.max(210, Math.min(266, atlasH - 520)),
      leftX: plateX + 78,
      rightX: plateX + plateW - 78,
      topY: plateY + 86,
      bottomY: plateY + plateH - 60
    };
  }
  const mbCols = atlasW > 640 ? 6 : 3;
  const mbRows = Math.ceil(projects.length / mbCols);
  return {
    isWide: false,
    cols: mbCols,
    rows: mbRows,
    plateX: 16,
    plateY: 16,
    plateW: Math.max(200, atlasW - 32),
    plateH: Math.max(160, atlasH - 32),
    leftX: 56,
    rightX: Math.max(180, atlasW - 56),
    topY: 42,
    bottomY: Math.max(180, atlasH - 54)
  };
}

function getBlueprintTarget(idx) {
  const L = getBlueprintLayout();
  const col = idx % L.cols;
  const row = Math.floor(idx / L.cols);
  const spanX = Math.max(120, L.rightX - L.leftX);
  const spanY = Math.max(120, L.bottomY - L.topY);
  return {
    tx: L.leftX + (L.cols > 1 ? (col / (L.cols - 1)) * spanX : spanX / 2),
    ty: L.topY + (L.rows > 1 ? (row / (L.rows - 1)) * spanY : spanY / 2)
  };
}

function initPhysicsImpulse() {
  const { cx, cy } = getAtlasCenter();
  nodes.forEach((n, i) => {
    const a = (i / nodes.length) * Math.PI * 2;
    n.vx = Math.cos(a) * (4 + (i % 3) * 1.5);
    n.vy = Math.sin(a) * (4 + ((i + 1) % 3) * 1.5);
    if (!Number.isFinite(n.x)) {
      n.x = cx;
      n.y = cy;
    }
  });
}

function setAtlasMode(mode) {
  atlasMode = mode;
  atlasModeBtns.forEach(btn => {
    const active = btn.dataset.atlasMode === mode;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  if (atlasHint) atlasHint.textContent = modeHints[mode] || modeHints.orbit;
  if (mode === 'physics') initPhysicsImpulse();
  targetRotY = null;
  targetRotX = null;
  playSynth('mode');
}

atlasModeBtns.forEach(btn => btn.addEventListener('click', () => setAtlasMode(btn.dataset.atlasMode)));

atlasFilterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    atlasFilter = btn.dataset.atlasFilter;
    atlasFilterBtns.forEach(b => {
      const active = b.dataset.atlasFilter === atlasFilter;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    const firstMatch = nodes.findIndex(n => nodeMatchesFilter(n));
    if (firstMatch !== -1) {
      updateAtlasHud(firstMatch, true);
      if (atlasMode === 'orbit') aimSphereToNode(firstMatch);
    }
    playSynth('click', firstMatch >= 0 ? firstMatch : 0);
  });
});

hudPrevBtn?.addEventListener('click', () => {
  const next = (lockedIdx - 1 + nodes.length) % nodes.length;
  updateAtlasHud(next, true);
  if (atlasMode === 'orbit') aimSphereToNode(next);
  playSynth('click', next);
});

hudNextBtn?.addEventListener('click', () => {
  const next = (lockedIdx + 1) % nodes.length;
  updateAtlasHud(next, true);
  if (atlasMode === 'orbit') aimSphereToNode(next);
  playSynth('click', next);
});

surpriseBtn?.addEventListener('click', () => {
  let pick = Math.floor(Math.random() * nodes.length);
  if (pick === lockedIdx) pick = (pick + 1) % nodes.length;
  updateAtlasHud(pick, true);
  if (atlasMode === 'orbit') {
    aimSphereToNode(pick);
    // Add celebratory spin momentum that eases into the target!
    rotY -= Math.PI * 0.85;
  } else if (atlasMode === 'physics') {
    initPhysicsImpulse();
  }
  playSynth('mode');
});

// Canvas pointer interactions: Drag to spin 3D globe, hover to lock, click to open!
function findHitNode(x, y) {
  let best = -1;
  let bestDist = 34;
  // Prefer front-most nodes (higher depth)
  const ordered = [...nodes].sort((a, b) => b.depth - a.depth);
  for (const n of ordered) {
    const d = Math.hypot(n.x - x, n.y - y);
    if (d < bestDist) {
      bestDist = d;
      best = n.idx;
    }
  }
  return best;
}

if (atlasCanvas) {
  atlasCanvas.addEventListener('pointerdown', e => {
    const rect = atlasCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX = x;
    mouseY = y;
    pointerStartX = x;
    pointerStartY = y;
    lastPointerX = x;
    lastPointerY = y;
    pointerDownTime = performance.now();
    targetRotY = null;
    targetRotX = null;

    const hit = findHitNode(x, y);
    if (atlasMode === 'physics' && hit === -1) {
      isGravityWell = true;
      spawnRipple(x, y, 160);
    } else {
      isDraggingAtlas = true;
      atlasCanvas.classList.add('is-dragging');
    }
    atlasCanvas.setPointerCapture?.(e.pointerId);
  });

  atlasCanvas.addEventListener('pointermove', e => {
    const rect = atlasCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX = x;
    mouseY = y;

    if (isDraggingAtlas && atlasMode === 'orbit') {
      const dx = x - lastPointerX;
      const dy = y - lastPointerY;
      velY = dx * 0.0052;
      velX = dy * 0.0042;
      rotY += velY;
      rotX = Math.max(-1.05, Math.min(1.05, rotX + velX));
      lastPointerX = x;
      lastPointerY = y;
      return;
    }

    const hit = findHitNode(x, y);
    if (hit !== hoveredIdx) {
      hoveredIdx = hit;
      atlasCanvas.classList.toggle('is-hovering-node', hit !== -1);
      if (hit !== -1) {
        updateAtlasHud(hit, false);
        playSynth('hover', hit);
      }
    }
  });

  const endPointer = e => {
    const rect = atlasCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const moved = Math.hypot(x - pointerStartX, y - pointerStartY);
    const elapsed = performance.now() - pointerDownTime;

    isDraggingAtlas = false;
    isGravityWell = false;
    atlasCanvas.classList.remove('is-dragging');

    if (moved < 9 && elapsed < 360) {
      const hit = findHitNode(x, y);
      if (hit !== -1) {
        updateAtlasHud(hit, true);
        playSynth('click', hit);
        // Click an already-locked star (or tap directly) to open its full case study!
        openProject(nodes[hit].project.id);
      } else {
        spawnRipple(x, y, 90);
      }
    }
  };

  atlasCanvas.addEventListener('pointerup', endPointer);
  atlasCanvas.addEventListener('pointercancel', () => {
    isDraggingAtlas = false;
    isGravityWell = false;
    atlasCanvas.classList.remove('is-dragging');
  });
  atlasCanvas.addEventListener('pointerleave', () => {
    mouseX = -9999;
    mouseY = -9999;
    hoveredIdx = -1;
    atlasCanvas.classList.remove('is-hovering-node');
  });

  atlasCanvas.addEventListener(
    'wheel',
    e => {
      if (atlasMode !== 'orbit') return;
      const rect = atlasCanvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const { cx, cy, radius } = getAtlasCenter();
      if (Math.hypot(x - cx, y - cy) <= radius * 1.48) {
        e.preventDefault();
        targetSphereZoom = Math.max(0.78, Math.min(1.32, targetSphereZoom - e.deltaY * 0.0009));
        sphereFlare = Math.min(1, sphereFlare + 0.25);
      }
    },
    { passive: false }
  );

  atlasCanvas.addEventListener('dblclick', e => {
    if (atlasMode !== 'orbit') return;
    const rect = atlasCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (findHitNode(x, y) === -1) {
      sphereFlare = 1.0;
      const { cx, cy } = getAtlasCenter();
      spawnRipple(cx, cy, 240);
      spawnRipple(cx, cy, 170);
      velY += 0.022;
      playSynth('mode');
    }
  });
}

// 3D Sphere Projection helper (rotates Y then X with perspective)
function projectSpherePoint(px, py, pz, cx, cy, radius, cosY, sinY, cosX, sinX, fov) {
  const x1 = px * cosY + pz * sinY;
  const z1 = -px * sinY + pz * cosY;
  const y2 = py * cosX - z1 * sinX;
  const z2 = py * sinX + z1 * cosX;
  const persp = fov / (fov - z2 * radius);
  return {
    x: cx + x1 * radius * persp,
    y: cy + y2 * radius * persp,
    z: z2,
    persp
  };
}

// Draws a smooth 3D armillary ring split into depth-cued back/front glowing arcs
function drawArmillaryRing(ctx, pts, rgb, opts = {}) {
  const {
    backAlpha = 0.14,
    frontAlpha = 0.56,
    lineWidth = 1.25,
    glowWidth = 5.5,
    glowAlpha = 0.16,
    dashedBack = false
  } = opts;

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Back hemisphere (through-glass depth cue)
  ctx.strokeStyle = `rgba(${rgb}, ${backAlpha.toFixed(3)})`;
  ctx.lineWidth = Math.max(0.85, lineWidth * 0.78);
  if (dashedBack) ctx.setLineDash([3, 6]);
  ctx.beginPath();
  let penDown = false;
  for (let i = 0; i <= pts.length; i++) {
    const a = pts[i % pts.length];
    const b = pts[(i + 1) % pts.length];
    if (a.z < 0 && b.z < 0) {
      if (!penDown) {
        ctx.moveTo(a.x, a.y);
        penDown = true;
      }
      ctx.lineTo(b.x, b.y);
    } else {
      penDown = false;
    }
  }
  ctx.stroke();
  ctx.setLineDash([]);

  // Front hemisphere soft luminous outer glow
  if (glowAlpha > 0.01) {
    ctx.strokeStyle = `rgba(${rgb}, ${glowAlpha.toFixed(3)})`;
    ctx.lineWidth = glowWidth;
    ctx.beginPath();
    penDown = false;
    for (let i = 0; i <= pts.length; i++) {
      const a = pts[i % pts.length];
      const b = pts[(i + 1) % pts.length];
      if (a.z >= 0 || b.z >= 0) {
        if (!penDown) {
          ctx.moveTo(a.x, a.y);
          penDown = true;
        }
        ctx.lineTo(b.x, b.y);
      } else {
        penDown = false;
      }
    }
    ctx.stroke();
  }

  // Front hemisphere crisp drafting stroke
  ctx.strokeStyle = `rgba(${rgb}, ${frontAlpha.toFixed(3)})`;
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  penDown = false;
  for (let i = 0; i <= pts.length; i++) {
    const a = pts[i % pts.length];
    const b = pts[(i + 1) % pts.length];
    if (a.z >= 0 || b.z >= 0) {
      if (!penDown) {
        ctx.moveTo(a.x, a.y);
        penDown = true;
      }
      ctx.lineTo(b.x, b.y);
    } else {
      penDown = false;
    }
  }
  ctx.stroke();
  ctx.restore();
}

function buildRingPoints(samples, radiusScale, pointFn, cx, cy, radius, cosY, sinY, cosX, sinX, fov) {
  const out = new Array(samples);
  for (let i = 0; i < samples; i++) {
    const a = (i / samples) * Math.PI * 2;
    const p = pointFn(a, radiusScale);
    out[i] = projectSpherePoint(p[0], p[1], p[2], cx, cy, radius, cosY, sinY, cosX, sinX, fov);
  }
  return out;
}

function drawAtlasFrame(now) {
  if (atlasCtx && currentView === 'overview') {
    const t = now * 0.001;
    const base = getAtlasCenter();
    sphereZoom += (targetSphereZoom - sphereZoom) * 0.12;
    sphereFlare *= 0.94;
    const cx = base.cx;
    const cy = base.cy;
    const radius = atlasMode === 'orbit' ? base.radius * sphereZoom : base.radius;

    // Gentle cursor-reactive gimbal tilt
    const hasCursor = mouseX > -100 && mouseY > -100;
    const targetTiltX = hasCursor ? Math.max(-0.22, Math.min(0.22, (mouseY - cy) / Math.max(260, radius * 2.1) * 0.22)) : 0;
    const targetTiltY = hasCursor ? Math.max(-0.22, Math.min(0.22, (mouseX - cx) / Math.max(260, radius * 2.1) * 0.22)) : 0;
    gimbalTiltX += (targetTiltX - gimbalTiltX) * 0.08;
    gimbalTiltY += (targetTiltY - gimbalTiltY) * 0.08;

    atlasCtx.clearRect(0, 0, atlasW, atlasH);

    // 1. Subtle archival drafting specks on Chalk paper
    for (const s of bgStars) {
      const sx = s.u * atlasW;
      const sy = s.v * atlasH;
      const pulse = prefersReducedMotion.matches ? 1 : 0.72 + 0.28 * Math.sin(t * 1.4 + s.twinkle);
      atlasCtx.fillStyle = `rgba(98, 108, 120, ${(s.a * 0.65 * pulse).toFixed(3)})`;
      atlasCtx.beginPath();
      atlasCtx.arc(sx, sy, s.r, 0, Math.PI * 2);
      atlasCtx.fill();
    }

    // Update orbital rotation early so the 3D armillary cage & nodes stay frame-locked
    let cosY = 1;
    let sinY = 0;
    let cosX = 1;
    let sinX = 0;
    const fov = radius * 3.1;

    if (atlasMode === 'orbit') {
      if (targetRotY !== null && targetRotX !== null) {
        let dY = ((targetRotY - rotY + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
        rotY += dY * 0.085;
        rotX += (targetRotX - rotX) * 0.085;
        if (Math.abs(dY) < 0.008 && Math.abs(targetRotX - rotX) < 0.008) {
          targetRotY = null;
          targetRotX = null;
        }
      } else if (!isDraggingAtlas && !prefersReducedMotion.matches) {
        if (hoveredIdx === -1) {
          velY = velY * 0.96 + 0.0022 * 0.04;
          velX *= 0.94;
          rotY += velY;
          rotX = Math.max(-0.95, Math.min(0.95, rotX + velX));
        } else {
          velY *= 0.85;
          velX *= 0.85;
        }
      }
      cosY = Math.cos(rotY);
      sinY = Math.sin(rotY);
      cosX = Math.cos(rotX);
      sinX = Math.sin(rotX);
    }

    // 2. Luminous 3D Armillary Sphere Atmosphere, Glass Orb & Rotating Celestial Rings
    if (atlasMode === 'orbit') {
      const breath = prefersReducedMotion.matches ? 1 : 0.94 + 0.06 * Math.sin(t * 1.6);
      const flareBoost = 1 + sphereFlare * 0.55;
      const cursorDist = hasCursor ? Math.hypot(mouseX - cx, mouseY - cy) : 9999;
      const prox = Math.max(0, 1 - cursorDist / (radius * 1.7));

      // 2a. Soft luminous outer atmospheric glow (Petrol Teal + warm Ochre aura)
      const outerAura = atlasCtx.createRadialGradient(cx, cy, radius * 0.18, cx, cy, radius * 1.56);
      outerAura.addColorStop(0, `rgba(0, 105, 125, ${(0.18 * breath * flareBoost + prox * 0.06).toFixed(3)})`);
      outerAura.addColorStop(0.45, `rgba(0, 105, 125, ${(0.08 * breath * flareBoost).toFixed(3)})`);
      outerAura.addColorStop(0.72, `rgba(133, 90, 0, ${(0.045 * breath).toFixed(3)})`);
      outerAura.addColorStop(1, 'rgba(243, 241, 236, 0)');
      atlasCtx.fillStyle = outerAura;
      atlasCtx.beginPath();
      atlasCtx.arc(cx, cy, radius * 1.56, 0, Math.PI * 2);
      atlasCtx.fill();

      // 2b. Translucent illuminated glass sphere body + Fresnel rim
      const specX = cx - radius * 0.30 + gimbalTiltY * radius * 0.45;
      const specY = cy - radius * 0.32 + gimbalTiltX * radius * 0.45;
      const orbFill = atlasCtx.createRadialGradient(specX, specY, radius * 0.04, cx, cy, radius * 1.03);
      orbFill.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
      orbFill.addColorStop(0.42, 'rgba(255, 255, 255, 0.18)');
      orbFill.addColorStop(0.78, `rgba(0, 105, 125, ${(0.075 + prox * 0.045).toFixed(3)})`);
      orbFill.addColorStop(0.95, `rgba(0, 105, 125, ${(0.16 + sphereFlare * 0.14).toFixed(3)})`);
      orbFill.addColorStop(1, 'rgba(0, 105, 125, 0.01)');
      atlasCtx.fillStyle = orbFill;
      atlasCtx.beginPath();
      atlasCtx.arc(cx, cy, radius * 1.03, 0, Math.PI * 2);
      atlasCtx.fill();

      // 2c. Fixed outer azimuthal horizon bezel with 72 compass degree ticks
      atlasCtx.save();
      atlasCtx.translate(cx, cy);

      // Soft outer halo stroke
      atlasCtx.strokeStyle = `rgba(0, 105, 125, ${(0.10 + sphereFlare * 0.16 + prox * 0.08).toFixed(3)})`;
      atlasCtx.lineWidth = 7;
      atlasCtx.beginPath();
      atlasCtx.arc(0, 0, radius * 1.18, 0, Math.PI * 2);
      atlasCtx.stroke();

      // Outer drafting bezel (#D6D1C5 + subtle teal sheen)
      atlasCtx.strokeStyle = 'rgba(0, 105, 125, 0.32)';
      atlasCtx.lineWidth = 1.25;
      atlasCtx.beginPath();
      atlasCtx.arc(0, 0, radius * 1.18, 0, Math.PI * 2);
      atlasCtx.stroke();

      // Secondary crisp outer ochre hairline
      atlasCtx.strokeStyle = 'rgba(133, 90, 0, 0.24)';
      atlasCtx.lineWidth = 0.9;
      atlasCtx.beginPath();
      atlasCtx.arc(0, 0, radius * 1.225, 0, Math.PI * 2);
      atlasCtx.stroke();

      // 72 fine compass ticks around horizon bezel
      const tickBase = radius * 1.15;
      for (let i = 0; i < 72; i++) {
        const ang = (i / 72) * Math.PI * 2 - Math.PI / 2;
        const isMajor = i % 9 === 0;
        const isCardinal = i % 18 === 0;
        const len = isCardinal ? 11 : isMajor ? 7.5 : 3.8;
        atlasCtx.strokeStyle = isCardinal
          ? i === 0
            ? 'rgba(184, 57, 27, 0.9)'
            : 'rgba(133, 90, 0, 0.72)'
          : isMajor
            ? 'rgba(0, 105, 125, 0.48)'
            : 'rgba(133, 90, 0, 0.24)';
        atlasCtx.lineWidth = isCardinal ? 1.7 : isMajor ? 1.15 : 0.8;
        atlasCtx.beginPath();
        atlasCtx.moveTo(Math.cos(ang) * tickBase, Math.sin(ang) * tickBase);
        atlasCtx.lineTo(Math.cos(ang) * (tickBase + len), Math.sin(ang) * (tickBase + len));
        atlasCtx.stroke();
      }

      // Cardinal drafting labels (North in #B8391B Terracotta, E/S/W in #855A00 Ochre)
      atlasCtx.font = '700 10px ui-monospace, SFMono-Regular, Menlo, monospace';
      atlasCtx.textAlign = 'center';
      atlasCtx.textBaseline = 'middle';
      const labelR = radius * 1.285;
      atlasCtx.fillStyle = '#B8391B';
      atlasCtx.fillText('000° N', 0, -labelR);
      atlasCtx.fillStyle = '#855A00';
      atlasCtx.fillText('180° S', 0, labelR);
      atlasCtx.fillText('090° E', labelR + 10, 0);
      atlasCtx.fillText('270° W', -labelR - 10, 0);

      // Slow counter-rotating subtle crosshair ticks on outer limb
      const slowA = prefersReducedMotion.matches ? 0 : t * 0.12;
      atlasCtx.strokeStyle = 'rgba(0, 105, 125, 0.34)';
      atlasCtx.lineWidth = 1.6;
      for (let q = 0; q < 4; q++) {
        const arcStart = slowA + (q * Math.PI) / 2 - 0.18;
        atlasCtx.beginPath();
        atlasCtx.arc(0, 0, radius * 1.075, arcStart, arcStart + 0.36);
        atlasCtx.stroke();
      }
      atlasCtx.restore();

      // 2d. True 3D Rotating Armillary Cage (Latitude parallels + Meridian great circles)
      const samples = 64;
      // Latitude parallels at -42°, 0° (Equator), +42°
      const lats = [
        { deg: -42, rgb: '0, 105, 125', front: 0.28, back: 0.08, lw: 0.95, glow: 0.08 },
        { deg: 0, rgb: '0, 105, 125', front: 0.62, back: 0.16, lw: 1.45, glow: 0.20 },
        { deg: 42, rgb: '0, 105, 125', front: 0.28, back: 0.08, lw: 0.95, glow: 0.08 }
      ];
      for (const lat of lats) {
        const phi = (lat.deg * Math.PI) / 180;
        const rr = Math.cos(phi);
        const yy = Math.sin(phi);
        const pts = buildRingPoints(
          samples,
          1.0,
          a => [Math.cos(a) * rr, yy, Math.sin(a) * rr],
          cx, cy, radius, cosY, sinY, cosX, sinX, fov
        );
        drawArmillaryRing(atlasCtx, pts, lat.rgb, {
          frontAlpha: Math.min(0.95, lat.front + sphereFlare * 0.2 + prox * 0.1),
          backAlpha: lat.back,
          lineWidth: lat.lw,
          glowWidth: lat.deg === 0 ? 7 : 3.5,
          glowAlpha: lat.glow + sphereFlare * 0.14,
          dashedBack: lat.deg !== 0
        });
      }

      // 3 Meridian Great Circles spaced 60° apart
      for (let m = 0; m < 3; m++) {
        const mAng = (m * Math.PI) / 3;
        const cm = Math.cos(mAng);
        const sm = Math.sin(mAng);
        const pts = buildRingPoints(
          samples,
          1.0,
          a => [Math.cos(a) * cm, Math.sin(a), Math.cos(a) * sm],
          cx, cy, radius, cosY, sinY, cosX, sinX, fov
        );
        drawArmillaryRing(atlasCtx, pts, '0, 105, 125', {
          frontAlpha: 0.26 + prox * 0.08 + sphereFlare * 0.14,
          backAlpha: 0.08,
          lineWidth: 0.95,
          glowWidth: 4,
          glowAlpha: 0.07 + sphereFlare * 0.10,
          dashedBack: true
        });
      }

      // 2e. Tilted 23.5° Brass Ecliptic Band (Burnished Ochre #855A00) with 3D ticks + traveling bead
      const obliq = (23.5 * Math.PI) / 180;
      const co = Math.cos(obliq);
      const so = Math.sin(obliq);
      const eclipticPts = buildRingPoints(
        72,
        1.055,
        (a, s) => {
          const x = Math.cos(a) * s;
          const z = Math.sin(a) * s;
          return [x, z * so, z * co];
        },
        cx, cy, radius, cosY, sinY, cosX, sinX, fov
      );
      drawArmillaryRing(atlasCtx, eclipticPts, '133, 90, 0', {
        frontAlpha: Math.min(0.95, 0.68 + sphereFlare * 0.2 + prox * 0.12),
        backAlpha: 0.16,
        lineWidth: 1.55,
        glowWidth: 7.5,
        glowAlpha: 0.19 + sphereFlare * 0.16
      });

      // 3D degree ticks projected along the front half of the ecliptic
      atlasCtx.save();
      for (let i = 0; i < 36; i++) {
        const a = (i / 36) * Math.PI * 2;
        const innerP = projectSpherePoint(
          Math.cos(a) * 1.03,
          Math.sin(a) * 1.03 * so,
          Math.sin(a) * 1.03 * co,
          cx, cy, radius, cosY, sinY, cosX, sinX, fov
        );
        const outerS = i % 3 === 0 ? 1.09 : 1.072;
        const outerP = projectSpherePoint(
          Math.cos(a) * outerS,
          Math.sin(a) * outerS * so,
          Math.sin(a) * outerS * co,
          cx, cy, radius, cosY, sinY, cosX, sinX, fov
        );
        if (outerP.z > -0.15) {
          const ta = Math.max(0.12, (outerP.z + 0.15) * 0.65);
          atlasCtx.strokeStyle = i % 9 === 0 ? `rgba(184, 57, 27, ${ta.toFixed(3)})` : `rgba(133, 90, 0, ${(ta * 0.72).toFixed(3)})`;
          atlasCtx.lineWidth = i % 3 === 0 ? 1.2 : 0.8;
          atlasCtx.beginPath();
          atlasCtx.moveTo(innerP.x, innerP.y);
          atlasCtx.lineTo(outerP.x, outerP.y);
          atlasCtx.stroke();
        }
      }
      atlasCtx.restore();

      // Glowing solar transit bead gliding along the ecliptic band
      const beadAng = prefersReducedMotion.matches ? 0.6 : t * 0.42;
      const bead = projectSpherePoint(
        Math.cos(beadAng) * 1.055,
        Math.sin(beadAng) * 1.055 * so,
        Math.sin(beadAng) * 1.055 * co,
        cx, cy, radius, cosY, sinY, cosX, sinX, fov
      );
      if (bead.z > -0.35) {
        const bg = atlasCtx.createRadialGradient(bead.x, bead.y, 1, bead.x, bead.y, 16);
        bg.addColorStop(0, 'rgba(184, 57, 27, 0.82)');
        bg.addColorStop(0.45, 'rgba(133, 90, 0, 0.28)');
        bg.addColorStop(1, 'rgba(133, 90, 0, 0)');
        atlasCtx.fillStyle = bg;
        atlasCtx.beginPath();
        atlasCtx.arc(bead.x, bead.y, 16, 0, Math.PI * 2);
        atlasCtx.fill();
        atlasCtx.fillStyle = '#FFFFFF';
        atlasCtx.beginPath();
        atlasCtx.arc(bead.x, bead.y, 2.8 * bead.persp, 0, Math.PI * 2);
        atlasCtx.fill();
      }

      // 2f. Counter-rotating Inner Auxiliary Gyroscope Ring (cursor-tilted!)
      const gSpin = prefersReducedMotion.matches ? 0.5 : -t * 0.36;
      const gCosY = Math.cos(rotY * 0.55 + gSpin + gimbalTiltY * 1.6);
      const gSinY = Math.sin(rotY * 0.55 + gSpin + gimbalTiltY * 1.6);
      const gCosX = Math.cos(rotX * 0.65 + 0.52 + gimbalTiltX * 1.8);
      const gSinX = Math.sin(rotX * 0.65 + 0.52 + gimbalTiltX * 1.8);
      const gyroPts = buildRingPoints(
        56,
        0.58,
        (a, s) => [Math.cos(a) * s, Math.sin(a) * s * 0.32, Math.sin(a) * s * 0.94],
        cx, cy, radius, gCosY, gSinY, gCosX, gSinX, fov
      );
      drawArmillaryRing(atlasCtx, gyroPts, '184, 57, 27', {
        frontAlpha: 0.44 + sphereFlare * 0.25 + prox * 0.14,
        backAlpha: 0.10,
        lineWidth: 1.15,
        glowWidth: 5.5,
        glowAlpha: 0.13 + sphereFlare * 0.14
      });

      // Second tiny perpendicular core ring
      const gyroPts2 = buildRingPoints(
        48,
        0.34,
        (a, s) => [Math.cos(a) * s, Math.sin(a) * s, 0],
        cx, cy, radius, gCosY, gSinY, -gCosX, -gSinX, fov
      );
      drawArmillaryRing(atlasCtx, gyroPts2, '0, 105, 125', {
        frontAlpha: 0.52 + sphereFlare * 0.2,
        backAlpha: 0.12,
        lineWidth: 1.05,
        glowWidth: 4.5,
        glowAlpha: 0.16 + sphereFlare * 0.12
      });

      // 2g. Orbiting 3D Luminous Micro-Motes around the armillary shell
      for (const m of orbitMotes) {
        const ma = prefersReducedMotion.matches ? 0 : t * m.speed;
        const cM = Math.cos(ma);
        const sM = Math.sin(ma);
        const mx = (m.ux * cM + m.uz * sM) * m.r;
        const mz = (-m.ux * sM + m.uz * cM) * m.r;
        const my = m.uy * m.r;
        const pm = projectSpherePoint(mx, my, mz, cx, cy, radius, cosY, sinY, cosX, sinX, fov);
        const mPulse = prefersReducedMotion.matches ? 1 : 0.6 + 0.4 * Math.sin(t * 2.4 + m.phase);
        const mAlpha = (pm.z > 0 ? 0.62 : 0.22) * mPulse;
        const mRgb = m.tone === 'hard' ? '184, 57, 27' : m.tone === 'sent' ? '133, 90, 0' : '0, 105, 125';

        atlasCtx.fillStyle = `rgba(${mRgb}, ${(mAlpha * 0.26).toFixed(3)})`;
        atlasCtx.beginPath();
        atlasCtx.arc(pm.x, pm.y, m.size * 3.1 * pm.persp, 0, Math.PI * 2);
        atlasCtx.fill();

          atlasCtx.fill();

        atlasCtx.fillStyle = `rgba(${mRgb}, ${mAlpha.toFixed(3)})`;
        atlasCtx.beginPath();
        atlasCtx.arc(pm.x, pm.y, m.size * pm.persp, 0, Math.PI * 2);
        atlasCtx.fill();
      }

      // 2h. Glowing Core Astrolabe Pivot
      const coreGlow = atlasCtx.createRadialGradient(cx, cy, 1, cx, cy, 24);
      coreGlow.addColorStop(0, `rgba(0, 105, 125, ${(0.34 + sphereFlare * 0.25).toFixed(3)})`);
      coreGlow.addColorStop(0.5, 'rgba(133, 90, 0, 0.12)');
      coreGlow.addColorStop(1, 'rgba(0, 105, 125, 0)');
      atlasCtx.fillStyle = coreGlow;
      atlasCtx.beginPath();
      atlasCtx.arc(cx, cy, 24, 0, Math.PI * 2);
      atlasCtx.fill();

      atlasCtx.save();
      atlasCtx.translate(cx, cy);
      atlasCtx.strokeStyle = 'rgba(0, 105, 125, 0.65)';
      atlasCtx.lineWidth = 1.2;
      atlasCtx.beginPath();
      atlasCtx.moveTo(-11, 0);
      atlasCtx.lineTo(11, 0);
      atlasCtx.moveTo(0, -11);
      atlasCtx.lineTo(0, 11);
      atlasCtx.stroke();
      atlasCtx.fillStyle = '#FFFFFF';
      atlasCtx.strokeStyle = '#00697D';
      atlasCtx.beginPath();
      atlasCtx.arc(0, 0, 3.2, 0, Math.PI * 2);
      atlasCtx.fill();
      atlasCtx.stroke();
      atlasCtx.restore();
    } else if (atlasMode === 'blueprint') {
      const L = getBlueprintLayout();
      const { cols, rows, plateX, plateY, plateW, plateH } = L;
      const activeBlueIdx = hoveredIdx !== -1 ? hoveredIdx : lockedIdx;
      const activeCol = activeBlueIdx % cols;
      const activeRow = Math.floor(activeBlueIdx / cols);
      const activeProj = projects[activeBlueIdx] || projects[0];
      const activeNodeObj = nodes[activeBlueIdx];

      // 1. Subtle 2-tier archival drafting grid across full canvas
      const minor = 32;
      const major = 128;
      atlasCtx.strokeStyle = 'rgba(214, 209, 197, 0.34)';
      atlasCtx.lineWidth = 0.75;
      for (let gx = (atlasW % minor) / 2; gx < atlasW; gx += minor) {
        atlasCtx.beginPath();
        atlasCtx.moveTo(gx, 0);
        atlasCtx.lineTo(gx, atlasH);
        atlasCtx.stroke();
      }
      for (let gy = (atlasH % minor) / 2; gy < atlasH; gy += minor) {
        atlasCtx.beginPath();
        atlasCtx.moveTo(0, gy);
        atlasCtx.lineTo(atlasW, gy);
        atlasCtx.stroke();
      }
      atlasCtx.strokeStyle = 'rgba(0, 105, 125, 0.13)';
      atlasCtx.lineWidth = 1;
      for (let gx = (atlasW % major) / 2; gx < atlasW; gx += major) {
        atlasCtx.beginPath();
        atlasCtx.moveTo(gx, 0);
        atlasCtx.lineTo(gx, atlasH);
        atlasCtx.stroke();
      }
      for (let gy = (atlasH % major) / 2; gy < atlasH; gy += major) {
        atlasCtx.beginPath();
        atlasCtx.moveTo(0, gy);
        atlasCtx.lineTo(atlasW, gy);
        atlasCtx.stroke();
      }

      // Faint crosshair ticks at major intersections
      atlasCtx.strokeStyle = 'rgba(0, 105, 125, 0.16)';
      atlasCtx.lineWidth = 0.8;
      for (let gx = (atlasW % major) / 2; gx < atlasW; gx += major) {
        for (let gy = (atlasH % major) / 2; gy < atlasH; gy += major) {
          atlasCtx.beginPath();
          atlasCtx.moveTo(gx - 4, gy);
          atlasCtx.lineTo(gx + 4, gy);
          atlasCtx.moveTo(gx, gy - 4);
          atlasCtx.lineTo(gx, gy + 4);
          atlasCtx.stroke();
        }
      }

      // 2. Soft backlit glow behind the full-height 3×6 Schematic Plate
      const plateGlow = atlasCtx.createRadialGradient(
        plateX + plateW * 0.5,
        plateY + plateH * 0.45,
        40,
        plateX + plateW * 0.5,
        plateY + plateH * 0.45,
        Math.max(plateW, plateH) * 0.72
      );
      plateGlow.addColorStop(0, 'rgba(0, 105, 125, 0.12)');
      plateGlow.addColorStop(0.65, 'rgba(133, 90, 0, 0.04)');
      plateGlow.addColorStop(1, 'rgba(243, 241, 236, 0)');
      atlasCtx.fillStyle = plateGlow;
      atlasCtx.beginPath();
      atlasCtx.roundRect(plateX - 28, plateY - 24, plateW + 56, plateH + 48, 28);
      atlasCtx.fill();

      // 3. Full-Height Translucent Architectural Schematic Sheet
      atlasCtx.save();
      atlasCtx.fillStyle = 'rgba(255, 255, 255, 0.58)';
      atlasCtx.beginPath();
      atlasCtx.roundRect(plateX, plateY, plateW, plateH, 16);
      atlasCtx.fill();
      atlasCtx.strokeStyle = 'rgba(0, 105, 125, 0.34)';
      atlasCtx.lineWidth = 1.25;
      atlasCtx.stroke();

      // Inner Ochre hairline frame
      atlasCtx.strokeStyle = 'rgba(133, 90, 0, 0.22)';
      atlasCtx.lineWidth = 0.85;
      atlasCtx.beginPath();
      atlasCtx.roundRect(plateX + 6, plateY + 6, plateW - 12, plateH - 12, 11);
      atlasCtx.stroke();

      // Four Corner Registration L-Brackets
      const bk = 15;
      const plateCorners = [
        [plateX - 5, plateY - 5, 1, 1, '#B8391B'],
        [plateX + plateW + 5, plateY - 5, -1, 1, '#00697D'],
        [plateX - 5, plateY + plateH + 5, 1, -1, '#00697D'],
        [plateX + plateW + 5, plateY + plateH + 5, -1, -1, '#855A00']
      ];
      for (const [bx, by, dx, dy, color] of plateCorners) {
        atlasCtx.strokeStyle = color;
        atlasCtx.lineWidth = 1.8;
        atlasCtx.beginPath();
        atlasCtx.moveTo(bx, by + dy * bk);
        atlasCtx.lineTo(bx, by);
        atlasCtx.lineTo(bx + dx * bk, by);
        atlasCtx.stroke();
      }

      // Plate Header Stamp
      atlasCtx.font = '700 10px ui-monospace, SFMono-Regular, Menlo, monospace';
      atlasCtx.textAlign = 'left';
      atlasCtx.textBaseline = 'middle';
      atlasCtx.fillStyle = '#00697D';
      atlasCtx.fillText(L.isWide ? 'FIG. 02  ·  3×6 SCHEMATIC MATRIX' : 'FIG. 02  ·  INDEX MATRIX', plateX + 18, plateY + 23);
      atlasCtx.textAlign = 'right';
      atlasCtx.fillStyle = '#855A00';
      atlasCtx.fillText(`${String(projects.length).padStart(2, '0')} BUILDS`, plateX + plateW - 18, plateY + 23);

      // Subtle divider under header stamp
      atlasCtx.strokeStyle = 'rgba(214, 209, 197, 0.85)';
      atlasCtx.lineWidth = 1;
      atlasCtx.beginPath();
      atlasCtx.moveTo(plateX + 16, plateY + 38);
      atlasCtx.lineTo(plateX + plateW - 16, plateY + 38);
      atlasCtx.stroke();

      // 4. Coordinate Rulers: COL A..C (top) & R01..R06 (left)
      atlasCtx.font = '700 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      atlasCtx.textBaseline = 'middle';
      for (let c = 0; c < cols; c++) {
        const { tx } = getBlueprintTarget(c);
        const isAct = c === activeCol;
        const letter = String.fromCharCode(65 + c);
        atlasCtx.textAlign = 'center';
        atlasCtx.fillStyle = isAct ? '#B8391B' : '#626C78';
        atlasCtx.fillText(L.isWide ? `COL ${letter}` : letter, tx, plateY - 12);
        atlasCtx.strokeStyle = isAct ? '#B8391B' : 'rgba(133, 90, 0, 0.35)';
        atlasCtx.lineWidth = isAct ? 1.6 : 1;
        atlasCtx.beginPath();
        atlasCtx.moveTo(tx, plateY - 4);
        atlasCtx.lineTo(tx, plateY + 4);
        atlasCtx.stroke();
      }
      for (let r = 0; r < rows; r++) {
        const { ty } = getBlueprintTarget(r * cols);
        const isAct = r === activeRow;
        atlasCtx.textAlign = 'right';
        atlasCtx.fillStyle = isAct ? '#B8391B' : '#626C78';
        atlasCtx.fillText(`R0${r + 1}`, plateX - 10, ty);
        atlasCtx.strokeStyle = isAct ? '#B8391B' : 'rgba(133, 90, 0, 0.35)';
        atlasCtx.lineWidth = isAct ? 1.6 : 1;
        atlasCtx.beginPath();
        atlasCtx.moveTo(plateX - 4, ty);
        atlasCtx.lineTo(plateX + 4, ty);
        atlasCtx.stroke();
      }

      // 5. Spacious Full-Height Schematic Bay Cards (3×6 on desktop)
      if (L.isWide) {
          const bayW = Math.min(138, Math.floor((plateW - 56) / cols) - 6);
          const bayH = 82;
          for (let idx = 0; idx < projects.length; idx++) {
            const p = projects[idx];
            const n = nodes[idx];
            const { tx, ty } = getBlueprintTarget(idx);
            const col = idx % cols;
            const row = Math.floor(idx / cols);
            const isAct = idx === activeBlueIdx;
            const match = n ? nodeMatchesFilter(n) : true;
            const catCol =
              p.category === 'business'
                ? '#00697D'
                : p.category === 'worlds'
                  ? '#B8391B'
                  : '#1B7A48';
            const bx = tx - bayW / 2;
            const by = ty - 26;

            atlasCtx.save();
            atlasCtx.globalAlpha = match ? 1 : 0.24;

            // Subtle card lift glow when active
            if (isAct) {
              atlasCtx.shadowColor = 'rgba(0, 105, 125, 0.22)';
              atlasCtx.shadowBlur = 16;
              atlasCtx.shadowOffsetY = 4;
            }

            atlasCtx.fillStyle = isAct ? '#FFFFFF' : 'rgba(255, 255, 255, 0.80)';
            atlasCtx.beginPath();
            atlasCtx.roundRect(bx, by, bayW, bayH, 10);
            atlasCtx.fill();
            atlasCtx.shadowBlur = 0;
            atlasCtx.shadowOffsetY = 0;

            atlasCtx.strokeStyle = isAct ? '#B8391B' : 'rgba(214, 209, 197, 0.96)';
            atlasCtx.lineWidth = isAct ? 1.65 : 1;
            atlasCtx.stroke();

            // Category accent bar along top-left edge
            atlasCtx.fillStyle = isAct ? '#B8391B' : catCol;
            atlasCtx.beginPath();
            atlasCtx.roundRect(bx + 10, by + 7, 20, 2.8, 999);
            atlasCtx.fill();

            // Grid coordinate stamp (e.g. A·1) in top-right of bay
            atlasCtx.font = '700 8.5px ui-monospace, SFMono-Regular, Menlo, monospace';
            atlasCtx.textAlign = 'right';
            atlasCtx.textBaseline = 'middle';
            atlasCtx.fillStyle = isAct ? '#B8391B' : '#626C78';
            atlasCtx.fillText(`${String.fromCharCode(65 + col)}·${row + 1}`, bx + bayW - 9, by + 10);

            // Clean status micro-tag centered below the pill with generous breathing room
            atlasCtx.font = '600 8px ui-monospace, SFMono-Regular, Menlo, monospace';
            atlasCtx.textAlign = 'center';
            atlasCtx.fillStyle = isAct ? '#00697D' : '#626C78';
            const shortStat = /live/i.test(p.status)
              ? 'LIVE'
              : /proto/i.test(p.status)
                ? 'PROTOTYPE'
                : /demo/i.test(p.status)
                  ? 'DEMO'
                  : 'BUILD';
            atlasCtx.fillText(shortStat, tx, by + bayH - 10);
            atlasCtx.restore();
          }

          // 6. Upper-Right Live Architectural Title Block & Cluster Telemetry Sheet
          // Aligned flush with the Telemetry HUD card directly underneath!
          const px = L.panelX;
          const py = L.panelY;
          const pw = L.panelW;
          const ph = L.panelH;

          const bizN = projects.filter(p => p.category === 'business').length;
          const clsN = projects.filter(p => p.category === 'learning').length;
          const wrdN = projects.filter(p => p.category === 'worlds').length;
          const liveN = projects.filter(p => /live/i.test(p.status)).length;
          const protoN = projects.filter(p => /proto|demo/i.test(p.status)).length;

          // Soft backing shadow
          atlasCtx.save();
          atlasCtx.shadowColor = 'rgba(21, 25, 30, 0.06)';
          atlasCtx.shadowBlur = 20;
          atlasCtx.shadowOffsetY = 8;
          atlasCtx.fillStyle = 'rgba(255, 255, 255, 0.96)';
        atlasCtx.beginPath();
        atlasCtx.roundRect(px, py, pw, ph, 16);
        atlasCtx.fill();
        atlasCtx.shadowBlur = 0;
        atlasCtx.shadowOffsetY = 0;

        atlasCtx.strokeStyle = 'rgba(0, 105, 125, 0.34)';
        atlasCtx.lineWidth = 1.2;
        atlasCtx.stroke();

        // Connector bus line dropping from Title Block straight into the Telemetry HUD below
        atlasCtx.strokeStyle = 'rgba(184, 57, 27, 0.45)';
        atlasCtx.lineWidth = 1.4;
        atlasCtx.setLineDash([3, 4]);
        atlasCtx.beginPath();
        atlasCtx.moveTo(px + pw * 0.5, py + ph);
        atlasCtx.lineTo(px + pw * 0.5, py + ph + 18);
        atlasCtx.stroke();
        atlasCtx.setLineDash([]);

        // Title Block Header
        atlasCtx.font = '700 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        atlasCtx.textAlign = 'left';
        atlasCtx.textBaseline = 'middle';
        atlasCtx.fillStyle = '#00697D';
        atlasCtx.fillText('TITLE BLOCK  ·  SHEET 02 / 03', px + 18, py + 22);

        // Live active coordinate pill in top-right
        const coordLabel = `${String.fromCharCode(65 + activeCol)}·${activeRow + 1} · ${String(activeNodeObj?.bearing ?? 24).padStart(3, '0')}°`;
        const cw = atlasCtx.measureText(coordLabel).width + 16;
        atlasCtx.fillStyle = '#B8391B';
        atlasCtx.beginPath();
        atlasCtx.roundRect(px + pw - 18 - cw, py + 12, cw, 20, 999);
        atlasCtx.fill();
        atlasCtx.fillStyle = '#FFFFFF';
        atlasCtx.textAlign = 'center';
        atlasCtx.fillText(coordLabel, px + pw - 18 - cw / 2, py + 22);

        // Hairline rule
        atlasCtx.strokeStyle = '#D6D1C5';
        atlasCtx.lineWidth = 1;
        atlasCtx.beginPath();
        atlasCtx.moveTo(px + 18, py + 40);
        atlasCtx.lineTo(px + pw - 18, py + 40);
        atlasCtx.stroke();

        // Cluster Distribution Horizontal Bar Chart (left 64% of panel)
        const barX = px + 18;
        const barW = pw - 134;
        const bars = [
          { label: 'CLASSROOM', count: clsN, color: '#1B7A48', rgb: '27, 122, 72' },
          { label: 'BUSINESS', count: bizN, color: '#00697D', rgb: '0, 105, 125' },
          { label: 'WORLDS', count: wrdN, color: '#B8391B', rgb: '184, 57, 27' }
        ];
        bars.forEach((b, i) => {
          const by = py + 62 + i * 38;
          const pct = Math.round((b.count / projects.length) * 100);
          atlasCtx.font = '700 9px ui-monospace, SFMono-Regular, Menlo, monospace';
          atlasCtx.textAlign = 'left';
          atlasCtx.fillStyle = '#15191E';
          atlasCtx.fillText(b.label, barX, by);
          atlasCtx.textAlign = 'right';
          atlasCtx.fillStyle = '#626C78';
          atlasCtx.fillText(`${String(b.count).padStart(2, '0')} · ${pct}%`, barX + barW, by);

          // Track
          atlasCtx.fillStyle = '#EAE7DF';
          atlasCtx.beginPath();
          atlasCtx.roundRect(barX, by + 11, barW, 8, 999);
          atlasCtx.fill();

          // Filled glowing bar
          const fw = Math.max(10, (b.count / projects.length) * barW);
          atlasCtx.fillStyle = b.color;
          atlasCtx.beginPath();
          atlasCtx.roundRect(barX, by + 11, fw, 8, 999);
          atlasCtx.fill();
        });

        // Mini 3×6 Radar Locator (right 36% of panel)
        const radX = px + pw - 96;
        const radY = py + 54;
        const radW = 78;
        const radH = 104;
        atlasCtx.fillStyle = 'rgba(243, 241, 236, 0.85)';
        atlasCtx.strokeStyle = '#D6D1C5';
        atlasCtx.lineWidth = 1;
        atlasCtx.beginPath();
        atlasCtx.roundRect(radX, radY, radW, radH, 8);
        atlasCtx.fill();
        atlasCtx.stroke();

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const ri = r * cols + c;
            if (ri >= projects.length) continue;
            const dx = radX + 16 + c * 23;
            const dy = radY + 13 + r * 15.5;
            const isActDot = ri === activeBlueIdx;
            const dotCol =
              isActDot
                ? '#B8391B'
                : projects[ri].category === 'business'
                  ? '#00697D'
                  : projects[ri].category === 'worlds'
                    ? '#B8391B'
                    : '#1B7A48';
            if (isActDot) {
              atlasCtx.strokeStyle = 'rgba(184, 57, 27, 0.55)';
              atlasCtx.lineWidth = 1.2;
              atlasCtx.beginPath();
              atlasCtx.arc(dx, dy, 6.2 + Math.sin(t * 4) * 0.8, 0, Math.PI * 2);
              atlasCtx.stroke();
            }
            atlasCtx.fillStyle = dotCol;
            atlasCtx.beginPath();
            atlasCtx.arc(dx, dy, isActDot ? 3.5 : 2.3, 0, Math.PI * 2);
            atlasCtx.fill();
          }
        }

        // Bottom 3 Mini-Metric Tiles inside Title Block
        const tileY = py + ph - 68;
        const tileW = (pw - 52) / 3;
        const tileH = 50;
        const metrics = [
          { num: String(liveN).padStart(2, '0'), lbl: 'LIVE SITES', col: '#1B7A48' },
          { num: String(protoN).padStart(2, '0'), lbl: 'PROTOTYPES', col: '#855A00' },
          { num: String(projects.length).padStart(2, '0'), lbl: 'TOTAL BUILDS', col: '#00697D' }
        ];
        metrics.forEach((m, i) => {
          const tx = px + 18 + i * (tileW + 8);
          atlasCtx.fillStyle = '#F3F1EC';
          atlasCtx.strokeStyle = '#D6D1C5';
          atlasCtx.lineWidth = 1;
          atlasCtx.beginPath();
          atlasCtx.roundRect(tx, tileY, tileW, tileH, 9);
          atlasCtx.fill();
          atlasCtx.stroke();

          atlasCtx.font = '700 18px "Fraunces", Georgia, serif';
          atlasCtx.textAlign = 'left';
          atlasCtx.fillStyle = m.col;
          atlasCtx.fillText(m.num, tx + 11, tileY + 20);

          atlasCtx.font = '700 7.5px ui-monospace, SFMono-Regular, Menlo, monospace';
          atlasCtx.fillStyle = '#626C78';
          atlasCtx.fillText(m.lbl, tx + 11, tileY + 37);
        });

        // Horizontal signal bus trace linking active row straight to Title Block
        const activeTarget = getBlueprintTarget(activeBlueIdx);
        atlasCtx.strokeStyle = 'rgba(0, 105, 125, 0.40)';
        atlasCtx.lineWidth = 1.25;
        atlasCtx.setLineDash([4, 5]);
        atlasCtx.beginPath();
        atlasCtx.moveTo(plateX + plateW, activeTarget.ty);
        atlasCtx.lineTo(px, Math.min(py + ph - 18, Math.max(py + 18, activeTarget.ty)));
        atlasCtx.stroke();
        atlasCtx.setLineDash([]);

        atlasCtx.restore();
      }
      atlasCtx.restore();
    } else if (atlasMode === 'physics' && isGravityWell && mouseX > 0) {
      // Luminous Petrol Teal gravity well indicator
      const g = atlasCtx.createRadialGradient(mouseX, mouseY, 4, mouseX, mouseY, 155);
      g.addColorStop(0, 'rgba(0, 105, 125, 0.34)');
      g.addColorStop(0.55, 'rgba(133, 90, 0, 0.08)');
      g.addColorStop(1, 'rgba(0, 105, 125, 0)');
      atlasCtx.fillStyle = g;
      atlasCtx.beginPath();
      atlasCtx.arc(mouseX, mouseY, 155, 0, Math.PI * 2);
      atlasCtx.fill();
    }

    // 3. Update Node Positions by Active Mode
    if (atlasMode === 'orbit') {
      for (const n of nodes) {
        const pn = projectSpherePoint(n.ux, n.uy, n.uz, cx, cy, radius, cosY, sinY, cosX, sinX, fov);
        n.x += (pn.x - n.x) * 0.22;
        n.y += (pn.y - n.y) * 0.22;
        n.depth = pn.z; // -1 (back) to +1 (front)
        n.scale = 0.66 + (pn.z + 1) * 0.32;
      }
    } else if (atlasMode === 'blueprint') {
      for (const n of nodes) {
        const { tx, ty } = getBlueprintTarget(n.idx);
        n.x += (tx - n.x) * 0.14;
        n.y += (ty - n.y) * 0.14;
        n.depth = 0.7;
        n.scale = 1.0;
      }
    } else if (atlasMode === 'physics') {
      const minX = atlasW > 1180 ? 450 : 38;
      const maxX = atlasW - 42;
      const minY = 80;
      const maxY = atlasH - 46;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.vx += (cx - a.x) * 0.0007;
        a.vy += (cy - a.y) * 0.0007;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 1;
          const minDist = atlasW > 1180 ? 92 : 62;
          if (dist < minDist) {
            const push = ((minDist - dist) / minDist) * 0.45;
            const nx = dx / dist;
            const ny = dy / dist;
            a.vx -= nx * push;
            a.vy -= ny * push;
            b.vx += nx * push;
            b.vy += ny * push;
          }
        }

        if (mouseX > 0 && mouseY > 0) {
          const dx = mouseX - a.x;
          const dy = mouseY - a.y;
          const dist = Math.hypot(dx, dy) || 1;
          if (isGravityWell && dist < 340) {
            const pull = 0.55;
            a.vx += (dx / dist) * pull;
            a.vy += (dy / dist) * pull;
          } else if (!isGravityWell && dist < 130) {
            const push = ((130 - dist) / 130) * 1.1;
            a.vx -= (dx / dist) * push;
            a.vy -= (dy / dist) * push;
          }
        }

        a.vx *= 0.965;
        a.vy *= 0.965;
        a.x += a.vx;
        a.y += a.vy;

        if (a.x < minX) { a.x = minX; a.vx = Math.abs(a.vx) * 0.8; }
        if (a.x > maxX) { a.x = maxX; a.vx = -Math.abs(a.vx) * 0.8; }
        if (a.y < minY) { a.y = minY; a.vy = Math.abs(a.vy) * 0.8; }
        if (a.y > maxY) { a.y = maxY; a.vy = -Math.abs(a.vy) * 0.8; }

        if (atlasW > 1180) {
          const hudLeft = atlasW - 442;
          const hudTop = atlasH - 420;
          if (a.x > hudLeft && a.y > hudTop) {
            const penLeft = a.x - hudLeft;
            const penTop = a.y - hudTop;
            if (penLeft < penTop) {
              a.x = hudLeft;
              a.vx = -Math.abs(a.vx) * 0.85 - 0.6;
            } else {
              a.y = hudTop;
              a.vy = -Math.abs(a.vy) * 0.85 - 0.6;
            }
          }
        }
        a.depth = 0.65;
        a.scale = 1.0;
      }
    }

    const activeIdx = hoveredIdx !== -1 ? hoveredIdx : lockedIdx;
    const activeNode = nodes[activeIdx];

    // 4. Draw Glowing Constellation Filaments + Traveling Energy Pulses
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      const aMatch = nodeMatchesFilter(a);
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const bMatch = nodeMatchesFilter(b);
        if (!aMatch || !bMatch) continue;
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        const maxLink = atlasMode === 'blueprint' ? 175 : radius * 0.86;
        if (dist < maxLink) {
          const isHot = i === activeIdx || j === activeIdx;
          const sameCat = a.project.category === b.project.category;
          const ratio = 1 - dist / maxLink;
          const rgb = isHot
            ? '0, 105, 125'
            : sameCat
              ? a.project.category === 'business'
                ? '0, 105, 125'
                : a.project.category === 'worlds'
                  ? '184, 57, 27'
                  : '27, 122, 72'
              : '98, 108, 120';

          // Soft outer luminous glow pass on active / same-cluster filaments
          if (isHot || sameCat) {
            atlasCtx.strokeStyle = `rgba(${rgb}, ${(ratio * (isHot ? 0.24 : 0.11)).toFixed(3)})`;
            atlasCtx.lineWidth = isHot ? 5.2 : 3.2;
            atlasCtx.beginPath();
            atlasCtx.moveTo(a.x, a.y);
            atlasCtx.lineTo(b.x, b.y);
            atlasCtx.stroke();
          }

          // Crisp filament core
          atlasCtx.strokeStyle = `rgba(${rgb}, ${(ratio * (isHot ? 0.78 : sameCat ? 0.42 : 0.18)).toFixed(3)})`;
          atlasCtx.lineWidth = isHot ? 1.5 : sameCat ? 1.2 : 0.75;
          atlasCtx.beginPath();
          atlasCtx.moveTo(a.x, a.y);
          atlasCtx.lineTo(b.x, b.y);
          atlasCtx.stroke();

          // Traveling light spark racing along edges linked to the active star
          if (isHot && !prefersReducedMotion.matches) {
            const u = (t * 0.55 + (i * 0.19 + j * 0.11)) % 1;
            const px = a.x + (b.x - a.x) * u;
            const py = a.y + (b.y - a.y) * u;
            const spark = atlasCtx.createRadialGradient(px, py, 0.5, px, py, 8);
            spark.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
            spark.addColorStop(0.4, 'rgba(0, 105, 125, 0.65)');
            spark.addColorStop(1, 'rgba(0, 105, 125, 0)');
            atlasCtx.fillStyle = spark;
            atlasCtx.beginPath();
            atlasCtx.arc(px, py, 8, 0, Math.PI * 2);
            atlasCtx.fill();
          }
        }
      }
    }

    // 4b. Subtle magnetic hover tether to nearest star when inside the sphere
    if (atlasMode === 'orbit' && hasCursor && !isDraggingAtlas && Math.hypot(mouseX - cx, mouseY - cy) < radius * 1.22) {
      let nearest = null;
      let nearestD = 120;
      for (const n of nodes) {
        if (!nodeMatchesFilter(n)) continue;
        const d = Math.hypot(n.x - mouseX, n.y - mouseY);
        if (d < nearestD) {
          nearestD = d;
          nearest = n;
        }
      }
      if (nearest && nearestD > 16) {
        const ta = (1 - nearestD / 120) * 0.34;
        atlasCtx.strokeStyle = `rgba(0, 105, 125, ${ta.toFixed(3)})`;
        atlasCtx.setLineDash([2, 5]);
        atlasCtx.lineWidth = 1;
        atlasCtx.beginPath();
        atlasCtx.moveTo(mouseX, mouseY);
        atlasCtx.lineTo(nearest.x, nearest.y);
        atlasCtx.stroke();
        atlasCtx.setLineDash([]);
      }
    }

    // 5. Draw Glowing Compass Bearing Sightline to Active/Locked Star
    if (activeNode) {
      if (atlasMode === 'blueprint') {
        const L = getBlueprintLayout();
        // Soft luminous drafting crosshair glow clipped cleanly inside schematic plate
        atlasCtx.strokeStyle = 'rgba(0, 105, 125, 0.14)';
        atlasCtx.lineWidth = 4.5;
        atlasCtx.beginPath();
        atlasCtx.moveTo(activeNode.x, L.plateY);
        atlasCtx.lineTo(activeNode.x, L.plateY + L.plateH);
        atlasCtx.moveTo(L.plateX, activeNode.y);
        atlasCtx.lineTo(L.plateX + L.plateW, activeNode.y);
        atlasCtx.stroke();

        // Crisp dashed Terracotta sightline inside schematic plate
        atlasCtx.strokeStyle = 'rgba(184, 57, 27, 0.52)';
        atlasCtx.lineWidth = 1.15;
        atlasCtx.setLineDash([5, 6]);
        atlasCtx.beginPath();
        atlasCtx.moveTo(activeNode.x, L.plateY);
        atlasCtx.lineTo(activeNode.x, L.plateY + L.plateH);
        atlasCtx.moveTo(L.plateX, activeNode.y);
        atlasCtx.lineTo(L.plateX + L.plateW, activeNode.y);
        atlasCtx.stroke();
        atlasCtx.setLineDash([]);
      } else {
        // Outer luminous beam halo
        const glowGrad = atlasCtx.createLinearGradient(cx, cy, activeNode.x, activeNode.y);
        glowGrad.addColorStop(0, 'rgba(0, 105, 125, 0.08)');
        glowGrad.addColorStop(1, 'rgba(184, 57, 27, 0.28)');
        atlasCtx.strokeStyle = glowGrad;
        atlasCtx.lineWidth = 6.5;
        atlasCtx.beginPath();
        atlasCtx.moveTo(cx, cy);
        atlasCtx.lineTo(activeNode.x, activeNode.y);
        atlasCtx.stroke();

        // Crisp core beam
        const grad = atlasCtx.createLinearGradient(cx, cy, activeNode.x, activeNode.y);
        grad.addColorStop(0, 'rgba(0, 105, 125, 0.25)');
        grad.addColorStop(1, 'rgba(184, 57, 27, 0.88)');
        atlasCtx.strokeStyle = grad;
        atlasCtx.lineWidth = 1.65;
        atlasCtx.beginPath();
        atlasCtx.moveTo(cx, cy);
        atlasCtx.lineTo(activeNode.x, activeNode.y);
        atlasCtx.stroke();

        // Traveling pulse bead from core to active star
        if (!prefersReducedMotion.matches) {
          const pu = (t * 0.85) % 1;
          const bx = cx + (activeNode.x - cx) * pu;
          const by = cy + (activeNode.y - cy) * pu;
          const bg = atlasCtx.createRadialGradient(bx, by, 0.5, bx, by, 10);
          bg.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
          bg.addColorStop(0.42, 'rgba(184, 57, 27, 0.72)');
          bg.addColorStop(1, 'rgba(184, 57, 27, 0)');
          atlasCtx.fillStyle = bg;
          atlasCtx.beginPath();
          atlasCtx.arc(bx, by, 10, 0, Math.PI * 2);
          atlasCtx.fill();
        }
      }
    }

    // 6. Draw Sonar Ripples (#00697D Petrol Teal)
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.r += 3.2;
      rp.alpha *= 0.93;
      if (rp.alpha < 0.02 || rp.r > rp.maxR) {
        ripples.splice(i, 1);
        continue;
      }
      atlasCtx.strokeStyle = `rgba(0, 105, 125, ${rp.alpha.toFixed(3)})`;
      atlasCtx.lineWidth = 1.6;
      atlasCtx.beginPath();
      atlasCtx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      atlasCtx.stroke();
    }

    // 7. Depth-Sort & Render All 18 Radiant Star Beacons + Crisp Paper Labels
    const sorted = [...nodes].sort((a, b) => a.depth - b.depth);
    for (const n of sorted) {
      const match = nodeMatchesFilter(n);
      const isFocused = n.idx === lockedIdx || n.idx === hoveredIdx;
      const catColor =
        n.project.category === 'business'
          ? '#00697D'
          : n.project.category === 'worlds'
            ? '#B8391B'
            : '#1B7A48';
      const catRgb =
        n.project.category === 'business'
          ? '0, 105, 125'
          : n.project.category === 'worlds'
            ? '184, 57, 27'
            : '27, 122, 72';

      const alpha = match ? Math.min(1, 0.45 + (n.depth + 1) * 0.34) : 0.16;
      const baseR = (isFocused ? 8.6 : 5.6) * n.scale;

      // Soft ambient star corona glow on EVERY matching node
      if (match) {
        const coronaR = isFocused ? 42 : (15 + n.scale * 11);
        const halo = atlasCtx.createRadialGradient(n.x, n.y, 1, n.x, n.y, coronaR);
        if (isFocused) {
          halo.addColorStop(0, 'rgba(184, 57, 27, 0.42)');
          halo.addColorStop(0.38, 'rgba(0, 105, 125, 0.24)');
          halo.addColorStop(1, 'rgba(0, 105, 125, 0)');
        } else {
          halo.addColorStop(0, `rgba(${catRgb}, ${(0.34 * alpha).toFixed(3)})`);
          halo.addColorStop(0.55, `rgba(${catRgb}, ${(0.10 * alpha).toFixed(3)})`);
          halo.addColorStop(1, `rgba(${catRgb}, 0)`);
        }
        atlasCtx.fillStyle = halo;
        atlasCtx.beginPath();
        atlasCtx.arc(n.x, n.y, coronaR, 0, Math.PI * 2);
        atlasCtx.fill();
      }

      if (isFocused) {
        // Rotating segmented astrolabe reticle around focused star
        const retR = baseR + 7.5 + (prefersReducedMotion.matches ? 0 : Math.sin(t * 4) * 1.4);
        const spinA = prefersReducedMotion.matches ? 0 : t * 1.05;
        atlasCtx.save();
        atlasCtx.translate(n.x, n.y);
        atlasCtx.rotate(spinA);
        atlasCtx.strokeStyle = '#B8391B';
        atlasCtx.lineWidth = 1.6;
        for (let k = 0; k < 4; k++) {
          const sa = (k * Math.PI) / 2 + 0.22;
          atlasCtx.beginPath();
          atlasCtx.arc(0, 0, retR, sa, sa + Math.PI / 2 - 0.44);
          atlasCtx.stroke();
          const tx = Math.cos(k * Math.PI / 2) * (retR + 3.5);
          const ty = Math.sin(k * Math.PI / 2) * (retR + 3.5);
          atlasCtx.beginPath();
          atlasCtx.moveTo(Math.cos(k * Math.PI / 2) * (retR - 1.5), Math.sin(k * Math.PI / 2) * (retR - 1.5));
          atlasCtx.lineTo(tx, ty);
          atlasCtx.stroke();
        }
        atlasCtx.restore();
      }

      // Beacon core + bright inner specular glint
      atlasCtx.save();
      atlasCtx.globalAlpha = alpha;
      atlasCtx.fillStyle = isFocused ? '#B8391B' : catColor;
      atlasCtx.beginPath();
      atlasCtx.arc(n.x, n.y, baseR, 0, Math.PI * 2);
      atlasCtx.fill();

      if (match) {
        atlasCtx.strokeStyle = '#FFFFFF';
        atlasCtx.lineWidth = 1.9;
        atlasCtx.stroke();

        // Crisp specular star glint
        atlasCtx.fillStyle = 'rgba(255, 255, 255, 0.88)';
        atlasCtx.beginPath();
        atlasCtx.arc(n.x - baseR * 0.28, n.y - baseR * 0.28, Math.max(1.2, baseR * 0.28), 0, Math.PI * 2);
        atlasCtx.fill();
      }
      atlasCtx.restore();

      const showLabel =
        isFocused ||
        (match && (atlasMode !== 'orbit' || (atlasW >= 640 ? n.depth > -0.15 : false)));
      if (showLabel) {
        const label = `${pad2(n.idx + 1)} ${n.project.shortName || n.project.name}`;
        atlasCtx.save();
        atlasCtx.font = isFocused
          ? '700 12px "DM Sans", system-ui, sans-serif'
          : '600 11px "DM Sans", system-ui, sans-serif';
        const tw = atlasCtx.measureText(label).width;
        const boxW = tw + 14;
        let boxX;
        let boxY;

        if (atlasMode === 'blueprint') {
          boxX = Math.max(8, Math.min(atlasW - boxW - 8, n.x - boxW / 2));
          boxY = n.y + baseR + 10;
        } else {
          const lx = n.x + baseR + 10;
          const flipLeft = lx + boxW > atlasW - 12;
          boxX = flipLeft ? n.x - baseR - 10 - boxW : lx - 5;
          boxY = n.y - 10;
        }

        atlasCtx.globalAlpha = isFocused ? 0.99 : Math.min(0.94, alpha * 0.96);
        atlasCtx.fillStyle = isFocused ? '#00697D' : 'rgba(255, 255, 255, 0.94)';
        atlasCtx.beginPath();
        atlasCtx.roundRect(boxX, boxY, boxW, 21, 999);
        atlasCtx.fill();

        atlasCtx.strokeStyle = isFocused ? '#00697D' : '#D6D1C5';
        atlasCtx.lineWidth = 1;
        atlasCtx.stroke();

        atlasCtx.fillStyle = isFocused ? '#FFFFFF' : '#15191E';
        atlasCtx.textAlign = 'left';
        atlasCtx.textBaseline = 'middle';
        atlasCtx.fillText(label, boxX + 7, boxY + 11);
        atlasCtx.restore();
      }
    }
  }

  requestAnimationFrame(drawAtlasFrame);
}

window.addEventListener('resize', resizeAtlasCanvas);
resizeAtlasCanvas();
updateAtlasHud(0, false);
requestAnimationFrame(drawAtlasFrame);

// Horizon 18-Build Ribbon wired directly into the 3D Atlas!
const horizonTrack = document.querySelector('#horizon-track');
if (horizonTrack) {
  const chipsHtml = projects
    .map(
      (p, idx) => `
      <button class="horizon-chip${idx === 0 ? ' is-targeted' : ''}" type="button" data-project="${p.id}" data-atlas-idx="${idx}">
        <em>${pad2(idx + 1)}</em>
        <span>${esc(p.name)}</span>
      </button>`
    )
    .join('');
  horizonTrack.innerHTML = prefersReducedMotion.matches ? chipsHtml : chipsHtml + chipsHtml;

  horizonTrack.querySelectorAll('.horizon-chip').forEach(chip => {
    chip.addEventListener('mouseenter', () => {
      const idx = Number(chip.dataset.atlasIdx);
      updateAtlasHud(idx, true);
      if (atlasMode === 'orbit') aimSphereToNode(idx);
      playSynth('hover', idx);
    });
  });
}

/* ==========================================================================
   VIEW 2 · SHOWCASE (Vertical Spine Shelf + 3D Tilt + Build Anatomy X-Ray)
   ========================================================================== */

const showcaseProjects = showcaseIds.map(id => byId[id]).filter(Boolean);
let showcaseIdx = 0;
let stageMode = 'preview'; // 'preview' | 'anatomy'

const spineRail = document.querySelector('#spine-rail');
const showcaseBarLabel = document.querySelector('#showcase-bar-label');
const showcaseStatus = document.querySelector('#showcase-status');
const showcaseViewport = document.querySelector('#showcase-viewport');
const showcaseAnatomy = document.querySelector('#showcase-anatomy');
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
const anatomyBtns = [...document.querySelectorAll('[data-stage-mode]')];

function setStageMode(mode) {
  stageMode = mode;
  if (mode === 'anatomy') pauseStageVideo();
  anatomyBtns.forEach(btn => {
    const active = btn.dataset.stageMode === mode;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  if (showcaseViewport) showcaseViewport.hidden = mode !== 'preview';
  if (showcaseAnatomy) showcaseAnatomy.hidden = mode !== 'anatomy';
  playSynth('click', mode === 'anatomy' ? 5 : 2);
}

anatomyBtns.forEach(btn => btn.addEventListener('click', () => setStageMode(btn.dataset.stageMode)));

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
    btn.addEventListener('click', () => {
      setShowcaseSlide(Number(btn.dataset.spineIdx));
      playSynth('click', Number(btn.dataset.spineIdx));
    });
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

  if (showcaseAnatomy) {
    showcaseAnatomy.innerHTML = `
      <div class="anatomy-grid">
        <div class="anatomy-card">
          <span class="anatomy-step">01 · Starting Problem</span>
          <h4>What needed fixing</h4>
          <p>${esc(p.problem)}</p>
        </div>
        <div class="anatomy-card">
          <span class="anatomy-step">02 · Build Approach</span>
          <h4>Human direction + AI</h4>
          <p>${esc(p.build)}</p>
        </div>
        <div class="anatomy-card">
          <span class="anatomy-step">03 · Real Outcome</span>
          <h4>What it unlocks</h4>
          <p>${esc(p.result)}</p>
        </div>
      </div>
      <div class="anatomy-foot">
        <span><strong>Status:</strong> ${esc(p.status)}</span>
        <span><strong>Audience:</strong> ${esc(p.audience)}</span>
      </div>`;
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

showcasePrevBtn?.addEventListener('click', () => {
  setShowcaseSlide(showcaseIdx - 1);
  playSynth('click', showcaseIdx);
});
showcaseNextBtn?.addEventListener('click', () => {
  setShowcaseSlide(showcaseIdx + 1);
  playSynth('click', showcaseIdx);
});

renderSpineRail();
setShowcaseSlide(0);

/* ==========================================================================
   VIEW 3 · CLASSROOM (Draggable Split-Curtain Sliders + Random Picker)
   ========================================================================== */

const cwFilterBtns = [...document.querySelectorAll('[data-cw-filter]')];
const worldsDuo = document.querySelector('#worlds-duo');
const playWall = document.querySelector('#play-wall');
const randomClassBtn = document.querySelector('#random-classroom-btn');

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
    playSynth('click', 3);
  });
});

document.querySelectorAll('.curtain-stage').forEach(stage => {
  const range = stage.querySelector('.curtain-range');
  if (!range) return;
  const sync = () => stage.style.setProperty('--split', `${range.value}%`);
  range.addEventListener('input', sync);
  sync();
});

randomClassBtn?.addEventListener('click', () => {
  const id = classroomLiveIds[Math.floor(Math.random() * classroomLiveIds.length)];
  playSynth('mode');
  openProject(id);
});

/* ==========================================================================
   VIEW 4 · ALL 18 DIRECTORY (Two-Pane Live Contact Sheet + Visual Wall)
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
  if (countLabel) countLabel.textContent = `${list.length} of ${projects.length} builds`;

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
      const idx = projects.findIndex(item => item.id === p.id);
      const num = pad2(idx + 1);
      const isGh = p.url && p.url.includes('github.com/');
      const pillText = isGh ? 'GitHub ↗' : 'Open ↗';
      const selected = p.id === activePedestalId ? ' is-selected' : '';
      return `
        <div class="dir-row${selected}" data-row-id="${p.id}" data-row-idx="${idx}">
          <span class="dir-num">${num}</span>
          <button class="dir-main" type="button" data-project="${p.id}" aria-label="Open ${esc(p.name)} case study">
            <img class="dir-thumb${p.fitContain ? ' parchment' : ''}" src="assets/${p.image}" alt="" loading="lazy">
            <span class="dir-text">
              <span class="dir-title-line">
                <span class="dir-title">${esc(p.name)}</span>
                <span class="dir-type">${esc(p.type)}</span>
              </span>
              <span class="dir-summary">${esc(p.summary)}</span>
     utton>
          <div class="dir-actions">
            ${p.url ? `<a class="live-pill" href="${esc(p.url)}" target="_blank" rel="noopener" aria-label="${esc(p.linkLabel || p.name)}">${pillText}</a>` : ''}
            <button class="dir-plus" type="button" data-project="${p.id}" aria-label="Read ${esc(p.name)} case study">+</button>
          </div>
        </div>`;
    })
    .join('');

  archiveEl.querySelectorAll('.dir-row').forEach(row => {
    const id = row.dataset.rowId;
    const idx = Number(row.dataset.rowIdx);
    row.addEventListener('mouseenter', () => {
      if (activePedestalId !== id) {
        updatePedestal(id);
        playSynth('hover', idx);
      }
    });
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
    playSynth('click', 1);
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
    playSynth('click', 4);
  });
});

renderArchive();

/* ==========================================================================
   POINTER-REACTIVE 3D TILT, TUNGSTEN SPOTLIGHTS & LIVE LINCOLN CLOCK
   ========================================================================== */

if (isFinePointer.matches && !prefersReducedMotion.matches) {
  document.querySelectorAll('.tilt-surface, .tilt-card').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      const maxDeg = el.classList.contains('tilt-surface') ? 3.5 : 5;
      el.style.setProperty('--rx', `${(-py * maxDeg).toFixed(2)}deg`);
      el.style.setProperty('--ry', `${(px * maxDeg).toFixed(2)}deg`);
    });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    });
  });

  document.querySelectorAll('.spotlight-card').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--sx', `${e.clientX - r.left}px`);
      card.style.setProperty('--sy', `${e.clientY - r.top}px`);
    });
  });
}

// Live Lincoln, Nebraska Clock (America/Chicago)
const lincolnClock = document.querySelector('#lincoln-clock');
function updateLincolnClock() {
  if (!lincolnClock) return;
  try {
    const fmt = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Chicago',
      hour: 'numeric',
      minute: '2-digit',
      timeZoneName: 'short'
    }).format(new Date());
    lincolnClock.textContent = `Lincoln · ${fmt}`;
  } catch {
    lincolnClock.textContent = 'Lincoln, NE';
  }
}
updateLincolnClock();
window.setInterval(updateLincolnClock, 30000);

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

document.addEventListener('click', e => {
  const trigger = e.target.closest('[data-project]');
  if (!trigger) return;
  if (e.target.closest('a[href]')) return;
  const id = trigger.dataset.project;
  if (id && byId[id]) {
    e.preventDefault();
    playSynth('click', projects.findIndex(p => p.id === id));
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
   COPY LINK & GLOBAL KEYBOARD CONTROLS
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
    const next = (lockedIdx + (e.key === 'ArrowRight' ? 1 : -1) + nodes.length) % nodes.length;
    updateAtlasHud(next, true);
    if (atlasMode === 'orbit') aimSphereToNode(next);
  } else if (currentView === 'showcase' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
    setShowcaseSlide(showcaseIdx + (e.key === 'ArrowRight' ? 1 : -1));
  }
});

/* ==========================================================================
   URL HASH ROUTING (Clean Routes + Legacy Aliases + #project/<id>)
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
    atlas: ['overview', null],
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
