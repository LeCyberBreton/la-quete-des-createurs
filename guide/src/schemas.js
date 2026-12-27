/* ===== Schémas des séances : vraies captures des logiciels, et dessins du jeu ou d'une idée ===== */
// Chaque schéma numérote ce qu'il faut regarder ; la séance écrit une phrase par numéro.
const repere = n => n ? `<span class="num">${n}</span>` : '';
const boite = (cls, html, n, style) => `<div class="${cls}${n ? ' rep' : ''}"${style ? ` style="${style}"` : ''}>${repere(n)}${html}</div>`;
const damier = html => `<div class="s-damier">${html}</div>`;
// Une tuile de la plaine, prise dans la planche du jeu de départ.
const ORDRE_TUILES = '.fcempbd';
function tuileSVG(lettre, x, y) {
  const i = ORDRE_TUILES.indexOf(lettre), tx = i % 4 * 16, ty = Math.floor(i / 4) * 16;
  return TUILES.map(([a, b, w, h, c]) => {
    const g = Math.max(a, tx), t = Math.max(b, ty), l = Math.min(a + w, tx + 16) - g, m = Math.min(b + h, ty + 16) - t;
    return l > 0 && m > 0 ? `<rect x="${x + g - tx}" y="${y + t - ty}" width="${l}" height="${m}" fill="${c}"/>` : '';
  }).join('');
}
const passageSVG = (x, y, etat) => PASSAGES.slice(etat * 9, etat * 9 + 9).map(([a, b, w, h, c]) => `<rect x="${x + a - etat * 16}" y="${y + b}" width="${w}" height="${h}" fill="${c}"/>`).join('');
// Un morceau de salle : des lettres pour le sol, puis des personnages en [sprite, colonne, ligne].
// Les repères sont en [colonne, ligne, largeur, hauteur], dans la même grille.
function plan(sol, persos = [], reperes = [], {gris, premier = 1} = {}) {
  const w = sol[0].length, h = sol.length;
  const dessins = sol.flatMap((r, y) => [...r].map((c, x) => tuileSVG(c, x * 16, y * 16)));
  for (const [nom, x, y] of persos) dessins.push(nom.startsWith('passage') ? passageSVG(x * 16, y * 16, +nom.at(-1)) : spriteSVG(nom, 16).replace('<svg', `<svg x="${x * 16}" y="${y * 16}"`));
  const cadres = reperes.map(([x, y, l, t], i) => `<div class="s-cadre rep" style="left:${x / w * 100}%;top:${y / h * 100}%;width:${l / w * 100}%;height:${t / h * 100}%">${repere(premier + i)}</div>`).join('');
  return `<div class="s-plan"><svg viewBox="0 0 ${w * 16} ${h * 16}" shape-rendering="crispEdges" aria-hidden="true"${gris ? ' style="filter:grayscale(1)"' : ''}>${dessins.join('')}</svg>${cadres}</div>`;
}
const ILE = ['eeeeeeeeeeeeee', 'ee...eee...eee', 'e..c......c..e', 'e..cccccccc..e', 'ee....cc..f..e', 'e.f..cccc.b.ee', 'ee.cccccccc.ee', 'eeee.......eee'];
const PLAINE = ['mmmmmmmmmmmmmm', 'm.f..m....b..m', 'm..c.m..f..ddm', 'm..ccccccccddm', 'm.b....f...ddm', 'm..eee....b..m', 'm..eee.f.....m', 'mmmmmmmmmmmmmm'];
const SCHEMAS = {
  jeu: () => `<div class="s-jeu">${plan(ILE, [['passage1', 3, 1], ['passage1', 10, 1], ['passage1', 3, 5], ['passage0', 10, 5], ['heros', 6, 4]], [], {gris: true})}<p>{FEE} : Enfin ! Regarde l'île... Toute grise !</p></div>`,
};
// Les captures viennent de guide/captures : build.py les range dans CAPTURES, avec leurs repères en pixels.
const PXO = ['pixelorama', 'seau', 'ecraser', 'couronne', 'export_monstre', 'nouveau', 'clone', 'images', 'planche', 'grille16'];
const logiciel = nom => PXO.includes(nom) || nom.startsWith('px_') ? 'Pixelorama 1.2' : 'Godot 4.8';
const capture = nom => `<div class="s-vues">${CAPTURES[nom].map(({w, h, z, src}) => {
  const cadres = z.map(([n, x, y, l, t]) => `<span class="s-cadre rep" style="left:${(x / w * 100).toFixed(2)}%;top:${(y / h * 100).toFixed(2)}%;width:${(l / w * 100).toFixed(2)}%;height:${(t / h * 100).toFixed(2)}%">${repere(n)}</span>`);
  return `<div class="s-vue" style="width:${w}px"><img src="data:image/webp;base64,${src}" width="${w}" height="${h}" alt="Capture d'écran de ${logiciel(nom)}, expliquée juste en dessous">${cadres.join('')}</div>`;
}).join('')}</div>`;
for (const nom of Object.keys(CAPTURES)) SCHEMAS[nom] = () => capture(nom);
M.schema = (nom, notes = []) => {
  const vraie = nom in CAPTURES;
  const sujet = vraie ? logiciel(nom) : nom.startsWith('idee_') ? 'L\'idée' : nom.startsWith('jeu') ? 'Ton jeu' : 'Ton dessin';
  const loupe = vraie ? '<button class="s-loupe" type="button" data-loupe>🔍 Agrandir</button>' : '';
  return `<div class="mock"><div class="cap"><span>${vraie ? '📷' : '✏️'} ${sujet} — ${vraie ? 'capture d\'écran' : 'dessin'}</span>${loupe}</div><div class="sch${vraie ? ' vraie' : ''}" data-schema="${nom}">${SCHEMAS[nom]()}</div>${legend({notes})}</div>`;
};
