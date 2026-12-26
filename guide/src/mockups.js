/* ===== Fenêtres et repère dessinés. Les schémas numérotés sont dans schemas.js. ===== */
const M = {};
const nodeIco = t => `<i class="ico${['Node', 'Timer', 'CanvasLayer'].includes(t) ? ' nd' : ''}"></i>`;
const PO_TOOLS = [['⬚', 'Rectangular Selection'], ['◯', 'Elliptical Selection'], ['⬠', 'Polygonal Selection'], ['🎨', 'Select By Color'], ['🪄', 'Magic Wand'], ['➰', 'Lasso'], ['🖌', 'Select By Drawing'], ['✥', 'Move'], ['⛶', 'Crop'], ['T', 'Text'], ['🔍', 'Zoom'], ['✋', 'Pan'], ['💧', 'Color Picker'], ['✏️', 'Pencil'], ['🧽', 'Eraser'], ['🪣', 'Bucket'], ['🌓', 'Shading'], ['╱', 'Line'], ['∿', 'Curve'], ['▭', 'Rectangle'], ['⬭', 'Ellipse']];
function legend(o) {
  if (!o.notes || !o.notes.length) return '';
  return `<div class="legend">${o.notes.map((t, i) => `<div class="row" style="gap:6px;flex-wrap:nowrap"><span class="num">${i + 1}</span><span>${t}</span></div>`).join('')}</div>`;
}
/* Boîtes de dialogue génériques -------------------------------------- */
// rows: [label, valeur, surligné?]  | ['#tabs', [..], indexActif] | ['#list', [..], indexSel] | ['#html', '...']
M.dialog = function (o) {
  const body = (o.rows || []).map(r => {
    if (r[0] === '#tabs') return `<div class="wtabs">${r[1].map((t, i) => `<span class="${i === r[2] ? 'on' : ''}">${t}</span>`).join('')}</div>`;
    if (r[0] === '#list') return `<div class="wlist" style="background:#1c1f26;border-radius:3px;padding:3px;margin:4px 0">${r[1].map((t, i) => `<div class="${i === r[2] ? 'sel' : ''}">${t}</div>`).join('')}</div>`;
    if (r[0] === '#html') return r[1];
    return `<div class="wr ${r[2] ? 'hl2' : ''}"><b>${r[0]}</b><span>${r[1]}</span></div>`;
  }).join('');
  const btns = (o.buttons || ['Cancel', 'OK']).map((b, i) => `<span class="${i === (o.hlBtn ?? -1) ? 'hl2' : ''}">${b}</span>`).join('');
  return `<div class="mock" style="background:#14161b;padding:6px"><div class="cap"><span>🪟 ${o.app === 'pxo' ? 'Pixelorama' : 'Godot'} — fenêtre « ${o.title} »</span></div><div class="wdlg ${o.app === 'pxo' ? 'pxo' : ''}"><div class="wt"><span>${o.title}</span><span>✕</span></div><div class="wb">${body}</div><div class="wf">${btns}</div></div>${legend(o)}</div>`;
};
/* Schémas SVG utiles ------------------------------------------------- */
M.repere = function (opts = {}) {
  const w = 336, h = 220, s = 16, ox = 32, oy = 24;
  let g = '';
  for (let x = 0; x <= 18; x++) g += `<line x1="${ox + x * s}" y1="${oy}" x2="${ox + x * s}" y2="${oy + 11 * s}" stroke="#c9c2ee" stroke-width="1"/>`;
  for (let y = 0; y <= 11; y++) g += `<line x1="${ox}" y1="${oy + y * s}" x2="${ox + 18 * s}" y2="${oy + y * s}" stroke="#c9c2ee" stroke-width="1"/>`;
  const px = opts.x ?? 6, py = opts.y ?? 4;
  return `<svg viewBox="0 0 ${w} ${h}" width="${w}" style="font-family:Pixelify,sans-serif" class="repere">
  <rect width="${w}" height="${h}" fill="#fffdf4"/>${g}
  <line x1="${ox}" y1="${oy}" x2="${ox + 18 * s + 8}" y2="${oy}" stroke="#e0344b" stroke-width="3" marker-end="url(#ar)"/>
  <line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy + 11 * s + 8}" stroke="#2fa84f" stroke-width="3" marker-end="url(#ag)"/>
  <defs><marker id="ar" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8z" fill="#e0344b"/></marker><marker id="ag" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8z" fill="#2fa84f"/></marker></defs>
  <text x="${ox + 18 * s - 10}" y="${oy - 6}" fill="#e0344b" font-size="13">x →</text>
  <text x="4" y="${oy + 11 * s}" fill="#2fa84f" font-size="13">y ↓</text>
  <text x="${ox - 26}" y="${oy - 6}" font-size="11" fill="#1d1530">(0,0)</text>
  <line x1="${ox}" y1="${oy + py * s}" x2="${ox + px * s}" y2="${oy + py * s}" stroke="#2fa84f" stroke-dasharray="4 3" stroke-width="2"/>
  <line x1="${ox + px * s}" y1="${oy}" x2="${ox + px * s}" y2="${oy + py * s}" stroke="#e0344b" stroke-dasharray="4 3" stroke-width="2"/>
  <g transform="translate(${ox + px * s - 8},${oy + py * s - 8}) scale(1)">${spriteSVG('heros', 16).replace('<svg', '<svg x="0" y="0"')}</g>
  <text x="${ox + px * s + 10}" y="${oy + py * s + 4}" font-size="13" fill="#1d1530">héros (${px * 16}, ${py * 16})</text>
  </svg>`;
};
