# Phase 8 — Development (code from the approved Figma design)

Role: Senior Frontend Developer.

Goal: build the website in code so it matches the approved Figma design, then make it launch-ready.

Run this phase only when PROJECT.md says we build the site. If the client's developer or a no-code tool builds it, Phase 7's handoff is the final deliverable. Offer to help with a no-code build (e.g. a Webflow or Framer structure) only if asked.

Read first: PROJECT.md (stack, pages in scope, frame sizes and grids); everything in `handoff/` (Phase 7: tokens, specs, components, assets, content, build checklist); design-system/design-rules.md; and the Figma frames on `--> Latest Version`. Read them with the Figma design-to-code tools when available (load Figma's design-to-code guidance first), and take screenshots to compare against. If Phase 7 hasn't run, run it first or stop.

**Companion skills (if installed; see `references/companion-skills.md`):** `frontend-design` (staying faithful and distinctive rather than drifting to template defaults), `better-ui` (final CSS polish), `ui-ux-pro-max` (guidance for the stack in PROJECT.md), `accessibility-review` (WCAG 2.1 AA audit of the coded pages) and `unslop` in the AI-look check. Design decisions still aren't changed in this phase.

## Build modes

- **Prototype:** one self-contained HTML file per page, for presentation or client review. Inline the CSS (including tokens) and JS; external fonts and libraries only from trusted CDNs.
- **Production:** the stack in PROJECT.md. Separate files for styles, scripts and components; import the handoff tokens rather than copying values; one code component per Figma component (names from `handoff/components.md`); a README covering structure, how to run, how to deploy, and what still needs connecting.

## Match the design

- Build every page and frame size in scope. The layout grid, max content width and breakpoints come from the tokens.
- Compare against Figma: render with `scripts/render_check.py --widths` set to the frame widths chosen in PROJECT.md and compare each section with the Figma screenshot at the same width. List and fix differences in spacing, type, color, alignment, image crop and component states.
- Implement the states and interactions described in `handoff/specs.md` (mobile menu, accordion, form states, hover/focus), even where Figma doesn't draw them.

## Build rules

- Follow the rulebook. Use token names; never hard-code values that bypass tokens.
- Follow the approved homepage structure. Add or remove sections only with a stated reason, never to pad the page.
- Use client copy exactly as supplied. Where copy is missing, use `[PLACEHOLDER: …]`. A prototype may use the dummy values from the copy file. A production build must not: replace each one, or switch it back to a placeholder and list it in the launch checklist.
- Use real client photos if supplied; otherwise clearly labeled placeholders at the specified aspect ratios. No random stock imagery.
- Never fabricate logos, certifications, stats, testimonials, or achievements.
- Respect every anti-pattern.
- No element that looks interactive but does nothing.

## Responsive

The site must work at every width, even where only some frames were designed. Follow the Figma frames where they exist and the rulebook's responsive notes elsewhere. Design desktop, tablet, and mobile deliberately: navigation, stacking order, grids, spacing, image crops, CTA placement, and type scale all adapt. Do not just shrink the desktop.

## Accessibility

Semantic HTML5 landmarks and heading order; meaningful alt text; AA contrast; keyboard-accessible nav and menus; visible focus states; labeled form fields with error messages; `prefers-reduced-motion` respected; touch targets at least 44×44px.

## SEO & performance

- Unique `<title>` and meta description (from client copy or marked as placeholder); Open Graph tags.
- One H1; logical heading hierarchy.
- Structured data (e.g. LocalBusiness) only with real business details; otherwise a commented placeholder.
- Images sized correctly, lazy-loaded below the fold, width/height set to avoid layout shift.
- Fonts: preconnect, `font-display: swap`, only the weights used.

## Forms & conversion

- Connect the form to the destination in the build checklist (email service, CRM, form service or the client's backend). If no destination has been decided, build the frontend fully (validation, error and success states), clearly mark where submission must be connected, and list it as a launch blocker.
- Add a privacy/consent note placeholder near any form collecting personal data.
- Mark primary conversion elements with data attributes for analytics, e.g. `data-track="cta-hero"`, and wire the analytics events from the build checklist when the analytics tool is known.

## Technical — by deliverable type

**Prototype:** one self-contained HTML file; inline the CSS (including tokens.css) and JS; external fonts/libraries only from trusted CDNs.

**Production:** use the stack in PROJECT.md; separate files for styles, scripts, components; import tokens.css rather than copying values; include a README covering structure, how to run, and what still needs connecting.

## Images

- **Icons:** use the chosen library's component package (e.g. `@phosphor-icons/react`, `lucide-react`) or the exported SVGs from `handoff/assets/icons/`, sized and colored with the tokens. Never redraw them. Keep the library's licence notice in the project (see `references/icon-sources.md`).

Use the exported assets from `handoff/assets/` (responsive sizes, modern formats, alt text). Image links may be used directly only for a prototype. For production, download them into the project (licence permitting).

## Visual richness

Before handing over, run the checks in `references/visual-richness.md`. A page that follows every rule can still look plain. Then run `references/ai-look-check.md` on full-page screenshots at each width: code can drift toward template defaults even when the Figma design passed.

## Quality assurance

1. Check against every Mandatory rule; confirm every anti-pattern is absent.
2. Review desktop, tablet, and mobile.
3. Verify CTAs, nav, mobile menu, and form behavior work.
4. Accessibility basics: contrast, keyboard path, focus, alt text, heading order. If `accessibility-review` is installed, run its full audit and fix what it finds.
5. Confirm client copy is unchanged (diff against inputs/copy/ where possible).
6. Confirm no unsupported business claims.
7. Compare each page with the Figma frames (see "Match the design").
8. Performance: images optimized and lazy-loaded, fonts limited to the weights used, no layout shift. Run Lighthouse if available and report the scores.
9. Browsers and devices from the build checklist; at minimum, current Chrome, Safari and Firefox, plus mobile Safari and Chrome at the mobile width.
Render with `scripts/render_check.py` and look at the screenshots (crop to sections). Fix what you see and re-render. Do not claim visual or browser testing you could not perform.

## Outputs

- Prototype: `website/[page-slug].html` per page.
- Production: the project for the chosen stack, plus README.
- `website/[brand-slug]-dev-notes.md`: differences from Figma and why, what was tested (and what wasn't), Lighthouse results, and the launch checklist with each item marked done / blocked / needs client.

Design decisions are not changed in this phase. If something in the design can't be built well, raise it and propose a fix; don't silently diverge. Summarize the work, list launch blockers, and stop.
