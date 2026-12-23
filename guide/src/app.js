/* ===== Moteur du guide : progression, navigation, sons, recherche ===== */
const KEY = 'quete-createurs-v1';
const DEF_STATE = () => ({pseudo: '', fee: 'Lumi', jeu: '', xp: 0, steps: {}, done: {}, hints: {}, chests: {}, quiz: {}, badges: {}, idees: [], notes: '',
  settings: {sound: true, vol: 0.5, theme: 'jour', pause: true, unlockAll: false, pauseMin: 60}, parentHash: hash('1234'), stats: {tr: 0, gl: 0, days: {}, start: Date.now()}});
function hash(s) { let h = 5381; for (const c of String(s)) h = ((h << 5) + h + c.charCodeAt(0)) >>> 0; return 'h' + h.toString(36); }
// Relit une progression enregistrée ou importée : chaque valeur reprend le type
// attendu, car un fichier ou un code reçu peut contenir n'importe quoi.
function cleanState(raw) {
  const def = DEF_STATE(), src = raw || {}, set = src.settings || {}, st = src.stats || {};
  const num = (v, d) => v != null && Number.isFinite(Number(v)) ? Number(v) : d;
  const text = (v, d) => typeof v === 'string' ? v : d;
  const flag = (v, d) => v == null ? d : Boolean(v);
  const marks = o => Object.fromEntries(Object.entries(o || {}).filter(([, v]) => v).map(([k, v]) => [k, num(v, 1)]));
  return {
    pseudo: text(src.pseudo, def.pseudo), fee: text(src.fee, def.fee), jeu: text(src.jeu, def.jeu), xp: Math.max(0, num(src.xp, def.xp)),
    steps: marks(src.steps), done: marks(src.done), hints: marks(src.hints), chests: marks(src.chests), quiz: marks(src.quiz), badges: marks(src.badges),
    idees: (Array.isArray(src.idees) ? src.idees : []).filter(x => x && typeof x.t === 'string').map(x => ({c: text(x.c, '✨ Autre'), t: x.t, d: num(x.d, 0)})),
    notes: text(src.notes, def.notes),
    settings: {sound: flag(set.sound, def.settings.sound), vol: Math.min(1, Math.max(0, num(set.vol, def.settings.vol))), theme: set.theme === 'nuit' ? 'nuit' : 'jour',
      pause: flag(set.pause, def.settings.pause), unlockAll: flag(set.unlockAll, def.settings.unlockAll), pauseMin: Math.max(10, num(set.pauseMin, def.settings.pauseMin))},
    parentHash: text(src.parentHash, def.parentHash),
    stats: {tr: num(st.tr, 0), gl: num(st.gl, 0), days: marks(st.days), start: num(st.start, def.stats.start)}
  };
}
let S;
try { S = cleanState(JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = DEF_STATE(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
let parentMode = sessionStorage.getItem('parent-ok') === '1';
const $ = (q, el = document) => el.querySelector(q);
const $$ = (q, el = document) => [...el.querySelectorAll(q)];
const XP = {step: 10, seance: 30, coffre: 20, boss: 100, indice: -15, duo: 50};
const LEVELS = [[0, 'Apprenti', '🌱'], [150, 'Écuyer', '🛡️'], [400, 'Aventurier', '🗡️'], [800, 'Explorateur', '🧭'], [1300, 'Chevalier du Pixel', '⚔️'], [2000, 'Mage du Code', '🔮'], [2900, 'Héros Légendaire', '👑'], [4000, 'Maître du Jeu', '🌟']];
function level(xp = S.xp) {
  let i = 0; while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1][0]) i++;
  const cur = LEVELS[i], nxt = LEVELS[i + 1];
  return {i, name: cur[1], ico: cur[2], min: cur[0], next: nxt ? nxt[0] : null, pct: nxt ? (xp - cur[0]) / (nxt[0] - cur[0]) * 100 : 100};
}
/* ---------- Sons 8-bit (Web Audio, rien à télécharger) ---------- */
let AC = null;
function sfx(kind) {
  if (!S.settings.sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === 'suspended') AC.resume();
    const seqs = {
      click: [[880, .03]], ok: [[523, .07], [659, .07], [784, .12]], xp: [[988, .05], [1319, .09]],
      level: [[523, .1], [659, .1], [784, .1], [1047, .1], [784, .08], [1047, .3]], chest: [[392, .08], [494, .08], [587, .08], [784, .08], [988, .25]],
      bad: [[220, .12], [165, .22]], hint: [[660, .08], [440, .16]], page: [[440, .03], [660, .04]], hit: [[180, .05], [120, .08]],
      win: [[523, .12], [523, .12], [523, .12], [659, .35], [587, .12], [659, .12], [784, .5]], tr: [[1175, .04]]
    }[kind] || [[600, .05]];
    let t = AC.currentTime + .01;
    const g = AC.createGain(); g.connect(AC.destination); g.gain.value = .12 * S.settings.vol;
    for (const [f, d] of seqs) {
      const o = AC.createOscillator(); o.type = kind === 'hit' ? 'sawtooth' : 'square'; o.frequency.setValueAtTime(f, t);
      const e = AC.createGain(); e.gain.setValueAtTime(1, t); e.gain.exponentialRampToValueAtTime(.01, t + d);
      o.connect(e); e.connect(g); o.start(t); o.stop(t + d + .02); t += d * .9;
    }
  } catch (e) {}
}
/* ---------- Notifications ---------- */
function toast(txt) { const d = document.createElement('div'); d.innerHTML = txt; $('#toast').appendChild(d); setTimeout(() => d.remove(), 3000); }
function sparkle(x, y, ch = '✨') { const s = document.createElement('div'); s.className = 'sparkle'; s.textContent = ch; s.style.left = x + 'px'; s.style.top = y + 'px'; document.body.appendChild(s); setTimeout(() => s.remove(), 1000); }
function addXP(n, why) {
  const before = level().i;
  S.xp = Math.max(0, S.xp + n);
  if (n > 0) { toast(`+${n} XP ${why ? '· ' + why : ''}`); sfx('xp'); } else if (n < 0) toast(`${n} XP · ${why || ''}`);
  const after = level();
  if (after.i > before) setTimeout(() => { sfx('level'); modal(`<div class="center"><div style="font-size:60px">${after.ico}</div><h2 class="pix">NIVEAU SUPÉRIEUR !</h2><p class="big">Tu es maintenant <b>${after.name}</b> !</p>${fee(`Bravo <b>${nm(S.pseudo)}</b> ! Chaque niveau prouve que tu progresses vraiment. Continue comme ça !`)}<button class="btn" data-close>Génial !</button></div>`); }, 600);
  checkBadges(); save(); updTop();
}
/* ---------- Badges ---------- */
const allSessions = () => WORLDS.flatMap(w => w.seances.map(s => ({...s, w})));
const BADGES = [
  ['premier', '👣', 'Premier pas', 'Valider ta toute première étape', () => Object.keys(S.steps).length >= 1],
  ['seance1', '🏕️', 'Camp de base', 'Terminer ta première séance', () => Object.keys(S.done).length >= 1],
  ['dix', '🔟', 'Infatigable', 'Terminer 10 séances', () => Object.keys(S.done).length >= 10],
  ['vingt', '🏔️', 'Grand voyageur', 'Terminer 25 séances', () => Object.keys(S.done).length >= 25],
  ['coffre5', '🗝️', 'Chasseur de trésors', 'Ouvrir 5 coffres secrets', () => Object.keys(S.chests).length >= 5],
  ['coffreAll', '💰', 'Archéologue', 'Ouvrir tous les coffres secrets', () => Object.keys(S.chests).length >= allSessions().filter(s => s.coffre).length],
  ['poly', '🇬🇧', 'Polyglotte', 'Traduire 20 mots anglais', () => S.stats.tr >= 20],
  ['savant', '📚', 'Savant', 'Lire 15 fiches du Bestiaire', () => S.stats.gl >= 15],
  ['marathon', '🔥', 'Marathon', 'Terminer 3 séances le même jour', () => Object.values(S.stats.days).some(v => v >= 3)],
  ['idee', '💡', 'Inventeur', 'Noter 3 idées dans le carnet', () => S.idees.length >= 3],
  ['sansIndice', '🧠', 'Esprit vif', 'Finir le Monde 1 sans aucun indice', () => S.quiz[1] && !WORLDS[0].seances.some(s => S.hints[s.id])],
  ...[1, 2, 3, 4, 5, 6, 7].map(n => ['boss' + n, ['👑', '🦁', '🗿', '🤖', '❄️', '⚗️', '🌑'][n - 1], ['Rune de Sire Gélatine', 'Rune du Sphinx', 'Rune de Jade', 'Rune d\'OMEGA-7', 'Rune de Givre', 'Rune de l\'Archimage', 'Rune de l\'Éclipse'][n - 1], 'Battre le boss du monde ' + n, () => !!S.quiz[n]]),
  ['alchi', '🧪', 'Alchimiste', 'Terminer la Tour des Arcanes', () => WORLDS[5] && WORLDS[5].seances.every(s => S.done[s.id])],
  ['bonus', '🎮', 'Maître de la manette', 'Terminer le chapitre bonus', () => { const b = WORLDS.find(w => w.bonus); return b && b.seances.every(s => S.done[s.id]); }],
  ['legende', '🌟', 'Légende', 'Atteindre le niveau Maître du Jeu', () => S.xp >= 4000]
];
function checkBadges() {
  for (const [id, ico, name, , test] of BADGES) {
    if (!S.badges[id] && test()) { S.badges[id] = Date.now(); setTimeout(() => { sfx('chest'); toast(`${ico} Rune débloquée : ${name} !`); }, 900); }
  }
}
/* ---------- Utilitaires ---------- */
// Texte saisi par le lecteur : les guillemets aussi, car il sert dans des attributs.
const nm = s => esc(s || '').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
function tok(html) {
  return html.replace(/\{PSEUDO\}/g, () => nm(S.pseudo || 'Héros')).replace(/\{FEE\}/g, () => nm(S.fee || 'Lumi')).replace(/\{JEU\}/g, () => nm(S.jeu || 'Mon Jeu'));
}
function worldUnlocked(w) { if (S.settings.unlockAll || parentMode) return true; if (w.id === 1) return true; if (w.bonus) return !!S.quiz[7]; return !!S.quiz[w.id - 1]; }
function worldProgress(w) { const n = w.seances.length; const d = w.seances.filter(s => S.done[s.id]).length; return {n, d, pct: n ? d / n * 100 : 0}; }
function setWorldColor(w) { const r = document.documentElement.style; r.setProperty('--wc', w ? `var(--w${w.id})` : 'var(--w1)'); r.setProperty('--wcb', w ? `var(--w${w.id}b)` : 'var(--w1b)'); }
function modal(html, wide = false) { const m = $('#modal'); m.classList.toggle('wide', wide); $('.mbox', m).innerHTML = tok(html); m.style.display = 'flex'; }
function closeModal() { $('#modal').style.display = 'none'; }
function askCode(cb) {
  modal(`<h2 class="pix">🔐 Code parental</h2><p>Cette partie est réservée à l'adulte qui t'accompagne.</p><input type="password" id="pcode" inputmode="numeric" placeholder="Code" autocomplete="off"><p id="perr" class="muted"></p><div class="row"><button class="btn blue" id="pok">Valider</button><button class="btn ghost" data-close>Annuler</button></div>`);
  const go = () => { if (hash($('#pcode').value) === S.parentHash) { parentMode = true; sessionStorage.setItem('parent-ok', '1'); closeModal(); cb(); } else { sfx('bad'); $('#perr').textContent = 'Code incorrect.'; } };
  $('#pok').onclick = go; $('#pcode').onkeydown = e => { if (e.key === 'Enter') go(); }; setTimeout(() => $('#pcode').focus(), 50);
}
/* ---------- Barre du haut ---------- */
function updTop() {
  const L = level();
  $('#lvlname').textContent = `${L.ico} ${L.name}`; $('#xpnum').textContent = `${S.xp} XP`;
  $('#xpbar i').style.width = L.pct + '%';
  $('#bsound').textContent = S.settings.sound ? '🔊' : '🔇';
  $('#btheme').textContent = S.settings.theme === 'nuit' ? '🌙' : '☀️';
  document.documentElement.dataset.theme = S.settings.theme;
}
/* ---------- Décors des mondes (SVG pixel) ---------- */
function decor(id, W = 800, H = 200) {
  const r = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
  let s = '';
  const sky = {1: ['#6cc6ff', '#bfe9ff'], 2: ['#ffb45a', '#ffe3a0'], 3: ['#2f8a6a', '#9fe0b8'], 4: ['#2a1050', '#7a3cc8'], 5: ['#8fc8f0', '#eef8ff'], 6: ['#1a1440', '#5a3aa0'], 7: ['#2a0610', '#a3202e'], 8: ['#ff8a4a', '#ffe0a0']}[id];
  s += `<defs><linearGradient id="sk${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs>${r(0, 0, W, H, `url(#sk${id})`)}`;
  const ground = H * .72;
  if (id === 1) {
    s += r(80, 30, 60, 14, '#fff') + r(92, 20, 36, 12, '#fff') + r(520, 40, 80, 14, '#fff') + r(540, 28, 40, 14, '#fff');
    s += `<polygon points="0,${ground} 160,${ground - 40} 330,${ground - 10} 520,${ground - 50} 800,${ground - 20} 800,${H} 0,${H}" fill="#7bd36b"/>` + r(0, ground + 10, W, H, '#4fb84a');
    for (let i = 0; i < 4; i++) s += r(560 + i * 34, ground - 46 - (i % 2) * 18, 16, 60 + (i % 2) * 18, '#c9c2b0') + r(556 + i * 34, ground - 52 - (i % 2) * 18, 24, 8, '#a8a090');
    s += r(552, ground - 70, 112, 10, '#b4ad9c');
    for (let i = 0; i < 9; i++) s += r(20 + i * 52, ground + 22 + (i % 3) * 8, 6, 10, '#2f8a3a') + r(14 + i * 52, ground + 16 + (i % 3) * 8, 18, 8, '#3aa548');
    s += r(300, ground - 30, 28, 22, '#e4c79a') + `<polygon points="296,${ground - 30} 314,${ground - 46} 332,${ground - 30}" fill="#c0503c"/>` + r(310, ground - 20, 8, 12, '#6e4e30');
  } else if (id === 2) {
    s += `<circle cx="660" cy="50" r="26" fill="#fff4c0"/>`;
    s += `<polygon points="0,${ground} 200,${ground - 30} 420,${ground} 640,${ground - 26} 800,${ground} 800,${H} 0,${H}" fill="#f0c070"/>` + r(0, ground + 14, W, H, '#e0a850');
    s += `<polygon points="420,${ground + 6} 520,${ground - 90} 620,${ground + 6}" fill="#e8b560"/><polygon points="520,${ground - 90} 620,${ground + 6} 560,${ground + 6}" fill="#c88c3c"/>`;
    s += `<polygon points="640,${ground + 6} 700,${ground - 50} 760,${ground + 6}" fill="#e8b560"/><polygon points="700,${ground - 50} 760,${ground + 6} 726,${ground + 6}" fill="#c88c3c"/>`;
    s += r(140, ground - 34, 70, 30, '#d8a050') + r(196, ground - 54, 26, 30, '#d8a050') + r(204, ground - 48, 4, 4, '#1d1530') + r(140, ground - 40, 20, 8, '#c08840');
  } else if (id === 3) {
    s += r(0, ground, W, H, '#1c6b4a');
    for (let i = 0; i < 12; i++) { const x = i * 70 + (i % 2) * 20; s += r(x + 22, ground - 70, 12, 80, '#5a3a20') + r(x, ground - 100 + (i % 3) * 10, 56, 40, i % 2 ? '#1f8a50' : '#26a05e'); }
    s += r(330, ground - 80, 140, 90, '#7d8a6a') + r(350, ground - 104, 100, 26, '#6a7658') + r(372, ground - 124, 56, 22, '#5d684c') + r(386, ground - 40, 28, 50, '#1d1530');
    s += r(300, ground - 60, 12, 70, '#3d9b5a') + r(470, ground - 70, 10, 80, '#3d9b5a');
  } else if (id === 4) {
    for (let i = 0; i < 40; i++) s += r((i * 97) % W, (i * 37) % 90, 2, 2, '#fff');
    const b = [[20, 90], [80, 130], [150, 70], [210, 150], [290, 100], [360, 160], [440, 120], [520, 170], [600, 90], [660, 140], [730, 110]];
    b.forEach(([x, hh], i) => { s += r(x, H - hh, 56, hh, i % 2 ? '#3b1d6e' : '#2c1554'); for (let k = 0; k < hh / 18; k++) s += r(x + 8 + (k % 3) * 14, H - hh + 10 + k * 16, 6, 4, k % 2 ? '#62e6ff' : '#ff5ec8'); });
    s += r(0, H - 10, W, 10, '#ff5ec8');
  } else if (id === 5) {
    s += `<polygon points="0,${H} 140,40 280,${H}" fill="#dfeffa"/><polygon points="140,40 170,70 150,74 128,64" fill="#fff"/><polygon points="200,${H} 380,20 560,${H}" fill="#c8e0f4"/><polygon points="380,20 420,66 390,60 350,62" fill="#fff"/><polygon points="480,${H} 640,60 800,${H}" fill="#dfeffa"/>`;
    s += r(0, ground + 20, W, H, '#f4fbff');
    for (let i = 0; i < 30; i++) s += r((i * 131) % W, (i * 53) % H, 3, 3, '#fff');
  } else if (id === 6) {
    for (let i = 0; i < 30; i++) s += r((i * 89) % W, (i * 41) % 120, 2, 2, i % 3 ? '#fff' : '#ffd84a');
    s += r(0, ground + 10, W, H, '#2a1f5a') + r(350, ground - 150, 100, 170, '#4a3a8a') + r(340, ground - 160, 120, 14, '#6a50b0') + `<polygon points="340,${ground - 160} 400,${ground - 200} 460,${ground - 160}" fill="#8a5cd0"/>`;
    for (let k = 0; k < 4; k++) s += r(376 + (k % 2) * 34, ground - 130 + Math.floor(k / 2) * 50, 14, 20, '#ffd84a');
    [[120, '#4fd65a'], [200, '#ff4d5e'], [600, '#7fe8ff'], [680, '#b07aff']].forEach(([x, c]) => { s += r(x, ground - 20, 24, 26, c) + r(x + 8, ground - 32, 8, 12, c) + r(x + 6, ground - 36, 12, 4, '#c9c9d8'); });
  } else if (id === 7) {
    s += `<circle cx="400" cy="60" r="34" fill="#1d1530"/><circle cx="400" cy="60" r="38" fill="none" stroke="#ffcf5a" stroke-width="4"/>`;
    s += r(0, ground + 10, W, H, '#1d0a12');
    s += r(300, ground - 90, 200, 110, '#2b1420') + r(280, ground - 130, 40, 150, '#2b1420') + r(480, ground - 130, 40, 150, '#2b1420') + r(372, ground - 160, 56, 70, '#2b1420');
    for (let i = 0; i < 6; i++) s += r(280 + i * 8, ground - 138, 4, 8, '#2b1420') + r(480 + i * 8, ground - 138, 4, 8, '#2b1420');
    s += r(392, ground - 140, 16, 20, '#ff3d4e') + r(330, ground - 60, 10, 14, '#ffcf5a') + r(460, ground - 60, 10, 14, '#ffcf5a') + r(380, ground - 20, 40, 40, '#120610');
  } else {
    s += r(0, ground + 10, W, H, '#3aa3e6') + `<ellipse cx="400" cy="${ground + 10}" rx="160" ry="28" fill="#f0d090"/>` + r(380, ground - 50, 10, 60, '#7a4a2a') + r(350, ground - 64, 70, 20, '#2fa84f');
  }
  return `<svg class="scene" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges">${s}</svg>`;
}
function banner(w, kicker, title, sub = '') {
  return `<div class="banner">${decor(w.id)}<div class="txt"><div class="kicker">${kicker}</div><h1>${title}</h1>${sub ? `<div>${sub}</div>` : ''}</div></div>`;
}
/* ---------- Carte du monde ---------- */
function mapSVG() {
  const P = {1: [100, 660], 2: [300, 575], 3: [100, 490], 4: [300, 405], 5: [100, 320], 6: [300, 225], 7: [190, 100], 8: [350, 700]};
  const fills = {1: '#7bd36b', 2: '#f0c070', 3: '#2a8a5a', 4: '#5a2aa0', 5: '#e6f4ff', 6: '#6a50b0', 7: '#3a1220', 8: '#f0d090'};
  let s = `<rect width="400" height="740" fill="#3aa3e6"/>`;
  for (let i = 0; i < 40; i++) s += `<rect x="${(i * 73) % 400}" y="${(i * 151) % 740}" width="10" height="2" fill="#7cc8f4"/>`;
  s += `<path d="M30,730 L30,590 L60,540 L50,430 L80,370 L50,260 L70,150 L120,40 L330,40 L380,150 L350,260 L380,350 L350,440 L380,530 L370,640 L300,730 Z" fill="#e8d8a0" stroke="#1d1530" stroke-width="4"/>`;
  Object.entries(P).forEach(([id, [x, y]]) => { if (id != 8) s += `<ellipse cx="${x}" cy="${y}" rx="${id == 7 ? 120 : 95}" ry="58" fill="${fills[id]}" opacity=".95"/>`; });
  s += `<ellipse cx="350" cy="707" rx="42" ry="22" fill="#f0d090" stroke="#1d1530" stroke-width="3"/>`;
  let d = ''; [1, 2, 3, 4, 5, 6, 7].forEach((id, i) => { const [x, y] = P[id]; d += (i ? ' L' : 'M') + x + ',' + y; });
  s += `<path d="${d}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="10 8"/>`;
  // petits décors
  s += `<rect x="150" y="630" width="10" height="26" fill="#c9c2b0"/><rect x="166" y="622" width="10" height="34" fill="#c9c2b0"/><rect x="146" y="618" width="34" height="6" fill="#b4ad9c"/>`;
  s += `<polygon points="350,580 380,540 410,580" fill="#c88c3c"/><polygon points="215,595 235,567 255,595" fill="#d8a050"/>`;
  for (let i = 0; i < 5; i++) s += `<rect x="${20 + i * 18}" y="${445 + (i % 2) * 8}" width="14" height="14" fill="#1a6a3a"/>`;
  for (let i = 0; i < 5; i++) s += `<rect x="${320 + i * 9}" y="${365 - i * 6}" width="7" height="${20 + i * 6}" fill="#2c1554"/><rect x="${322 + i * 9}" y="${371 - i * 6}" width="3" height="3" fill="#62e6ff"/>`;
  s += `<polygon points="140,295 165,255 190,295" fill="#fff"/><polygon points="40,320 60,285 80,320" fill="#fff"/>`;
  s += `<rect x="225" y="185" width="16" height="36" fill="#4a3a8a"/><polygon points="221,185 233,168 245,185" fill="#8a5cd0"/><rect x="380" y="200" width="10" height="12" fill="#4fd65a"/><rect x="200" y="235" width="10" height="12" fill="#ff4d5e"/>`;
  s += `<rect x="270" y="70" width="30" height="40" fill="#2b1420"/><rect x="260" y="60" width="10" height="50" fill="#2b1420"/><rect x="300" y="60" width="10" height="50" fill="#2b1420"/><rect x="280" y="85" width="10" height="25" fill="#ff3d4e"/>`;
  WORLDS.forEach(w => {
    const [x, y] = P[w.id]; const un = worldUnlocked(w); const pr = worldProgress(w); const beat = w.bonus ? pr.d === pr.n : S.quiz[w.id];
    s += `<g class="wnode" tabindex="0" data-go="#monde/${w.id}" role="link" aria-label="${esc(w.nom)}">
      <circle class="ring" cx="${x}" cy="${y}" r="${w.bonus ? 22 : 30}" fill="${un ? '#fff' : '#9a94b4'}" stroke="#1d1530" stroke-width="4"/>
      <g transform="translate(${x - (w.bonus ? 14 : 20)},${y - (w.bonus ? 14 : 20)})">${spriteSVG(un ? w.ico : 'cadenas', w.bonus ? 28 : 40)}</g>
      <rect x="${x - 78}" y="${y + 34}" width="156" height="22" rx="4" fill="#1d1530"/>
      <text x="${x}" y="${y + 50}" text-anchor="middle" fill="${un ? '#fff' : '#bbb'}" font-family="Pixelify" font-size="14">${esc(w.court)}</text>
      ${beat ? `<text x="${x + 22}" y="${y - 18}" font-size="20">⭐</text>` : ''}
      ${un && !w.bonus ? `<rect x="${x - 30}" y="${y + 58}" width="60" height="6" fill="#1d1530"/><rect x="${x - 29}" y="${y + 59}" width="${58 * pr.pct / 100}" height="4" fill="#4fd65a"/>` : ''}
    </g>`;
  });
  s += `<text x="200" y="26" text-anchor="middle" font-family="Pixelify" font-size="20" fill="#1d1530">⬆ Vers la Citadelle de l'Éclipse ⬆</text>`;
  return `<svg viewBox="0 0 400 740" shape-rendering="crispEdges">${s}</svg>`;
}
/* ---------- Pages ---------- */
const PAGES = {};
PAGES.accueil = () => {
  setWorldColor(null);
  const next = allSessions().find(s => !S.done[s.id] && worldUnlocked(s.w));
  // Séances finies, mais le boss qui ouvre la suite reste à battre.
  const boss = !next && WORLDS.find(w => w.quiz && worldUnlocked(w) && !S.quiz[w.id]);
  const L = level();
  return `<div class="card" style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">${spriteSVG('heros', 64)}<div style="flex:1;min-width:200px"><h2 style="margin:0">Salut ${nm(S.pseudo)} !</h2><div class="muted">${L.ico} ${L.name} · ${S.xp} XP · ${Object.keys(S.done).length} séances terminées · ${Object.keys(S.badges).length} runes</div></div>
    ${next ? `<a class="btn blue" href="#seance/${next.id}">▶ Continuer : ${next.w.court} ${next.num}</a>` : boss ? `<a class="btn red" href="#quiz/${boss.id}">⚔️ Affronter le boss</a>` : ''}</div>
    ${fee(next ? `Notre prochaine étape : <b>${next.titre}</b>. On y va ? Chaque séance dure environ 30 minutes. Si tu as encore de l'énergie, tu peux en enchaîner une autre !` : boss ? `Bravo, toutes les séances ouvertes sont terminées ! Il te reste à affronter <b>${boss.boss}</b>. Relis tes séances si tu veux réviser, puis lance le combat !` : `Tu as tout terminé... Tu es une véritable légende !`)}
    <div id="map">${mapSVG()}</div>
    <p class="center muted">Touche un monde sur la carte pour y entrer. Bats le boss d'un monde pour débloquer le suivant.</p>
    <div class="grid">${WORLDS.map(w => { const p = worldProgress(w); const un = worldUnlocked(w); return `<a class="card wcard ${un ? '' : 'locked'}" href="#monde/${w.id}" style="text-decoration:none;color:inherit;display:flex;gap:10px;align-items:center;margin:0"><div class="ic" style="background:var(--w${w.id}b)">${spriteSVG(un ? w.ico : 'cadenas', 44)}</div><div style="flex:1"><b>${w.bonus ? 'Bonus' : 'Monde ' + w.id} · ${w.nom}</b><div class="muted" style="font-size:14px">${p.d}/${p.n} séances</div><div class="prog"><i style="width:${p.pct}%"></i></div></div></a>`; }).join('')}</div>`;
};
PAGES.monde = (id) => {
  const w = WORLDS.find(x => x.id == id); if (!w) return PAGES.accueil();
  setWorldColor(w);
  if (!worldUnlocked(w)) return `${banner(w, w.bonus ? 'CHAPITRE BONUS' : 'MONDE ' + w.id, w.nom)}<div class="card center locked-msg">${spriteSVG('cadenas', 64)}<h2>Région encore dans le brouillard</h2><p>${w.bonus ? 'Bats le boss final pour découvrir cette île secrète.' : `Pour entrer ici, bats d'abord le boss du <a href="#monde/${w.id - 1}">monde ${w.id - 1}</a>.`}</p><p class="muted">Un adulte peut ouvrir toutes les régions depuis l'espace parent.</p></div>`;
  const p = worldProgress(w);
  return `${banner(w, w.bonus ? 'CHAPITRE BONUS' : 'MONDE ' + w.id + ' / 7', w.nom, w.sous)}
    ${fee(w.intro)}
    <div class="card"><h2>📜 L'histoire</h2>${w.histoire}<h3>Dans ce monde, tu vas apprendre :</h3>${ul(w.apprendre)}<div class="prog"><i style="width:${p.pct}%"></i></div><small class="muted">${p.d}/${p.n} séances terminées</small></div>
    <div class="slist">${w.seances.map(s => `<a href="#seance/${s.id}" class="${S.done[s.id] ? 'ok' : ''}"><span class="s-n">${S.done[s.id] ? '✔' : s.num}</span>${spriteSVG(s.ico || w.ico, 32)}<span class="s-t">${s.titre}<small>${s.resume}</small></span></a>`).join('')}</div>
    ${w.duo ? `<div class="card"><h2>🤝 Défi à deux : ${w.duo.titre}</h2>${w.duo.html}<button class="btn" data-duo="${w.id}" ${S.done['duo' + w.id] ? 'disabled' : ''}>${S.done['duo' + w.id] ? '✔ Défi relevé' : `Nous l'avons fait ! +${XP.duo} XP`}</button></div>` : ''}
    ${w.quiz ? `<div class="card center" style="background:#1d1a3a;color:#fff">${spriteSVG(w.bossIco || 'crane', 72)}<h2 class="pix">BOSS : ${w.boss}</h2><p>${S.quiz[w.id] ? '⭐ Boss vaincu ! Tu peux le rejouer pour réviser.' : 'Réponds bien à ses questions pour le vaincre et ouvrir la région suivante.'}</p><a class="btn red" href="#quiz/${w.id}">⚔️ Affronter le boss</a></div>` : ''}`;
};
PAGES.seance = (id) => {
  const s = allSessions().find(x => x.id === id); if (!s) return PAGES.accueil();
  const w = s.w; setWorldColor(w);
  if (!worldUnlocked(w)) return PAGES.monde(w.id);
  const list = w.seances, i = list.indexOf(list.find(x => x.id === id));
  const prev = list[i - 1], next = list[i + 1];
  const chestAt = s.coffre ? (s.coffre.apres ?? Math.floor(s.etapes.length / 2)) : -1;
  const steps = s.etapes.map((e, k) => {
    const key = `${s.id}:${k}`; const ok = !!S.steps[key];
    return `<section class="step ${ok ? 'done' : ''}" id="e${k + 1}"><header data-fold><span class="n">${k + 1}/${s.etapes.length}</span><h3>${e.t}</h3><span>${ok ? '✅' : '▾'}</span></header><div class="body">${e.h}
      <label class="ck"><input type="checkbox" data-step="${key}" ${ok ? 'checked' : ''}> ${ok ? 'Étape réussie !' : `J'ai réussi cette étape ! (+${XP.step} XP)`}</label></div></section>
      ${k === chestAt ? (S.chests[s.id] ? `<div class="chest-open">${spriteSVG('coffre', 32)} <b>Coffre secret ouvert : ${s.coffre.t}</b><br>${s.coffre.h}</div>` : `<div class="center"><button class="chest-hidden" data-chest="${s.id}" title="Un coffre ?">${spriteSVG('coffre', 40)}</button></div>`) : ''}`;
  }).join('');
  const allOk = s.etapes.every((_, k) => S.steps[`${s.id}:${k}`]);
  const hintUsed = S.hints[s.id];
  const defi = s.defi ? `<div class="card" id="defi" style="border-color:var(--wc)"><h2>🏆 Défi : ${s.defi.t}</h2>${s.defi.h}
     <div class="row noprint"><button class="btn" data-hint="${s.id}">${hintUsed ? '🧪 Revoir l\'indice' : `🧪 Potion d'indice (${XP.indice} XP)`}</button><button class="btn ghost" data-sol="${s.id}">🔐 Solution (parent)</button></div>
     <div id="hint" class="${hintUsed ? '' : 'hidden'}">${tip(s.defi.indice)}</div><div id="sol" class="hidden"></div></div>` : '';
  return `${banner(w, `${w.bonus ? 'BONUS' : 'MONDE ' + w.id} · SÉANCE ${s.num}/${list.length}`, s.titre)}
    <div class="meta"><span>⏱️ ${s.duree || 30} min</span><span>✨ ${s.etapes.length * XP.step + XP.seance} XP</span>${(s.tags || []).map(t => `<span>${TAGS[t] || t}</span>`).join('')}</div>
    ${fee(s.fee)}
    <div class="obj"><h3>🎯 Objectifs de la séance</h3>${ul(s.objectifs)}${s.besoin ? `<p><b>🎒 Il te faut :</b> ${s.besoin}</p>` : ''}</div>
    ${steps}${defi}
    <div class="card endbox"><h2>📖 Ce que tu as appris</h2>${ul(s.bilan)}
      ${S.done[s.id] ? `<p class="big">⭐ Séance terminée !</p>` : `<button class="btn green big" data-finish="${s.id}" ${allOk ? '' : 'disabled'}>🏁 Quête accomplie ! (+${XP.seance} XP)</button>${allOk ? '' : '<p class="muted">Coche toutes les étapes pour terminer la séance.</p>'}`}</div>
    <div class="row" style="justify-content:space-between">${prev ? `<a class="btn ghost" href="#seance/${prev.id}">◀ ${prev.num}. ${prev.titre}</a>` : `<a class="btn ghost" href="#monde/${w.id}">◀ ${w.nom}</a>`}${next ? `<a class="btn blue" href="#seance/${next.id}">${next.num}. ${next.titre} ▶</a>` : (w.quiz ? `<a class="btn red" href="#quiz/${w.id}">⚔️ Le boss ▶</a>` : '')}</div>`;
};
PAGES.quiz = (id) => {
  const w = WORLDS.find(x => x.id == id); if (!w || !w.quiz) return PAGES.accueil(); setWorldColor(w);
  if (!worldUnlocked(w)) return PAGES.monde(w.id);
  return `${banner(w, 'COMBAT DE BOSS', w.boss)}
  <div class="card" style="background:#1d1a3a;color:#fff"><div class="row">${spriteSVG(w.bossIco || 'crane', 64)}<div style="flex:1"><b class="pix">${w.boss}</b><div class="bosshp"><i id="hp" style="width:100%"></i></div><small id="hptxt">PV : ${w.quiz.length}/${w.quiz.length}</small></div></div>
  ${fee(w.bossIntro || `Réponds juste pour frapper le boss ! Il te faut au moins ${Math.ceil(w.quiz.length * .7)} bonnes réponses sur ${w.quiz.length}.`).replace('class="box"', 'class="box" style="background:#2d2856"')}</div>
  <div id="quiz">${w.quiz.map((q, i) => `<div class="card q" data-q="${i}"><b>Question ${i + 1}.</b> ${q.q}<div class="opts">${q.c.map((c, j) => `<button data-a="${j}">${c}</button>`).join('')}</div><div class="expl">${q.e || ''}</div></div>`).join('')}</div>
  <div id="qres"></div>`;
};
const TAGS = {install: '🧰 Installation', dessin: '🎨 Dessin', anim: '🎞️ Animation', scene: '🧩 Scènes et nodes', code: '📜 Code', physique: '🧱 Collisions', ui: '🖼️ Interface', son: '🔊 Son', save: '💾 Sauvegarde', export: '📦 Export', maths: '📐 Maths', ia: '🤖 Ennemis', niveau: '🗺️ Niveaux', effets: '✨ Effets', manette: '🎮 Manette'};
PAGES.index = (qs) => {
  setWorldColor(null);
  const tag = qs && qs.startsWith('tag=') ? decodeURIComponent(qs.slice(4)) : '';
  return `<h1>📖 Le Grimoire</h1><p class="muted">Cherche un mot, ou filtre les séances par thème.</p>
  <input id="q" type="search" placeholder="🔎 Rechercher : signal, rubis, caméra, gomme, sauvegarde..." autocomplete="off">
  <div style="margin:10px 0">${Object.entries(TAGS).map(([k, v]) => `<span class="chip ${k === tag ? 'on' : ''}" data-tag="${k}">${v}</span>`).join('')}</div>
  <div id="results"></div>
  <div id="toc">${WORLDS.map(w => `<div class="card ${worldUnlocked(w) ? '' : 'locked'}" style="border-left:10px solid var(--w${w.id})"><h2>${spriteSVG(w.ico, 28)} ${w.bonus ? 'Bonus' : 'Monde ' + w.id} · ${w.nom} ${worldUnlocked(w) ? '' : '🔒'}</h2>
    <div class="toc">${w.seances.filter(s => !tag || (s.tags || []).includes(tag)).map(s => `<a href="#seance/${s.id}">${S.done[s.id] ? '✅' : '▫️'} ${s.num}. ${s.titre}</a>`).join('') || '<span class="muted">Aucune séance pour ce thème.</span>'}</div>
    ${w.quiz ? `<a href="#quiz/${w.id}">⚔️ Boss : ${w.boss}</a>` : ''}</div>`).join('')}
    <div class="card"><h2>🧭 Autres pages</h2><div class="toc"><a href="#bestiaire">🐉 Le Bestiaire des termes</a><a href="#pense-betes">📜 Pense-bêtes (raccourcis)</a><a href="#profil">🎒 Mon profil, badges et carnet</a><a href="#parent">🔐 Espace parent</a></div></div></div>`;
};
let SEARCH_IDX = null;
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const strip = h => h.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ');
function buildIdx() {
  SEARCH_IDX = [];
  allSessions().forEach(s => {
    SEARCH_IDX.push({k: `${s.w.bonus ? 'Bonus' : 'Monde ' + s.w.id} · séance ${s.num}`, t: s.titre, url: `#seance/${s.id}`, txt: strip(s.titre + ' ' + s.resume + ' ' + s.objectifs.join(' ')), lock: !worldUnlocked(s.w), boost: 3});
    s.etapes.forEach((e, k) => SEARCH_IDX.push({k: `${s.w.court} ${s.num} · étape ${k + 1}`, t: `${s.titre} › ${e.t}`, url: `#seance/${s.id}/e${k + 1}`, txt: strip(e.t + ' ' + e.h), lock: !worldUnlocked(s.w), boost: 1}));
  });
  GLOSS.forEach(g => SEARCH_IDX.push({k: '🐉 Bestiaire', t: `${g.mot}${g.en && g.en !== g.mot ? ' (' + g.en + ')' : ''}`, url: `#bestiaire/${g.id}`, txt: strip(g.mot + ' ' + (g.en || '') + ' ' + g.def), boost: 4}));
  CHEATS.forEach(c => c.rows.forEach(r => SEARCH_IDX.push({k: '📜 Pense-bête ' + c.app, t: `${strip(r[0])} : ${strip(r[1])}`, url: '#pense-betes', txt: strip(r[0] + ' ' + r[1]), boost: 2})));
  SEARCH_IDX.forEach(x => x.n = norm(x.t + ' ' + x.txt));
}
function doSearch(q) {
  const out = $('#results'); if (!out) return;
  q = norm(q.trim()); const toc = $('#toc');
  if (q.length < 2) { out.innerHTML = ''; toc.style.display = ''; return; }
  toc.style.display = 'none';
  if (!SEARCH_IDX) buildIdx();
  const words = q.split(/\s+/);
  const res = SEARCH_IDX.map(x => { let sc = 0; for (const w of words) { const c = x.n.split(w).length - 1; if (!c) return null; sc += c + (norm(x.t).includes(w) ? 5 * x.boost : 0); } return {x, sc}; }).filter(Boolean).sort((a, b) => b.sc - a.sc).slice(0, 40);
  const snip = (txt) => { const n = norm(txt); const p = n.indexOf(words[0]); const a = Math.max(0, p - 60); let s = esc(txt.slice(a, a + 170)); words.forEach(w => { s = s.replace(new RegExp(`(${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'), '<mark>$1</mark>'); }); return (a ? '…' : '') + s + '…'; };
  out.innerHTML = res.length ? `<p class="muted">${res.length} résultat(s)</p>` + res.map(({x}) => `<a class="res" href="${x.url}"><div class="k">${x.k} ${x.lock ? '🔒' : ''}</div><b>${esc(x.t)}</b><div style="font-size:14px">${snip(x.txt)}</div></a>`).join('') : `${fee('Hmm, je ne trouve rien... Essaie un autre mot, ou regarde dans le Bestiaire !')}`;
}
PAGES.bestiaire = (id) => {
  setWorldColor(null);
  const cats = [...new Set(GLOSS.map(g => g.cat))];
  return `<h1>🐉 Le Bestiaire des termes</h1>${fee('Chaque mot bizarre de l\'informatique est une créature à apprivoiser. Une fois que tu connais son nom, elle ne fait plus peur !')}
  <div>${cats.map(c => `<a class="chip" href="#bestiaire/cat-${encodeURIComponent(c)}">${c}</a>`).join('')}</div>
  ${cats.map(c => `<h2 id="cat-${encodeURIComponent(c)}" style="scroll-margin-top:70px">${c}</h2>${GLOSS.filter(g => g.cat === c).sort((a, b) => a.mot.localeCompare(b.mot)).map(g => `<div class="gitem" id="g-${g.id}"><div>${spriteSVG(g.ico || 'parchemin', 36)}</div><div><h3>${g.mot}</h3>${g.en ? `<div class="en2">🇬🇧 ${g.en}</div>` : ''}<div>${g.def}</div>${g.voir ? `<small><a href="#seance/${g.voir}">➜ Voir la séance</a></small>` : ''}</div></div>`).join('')}`).join('')}`;
};
PAGES['pense-betes'] = () => {
  setWorldColor(null);
  return `<h1>📜 Pense-bêtes</h1><p class="noprint">Garde ces fiches près de toi. <button class="btn small" onclick="window.print()">🖨️ Imprimer</button></p>
  ${CHEATS.map(c => `<div class="card"><h2>${c.titre}</h2><div class="tw"><table class="t kbd-tbl"><tr><th>Touche ou action</th><th>Effet</th></tr>${c.rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table></div></div>`).join('')}`;
};
PAGES.profil = () => {
  setWorldColor(null);
  const L = level();
  return `<h1>🎒 Mon profil</h1>
  <div class="card"><div class="row">${spriteSVG('heros', 64)}<div style="flex:1"><h2 style="margin:0">${nm(S.pseudo)}</h2><div>${L.ico} <b>${L.name}</b> · ${S.xp} XP ${L.next ? `· encore ${L.next - S.xp} XP pour le niveau suivant` : ''}</div><div class="prog"><i style="width:${L.pct}%"></i></div></div></div>
    <p>🧚 Ta fée : <b>${nm(S.fee)}</b> · 🎮 Ton jeu : <b>${nm(S.jeu)}</b></p><button class="btn small ghost" id="rename">✏️ Changer les noms</button></div>
  <div class="card"><h2>🔮 Mes runes (${Object.keys(S.badges).length}/${BADGES.length})</h2><div class="badges">${BADGES.map(([id, ico, name, desc]) => `<div class="badge ${S.badges[id] ? '' : 'off'}"><div style="font-size:32px">${ico}</div><b>${name}</b>${desc}</div>`).join('')}</div></div>
  <div class="card"><h2>💡 Mon carnet d'idées</h2><p class="muted">Note ici tes idées de monstres, de niveaux, d'objets ou d'histoire. Elles sont sauvegardées avec ta progression.</p>
    <div class="row"><select id="icat" class="inp" style="width:auto"><option>👾 Monstre</option><option>🗺️ Niveau</option><option>🗡️ Objet</option><option>📖 Histoire</option><option>🎵 Musique</option><option>✨ Autre</option></select><input id="itxt" class="inp" style="flex:1;min-width:180px" placeholder="Mon idée..."><button class="btn" id="iadd">Ajouter</button></div>
    <div id="ilist">${S.idees.map((x, i) => `<div class="res" style="display:flex;gap:8px"><span>${nm(x.c)}</span><span style="flex:1">${nm(x.t)}</span><button class="btn small ghost" data-idel="${i}">✕</button></div>`).join('') || '<p class="muted">Ton carnet est vide pour l\'instant.</p>'}</div></div>
  <div class="card"><h2>🔄 Transférer ma progression (PC ↔ téléphone)</h2>
    <p>La progression est enregistrée dans <b>chaque appareil séparément</b>. Pour la copier d'un appareil à l'autre :</p>
    ${ol(['Sur l\'appareil où tu as le plus avancé, touche <b>Exporter</b> : un fichier <code>progression-quete.json</code> est téléchargé.', 'Envoie ce fichier sur l\'autre appareil (câble USB, e-mail, clé USB...).', 'Sur l\'autre appareil, ouvre le guide et touche <b>Importer</b>, puis choisis le fichier.'])}
    <div class="row"><button class="btn blue" id="exp">⬇️ Exporter</button><label class="btn ghost">⬆️ Importer<input type="file" id="imp" accept=".json,application/json" hidden></label><button class="btn ghost" id="codeTx">🔤 Par code texte</button></div></div>
  <div class="card"><h2>⚙️ Réglages</h2>
    <label class="row"><input type="checkbox" id="snd" ${S.settings.sound ? 'checked' : ''}> Sons 8-bit</label>
    <label class="row">Volume <input type="range" id="vol" min="0" max="1" step="0.1" value="${S.settings.vol}"></label>
    <label class="row"><input type="checkbox" id="nuit" ${S.settings.theme === 'nuit' ? 'checked' : ''}> Mode nuit</label>
    <p><a href="#parent">🔐 Espace parent</a></p></div>`;
};
PAGES.parent = () => {
  setWorldColor(null);
  if (!parentMode) { setTimeout(() => askCode(() => route()), 30); return `<h1>🔐 Espace parent</h1><p>Entre le code parental pour accéder à cet espace.</p><button class="btn" onclick="askCode(()=>route())">Saisir le code</button>`; }
  const used = Object.keys(S.hints).length;
  return `<h1>🔐 Espace parent</h1><div class="row"><button class="btn small ghost" id="plock">🔒 Verrouiller</button></div>
  <div class="card"><h2>📊 Progression de ${nm(S.pseudo)}</h2>
   <p>${S.xp} XP · niveau <b>${level().name}</b> · ${Object.keys(S.done).length}/${allSessions().length} séances · ${Object.keys(S.chests).length} coffres · ${used} indice(s) utilisé(s) · commencé le ${new Date(S.stats.start).toLocaleDateString('fr-FR')}</p>
   ${tbl(['Monde', 'Séances', 'Boss', 'Indices'], WORLDS.map(w => [w.nom, `${worldProgress(w).d}/${w.seances.length}`, w.quiz ? (S.quiz[w.id] ? '⭐ vaincu' : '—') : '·', w.seances.filter(s => S.hints[s.id]).length]))}
   <h3>Jours d'activité</h3><p>${Object.entries(S.stats.days).map(([d, n]) => `<span class="tag">${nm(d)} : ${n}</span>`).join(' ') || '<span class="muted">Aucune séance terminée pour l\'instant.</span>'}</p>
   ${S.idees.length ? `<h3>Son carnet d'idées</h3>${ul(S.idees.map(x => nm(x.c) + ' ' + nm(x.t)))}` : ''}</div>
  <div class="card"><h2>⚙️ Réglages parent</h2>
   <label class="row"><input type="checkbox" id="unl" ${S.settings.unlockAll ? 'checked' : ''}> Débloquer tous les mondes pour l'enfant</label>
   <label class="row"><input type="checkbox" id="pse" ${S.settings.pause ? 'checked' : ''}> Rappel de pause par la fée toutes les <input type="number" id="pmin" min="10" max="120" value="${S.settings.pauseMin}" style="width:70px" class="inp"> minutes</label>
   <div class="row"><input type="password" id="newc" class="inp" style="max-width:200px" placeholder="Nouveau code"><button class="btn small" id="setc">Changer le code</button></div>
   <p class="muted">Le code par défaut est 1234. Pense à le changer !</p>
   <button class="btn small red" id="reset">🗑️ Remettre la progression à zéro</button></div>
  ${PARENT_HTML}`;
};
/* ---------- Routeur ---------- */
function route() {
  const h = location.hash.slice(1) || 'accueil';
  const [page, arg, sub] = h.split('/');
  const fn = PAGES[page] || PAGES.accueil;
  $('main').innerHTML = tok(fn(arg));
  $$('#nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + (['seance', 'monde', 'quiz'].includes(page) ? 'accueil' : page)));
  const target = page === 'bestiaire' && arg ? (arg.startsWith('cat-') ? document.getElementById(arg) : $('#g-' + arg)) : (sub ? $('#' + sub) : null);
  if (target) setTimeout(() => target.scrollIntoView({behavior: 'smooth', block: 'start'}), 60); else window.scrollTo(0, 0);
  if (page === 'index') { const q = $('#q'); q.oninput = () => doSearch(q.value); if (sessionStorage.getItem('lastq') && !arg) { q.value = sessionStorage.getItem('lastq'); doSearch(q.value); } }
  bindPage(page); runDemos(); fitMocks();
}
function bindPage(page) {
  if (page === 'profil') {
    $('#rename').onclick = onboarding;
    $('#iadd').onclick = () => { const t = $('#itxt').value.trim(); if (!t) return; S.idees.push({c: $('#icat').value, t, d: Date.now()}); addXP(5, 'idée notée'); route(); };
    $$('[data-idel]').forEach(b => b.onclick = () => { S.idees.splice(+b.dataset.idel, 1); save(); route(); });
    $('#exp').onclick = exportProg;
    $('#imp').onchange = e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => importProg(r.result); r.readAsText(f); };
    $('#codeTx').onclick = codeTransfer;
    $('#snd').onchange = e => { S.settings.sound = e.target.checked; save(); updTop(); };
    $('#vol').oninput = e => { S.settings.vol = +e.target.value; save(); sfx('click'); };
    $('#nuit').onchange = e => { S.settings.theme = e.target.checked ? 'nuit' : 'jour'; save(); updTop(); };
  }
  if (page === 'parent' && parentMode) {
    $('#plock').onclick = () => { parentMode = false; sessionStorage.removeItem('parent-ok'); location.hash = '#accueil'; };
    $('#unl').onchange = e => { S.settings.unlockAll = e.target.checked; save(); };
    $('#pse').onchange = e => { S.settings.pause = e.target.checked; save(); armPause(); };
    $('#pmin').onchange = e => { S.settings.pauseMin = Math.max(10, +e.target.value || 60); save(); armPause(); };
    $('#setc').onclick = () => { const v = $('#newc').value.trim(); if (v.length < 4) return toast('Au moins 4 caractères'); S.parentHash = hash(v); save(); toast('Code changé ✔'); $('#newc').value = ''; };
    $('#reset').onclick = () => modal(`<h2>Tout effacer ?</h2><p>XP, badges, coffres, carnet d'idées... tout sera remis à zéro sur cet appareil. Pense à exporter avant si besoin.</p><div class="row"><button class="btn red" id="rst2">Oui, tout effacer</button><button class="btn ghost" data-close>Annuler</button></div>`) || ($('#rst2').onclick = () => { const h = S.parentHash; S = DEF_STATE(); S.parentHash = h; save(); closeModal(); location.hash = '#accueil'; onboarding(); });
  }
  if (page === 'quiz') bindQuiz();
}
function bindQuiz() {
  const w = WORLDS.find(x => x.id == location.hash.split('/')[1]); let good = 0, answered = 0; const n = w.quiz.length;
  $$('.q').forEach(card => {
    const q = w.quiz[+card.dataset.q];
    $$('button', card).forEach(b => b.onclick = () => {
      if (card.dataset.done) return; card.dataset.done = 1; answered++;
      const ok = +b.dataset.a === q.ok;
      $$('button', card)[q.ok].classList.add('good'); if (!ok) b.classList.add('badc');
      $('.expl', card).style.display = 'block';
      if (ok) { good++; sfx('hit'); const r = b.getBoundingClientRect(); sparkle(r.right - 30, r.top, '💥'); } else sfx('bad');
      $('#hp').style.width = ((n - good) / n * 100) + '%'; $('#hptxt').textContent = `PV : ${n - good}/${n}`;
      if (answered === n) {
        const win = good >= Math.ceil(n * .7);
        if (win) {
          const first = !S.quiz[w.id]; S.quiz[w.id] = Date.now(); if (first) addXP(XP.boss, 'boss vaincu'); else save(); sfx('win');
          const nx = WORLDS.find(x => x.id === w.id + 1);
          $('#qres').innerHTML = tok(`<div class="card center" style="background:#fff8d8;color:#1d1530"><div style="font-size:64px">🏆</div><h2 class="pix">VICTOIRE ! ${good}/${n}</h2>${fee(w.bossWin || 'Le boss est vaincu ! La route vers le monde suivant est ouverte.')}${nx ? `<a class="btn blue" href="#monde/${nx.id}">Entrer dans : ${nx.nom} ▶</a>` : ''}</div>`);
        } else {
          $('#qres').innerHTML = tok(`<div class="card center"><div style="font-size:54px">💫</div><h2 class="pix">Le boss résiste... ${good}/${n}</h2>${fee('Pas grave ! Même les plus grands héros perdent parfois. Relis les explications ci-dessus, puis retente ta chance.')}<button class="btn" onclick="route()">🔁 Recommencer le combat</button></div>`);
        }
        $('#qres').scrollIntoView({behavior: 'smooth'});
      }
    });
  });
}
function fitMocks() {
  $$('main .mock .scroll').forEach(sc => {
    const inner = sc.firstElementChild; if (!inner) return; inner.style.zoom = '';
    const need = inner.scrollWidth, have = sc.clientWidth;
    if (need > have + 4) inner.style.zoom = Math.max(.42, have / need).toFixed(3);
  });
}
window.addEventListener('resize', () => { clearTimeout(window._fm); window._fm = setTimeout(fitMocks, 200); });
/* ---------- Export / import ---------- */
function exportProg() {
  const blob = new Blob([JSON.stringify({app: 'quete-createurs', v: 1, date: new Date().toISOString(), data: S}, null, 1)], {type: 'application/json'});
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'progression-quete.json'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  toast('⬇️ Progression exportée');
}
function importProg(txt) {
  try {
    const o = JSON.parse(txt); const raw = o.data || o; if (typeof raw.xp !== 'number') throw 0; const d = cleanState(raw);
    modal(`<h2>Importer cette progression ?</h2><p>${nm(d.pseudo)} · ${d.xp} XP · ${Object.keys(d.done).length} séances. Elle remplacera celle de cet appareil.</p><div class="row"><button class="btn blue" id="imok">Importer</button><button class="btn ghost" data-close>Annuler</button></div>`);
    $('#imok').onclick = () => { S = d; save(); closeModal(); updTop(); toast('✔ Progression importée'); route(); };
  } catch (e) { sfx('bad'); toast('❌ Fichier non reconnu'); }
}
function codeTransfer() {
  const code = btoa(unescape(encodeURIComponent(JSON.stringify(S))));
  modal(`<h2>🔤 Transfert par code</h2><p>Copie ce code et colle-le dans le guide sur l'autre appareil (par exemple en te l'envoyant par message).</p><textarea id="ctx" rows="4" readonly></textarea><div class="row" style="margin:8px 0"><button class="btn small" id="ccp">📋 Copier mon code</button></div><h3>Coller un code reçu</h3><textarea id="cin" rows="3" placeholder="Colle le code ici"></textarea><div class="row" style="margin-top:8px"><button class="btn blue" id="cgo">Importer ce code</button><button class="btn ghost" data-close>Fermer</button></div>`);
  $('#ctx').value = code;
  $('#ccp').onclick = () => copyText(code);
  $('#cgo').onclick = () => { try { importProg(decodeURIComponent(escape(atob($('#cin').value.trim())))); } catch (e) { toast('❌ Code invalide'); } };
}
function copyText(t) {
  const fb = () => { const ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove(); };
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).catch(fb); else fb();
  toast('📋 Copié !'); sfx('click');
}
/* ---------- Premier lancement ---------- */
function onboarding() {
  modal(`<div class="center">${spriteSVG('fee', 72)}</div>${fee('Bonjour, voyageur ! Je suis une fée de lumière et je serai ta guide tout au long de la grande quête des créateurs de jeux. Ensemble, nous allons dessiner des héros et programmer un vrai jeu d\'aventure ! Mais d\'abord... dis-moi qui tu es.')}
   <label><b>Ton pseudo de héros</b><input type="text" id="o1" maxlength="20" value="${nm(S.pseudo)}" placeholder="Ex. : PixelKnight"></label>
   <label><b>Le nom de ta fée</b><input type="text" id="o2" maxlength="20" value="${nm(S.fee || 'Lumi')}"></label>
   <label><b>Le nom de ton futur jeu</b> <small class="muted">(tu pourras le changer plus tard)</small><input type="text" id="o3" maxlength="40" value="${nm(S.jeu)}" placeholder="Ex. : Le Mystère du Rubis perdu"></label>
   <p class="center" style="margin-top:14px"><button class="btn green big" id="ogo">⚔️ Commencer l'aventure</button></p>`);
  $('#ogo').onclick = () => {
    const p = $('#o1').value.trim(); if (!p) { $('#o1').focus(); sfx('bad'); return; }
    S.pseudo = p; S.fee = $('#o2').value.trim() || 'Lumi'; S.jeu = $('#o3').value.trim() || 'L\'Aventure de ' + p; save(); closeModal(); sfx('win'); route(); updTop();
  };
}
/* ---------- Rappel de pause ---------- */
let pauseT = null;
function armPause() { clearTimeout(pauseT); if (!S.settings.pause) return; pauseT = setTimeout(() => { sfx('chest'); modal(`${fee(`Ça fait ${S.settings.pauseMin} minutes que tu travailles, bravo ! C'est le moment idéal pour une pause : bois un verre d'eau, étire-toi, regarde au loin par la fenêtre. Tes yeux te diront merci !`)}<p class="center"><button class="btn green" data-close>D'accord !</button></p>`); armPause(); }, S.settings.pauseMin * 60000); }
/* ---------- Événements globaux ---------- */
document.addEventListener('click', e => {
  const t = e.target;
  const go = t.closest('[data-go]'); if (go) { location.hash = go.dataset.go; sfx('page'); return; }
  if (t.closest('[data-close]')) { closeModal(); return; }
  if (t.id === 'modal') { closeModal(); return; }
  const en = t.closest('.en'); if (en) { en.classList.toggle('fr'); if (en.classList.contains('fr')) { S.stats.tr++; sfx('tr'); checkBadges(); save(); } return; }
  const gl = t.closest('.gl'); if (gl) {
    e.preventDefault(); const g = GLOSS.find(x => x.id === gl.dataset.g); if (!g) return;
    const p = $('#pop'); p.innerHTML = tok(`<h4>${spriteSVG(g.ico || 'parchemin', 24)} ${g.mot}</h4>${g.en ? `<div class="muted" style="font-size:13px">🇬🇧 ${g.en}</div>` : ''}<div>${g.def}</div><a href="#bestiaire/${g.id}">Ouvrir le Bestiaire ➜</a>`);
    p.style.display = 'block'; const r = gl.getBoundingClientRect(); const pw = Math.min(320, innerWidth - 20);
    p.style.left = Math.max(10, Math.min(r.left, innerWidth - pw - 10)) + 'px'; p.style.top = (r.bottom + 6 + 220 > innerHeight ? Math.max(10, r.top - 230) : r.bottom + 6) + 'px';
    S.stats.gl++; checkBadges(); save(); sfx('page'); return;
  }
  if (!t.closest('#pop')) $('#pop').style.display = 'none';
  const cp = t.closest('[data-copy]'); if (cp) { copyText(cp.parentElement.querySelector('code').innerText); cp.textContent = '✔ Copié'; setTimeout(() => cp.textContent = '📋 Copier', 1500); return; }
  const zm = t.closest('[data-zoom]'); if (zm) { const m = zm.closest('.mock').cloneNode(true); m.querySelector('[data-zoom]').remove(); m.querySelectorAll('.scroll > *').forEach(x => x.style.zoom = ''); modal(`<div>${m.outerHTML}</div><p class="center"><button class="btn" data-close>Fermer</button></p>`, true); return; }
  const fold = t.closest('[data-fold]'); if (fold) { const b = fold.nextElementSibling; b.classList.toggle('hidden'); sfx('click'); return; }
  const ch = t.closest('[data-chest]'); if (ch) {
    const id = ch.dataset.chest; const s = allSessions().find(x => x.id === id); S.chests[id] = Date.now(); sfx('chest');
    const r = ch.getBoundingClientRect(); for (let i = 0; i < 5; i++) setTimeout(() => sparkle(r.left + Math.random() * 40, r.top, ['✨', '💎', '⭐'][i % 3]), i * 90);
    ch.parentElement.outerHTML = tok(`<div class="chest-open">${spriteSVG('coffre', 32)} <b>Coffre secret ouvert : ${s.coffre.t}</b><br>${s.coffre.h}</div>`);
    addXP(XP.coffre, 'coffre secret'); return;
  }
  const hb = t.closest('[data-hint]'); if (hb) {
    const id = hb.dataset.hint;
    if (S.hints[id]) { $('#hint').classList.toggle('hidden'); return; }
    modal(`${fee(`Tu es sûr·e ? Un vrai héros essaie d'abord tout seul ! Boire la potion d'indice va te coûter <b>${-XP.indice} XP</b>. Tu peux aussi relire les étapes ou chercher dans le Grimoire.`)}<div class="row"><button class="btn" id="hok">Oui, je bois la potion</button><button class="btn green" data-close>Non, je réessaie !</button></div>`);
    $('#hok').onclick = () => { S.hints[id] = Date.now(); closeModal(); sfx('hint'); addXP(XP.indice, 'indice utilisé'); $('#hint').classList.remove('hidden'); hb.textContent = '🧪 Revoir l\'indice'; };
    return;
  }
  const sb = t.closest('[data-sol]'); if (sb) {
    const show = () => { const s = allSessions().find(x => x.id === sb.dataset.sol); const el = $('#sol'); el.innerHTML = tok(`<div class="info"><b>🔐 Solution (vue parent).</b> ${s.defi.solution}</div>`); el.classList.remove('hidden'); };
    parentMode ? show() : askCode(show); return;
  }
  const fin = t.closest('[data-finish]'); if (fin && !fin.disabled) {
    const id = fin.dataset.finish; S.done[id] = Date.now(); const d = new Date().toISOString().slice(0, 10); S.stats.days[d] = (S.stats.days[d] || 0) + 1;
    sfx('win'); const r = fin.getBoundingClientRect(); for (let i = 0; i < 8; i++) setTimeout(() => sparkle(r.left + Math.random() * r.width, r.top, ['⭐', '✨', '🎉'][i % 3]), i * 80);
    addXP(XP.seance, 'séance terminée'); setTimeout(route, 1200); return;
  }
  const duo = t.closest('[data-duo]'); if (duo && !duo.disabled) { S.done['duo' + duo.dataset.duo] = Date.now(); addXP(XP.duo, 'défi à deux'); route(); return; }
  const tg = t.closest('[data-tag]'); if (tg) { const cur = location.hash.includes('tag=' + tg.dataset.tag); location.hash = cur ? '#index' : '#index/tag=' + tg.dataset.tag; return; }
});
document.addEventListener('change', e => {
  const c = e.target.closest('[data-step]'); if (!c) return;
  const key = c.dataset.step; const sec = c.closest('.step');
  if (c.checked) { S.steps[key] = Date.now(); sfx('ok'); addXP(XP.step, 'étape'); sec.classList.add('done'); c.parentElement.lastChild.textContent = ' Étape réussie !'; const nx = sec.nextElementSibling; if (nx && nx.classList.contains('step')) setTimeout(() => nx.scrollIntoView({behavior: 'smooth', block: 'start'}), 400); }
  else { delete S.steps[key]; S.xp = Math.max(0, S.xp - XP.step); sec.classList.remove('done'); save(); updTop(); }
  const id = key.split(':')[0]; const s = allSessions().find(x => x.id === id); const fin = $('[data-finish]');
  if (fin) { const all = s.etapes.every((_, k) => S.steps[`${id}:${k}`]); fin.disabled = !all; const p = fin.nextElementSibling; if (p && p.tagName === 'P') p.style.display = all ? 'none' : ''; }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
window.addEventListener('hashchange', () => { const q = $('#q'); if (q) sessionStorage.setItem('lastq', q.value); route(); });
function init() {
  $('#bsound').onclick = () => { S.settings.sound = !S.settings.sound; save(); updTop(); sfx('click'); };
  $('#btheme').onclick = () => { S.settings.theme = S.settings.theme === 'nuit' ? 'jour' : 'nuit'; save(); updTop(); };
  $('#bsearch').onclick = () => { location.hash = '#index'; setTimeout(() => $('#q') && $('#q').focus(), 80); };
  updTop(); route(); armPause();
  if (!S.pseudo) onboarding();
}
document.addEventListener('DOMContentLoaded', init);
