/* ===== Schémas des mondes 2 à 7 ===== */
// Une suite de cartes reliées par des flèches : [texte, repère, couleur].
const chaine = (liste, fleche = '➜') => `<div class="s-chaine">${liste.map(([t, n, c = '#3c4352']) => boite('s-carte', t, n, `background:${c}`)).join(`<b>${fleche}</b>`)}</div>`;
const coeurs = n => [0, 1, 2].map(i => `<span style="opacity:${i < n ? 1 : .2}">${spriteSVG('coeur', 22)}</span>`).join('');
// Les petits dessins du monde 6.
const LARME = taille => `<svg viewBox="0 0 16 16" width="${taille}" shape-rendering="crispEdges" aria-hidden="true"><path fill="#1a2a4a" d="M7 1h2v2h1v2h1v2h1v2h1v4h-1v1h-2v1H6v-1H4v-1H3V9h1V7h1V5h1V3h1z"/><path fill="#8fc8f0" d="M7 3h2v2h1v2h1v2h1v3h-1v1H9v1H7v-1H5v-1H4V9h1V7h1V5h1z"/><path fill="#fff" d="M6 8h1v3H6zM7 6h1v2H7z"/></svg>`;
const PIERRE = taille => `<svg viewBox="0 0 16 16" width="${taille}" shape-rendering="crispEdges" aria-hidden="true"><path fill="#3a2414" d="M5 3h6v1h2v2h1v6h-1v1H3v-1H2V7h1V5h2z"/><path fill="#9a6a3c" d="M5 5h6v1h1v5h-1v1H4v-1H3V8h1V6h1z"/><path fill="#c08a54" d="M6 7h3v1H6z"/><path fill="#5aa84a" d="M5 3h6v1h2v2h-2V5H8v1H5z"/></svg>`;
const VERT = '#24703a', ORANGE = '#a8561b', BLEU = '#2d5f9e', VIOLET = '#6a45a8', ROUGE = '#a12c3e';

