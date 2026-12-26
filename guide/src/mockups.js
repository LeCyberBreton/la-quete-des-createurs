/* ===== Maquettes fidèles (simplifiées) des interfaces de Godot 4.8 et Pixelorama 1.2 ===== */
const M = {};
const NODE_COL = {CharacterBody2D:'n2',Node2D:'n2',Sprite2D:'n2',AnimatedSprite2D:'n2',CollisionShape2D:'n2',Area2D:'n2',TileMapLayer:'n2',Camera2D:'n2',Marker2D:'n2',StaticBody2D:'n2',AnimatableBody2D:'n2',CPUParticles2D:'n2',GPUParticles2D:'n2',PointLight2D:'n2',CanvasModulate:'n2',RayCast2D:'n2',
  Control:'ui',Label:'ui',Button:'ui',HBoxContainer:'ui',VBoxContainer:'ui',TextureRect:'ui',ColorRect:'ui',Panel:'ui',ProgressBar:'ui',HSlider:'ui',NinePatchRect:'ui',MarginContainer:'ui',CenterContainer:'ui',CheckButton:'ui',
  Node:'nd',Timer:'nd',CanvasLayer:'nd',AnimationPlayer:'im',AudioStreamPlayer:'au',AudioStreamPlayer2D:'au'};
