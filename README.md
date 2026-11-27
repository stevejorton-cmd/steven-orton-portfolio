# Steven Orton — portfolio

A static, responsive portfolio prepared for Steven Orton's OpenAI OpenWorks Partner application. Built in November 2026. Hosting identity is in `.openai/hosting.json`; deploy `dist/`.

## Edit

- `dist/index.html`: page narrative and featured projects.
- `dist/app.js`: project collection, case studies, search/filter, deep links, modal, copy controls.
- `dist/styles.css`: layout, self-hosted typography, responsive and reduced-motion styles.

No server, signup, tracking, or contact submission is required. Project contact currently routes to Steven's verified GitHub profile. A public contact email, headshot, exact employment chronology, and degrees were not supplied, so they are omitted.

## Content grounding

Steven supplied his name, Lincoln context, 16 years teaching history and robotics/coding, weekly classroom interactives, and project URLs in the conversation. Existing project materials informed the archive. Do not convert functional descriptions into unverified adoption, revenue, time-saving, or customer claims. Keep demonstrations, prototypes, and private playtests labeled. AI assistance is credited explicitly. Do not suggest OpenAI affiliation or acceptance into OpenWorks.

The portfolio's narrative is tailored to the official partner criteria at https://openai.com/form/openworks-partner/: practical AI skill, listening and communication, and local community support. Program details should be rechecked at https://openai.com/openworks/ before application submission. No application or message to Jake has been sent.

## Media provenance

- `field-crew-demo.mp4` and poster: 14-second sample-data Field Book segment from Steven's existing `SloupThorellApp.mp4`. No private pay/tracking records. Captions transcribed from the original burned-in subtitles.
- `freeprimarysources-homepage.png`: Steven’s uploaded homepage screenshot, used unmodified inside the responsive browser frame and full-image case-study view.
- Golf, piano, student hub, Canal Town, County on the Brink, workshop, and frontier images: existing Sites publication screenshots; sample/demo material only.
- `equilibrium-thumb.webp`, `atlas-quest-thumb.webp`, `lewis-and-clark-thumb.webp`: original thumbnails from Steven's FreePrimarySources project (`site/interactives/<slug>/thumb.webp`).
- `hustle-prep.webp`: original current HustleBuilder site artwork, https://hustlebuilder.org/assets/refresh/prep.webp.
- Guardians artwork: existing assets embedded in Steven's `Guardians-of-the-Great-Tree-Latest.html`. Shown as a private creative playtest.
- Typography: self-hosted Fraunces (editorial serif), Manrope (display), and DM Sans (body) from Google Fonts. Original SIL OFL license texts are included alongside the assets (`fraunces-OFL.txt`, `manrope-OFL.txt`, `dm-sans-OFL.txt`).

## Checks

Run `node --check dist/app.js`. Check every local asset reference. Browser checks cover case-study opening/closing and deep links, video playback, archive search/filter/empty state, mobile menu and responsive layouts, keyboard dismissal, and copy controls. Temporary QA wrapper files must not be deployed.

## Field Crew clip review

`dist/choose-field-crew.html` is a noindex review page with three sample-data alternatives from the original walkthrough: office/attendance (0:30–0:44), weather/safety (2:56–3:12), and six languages (3:40–3:55). Copy controls only copy a selection for chat; they do not change the main site. The main portfolio now uses the opening overview (source 0:01.800–0:24.800), slowed to 90% with preserved pitch and retimed captions. The Field Book clip remains only as a previous-clip comparison on the noindex review page.

## Annotation refresh

Applied Steven’s copy edits, removed Shelfwise/Spell Squadron/Tree Crew from the collection, and removed the separate résumé download so the site stands as the résumé. The classroom section now has six real project cards. Hall Pass and Survive Jamestown are promoted in the 16-project archive. New artwork: Hall Pass repository thumb.png; Survive Jamestown repository thumb.svg embedded WebP; Brackeroo public/media/brackeroo-walkthrough-poster.jpg.
