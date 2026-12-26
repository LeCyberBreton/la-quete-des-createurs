/* ===== ESPACE PARENT : notes techniques ===== */
const PARENT_HTML = `
<div class="card"><h2>🧭 Comment accompagner</h2>
${ul(['<b>Laissez-le conduire.</b> Mettez-vous à côté, pas au clavier. Le meilleur réflexe : « Qu\'est-ce que tu crois qu\'il se passe ? » plutôt que la réponse.',
'<b>Les erreurs font partie du jeu.</b> Une erreur rouge dans Godot n\'est pas un échec : c\'est un indice. Lisez le message ensemble, la ligne indiquée est souvent la bonne.',
'<b>Indices et solutions.</b> Les indices sont gratuits : demander de l\'aide n\'est jamais puni. Les solutions des défis ne s\'affichent qu\'avec votre code : utilisez-les pour le débloquer après un vrai effort, pas avant.',
'<b>Le jeu marche dès le premier jour.</b> Au monde 1, l\'enfant transforme un jeu Godot complet au lieu de partir d\'une page blanche. S\'il casse tout, retéléchargez un jeu de départ (séance 1-1) dans un autre dossier : rien n\'est perdu, et il peut comparer.',
'<b>Une séance = environ 30 minutes.</b> Le rappel de pause se déclenche par défaut après 60 minutes. Mieux vaut s\'arrêter sur une réussite que sur un blocage.',
'<b>Célébrez.</b> Chaque fin de monde mérite d\'être jouée en famille. Les défis à deux (+50 XP) sont faits pour ça.',
'<b>La progression n\'est que dans ce navigateur.</b> Pensez à exporter la progression (Profil) avant de changer d\'appareil, et de temps en temps comme sauvegarde.'])}
</div>

<div class="card"><h2>🐍 GDScript pour un développeur Python</h2>
<p>GDScript est très proche de Python : indentation significative, <code>:</code> en fin de bloc, typage dynamique optionnel. Les différences qui piègent :</p>
${tbl(['Python', 'GDScript (Godot 4.8)', 'Remarque'], [
['<code>x = 3</code>', '<code>var x = 3</code> / <code>var x := 3</code>', '<code>:=</code> infère et fige le type. On l\'utilise partout dans le guide.'],
['<code>def f(a: int) -> None:</code>', '<code>func f(a: int) -> void:</code>', 'Annotations réellement vérifiées (erreur à l\'analyse ou à l\'exécution).'],
['<code>class Foo:</code> + module', 'Un fichier .gd <b>est</b> une classe ; <code>class_name Objet</code> la rend globale', '<code>extends CharacterBody2D</code> en tête de fichier = héritage.'],
['<code>None</code>, <code>True</code>, <code>and</code>', '<code>null</code>, <code>true</code>, <code>and</code> / <code>&&</code>', ''],
['<code>list</code>, <code>dict</code>', '<code>Array</code>, <code>Dictionary</code>, typés : <code>Array[String]</code>, <code>Dictionary[String, int]</code>', 'Passés par référence, comme en Python. <code>duplicate()</code> pour copier.'],
['<code>for i in range(5)</code>', '<code>for i in 5:</code> ou <code>range(5)</code>', ''],
['<code>x if c else y</code>', '<code>x if c else y</code>', 'Identique.'],
['<code>match</code> (3.10+)', '<code>match</code>', 'Pas de fall-through ; motifs littéraux, tableaux, dictionnaires.'],
['<code>async</code>/<code>await</code>', '<code>await signal</code> (coroutines)', 'Une fonction qui contient <code>await</code> devient une coroutine ; l\'appelant continue sans attendre s\'il n\'utilise pas lui-même <code>await</code>.'],
['<code>@property</code> + setter', '<code>var x: set(v): ...</code>', 'Utilisé dans l\'autoload Global pour émettre des signaux.'],
['Observateur / callbacks', '<code>signal</code>, <code>.emit()</code>, <code>.connect(callable)</code>', 'Le cœur de l\'architecture Godot.'],
['<code>print</code>, <code>f"{x}"</code>', '<code>print(a, b)</code>, <code>"%d" % x</code>, <code>"{0}".format([x])</code>', 'Pas de f-strings.'],
['Entiers illimités, <code>7 / 2 == 3.5</code>', 'int 64 bits, <code>7 / 2 == 3</code>', 'Division entière entre int ! <code>7 / 2.0</code> pour un float.']])}
${warn('<b>Tabulations.</b> Godot indente avec des tabulations par défaut. Mélanger espaces et tabulations provoque des erreurs d\'analyse. Le bouton « Copier » du guide convertit les blocs de 4 espaces en tabulations.')}
</div>

<div class="card"><h2>🏗️ L\'architecture du projet</h2>
${ul(['<b>Nodes et scènes.</b> Une scène (.tscn) est un arbre de nodes réutilisable, l\'équivalent d\'un composant. Le jeu est une composition de scènes : <code>heros.tscn</code>, <code>slime.tscn</code>, <code>salle_1.tscn</code>... Chaque script est attaché à la racine de sa scène.',
'<b>« Call down, signal up ».</b> Un parent appelle les méthodes de ses enfants ; un enfant ne connaît pas son parent, il émet un signal. C\'est la règle suivie dans tout le guide.',
'<b>Autoload <code>Global</code>.</b> Singleton qui survit aux changements de scène : vies, rubis, inventaire, équipement, sauvegarde. Les setters émettent des signaux que le HUD écoute. Autres autoloads : <code>Aventure</code> (fourni avec le jeu de départ : bulles d\'histoire, salles finies), puis <code>Dialogue</code> et <code>Transition</code>.',
'<b>Resources.</b> Au monde 6, objets, recettes et sorts sont des <code>Resource</code> avec <code>class_name</code> (données éditables dans l\'Inspector, fichiers .tres). C\'est l\'équivalent de dataclasses sérialisées.',
'<b>Groupes.</b> Étiquettes de nodes (<code>joueur</code>, <code>ennemis</code>, <code>camera</code>) pour l\'identification et l\'appel en masse (<code>call_group</code>).',
'<b>Calques de collision.</b> 1 monde, 2 joueur, 3 ennemis, 4 tirs. <code>collision_layer</code> = « je suis sur », <code>collision_mask</code> = « je détecte ».'])}
${code(`res://
├─ art/        # PNG exportés depuis Pixelorama (+ .pxo sources)
├─ scenes/     # heros.tscn, salles/, ennemis/, ui/
├─ scripts/    # global.gd, heros.gd, ...
├─ donnees/    # objets/, recettes/, sorts/ (.tres, monde 6)
└─ sons/       # .wav (effets) et .ogg (musiques)`, 'Arborescence', 'projet')}
</div>

