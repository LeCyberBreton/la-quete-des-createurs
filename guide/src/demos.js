/* ===== Mini-démos interactives (aucun logiciel nécessaire) ===== */
const DEMOS = {};
const demo = (name, h = '') => `<div class="card demo" data-demo="${name}" style="background:var(--soft)">${h}</div>`;
// Repère x/y : touche la grille pour voir les coordonnées
DEMOS.xy = el => {
  el.innerHTML = `<b>🎮 Démo : touche la grille pour déplacer le héros</b><div class="center" id="xyw">${M.repere({x: 6, y: 4})}</div><p class="center big pix" id="xyt">position = (96, 64)</p><p class="muted center" style="font-size:14px">Chaque case fait 16 pixels. Observe : plus tu vas à droite, plus <b>x</b> grandit. Plus tu descends, plus <b>y</b> grandit !</p>`;
  const wrap = $('#xyw', el);
  wrap.onclick = e => {
    const svg = $('svg', wrap); const r = svg.getBoundingClientRect(); const k = 336 / r.width;
    const x = Math.round(((e.clientX - r.left) * k - 32) / 16), y = Math.round(((e.clientY - r.top) * k - 24) / 16);
    if (x < 0 || y < 0 || x > 18 || y > 11) return;
    wrap.innerHTML = M.repere({x, y}); $('#xyt', el).textContent = `position = (${x * 16}, ${y * 16})`; sfx('click');
  };
};
// Vecteur de direction : manette virtuelle
DEMOS.vecteur = el => {
  el.innerHTML = `<b>🎮 Démo : la flèche magique (le vecteur direction)</b>
   <div class="row" style="justify-content:center;gap:18px;margin-top:8px">
    <div style="display:grid;grid-template-columns:repeat(3,48px);gap:4px">${['', '⬆', '', '⬅', '⏹', '➡', '', '⬇', ''].map((c, i) => c ? `<button class="btn small" data-d="${i}" style="justify-content:center;height:44px">${c}</button>` : '<span></span>').join('')}</div>
    <svg viewBox="-60 -60 120 120" width="150" height="150" style="background:#fffdf4;border:3px solid #1d1530;border-radius:8px"><line x1="-60" y1="0" x2="60" y2="0" stroke="#e0344b"/><line x1="0" y1="-60" x2="0" y2="60" stroke="#2fa84f"/><line id="vl" x1="0" y1="0" x2="0" y2="0" stroke="#3d7bff" stroke-width="5" stroke-linecap="round"/><g id="vh" transform="translate(-8,-8)">${spriteSVG('heros', 16).replace('width="16" height="16"', 'width="16" height="16"')}</g></svg></div>
   <p class="center pix big" id="vt">direction = (0, 0)<br>velocity = (0, 0)</p><p class="muted center" style="font-size:14px">Touche plusieurs fois la même flèche, ou essaie les diagonales en combinant (⬆ puis ➡). velocity = direction × vitesse (80).</p>`;
  let dx = 0, dy = 0;
  const map = {1: [0, -1], 3: [-1, 0], 5: [1, 0], 7: [0, 1], 4: [0, 0]};
  $$('[data-d]', el).forEach(b => b.onclick = () => {
    const [a, c] = map[b.dataset.d];
    if (a === 0 && c === 0) { dx = 0; dy = 0; } else { if (a) dx = a; if (c) dy = c; if (a && !c) dy = (dy && dx === a) ? dy : 0; if (c && !a) dx = (dx && dy === c) ? dx : 0; }
    let nx = dx, ny = dy; const L = Math.hypot(nx, ny); if (L > 1) { nx /= L; ny /= L; }
    $('#vl', el).setAttribute('x2', nx * 45); $('#vl', el).setAttribute('y2', ny * 45);
    $('#vh', el).setAttribute('transform', `translate(${nx * 45 - 8},${ny * 45 - 8})`);
    const f = v => (Math.round(v * 100) / 100).toString().replace('.', ',');
    $('#vt', el).innerHTML = `direction = (${f(nx)} ; ${f(ny)})<br>velocity = (${f(nx * 80)} ; ${f(ny * 80)})`; sfx('click');
  });
};
// Le Lego des nodes : arbre de scène qui s'emboîte
DEMOS.arbre = el => {
  const parts = [['CharacterBody2D', 'Heros', 'Le corps : il bouge et se cogne aux murs.'], ['AnimatedSprite2D', 'AnimatedSprite2D', 'L\'image animée : ce qu\'on voit à l\'écran.'], ['CollisionShape2D', 'CollisionShape2D', 'La forme invisible qui touche les murs.'], ['Camera2D', 'Camera2D', 'La caméra (on l\'ajoutera au monde 2).']];
  let n = 1;
  const draw = () => {
    el.innerHTML = `<b>🧩 Démo : construis le héros, bloc par bloc</b><div class="row" style="align-items:flex-start;margin-top:8px"><div style="flex:1;min-width:220px;background:#2a2f38;color:#d4d8e0;border-radius:6px;padding:8px;font-family:Segoe UI,sans-serif;font-size:14px">${parts.slice(0, n).map((p, i) => `<div style="padding-left:${i ? 18 : 0}px">${i ? '└ ' : ''}<i class="ico" style="display:inline-block;width:10px;height:10px;background:#8da5f3;border-radius:2px"></i> ${p[1]} <small style="color:#8e95a3">(${p[0]})</small></div>`).join('')}</div><div style="flex:1;min-width:200px">${parts.slice(0, n).map(p => `<div>• <b>${p[1]}</b> : ${p[2]}</div>`).join('')}</div></div>
    <div class="row" style="margin-top:8px">${n < parts.length ? `<button class="btn small" data-add>➕ Ajouter un enfant</button>` : '<span class="pix">✔ Héros complet !</span>'}<button class="btn small ghost" data-rst>↺</button></div>`;
    const a = $('[data-add]', el); if (a) a.onclick = () => { n++; sfx('ok'); draw(); };
    $('[data-rst]', el).onclick = () => { n = 1; draw(); };
  };
  draw();
};
// Simulateur de patrouille (if / else)
DEMOS.patrouille = el => {
  el.innerHTML = `<b>🎮 Démo : le slime qui patrouille</b><svg viewBox="0 0 320 60" style="width:100%;background:#7bd36b;border:3px solid #1d1530;border-radius:8px;margin-top:6px"><line x1="112" y1="0" x2="112" y2="60" stroke="#fff" stroke-dasharray="4"/><line x1="208" y1="0" x2="208" y2="60" stroke="#fff" stroke-dasharray="4"/><text x="114" y="12" font-size="9" fill="#fff">départ - 48</text><text x="162" y="56" font-size="9" fill="#fff" text-anchor="middle">départ</text><text x="206" y="12" font-size="9" fill="#fff" text-anchor="end">départ + 48</text><g id="sl">${spriteSVG('slime', 24)}</g></svg><p class="pix center" id="slt"></p>`;
  let x = 160, sens = 1;
  const step = () => {
    if (!document.body.contains(el)) return;
    x += sens * 1.5; if (x > 208) sens = -1; else if (x < 112) sens = 1;
    $('#sl', el).setAttribute('transform', `translate(${x - 12},20)`); $('#slt', el).textContent = `position.x = ${Math.round(x)}   sens = ${sens}`;
    requestAnimationFrame(step);
  };
  step();
};
function runDemos() { $$('[data-demo]').forEach(el => { const f = DEMOS[el.dataset.demo]; if (f && !el.dataset.ok) { el.dataset.ok = 1; f(el); } }); }
