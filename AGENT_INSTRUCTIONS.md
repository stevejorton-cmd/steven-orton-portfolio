# Agent Instructions — Steven Orton Portfolio

This folder contains the complete, working, production-ready codebase and assets for Steven Orton's portfolio website.

## Quick Facts
- **Site Type:** Buildless, static HTML / CSS / JavaScript (vanilla, no npm build or bundler required).
- **Public GitHub Repo:** https://github.com/stevejorton-cmd/steven-orton-portfolio
- **Branch:** `main`
- **Live Sites URL:** https://steven-orton.familiarpetunia2.chatgpt.site/
- **Google Drive Working Code Folder:** `Steven-Orton-Portfolio-Working-Code` (ID: `1rPwsBOI4YQy7yvkyA6yO58YGVuuvk8M0`)

## How to Run & Verify
1. **Serve locally:**
   ```bash
   python3 -m http.server 8000 --directory dist
   ```
   Open `http://localhost:8000` in your browser.
2. **Verify JavaScript syntax:**
   ```bash
   node --check dist/app.js
   ```
3. **Verify in browser (e.g. Playwright / Puppeteer):**
   - Check desktop (1440×900) and mobile (390×844).
   - Ensure 0 JS console errors and 0px horizontal overflow.

## Key Features & Structure
- **Design System:** Obsidian Cinema & Warm Platinum (`#08090b` carbon canvas, `#12151b` smoked graphite, `#f5f2eb` warm platinum, `#f2b84b` signal amber accents, `#f4f1ea` warm alabaster magazine interlude), Fraunces serif display headings, DM Sans/Manrope body typography, machined obsidian & signal amber lightbulb identity.
- **Interactive Hero Stage:** 5-project showcase switcher with deep-linking (`#stage-prev-btn`, `#stage-next-btn`).
- **Featured Video Player:** 23-second captioned detasseling operations opening overview (`assets/field-crew-opening.mp4`), fully sanitized to remove legacy client names.
- **Classroom Lab Showcase:** 6 visual cards (Equilibrium, Atlas Quest, Lewis & Clark, Hall Pass, Brackeroo, Survive Jamestown).
- **Project Index:** 18 searchable/filterable projects with case-study modals (`dist/app.js`), including NeBAA.org Refresh Preview, Stacksmiths: One Night in the Library, and Guardians of the Great Tree (Chrono Trigger Edition ATB 2.0).

## Included in this Google Drive Folder
1. `Steven-Orton-Portfolio-Complete-Working-Code.zip` — The full standalone zip archive including all assets, fonts, videos, and source.
2. `AGENT_INSTRUCTIONS.md` — This quick-reference guide.
3. `HANDOFF.md` — Full technical and provenance handoff.
4. `index.html`, `app.js`, `styles.css`, `FILE_MANIFEST.json`, `SOURCE_INFO.json` — Unbundled source files for immediate inspection.