const nodeIco = t => `<i class="ico ${NODE_COL[t] || (t.endsWith('.tscn') ? 'sc' : 'n2')}"></i>`;
const Z = (id, o, cls, inner) => {
  const n = (o.hl || []).indexOf(id);
  return `<div class="z ${cls} ${n >= 0 ? 'hl' : ''}">${n >= 0 ? `<span class="num">${n + 1}</span>` : ''}${inner}</div>`;
};
function legend(o) {
  if (!o.notes || !o.notes.length) return '';
  return `<div class="legend">${o.notes.map((t, i) => `<div class="row" style="gap:6px;flex-wrap:nowrap"><span class="num">${i + 1}</span><span>${t}</span></div>`).join('')}</div>`;
}
function mockWrap(title, inner, o) {
  return `<div class="mock"><div class="cap"><span>🖥️ ${title}</span><button data-zoom>🔍 Taille réelle</button></div><div class="scroll">${inner}</div>${legend(o)}</div>`;
}
/* Godot -------------------------------------------------------------- */
M.godot = function (o = {}) {
  const main = o.main || '2D';
  const mains = ['2D', '3D', 'Script', 'Game', 'AssetLib'].map(m => `<span class="${m === main ? 'on' : ''}">${m}</span>`).join('');
  const top = `<div class="menus">${['Scene', 'Project', 'Debug', 'Editor', 'Help'].map(x => `<span>${x}</span>`).join('')}</div>`;
  const play = `<div class="play"><span title="Run Project (F5)">▶</span><span>⏸</span><span>■</span><span title="Run Current Scene (F6)">🎬</span><span>📂</span></div><span class="rend">${o.renderer || 'Compatibility'}</span>`;
  let tree;
  if (o.tree === 'empty' || !o.tree) {
    tree = `<div style="padding:6px;color:#aab"><div style="margin-bottom:4px">Create Root Node:</div>
      <div style="display:grid;gap:3px">${['2D Scene', '3D Scene', 'User Interface', '+ Other Node'].map((t, i) => `<span style="background:#323844;border-radius:3px;padding:2px 5px;${o.rootPick === i ? 'outline:2px solid #ff3d71' : ''}">${['🟦', '🟥', '🟩', '➕'][i]} ${t}</span>`).join('')}</div></div>`;
  } else {
    tree = `<div class="tree">${o.tree.map(([type, name, depth = 0, flag = '']) => `<div class="${flag.includes('sel') ? 'sel' : ''}" style="padding-left:${4 + depth * 12}px">${nodeIco(type)}${name}${flag.includes('script') ? ' <span style="color:#9cf">📜</span>' : ''}${flag.includes('scene') ? ' <span>🎬</span>' : ''}${flag.includes('sig') ? ' <span>📶</span>' : ''}${flag.includes('warn') ? ' <span title="avertissement">⚠️</span>' : ''}</div>`).join('')}</div>`;
  }
  const sceneTools = `<div class="tool"><i>＋</i><i>🔗</i><span class="filt">Filter</span><i>📜</i><i>⋮</i></div>`;
  const fsList = (o.fs || ['📁 res://', '  🖼️ icon.svg']).map(l => {
    const d = (l.match(/^ */) || [''])[0].length;
    return `<div style="padding-left:${4 + d * 5}px">${l.trim()}</div>`;
  }).join('');
  const left = `<div class="left">${Z('scene', o, 'pan', `<div class="tabs"><span class="on">Scene</span><span>Import</span></div>${sceneTools}${tree}`)}${Z('fs', o, 'pan fs', `<div class="tabs"><span class="on">FileSystem</span></div><div class="tool"><span class="filt">Filter Files</span></div>${fsList}`)}</div>`;
  let rightBody;
  const rt = o.rightTab || 'Inspector';
  if (rt === 'Inspector') {
    const ins = o.insp || {type: '', props: []};
    rightBody = `<div class="insp"><div class="ihead"><span>${ins.type ? nodeIco(ins.type) + ' ' + (ins.name || ins.type) : ''}</span><span>⋮</span></div><div class="tool"><span class="filt">Filter Properties</span></div>${(ins.props || []).map(p => p[0] === '#' ? `<div class="sec">${p[1]}</div>` : `<div class="p ${p[2] ? 'hl2' : ''}"><b>${p[0]}</b><span>${p[1]}</span></div>`).join('')}</div>`;
  } else if (rt === 'Signals') {
    rightBody = `<div class="insp"><div class="tool"><span class="filt">Filter Signals</span></div>${(o.signals || []).map(s => s[0] === '#' ? `<div class="sec">${s[1]}</div>` : `<div class="p ${s[1] ? 'hl2' : ''}" style="grid-template-columns:1fr"><span style="background:none">📶 ${s[0]}</span></div>`).join('')}<div style="padding:4px;text-align:right"><span style="background:#3c4352;padding:2px 8px;border-radius:3px">Connect...</span></div></div>`;
  } else {
    rightBody = `<div class="insp"><div class="tool"><span class="filt">Filter Groups</span><i>＋</i></div>${(o.groups || []).map(g => `<div class="p" style="grid-template-columns:1fr"><span>☑ ${g}</span></div>`).join('')}</div>`;
  }
  const right = Z('inspector', o, 'pan', `<div class="tabs">${['Inspector', 'Signals', 'Groups', 'History'].map(t => `<span class="${t === rt ? 'on' : ''}">${t}</span>`).join('')}</div>${rightBody}`);
  let center;
  if (main === 'Script') {
    const lines = (o.code || '').replace(/^\n/, '').replace(/^(    )+/gm, x => '\t'.repeat(x.length / 4)).split('\n').map((l, i) => `<span class="ln">${i + 1}</span>${hlGD(l)}`).join('\n');
    center = `<div class="vtool"><span>File</span><span>Edit</span><span>Search</span><span>Go To</span><span>Debug</span><span style="margin-left:auto">${o.scriptName || 'heros.gd'}</span></div><div class="script">${lines}</div>`;
  } else if (main === 'Game') {
    center = `<div class="vtool"><span>⏸ Suspend</span><span>Input</span><span>2D</span><span>3D</span><span>🎯</span><span style="margin-left:auto">⬚ ⧉ ✕</span></div><div class="vp" style="background:#000">${o.view || ''}</div>`;
  } else {
    center = `<div class="vtool"><span>🖱 Select</span><span>✥ Move</span><span>⟳ Rotate</span><span>⤢ Scale</span><span>📏</span><span>🔒</span><span>🧲 Snap</span><span>View</span><span style="margin-left:auto">${o.zoom || '100 %'}</span></div><div class="vp"><div class="grid2d"></div><div class="axx"></div><div class="axy"></div><div class="frame"></div><div class="content">${o.view || ''}</div></div>`;
  }
  const centerZ = Z('viewport', o, 'center', `<div class="tabs" style="background:#21252d"><span class="on">${o.sceneTab || '[empty]'}</span><span>＋</span></div>${center}`);
  const btabs = o.bottomTabs || ['Output', 'Debugger', 'Audio', 'Animation', 'Shader Editor'];
  const bottom = Z('bottom', o, 'bottom', `<div class="bbar">${btabs.map(t => `<span class="${t === (o.bottom && o.bottom.tab) ? 'on' : ''}">${t}</span>`).join('')}</div>${o.bottom ? `<div class="bcontent">${o.bottom.html || ''}</div>` : ''}`);
  const topbar = `<div class="topbar">${Z('menu', o, '', top)}${Z('main', o, 'mains', mains)}${Z('play', o, 'play', play)}</div>`;
  return mockWrap(o.title || 'Godot 4.8 — schéma de l\'éditeur', `<div class="gd">${topbar}${left}${centerZ}${right}${bottom}</div>`, o);
};
/* Pixelorama --------------------------------------------------------- */
const PO_TOOLS = [['⬚', 'Rectangular Selection'], ['◯', 'Elliptical Selection'], ['⬠', 'Polygonal Selection'], ['🎨', 'Select By Color'], ['🪄', 'Magic Wand'], ['➰', 'Lasso'], ['🖌', 'Select By Drawing'], ['✥', 'Move'], ['⛶', 'Crop'], ['T', 'Text'], ['🔍', 'Zoom'], ['✋', 'Pan'], ['💧', 'Color Picker'], ['✏️', 'Pencil'], ['🧽', 'Eraser'], ['🪣', 'Bucket'], ['🌓', 'Shading'], ['╱', 'Line'], ['∿', 'Curve'], ['▭', 'Rectangle'], ['⬭', 'Ellipse']];
M.pixelorama = function (o = {}) {
  const L = o.left || 'Pencil', R = o.right || 'Eraser';
  const tools = PO_TOOLS.map(([i, n]) => `<i class="${n === L ? 'L' : ''} ${n === R ? 'R' : ''}" title="${n}">${i}</i>`).join('');
  const art = o.art ? `<div class="art" style="padding:0;line-height:0">${spriteSVG(o.art, o.artSize || 160)}</div>` : `<div class="art" style="width:${o.cw || 160}px;height:${o.ch || 160}px"></div>`;
  const pal = (o.palette || ['#000', '#fff', '#1d1530', '#ff4d5e', '#ffd84a', '#4fd65a', '#3d7bff', '#7a4a2a', '#ffd2a8', '#b07aff', '#7fe8ff', '#ff9a3c', '#24903a', '#2552c4', '#8a8aa0', '#c9c9d8']).map(c => `<i style="background:${c}"></i>`).join('');
  const frames = o.frames || 1;
  const layers = o.layers || ['Layer 1'];
  const tl = `<div class="tlbar"><i>＋ frame</i><i>⧉</i><i>🗑</i><i>⏮</i><i>◀</i><i>▶</i><i>⏭</i><i>🧅 onion</i><i>🏷 tag</i><span style="margin-left:auto">FPS: ${o.fps || 6}</span></div>
   <div class="tags">${(o.tags || []).map(([c, w]) => `<span style="background:${c};width:${w * 27}px"></span>`).join('')}</div>
   <div class="tlrows"><div style="display:grid;gap:3px">${layers.slice().reverse().map((l, i) => `<div class="layer ${i === layers.length - 1 ? 'sel' : ''}"><span>${l}</span><span>👁 🔒</span></div>`).join('')}<div style="display:flex;gap:3px"><i style="font-style:normal;background:#3a3550;border-radius:3px;padding:0 5px">＋ layer</i></div></div>
   <div style="display:grid;gap:3px;align-content:start">${layers.map(() => `<div class="cels">${Array.from({length: frames}, (_, f) => `<b class="${f === (o.cur || 0) ? 'sel' : ''}">${f + 1}</b>`).join('')}</div>`).join('')}</div></div>`;
  const top = `<span>☰</span>${['File', 'Edit', 'Select', 'Project', 'Effects', 'View', 'Window', 'Help'].map(m => `<span>${m}</span>`).join('')}<span class="qa"><i>↶</i><i>↷</i><i>💾</i></span><span style="margin-left:auto;color:#9a94b4">${o.size || '16×16'}</span>`;
  const right = `<div class="pright">${Z('color', o, '', `<div class="ph">Color Picker</div><div class="colors"><div style="display:grid;gap:3px"><div class="sw" style="background:${o.lc || '#1d1530'};border-color:#3d9bff"></div><div class="sw" style="background:${o.rc || '#ffffff'};border-color:#ff5d5d"></div></div><div class="wheel"></div></div>`)}
    ${Z('global', o, '', `<div class="ph">Global Tool Options</div><div class="gopts"><i>⇋ Mirror</i><i>▦ Pixel Perfect</i><i>α Lock</i><i>〰 Dynamics</i></div>`)}
    ${Z('options', o, '', `<div class="ph">Tool Options</div><div class="topts"><div class="lt"><b>${L}</b><br>${o.lopts || 'Brush: ▪ Pixel<br>Size: 1 px'}</div><div class="rt"><b>${R}</b><br>${o.ropts || 'Size: 1 px'}</div></div>`)}
    ${Z('palette', o, '', `<div class="ph">Palettes ▾ Default</div><div class="pal">${pal}</div>`)}</div>`;
  const html = `<div class="po"><div class="ptop">${Z('menu', o, '', `<div style="display:flex;gap:10px;align-items:center">${top}</div>`)}</div>
    ${Z('tools', o, 'ptools', tools)}
    ${Z('canvas', o, 'pcenter', `<div class="ptabs"><span>${o.file || 'untitled'}</span></div><div class="canvas">${art}</div>`)}
    ${right}
    ${Z('timeline', o, 'tl', tl)}</div>`;
  return mockWrap(o.title || 'Pixelorama 1.2 — schéma de l\'interface', html, o);
};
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
