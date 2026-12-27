/* ===== Petits outils pour écrire le contenu ===== */
// Les guillemets aussi : le résultat sert parfois dans un attribut.
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
// Terme anglais cliquable -> traduction française
const E = (en, fr) => `<span class="en" data-tr="${esc(fr)}">${en}</span>`;
// Lien vers le Bestiaire (glossaire)
const G = (txt, id) => `<a class="gl" data-g="${id}" href="#bestiaire/${id}">${txt}</a>`;
const K = (...keys) => keys.map(k => `<span class="key">${k}</span>`).join('+');
// Le vrai bouton du logiciel, au milieu d'une phrase
const NOMS_ICONES = {jouer: 'triangle', clap: 'clap', stop: 'carré', pause: 'pause', plus: 'plus', instancier: 'maillon', selection: 'flèche', deplacer: 'croix fléchée', tourner: 'flèche ronde', agrandir: 'flèches opposées', centrer: 'quatre flèches vers le centre',
  px_rectangle: 'rectangle en pointillés', px_crop: 'cadre', px_bouger: 'croix fléchée', px_zoom: 'loupe', px_main: 'main', px_pipette: 'pipette', px_crayon: 'crayon', px_gomme: 'gomme', px_seau: 'pot de peinture', px_ombrage: 'dégradé', px_ligne: 'trait', px_carre: 'carré', px_rond: 'rond', px_lire: 'triangle'};
const I = nom => `<img class="ico-log" src="data:image/webp;base64,${ICONES[nom]}" alt="[${NOMS_ICONES[nom]}]">`;
const info = h => `<div class="info"><b>ℹ️ Bon à savoir.</b> ${h}</div>`;
const warn = h => `<div class="warn"><b>⚠️ Attention !</b> ${h}</div>`;
const tip = h => `<div class="tip"><b>💡 Astuce.</b> ${h}</div>`;
const vois = h => `<div class="vois"><b>👀 Tu dois voir :</b> ${h}</div>`;
const math = h => `<div class="math"><b>📐 Coin des maths.</b> ${h}</div>`;
const fee = h => `<div class="dlg"><div class="who">${spriteSVG('fee',52)}<small>{FEE}</small></div><div class="box">${h}</div></div>`;
const ol = items => `<ol class="do">${items.map(i => `<li>${i}</li>`).join('')}</ol>`;
const ul = items => `<ul class="do">${items.map(i => `<li>${i}</li>`).join('')}</ul>`;
const fig = (svg, cap) => `<figure class="schema">${svg}${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`;
const tbl = (head, rows) => `<div class="tw"><table class="t"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;

// Coloration syntaxique GDScript (simple)
const GD_KW = 'extends|func|var|const|if|elif|else|for|while|in|return|and|or|not|true|false|null|self|signal|match|await|break|continue|pass|class_name|enum|static|super|is|as|preload|load';
const GD_TY = 'int|float|bool|String|Vector2|Vector2i|Node|Node2D|Area2D|CharacterBody2D|AnimatableBody2D|Sprite2D|AnimatedSprite2D|Label|Timer|Array|Dictionary|Color|PackedScene|AudioStreamPlayer|Tween|Camera2D|Control|Button|FileAccess|JSON|Input|Engine|InputEvent|Marker2D|ProgressBar|DisplayServer|AudioServer|CanvasLayer|RayCast2D|StaticBody2D|TileMapLayer|ColorRect|AnimationPlayer|void';
function hlGD(src) {
  const re = new RegExp(`(#[^\\n]*)|("(?:[^"\\\\]|\\\\.)*")|(@\\w+)|\\b(${GD_KW})\\b|\\b(${GD_TY})\\b|(\\$[\\w/]+|%[\\w]+)|\\b(\\d+\\.?\\d*)\\b|\\b([a-z_]\\w*)(?=\\()`, 'g');
  let out = '', last = 0, m;
  while ((m = re.exec(src))) {
    out += esc(src.slice(last, m.index));
    const t = esc(m[0]);
    const c = m[1] ? 'com' : m[2] ? 'str' : m[3] ? 'ann' : m[4] ? 'kw' : m[5] ? 'ty' : m[6] ? 'node' : m[7] ? 'num' : 'fn';
    out += `<span class="k-${c}">${t}</span>`;
    last = re.lastIndex;
  }
  return out + esc(src.slice(last));
}
// Bloc de code. Les indentations utilisent de vraies tabulations (obligatoire en GDScript).
function code(src, lang = 'GDScript', file = '') {
  src = src.replace(/^\n/, '').replace(/\s+$/, '').replace(/^(    )+/gm, m => '\t'.repeat(m.length / 4));
  const body = lang === 'GDScript' ? hlGD(src) : esc(src);
  return `<pre class="code"><span class="lang">${lang}${file ? ' · ' + file : ''}</span><button class="copy" data-copy>📋 Copier</button><code>${body}</code></pre>`;
}
