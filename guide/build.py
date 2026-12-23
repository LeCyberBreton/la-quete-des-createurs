import base64, pathlib, sys
src = pathlib.Path(__file__).parent / 'src'
b64 = lambda f: base64.b64encode((src/f).read_bytes()).decode()
css = (src/'style.css').read_text(encoding='utf-8').replace('__PIXELIFY__', b64('pixelify.woff2')).replace('__PRESS__', b64('press.woff2'))
order = ['sprites.js','helpers.js','mockups.js','demos.js','checkpoints.js'] + [f for f in ['w1.js','w2.js','w3.js','w4.js','w5.js','w6.js','w7.js','bonus.js','gloss.js','cheats.js','parent.js'] if (src/f).exists()]
js = '\n'.join((src/f).read_text(encoding='utf-8') for f in order)
worlds = [w for w in ['W1','W2','W3','W4','W5','W6','W7','WB'] if f"const {w} =" in js]
js += f"\nconst WORLDS = [{','.join(worlds)}];\n"
if 'const GLOSS' not in js: js += "const GLOSS = [];\n"
if 'const CHEATS' not in js: js += "const CHEATS = [];\n"
if 'const PARENT_HTML' not in js: js += "const PARENT_HTML = '';\n"
js += (src/'app.js').read_text(encoding='utf-8')
html = f'''<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>La Quête des Créateurs · Godot & Pixelorama</title><meta name="theme-color" content="#1d1530">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Ccircle cx='8' cy='8' r='6' fill='%23ffd84a'/%3E%3C/svg%3E">
<style>{css}</style></head><body>
<header id="top"><a class="logo" href="#accueil"><span id="logoimg"></span><span>La Quête des Créateurs</span></a>
<div id="xpbox"><div class="lvl"><span id="lvlname"></span><span id="xpnum"></span></div><div id="xpbar"><i></i></div></div>
<button class="tbtn" id="bsearch" title="Rechercher" aria-label="Rechercher">🔎</button><button class="tbtn" id="bsound" title="Sons" aria-label="Sons">🔊</button><button class="tbtn" id="btheme" title="Jour / nuit" aria-label="Jour ou nuit">☀️</button></header>
<main></main>
<nav id="nav"><a href="#accueil"><b>🗺️</b>Carte</a><a href="#index"><b>📖</b>Grimoire</a><a href="#bestiaire"><b>🐉</b>Bestiaire</a><a href="#pense-betes"><b>📜</b>Pense-bêtes</a><a href="#profil"><b>🎒</b>Profil</a></nav>
<div id="pop"></div><div id="toast"></div><div id="modal"><div class="mbox"></div></div>
<script>{js}
document.getElementById('logoimg').outerHTML = spriteSVG('fee', 30);
</script></body></html>'''
out = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else pathlib.Path(__file__).parent / 'la-quete-des-createurs.html'
out.parent.mkdir(parents=True, exist_ok=True); out.write_text(html, encoding='utf-8', newline='\n')
print(out, len(html)//1024, 'Ko')
