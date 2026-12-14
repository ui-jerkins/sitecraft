# Sitecraft

A Claude skill for designing websites in approval-gated phases: intake → competitor research → strategy → copy → style tiles → design system → Figma build → review → dev handoff → development.

Each phase reads what the previous one wrote, does its job, checks its own work, and stops for your approval before the next starts.

## Install

**Claude (web / desktop):** download `sitecraft.skill` from this repo (or the latest release) and add it under Settings → Capabilities → Skills.

**Claude Code:** copy the `sitecraft/` folder into `~/.claude/skills/` (or your project's `.claude/skills/`).

## Use

- `/sitecraft` or "start a new website project" — runs Phase 0 (intake)
- "next" / "continue" — runs the next phase
- "sitecraft status" — shows ✔ / ✗ for each phase
- "run phase N" — runs a specific phase

Phase 5 builds into your own Figma file, so the Figma connector needs to be connected with edit access to the file.

Icons come from a real icon library chosen at intake — Phosphor (default), Lucide, Tabler, Heroicons or Material Symbols — or the client's own set. Sitecraft downloads the SVGs from the library's npm package, builds them as Figma components bound to icon tokens, and records each library's licence for handoff.

## What's inside

- `sitecraft/SKILL.md` — the workflow and universal rules
- `sitecraft/references/` — full instructions for each phase, plus shared checks (AI-look check, visual richness, image selection, icon sources, Figma variables, companion skills)
- `sitecraft/scripts/` — contrast checker, HTML render check, Figma Style Guide and thumbnail builders
- `sitecraft/assets/project-template.md` — the PROJECT.md template
