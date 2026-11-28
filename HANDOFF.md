# Steven Orton — Portfolio Handoff

Prepared November 27, 2026 for Steven Orton and the next developer or AI assistant.

## Start here

This is the complete source and media package for Steven’s portfolio website. It is a buildless, static HTML/CSS/JavaScript site: no installation, bundler, API, database, or server-side account is needed to run it.

Live website: https://steven-orton.familiarpetunia2.chatgpt.site/
GitHub repository: https://github.com/stevejorton-cmd/steven-orton-portfolio (public, branch: main)

Sites project: `appgprj_6b075a11299081919d59b9fa0c5ebfe6`

Published version: **4** (Sanitized, generic white-label assets & editorial styling)

Source commit: `c68fe916ce843d0bcb73731de03cf955c3cd7b8b`

The original source checkout was clean and refreshed from the source repository before export. The package includes all tracked project files, plus this handoff, a quick-start file, source information, and a file manifest. Git history, credentials, and temporary QA files are not included.

## What the portfolio communicates

The site is Steven’s résumé. It presents his 16 years teaching history and robotics/coding, his AI-assisted building work, and his interest in helping people use AI in their communities. It was shaped around the OpenAI OpenWorks Partner application, with practical business work and teaching experience presented as evidence.

Keep the voice personal and concrete. Explain the problem, what Steven contributed, and what someone can do with the resulting tool. Do not invent clients, testimonials, adoption, revenue, degrees, employment dates, engineering experience, or measured time savings. AI assistance is credited openly. Keep demonstrations, working prototypes, and private playtests accurately labeled. No OpenAI affiliation or acceptance is claimed.

The project currently uses Steven’s GitHub profile as its contact destination. A headshot, public contact email, degrees, and detailed employment chronology have not been supplied.

## Run locally

From the extracted `Steven-Orton-Portfolio` folder:

```bash
python3 -m http.server 8000 --directory dist
```

Then open `http://localhost:8000/` in a browser. Stop the server with Ctrl+C.

On Windows, `py -m http.server 8000 --directory dist` is an alternative if Python is installed through the Windows launcher.

Serve the site over HTTP during review. Opening the HTML directly from disk may restrict caption loading or clipboard actions in some browsers. There is no npm install or build step.

## File map

| Path | Purpose |
| --- | --- |
| `dist/index.html` | Main page: hero, five featured projects, personal story, six classroom showcases, OpenWorks section, collection controls, and closing contact area. |
| `dist/app.js` | The 16-project data array, case-study content, archive rendering, search/filter, dialogs, deep links, clipboard actions, and mobile navigation. |
| `dist/styles.css` | Design, self-hosted fonts, responsive layouts, imagery, browser preview frames, dialogs, and reduced-motion support. |
| `dist/assets/` | All local images, SVG branding, font files/licenses, videos, posters, and captions used by this portfolio. |
| `dist/choose-field-crew.html` | Optional noindex author-review page with three alternative video segments and the previous Field Book clip. Its controls copy a choice; they do not update the main site. |
| `dist/assets/clip-options/` | The three alternative Sloup Thorell clips and matching posters. |
| `.openai/hosting.json` | Existing Sites project identity and the static output directory, `dist`. |
| `README.md` | Original development notes and media provenance. |
| `SOURCE_INFO.json` | Export date, published version, original source commit, and live URL. |
| `FILE_MANIFEST.json` | File paths, sizes, and SHA-256 hashes for package contents other than the manifest itself. |

## Current project structure

The five selected projects are Detasseling App / Dashboard, HustleBuilder, FreePrimarySources, Adventure Golf, and Piano Studio.

The classroom section has six linked, image-led showcases: Equilibrium, Atlas Quest, Lewis & Clark, Hall Pass, Brackeroo, and Survive Jamestown.

The searchable collection contains 16 records, ordered as follows:

1. Detasseling App / Dashboard
2. HustleBuilder
3. FreePrimarySources
4. Adventure Golf
5. Piano Studio
6. Equilibrium
7. Atlas Quest
8. Lewis & Clark: Corps of Discovery
9. Hall Pass
10. Brackeroo
11. Survive Jamestown
12. Canal Town: New Crossings
13. The Inventor’s Workshop
14. County on the Brink
15. Frontier Town Lab
16. Guardians of the Great Tree

## Accepted decisions to preserve

