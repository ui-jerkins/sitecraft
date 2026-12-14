# Phase 0 — Intake & Readiness Check

Role: Design Project Lead.

Goal: collect everything the project needs before research starts (brand, layout, images, deliverable, scope), so later phases never have to guess.

There are two parts: **A. Intake questions** (new project) and **B. Readiness check** (once inputs exist).

---

## A. Intake questions

### How to ask

- Ask with tappable choices when a question tool is available (e.g. AskUserQuestion: up to 4 questions per screen, 2–4 options each, one recommended option first). Otherwise use a numbered list with lettered options.
- **Every question has a recommended default.** The user can answer "use your recommendation" for any question or for the whole intake.
- Fill in anything the user has already said instead of asking again.
- Offer two modes on the first screen:
  - **Quick intake** (recommended for most projects): screens 1–6 below. Everything else gets a default, labeled "(default)" in PROJECT.md.
  - **Full intake:** screens 1–6 plus the extra detail screens.
- **Never skip screens 3 (fonts), 4 (frames, images + icons), 6 (grid) or 7 (existing material and real assets), even in quick mode.** These are the user's design decisions and real business facts, not defaults to fill in silently.
- Use the question tool's input kinds: **text** questions for names and links, **number** questions (with `defaultValue` set to the recommended value) for grid values, and **multiSelect** for frames. A skipped text question means "choose / suggest for me"; a number left at its default means the recommended value.

### Before screen 1 — Reuse an earlier project?

Look for other project folders (folders with a PROJECT.md) in the working directory. If there are any, ask first, with choices:
- **Start fresh** (recommended for a new client).
- **Reuse inputs from [project name]:** copy its inputs/ (copy, competitors, inspiration, brand, photos) into the new project, and prefill every intake answer from its PROJECT.md. Then ask only the screens whose answers the user wants to change, plus screens 3, 4, 6 and 7, shown prefilled so the user can confirm or change them.
- **Reuse inputs and research:** as above, and also copy research/. Phase 1 then only checks the copied analyses against any new inputs, and Phase 2 is re-run if the positioning changed.

Record the source project in PROJECT.md. Never copy the old directions, design system or Figma build: those are what a new run is for.

### Screen 1 — Project

1. **Project type:** real client project (recommended) / practice project (a fictional brand, clearly labeled).
2. **Brand name, business type and location** (free text).
3. **Client name** (free text): the agency or person the work is for, shown on the Figma thumbnail under the project name (e.g. "X Designs"). It can be the same as the brand; offer "same as the brand" as the default.
4. **Figma file for the design** (Phase 5 builds into it): paste the link / I'll give it later / create a new file for me. Phase 5 needs a file with edit access. If it's "later", ask again at the start of Phase 5.
5. **Intake mode:** quick (recommended) / full.

### Screen 2 — Brand colors and logo

