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
- **Design System ("Chalk"):** Warm Archival Chalk Paper (`#F3F1EC` backdrop, `#FFFFFF` crisp panels, `#EAE7DF` warm stone buttons, `#D6D1C5` drafting lines, `#15191E` ink, `#454F5B` soft text, `#626C78` dim text) paired with four semantic cartographic accents — Main Petrol Teal (`#00697D`), Burnished Ochre (`#855A00`), Burnt Terracotta (`#B8391B`), and Atlas Pine (`#1B7A48`) — Fraunces serif display headings, DM Sans/Manrope body typography, and a live cursor-tracking faceted **Drafting Compass Rose** (`assets/monogram.svg`, `assets/favicon.svg`, inline header SVG with real-time bearing readout).
- **Interactive 3D Constellation & Physics Atlas (`#overview`):** Full-viewport 60fps high-DPI `<canvas>` placing all 18 real builds in three live interactive simulation modes — **3D Orbit** (drag to spin with angular momentum), **Blueprint** (architectural coordinate matrix with drafting crosshairs), and **Gravity Play** (magnetic spring-repulsion sandbox with click-and-hold gravity wells) — paired with a crisp Chalk Telemetry HUD card, `Spin to random build`, and an 18-build Horizon Ribbon that aims a terracotta & teal compass sightline at each hovered star.
- **Tactile Opt-In Audio & `⌘K` Quick Jump:** Built-in Web Audio API pentatonic synthesizer (`SFX` pill, muted by default) plus a `⌘K` / `/` Command Palette for instant search across all 18 builds and 5 views.
- **Showcase (`#showcase`):** Left Vertical Spine Shelf (01–06) + Right 3D-tilt Cinema Stage with inline sanitized 23s captioned Detasseling video (`assets/field-crew-opening.mp4`) and a live **`Preview` ↔ `Build Anatomy`** X-Ray workflow toggle.
- **Classroom (`#classroom`):** Interactive draggable **Before/After Curtain Sliders** on `Stacksmiths` (`Automaton` ⟷ `Workbench`) and `Guardians ATB 2.0` (`Overworld Map` ⟷ `Canyon Battle`), random classroom build picker, and an asymmetric 12-column live classroom wall.
- **All 18 (`#index`):** Two-pane Live Contact Sheet with 18/18 directly clickable `Open ↗` / `GitHub ↗` links, sticky live visual pedestal, search, category filters, and `Visual Wall` grid toggle.
- **About (`#about`):** Crisp White editorial spread (Deep Slate Ink Field Ledger + real-time Lincoln, NE clock) flowing into the Chalk OpenWorks manifesto with cursor-reactive spotlight cards.

## Included in this Google Drive Folder
1. `Steven-Orton-Portfolio-Complete-Working-Code.zip` — The full standalone zip archive including all assets, fonts, videos, and source.
2. `AGENT_INSTRUCTIONS.md` — This quick-reference guide.
3. `HANDOFF.md` — Full technical and provenance handoff.
4. `index.html`, `app.js`, `styles.css`, `FILE_MANIFEST.json`, `SOURCE_INFO.json` — Unbundled source files for immediate inspection.
