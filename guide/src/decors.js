/* ===== Décors en pixel art : dessinés pixel par pixel, puis agrandis par le navigateur ===== */
// Hasard toujours identique pour une même case : le décor ne change pas d'une visite à l'autre.
const hasard = (x, y, s = 0) => {
  let n = Math.imul(x + 374761 * s, 374761393) + Math.imul(y, 668265263);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
};
// Le même hasard, adouci entre les cases : il donne des collines et des côtes.
const vague = (x, y, s) => {
  const X = Math.floor(x), Y = Math.floor(y), f = t => t * t * (3 - 2 * t), a = f(x - X), b = f(y - Y);
  const mix = (p, q, t) => p + (q - p) * t;
  return mix(mix(hasard(X, Y, s), hasard(X + 1, Y, s), a), mix(hasard(X, Y + 1, s), hasard(X + 1, Y + 1, s), a), b);
};
// Seuils du tramage (dithering), la technique de la séance 4-1.
const TRAME = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
const rvb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const gris = c => {
  const [r, v, b] = rvb(c), l = (r * .3 + v * .55 + b * .15) * .62 + 26;
  return '#' + [l * .95, l * .93, l * 1.12].map(n => Math.round(Math.min(255, n)).toString(16).padStart(2, '0')).join('');
};
function toile(w, h) {
  const couleurs = [], rang = new Map(), px = new Uint8Array(w * h);
  const num = c => { if (!rang.has(c)) { rang.set(c, couleurs.length); couleurs.push(c); } return rang.get(c); };
  num('#000000');
  const o = {
    w, h,
    lire: (x, y) => couleurs[px[y * w + x]],
    p(x, y, c) { x = Math.floor(x); y = Math.floor(y); if (x >= 0 && y >= 0 && x < w && y < h) px[y * w + x] = num(c); },
    r(x, y, l, H, c) { for (let j = 0; j < H; j++) for (let i = 0; i < l; i++) o.p(x + i, y + j, c); },
    tri(x, y, H, a, b) { for (let j = 0; j < H; j++) for (let i = -j; i <= j; i++) o.p(x + i, y + j, i < j * .25 ? a : b); },
    disque(cx, cy, r, c) { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + r * .6) o.p(cx + x, cy + y, c); },
    ciel(cs, y1) {
      for (let y = 0; y < y1; y++) {
        const t = y / y1 * (cs.length - 1), i = Math.floor(t);
        for (let x = 0; x < w; x++) o.p(x, y, cs[Math.min(cs.length - 1, i + (t - i > (TRAME[y & 3][x & 3] + .5) / 16 ? 1 : 0))]);
      }
    },
    etoiles(n, bas, cs) { for (let i = 0; i < n; i++) o.p(hasard(i, 1) * w, hasard(i, 2) * bas, cs[i % cs.length]); },
    nuage(x, y, l, a, b) { o.r(x, y, l, 2, a); o.r(x + 3, y - 1, l >> 1, 1, a); o.r(x + 2, y + 2, l - 5, 1, b); },
    relief(base, amp, s, pas, [bord, clair, fond]) {
      for (let x = 0; x < w; x++) {
        const y0 = Math.round(base - amp * vague(x / pas, 0, s) - amp * .35 * vague(x / pas * 3, 5, s));
        for (let y = y0; y < h; y++) o.p(x, y, y === y0 ? bord : y - y0 < 4 && hasard(x, y, 3) > .5 ? clair : fond);
      }
    },
    sprite(nom, x, y) { SPRITES[nom].forEach((rang, j) => [...rang].forEach((c, i) => { if (PAL[c]) o.p(x + i, y + j, PAL[c]); })); },
    griser(test) { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (test(x, y)) o.p(x, y, gris(o.lire(x, y))); },
    // Image BMP à 256 couleurs, écrite dans l'adresse : rien n'est chargé (GUI-001).
    url() {
      const ligne = (w + 3) & ~3, debut = 54 + 1024, b = new Uint8Array(debut + ligne * h), v = new DataView(b.buffer);
      b[0] = 66; b[1] = 77; v.setUint32(2, b.length, true); v.setUint32(10, debut, true); v.setUint32(14, 40, true);
      v.setInt32(18, w, true); v.setInt32(22, h, true); v.setUint16(26, 1, true); v.setUint16(28, 8, true); v.setUint32(34, ligne * h, true);
      couleurs.forEach((c, i) => { const [r, g, bl] = rvb(c); b.set([bl, g, r], 54 + i * 4); });
      for (let y = 0; y < h; y++) b.set(px.subarray(y * w, y * w + w), debut + (h - 1 - y) * ligne);
      let s = '';
      for (const n of b) s += String.fromCharCode(n);
      return `data:image/bmp;base64,${btoa(s)}`;
    }
  };
  return o;
}
/* ---------- Un paysage par monde (240 × 64) ---------- */
const citadelle = (o, x, y, c, oeil) => {
  o.r(x, y + 8, 14, 40, c); o.r(x - 3, y + 4, 4, 44, c); o.r(x + 13, y + 4, 4, 44, c); o.r(x + 5, y, 4, 12, c); o.r(x + 6, y + 4, 2, 2, oeil);
};
const premierPlan = (o, [bord, clair, fond, herbe, fleur]) => {
  for (let x = 0; x < o.w; x++) {
    const y0 = Math.round(59 - 5 * vague(x / 22, 1, 40) - (x > 148 && x < 172 ? 3 : 0));
    for (let y = y0; y < o.h; y++) o.p(x, y, y === y0 ? bord : hasard(x, y, 9) > .86 ? clair : fond);
    if (herbe && hasard(x, 3) > .6) o.r(x, y0 - (hasard(x, 4) > .85 ? 2 : 1), 1, 2, herbe);
    if (fleur && hasard(x, 6) > .965) o.p(x, y0 - 2, fleur);
  }
};
const PAYSAGES = {
  1(o) {
    o.ciel(['#1b1440', '#33206a', '#6a2f86', '#b8437f', '#f0705c', '#ffb050', '#ffe08a'], 42);
    o.etoiles(46, 20, ['#ffffff', '#b9a8f0', '#b9a8f0']);
    o.disque(150, 38, 11, '#ffd76a'); o.disque(150, 38, 8, '#fff3b8');
    [[96, 17, 26], [186, 22, 30], [60, 27, 18]].forEach(([x, y, l]) => o.nuage(x, y, l, '#d9628a', '#ff9a72'));
    o.relief(41, 16, 7, 30, ['#e0688a', '#8a3d80', '#6a3078']);
    citadelle(o, 208, 5, '#3a1d5c', '#ff5a5a');
    o.relief(45, 12, 12, 26, ['#c8607a', '#4a2c70', '#3b2566']);
    o.relief(52, 10, 21, 34, ['#8ec25a', '#3f7a52', '#2c5a4c']);
    [[112, 43], [124, 45], [135, 42]].forEach(([x, y]) => {
      o.r(x, y, 8, 6, '#5a3a58'); for (let k = 0; k < 4; k++) o.r(x - 1 + k, y - k - 1, 10 - 2 * k, 1, k === 3 ? '#e87a5a' : '#8f3550');
      o.r(x + 2, y + 2, 2, 2, '#ffd84a'); o.r(x + 5, y + 2, 1, 4, '#2a1a3a');
    });
    [[176, 26], [187, 20], [198, 23]].forEach(([x, y]) => {
      o.r(x, y, 6, 34, '#4c4570'); o.r(x, y, 1, 34, '#ffb07a'); o.r(x + 1, y, 1, 34, '#8a6f94'); o.r(x - 1, y - 2, 8, 2, '#6d6290'); o.r(x - 1, y - 2, 8, 1, '#ffc48a');
      for (let k = 0; k < 7; k++) o.p(x + 2 + hasard(k, x) * 4, y + 3 + hasard(x, k) * 26, '#332e54');
    });
    o.r(186, 15, 20, 3, '#6d6290'); o.r(186, 15, 20, 1, '#ffc48a');
    premierPlan(o, ['#4f8f4e', '#2c5a4c', '#18333a', '#7fc25a', '#ff86c8']);
    o.sprite('heros_dos', 152, 38);
  },
  2(o) {
    o.ciel(['#4a1f5c', '#8a2f5e', '#d2553f', '#f58a3c', '#ffc05a', '#ffe6a0'], 44);
    o.disque(196, 20, 13, '#ffd76a'); o.disque(196, 20, 10, '#fff6cc');
    [[84, 13, 24], [150, 9, 20], [36, 22, 16]].forEach(([x, y, l]) => o.nuage(x, y, l, '#f07a4a', '#ffb060'));
    o.relief(43, 6, 31, 40, ['#f0a050', '#c8683c', '#b85a3c']);
    o.tri(142, 15, 36, '#e8964a', '#8f3f3c'); o.tri(178, 30, 22, '#d8843f', '#7a3440'); o.tri(112, 34, 16, '#d8843f', '#7a3440');
    for (let j = 6; j < 36; j += 5) for (let i = -j + 1; i < j; i += 7) o.r(142 + i + (j % 2) * 3, 15 + j, 4, 1, i < j * .25 ? '#c8743c' : '#70303a');
    o.relief(55, 7, 33, 46, ['#ffd27a', '#e0964a', '#c8783c']);
    // le sphinx
    o.r(204, 44, 28, 9, '#a85a3c'); o.r(204, 43, 28, 1, '#ffc46a'); o.r(199, 33, 11, 14, '#b8683f'); o.r(197, 36, 2, 11, '#8f4638'); o.r(210, 36, 2, 11, '#8f4638'); o.r(199, 32, 11, 1, '#ffd27a'); o.r(194, 50, 14, 4, '#b8683f'); o.r(201, 38, 2, 1, '#2a1030'); o.r(206, 38, 2, 1, '#2a1030'); o.r(203, 43, 4, 1, '#5a2434');
    // un palmier
    o.r(82, 40, 2, 16, '#4a2434'); [[-7, 2], [-5, -1], [2, -1], [4, 2]].forEach(([i, j]) => o.r(82 + i, 39 + j, 6, 2, '#2f5a44')); o.r(80, 37, 6, 3, '#4f8a4e');
    premierPlan(o, ['#e09a50', '#8a3f40', '#5a2440', '', '']);
    o.sprite('heros_profil', 152, 38);
  },
  3(o) {
    o.ciel(['#0a2a34', '#0f4a48', '#1f7a5c', '#5ab070', '#d0e88a'], 50);
    for (let k = 0; k < 4; k++) for (let y = 0; y < 50; y++) for (let x = 0; x < 9; x++) if (TRAME[y & 3][(x + y) & 3] > 10) o.p(100 + k * 38 + x - (y >> 1), y, '#d8f0a0');
    o.relief(38, 14, 51, 14, ['#3f9a6a', '#1f6a50', '#175a48']);
    // le temple
    [[132, 24, 56, 30], [140, 16, 40, 8], [148, 9, 24, 7]].forEach(([x, y, l, h]) => {
      o.r(x, y, l, h, '#5f7358'); o.r(x, y, l, 1, '#c0d890'); o.r(x, y, 1, h, '#93ab74'); o.r(x + l - 4, y, 4, h, '#3f5444');
      for (let k = 0; k < l * h / 40; k++) o.r(x + 3 + hasard(k, x) * (l - 10), y + 2 + hasard(x, k) * (h - 4), 3, 1, '#48604c');
    });
    o.r(154, 36, 12, 18, '#0c1a20'); o.r(152, 34, 16, 2, '#93ab74'); o.r(147, 28, 3, 2, '#ffd84a'); o.r(170, 28, 3, 2, '#ffd84a');
    for (let k = 0; k < 9; k++) o.r(134 + k * 6, 24, 1, 5 + hasard(k, 8) * 14, '#3f9a4a');
    // les grands arbres
    [[94, 0], [214, 4], [234, 1], [58, 6], [18, 3]].forEach(([x, y], n) => {
      o.r(x, y, 6, 60, '#1f2a34'); o.r(x, y, 1, 60, '#4f6a50');
      for (let k = 0; k < 9; k++) o.disque(x - 10 + hasard(k, n) * 26, y + hasard(n, k) * 12, 5, k % 3 ? '#0f4038' : '#1c6248');
      for (let k = 0; k < 14; k++) o.p(x - 12 + hasard(k, n, 2) * 30, y + hasard(n, k, 2) * 14, '#5cc070');
      o.r(x + 9, y + 10, 1, 16 + n * 4, '#1c6248');
    });
    premierPlan(o, ['#3f9a5a', '#1c5a48', '#0c2a30', '#5cc070', '#ff8a5a']);
    o.sprite('heros_profil', 118, 43);
  },
  4(o) {
    o.ciel(['#0a0824', '#160f40', '#2a1560', '#5a1f86', '#b02f90'], 58);
    o.etoiles(50, 26, ['#ffffff', '#8f8ae0', '#62e6ff']);
    o.disque(206, 14, 8, '#ffd0f0'); o.disque(203, 12, 7, '#fff0fa');
    for (let k = 0; k < 30; k++) { const x = k * 8 - 2, H = 14 + Math.floor(hasard(k, 4) * 20); o.r(x, 60 - H, 8, H, '#2c1660'); for (let j = 0; j < H; j += 3) if (hasard(k, j) > .55) o.p(x + 2 + hasard(j, k) * 4, 60 - H + j + 1, '#8a4fd0'); }
    for (let k = 0; k < 13; k++) {
      const x = 2 + k * 19, H = 20 + Math.floor(hasard(k, 14) * 26), neon = k % 2 ? '#62e6ff' : '#ff5ec8';
      o.r(x, 62 - H, 13, H, '#120b30'); o.r(x, 62 - H, 1, H, '#4a2f9a'); o.r(x, 62 - H, 13, 1, neon);
      for (let j = 3; j < H; j += 3) for (let i = 2; i < 11; i += 3) if (hasard(x + i, j) > .5) o.r(x + i, 62 - H + j, 2, 1, hasard(j, x + i) > .7 ? neon : '#ffd98a');
      if (k % 3 === 1) { o.r(x + 6, 55 - H, 1, 7, '#4a2f9a'); o.p(x + 6, 54 - H, '#ff3d5a'); }
    }
    o.r(134, 30, 8, 16, '#ff5ec8'); o.r(135, 31, 6, 14, '#2a0f40'); o.r(137, 33, 2, 10, '#ffd0f0');
    o.r(0, 57, 240, 7, '#0d0822'); o.r(0, 57, 240, 1, '#ff5ec8'); for (let x = 0; x < 240; x++) if (hasard(x, 61) > .55) o.p(x, 59 + hasard(x, 5) * 5, x % 3 ? '#5a1f86' : '#2f6fb0');
    o.sprite('robot', 188, 42); o.sprite('heros_profil', 152, 41);
  },
  5(o) {
    o.ciel(['#0c1a44', '#17306e', '#2f5aa0', '#6a9ad0', '#c0e0f4'], 60);
    o.etoiles(40, 24, ['#ffffff', '#a0c0f0']);
    for (let x = 0; x < 240; x++) { const y = 8 + vague(x / 26, 2, 61) * 14, l = 5 + vague(x / 9, 3, 62) * 8; for (let j = 0; j < l; j++) if (TRAME[j & 3][x & 3] < 13 - j) o.p(x, y + j, j < 3 ? '#8affd0' : x % 60 > 30 ? '#4fd0b0' : '#7a8af0'); }
    const mont = (x, y, H, a, b) => { o.tri(x, y, H, a, b); for (let j = 0; j < H * .36; j++) for (let i = -j; i <= j; i++) if (j < H * .26 || hasard(x + i, 7) > .45) o.p(x + i, y + j, i < j * .25 ? '#ffffff' : '#bcd6f2'); };
    mont(60, 24, 40, '#7fa6d6', '#4a6cac'); mont(214, 18, 46, '#7fa6d6', '#4a6cac'); mont(118, 20, 44, '#8fb4e0', '#5478b8'); mont(172, 9, 56, '#a4c6ea', '#5c80c0');
    o.relief(56, 8, 63, 30, ['#ffffff', '#c8e0f6', '#a8c8ea']);
    [[98, 50], [106, 53], [136, 51], [206, 51], [220, 53], [40, 52]].forEach(([x, y]) => { for (let k = 0; k < 3; k++) { o.tri(x, y - 12 + k * 3, 4, '#2f5a70', '#1f4058'); o.r(x, y - 12 + k * 3, 1, 1, '#ffffff'); o.r(x - 2, y - 10 + k * 3, 2, 1, '#e8f4ff'); } o.r(x, y, 1, 2, '#2a2440'); });
    [[186, 53, '#b07aff', '#e0c8ff'], [191, 50, '#8a5cff', '#d0b8ff'], [196, 54, '#b07aff', '#e0c8ff']].forEach(([x, y, a, b]) => { o.r(x, y - 7, 3, 9, a); o.p(x + 1, y - 8, a); o.r(x, y - 7, 1, 7, b); });
    premierPlan(o, ['#ffffff', '#b0cdee', '#7fa4d4', '', '']);
    for (let k = 0; k < 70; k++) o.p(hasard(k, 71) * 240, hasard(k, 72) * 64, '#ffffff');
    o.sprite('heros_dos', 152, 38);
  },
  6(o) {
    o.ciel(['#0d0a2a', '#1a1248', '#33207a', '#5a35a8', '#8a5cd0'], 54);
    o.etoiles(80, 44, ['#ffffff', '#ffd84a', '#b9a8f0', '#b9a8f0']);
    o.disque(98, 17, 9, '#efe6ff'); o.disque(102, 15, 8, '#1a1248');
    o.relief(52, 9, 81, 24, ['#6a48b8', '#33227a', '#2a1c66']);
    // la tour
    o.r(170, 14, 22, 44, '#4a3a8a'); o.r(170, 14, 2, 44, '#9a80e0'); o.r(187, 14, 5, 44, '#33276a');
    for (let j = 18; j < 56; j += 5) for (let i = 0; i < 3; i++) o.r(173 + i * 5 + (j % 2) * 2, j, 3, 1, '#3c2f78');
    o.r(166, 11, 30, 4, '#6a50b0'); o.r(166, 11, 30, 1, '#b8a0f0'); o.tri(181, 0, 11, '#a07af0', '#5a3ab0'); o.r(166, 32, 30, 2, '#6a50b0');
    [[176, 19], [184, 24], [176, 38], [184, 44]].forEach(([x, y]) => { o.r(x, y, 3, 5, '#ffd84a'); o.r(x, y, 3, 1, '#fff3b8'); });
    // rochers et fioles qui flottent
    [[138, 26, 14], [214, 18, 16], [120, 40, 10], [222, 38, 11], [62, 34, 10]].forEach(([x, y, l], n) => {
      for (let j = 0; j < l / 2; j++) o.r(x + j, y + j, l - 2 * j, 1, j ? '#3c2f78' : '#8a70d8');
      const c = ['#4fd65a', '#ff4d5e', '#7fe8ff', '#ff86c8', '#ffd84a'][n]; o.r(x + 3, y - 4, 4, 4, c); o.r(x + 4, y - 6, 2, 2, '#c9c9d8'); o.p(x + 3, y - 4, '#ffffff');
    });
    premierPlan(o, ['#7a5cd0', '#33227a', '#150e38', '#5a3ab0', '#7fe8ff']);
    o.sprite('heros_dos', 152, 38);
  },
  7(o) {
    o.ciel(['#12040e', '#2a0818', '#560f22', '#96202c', '#e04a30', '#ff9a4a'], 56);
    o.disque(152, 22, 19, '#7a1626'); o.disque(152, 22, 16, '#ffb84a'); o.disque(152, 22, 14, '#fff0b0'); o.disque(152, 22, 13, '#0c040c');
    for (let k = 0; k < 24; k++) { const a = k / 24 * Math.PI * 2, d = 18 + hasard(k, 5) * 5; o.p(152 + Math.cos(a) * d, 22 + Math.sin(a) * d, '#ffcf5a'); }
    [[84, 12, 26], [186, 9, 30], [40, 20, 20], [200, 27, 24]].forEach(([x, y, l]) => o.nuage(x, y, l, '#2a0818', '#7a1626'));
    o.relief(50, 16, 91, 12, ['#7a1c2c', '#2c0a1a', '#200814']);
    const mur = (x, y, l) => { o.r(x, y, l, 64 - y, '#16060f'); o.r(x, y, 1, 64 - y, '#c03a34'); for (let i = 0; i < l; i += 4) o.r(x + i, y - 2, 2, 2, '#16060f'); };
    mur(130, 40, 46); mur(124, 28, 10); mur(172, 28, 10); mur(146, 20, 14); mur(110, 38, 8); mur(188, 38, 8);
    [[127, 33], [175, 33], [113, 43], [191, 43], [151, 26]].forEach(([x, y]) => { o.r(x, y, 3, 4, '#ff5a3c'); o.r(x + 1, y + 1, 1, 3, '#ffd84a'); });
    o.r(148, 46, 10, 12, '#ff8a3c'); o.r(150, 44, 6, 14, '#ffc05a');
    premierPlan(o, ['#a02c2c', '#3a0e1c', '#12040c', '', '#ff8a3c']);
    for (let k = 0; k < 34; k++) o.p(hasard(k, 75) * 240, 20 + hasard(k, 76) * 40, k % 2 ? '#ff8a3c' : '#ffcf5a');
    o.sprite('heros_dos', 204, 43);
  },
  8(o) {
    o.ciel(['#2a1a5a', '#7a2f86', '#e0567a', '#ff9a5a', '#ffe08a'], 42);
    o.disque(120, 40, 12, '#fff0b0'); [[86, 14, 26], [186, 18, 30], [40, 24, 18]].forEach(([x, y, l]) => o.nuage(x, y, l, '#ff7a8a', '#ffc08a'));
    for (let y = 42; y < 64; y++) for (let x = 0; x < 240; x++) o.p(x, y, vague(x / 7, y / 1.4, 95) > .66 ? '#ffb070' : TRAME[y & 3][x & 3] < (y - 42) * .9 ? '#1f3f8a' : '#3f5cae');
    for (let x = 118; x < 232; x++) { const y0 = Math.round(62 - 12 * Math.sin((x - 118) / 114 * Math.PI)); for (let y = y0; y < 64; y++) o.p(x, y, y === y0 ? '#fff0b0' : hasard(x, y) > .85 ? '#c8985a' : '#ecc47a'); }
    o.r(146, 22, 3, 32, '#5a3040'); o.r(204, 28, 3, 26, '#5a3040');
    [[147, 21], [205, 27]].forEach(([x, y]) => { [[-12, 2, 9], [-9, -2, 9], [1, -2, 10], [5, 2, 9]].forEach(([i, j, l]) => { o.r(x + i, y + j, l, 2, '#2f8a58'); o.r(x + i, y + j, l, 1, '#7fd07a'); }); o.r(x - 2, y - 1, 5, 4, '#2f8a58'); });
    o.sprite('manette', 182, 38); o.sprite('heros', 162, 36);
  }
};
const paysage = id => { const o = toile(240, 64); PAYSAGES[id](o); return o; };
// Chaque image n'est calculée qu'une fois : les pages sont redessinées à chaque clic.
const IMAGES = {};
const image = (cle, dessiner) => { if (!IMAGES[cle]) IMAGES[cle] = dessiner().url(); return IMAGES[cle]; };
const decor = id => image(`monde${id}`, () => paysage(id));
/* ---------- La carte : une île où chaque région a son terrain (160 × 296) ---------- */
const TERRAINS = {1: ['#5cb85a', '#4aa04e', '#8fdc6c'], 2: ['#e8b45a', '#d09a44', '#ffd886'], 3: ['#1f7f52', '#176644', '#35a566'], 4: ['#3b2170', '#2d1858', '#5a34a0'],
  5: ['#dcecfa', '#b4cfee', '#ffffff'], 6: ['#5a3fa8', '#48318c', '#7c5cd0'], 7: ['#3a1428', '#2a0d1e', '#5e1f36'], 8: ['#e8cf86', '#d0b468', '#fff0b0']};
