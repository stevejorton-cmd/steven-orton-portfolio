# Agent Instructions — Steven Orton Portfolio

This folder contains the complete, working, production-ready codebase and assets for Steven Orton's portfolio website.

## Quick Facts
- **Site Type:** Buildless, static HTML / CSS / JavaScript (vanilla, no npm build or bundler required).
- **Public GitHub Repo:** https://github.com/stevejorton-cmd/steven-orton-portfolio
- **Branch:** `main`
- **Live Site URL:** https://steven-orton-portfolio.vercel.app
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
   - Check desktop (1440×900) and mobile (390×844) across all 5 exhibition rooms (`#cover`, `#work`, `#classroom`, `#all`, `#story`).
   - Ensure 0 JS console errors and 0px horizontal overflow.

## Key Features & Structure
- **Design System:** Obsidian Cinema & Warm Platinum (`#08090b` carbon canvas, `#12151b` smoked graphite, `#f5f2eb` warm platinum, `#f2b84b` signal amber accents, `#f4f1ea` warm alabaster magazine interlude), Fraunces serif display headings, DM Sans/Manrope body typography, machined obsidian & signal amber lightbulb identity.
- **5-Room Interactive Exhibition & Floating Dock:** Eliminates endless vertical scrolling via five dedicated exhibition rooms (`00 Cover`, `I Flagship Stage`, `II Classroom & Worlds`, `III All 18 Links`, `IV Story & OpenWorks`) navigable via top header tabs, bottom Floating Glass-Obsidian Exhibition Dock (compressing to `← 00 · COVER (1/5) →` on mobile), and keyboard shortcuts. Supports legacy hash routes and `#project/<id>` deep-linking.
- **Room 00 · Cover Stage:** Single-viewport desktop cover with Audience Lens switcher (`All highlights`, `OpenWorks & hiring`, `Local businesses`, `Schools & families`) and 16:9 Living Reel with direct live links.
- **Room 01 · Act I Flagship Stage:** Full-stage interactive cinema switcher across 6 flagship builds (`Detasseling App / Dashboard` with inline sanitized 23s captioned video `assets/field-crew-opening.mp4`, `HustleBuilder`, `NeBAA.org Refresh Preview`, `FreePrimarySources`, `Adventure Golf`, `Piano Studio`) controlled by a 6-slot bottom filmstrip and prev/next controls.
- **Room 02 · Act II Classroom & Worlds:** Sub-filterable showcase (`All 8`, `New prototypes & worlds (2)`, `Live classroom wall (6)`) featuring `Stacksmiths: One Night in the Library` (warm parchment frame), `Guardians of the Great Tree · ATB 2.0`, and 6 live classroom builds.
- **Room 03 · Act III All 18 Links:** Defaults to compact scannable Editorial Index (18/18 directly clickable `Open ↗` / `GitHub ↗` links + desktop hover artwork preview) with 1-click toggle to Grid, category filters, search, and Smoked Obsidian Dossier modals.
- **Room 04 · Act IV Story & OpenWorks:** Warm Alabaster magazine profile (`so✳` Field Ledger, 16 years teaching, drop-cap story) paired with the Obsidian OpenWorks manifesto, 01/02/03 principles, community workshop broadside, and contact/copy-link panel.

## Included in this Google Drive Folder
1. `Steven-Orton-Portfolio-Complete-Working-Code.zip` — The full standalone zip archive including all assets, fonts, videos, and source.
2. `AGENT_INSTRUCTIONS.md` — This quick-reference guide.
3. `HANDOFF.md` — Full technical and provenance handoff.
4. `index.html`, `app.js`, `styles.css`, `FILE_MANIFEST.json`, `SOURCE_INFO.json` — Unbundled source files for immediate inspection.