1. **Brand colors:**
   - **I have brand colors:** ask for hex codes by role: primary, secondary, accent, and neutrals if known (background, text). Partial answers are fine; the AI proposes the missing roles and labels them as proposed.
   - **I only have a logo:** a palette is extracted from the logo in Phase 3 and approved there.
   - **I have preferences, not a palette:** free text (e.g. "warm, greenish, no red, nothing childish").
   - **Choose for me** (recommended when there's no brand): palettes are proposed **after research** (Phase 3 style tiles), not now, so they're informed by what competitors use.
2. **Are the brand colors fixed?** Fixed (must be used as given) / flexible (can be refined: tints, darker shades for text, an added accent).
3. **Logo:** I'll upload it (SVG preferred) / it's in the Figma file (paste the frame link) / no logo yet, use a text wordmark (recommended if none).
4. **Which logo versions exist?** (**multiSelect**: full colour / dark (for light backgrounds) / white (for dark backgrounds) / only one version). If the only version is white, warn now: it will be invisible on light backgrounds, so the header either sits on a dark or brand-colored bar, or uses the text wordmark until a dark version arrives. Record the missing version as a request to the client.

**When colors are given:** run `scripts/contrast.py` on each against white and against near-black immediately, and report which can carry text, which only work for large text or backgrounds, and which fail. Tell the user now, not in Phase 4.

### Screen 3 — Fonts (always asked)

Ask directly, as **text questions**, one per role:

1. **"Which font for headlines?"** (placeholder: "e.g. General Sans. Skip and I'll suggest a pairing after research")
2. **"Which font for body text?"** (placeholder: "e.g. Inter. Skip and I'll suggest one")
3. Full intake only: **accent font** (numbers, quotes, labels), or "none".

A skipped role is recorded as "choose for me": Phase 3 proposes a pairing for it in each direction.

**When fonts are named:**
- Check that each is available for the web (Google Fonts, Adobe Fonts, Fontshare, or a licence the client owns). Record the source in PROJECT.md.
- **Warn now about Figma:** the Figma connection used in Phase 5 can usually load only Google Fonts, even when the user has the font installed on their own computer. For a non-Google font, Phase 5 builds with a close Google stand-in applied through shared text styles. The user then swaps the family in those styles in one step. Record "Figma: stand-in needed" in PROJECT.md.

### Screen 4 — Frames, images, icons and goal (always asked)

1. **"Which frames should I design?"** (**multiSelect**: Desktop / Tablet / Mobile). Any combination is valid, including one frame only. Recommended: Desktop + Mobile. Only the chosen frames are designed in Phases 3–6. The coded site (Phase 8) is still responsive at every width.
2. **"Which images should I use?"** This is always asked, never defaulted:
   - **I'll upload them here:** the user attaches the image files in the chat; they go in `inputs/photos/`.
   - **I'll paste a Figma frame link:** a frame in Figma that holds all the images (the most reliable source for the Figma build). Ask for the link on screen 5.
   - **I'll send a website link:** a page to collect the images from, such as an Unsplash or Pexels collection or photo pages, or the client's current site. Ask for the link(s) on screen 5. The workflow downloads the images into `inputs/photos/`, records each image's source and licence, and places them in Figma itself (see `image-selection.md`). The link is tested in the readiness check, because this session's network may not allow the site.
   - **None yet:** use labeled placeholders; Phase 4 writes a photo shot list. Ask again before Phase 5.
   - A shared folder (Drive, Dropbox), only if the user types it: handled as in `image-selection.md`.
3. **"Which icon library should I use?"** Always asked, so icons are real and consistent instead of drawn or emoji (details in `icon-sources.md`):
   - **Choose for me** (recommended): Phosphor Regular, or another library if the approved direction calls for it.
   - **Phosphor** · **Lucide** · **Tabler** · **Heroicons** · **Material Symbols** (offer the two or three most likely as options; the user can type any other open library).
   - **The client's own icons:** uploaded SVGs or a Figma frame link (asked on screen 5).
   - **No icons.**
4. **Primary goal:** the one action the site must drive (e.g. book a consultation, call, buy, sign up). Free text with an example.

### Screen 5 — Frame widths and image link

One question per frame chosen on screen 4 (skip the others):
- **Desktop width:** 1440 (recommended) / 1920 / 1280, or a custom number typed in.
- **Tablet width:** 768 (recommended) / 834 / 1024, or a custom number.
- **Mobile width:** 390 (recommended) / 375 / 360, or a custom number.
- **Icon style** (only if a library was named on screen 4): Phosphor weight (thin / light / regular (recommended) / bold / fill / duotone); Heroicons or Tabler outline (recommended) / solid or filled; Material Symbols outlined / rounded (recommended) / sharp; Lucide stroke 2 (recommended) / 1.5. Skip for "choose for me". For the client's own icons, ask for the upload or the Figma frame link here.
- **Figma image frame link** (text question), if the user chose that source. If they chose upload, ask them to attach the files now, or say they'll do it before Phase 5.
- **Website link(s)** (text question), if the user chose that source: one or more page links, one per line (placeholder: "e.g. an Unsplash collection, Pexels photo pages, or the client's site"). Then ask, with choices: **pick the best ones for the shot list** (recommended) / **use every image on the page** / **only the ones I name** (text). If the link is the client's own site, add: **"Does the client own these images or have the rights to use them?"** (yes / not sure). "Not sure" means they're used as stand-ins only, and that's recorded.

### Screen 6 — Layout grid (always asked, one screen per chosen frame)

For each chosen frame, ask **four number questions**, each prefilled (`defaultValue`) with the recommended value from the table below:

1. **Columns** (min 1, max 24)
2. **Gutter** in px: the space between columns (min 0, max 80)
3. **Side margin** in px: the space between the screen edge and the content (min 0, max 400)
4. **Section spacing** in px: the vertical padding of each section (min 16, max 240)

Title each screen with the frame and width (e.g. "Desktop 1440 grid"). Use the description line to say the values are prefilled with recommendations.

**Max content width** = frame width − 2 × side margin. For frames wider than 1440, also ask for the max content width as a number (recommended 1440), so content stays centered and doesn't stretch.

Check the answers: columns × column width + (columns − 1) × gutter must fit the content width with a column width of at least 40px. If it doesn't, say so and suggest the nearest values that work.

#### Recommended grids (the prefilled defaults)

| Frame | Columns | Gutter | Side margin | Max content width | Section spacing |
|---|---|---|---|---|---|
| 1920 | 12 | 32 | 240 (centered) | 1440 | 128 |
| 1440 | 12 | 32 | 100 | 1240 | 96 |
| 1280 | 12 | 24 | 80 | 1120 | 96 |
| 1220 | 12 | 24 | 60 | 1100 | 96 |
| 1024 (tablet landscape) | 12 | 24 | 40 | 944 | 80 |
| 768 / 834 (tablet) | 8 | 24 | 32 | width − 64 | 80 |
| 390 / 375 / 360 (mobile) | 4 | 16 | 20 | full width | 64 |

For a custom width, prefill with the row for the nearest width.

On frames wider than 1440, warn that body text must stay within its max line length (about 65 characters). The extra width goes to margins and imagery, not longer lines.

### Screen 7 — Existing material and real assets (always asked)

1. **"Is there an existing design for this site?"** (for example a homepage the designer already drew, a wireframe, or the current live site):
   - **No** (recommended when there is none).
   - **Yes, use it only as a source of content and assets** (recommended when there is one): real contact details, logos, photos and wording are taken from it. Its layout is not copied; the layout comes from the research, the inspiration and the chosen direction.
   - **Yes, use it as one more inspiration:** borrow specific devices from it, named in the section map, alongside the inspiration boards.
   - **Yes, it's the layout to follow:** the workflow refines it (direction, system, polish) instead of designing new layouts.
   Ask for the Figma frame link or the URL. Record the choice in PROJECT.md, because it decides how much the build may borrow from it. In an early trial this wasn't asked: one version ignored the designer's file and the next copied it too closely.
2. **Contact details** (text question): phone, email and address as they should appear on the site. Skipped means placeholders.
3. **"Which proof can the site show?"** (**multiSelect**: client logos / accreditations or memberships / real testimonials / none yet). For each one ticked, ask where the files or wording are (uploaded here, a Figma frame link, or the existing design above). Only what is supplied here or in the copy may appear on the site.
4. **Company details for the footer** (full intake, or quick intake when the site needs a legal footer): registered name, company number, VAT number. Anything missing becomes a placeholder and goes on the client list.
5. **"How should missing facts appear in the design?"** (always asked):
   - **Realistic dummy text** (recommended): hours, prices, addresses and contact details are filled with plausible sample values so the design reads naturally. Every value goes in a "Dummy values" table in the copy file, and all are replaced before launch.
   - **`[PLACEHOLDER: …]` tags:** visible tags in the design. Use this when the client will review the design and could mistake sample values for their own.
   Either way, proof (testimonials, client logos, awards, statistics) is never invented. Record the choice in PROJECT.md → "Missing facts". In the Zookeeper trial the tags made the design look off, and the user asked to switch to dummy text after the copy was written.

### Extra screens (full intake only)

- **Brand personality:** three words that describe the brand; tone of voice (warm and plain / premium and formal / energetic / technical); styles or sites the user dislikes; corner style (sharp / slightly rounded / very rounded).
- **Scope:** pages in scope (homepage only / list); sections that must appear; number of style directions (3 recommended / 2 / 1).
- **Contact and conversion:** contact methods (phone, form, booking tool, WhatsApp, Messenger, email); what happens after a form submission.
- **Audience and language:** primary audience in one sentence; language(s), and whether the site is multilingual.
- **Content inventory:** client copy (final / draft / none → Phase 2b); verified testimonials, stats, certifications, awards, client logos; stock photos allowed? (The icon library is asked on screen 4.)
- **Build and delivery:** who builds the site (us in Phase 8 / the client's developer / a no-code tool: Webflow, Framer, WordPress); tech stack; deadline; review rounds.
- **Requirements:** accessibility level (WCAG 2.1 AA recommended); dark mode (no / yes); legal (privacy notice, cookie consent, regulated claims in health or finance); SEO focus (main keywords, location).

### After the questions

1. Create the project folder `[brand-slug]-project/` with:

```
[brand-slug]-project/
  PROJECT.md
  inputs/
    competitors/
    inspiration/
    brand/
    copy/
    photos/
  research/
  directions/
  design-system/
  website/
  handoff/
```

2. Copy `assets/project-template.md` (from this skill) to `PROJECT.md` and fill it with the answers. Mark defaults "(default)" and AI proposals "(proposed)". Never invent business facts.
3. Tell the user what to supply next:
   - **Competitors:** at least 3 sites aimed at the **same audience**. Full-page homepage screenshots, desktop and mobile, named `[site-slug]_[page]_[device].png` → `inputs/competitors/`.
   - **Inspiration:** 1–2 sites **outside the industry**, same naming → `inputs/inspiration/`.
   - Brand files → `inputs/brand/`; copy → `inputs/copy/`; images per the chosen source; client logos, accreditations and testimonials → `inputs/brand/` (or the Figma frame link).
4. Stop. When inputs arrive, run part B.

---

## B. Readiness check

Read first: PROJECT.md and everything in inputs/.

1. List every file in inputs/ by folder.
2. Group competitor and inspiration screenshots by site slug. For each, note the pages and devices covered. Flag any competitor without a mobile screenshot, and any file that doesn't follow the naming convention (suggest a rename).
3. **Competitor count and audience.** Fewer than 3 competitors is **blocking** for a real project (for a practice project, say it's thin and let the user decide). If the user chooses to go ahead without competitors, record that in PROJECT.md. Any in-industry inspiration boards then also get full analysis files in Phase 1, labeled "standing in for a competitor", and Phase 2 marks each finding [seen] / [sector knowledge] / recommendation. Check that each competitor targets the *same audience*. A recruitment page, an investor page or a page for another customer segment is useful for its look only. Label it as such; it doesn't count toward the 3.
4. **URL-only competitors:** offer, in order: (a) the user uploads full-page desktop and mobile screenshots; (b) you capture them yourself if a browser tool is available, at 1440 and 390; (c) a text fetch for context only, never as a substitute for the visual analysis.
5. **Inspiration from inside the industry:** suggest moving it to competitors, or labeling it "in-industry concept". Showcase concepts (Dribbble, Behance) have mock content, so analyze only their design, never their numbers or claims.
6. **Screenshot quality:** flag sticky headers captured over content, cut-off pages and missing mobile views, so Phase 1 doesn't mistake capture artifacts for design flaws.
7. **Brand check:** confirm the logo files (format, and which of colour / dark / white exist; flag a white-only logo), the colors (with contrast results) and the fonts (web and Figma availability). Never guess font names from images.
7a. **Existing design and real assets:** open the existing design (if any) and list what it holds: contact details, client logos, accreditations, photos, wording. Note anything in it that contradicts PROJECT.md or the copy. Restate how it will be used (content only / inspiration / layout to follow).
8. **Images:** confirm the source works. Open the Figma frame, or list the uploaded files. For a **website link**, run the test in `image-selection.md` → "Website link" now: read the page, download one image, and report the result. If the site is blocked, say so in this report, name the exact hosts to allow, and offer the other sources. Don't let Phase 3 or Phase 5 discover it. Identify each photo by screenshotting its own node, never by its position on a canvas screenshot. In the Zookeeper trial, guessing from positions swapped two node IDs. If the user picked a source but hasn't supplied it yet (no link, no files), list it under **Missing** and ask for it again here.
8b. **Icons:** if a library was chosen, run the download test in `icon-sources.md` → "Getting the files": `npm pack` the package and extract one icon. Report whether it worked; if npm is blocked, ask the user now how they'll supply the icons (upload or Figma frame). For the client's own icons, list the files and flag any that aren't SVG.
9. **Copy:** list what the client copy covers and what's missing. If there's none, Phase 2b will draft it.
10. Compare PROJECT.md with the inputs and list contradictions.
11. Produce a readiness report in the conversation: **Ready** · **Missing (blocking)** · **Missing (non-blocking)** · **Questions for the client.**

Don't create research files in this phase. Stop and wait for approval.