<div class="card"><h2>⚠️ Les pièges classiques (et leur cause)</h2>
${tbl(['Symptôme', 'Cause'], [
['Sprites flous', 'Filtre de texture : <code>Default Texture Filter = Nearest</code> dans Project Settings (séance 1-4 ; déjà réglé dans le jeu de départ).'],
['Animation dans le désordre', 'Export Pixelorama en <i>Orientation = Columns</i> (remplissage colonne par colonne, champ « Rows: »). Il faut <i>Orientation = Rows</i> + « Columns: N » pour un ordre de lecture compatible avec le découpage SpriteFrames.'],
['Après le monde 4, plus rien ne se ramasse', 'Le héros passe sur la couche de collision 2 ; les Area2D gardent par défaut <code>collision_mask = 1</code>. Il faut cocher le bit 2 dans le masque de chaque zone qui détecte le joueur.'],
['Deux <code>func _ready()</code> ou <code>_process()</code> dans un script', 'Les ajouts successifs du guide peuvent pousser à recréer une fonction existante. Erreur d\'analyse « Function already exists » : fusionner les corps. Les « points de contrôle » (fin des mondes 1, 2, 3, 4 et 6) donnent les scripts complets.'],
['« Can\'t change this state while flushing queries »', 'Modifier l\'arbre ou la physique dans un callback de collision. Solution : <code>call_deferred()</code> / <code>set_deferred()</code>.'],
['« Invalid access to property on a base object of type null instance »', 'Chemin <code>$Node</code> faux, ou accès avant <code>_ready()</code>. D\'où <code>@onready</code>.'],
['Erreur de reprise après <code>await create_timer()</code>', 'Le node a été libéré pendant l\'attente. Le guide utilise des nodes <code>Timer</code> enfants pour les ennemis.'],
['Le jeu ne réagit plus en pause', '<code>process_mode</code> : le menu pause et les autoloads d\'interface sont en <code>Always</code>.'],
['Touches ZQSD affichées en WASD', 'Normal : l\'Input Map enregistre les <i>physical keycodes</i> (position QWERTY).'],
['Sauvegarde qui renvoie des floats', 'JSON ne connaît que les nombres flottants : conversion <code>int()</code> au chargement (séance 4-6).'],
['Le jeu s\'ouvre dans l\'onglet Game', 'Depuis Godot 4.x, le jeu s\'exécute intégré à l\'éditeur par défaut. Réglable dans l\'onglet Game (bouton à trois points ⋮).']])}
</div>