// P donne la place des mondes, verrous la liste des mondes fermés : l'Éclipse a pris leurs couleurs.
function dessinerCarte(P, verrous) {
  const k = 2.5, W = 160, H = 296, o = toile(W, H), ids = [1, 2, 3, 4, 5, 6, 7];
  const terre = (x, y) => {
    const X = x * k, Y = y * k, n = vague(x / 9, y / 9, 2) - .5, n2 = vague(x / 3, y / 3, 4) - .5;
    if (34 - Math.hypot(X - 350, (Y - 704) * 1.5) + n2 * 10 > 0) return 8;
    const bord = Math.min(X - 34, 366 - X, (Y - 62) * 1.3, 716 - Y) + n * 46 + n2 * 12;
    return bord > 0 && Math.hypot(X - 350, (Y - 704) * 1.4) > 62 ? 1 : 0;
  };
  const region = (x, y) => {
    const dx = (vague(x / 7, y / 7, 11) - .5) * 60, dy = (vague(x / 7, y / 7, 12) - .5) * 60;
    const loin = i => Math.hypot((x * k + dx - P[i][0]) * .62, y * k + dy - P[i][1]);
    return ids.reduce((a, b) => loin(b) < loin(a) ? b : a);
  };
  const zone = Array.from({length: H}, (_, y) => Array.from({length: W}, (_, x) => { const t = terre(x, y); return t === 1 ? region(x, y) : t; }));
  const en = (x, y) => zone[y]?.[x] || 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const m = en(x, y);
    if (m) {
      const [moyen, sombre, clair] = TERRAINS[m], n = vague(x / 5, y / 4, 6) + (TRAME[y & 3][x & 3] / 16 - .5) * .28;
      o.p(x, y, !en(x, y - 1) || !en(x - 1, y) || n > .68 ? clair : n < .34 ? sombre : moyen);
    } else if (en(x, y - 1) || en(x, y - 2) || en(x, y - 3)) o.p(x, y, en(x, y - 1) ? '#6b4a58' : '#45304a');
    else {
      let cote = 9;
      for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) if (en(x + i, y + j)) cote = Math.min(cote, Math.hypot(i, j));
      o.p(x, y, cote < 1.6 ? '#d8f6ff' : cote < 4.4 ? '#3f8fd8' : vague(x / 6, y / 2, 8) > .72 && y % 3 === 0 ? '#2f6cc0' : '#1f4a9c');
    }
  }
  const arbre = (x, y, a, b) => { o.r(x, y, 1, 2, '#3a2430'); o.r(x - 2, y - 2, 5, 2, a); o.r(x - 1, y - 4, 3, 2, a); o.p(x - 1, y - 4, b); o.p(x - 2, y - 2, b); o.p(x - 1, y - 3, b); };
  const mont = (x, y, h, a, b, c) => { for (let j = 0; j < h; j++) for (let i = -j; i <= j; i++) o.p(x + i, y - h + j, j < h * .4 ? (i < 0 ? '#ffffff' : c) : i < -j * .1 ? a : b); };
  const relief = {
    1(x, y, z) { if (z > .62) arbre(x, y, '#2f8a48', '#6fd06a'); else if (z < .1) { o.p(x, y, '#ff86c8'); o.p(x + 2, y + 1, '#ffd84a'); } },
    2(x, y, z) { if (z > .72) mont(x, y, 5, '#ffdf98', '#b27a34', '#e0ac58'); else if (z < .16) { o.r(x, y - 4, 1, 5, '#3f8a4a'); o.r(x - 2, y - 3, 1, 2, '#3f8a4a'); o.p(x - 1, y - 2, '#3f8a4a'); } },
    3(x, y, z) { if (z > .22) arbre(x, y, z > .6 ? '#0f5a3a' : '#2a9a58', '#5cd080'); },
    4(x, y, z) { if (z > .3) { const h = 4 + Math.floor(z * 9); o.r(x, y - h, 4, h, '#17103a'); o.r(x, y - h, 1, h, '#6a48c0'); for (let j = 1; j < h; j += 2) o.p(x + 1 + (j >> 1) % 2, y - h + j, z > .65 ? '#ff5ec8' : '#62e6ff'); } },
    5(x, y, z) { if (z > .42) mont(x, y, 5 + Math.floor(z * 5), '#a9c4e8', '#6d8cc0', '#dcecfa'); },
    6(x, y, z) { if (z > .7) { o.r(x, y - 6, 3, 6, '#2a1f5a'); o.p(x + 1, y - 4, '#ffd84a'); o.p(x + 1, y - 8, '#b07aff'); o.r(x, y - 7, 3, 1, '#b07aff'); } else if (z < .2) { o.p(x, y - 1, '#7fe8ff'); o.r(x, y, 1, 2, '#4fb0e0'); } },
    7(x, y, z) { if (z > .6) { o.r(x, y - 4, 1, 5, '#120610'); o.p(x - 1, y - 3, '#120610'); o.p(x + 1, y - 4, '#120610'); } else if (z < .2) { o.r(x, y, 3, 1, '#ff5a3c'); o.p(x + 1, y - 1, '#ffb040'); } }
  };
  // Pas de relief sous les médaillons ni sous les noms.
  const libre = (x, y) => ids.every(i => { const dx = Math.abs(x * k - P[i][0]), dy = y * k - P[i][1]; return !(dx < 84 && dy > 20 && dy < 74) && Math.hypot(dx, dy) > 44; });
  for (let y = 18; y < H - 8; y += 5) for (let x = 14; x < W - 12; x += 6) {
    const X = x + Math.round(hasard(x, y, 21) * 4), Y = y + Math.round(hasard(x, y, 22) * 3), m = en(X, Y);
    if (relief[m] && libre(X, Y) && en(X + 4, Y) === m && en(X - 4, Y) === m) relief[m](X, Y, hasard(x, y, 23));
  }
  const cx = 116, cy = 50;
  o.r(cx, cy - 14, 16, 14, '#140817'); o.r(cx - 3, cy - 20, 4, 20, '#140817'); o.r(cx + 15, cy - 20, 4, 20, '#140817'); o.r(cx + 5, cy - 24, 6, 12, '#140817');
  o.r(cx - 3, cy - 20, 1, 20, '#7a2c4a'); o.r(cx + 5, cy - 24, 1, 10, '#7a2c4a'); o.r(cx + 7, cy - 18, 2, 4, '#ff4d5e'); o.r(cx + 6, cy - 5, 4, 5, '#ff8a3c');
  for (let i = 1; i < 7; i++) for (let t = 0; t <= 26; t++) {
    const f = t / 26, x = P[i][0] + (P[i + 1][0] - P[i][0]) * f, y = P[i][1] + (P[i + 1][1] - P[i][1]) * f + Math.sin(f * Math.PI) * 14;
    o.r(Math.round(x / k), Math.round(y / k), 2, 2, t % 2 ? '#fff3c8' : '#2a1a3a');
  }
  if (verrous.length) o.griser((x, y) => verrous.includes(en(x, y) || region(x, y)));
  return o;
}
const carte = (P, verrous) => image(`carte${verrous.join('-')}`, () => dessinerCarte(P, verrous));
