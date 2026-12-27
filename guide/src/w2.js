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
      {t: 'Une nouvelle salle en 30 secondes', h: `${ol(['Dans le dock ' + E('FileSystem', 'Système de fichiers') + ', clic droit sur <code>scenes/salle_1.tscn</code> → ' + E('Duplicate...', 'Dupliquer...') + '. Nom : <code>desert_1.tscn</code>.', 'Ouvre la copie. Renomme le premier node en <code>Desert1</code>.', 'Clique sur <code>Quete</code>, et écris <code>desert</code> dans la case <b>Cle</b>.'])}
        ${M.schema('desert_cle', ['Le premier node a son nouveau nom.', 'Le node à choisir.', 'Le nom de l\'histoire de cette salle.'])}
        ${tip('Pour raconter une histoire dans le désert, ajoute <code>desert_debut</code> et <code>desert_fin</code> dans <code>histoire.gd</code>, comme à la séance 1-10.')}`},
      {t: 'Un passage sur la carte', h: `${ol(['Ouvre <code>carte.tscn</code>. Clic droit sur un passage → ' + E('Duplicate', 'Dupliquer') + '.', 'Pose la copie sur l\'herbe, loin des autres.', 'Règle ses trois cases dans l\'' + E('Inspector', 'Inspecteur') + '.'])}
        ${M.schema('vers_desert', ['Ton nouveau passage.', 'La salle où il mène.', 'Le nom écrit au-dessus.', '0 : il est ouvert tout de suite.'])}
        ${vois('lance le jeu avec ' + I('jouer') + ' et marche sur le passage. Te voilà dans ta nouvelle salle !')}`},
      {t: 'Pousse les murs', h: `<p>Un désert, c'est grand. Le tien fera <b>quatre écrans</b>.</p>${ol(['Ouvre <code>desert_1.tscn</code> et clique sur <code>Sol</code>.', 'Avec l\'outil rectangle de l\'onglet TileMap, peins du sol vers la <b>droite</b> et vers le <b>bas</b>. Vise environ 40 tuiles de large et 22 de haut.', 'Efface les anciens murs du milieu, puis fais le tour avec des murs.'])}
        ${M.schema('idee_ecrans', ['L\'écran que tu avais : 20 × 11 tuiles.', 'La même taille, à droite.', 'La même taille, en dessous.', 'Et le dernier coin.'])}
        ${vois('lance la salle seule avec ' + I('clap') + ' et marche vers la droite. Oups, le héros sort de l\'image ! Il lui faut une caméra.')}`},
      {t: 'La caméra qui suit', h: `${ol(['Ouvre <code>heros.tscn</code> et clique sur <code>Heros</code>.', 'Ajoute-lui un enfant avec ' + I('plus') + ' : <b>Camera2D</b>.', 'Retourne dans l\'onglet <code>desert_1</code> et relance-le avec ' + I('clap') + '.'])}
        ${warn('Tu avais déjà posé une <code>Camera2D</code> dans une salle ? Supprime-la : une seule caméra suffit, celle du héros.')}
        ${M.schema('camera', ['La caméra, rangée sous le héros. C\'est tout !'])}
        ${vois('le héros reste au milieu, et c\'est le désert qui défile. 🎥')}
        ${info('Un node enfant suit toujours son parent. Si le héros avance, sa caméra avance aussi.')}`},
      {t: 'Une caméra plus douce', h: `<p>Clique sur <code>Camera2D</code>, puis ouvre ${E('Position Smoothing', 'Lissage de position')} dans l'${E('Inspector', 'Inspecteur')}.</p>
        ${M.schema('lissage', ['Coche la case.', 'La vitesse : écris 6.'])}
        ${vois('la caméra glisse derrière le héros, comme un drone.')}
        ${tip('Essaie 2 (elle flotte), puis 15 (elle est pressée). Garde ce qui te plaît.')}`},
      {t: 'Cache le vide', h: `<p>Va dans le coin en haut à gauche : la caméra montre du gris. On lui interdit d'aller plus loin.</p>${ol(['Clique sur <code>Camera2D</code> et ouvre ' + E('Limit', 'Limite') + '.', 'À la place des énormes nombres, écris 0 dans ' + E('Left', 'Gauche') + ' et dans ' + E('Top', 'Haut') + '.'])}
        ${M.schema('limites', ['Pas plus à gauche que 0.', 'Pas plus haut que 0.'])}
        ${vois('en haut à gauche, plus de gris ! En bas à droite, il y en a encore : chaque salle a une taille différente, alors on va demander à Godot de la mesurer.')}`},
      {t: 'Godot mesure la salle', h: `<p>Attache un script au premier node de <code>desert_1</code>. Nom : <code>scripts/salle.gd</code>.</p>
        ${code(`
extends Node2D

func _ready() -> void:
    regler_camera()

func regler_camera() -> void:
    # Le rectangle où il y a des tuiles, compté en cases
    var zone: Rect2i = $Sol.get_used_rect()
    print(zone)
`, 'GDScript', 'scripts/salle.gd')}
        ${vois('dans le panneau ' + E('Output', 'Sortie') + ', une ligne comme <code>[P: (0, 0), S: (40, 22)]</code>. S, c\'est la taille : 40 cases sur 22.')}
        ${warn('Une erreur rouge ? Vérifie que ton sol s\'appelle bien <code>Sol</code>, avec un grand S.')}`},
      {t: 'Des cases aux pixels', h: `<p>La caméra compte en pixels, et une case fait 16 pixels. Il suffit donc de multiplier ! Remplace la fonction :</p>
        ${code(`
func regler_camera() -> void:
    var zone: Rect2i = $Sol.get_used_rect()
    var taille: int = $Sol.tile_set.tile_size.x   # 16 pixels
    var cam: Camera2D = $Heros/Camera2D
    cam.limit_left = zone.position.x * taille
    cam.limit_top = zone.position.y * taille
    cam.limit_right = zone.end.x * taille
    cam.limit_bottom = zone.end.y * taille
`, 'GDScript', 'scripts/salle.gd')}
        ${vois('fais le tour du désert. Plus un seul pixel de vide, dans aucun coin !')}
        ${math('La salle s\'arrête à la case 40. En pixels : 40 × 16 = 640.')}`},
      {t: 'Le même script partout', h: `<p>La caméra est dans le héros, donc dans <b>toutes</b> tes salles. Donne-leur aussi <code>salle.gd</code>.</p>${ol(['Ouvre <code>carte.tscn</code> et clique sur le premier node.', 'Glisse <code>salle.gd</code> dans sa case ' + E('Script', 'Script') + ', tout en bas de l\'' + E('Inspector', 'Inspecteur') + '.', 'Recommence dans tes autres salles.'])}
        ${M.schema('poser_script', ['Le premier node de la salle.', 'La case où tu déposes <code>salle.gd</code>.'])}
        ${vois('la carte et les salles s\'affichent comme avant, bien cadrées.')}`}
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
      {t: 'Des feuilles transparentes', h: `<p>Un calque, c'est une feuille transparente posée sur ton dessin. Si tu rates ce qu'il y a dessus, le dessin du dessous n'a rien.</p>${ol(['Dans Pixelorama, crée un dessin de <b>16 × 16</b> et remplis-le de sable avec le seau.', 'Dans la ' + E('Timeline', 'Ligne de temps') + ', ajoute un calque avec le premier bouton, la petite feuille avec un +.', 'Renomme-le « Détails » (double-clic sur son nom) et dessine un petit scarabée dessus.'])}
        ${M.schema('px_calques', ['Ajouter un calque. La petite flèche à côté propose d\'autres sortes : pas besoin.', 'Celui du haut est dessiné devant. Clique dessus pour travailler sur lui.', 'Celui du bas est derrière.'])}
        ${vois('clique sur l\'œil 👁 des Détails : ton scarabée disparaît, le sable reste. Reclique : il revient.')}`},
      {t: 'Les couleurs du désert', h: `${ol(['Dans le panneau ' + E('Palettes', 'Palettes') + ', clique sur la palette avec un +. Écris « Désert » dans ' + E('Name', 'Nom') + ', puis <b>OK</b>.', 'Choisis une couleur, puis range-la avec <b>＋</b>.', 'Recommence avec les autres. Leurs codes : <code>#5a2a3a</code>, <code>#8a5cd0</code>, <code>#c25e14</code>, <code>#e0a050</code>, <code>#f0c070</code>, <code>#ffe0a0</code>, <code>#fff4c0</code>.'])}
        ${M.schema('px_palette', ['Créer une nouvelle palette.', 'Y ranger la couleur choisie.'])}
        ${info('Secret d\'artiste : l\'ombre du sable n\'est pas grise. Elle est violette ou rouge foncé !')}`},
      {t: 'Des dunes en trois coups de brosse', h: `<p>L'outil ${E('Shading', 'Ombrage')} ${I('px_ombrage')} éclaircit ou assombrit les pixels que tu touches. En mode <b>Color Replace</b>, il passe d'une couleur de ta palette à la suivante.</p>
        ${M.schema('px_ombrage', ['Le mode à choisir.', 'Puis clique sur ton sable dans la palette. Sans ça, l\'outil attend.'])}
        ${vois('passe l\'outil sur ton sable : le haut des dunes brille, le bas s\'assombrit.')}`},
      {t: 'Deux tuiles, et c\'est parti', h: `<p>On commence petit, pour voir le désert dans le jeu tout de suite.</p>${ol(['Crée une toile de <b>64 × 32</b>, avec la grille de 16 × 16.', 'Remplis <b>toute</b> la toile de sable : tes huit cases sont déjà prêtes.', 'Dans la deuxième case, dessine une pierre de pyramide.', 'Exporte dans <code>art</code> : <code>tuiles_desert.png</code>.'])}
        ${tip('Pas besoin d\'un chef-d\'œuvre aujourd\'hui. Quand l\'image changera, le jeu changera aussi.')}`},
      {t: 'Le désert entre dans Godot', h: `${ol(['Ouvre <code>desert_1.tscn</code> et clique sur <code>Sol</code>.', 'En bas, ouvre l\'onglet ' + E('TileSet', 'Jeu de tuiles') + '.', 'Glisse <code>tuiles_desert.png</code> sous la première planche. À la question, réponds ' + E('Yes', 'Oui') + '.'])}
        ${M.schema('atlas', ['L\'onglet des planches.', 'Ta planche, sous celle de la plaine.', 'Godot découpe les tuiles tout seul.'])}
        ${vois('dans l\'onglet TileMap, tes tuiles de sable sont là. Peins un grand bout de désert !')}`},
      {t: 'La pierre doit bloquer', h: `<p>Rends la pierre solide, comme à la séance 1-8 : onglet TileSet, mode ${E('Paint', 'Peindre')}, ${E('Physics Layer 0', 'Couche physique 0')}, puis un clic sur la tuile de pierre. Construis ensuite les murs de ta salle avec elle.</p>
        ${vois('lance la salle avec ' + I('clap') + ' : le sable se traverse, la pierre te bloque. Tout est encore gris ? Ramasse les rubis pour voir tes couleurs.')}`},
      {t: 'Remplis les six autres cases', h: `<p>À ton rythme, dessine le reste dans la même image, puis remplace le fichier : ${E('File', 'Fichier')} → <b>Export tuiles_desert.png</b> (ou <b>Overwrite</b>, si tu as rouvert l'image).</p>${tbl(['Case', 'Idée'], [['3 et 4', 'sable ridé, pierre fissurée'], ['5 et 6', 'palmier, cactus'], ['7 et 8', 'dalles dorées, statue']])}
        ${vois('dès que tu exportes, Godot remplace les tuiles dans toutes tes salles.')}`},
      {t: 'Une créature mythique', h: `<p>Invente un habitant du désert : un griffon, un chat-lion ailé, un serpent à plumes... En <b>16 × 16</b> ou <b>32 × 32</b>, avec au moins deux calques.</p><div class="center">${spriteSVG('scarabee', 80)}</div>${tip('La recette : la tête d\'un animal, le corps d\'un autre, et un détail magique. Note tes idées dans ton <a href="#profil">carnet</a>, elles serviront plus tard !')}`}
    ],
    defi: {t: 'Le mirage', h: '<p>Dessine une animation de <b>4 images</b> pour une tuile d\'eau d\'oasis qui scintille. Dans Godot, une tuile peut être animée : dans l\'onglet TileSet, mode ' + E('Select', 'Sélection') + ', sélectionne la tuile et règle ' + E('Animation', 'Animation') + ' → ' + E('Columns', 'Colonnes') + ' et ' + E('Frames Count', 'Nombre d\'images') + '.</p>', indice: 'Les 4 images doivent être côte à côte dans ton tileset, sur la même ligne. Godot a déjà créé une tuile sur chaque case : supprime d\'abord les 3 tuiles qui suivent la première (onglet TileSet, mode ' + E('Setup', 'Configuration') + ', clic droit sur la tuile → ' + E('Delete', 'Supprimer') + '). Puis, sur la première tuile : Columns = 4 et Frames Count = 4.', solution: 'Ajouter dans le PNG du tileset une ligne de 4 tuiles d\'eau consécutives (64 × 16). Dans l\'éditeur TileSet, mode Select, cliquer sur la 1re tuile ; dans l\'inspecteur de tuile : Animation → Columns = 4, Separation (0,0), Speed = 4 FPS, Frames Count = 4. Les 3 tuiles suivantes doivent être vides de tuiles « créées » (Godot les réserve alors à l\'animation).'},
    coffre: {t: 'Les pyramides de pixels', h: 'Pour donner l\'impression d\'un énorme monument, les artistes de jeux rétro répètent la même tuile de pierre des dizaines de fois, en ajoutant juste quelques tuiles « fissurées » au hasard. Ton œil ne remarque pas la répétition !'},
    bilan: ['Les calques séparent les parties d\'un dessin', 'Ombres colorées (violet) plutôt que grises', 'Un TileSet peut contenir plusieurs atlas']},
  {id: '2-3', num: 3, titre: 'Le grimoire de mémoire (Autoload)', ico: 'parchemin', tags: ['code', 'scene'],
    resume: 'Créer un script global qui garde les rubis et les vies',
    fee: "Problème : quand on change de salle, Godot efface tout et oublie tes rubis ! Il nous faut un grimoire magique qui ne s'efface jamais : un script <b>Autoload</b>. Il existe en permanence, quelle que soit la salle.",
    objectifs: ['Comprendre ce qu\'est un Autoload', 'Créer le script Global avec rubis et vies', 'Créer tes propres signaux'],
    etapes: [
      {t: 'Le mystère des rubis perdus', h: `<p>D'abord, une expérience. Ramasse trois rubis dans une salle, sors, puis entre dans une autre salle et regarde le compteur.</p>
        ${M.schema('idee_oubli', ['Tu avais trois rubis...', '... et te voilà ruiné.'])}
        <p>Ce n'est pas un bug. Les rubis sont écrits <b>dans le héros</b>, et chaque salle a son propre héros, tout neuf. Il faut un endroit qui ne s'efface jamais.</p>`},
      {t: 'Un grimoire de trois lignes', h: `${ol(['Clic droit sur le dossier <code>scripts</code> → ' + E('Create New', 'Créer nouveau') + ' → ' + E('Script...', 'Script...') + '.', E('Inherits', 'Hérite de') + ' : <code>Node</code>. Nom : <code>global.gd</code>.', 'Écris juste ceci :'])}
        ${code(`
extends Node

var rubis: int = 0
`, 'GDScript', 'scripts/global.gd')}
        <p>Puis demande à Godot de le garder ouvert en permanence. Menu ${E('Project', 'Projet')} → ${E('Project Settings...', 'Paramètres du projet...')} :</p>
        ${M.schema('autoload', ['L\'onglet ' + E('Globals', 'Globaux') + '.', 'Choisis <code>scripts/global.gd</code>.', 'La ligne <code>Global</code> apparaît sous <code>Aventure</code>.'])}
        ${info('Un script gardé ouvert comme ça s\'appelle un <b>Autoload</b>. N\'importe quel autre script peut écrire <code>Global.rubis</code>.')}`},
      {t: 'Range les rubis dedans', h: `<p>Dans <code>heros.gd</code>, supprime la ligne <code>var rubis: int = 0</code>. Puis remplace <code>ramasser_rubis</code> :</p>
        ${code(`
func ramasser_rubis(nombre: int = 1) -> void:
    Global.rubis += nombre
    if label_rubis:
        label_rubis.text = "Rubis : " + str(Global.rubis)
`, 'GDScript', 'heros.gd')}
        ${vois('prends trois rubis, change de salle et prends-en un autre. Le compteur passe à <b>4</b> ! Le grimoire s\'est souvenu.')}
        ${info('<code>nombre: int = 1</code> veut dire : « si on ne précise rien, c\'est 1 ».')}`},
      {t: 'Les vies aussi', h: `<p>Ajoute deux lignes au grimoire :</p>
        ${code(`
var vies_max: int = 3
var vies: int = 3
`, 'GDScript', 'global.gd')}
        <p>Dans <code>heros.gd</code>, supprime <code>var vies: int = 3</code>. Remplace <code>prendre_degats</code>, et ajoute <code>mourir</code> :</p>
        ${code(`
func prendre_degats(quantite: int) -> void:
    Global.vies -= quantite
    print("Aïe ! Vies restantes : ", Global.vies)
    modulate = Color.RED
    create_tween().tween_property(self, "modulate", Color.WHITE, 0.4)
    if Global.vies <= 0:
        mourir()

func mourir() -> void:
    Global.vies = Global.vies_max   # on repart avec toutes ses vies
    Global.rubis = 0                # ... mais sans ses rubis !
    get_tree().call_deferred("reload_current_scene")
`, 'GDScript', 'heros.gd')}
        ${vois('touche un slime, change de salle, touche-en un autre. Dans ' + E('Output', 'Sortie') + ' : 2, puis 1. Fini les vies gratuites !')}`},
      {t: 'Le grimoire sonne', h: `<p>Il reste un défaut : quand tu entres dans une salle, le compteur affiche 0 jusqu'au prochain rubis. On veut que le grimoire <b>prévienne</b> l'affichage à chaque changement. Remplace la ligne <code>var rubis</code> :</p>
        ${code(`
signal rubis_change(total: int)

var rubis: int = 0:
    set(valeur):
        rubis = valeur
        rubis_change.emit(rubis)
        print("Ding ! ", rubis)
`, 'GDScript', 'global.gd')}
        ${vois('un <code>Ding !</code> dans ' + E('Output', 'Sortie') + ' à chaque rubis. Tu peux ensuite effacer la ligne <code>print</code>.')}
        ${info('Le bloc <code>set(valeur):</code> est un ' + G('setter', 'setter') + ' : il s\'exécute à chaque fois que la variable change. Et <code>emit</code> fait sonner le signal.')}`},
      {t: 'L\'affichage écoute', h: `<p>Le héros n'a plus besoin de s'occuper du compteur. Dans <code>heros.gd</code>, supprime la ligne <code>@export var label_rubis</code>, et raccourcis la fonction :</p>
        ${code(`
func ramasser_rubis(nombre: int = 1) -> void:
    Global.rubis += nombre
`, 'GDScript', 'heros.gd')}
        <p>Puis, dans <code>salle_1</code>, fais du compteur une scène à part :</p>
        ${M.schema('branche', ['Clic droit sur <code>HUD</code>.', 'Enregistre-le : <code>scenes/hud.tscn</code>.'])}
        <p>Ouvre <code>hud.tscn</code> et attache un script au node <code>HUD</code> :</p>
        ${code(`
extends CanvasLayer

@onready var label_rubis: Label = $LabelRubis

func _ready() -> void:
    Global.rubis_change.connect(_on_rubis_change)   # on écoute la sonnette
    _on_rubis_change(Global.rubis)                  # l'affichage de départ

func _on_rubis_change(total: int) -> void:
    label_rubis.text = "Rubis : " + str(total)
`, 'GDScript', 'scripts/hud.gd')}
        ${vois('le compteur est juste <b>dès l\'entrée</b> dans <code>salle_1</code>.')}`},
      {t: 'Qui prévient qui ?', h: `<p>Voilà ce que tu viens de construire. Le rubis ne connaît pas l'affichage, et l'affichage ne connaît pas le rubis !</p>
        ${M.schema('idee_sonnette', ['Le héros touche un rubis.', 'Le grimoire compte, puis il sonne.', 'L\'affichage entend la sonnette et se met à jour.'])}`},
      {t: 'Le compteur dans toutes les salles', h: `${ol(['Ouvre une autre salle. Supprime son ancien node <code>HUD</code>.', 'Glisse <code>hud.tscn</code> sur le premier node, à la place.', 'Recommence dans chaque salle, et même sur la carte si tu veux.'])}
        ${vois('promène-toi partout : le compteur te suit et ne se trompe jamais.')}`}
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
      {t: 'Une étiquette sur le héros', h: `<p>Une porte doit s'ouvrir pour toi, pas pour un slime. On colle donc une étiquette au héros : un ${G('groupe', 'groupe')}.</p>${ol(['Ouvre <code>heros.tscn</code>.', 'Dans l\'onglet ' + E('Groups', 'Groupes') + ', ajoute le groupe <code>joueur</code>.'])}
        ${M.schema('groupe_joueur', ['Choisis <code>Heros</code>.', 'L\'onglet, à droite. Clique sur › si tu ne le vois pas.', 'Ajouter un groupe.', 'L\'étiquette est collée.'])}`},
      {t: 'Fabrique la porte', h: `${ol(['Nouvelle scène, avec un <b>Area2D</b> nommé <code>Porte</code>.', 'Ajoute un <b>Sprite2D</b> avec ton image : une porte, un escalier, un trou dans le sable...', 'Ajoute un <b>CollisionShape2D</b> : un rectangle de 16 × 16.', 'Sauvegarde : <code>scenes/porte.tscn</code>.'])}
        ${M.schema('porte_arbre', ['Une zone qui sent qui entre.', 'La taille de la zone.'])}`},
      {t: 'La porte magique', h: `<p>Attache un script <code>scripts/porte.gd</code>, puis connecte son signal <code>body_entered</code>, comme pour le trésor.</p>
        ${code(`
extends Area2D

@export_file("*.tscn") var scene_cible: String

func _on_body_entered(body: Node2D) -> void:
    if body.is_in_group("joueur"):
        get_tree().call_deferred("change_scene_to_file", scene_cible)
`, 'GDScript', 'scripts/porte.gd')}
        ${info('<code>@export_file</code> crée une case avec un bouton 📁. Tu choisiras la salle à la souris.')}`},
      {t: 'Elle mène où ?', h: `${ol(['Copie <code>desert_1.tscn</code> en <code>desert_2.tscn</code>. Renomme son premier node en <code>Desert2</code>, écris <code>desert_2</code> dans la <b>Cle</b> de <code>Quete</code>, et change un peu le décor.', 'Dans <code>desert_1</code>, glisse <code>porte.tscn</code> près d\'un mur.', 'Règle sa case ' + E('Scene Cible', 'Scène cible') + '.'])}
        ${M.schema('porte_cible', ['Ta porte, dans <code>desert_1</code>.', 'La salle de l\'autre côté.'])}
        ${vois('marche sur la porte. Hop, le deuxième désert ! Mais tu arrives n\'importe où... On règle ça.')}`},
      {t: 'Plante un repère', h: `${ol(['Dans <code>desert_2</code>, ajoute un <b>Marker2D</b>. C\'est un repère invisible dans le jeu.', 'Nomme-le <code>DepuisDesert1</code>.', 'Place-le là où le héros doit arriver.'])}
        ${M.schema('arrivee', ['Le repère, dans l\'arbre.', 'Le héros apparaîtra ici.', 'La porte du retour viendra ici, à deux cases.'])}
        ${warn('Ne colle jamais le repère à une porte. Le héros arriverait dedans, et repartirait aussitôt. Un aller-retour infini !')}`},
      {t: 'La porte dit où arriver', h: `<p>Quand on change de salle, tout s'efface, sauf le grimoire. C'est donc lui qui retient le repère. Dans <code>global.gd</code> :</p>
        ${code(`
var porte_arrivee: String = ""
`, 'GDScript', 'global.gd')}
        <p>Et dans <code>porte.gd</code>, une case de plus et une ligne de plus :</p>
        ${code(`
@export var arrivee: String = ""   # le nom du repère, là-bas

func _on_body_entered(body: Node2D) -> void:
    if body.is_in_group("joueur"):
        Global.porte_arrivee = arrivee
        get_tree().call_deferred("change_scene_to_file", scene_cible)
`, 'GDScript', 'scripts/porte.gd')}
        <p>Clique sur ta porte dans <code>desert_1</code>, et remplis la nouvelle case :</p>
        ${M.schema('mot_porte', ['Le nom du repère, écrit exactement pareil.'])}`},
      {t: 'Le héros atterrit au bon endroit', h: `<p>Dernier morceau : quand une salle s'ouvre, elle lit le grimoire. Dans <code>salle.gd</code>, change <code>_ready</code> et ajoute <code>placer_heros</code>. Garde <code>regler_camera</code> en dessous.</p>
        ${code(`
func _ready() -> void:
    placer_heros()
    regler_camera()

func placer_heros() -> void:
    var nom := Global.porte_arrivee
    if nom != "" and has_node(nom):
        $Heros.position = get_node(nom).position
    Global.porte_arrivee = ""
`, 'GDScript', 'scripts/salle.gd')}
        ${vois('passe la porte : tu arrives pile sur ton repère, avec tous tes rubis. 🎉')}`},
      {t: 'Le chemin du retour', h: `<p>À toi de jouer ! C'est la même chose, dans l'autre sens.</p>${tbl(['Dans la salle', 'Il faut'], [['<code>desert_2</code>', 'une porte : ' + E('Scene Cible', 'Scène cible') + ' = <code>desert_1.tscn</code>, ' + E('Arrivee', 'Arrivée') + ' = <code>DepuisDesert2</code>'], ['<code>desert_1</code>', 'un Marker2D nommé <code>DepuisDesert2</code>']])}
        ${vois('tu peux passer d\'une salle à l\'autre autant que tu veux. Tu sais maintenant construire un labyrinthe.')}`}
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
      {t: 'Dessine un cœur', h: `<p>Dans Pixelorama, dessine un cœur bien rouge en <b>16 × 16</b>. Exporte-le dans <code>art</code> : <code>coeur.png</code>.</p><div class="center">${spriteSVG('coeur', 96)}</div>${tip('Un ou deux pixels blancs en haut à gauche, et il brille.')}`},
      {t: 'Un cœur à l\'écran', h: `${ol(['Ouvre <code>hud.tscn</code>. Ajoute à <code>HUD</code> un <b>HBoxContainer</b> nommé <code>Coeurs</code>, en haut à gauche.', 'Ajoute à <code>Coeurs</code> un enfant <b>TextureRect</b>.', 'Glisse <code>coeur.png</code> dans sa case ' + E('Texture', 'Texture') + '.'])}
        ${M.schema('un_coeur', ['La boîte qui range les cœurs.', 'Le premier cœur.', 'Son image.'])}
        ${vois('un cœur, en haut à gauche de l\'écran.')}`},
      {t: 'Et de trois !', h: `<p>Clic droit sur le <code>TextureRect</code> → ${E('Duplicate', 'Dupliquer')}. Fais-le deux fois. Descends <code>LabelRubis</code> un peu plus bas s'il gêne.</p>
        ${M.schema('jeu_coeurs', ['Les trois cœurs se rangent tout seuls, côte à côte.', 'Le compteur de rubis, en dessous.'])}
        ${info('Un <b>HBoxContainer</b> range ses enfants en ligne. Un <b>VBoxContainer</b> les range en colonne. Un <b>GridContainer</b>, en grille.')}`},
      {t: 'Le grimoire sonne aussi pour les vies', h: `<p>Même idée que pour les rubis. Remplace la ligne <code>var vies</code> :</p>
        ${code(`
signal vies_change(total: int)

var vies: int = 3:
    set(valeur):
        vies = clampi(valeur, 0, vies_max)
        vies_change.emit(vies)
`, 'GDScript', 'global.gd')}
        ${math('<code>clampi(valeur, 0, vies_max)</code> coince un nombre entre deux bornes. −1 devient 0. Et 5 devient 3.')}`},
      {t: 'Les cœurs disparaissent', h: `<p>Dans <code>hud.gd</code>, l'affichage écoute une deuxième sonnette :</p>
        ${code(`
@onready var coeurs: HBoxContainer = $Coeurs

func _ready() -> void:
    Global.rubis_change.connect(_on_rubis_change)
    Global.vies_change.connect(_on_vies_change)
    _on_rubis_change(Global.rubis)
    _on_vies_change(Global.vies)

func _on_vies_change(total: int) -> void:
    for i in coeurs.get_child_count():
        coeurs.get_child(i).visible = i < total
`, 'GDScript', 'scripts/hud.gd')}
        ${vois('va embrasser un slime. Pouf, un cœur de moins !')}
        <p>Comment ? <code>for i in 3</code> répète la même action trois fois, avec <code>i</code> qui vaut 0, puis 1, puis 2. Avec 2 vies, voici ce que Godot se demande :</p>
        ${fig(`<svg viewBox="0 0 300 80" width="300" style="font-family:Pixelify,sans-serif"><rect width="300" height="80" fill="#fffdf4"/>${[0, 1, 2].map(i => `<g transform="translate(${30 + i * 90},10)">${spriteSVG('coeur', 32).replace('<svg', `<svg x="0" y="0" opacity="${i < 2 ? 1 : .2}"`)}<text x="16" y="52" text-anchor="middle" font-size="12">i = ${i}</text><text x="16" y="66" text-anchor="middle" font-size="11" fill="${i < 2 ? '#2fa84f' : '#e0344b'}">${i} &lt; 2 ? ${i < 2 ? 'oui' : 'non'}</text></g>`).join('')}</svg>`, 'Les cœurs 0 et 1 restent, le cœur 2 se cache')}`},
      {t: 'Une potion pour souffler', h: `<p>Fabrique <code>potion.tscn</code> comme ton trésor : un Area2D nommé <code>Potion</code>, une image et une forme ronde. Son script, avec <code>body_entered</code> connecté :</p>
        ${code(`
extends Area2D

func _on_body_entered(body: Node2D) -> void:
    if body.is_in_group("joueur") and Global.vies < Global.vies_max:
        Global.vies += 1
        queue_free()
`, 'GDScript', 'scripts/potion.gd')}
        ${M.schema('idee_potion', ['Il te manque un cœur.', 'La potion le rend.', 'Déjà à fond ? Elle reste par terre, pour plus tard.'])}
        ${vois('perds un cœur, puis marche sur la potion : il revient. Et tu n\'as pas touché à l\'affichage !')}`}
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
      {t: 'Fabrique un « bling »', h: `<p>Avec un adulte, ouvre <b>jsfxr</b> (<code>sfxr.me</code>) dans le navigateur. Ce site gratuit invente des bruitages rétro.</p>${ol(['Clique plusieurs fois sur ' + E('Pickup/Coin', 'Ramassage/Pièce') + ', jusqu\'à trouver un « bling » que tu aimes.', 'Exporte-le en <code>.wav</code>, et nomme-le <code>rubis.wav</code>.', 'Dans Godot, crée un dossier <code>sons</code> et glisse le fichier dedans.'])}
        ${tip('Profites-en pour faire <code>aie.wav</code> avec ' + E('Hit/Hurt', 'Coup/Blessure') + ', et <code>porte.wav</code>. Ils serviront bientôt.')}`},
      {t: 'Donne ce son au héros', h: `${ol(['Dans <code>heros.tscn</code>, ajoute à <code>Heros</code> un <b>AudioStreamPlayer</b> nommé <code>SonRubis</code>.', 'Glisse <code>rubis.wav</code> dans sa case ' + E('Stream', 'Flux') + '.'])}
        ${M.schema('son_rubis', ['Le lecteur, avec son nom exact.', 'Le son à jouer.'])}
        <p>Puis une seule ligne de code en plus :</p>
        ${code(`
func ramasser_rubis(nombre: int = 1) -> void:
    Global.rubis += nombre
    $SonRubis.play()
`, 'GDScript', 'heros.gd')}
        ${vois('... ou plutôt entendre : bling ! 🔊')}
        ${info('Pourquoi dans le héros, et pas dans le rubis ? Le rubis disparaît quand on le ramasse. Son bruit serait coupé net.')}`},
      {t: 'Compose la musique du désert', h: `<p><b>BeepBox</b> (<code>beepbox.co</code>) est gratuit : tu cliques dans une grille pour poser des notes, et ça joue. Exporte en <code>.ogg</code> ou en <code>.wav</code>, et range le fichier dans <code>sons</code>.</p>${tip('Pour sonner « désert », choisis ' + E('Scale', 'Gamme') + ' → « Harmonic Minor ». Avec trois ou quatre notes, on s\'y croit déjà.')}${info('Pas d\'inspiration ? <b>OpenGameArt</b> propose des musiques gratuites. Celles marquées <b>CC0</b> sont utilisables sans rien demander. Pour les autres, note le nom de l\'auteur.')}`},
      {t: 'Une musique qui recommence', h: `<p>Dans le dock ${E('FileSystem', 'Système de fichiers')}, clique une fois sur ta musique. Puis va dans l'onglet ${E('Import', 'Importer')}, à côté de ${E('Scene', 'Scène')}.</p>
        ${M.schema('boucle_son', ['L\'onglet ' + E('Import', 'Importer') + '.', 'Coche ' + E('Loop', 'Boucle') + '. Pour un <code>.wav</code>, choisis plutôt ' + E('Loop Mode', 'Mode de boucle') + ' → Forward.', 'Valide, sinon rien ne change.'])}`},
      {t: 'Le désert retrouve sa musique', h: `<p>Dans <code>desert_1</code>, ajoute un <b>AudioStreamPlayer</b> nommé <code>Musique</code>.</p>
        ${M.schema('autoplay', ['Le lecteur, dans la salle.', 'Ta musique.', 'Un peu moins fort que les bruitages.', 'Elle démarre toute seule.'])}
        ${vois('entre dans le désert, ferme les yeux et écoute. Le silence est fini !')}
        ${info('Les décibels sont bizarres : 0, c\'est normal. −6, c\'est deux fois moins fort.')}`},
      {t: 'La table de mixage', h: `<p>Un jour, un joueur voudra couper la musique mais garder les bruitages. Prépare ça maintenant, dans le panneau ${E('Audio', 'Audio')}, en bas.</p>
        ${M.schema('mixeur', ['Clique deux fois : deux nouveaux bus.', 'Nomme le premier <code>Musique</code>.', 'Et le deuxième <code>Effets</code>.'])}
        <p>Puis choisis le bon ${E('Bus', 'Bus')} dans l'${E('Inspector', 'Inspecteur')} : <code>Musique</code> pour la musique, <code>Effets</code> pour <code>SonRubis</code>.</p>
        ${vois('pendant que le jeu tourne, les barres du bus Musique bougent. Un vrai studio !')}
        ${info('Au monde 4, un menu d\'options réglera ces deux volumes.')}`}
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
      {t: 'Copie, colle, scarabée', h: `<p>Comme pour ton monstre, on part du slime.</p>${ol(['Copie <code>slime.tscn</code> en <code>scarabee.tscn</code>. Renomme son premier node en <code>Scarabee</code>.', 'Crée un script <code>scripts/scarabee.gd</code> (' + E('Inherits', 'Hérite de') + ' : <code>CharacterBody2D</code>), et glisse-le dans la case ' + E('Script', 'Script') + ' du scarabée.', 'Écris le strict minimum :'])}
        ${code(`
extends CharacterBody2D

func _on_zone_degats_body_entered(body: Node2D) -> void:
    if body.has_method("prendre_degats"):
        body.prendre_degats(1)
`, 'GDScript', 'scripts/scarabee.gd')}
        ${vois('pose un scarabée dans le désert. Il ne bouge pas, mais il pique !')}`},
      {t: 'Une carapace de bronze', h: `<p>Dessine un scarabée vu de dessus : deux images côte à côte, avec les pattes qui changent. Exporte <code>scarabee.png</code>, puis change ses images dans Godot, comme à la séance 1-6.</p><div class="center">${spriteSVG('scarabee', 88)}</div>${tip('Dessine-le avec la tête vers le <b>haut</b>. Tout à l\'heure, Godot le tournera vers le héros.')}`},
      {t: 'Des yeux', h: `${ol(['Ajoute à <code>Scarabee</code> un <b>Area2D</b> nommé <code>ZoneVision</code>.', 'Donne-lui un <b>CollisionShape2D</b> : un cercle de rayon 60.', 'Connecte le signal <code>body_entered</code> de <code>ZoneVision</code> au scarabée.'])}
        ${M.schema('vision', ['La nouvelle zone.', 'Tout ce qui entre dans ce cercle est vu.'])}
        ${code(`
func _on_zone_vision_body_entered(body: Node2D) -> void:
    if body.is_in_group("joueur"):
        print("Je te vois !")
`, 'GDScript', 'scripts/scarabee.gd')}
        ${vois('approche-toi : <code>Je te vois !</code> s\'écrit dans ' + E('Output', 'Sortie') + '. Brrr...')}`},
      {t: 'Il te suit', h: `<p>Au lieu de parler, il retient sa <b>cible</b> et marche vers elle.</p>
        ${code(`
@export var vitesse: float = 45.0
var cible: Node2D = null   # null veut dire « personne »

func _physics_process(_delta: float) -> void:
    if cible:
        var direction := global_position.direction_to(cible.global_position)
        velocity = direction * vitesse
        move_and_slide()

func _on_zone_vision_body_entered(body: Node2D) -> void:
    if body.is_in_group("joueur"):
        cible = body
`, 'GDScript', 'scripts/scarabee.gd')}
        ${vois('il te fonce dessus, et ne te lâche plus. Cours !')}
        ${math('<code>direction_to()</code> donne une flèche de longueur 1, du scarabée vers toi. Multipliée par 45, elle fait avancer de 45 pixels par seconde.')}`},
      {t: 'Tu peux le semer', h: `<p>Connecte aussi le signal <code>body_exited</code> de <code>ZoneVision</code>. Quand tu sors du cercle, il t'oublie. Et on le tourne vers toi :</p>
        ${code(`
func _on_zone_vision_body_exited(body: Node2D) -> void:
    if body == cible:
        cible = null

func _physics_process(_delta: float) -> void:
    if cible:
        var direction := global_position.direction_to(cible.global_position)
        velocity = direction * vitesse
        $AnimatedSprite2D.rotation = direction.angle() + PI / 2
    else:
        velocity = Vector2.ZERO
    move_and_slide()
`, 'GDScript', 'scripts/scarabee.gd')}
        ${vois('il tourne la tête vers toi en courant, puis s\'arrête quand tu es loin.')}`},
      {t: 'Règle la bête', h: `${ol(['Pose deux ou trois scarabées.', 'Coche ' + E('Debug', 'Débogage') + ' → ' + E('Visible Collision Shapes', 'Formes de collision visibles') + ' pour voir leur vision dans le jeu.', 'Change la vitesse et la taille du cercle, puis réessaie.'])}
        ${tip('Règle d\'or : un ennemi laisse toujours une chance. Ton héros va à 80. À 45, le scarabée fait peur, mais tu peux lui échapper.')}`},
      {t: 'Il se promène', h: `<p>Un scarabée qui attend sans bouger, c'est triste. Ajoute-lui un <b>Timer</b> nommé <code>TimerErrance</code>.</p>
        ${M.schema('minuterie', ['Une minuterie, comme pour les œufs.', 'Elle sonne toutes les 2 secondes.', 'Elle démarre toute seule.'])}
        <p>Connecte son signal <code>timeout</code> au scarabée. À chaque sonnerie, il choisit une direction au hasard :</p>
        ${code(`
var errance := Vector2.ZERO

func _on_timer_errance_timeout() -> void:
    errance = Vector2.from_angle(randf() * TAU) * 15.0
`, 'GDScript', 'scripts/scarabee.gd')}
        <p>Enfin, dans <code>_physics_process</code>, remplace <code>velocity = Vector2.ZERO</code> par <code>velocity = errance</code>.</p>
        ${vois('il trottine tranquillement... jusqu\'à ce qu\'il te voie.')}
        ${info('<code>TAU</code>, c\'est un tour complet. <code>randf() * TAU</code> donne donc un angle au hasard.')}`}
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
      {t: 'Touché ? Il clignote !', h: `<p>Un ${G('Tween', 'tween')} change une valeur <b>petit à petit</b>. On s'en sert pour rendre le héros transparent, puis visible, cinq fois de suite.</p>${fig(`<svg viewBox="0 0 300 70" width="300" style="font-family:Pixelify,sans-serif"><rect width="300" height="70" fill="#fffdf4"/>${[1, .8, .6, .4, .2, .4, .6, .8, 1].map((a, i) => `<g transform="translate(${8 + i * 32},8)" opacity="${a}">${spriteSVG('heros', 28).replace('<svg', '<svg x="0" y="0"')}</g>`).join('')}<text x="150" y="62" text-anchor="middle" font-size="11">de 1 (visible) à 0,2 (presque invisible)</text></svg>`, 'Un clignotement, image par image')}
        ${code(`
func prendre_degats(quantite: int) -> void:
    Global.vies -= quantite
    if Global.vies <= 0:
        mourir()
        return
    devenir_invincible()

func devenir_invincible() -> void:
    var t := create_tween().set_loops(5)
    t.tween_property(anim, "modulate:a", 0.2, 0.08)
    t.tween_property(anim, "modulate:a", 1.0, 0.08)
`, 'GDScript', 'heros.gd')}
        ${vois('le héros clignote quand on le touche. Pour l\'instant c\'est joli, mais il n\'est pas encore invincible.')}`},
      {t: 'Presque une seconde de répit', h: `<p>Ajoute au héros un <b>Timer</b> nommé <code>TimerInvincible</code>.</p>
        ${M.schema('minuteur', ['Le nom exact, avec deux majuscules.', '0,8 seconde.', 'Une seule sonnerie à la fois.'])}
        <p>Une variable retient s'il est protégé, oui ou non :</p>
        ${code(`
var invincible: bool = false

func prendre_degats(quantite: int) -> void:
    if invincible:
        return            # protégé : on ignore le coup
    Global.vies -= quantite
    if Global.vies <= 0:
        mourir()
        return
    devenir_invincible()

func devenir_invincible() -> void:
    invincible = true
    var t := create_tween().set_loops(5)
    t.tween_property(anim, "modulate:a", 0.2, 0.08)
    t.tween_property(anim, "modulate:a", 1.0, 0.08)
    $TimerInvincible.start()
    await $TimerInvincible.timeout
    invincible = false
`, 'GDScript', 'heros.gd')}
        ${vois('rentre dans un slime, ressors, rentre encore : un seul cœur perdu.')}
        ${info('<code>await</code> veut dire « attends la sonnerie ». Le reste du jeu continue pendant ce temps.')}`},
      {t: 'Boum, tu recules', h: `<p>On veut que le héros soit poussé <b>loin</b> de l'ennemi. Il a besoin de savoir d'où vient le coup.</p>
        ${M.schema('jeu_recul', ['L\'ennemi dit où il est.', 'Le héros clignote, et il est poussé de l\'autre côté...', '... puis il s\'arrête un peu plus loin.'])}
        ${code(`
var recul := Vector2.ZERO

func prendre_degats(quantite: int, depuis: Vector2 = Vector2.ZERO) -> void:
    if invincible:
        return
    Global.vies -= quantite
    if Global.vies <= 0:
        mourir()
        return
    if depuis != Vector2.ZERO:
        recul = depuis.direction_to(global_position) * 220
    devenir_invincible()
`, 'GDScript', 'heros.gd')}
        <p>Puis ce recul s'ajoute à la marche, et diminue très vite :</p>
        ${code(`
func _physics_process(delta: float) -> void:
    var direction := Input.get_vector("gauche", "droite", "haut", "bas")
    velocity = direction * vitesse + recul
    recul = recul.move_toward(Vector2.ZERO, 900 * delta)
    move_and_slide()
    mettre_a_jour_animation(direction)
`, 'GDScript', 'heros.gd')}
        ${warn('Regarde bien : <code>_delta</code> est devenu <code>delta</code>. Le tiret bas voulait dire « je ne m\'en sers pas ». Maintenant, on s\'en sert !')}`},
      {t: 'Les ennemis envoient leur position', h: `<p>Ouvre les scripts du slime, du scarabée et de tes monstres. Dans chacun, change cette fonction :</p>
        ${code(`
func _on_zone_degats_body_entered(body: Node2D) -> void:
    if body.has_method("prendre_degats"):
        body.prendre_degats(1, global_position)
`, 'GDScript', 'slime.gd')}
        ${vois('un slime te touche, et tu es projeté en arrière. Ça fait vrai, non ?')}
        ${math('Le recul part à 220 et perd 900 par seconde. Il dure donc 220 ÷ 900, soit environ un quart de seconde.')}`},
      {t: 'Aïe !', h: `<p>Ajoute au héros un <b>AudioStreamPlayer</b> nommé <code>SonAie</code>, avec <code>aie.wav</code> et le bus <code>Effets</code>. Puis, dans <code>prendre_degats</code>, écris cette ligne juste après <code>Global.vies -= quantite</code> :</p>
        ${code(`
    $SonAie.play()
`, 'GDScript', 'heros.gd')}
        <p>Change la force du recul (220) et la durée (0,8) jusqu'à ce que ce soit agréable.</p>
        ${fee('Le Sphinx t\'attend, {PSEUDO} ! Regarde ton jeu : plusieurs salles, une caméra, des cœurs, des sons, des ennemis malins. Relis un peu les séances du désert avant le combat d\'énigmes.')}`},
      {t: 'Point de contrôle : le script du héros', h: `<p>Ce script a beaucoup changé dans ce monde. Quelque chose cloche ? Compare avec celui-ci.</p>${controle('heros.gd à la fin du monde 2', CK_HEROS_2, 'scripts/heros.gd')}${info('Le héros a maintenant trois nouveaux enfants : <code>SonRubis</code>, <code>SonAie</code> et <code>TimerInvincible</code>. Une majuscule de travers, et Godot ne les trouve pas !')}`}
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
