# Companion Skills — other installed skills this workflow uses

This workflow brings in other skills where they do a job better than its own checklists. Each one is **optional**: use it if it's installed, skip it if it isn't, and the phase still works from its own reference file. People who share this workflow may have none of them.

## How to use a companion skill

1. **Check at the start of each phase** which companion skills listed below for that phase appear in the session's skills list. Names may carry a plugin prefix (`design:ux-copy`, `anthropic-skills:unslop`); match on the part after the colon.
2. **Load its SKILL.md** with the Skill tool before the step it helps with, and follow its method for that step.
3. **This workflow wins on conflicts.** PROJECT.md, the brand colors and fonts, client copy (preserved exactly), the approved direction, the rulebook, the anti-pattern list, the "never fabricate" rule and the approval gates all override a companion skill's advice. Apply a companion's suggestion only where it fits them.
4. **Use the method, not the side process.** Don't run a companion skill's own intake questions, approval rounds, extra deliverables or file layout. Put what it finds into this phase's outputs (the notes, the rulebook, the review table, the handoff files). Anything it asks that PROJECT.md already answers, answer from PROJECT.md.
5. **Read-only skills:** when a companion only audits or writes plans for someone else (e.g. improve-ui), use its findings, then make the fixes yourself as this phase says.
6. **Report it.** In the phase summary, add one line: "Companion skills used: …" (and which useful ones weren't installed, in a few words). Record the same in the phase's notes file.
7. **Never claim a skill was used** unless its SKILL.md was loaded and its method applied.

## Which skill, in which phase

| Phase | Companion skill | What it's used for |
|---|---|---|
| 2 Strategy | `research-synthesis` | Clustering the competitor findings into themes and prioritized opportunities before writing the common threads |
| 2b Copy | `ux-copy` | Microcopy: nav and CTA labels, form labels, helper text, error and success messages, empty states. Headlines and section copy still follow phase-2b-copy.md |
| 3 Directions | `bencium-innovative-ux-designer` | Its typography-led, anti-generic way of building a direction (type, color and space first). Use it to make A, B and C distinct. **Don't** run its ten-direction round or its own rounds: Phase 3 still makes three tiles |
| 3 Directions | `frontend-design` | Aesthetic direction and choices that don't read as templated defaults, for each tile |
| 3 Directions | `ui-ux-pro-max` | Its palette and font-pairing data when PROJECT.md says "choose for me" or "shortlist" for colors or fonts; its style library when naming a direction's concept |
| 4 Design system | `design-system` (design plugin) | How to document each component: variants, states, accessibility notes, naming consistency |
| 4 Design system | `ui-ux-pro-max` | Checking the rulebook's UX & accessibility section against its UX guidelines |
| 4 Design system | `better-ui` | Exact, consistent values for radius, shadows, optical alignment and icon states, written into the rulebook and tokens |
| 5 Figma build | `better-ui` | Polishing the components on the Components page (radius, shadows, optical alignment, icon states) |
| 5 Figma build | `unslop` | Its audit pass during the AI-look check (see ai-look-check.md) |
| 6 Review | `design-critique` | Structure of the critique: usability, hierarchy, consistency, with priorities |
| 6 Review | `accessibility-review` | A full WCAG 2.1 AA audit of the Latest Version frames (contrast, targets, focus order, screen-reader notes) |
| 6 Review | `improve-ui` | Auditing the design against its own evidence (rulebook, tokens, chosen direction) to catch drift. Its findings go into the review table; you make the fixes |
| 6 Review | `unslop` | Its audit pass during the AI-look check |
| 7 Handoff | `design-handoff` | Completeness of specs.md: layout, tokens, component props, interaction states, breakpoints, edge cases, motion |
| 8 Development | `frontend-design` | Keeping the coded page faithful and distinctive rather than drifting to template defaults |
| 8 Development | `better-ui` | Final polish details in CSS (radius, shadows, optical alignment, icon states) |
| 8 Development | `ui-ux-pro-max` | Stack-specific UI guidance for the stack in PROJECT.md |
| 8 Development | `accessibility-review` | WCAG 2.1 AA audit of the coded pages |
| 8 Development | `unslop` | Its audit pass during the AI-look check on coded pages |

## Situational

- **`client-update-note`**: after the user approves a phase that the client will see (style tiles, a Figma build or review round, the handoff), offer in one line to write a client update note. Don't write it unless the user says yes.
- **`interface-design`**: only when the pages in scope include product UI (a dashboard, client portal, booking app). Not for marketing pages.
- **`dataviz`**: only when a page in scope shows a chart or data graphic.
- **Figma's own skills** (`figma-use`, `figma-generate-design`, design-to-code guidance) come through the Figma connection and are already required by Phases 5 and 8.
