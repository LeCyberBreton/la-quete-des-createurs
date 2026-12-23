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
    objectifs: ['Les règles d\'une bonne icône', 'Dessiner 6 ingrédients et 3 équipements', 'Une petite animation de scintillement'],
    etapes: [
      {t: 'Les règles d\'une icône', h: `${ul(['<b>Une silhouette claire</b> : même en noir, on doit reconnaître l\'objet.', '<b>Une couleur dominante</b> par objet : rouge pour le feu, bleu pour la glace...', '<b>Un contour foncé</b> pour qu\'elle se détache de n\'importe quel fond.', '<b>Remplir la case</b> : un objet de 16 × 16 doit occuper presque toute la case.'])}<div class="center">${['rubis', 'cle', 'epee', 'coeur', 'xp', 'flocon'].map(n => spriteSVG(n, 48)).join(' ')}</div>`},
      {t: 'Les ingrédients', h: `<p>Sur une toile de <b>96 × 16</b> (6 cases), dessine :</p>${tbl(['Ingrédient', 'Idée de dessin', 'Élément'], [['Herbe de lune', 'feuille argentée avec un reflet bleu', '🌙'], ['Braise éternelle', 'petit charbon rouge et orange', '🔥 feu'], ['Larme de givre', 'goutte bleu pâle et cristalline', '❄️ glace'], ['Plume d\'orage', 'plume jaune avec un éclair', '⚡ foudre'], ['Pierre de racine', 'caillou brun avec de la mousse', '🪨 terre'], ['Souffle captif', 'petit nuage tourbillonnant dans une fiole', '🌪️ vent']])}<p>Exporte chaque icône séparément (avec une sélection et ${E('Export', 'Exporter')}), ou toute la planche : Godot sait découper une planche en icônes grâce aux ${E('AtlasTexture', 'Textures d\'atlas')}.</p>`},
      {t: 'Les équipements', h: `<p>Dessine aussi : une <b>épée de givre</b>, une <b>armure d'écailles</b> et une <b>amulette de vitesse</b>. Pour qu'ils aient l'air « magiques », ajoute un pixel très clair qui brille sur l'arête et une couleur de lueur autour.</p>${tip('Une idée de pro : les objets ordinaires ont un contour gris, les rares un contour bleu, les légendaires un contour doré. Le joueur comprend tout de suite la valeur d\'un objet !')}`},
      {t: 'Le scintillement', h: `<p>Pour les objets à ramasser au sol, fais une animation de 4 images : l'objet monte d'un pixel puis redescend, et une petite étoile ✦ apparaît sur l'image 3. Exporte en spritesheet.</p>`}
    ],
    coffre: {t: 'L\'alchimie, une vraie science ?', h: 'Il y a plusieurs siècles, les alchimistes cherchaient à transformer le plomb en or. Ils ont échoué... mais en essayant, ils ont découvert plein de techniques qui ont donné naissance à la <b>chimie</b> moderne !'},
    bilan: ['Une icône lisible : silhouette, couleur, contour', 'Une couleur dominante par élément', 'Des contours de couleur pour la rareté']},
  {id: '6-2', num: 2, titre: 'Les fiches d\'objets : les Resources', ico: 'parchemin', tags: ['code', 'scene'],
    resume: 'Créer ton propre type de données et remplir des fiches dans l\'Inspector',
    fee: "Jusqu'ici, un objet n'était qu'un mot dans un dictionnaire (\"cle\"). Mais un objet d'alchimie a un nom, une icône, une description, des bonus... Il nous faut une <b>fiche</b> pour chaque objet. Dans Godot, ces fiches s'appellent des <b>Resources</b>, et tu peux inventer les tiennes !",
    objectifs: ['Comprendre ce qu\'est une Resource', 'Créer la classe Objet avec class_name', 'Créer des fiches .tres dans l\'Inspector'],
    etapes: [
      {t: 'Une Resource, c\'est une fiche', h: `<p>Tu utilises déjà des Resources sans le savoir : un <b>SpriteFrames</b>, un <b>TileSet</b>, une <b>RectangleShape2D</b>, un <b>Theme</b>... Ce sont des fiches de données qu'on remplit dans l'${E('Inspector', 'Inspecteur')} et qu'on peut réutiliser partout.</p>${fig(`<svg viewBox="0 0 300 110" width="300" style="font-family:Pixelify,sans-serif"><rect width="300" height="110" fill="#fffdf4"/><rect x="10" y="10" width="130" height="90" rx="6" fill="#fff8d8" stroke="#1d1530" stroke-width="2"/><text x="20" y="28" font-size="12">📜 Fiche « Objet »</text><text x="20" y="46" font-size="10">id : epee_givre</text><text x="20" y="60" font-size="10">nom : Épée de givre</text><text x="20" y="74" font-size="10">categorie : arme</text><text x="20" y="88" font-size="10">bonus_attaque : 2</text>${spriteSVG('epee', 40).replace('<svg', '<svg x="160" y="20"')}<text x="206" y="42" font-size="11">← la fiche</text><text x="206" y="56" font-size="11">décrit l'objet</text></svg>`, 'Une fiche (Resource) pour chaque objet du jeu')}`},
      {t: 'Créer la classe Objet', h: `<p>Crée un script <code>scripts/objet.gd</code> qui hérite de <b>Resource</b> :</p>${code(`
class_name Objet
extends Resource

@export var id: String = ""
@export var nom: String = ""
@export_multiline var description: String = ""
@export var icone: Texture2D
@export_enum("ingredient", "arme", "armure", "accessoire", "potion") var categorie: String = "ingredient"
@export var element: String = ""        # "feu", "glace", "foudre", "terre", "vent"

@export_group("Bonus d'équipement")
@export var bonus_attaque: int = 0
@export var bonus_defense: int = 0      # chance de bloquer un coup, en %
@export var bonus_vitesse: float = 0.0
`, 'GDScript', 'scripts/objet.gd')}${info('<code>class_name Objet</code> donne un <b>nom</b> à ton type. Godot le connaît maintenant partout, comme s\'il était fourni avec le logiciel ! <code>@export_enum</code> crée une liste déroulante, et <code>@export_group</code> range les réglages dans une section repliable.')}`},
      {t: 'Remplir des fiches', h: `${ol(['Crée un dossier <code>objets</code>.', 'Clic droit dessus → ' + E('Create New', 'Créer nouveau') + ' → ' + E('Resource...', 'Ressource...') + ', cherche <b>Objet</b> (ta classe !), nomme le fichier <code>herbe_lune.tres</code>.', 'Double-clique dessus : remplis la fiche dans l\'' + E('Inspector', 'Inspecteur') + ' (id = <code>herbe_lune</code>, nom, description, icône...).', 'Crée une fiche pour chaque ingrédient et équipement de la séance 1. Crée aussi <code>cle.tres</code> et <code>potion.tres</code> pour les objets déjà existants.'])}${M.godot({tree: [['Node2D', '(aucune scène)', 0]], fs: ['📁 res://', '  📁 objets', '    📜 herbe_lune.tres', '    📜 braise.tres', '    📜 larme_givre.tres', '    📜 epee_givre.tres', '  📁 scripts', '    📄 objet.gd'], insp: {type: 'Node', name: 'epee_givre.tres', props: [['#', 'objet.gd'], ['Id', 'epee_givre'], ['Nom', 'Épée de givre'], ['Description', 'Une lame froide comme...'], ['Icone', '🖼 epee_givre.png'], ['Categorie', 'arme ▾', true], ['Element', 'glace'], ['#', '▾ Bonus d\'équipement'], ['Bonus Attaque', '2', true], ['Bonus Defense', '0'], ['Bonus Vitesse', '0']]}, hl: ['fs', 'inspector'], notes: ['Les fiches <code>.tres</code> rangées dans le dossier <code>objets</code>.', 'Une fiche ouverte dans l\'' + E('Inspector', 'Inspecteur') + ' : la liste déroulante vient de <code>@export_enum</code>.']})}`},
      {t: 'Le catalogue dans Global', h: `<p>Pour retrouver une fiche à partir de son id, crée un « catalogue » dans <code>global.gd</code> :</p>${code(`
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

func objet(id: String) -> Objet:
    return OBJETS.get(id)
`, 'GDScript', 'global.gd')}${warn('<code>preload</code> charge le fichier dès le lancement du jeu : si une fiche n\'existe pas encore (ou si son nom est différent), Godot refuse de démarrer et affiche une erreur rouge. Écris seulement les lignes des fiches que tu as <b>vraiment</b> créées, et ajoute les autres au fur et à mesure.')}${info('On garde l\'inventaire sous forme d\'<b>id</b> (« herbe_lune » : 3). C\'est malin : la sauvegarde JSON du monde 4 continue de marcher sans rien changer, car elle ne contient que du texte et des nombres !')}`}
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
      {t: 'La case', h: `<p>Scène <code>case.tscn</code> : un simple <b>Button</b> de 24 × 24 (${E('Custom Minimum Size', 'Taille minimale')}), avec ${E('Expand Icon', 'Agrandir l\'icône')} coché et ${E('Icon Alignment', 'Alignement de l\'icône')} centré.</p>${code(`
extends Button

func remplir(o: Objet, nombre: int) -> void:
    icon = o.icone
    text = str(nombre) if nombre > 1 else ""
    tooltip_text = o.nom
`, 'GDScript', 'scripts/case.gd')}`},
      {t: 'La fenêtre d\'inventaire', h: `<p>Scène <code>inventaire.tscn</code> : CanvasLayer (${E('Layer', 'Couche')} 6, ${E('Process Mode', 'Mode de traitement')} <b>Always</b>) → Panel → <b>GridContainer</b> <code>Grille</code> (${E('Columns', 'Colonnes')} = 6) + Label <code>Details</code> (avec retour à la ligne).</p>${M.godot({tree: [['CanvasLayer', 'Inventaire', 0, 'script'], ['Panel', 'Panel', 1], ['GridContainer', 'Grille', 2, 'sel'], ['Label', 'Details', 2]], sceneTab: 'inventaire', view: `<div style="position:absolute;left:80px;top:50px;width:200px;height:110px;background:#2c1554;border:2px solid #b07aff;border-radius:4px;padding:6px"><div style="display:grid;grid-template-columns:repeat(6,22px);gap:3px">${['xp', 'flocon', 'rubis', 'epee', 'cle', 'coeur', '', '', '', '', '', ''].map(n => `<span style="width:22px;height:22px;background:#3a3358;border:1px solid #6a50b0;display:grid;place-items:center">${n ? spriteSVG(n, 16) : ''}</span>`).join('')}</div><div style="color:#fff;font-size:9px;margin-top:6px">Larme de givre<br><span style="color:#aaa">Une goutte qui ne fond jamais.</span></div></div>`, insp: {type: 'GridContainer', name: 'Grille', props: [['Columns', '6', true], ['#', 'Theme Overrides'], ['H Separation', '3'], ['V Separation', '3']]}, hl: ['inspector'], notes: ['La GridContainer range les cases toute seule : 6 par ligne.']})}`},
      {t: 'Le code de l\'inventaire', h: `<p>Crée l'action <code>inventaire</code> (touche <b>I</b>).</p>${info('Pourquoi pas la touche Tab ? Dans les menus, Godot s\'en sert déjà pour passer d\'un bouton à l\'autre : quand une case de l\'inventaire est sélectionnée, la touche Tab serait « mangée » par le menu, et l\'inventaire ne se fermerait plus.')}${code(`
extends CanvasLayer

const CASE = preload("res://scenes/case.tscn")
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
    for ancienne in grille.get_children():
        ancienne.queue_free()          # on vide la grille
    details.text = "Choisis un objet."
    for id in Global.inventaire:
        var o := Global.objet(id)
        if o == null:
            continue                   # objet sans fiche : on l'ignore
        var c := CASE.instantiate()
        grille.add_child(c)
        c.remplir(o, Global.inventaire[id])
        c.pressed.connect(_on_case_pressed.bind(o))

func _on_case_pressed(o: Objet) -> void:
    details.text = o.nom + "\\n" + o.description
`, 'GDScript', 'scripts/inventaire.gd')}${info('<code>continue</code> veut dire « passe directement au tour suivant de la boucle ». Et <code>bind(o)</code> attache l\'objet à la connexion : chaque case sait quel objet elle représente.')}`},
      {t: 'Tester', h: `<p>Ajoute <code>inventaire.tscn</code> dans le HUD. Pour tester sans tout récolter, ajoute temporairement dans le <code>_ready()</code> de ta salle : <code>Global.ajouter_objet("herbe_lune", 3)</code>. Appuie sur <b>I</b> : tes objets apparaissent !</p>${tip('Enlève ces lignes de test une fois que tout marche. Les développeurs appellent ça du code de « debug » : utile pour tester, mais à ne pas oublier dans le jeu final !')}`}
    ],
    coffre: {t: 'Le Tetris de l\'inventaire', h: 'Dans certains jeux, chaque objet prend une forme différente dans le sac (une épée prend 1 × 3 cases, une armure 2 × 2...) et il faut tout faire rentrer comme dans un jeu de blocs. Ranger son sac devient un mini-jeu !'},
    bilan: ['Une scène de case réutilisable', 'GridContainer range en grille', 'Vider et remplir une liste avec des boucles']},
  {id: '6-4', num: 4, titre: 'La récolte des ingrédients', ico: 'xp', tags: ['code', 'scene', 'effets'],
    resume: 'Des objets à ramasser qui utilisent leur fiche, et un texte flottant',
    fee: "Dans la serre de la tour poussent des herbes lunaires, et des braises flottent dans la forge. Une seule scène suffira pour <b>tous</b> les ingrédients : il suffira de lui donner la bonne fiche !",
    objectifs: ['Une scène Recoltable qui lit sa fiche Objet', 'Un texte flottant « +1 Herbe de lune »', 'Des points de récolte qui repoussent'],
    etapes: [
      {t: 'La scène Recoltable', h: `<p>Scène <code>recoltable.tscn</code> : Area2D + Sprite2D + CollisionShape2D. N'oublie pas : ${E('Collision Mask', 'Masque')} = <b>2</b>, pour sentir le héros (monde 4).</p>${code(`
extends Area2D

@export var objet: Objet          # on glisse la fiche .tres ici !
@export var nombre: int = 1

func _ready() -> void:
    $Sprite2D.texture = objet.icone   # l'image vient de la fiche
    var t := create_tween().set_loops()
    t.tween_property($Sprite2D, "position:y", -2.0, 0.6)
    t.tween_property($Sprite2D, "position:y", 0.0, 0.6)

func _on_body_entered(body: Node2D) -> void:
    if body.is_in_group("joueur"):
        Global.ajouter_objet(objet.id, nombre)
        Global.texte_flottant("+" + str(nombre) + " " + objet.nom, global_position)
        queue_free()
`, 'GDScript', 'scripts/recoltable.gd')}<p>Place plusieurs Recoltables dans la serre, et glisse une fiche différente dans la case ${E('Objet', 'Objet')} de chacun.</p>`},
      {t: 'Le texte flottant', h: `<p>Scène <code>texte_flottant.tscn</code> : un Label (petite police, contour noir via ${E('Theme Overrides', 'Surcharges du thème')} → ${E('Outline Size', 'Taille du contour')} = 1).</p>${code(`
extends Label

func _ready() -> void:
    var t := create_tween().set_parallel()   # les deux animations en même temps
    t.tween_property(self, "position:y", position.y - 16, 0.8)
    t.tween_property(self, "modulate:a", 0.0, 0.8).set_delay(0.3)
    await t.finished
    queue_free()
`, 'GDScript', 'scripts/texte_flottant.gd')}${code(`
const TEXTE_FLOTTANT = preload("res://scenes/texte_flottant.tscn")

func texte_flottant(message: String, ou: Vector2) -> void:
    var l := TEXTE_FLOTTANT.instantiate()
    l.text = message
    l.position = ou + Vector2(-20, -16)
    get_tree().current_scene.call_deferred("add_child", l)
`, 'GDScript', 'global.gd')}${info('<code>set_parallel()</code> : les animations du tween se jouent <b>en même temps</b> au lieu de l\'une après l\'autre. <code>set_delay(0.3)</code> retarde le début du fondu.')}`},
      {t: 'Des plantes qui repoussent', h: `<p>Pour une herbe qu'on peut récolter plusieurs fois, au lieu de <code>queue_free()</code> :</p>${code(`
@export var repousse: float = 0.0   # 0 = ne repousse pas

func _on_body_entered(body: Node2D) -> void:
    if not body.is_in_group("joueur") or not visible:
        return
    Global.ajouter_objet(objet.id, nombre)
    Global.texte_flottant("+" + str(nombre) + " " + objet.nom, global_position)
    if repousse <= 0:
        queue_free()
        return
    hide()
    $CollisionShape2D.set_deferred("disabled", true)
    $TimerRepousse.start(repousse)
    await $TimerRepousse.timeout
    show()
    $CollisionShape2D.set_deferred("disabled", false)
`, 'GDScript', 'recoltable.gd')}<p>Ajoute à la scène un <b>Timer</b> nommé <code>TimerRepousse</code>, avec ${E('One Shot', 'Une seule fois')} coché.</p>${info('Pourquoi un node Timer plutôt que <code>create_timer()</code> ? Si le joueur quitte la salle pendant l\'attente, la plante est supprimée avec la salle, et son Timer aussi : l\'attente s\'arrête proprement. Avec <code>create_timer()</code>, Godot essaierait de réveiller une plante qui n\'existe plus... et afficherait une erreur.')}`}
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
      {t: 'La fiche Recette', h: `${code(`
class_name Recette
extends Resource

@export var resultat: Objet
@export var nombre_resultat: int = 1
@export var ingredients: Dictionary[String, int] = {}   # id -> quantité
`, 'GDScript', 'scripts/recette.gd')}<p>Crée un dossier <code>recettes</code> et quelques fiches, par exemple :</p>${tbl(['Recette', 'Ingrédients', 'Résultat'], [['epee_givre.tres', 'larme_givre : 2, pierre_racine : 1', 'Épée de givre'], ['armure_ecailles.tres', 'pierre_racine : 3, herbe_lune : 1', 'Armure d\'écailles'], ['amulette_vent.tres', 'souffle : 2, plume_orage : 1', 'Amulette de vitesse'], ['potion.tres', 'herbe_lune : 2', 'Potion (× 2)']])}${info('<code>Dictionary[String, int]</code> est un dictionnaire <b>typé</b> : les clés sont des textes et les valeurs des nombres entiers. Dans l\'' + E('Inspector', 'Inspecteur') + ', Godot affiche un joli tableau pour le remplir.')}`},
      {t: 'Fabriquer, en code', h: `${code(`
func peut_fabriquer(r: Recette) -> bool:
    for id in r.ingredients:
        if not a_objet(id, r.ingredients[id]):
            return false      # il manque un ingrédient : impossible
    return true

func fabriquer(r: Recette) -> bool:
    if not peut_fabriquer(r):
        return false
    for id in r.ingredients:
        retirer_objet(id, r.ingredients[id])
    ajouter_objet(r.resultat.id, r.nombre_resultat)
    return true
`, 'GDScript', 'global.gd')}${info('Le <code>return false</code> dans la boucle arrête tout de suite la fonction. Si la boucle se termine sans trouver de problème, c\'est qu\'on a tout : <code>return true</code>.')}`},
      {t: 'Le menu de l\'établi', h: `<p>Scène <code>etabli_menu.tscn</code> : CanvasLayer (${E('Process Mode', 'Mode de traitement')} Always) → Panel → VBoxContainer <code>Liste</code> + bouton <code>Fermer</code>.</p>${code(`
extends CanvasLayer

@export var recettes: Array[Recette] = []
@onready var liste: VBoxContainer = $Panel/Liste

func ouvrir() -> void:
    show()
    get_tree().paused = true
    remplir()

func remplir() -> void:
    for b in liste.get_children():
        b.queue_free()
    for r in recettes:
        var b := Button.new()            # on peut aussi créer un node en code !
        b.icon = r.resultat.icone
        b.text = r.resultat.nom + "  ←  " + texte_ingredients(r)
        b.disabled = not Global.peut_fabriquer(r)
        b.pressed.connect(_on_fabriquer.bind(r))
        liste.add_child(b)

func texte_ingredients(r: Recette) -> String:
    var morceaux: Array[String] = []
    for id in r.ingredients:
        morceaux.append(str(r.ingredients[id]) + " " + Global.objet(id).nom)
    return ", ".join(morceaux)

func _on_fabriquer(r: Recette) -> void:
    if Global.fabriquer(r):
        $SonForge.play()
        remplir()                        # les boutons se mettent à jour

func _on_fermer_pressed() -> void:
    hide()
    get_tree().paused = false
`, 'GDScript', 'scripts/etabli_menu.gd')}`},
      {t: 'L\'établi dans le monde', h: `<p>Dessine un établi avec un chaudron, et crée sa scène sur le modèle du coffre (StaticBody2D + zone + touche E). Quand on appuie sur E : <code>$EtabliMenu.ouvrir()</code>. Glisse tes fiches de recettes dans la liste ${E('Recettes', 'Recettes')} de l'${E('Inspector', 'Inspecteur')}.</p>${tip('Chaque établi peut avoir ses propres recettes : la forge fait des armes, le chaudron des potions, l\'atelier des bijoux...')}`}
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
      {t: 'Les emplacements', h: `${code(`
signal equipement_change

var equipement: Dictionary = {"arme": "", "armure": "", "accessoire": ""}

func equiper(o: Objet) -> void:
    if not o.categorie in equipement:
        return              # un ingrédient ne s'équipe pas !
    equipement[o.categorie] = o.id
    equipement_change.emit()

func bonus(stat: String) -> float:
    var total := 0.0
    for emplacement in equipement:
        var o := objet(equipement[emplacement])
        if o:
            total += o.get(stat)    # lit la propriété qui porte ce nom
    return total
`, 'GDScript', 'global.gd')}${info('<code>o.get("bonus_attaque")</code> lit la propriété dont on donne le nom en texte. Comme ça, une seule fonction <code>bonus()</code> sert pour l\'attaque, la défense et la vitesse !')}`},
      {t: 'Équiper depuis l\'inventaire', h: `<p>Dans <code>inventaire.gd</code>, ajoute un bouton <code>Equiper</code> sous les détails :</p>${code(`
var objet_choisi: Objet = null

func _on_case_pressed(o: Objet) -> void:
    objet_choisi = o
    details.text = o.nom + "\\n" + o.description
    $Panel/Equiper.visible = o.categorie in Global.equipement

func _on_equiper_pressed() -> void:
    if objet_choisi:
        Global.equiper(objet_choisi)
        details.text = objet_choisi.nom + " est équipé !"
`, 'GDScript', 'inventaire.gd')}${tip('Affiche les 3 emplacements en haut de l\'inventaire (trois TextureRect avec l\'icône de l\'objet équipé), mis à jour grâce au signal <code>equipement_change</code>.')}`},
      {t: 'Les bonus dans le héros', h: `${code(`
# Attaque : dans _on_epee_body_entered
body.subir_coup(1 + int(Global.bonus("bonus_attaque")), global_position)

# Vitesse : dans _physics_process
var cible_vitesse := direction * (vitesse + Global.bonus("bonus_vitesse"))

# Défense : au début de prendre_degats, après le test d'invincibilité
if randi_range(1, 100) <= Global.bonus("bonus_defense"):
    Global.texte_flottant("Bloqué !", global_position)
    return
`, 'GDScript', 'heros.gd')}${math('Avec une armure à <code>bonus_defense = 25</code>, le tirage <code>randi_range(1, 100)</code> donne 25 chances sur 100 d\'être ≤ 25 : le héros bloque <b>un coup sur quatre</b> en moyenne.')}`},
      {t: 'Voir son épée changer', h: `<p>Pour que l'équipement se voie, ajoute à la fiche Objet (dans <code>objet.gd</code>) la ligne <code>@export var teinte: Color = Color.WHITE</code>, et choisis une teinte pour chaque arme (cyan pour l'épée de givre...).</p><p>Dessine ensuite l'<b>arc de l'épée</b> en blanc (16 × 16, tourné vers la droite) et ajoute-le comme <b>Sprite2D</b> nommé <code>Trainee</code>, enfant de <code>Epee</code>, avec ${E('Visible', 'Visible')} décoché. Dans <code>attaquer()</code>, ajoute <code>$Epee/Trainee.rotation = regard.angle()</code> et <code>$Epee/Trainee.show()</code> juste avant le <code>await</code>, et <code>$Epee/Trainee.hide()</code> juste après. Puis colore-le selon l'arme équipée :</p>${code(`
func _ready() -> void:
    Global.equipement_change.connect(_on_equipement_change)
    _on_equipement_change()

func _on_equipement_change() -> void:
    var arme := Global.objet(Global.equipement["arme"])
    $Epee/Trainee.modulate = arme.teinte if arme else Color.WHITE
`, 'GDScript', 'heros.gd')}<p>N'oublie pas d'ajouter <code>equipement</code> à la sauvegarde : le point de contrôle de la séance 8 te montre comment.</p>`}
    ],
    coffre: {t: 'Les statistiques', h: 'Attaque, défense, vitesse... Ces chiffres viennent des jeux de rôle sur table des années 70, où l\'on lançait des dés pour savoir si une attaque réussissait. Ton <code>randi_range(1, 100)</code>, c\'est un dé à 100 faces !'},
    bilan: ['Un dictionnaire d\'emplacements d\'équipement', 'o.get(nom) pour lire une propriété par son nom', 'Des bonus additionnés et appliqués au héros']},
  {id: '6-7', num: 7, titre: 'Lancer des sorts : mana et éléments', ico: 'etoile', tags: ['code', 'effets', 'ui'],
    resume: 'Une jauge de mana, des fiches de sorts et des faiblesses élémentaires',
    fee: "Il est temps d'apprendre la <b>magie</b> ! Chaque sort a un élément (feu, glace, foudre, terre, vent), coûte de la <b>mana</b>, et certains ennemis sont plus sensibles à certains éléments. Un golem de glace déteste le feu !",
    objectifs: ['Une fiche Resource Sort', 'Une jauge de mana qui se recharge', 'Un projectile magique et des faiblesses élémentaires'],
    etapes: [
      {t: 'La fiche Sort', h: `${code(`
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
`, 'GDScript', 'scripts/sort.gd')}<p>Crée un dossier <code>sorts</code> avec 5 fiches de base : <code>flamme.tres</code> (feu, rouge), <code>givre.tres</code> (glace, cyan), <code>eclair.tres</code> (foudre, jaune), <code>roc.tres</code> (terre, brun), <code>rafale.tres</code> (vent, vert pâle).</p>`},
      {t: 'La mana', h: `${code(`
signal mana_change(valeur: float)

var mana_max: float = 50.0
var mana: float = 50.0:
    set(v):
        mana = clampf(v, 0.0, mana_max)
        mana_change.emit(mana)

const SORTS := {
    "flamme": preload("res://sorts/flamme.tres"),
    "givre": preload("res://sorts/givre.tres"),
    "eclair": preload("res://sorts/eclair.tres"),
    "roc": preload("res://sorts/roc.tres"),
    "rafale": preload("res://sorts/rafale.tres"),
}
var sorts_connus: Array[String] = ["flamme"]
var sort_actif: int = 0
`, 'GDScript', 'global.gd')}<p>Dans le HUD, ajoute une <b>ProgressBar</b> bleue <code>BarreMana</code> (${E('Max Value', 'Valeur max')} = 50, ${E('Show Percentage', 'Afficher le pourcentage')} décoché), mise à jour par le signal <code>mana_change</code> :</p>${code(`
# dans le _ready() du HUD, avec les autres connexions :
    Global.mana_change.connect(_on_mana_change)
    _on_mana_change(Global.mana)

func _on_mana_change(valeur: float) -> void:
    $BarreMana.value = valeur
`, 'GDScript', 'hud.gd')}<p>Et dans le héros, la mana remonte toute seule :</p>${code(`
func _process(delta: float) -> void:
    Global.mana += 4.0 * delta     # 4 points de mana par seconde
`, 'GDScript', 'heros.gd')}${warn('Tu as déjà une fonction <code>_process</code> dans <code>heros.gd</code> : celle de la torche (monde 5) ! Un script ne peut pas avoir deux fonctions avec le même nom. Ajoute simplement la ligne de la mana <b>dans</b> la fonction existante, et enlève le tiret bas : <code>func _process(delta: float)</code>.')}`},
      {t: 'Le projectile magique', h: `<p>Dessine une boule d'énergie <b>blanche</b> de 8 × 8 : on la colorera avec la couleur du sort. Scène <code>sortilege.tscn</code> : Area2D (couche 4 « tirs », masque 1 et 3) + Sprite2D + CollisionShape2D + CPUParticles2D (petite traînée) + VisibleOnScreenNotifier2D.</p>${code(`
extends Area2D

var sort: Sort
var direction := Vector2.RIGHT

func _ready() -> void:
    modulate = sort.couleur
    scale = Vector2.ONE * sort.taille

func _physics_process(delta: float) -> void:
    position += direction * sort.vitesse * delta

func _on_body_entered(body: Node2D) -> void:
    if body.has_method("subir_magie"):
        body.subir_magie(sort, global_position)
        if sort.traverse:
            return
    queue_free()

func _on_visible_on_screen_notifier_2d_screen_exited() -> void:
    queue_free()
`, 'GDScript', 'scripts/sortilege.gd')}`},
      {t: 'Lancer et changer de sort', h: `<p>Crée les actions <code>magie</code> (touche <b>F</b>) et <code>changer_sort</code> (touche <b>R</b>).</p>${code(`
const SORTILEGE = preload("res://scenes/sortilege.tscn")

# dans _physics_process, à côté du test de l'attaque :
if Input.is_action_just_pressed("magie"):
    lancer_sort()
if Input.is_action_just_pressed("changer_sort"):
    Global.sort_actif = (Global.sort_actif + 1) % Global.sorts_connus.size()
    var s: Sort = Global.SORTS[Global.sorts_connus[Global.sort_actif]]
    Global.texte_flottant(s.nom, global_position)

func lancer_sort() -> void:
    var s: Sort = Global.SORTS[Global.sorts_connus[Global.sort_actif]]
    if Global.mana < s.cout:
        Global.texte_flottant("Pas assez de mana", global_position)
        return
    Global.mana -= s.cout
    var b := SORTILEGE.instantiate()
    b.sort = s
    b.direction = regard
    b.position = position + Vector2(0, -8) + regard * 10   # depuis le centre du corps
    get_parent().add_child(b)
`, 'GDScript', 'heros.gd')}${math('<code>%</code> est le <b>modulo</b> : le reste de la division. Avec 3 sorts : (0 + 1) % 3 = 1, (1 + 1) % 3 = 2, (2 + 1) % 3 = 0. On revient au début : la liste « tourne » en boucle !')}`},
      {t: 'Les faiblesses des ennemis', h: `${code(`
@export var faiblesse: String = ""     # par exemple "feu" pour un golem de glace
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
`, 'GDScript', 'à ajouter aux ennemis')}${fig(`<svg viewBox="0 0 300 150" width="300" style="font-family:Pixelify,sans-serif"><rect width="300" height="150" fill="#fffdf4"/>${[['🔥', 'feu', 150, 20], ['❄️', 'glace', 255, 70], ['⚡', 'foudre', 215, 130], ['🪨', 'terre', 85, 130], ['🌪️', 'vent', 45, 70]].map(([i, n, x, y]) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="20">${i}</text><text x="${x}" y="${y + 14}" text-anchor="middle" font-size="10">${n}</text>`).join('')}<path d="M165,26 L240,60" stroke="#e0344b" stroke-width="2" marker-end="url(#e6)"/><path d="M245,90 L225,115" stroke="#e0344b" stroke-width="2" marker-end="url(#e6)"/><path d="M195,128 L105,128" stroke="#e0344b" stroke-width="2" marker-end="url(#e6)"/><path d="M75,118 L52,90" stroke="#e0344b" stroke-width="2" marker-end="url(#e6)"/><path d="M58,58 L135,24" stroke="#e0344b" stroke-width="2" marker-end="url(#e6)"/><defs><marker id="e6" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8z" fill="#e0344b"/></marker></defs></svg>`, 'Un exemple de cycle : chaque élément est fort contre le suivant (le feu fait fondre la glace...)')}${tip('Invente ton propre cycle des éléments et note-le dans ton carnet d\'idées ! L\'important, c\'est qu\'il soit logique pour le joueur.')}`}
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
      {t: 'La table des fusions', h: `${code(`
const FUSIONS := {
    "feu+glace": "vapeur",
    "feu+terre": "lave",
    "feu+vent": "tornade_feu",
    "foudre+glace": "cristal_tonnerre",
    "foudre+vent": "tempete",
    "glace+vent": "blizzard",
    "terre+vent": "tempete_sable",
}

func cle_fusion(a: String, b: String) -> String:
    var duo: Array[String] = [a, b]
    duo.sort()                  # ordre alphabétique : glace, feu -> feu, glace
    return "+".join(duo)
`, 'GDScript', 'global.gd')}${info('Pourquoi trier ? Sans tri, « glace + feu » et « feu + glace » seraient deux clés différentes, et il faudrait écrire chaque fusion deux fois ! En rangeant toujours les deux éléments par ordre alphabétique, une seule ligne suffit.')}`},
      {t: 'Les sorts fusionnés', h: `<p>Crée une fiche Sort pour chaque fusion (élément <b>fusion</b>), avec des propriétés plus puissantes :</p>${tbl(['Sort', 'Couleur', 'Idée d\'effet'], [['Vapeur', 'blanc', 'grosse (taille 2), traverse les ennemis'], ['Lave', 'orange', '3 dégâts, lente'], ['Tornade de feu', 'rouge-orangé', 'rapide, traverse'], ['Cristal-tonnerre', 'violet', '4 dégâts, coûte cher'], ['Tempête', 'jaune pâle', 'très rapide'], ['Blizzard', 'cyan', 'grosse, ralentit (défi)'], ['Tempête de sable', 'ocre', 'taille 3']])}<p>Ajoute-les au dictionnaire <code>SORTS</code> de Global.</p>`},
      {t: 'La fonction fusionner', h: `${code(`
# Renvoie le nouveau sort, ou null si la fusion est impossible
func fusionner(a: Sort, b: Sort) -> Sort:
    if a == b:
        return null
    var cle := cle_fusion(a.element, b.element)
    if not FUSIONS.has(cle):
        return null              # ces deux éléments ne s'entendent pas
    var id_nouveau: String = FUSIONS[cle]
    if not id_nouveau in sorts_connus:
        sorts_connus.append(id_nouveau)
    return SORTS[id_nouveau]
`, 'GDScript', 'global.gd')}`},
      {t: 'Le menu du cercle', h: `<p>Scène <code>cercle_fusion.tscn</code> (CanvasLayer, Always) avec deux <b>OptionButton</b> (listes déroulantes) <code>ChoixA</code> et <code>ChoixB</code>, un bouton <code>Fusionner</code> et un Label <code>Resultat</code>.</p>${code(`
extends CanvasLayer

func ouvrir() -> void:
    show()
    get_tree().paused = true
    for choix in [$Panel/ChoixA, $Panel/ChoixB]:
        choix.clear()
        for id in Global.sorts_connus:
            choix.add_item(Global.SORTS[id].nom)
    $Panel/Resultat.text = "Choisis deux magies..."

func sort_choisi(choix: OptionButton) -> Sort:
    return Global.SORTS[Global.sorts_connus[choix.selected]]

func _on_fusionner_pressed() -> void:
    var nouveau := Global.fusionner(sort_choisi($Panel/ChoixA), sort_choisi($Panel/ChoixB))
    if nouveau:
        $Panel/Resultat.text = "✨ Tu as créé : " + nouveau.nom + " !"
        $Panel/Resultat.modulate = nouveau.couleur
        $Eclat.restart()          # des particules qui jaillissent
        $SonFusion.play()
    else:
        $Panel/Resultat.text = "Les magies se repoussent... rien ne se passe."
        $Panel/Resultat.modulate = Color.WHITE

func _on_fermer_pressed() -> void:
    hide()
    get_tree().paused = false
`, 'GDScript', 'scripts/cercle_fusion.gd')}<p>Dessine un cercle magique au sol (32 × 32, avec des runes qui brillent), et ouvre ce menu avec la touche E, comme l'établi.</p>${tip('Pour fusionner, il faut connaître au moins <b>deux</b> sorts d\'éléments différents. Place un ou deux parchemins de sort (défi de la séance 7) sur le chemin du cercle, sinon le joueur n\'aura que la flamme !')}${fee('Tu es maintenant un véritable alchimiste du code, {PSEUDO} ! Resources, inventaire, crafting, équipement, magie et fusion : ce sont les systèmes des plus grands RPG. L\'Archimage t\'attend au sommet de la tour...')}`},
      {t: 'Point de contrôle : le héros et le grimoire', h: `<p>Le monde 6 a ajouté beaucoup de systèmes. Voici les deux scripts les plus importants, complets, avec aussi ce que tu as ajouté au monde 5 (blocs, glace, torche, caméra qui tremble).</p>${controle('heros.gd à la fin du monde 6', CK_HEROS_6, 'scripts/heros.gd')}${controle('global.gd à la fin du monde 6', CK_GLOBAL_6, 'scripts/global.gd')}${info('La sauvegarde garde maintenant aussi ton équipement, ta mana maximum et tes sorts connus. Si tu changes ce que contient la sauvegarde, une ancienne sauvegarde reste lisible grâce aux valeurs par défaut de <code>donnees.get(..., valeur)</code>.')}`}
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
