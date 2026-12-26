/* ===== MONDE 2 : Le Désert d'Ambre ===== */
const W2 = {
  id: 2, nom: "Le Désert d'Ambre", court: 'Désert', ico: 'scarabee', boss: 'le Sphinx des Sables', bossIco: 'scarabee',
  sous: 'Dunes brûlantes, pyramides oubliées et créatures mythiques',
  intro: "Ouf, quelle chaleur ! Et quel silence... Dans le Désert d'Ambre, même le vent ne fait plus de bruit : la musique a disparu. Sa rune est au fond d'une pyramide si grande qu'elle ne tient pas dans un seul écran. Il va nous falloir une <b>caméra</b>, des <b>portes</b> entre les salles, et une <b>mémoire</b> qui voyage avec toi !",
  histoire: `<p>Autrefois, ce royaume chantait jour et nuit. Griffons, chats géants aux yeux d'or, scarabées de bronze : tout le monde avait son instrument, et les voisins du tambour dormaient très mal. Puis l'Éclipse est passée, et les sables ont tout recouvert. Seul <b>le Sphinx des Sables</b> est resté éveillé. On dit qu'une énigme l'empêche de dormir.</p><p>Pour atteindre le Sphinx, il faudra traverser plusieurs salles de la pyramide, garder tes rubis et tes cœurs d'une salle à l'autre, et échapper aux scarabées qui te poursuivent !</p>`,
  apprendre: ['Une caméra qui suit le héros dans de grands niveaux', 'Le dessin avec des calques et des palettes chaudes', 'Une mémoire globale (Autoload) pour garder rubis et vies', 'Des portes pour passer d\'une salle à l\'autre', 'Des cœurs à l\'écran, des sons et de la musique', 'Un ennemi qui te poursuit, et l\'invincibilité après un coup'],
  bossIntro: "« Qui marche si fort dans mon silence ? Nul ne traverse mon désert sans répondre à mes énigmes. » Il te faut 6 bonnes réponses sur 8.",
  bossWin: "« Ta sagesse est grande, {PSEUDO}. » Le Sphinx s'incline, et la musique revient d'un coup (un peu fort, d'ailleurs). « Le Seigneur de l'Éclipse m'a posé une énigme que je n'ai jamais résolue : <b>qu'est-ce qui commence et ne finit jamais ?</b> Trouve la réponse, et tu sauras qui il est. » Le sable s'ouvre sur un passage vers la Jungle d'Émeraude...",
  duo: {titre: 'La course aux énigmes', html: `<p>Le parent cache 5 rubis dans une salle de la pyramide (dans Godot, pendant que {PSEUDO} ne regarde pas !). {PSEUDO} doit tous les trouver en moins de 2 minutes. Ensuite, on échange les rôles : {PSEUDO} construit une salle piège pour le parent !</p>`},
  seances: [
  {id: '2-1', num: 1, titre: 'La caméra du voyageur', ico: 'etoile', tags: ['scene', 'niveau'],
    resume: 'Agrandir le niveau et faire suivre la caméra',
    fee: "Jusqu'ici, toute la salle tenait dans l'écran. Mais le désert est immense ! Il faut une caméra qui suive {PSEUDO} partout, comme un drone volant au-dessus de sa tête.",
    objectifs: ['Ajouter une Camera2D au héros', 'Rendre le mouvement de caméra plus doux', 'Bloquer la caméra aux bords du niveau'],
    etapes: [
      {t: 'Créer une grande salle', h: `${ol(['Duplique ta salle : dans le dock ' + E('FileSystem', 'Système de fichiers') + ', clic droit sur <code>salle_1.tscn</code> → ' + E('Duplicate...', 'Dupliquer...') + ', nomme-la <code>desert_1.tscn</code>.', 'Ouvre-la, renomme son premier node en <code>Desert1</code>, et écris <code>desert</code> dans la case <b>Cle</b> du node <code>Quete</code>.', 'Sur la carte du monde (<code>carte.tscn</code>), copie un passage avec ' + K('Ctrl', 'D') + ', pose-le sur l\'herbe et choisis <code>desert_1.tscn</code> dans <b>Vers</b>, comme à la séance 1-9. Mets <b>Salles A Finir</b> à 0.', 'Reviens dans <code>desert_1</code> et agrandis le sol : environ <b>40 × 22 tuiles</b> (deux écrans de large, deux de haut).', 'Pour l\'instant, garde les tuiles des plaines : on dessinera le désert à la séance suivante.'])}${math('Un écran fait 20 × 11 tuiles. Une salle de 40 × 22, c\'est 2 × 2 = <b>4 écrans</b> ! Sans caméra, le héros sortirait de l\'image.')}${tip('Envie que le désert ait son histoire ? Ajoute <code>desert_debut</code> et <code>desert_fin</code> dans <code>histoire.gd</code>.')}`},
      {t: 'Ajouter la caméra au héros', h: `${ol(['Ouvre <code>heros.tscn</code>. Sélectionne <code>Heros</code> et ajoute un enfant <b>Camera2D</b>.', 'Lance le jeu depuis <code>desert_1</code> (' + K('F6') + ') : la caméra suit le héros ! 🎥'])}
        ${M.godot({tree: [['CharacterBody2D', 'Heros', 0, 'script'], ['AnimatedSprite2D', 'AnimatedSprite2D', 1], ['CollisionShape2D', 'CollisionShape2D', 1], ['Camera2D', 'Camera2D', 1, 'sel']], sceneTab: 'heros', insp: {type: 'Camera2D', props: [['#', 'Camera2D'], ['Enabled', '☑'], ['Zoom', 'x 1  y 1'], ['#', 'Limit'], ['Left', '-10000000'], ['Top', '-10000000'], ['#', 'Position Smoothing'], ['Enabled', '☑ On', true], ['Speed', '6', true]]}, hl: ['inspector'], notes: ['Les réglages de la ' + E('Camera2D', 'Caméra 2D') + ' : ' + E('Position Smoothing', 'Lissage de position') + ' rend le mouvement plus doux.']})}
        ${info('Parce que la caméra est un <b>enfant</b> du héros, elle se déplace avec lui automatiquement. C\'est toute la magie de l\'arbre des nodes : les enfants suivent leur parent !')}`},
      {t: 'Une caméra plus douce', h: `<p>Dans l'${E('Inspector', 'Inspecteur')} de la caméra, ouvre ${E('Position Smoothing', 'Lissage de position')} : coche ${E('Enabled', 'Activé')} et règle ${E('Speed', 'Vitesse')} sur <b>6</b>. Teste : la caméra « glisse » derrière le héros au lieu d'être collée à lui.</p>${tip('Essaie plusieurs valeurs : 2 (très doux, presque flottant), 6 (agréable), 15 (rapide). Les créateurs de jeux passent beaucoup de temps sur ces petits réglages : on appelle ça le « game feel ».')}`},
      {t: 'Empêcher la caméra de montrer le vide', h: `<p>Quand le héros va près du bord, la caméra montre du gris au-delà de la salle. On va lui donner des <b>limites</b>, calculées automatiquement d'après les tuiles peintes. Attache un script <code>scripts/salle.gd</code> au node racine (le premier) de <code>desert_1</code> :</p>
        ${code(`
extends Node2D

func _ready() -> void:
    regler_camera()

func regler_camera() -> void:
    # La zone où il y a des tuiles (en nombre de cases)
    var zone: Rect2i = $Sol.get_used_rect()
    var taille: int = $Sol.tile_set.tile_size.x   # 16 pixels
    var cam: Camera2D = $Heros/Camera2D
    cam.limit_left = zone.position.x * taille
    cam.limit_top = zone.position.y * taille
    cam.limit_right = zone.end.x * taille
    cam.limit_bottom = zone.end.y * taille
`, 'GDScript', 'scripts/salle.gd')}
        ${math('<code>get_used_rect()</code> renvoie un rectangle en <b>cases</b>. Pour obtenir des <b>pixels</b>, on multiplie par 16. Par exemple, la case 40 correspond à 40 × 16 = 640 pixels.')}
        ${warn('Ce script suppose que tes nodes s\'appellent exactement <code>Sol</code> et <code>Heros</code>. Si tu les as nommés autrement, change les noms après le <code>$</code> !')}<p>La caméra est maintenant dans <b>toutes</b> tes scènes, puisqu'elle est dans le héros. Glisse donc aussi <code>salle.gd</code> sur le premier node de la carte et de tes autres salles, dans la case ${E('Script', 'Script')}. C'est du recyclage !</p>`}
    ],
    defi: {t: 'Le zoom du désert', h: '<p>Quand le héros entre dans une grande zone vide du désert, la caméra doit <b>dézoomer</b> doucement (zoom 0,75) pour montrer plus de paysage. Utilise un Area2D !</p>', indice: 'Crée un Area2D avec une grande forme. Dans <code>body_entered</code>, récupère la caméra du héros (<code>body.get_node("Camera2D")</code>) et utilise <code>create_tween().tween_property(cam, "zoom", Vector2(0.75, 0.75), 1.0)</code>. Fais l\'inverse dans <code>body_exited</code>.', solution: code(`
extends Area2D

func _on_body_entered(body: Node2D) -> void:
    if body.is_in_group("joueur"):
        var cam: Camera2D = body.get_node("Camera2D")
        create_tween().tween_property(cam, "zoom", Vector2(0.75, 0.75), 1.0)

func _on_body_exited(body: Node2D) -> void:
    if body.is_in_group("joueur"):
        var cam: Camera2D = body.get_node("Camera2D")
        create_tween().tween_property(cam, "zoom", Vector2.ONE, 1.0)`) + '<p>Nécessite le groupe « joueur » (séance 2-4). En attendant, tester avec <code>body.name == "Heros"</code>.</p>'},
    coffre: {t: 'Les écrans qui défilent', h: 'Dans certains jeux d\'aventure rétro, la caméra ne suivait pas le héros : l\'écran « glissait » d\'un coup vers le suivant quand on atteignait le bord. C\'était plus simple pour les vieilles consoles. Tu pourras essayer cette technique au défi bonus du monde 5 !'},
    bilan: ['Une Camera2D enfant du héros le suit partout', 'Position Smoothing pour un mouvement doux', 'Les limites empêchent de voir hors du niveau']},
  {id: '2-2', num: 2, titre: 'Peindre le désert : calques et palettes', ico: 'scarabee', tags: ['dessin'],
    resume: 'Les calques, l\'outil Shading et des tuiles de sable et de pyramide',
    fee: "Le désert a ses propres couleurs : ocre, ambre, orange brûlé, et des ombres violettes. Aujourd'hui, tu deviens un vrai artiste avec les <b>calques</b> : comme des feuilles transparentes empilées.",
    objectifs: ['Comprendre et utiliser les calques (' + E('layers', 'calques') + ')', 'Utiliser l\'outil ' + E('Shading', 'Ombrage'), 'Créer un tileset de désert et une créature mythique'],
    etapes: [
      {t: 'Les calques, des feuilles transparentes', h: `<p>Dans la ${E('Timeline', 'Ligne de temps')}, clique sur <b>+</b> à côté des calques pour en ajouter un. Chaque calque est une feuille transparente : tu peux dessiner le <b>sol</b> sur un calque et les <b>détails</b> sur un autre. Si tu rates les détails, le sol n'est pas abîmé !</p>
        ${M.pixelorama({art: 'scarabee', layers: ['Sol', 'Ombres', 'Détails'], frames: 1, size: '64×32', hl: ['timeline'], palette: ['#1d1530', '#5a2a3a', '#c25e14', '#e0a050', '#f0c070', '#ffe0a0', '#fff4c0', '#8a5cd0', '#3d7bff', '#4fd65a', '#24903a', '#7a4a2a', '#ff9a3c', '#ffd84a', '#ffffff', '#b8233a'], notes: ['Les calques s\'empilent : celui du haut de la liste est dessiné par-dessus les autres. L\'œil 👁 cache un calque, le cadenas 🔒 le protège.']})}
        ${tip('Double-clique sur le nom d\'un calque pour le renommer (ou ' + K('F2') + '). Donne toujours des noms clairs !')}`},
      {t: 'Une palette de désert', h: `<p>Crée une nouvelle palette : dans le panneau ${E('Palettes', 'Palettes')}, clique sur la petite palette marquée d'un <b>+</b>, tout à droite (${E('Create a new palette', 'Créer une nouvelle palette')}), et donne-lui un nom. Ensuite, choisis une couleur et clique sur <b>+</b>, à gauche, pour la ranger dedans. Ajoute ces couleurs :</p>
        <div class="row">${['#5a2a3a', '#8a5cd0', '#c25e14', '#e0a050', '#f0c070', '#ffe0a0', '#fff4c0'].map(c => `<span style="display:inline-block;width:42px;height:42px;background:${c};border:3px solid #1d1530;border-radius:4px" title="${c}"></span>`).join('')}</div>
        ${info('Astuce d\'artiste : les ombres du sable ne sont pas grises, mais <b>violettes</b> ou <b>rouge foncé</b>. Les couleurs chaudes (orange) et froides (violet) se mettent en valeur entre elles.')}`},
      {t: 'L\'outil Shading (ombrage)', h: `<p>L'outil ${E('Shading', 'Ombrage')} (${K('U')}) éclaircit ou assombrit les pixels sur lesquels tu passes. Avec le clic gauche il éclaircit, et tu peux régler le clic droit pour assombrir. Dans ses ${E('Tool Options', 'Options de l\'outil')}, choisis le mode <b>Color Replace</b> : il passe alors d'une couleur de ta palette à la suivante. Parfait pour faire des dunes !</p>`},
      {t: 'Le tileset du désert', h: `<p>Comme pour les plaines (toile <b>64 × 32</b>, grille 16 × 16), dessine 8 tuiles : sable, sable ridé, pierre de pyramide, pierre fissurée, palmier (bas), cactus, sol de dalles dorées, et une statue. Exporte <code>tuiles_desert.png</code>.</p>${ol(['Dans Godot, ouvre <code>desert_1.tscn</code>, sélectionne <code>Sol</code>.', 'Dans l\'onglet ' + E('TileSet', 'Jeu de tuiles') + ', glisse le nouveau PNG sous le premier : un TileSet peut contenir plusieurs planches (on les appelle des ' + E('atlas', 'atlas') + '). Godot propose de créer les tuiles : réponds ' + E('Yes', 'Oui') + '.', 'Peins la collision sur les tuiles solides, puis repeins ta salle en désert !'])}${tip('Dans le jeu, le désert commence tout gris, comme les autres salles : ramasse ses rubis pour voir tes couleurs !')}`},
      {t: 'Une créature mythique', h: `<p>Crée une créature originale du désert en <b>16 × 16</b> ou <b>32 × 32</b> : un griffon, un chat-lion ailé, un serpent à plumes... Utilise au moins 2 calques. On s'en servira comme décor animé, ou comme ennemi plus tard !</p><div class="center">${spriteSVG('scarabee', 80)}</div>${tip('Pour inventer une créature, mélange deux animaux : tête d\'un animal + corps d\'un autre + un élément magique (ailes, gemme sur le front, queue en flamme). Note tes idées dans ton <a href="#profil">carnet d\'idées</a> !')}`}
    ],
    defi: {t: 'Le mirage', h: '<p>Dessine une animation de <b>4 images</b> pour une tuile d\'eau d\'oasis qui scintille. Dans Godot, une tuile peut être animée : dans l\'onglet TileSet, mode ' + E('Select', 'Sélection') + ', sélectionne la tuile et règle ' + E('Animation', 'Animation') + ' → ' + E('Columns', 'Colonnes') + ' et ' + E('Frames Count', 'Nombre d\'images') + '.</p>', indice: 'Les 4 images doivent être côte à côte dans ton tileset, sur la même ligne. Godot a déjà créé une tuile sur chaque case : supprime d\'abord les 3 tuiles qui suivent la première (onglet TileSet, mode ' + E('Setup', 'Configuration') + ', clic droit sur la tuile → ' + E('Delete', 'Supprimer') + '). Puis, sur la première tuile : Columns = 4 et Frames Count = 4.', solution: 'Ajouter dans le PNG du tileset une ligne de 4 tuiles d\'eau consécutives (64 × 16). Dans l\'éditeur TileSet, mode Select, cliquer sur la 1re tuile ; dans l\'inspecteur de tuile : Animation → Columns = 4, Separation (0,0), Speed = 4 FPS, Frames Count = 4. Les 3 tuiles suivantes doivent être vides de tuiles « créées » (Godot les réserve alors à l\'animation).'},
    coffre: {t: 'Les pyramides de pixels', h: 'Pour donner l\'impression d\'un énorme monument, les artistes de jeux rétro répètent la même tuile de pierre des dizaines de fois, en ajoutant juste quelques tuiles « fissurées » au hasard. Ton œil ne remarque pas la répétition !'},
    bilan: ['Les calques séparent les parties d\'un dessin', 'Ombres colorées (violet) plutôt que grises', 'Un TileSet peut contenir plusieurs atlas']},
  {id: '2-3', num: 3, titre: 'Le grimoire de mémoire (Autoload)', ico: 'parchemin', tags: ['code', 'scene'],
    resume: 'Créer un script global qui garde les rubis et les vies',
    fee: "Problème : quand on change de salle, Godot efface tout et oublie tes rubis ! Il nous faut un grimoire magique qui ne s'efface jamais : un script <b>Autoload</b>. Il existe en permanence, quelle que soit la salle.",
    objectifs: ['Comprendre ce qu\'est un Autoload', 'Créer le script Global avec rubis et vies', 'Créer tes propres signaux'],
    etapes: [
      {t: 'Créer le script Global', h: `${ol(['Dans le dock ' + E('FileSystem', 'Système de fichiers') + ', clic droit sur le dossier <code>scripts</code> → ' + E('Create New', 'Créer nouveau') + ' → ' + E('Script...', 'Script...') + '.', E('Inherits', 'Hérite de') + ' : <code>Node</code>. Nom : <code>global.gd</code>. Clique sur ' + E('Create', 'Créer') + '.'])}
        ${code(`
extends Node

# Les signaux préviennent tout le jeu quand une valeur change
signal rubis_change(total: int)
signal vies_change(total: int)

var vies_max: int = 3

var rubis: int = 0:
    set(valeur):
        rubis = valeur
        rubis_change.emit(rubis)

var vies: int = 3:
    set(valeur):
        vies = clampi(valeur, 0, vies_max)
        vies_change.emit(vies)

# Le nom du point d'arrivée dans la prochaine salle (séance suivante)
var porte_arrivee: String = ""
`, 'GDScript', 'scripts/global.gd')}
        ${info('Le bloc <code>set(valeur):</code> s\'appelle un ' + G('setter', 'setter') + '. Il s\'exécute <b>à chaque fois</b> qu\'on change la variable. Ici, il envoie un signal pour dire « hé, le nombre de rubis a changé ! ».')}
        ${math('<code>clampi(valeur, 0, vies_max)</code> « coince » la valeur entre 0 et 3 : si on essaie de mettre −1, on obtient 0 ; si on essaie 5, on obtient 3.')}`},
      {t: 'L\'enregistrer comme Autoload', h: `${ol(['Menu ' + E('Project', 'Projet') + ' → ' + E('Project Settings...', 'Paramètres du projet...') + ' → onglet ' + E('Globals', 'Globaux') + ' → sous-onglet ' + E('Autoload', 'Chargement automatique') + '.', 'Clique sur ' + E('Select Script/Scene', 'Choisir un script ou une scène') + ' et choisis <code>scripts/global.gd</code>.', 'Une ligne <code>Global</code> apparaît sous <code>Aventure</code>. Godot a trouvé le nom tout seul, à partir du nom du fichier !'])}
        ${M.dialog({title: 'Project Settings (project.godot)', rows: [['#tabs', ['General', 'Input Map', 'Localization', 'Globals', 'Addons'], 3], ['#tabs', ['Autoload', 'Shader Globals', 'Groups'], 0], ['#html', '<span style="background:#3c4352;padding:2px 8px;border-radius:3px">Select Script/Scene</span>'], ['#list', ['Aventure · res://scripts/aventure.gd · ☑ Enable', 'Global · res://scripts/global.gd · ☑ Enable'], 1]], buttons: ['Close']})}
        ${info('Maintenant, depuis <b>n\'importe quel</b> script, tu peux écrire <code>Global.rubis</code> ou <code>Global.vies</code>. Pratique !')}`},
      {t: 'Le héros utilise le grimoire', h: `<p>Dans <code>heros.gd</code>, <b>supprime</b> les lignes <code>var rubis</code>, <code>var vies</code> et <code>@export var label_rubis</code>. Remplace <code>ramasser_rubis</code> et <code>prendre_degats</code> par ces trois fonctions :</p>
        ${code(`
func ramasser_rubis(nombre: int = 1) -> void:
    Global.rubis += nombre

func prendre_degats(quantite: int) -> void:
    Global.vies -= quantite
    modulate = Color.RED
    create_tween().tween_property(self, "modulate", Color.WHITE, 0.4)
    if Global.vies <= 0:
        mourir()

func mourir() -> void:
    Global.vies = Global.vies_max   # on repart avec toutes ses vies
    Global.rubis = 0                # ... mais sans ses rubis !
    get_tree().call_deferred("reload_current_scene")
`, 'GDScript', 'heros.gd (nouvelle version)')}
        ${info('<code>nombre: int = 1</code> veut dire : « si on ne précise rien, nombre vaut 1 ». Ça s\'appelle une valeur par défaut. Comme ça, les anciens rubis qui appellent <code>ramasser_rubis()</code> sans rien marchent encore.')}`},
      {t: 'Un HUD qui écoute les signaux', h: `<p>On va faire du compteur une scène à part, qu'on pourra mettre dans toutes les salles.</p>${ol(['Dans <code>salle_1</code>, clic droit sur le node <code>HUD</code> → ' + E('Save Branch as Scene', 'Enregistrer la branche comme scène') + ' → <code>scenes/hud.tscn</code>.', 'Ouvre <code>hud.tscn</code>, attache un script <code>scripts/hud.gd</code> au node <code>HUD</code> :'])}
        ${code(`
extends CanvasLayer

@onready var label_rubis: Label = $LabelRubis

func _ready() -> void:
    # On s'abonne aux signaux du grimoire
    Global.rubis_change.connect(_on_rubis_change)
    _on_rubis_change(Global.rubis)   # affichage de départ

func _on_rubis_change(total: int) -> void:
    label_rubis.text = "Rubis : " + str(total)
`, 'GDScript', 'scripts/hud.gd')}
        <p>Dans <b>chaque autre salle</b> (<code>salle_2</code>, <code>salle_3</code>, <code>desert_1</code> et les tiennes), l'ancien compteur ne sert plus : supprime le node <code>HUD</code>, puis glisse <code>hud.tscn</code> à sa place. Tu peux aussi en mettre un sur la carte. Teste : le compteur marche partout !</p>
        ${fig(`<svg viewBox="0 0 330 110" width="330" style="font-family:Pixelify,sans-serif"><rect width="330" height="110" fill="#fffdf4"/><rect x="10" y="35" width="90" height="40" rx="6" fill="#ffd84a" stroke="#1d1530" stroke-width="2"/><text x="55" y="60" text-anchor="middle" font-size="13">Rubis</text><rect x="125" y="35" width="80" height="40" rx="6" fill="#b07aff" stroke="#1d1530" stroke-width="2"/><text x="165" y="53" text-anchor="middle" font-size="12" fill="#fff">Global</text><text x="165" y="68" text-anchor="middle" font-size="10" fill="#fff">rubis += 1</text><rect x="235" y="35" width="85" height="40" rx="6" fill="#62e6ff" stroke="#1d1530" stroke-width="2"/><text x="277" y="60" text-anchor="middle" font-size="13">HUD</text><path d="M100,55 L122,55" stroke="#1d1530" stroke-width="2" marker-end="url(#a1)"/><path d="M205,55 L232,55" stroke="#e0344b" stroke-width="3" stroke-dasharray="4 2" marker-end="url(#a1)"/><text x="218" y="28" text-anchor="middle" font-size="10" fill="#e0344b">📶 rubis_change</text><defs><marker id="a1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8z" fill="#1d1530"/></marker></defs></svg>`, 'Le rubis modifie Global, et Global prévient le HUD avec un signal')}`}
    ],
    defi: {t: 'Le record de rubis', h: '<p>Ajoute dans Global une variable <code>record</code> : le plus grand nombre de rubis jamais atteint. Affiche-le dans le HUD sous la forme « Record : 12 ».</p>', indice: 'Dans le setter de <code>rubis</code>, ajoute un <code>if rubis &gt; record:</code>. Et crée un signal <code>record_change</code> pour le HUD, ou affiche les deux dans <code>_on_rubis_change</code>.', solution: code(`
# global.gd
var record: int = 0
var rubis: int = 0:
    set(valeur):
        rubis = valeur
        if rubis > record:
            record = rubis
        rubis_change.emit(rubis)

# hud.gd
func _on_rubis_change(total: int) -> void:
    label_rubis.text = "Rubis : " + str(total) + "   Record : " + str(Global.record)`)},
    coffre: {t: 'Le « singleton »', h: 'Les programmeurs appellent un objet unique, accessible de partout, un <i>singleton</i> (« célibataire » en anglais, car il est tout seul de son espèce !). C\'est exactement ce qu\'est ton Global.'},
    bilan: ['Un Autoload existe tout le temps, dans toutes les scènes', 'Un setter s\'exécute à chaque changement de variable', 'signal + emit() + connect() : la communication entre nodes']},
  {id: '2-4', num: 4, titre: 'Les portes de la pyramide', ico: 'cle', tags: ['scene', 'code', 'niveau'],
    resume: 'Passer d\'une salle à l\'autre et arriver au bon endroit',
    fee: "Une pyramide, c'est un labyrinthe de salles ! On va créer une porte magique réutilisable : tu la poses, tu lui dis où elle mène, et hop, le tour est joué.",
    objectifs: ['Mettre le héros dans un groupe', 'Créer une scène Porte réutilisable', 'Faire apparaître le héros au bon endroit dans la nouvelle salle'],
    etapes: [
      {t: 'Le groupe « joueur »', h: `<p>Un ${G('groupe', 'groupe')} est une étiquette qu'on colle sur des nodes. Ça permet de demander « est-ce que tu es le joueur ? » sans connaître son nom.</p>${ol(['Ouvre <code>heros.tscn</code>, sélectionne <code>Heros</code>.', 'Dans le panneau de droite, onglet ' + E('Groups', 'Groupes') + ', clique sur <b>+</b>, écris <code>joueur</code> et valide.'])}${M.godot({tree: [['CharacterBody2D', 'Heros', 0, 'sel script'], ['AnimatedSprite2D', 'AnimatedSprite2D', 1], ['CollisionShape2D', 'CollisionShape2D', 1], ['Camera2D', 'Camera2D', 1]], sceneTab: 'heros', rightTab: 'Groups', groups: ['joueur'], hl: ['inspector'], notes: ['L\'onglet ' + E('Groups', 'Groupes') + ' : le héros porte maintenant l\'étiquette « joueur ».']})}`},
      {t: 'La scène Porte', h: `${ol(['Nouvelle scène : <b>Area2D</b> nommé <code>Porte</code>, avec un <b>CollisionShape2D</b> (rectangle de 16 × 16).', 'Ajoute un Sprite2D si tu veux une image (une porte, un escalier, un trou dans le sable...).', 'Attache le script <code>scripts/porte.gd</code>, et connecte son signal <code>body_entered</code>.'])}
        ${code(`
extends Area2D

@export_file("*.tscn") var scene_cible: String   # la salle où mène la porte
@export var arrivee: String = ""                  # le point d'arrivée là-bas

func _on_body_entered(body: Node2D) -> void:
    if body.is_in_group("joueur"):
        Global.porte_arrivee = arrivee
        get_tree().call_deferred("change_scene_to_file", scene_cible)
`, 'GDScript', 'scripts/porte.gd')}
        ${info('<code>@export_file("*.tscn")</code> crée dans l\'' + E('Inspector', 'Inspecteur') + ' une case avec un bouton 📁 pour choisir un fichier de scène. Plus besoin de taper le chemin à la main !')}`},
      {t: 'Les points d\'arrivée', h: `<p>Dans chaque salle, on place des repères invisibles là où le héros doit apparaître.</p>${ol(['Crée une deuxième salle <code>desert_2.tscn</code> (duplique <code>desert_1</code>, change le décor, et écris <code>desert_2</code> dans la case <b>Cle</b> de <code>Quete</code>).', 'Dans chaque salle, ajoute un <b>Marker2D</b> à côté de chaque porte. Nomme-les clairement, par exemple <code>DepuisDesert1</code>.', 'Place une Porte dans <code>desert_1</code> : ' + E('Scene Cible', 'Scène cible') + ' = <code>desert_2.tscn</code>, ' + E('Arrivee', 'Arrivée') + ' = <code>DepuisDesert1</code>.', 'Fais pareil dans l\'autre sens.'])}
        ${warn('Place le Marker2D <b>à au moins une tuile</b> de la porte ! Sinon le héros apparaît <i>dans</i> la porte d\'arrivée... et repart aussitôt. Un aller-retour infini !')}`},
      {t: 'Placer le héros à l\'arrivée', h: `<p>Tu as déjà des passages, qui partent toujours de la carte. Les portes, elles, relient deux salles directement. Complète <code>salle.gd</code> (le script commun à toutes les salles) :</p>${code(`
extends Node2D

func _ready() -> void:
    placer_heros()
    regler_camera()

func placer_heros() -> void:
    var nom := Global.porte_arrivee
    if nom != "" and has_node(nom):
        $Heros.position = get_node(nom).position
    Global.porte_arrivee = ""
`, 'GDScript', 'scripts/salle.gd (ajout)')}
        <p>Vérifie que <code>salle.gd</code> est bien attaché au node racine de <b>chaque</b> salle. Lance le jeu et passe d'une salle à l'autre : tes rubis sont toujours là ! 🎉</p>
        ${tip('La fonction <code>regler_camera()</code> de la séance 1 est toujours en dessous : garde-la !')}`}
    ],
    defi: {t: 'La porte verrouillée par les rubis', h: '<p>Crée une porte qui ne s\'ouvre que si tu as <b>au moins 10 rubis</b>. Sinon, affiche « Il te faut 10 rubis » dans le panneau Output.</p>', indice: 'Ajoute à <code>porte.gd</code> une variable <code>@export var rubis_requis: int = 0</code>, et un <code>if Global.rubis &lt; rubis_requis:</code> avec un <code>return</code> avant de changer de scène.', solution: code(`
@export var rubis_requis: int = 0

func _on_body_entered(body: Node2D) -> void:
    if not body.is_in_group("joueur"):
        return
    if Global.rubis < rubis_requis:
        print("Il te faut ", rubis_requis, " rubis pour passer !")
        return
    Global.rubis -= rubis_requis   # optionnel : la porte « coûte » des rubis
    Global.porte_arrivee = arrivee
    get_tree().call_deferred("change_scene_to_file", scene_cible)`)},
    coffre: {t: 'Les jeux « metroidvania »', h: 'Certains jeux sont construits comme d\'immenses réseaux de salles où des portes restent fermées jusqu\'à ce qu\'on trouve le bon objet. Ce genre a même un nom, inventé par les joueurs : les « metroidvania ». Avec tes portes, tu peux déjà en faire un !'},
    bilan: ['Les groupes étiquettent les nodes', 'change_scene_to_file() pour changer de salle', 'Global garde les infos entre deux salles']},
  {id: '2-5', num: 5, titre: 'Les cœurs du héros', ico: 'coeur', tags: ['ui', 'dessin', 'code'],
    resume: 'Afficher les vies avec des cœurs et des boucles',
    fee: "Afficher « Vies : 3 », c'est bien, mais trois petits cœurs rouges, c'est beaucoup plus classe ! Aujourd'hui, tu découvres aussi les <b>boucles</b> : l'art de répéter une action sans écrire 50 fois la même ligne.",
    objectifs: ['Dessiner un cœur et une icône de rubis pour le HUD', 'Organiser l\'interface avec des conteneurs', 'Utiliser une boucle <code>for</code>'],
    etapes: [
      {t: 'Dessiner les icônes', h: `<p>Dans Pixelorama, dessine un cœur plein en <b>16 × 16</b> (ou 8 × 8 pour un style très rétro), puis un petit rubis. Exporte <code>coeur.png</code> et <code>icone_rubis.png</code>.</p><div class="center">${spriteSVG('coeur', 64)} ${spriteSVG('rubis', 64)}</div>`},
      {t: 'Les conteneurs magiques', h: `<p>Les nodes verts sont des nodes d'${G('interface', 'control')} (${E('Control', 'Contrôle')}). Certains rangent leurs enfants automatiquement :</p>${tbl(['Node', 'Il range ses enfants...'], [['<b>HBoxContainer</b>', 'en ligne, de gauche à droite'], ['<b>VBoxContainer</b>', 'en colonne, de haut en bas'], ['<b>MarginContainer</b>', 'avec une marge autour'], ['<b>GridContainer</b>', 'en grille (utile pour un inventaire)']])}
        ${ol(['Ouvre <code>hud.tscn</code>. Ajoute à <code>HUD</code> un <b>HBoxContainer</b> nommé <code>Coeurs</code>, en haut à gauche.', 'Ajoute-lui 3 enfants <b>TextureRect</b>. Pour chacun, glisse <code>coeur.png</code> dans sa propriété ' + E('Texture', 'Texture') + '.', 'Déplace <code>LabelRubis</code> en dessous, et ajoute un TextureRect avec l\'icône de rubis à côté.'])}
        ${M.godot({tree: [['CanvasLayer', 'HUD', 0, 'script'], ['HBoxContainer', 'Coeurs', 1, 'sel'], ['TextureRect', 'TextureRect', 2], ['TextureRect', 'TextureRect2', 2], ['TextureRect', 'TextureRect3', 2], ['TextureRect', 'IconeRubis', 1], ['Label', 'LabelRubis', 1]], sceneTab: 'hud', view: `<div style="position:absolute;left:66px;top:46px;display:flex;gap:2px">${spriteSVG('coeur', 14)}${spriteSVG('coeur', 14)}${spriteSVG('coeur', 14)}</div><div style="position:absolute;left:66px;top:64px;color:#fff;font-size:10px">${spriteSVG('rubis', 12)} Rubis : 0</div>`, hl: ['scene', 'viewport'], notes: ['L\'arbre du HUD : les cœurs sont rangés dans un HBoxContainer.', 'Le résultat dans la vue 2D, en haut à gauche de l\'écran du jeu.']})}`},
      {t: 'Une boucle pour les cœurs', h: `${code(`
@onready var coeurs: HBoxContainer = $Coeurs

func _ready() -> void:
    Global.rubis_change.connect(_on_rubis_change)
    Global.vies_change.connect(_on_vies_change)
    _on_rubis_change(Global.rubis)
    _on_vies_change(Global.vies)

func _on_vies_change(total: int) -> void:
    # Pour chaque cœur (numéro 0, 1, 2...), on l'affiche ou on le cache
    for i in coeurs.get_child_count():
        coeurs.get_child(i).visible = i < total
`, 'GDScript', 'scripts/hud.gd (ajouts)')}
        ${info('<code>for i in 3:</code> répète le bloc 3 fois, avec <code>i</code> qui vaut 0, puis 1, puis 2. En informatique, on commence presque toujours à compter à <b>0</b> !')}
        ${fig(`<svg viewBox="0 0 300 80" width="300" style="font-family:Pixelify,sans-serif"><rect width="300" height="80" fill="#fffdf4"/>${[0, 1, 2].map(i => `<g transform="translate(${30 + i * 90},10)">${spriteSVG('coeur', 32).replace('<svg', `<svg x="0" y="0" opacity="${i < 2 ? 1 : .2}"`)}<text x="16" y="52" text-anchor="middle" font-size="12">i = ${i}</text><text x="16" y="66" text-anchor="middle" font-size="11" fill="${i < 2 ? '#2fa84f' : '#e0344b'}">${i} &lt; 2 ? ${i < 2 ? 'oui' : 'non'}</text></g>`).join('')}</svg>`, 'Avec 2 vies : les cœurs n° 0 et 1 sont visibles, le n° 2 est caché')}`},
      {t: 'Une potion de soin', h: `<p>Crée une scène <code>potion.tscn</code> (comme le rubis : Area2D + sprite + collision), avec ce script :</p>${code(`
extends Area2D

func _on_body_entered(body: Node2D) -> void:
    if body.is_in_group("joueur") and Global.vies < Global.vies_max:
        Global.vies += 1
        queue_free()
`, 'GDScript', 'scripts/potion.gd')}
        ${info('Grâce au setter de Global, le HUD se met à jour tout seul ! Et grâce à <code>clampi</code>, impossible de dépasser 3 vies.')}`}
    ],
    defi: {t: 'Le cœur bonus', h: '<p>Crée un objet rare qui augmente le <b>maximum</b> de vies de 1 (et remplit toutes les vies). Le HUD doit alors afficher 4 cœurs !</p>', indice: 'Augmente <code>Global.vies_max</code>. Dans le HUD, au lieu d\'avoir 3 TextureRect fixes, tu peux en créer avec <code>TextureRect.new()</code> dans la boucle, ou en avoir préparé 8 cachés. Pense à envoyer un signal quand vies_max change.', solution: code(`
# global.gd : un setter aussi sur vies_max
var vies_max: int = 3:
    set(valeur):
        vies_max = valeur
        vies_change.emit(vies)

# reliquat.gd (Area2D)
func _on_body_entered(body: Node2D) -> void:
    if body.is_in_group("joueur"):
        Global.vies_max += 1
        Global.vies = Global.vies_max
        queue_free()

# hud.gd : préparer 8 TextureRect dans Coeurs, puis
func _on_vies_change(total: int) -> void:
    for i in coeurs.get_child_count():
        var c := coeurs.get_child(i)
        c.visible = i < Global.vies_max
        c.modulate.a = 1.0 if i < total else 0.25   # cœur vide = transparent`)},
    coffre: {t: 'Le moitié de cœur', h: 'Dans certains jeux, un coup enlève seulement un demi-cœur. L\'astuce : compter les vies en « demi-cœurs » (6 au lieu de 3) et dessiner 3 images de cœur : plein, moitié, vide !'},
    bilan: ['Les conteneurs rangent l\'interface tout seuls', 'for i in n : répéter n fois, en comptant à partir de 0', 'Les setters + signaux mettent le HUD à jour automatiquement']},
  {id: '2-6', num: 6, titre: 'La musique des dunes', ico: 'etoile', tags: ['son'],
    resume: 'Créer des bruitages 8-bit, jouer des sons et une musique en boucle',
    fee: "Un jeu sans son, c'est comme un gâteau sans sucre ! Le désert a perdu sa musique ? Alors on va en fabriquer. Il existe des outils gratuits pour créer des bruitages rétro en un clic, et même composer tes propres morceaux.",
    objectifs: ['Créer des bruitages avec un générateur 8-bit', 'Jouer un son quand on ramasse un rubis', 'Mettre une musique de fond qui tourne en boucle'],
    etapes: [
      {t: 'Fabriquer des bruitages', h: `<p>Avec un adulte, ouvre un générateur de sons rétro gratuit dans le navigateur, par exemple <b>jsfxr</b> (<code>sfxr.me</code>). Clique sur les boutons ${E('Pickup/Coin', 'Ramassage/Pièce')}, ${E('Hit/Hurt', 'Coup/Blessure')}, ${E('Jump', 'Saut')}... jusqu'à trouver un son qui te plaît, puis exporte-le en <code>.wav</code>.</p>${ul(['<code>rubis.wav</code> : un « bling » joyeux', '<code>aie.wav</code> : un son de coup', '<code>porte.wav</code> : un « whoosh »'])}${tip('Glisse les fichiers dans le dossier <code>sons</code> de Godot.')}`},
      {t: 'Composer une musique', h: `<p>Pour la musique, essaie <b>BeepBox</b> (<code>beepbox.co</code>), un séquenceur chiptune gratuit dans le navigateur : tu cliques sur une grille pour placer les notes. Exporte en <code>.wav</code> ou <code>.ogg</code>.</p>${info('Pas d\'inspiration ? Le site <b>OpenGameArt</b> propose des musiques gratuites. Choisis celles marquées <b>CC0</b> : tu peux les utiliser sans rien demander. Sinon, note le nom de l\'auteur pour tes crédits de fin.')}${tip('Une gamme qui sonne « désert » : utilise des notes un peu mystérieuses, comme la gamme mineure harmonique. Dans BeepBox, essaie le réglage ' + E('Scale', 'Gamme') + ' → « Harmonic Minor ».')}`},
      {t: 'Jouer un son quand on ramasse un rubis', h: `${ol(['Dans <code>heros.tscn</code>, ajoute un enfant <b>AudioStreamPlayer</b> nommé <code>SonRubis</code>. Glisse <code>rubis.wav</code> dans sa propriété ' + E('Stream', 'Flux') + '.', 'Dans <code>heros.gd</code> :'])}${code(`
func ramasser_rubis(nombre: int = 1) -> void:
    Global.rubis += nombre
    $SonRubis.play()
`, 'GDScript', 'heros.gd')}${info('Pourquoi mettre le son dans le héros et pas dans le rubis ? Parce que le rubis se supprime (<code>queue_free()</code>) tout de suite... et son son serait coupé avec lui !')}`},
      {t: 'La musique de fond en boucle', h: `${ol(['Sélectionne ta musique dans le dock ' + E('FileSystem', 'Système de fichiers') + ', puis ouvre l\'onglet ' + E('Import', 'Importer') + ' (à côté de ' + E('Scene', 'Scène') + ').', 'Coche ' + E('Loop', 'Boucle') + ' (pour un .ogg) ou règle ' + E('Loop Mode', 'Mode de boucle') + ' sur <b>Forward</b> (pour un .wav), puis clique sur ' + E('Reimport', 'Réimporter') + '.', 'Dans <code>desert_1</code>, ajoute un <b>AudioStreamPlayer</b> nommé <code>Musique</code>, glisse ta musique dans ' + E('Stream', 'Flux') + ', et coche ' + E('Autoplay', 'Lecture automatique') + '.'])}
        ${tip('La musique est trop forte ? Règle ' + E('Volume dB', 'Volume en décibels') + ' sur −10. Les décibels (dB) sont bizarres : 0 = volume normal, −6 = environ deux fois moins fort, et on ne va presque jamais au-dessus de 0.')}`},
      {t: 'Les bus audio : la table de mixage', h: `<p>Ouvre le panneau ${E('Audio', 'Audio')} en bas. C'est une table de mixage comme celle des DJ ! Clique sur ${E('Add Bus', 'Ajouter un bus')} deux fois et nomme les bus <code>Musique</code> et <code>Effets</code>.</p>${ol(['Pour chaque AudioStreamPlayer de musique, règle ' + E('Bus', 'Bus') + ' = <code>Musique</code>.', 'Pour les bruitages, ' + E('Bus', 'Bus') + ' = <code>Effets</code>.'])}${info('Au monde 4, on fera un menu ' + E('Options', 'Options') + ' avec un curseur pour le volume de la musique et un autre pour les effets. C\'est grâce aux bus !')}`}
    ],
    defi: {t: 'Des pas dans le sable', h: '<p>Joue un petit son de pas à <b>chaque fois</b> que le héros change d\'image dans son animation de marche (pas en continu !).</p>', indice: 'L\'AnimatedSprite2D a un signal <code>frame_changed</code>. Connecte-le au héros, et joue le son seulement si le héros bouge (<code>velocity != Vector2.ZERO</code>).', solution: code(`
func _on_animated_sprite_2d_frame_changed() -> void:
    if velocity != Vector2.ZERO:
        $SonPas.pitch_scale = randf_range(0.9, 1.1)   # un son jamais tout à fait pareil
        $SonPas.play()`) + '<p>Ajouter un AudioStreamPlayer « SonPas » (bus Effets, volume −12 dB) et connecter le signal frame_changed de l\'AnimatedSprite2D au Heros.</p>'},
    coffre: {t: 'Les sons des vieilles consoles', h: 'Les consoles 8 bits avaient seulement 4 ou 5 « voix » : 2 sons carrés, 1 triangle et 1 bruit. Tous les compositeurs de l\'époque devaient créer leurs musiques avec ça. Les sons de ce guide (activables en haut à droite) sont fabriqués de la même façon !'},
    bilan: ['AudioStreamPlayer joue un son avec play()', 'L\'onglet Import permet de mettre une musique en boucle', 'Les bus audio séparent musique et effets']},
  {id: '2-7', num: 7, titre: 'Le scarabée chasseur', ico: 'scarabee', tags: ['ia', 'code', 'maths'],
    resume: 'Un ennemi qui te voit et te poursuit',
    fee: "Le slime faisait des allers-retours sans réfléchir. Les scarabées de bronze, eux, ont des yeux ! Quand tu entres dans leur champ de vision, ils te foncent dessus. Brrr...",
    objectifs: ['Créer une zone de vision avec un Area2D', 'Calculer la direction vers le héros', 'Réutiliser la zone de dégâts'],
    etapes: [
      {t: 'Dessiner et créer le scarabée', h: `<p>Dessine un scarabée vu de dessus (2 images de marche, pattes alternées). Crée la scène <code>scarabee.tscn</code> sur le modèle du slime :</p>${M.godot({tree: [['CharacterBody2D', 'Scarabee', 0, 'script'], ['AnimatedSprite2D', 'AnimatedSprite2D', 1], ['CollisionShape2D', 'CollisionShape2D', 1], ['Area2D', 'ZoneDegats', 1, 'sig'], ['CollisionShape2D', 'CollisionShape2D', 2], ['Area2D', 'ZoneVision', 1, 'sel sig'], ['CollisionShape2D', 'CollisionShape2D', 2]], sceneTab: 'scarabee', view: `<div style="position:absolute;left:44px;top:24px;width:80px;height:80px;border-radius:50%;border:1px dashed #ffd84a;background:#ffd84a22"></div><div style="position:absolute;left:76px;top:56px">${spriteSVG('scarabee', 16)}</div>`, hl: ['scene', 'viewport'], notes: ['Une nouvelle zone : <code>ZoneVision</code>, avec un grand cercle.', 'Le cercle jaune : tout ce qui entre dedans est « vu » par le scarabée.']})}`},
      {t: 'Le code de la poursuite', h: `${code(`
extends CharacterBody2D

@export var vitesse: float = 45.0
var cible: Node2D = null   # null veut dire « personne »

func _physics_process(_delta: float) -> void:
    if cible:
        # La flèche qui va du scarabée vers la cible
        var direction := global_position.direction_to(cible.global_position)
        velocity = direction * vitesse
        $AnimatedSprite2D.rotation = direction.angle() + PI / 2
    else:
        velocity = Vector2.ZERO
    move_and_slide()

func _on_zone_vision_body_entered(body: Node2D) -> void:
    if body.is_in_group("joueur"):
        cible = body

func _on_zone_vision_body_exited(body: Node2D) -> void:
    if body == cible:
        cible = null

func _on_zone_degats_body_entered(body: Node2D) -> void:
    if body.has_method("prendre_degats"):
        body.prendre_degats(1)
`, 'GDScript', 'scripts/scarabee.gd')}
        ${math('<code>direction_to()</code> calcule la flèche de longueur 1 qui pointe d\'un point vers un autre. Si le héros est pile à droite, c\'est (1 ; 0). En diagonale en bas à gauche, environ (−0,71 ; 0,71). Et <code>angle()</code> transforme cette flèche en angle, pour tourner l\'image du scarabée dans la bonne direction !')}
        ${info('<code>global_position</code> est la position dans le <b>monde</b>, alors que <code>position</code> est la position par rapport au parent. Pour comparer deux objets qui n\'ont pas le même parent, on utilise toujours <code>global_position</code>.')}`},
      {t: 'Tester et régler', h: `${ol(['Place 2 ou 3 scarabées dans le désert, en ' + E('Motion Mode', 'Mode de mouvement') + ' <b>Floating</b>.', 'Active ' + E('Debug', 'Débogage') + ' → ' + E('Visible Collision Shapes', 'Formes de collision visibles') + ' pour voir les zones de vision.', 'Ajuste la taille de la zone de vision et la vitesse : le scarabée doit être dangereux mais pas imbattable. Le héros va à 80 : un scarabée à 45 est plus lent, on peut le semer !'])}${tip('Règle d\'or du ' + E('game design', 'conception de jeu') + ' : un ennemi doit toujours laisser une chance au joueur. Ici, il est plus lent que toi et ne voit pas très loin.')}`},
      {t: 'Rendre le scarabée plus vivant', h: `<p>Quand il ne voit personne, le scarabée pourrait se promener au hasard. On va utiliser un node <b>Timer</b> (minuteur) qui « sonne » toutes les 2 secondes.</p>${ol(['Ajoute au <code>Scarabee</code> un enfant <b>Timer</b> nommé <code>TimerErrance</code>. Dans l\'' + E('Inspector', 'Inspecteur') + ' : ' + E('Wait Time', 'Temps d\'attente') + ' = 2, coche ' + E('Autostart', 'Démarrage automatique') + '.', 'Connecte son signal <code>timeout</code> au scarabée.'])}${code(`
var errance := Vector2.ZERO

func _on_timer_errance_timeout() -> void:
    # Une direction au hasard, à petite vitesse
    errance = Vector2.from_angle(randf() * TAU) * 15.0
`, 'GDScript', 'scarabee.gd (ajout)')}
        <p>Et dans <code>_physics_process</code>, remplace <code>velocity = Vector2.ZERO</code> par <code>velocity = errance</code>.</p>
        ${info('Un ' + G('Timer', 'timer') + ' compte le temps et émet le signal <code>timeout</code> quand il arrive à zéro. Sans ' + E('One Shot', 'Une seule fois') + ', il recommence tout seul. <code>TAU</code> est un tour complet (environ 6,28) : <code>randf() * TAU</code> donne un angle au hasard.')}`}
  ],
    defi: {t: 'Le scarabée qui abandonne', h: '<p>Si le scarabée te poursuit pendant plus de <b>4 secondes</b>, il se fatigue et retourne à sa position de départ.</p>', indice: 'Mémorise la position de départ dans <code>_ready()</code>. Compte le temps de poursuite avec une variable que tu augmentes de <code>delta</code> à chaque image (n\'oublie pas d\'enlever le tiret bas de <code>_delta</code>).', solution: code(`
var depart: Vector2
var temps_poursuite: float = 0.0
var fatigue: bool = false

func _ready() -> void:
    depart = global_position

func _physics_process(delta: float) -> void:
    if fatigue:
        velocity = global_position.direction_to(depart) * vitesse
        if global_position.distance_to(depart) < 2.0:
            fatigue = false
    elif cible:
        temps_poursuite += delta
        velocity = global_position.direction_to(cible.global_position) * vitesse
        if temps_poursuite > 4.0:
            fatigue = true
            cible = null
            temps_poursuite = 0.0
    else:
        velocity = errance
    move_and_slide()`)},
    coffre: {t: 'L\'intelligence des fantômes', h: 'Dans un très célèbre jeu de labyrinthe des années 80, chaque fantôme avait une « personnalité » différente : l\'un te poursuivait directement, un autre essayait de te couper la route, un troisième errait au hasard. Avec quelques lignes, ils semblaient vraiment intelligents !'},
    bilan: ['Une zone de vision avec un grand Area2D', 'direction_to() pour viser une cible', 'Un Timer qui sonne régulièrement (timeout)']},
  {id: '2-8', num: 8, titre: 'Invincible ! Clignotement et recul', ico: 'coeur', tags: ['code', 'effets', 'physique'],
    resume: 'Le héros clignote, recule et devient invincible un instant après un coup',
    fee: "Tu as remarqué ? Quand deux ennemis te touchent presque en même temps, ou quand tu ressors puis rentres dans un ennemi, tu perds tes vies à toute vitesse. Et rien ne montre que tu as été touché ! Les jeux pro donnent au héros une seconde d'<b>invincibilité</b>, avec un clignotement et un petit recul. On va faire pareil !",
    objectifs: ['Rendre le héros invincible pendant 1 seconde', 'Le faire clignoter avec un Tween', 'Le faire reculer quand il est touché'],
    etapes: [
      {t: 'Les Tweens : des animations en code', h: `<p>Un ${G('Tween', 'tween')} fait changer une valeur <b>petit à petit</b> au lieu d'un coup. Par exemple, faire passer la transparence de 1 (visible) à 0,2 (presque invisible) en 0,08 seconde.</p>${fig(`<svg viewBox="0 0 300 70" width="300" style="font-family:Pixelify,sans-serif"><rect width="300" height="70" fill="#fffdf4"/>${[1, .8, .6, .4, .2, .4, .6, .8, 1].map((a, i) => `<g transform="translate(${8 + i * 32},8)" opacity="${a}">${spriteSVG('heros', 28).replace('<svg', '<svg x="0" y="0"')}</g>`).join('')}<text x="150" y="62" text-anchor="middle" font-size="11">modulate:a de 1 → 0,2 → 1, en boucle</text></svg>`, 'Le clignotement, image par image')}`},
      {t: 'Le code de l\'invincibilité', h: `${code(`
var invincible: bool = false
var recul := Vector2.ZERO

func prendre_degats(quantite: int, depuis: Vector2 = Vector2.ZERO) -> void:
    if invincible:
        return            # pendant l'invincibilité, on ignore les coups
    Global.vies -= quantite
    if Global.vies <= 0:
        mourir()
        return
    # Le recul : une poussée à l'opposé de l'ennemi
    if depuis != Vector2.ZERO:
        recul = depuis.direction_to(global_position) * 220
    devenir_invincible()

func devenir_invincible() -> void:
    invincible = true
    var t := create_tween().set_loops(5)
    t.tween_property(anim, "modulate:a", 0.2, 0.08)
    t.tween_property(anim, "modulate:a", 1.0, 0.08)
    $TimerInvincible.start()
    await $TimerInvincible.timeout
    invincible = false
`, 'GDScript', 'heros.gd (nouvelle version de prendre_degats)')}
        <p>Ajoute au héros un enfant <b>Timer</b> nommé <code>TimerInvincible</code> : ${E('Wait Time', 'Temps d\'attente')} = 0,8 et coche ${E('One Shot', 'Une seule fois')}.</p>
        ${info('<code>await</code> veut dire « attends que ce soit fini ». La fonction se met en pause jusqu\'à ce que le minuteur sonne, pendant que le reste du jeu continue normalement.')}`},
      {t: 'Appliquer le recul', h: `<p>Modifie <code>_physics_process</code> du héros (attention, on utilise maintenant <code>delta</code> sans tiret bas) :</p>${code(`
func _physics_process(delta: float) -> void:
    var direction := Input.get_vector("gauche", "droite", "haut", "bas")
    velocity = direction * vitesse + recul
    # Le recul diminue petit à petit jusqu'à zéro
    recul = recul.move_toward(Vector2.ZERO, 900 * delta)
    move_and_slide()
    mettre_a_jour_animation(direction)
`, 'GDScript', 'heros.gd')}
        <p>Enfin, dans les scripts du slime, du scarabée et de ton monstre, envoie ta position : <code>body.prendre_degats(1, global_position)</code>.</p>
        ${math('<code>move_toward(Vector2.ZERO, 900 * delta)</code> rapproche le recul de zéro de 900 pixels par seconde. Comme <code>delta</code> ≈ 1/60 de seconde, ça fait 15 pixels/seconde de moins à chaque image. Le recul de 220 dure donc environ un quart de seconde.')}`},
      {t: 'Tester et peaufiner', h: `${ol(['Lance le jeu et laisse un scarabée te toucher : tu dois reculer, clignoter, et ne perdre qu\'une seule vie.', 'Ajoute au héros un ' + E('AudioStreamPlayer', 'Lecteur audio') + ' nommé <code>SonAie</code> avec <code>aie.wav</code> (bus Effets), et écris <code>$SonAie.play()</code> dans <code>prendre_degats</code>, juste après <code>Global.vies -= quantite</code>.', 'Essaie de changer la force du recul (220) et la durée (0,8) jusqu\'à ce que ce soit agréable.'])}${fee('Le Sphinx t\'attend, {PSEUDO} ! Tu as maintenant un vrai jeu d\'aventure avec plusieurs salles, une caméra, des cœurs, des sons et des ennemis malins. Révise bien les séances du désert avant le combat d\'énigmes !')}`},
      {t: 'Point de contrôle : le script du héros', h: `<p>Le script du héros a beaucoup changé dans ce monde : les rubis et les vies sont partis dans <code>Global</code>, et il y a maintenant l\'invincibilité et le recul. Vérifie que le tien ressemble à celui-ci.</p>${controle('heros.gd à la fin du monde 2', CK_HEROS_2, 'scripts/heros.gd')}${info('Ce script utilise trois nodes enfants du héros : <code>SonRubis</code>, <code>SonAie</code> (deux AudioStreamPlayer) et <code>TimerInvincible</code>. Vérifie leurs noms dans le dock ' + E('Scene', 'Scène') + ' : une majuscule de travers et Godot ne les trouve pas !')}`}
    ],
    defi: {t: 'L\'écran qui rougit', h: '<p>Quand le héros est touché, fais devenir tout l\'écran légèrement <b>rouge</b> pendant un instant. Utilise un ColorRect dans le HUD.</p>', indice: 'Ajoute au HUD un ColorRect qui couvre tout l\'écran (' + E('Anchors Preset', 'Préréglage d\'ancres') + ' → ' + E('Full Rect', 'Rectangle complet') + '), rouge et transparent (alpha 0). Règle son ' + E('Mouse Filter', 'Filtre souris') + ' sur Ignore. Dans Global, crée un signal <code>touche</code> que le héros émet ; le HUD fait un tween de l\'alpha 0 → 0,4 → 0.', solution: code(`
# global.gd
signal touche

# heros.gd, dans prendre_degats après Global.vies -= quantite
Global.touche.emit()

# hud.gd
@onready var flash: ColorRect = $Flash

func _ready() -> void:
    Global.touche.connect(_on_touche)
    # ... (le reste ne change pas)

func _on_touche() -> void:
    var t := create_tween()
    t.tween_property(flash, "color:a", 0.4, 0.05)
    t.tween_property(flash, "color:a", 0.0, 0.3)`)},
    coffre: {t: 'Les « i-frames »', h: 'Les créateurs de jeux appellent ces moments d\'invincibilité des <i>i-frames</i> (pour <i>invincibility frames</i>, « images d\'invincibilité »). Dans certains jeux d\'action, les meilleurs joueurs les utilisent pour traverser les attaques des boss !'},
    bilan: ['Un Tween anime une propriété en douceur', 'Une variable booléenne (vrai/faux) pour l\'invincibilité', 'move_toward() pour diminuer une valeur petit à petit']}
  ],
  quiz: [
    {q: 'Pour que la caméra suive le héros, on la place...', c: ['dans la salle, n\'importe où', 'comme enfant du héros', 'dans le HUD', 'dans Global'], ok: 1, e: 'Les enfants suivent leur parent : la caméra enfant du héros le suit partout.'},
    {q: 'À quoi sert un Autoload (le script Global) ?', c: ['À charger les images plus vite', 'À garder des informations quand on change de salle', 'À dessiner le HUD', 'À créer des tuiles'], ok: 1, e: 'Un Autoload existe en permanence, il n\'est pas effacé quand on change de scène.'},
    {q: 'Que fait rubis_change.emit(rubis) ?', c: ['Il supprime un rubis', 'Il envoie un signal pour prévenir les autres nodes', 'Il joue un son', 'Il sauvegarde le jeu'], ok: 1, e: 'emit() « fait sonner » le signal ; tous ceux qui l\'ont connecté sont prévenus.'},
    {q: 'Combien de fois s\'exécute « for i in 4: » et quelles valeurs prend i ?', c: ['4 fois : 1, 2, 3, 4', '4 fois : 0, 1, 2, 3', '3 fois : 0, 1, 2', '5 fois : 0 à 4'], ok: 1, e: 'On compte à partir de 0 : 0, 1, 2, 3, soit 4 fois.'},
    {q: 'Pourquoi le son du rubis est-il dans le héros et pas dans le rubis ?', c: ['Parce que le rubis est supprimé et son son serait coupé', 'Parce que les rubis ne peuvent pas avoir d\'enfant', 'Parce que c\'est plus joli', 'C\'est obligatoire dans Godot'], ok: 0, e: 'queue_free() supprime le rubis et tous ses enfants, y compris un son en train de jouer.'},
    {q: '<code>global_position.direction_to(cible.global_position)</code> donne...', c: ['la distance en pixels', 'une flèche de longueur 1 vers la cible', 'la position de la cible', 'un angle en degrés'], ok: 1, e: 'C\'est un vecteur direction (longueur 1), qu\'on multiplie ensuite par la vitesse.'},
    {q: 'Que veut dire « await $TimerInvincible.timeout » ?', c: ['Arrêter tout le jeu', 'Attendre que le minuteur sonne avant de continuer cette fonction', 'Supprimer le minuteur', 'Accélérer le jeu'], ok: 1, e: 'await met la fonction en pause, le reste du jeu continue de tourner.'},
    {q: 'Où place-t-on le Marker2D d\'arrivée par rapport à une porte ?', c: ['Pile sur la porte', 'À au moins une tuile de la porte', 'Hors de l\'écran', 'Dans le HUD'], ok: 1, e: 'Sinon le héros apparaît dans la porte et repart aussitôt dans l\'autre salle !'}
  ]
};
