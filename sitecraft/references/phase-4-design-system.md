# Phase 4 — Design System & Rulebook

Role: Design Systems Specialist.

Goal: turn the chosen direction into enforceable rules and real tokens that guide the build.

Before starting, confirm which direction the user chose (one letter, or a combination, plus any feedback). If it isn't clear from the conversation, ask and stop.

Read first: PROJECT.md; all files in research/; the chosen file(s) in directions/ and directions/directions-notes.md; inputs/brand/ and inputs/copy/.

**Companion skills (if installed; see `references/companion-skills.md`):** `design-system` from the design plugin (documenting each component's variants, states and accessibility notes), `ui-ux-pro-max` (checking the UX & accessibility section against its guidelines) and `better-ui` (exact, consistent radius, shadow, optical-alignment and icon-state values for the rulebook and tokens).

The rulebook codifies the chosen direction. Its values come from the approved style tile and the brand assets, and are justified by the research. Record the chosen direction and the user's feedback at the top of the rulebook.

## Rulebook contents

1. **Color** — every color with hex value and role (primary, secondary, background, surface, accent, CTA, text, border, states). Contrast ratio for every text/background pair used. Where each color may and may not be used.
2. **Typography** — font roles (primary for headings, secondary for body/UI, accent if any) with families, sources and loading method, type scale (sizes for each chosen frame), weights (max 3), line heights, max text width (measure), heading usage rules.
3. **Spacing & layout** — spacing scale; the **layout grid for every frame chosen in PROJECT.md** (frame width, columns, gutter, side margin, max content width, section spacing); breakpoints; how layouts change at each breakpoint. Use the user's typed values exactly; values they left at the prefilled recommendation are labeled "(default)". Frames not chosen get no grid or design rules, but give the coded site (Phase 8) a short responsive fallback note for those widths.
4. **Components** — only those this site needs: header/nav (for each chosen frame), buttons, cards, forms (labels, errors, success), service listings, trust elements, testimonials (only if real ones exist), footer. Define states for each: default, hover, focus, active, disabled, error.
5. **Imagery, logo & icons** — photography direction, aspect ratios, cropping, treatment; logo usage (versions, minimum size, clear space, which version on light and dark surfaces); icons: the library and style/weight from PROJECT.md, sizes from the `Size` scale, stroke width where it applies, icon color tokens, and where icons are and aren't used (see `references/icon-sources.md`).
6. **UX & accessibility** — CTA hierarchy, content priority, primary user journey, mobile behavior, focus states, reduced motion, minimum 44×44px touch targets, form accessibility.
7. **Anti-patterns** — the list from PROJECT.md plus any project-specific ones from the research.

## Required checks before writing

- Run `scripts/contrast.py` on every text/background pair the direction uses **and** on UI boundaries (input borders, focus rings: 3:1). Record failures as explicit "Never" rules (e.g. accent text on light backgrounds). Add new colors where needed (form border, error, success) and check them too.
- If the direction depends on photography and the project has none, put that risk at the **top** of the rulebook, with a fallback (solid color behind every photo slot, labeled placeholders, a photo brief).
- Controls that appear side by side or in sequence use the same height (header CTA = hero CTA).
- Include a short "visual rhythm" rule set from `references/visual-richness.md` (photo budget, no long text-only runs, format variety).

## Writing rules

- Directive language: Always, Never, Prefer, Avoid, Ensure.
- Specific enough to implement without interpretation.
- Separate **Mandatory** / **Recommended** / **Optional**.
- Point each major rule to its source (research file, direction, brand guide, or usability/accessibility requirement).
- No generic advice that applies to every website.

## Tokens

Create `design-system/tokens.css` defining every color, font, type size, spacing value, radius, shadow, and breakpoint as CSS custom properties. The rulebook refers to these names. **Use the same layers and names the Figma variables will have** (`references/figma-variables.md`), so Phase 5 can build the variables straight from this file:
- **Primitives:** `--color-brand-green`, `--color-neutral-white`… (raw hex, used only by the tokens below).
- **Semantic colors:** `--color-text-heading`, `--color-surface-page`, `--color-border-strong`, `--color-icon-default`… each set to `var(--color-…primitive)`.
- **Component colors:** for every component with color, one token per part and state: `--color-btn-primary-bg`, `-text`, `-stroke`, `-icon-bg`, `-icon`, and `-hover-bg`, `-hover-text`… (same for inputs, cards, nav, badges as needed). Each points to a primitive or semantic token.
- **Type:** `--font-family-primary/secondary`, and per role `--title-1-font-size`, `--heading-h2-line-height`… (roles: Title, Heading H1–H6, Body, Label, Caption), with values per chosen frame size.
- **Space** (`--space-xs`, `--space-base`…), **Size** (`--size-lg`…), **Radius** (`--radius-md`, `--radius-full`).

In the rulebook's Color section, list the component tokens in a table (component · part · state · token · points to · contrast) and contrast-check every text/background pair, hover states included.

## Tool-specific config (if the environment supports it)

Create a short project-rules file that points to design-rules.md and tokens.css and lists the mandatory rules and anti-patterns:
- Claude Code: CLAUDE.md in the project folder
- Cursor: .cursor/rules/
- Windsurf / others: their equivalent
`design-system/design-rules.md` stays the full source of truth.

## Photo shot list

Write `design-system/photo-shot-list.md`: one entry per photo slot on the pages in scope (hero, people/team, how it works, editorial…), each with orientation and aspect ratio, where the people should sit in the frame (and where text will go), subject and moment, setting, light and grade, and what to avoid. Then check the images the user supplied (`references/image-selection.md`) against the list: matched slot, or unmatched with the reason. The user can use the list to find or shoot what's missing.

## Outputs

- `design-system/design-rules.md`
- `design-system/tokens.css` (including layout grid tokens per frame size)
- `design-system/photo-shot-list.md`
- tool-specific config, if applicable

## Final check

1. Every category covered; every value matches the chosen direction and brand assets.
2. Mandatory / recommended / optional clearly separated.
3. All text/background contrast pairs pass WCAG AA.

Summarize the core principles. Stop and wait for approval.
