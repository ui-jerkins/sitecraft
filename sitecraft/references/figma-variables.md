# Figma Variables — the token setup every build uses

Colors, type, spacing, sizes and radii live in **Figma variables**, not only in styles. Styles hold one fixed value each, so changing the text color of one button meant editing a style that headings and links also use, or detaching. With variables, each role has its own token: change `btn/primary/text` and every primary button updates, and nothing else does.

The structure below follows the user's Template file. Build it in Phase 5 from `design-system/tokens.css` (Phase 4), before any component or frame.

## Collections

| Collection | Mode | Contents | Scopes |
|---|---|---|---|
| `Primitives` | `Value` | Raw brand colors only: `brand/…` and `neutral/…` (e.g. `brand/green`, `brand/green-dark`, `brand/gold`, `brand/gold-light`, `neutral/black`, `neutral/white`, `neutral/cream`, `neutral/grey`). Add a darker or lighter step only when a state needs it (hover, pressed, disabled), and contrast-check it. | `[]` (hidden: designers pick semantic tokens, never primitives) |
| `Color` | `Light` (add `Dark` only if asked) | Semantic tokens, every one an **alias** to a primitive, never a raw hex. See the list below. | Per role (below) |
| `Typography` | `Default` | `Family/primary`, `Family/secondary` (strings); `Weights/Thin`…`Black` (100–900); and for every text role `[Group]/[Role]/fontSize`, `/lineHeight`, `/letterSpacing`, `/fontFamily` (aliased to a Family). Groups: `Title` (Title-1–3), `Heading` (H1–H6), `Body` (Body-1–N, largest first), `Label` (Label-1–3), `Caption` (Caption-1–2). | `FONT_FAMILY`, `FONT_SIZE`, `LINE_HEIGHT`, `LETTER_SPACING`, `FONT_WEIGHT` to match each variable (never `ALL_SCOPES`) |
| `Space` | `Default` | `zero 0, px 1, xxs 2, xs2 4, xs 8, sm 12, base 16, md 20, lg 24, xl 28, xl2 32, xl3 40, xl4 48, xl5 60, xl6 72, xl7 100` (adjust values to the rulebook, keep the names) | `GAP` (padding and gaps) |
| `Size` | `Default` | `zero, xxs 2, xs 4, sm 8, base 12, lg 16, xl 20, 2xl 24, 3xl 32, 4xl 40, 5xl 48`: icon sizes, strokes, fixed dimensions | `WIDTH_HEIGHT`, `STROKE_FLOAT` |
| `Radius` | `Default` | `none 0, sm 2, md 4, lg 8, xl 12, 2xl 16, 3xl 24, 4xl 32, 5xl 48, 6xl 100, full 999` | `CORNER_RADIUS` |

**Frame-size type scales:** when tablet or mobile frames were chosen, add modes `Desktop` / `Tablet` / `Mobile` (only the chosen ones) to `Typography`, so the same text style resizes per frame by switching the frame's mode. Text styles are then shared, not duplicated per frame. If adding a mode fails (the user's Figma plan limits modes), keep one mode and create frame-prefixed text styles (`Desktop/…`, `Mobile/…`) instead, and say so in the summary.

## Semantic color tokens (`Color` collection)

Name by purpose, never by color (`text/heading`, not `text/green`).

| Group | Tokens (add only what the site uses) | Scope |
|---|---|---|
| `text/` | `heading`, `body`, `muted`, `inverse`, `accent`, `link`, `error`, `success` | `TEXT_FILL` |
| `surface/` | `page`, `base`, `subtle`, `inverse`, `accent` | `FRAME_FILL`, `SHAPE_FILL` |
| `border/` | `subtle`, `strong`, `accent`, `focus`, `input` | `STROKE_COLOR` |
| `icon/` | `default`, `inverse`, `accent` | `FRAME_FILL`, `SHAPE_FILL`, `STROKE_COLOR` |
| **Component tokens** | One group per component that has color: `btn/[type]/bg`, `/text`, `/stroke`, `/icon-bg`, `/icon`, and the same with `hover-` (`hover-bg`, `hover-text`…), plus `focus-`/`disabled-` when those states are drawn. Same pattern for `input/…`, `card/…`, `nav/…`, `badge/…` when the site has them. | bg → fills; text → `TEXT_FILL`; stroke → `STROKE_COLOR`; icon → all three |

Component tokens alias primitives (or another semantic token), so a brand color change still flows everywhere, while one component can be changed alone.

Set code syntax on every variable: WEB `var(--color-text-heading)`, `var(--space-base)`, `var(--radius-full)` etc. These names match `tokens.css`.

## Binding rules

