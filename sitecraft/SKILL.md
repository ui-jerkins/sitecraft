---
name: "sitecraft"
description: Research-driven website design workflow in gated phases (intake, competitor research, strategy, copy, style tiles, design system, Figma design build, review, dev handoff, development). Use when the user says "start a new website project", "run phase N", "next phase", "website workflow status", "sitecraft status", or invokes /sitecraft (formerly /website-design-workflow).
---

# Sitecraft

An approval-gated process that takes a website project from intake and competitor research to a reviewed design in the user's Figma file, then to developer handoff and code. Each phase reads the outputs of the earlier ones from the project folder and writes its own outputs there. The user approves every phase before the next one starts.

| Phase | Name | Reference file | Main outputs |
|---|---|---|---|
| 0 | Intake & readiness check | references/phase-0-intake.md | PROJECT.md (brand colors, headline/body fonts, logo, chosen frames and their grids, images, Figma link, scope), folders, readiness report |
| 1 | Competitor & inspiration analysis | references/phase-1-analysis.md | research/[slug]-analysis.md, research/inspiration-notes.md (with the pattern library) |
| 2 | Common threads & strategy | references/phase-2-strategy.md | research/competitor-common-threads.md |
| 2b | Homepage copy (only if no client copy) | references/phase-2b-copy.md | inputs/copy/homepage-copy.md |
| 3 | Visual directions (style tiles) | references/phase-3-directions.md | directions/direction-a/b/c.html, directions/directions-notes.md |
| 4 | Design system & rulebook | references/phase-4-design-system.md | design-system/design-rules.md, tokens.css, photo-shot-list.md |
| 5 | Design build in the user's Figma file | references/phase-5-figma-build.md + references/figma-variables.md | Figma pages (Thumbnail, Style Guide, Components, Design → Latest Version, Archive), variable collections (Primitives, Color with semantic and component tokens, Typography, Space, Size, Radius), text styles bound to variables, components, design frames, design notes with the section map and AI-look check |
| 6 | Design review & refinement (Figma) | references/phase-6-review.md | archived previous version, updated Latest Version, revision notes |
| 7 | Developer handoff | references/phase-7-handoff.md | handoff/ (README, tokens, specs, components, assets, content, build checklist) |
| 8 | Development (code from Figma) | references/phase-8-development.md | website/ code (prototype or production), dev notes, launch checklist |

