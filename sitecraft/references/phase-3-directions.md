# Phase 3 — Visual Directions (Style Tiles)

Role: Art Director.

Goal: explore distinct visual directions before any rules are locked, so the user chooses a direction by seeing it.

Read first: PROJECT.md (especially brand assets, fixed vs flexible, and the anti-pattern list); inputs/brand/ and inputs/copy/; research/competitor-common-threads.md; research/inspiration-notes.md.

**Companion skills (if installed; see `references/companion-skills.md`):** `bencium-innovative-ux-designer` (its typography-led way of building a distinct direction; don't run its ten-direction round, this phase still makes three tiles), `frontend-design` (aesthetic choices that don't read as templated) and `ui-ux-pro-max` (palette and font-pairing data when colors or fonts are "choose for me" or "shortlist"). Brand colors, named fonts and the anti-patterns in PROJECT.md still win.

If there is no approved copy in inputs/copy/, run Phase 2b first (or ask the user for copy). Style tiles need real words in them.

## Task

Create 3 meaningfully different visual directions. They must differ in idea, not just color. A useful spread:
- **A** — closest to the industry's essential conventions, executed better than competitors.
- **B** — built around the main differentiation opportunity from Phase 2.
- **C** — bolder, informed by the inspiration references.

Every direction (not only C) names the patterns it uses from the pattern library in research/inspiration-notes.md, by number (e.g. "P1, P4, P9"), and shows at least one of them in its hero preview. A direction with no inspiration patterns is just the industry template.

### Colors, fonts and logo: follow the intake answers in PROJECT.md

- **Brand colors given and fixed:** every direction uses them. Vary composition, type scale, imagery and surface treatment instead. If a brand color fails contrast as text, use it for large text, surfaces or buttons only, plus a darker shade for text (flexible brands only), and say so on the tile.
- **Brand colors given and flexible:** each direction keeps the brand's primary color recognizable, and may adjust tints, add a neutral set or add an accent.
- **Logo only:** extract 3–5 candidate colors from the logo, and build at least one direction directly on them. List the extracted hex codes on the tile.
- **Preferences only:** every direction respects them (e.g. "no red"). Name which preference each palette answers.
- **Choose for me:** the three directions are also the three palette choices. Make the palettes clearly different, each justified by the research (what competitors own, what's open).
- **Fonts:** use the named fonts in every direction. For roles marked "shortlist" or "choose for me", each direction proposes a primary + secondary (+ accent) pairing, available on Google Fonts or another web source *and* checked as installed in Figma (or flagged).
- **Logo:** show it in the tile's header preview at its real proportions. With no logo, use a text wordmark in the direction's primary font.
- **Frames:** show the hero only at the frames chosen in PROJECT.md, at their chosen widths and grids (scale a wide frame down if needed). If only one frame was chosen, show only that one.
- **Fonts:** headline and body fonts come from PROJECT.md. A role marked "choose for me" gets a proposed font in each direction, labeled as proposed.

## Each direction = one self-contained HTML file (a style tile, not a full page) showing

- Direction name and a 2–3 sentence concept.
- Color palette as swatches with hex values and the role of each (background, surface, text, accent, CTA).
- Type pairing with a sample heading scale (H1–H4) and body paragraph, using real client copy.
- Buttons (primary, secondary) with hover and focus states.
- One card or service component.
- A desktop hero section using the real headline from the client copy.
- The same hero at each other chosen frame width (e.g. a 390px-wide mobile frame beside it). Leave out any frame the user didn't choose.
- Imagery direction notes, with a labeled placeholder if no photos exist.

## Rules

- **Icons come from the icon library in PROJECT.md** (or one a direction proposes when it's "choose for me"), as the real SVGs inlined with `currentColor`; see `references/icon-sources.md`. Never draw icons or use emoji. Name the library and weight in each direction's notes.
- Respect every anti-pattern in PROJECT.md.
- Every direction must satisfy the "essential conventions" from Phase 2.
- All text must meet WCAG AA contrast.
- No invented business claims. Missing facts follow PROJECT.md → "Missing facts" (dummy values from the copy file, or `[PLACEHOLDER: …]`).
- **Measure the display font before placing headlines.** Wide display faces can run about 0.8 em per character, so check every headline's width against its column. With fontTools, sum the advance widths; it needs `brotli` for woff2. In the Zookeeper trial, "on Marinduque" alone was 10.5 em.
- **Keep headlines off the subject's face.** Screenshot every hero and move or rescale the photo if the text overlaps the animal or person.
- **Photos from a website link** are already in `inputs/photos/` (downloaded in the readiness check). Use those files.
- **Photos from a Figma frame:** the workspace usually can't download from figma.com. Call `get_screenshot` on each image node with `enableBase64Response: true`; the tool saves a local PNG (its path is shown under the image) that can be copied into `inputs/photos/` and inlined in the tiles.
- **Button edges:** a bright action color often fails 3:1 as an edge on a light background. Give such buttons an ink outline, and test the outline and focus ring on **every** surface the button sits on (light, brand band, dark).
- Fonts from trusted CDNs only (e.g. Google Fonts); CSS and JS inline.

## Notes file

`directions/directions-notes.md`:
- For each direction: concept, which research findings it draws on, which inspiration patterns it uses (by number), strengths, risks, which audience segment it suits best.
- Your recommendation, with reasons.

## Verify (required)

- Check every palette pair with `scripts/contrast.py` before writing the tiles; list the ratios on the tile.
- Render each tile with `scripts/render_check.py` (1320px) and look at the screenshots. Problems found in the first trial: nav links wrapping because of long placeholders, a mobile photo frame collapsing, two near-identical swatches in one palette. Use `white-space: nowrap` on nav links and buttons.
- Don't use a display serif below its comfortable minimum (usually around 26px) even in small UI like step numbers.
- If fonts can't load in the sandbox, use local font files so the screenshots show the real typefaces; say which fonts were verified.

## Outputs

- `directions/direction-a.html`
- `directions/direction-b.html`
- `directions/direction-c.html`
- `directions/directions-notes.md`

Summarize the three directions in a line each plus your recommendation. Tell the user they can pick one, combine elements ("A's type with C's color"), or ask for another round. If `client-update-note` is installed, offer in one line to write a client update note for sharing the tiles. Stop and wait.
