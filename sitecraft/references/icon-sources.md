# Icon Sources — getting real icons from an icon library

Icons come from one open-source library, chosen at intake (Phase 0, screen 4), so every icon on the site shares one drawing style. Never draw icons by hand, mix libraries, or use emoji as icons.

## The libraries

| Library | npm package | SVG files in the package | Styles to ask about | Licence |
|---|---|---|---|---|
| **Phosphor** (default) | `@phosphor-icons/core` | `assets/[weight]/[name]-[weight].svg` (Regular has no suffix: `assets/regular/[name].svg`) | Weight: thin / light / **regular** (default) / bold / fill / duotone | MIT |
| **Lucide** | `lucide-static` | `icons/[name].svg` | Stroke width (default 2; 1.5 for a lighter look) | ISC |
| **Tabler** | `@tabler/icons` | `icons/outline/[name].svg`, `icons/filled/[name].svg` | Outline (default) / filled | MIT |
| **Heroicons** | `heroicons` | `24/outline/[name].svg`, `24/solid/…`, `20/solid/…`, `16/solid/…` | Outline (default) / solid; size 24 / 20 / 16 | MIT |
| **Material Symbols** | `@material-symbols/svg-400` | `outlined/[name].svg`, `rounded/…`, `sharp/…`; filled versions end `-fill.svg` | Outlined / rounded (default) / sharp; filled or not | Apache 2.0 |
| **The client's own set** | — | Uploaded SVGs in `inputs/brand/icons/`, or a Figma frame link | As supplied | Client's own |

Defaults when the user says "choose for me": **Phosphor Regular**. Pick another only when the approved direction calls for it (e.g. Lucide or Tabler for a technical, thin-line look; Material Symbols Rounded for a soft, friendly one), and say why in the rulebook.

Each library's website (phosphoricons.com, lucide.dev, tabler.io/icons, heroicons.com, fonts.google.com/icons) is the place to **browse and find names**. The user can also paste icon names or links from those sites. Download the files from the npm package, not the website.

## Getting the files

Sessions often can't open icon websites or CDNs (jsdelivr, unpkg) from the shell, but npm usually works. So:

1. In a scratch folder, download the package without installing it into a project: `npm pack @phosphor-icons/core` (or the chosen package), then `tar xzf` the `.tgz`.
2. Look up each icon the design needs by name in the package folder (`ls assets/regular | grep -i leaf`). If a name isn't there, search for a close one (`grep -il` on file names), and list substitutions in the notes.
3. Copy only the icons used into `inputs/brand/icons/[library]-[style]/`, keeping the library's file names.
4. Write `inputs/brand/icons/icon-sources.md`: library, version (from the package's `package.json`), style/weight, licence, and the list of icons with the section each is used in.
5. If npm is blocked too, say so plainly and ask the user to download the icons from the library's website (most offer SVG download per icon) and upload them, or to paste a Figma frame holding them. Never fall back to drawn or emoji icons without asking.

Test the download at intake (readiness check, Phase 0 part B): download one icon and report whether it worked.

## Choosing icons

- Pick icons for meaning, not decoration: one per service, step or contact method where it helps scanning. Not every heading needs one (see `ai-look-check.md`: "generic icons in tinted circles next to every heading").
- Keep one style and weight throughout. Duotone or fill only where the direction asks for it (e.g. active states).
- Prefer literal icons (a phone for "call", a truck for "delivery") over abstract ones.

## Using them in each phase

- **Phase 3 (style tiles):** inline the real SVGs in the HTML, with `fill`/`stroke` set to `currentColor` so they take the tile's colors. Each direction may propose a different library or weight; the approved one goes into PROJECT.md.
- **Phase 4 (rulebook):** record the library, style/weight, sizes (from the `Size` scale: e.g. 16 / 20 / 24 / 32), stroke width where it applies, the icon color tokens (`icon/default`, `icon/inverse`, `icon/accent`, and component tokens like `btn/primary/icon`), and where icons are and aren't used.
- **Phase 5 (Figma):** on the `Components` page, create each icon from its SVG (`figma.createNodeFromSvg(svgText)` in `use_figma`), flatten nothing, set the vectors' constraints to Scale, resize to the base size, and make it a component named `Icon/[name]` in an "Icons" group. Bind every vector's fill or stroke (whichever the SVG uses; Lucide, Tabler and Heroicons Outline use strokes, Phosphor and Material use fills) to `icon/default`, and the component's width and height to the `Size` variable. Use instances everywhere, recolored through the component's own icon token. Add an **Icons** frame to the Style Guide page listing each icon with its name, library and size.
- **Phase 7 (handoff):** export each icon as SVG to `handoff/assets/icons/`, and in `assets.md` give the library, package, version, style and licence, plus the package's own component library for the developer (e.g. `@phosphor-icons/react`, `lucide-react`, `@tabler/icons-react`, `@heroicons/react`).
- **Phase 8 (code):** use the library's component package, or inline the same SVGs; never redraw them.

## Licences

All the libraries above allow commercial use. MIT and ISC need the copyright notice kept with the files (it's inside each package's LICENSE file); Apache 2.0 needs the licence included with the distributed files. Record this in `icon-sources.md` and the handoff, and note it on the client list if the developer must ship a licence file.
