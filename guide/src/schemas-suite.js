/* ===== Schémas des mondes 2 à 7 ===== */
// Une suite de cartes reliées par des flèches : [texte, repère, couleur].
const chaine = (liste, fleche = '➜') => `<div class="s-chaine">${liste.map(([t, n, c = '#3c4352']) => boite('s-carte', t, n, `background:${c}`)).join(`<b>${fleche}</b>`)}</div>`;
// Un coin de l'écran du jeu, avec ce qui s'affiche par-dessus.
const ecran = (html, sol = PLAINE, persos = [['heros', 6, 3]]) => `<div class="s-jeu">${plan(sol, persos)}<div class="s-dessus">${html}</div></div>`;
const coeurs = n => [0, 1, 2].map(i => `<span style="opacity:${i < n ? 1 : .2}">${spriteSVG('coeur', 22)}</span>`).join('');
// Les petites cases numérotées des couches de collision.
const GLACE = reflet => `<rect width="16" height="16" fill="#8fc8f0"/><path fill="#5aa8e6" d="M0 12h12V0h4v16H0z"/><path fill="#c8e0f4" d="M0 0h16v1H0z"/>${reflet ? '<path fill="#fff" d="M2 4h1v1H2zM3 3h1v1H3zM4 2h1v1H4z"/>' : ''}`;
const glace = reflet => `<svg viewBox="0 0 16 16" width="96" shape-rendering="crispEdges" aria-hidden="true">${GLACE(reflet)}</svg>`;
// Une salle de givre : le plan habituel, repeint en neige, avec ses blocs, ses plaques et sa glace.
const carteJeu = (sol, persos, reperes, {blocs = [], plaques = [], glaces = [], rochers = []}) => {
  const poses = (liste, dessin) => liste.map(([x, y]) => `<g transform="translate(${x * 16} ${y * 16})">${dessin}</g>`).join('');
  const neige = sol.flatMap((r, y) => [...r].map((c, x) => `<rect x="${x * 16}" y="${y * 16}" width="16" height="16" fill="${c === 'm' ? '#2a4a7a' : (x + y) % 2 ? '#eef8ff' : '#e2f0fb'}"/>`)).join('');
  const objets = neige + glaces.map(([x, y, l, h]) => `<rect x="${x * 16}" y="${y * 16}" width="${l * 16}" height="${h * 16}" fill="#8fc8f0"/>`).join('')
    + poses(plaques, '<path fill="#5a6a90" d="M2 2h12v12H2z"/><path fill="#8a9ac0" d="M4 4h8v8H4z"/>') + poses(blocs, GLACE(true)) + poses(rochers, '<path fill="#4a5a7a" d="M2 5h3V2h7v2h2v10H2z"/><path fill="#6a7a9a" d="M5 4h5v3H5z"/>');
  return plan(sol, persos, reperes).replace(/(<svg[^>]*>)(<rect[^>]*>)*/, `$1${objets}`);
};
// Les petits dessins et les fenêtres du monde 6.
const LARME = taille => `<svg viewBox="0 0 16 16" width="${taille}" shape-rendering="crispEdges" aria-hidden="true"><path fill="#1a2a4a" d="M7 1h2v2h1v2h1v2h1v2h1v4h-1v1h-2v1H6v-1H4v-1H3V9h1V7h1V5h1V3h1z"/><path fill="#8fc8f0" d="M7 3h2v2h1v2h1v2h1v3h-1v1H9v1H7v-1H5v-1H4V9h1V7h1V5h1z"/><path fill="#fff" d="M6 8h1v3H6zM7 6h1v2H7z"/></svg>`;
const PIERRE = taille => `<svg viewBox="0 0 16 16" width="${taille}" shape-rendering="crispEdges" aria-hidden="true"><path fill="#3a2414" d="M5 3h6v1h2v2h1v6h-1v1H3v-1H2V7h1V5h2z"/><path fill="#9a6a3c" d="M5 5h6v1h1v5h-1v1H4v-1H3V8h1V6h1z"/><path fill="#c08a54" d="M6 7h3v1H6z"/><path fill="#5aa84a" d="M5 3h6v1h2v2h-2V5H8v1H5z"/></svg>`;
const fen = html => `<div class="s-fen">${html}</div>`;
const sac = objets => `<div class="s-grille">${Array.from({length: 12}, (_, i) => { const [html = '', nombre = '', n = 0] = objets[i] || []; return boite('s-case', `${html}<i>${nombre}</i>`, n); }).join('')}</div>`;
// L'arène du monde 7 et les pistes d'une animation : [nom, [[instant en %, repère]], repère de la ligne].
const ARENE = ['mmmmmmmmmmmmm', 'mrrrrrrrrrrrm', 'mrrrrrrrrrrrm', 'mrrrrrrrrrrrm', 'mrrrrrrrrrrrm', 'mrrrrrrrrrrrm', 'mmmmmmmmmmmmm'];
const VERT = '#24703a', ORANGE = '#a8561b', BLEU = '#2d5f9e', VIOLET = '#6a45a8', ROUGE = '#a12c3e';

