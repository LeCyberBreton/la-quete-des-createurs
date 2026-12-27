/* ===== MONDE 6 : La Tour des Arcanes (alchimie, crafting, magie) ===== */
const W6 = {
  id: 6, nom: 'La Tour des Arcanes', court: 'Arcanes', ico: 'xp', boss: "l'Archimage Égaré", bossIco: 'etoile',
  sous: 'Alchimie, forge magique et fusion des éléments',
  intro: "Bienvenue dans la Tour des Arcanes, {PSEUDO} ! D'habitude, ici, les balais volent. Mais la magie s'épuise, et ils ne font plus que balayer. Les alchimistes savaient <b>fabriquer</b> des armes et des armures, et <b>fusionner</b> les magies pour en créer de nouvelles. Tu vas retrouver leurs secrets... et ce sont aussi de grands secrets de programmation !",
  histoire: `<p>La Tour des Arcanes est l'école de magie la plus ancienne du monde. Chaque étage est un laboratoire : la serre des herbes lunaires, la forge des cristaux, la bibliothèque des sorts. Pour arrêter l'Éclipse, son maître, <b>l'Archimage</b>, a voulu fusionner tous les éléments à la fois. Mauvaise idée. Il erre maintenant au sommet, perdu dans ses propres sortilèges, avec la rune de la magie au fond de sa poche.</p><p>Pour atteindre le sommet, tu devras récolter des ingrédients, forger ton équipement et maîtriser la fusion des magies. Cela vaut le voyage : l'Archimage est le seul à avoir vu le vrai visage du Seigneur de l'Éclipse.</p>`,
  apprendre: ['Dessiner des icônes d\'objets et d\'équipements', 'Créer tes propres types de données avec les Resources', 'Un inventaire en grille avec des icônes', 'Des recettes de fabrication (crafting)', 'S\'équiper d\'une arme, d\'une armure et d\'un accessoire', 'Lancer des sorts avec une jauge de mana', 'Fusionner deux éléments pour créer une nouvelle magie'],
  bossIntro: "L'Archimage lève son bâton, entouré de flammes, de glace et d'éclairs. « Toi, là... connais-tu les lois de l'alchimie ? Moi, j'en ai perdu la moitié ! » Il te faut 6 bonnes réponses sur 8.",
  bossWin: "Les sortilèges se dissipent. L'Archimage retrouve la raison, et ses lunettes. « Merci, jeune alchimiste. Je l'ai vu ! Le Seigneur de l'Éclipse est un <b>jeu oublié</b>, le deuxième de l'histoire. Son créateur l'a rangé dans un tiroir et ne l'a jamais fini. » Moi, je suis née du premier. Alors... c'est mon petit frère ? Les six runes s'assemblent et dessinent une porte. Derrière, une lune noire se lève sur une citadelle sombre...",
  duo: {titre: 'Le grand livre des recettes', html: `<p>Ensemble, inventez <b>5 recettes</b> d'objets et <b>3 fusions</b> de magies sur une feuille : nom, ingrédients, effet. Le parent joue le rôle de « l'équilibreur » : il vérifie qu'aucun objet n'est trop puissant pour son prix ! Puis {PSEUDO} les ajoute dans le jeu.</p>`},
  seances: [
  {id: '6-1', num: 1, titre: "Les ingrédients de l'alchimiste", ico: 'xp', tags: ['dessin'],
    resume: 'Dessiner des icônes d\'ingrédients et d\'équipements qui brillent',
    fee: "Un bon inventaire, c'est d'abord de belles <b>icônes</b> ! Une icône doit être reconnaissable en un clin d'œil, même toute petite. Aujourd'hui, tu dessines les trésors de l'alchimiste.",
    objectifs: ['Les règles d\'une bonne icône', 'Dessiner deux ingrédients et une épée légendaire', 'Des contours qui disent si un objet est rare'],
    etapes: [
      {t: 'Le test de l\'ombre', h: `<p>Une icône est minuscule. On doit la reconnaître en un clin d'œil. Pour vérifier, imagine-la toute noire :</p>
        ${M.schema('idee_icone', ['Même en noir, c\'est une clé. Parfait !', 'Ça, c\'est... une patate ? À refaire.'])}
        ${tip('Remplis bien la case de 16 × 16, choisis <b>une</b> couleur principale, et ajoute un contour foncé.')}`},
      {t: 'Deux ingrédients pour commencer', h: `<p>Dessine-les sur deux petites toiles de <b>16 × 16</b>. Ce sont eux qui serviront à forger ta première épée magique.</p>
        ${M.schema('px_ingredients', ['Une larme de givre : <code>larme_givre.png</code>.', 'Une pierre de racine, avec un peu de mousse : <code>pierre_racine.png</code>.'])}
        ${vois('deux icônes bien différentes, même en plissant les yeux.')}`},
      {t: 'L\'épée légendaire', h: `<p>Dessine l'<b>épée de givre</b> : <code>epee_givre.png</code>. Un pixel très clair sur la lame, et elle a déjà l'air magique. Le contour, lui, peut dire si l'objet est rare :</p>
        ${M.schema('idee_rarete', ['Gris : ordinaire.', 'Bleu : rare.', 'Doré : légendaire !'])}
        ${vois('une épée qui donne envie de la fabriquer.')}`},
      {t: 'Le reste de la collection', h: `<p>Rien ne presse : dessine les autres quand tu en as envie. Une couleur par élément, et tout le monde s'y retrouve.</p>
        ${tbl(['Objet', 'Idée de dessin'], [['🌿 Herbe de lune', 'une feuille argentée'], ['🔥 Braise éternelle', 'un charbon rouge et orange'], ['🪶 Plume d\'orage', 'une plume jaune avec un éclair'], ['🌪️ Souffle captif', 'un petit nuage dans une fiole'], ['🛡️ Armure d\'écailles', 'des écailles bien rangées'], ['📿 Amulette de vitesse', 'une aile sur un collier']])}`}
    ],
    coffre: {t: 'L\'alchimie, une vraie science ?', h: 'Il y a plusieurs siècles, les alchimistes cherchaient à transformer le plomb en or. Ils ont échoué... mais en essayant, ils ont découvert plein de techniques qui ont donné naissance à la <b>chimie</b> moderne !'},
    bilan: ['Une icône lisible : silhouette, couleur, contour', 'Une couleur dominante par élément', 'Des contours de couleur pour la rareté']},
  {id: '6-2', num: 2, titre: 'Les fiches d\'objets : les Resources', ico: 'parchemin', tags: ['code', 'scene'],
    resume: 'Créer ton propre type de données et remplir des fiches dans l\'Inspector',
    fee: "Jusqu'ici, un objet n'était qu'un mot dans un dictionnaire (\"cle\"). Mais un objet d'alchimie a un nom, une icône, une description, des bonus... Il nous faut une <b>fiche</b> pour chaque objet. Dans Godot, ces fiches s'appellent des <b>Resources</b>, et tu peux inventer les tiennes !",
    objectifs: ['Comprendre ce qu\'est une Resource', 'Créer la classe Objet avec class_name', 'Créer des fiches .tres dans l\'Inspector'],
    etapes: [
      {t: 'Une fiche par objet', h: `<p>Imagine un paquet de cartes à collectionner. Chaque objet a sa carte, avec son nom, son image et ses pouvoirs. Dans Godot, une carte s'appelle une <b>${G('Resource', 'resource')}</b>.</p>${fig(`<svg viewBox="0 0 300 110" width="300" style="font-family:Pixelify,sans-serif"><rect width="300" height="110" fill="#fffdf4"/><rect x="10" y="10" width="150" height="90" rx="6" fill="#fff8d8" stroke="#1d1530" stroke-width="2"/><text x="20" y="28" font-size="12">Épée de givre</text><text x="20" y="48" font-size="10">Une lame très froide.</text><text x="20" y="68" font-size="10">Sorte : arme</text><text x="20" y="88" font-size="10">Attaque : + 2</text>${spriteSVG('epee', 40).replace('<svg', '<svg x="112" y="52"')}<text x="172" y="50" font-size="11">← sa carte dit</text><text x="172" y="66" font-size="11">tout sur elle</text></svg>`, 'La fiche d\'un objet')}
        ${info('Tu en utilises déjà : tes animations, tes tuiles et tes formes de collision sont des Resources.')}`},
      {t: 'Invente le modèle', h: `<p>D'abord, la carte vierge. Crée le script <code>objet.gd</code> :</p>
        ${code(`
class_name Objet
extends Resource

@export var id: String = ""
@export var nom: String = ""
@export_multiline var description: String = ""
@export var icone: Texture2D
`, 'GDScript', 'scripts/objet.gd')}
        ${info('<code>class_name Objet</code> donne un nom à ton invention. Godot connaît maintenant les « Objets », comme il connaît les Sprite2D !')}`},
      {t: 'Remplis ta première carte', h: `${ol(['Crée un dossier <code>objets</code>.', 'Clic droit dessus → ' + E('Create New', 'Créer nouveau') + ' → ' + E('Resource...', 'Ressource...') + '.', 'Cherche <b>Objet</b>, crée-le, et nomme-le <code>larme_givre.tres</code>.'])}
        ${M.schema('creer_fiche', ['Ton invention est dans la liste !', 'On valide.'])}
        <p>Double-clique sur la fiche, et remplis-la :</p>
        ${M.schema('fiche_objet', ['Son nom de code, sans accent ni espace.', 'Son vrai nom.', 'Ton dessin.'])}
        ${vois('ta première carte est prête. Fais aussi <code>pierre_racine.tres</code>.')}`},
      {t: 'Des pouvoirs sur la carte', h: `<p>Ajoute ces lignes au modèle :</p>
        ${code(`
@export_enum("ingredient", "arme", "armure", "accessoire", "potion") var categorie: String = "ingredient"
@export var element: String = ""        # "feu", "glace", "foudre", "terre", "vent"

@export_group("Bonus d'équipement")
@export var bonus_attaque: int = 0
@export var bonus_defense: int = 0      # chance de bloquer un coup, en %
@export var bonus_vitesse: float = 0.0
`, 'GDScript', 'scripts/objet.gd')}
        <p>Puis crée la fiche <code>epee_givre.tres</code> :</p>
        ${M.schema('fiche_epee', ['Une liste où choisir : c\'est <code>@export_enum</code>.', 'Un tiroir qui se replie : c\'est <code>@export_group</code>.', 'Deux points d\'attaque en plus.'])}
        ${vois('les nouvelles cases sont apparues sur <b>toutes</b> tes cartes d\'un coup.')}`},
      {t: 'Le grand catalogue', h: `<p>Le livre magique <code>Global</code> doit savoir où sont rangées les cartes :</p>
        ${code(`
const OBJETS := {
    "larme_givre": preload("res://objets/larme_givre.tres"),
    "pierre_racine": preload("res://objets/pierre_racine.tres"),
    "epee_givre": preload("res://objets/epee_givre.tres"),
}

func objet(id: String) -> Objet:
    return OBJETS.get(id)
`, 'GDScript', 'global.gd')}
        ${vois('le jeu démarre sans message rouge. Le catalogue a trouvé tes trois fiches.')}
        ${warn('Une ligne rouge ? Une fiche manque, ou son nom est différent. N\'écris que les fiches que tu as <b>vraiment</b> créées.')}`},
      {t: 'Agrandis la collection', h: `<p>Fais les autres fiches à ton rythme, sans oublier <code>cle.tres</code> et <code>potion.tres</code> pour tes anciens objets. À chaque fiche, une ligne de plus. À la fin, tu auras :</p>
        ${code(`
const OBJETS := {
    "herbe_lune": preload("res://objets/herbe_lune.tres"),
    "braise": preload("res://objets/braise.tres"),
    "larme_givre": preload("res://objets/larme_givre.tres"),
    "plume_orage": preload("res://objets/plume_orage.tres"),
    "pierre_racine": preload("res://objets/pierre_racine.tres"),
    "souffle": preload("res://objets/souffle.tres"),
    "epee_givre": preload("res://objets/epee_givre.tres"),
    "armure_ecailles": preload("res://objets/armure_ecailles.tres"),
    "amulette_vent": preload("res://objets/amulette_vent.tres"),
    "cle": preload("res://objets/cle.tres"),
    "potion": preload("res://objets/potion.tres"),
}
`, 'GDScript', 'global.gd')}
        ${info('Ton sac contient toujours des mots et des nombres : <code>"braise"</code> : 3. Ta sauvegarde continue donc de marcher !')}`}
    ],
    defi: {t: 'La rareté', h: '<p>Ajoute à la fiche Objet une rareté (commun, rare, légendaire) avec la couleur correspondante, et une fonction qui renvoie cette couleur.</p>', indice: 'Un <code>@export_enum("commun", "rare", "legendaire") var rarete</code> et une fonction <code>func couleur_rarete() -> Color</code> avec un <code>match</code>. Oui, une Resource peut aussi avoir des fonctions !', solution: code(`
@export_enum("commun", "rare", "legendaire") var rarete: String = "commun"

func couleur_rarete() -> Color:
    match rarete:
        "rare":
            return Color("#3d9bff")
        "legendaire":
            return Color("#ffd84a")
        _:
            return Color("#c9c9d8")`) + '<p>Le <code>_</code> dans un match veut dire « tous les autres cas ».</p>'},
    coffre: {t: 'Les données séparées du code', h: 'Les grands RPG contiennent des milliers d\'objets. Personne ne les écrit dans le code ! Les « game designers » remplissent des fiches (comme tes .tres), et les programmeurs écrivent le code une seule fois. Tu viens d\'adopter la méthode des pros.'},
    bilan: ['Une Resource est une fiche de données réutilisable', 'class_name crée un nouveau type', '@export_enum et @export_group pour un Inspector bien rangé']},
  {id: '6-3', num: 3, titre: 'Le sac magique : un inventaire en grille', ico: 'coffre', tags: ['ui', 'code'],
    resume: 'Afficher les objets avec leur icône dans une grille, avec la touche I',
    fee: "Ton sac déborde ! On va créer un vrai menu d'inventaire : une grille de cases avec les icônes et les quantités. Quand tu cliques sur un objet, sa description apparaît. Comme dans les grands RPG !",
    objectifs: ['Une scène « Case » réutilisable', 'Remplir une GridContainer par le code', 'Afficher les détails d\'un objet'],
    etapes: [
      {t: 'Une case', h: `<p>Crée <code>case.tscn</code> : un seul <b>Button</b>, nommé <code>Case</code>.</p>
        ${M.schema('case_sac', ['Dans ' + E('Layout', 'Disposition') + ' : une petite case carrée, de 24 sur 24.', 'Dans ' + E('Icon Behavior', 'Comportement de l\'icône') + ' : l\'icône remplit la case.', 'Elle reste au milieu.'])}
        ${code(`
extends Button

func remplir(o: Objet, nombre: int) -> void:
    icon = o.icone
    text = str(nombre) if nombre > 1 else ""
    tooltip_text = o.nom
`, 'GDScript', 'scripts/case.gd')}
        <p>Le nombre s'écrira sur le dessin. Pour qu'il se voie bien, ouvre ${E('Theme Overrides', 'Surcharges du thème')} : ${E('Font Outline Color', 'Couleur de contour de police')} en noir, dans ${E('Colors', 'Couleurs')}, et ${E('Outline Size', 'Taille du contour')} sur 4, dans ${E('Constants', 'Constantes')}.</p>
        ${info('On donne une carte à la case, et elle s\'habille toute seule.')}`},
      {t: 'Le sac', h: `<p>Crée <code>inventaire.tscn</code> :</p>
        ${M.schema('sac_arbre', ['Un CanvasLayer, avec ' + E('Layer', 'Couche') + ' = 6 et ' + E('Process Mode', 'Mode de traitement') + ' = Always, comme le menu pause.', 'Une <b>GridContainer</b> : elle range les cases toute seule.', 'Un Label, pour décrire l\'objet.', 'Six cases par ligne.'])}
        <p>Étire le Panel : environ <b>200 × 120</b>, au milieu de l'écran. La grille va en haut, et le Label juste en dessous.</p>`},
      {t: 'Ouvre-toi !', h: `<p>Crée l'action <code>inventaire</code> avec la touche <b>I</b>. Puis le script du sac :</p>
        ${code(`
extends CanvasLayer

@onready var grille: GridContainer = $Panel/Grille
@onready var details: Label = $Panel/Details

func _ready() -> void:
    hide()

func _unhandled_input(event: InputEvent) -> void:
    if event.is_action_pressed("inventaire") and not Global.en_dialogue:
        visible = not visible
        get_tree().paused = visible
        if visible:
            remplir()

func remplir() -> void:
    details.text = "Ton sac est vide !"
`, 'GDScript', 'scripts/inventaire.gd')}
        <p>Pose <code>inventaire.tscn</code> dans la scène du HUD.</p>
        ${vois('touche I : le jeu se fige et ton sac s\'ouvre. Encore I : il se ferme.')}
        ${tip('Pourquoi pas la touche Tab ? Godot s\'en sert déjà pour passer d\'un bouton à l\'autre.')}`},
      {t: 'Range tes trésors', h: `<p>Une boucle crée une case pour chaque objet. Remplace <code>remplir</code> :</p>
        ${code(`
const CASE = preload("res://scenes/case.tscn")

func remplir() -> void:
    for ancienne in grille.get_children():
        ancienne.queue_free()          # on vide la grille
    details.text = "Choisis un objet."
    for id in Global.inventaire:
        var o := Global.objet(id)
        if o == null:
            continue                   # pas de fiche : au suivant !
        var c := CASE.instantiate()
        grille.add_child(c)
        c.remplir(o, Global.inventaire[id])
`, 'GDScript', 'scripts/inventaire.gd')}
        <p>Pour essayer, triche un peu : dans le <code>_ready()</code> de ta salle, ajoute <code>Global.ajouter_objet("larme_givre", 3)</code>.</p>
        ${M.schema('jeu_sac', ['Trois larmes de givre. Le sac n\'a que cette case : elles apparaissent avec les objets.', 'Le Label <code>Details</code> attend que tu cliques.'])}
        ${vois('tes larmes sont dans le sac, avec ton dessin. Garde la ligne de triche pour l\'instant !')}`},
      {t: 'Clique pour tout savoir', h: `<p>À la fin de la boucle de <code>remplir</code>, ajoute :</p>
        ${code(`
        c.pressed.connect(_on_case_pressed.bind(o))
`, 'GDScript', 'scripts/inventaire.gd')}
        <p>Et cette fonction tout en bas :</p>
        ${code(`
func _on_case_pressed(o: Objet) -> void:
    details.text = o.nom + "\\n" + o.description
`, 'GDScript', 'scripts/inventaire.gd')}
        ${vois('clique sur une case : son nom et son histoire s\'affichent.')}
        ${info('<code>bind(o)</code> accroche une étiquette au bouton. Quand on clique, il dit <b>quel</b> objet il représente.')}
        ${tip('C\'est le moment d\'écrire des descriptions drôles. « Une goutte qui ne fond jamais. Ne pas mettre dans le thé. »')}`}
    ],
    coffre: {t: 'Le Tetris de l\'inventaire', h: 'Dans certains jeux, chaque objet prend une forme différente dans le sac (une épée prend 1 × 3 cases, une armure 2 × 2...) et il faut tout faire rentrer comme dans un jeu de blocs. Ranger son sac devient un mini-jeu !'},
    bilan: ['Une scène de case réutilisable', 'GridContainer range en grille', 'Vider et remplir une liste avec des boucles']},
  {id: '6-4', num: 4, titre: 'La récolte des ingrédients', ico: 'xp', tags: ['code', 'scene', 'effets'],
    resume: 'Des objets à ramasser qui utilisent leur fiche, et un texte flottant',
    fee: "Dans la serre de la tour poussent des herbes lunaires, et des braises flottent dans la forge. Une seule scène suffira pour <b>tous</b> les ingrédients : il suffira de lui donner la bonne fiche !",
    objectifs: ['Une scène Recoltable qui lit sa fiche Objet', 'Un texte flottant « +1 Herbe de lune »', 'Des points de récolte qui repoussent'],
    etapes: [
      {t: 'Une scène pour tout ramasser', h: `<p>Crée <code>recoltable.tscn</code> : un <b>Area2D</b> nommé <code>Recoltable</code>, un Sprite2D sans image et une petite forme. Son ${E('Mask', 'Masque')} est sur <b>2</b>, pour sentir le héros.</p>
        ${code(`
extends Area2D

@export var objet: Objet          # on glisse la fiche .tres ici !
@export var nombre: int = 1

func _ready() -> void:
    $Sprite2D.texture = objet.icone   # l'image vient de la fiche

func _on_body_entered(body: Node2D) -> void:
    if body.is_in_group("joueur"):
        Global.ajouter_objet(objet.id, nombre)
        queue_free()
`, 'GDScript', 'scripts/recoltable.gd')}
        <p>N'oublie pas de connecter <code>body_entered</code>.</p>`},
      {t: 'Même moule, deux trésors', h: `<p>Pose deux récoltables dans ta salle, et glisse une fiche différente dans chacun :</p>
        ${M.schema('recoltable', ['Ici, la larme de givre.', 'Là, la pierre de racine.'])}
        ${vois('lance le jeu : chacun a pris la bonne image. Ramasse-les, puis ouvre ton sac !')}
        ${tip('Enlève maintenant la ligne de triche de la séance 3. Tes objets se méritent.')}`},
      {t: 'Ils flottent', h: `<p>Un trésor immobile, c'est triste. Fais-le monter et descendre :</p>
        ${code(`
func _ready() -> void:
    $Sprite2D.texture = objet.icone
    var t := create_tween().set_loops()
    t.tween_property($Sprite2D, "position:y", -2.0, 0.6)
    t.tween_property($Sprite2D, "position:y", 0.0, 0.6)
`, 'GDScript', 'scripts/recoltable.gd')}
        ${vois('ils flottent doucement. On a tout de suite envie de les attraper.')}`},
      {t: '« +1 Larme de givre »', h: `<p>Crée <code>texte_flottant.tscn</code> : un seul <b>Label</b>, avec un contour noir. Il monte, il s'efface, il disparaît :</p>
        ${code(`
extends Label

func _ready() -> void:
    var t := create_tween().set_parallel()   # les deux en même temps
    t.tween_property(self, "position:y", position.y - 16, 0.8)
    t.tween_property(self, "modulate:a", 0.0, 0.8).set_delay(0.3)
    await t.finished
    queue_free()
`, 'GDScript', 'scripts/texte_flottant.gd')}
        <p>Tout le jeu va vouloir s'en servir, alors on range la recette dans <code>global.gd</code> :</p>
        ${code(`
const TEXTE_FLOTTANT = preload("res://scenes/texte_flottant.tscn")

func texte_flottant(message: String, ou: Vector2) -> void:
    var l := TEXTE_FLOTTANT.instantiate()
    l.text = message
    l.position = ou + Vector2(-20, -16)
    get_tree().current_scene.call_deferred("add_child", l)
`, 'GDScript', 'global.gd')}`},
      {t: 'Fais-le apparaître', h: `<p>Quand on ramasse un objet, une ligne de plus :</p>
        ${code(`
func _on_body_entered(body: Node2D) -> void:
    if body.is_in_group("joueur"):
        Global.ajouter_objet(objet.id, nombre)
        Global.texte_flottant("+" + str(nombre) + " " + objet.nom, global_position)
        queue_free()
`, 'GDScript', 'scripts/recoltable.gd')}
        ${M.schema('jeu_flottant', ['Le texte monte et s\'efface.', 'Le héros vient de passer.'])}
        ${vois('à chaque trésor, son nom s\'envole.')}`},
      {t: 'Des plantes qui repoussent', h: `<p>Une herbe, ça repousse. Ajoute au récoltable un <b>Timer</b> nommé <code>TimerRepousse</code>, avec ${E('One Shot', 'Une seule fois')} coché. Puis :</p>
        ${code(`
@export var repousse: float = 0.0   # 0 = ne repousse pas

func _on_body_entered(body: Node2D) -> void:
    if not body.is_in_group("joueur") or not visible:
        return
    Global.ajouter_objet(objet.id, nombre)
    Global.texte_flottant("+" + str(nombre) + " " + objet.nom, global_position)
    if repousse <= 0:
        queue_free()
        return
    attendre_repousse()

func attendre_repousse() -> void:
    hide()
    $TimerRepousse.start(repousse)
    await $TimerRepousse.timeout
    show()
`, 'GDScript', 'scripts/recoltable.gd')}
        ${vois('mets ' + E('Repousse', 'Repousse') + ' sur 5 et ramasse l\'herbe. Écarte-toi... cinq secondes plus tard, la revoilà.')}
        ${tip('Si tu restes dessus, elle attend que tu repasses. Pas de récolte sans bouger !')}`}
    ],
    defi: {t: 'Le butin d\'alchimiste', h: '<p>Modifie la fonction <code>mourir()</code> des ennemis pour qu\'ils puissent lâcher un <b>Recoltable</b> avec une fiche choisie dans l\'Inspector (par exemple, les grimoires volants lâchent des plumes d\'orage).</p>', indice: 'Ajoute à l\'ennemi <code>@export var butin: Objet</code>. Dans <code>mourir()</code>, instancie <code>recoltable.tscn</code>, règle sa propriété <code>objet</code> AVANT de l\'ajouter à la scène (sinon <code>_ready()</code> s\'exécute sans fiche !).', solution: code(`
const RECOLTABLE = preload("res://scenes/recoltable.tscn")
@export var butin: Objet

func mourir() -> void:
    if butin:
        var r := RECOLTABLE.instantiate()
        r.objet = butin            # AVANT add_child !
        r.position = position
        get_parent().call_deferred("add_child", r)
    queue_free()`)},
    coffre: {t: 'Le « drop rate »', h: 'Les joueurs appellent « drop rate » la chance qu\'un monstre lâche un objet. Dans certains jeux en ligne, un objet ultra-rare peut avoir une chance sur 10 000 de tomber ! Les joueurs tiennent même des statistiques pour la calculer.'},
    bilan: ['@export var objet: Objet pour réutiliser une scène', 'set_parallel() pour animer plusieurs choses à la fois', 'Régler les propriétés avant add_child()']},
  {id: '6-5', num: 5, titre: "L'établi de l'alchimiste : le crafting", ico: 'epee', tags: ['code', 'ui'],
    resume: 'Des fiches de recettes, une fonction pour fabriquer et un menu d\'établi',
    fee: "Voici l'établi enchanté ! Pose 2 larmes de givre et 1 pierre de racine... et tu obtiens une épée de givre. Une <b>recette</b>, c'est juste une liste d'ingrédients et un résultat. Encore une fiche Resource !",
    objectifs: ['Créer la Resource Recette', 'Vérifier si on a les ingrédients', 'Un menu d\'établi avec les recettes disponibles'],
    etapes: [
      {t: 'La carte d\'une recette', h: `${M.schema('idee_recette', ['Les ingrédients.', 'Le résultat !'])}
        <p>Une recette aussi, c'est une fiche. Invente son modèle :</p>
        ${code(`
class_name Recette
extends Resource

@export var resultat: Objet
@export var nombre_resultat: int = 1
@export var ingredients: Dictionary[String, int] = {}   # id -> quantité
`, 'GDScript', 'scripts/recette.gd')}`},
      {t: 'Ta première recette', h: `<p>Crée un dossier <code>recettes</code>, puis une ressource <b>Recette</b> nommée <code>epee_givre.tres</code>.</p>
        ${M.schema('fiche_recette', ['Glisse ici la fiche de l\'épée.', 'Il faut 2 larmes de givre...', '... et 1 pierre de racine.', 'Chaque ligne s\'ajoute avec ce bouton.'])}`},
      {t: 'La formule magique', h: `<p>Fabriquer, c'est vérifier, enlever les ingrédients, puis donner l'objet. Dans <code>global.gd</code> :</p>
        ${code(`
func peut_fabriquer(r: Recette) -> bool:
    for id in r.ingredients:
        if not a_objet(id, r.ingredients[id]):
            return false      # il manque un ingrédient
    return true

func fabriquer(r: Recette) -> bool:
    if not peut_fabriquer(r):
        return false
    for id in r.ingredients:
        retirer_objet(id, r.ingredients[id])
    ajouter_objet(r.resultat.id, r.nombre_resultat)
    return true
`, 'GDScript', 'global.gd')}
        ${info('<code>return false</code> arrête tout, tout de suite. Si la boucle va jusqu\'au bout, c\'est qu\'il ne manque rien.')}`},
      {t: 'La fenêtre de la forge', h: `<p>Crée <code>etabli_menu.tscn</code> :</p>
        ${M.schema('menu_etabli', ['Le CanvasLayer, en mode Always, avec ' + E('Layer', 'Couche') + ' = 6. Cache-le avec l\'œil.', 'Une <b>VBoxContainer</b> : les recettes s\'y empileront.', 'Un bouton pour partir. Connecte son signal <code>pressed</code>.', 'Un son de marteau.'])}
        <p>Le Panel prend tout l'écran : clique dessus, puis sur le rond vert → ${E('Full Rect', 'Rectangle complet')}. Étire <code>Liste</code> en haut, presque aussi large que l'écran, et pose <code>Fermer</code> tout en bas.</p>
        ${code(`
extends CanvasLayer

@export var recettes: Array[Recette] = []
@onready var liste: VBoxContainer = $Panel/Liste

func ouvrir() -> void:
    show()
    get_tree().paused = true

func _on_fermer_pressed() -> void:
    hide()
    get_tree().paused = false
`, 'GDScript', 'scripts/etabli_menu.gd')}`},
      {t: 'L\'établi dans la salle', h: `<p>Dessine un établi. Sa scène ressemble à celle du coffre :</p>
        ${M.schema('etabli', ['Un StaticBody2D, avec ton dessin et sa forme.', 'La zone où l\'on peut appuyer sur E. Connecte ses deux signaux.', 'La fenêtre que tu viens de créer.'])}
        ${code(`
extends StaticBody2D

var joueur_proche: bool = false

func _on_zone_body_entered(body: Node2D) -> void:
    if body.is_in_group("joueur"):
        joueur_proche = true

func _on_zone_body_exited(body: Node2D) -> void:
    if body.is_in_group("joueur"):
        joueur_proche = false

func _unhandled_input(event: InputEvent) -> void:
    if joueur_proche and event.is_action_pressed("interagir"):
        get_viewport().set_input_as_handled()
        $EtabliMenu.ouvrir()
`, 'GDScript', 'scripts/etabli.gd')}
        ${vois('approche, appuie sur E : la forge s\'ouvre. Elle est vide, mais ça va changer.')}`},
      {t: 'Forge ton épée !', h: `<p>Un bouton par recette. Cette fois, c'est le code qui fabrique les boutons :</p>
        ${code(`
func ouvrir() -> void:
    show()
    get_tree().paused = true
    remplir()

func remplir() -> void:
    for b in liste.get_children():
        b.queue_free()
    for r in recettes:
        var b := Button.new()            # un bouton tout neuf
        b.icon = r.resultat.icone
        b.text = r.resultat.nom
        b.disabled = not Global.peut_fabriquer(r)
        b.pressed.connect(_on_fabriquer.bind(r))
        liste.add_child(b)

func _on_fabriquer(r: Recette) -> void:
    if Global.fabriquer(r):
        $SonForge.play()
        remplir()
`, 'GDScript', 'scripts/etabli_menu.gd')}
        <p>Dans <code>etabli.tscn</code>, clique sur <code>EtabliMenu</code> et glisse ta recette dans la liste ${E('Recettes', 'Recettes')}.</p>
        ${vois('ramasse 2 larmes et 1 pierre, puis clique. CLANG ! L\'épée est dans ton sac. ⚔️')}`},
      {t: 'Il manque quoi ?', h: `<p>Un bouton gris, d'accord, mais pourquoi ? Écris dessus ce qu'il faut apporter :</p>
        ${code(`
func texte_ingredients(r: Recette) -> String:
    var morceaux: Array[String] = []
    for id in r.ingredients:
        morceaux.append(str(r.ingredients[id]) + " " + Global.objet(id).nom)
    return ", ".join(morceaux)
`, 'GDScript', 'scripts/etabli_menu.gd')}
        <p>Et dans <code>remplir</code>, remplace la ligne du texte par ces deux-là. L'image montre déjà ce qu'on fabrique :</p>
        ${code(`
        b.text = texte_ingredients(r)
        b.tooltip_text = r.resultat.nom   # le nom, quand la souris passe dessus
`, 'GDScript', 'scripts/etabli_menu.gd')}
        ${M.schema('jeu_forge', ['Pour l\'épée, tu as tout : le bouton s\'allume.', 'Pour la potion, il manque des herbes : il reste gris.'])}
        ${vois('on sait enfin quoi chercher.')}`},
      {t: 'Ton livre de recettes', h: `<p>Quelques idées, à changer comme tu veux :</p>
        ${tbl(['Tu mets', 'Tu obtiens'], [['3 pierres de racine + 1 herbe de lune', '🛡️ Armure d\'écailles'], ['2 souffles captifs + 1 plume d\'orage', '📿 Amulette de vitesse'], ['2 herbes de lune', '🧪 2 potions']])}
        ${tip('Chaque établi a sa propre liste. La forge fait des armes, le chaudron des potions...')}`}
    ],
    defi: {t: 'La recette secrète', h: '<p>Certaines recettes sont <b>cachées</b> : elles n\'apparaissent dans l\'établi que lorsque le joueur a trouvé un parchemin de recette.</p>', indice: 'Ajoute <code>@export var secrete: bool</code> à la Recette, et une liste <code>recettes_apprises</code> dans Global (à sauvegarder !). Dans <code>remplir()</code>, saute les recettes secrètes non apprises avec <code>continue</code>.', solution: code(`
# recette.gd
@export var secrete: bool = false

# global.gd
var recettes_apprises: Array[String] = []   # chemins des fiches

# etabli_menu.gd, dans la boucle de remplir()
if r.secrete and not r.resource_path in Global.recettes_apprises:
    continue

# parchemin_recette.gd (un Recoltable spécial)
@export var recette: Recette
func _on_body_entered(body: Node2D) -> void:
    if body.is_in_group("joueur"):
        Global.recettes_apprises.append(recette.resource_path)
        Dialogue.lancer(["Tu as appris : " + recette.resultat.nom + " !"])
        queue_free()`) + '<p>Penser à ajouter recettes_apprises dans sauvegarder() et charger().</p>'},
    coffre: {t: 'Le crafting, une invention récente', h: 'Fabriquer ses objets à partir de ressources récoltées est devenu très populaire grâce aux jeux de survie et de construction des années 2010. Aujourd\'hui, on en trouve dans presque tous les genres, même dans les jeux d\'aventure !'},
    bilan: ['Une Recette = des ingrédients + un résultat', 'Vérifier puis consommer les ingrédients', 'Créer des boutons par le code avec Button.new()']},
  {id: '6-6', num: 6, titre: "S'équiper : arme, armure, accessoire", ico: 'epee', tags: ['code', 'ui'],
    resume: 'Des emplacements d\'équipement qui changent les capacités du héros',
    fee: "Tu as forgé une épée de givre, mais ton héros se bat toujours avec sa vieille épée ! Il faut pouvoir l'<b>équiper</b>. Et chaque équipement donnera des bonus : plus de dégâts, plus de vitesse, une chance de bloquer les coups...",
    objectifs: ['Trois emplacements d\'équipement dans Global', 'Équiper un objet depuis l\'inventaire', 'Calculer les bonus et les appliquer au héros'],
    etapes: [
      {t: 'Trois emplacements', h: `${M.schema('idee_equipement', ['Une arme.', 'Une armure.', 'Un accessoire.'])}
        <p>Global retient ce que porte le héros :</p>
        ${code(`
signal equipement_change

var equipement: Dictionary = {"arme": "", "armure": "", "accessoire": ""}

func equiper(o: Objet) -> void:
    if not o.categorie in equipement:
        return              # une larme de givre, ça ne se porte pas !
    equipement[o.categorie] = o.id
    equipement_change.emit()
`, 'GDScript', 'global.gd')}`},
      {t: 'Le bouton « Équiper »', h: `<p>Dans <code>inventaire.tscn</code>, ajoute au Panel un Button nommé <code>Equiper</code>. Cache-le avec l'œil, et connecte son signal <code>pressed</code>.</p>
        ${code(`
var objet_choisi: Objet = null

func _on_case_pressed(o: Objet) -> void:
    objet_choisi = o
    details.text = o.nom + "\\n" + o.description
    $Panel/Equiper.visible = o.categorie in Global.equipement

func _on_equiper_pressed() -> void:
    if objet_choisi:
        Global.equiper(objet_choisi)
        details.text = objet_choisi.nom + " est équipé !"
`, 'GDScript', 'scripts/inventaire.gd')}
        ${M.schema('jeu_equiper', ['Clique sur l\'épée.', 'Le bouton apparaît : on peut la porter.'])}
        ${vois('le bouton se montre pour l\'épée, mais pas pour une larme.')}`},
      {t: 'Elle frappe plus fort', h: `<p>Global additionne les bonus de tout ce que tu portes :</p>
        ${code(`
func bonus(stat: String) -> float:
    var total := 0.0
    for emplacement in equipement:
        var o := objet(equipement[emplacement])
        if o:
            total += o.get(stat)    # lit la case qui porte ce nom
    return total
`, 'GDScript', 'global.gd')}
        <p>Et ton coup d'épée en profite :</p>
        ${code(`
func _on_epee_body_entered(body: Node2D) -> void:
    if body.has_method("subir_coup"):
        body.subir_coup(1 + int(Global.bonus("bonus_attaque")), global_position)
        Global.arret_sur_image()
`, 'GDScript', 'heros.gd')}
        ${vois('équipe l\'épée de givre et frappe : 3 points de dégâts au lieu d\'un. Le slime ne comprend pas ce qui lui arrive.')}`},
      {t: 'Plus vite, plus solide', h: `<p>La vitesse : dans <code>_physics_process</code>, change la ligne de <code>cible_vitesse</code>.</p>
        ${code(`
    var cible_vitesse := direction * (vitesse + Global.bonus("bonus_vitesse"))
`, 'GDScript', 'heros.gd')}
        <p>La défense : dans <code>prendre_degats</code>, juste après le test <code>if invincible</code>.</p>
        ${code(`
    if randi_range(1, 100) <= Global.bonus("bonus_defense"):
        Global.texte_flottant("Bloqué !", global_position)
        return
`, 'GDScript', 'heros.gd')}
        ${vois('mets un bonus de vitesse de 30 à l\'amulette, équipe-la, et cours !')}
        ${math('Avec une défense de 25, le dé à 100 faces te sauve 25 fois sur 100 : un coup sur quatre.')}`},
      {t: 'Un arc dans l\'air', h: `<p>Dessine l'arc que laisse une épée : <b>16 × 16</b>, tout <b>blanc</b>, tourné vers la droite.</p>
        ${M.schema('trainee', ['Un Sprite2D nommé <code>Trainee</code>, sous <code>Epee</code>.', 'Caché : décoche ' + E('Visible', 'Visible') + '.', 'Ton arc.'])}
        <p>Dans <code>attaquer</code>, juste <b>avant</b> la ligne <code>await</code> :</p>
        ${code(`
    $Epee/Trainee.rotation = regard.angle()
    $Epee/Trainee.show()
`, 'GDScript', 'heros.gd')}
        <p>Et juste <b>après</b> :</p>
        ${code(`
    $Epee/Trainee.hide()
`, 'GDScript', 'heros.gd')}
        ${vois('chaque coup laisse un éclair blanc, du bon côté.')}`},
      {t: 'La couleur du givre', h: `<p>Ajoute une couleur sur les cartes, dans <code>objet.gd</code> :</p>
        ${code(`
@export var teinte: Color = Color.WHITE
`, 'GDScript', 'scripts/objet.gd')}
        <p>Choisis un joli cyan sur la fiche de l'épée. Puis, dans <code>heros.gd</code> :</p>
        ${code(`
func _ready() -> void:
    Global.equipement_change.connect(_on_equipement_change)
    _on_equipement_change()

func _on_equipement_change() -> void:
    var arme := Global.objet(Global.equipement["arme"])
    $Epee/Trainee.modulate = arme.teinte if arme else Color.WHITE
`, 'GDScript', 'heros.gd')}
        ${vois('équipe l\'épée : ton coup devient bleu glacé. La classe.')}
        ${info('Ton équipement n\'est pas encore sauvegardé. On s\'en occupe à la séance 8.')}`}
    ],
    coffre: {t: 'Les statistiques', h: 'Attaque, défense, vitesse... Ces chiffres viennent des jeux de rôle sur table des années 70, où l\'on lançait des dés pour savoir si une attaque réussissait. Ton <code>randi_range(1, 100)</code>, c\'est un dé à 100 faces !'},
    bilan: ['Un dictionnaire d\'emplacements d\'équipement', 'o.get(nom) pour lire une propriété par son nom', 'Des bonus additionnés et appliqués au héros']},
  {id: '6-7', num: 7, titre: 'Lancer des sorts : mana et éléments', ico: 'etoile', tags: ['code', 'effets', 'ui'],
    resume: 'Une jauge de mana, des fiches de sorts et des faiblesses élémentaires',
    fee: "Il est temps d'apprendre la <b>magie</b> ! Chaque sort a un élément (feu, glace, foudre, terre, vent), coûte de la <b>mana</b>, et certains ennemis sont plus sensibles à certains éléments. Un golem de glace déteste le feu !",
    objectifs: ['Une fiche Resource Sort', 'Une jauge de mana qui se recharge', 'Un projectile magique et des faiblesses élémentaires'],
    etapes: [
      {t: 'La carte d\'un sort', h: `<p>Tu connais la méthode ! Un modèle...</p>
        ${code(`
class_name Sort
extends Resource

@export var id: String = ""
@export var nom: String = ""
@export_enum("feu", "glace", "foudre", "terre", "vent", "fusion") var element: String = "feu"
@export var couleur: Color = Color.WHITE
@export var degats: int = 1
@export var cout: int = 10
@export var vitesse: float = 160.0
@export var taille: float = 1.0
@export var traverse: bool = false      # passe à travers les ennemis ?
`, 'GDScript', 'scripts/sort.gd')}
        <p>... et une fiche. Dans un dossier <code>sorts</code>, crée <code>flamme.tres</code> :</p>
        ${M.schema('fiche_sort', ['Son nom de code.', 'Son élément.', 'Un beau rouge orangé.'])}`},
      {t: 'Une boule de magie', h: `<p>Dessine une boule <b>blanche</b> de 8 × 8 : le code la colorera. Puis crée <code>sortilege.tscn</code> :</p>
        ${M.schema('sortilege', ['Un Area2D. Connecte <code>body_entered</code>.', 'Il prévient quand la boule sort de l\'écran. Connecte <code>screen_exited</code>.', 'Elle est sur l\'étage des tirs, et touche les murs et les ennemis.'])}
        ${code(`
extends Area2D

var sort: Sort
var direction := Vector2.RIGHT

func _ready() -> void:
    modulate = sort.couleur
    scale = Vector2.ONE * sort.taille

func _physics_process(delta: float) -> void:
    position += direction * sort.vitesse * delta

func _on_body_entered(_body: Node2D) -> void:
    queue_free()

func _on_visible_on_screen_notifier_2d_screen_exited() -> void:
    queue_free()
`, 'GDScript', 'scripts/sortilege.gd')}`},
      {t: 'Boule de feu !', h: `<p>Crée l'action <code>magie</code>, touche <b>F</b>. Global retient les sorts :</p>
        ${code(`
const SORTS := {
    "flamme": preload("res://sorts/flamme.tres"),
}
var sorts_connus: Array[String] = ["flamme"]
var sort_actif: int = 0
`, 'GDScript', 'global.gd')}
        <p>Le héros lance celui qui est choisi :</p>
        ${code(`
const SORTILEGE = preload("res://scenes/sortilege.tscn")

func lancer_sort() -> void:
    var s: Sort = Global.SORTS[Global.sorts_connus[Global.sort_actif]]
    var b := SORTILEGE.instantiate()
    b.sort = s
    b.direction = regard
    b.position = position + Vector2(0, -8) + regard * 10   # au milieu du corps
    get_parent().add_child(b)
`, 'GDScript', 'heros.gd')}
        <p>Et dans <code>_physics_process</code>, sous le test de l'attaque :</p>
        ${code(`
    if Input.is_action_just_pressed("magie"):
        lancer_sort()
`, 'GDScript', 'heros.gd')}
        ${vois('F ! Une boule rouge part devant toi. F, F, F, F... d\'accord, il faut une limite.')}`},
      {t: 'La jauge bleue', h: `<p>La magie fatigue. L'énergie du magicien s'appelle la <b>mana</b> :</p>
        ${code(`
signal mana_change(valeur: float)

var mana_max: float = 50.0
var mana: float = 50.0:
    set(v):
        mana = clampf(v, 0.0, mana_max)
        mana_change.emit(mana)
`, 'GDScript', 'global.gd')}
        <p>Ajoute au HUD une <b>ProgressBar</b> nommée <code>BarreMana</code> :</p>
        ${M.schema('barre_mana', ['Pleine à 50.', 'Sans le pourcentage écrit dessus.'])}
        <p>À la fin du <code>_ready()</code> du HUD, branche-la :</p>
        ${code(`
    Global.mana_change.connect(_on_mana_change)
    _on_mana_change(Global.mana)
`, 'GDScript', 'hud.gd')}
        ${code(`
func _on_mana_change(valeur: float) -> void:
    $BarreMana.value = valeur
`, 'GDScript', 'hud.gd')}`},
      {t: 'Chaque sort a un prix', h: `<p>Pas assez de mana, pas de magie. La nouvelle version de <code>lancer_sort</code> :</p>
        ${code(`
func lancer_sort() -> void:
    var s: Sort = Global.SORTS[Global.sorts_connus[Global.sort_actif]]
    if Global.mana < s.cout:
        Global.texte_flottant("Pas assez de mana", global_position)
        return
    Global.mana -= s.cout
    var b := SORTILEGE.instantiate()
    b.sort = s
    b.direction = regard
    b.position = position + Vector2(0, -8) + regard * 10
    get_parent().add_child(b)
`, 'GDScript', 'heros.gd')}
        <p>Elle remonte toute seule. Dans le <code>_process</code> de la torche, ajoute une ligne, et enlève le tiret bas de <code>_delta</code> :</p>
        ${code(`
func _process(delta: float) -> void:
    $Torche.energy = 1.0 + randf_range(-0.08, 0.08)
    Global.mana += 4.0 * delta     # 4 points par seconde
`, 'GDScript', 'heros.gd')}
        ${vois('la barre bleue descend à chaque boule, puis se remplit doucement.')}`},
      {t: 'Cinq éléments', h: `<p>Crée quatre autres fiches : <code>givre</code> (glace, cyan), <code>eclair</code> (foudre, jaune), <code>roc</code> (terre, brun) et <code>rafale</code> (vent, vert pâle). Ajoute-les au livre :</p>
        ${code(`
const SORTS := {
    "flamme": preload("res://sorts/flamme.tres"),
    "givre": preload("res://sorts/givre.tres"),
    "eclair": preload("res://sorts/eclair.tres"),
    "roc": preload("res://sorts/roc.tres"),
    "rafale": preload("res://sorts/rafale.tres"),
}
`, 'GDScript', 'global.gd')}
        <p>Une action <code>changer_sort</code>, touche <b>R</b>, passe au suivant. Sous le test de la magie :</p>
        ${code(`
    if Input.is_action_just_pressed("changer_sort"):
        Global.sort_actif = (Global.sort_actif + 1) % Global.sorts_connus.size()
        var s: Sort = Global.SORTS[Global.sorts_connus[Global.sort_actif]]
        Global.texte_flottant(s.nom, global_position)
`, 'GDScript', 'heros.gd')}
        ${M.schema('idee_modulo', ['Le premier sort, numéro 0.', 'R : le suivant.', 'Encore R : le dernier. Et ensuite, on revient au début.'])}
        ${vois('pour essayer, mets <code>["flamme", "givre", "eclair"]</code> dans <code>sorts_connus</code>. R change de sort, F le lance. Remets ensuite <code>["flamme"]</code> : les autres se gagnent !')}
        ${math('<code>%</code> donne le reste d\'une division. 3 ÷ 3 = 1, reste <b>0</b> : retour au premier sort.')}`},
      {t: 'Point faible touché !', h: `<p>Chaque ennemi craint un élément. Dans <code>slime.gd</code>, puis chez les autres :</p>
        ${code(`
@export var faiblesse: String = ""     # par exemple "feu"
@export var resistance: String = ""    # par exemple "glace"

func subir_magie(s: Sort, depuis: Vector2) -> void:
    var d := s.degats
    if s.element == faiblesse:
        d *= 2
        Global.texte_flottant("Point faible touché !", global_position)
    elif s.element == resistance:
        d = 0
        Global.texte_flottant("Aucun effet...", global_position)
    if d > 0:
        subir_coup(d, depuis)
`, 'GDScript', 'slime.gd')}
        <p>La boule doit le prévenir :</p>
        ${code(`
func _on_body_entered(body: Node2D) -> void:
    if body.has_method("subir_magie"):
        body.subir_magie(sort, global_position)
        if sort.traverse:
            return
    queue_free()
`, 'GDScript', 'scripts/sortilege.gd')}
        ${vois('écris <code>feu</code> dans la faiblesse d\'un slime, et montre-lui ta flamme.')}`},
      {t: 'Qui bat qui ?', h: `${fig(`<svg viewBox="0 0 300 150" width="300" style="font-family:Pixelify,sans-serif"><rect width="300" height="150" fill="#fffdf4"/>${[['🔥', 'feu', 150, 20], ['❄️', 'glace', 255, 70], ['⚡', 'foudre', 215, 130], ['🪨', 'terre', 85, 130], ['🌪️', 'vent', 45, 70]].map(([i, n, x, y]) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="20">${i}</text><text x="${x}" y="${y + 14}" text-anchor="middle" font-size="10">${n}</text>`).join('')}<path d="M165,26 L240,60" stroke="#e0344b" stroke-width="2" marker-end="url(#e6)"/><path d="M245,90 L225,115" stroke="#e0344b" stroke-width="2" marker-end="url(#e6)"/><path d="M195,128 L105,128" stroke="#e0344b" stroke-width="2" marker-end="url(#e6)"/><path d="M75,118 L52,90" stroke="#e0344b" stroke-width="2" marker-end="url(#e6)"/><path d="M58,58 L135,24" stroke="#e0344b" stroke-width="2" marker-end="url(#e6)"/><defs><marker id="e6" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8z" fill="#e0344b"/></marker></defs></svg>`, 'Chaque élément est fort contre le suivant : le feu fait fondre la glace...')}
        <p>C'est un exemple. Invente ton propre cercle, et note-le dans ton carnet d'idées !</p>`}
    ],
    defi: {t: 'Le parchemin de sort', h: '<p>Crée un objet à ramasser qui apprend un nouveau sort au héros (par exemple, le parchemin de givre ajoute « givre » à <code>sorts_connus</code>).</p>', indice: 'Un Area2D avec <code>@export var id_sort: String</code>. Vérifie que le sort n\'est pas déjà connu avec <code>not id_sort in Global.sorts_connus</code> avant de l\'ajouter.', solution: code(`
extends Area2D
@export var id_sort: String = "givre"

func _on_body_entered(body: Node2D) -> void:
    if body.is_in_group("joueur"):
        if not id_sort in Global.sorts_connus:
            Global.sorts_connus.append(id_sort)
            Dialogue.lancer(["Nouveau sort : " + Global.SORTS[id_sort].nom + " !", "Appuie sur R pour le choisir."])
        queue_free()`) + '<p>Ajouter sorts_connus, mana et mana_max à la sauvegarde.</p>'},
    coffre: {t: 'Le pentagramme des éléments', h: 'Dans la philosophie chinoise ancienne, cinq éléments (bois, feu, terre, métal, eau) forment un cycle où chacun nourrit le suivant et en affaiblit un autre. De nombreux jeux s\'en inspirent pour leurs systèmes de magie.'},
    bilan: ['Une fiche Sort pour chaque magie', 'Une jauge (mana) avec un setter et clampf()', 'Le modulo % pour faire tourner une liste']},
  {id: '6-8', num: 8, titre: 'Le cercle de fusion : créer de nouvelles magies', ico: 'xp', tags: ['code', 'ui', 'effets'],
    resume: 'Combiner deux éléments pour découvrir des sorts inédits',
    fee: "Voici le plus grand secret de la tour : le <b>cercle de fusion</b> ! Mélange deux magies et découvre-en une nouvelle. Feu + glace = vapeur ! Foudre + vent = tempête ! Et le code derrière cette magie est étonnamment simple...",
    objectifs: ['Une table de fusion avec des clés triées', 'Une fonction fusionner()', 'Un menu de fusion avec deux listes déroulantes'],
    etapes: [
      {t: 'Feu + glace = ?', h: `${M.schema('idee_fusion', ['Une flamme.', 'Un éclat de givre.', 'De la <b>vapeur</b> !'])}
        <p>Une fusion, c'est une ligne dans un dictionnaire :</p>
        ${code(`
const FUSIONS := {
    "feu+glace": "vapeur",
}

func cle_fusion(a: String, b: String) -> String:
    var duo: Array[String] = [a, b]
    duo.sort()                  # par ordre alphabétique
    return "+".join(duo)
`, 'GDScript', 'global.gd')}
        ${info('Pourquoi trier ? « glace + feu » et « feu + glace », c\'est la même chose. Rangés par ordre alphabétique, ils donnent toujours <code>"feu+glace"</code>.')}`},
      {t: 'La première fusion', h: `<p>Crée la fiche <code>vapeur.tres</code> : élément <b>fusion</b>, blanche, taille 2, et coche ${E('Traverse', 'Traverse')}. Ajoute-la au livre des sorts :</p>
        ${code(`
const SORTS := {
    "flamme": preload("res://sorts/flamme.tres"),
    "givre": preload("res://sorts/givre.tres"),
    "eclair": preload("res://sorts/eclair.tres"),
    "roc": preload("res://sorts/roc.tres"),
    "rafale": preload("res://sorts/rafale.tres"),
    "vapeur": preload("res://sorts/vapeur.tres"),
}
`, 'GDScript', 'global.gd')}
        <p>Puis la fonction qui mélange :</p>
        ${code(`
func fusionner(a: Sort, b: Sort) -> Sort:
    if a == b:
        return null
    var cle := cle_fusion(a.element, b.element)
    if not FUSIONS.has(cle):
        return null              # ils ne s'entendent pas
    var id_nouveau: String = FUSIONS[cle]
    if not id_nouveau in sorts_connus:
        sorts_connus.append(id_nouveau)
    return SORTS[id_nouveau]
`, 'GDScript', 'global.gd')}`},
      {t: 'La fenêtre du cercle', h: `<p>Crée <code>cercle_fusion.tscn</code> :</p>
        ${M.schema('cercle_arbre', ['Le CanvasLayer, en mode Always et caché, avec ' + E('Layer', 'Couche') + ' = 6.', 'Deux <b>OptionButton</b> : des listes où choisir.', 'Le bouton magique, et celui pour partir. Connecte leurs signaux <code>pressed</code>.', 'Le Label du résultat.', 'Des particules et un son.'])}
        <p>Étire le Panel : environ <b>240 × 130</b>. Les deux listes vont en haut, côte à côte, le résultat au milieu, et les deux boutons en bas.</p>
        ${code(`
extends CanvasLayer

func ouvrir() -> void:
    show()
    get_tree().paused = true
    for choix in [$Panel/ChoixA, $Panel/ChoixB]:
        choix.clear()
        for id in Global.sorts_connus:
            choix.add_item(Global.SORTS[id].nom)
    $Panel/Resultat.text = "Choisis deux magies..."

func _on_fermer_pressed() -> void:
    hide()
    get_tree().paused = false
`, 'GDScript', 'scripts/cercle_fusion.gd')}`},
      {t: 'Un cercle au sol', h: `<p>Dessine un cercle de runes de <b>32 × 32</b>. Pour l'ouvrir, réutilise ton établi :</p>
        ${ol(['Duplique <code>etabli.tscn</code> en <code>cercle.tscn</code>, et <code>etabli.gd</code> en <code>cercle.gd</code>. Accroche le nouveau script.', 'Change le dessin, et remplace <code>EtabliMenu</code> par ta scène <code>CercleFusion</code>.', 'Dans <code>cercle.gd</code>, la dernière ligne devient <code>$CercleFusion.ouvrir()</code>.'])}
        ${M.schema('jeu_cercle', ['Le cercle, au milieu de la salle.'])}
        ${vois('E sur le cercle : la fenêtre s\'ouvre, et tes sorts sont dans les listes.')}`},
      {t: 'Fusionne !', h: `${code(`
func sort_choisi(choix: OptionButton) -> Sort:
    return Global.SORTS[Global.sorts_connus[choix.selected]]

func _on_fusionner_pressed() -> void:
    var nouveau := Global.fusionner(sort_choisi($Panel/ChoixA), sort_choisi($Panel/ChoixB))
    if nouveau:
        $Panel/Resultat.text = "✨ Tu as créé : " + nouveau.nom + " !"
        $Panel/Resultat.modulate = nouveau.couleur
        $Eclat.restart()          # des particules jaillissent
        $SonFusion.play()
    else:
        $Panel/Resultat.text = "Les magies se repoussent..."
        $Panel/Resultat.modulate = Color.WHITE
`, 'GDScript', 'scripts/cercle_fusion.gd')}
        ${M.schema('jeu_fusion', ['Une première magie.', 'Une deuxième, d\'un autre élément.', 'Et...'])}
        ${vois('la vapeur est née ! Ferme, choisis-la avec R, et souffle sur les slimes.')}
        ${tip('Il faut connaître deux sorts différents. Pour essayer, ajoute <code>"givre"</code> à <code>sorts_connus</code>. Plus tard, cache un parchemin de sort sur le chemin (c\'est le défi de la séance 7).')}`},
      {t: 'Sept magies interdites', h: `<p>À toi d'inventer leurs pouvoirs ! Voici des idées :</p>
        ${tbl(['Fusion', 'Sort', 'Idée'], [['🔥 ❄️', 'Vapeur', 'énorme, traverse tout'], ['🔥 🪨', 'Lave', 'lente, 3 dégâts'], ['🔥 🌪️', 'Tornade de feu', 'rapide, traverse'], ['⚡ ❄️', 'Cristal-tonnerre', '4 dégâts, mais cher'], ['⚡ 🌪️', 'Tempête', 'très rapide'], ['❄️ 🌪️', 'Blizzard', 'large et bleu'], ['🪨 🌪️', 'Tempête de sable', 'taille 3']])}
        <p>Pour chacune : une fiche, et une ligne dans chaque dictionnaire. À la fin :</p>
        ${code(`
const FUSIONS := {
    "feu+glace": "vapeur",
    "feu+terre": "lave",
    "feu+vent": "tornade_feu",
    "foudre+glace": "cristal_tonnerre",
    "foudre+vent": "tempete",
    "glace+vent": "blizzard",
    "terre+vent": "tempete_sable",
}
`, 'GDScript', 'global.gd')}
        ${code(`
const SORTS := {
    "flamme": preload("res://sorts/flamme.tres"),
    "givre": preload("res://sorts/givre.tres"),
    "eclair": preload("res://sorts/eclair.tres"),
    "roc": preload("res://sorts/roc.tres"),
    "rafale": preload("res://sorts/rafale.tres"),
    "vapeur": preload("res://sorts/vapeur.tres"),
    "lave": preload("res://sorts/lave.tres"),
    "tornade_feu": preload("res://sorts/tornade_feu.tres"),
    "cristal_tonnerre": preload("res://sorts/cristal_tonnerre.tres"),
    "tempete": preload("res://sorts/tempete.tres"),
    "blizzard": preload("res://sorts/blizzard.tres"),
    "tempete_sable": preload("res://sorts/tempete_sable.tres"),
}
`, 'GDScript', 'global.gd')}`},
      {t: 'Ne perds jamais ta magie', h: `<p>La sauvegarde doit connaître tes nouveautés. Dans <code>global.gd</code>, à la fin de <code>nouvelle_partie</code> :</p>
        ${code(`
    equipement = {"arme": "", "armure": "", "accessoire": ""}
    mana_max = 50.0
    mana = mana_max
    sorts_connus = ["flamme"]
    sort_actif = 0
`, 'GDScript', 'global.gd')}
        <p>Dans <code>sauvegarder</code>, sous la ligne <code>"aventure"</code> :</p>
        ${code(`
        "equipement": equipement,
        "mana_max": mana_max,
        "sorts_connus": sorts_connus,
`, 'GDScript', 'global.gd')}
        <p>Dans <code>charger</code>, juste avant <code>Aventure.reprendre</code> :</p>
        ${code(`
    var eq: Dictionary = donnees.get("equipement", {})
    for emplacement in equipement:
        equipement[emplacement] = str(eq.get(emplacement, ""))
    mana_max = float(donnees.get("mana_max", 50.0))
    mana = mana_max
    sorts_connus.assign(donnees.get("sorts_connus", ["flamme"]))
    sort_actif = 0
`, 'GDScript', 'global.gd')}
        ${vois('sauvegarde, quitte, continue : ton épée et tes sorts sont encore là. Même une vieille sauvegarde marche toujours !')}`},
      {t: 'Point de contrôle', h: `<p>Quelque chose coince ? Compare avec les deux scripts complets.</p>${controle('heros.gd à la fin du monde 6', CK_HEROS_6, 'scripts/heros.gd')}${controle('global.gd à la fin du monde 6', CK_GLOBAL_6, 'scripts/global.gd')}
        ${fee('Tu es un véritable alchimiste, {PSEUDO} ! Sac, forge, équipement, magie, fusion : ce sont les secrets des plus grands jeux de rôle. L\'Archimage t\'attend au sommet de la tour...')}`}
    ],
    defi: {t: 'La triple fusion', h: '<p>Permets de fusionner un sort <b>déjà fusionné</b> avec un troisième élément pour obtenir un sort légendaire (par exemple : vapeur + foudre = « orage ultime »).</p>', indice: 'Les clés peuvent aussi utiliser l\'<b>id</b> du sort au lieu de son élément. Si <code>a.element == "fusion"</code>, utilise <code>a.id</code> pour construire la clé. Ajoute « eclair+vapeur » ou « foudre+vapeur » à la table.', solution: code(`
func ingredient_fusion(s: Sort) -> String:
    return s.id if s.element == "fusion" else s.element

func fusionner(a: Sort, b: Sort) -> Sort:
    if a == b:
        return null
    var cle := cle_fusion(ingredient_fusion(a), ingredient_fusion(b))
    # ... le reste ne change pas

# Dans FUSIONS :
#   "foudre+vapeur": "orage_ultime",
#   "lave+vent": "meteore",`) + '<p>Les clés restent triées : « foudre » < « vapeur » dans l\'ordre alphabétique.</p>'},
    coffre: {t: 'Les jeux de découverte', h: 'Il existe des jeux entiers basés sur la fusion : on commence avec 4 éléments (eau, feu, terre, air) et on combine pour découvrir des centaines de choses, jusqu\'à... l\'univers entier ! Ton cercle de fusion pourrait devenir un jeu à lui tout seul.'},
    bilan: ['Une table de correspondance (dictionnaire de fusions)', 'Trier pour que l\'ordre n\'ait pas d\'importance', 'OptionButton pour une liste déroulante']}
  ],
  quiz: [
    {q: 'Qu\'est-ce qu\'une Resource dans Godot ?', c: ['Un node qu\'on voit à l\'écran', 'Une fiche de données réutilisable, enregistrée dans un fichier .tres', 'Un son', 'Une scène'], ok: 1, e: 'SpriteFrames, TileSet, Theme... et tes fiches Objet, Recette et Sort sont des Resources.'},
    {q: 'À quoi sert « class_name Objet » ?', c: ['À donner un nom à ton nouveau type, connu partout dans le projet', 'À renommer le fichier', 'À supprimer la classe', 'À cacher le script'], ok: 0, e: 'Godot connaît alors le type Objet partout, comme ses propres types.'},
    {q: 'Pourquoi garder l\'inventaire avec des id (« herbe_lune » : 3) ?', c: ['C\'est plus joli', 'La sauvegarde JSON continue de marcher (que du texte et des nombres)', 'C\'est obligatoire', 'Pour aller plus vite'], ok: 1, e: 'Le catalogue retrouve la fiche à partir de l\'id quand on en a besoin.'},
    {q: 'Dans peut_fabriquer(), que fait « return false » dans la boucle ?', c: ['Il continue la boucle', 'Il arrête la fonction tout de suite : il manque un ingrédient', 'Il fabrique l\'objet', 'Il recommence'], ok: 1, e: 'return quitte immédiatement la fonction.'},
    {q: 'Que vaut (2 + 1) % 3 ?', c: ['3', '1', '0', '2'], ok: 2, e: '3 divisé par 3 = 1, reste 0. Le modulo fait « tourner » la liste.'},
    {q: 'Avec bonus_defense = 25, quelle est la chance de bloquer un coup ?', c: ['1 sur 25', '1 sur 4', '1 sur 2', 'Toujours'], ok: 1, e: '25 chances sur 100 = 1 sur 4.'},
    {q: 'Pourquoi trie-t-on les deux éléments dans cle_fusion() ?', c: ['Pour que « glace+feu » et « feu+glace » donnent la même clé', 'Pour aller plus vite', 'Pour l\'ordre d\'affichage', 'Ce n\'est pas utile'], ok: 0, e: 'Une seule ligne par fusion dans la table, quel que soit l\'ordre choisi.'},
    {q: 'Pourquoi règle-t-on r.objet AVANT add_child(r) ?', c: ['Parce que _ready() s\'exécute pendant add_child() et a besoin de la fiche', 'Ce n\'est pas important', 'Pour économiser la mémoire', 'Parce que add_child efface les propriétés'], ok: 0, e: '_ready() est appelée quand le node entre dans l\'arbre : la fiche doit déjà être là.'}
  ]
};
