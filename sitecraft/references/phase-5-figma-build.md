# Phase 5 — Design Build in Figma

Role: Senior Product Designer building a design-system-backed design in Figma.

Phase 5 builds the design into **the Figma file the user provides** (the link in PROJECT.md; if there is none, ask for it and confirm edit access before starting). It needs the Figma MCP tools. If they aren't available, say so and offer the HTML prototype from Phase 8 as a fallback. Load Figma's own `figma-use` and `figma-generate-design` guidance before the first write and follow it.

**Before building, ask about images if they aren't supplied yet** (PROJECT.md → Images says "not yet", or there is no link or files). Ask with choices: **upload them here** / **paste a Figma frame link with all the images** / **send a website link to collect them from** / **build with labeled placeholders for now**. Never fall back to placeholders without asking. The notes below are what this workflow adds, plus the pitfalls hit in the first trial.

Read first: PROJECT.md (frame sizes, grids, fonts, logo and its versions, image source, existing design and how to use it, contact details and proof assets, pages in scope); research/inspiration-notes.md (the pattern library); research/competitor-common-threads.md (homepage structure); the chosen direction in directions/; design-system/design-rules.md, tokens.css and photo-shot-list.md; inputs/copy/, inputs/brand/; the image source; the icons in inputs/brand/icons/ and their icon-sources.md; plus `references/visual-richness.md`, `references/image-selection.md` and `references/icon-sources.md`.

**Companion skills (if installed; see `references/companion-skills.md`):** `better-ui` when building the components (radius, shadows, optical alignment, icon states), and `unslop` in the AI-look check. Figma's own `figma-use` and `figma-generate-design` guidance (above) is required, not optional.

The content and accessibility rules from Phase 8 (exact client copy, placeholders, no fake proof, CTA hierarchy, 44px targets, one H1 per page) apply to the design too.

## Figma page structure (required)

Set the file up with exactly these pages, in this order. Page names made only of dashes become divider lines in Figma's page list.

| # | Page name | Contents |
|---|---|---|
| 1 | `Thumbnail` | One 1920×1080 cover frame in the user's thumbnail template, built with `scripts/figma-thumbnail.js` (see "Thumbnail" below). The user sets it as the file thumbnail (right-click → Set as thumbnail). |
| 2 | `------------` | Divider |
| 3 | `Style Guide` | Documentation frames generated from the variables and styles (see `references/figma-variables.md`): color primitives, semantic and component color tokens (with what each points to and contrast notes), typography tokens and text styles, space, size and radius scales, layout grids per frame size, logo usage, and icons. The variables and text styles themselves live in the file; this page shows them. |
| 4 | `Components` | All local components and component sets (buttons, cards, form fields, icons, photo placeholder…), in labeled groups. |
| 5 | `-------` | Divider |
| 6 | `Design` | Section header page for the designs. Leave it empty, or add one small index frame listing the current version, date and frames. |
| 7 | `--> Latest Version` | The current design: **only the frames chosen in PROJECT.md** (desktop, tablet, mobile, in any combination) for every page in scope, side by side, named `[Page] — Desktop [width]`, `[Page] — Tablet [width]`, `[Page] — Mobile [width]`. Only the latest version lives here. |
| 8 | `--------` | Divider |
| 9 | `Archive` | Previous versions. Before any revision (Phase 6), duplicate the frames from `--> Latest Version` here, group them in a section named `v[N] — [date] — [short reason]`, and then edit Latest Version. |

Setup rules:
- If the file already has pages, keep the user's content: rename an empty "Page 1" to `Thumbnail` instead of creating a duplicate, and never delete pages. Ask before moving existing content. If "Page 1" holds the user's image frame, leave it untouched and unrenamed, move it after `Archive`, and say so in the summary. Image fills are reused by hash across pages, so it doesn't need to move content.
- **File thumbnail:** `figma.setFileThumbnailNodeAsync` isn't supported through the Figma connection, and calling it rolls back the whole script. Build the cover frame without it, and ask the user to right-click the cover and choose "Set as thumbnail".
- Switch pages at most once per Figma tool call, and build each page in its own call (calls for different pages can run in parallel).
- If the plan limits the number of pages and creating one fails, report it and ask which pages to merge. Don't silently put everything on one page.

## Thumbnail

