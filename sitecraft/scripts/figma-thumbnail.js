// File thumbnail builder for use_figma, reproducing the user's Template thumbnail (1920×1080).
// Paste above a call on the Thumbnail page, after the first design frame exists:
//   const t = await buildThumbnail({
//     year: '2026', pageType: 'Landing page', projectName: 'Heritage Gold Apparel',   // a \n in the name forces the line break
//     clientName: 'X Designs', clientLabel: 'Project',
//     titleColorVarId: 'VariableID:..',      // text/heading (or brand primary) token; falls back to titleHex
//     titleHex: '#1C4233',
//     designFrameId: '123:456',              // desktop design frame on Latest Version (source of the two panels)
//     backPanelOffset: 0.56,                 // how far down the page the back panel's crop starts (0–1)
//     x: 0, y: 0 });
// Layout (from the Template): background #FDFBF7; Poppins throughout.
//   year        x93  y90   Poppins Regular 24, #747B84
//   page type   x93  y391  Poppins Regular 48, title color, width 706
//   project     x93  y466  Poppins SemiBold 80 / 115%, title color, width 777 (wraps to two lines)
//   client      x104 y923  Poppins SemiBold 32, #322A37, width 347; "Project" label below, Poppins Regular 24, #747B84
//   back panel  x1268 y-53 572×1208, radius 20, 16px outside stroke white 41%, crop from backPanelOffset
//   front panel x960 y223  572×1026, radius 20, 16px outside stroke white 67%, crop from the top (hero)
// The frame clips, so the panels bleed off the top, right and bottom edges.

function splitName(raw) {
  raw = String(raw).trim(); if (raw.includes('\n')) return raw;
  const w = raw.split(/\s+/); if (w.length < 2) return raw;
  const opts = []; for (let i = 1; i < w.length; i++) { const a = w.slice(0, i).join(' '), b = w.slice(i).join(' '); opts.push({ a, b, d: Math.abs(a.length - b.length), ok: b.length >= a.length }); }
  const pool = opts.some(x => x.ok) ? opts.filter(x => x.ok) : opts;
  const best = pool.reduce((m, x) => x.d < m.d ? x : m);
  return best.a + '\n' + best.b;
}

async function buildThumbnail(o) {
  const rgb = h => { h = h.replace('#', ''); return { r: parseInt(h.slice(0, 2), 16) / 255, g: parseInt(h.slice(2, 4), 16) / 255, b: parseInt(h.slice(4, 6), 16) / 255 }; };
  const solid = h => [{ type: 'SOLID', color: rgb(h) }];
  for (const s of ['Regular', 'SemiBold']) await figma.loadFontAsync({ family: 'Poppins', style: s });
  let titleVar = o.titleColorVarId ? await figma.variables.getVariableByIdAsync(o.titleColorVarId) : null;
  const titlePaint = () => { let p = { type: 'SOLID', color: rgb(o.titleHex || '#111111') }; if (titleVar) p = figma.variables.setBoundVariableForPaint(p, 'color', titleVar); return [p]; };

  const f = figma.createFrame(); f.name = 'Thumbnail'; f.resize(1920, 1080); f.fills = solid('#FDFBF7'); f.clipsContent = true; f.x = o.x ?? 0; f.y = o.y ?? 0;
  const text = (chars, style, size, lhPct, fills, x, y, w, name) => {
    const t = figma.createText(); t.name = name || chars; t.fontName = { family: 'Poppins', style }; t.characters = chars;
    t.fontSize = size; t.lineHeight = { unit: 'PERCENT', value: lhPct }; t.fills = fills; f.appendChild(t);
    t.resize(w, size); t.textAutoResize = 'HEIGHT'; t.x = x; t.y = y; return t;
  };
  text(o.pageType, 'Regular', 48, 120, titlePaint(), 93, 391, 706, 'Page type');
  // Two lines like the Template ("Heritage" / "Gold Apparel"): the most even split with the second line not shorter.
  const name = splitName(o.projectName);
  text(name, 'SemiBold', 80, 115, titlePaint(), 93, 466, 777, 'Project name');
  const client = figma.createAutoLayout('VERTICAL', { name: 'Client' }); client.fills = []; f.appendChild(client); client.x = 104; client.y = 923;
  for (const [chars, style, size, col] of [[o.clientName, 'SemiBold', 32, '#322A37'], [o.clientLabel || 'Project', 'Regular', 24, '#747B84']]) {
    const t = figma.createText(); t.name = chars; t.fontName = { family: 'Poppins', style }; t.characters = chars; t.fontSize = size;
    t.lineHeight = { unit: 'PERCENT', value: 120 }; t.fills = solid(col); client.appendChild(t); t.resize(347, size); t.textAutoResize = 'HEIGHT';
  }
  text(String(o.year), 'Regular', 24, 120, solid('#747B84'), 93, 90, 255, 'Year');

  // panels: screenshots of the design frame
  let imageHash = null, imgW = 1, imgH = 1;
  if (o.designFrameId) {
    const src = await figma.getNodeByIdAsync(o.designFrameId);
    if (src && 'exportAsync' in src) {
      const scale = Math.min(1144 / src.width, 4000 / src.height); // Figma images max 4096px a side
      const bytes = await src.exportAsync({ format: 'PNG', constraint: { type: 'SCALE', value: scale } });
      const img = figma.createImage(bytes); imageHash = img.hash; imgW = src.width; imgH = src.height;
    }
  }
  const panel = (name, x, y, w, h, strokeOpacity, offset) => {
    const r = figma.createRectangle(); r.name = name; r.resize(w, h); r.x = x; r.y = y; r.cornerRadius = 20; f.appendChild(r);
    r.strokes = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 }, opacity: strokeOpacity }]; r.strokeWeight = 16; r.strokeAlign = 'OUTSIDE';
    if (imageHash) {
      const visible = Math.min(1, (h / w) / (imgH / imgW));           // share of the image height the panel shows
      const start = Math.max(0, Math.min(offset, 1 - visible));
      r.fills = [{ type: 'IMAGE', imageHash, scaleMode: 'CROP', imageTransform: [[1, 0, 0], [0, visible, start]] }];
    } else r.fills = solid('#E9E4DA');
    return r;
  };
  panel('Back panel', 1267.98, -52.92, 572.25, 1208.18, 0.41, o.backPanelOffset ?? 0.56);
  panel('Front panel', 960, 222.81, 572.25, 1025.84, 0.67, 0);
  return f;
}
