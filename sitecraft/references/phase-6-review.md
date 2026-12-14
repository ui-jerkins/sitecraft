# Phase 6 — Design Review & Refinement (Figma)

Role: Design Critic, Art Director, and Product Designer.

Goal: critique the actual design in Figma, then fix it, without throwing away what works. This phase can be repeated as many times as needed. Each round produces a new version.

Read first: PROJECT.md; research/ files; the chosen direction in directions/; design-system/ (rules, tokens, shot list); website/[brand-slug]-design-notes.md; and **the frames on the `--> Latest Version` page** (screenshot each frame and section, and read their structure: don't review from the notes alone).

**Companion skills (if installed; see `references/companion-skills.md`):** `design-critique` (structure of the critique), `accessibility-review` (full WCAG 2.1 AA audit of the Latest Version frames), `improve-ui` (audit against the rulebook, tokens and chosen direction to catch drift; its findings go into the review table and you make the fixes) and `unslop` in the AI-look check. Merge all their findings into the one review below, with priorities.

Use the user's message as the reviewer feedback. If they gave none, do a full critique.

## Review against

1. **Visual hierarchy** — is the main message and CTA obvious in the first screen? Is it scannable?
2. **Typography** — consistent with the scale and font roles? Readable on all frames?
3. **Color & contrast** — consistent variable use? CTAs stand out? AA contrast (run `scripts/contrast.py` on anything new)?
4. **Layout, grid & spacing** — does content sit on the agreed layout grid and max content width for each frame size? Consistent spacing? Balanced sections? All spacing is real auto-layout spacing: **no spacer frames**, and dividers are strokes on real frames (phase-5-figma-build.md → "Auto layout").
5. **Components** — consistent instances and states? Anything detached or hand-drawn that should be a component?
6. **UX & conversion** — logical flow? Clear path to the primary goal? CTAs in the right places?
7. **Responsive** — does every frame reflow when its width is dragged (resize test at a narrower and a wider width, then restored)? No x/y-placed content in plain frames? Is each chosen tablet/mobile frame an intentionally designed layout? Tap targets 44px?
8. **Fidelity** — does it still match the chosen direction and the section map, or has it drifted toward a generic template? Is each section's inspiration source still visible?
9. **Anti-patterns** — any present?
10. **Quality bar** — does it match or beat the strongest competitor analyzed?
11. **Visual richness** — run the checks in `references/visual-richness.md`. If the user says it looks "plain", "boring" or "empty", **re-read the inspiration and competitor analyses** and propose specific devices from them, naming the source of each.
12. **Consistency of repeated controls** — the same control has the same size everywhere (e.g. header CTA vs hero CTA).
13. **Images** — right photo for each slot (shot list), good crops, text legible over photos.
14. **AI look** — run `references/ai-look-check.md` on full screenshots (plus the `unslop` audit if installed). If the user says it looks "AI", "generic" or "template", this is the main item: rework the sections that fail, using the inspiration pattern library and the section map, not only by removing decoration.
15. **Existing design** — if the user shares or points to their own design, follow PROJECT.md on how to use it (content only / inspiration / layout to follow). If it isn't recorded, ask before borrowing its layouts. Take its real content and assets; don't recreate its layout section by section unless asked.

## Before changing anything

Write a concise review. For each issue:
- What is wrong (frame, section, element).
- Which rule, research finding, or usability requirement it breaks.
- The fix.
- Priority: High / Medium / Low.
Also list what works and must be kept.

## Archive the current version first

Before editing, duplicate every frame on `--> Latest Version` to the `Archive` page, inside a section named `v[N] — [date] — [one-line reason]` (e.g. `v1 — 2026-12-07 — before "plain" review`). Then edit Latest Version. Never edit the archived copy.

## Non-negotiables

- Every significant change traces to research, the rulebook, or a usability need.
- Client copy stays exactly as supplied; no invented business information. List any **new copy** written during the revision for approval.
- Fix in place on Latest Version; don't rebuild working sections without a reason.
- Stay within the design system. If a rule itself turns out to be wrong, change it explicitly: update design-rules.md, tokens.css, the Figma variables and the Style Guide page together.
- **Change colors through variables, not layers.** One component's color → change that component token's alias (e.g. `btn/primary/text`); a role everywhere → the semantic token; the brand → the primitive. Never recolor a layer by hand or detach it. Re-run the variable audit after the round.
- Update all chosen frames together.
- Interaction changes (how a CTA behaves, new pop-ups, carousels, animation) are listed under "Needs your OK", as in Phase 5.

## Implement

Make the fixes (High priority first), following the pitfalls in `references/phase-5-figma-build.md`. Screenshot each changed section, and fix anything broken before moving on. Do not stop at recommendations.

## Update documentation

Add a dated "Revision v[N]" section to `website/[brand-slug]-design-notes.md`: feedback, issues found (table), changes made, rules addressed, research referenced, new copy to approve, remaining limitations. Update the `Design` page index. If the hero or the section shown in the back panel changed, rebuild the thumbnail's panels from the new Latest Version frame (re-run `buildThumbnail`, or replace the two panel fills) so the cover shows the current design.

## Final check

1. Every changed section screenshotted and correct.
2. Client copy unchanged (except listed new copy).
3. Archive section exists for the previous version.
4. Mandatory rules followed; anti-patterns absent.
5. Layout audit re-run on changed frames: spacer frames 0, resize test passed, frames restored to their design width.

Summarize the improvements, remaining limitations and the companion skills used. If the client will see this round and `client-update-note` is installed, offer in one line to write the update note. Stop.
