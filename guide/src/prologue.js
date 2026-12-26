/* ===== SÉANCE 0 : un mini-jeu à trafiquer dans la page, sans rien installer ===== */
// Chaque variable du mini-jeu : sa valeur de départ, ses limites et son commentaire.
const TRAFIC = {
  vitesse: {v: 12, min: -5000, max: 5000, c: 'la vitesse du héros'},
  taille_du_heros: {v: 1, min: 0.2, max: 12, c: '1 = taille normale'},
  nombre_de_slimes: {v: 3, min: 0, max: 150, entier: true, c: 'plus on est de fous...'},
  taille_du_slime: {v: 7, min: 0, max: 12, c: '1 = taille normale'},
  vitesse_du_slime: {v: 14, min: 0, max: 1500, c: 'il a mangé quoi ?'},
  nombre_de_rubis: {v: 8, min: 1, max: 150, entier: true, c: 'sois riche'},
  traverser_les_murs: {v: false, c: 'true = oui, false = non'},
  cri_du_slime: {v: 'Gloup !', c: 'écris ce que tu veux'}
};
// Lit ce que le joueur a tapé. {ok, v} : la valeur ; trop : elle a été ramenée à la limite.
function lireTrafic(nom, brut) {
  const d = TRAFIC[nom], t = String(brut).trim();
  if (typeof d.v === 'string') return {ok: true, v: String(brut).slice(0, 24)};
  if (typeof d.v === 'boolean') return {ok: t === 'true' || t === 'false', v: t === 'true'};
  if (!/^-?(\d+([.,]\d*)?|[.,]\d+)$/.test(t)) return {ok: false};
  const n = Number(t.replace(',', '.')), borne = Math.min(d.max, Math.max(d.min, n));
  return {ok: true, v: d.entier ? Math.round(borne) : borne, trop: borne !== n};
}
// # mur, H héros, R rubis, S slime. Une case mesure 16 pixels.
const NIVEAUX = [
  {titre: 'Le héros escargot', vars: ['vitesse'], ici: 'vitesse',
    dit: 'Ramasse les 5 rubis ! Bouge avec les flèches (ou ZQSD au clavier).',
    aide: 'Il se traîne, non ? Son code est juste là. Remplace le 12 par un nombre plus grand. Vas-y, triche.',
    gagne: 'Et voilà. Pourquoi marcher quand on peut trafiquer le jeu ?',
    plan: ['####################', '#..................#', '#.H......#.....R...#', '#........#.........#', '#....R...#....##...#', '#.............#....#', '#...##........#.R..#', '#....#....R........#', '#....#.............#', '#..R.........##....#', '####################']},
  {titre: 'Le slime XXL', vars: ['vitesse', 'taille_du_slime'], ici: 'taille_du_slime', bulle: 'Personne ne passe !',
    dit: 'Les rubis sont derrière Sire Gélatine. Il prend un peu de place...',
    aide: 'Impossible de passer ? Alors rétrécis-le : change le 7 de taille_du_slime.',
    gagne: 'Un slime de poche. Il est vexé, je crois.',
    plan: ['####################', '#........##........#', '#........##....R...#', '#........##........#', '#..................#', '#.H......S.........#', '#..................#', '#........##..R.....#', '#........##........#', '#........##.....R..#', '####################']},
  {titre: 'Le rubis enfermé', vars: ['vitesse', 'taille_du_slime', 'traverser_les_murs'], ici: 'traverser_les_murs',
    dit: 'Un rubis est enfermé entre quatre murs. Et personne n\'a prévu de porte.',
    aide: 'Pas de porte ? Pas grave. Clique sur false : il devient true, et les murs ne servent plus à rien.',
    gagne: 'Passer à travers les murs : fait. À toi toutes les commandes, maintenant !',
    plan: ['####################', '#..................#', '#.H................#', '#..........#####...#', '#....R.....#...#...#', '#..........#.R.#...#', '#..........#...#...#', '#....S.....#####...#', '#..................#', '#...............R..#', '####################']},
  {titre: 'Le bac à sable', libre: true, vars: Object.keys(TRAFIC),
    dit: 'Plus de règles ! Change tout, casse tout. Au pire, tu remets à zéro.',
    aide: 'Touche l\'herbe pour construire des murs. Et le héros, tu peux le redessiner !',
    plan: ['####################', '#..................#', '#..H...........##..#', '#..##..........##..#', '#..##..............#', '#.........##.......#', '#.........##.......#', '#..............##..#', '#...###........##..#', '#..................#', '####################']}
];
// Les secrets du bac à sable : [identifiant, nom, piste]. Le dernier vient quand on a tous les autres.
const SECRETS = [
  ['invasion', 'L\'invasion', 'Cent slimes, ce serait de la folie. Non ?'],
  ['envers', 'Le monde à l\'envers', 'Ramasse un rubis en marchant à moins que zéro.'],
  ['geant', 'Le géant', 'Le héros a mangé beaucoup, beaucoup de soupe.'],
  ['mur', 'Le trésor du mur', 'Quelque chose brille à l\'intérieur d\'un mur.'],
  ['formule', 'La vieille formule', 'Et si le slime criait le mot préféré des magiciens ?'],
  ['silence', 'Le grand silence', 'Un seul rubis. Et personne pour le garder.'],
  ['visage', 'Un nouveau visage', 'Et si ce héros te ressemblait un peu plus ?'],
  ['maison', 'Le bâtisseur', 'Ce décor ne te plaît pas ? Touche l\'herbe.'],
  ['eclipse', 'Celui qui regarde', '???']
];
const nbSecrets = marques => SECRETS.filter(([id]) => marques[`secret-${id}`]).length;
// Le héros redessiné : 16 rangs de 16 lettres de PAL, mis bout à bout.
const rangsDessin = d => Array.from({length: 16}, (_, i) => d.slice(i * 16, i * 16 + 16));
const dessinValide = d => typeof d === 'string' && d.length === 256 && [...d].every(c => c === '.' || Object.hasOwn(PAL, c));
const COULEURS = ['k', 'w', 'L', 's', 'S', 'h', 'r', 'o', 'y', 'g', 'G', 'c', 'b', 'v', 'p'];
// Ce qui attend le joueur : les séances du monde 1, dans l'ordre.
const SUITE = [
  ['coffre', 'Séance 1', 'On installe Godot, et ton jeu tourne avant la fin de la séance. Une île, trois salles, une histoire.'],
  ['heros', 'Séances 2 à 5', 'Tu mets le bazar dans les salles, tu changes la tête du héros et tu pirates son cerveau.'],
  ['slime', 'Séances 6 à 8', 'Tu inventes ton monstre, ton trésor et tes décors.'],
  ['parchemin', 'Séances 9 et 10', 'Tu ajoutes ta salle sur la carte, et tu réécris l\'histoire. Même la fin.']
];
// Ce que la fée répond à une nouvelle valeur.
function reactionTrafic(nom, v) {
  if (nom === 'vitesse') return v < 0 ? 'Gauche devient droite, haut devient bas. Bon courage !' : v === 0 ? 'Vitesse 0. Félicitations, c\'est un rocher.' : v < 40 ? 'Une tortue vient de le doubler.' : v > 500 ? 'Accroche-toi !' : 'Ah, là, ça avance !';
  if (nom === 'taille_du_slime') return v === 0 ? 'Il a... disparu ? Oups.' : v < 1 ? 'Oh, il est minuscule !' : v > 4 ? 'Il est ÉNORME. C\'était le plan ?' : 'Il a bien rétréci. Tente le passage !';
  if (nom === 'traverser_les_murs') return v ? 'Te voilà fantôme. Fonce dans le mur !' : 'Les murs sont redevenus durs. Aïe.';
  if (nom === 'taille_du_heros') return v > 3 ? 'Attention où tu mets les pieds !' : v < 1 ? 'Où est-il passé ?' : 'Taille raisonnable. Presque trop.';
  if (nom === 'nombre_de_slimes') return v === 0 ? 'Le silence. C\'est louche.' : v > 40 ? 'Mais POURQUOI ?' : 'Ils ont invité des amis.';
  if (nom === 'vitesse_du_slime') return v > 200 ? 'Qui leur a donné du café ?' : 'Ils se promènent tranquillement.';
  if (nom === 'nombre_de_rubis') return v > 40 ? 'On est riches !' : 'Des rubis tout frais.';
  return 'Va vite en toucher un pour l\'entendre !';
}
const champTrafic = (nom, v) => {
  const d = TRAFIC[nom], t = typeof d.v;
  const champ = t === 'boolean' ? `<button type="button" data-trafic="${nom}" class="k-kw" aria-label="${nom}">${v}</button>`
    : `<input data-trafic="${nom}" value="${esc(v).replace(/"/g, '&quot;')}" ${t === 'number' ? 'class="k-num" inputmode="text" size="6"' : 'class="k-str" maxlength="24" size="8"'} aria-label="${nom}" autocomplete="off" spellcheck="false">`;
  return `<div class="ligne" data-ligne="${nom}"><span class="k-com"># ${d.c}</span><br><span class="k-kw">var</span> ${nom} = ${t === 'string' ? `<span class="k-str">"</span>${champ}<span class="k-str">"</span>` : champ}</div>`;
};
const prologueHTML = () => `<div class="pro"><div class="pro-tete"><h1 id="pro-titre"></h1><span id="pro-niv" class="press"></span></div>
  <div class="dlg"><div class="who">${spriteSVG('fee', 52)}<small>{FEE}</small></div><div class="box" id="pro-dit" aria-live="polite"></div></div>
  <div class="pro-jeu"><div class="pro-gauche"><canvas id="pro-toile" width="960" height="528" tabindex="0" role="img" aria-label="Mini-jeu : un héros ramasse des rubis"></canvas>
    <div class="pro-croix" aria-hidden="true">${[['haut', '⬆'], ['gauche', '⬅'], ['bas', '⬇'], ['droite', '➡']].map(([d, c]) => `<button type="button" tabindex="-1" class="btn" data-dir="${d}" style="grid-area:${d}">${c}</button>`).join('')}</div><div class="row" id="pro-bas"></div><div id="pro-secrets"></div></div>
    <div class="pro-code"><div class="lang">📜 Le code du jeu</div><div id="pro-vars"></div></div></div>
  <div id="pro-fin"></div></div>`;