Follow the user's thumbnail template exactly; `scripts/figma-thumbnail.js` builds it. Paste the file at the top of a `use_figma` call on the Thumbnail page and call `buildThumbnail`.

- **Canvas:** 1920×1080, background #FDFBF7, clipped. Poppins for all text, whatever the brand fonts.
- **Left column:** year (top left, Poppins 24, grey #747B84); page type (Poppins 48) and project name (Poppins SemiBold 80, on two lines, shorter line first: "Heritage / Gold Apparel"), both in the brand's heading color, bound to `text/heading`; bottom left, the **client name** (Poppins SemiBold 32, #322A37) with "Project" under it (Poppins 24, grey).
- **Right side:** two tall rounded panels (radius 20, 16px white outline outside, at 67% and 41% opacity) filled with crops of the desktop design: the front panel shows the hero, the back panel, set higher, shows a section further down (`backPanelOffset`, default 0.56: pick a section with a strong photo or color block). They bleed off the frame's top, right and bottom.
- **Inputs:** year = current year; page type from PROJECT.md (Landing page for one page, Website for several); project name = the brand name; client name from PROJECT.md (asked in Phase 0; if missing, ask, defaulting to the brand name). Don't add anything else (no status, no date, no logo).
- Figma images are limited to 4096px a side; the script scales the export to fit.

## Section map (write it before building)

Before the first Figma write, write a **section map** into the design notes: one row per section of the page.

| Section | Layout pattern | Source | What is taken | What is left out |
|---|---|---|---|---|
| Hero | Rounded brand-color frame, photo pill inline in the H1 | P1 (Cleanx hero) + P3 (Cleanora hero) | Composition, pill photo | Their stats and gradient |

Rules:
- **Every section has a named source:** a pattern from the inspiration pattern library (P-number), a competitor finding, the chosen direction's tile, or the rulebook. "Standard section" is not a source.
- **At least half the sections use an inspiration pattern**, and the hero and at least one mid-page section must.
- **The existing design** (if any) is used exactly as PROJECT.md says: content and assets only, one inspiration source among others, or the layout to follow. When it's "content only", its layouts never appear in the map.
- Show the map to the user in a few lines with the Phase 5 summary, so they can see where each idea came from.

## Order of work

1. **Inspect the file before writing anything:**
   - **Earlier builds of this workflow:** pages named like this workflow's (Thumbnail, Style Guide, Components, Design, --> Latest Version, Archive), frames named `[Page] — Desktop …`, and variable collections or text styles with the brand's name. If any exist, ask with choices: **update and reuse them** (recommended when they're from this project) / **move the old frames to Archive and build fresh** / **build in new pages next to them**. Never delete anything, and never reuse variables from another brand.
   - **The user's own content:** frames on other pages (an existing design, an image frame). Leave them in place and read only what PROJECT.md says to use from them.
   - **Fonts:** check the direction's fonts (`listAvailableFontsAsync`, then try `loadFontAsync`). The Figma connection can usually load only Google Fonts, even if the user has the font installed locally. If a font is missing, tell the user before building and offer a close Google stand-in applied through shared text styles, so they can swap the family in those styles in one step afterwards. Record the stand-in in the design notes.
   - **Logo:** check which versions exist. A white-only logo is invisible on light backgrounds: use it only on dark or brand-colored areas, and use the text wordmark elsewhere until a dark version arrives.
2. **Tokens → Figma variables:** follow `references/figma-variables.md` exactly: collections `Primitives` (hidden), `Color` (semantic + component tokens, all aliases), `Typography`, `Space`, `Size`, `Radius`, built from tokens.css, with explicit scopes and code syntax on every variable. Then text styles named `[Group]/[Role]/[Weight]` with every property bound to `Typography`. Paint styles only if the user wants them, each bound to its primitive. Add an effect style for any shadow token.
3. **Pages:** create the page structure above (`Thumbnail`, dividers, `Style Guide`, `Components`, `Design`, `--> Latest Version`, `Archive`).
4. **Components** (on the `Components` page): icons from the chosen library, made from the real SVGs as `Icon/[name]` components (see `references/icon-sources.md` → "Phase 5"; never draw icons), Button set (variants per button type, with Label / Show arrow / Show icon properties), and each repeated block from the rulebook (cards, steps, FAQ item, form field set, photo placeholder, list rows). Use component properties for text and swaps. **Bind every fill, stroke, text and icon color to that component's own tokens** (`btn/primary/bg`, `btn/primary/text`, `btn/primary/icon`, the `hover-` set on hover variants…), and padding, gap, radius and icon size to `Space`, `Radius` and `Size`. Never leave a raw hex or a style-only color in a component.
5. **The first chosen frame** (usually desktop, at its width from PROJECT.md) on `--> Latest Version`, as one auto-layout wrapper with that frame's layout grid applied, built in two or three batches of sections, with a screenshot after each batch. Build it responsive from the start and with no spacer frames (see "Auto layout: real spacing and responsive frames" below).
6. **Each other chosen frame** (tablet and/or mobile, only if chosen) as its own wrapper from the same components and that frame's text styles. Each is a designed layout, not a shrunk desktop. Create text styles only for the chosen frames (Desktop/, Tablet/, Mobile/ + Shared/).
7. **Style Guide page:** build the documentation frames with `scripts/figma-doc-frames.js` in the user's documentation format, as listed in `references/figma-variables.md` (Colors — Primitives, Colors — Semantic, Typography tokens, Text Styles, Space, Size, Radius, Layout grids). Titles match their collections, values are sorted by size, specimens are bound to the variables. Screenshot each frame.
8. **Thumbnail page:** build the cover with `scripts/figma-thumbnail.js` once the desktop frame exists (see "Thumbnail" below), screenshot it, and ask the user to set it as the file thumbnail.
9. **Audit** all design frames: layer counts by type, fonts used (must be only the direction's families), text layers without a style (target 0), image fills present, no flattened screenshot of the UI, plus the variable audit in `references/figma-variables.md` (unbound colors 0, `ALL_SCOPES` 0, semantic tokens all aliases). Also the layout audit: **spacer frames 0** (empty frames or rectangles with no fill, stroke, image or content, outside instances), **x/y-placed children in plain frames 0** (except decorative pattern layers pinned with constraints), and the **resize test** (below) passed at a narrower and a wider width, with the frame restored to its design width.
10. **AI-look check:** run `references/ai-look-check.md` on full screenshots of every design frame (and the `unslop` audit if that skill is available). Fix what it finds and re-screenshot before the summary.
11. **Design notes** in `website/[brand]-design-notes.md`, including the Figma file link, the frame names, the section map, the AI-look check results, and any interaction changes that need approval.

## Auto layout: real spacing and responsive frames

Mandatory for every design frame, component and later revision. The user asked for this explicitly.

**Spacing:**
- Space comes from `itemSpacing`, padding and grouping, bound to `Space` variables. Never an empty frame, rectangle or invisible text used as a gap.
- Need different gaps inside one stack? Group the items into nested auto-layout frames, each with its own gap (e.g. heading + intro in a "Section heading" frame with gap 24, inside a section with gap 60). Or give one child padding on the side that needs extra room.
- **Dividers** are strokes on real frames: set `strokeTopWeight`/`strokeBottomWeight` on the row and 0 on the other sides, with the color bound to a border token. Never a 1px rectangle.
- **Space-between stacks** have no minimum gap. Add the minimum as padding on the child that needs it (e.g. `paddingTop` 40 on a values list), so items can't touch when the frame narrows.
- An empty frame kept only to align columns (a calendar header cell, say) is still a spacer. Give it real content, such as a column label, or restructure the layout.

**Responsive frames** (the frame must reflow when its width is dragged):
- **Wrapper:** vertical auto layout with `counterAxisAlignItems = CENTER`. Every section uses `FILL` with `maxWidth` = the max content width (e.g. 1440), so extra width becomes margin on wide screens.
  - Full-bleed backgrounds (footer, bands) may skip the cap. Cap their inner content instead (e.g. 1240) and centre it.
- **Columns:** side-by-side columns that should grow together use `FILL`, so they share the width. Add `minWidth`/`maxWidth` where a column must not get too narrow or too wide (e.g. form card min 520 / max 700, intro column min 380 / max 480).
  - Use fixed widths only for deliberate side columns (a photo, a heading column) and text measures. Give text measures a `maxWidth` rather than a fixed width wherever possible.
- **Text:** body text is `FILL` with `textAutoResize = HEIGHT`, plus a `maxWidth` for line length.
  - Turning on FILL can stretch a text that had a deliberate width. Re-apply its measure as a `maxWidth`.
  - Load the fonts before changing `textAutoResize`.
- **Overlaps and straddles** (a card over a photo edge, a terms panel over the hero) are auto-layout children, not x/y placement:
  - Use a negative `itemSpacing` in a vertical stack (e.g. -80 or -100), with the overlapping item later in the stack so it draws on top.
  - Or put the item in a horizontal row and let it overflow the band with `clipsContent = false`.
  - Never place content in a plain (non-auto-layout) frame by x/y.
- **Absolute layers** only for decoration (patterns, motifs). Pin them with constraints to their corner (e.g. top-right = horizontal MAX, vertical MIN) or STRETCH. Put them first in the stack so they sit behind the content, and lock them.
- **Wrapping rows** (chips, region lists) use `layoutWrap = WRAP` with a `counterAxisSpacing` bound to Space.
  - Grids of equal items (FAQ answers, cards) that must stay two-up at narrower widths: use a horizontal row of `FILL` columns, not fixed-width items in a wrap. Fixed widths drop to one column as soon as the frame narrows.
- **Sizing order:**
  - Set `layoutSizingHorizontal/Vertical` only after the node is inside its auto-layout parent, and again after changing the parent's direction.
  - `FILL` children need a parent that isn't hugging on that axis. A row whose cards are `FILL` vertically should itself be `HUG`.
- **Resize test (before every screenshot shown to the user):**
  1. Resize each design frame to a narrower and a wider width (1280 and 1920 for a 1440 frame), with `primaryAxisSizingMode = AUTO`.
  2. Check that sections are the expected width, that nothing overflows its parent, that nothing overlaps (form cards over intro text, say), and how the heights change.
  3. Fix what breaks, then restore the design width.
  - Record the tested range in the design notes. Below the tablet breakpoint, a desktop frame isn't expected to hold, so say so.
- **Limits Figma can't express:** say so in the notes rather than faking it. Type doesn't scale with frame width, so a giant footer wordmark stays its size and wraps or overflows on narrow frames. Size it to the content width at the design width, and note that code scales it.

## Layout grids, logo and images

- Apply a **Figma layout grid** to every design frame using the user's exact values from PROJECT.md (columns, gutter, side margin for that frame), and build sections to the max content width so content stays centered on wide frames (e.g. 1920).
- Place the **logo** from inputs/brand/ (import SVG with `createNodeFromSvg`, or use the image) in the header and footer, following the rulebook's logo rules. With no logo, use the text wordmark.
- **Images:** use the source from PROJECT.md. A Figma frame link: read the topmost image fills (image-selection.md). Uploaded files: place them with the Figma upload tool if the Figma MCP offers one; if it doesn't, ask the user to paste them into a Figma frame and send the link. **Website link:** the images were downloaded into `inputs/photos/` during the readiness check. Place them with the Figma upload tool (`upload_assets`): request one upload URL per image, passing `nodeIds` to fill existing `photo/<slot>` frames directly, or without them to create an "Images" frame first. Then POST each file's bytes with the right Content-Type. That upload also goes out from the workspace. If it's refused, send the user the downloaded files and ask them to drag them into a Figma frame and send the link; meanwhile, keep labeled placeholders. Never fall back silently. Copy each image's source and licence from `photo-sources.md` into the design notes. Match each image to the shot list.

## Pitfalls (all hit in the first trial)

- **`resize()` resets sizing to FIXED.** Set `primaryAxisSizingMode = 'AUTO'` (or `layoutSizing* = 'HUG'`) *after* resizing, or buttons and component sets come out at a fixed width and crop their contents.
- **Component sets don't hug by default.** After `combineAsVariants`, set both axis sizing modes to AUTO.
- **Switching a section from VERTICAL to HORIZONTAL** leaves its height fixed. Set `counterAxisSizingMode = 'AUTO'` afterwards, or the section collapses (sections came out 192px tall).
- **Changing a row of cards into a column:** children set to FILL on the old axis keep `layoutSizingVertical = 'FILL'` and overlap. Set each child to `HUG` vertically, and the container too.
- **Stacked image fills:** use the topmost visible IMAGE fill (see image-selection.md).
- **Fonts outside Google Fonts** can't be loaded by the Figma connection, even when installed on the user's computer. Use a stand-in through text styles (see step 1).
- **Long placeholder strings** (`[PLACEHOLDER: phone]`) widen navs and buttons. Check the header at 1440 and use short placeholders in tight spots.
- **Instance overrides:** set text through component properties (`setProperties`), not by editing text nodes inside instances.
- **Gradient scrims** can't bind to variables. Use the evergreen/brand color with alpha stops, and note it in the design notes as a deliberate raw value.
- **Translucent fills:** a paint's `opacity` can be ignored when its color is bound to a variable (a 12% nav pill rendered solid). Use a raw color with opacity for translucent fills, note it as a raw value, and screenshot to confirm.
- **Text styles detach silently:** setting `paragraphSpacing`, `fontSize` or another text property after `setTextStyleIdAsync` leaves `textStyleId` empty. Put spacing in the layout (`itemSpacing`, padding or nested auto-layout groups, never spacer frames), not on the text. Overriding text through component properties can also drop the style, so the audit must list unstyled text inside instances too.
- **Focus rings drawn as spread shadows** only render when the frame has `clipsContent = true`.
- **Failed scripts roll back completely.** Use the IDs returned by earlier calls (never guessed ones), and after an error check what exists before retrying.
- **Hand-built text lines** (a statement with inline photo pills, a headline split around a pill): measure each line in Figma and keep it within the content width, or within 1320 at 1440 with 60 margins. Keep each pill on the same line as the word it illustrates, and never leave a one-word last line. To fill a width, pack the words greedily using widths measured with a temporary text node, then rebalance the last line.
- **Wide display faces:** check every headline's width before placing it (e.g. a 120px Climate Crisis line can exceed 1320). Size the footer wordmark to the content width.
- **Bound paints can render as their placeholder color** (black or grey) even though the variable binding is correct. When binding with `setBoundVariableForPaint`, set the paint's base color to the variable's resolved value for that node (`variable.resolveForConsumer(node).value`). After a build, scan the frame and rebase any bound paint whose color differs from its resolved value.
- **Image fill order:** fills paint bottom to top, so an IMAGE fill placed before a solid fallback color is hidden by it. Keep the image last in the fills array.
- **Sibling frames can change:** after editing one frame, read the section heights of the other design frames on the page. In the Zookeeper trial, a section in the other frame gained 160px of padding.

## Rules from the rulebook that are easy to miss in Figma

- Header CTA is the same height as hero CTAs.
- Serif display faces are never used below their minimum size (e.g. hero step numbers become sans when small).
- Text over photos sits on the scrim. Check legibility with the *real* photo, not the placeholder.
- Mobile tap targets are at least 44px (icon buttons, footer links, phone links).

## A second direction for comparison (only when the user asks)

If the user asks to see another direction built beside the chosen one:
- Keep the chosen system untouched. Create a separate variable collection (`[Brand] — Direction X`, variables prefixed `x/…`), prefixed text styles (`X/…`) for sizes that differ, and prefixed components (`X / Button`…) in their own labeled group on the Components page. Reuse the shared text styles where sizes match.
- The comparison frame follows the same auto-layout rules: no spacer frames, responsive, and resize-tested.
- Place the frame 200px to the right of the chosen one. Rename both with a direction suffix (`Homepage — Desktop 1440 — Direction C`) and add a label above each, e.g. "(chosen)" and "(comparison)".
- Use the same approved copy and photos, so the comparison is about design only. Contrast-check any new pairs.
- When asked to make a section "not similar" to the other direction, change the layout device (e.g. inline photo pills → a split with an overlapping photo pair). Changing only the colors isn't enough. Archive first and log the change.
- Add a section for the direction to the design notes: its system, section map, audit and raw values.

## Interaction changes need approval

Don't change how the primary goal works without asking. If the brief says "Request a site visit" and the build turns it into a pop-up form, a separate page, a booking tool or a scroll to a form, that's a UX decision: draw it, but list it under "Needs your OK" in the summary. The same goes for adding carousels, marquees that animate, sticky bars, or anything that moves.

## Before handing over

Run the visual-richness checks and the AI-look check. If they fail, fix them now rather than waiting for Phase 6.

## Not drawn by default (list them in the design notes)

Interaction states: open mobile menu, accordion open/close beyond one example, form error and success states, hover/focus. Offer to draw them as extra frames.
