import base64
import json
import pathlib
import re
import sys

src = pathlib.Path(__file__).parent / 'src'

def b64(f):
    return base64.b64encode((src/f).read_bytes()).decode()

css = (src/'style.css').read_text(encoding='utf-8').replace('__PIXELIFY__', b64('pixelify.woff2')).replace('__PRESS__', b64('press.woff2'))
order = ['sprites.js','decors.js','helpers.js','mockups.js','demos.js','prologue.js','depart.js','checkpoints.js','schemas.js','schemas-suite.js'] + [f for f in ['w1.js','w2.js','w3.js','w4.js','w5.js','w6.js','w7.js','bonus.js','gloss.js','cheats.js','parent.js'] if (src/f).exists()]
# The starter game, a Godot project that the page turns into a ZIP file.
start = src.parent/'depart'
# Its font is Press Start 2P, shared as published, with its license.
files = {f.relative_to(start).as_posix(): f.read_text(encoding='utf-8') for f in sorted(start.rglob('*')) if f.is_file()}
# The address of its authors stays in the font itself, as for the header of the page.
licence = (src.parent.parent/'LICENSES'/'OFL-1.1-press-start-2p.txt').read_text(encoding='utf-8')
files['art/police-licence.txt'] = re.sub(r' \([^()\s]+@[^()\s]+\)', '', licence, count=1)
js = f"const DEPART = {json.dumps(files, ensure_ascii=False)};\n"
js += f"const DEPART_POLICE = '{b64('press.woff2')}';\n"
# The screenshots, with the numbered frames drawn over them (GUI-044).
shots = src.parent/'captures'
marks = json.loads((shots/'reperes.json').read_text(encoding='utf-8'))
for name, views in marks.items():
    for i, view in enumerate(views, 1):
        view['src'] = b64(shots/f'{name}-{i}.webp')
js += f"const CAPTURES = {json.dumps(marks, separators=(',', ':'))};\n"
# The buttons of both programs, shown inside the sentences.
icons = {p.stem: b64(p) for p in sorted((shots/'icones').glob('*.webp'))}
js += f"const ICONES = {json.dumps(icons, separators=(',', ':'))};\n"
js += '\n'.join((src/f).read_text(encoding='utf-8') for f in order)
worlds = [w for w in ['W1','W2','W3','W4','W5','W6','W7','WB'] if f"const {w} =" in js]
js += f"\nconst WORLDS = [{','.join(worlds)}];\n"
if 'const GLOSS' not in js:
    js += "const GLOSS = [];\n"
if 'const CHEATS' not in js:
    js += "const CHEATS = [];\n"
if 'const PARENT_HTML' not in js:
    js += "const PARENT_HTML = '';\n"
js += (src/'app.js').read_text(encoding='utf-8')
# The page is shared on its own: it must carry its licenses, fonts included (GUI-043).
ofl = (src.parent.parent/'LICENSES'/'OFL-1.1-pixelify-sans.txt').read_text(encoding='utf-8')
ofl = ofl[ofl.index('SIL OPEN FONT LICENSE Version 1.1'):].strip()
# The screenshots show two MIT programs: their notices travel with the page (GUI-044).
mit = (src.parent.parent/'LICENSES'/'MIT.txt').read_text(encoding='utf-8')
mit = mit[mit.index('Permission is hereby granted'):].strip()
notice = f'''<!--
La Quête des Créateurs. Copyright (C) 2026 LeCyberBreton
Sources et licences : https://github.com/LeCyberBreton/la-quete-des-createurs
Code : AGPL-3.0-only, sans aucune garantie. https://www.gnu.org/licenses/agpl-3.0.html
Textes et illustrations, au choix : AGPL-3.0-only (ci-dessus) ou CC BY-SA 4.0.
https://creativecommons.org/licenses/by-sa/4.0/
Exemples de code montrés dans les séances : CC0 1.0, réutilisables sans condition.
https://creativecommons.org/publicdomain/zero/1.0/
Projet indépendant, sans lien officiel avec Godot ni Pixelorama.

Captures d'écran de Godot 4.8 et de Pixelorama 1.2, sous licence MIT (texte ci-dessous) :
- Godot Engine : Copyright (c) 2014-present Godot Engine contributors (see AUTHORS.md).
  Copyright (c) 2007-2014 Juan Linietsky, Ariel Manzur.
- Pixelorama : Copyright (c) 2019-present Orama Interactive and contributors

{mit}

Polices intégrées, sous licence SIL Open Font License 1.1 (texte ci-dessous) :
- Pixelify Sans : Copyright 2021 The Pixelify Sans Project Authors (https://github.com/eifetx/Pixelify-Sans)
- Press Start 2P : Copyright 2012 The Press Start 2P Project Authors, with Reserved Font Name "Press Start 2P"
  (mention complète, avec l'adresse des auteurs, dans les métadonnées de la police)

{ofl}
-->'''
html = f'''<!DOCTYPE html>
{notice}
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>La Quête des Créateurs · Godot & Pixelorama</title><meta name="theme-color" content="#0f0a24">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Ccircle cx='8' cy='8' r='6' fill='%23ffd84a'/%3E%3C/svg%3E">
<style>{css}</style></head><body>
<header id="top"><a class="logo" href="#accueil"><span id="logoimg"></span><span>La Quête des Créateurs</span></a>
<div id="xpbox"><div class="lvl"><span id="lvlname"></span><span id="xpnum"></span></div><div id="xpbar"><i></i></div></div>
<button class="tbtn" id="bsearch" title="Rechercher" aria-label="Rechercher">🔎</button><button class="tbtn" id="bsound" title="Sons" aria-label="Sons">🔊</button><button class="tbtn" id="btheme" title="Jour / nuit" aria-label="Jour ou nuit">☀️</button></header>
<main></main>
<nav id="nav"><a href="#accueil"><b data-ico="carte"></b>Carte</a><a href="#index"><b data-ico="livre"></b>Grimoire</a><a href="#bestiaire"><b data-ico="slime"></b>Bestiaire</a><a href="#pense-betes"><b data-ico="parchemin"></b>Pense-bêtes</a><a href="#profil"><b data-ico="heros"></b>Profil</a></nav>
<div id="pop"></div><div id="toast"></div><div id="modal"><div class="mbox"></div></div>
<script>{js}
document.querySelectorAll('[data-ico]').forEach(b => {{ b.innerHTML = spriteSVG(b.dataset.ico, 26); }});
document.getElementById('logoimg').outerHTML = spriteSVG('fee', 30);
</script></body></html>'''
out = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else pathlib.Path(__file__).parent / 'la-quete-des-createurs.html'
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(html, encoding='utf-8', newline='\n')
print(out, len(html)//1024, 'Ko')
