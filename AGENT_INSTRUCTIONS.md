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
   - Check desktop (1440×900) and mobile (390×844) across all 5 views (`#overview`, `#showcase`, `#classroom`, `#index`, `#about`) plus the `⌘K` Quick Jump palette.
   - Ensure 0 JS console errors and 0px horizontal overflow.

## Key Features & Structure
- **Design System:** Obsidian Cinema & Warm Platinum (`#08090b` carbon canvas, `#12151b` smoked graphite, `#f5f2eb` warm platinum, `#f2b84b` signal amber accents, `#f4f1ea` warm alabaster paper interlude), Fraunces serif display headings, DM Sans/Manrope body typography, and bespoke faceted Drafting Compass Rose mark (`assets/monogram.svg` & `assets/favicon.svg`).
- **5 Clean Views + `⌘K` Quick Jump:** Zero endless vertical scrolling, navigated cleanly via `Overview`, `Showcase`, `Classroom`, `All 18`, and `About` (plus mobile bottom tab bar and built-in `⌘K` / `/` Command Palette). Supports legacy hash routes and `#project/<id>` deep-linking.
- **Overview (`#overview`):** Single-viewport desktop cover featuring an interactive **Kinetic 3D 5-Plate Artifact Fan Deck** (click tucked plates to pull forward, re-deal smoothly by Audience Perspective) and an **18-Build Horizon Ribbon** across the bottom edge.
- **Showcase (`#showcase`):** Architectural **Left Vertical Spine Shelf (01–06)** paired with a full-stage 16:9 cinema preview (`Detasseling App / Dashboard` with inline sanitized 23s captioned video `assets/field-crew-opening.mp4`, `HustleBuilder`, `NeBAA.org Refresh Preview`, `FreePrimarySources`, `Adventure Golf`, `Piano Studio`).
- **Classroom (`#classroom`):** Interactive **Dual-Plate Diptych** (`Stacksmiths: One Night in the Library` with live `Automaton`/`Workbench` switcher + `Guardians of the Great Tree · ATB 2.0` with live `Overworld Map`/`Canyon Encounter` switcher) over an asymmetric 12-column live classroom wall (6 direct-launch tiles).
- **All 18 (`#index`):** Two-pane **Live Contact Sheet** — 18/18 directly clickable `Open ↗` / `GitHub ↗` rows on the left updating a sticky live visual pedestal on the right, with instant search, category filters, `Visual Wall` grid toggle, and Smoked Obsidian case-study modals.
- **About (`#about`):** Crisp Warm Alabaster magazine spread (`so✳` Field Ledger, 16 years teaching, drop-cap story) flowing into the Obsidian OpenWorks manifesto, 01/02/03 principles, community workshop broadside, and GitHub/copy-link panel.

## Included in this Google Drive Folder
1. `Steven-Orton-Portfolio-Complete-Working-Code.zip` — The full standalone zip archive including all assets, fonts, videos, and source.
2. `AGENT_INSTRUCTIONS.md` — This quick-reference guide.
3. `HANDOFF.md` — Full technical and provenance handoff.
4. `index.html`, `app.js`, `styles.css`, `FILE_MANIFEST.json`, `SOURCE_INFO.json` — Unbundled source files for immediate inspection.
