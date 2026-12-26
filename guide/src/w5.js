/* ===== MONDE 5 : Les Pics de Givre ===== */
const W5 = {
  id: 5, nom: 'Les Pics de Givre', court: 'Givre', ico: 'flocon', boss: 'le Golem de Givre', bossIco: 'flocon',
  sous: 'Montagnes enneigées, grottes de cristal et énigmes gelées',
  intro: "Brrr... Dans les Pics de Givre, l'Éclipse a soufflé presque tous les cristaux, comme des bougies. Je t'éclaire comme je peux, mais je faiblis un peu. Les anciens ont caché leurs secrets derrière des <b>énigmes</b> : des blocs à pousser, des interrupteurs, de la glace qui glisse. Tu vas aussi rendre ton jeu <b>magnifique</b> avec des particules et des lumières. Ça tombe bien, on en manque !",
  histoire: `<p>Les Pics de Givre abritaient autrefois une école de sages qui adoraient les casse-têtes. Même le garde-manger avait son énigme : ils mangeaient souvent froid. Pour protéger leur bibliothèque, ils ont construit un donjon où chaque porte ne s'ouvre qu'à ceux qui savent réfléchir.</p><p>Au sommet, le <b>Golem de Givre</b>, fait de glace millénaire, garde la rune de la lumière. L'Éclipse l'a réveillé en sursaut, et il prend tout le monde pour un cambrioleur. Derrière lui, il y a aussi un vieux livre. Bizarrement, ta fée n'a pas très envie d'en parler.</p>`,
  apprendre: ['Dessiner la neige, la glace et des cristaux lumineux', 'Des blocs à pousser sur une grille', 'Des plaques de pression et des portes à énigme', 'Des données personnalisées sur les tuiles (la glace qui glisse)', 'Des particules : neige, éclats, étincelles', 'Des lumières 2D dans une grotte sombre', 'Le « juice » : tremblements d\'écran et effets qui font plaisir'],
  bossIntro: "Un craquement immense... Le Golem de Givre se dresse, et il n'est pas du matin. « AU VOLEUR ! Seul un esprit agile peut me briser. » Il te faut 5 bonnes réponses sur 7.",
  bossWin: "Le Golem se brise en mille cristaux, et toute la montagne s'illumine ! Bon... il faut que je te dise. Ce vieux livre parle de moi : je suis née du <b>tout premier jeu jamais créé</b>. Quand un jeu s'efface, ma lumière baisse. S'il n'en reste aucun, je m'éteins. Mais tant que tu crées le tien, je tiens bon. Allez, viens ! Un escalier de glace monte vers la Tour des Arcanes...",
  duo: {titre: 'Le casse-tête croisé', html: `<p>Chacun construit en secret <b>une salle d'énigme</b> avec 2 blocs et 2 plaques de pression. Puis on échange : le parent résout celle de {PSEUDO}, et inversement. Bonus : chronométrez-vous !</p>`},
  seances: [
  {id: '5-1', num: 1, titre: 'Peindre le givre', ico: 'flocon', tags: ['dessin'],
    resume: 'Couleurs froides, reflets sur la glace et cristaux',
    fee: "La neige n'est jamais vraiment blanche ! Elle est bleutée à l'ombre, et un peu jaune ou rose au soleil. Aujourd'hui, on joue avec les couleurs froides et les <b>reflets</b>.",
    objectifs: ['Une palette froide', 'Dessiner une glace brillante avec des reflets', 'Le tileset de la montagne et un bloc de glace'],
    etapes: [
      {t: 'Une palette froide', h: `<div class="row">${['#1a2a4a', '#2a4a7a', '#5aa8e6', '#8fc8f0', '#c8e0f4', '#eef8ff', '#ffffff', '#b07aff'].map(c => `<span style="display:inline-block;width:38px;height:38px;background:${c};border:3px solid #1d1530;border-radius:4px"></span>`).join('')}</div>${info('Le violet (dernière couleur) sert pour les ombres les plus profondes et pour les cristaux magiques. Une petite touche de couleur « inattendue » rend un décor beaucoup plus vivant.')}`},
      {t: 'Le reflet sur la glace', h: `<p>Pour qu'une surface paraisse brillante : une couleur moyenne, une ombre en bas, et 2 ou 3 pixels <b>blancs</b> en diagonale en haut à gauche. C'est le reflet de la lumière !</p>${fig(`<svg viewBox="0 0 16 16" width="128" shape-rendering="crispEdges" style="border:2px solid #1d1530"><rect width="16" height="16" fill="#8fc8f0"/><rect y="12" width="16" height="4" fill="#5aa8e6"/><rect x="12" width="4" height="16" fill="#5aa8e6"/><rect x="2" y="2" width="1" height="1" fill="#fff"/><rect x="3" y="3" width="1" height="1" fill="#fff"/><rect x="4" y="2" width="1" height="1" fill="#eef8ff"/><rect x="0" y="0" width="16" height="1" fill="#c8e0f4"/></svg>`, 'Un bloc de glace 16 × 16 : le reflet fait toute la différence')}`},
      {t: 'Le tileset de la montagne', h: `<p>Tileset 64 × 32 : neige, neige avec traces, glace (sol glissant), roche, roche enneigée, cristal violet, plaque de pression (relâchée), plaque (enfoncée). Dessine aussi un <b>bloc de glace</b> de 16 × 16 et une porte de glace.</p>${tip('Pour la tuile de glace, ajoute des lignes diagonales légères : le joueur doit tout de suite comprendre qu\'elle est différente de la neige. En ' + E('game design', 'conception de jeu') + ', on dit qu\'une chose doit être « lisible ».')}`}
    ],
    coffre: {t: 'Le blanc qui n\'est pas blanc', h: 'Les peintres impressionnistes, il y a plus de 100 ans, peignaient la neige avec du bleu, du violet et du rose. Les artistes pixel art utilisent la même idée !'},
    bilan: ['Ombres bleutées, touches de violet', 'Le reflet : quelques pixels blancs en haut à gauche', 'Les éléments importants doivent être lisibles']},
  {id: '5-2', num: 2, titre: 'Les blocs à pousser', ico: 'cadenas', tags: ['code', 'physique', 'niveau'],
    resume: 'Pousser des blocs case par case avec un RayCast2D',
    fee: "C'est l'énigme la plus classique des jeux d'aventure : pousser un bloc ! Il doit avancer <b>d'une case entière</b>, et seulement si la case derrière est libre. Pour vérifier, on va lancer un <b>rayon invisible</b>.",
    objectifs: ['Détecter ce que le héros touche', 'Vérifier si la case suivante est libre avec un RayCast2D', 'Faire glisser le bloc d\'une case avec un tween'],
    etapes: [
      {t: 'La scène du bloc', h: `${ol(['Nouvelle scène : <b>AnimatableBody2D</b> nommé <code>Bloc</code>, avec un Sprite2D (ton bloc de glace) et un CollisionShape2D carré de <b>15 × 15</b> (un pixel de moins que la case, pour qu\'il ne frotte pas contre ses voisins).', 'Ajoute un <b>RayCast2D</b>. Il apparaît comme une flèche dans la vue 2D.', 'Place l\'origine du bloc au <b>centre</b> de la tuile.'])}${info('Pourquoi pas un StaticBody2D, comme pour le coffre ? Parce qu\'un StaticBody2D est fait pour ne <b>jamais</b> bouger : les plaques de la prochaine séance ne sentiraient pas ton bloc arriver. Un AnimatableBody2D est aussi solide, mais il a le droit de se déplacer.')}${info('Un ' + G('RayCast2D', 'raycast') + ' est un rayon laser invisible : il dit s\'il touche quelque chose sur son chemin. Parfait pour regarder « est-ce qu\'il y a un mur derrière moi ? ».')}`},
      {t: 'Le code du bloc', h: `${code(`
extends AnimatableBody2D

const CASE := 16
var en_mouvement: bool = false
@onready var rayon: RayCast2D = $RayCast2D

func _ready() -> void:
    sync_to_physics = false   # c'est notre tween qui déplace le bloc

func pousser(direction: Vector2) -> void:
    if en_mouvement:
        return
    # On regarde une case plus loin, dans la direction de la poussée
    rayon.target_position = direction * CASE
    rayon.force_raycast_update()
    if rayon.is_colliding():
        return            # un mur ou un autre bloc : impossible !
    en_mouvement = true
    var t := create_tween()
    t.tween_property(self, "position", position + direction * CASE, 0.25)
    await t.finished
    en_mouvement = false
`, 'GDScript', 'scripts/bloc.gd')}`},
      {t: 'Le héros pousse', h: `<p>Après <code>move_and_slide()</code>, le héros peut demander « qu'est-ce que je viens de toucher ? ». Ajoute dans <code>_physics_process</code>, juste après <code>move_and_slide()</code> :</p>${code(`
    for i in get_slide_collision_count():
        var choc := get_slide_collision(i)
        var objet := choc.get_collider()
        if objet and objet.has_method("pousser"):
            # La normale pointe du bloc vers le héros : on pousse dans l'autre sens
            objet.pousser(direction_4(-choc.get_normal()))
`, 'GDScript', 'heros.gd')}${math('La <b>normale</b> d\'une collision est une flèche perpendiculaire à la surface touchée. Si tu touches le côté gauche d\'un bloc, la normale pointe vers la gauche (vers toi), donc −normale pointe vers la droite : c\'est la direction de poussée !')}${fig(`<svg viewBox="0 0 260 90" width="260" style="font-family:Pixelify,sans-serif"><rect width="260" height="90" fill="#fffdf4"/>${spriteSVG('heros', 32).replace('<svg', '<svg x="40" y="28"')}<rect x="110" y="28" width="32" height="32" fill="#8fc8f0" stroke="#1d1530" stroke-width="2"/><path d="M108,20 L80,20" stroke="#e0344b" stroke-width="3" marker-end="url(#n5)"/><text x="84" y="14" font-size="10" fill="#e0344b">normale</text><path d="M146,44 L190,44" stroke="#2fa84f" stroke-width="3" marker-end="url(#n5g)"/><text x="196" y="48" font-size="10" fill="#2fa84f">poussée</text><defs><marker id="n5" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8z" fill="#e0344b"/></marker><marker id="n5g" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8z" fill="#2fa84f"/></marker></defs></svg>`, 'La poussée est l\'inverse de la normale')}`},
      {t: 'Une première énigme', h: `${ol(['Construis une salle avec 2 ou 3 blocs qui bloquent un passage.', 'Le joueur doit les pousser dans le bon ordre pour passer.', 'Attention aux blocs coincés dans un coin : ils ne peuvent plus bouger ! Ajoute une statue de « réinitialisation » qui recharge la salle (<code>get_tree().reload_current_scene()</code>).'])}${tip('Teste ton énigme en essayant de la <b>rater</b> exprès. Si on peut se bloquer définitivement, il faut un moyen de recommencer.')}`}
    ],
    defi: {t: 'Pousser seulement en insistant', h: '<p>Actuellement, le bloc bouge dès qu\'on le frôle. Fais en sorte qu\'il faille <b>pousser pendant 0,3 seconde</b> avant qu\'il avance (comme dans les vrais jeux).</p>', indice: 'Dans le héros, compte le temps passé à toucher un bloc (variable augmentée de <code>delta</code>), remets-la à 0 quand on ne touche rien, et n\'appelle <code>pousser</code> que si elle dépasse 0,3.', solution: code(`
var temps_poussee: float = 0.0

# après move_and_slide() :
var bloc_touche: Node = null
var dir_poussee := Vector2.ZERO
for i in get_slide_collision_count():
    var choc := get_slide_collision(i)
    var objet := choc.get_collider()
    if objet and objet.has_method("pousser"):
        bloc_touche = objet
        dir_poussee = direction_4(-choc.get_normal())
if bloc_touche:
    temps_poussee += delta
    if temps_poussee > 0.3:
        bloc_touche.pousser(dir_poussee)
        temps_poussee = 0.0
else:
    temps_poussee = 0.0`)},
    coffre: {t: 'Le roi des entrepôts', h: 'Il existe un jeu japonais de 1982 entièrement basé sur des caisses à pousser dans un entrepôt. Son nom signifie « gardien d\'entrepôt ». Ses niveaux sont si bien pensés que des mathématiciens les étudient encore !'},
    bilan: ['Un RayCast2D regarde s\'il y a un obstacle', 'get_slide_collision() : ce que le héros a touché', 'La normale d\'une collision et son inverse']},
  {id: '5-3', num: 3, titre: 'Plaques de pression et portes de glace', ico: 'cle', tags: ['code', 'niveau'],
    resume: 'Relier des interrupteurs à des portes avec des signaux',
    fee: "Pose un bloc sur une plaque... et une porte s'ouvre au loin ! Tu vas relier des objets entre eux directement depuis l'Inspector. C'est comme brancher des fils électriques entre une sonnette et une lampe.",
    objectifs: ['Une plaque qui compte ce qui est posé dessus', 'Un signal personnalisé « change »', 'Une porte qui écoute plusieurs plaques'],
    etapes: [
      {t: 'La plaque de pression', h: `<p>Scène <code>plaque.tscn</code> : Area2D + Sprite2D (2 images côte à côte : relâchée / enfoncée, avec ${E('Hframes', 'Images horizontales')} = 2) + CollisionShape2D un peu plus petit qu'une case. Dans son ${E('Collision Mask', 'Masque')}, coche <b>1</b> (les blocs, qui sont sur la couche « monde ») <b>et 2</b> (le héros) : la plaque doit sentir les deux ! Si elle ne réagit pas aux blocs, vérifie que <code>Bloc</code> est bien un <b>AnimatableBody2D</b> : clic droit sur le node → ${E('Change Type...', 'Changer le type...')}.</p>${code(`
extends Area2D

signal change(active: bool)
var nb_dessus: int = 0
var active: bool = false

func _on_body_entered(_body: Node2D) -> void:
    nb_dessus += 1
    mettre_a_jour()

func _on_body_exited(_body: Node2D) -> void:
    nb_dessus -= 1
    mettre_a_jour()

func mettre_a_jour() -> void:
    var avant := active
    active = nb_dessus > 0
    $Sprite2D.frame = 1 if active else 0
    if active != avant:
        change.emit(active)
`, 'GDScript', 'scripts/plaque.gd')}${info('Pourquoi compter au lieu d\'un simple vrai/faux ? Si le héros ET un bloc sont sur la plaque, et que le héros part, la plaque doit rester enfoncée. Avec un compteur, c\'est automatique !')}`},
      {t: 'La porte de glace', h: `${code(`
extends StaticBody2D

@export var plaques: Array[Area2D] = []   # on les choisit dans l'Inspector !

func _ready() -> void:
    for p in plaques:
        p.change.connect(_on_plaque_change)

func _on_plaque_change(_active: bool) -> void:
    var toutes := true
    for p in plaques:
        if not p.active:
            toutes = false
    if toutes:
        ouvrir()
    else:
        fermer()

func ouvrir() -> void:
    create_tween().tween_property(self, "modulate:a", 0.15, 0.2)
    $CollisionShape2D.set_deferred("disabled", true)

func fermer() -> void:
    create_tween().tween_property(self, "modulate:a", 1.0, 0.2)
    $CollisionShape2D.set_deferred("disabled", false)
`, 'GDScript', 'scripts/porte_glace.gd')}`},
      {t: 'Brancher dans l\'Inspector', h: `${ol(['Place 2 plaques et une porte dans ta salle.', 'Sélectionne la porte. Dans l\'' + E('Inspector', 'Inspecteur') + ', ' + E('Plaques', 'Plaques') + ' → ' + E('Add Element', 'Ajouter un élément') + ' deux fois.', 'Pour chaque case, clique sur ' + E('Assign...', 'Assigner...') + ' et choisis une plaque.'])}${M.godot({tree: [['Node2D', 'Givre3', 0, 'script'], ['TileMapLayer', 'Sol', 1], ['AnimatableBody2D', 'Bloc', 1, 'scene'], ['AnimatableBody2D', 'Bloc2', 1, 'scene'], ['Area2D', 'PlaqueA', 1, 'scene'], ['Area2D', 'PlaqueB', 1, 'scene'], ['StaticBody2D', 'PorteGlace', 1, 'scene sel'], ['CharacterBody2D', 'Heros', 1, 'scene']], sceneTab: 'givre_3', insp: {type: 'StaticBody2D', name: 'PorteGlace', props: [['#', 'porte_glace.gd'], ['Plaques', 'Array[Area2D] (size 2)', true], ['  0', '🔗 PlaqueA'], ['  1', '🔗 PlaqueB']]}, hl: ['inspector'], notes: ['La porte connaît ses deux plaques : il suffit de les choisir dans la liste.']})}`},
      {t: 'Une énigme à deux plaques', h: `<p>Construis une salle où il faut poser <b>deux blocs</b> sur <b>deux plaques</b> pour ouvrir la porte. Le héros peut se tenir sur une plaque, mais il ne peut pas être sur les deux à la fois !</p>${tip('Une énigme réussie donne un petit « eurêka ! » au joueur. Le secret : que la solution soit surprenante mais logique. Teste-la sur ton parent !')}`}
    ],
    defi: {t: 'La porte minutée', h: '<p>Crée un <b>interrupteur à frapper</b> avec l\'épée : il ouvre une porte pendant <b>5 secondes</b> seulement. Il faut courir !</p>', indice: 'L\'interrupteur a une fonction <code>subir_coup()</code> (l\'épée l\'appelle déjà). Il émet un signal ; la porte s\'ouvre, démarre un Timer de 5 s, puis se referme sur <code>timeout</code>.', solution: code(`
# interrupteur.gd (StaticBody2D)
signal frappe
func subir_coup(_d: int, _depuis: Vector2) -> void:
    $Sprite2D.frame = 1
    frappe.emit()

# porte_minutee.gd
@export var interrupteur: StaticBody2D
func _ready() -> void:
    interrupteur.frappe.connect(_on_frappe)
func _on_frappe() -> void:
    ouvrir()
    $Timer.start(5.0)
    await $Timer.timeout
    fermer()
    interrupteur.get_node("Sprite2D").frame = 0`) + '<p>Bonus : jouer un « tic-tac » qui accélère avec un second Timer.</p>'},
    coffre: {t: 'L\'énigme qui s\'explique toute seule', h: 'Les meilleurs créateurs d\'énigmes montrent d\'abord une version très simple (1 bloc, 1 plaque, juste à côté), pour que le joueur comprenne la règle <b>sans aucun texte</b>. Puis ils la compliquent petit à petit.'},
    bilan: ['Un compteur pour savoir combien d\'objets sont sur une zone', '@export var ... : Array[Area2D] pour relier des nodes', 'Un signal personnalisé avec un paramètre']},
  {id: '5-4', num: 4, titre: 'La glace qui glisse', ico: 'flocon', tags: ['code', 'physique', 'niveau'],
    resume: 'Des données personnalisées sur les tuiles et l\'inertie',
    fee: "Wheeee ! Sur la glace, le héros glisse et a du mal à s'arrêter. Pour savoir si une tuile est glissante, on va écrire une <b>étiquette secrète</b> directement sur les tuiles du TileSet.",
    objectifs: ['Créer une Custom Data Layer dans le TileSet', 'Lire la tuile sous les pieds du héros', 'Programmer l\'inertie avec lerp'],
    etapes: [
      {t: 'Une donnée « glissant » sur les tuiles', h: `${ol(['Sélectionne le TileMapLayer <code>Sol</code> et ouvre son TileSet dans l\'' + E('Inspector', 'Inspecteur') + '.', E('Custom Data Layers', 'Couches de données personnalisées') + ' → ' + E('Add Element', 'Ajouter un élément') + '. Nom : <code>glissant</code>, ' + E('Type', 'Type') + ' : <b>bool</b>.', 'Dans l\'onglet ' + E('TileSet', 'Jeu de tuiles') + ' du bas, mode ' + E('Paint', 'Peindre') + ', choisis ' + E('Custom Data', 'Données personnalisées') + ' → <code>glissant</code>, coche la case et clique sur tes tuiles de glace.'])}${info('Tu peux inventer toutes les données que tu veux : « degats » (lave), « vitesse » (boue), « bruit » (le son des pas)... Chaque tuile devient « intelligente » !')}`},
      {t: 'Lire la tuile sous les pieds', h: `<p>Ajoute le TileMapLayer <code>Sol</code> de chaque <b>salle gelée</b> au groupe <code>sol</code>. Seulement celles-là : les autres salles ne connaissent pas ta donnée <code>glissant</code>. Puis, dans <code>heros.gd</code> :</p>${code(`
func sur_la_glace() -> bool:
    var sol := get_tree().get_first_node_in_group("sol") as TileMapLayer
    if sol == null:
        return false
    # On transforme la position du héros en numéro de case
    var case_sol := sol.local_to_map(sol.to_local(global_position))
    var donnees := sol.get_cell_tile_data(case_sol)
    return donnees != null and donnees.get_custom_data("glissant")
`, 'GDScript', 'heros.gd')}${math('<code>local_to_map()</code> fait l\'inverse d\'une multiplication par 16 : un héros en x = 50 pixels est dans la case 50 ÷ 16 = 3 (on garde la partie entière). C\'est une <b>division entière</b>.')}`},
      {t: 'L\'inertie', h: `<p>Remplace la ligne <code>velocity = direction * vitesse + recul</code> par :</p>${code(`
    var cible_vitesse := direction * vitesse
    if sur_la_glace():
        # Sur la glace : on se rapproche TRÈS lentement de la vitesse voulue
        velocity = velocity.lerp(cible_vitesse, 0.03) + recul
    else:
        velocity = cible_vitesse + recul
`, 'GDScript', 'heros.gd')}${math('<code>lerp(cible, 0.03)</code> veut dire « fais 3 % du chemin vers la cible ». À chaque image, on se rapproche un peu, mais jamais d\'un coup. Résultat : on démarre doucement et on glisse longtemps avant de s\'arrêter. Essaie 0,1 (un peu glissant) ou 0,01 (patinoire de l\'extrême) !')}`},
      {t: 'Une énigme de glisse', h: `<p>Construis un « lac gelé » où le héros glisse jusqu'à toucher un rocher. Le joueur doit trouver le bon chemin de rocher en rocher pour atteindre la sortie.</p>${tip('Pour une vraie énigme de glisse (où l\'on ne peut pas tourner en glissant), on peut bloquer la direction pendant la glissade. Mais commence par la version simple !')}`}
    ],
    defi: {t: 'La lave qui brûle', h: '<p>Ajoute une donnée <code>degats</code> (type <b>int</b>) aux tuiles. Une tuile de lave (ou d\'eau glacée) avec <code>degats = 1</code> blesse le héros quand il marche dessus.</p>', indice: 'Écris une fonction <code>donnee_sol(nom: String)</code> qui renvoie la donnée personnalisée de la tuile sous le héros. Dans <code>_physics_process</code>, si elle est plus grande que 0, appelle <code>prendre_degats()</code> (l\'invincibilité évite de mourir en une seconde).', solution: code(`
func donnee_sol(nom: String) -> Variant:
    var sol := get_tree().get_first_node_in_group("sol") as TileMapLayer
    if sol == null:
        return null
    var d := sol.get_cell_tile_data(sol.local_to_map(sol.to_local(global_position)))
    return d.get_custom_data(nom) if d else null

# dans _physics_process :
var brulure = donnee_sol("degats")
if brulure and brulure > 0:
    prendre_degats(brulure)`) + '<p>Et <code>sur_la_glace()</code> devient simplement <code>return donnee_sol("glissant") == true</code>.</p>'},
    coffre: {t: 'Le niveau de glace', h: 'Presque tous les grands jeux de plateforme ou d\'aventure ont un « niveau de glace » ! C\'est devenu une tradition depuis les années 80. Les joueurs le reconnaissent tout de suite... et le redoutent un peu.'},
    bilan: ['Les Custom Data Layers ajoutent des infos aux tuiles', 'local_to_map() : des pixels vers les cases', 'lerp() pour une inertie douce']},
  {id: '5-5', num: 5, titre: 'Neige et étincelles : les particules', ico: 'etoile', tags: ['effets'],
    resume: 'Faire tomber la neige et exploser des éclats de glace',
    fee: "Des milliers de flocons qui tombent doucement... Ce n'est pas toi qui vas les dessiner un par un ! Les <b>particules</b> sont des petites images que Godot fait naître, bouger et disparaître tout seul.",
    objectifs: ['Créer une chute de neige avec CPUParticles2D', 'Une explosion d\'éclats quand un ennemi meurt', 'Comprendre les réglages principaux'],
    etapes: [
      {t: 'La neige qui tombe', h: `${ol(['Dans <code>heros.tscn</code>, ajoute un <b>CPUParticles2D</b> comme enfant de la <b>Camera2D</b> (comme ça, il neige partout où va la caméra). Nomme-le <code>Neige</code>.', 'Place-le en haut de l\'écran : position (0, −100).', 'Réglages dans l\'' + E('Inspector', 'Inspecteur') + ' :'])}${tbl(['Réglage', 'Valeur', 'Ce que ça fait'], [[E('Amount', 'Quantité'), '80', 'le nombre de flocons en même temps'], [E('Lifetime', 'Durée de vie'), '6', 'chaque flocon vit 6 secondes'], [E('Emission Shape', 'Forme d\'émission'), 'Rectangle, puis ' + E('Rect Extents', 'Demi-taille du rectangle') + ' = (170, 2)', 'les flocons naissent sur toute la largeur. Attention : on donne la <b>moitié</b> de la taille (170 × 2 = 340 pixels, un peu plus que l\'écran de 320)'], [E('Direction', 'Direction'), '(0, 1)', 'vers le bas'], [E('Spread', 'Dispersion'), '20', 'un peu de hasard dans la direction'], [E('Gravity', 'Gravité'), '(0, 8)', 'ils tombent doucement'], [E('Initial Velocity', 'Vitesse initiale'), '10 à 20', 'leur vitesse de départ'], [E('Scale Amount', 'Taille'), '1 à 2', 'des flocons de tailles différentes'], [E('Color', 'Couleur'), 'blanc', '—']])}${info('Si tu laisses ' + E('Texture', 'Texture') + ' vide, chaque particule est un petit carré : parfait pour de la neige pixel art ! Pour des flocons plus jolis, dessine un flocon de 3 × 3 pixels.')}`},
      {t: 'Des éclats quand un ennemi meurt', h: `<p>Scène <code>eclats.tscn</code> : un CPUParticles2D avec ${E('One Shot', 'Une seule fois')} coché, ${E('Explosiveness', 'Explosivité')} = 1 (toutes les particules partent en même temps), ${E('Amount', 'Quantité')} = 16, ${E('Spread', 'Dispersion')} = 180 (dans toutes les directions), ${E('Initial Velocity', 'Vitesse initiale')} = 40 à 80, ${E('Lifetime', 'Durée de vie')} = 0,5.</p>${code(`
extends CPUParticles2D

func _ready() -> void:
    emitting = true
    await finished       # quand toutes les particules ont disparu...
    queue_free()         # ... on supprime l'effet
`, 'GDScript', 'scripts/eclats.gd')}<p>Fais-la apparaître dans <code>mourir()</code> des ennemis, comme le butin.</p>`},
      {t: 'Une courbe pour disparaître en douceur', h: `<p>Dans ${E('Color', 'Couleur')}, utilise ${E('Color Ramp', 'Dégradé de couleur')} → ${E('New Gradient', 'Nouveau dégradé')} : blanc opaque au début, blanc transparent à la fin. Les éclats s'effacent au lieu de disparaître d'un coup.</p>${tip('Les particules sont parfaites pour : la poussière quand on court, les étincelles d\'une épée, la fumée d\'une cheminée, les bulles sous l\'eau, la magie d\'une potion... Note des idées dans ton carnet !')}`}
    ],
    defi: {t: 'Les traces de pas', h: '<p>Quand le héros marche dans la neige, de petites bouffées de neige sortent de ses pieds.</p>', indice: 'Un CPUParticles2D aux pieds du héros, avec peu de particules (4), une courte durée de vie (0,4 s) et ' + E('Emitting', 'Émission') + ' activé seulement quand le héros bouge.', solution: code(`
# dans _physics_process, après move_and_slide() :
$Poussiere.emitting = velocity.length() > 10`) + '<p>CPUParticles2D « Poussiere » à (0, 6) : Amount 4, Lifetime 0,4, Direction (0, −1), Spread 60, Initial Velocity 10 à 20, Gravity (0, 30), Local Coords décoché (pour que la poussière reste sur place quand le héros avance).</p>'},
    coffre: {t: 'CPU ou GPU ?', h: 'Godot a deux sortes de particules : <code>CPUParticles2D</code>, calculées par le processeur, et <code>GPUParticles2D</code>, calculées par la carte graphique (elles peuvent être des milliers !). Pour notre jeu, les CPU suffisent largement et marchent partout.'},
    bilan: ['CPUParticles2D : Amount, Lifetime, Direction, Gravity', 'One Shot + Explosiveness pour une explosion', 'Color Ramp pour que les particules s\'effacent']},
  {id: '5-6', num: 6, titre: 'La grotte de cristal : lumières 2D', ico: 'etoile', tags: ['effets'],
    resume: 'Assombrir une salle et éclairer avec des cristaux et une torche',
    fee: "Au cœur de la montagne, il fait tout noir, et je n'éclaire plus assez pour nous deux. Heureusement, quelques cristaux magiques brillent encore ! Godot sait calculer de vraies lumières en 2D. L'ambiance va être incroyable.",
    objectifs: ['Assombrir une salle avec CanvasModulate', 'Ajouter des PointLight2D', 'Donner une torche au héros'],
    etapes: [
      {t: 'Éteindre la lumière', h: `<p>Dans ta salle de grotte, ajoute un node <b>CanvasModulate</b>. Règle sa ${E('Color', 'Couleur')} sur un bleu très sombre, par exemple <code>#1a2040</code>. Toute la salle devient sombre !</p>${warn('Le HUD est dans un CanvasLayer : il n\'est pas assombri. Ouf, on voit toujours ses cœurs !')}`},
      {t: 'Des cristaux lumineux', h: `${ol(['Ajoute à un cristal un enfant <b>PointLight2D</b>.', 'Dans ' + E('Texture', 'Texture') + ' → <b>New GradientTexture2D</b>. Clique dessus : ' + E('Fill', 'Remplissage') + ' = <b>Radial</b>, ' + E('Fill From', 'Remplir depuis') + ' = (0,5 ; 0,5), ' + E('Fill To', 'Remplir jusqu\'à') + ' = (1 ; 0,5). Dans le ' + E('Gradient', 'Dégradé') + ', blanc au centre et noir sur le bord.', E('Color', 'Couleur') + ' = violet clair, ' + E('Energy', 'Énergie') + ' = 1,2, ' + E('Texture Scale', 'Échelle de texture') + ' = 2.'])}${fig(`<svg viewBox="0 0 300 120" width="300"><rect width="300" height="120" fill="#1a2040"/><defs><radialGradient id="lg5"><stop offset="0" stop-color="#d8b8ff" stop-opacity=".9"/><stop offset="1" stop-color="#d8b8ff" stop-opacity="0"/></radialGradient><radialGradient id="lg6"><stop offset="0" stop-color="#ffd890" stop-opacity=".9"/><stop offset="1" stop-color="#ffd890" stop-opacity="0"/></radialGradient></defs><circle cx="80" cy="60" r="55" fill="url(#lg5)"/><circle cx="210" cy="70" r="45" fill="url(#lg6)"/><rect x="74" y="50" width="12" height="18" fill="#b07aff"/>${spriteSVG('heros', 24).replace('<svg', '<svg x="198" y="58"')}</svg>`, 'Un cristal violet et la torche du héros dans le noir')}`},
      {t: 'La torche du héros', h: `<p>Ajoute un PointLight2D au héros, nomme-le <code>Torche</code> (même texture que le cristal, couleur orangée, ${E('Texture Scale', 'Échelle de texture')} = 1,5). Pour qu'il « vacille » comme une vraie flamme :</p>${code(`
func _process(_delta: float) -> void:
    $Torche.energy = 1.0 + randf_range(-0.08, 0.08)
`, 'GDScript', 'heros.gd')}${tip('Les lumières ne sont visibles que dans une salle avec un CanvasModulate sombre. Dans les plaines en plein jour, elles ne gênent pas. Tu peux aussi les éteindre avec <code>$Torche.enabled = false</code>.')}`},
      {t: 'Des ombres (bonus)', h: `<p>Pour que les rochers projettent des ombres : coche ${E('Shadow', 'Ombre')} → ${E('Enabled', 'Activé')} sur la lumière, et ajoute aux rochers un <b>LightOccluder2D</b> avec un polygone qui suit leur forme (dessine-le en cliquant dans la vue 2D).</p>${info('Les ombres demandent plus de calculs. Utilise-les seulement là où elles comptent vraiment, par exemple autour de la torche du héros.')}`}
    ],
    coffre: {t: 'La peur du noir', h: 'Dans les jeux, réduire ce que voit le joueur crée tout de suite du suspense. Une simple torche qui n\'éclaire qu\'autour du héros peut rendre un couloir vide terriblement inquiétant !'},
    bilan: ['CanvasModulate assombrit la scène', 'PointLight2D + GradientTexture2D radiale', 'Un petit hasard sur energy pour faire vaciller']},
  {id: '5-7', num: 7, titre: 'Le « juice » et le donjon de cristal', ico: 'cle', tags: ['effets', 'niveau', 'code'],
    resume: 'Tremblements d\'écran, arrêt sur image, et un donjon d\'énigmes complet',
    fee: "Les créateurs de jeux parlent de « jus » (<i>juice</i>) : tous les petits effets qui rendent un jeu agréable à jouer. Un écran qui tremble, une pause d'un instant quand on frappe... Puis tu construiras ton donjon de cristal, avec toutes les énigmes du monde !",
    objectifs: ['Faire trembler la caméra', 'Un arrêt sur image (hit-stop) quand on frappe', 'Assembler le donjon de cristal'],
    etapes: [
      {t: 'La caméra qui tremble', h: `<p>Attache un script à la Camera2D du héros et ajoute-la au groupe <code>camera</code> :</p>${code(`
extends Camera2D

var force: float = 0.0

func secouer(intensite: float) -> void:
    force = max(force, intensite)

func _process(delta: float) -> void:
    if force > 0:
        offset = Vector2(randf_range(-force, force), randf_range(-force, force))
        force = move_toward(force, 0.0, 20.0 * delta)
    else:
        offset = Vector2.ZERO
`, 'GDScript', 'scripts/camera.gd')}<p>Depuis n'importe où : <code>get_tree().call_group("camera", "secouer", 3.0)</code>. Mets-le quand le héros est touché, ou quand un bloc tombe !</p>${info('<code>call_group()</code> appelle une fonction sur <b>tous</b> les nodes d\'un groupe. Pas besoin de savoir où se trouve la caméra !')}`},
      {t: 'L\'arrêt sur image', h: `${code(`
# Dans global.gd : figer le temps une fraction de seconde
func arret_sur_image(duree: float = 0.06) -> void:
    Engine.time_scale = 0.05
    await get_tree().create_timer(duree, true, false, true).timeout
    Engine.time_scale = 1.0
`, 'GDScript', 'global.gd')}<p>Appelle <code>Global.arret_sur_image()</code> quand l'épée touche un ennemi. Le coup paraît beaucoup plus puissant !</p>${info('<code>Engine.time_scale</code> règle la vitesse du temps : 1 = normal, 0,5 = ralenti, 0,05 = presque figé. Le dernier <code>true</code> de <code>create_timer</code> veut dire « ce minuteur ignore le ralenti », sinon il durerait 20 fois plus longtemps !')}`},
      {t: 'Le donjon de cristal', h: `<p>Assemble 4 ou 5 salles qui utilisent tout ce que tu as appris dans ce monde :</p>${ul(['une salle de blocs à pousser', 'une salle à plaques de pression', 'un lac gelé à traverser', 'une grotte sombre éclairée par des cristaux', 'la salle du boss avec une porte qui ne s\'ouvre qu\'avec la « clé de cristal »'])}${tip('Place une statue de sauvegarde (monde 4) au milieu du donjon. Le joueur sera content de ne pas tout recommencer !')}${fee('Les sages des Pics de Givre seraient fiers de toi ! Prépare-toi à affronter le Golem de Givre : ses questions portent sur tout le monde 5.')}`}
    ],
    defi: {t: 'Le héros qui s\'écrase', h: '<p>Ajoute un effet « écraser-étirer » au héros quand il est touché : il s\'aplatit (scale 1,3 × 0,7) puis revient à la normale avec un rebond.</p>', indice: 'Un tween sur <code>anim.scale</code> avec <code>.set_trans(Tween.TRANS_ELASTIC).set_ease(Tween.EASE_OUT)</code> pour le retour.', solution: code(`
func ecraser() -> void:
    var t := create_tween()
    t.tween_property(anim, "scale", Vector2(1.3, 0.7), 0.05)
    t.tween_property(anim, "scale", Vector2.ONE, 0.4).set_trans(Tween.TRANS_ELASTIC).set_ease(Tween.EASE_OUT)

# à appeler dans prendre_degats(), après Global.vies -= quantite`)},
    coffre: {t: 'Le jus, c\'est sérieux', h: 'Une conférence très célèbre de deux créateurs de jeux s\'appelle « Juice it or lose it » (« Mets du jus ou perds tout »). Ils prennent un jeu tout simple et ajoutent un par un des effets : à la fin, c\'est le même jeu... mais 10 fois plus amusant !'},
    bilan: ['Une caméra qui tremble avec offset', 'Engine.time_scale pour un arrêt sur image', 'call_group() pour appeler tout un groupe']}
  ],
  quiz: [
    {q: 'Que fait un RayCast2D ?', c: ['Il dessine un laser visible', 'Il vérifie si un rayon invisible touche quelque chose', 'Il éclaire la scène', 'Il fait tomber de la neige'], ok: 1, e: 'Un rayon invisible : parfait pour « regarder » avant de bouger.'},
    {q: 'Pourquoi la plaque de pression compte-t-elle les objets posés dessus ?', c: ['Pour afficher un score', 'Pour rester enfoncée tant qu\'il reste au moins un objet', 'Pour aller plus vite', 'C\'est obligatoire'], ok: 1, e: 'Si le héros part mais qu\'un bloc reste, la plaque doit rester active.'},
    {q: 'À quoi sert une Custom Data Layer dans un TileSet ?', c: ['À dessiner les tuiles', 'À ajouter une information (comme « glissant ») aux tuiles', 'À sauvegarder le jeu', 'À jouer de la musique'], ok: 1, e: 'Chaque tuile peut porter des données que le code lit.'},
    {q: 'velocity.lerp(cible, 0.03) donne...', c: ['une vitesse qui change d\'un coup', 'une vitesse qui se rapproche lentement de la cible : de l\'inertie', 'une vitesse nulle', 'une vitesse doublée'], ok: 1, e: 'On fait 3 % du chemin à chaque image : on glisse !'},
    {q: 'Quels réglages font exploser des particules d\'un coup, une seule fois ?', c: ['One Shot + Explosiveness = 1', 'Lifetime = 100', 'Amount = 0', 'Gravity = 0'], ok: 0, e: 'One Shot : une seule fois. Explosiveness 1 : toutes ensemble.'},
    {q: 'Quel node assombrit toute une salle (sauf le HUD) ?', c: ['PointLight2D', 'CanvasModulate', 'ColorRect', 'Camera2D'], ok: 1, e: 'CanvasModulate teinte tout le monde du jeu ; le HUD est dans un CanvasLayer à part.'},
    {q: 'Que fait get_tree().call_group("camera", "secouer", 3.0) ?', c: ['Il supprime la caméra', 'Il appelle secouer(3.0) sur tous les nodes du groupe camera', 'Il crée une caméra', 'Il zoome de 3'], ok: 1, e: 'call_group appelle la fonction sur tout le groupe, où qu\'il soit.'}
  ]
};