Object.assign(SCHEMAS, {
  /* Monde 2 */
  idee_ecrans: () => `<div class="s-quatre">${boite('', plan(PLAINE, [['heros', 3, 3]]), 1)}${boite('s-vide', '', 2)}${boite('s-vide', '', 3)}${boite('s-vide', '', 4)}</div>`,
  idee_oubli: () => chaine([['Salle 1<br><b>Rubis : 3</b>', 1, VERT], ['Salle 2<br><b>Rubis : 0</b>', 2, ROUGE]], '🚪➜'),
  idee_sonnette: () => chaine([[`${spriteSVG('rubis', 32)}<br>Le rubis`, 1, ORANGE], ['📖 Global<br>rubis += 1', 2, VIOLET], ['🖥️ Le HUD<br>Rubis : 4', 3, BLEU]], '📶➜'),
  jeu_coeurs: () => ecran(`${boite('s-ligne-hud', coeurs(3), 1)}${boite('s-ligne-hud', 'Rubis : 4', 2)}`),
  idee_potion: () => chaine([[`${coeurs(2)}<br>2 vies`, 1], [`${coeurs(3)}<br>3 vies`, 2], [`${coeurs(3)}<br>toujours 3`, 3]], '🧪➜'),
  jeu_recul: () => plan(PLAINE, [['slime', 5, 3], ['heros', 8, 3]], [[5, 3, 1, 1], [6, 3, 2, 1], [8, 3, 1, 1]]),
  /* Monde 3 */
  px_centre: () => damier(`<div class="s-centre">${boite('s-marge', '', 1)}${boite('', spriteSVG('heros', 96), 2)}</div>`),
  idee_etats: () => chaine([['LIBRE', 1, VERT], ['ATTAQUE', 2, ORANGE]], '⇄'),
  jeu_flash: () => chaine([[spriteSVG('slime', 56), 1], [`<span class="s-blanc">${spriteSVG('slime', 56)}</span>`, 2], [spriteSVG('slime', 56), 3]]),
  idee_moule: () => chaine([['📄<br>le moule', 1, VIOLET], [`${spriteSVG('rubis', 28)}<br>un rubis`, 2, ORANGE], ['🏝️<br>la salle', 3, VERT]]),
  idee_hasard: () => `<div class="s-part">${boite('', `${spriteSVG('rubis', 28)} 50 %`, 1, `flex:50;background:${VERT}`)}${boite('', '🧪', 2, `flex:15;background:${VIOLET}`)}${boite('', 'rien 35 %', 3, 'flex:35;background:#3c4352')}</div>`,
  jeu_dialogue: () => ecran(`${boite('s-bulle', boite('', 'Bonjour, voyageur !', 2), 1)}`, PLAINE, [['heros', 6, 3], ['masque', 8, 3]]),
  idee_sac: () => `<div class="s-barre s-sac">${[['"cle"', '2', 1], ['"potion"', '1'], ['"plume"', '5']].map(([a, b, n]) => `<div>${boite('s-btn', a, n)} ➜ ${boite('s-btn', b, n && 2)}</div>`).join('')}</div>`,
  jeu_cles: () => ecran(`<div class="s-ligne-hud">${coeurs(3)}</div><div class="s-ligne-hud">${boite('s-inline', spriteSVG('cle', 22), 1)} ${boite('s-inline', 'x 1', 2)}</div>`),
  idee_guerrier: () => chaine([['GARDE', 1, '#4b5261'], ['POURSUITE', 2, BLEU], ['PREPARE', 3, ROUGE], ['CHARGE', 4, ORANGE], ['FATIGUE', 5, VERT]]),
  px_neon: () => `<div class="s-chaine s-nuit">${['#ff5ec8', '#ffc4ec'].map((c, i) => boite('', `<svg viewBox="0 0 16 10" width="144" shape-rendering="crispEdges" aria-hidden="true">${i ? `<path fill="${c}" d="M0 2h8V0h3v1h1v1h1v1h1v1h1v2h-1v1h-1v1h-1v1h-1v1H8V8H0z"/>` : ''}<path fill="#ff5ec8" d="M1 3h8V1h1v1h1v1h1v1h1v2h-1v1h-1v1h-1v1H9V7H1z"/></svg>`, i + 1)).join('<b>➜</b>')}</div>`,
  jeu_boutons: () => `<div class="s-chaine">${[['#5a2aa0', '#62e6ff'], ['#8a5cd0', '#fff'], ['#2c1554', '#62e6ff']].map(([f, b], i) => boite('s-faux', 'Jouer', i + 1, `background:${f};border-color:${b}`)).join('')}</div>`,
  jeu_titre: () => `<div class="s-jeu s-titre-jeu">${boite('s-nom', '{JEU}', 1)}${boite('s-pile', ['Jouer', 'Continuer', 'Quitter'].map(b => `<div class="s-faux">${b}</div>`).join(''), 2)}</div>`,
  jeu_pause: () => `<div class="s-jeu">${plan(PLAINE, [['heros', 6, 3], ['slime', 9, 4]])}${boite('s-voile', '', 1)}<div class="s-centre-ecran">${boite('s-pile', `<b>PAUSE</b>${['Reprendre', 'Titre'].map(b => `<div class="s-faux">${b}</div>`).join('')}`, 2)}</div></div>`,
  idee_json: () => chaine([['📖 Global<br>rubis = 42', 1, VIOLET], ['<code>{"rubis": 42}</code>', 2, '#3c4352'], ['💾<br>sauvegarde.json', 3, BLEU]]),
  jeu_options: () => `<div class="s-jeu s-titre-jeu"><div class="s-pile">${boite('s-option', 'Musique <i style="--v:70%"></i>', 1)}${boite('s-option', 'Effets <i style="--v:40%"></i>', 2)}${boite('s-option', 'Plein écran <b>⬤</b>', 3)}<div class="s-faux">Retour</div></div></div>`,
  idee_couches: () => `<div class="s-pile">${[['4 · tirs', 4, ROUGE, '➖'], ['3 · ennemis', 3, ORANGE, spriteSVG('robot', 24)], ['2 · joueur', 2, BLEU, spriteSVG('heros', 24)], ['1 · monde', 1, '#4b5261', spriteSVG('coffre', 24)]].map(([t, n, c, i]) => boite('s-etage', `<b>${t}</b>${i}`, n, `background:${c}`)).join('')}</div>`,
  px_reflet: () => `<div class="s-chaine">${boite('', glace(false), 1)}<b>➜</b>${boite('', glace(true), 2)}</div>`,
  jeu_rayon: () => carteJeu(['mmmmmmmm', 'm......m', 'mmmmmmmm'], [['heros', 5, 1]], [[6, 1, 1, 1], [7, 1, 1, 1]], {blocs: [[6, 1]]}),
  idee_compter: () => chaine([['0', 1, '#4b5261'], ['1<br>🧊', 2, VERT], ['2<br>🧊🧑', 3, VERT], ['1<br>🧊', 4, VERT]]),
  jeu_enigme: () => carteJeu(['mmmmmmmmmm', 'm.....m..m', 'm.....m..m', 'm........m', 'm.....m..m', 'mmmmmmmmmm'], [['heros', 1, 3]], [[2, 1, 1, 4], [4, 1, 1, 4], [6, 3, 1, 1]], {blocs: [[2, 1], [2, 4], [6, 3]], plaques: [[4, 1], [4, 4]]}),
  jeu_lac: () => carteJeu(['mmmmmmmmmm', 'm........m', 'm........m', 'm........m', 'm........m', 'mmmmmmmmmm'], [['heros', 1, 4], ['passage1', 8, 1]], [[1, 4, 1, 1], [6, 4, 1, 1], [8, 1, 1, 1]], {glaces: [[2, 1, 6, 4]], rochers: [[6, 4], [7, 2], [3, 2]]}),
  idee_jus: () => `<div class="s-chaine">${boite('s-carte', `${spriteSVG('epee', 32)} ${spriteSVG('slime', 48)}`, 1, 'background:#3c4352')}<b>➜</b>${boite('s-carte s-secoue', `💥 ${spriteSVG('epee', 32)} <span class="s-blanc">${spriteSVG('slime', 48)}</span> ✨`, 2, `background:${ORANGE}`)}</div>`,
  idee_donjon: () => chaine([['🧊<br>Blocs', 1, BLEU], ['🔘<br>Plaques', 2, BLEU], ['⛸️<br>Lac', 3, BLEU], ['🔦<br>Grotte', 4, '#1a2040'], ['🔒<br>Boss', 5, ROUGE]]),
  /* Monde 6 */
  idee_icone: () => `<div class="s-chaine">${boite('s-ombre', spriteSVG('cle', 80), 1)}${boite('s-ombre', '<svg viewBox="0 0 16 16" width="80" shape-rendering="crispEdges" aria-hidden="true"><path d="M5 4h6v1h2v6h-1v2H5v-1H3V6h2z"/></svg>', 2)}</div>`,
  px_ingredients: () => `<div class="s-chaine">${boite('', damier(LARME(110)), 1)}${boite('', damier(PIERRE(110)), 2)}</div>`,
  idee_rarete: () => `<div class="s-chaine">${['#c9c9d8', '#3d9bff', '#ffd84a'].map((c, i) => boite('s-case', spriteSVG('epee', 52), i + 1, `width:76px;height:76px;border:4px solid ${c}`)).join('')}</div>`,
  jeu_sac: () => ecran(fen(`${sac([[LARME(26), '3', 1], ['', '', 2]])}<div>Choisis un objet.</div>`)),
  jeu_flottant: () => ecran(`<div class="s-envol">${boite('', '+1 Larme de givre', 1)}</div>`, PLAINE, [['heros', 6, 3]]).replace('class="s-jeu"', 'class="s-jeu s-repere-heros"').replace('<div class="s-dessus">', `${boite('s-heros', '', 2)}<div class="s-dessus">`),
  idee_recette: () => `<div class="s-chaine">${boite('s-carte', `${LARME(34)} × 2 &nbsp;<b>+</b>&nbsp; ${PIERRE(34)} × 1`, 1, 'background:#3c4352')}<b>➜</b>${boite('s-carte', spriteSVG('epee', 48), 2, `background:${VIOLET}`)}</div>`,
  jeu_forge: () => ecran(fen(`${boite('s-faux', `${spriteSVG('epee', 20)} Épée ← 2 Larme, 1 Pierre`, 1)}${boite('s-faux s-eteint', '🛡️ Armure ← 3 Pierre, 1 Herbe', 2)}<div class="s-faux">Fermer</div>`)),
  idee_equipement: () => `<div class="s-chaine">${boite('s-case', spriteSVG('epee', 40), 1, 'width:62px;height:62px')}${boite('s-case', '🛡️', 2, 'width:62px;height:62px')}${boite('s-case', '📿', 3, 'width:62px;height:62px')}<b>➜</b>${spriteSVG('heros', 80)}</div>`,
  jeu_equiper: () => ecran(fen(`${sac([[LARME(26), '3'], [spriteSVG('epee', 26), '', 1]])}<div>Épée de givre<br>Une lame très froide.</div>${boite('s-faux', 'Équiper', 2)}`)),
  idee_modulo: () => chaine([['0<br>🔥', 1, ROUGE], ['1<br>❄️', 2, BLEU], ['2<br>⚡', 3, ORANGE], ['0<br>🔥', 0, ROUGE]]),
  idee_fusion: () => `<div class="s-chaine">${boite('s-carte', '🔥', 1, `background:${ROUGE};font-size:30px`)}<b>+</b>${boite('s-carte', '❄️', 2, `background:${BLEU};font-size:30px`)}<b>➜</b>${boite('s-carte', '💨', 3, `background:${VIOLET};font-size:30px`)}</div>`,
  jeu_cercle: () => ecran('', PLAINE, [['heros', 4, 3]]).replace('<div class="s-dessus">', `${boite('s-runes', '<svg viewBox="-16 -16 32 32" aria-hidden="true"><g fill="none" stroke="#c89aff" stroke-width="1.4"><circle r="14"/><circle r="10"/><path d="M0-10 8.7 5h-17.4zM0 10-8.7-5h17.4z"/></g></svg>', 1)}<div class="s-dessus">`),
  jeu_fusion: () => ecran(fen(`<div class="s-barre">${boite('s-faux', 'Flamme ⌄', 1)}${boite('s-faux', 'Givre ⌄', 2)}</div><div class="s-faux">Fusionner</div>${boite('', '✨ Tu as créé : Vapeur !', 3)}`)),
  /* Monde 7 */
  px_humeurs: () => `<div class="s-chaine">${boite('', damier(spriteSVG('crane', 72)), 1)}${boite('', damier(`<span class="s-attaque">${spriteSVG('crane', 72)}</span>`), 2)}${boite('', damier(`<span class="s-fatigue">${spriteSVG('crane', 72)}</span>`), 3)}</div>`,
  jeu_charge: () => plan(ARENE, [['crane', 3, 3], ['heros', 9, 3]], [[3, 3, 1, 1], [4, 3, 5, 1]]),
  idee_film: () => chaine([['🚪<br>CLAC !', 1, '#3c4352'], ['🎥<br>➜', 2, BLEU], [spriteSVG('crane', 36), 3, VIOLET], ['💬 ⚔️', 4, ROUGE]]),
  jeu_etoile: () => `<div class="s-jeu s-titre-etoile">${boite('', spriteSVG('etoile', 48), 1)}<div class="s-nom">Le nom du jeu</div><div class="s-faux">Jouer</div></div>`,
});
