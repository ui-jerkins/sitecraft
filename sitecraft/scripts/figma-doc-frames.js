// Style Guide documentation builder for use_figma (paste above a build call).
// Reproduces the user's Template documentation format: Geist, white page, 96px side margin,
// credit row, outline tag pill + green count pill, 52px title, bordered table with grey header.
// Usage inside a use_figma script (after switching to the Style Guide page):
//   const f = await buildDocFrame({ brand: 'Acme', title: 'Colors — Semantic', tag: 'Color', count: '47 tokens',
//     columns: [{ name: 'Token', width: 360 }, { name: 'Preview', width: 300 }, { name: 'Points to', width: 380 }, { name: 'Use', width: 373 }],
//     rows: [ { group: 'Text' }, { cells: [{ text: 'text/heading' }, { swatchVarId: 'VariableID:..' }, { text: 'brand/green · #1C4233', muted: true }, { text: 'Headings', muted: true }] } ],
//     x: 10000, y: 0 });
// Cell types: { text, muted?, mono? } | { swatchVarId } (240×80 swatch bound to the variable, 1px outline) |
//             { swatchHex } | { pill } (blue value pill) | { textSample, fontStyleId } (preview text in a text style).
// Column widths must add up to 1413 (the frame is 1605 wide). Returns the frame.
//
// Card grids (Radius, Size/Stroke, Space), same header, 1040 wide, cards sorted by value:
//   await buildDocCards({ brand, title: 'Radius', tag: 'Radius', count: '11 tokens', kind: 'radius', x, y,
//     items: [{ name: 'sm', value: 2, varId: 'VariableID:..' }, ...] });
//   kind: 'radius' (corner bound to the variable) | 'stroke' (stroke weight bound) | 'space' (bar width bound).