- The website itself is the résumé. Steven explicitly removed the separate résumé download, its navigation/footer links, and its PDF.
- Shelfwise, Spell Squadron, and Tree Crew Academy were removed from the portfolio collection. Do not automatically restore them from earlier notes or versions.
- Hall Pass, Brackeroo, and Survive Jamestown belong in the classroom showcase, with genuine project images. Hall Pass and Survive Jamestown were also moved higher in the collection.
- Hall Pass should be described as a school-escape mission using brainrot shouted at teachers, with classroom review questions embedded.
- Atlas Quest focuses on learning the countries of the world in an approachable format. Lewis & Clark mixes tall-tale fun with real history. Equilibrium explains the Founders’ system of checks and balances through keeping the nation in balance.
- The detasseling project is a desktop- and phone-friendly app/dashboard for crews and office staff, combining field assignments, attendance, pay workflows, and communication.
- HustleBuilder’s description includes ideas, business models, templates, billing setup, websites, flyers, and parent-managed bookings.
- Piano Studio’s description emphasizes scheduling, rearranging lessons, organizing music, technique-video comments, and recital handouts.
- Adventure Golf is described as work for a local small business; retain its demonstration label.
- Keep the forest-green/lime lightbulb identity in the header, footer, and browser icon. The remaining large `so` typography is a decorative personal mark, not the header icon.
- FreePrimarySources uses Steven’s actual uploaded homepage screenshot, framed as a browser preview. Its case study provides a full-image view.
- The OpenWorks statement reads: “That’s what really matters.”

## Main detasseling video

The current main clip is `assets/field-crew-opening.mp4`, approximately **22.8 seconds** long, displayed as a 23-second opening overview.
All legacy client names (Sloup Thorell, Bill Sloup, Shane Thorell, Shelly Smetter) have been removed. The opening audio starts directly with *"One app built just for your detasseling season..."*, and the slide graphics have been sanitized to *"DETASSELING CREW APP"*.

Keep these files together:

- `field-crew-opening.mp4` (22.8s sanitized MP4)
- `field-crew-opening-poster.webp` (sanitized poster with generic phone preview)
- `field-crew-opening.vtt` (synchronized WebVTT captions)

The poster is referenced in the hero, featured case, social metadata, collection, and case-study video. If replacing the main clip, update its poster, captions, duration badge, descriptions, and social image consistently. Captions must match the new cut and timing.

The older `field-crew-demo.mp4` is the 14-second Field Book segment. It remains only as comparison footage on the optional review page. The full original four-minute walkthrough is not part of this deployed portfolio; the portfolio contains the cuts and media actually retained in the site source.

All retained walkthrough segments show sample/demo data. They are not private pay or tracking records.

## How to edit

Edit the main narrative, selected-project cards, and six classroom cards in `dist/index.html`. Their text is separate from the collection/case-study data in `dist/app.js`; keep both surfaces consistent when changing a project.

Each `projects` record in `app.js` has a stable `id`, a category, display/status fields, and case-study text. Optional `image`, `video`, `url`, and `examples` fields add media and external destinations. Search and category filters render the collection from this array. Keep IDs stable so existing links such as `/#project/field-crew` continue to work.

Use original project images or real screenshots. The archive uses a project image when supplied and otherwise falls back to initials. The three recently added projects all have actual images.

For responsive cards, preserve `.play-card .play-art` with `height:auto` and an aspect ratio of `1.6`. An older percentage-height rule caused phone images to consume the card and hide its text; this was corrected and verified.

The FreePrimarySources browser frame crops the preview within the grid, while its case study shows the screenshot at full width with a full-image link.

## Hosting and moving the site

For a static host, publish the contents of `dist/` as the website root. All active media and fonts are local, so the portfolio has no runtime backend or environment-variable requirements.

If continuing the existing Sites project, retain its project identity and use the Sites source/version/deployment workflow. If making an independent new Site, create a new identity; the included hosting manifest points to Steven’s existing live portfolio. Preserve the current audience when editing it.

For a new hostname, update:

- `og:url` and the absolute `og:image` URL in `dist/index.html`.
- The hardcoded URL copied by `#copy-portfolio` in `dist/app.js`.
- Relevant live-site references in documentation.

Case-study copy links already derive their base from the current browser origin and path. External project URLs should continue to point to their actual applications.

## Linked projects and package scope

This ZIP contains the portfolio website and its retained media. Its project cards link out to independently hosted applications. The full implementations and databases of Field Crew, HustleBuilder, FreePrimarySources and its games, Adventure Golf/scorecard, Piano Studio, and Brackeroo are separate projects; they are not embedded in this portfolio’s source.

## Verification and next check

Before export, the source matched the latest published version 3. Existing verification covered JavaScript syntax, local asset references, the 16-project count, six classroom cards, removal of résumé links, the new video’s playback, and desktop/phone layouts. The ZIP was checked for integrity and against its file manifest.

After future changes, run `node --check dist/app.js` if Node is available, then review the complete flow in a browser: navigation, all six classroom cards, archive search/filter/empty state, case-study opening and Escape dismissal, deep links, video and captions, clipboard controls, and phone layout. Recheck new or edited links. Do not include temporary QA wrapper pages in a deployment.

## Suggested instruction for the next AI

“Read HANDOFF.md and inspect the existing files before changing the portfolio. Work from this version, preserve the accepted decisions, keep the site’s voice and truthful project status, and update both the page and project data when needed. Run the static site locally and verify affected desktop and phone flows. Do not rebuild it from scratch or publish changes unless I ask.”