// Lance le mini-jeu. libre : commencer au bac à sable ; auBac : appelée quand il s'ouvre ;
// marques : la progression, où un secret trouvé est noté ; noter : l'enregistre ;
// dessin : le héros redessiné, ou '' ; garder : l'enregistre.
function lancerPrologue({libre, auBac, marques, noter, dessin, garder}) {
  const toile = $('#pro-toile'), g = toile.getContext('2d'), C = 16, L = 20, H = 11;
  const DIRS = {ArrowUp: 'haut', KeyW: 'haut', ArrowDown: 'bas', KeyS: 'bas', ArrowLeft: 'gauche', KeyA: 'gauche', ArrowRight: 'droite', KeyD: 'droite'};
  const val = Object.fromEntries(Object.entries(TRAFIC).map(([k, d]) => [k, d.v]));
  const tenues = new Set(), images = {}, stop = new AbortController(), ecoute = {signal: stop.signal};
  let niv, N, heros, depart, rubis = [], slimes = [], total = 0, temps = 0, aide = false, change = false, fin = 0, touche = -9, bulle = null, avant = 0, fond, annonce = null, reveil = 0;
  const dit = t => { $('#pro-dit').textContent = t; };
  const mur = (x, y) => N.plan[Math.floor(y / C)]?.[Math.floor(x / C)] !== '.';
  const habiller = () => { ['', 1, 2].forEach(i => { delete images[`perso${i}`]; }); if (dessin) { const r = rangsDessin(dessin); Object.assign(SPRITES, {perso: r, perso1: leverPied(r, 0), perso2: leverPied(r, 8)}); } };
  const image = nom => {
    if (images[nom]) return images[nom];
    const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = c.height = C;
    SPRITES[nom].forEach((rang, j) => [...rang].forEach((p, i) => { if (PAL[p]) { x.fillStyle = PAL[p]; x.fillRect(i, j, 1, 1); } }));
    return images[nom] = c;
  };
  const caseLibre = () => { let x, y, essais = 0; do { x = 1 + Math.floor(Math.random() * (L - 2)); y = 1 + Math.floor(Math.random() * (H - 2)); } while (essais++ < 300 && (mur(x * C, y * C) || Math.hypot(x * C + 8 - depart.x, y * C + 8 - depart.y) < 40)); return {x: x * C + 8, y: y * C + 8}; };
  const semerRubis = () => { rubis = Array.from({length: val.nombre_de_rubis}, caseLibre); total = rubis.length; };
  const semerSlimes = () => { slimes = Array.from({length: val.nombre_de_slimes}, () => { const a = Math.random() * 6.28; return {...caseLibre(), dx: Math.cos(a), dy: Math.sin(a)}; }); };
  const listeSecrets = () => { $('#pro-secrets').innerHTML = N.libre ? `<h3>🗝️ Secrets <span class="press" style="font-size:12px">${nbSecrets(marques)}/${SECRETS.length}</span></h3><ul>${SECRETS.map(([id, nom, piste]) => marques[`secret-${id}`] ? `<li class="vu">✔ ${nom}</li>` : `<li>❔ ${piste}</li>`).join('')}</ul>` : ''; };
  function secret(id) {
    if (!N.libre || marques[`secret-${id}`]) return;
    noter(`secret-${id}`); listeSecrets();
    if (id === 'eclipse') return;
    sfx('chest'); annonce = {t: `Secret : ${SECRETS.find(s => s[0] === id)[1]}`, fin: temps + 2.5};
    if (nbSecrets(marques) === SECRETS.length - 1) reveil = temps + 4;
  }
  function peindreFond() {
    fond = document.createElement('canvas'); fond.width = L * C; fond.height = H * C; const x = fond.getContext('2d');
    const bloc = (c, i, j, w, h) => { x.fillStyle = c; x.fillRect(i, j, w, h); };
    for (let j = 0; j < H; j++) for (let i = 0; i < L; i++) {
      const X = i * C, Y = j * C, a = hasard(i, j, niv);
      if (mur(X, Y)) { bloc('#2c305a', X, Y, C, C); bloc('#6a70a8', X, Y, C, 11); bloc('#8d93c8', X, Y, C, 2); bloc('#474d82', X, Y + 6, C, 1); bloc('#474d82', X + (a > .5 ? 5 : 10), Y + 2, 1, 4); }
      else {
        bloc((i + j) % 2 ? '#2f7a55' : '#2b7350', X, Y, C, C);
        if (a > .6) bloc('#4a9e6c', X + 3 + Math.floor(a * 9), Y + 5, 1, 3);
        if (a < .07) { bloc('#ffd84a', X + 7, Y + 8, 2, 2); bloc('#ffffff', X + 6, Y + 9, 1, 1); }
      }
    }
  }
  function charger(n) {
    const plan = NIVEAUX[n].plan; niv = n; N = {...NIVEAUX[n], plan: plan.map(r => r.replace(/[HRS]/g, '.'))};
    rubis = []; slimes = []; fin = temps = reveil = 0; annonce = null; aide = change = false; touche = -9; bulle = null; tenues.clear();
    plan.forEach((rang, j) => [...rang].forEach((c, i) => {
      const p = {x: i * C + 8, y: j * C + 8};
      if (c === 'H') { depart = {x: p.x, y: p.y + 6}; heros = {...depart, dir: 'bas', pas: 0}; }
      if (c === 'R') rubis.push(p);
      // Le slime du couloir garde le milieu, de haut en bas ; les autres vont de gauche à droite.
      if (c === 'S') slimes.push(N.bulle ? {x: p.x + 8, y: p.y, dx: 0, dy: 1} : {...p, dx: 1, dy: 0});
    }));
    total = rubis.length;
    if (N.libre) { if (val.taille_du_slime > 3) val.taille_du_slime = 1; if (val.vitesse === TRAFIC.vitesse.v) val.vitesse = 80; semerRubis(); semerSlimes(); auBac(); }
    if (N.bulle) bulle = {t: N.bulle, fin: 1e9, s: slimes[0]};
    toile.classList.toggle('batir', !!N.libre); peindreFond(); dit(N.dit);
    $('#pro-titre').textContent = N.titre; $('#pro-niv').textContent = N.libre ? '∞' : `${n + 1}/${NIVEAUX.length - 1}`;
    $('#pro-vars').innerHTML = N.vars.map(v => champTrafic(v, val[v])).join('');
    $('#pro-bas').innerHTML = N.libre ? '<button type="button" class="btn blue" data-pro="atelier">🎨 Redessiner le héros</button><button type="button" class="btn ghost" data-pro="zero">↺ Remettre à zéro</button><button type="button" class="btn ghost" data-pro="debut">⏮ Rejouer les niveaux</button><button type="button" class="btn green" data-pro="fin">⚔️ Et après ?</button>'
      : '<button type="button" class="btn ghost" data-pro="passer">Passer ce niveau ⏭</button>';
    $('#pro-fin').innerHTML = ''; listeSecrets();
    if (N.libre && nbSecrets(marques) === SECRETS.length - 1 && !marques['secret-eclipse']) reveil = 4;
  }
  function regler(nom, brut, valide) {
    const r = lireTrafic(nom, brut), el = $(`[data-trafic="${nom}"]`);
    // Pendant la frappe, « - » ou une case vide n'est pas encore une erreur.
    el.classList.toggle('faux', !r.ok && valide);
    if (!r.ok) { if (valide) { sfx('bad'); dit('Il me faut un nombre ici, comme 80 ou 2.5. Rien d\'autre !'); el.value = val[nom]; } return; }
    if (valide && r.trop) { el.value = r.v; dit(`La page a eu peur : j'ai mis ${r.v}, c'est sa limite.`); }
    if (r.v === val[nom]) return;
    val[nom] = r.v; sfx('tr'); if (!r.trop) dit(reactionTrafic(nom, r.v));
    if (nom === N.ici) { change = true; $(`[data-ligne="${nom}"]`).classList.remove('ici'); }
    if (nom === 'taille_du_slime' && N.bulle) bulle = {t: r.v < 4 ? 'Hé ! C\'est de la triche !' : N.bulle, fin: temps + 4, s: slimes[0]};
    if (nom === 'nombre_de_slimes') { semerSlimes(); if (r.v >= 100) secret('invasion'); }
    if (nom === 'taille_du_heros' && r.v >= 5) secret('geant');
    if (nom === 'nombre_de_rubis') semerRubis();
  }
  const bloque = (x, y) => {
    const w = 5 * val.taille_du_heros, h = 6 * val.taille_du_heros;
    for (let j = y - h; ; j = Math.min(y - .01, j + 8)) {
      for (let i = x - w; ; i = Math.min(x + w - .01, i + 8)) { if (mur(i, j)) return true; if (i >= x + w - .01) break; }
      if (j >= y - .01) return false;
    }
  };
  function bougerHeros(dt) {
    let dx = tenues.has('droite') - tenues.has('gauche'), dy = tenues.has('bas') - tenues.has('haut');
    if (!dx && !dy) { heros.pas = 0; return; }
    const n = Math.hypot(dx, dy) || 1, d = val.vitesse * dt / n, k = Math.ceil(Math.abs(d) / 4) || 1; dx *= d / k; dy *= d / k;
    if (val.vitesse) { heros.dir = Math.abs(dx) >= Math.abs(dy) ? (dx < 0 ? 'gauche' : 'droite') : (dy < 0 ? 'haut' : 'bas'); heros.pas += dt * 8; }
    for (let i = 0; i < k; i++) {
      // Déjà dans un mur (il vient de grandir, ou n'est plus fantôme) : on le laisse sortir.
      const passe = val.traverser_les_murs || bloque(heros.x, heros.y);
      const x = Math.min(L * C - 8, Math.max(8, heros.x + dx)), y = Math.min(H * C - 2, Math.max(14, heros.y + dy));
      if (passe || !bloque(x, heros.y)) heros.x = x;
      if (passe || !bloque(heros.x, y)) heros.y = y;
      ramasser();
      // Le trésor : dans le mur de droite, celui qui brille.
      if (val.traverser_les_murs && Math.hypot(heros.x - 256, heros.y - 6 - 56) < 12) secret('mur');
      if (toucher()) return;
    }
  }
  function ramasser() {
    const t = val.taille_du_heros, reste = rubis.filter(r => Math.hypot(r.x - heros.x, r.y - heros.y + 7 * t) > 8 + 5 * t);
    if (reste.length === rubis.length) return;
    rubis = reste; sfx('xp');
    if (val.vitesse < 0) secret('envers');
    if (!rubis.length && total === 1 && !slimes.length) secret('silence');
    if (rubis.length) return;
    sfx('win');
    if (N.libre) { dit('Tout ramassé ! Allez, j\'en remets.'); semerRubis(); } else { dit(N.gagne); fin = temps + 2.4; }
  }
  function toucher() {
    const t = val.taille_du_heros, s = val.taille_du_slime;
    if (fin || !s || temps - touche < 1.5) return false;
    const qui = slimes.find(m => Math.hypot(m.x - heros.x, m.y - heros.y + 7 * t) < 6.5 * s + 5 * t);
    if (!qui) return false;
    touche = temps; sfx('hit'); bulle = {t: N.libre ? val.cri_du_slime : 'Gloup !', fin: temps + 1.5, s: qui};
    if (N.libre && val.cri_du_slime.toLowerCase().includes('abracadabra')) {
      rubis = rubis.concat(slimes.map(m => ({x: m.x, y: m.y}))); total += slimes.length; slimes = []; dit('POUF ! Tous les slimes sont devenus des rubis !'); secret('formule');
    }
    Object.assign(heros, depart); if (!N.libre) dit('Boing ! Retour au départ. Tes rubis sont toujours là.'); return true;
  }
  function bougerSlimes(dt) {
    const d = val.vitesse_du_slime * dt, k = Math.ceil(d / 6) || 1;
    for (const m of slimes) for (let i = 0; i < k; i++) {
      const x = m.x + m.dx * d / k, y = m.y + m.dy * d / k;
      if (mur(x + Math.sign(m.dx) * 7, m.y)) m.dx = -m.dx; else m.x = x;
      if (mur(m.x, y + Math.sign(m.dy) * 7)) m.dy = -m.dy; else m.y = y;
    }
  }
  function dessiner() {
    g.setTransform(3, 0, 0, 3, 0, 0); g.imageSmoothingEnabled = false; g.drawImage(fond, 0, 0);
    const poser = (nom, x, y, t, miroir) => { g.save(); g.translate(x, y); g.scale(miroir ? -t : t, t); g.drawImage(image(nom), -8, -16); g.restore(); };
    const ombre = (x, y, r) => { g.fillStyle = '#0b072055'; g.beginPath(); g.ellipse(x, y, r, r / 3, 0, 0, 7); g.fill(); };
    rubis.forEach((r, i) => { ombre(r.x, r.y + 8, 5); poser(`rubis_eclat${1 + Math.floor(temps * 6 + i) % 4}`, r.x, r.y + 7 + Math.sin(temps * 3 + i), 1); });
    const s = val.taille_du_slime;
    const acteurs = slimes.map(m => [m.y + 8 * s, () => { if (!s) return; ombre(m.x, m.y + 7.5 * s, 7 * s); g.save(); g.translate(m.x, m.y + 8 * s); g.scale(1, 1 + Math.sin(temps * 5 + m.x / 30) * .06); poser('slime', 0, 0, s); g.restore(); }]);
    acteurs.push([heros.y, () => {
      const t = val.taille_du_heros; ombre(heros.x, heros.y, 5 * t);
      if (temps - touche < 1.5 && Math.floor(temps * 12) % 2) return;
      const base = {bas: 1, haut: 3, gauche: 5, droite: 5}[heros.dir]; g.globalAlpha = val.traverser_les_murs ? .7 : 1;
      if (dessin) poser(heros.pas ? `perso${1 + Math.floor(heros.pas) % 2}` : 'perso', heros.x, heros.y, t, heros.dir === 'gauche');
      else poser(heros.pas ? `marche${base + Math.floor(heros.pas) % 2}` : ['heros', 'heros_dos', 'heros_profil'][(base - 1) / 2], heros.x, heros.y, t, heros.dir === 'gauche'); g.globalAlpha = 1;
    }]);
    acteurs.sort((a, b) => a[0] - b[0]).forEach(a => a[1]());
    g.textBaseline = 'middle';
    const etiquette = (t, x, y, clair) => { g.font = clair ? '10px Pixelify, sans-serif' : '6px Press, monospace'; const w = g.measureText(t).width + 10; x = Math.max(2, Math.min(L * C - w - 2, x)); g.fillStyle = '#1d1530'; g.fillRect(x - 1, y - 1, w + 2, 16); g.fillStyle = clair ? '#ffffff' : '#2a2352'; g.fillRect(x, y, w, 14); g.fillStyle = clair ? '#1d1530' : '#ffd84a'; g.fillText(t, x + 5, y + 7.5); };
    g.font = '10px Pixelify, sans-serif';
    if (bulle && temps < bulle.fin && bulle.t && slimes.includes(bulle.s)) etiquette(bulle.t, bulle.s.x - g.measureText(bulle.t).width / 2 - 5, Math.max(18, bulle.s.y - 8 * s - 16), true);
    etiquette(`Rubis : ${total - rubis.length}/${total}`, 3, 2);
    if (N.libre && !marques['secret-mur'] && temps % 3 < .35) { g.fillStyle = '#ffffff'; g.fillRect(255, 52, 1, 7); g.fillRect(252, 55, 7, 1); }
    const bandeau = (t, taille, fondu, encre) => { g.fillStyle = fondu; g.fillRect(0, 66, L * C, 44); g.fillStyle = encre; g.textAlign = 'center'; g.font = `${taille}px Pixelify, sans-serif`; g.fillText(t, L * C / 2, 89); g.textAlign = 'left'; };
    if (annonce && temps < annonce.fin) bandeau(annonce.t, 18, '#0b0720bb', '#ffd84a');
    if (reveil && temps > reveil) {
      // La lune noire passe devant tout le reste.
      g.fillStyle = '#05020fdd'; g.fillRect(0, 0, L * C, H * C); g.fillStyle = '#ffd84a'; g.beginPath(); g.arc(160, 58, 30, 0, 7); g.fill(); g.fillStyle = '#05020f'; g.beginPath(); g.arc(160, 58, 27, 0, 7); g.fill();
      g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.font = '18px Pixelify, sans-serif'; g.fillText('Je vois quelqu\'un qui triche...', 160, 120); g.textAlign = 'left';
    }
    if (fin) bandeau('GAGNÉ !', 24, '#0b0720bb', '#ffd84a');
  }
  function image60(t) {
    if (!toile.isConnected) { stop.abort(); return; }
    const dt = Math.min(.05, (t - avant) / 1000 || 0); avant = t; temps += dt;
    if (!fin) { bougerHeros(dt); bougerSlimes(dt); toucher(); } else if (temps > fin) charger(niv + 1);
    if (!aide && !change && !fin && temps > (niv ? 8 : 5)) { aide = true; dit(N.aide); if (N.ici) $(`[data-ligne="${N.ici}"]`).classList.add('ici'); }
    if (reveil && temps > reveil && !marques['secret-eclipse']) { secret('eclipse'); sfx('bad'); dit('Cette voix... C\'est LUI, le Seigneur de l\'Éclipse ! Il a peur de ceux qui savent changer les jeux. Et toi, tu sais.'); }
    if (reveil && temps > reveil + 6) reveil = 0;
    dessiner(); requestAnimationFrame(image60);
  }
  document.addEventListener('keydown', e => {
    const d = DIRS[e.code]; if (!d || e.ctrlKey || e.metaKey || e.altKey || $('#modal').style.display === 'flex') return;
    const el = e.target.closest?.('input,textarea');
    // Dans une case de nombre, ZQSD et haut/bas ramènent au jeu ; dans un texte, ce sont des lettres.
    if (el) { if (!el.matches('.k-num') || ['ArrowLeft', 'ArrowRight'].includes(e.code)) return; el.blur(); }
    e.preventDefault(); tenues.add(d);
  }, ecoute);
  document.addEventListener('keyup', e => { tenues.delete(DIRS[e.code]); }, ecoute);
  window.addEventListener('blur', () => tenues.clear(), ecoute);
  $$('[data-dir]').forEach(b => {
    b.onpointerdown = e => { e.preventDefault(); b.setPointerCapture(e.pointerId); tenues.add(b.dataset.dir); };
    b.onpointerup = b.onpointercancel = () => tenues.delete(b.dataset.dir);
    b.oncontextmenu = e => e.preventDefault();
  });
  const vars = $('#pro-vars');
  vars.addEventListener('input', e => regler(e.target.dataset.trafic, e.target.value, false));
  vars.addEventListener('change', e => regler(e.target.dataset.trafic, e.target.value, true));
  vars.addEventListener('focusin', e => { if (e.target.matches('input')) e.target.select(); });
  vars.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) { e.target.blur(); toile.focus({preventScroll: true}); } });
  vars.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { b.textContent = !val[b.dataset.trafic]; regler(b.dataset.trafic, b.textContent, true); } });
  $('#pro-bas').onclick = e => {
    const quoi = e.target.dataset.pro; if (!quoi) return; sfx('click');
    if (quoi === 'passer') charger(niv + 1);
    if (quoi === 'atelier') atelier();
    if (quoi === 'zero') { Object.keys(TRAFIC).forEach(k => { val[k] = TRAFIC[k].v; }); val.vitesse = 80; charger(NIVEAUX.length - 1); }
    if (quoi === 'debut') { Object.keys(TRAFIC).forEach(k => { val[k] = TRAFIC[k].v; }); charger(0); }
    if (quoi === 'fin') {
      $('#pro-fin').innerHTML = tok(`<div class="card"><h2>Et maintenant, le tien ?</h2><p>Ici, tu as trafiqué le jeu de quelqu'un d'autre. Avec Godot, tout sera à toi. Voilà la route :</p>
        <div class="suite">${SUITE.map(([ico, quand, quoi]) => `<div>${spriteSVG(ico === 'heros' && dessin ? 'perso' : ico, 40)}<p><b>${quand}</b><br>${quoi}</p></div>`).join('')}</div>
        <p>Il y a un seul logiciel à installer pour commencer. Fais-le avec un adulte, et reviens ici embêter les slimes pendant que ça télécharge. Juste après, tu joues à ton jeu.</p>
        <a class="btn green big" href="#seance/1-1">On installe !</a> <a class="btn ghost" href="#accueil">🗺️ Voir la carte</a></div>`);
      $('#pro-fin').scrollIntoView({behavior: 'smooth', block: 'center'});
    }
  };
  // L'atelier : on peint sur le héros, et il change aussitôt dans le jeu.
  function atelier() {
    const modele = SPRITES.heros.join(''); let couleur = 'r', trait = false;
    modal(`<h2>🎨 L'atelier du héros</h2><p class="muted">Choisis une couleur et peins par-dessus. Le damier est transparent.</p>
      <canvas id="ate" width="320" height="320" aria-label="Grille de dessin de 16 pixels sur 16"></canvas>
      <div class="couleurs">${COULEURS.map(c => `<button type="button" data-encre="${c}" style="background:${PAL[c]}" aria-label="Couleur ${PAL[c]}"></button>`).join('')}<button type="button" data-encre="." aria-label="Gomme">🧽</button></div>
      <div class="row"><button type="button" class="btn green" data-close>✔ Jouer avec</button><button type="button" class="btn ghost" id="ate-png">⬇️ Emporter l'image</button><button type="button" class="btn ghost" id="ate-zero">↺ Héros d'origine</button></div>`);
    const c = $('#ate'), x = c.getContext('2d');
    const voir = () => {
      const d = dessin || modele;
      for (let i = 0; i < 256; i++) { x.fillStyle = PAL[d[i]] || ((i + (i >> 4)) % 2 ? '#d8d4e8' : '#f3f0fb'); x.fillRect(i % 16 * 20, (i >> 4) * 20, 20, 20); }
      $$('[data-encre]').forEach(b => b.classList.toggle('on', b.dataset.encre === couleur));
    };
    const peindre = e => {
      const r = c.getBoundingClientRect(), i = Math.floor((e.clientX - r.left) / r.width * 16), j = Math.floor((e.clientY - r.top) / r.height * 16), d = dessin || modele, n = j * 16 + i;
      if (i < 0 || j < 0 || i > 15 || j > 15 || d[n] === couleur) return;
      dessin = d.slice(0, n) + couleur + d.slice(n + 1); habiller(); voir();
    };
    const finir = () => { if (!trait) return; trait = false; garder(dessin); if ([...dessin].filter((p, i) => p !== modele[i]).length >= 10) secret('visage'); };
    c.onpointerdown = e => { e.preventDefault(); c.setPointerCapture(e.pointerId); trait = true; peindre(e); };
    c.onpointermove = e => { if (trait) peindre(e); };
    c.onpointerup = c.onpointercancel = finir;
    $('.couleurs').onclick = e => { if (e.target.dataset.encre) { couleur = e.target.dataset.encre; voir(); } };
    $('#ate-zero').onclick = () => { dessin = ''; garder(''); habiller(); voir(); };
    $('#ate-png').onclick = () => { const a = document.createElement('a'); a.href = image(dessin ? 'perso' : 'heros').toDataURL('image/png'); a.download = 'mon_heros.png'; a.click(); };
    voir();
  }
  // Au bac à sable, toucher le décor pose ou enlève un mur ; le bord reste en place.
  let pose = null, poses = 0;
  const batir = e => {
    const r = toile.getBoundingClientRect(), i = Math.floor((e.clientX - r.left) / r.width * L), j = Math.floor((e.clientY - r.top) / r.height * H);
    if (i < 1 || j < 1 || i > L - 2 || j > H - 2) return;
    const rang = N.plan[j]; if (pose === null) pose = rang[i] === '.' ? '#' : '.';
    if (rang[i] === pose || (pose === '#' && Math.abs(i * C + 8 - depart.x) < 12 && Math.abs(j * C + 14 - depart.y) < 12)) return;
    N.plan[j] = rang.slice(0, i) + pose + rang.slice(i + 1); peindreFond(); sfx('click');
    if (pose === '#' && ++poses >= 8) secret('maison');
  };
  toile.onpointerdown = e => { if (N.libre) { pose = null; batir(e); } };
  toile.onpointermove = e => { if (N.libre && e.buttons && pose !== null) batir(e); };
  toile.onpointerup = toile.onpointercancel = () => { pose = null; };
  habiller();
  if (libre) val.vitesse = 80;
  charger(libre ? NIVEAUX.length - 1 : 0); requestAnimationFrame(image60);
}