const DOC = {
  font: 'Geist', fallback: 'Inter',
  ink: '#111111', body: '#454545', line: '#E3E3E3', head: '#F1F1F1', pillLine: '#CCCCCC',
  countBg: '#BCECCF', countInk: '#044317', valueBg: '#F0F7FF', valueInk: '#083B9F',
};
const _rgb = h => { h = h.replace('#', ''); return { r: parseInt(h.slice(0, 2), 16) / 255, g: parseInt(h.slice(2, 4), 16) / 255, b: parseInt(h.slice(4, 6), 16) / 255 }; };
const _solid = h => [{ type: 'SOLID', color: _rgb(h) }];
let _fam = null;
async function _fonts() {
  if (_fam) return _fam;
  for (const fam of [DOC.font, DOC.fallback]) {
    try {
      for (const s of ['Regular', 'Medium', 'SemiBold']) await figma.loadFontAsync({ family: fam, style: fam === 'Inter' && s === 'SemiBold' ? 'Semi Bold' : s });
      _fam = fam; return fam;
    } catch (e) { /* try fallback */ }
  }
  throw new Error('No documentation font available');
}
function _style(s) { return _fam === 'Inter' && s === 'SemiBold' ? 'Semi Bold' : s; }
function _text(chars, size, lh, weight, color, width) {
  const t = figma.createText();
  t.fontName = { family: _fam, style: _style(weight) };
  t.characters = chars; t.fontSize = size; t.lineHeight = { unit: 'PIXELS', value: lh };
  t.fills = _solid(color);
  if (width) { t.resize(width, lh); t.textAutoResize = 'HEIGHT'; } else t.textAutoResize = 'WIDTH_AND_HEIGHT';
  return t;
}
function _al(dir, name, props) { const f = figma.createAutoLayout(dir, { name }); f.fills = []; if (props) f.set(props); return f; }
function _pill(label, bg, ink, stroke) {
  const p = _al('HORIZONTAL', label, { paddingTop: 4, paddingBottom: 4, paddingLeft: 8, paddingRight: 8, itemSpacing: 2, cornerRadius: 9999 });
  p.fills = _solid(bg); if (stroke) { p.strokes = _solid(stroke); p.strokeWeight = 1; }
  p.appendChild(_text(label, 12, 16, 'Regular', ink));
  return p;
}
function _cell(width, isHead, first) {
  const c = _al('HORIZONTAL', isHead ? 'heading' : 'cell', { paddingTop: 12, paddingBottom: 12, paddingLeft: 20, paddingRight: first ? 24 : 20, itemSpacing: 8, counterAxisAlignItems: 'CENTER' });
  if (isHead) c.fills = _solid(DOC.head);
  c.strokes = _solid(DOC.line); c.strokeTopWeight = 0; c.strokeRightWeight = 0; c.strokeBottomWeight = 1; c.strokeLeftWeight = first ? 0 : 1;
  c.resize(width, 40); c.primaryAxisSizingMode = 'FIXED'; c.counterAxisSizingMode = 'AUTO';
  return c;
}
async function _fill(cell, spec, inner) {
  if (spec.swatchVarId || spec.swatchHex) {
    const r = figma.createRectangle(); r.name = 'Swatch'; r.resize(240, 80); r.cornerRadius = 8;
    let paint = { type: 'SOLID', color: _rgb(spec.swatchHex || '#000000') };
    if (spec.swatchVarId) { const v = await figma.variables.getVariableByIdAsync(spec.swatchVarId); if (!v) throw new Error('missing ' + spec.swatchVarId); paint = figma.variables.setBoundVariableForPaint(paint, 'color', v); }
    r.fills = [paint]; r.strokes = _solid(DOC.line); r.strokeWeight = 1; r.strokeAlign = 'INSIDE';
    cell.appendChild(r);
  } else if (spec.pill !== undefined) {
    const p = _al('HORIZONTAL', 'Value', { paddingTop: 4, paddingBottom: 4, paddingLeft: 10, paddingRight: 10, cornerRadius: 99 });
    p.fills = _solid(DOC.valueBg); p.appendChild(_text(String(spec.pill), 14, 20, 'SemiBold', DOC.valueInk)); cell.appendChild(p);
  } else if (spec.textSample) {
    const t = figma.createText(); const st = await figma.getStyleByIdAsync(spec.fontStyleId);
    await figma.loadFontAsync(st.fontName); t.characters = spec.textSample; await t.setTextStyleIdAsync(spec.fontStyleId);
    t.fills = _solid(DOC.ink); t.resize(inner, t.height); t.textAutoResize = 'HEIGHT'; cell.appendChild(t);
  } else {
    cell.appendChild(_text(String(spec.text ?? ''), 14, 20, 'Regular', spec.muted ? DOC.body : DOC.ink, inner));
  }
}
async function buildDocFrame({ brand, title, tag, count, subtitle, columns, rows, x, y }) {
  await _fonts();
  const W = 1605;
  const root = _al('VERTICAL', title); root.fills = _solid('#FFFFFF');
  root.resize(W, 100); root.primaryAxisSizingMode = 'AUTO'; root.counterAxisSizingMode = 'FIXED';
  root.x = x; root.y = y;
  // header
  const header = _al('VERTICAL', title + ' header'); root.appendChild(header); header.layoutSizingHorizontal = 'FILL';
  const credit = _al('HORIZONTAL', 'Credit row', { paddingTop: 40, paddingBottom: 40, paddingLeft: 96, paddingRight: 96, counterAxisAlignItems: 'CENTER' });
  header.appendChild(credit); credit.layoutSizingHorizontal = 'FILL';
  const ct = _al('HORIZONTAL', 'Design system credit'); credit.appendChild(ct);
  ct.appendChild(_text(brand + ' design system', 14, 20, 'Medium', DOC.body, 252));
  ct.appendChild(_text('Documentation', 14, 20, 'Medium', DOC.body));
  const tb = _al('VERTICAL', 'Title', { paddingTop: 40, paddingBottom: 40, paddingLeft: 96, paddingRight: 96, itemSpacing: 12 });
  header.appendChild(tb); tb.layoutSizingHorizontal = 'FILL';
  tb.strokes = _solid(DOC.line); tb.strokeTopWeight = 0; tb.strokeRightWeight = 0; tb.strokeLeftWeight = 0; tb.strokeBottomWeight = 1;
  const pills = _al('HORIZONTAL', 'Release and version', { itemSpacing: 8, counterAxisAlignItems: 'CENTER' }); tb.appendChild(pills);
  pills.appendChild(_pill(tag, '#FFFFFF', DOC.body, DOC.pillLine));
  pills.appendChild(_pill(count, DOC.countBg, DOC.countInk));
  tb.appendChild(_text(title, 52, 64, 'Medium', DOC.ink));
  // body
  const body = _al('VERTICAL', title + ' table', { paddingTop: 48, paddingBottom: 96, paddingLeft: 96, paddingRight: 96, itemSpacing: 16 });
  root.appendChild(body); body.layoutSizingHorizontal = 'FILL';
  if (subtitle) body.appendChild(_text(subtitle, 18, 28, 'Regular', DOC.body, W - 192));
  const table = _al('VERTICAL', 'Table'); body.appendChild(table); table.layoutSizingHorizontal = 'FILL';
  table.fills = _solid('#FFFFFF'); table.strokes = _solid(DOC.line); table.strokeWeight = 1; table.cornerRadius = 12; table.clipsContent = true;
  const addRow = async (specs, isHead, name) => {
    const r = _al('HORIZONTAL', name); table.appendChild(r); r.layoutSizingHorizontal = 'FILL'; r.counterAxisAlignItems = 'MIN';
    for (let i = 0; i < columns.length; i++) {
      const c = _cell(columns[i].width, isHead, i === 0); r.appendChild(c);
      c.layoutSizingVertical = 'FILL';
      const inner = columns[i].width - (i === 0 ? 44 : 40);
      if (isHead) c.appendChild(_text(columns[i].name, 16, 22, 'SemiBold', DOC.ink, inner));
      else await _fill(c, specs[i] || { text: '' }, inner);
    }
  };
  await addRow(null, true, 'Columns');
  for (const row of rows) {
    if (row.group) {
      const g = _al('HORIZONTAL', 'Group — ' + row.group, { paddingTop: 16, paddingBottom: 16, paddingLeft: 20, paddingRight: 20 });
      table.appendChild(g); g.layoutSizingHorizontal = 'FILL'; g.fills = _solid('#FFFFFF');
      g.strokes = _solid(DOC.line); g.strokeTopWeight = 0; g.strokeRightWeight = 0; g.strokeLeftWeight = 0; g.strokeBottomWeight = 1;
      g.appendChild(_text(row.group, 16, 22, 'SemiBold', DOC.ink));
    } else await addRow(row.cells, false, row.name || String(row.cells[0].text || 'Row'));
  }
  return root;
}