<div class="card"><h2>🔧 Outils et bonnes pratiques</h2>
${ul(['<b>Débogueur.</b> Points d\'arrêt (clic dans la marge du script), dock ' + E('Debugger', 'Débogueur') + ' : pile, variables, onglet ' + E('Remote', 'Distant') + ' du dock Scene pour inspecter l\'arbre en cours d\'exécution.',
'<b>Gestion de version.</b> Un dépôt git est une bonne idée dès le monde 2. Godot propose de générer le <code>.gitignore</code> à la création du projet (Version Control Metadata : Git). Le dossier <code>.godot/</code> (cache d\'import) ne se versionne pas.',
'<b>Typage.</b> Le guide type les variables (<code>:=</code>, <code>: int</code>) pour profiter de l\'autocomplétion et d\'erreurs plus claires. L\'avertissement <code>UNTYPED_DECLARATION</code> peut être activé dans Project Settings → Debug → GDScript pour aller plus loin.',
'<b>Export Windows.</b> Il faut les modèles d\'export de la même version (Editor → Manage Export Templates). Un .exe non signé déclenche Windows SmartScreen chez les autres : « Informations complémentaires → Exécuter quand même ».',
'<b>Licences.</b> Godot (MIT) et Pixelorama (MIT) sont libres et gratuits. Les sons de jsfxr et BeepBox appartiennent à celui qui les crée. Pour des ressources externes, privilégiez CC0 et notez les auteurs dans les crédits.',
'<b>Partage en ligne.</b> Si vous publiez sur itch.io, le compte doit être celui d\'un adulte (conditions d\'utilisation). Vous pouvez publier en « restreint » pour ne partager qu\'avec la famille.'])}
</div>

<div class="card"><h2>🗺️ Vue d\'ensemble du parcours</h2>
${tbl(['Monde', 'Pixelorama', 'Godot / GDScript'], [
['1. Plaines de l\'Aube', 'Retoucher une planche, dessiner, animer, exporter', 'Modifier un jeu complet : Inspector, TileMapLayer, scripts, instances, Area2D, signaux, carte du monde, dialogues'],
['2. Désert d\'Ambre', 'Calques, palettes, ombrage', 'Camera2D, autoload, setters, changement de scène, HUD, audio, poursuite IA, Timer'],
['3. Jungle d\'Émeraude', 'Animation d\'attaque', 'Machine à états (enum), hitbox, instanciation, dialogues (await), inventaire Dictionary, Y-sort'],
['4. Néo-Lumen', 'Néon, tramage, police pixel', 'Interface (Control, Theme), menus, pause, AnimationPlayer, sauvegarde JSON, ConfigFile, calques de collision'],
['5. Pics de Givre', 'Palette froide, particules', 'RayCast2D, énigmes, Custom Data des tuiles, CPUParticles2D, lumières 2D, game feel'],
['6. Tour des Arcanes', 'Icônes d\'objets', 'Resources personnalisées, inventaire en grille, crafting, équipement, sorts, fusion'],
['7. Citadelle de l\'Éclipse', 'Grand sprite multi-calques', 'IA de boss, motifs de tirs trigonométriques, cinématique, crédits, export .exe'],
['Bonus', '—', 'Manette, actions ui_, détection d\'appareil, vibrations']])}
</div>`;
