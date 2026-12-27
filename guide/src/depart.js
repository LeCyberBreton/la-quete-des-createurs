/* ===== LE JEU DE DÉPART : un projet Godot qui marche déjà, fabriqué par la page ===== */
// guide/build.py range dans DEPART les fichiers de guide/depart. Les images viennent
// des sprites du guide, donc le héros redessiné dans la séance 0 est déjà dans le jeu.
const octets = t => new TextEncoder().encode(t);
const CRC = Array.from({length: 256}, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
const crc32 = b => { let c = 0xffffffff; for (const o of b) c = CRC[(c ^ o) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
const coller = morceaux => { const b = new Uint8Array(morceaux.reduce((n, m) => n + m.length, 0)); let i = 0; for (const m of morceaux) { b.set(m, i); i += m.length; } return b; };
// Des nombres rangés en octets : [valeur, nombre d'octets]. Le ZIP commence par le plus petit, le PNG par le plus grand.
const nombres = (liste, png) => new Uint8Array(liste.flatMap(([v, n]) => { const o = Array.from({length: n}, (_, i) => Math.floor(v / 256 ** i) % 256); return png ? o.reverse() : o; }));
// Une image PNG sans compression. lire(x, y) donne une couleur « #rrvvbb », ou rien si c'est transparent.
function png(w, h, lire) {
  const brut = new Uint8Array(h * (1 + w * 4));
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = lire(x, y); if (c) brut.set([...rvb(c), 255], y * (1 + w * 4) + 1 + x * 4); }
  let a = 1, b = 0; for (const o of brut) { a = (a + o) % 65521; b = (b + a) % 65521; }
  const bloc = (nom, corps) => { const c = coller([octets(nom), corps]); return coller([nombres([[corps.length, 4]], true), c, nombres([[crc32(c), 4]], true)]); };
  const donnees = coller([new Uint8Array([0x78, 1, 1]), nombres([[brut.length, 2], [65535 - brut.length, 2]]), brut, nombres([[b * 65536 + a, 4]], true)]);
  return coller([new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]), bloc('IHDR', nombres([[w, 4], [h, 4], [8, 1], [6, 1], [0, 3]], true)), bloc('IDAT', donnees), bloc('IEND', new Uint8Array())]);
}
// Une archive ZIP sans compression : {chemin: contenu}. Chaque dossier y a sa propre ligne,
// avant ses fichiers : sans elle, la fenêtre Import de Godot ne crée pas le dossier.
function zip(fichiers) {
  const corps = [], index = []; let ou = 0;
  const dossiers = [...new Set(Object.keys(fichiers).flatMap(f => f.split('/').slice(0, -1).map((_, i, d) => `${d.slice(0, i + 1).join('/')}/`)))];
  const entrees = [...dossiers.map(d => [d, '']), ...Object.entries(fichiers)];
  for (const [chemin, contenu] of entrees) {
    const nom = octets(chemin), b = typeof contenu === 'string' ? octets(contenu) : contenu;
    // Drapeau 0x800 : noms en UTF-8. 33 est le 1er janvier 1980, la plus petite date possible.
    const fiche = [[20, 2], [0x800, 2], [0, 2], [0, 2], [33, 2], [crc32(b), 4], [b.length, 4], [b.length, 4], [nom.length, 2], [0, 2]];
    const tete = nombres([[0x04034b50, 4], ...fiche]);
    corps.push(tete, nom, b); index.push(nombres([[0x02014b50, 4], [20, 2], ...fiche, [0, 2], [0, 2], [0, 2], [chemin.endsWith('/') ? 16 : 0, 4], [ou, 4]]), nom);
    ou += tete.length + nom.length + b.length;
  }
  const fin = coller(index), n = entrees.length;
  return coller([...corps, fin, nombres([[0x06054b50, 4], [0, 2], [0, 2], [n, 2], [n, 2], [fin.length, 4], [ou, 4], [0, 2]])]);
}
// Les 8 tuiles de la plaine, en rectangles [x, y, largeur, hauteur, couleur].
const TUILES = [
  [0, 0, 64, 32, '#5cc85a'], [3, 4, 1, 2, '#3a9a3a'], [11, 9, 1, 2, '#3a9a3a'], [20, 4, 2, 2, '#ff86c8'], [26, 10, 2, 2, '#ffd84a'],
  [32, 0, 16, 16, '#d8b878'], [36, 5, 2, 1, '#b89858'], [48, 0, 16, 16, '#3d9bff'], [51, 5, 4, 1, '#9fd8ff'],
  [0, 16, 16, 16, '#8a8aa0'], [0, 23, 16, 1, '#5a5a70'], [7, 16, 1, 7, '#5a5a70'], [3, 24, 1, 8, '#5a5a70'],
  [20, 17, 8, 15, '#c9c2b0'], [18, 17, 12, 3, '#a8a090'], [34, 18, 12, 11, '#24903a'], [37, 20, 3, 2, '#4fd65a'],
  [48, 16, 16, 16, '#b4ad9c'], [48, 23, 16, 1, '#8a8478'], [55, 16, 1, 16, '#8a8478']
];
// Le passage : fermé, ouvert, puis salle finie. Une arche de pierre autour d'une couleur.
const PASSAGES = [['#2c305a', '#474d82'], ['#7240d0', '#b07aff'], ['#e0a020', '#ffd84a']].flatMap(([fonce, clair], i) => {
  const x = i * 16;
  return [[x + 2, 1, 12, 15, '#1d1530'], [x + 1, 3, 14, 13, '#1d1530'], [x + 3, 2, 10, 14, '#8a8aa0'], [x + 2, 4, 12, 12, '#8a8aa0'], [x + 3, 2, 10, 1, '#c9c9d8'],
    [x + 5, 5, 6, 11, fonce], [x + 6, 4, 4, 12, fonce], [x + 7, 6, 2, 8, clair], [x + 6, 8, 4, 3, clair]];
});
const rects = (w, h, liste) => { const t = toile(w, h); for (const q of liste) t.r(...q); return png(w, h, (x, y) => { const c = t.lire(x, y); return c === '#000000' ? '' : c; }); };
const depuisBase64 = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
// Une planche : des sprites de 16 pixels rangés sur n colonnes, comme dans Pixelorama.
const planche = (images, n) => png(n * 16, Math.ceil(images.length / n) * 16, (x, y) => PAL[images[Math.floor(y / 16) * n + Math.floor(x / 16)]?.[y % 16][x % 16]]);
// Le slime qui s'écrase : tout descend d'un pixel, sauf la dernière ligne.
const ecraser = rows => { const bas = rows.findLastIndex(r => /[^.]/.test(r)); return rows.map((r, i) => i === 0 ? '.'.repeat(16) : i < bas ? rows[i - 1] : r); };
function fichiersDepart({jeu, pseudo, fee, dessin}) {
  // Un dessin de la séance 0 sert pour les trois directions.
  const vues = dessin ? [1, 1, 1].map(() => rangsDessin(dessin)) : [SPRITES.heros, SPRITES.heros_dos, SPRITES.heros_profil];
  // Ces noms sont écrits entre guillemets dans le jeu : rien ne doit pouvoir les fermer.
  const net = t => t.replace(/[\\"\p{Cc}]/gu, '');
  const noms = {NOM_DU_JEU: net(jeu), NOM_DU_HEROS: net(pseudo), NOM_DE_LA_FEE: net(fee)};
  return {
    ...Object.fromEntries(Object.entries(DEPART).map(([f, c]) => [f, c.replace(/NOM_D(?:U_JEU|U_HEROS|E_LA_FEE)/g, m => noms[m])])),
    'art/heros_marche.png': planche(vues.flatMap(v => [leverPied(v, 0), leverPied(v, 8)]), 2),
    'art/slime.png': planche([SPRITES.slime, ecraser(SPRITES.slime)], 2),
    'art/rubis.png': planche([1, 2, 3, 4].map(i => SPRITES[`rubis_eclat${i}`]), 4),
    'art/passage.png': rects(48, 16, PASSAGES),
    'art/tuiles_plaine.png': rects(64, 32, TUILES),
    'art/police.woff2': depuisBase64(DEPART_POLICE)
  };
}
const boutonDepart = () => '<p class="center"><button type="button" class="btn green big" data-depart>⬇️ Prendre mon jeu de départ</button></p>';