async function buildDocCards({ brand, title, tag, count, kind, items, x, y }) {
  await _fonts();
  const W = 1040;
  const root = _al('VERTICAL', title); root.fills = _solid('#FFFFFF');
  root.resize(W, 100); root.primaryAxisSizingMode = 'AUTO'; root.counterAxisSizingMode = 'FIXED'; root.x = x; root.y = y;
  const header = _al('VERTICAL', title + ' header'); root.appendChild(header); header.layoutSizingHorizontal = 'FILL';
  const credit = _al('HORIZONTAL', 'Credit row', { paddingTop: 40, paddingBottom: 40, paddingLeft: 96, paddingRight: 96, counterAxisAlignItems: 'CENTER' });
  header.appendChild(credit); credit.layoutSizingHorizontal = 'FILL';
  const ct = _al('HORIZONTAL', 'Design system credit'); credit.appendChild(ct);
  ct.appendChild(_text(brand + ' design system', 14, 20, 'Medium', DOC.body, 252));
  ct.appendChild(_text('Documentation', 14, 20, 'Medium', DOC.body));
  const tb = _al('VERTICAL', 'Title', { paddingTop: 40, paddingBottom: 40, paddingLeft: 96, paddingRight: 96, itemSpacing: 12 });
  header.appendChild(tb); tb.layoutSizingHorizontal = 'FILL';
  tb.strokes = _solid(DOC.line); tb.strokeTopWeight = 0; tb.strokeRightWeight = 0; tb.strokeLeftWeight = 0; tb.strokeBottomWeight = 1;
  const pills = _al('HORIZONTAL', 'Release and version', { itemSpacing: 8, counterAxisAlignItems: 'CENTER' }); tb.appendChild(pills);
  pills.appendChild(_pill(tag, '#FFFFFF', DOC.body, DOC.pillLine)); pills.appendChild(_pill(count, DOC.countBg, DOC.countInk));
  tb.appendChild(_text(title, 52, 64, 'Medium', DOC.ink));
  const body = _al('VERTICAL', title + ' cards', { paddingTop: 48, paddingBottom: 48, paddingLeft: 96, paddingRight: 96, itemSpacing: 32 });
  root.appendChild(body); body.layoutSizingHorizontal = 'FILL';
  const grid = _al('HORIZONTAL', title + ' grid', { layoutWrap: 'WRAP', itemSpacing: 16, counterAxisSpacing: 16 });
  body.appendChild(grid); grid.layoutSizingHorizontal = 'FILL';
  for (const it of items.slice().sort((a, b) => a.value - b.value)) {
    const card = _al('VERTICAL', it.name, { paddingTop: 16, paddingBottom: 16, paddingLeft: 16, paddingRight: 16, counterAxisAlignItems: 'CENTER', cornerRadius: 8 });
    grid.appendChild(card); card.resize(200, 242); card.primaryAxisSizingMode = 'AUTO'; card.counterAxisSizingMode = 'FIXED';
    const inner = _al('VERTICAL', 'Default', { itemSpacing: 12, counterAxisAlignItems: 'CENTER' }); card.appendChild(inner);
    const v = it.varId ? await figma.variables.getVariableByIdAsync(it.varId) : null;
    const spec = figma.createFrame(); spec.name = kind + ' specimen'; spec.resize(140, 140); spec.fills = []; inner.appendChild(spec);
    if (kind === 'radius') {
      const r = figma.createRectangle(); r.name = 'Corner'; r.resize(140, 140); spec.appendChild(r);
      r.fills = _solid('#FFF4F4'); r.strokes = _solid('#FB3532'); r.strokeWeight = 2; r.dashPattern = [8, 4];
      r.cornerRadius = Math.min(it.value, 70); if (v) for (const k of ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius']) r.setBoundVariable(k, v);
    } else if (kind === 'stroke') {
      spec.fills = _solid('#F8F8F8'); spec.cornerRadius = 12;
      const r = figma.createRectangle(); r.name = 'Stroke'; r.resize(100, 100); r.x = 40; r.y = 40; spec.appendChild(r); spec.clipsContent = true;
      r.fills = _solid('#D7F5EC'); r.strokes = _solid('#005BEA'); r.strokeAlign = 'OUTSIDE'; r.strokeWeight = Math.max(it.value, 0.01); r.cornerRadius = 12;
      if (v) r.setBoundVariable('strokeWeight', v);
    } else {
      spec.resize(140, 40); const r = figma.createRectangle(); r.name = 'Space'; r.resize(Math.max(it.value, 1), 40); spec.appendChild(r);
      r.fills = _solid('#BCECCF'); if (v) r.setBoundVariable('width', v);
    }
    const lab = _al('VERTICAL', 'Pill', { itemSpacing: 4, counterAxisAlignItems: 'CENTER', paddingTop: 2, paddingBottom: 2, paddingLeft: 6, paddingRight: 6, cornerRadius: 6 });
    inner.appendChild(lab); lab.appendChild(_text(it.name, 16, 22, 'Medium', DOC.body));
    const val = _al('HORIZONTAL', 'Value', { paddingTop: 4, paddingBottom: 4, paddingLeft: 10, paddingRight: 10, cornerRadius: 99 });
    val.fills = _solid(DOC.valueBg); val.appendChild(_text(String(it.value), 14, 20, 'SemiBold', DOC.valueInk)); lab.appendChild(val);
  }
  return root;
}