Shared guidance: `references/visual-richness.md` (avoiding a "plain" page), `references/ai-look-check.md` (avoiding a generated, template look), `references/image-selection.md` (image sources, choosing and placing photos), `references/icon-sources.md` (icon libraries such as Phosphor, Lucide, Tabler, Heroicons and Material Symbols: choosing, downloading, licences and use in each phase), `references/companion-skills.md` (other installed skills each phase uses, when they're available) and `references/figma-variables.md` (the variable collections, semantic and component color tokens, bindings and Style Guide documentation every Figma build uses).

## Step 1 — Work out which phase to run

1. If the user named a phase ("run phase 3", "do the style tiles", "review the design", "prepare the handoff"), run that phase.
2. If the user said "new project" / "start a website project", run Phase 0.
3. If the user said "next", "continue", or "status", find the project folder (the folder containing PROJECT.md; ask if there are several) and check which outputs exist:
   - No PROJECT.md → Phase 0
   - No research/*-analysis.md → Phase 1
   - No research/competitor-common-threads.md → Phase 2
   - No file in inputs/copy/ → Phase 2b
   - No directions/direction-*.html → Phase 3
   - No design-system/design-rules.md → Phase 4
   - No website/*-design-notes.md → Phase 5
   - Design not yet approved by the user → Phase 6
   - No handoff/README.md → Phase 7
   - PROJECT.md says we build the site and there's no code in website/ → Phase 8
   - Otherwise → done; offer Phase 6 or 8 revisions.
   For "status", report this list with ✔ / ✗ per phase and stop. For "next"/"continue", say which phase you are about to run and why in one line, then run it.
4. Before running phase N, check that the previous phase's outputs exist and are not empty. If they are missing, say so and stop. Never assume an earlier phase was completed.
5. Phase 5 needs the Figma file link with edit access. If PROJECT.md doesn't have one, ask for it before starting. If the images haven't been supplied yet, ask about them too: upload them here, paste a Figma frame link, send a website link to collect them from, or confirm building with placeholders. Never fall back to placeholders without asking.
6. Design only the frames chosen in PROJECT.md (desktop, tablet, mobile, in any combination). Never add a frame the user didn't choose, and never drop one they did.

## Step 2 — Run the phase

1. Read the reference file for that phase in full. It contains the complete instructions for the phase.
2. **Companion skills:** look up the phase in `references/companion-skills.md`, check which of its skills are installed in this session, and load each one's SKILL.md before the step it helps with. Skip any that aren't installed; the phase works without them.
3. Follow the universal rules below in addition to the phase instructions.
4. Read every input the phase lists under "Read first" (full contents, not just filenames).
5. Do the work and save the outputs in the project folder (and the Figma file, for Phases 5–6).
6. Verify each output: files exist and contain what they should, and **anything visual has been looked at** (see "Verify visually").
7. Give a short summary: what was created, the key findings or decisions, problems found and fixed during checks, the companion skills used, and anything that needs the user's input. Then stop.

## Universal rules (apply in every phase)

- **PROJECT.md is the source of truth** for business details, brand colors, fonts, logo, frame sizes and grids, image source, deliverables and anti-patterns. Read it first in every phase.
- **Never fabricate** business information, services, certifications, statistics, testimonials, client logos, awards, prices or achievements. Show missing facts the way PROJECT.md → "Missing facts" says (asked at intake):
  - **Dummy text** (the default for design work, because `[PLACEHOLDER]` tags make a design look unfinished): realistic sample values such as "8:00 AM – 5:00 PM" or "₱350". Every one is listed in a **Dummy values** table at the end of the copy file and stays fictional. Never present one as real, and replace them all before launch. Invented phone numbers, emails and domains may belong to someone real, so never publish them.
  - **Placeholder tags:** `[PLACEHOLDER: description]`.
  Proof stays out either way: no dummy testimonials, client logos, awards or statistics.
- **Preserve client copy exactly** unless the user explicitly asks for changes. Copy drafted by the AI (Phase 2b, or new lines added later) is labeled as draft, and its new lines are listed for approval.
- **Separate evidence from interpretation.** Never state exact font names, sizes, or hex values from screenshots unless they can be verified; describe them and label approximations "approx."
- **Respect the anti-pattern list** in PROJECT.md in every visual phase.
- **The inspiration is a design input.** From Phase 3 on, layouts draw on the pattern library in research/inspiration-notes.md, and every section of the design names its source in the section map (Phase 5). Re-read the pattern library whenever a design is called plain, generic or "AI".
- **An existing design is used only as PROJECT.md says** (content and assets only / one inspiration source / the layout to follow). Never copy its layout unless that's the recorded choice.
- **Interaction changes need approval.** Changing how the primary goal works (a pop-up instead of a form, a booking tool, a new page) or adding motion is drawn, then listed under "Needs your OK".
- **Use installed companion skills, but this workflow wins.** Use the skills listed for each phase in `references/companion-skills.md` when they're installed. Their advice never overrides PROJECT.md, the brand, client copy, the approved direction, the rulebook or the approval gates, and their own intake questions, rounds and extra deliverables are skipped.
- **Never claim a file was saved, a skill was used, or visual testing done,** unless you did it.
- **Variables, not only styles.** In Figma, every color, spacing, size and radius is a variable, and every component color uses its own component token (e.g. `btn/primary/text`), so one element can be changed without touching others. Details in `references/figma-variables.md`.
- **Real auto-layout spacing, never spacer frames.** In Figma, space comes only from auto-layout gaps (`itemSpacing`), padding, grouping and real strokes, all bound to `Space` variables. Never add an empty frame, rectangle or invisible element to make space or draw a divider. A divider is a stroke on a real frame (e.g. a row's top border). An empty frame used only to align columns gets real content (a column label) or the layout changes. Details in `references/phase-5-figma-build.md` → "Auto layout".
- **Responsive auto layout.** Every design frame must reflow when its width is dragged: sections fill the frame and cap at the max content width, columns use fill with min/max widths, overlaps are auto-layout children (negative gaps), and nothing is placed by x/y in a plain frame. Test each frame at a narrower and a wider width (e.g. 1280 and 1920 for a 1440 frame) before showing it.
- **Build on previous outputs.** Edit rather than replace, unless a rewrite is necessary and stated. In Figma, archive the previous version before revising (Phase 6).
- **Ask with choices, in one batch, with defaults.** Use a question tool with tappable options when available (up to 4 questions per screen). Use text questions for names and links, number questions (prefilled with the recommendation) for measurements, and multi-select where several answers can apply. Every question has a recommended option, and the user can always answer "use your recommendation(s)". Apply the defaults, label them "(default)" in PROJECT.md, and say which you applied.
- **Approval gate:** finish one phase, summarize, and stop. If the user gives feedback instead of approval, revise the current phase's outputs and stop again. A user supplying a missing input, or saying "approve", "go" or "next", counts as approval to continue.

## Verify visually

- **HTML (style tiles, code builds):** run `scripts/render_check.py` with the real fonts, check for overflow, then look at the screenshots (crop to sections when long). Fix and re-render.
- **Colors:** run `scripts/contrast.py` on brand colors at intake, on every palette before style tiles, and on every text/background pair and UI boundary (input borders, focus rings) before the rulebook is final. Text needs 4.5:1 (3:1 for large text); UI boundaries need 3:1.
- **Figma:** screenshot each section batch after building it, and audit layers, fonts and variable bindings at the end (see phase-5-figma-build.md and figma-variables.md).
- **AI look:** before showing any design (Phases 5, 6 and 8), run `references/ai-look-check.md` on full screenshots and fix what it finds.

## Delivering files to the user

- In a coding environment, write files into the project folder; the user opens them there.
- In a chat environment that can send files, also send each phase's main outputs (analyses, strategy, copy, style tiles + notes, rules + tokens + shot list, design notes, handoff README, dev notes).
- Figma work is delivered in the user's file. Give the page and frame names in the summary.
- If files cannot be created, output each file as a separate code block with its intended path as the heading.

## Inputs the user supplies

Phase 0 collects these, with choices and defaults:
- **Reuse (only if earlier projects exist):** start fresh, or reuse an earlier project's inputs (and optionally its research).
- **Brand:** colors (I have them / logo only / preferences / choose for me), whether they're fixed, logo files and which versions exist (colour / dark / white).
- **Fonts (always asked):** the headline font and the body font, by name. A skipped role gets a suggestion after research.
- **Frames (always asked):** which to design, in any combination: desktop, tablet, mobile. Then the width of each.
- **Grid (always asked, per chosen frame):** columns, gutter, side margin and section spacing, as numbers the user can type, prefilled with the recommended values.
- **Images (always asked):** upload them in the chat, paste a Figma frame link holding all the images, send a website link to collect them from (Unsplash, Pexels, the client's site: downloaded with source and licence recorded, and tested at intake because the session's network may block the site), or none yet (placeholders + shot list, asked again before Phase 5).
- **Icons (always asked):** an icon library (Phosphor, Lucide, Tabler, Heroicons, Material Symbols), the client's own icons, or "choose for me" (Phosphor Regular), plus the style or weight. Icons are downloaded as real SVGs from the library's npm package and recorded with their licence (`references/icon-sources.md`). Never draw icons or use emoji as icons.
- **Existing material (always asked):** whether an existing design exists and how to use it, contact details, which proof can be shown (client logos, accreditations, testimonials) and where those files are.
- **Client name** (for the Figma thumbnail; defaults to the brand name).
- **Figma file link** for the design.
- **Competitors:** at least 3 aimed at the same audience, as full-page desktop and mobile screenshots named `[site-slug]_[page]_[device].png` → `inputs/competitors/`.
- **Inspiration:** 1–2 sites outside the industry → `inputs/inspiration/`.
- **Copy** → `inputs/copy/` (if none, Phase 2b drafts it).

The PROJECT.md template is in `assets/project-template.md`.

## Scripts

- `scripts/contrast.py` — WCAG contrast ratios. `python3 scripts/contrast.py "#16211D:#F3EEE4" "#FFFFFF:#D39A2C"`; `--file pairs.txt` (one `fg:bg  label` per line); `--ui` to test UI boundaries against 3:1. Exits 1 if any pair fails.
- `scripts/figma-doc-frames.js` — Style Guide documentation builder for Phase 5, in the user's documentation format (header with tag and count pills, bordered tables, card grids). Paste it at the top of a `use_figma` call and call `buildDocFrame` (tables: colors, typography, text styles, grids) or `buildDocCards` (radius, stroke, space). Usage notes are at the top of the file.
- `scripts/figma-thumbnail.js` — builds the Figma cover in the user's thumbnail template (year, page type, project name, client name, two panels cropped from the desktop design). Usage notes at the top of the file.
- `scripts/render_check.py` — renders HTML files with Playwright at given widths, reports overflow and loaded fonts, saves full-page PNGs. Needs Playwright with Chromium or Chrome (`--chrome /path`). If Google Fonts are blocked, pass `--font-css` with local `@font-face` rules (e.g. built from npm `@fontsource` packages).