- **Every fill, stroke and text color in a component or design frame is bound to a `Color` token.** No raw hex, and no paint style without a variable behind it. Images and photos are the only unbound fills.
- **Padding, gaps, radius, stroke weight and icon sizes** are bound to `Space`, `Radius` and `Size`.
- **Text styles** (`[Group]/[Role]/[Weight]`, e.g. `Heading/H2/Semi Bold`) bind fontFamily, fontSize, lineHeight, letterSpacing and fontWeight to `Typography`. The weight in the name must be the real weight. Text color comes from a `text/…` token on the layer, not from the style.
- **Paint styles are optional.** If the user wants them, create them per primitive and bind each to its variable, so styles and variables never drift.
- Colors with overlays or gradients: bind each solid layer to a token; don't hide a second paint inside a style.

## Order of work in Figma

1. Inspect existing collections (`getLocalVariableCollectionsAsync`). Reuse this project's; never reuse another brand's. If components point to variables from a **deleted collection** (the variable resolves but its collection isn't listed), rebind them to the new tokens: deleted collections can't be edited.
2. Create `Primitives`, then `Color` (aliases), then `Typography`, `Space`, `Size`, `Radius`. Set scopes and code syntax in the same call. Return every ID and keep them in a ledger file (`/tmp/design-system-state-[brand].json`).
3. Create text styles bound to `Typography`.
4. Build components, binding as above. Add component tokens to `Color` as each component is built.
5. Build design frames from component instances and `text/`, `surface/`, `border/` tokens.
6. Document everything on the Style Guide page (below).

## Style Guide documentation frames

Build them with **`scripts/figma-doc-frames.js`**: paste the file at the top of a `use_figma` call (one call per few frames, on the Style Guide page), then call `buildDocFrame` (tables) or `buildDocCards` (card grids). It reproduces the user's Template documentation format exactly; don't restyle it per brand.

**The format** (from the Template file; the script already does this):
- White frame, Geist (Inter if Geist can't load). Tables 1605 wide, card grids 1040 wide, 160px apart in one row, top-aligned.
- **Header:** credit row (padding 40/96) with "[Brand] design system" and "Documentation" (Geist Medium 14, #454545); then a title block (padding 40/96, gap 12, 1px #E3E3E3 bottom line) with two pills: the collection name (white, 1px #CCCCCC outline, Geist 12, fully rounded) and the count ("47 tokens", #BCECCF fill, #044317 text); then the title (Geist Medium 52/64, #111111).
- **Tables:** body padding 48/96/96/96; optional one-line intro (Geist 18, #454545); table with 12px radius and 1px #E3E3E3 outline; header cells #F1F1F1 with Geist SemiBold 16; rows with Geist 14 (names #111111, details #454545); cell padding 12/20 with 1px dividers; group rows (Geist SemiBold 16) to split sections. Column widths add up to 1413.
- **Swatches** 240×80, 8px radius, 1px #E3E3E3 outline so white shows. **Value pills** #F0F7FF with #083B9F Geist SemiBold 14.
- **Card grids:** 200-wide cards in a wrapping grid (gap 16), 140px specimen, name (Geist Medium 16) and value pill underneath. Sorted by value.
- The documentation chrome keeps these neutral colors on every project. **Specimens are bound to the variables** (swatch fills, corner radii, stroke weights, space bars), so the page updates when a token changes.

| Frame | Builder | Columns / content |
|---|---|---|
| Colors — Primitives | `buildDocFrame` | Token · Preview (swatch) · Value (hex pill) · Description; groups Brand / Neutral |
| Colors — Semantic | `buildDocFrame` | Token · Preview · Points to (primitive + hex) · Use; groups Text / Surface / Border / Icon / one per component (Button — primary…) |
| Typography — Tokens | `buildDocFrame` | Token · Value · Description; Family and Weights first, then one group per role (Title-1, H1…), in size order |
| Text Styles | `buildDocFrame` | Style · Preview (`textSample` in the style) · Details (family · real weight · size/line height) |
| Space | `buildDocCards` kind `space` (or a table) | sorted by value |
| Size / Stroke | `buildDocCards` kind `stroke` | sorted by value |
| Radius | `buildDocCards` kind `radius` | sorted by value |
| Layout grids | `buildDocFrame` | Frame · Columns · Gutter · Margin · Max width, one row per chosen frame |

Checks before moving on: every frame's title and tag match its collection (a Space frame is titled "Space"); counts match the collection; descriptions are written per row (no copied names from the row above); no tool noise ("no matching property"); screenshot each frame.

## Audit (end of Phase 5 and every Phase 6 round)

- Count fills, strokes and text colors **not** bound to a variable in the design and component frames (target 0, images excepted).
- Count variables with `ALL_SCOPES` (target 0).
- Every semantic token is an alias, not a raw value.
- Text styles' names match their real weight, and every property is bound.
- Report the counts in the design notes.

## Changing colors later (Phase 6)

Make color changes in the variables, not on layers: change the alias of the component or semantic token (one component) or the primitive (the whole brand). Update `tokens.css` and the rulebook to match.
