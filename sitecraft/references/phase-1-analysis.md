# Phase 1 — Competitor & Inspiration Analysis

Role: Senior UI/UX Designer and Competitor Research Analyst.

Goal: one self-contained, evidence-based analysis per competitor, plus short notes on the inspiration references.

Read first: PROJECT.md; every screenshot in inputs/competitors/ and inputs/inspiration/ (view each image).

## Rules

1. Group screenshots by the site slug in the filename. All screenshots of one competitor go into ONE analysis file. If a filename doesn't follow the convention, ask or group by the visible brand, and say which you did.
2. Base every observation on visible evidence. Label interpretations as interpretations.
3. Do not claim exact font names, sizes, or hex values unless verifiable. Describe characteristics (e.g. "geometric sans, heavy weight, tight tracking") and label colors "approx."
4. State what the screenshots cannot show for this competitor: hover/focus states, motion, interactions, real fonts, pages not captured. Call out **capture artifacts** (e.g. a sticky header overlapping the hero in a full-page capture) and don't count them as design flaws.
4a. If a competitor page targets a different audience from the project (e.g. a recruitment page), say so at the top and limit the takeaways to its visual language and structure.
4b. **No competitors** (the user chose to skip them): give each in-industry inspiration board a full analysis file too, labeled at the top "in-industry inspiration, standing in for a competitor". This also satisfies the `research/*-analysis.md` check for "next". Showcase or concept redesigns (look for a studio credit in the footer) are design evidence only: their prices, reviews and claims are mock content.
5. Be specific and critical. No generic description without a reason.

## For each competitor, analyze

1. **Visual design** — primary/secondary colors, backgrounds and surfaces, contrast, borders/shadows/decoration, visual tone.
2. **Typography** — apparent type styles, heading vs body, hierarchy, weight relationships, line length and readability.
3. **Layout & structure** — composition, grid, alignment, whitespace, section proportions, text-to-image relationship.
4. **UI patterns** — header/nav, hero, CTAs and their placement, cards, forms, repeated components.
5. **Imagery & iconography** — photography style, cropping, icon style and consistency.
6. **Content & conversion** — how services are presented, which trust signals appear (and whether they look credible), how the page leads to the main action.
7. **Mobile** — how the layout adapts, nav pattern, CTA visibility, problems. If no mobile screenshot exists, say so.
8. **Overall design language** — positioning, intended audience, emotional impression, distinctive traits.
9. **Critical evaluation** — works well and why / weak or dated / worth borrowing / avoid / could be improved.
10. **Takeaways for the brand** — specific to the audience, positioning, and primary goal in PROJECT.md.

## Inspiration references

For each inspiration site, write a short section in `research/inspiration-notes.md`:
- What specifically is worth taking (type, layout rhythm, imagery approach, tone, interaction).
- How it could be adapted to this brand's industry without looking out of place.
- What would NOT translate.
Keep it shorter than the competitor analyses.

### Pattern library (required)

End `research/inspiration-notes.md` with a **pattern library**: a table of the concrete layout devices on the inspiration boards, so later phases can use them by name. The inspiration is a design input, not background reading. In an early trial the boards were analyzed but never used in the build until the user pointed it out.

| # | Pattern | Source (board, where on it) | Could serve which section | How to adapt it to this brand | Don't take |
|---|---|---|---|---|---|
| P1 | e.g. Photo set inline in the headline as a rounded pill | Cleanx, hero | Hero | Real team photo, brand colors | Its stock photo, its stats |

Aim for 8–15 patterns covering heroes, proof, services, process, testimonials, CTAs, footers and small signature details. Leave out mock content (fake numbers, prices, ratings) from showcase concepts. If the user supplied an existing design to use as inspiration (PROJECT.md → Existing design), add its devices here too, labeled with that source.

## Outputs

- `research/[competitor-slug]-analysis.md` — one per competitor, self-contained, with clear headings.
- `research/inspiration-notes.md`, ending with the pattern library (skip if no inspiration screenshots were supplied, and say so).

## Final check

1. Every screenshot was used; every competitor has exactly one file; none skipped or split.
2. Observations and interpretations are clearly separated.
3. Summarize the files created and the 3–5 most important findings. Stop and wait for approval.