Object.assign(SCHEMAS, {
  /* Monde 2 */
  idee_ecrans: () => `<div class="s-quatre">${boite('', plan(PLAINE, [['heros', 3, 3]]), 1)}${boite('s-vide', '', 2)}${boite('s-vide', '', 3)}${boite('s-vide', '', 4)}</div>`,
  idee_oubli: () => chaine([['Salle 1<br><b>Rubis : 3</b>', 1, VERT], ['Salle 2<br><b>Rubis : 0</b>', 2, ROUGE]], '🚪➜'),
  idee_sonnette: () => chaine([[`${spriteSVG('rubis', 32)}<br>Le rubis`, 1, ORANGE], ['📖 Global<br>rubis += 1', 2, VIOLET], ['🖥️ Le HUD<br>Rubis : 4', 3, BLEU]], '📶➜'),
  idee_potion: () => chaine([[`${coeurs(2)}<br>2 vies`, 1], [`${coeurs(3)}<br>3 vies`, 2], [`${coeurs(3)}<br>toujours 3`, 3]], '🧪➜'),
  /* Monde 3 */
  idee_etats: () => chaine([['LIBRE', 1, VERT], ['ATTAQUE', 2, ORANGE]], '⇄'),
  idee_moule: () => chaine([['📄<br>le moule', 1, VIOLET], [`${spriteSVG('rubis', 28)}<br>un rubis`, 2, ORANGE], ['🏝️<br>la salle', 3, VERT]]),
  idee_hasard: () => `<div class="s-part">${boite('', `${spriteSVG('rubis', 28)} 50 %`, 1, `flex:50;background:${VERT}`)}${boite('', '🧪', 2, `flex:15;background:${VIOLET}`)}${boite('', 'rien 35 %', 3, 'flex:35;background:#3c4352')}</div>`,
  idee_sac: () => `<div class="s-barre s-sac">${[['"cle"', '2', 1], ['"potion"', '1'], ['"plume"', '5']].map(([a, b, n]) => `<div>${boite('s-btn', a, n)} ➜ ${boite('s-btn', b, n && 2)}</div>`).join('')}</div>`,
  idee_guerrier: () => chaine([['GARDE', 1, '#4b5261'], ['POURSUITE', 2, BLEU], ['PREPARE', 3, ROUGE], ['CHARGE', 4, ORANGE], ['FATIGUE', 5, VERT]]),
  idee_json: () => chaine([['📖 Global<br>rubis = 42', 1, VIOLET], ['<code>{"rubis": 42}</code>', 2, '#3c4352'], ['💾<br>sauvegarde.json', 3, BLEU]]),
  idee_couches: () => `<div class="s-pile">${[['4 · tirs', 4, ROUGE, '➖'], ['3 · ennemis', 3, ORANGE, spriteSVG('robot', 24)], ['2 · joueur', 2, BLEU, spriteSVG('heros', 24)], ['1 · monde', 1, '#4b5261', spriteSVG('coffre', 24)]].map(([t, n, c, i]) => boite('s-etage', `<b>${t}</b>${i}`, n, `background:${c}`)).join('')}</div>`,
  idee_compter: () => chaine([['0', 1, '#4b5261'], ['1<br>🧊', 2, VERT], ['2<br>🧊🧑', 3, VERT], ['1<br>🧊', 4, VERT]]),
  idee_jus: () => `<div class="s-chaine">${boite('s-carte', `${spriteSVG('epee', 32)} ${spriteSVG('slime', 48)}`, 1, 'background:#3c4352')}<b>➜</b>${boite('s-carte s-secoue', `💥 ${spriteSVG('epee', 32)} <span class="s-blanc">${spriteSVG('slime', 48)}</span> ✨`, 2, `background:${ORANGE}`)}</div>`,
  idee_donjon: () => chaine([['🧊<br>Blocs', 1, BLEU], ['🔘<br>Plaques', 2, BLEU], ['⛸️<br>Lac', 3, BLEU], ['🔦<br>Grotte', 4, '#1a2040'], ['🔒<br>Boss', 5, ROUGE]]),
  /* Monde 6 */
  idee_icone: () => `<div class="s-chaine">${boite('s-ombre', spriteSVG('cle', 80), 1)}${boite('s-ombre', '<svg viewBox="0 0 16 16" width="80" shape-rendering="crispEdges" aria-hidden="true"><path d="M5 4h6v1h2v6h-1v2H5v-1H3V6h2z"/></svg>', 2)}</div>`,
  idee_rarete: () => `<div class="s-chaine">${['#c9c9d8', '#3d9bff', '#ffd84a'].map((c, i) => boite('s-case', spriteSVG('epee', 52), i + 1, `width:76px;height:76px;border:4px solid ${c}`)).join('')}</div>`,
  idee_recette: () => `<div class="s-chaine">${boite('s-carte', `${LARME(34)} × 2 &nbsp;<b>+</b>&nbsp; ${PIERRE(34)} × 1`, 1, 'background:#3c4352')}<b>➜</b>${boite('s-carte', spriteSVG('epee', 48), 2, `background:${VIOLET}`)}</div>`,
  idee_equipement: () => `<div class="s-chaine">${boite('s-case', spriteSVG('epee', 40), 1, 'width:62px;height:62px')}${boite('s-case', '🛡️', 2, 'width:62px;height:62px')}${boite('s-case', '📿', 3, 'width:62px;height:62px')}<b>➜</b>${spriteSVG('heros', 80)}</div>`,
  idee_modulo: () => chaine([['0<br>🔥', 1, ROUGE], ['1<br>❄️', 2, BLEU], ['2<br>⚡', 3, ORANGE], ['0<br>🔥', 0, ROUGE]]),
  idee_fusion: () => `<div class="s-chaine">${boite('s-carte', '🔥', 1, `background:${ROUGE};font-size:30px`)}<b>+</b>${boite('s-carte', '❄️', 2, `background:${BLEU};font-size:30px`)}<b>➜</b>${boite('s-carte', '💨', 3, `background:${VIOLET};font-size:30px`)}</div>`,
  /* Monde 7 */
  idee_film: () => chaine([['🚪<br>CLAC !', 1, '#3c4352'], ['🎥<br>➜', 2, BLEU], [spriteSVG('crane', 36), 3, VIOLET], ['💬 ⚔️', 4, ROUGE]]),
});
