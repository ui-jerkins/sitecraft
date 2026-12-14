# Phase 7 — Developer Handoff

Role: Design Systems Specialist preparing a build-ready handoff.

Goal: give whoever builds the site (Phase 8, the client's developer, or a no-code tool) everything they need, so nothing is guessed during development.

Read first: PROJECT.md (who builds it, stack, pages in scope); design-system/ (rules, tokens, shot list); website/[brand-slug]-design-notes.md (all revisions); the Figma file: `Style Guide`, `Components`, `--> Latest Version`.

**Companion skills (if installed; see `references/companion-skills.md`):** `design-handoff`: use its checklist to make specs.md complete (layout, tokens, component props, interaction states, breakpoints, edge cases, motion). The outputs stay the files listed below.

Before starting, confirm the design is approved (the latest Phase 6 round is accepted). If not, stop.

## Outputs (in `handoff/`)

1. **`handoff/README.md`** — the entry point: the Figma link (with direct links to the Latest Version frames when node IDs are known), the pages and frames in scope, the approved version (v[N]), what's in this folder, open questions, and placeholders that still need real content.
2. **`handoff/tokens/`** — the tokens in the formats the builder needs:
   - `tokens.css` (CSS custom properties, always),
   - `tokens.json` (W3C design-tokens style: color, typography, spacing, radius, shadow, grid),
   - plus a stack-specific file when relevant (e.g. a Tailwind theme extension, or Webflow/Framer variable lists).
   Values must match the Figma variables exactly, keeping their three layers (primitives → semantic → component tokens) and names, so the developer can change one button's color the same way the designer can. Compare them and report any drift.
3. **`handoff/specs.md`** — per section and per component:
   - layout per designed frame (columns used, max width, spacing, alignment, stacking order on smaller frames); for widths that weren't designed, state the responsive behavior the developer should follow,
   - typography (text style names → sizes, line heights, fonts),
   - colors (variable names),
   - states: default, hover, focus, active, disabled, error, success, open/closed (mobile menu, accordion),
   - interactions and motion (durations and easing tokens; reduced-motion behavior),
   - accessibility notes: landmarks, heading order, labels, aria for menus and accordions, focus order, alt text per image.
4. **`handoff/components.md`** — an inventory of every Figma component: name, variants and properties, where it's used, and the matching code component name.
5. **`handoff/assets.md`** + **`handoff/assets/`** — every image, icon and logo: file name, source, export format and sizes (e.g. hero 1x/2x WebP + JPG fallback; icons as SVG; logo SVG light/dark), alt text, and licence status. For icons, give the library, npm package, version, style and licence from `inputs/brand/icons/icon-sources.md`, and the library's component package for the developer (see `references/icon-sources.md`). For images collected from a website link, copy the photo-page URL, photographer and licence from `inputs/photos/photo-sources.md`. Export from Figma when the tools allow; otherwise list exactly what to export.
6. **`handoff/content.md`** — final copy per section (from the approved copy and the Figma text), with every `[PLACEHOLDER]` and every dummy value (from the copy file's Dummy values table) listed in one table for the client to fill. Mark it plainly: none of these may go live as they are.
7. **`handoff/build-checklist.md`** — what must exist for launch: form backend and destination, analytics events (from the Phase 2 measurement plan), SEO (title, description, Open Graph, structured data only with real details), legal (privacy notice, cookie consent), performance targets, browsers and devices to test.

## Check before handing over

- Every value in specs.md exists in tokens (no stray hex codes or sizes).
- Every component used on Latest Version is in components.md.
- Every image slot has an asset entry (or a listed placeholder).
- Interaction states that aren't drawn in Figma are described in specs.md. Offer to draw them as extra frames.

Summarize what the handoff contains and what the builder still needs from the client. If `client-update-note` is installed, offer in one line to write the client update note. Stop.
