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
      {t: 'Du blanc... pas si blanc', h: `<p>Regarde de la vraie neige : l'ombre est bleue, et le soleil la rend un peu jaune.</p>
        ${M.schema('px_givre', ['Du bleu nuit au blanc : la neige et la glace.', 'Un violet surprise, pour les cristaux magiques.'])}
        ${tip('Les codes : <code>#1a2a4a</code>, <code>#2a4a7a</code>, <code>#5aa8e6</code>, <code>#8fc8f0</code>, <code>#c8e0f4</code>, <code>#eef8ff</code>, <code>#ffffff</code>, et <code>#b07aff</code>.')}`},
      {t: 'Trois pixels qui changent tout', h: `<p>Dessine un bloc de glace de <b>16 × 16</b> : du bleu clair, une ombre en bas et à droite. Il est un peu triste, non ? Ajoute trois pixels blancs en haut à gauche.</p>
        ${M.schema('px_reflet', ['Un carré bleu.', 'De la glace ! Seul le reflet a changé.'])}
        ${vois('le bloc brille. C\'est la lumière qui se reflète dessus.')}
        <p>Exporte-le : <code>bloc_glace.png</code>. On va bientôt le pousser !</p>`},
      {t: 'La montagne en trois tuiles', h: `${ol(['Toile de <b>64 × 32</b>, remplie de neige.', 'Change deux cases : la <b>glace</b>, avec quelques diagonales claires, et la <b>roche</b>, qui bloque.', 'Exporte <code>tuiles_givre.png</code>, ajoute-la à ton TileSet, et copie une salle pour en faire <code>givre_1.tscn</code>.'])}
        ${vois('une première salle toute blanche, prête pour les énigmes.')}
        ${tip('Le joueur doit voir <b>tout de suite</b> que la glace n\'est pas de la neige. Bientôt, elle glissera.')}`},
      {t: 'Pour plus tard', h: `<p>Quand tu en auras envie, complète la planche : neige avec des traces de pas, roche enneigée, cristal violet. Et prépare deux petits dessins à part :</p>${ul(['une <b>plaque</b> de 32 × 16, avec deux images : relâchée, puis enfoncée', 'une <b>porte de glace</b> de 16 × 16'])}`}
    ],
    coffre: {t: 'Le blanc qui n\'est pas blanc', h: 'Les peintres impressionnistes, il y a plus de 100 ans, peignaient la neige avec du bleu, du violet et du rose. Les artistes pixel art utilisent la même idée !'},
    bilan: ['Ombres bleutées, touches de violet', 'Le reflet : quelques pixels blancs en haut à gauche', 'Les éléments importants doivent être lisibles']},
  {id: '5-2', num: 2, titre: 'Les blocs à pousser', ico: 'cadenas', tags: ['code', 'physique', 'niveau'],
    resume: 'Pousser des blocs case par case avec un RayCast2D',
    fee: "C'est l'énigme la plus classique des jeux d'aventure : pousser un bloc ! Il doit avancer <b>d'une case entière</b>, et seulement si la case derrière est libre. Pour vérifier, on va lancer un <b>rayon invisible</b>.",
    objectifs: ['Détecter ce que le héros touche', 'Vérifier si la case suivante est libre avec un RayCast2D', 'Faire glisser le bloc d\'une case avec un tween'],
    etapes: [
      {t: 'Un bloc qui a le droit de bouger', h: `${ol(['Nouvelle scène : un <b>AnimatableBody2D</b> nommé <code>Bloc</code>.', 'Ajoute ton image de glace, et un CollisionShape2D carré de <b>15 × 15</b>.', 'Sauvegarde : <code>scenes/bloc.tscn</code>.'])}
        ${M.schema('bloc', ['Solide comme un mur, mais déplaçable.', 'Un pixel de moins que la case : il ne frotte pas ses voisins.'])}
        ${info('Pourquoi pas un StaticBody2D, comme le coffre ? Lui, il est fait pour ne jamais bouger.')}`},
      {t: 'Pousse !', h: `<p>Le bloc apprend à sauter d'une case :</p>
        ${code(`
extends AnimatableBody2D

const CASE := 16

func _ready() -> void:
    sync_to_physics = false   # c'est nous qui le déplaçons

func pousser(direction: Vector2) -> void:
    position += direction * CASE
`, 'GDScript', 'scripts/bloc.gd')}
        <p>Et le héros regarde ce qu'il vient de cogner. Dans <code>_physics_process</code>, juste après le dernier <code>move_and_slide()</code> :</p>
        ${code(`
    for i in get_slide_collision_count():
        var choc := get_slide_collision(i)
        var objet := choc.get_collider()
        if objet and objet.has_method("pousser"):
            objet.pousser(direction_4(-choc.get_normal()))
`, 'GDScript', 'heros.gd')}
        ${fig(`<svg viewBox="0 0 260 90" width="260" style="font-family:Pixelify,sans-serif"><rect width="260" height="90" fill="#fffdf4"/>${spriteSVG('heros', 32).replace('<svg', '<svg x="40" y="28"')}<rect x="110" y="28" width="32" height="32" fill="#8fc8f0" stroke="#1d1530" stroke-width="2"/><path d="M108,20 L80,20" stroke="#e0344b" stroke-width="3" marker-end="url(#n5)"/><text x="84" y="14" font-size="10" fill="#e0344b">normale</text><path d="M146,44 L190,44" stroke="#2fa84f" stroke-width="3" marker-end="url(#n5g)"/><text x="196" y="48" font-size="10" fill="#2fa84f">poussée</text><defs><marker id="n5" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8z" fill="#e0344b"/></marker><marker id="n5g" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8z" fill="#2fa84f"/></marker></defs></svg>`, 'La normale pointe du bloc vers toi. On pousse dans l\'autre sens, d\'où le signe moins')}
        ${vois('fonce dans le bloc : hop, une case plus loin.')}`},
      {t: 'Il glisse en douceur', h: `<p>Un bloc qui se téléporte, c'est bizarre. Fais-le glisser avec un tween :</p>
        ${code(`
var en_mouvement: bool = false

func pousser(direction: Vector2) -> void:
    if en_mouvement:
        return
    en_mouvement = true
    var t := create_tween()
    t.tween_property(self, "position", position + direction * CASE, 0.25)
    await t.finished
    en_mouvement = false
`, 'GDScript', 'scripts/bloc.gd')}
        ${vois('il glisse sur la neige. Pousse-le maintenant contre un mur... Aïe, il passe à travers !')}`},
      {t: 'Le rayon invisible', h: `<p>Avant de bouger, le bloc doit regarder la case suivante. Ajoute-lui un <b>RayCast2D</b> : un ${G('rayon', 'raycast')} invisible, qui dit s'il touche quelque chose.</p>
        ${M.schema('jeu_rayon', ['Le bloc que tu pousses. Le trait rouge, c\'est son rayon.', 'Il touche un autre bloc : la place est prise, il ne bouge pas.'])}
        ${tip('Un rayon est invisible pour les joueurs. Pour le voir comme ici, coche ' + E('Visible Collision Shapes', 'Formes de collision visibles') + ' dans le menu ' + E('Debug', 'Débogage') + ', puis lance le jeu.')}
        ${code(`
@onready var rayon: RayCast2D = $RayCast2D

func pousser(direction: Vector2) -> void:
    if en_mouvement:
        return
    rayon.target_position = direction * CASE
    rayon.force_raycast_update()
    if rayon.is_colliding():
        return            # un mur ou un autre bloc : impossible
    en_mouvement = true
    var t := create_tween()
    t.tween_property(self, "position", position + direction * CASE, 0.25)
    await t.finished
    en_mouvement = false
`, 'GDScript', 'scripts/bloc.gd')}
        ${vois('devant un mur, le bloc refuse de bouger. Deux blocs collés aussi.')}`},
      {t: 'Ta première énigme', h: `<p>Place deux ou trois blocs dans un couloir. Il faut les pousser dans le bon ordre pour passer.</p>
        ${warn('Un bloc coincé dans un coin ne sortira plus jamais. Pose une statue qui recommence la salle, avec <code>get_tree().reload_current_scene()</code>, ou laisse le joueur sortir et revenir.')}
        ${tip('Essaie de <b>rater</b> ton énigme exprès. Si tu restes bloqué pour toujours, le joueur aussi.')}`}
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
      {t: 'Une plaque qui s\'enfonce', h: `${ol(['Nouvelle scène : un <b>Area2D</b> nommé <code>Plaque</code>.', 'Ajoute un Sprite2D avec tes deux images, et une forme un peu plus petite qu\'une case.', 'Connecte <code>body_entered</code> et <code>body_exited</code>.'])}
        ${M.schema('plaque', ['L\'image contient deux dessins.', 'Elle sent les blocs (étage 1) et le héros (étage 2).'])}
        ${code(`
extends Area2D

func _on_body_entered(_body: Node2D) -> void:
    $Sprite2D.frame = 1

func _on_body_exited(_body: Node2D) -> void:
    $Sprite2D.frame = 0
`, 'GDScript', 'scripts/plaque.gd')}
        ${vois('marche dessus : elle s\'enfonce. Descends : elle remonte.')}`},
      {t: 'Et à deux dessus ?', h: `<p>Pousse un bloc sur la plaque, monte aussi, puis descends. Elle remonte... alors que le bloc est encore là ! La solution : <b>compter</b>.</p>
        ${M.schema('idee_compter', ['Personne : relâchée.', 'Le bloc arrive : enfoncée.', 'Toi aussi : toujours enfoncée.', 'Tu pars : il reste le bloc. Enfoncée !'])}
        ${code(`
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
`, 'GDScript', 'scripts/plaque.gd')}
        ${vois('le bloc tient la plaque enfoncée, même quand tu pars. En plus, elle sonne : une porte va pouvoir l\'écouter.')}`},
      {t: 'Une porte de glace', h: `<p>Crée <code>porte_glace.tscn</code> : un <b>StaticBody2D</b> nommé <code>PorteGlace</code>, ton image et une forme. Elle sait s'ouvrir et se fermer :</p>
        ${code(`
extends StaticBody2D

func ouvrir() -> void:
    create_tween().tween_property(self, "modulate:a", 0.15, 0.2)
    $CollisionShape2D.set_deferred("disabled", true)

func fermer() -> void:
    create_tween().tween_property(self, "modulate:a", 1.0, 0.2)
    $CollisionShape2D.set_deferred("disabled", false)
`, 'GDScript', 'scripts/porte_glace.gd')}
        ${info('Ouverte, elle devient presque transparente et ne bloque plus. Elle n\'est pas supprimée, pour pouvoir se refermer.')}`},
      {t: 'Branche les fils', h: `<p>La porte écoute une liste de plaques. Elle s'ouvre si elles sont <b>toutes</b> enfoncées :</p>
        ${code(`
@export var plaques: Array[Area2D] = []

func _ready() -> void:
    for p in plaques:
        p.change.connect(_on_plaque_change)

func _on_plaque_change(_active: bool) -> void:
    for p in plaques:
        if not p.active:
            fermer()      # il en manque une
            return
    ouvrir()
`, 'GDScript', 'scripts/porte_glace.gd')}
        <p>Pose deux plaques et la porte dans ta salle. Clique sur la porte :</p>
        ${M.schema('fils', [E('Add Element', 'Ajouter un élément') + ', deux fois.', 'La première plaque.', 'La deuxième.'])}
        ${vois('un bloc sur chaque plaque : la porte fond. Retire un bloc : elle se referme.')}`},
      {t: 'Invente une énigme', h: `${M.schema('jeu_enigme', ['Deux blocs à pousser.', 'Deux plaques à enfoncer.', 'La porte, qui attend.'])}
        <p>Le héros ne peut pas être sur deux plaques à la fois : il a besoin des blocs. À toi de les cacher, ou de les placer au mauvais endroit.</p>
        ${tip('Commence par une salle toute simple : un bloc, une plaque. Le joueur comprend la règle tout seul, sans rien lire. Ensuite, complique.')}`}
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
      {t: 'Une étiquette secrète', h: `<p>On va écrire « ça glisse » sur certaines tuiles. Le joueur ne le verra pas, mais ton code, si.</p>${ol(['Dans une salle de givre, clique sur <code>Sol</code>, puis sur le mot <b>TileSet</b> dans l\'' + E('Inspector', 'Inspecteur') + ' : une grande liste s\'ouvre dessous.', 'Ouvre ' + E('Custom Data Layers', 'Couches de données personnalisées') + '.'])}
        ${M.schema('donnee_tuile', [E('Add Element', 'Ajouter un élément') + '.', 'Son nom : <code>glissant</code>.', 'Son type : <b>bool</b>, c\'est-à-dire oui ou non.'])}`},
      {t: 'Colle-la sur la glace', h: `<p>Dans l'onglet ${E('TileSet', 'Jeu de tuiles')}, en bas, prends le mode ${E('Paint', 'Peindre')} :</p>
        ${M.schema('peindre_glace', ['Ouvre cette liste et choisis <code>glissant</code>, tout en bas, sous Custom Data.', 'Coche la case.', 'Clique sur ta tuile de glace.'])}
        ${tip('Tu peux inventer d\'autres étiquettes : « degats » pour de la lave, « bruit » pour les pas dans la neige...')}`},
      {t: 'Que sentent mes pieds ?', h: `<p>Mets le node <code>Sol</code> de tes salles gelées dans le groupe <code>sol</code>. <b>Seulement</b> celles-là. Puis, dans <code>heros.gd</code> :</p>
        ${code(`
func sur_la_glace() -> bool:
    var sol := get_tree().get_first_node_in_group("sol") as TileMapLayer
    if sol == null:
        return false
    # De la position en pixels au numéro de la case
    var case_sol := sol.local_to_map(sol.to_local(global_position))
    var donnees := sol.get_cell_tile_data(case_sol)
    return donnees != null and donnees.get_custom_data("glissant")
`, 'GDScript', 'heros.gd')}
        <p>Pour vérifier, ajoute cette ligne au début de <code>_physics_process</code> :</p>
        ${code(`
    modulate = Color.CYAN if sur_la_glace() else Color.WHITE
`, 'GDScript', 'heros.gd')}
        ${vois('le héros devient bleu dès qu\'il touche la glace. Ça marche ? Efface la ligne de test.')}
        ${math('Un héros à 50 pixels est dans la case 50 ÷ 16 = 3. On garde seulement la partie entière.')}`},
      {t: 'Wheeee !', h: `<p>Sur la glace, le héros veut s'arrêter, mais il n'y arrive pas tout de suite. Remplace la ligne <code>velocity = direction * vitesse + recul</code> par :</p>
        ${code(`
    var cible_vitesse := direction * vitesse
    if sur_la_glace():
        velocity = velocity.lerp(cible_vitesse, 0.03) + recul
    else:
        velocity = cible_vitesse + recul
`, 'GDScript', 'heros.gd')}
        ${vois('prends de l\'élan, lâche la touche... et tu glisses jusqu\'au mur. ⛸️')}
        ${math('<code>lerp(cible, 0.03)</code> fait 3 % du chemin à chaque image. Essaie 0,1 : ça glisse un peu. 0,01 : bonne chance.')}`},
      {t: 'Le lac gelé', h: `<p>Peins un grand lac de glace avec quelques rochers. Il faut rebondir de rocher en rocher pour atteindre la sortie.</p>
        ${M.schema('jeu_lac', ['Le départ.', 'Un rocher pour s\'arrêter.', 'La sortie, juste à côté d\'un autre rocher.'])}
        ${tip('Ajoute un slime au milieu. Voilà, c\'est diabolique.')}`}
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
      {t: 'Il neige !', h: `<p>Tu ne vas pas dessiner cent flocons. Godot les fabrique : ce sont des <b>particules</b>.</p>${ol(['Dans <code>heros.tscn</code>, ajoute un <b>CPUParticles2D</b> <b>sous la Camera2D</b>. Nomme-le <code>Neige</code>.', 'Mets sa ' + E('Position', 'Position') + ' sur (0, −100) : le haut de l\'écran.'])}
        ${M.schema('neige_1', ['Sous la caméra : il neige partout où tu vas.', 'Le nombre de flocons.', 'Chaque flocon vit 6 secondes.'])}
        ${vois('des petits carrés blancs tombent d\'un seul point. C\'est plutôt une fuite. On les étale !')}`},
      {t: 'Une vraie chute de neige', h: `${M.schema('neige_2', ['Dans ' + E('Emission Shape', 'Forme d\'émission') + ', une forme : Rectangle.', 'La <b>moitié</b> de sa taille : 170 de chaque côté, plus large que l\'écran.', 'La gravité, x = 0 et y = 8 : ils tombent tout doucement.', 'Dans ' + E('Scale', 'Échelle') + ', entre 1 et 2 : des flocons petits, et d\'autres plus gros.'])}
        <p>Règle aussi ${E('Direction', 'Direction')} sur (0, 1), donc vers le bas, et ${E('Initial Velocity', 'Vitesse initiale')} entre 10 (<b>Velocity Min</b>) et 20 (<b>Velocity Max</b>).</p>
        ${vois('lance une salle : la neige tombe sur tout l\'écran. ❄️')}
        ${tip('Il neige aussi dans le désert ? Décoche ' + E('Emitting', 'Émission') + ', et allume-la dans tes salles de givre avec <code>$Heros/Camera2D/Neige.emitting = true</code>.')}`},
      {t: 'Une explosion d\'éclats', h: `<p>Mêmes particules, autre caractère. Crée <code>eclats.tscn</code> : un seul <b>CPUParticles2D</b> nommé <code>Eclats</code>.</p>
        ${M.schema('eclats', ['Dans ' + E('Time', 'Temps') + ' : une seule fois, pas en boucle.', '1 : tout part en même temps. Boum !', 'Dans ' + E('Direction', 'Direction') + ', 180 : ils partent de tous les côtés.'])}
        <p>Règle ${E('Amount', 'Quantité')} sur 16, ${E('Lifetime', 'Durée de vie')} sur 0,5 et ${E('Initial Velocity', 'Vitesse initiale')} entre 40 et 80. Son script :</p>
        ${code(`
extends CPUParticles2D

func _ready() -> void:
    emitting = true
    await finished
    queue_free()
`, 'GDScript', 'scripts/eclats.gd')}`},
      {t: 'Boum sur les ennemis', h: `<p>Tu connais la recette du moule. Dans <code>slime.gd</code>, en haut :</p>
        ${code(`
const ECLATS = preload("res://scenes/eclats.tscn")
`, 'GDScript', 'slime.gd')}
        <p>Et dans <code>mourir</code>, juste avant <code>queue_free()</code> :</p>
        ${code(`
    var e := ECLATS.instantiate()
    e.position = position
    get_parent().call_deferred("add_child", e)
`, 'GDScript', 'slime.gd')}
        ${vois('le slime vole en éclats. Fais pareil avec les autres ennemis.')}`},
      {t: 'Ils s\'effacent', h: `<p>Les éclats disparaissent d'un coup, c'est dommage. Dans ${E('Color', 'Couleur')} → ${E('Color Ramp', 'Dégradé de couleur')}, crée un ${E('Gradient', 'Dégradé')} :</p>
        ${M.schema('degrade', ['À la naissance : blanc, bien visible.', 'À la fin : blanc, mais transparent.'])}
        ${vois('les éclats fondent dans l\'air. Beaucoup plus joli.')}
        ${tip('Poussière sous les pieds, étincelles, bulles, fumée... Presque tout peut être fait avec des particules.')}`}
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
      {t: 'Éteins tout', h: `<p>Crée une salle de grotte. Ajoute-lui un <b>CanvasModulate</b> : il teinte toute la salle.</p>
        ${M.schema('nuit', ['Un bleu presque noir : <code>#1a2040</code>.'])}
        ${vois('la salle plonge dans la nuit, mais tes cœurs restent bien visibles. Le HUD est sur sa propre feuille.')}`},
      {t: 'Un cristal qui éclaire', h: `${ol(['Pose un cristal (un Sprite2D) et ajoute-lui un enfant <b>PointLight2D</b>.', 'Dans ' + E('Texture', 'Texture') + ', crée une <b>GradientTexture2D</b>, puis clique dessus.', 'Règle son remplissage pour dessiner un rond de lumière :'])}
        ${M.schema('lumiere', [E('Fill', 'Remplissage') + ' : Radial, donc un rond.', 'Le départ : le centre.', 'La fin : le bord.', 'Le rond obtenu : blanc au milieu, noir autour.'])}
        ${vois('un halo autour du cristal ! Mets sa ' + E('Color', 'Couleur') + ' en violet clair, et ' + E('Texture Scale', 'Échelle de texture') + ' sur 2 pour l\'agrandir.')}`},
      {t: 'Une torche pour le héros', h: `<p>Ajoute au héros un <b>PointLight2D</b> nommé <code>Torche</code>. Même texture que le cristal, avec une couleur orange et ${E('Texture Scale', 'Échelle de texture')} = 1,5.</p>${fig(`<svg viewBox="0 0 300 120" width="300"><rect width="300" height="120" fill="#1a2040"/><defs><radialGradient id="lg5"><stop offset="0" stop-color="#d8b8ff" stop-opacity=".9"/><stop offset="1" stop-color="#d8b8ff" stop-opacity="0"/></radialGradient><radialGradient id="lg6"><stop offset="0" stop-color="#ffd890" stop-opacity=".9"/><stop offset="1" stop-color="#ffd890" stop-opacity="0"/></radialGradient></defs><circle cx="80" cy="60" r="55" fill="url(#lg5)"/><circle cx="210" cy="70" r="45" fill="url(#lg6)"/><rect x="74" y="50" width="12" height="18" fill="#b07aff"/>${spriteSVG('heros', 24).replace('<svg', '<svg x="198" y="58"')}</svg>`, 'Le cristal et la torche, dans le noir')}${vois('tu avances dans le noir avec ton petit rond de lumière. Qui est là ?')}`},
      {t: 'La flamme tremble', h: `<p>Une vraie flamme n'est jamais tranquille. Trois lignes suffisent :</p>
        ${code(`
func _process(_delta: float) -> void:
    $Torche.energy = 1.0 + randf_range(-0.08, 0.08)
`, 'GDScript', 'heros.gd')}
        ${vois('la lumière vacille. Essaie 0,5 au lieu de 0,08 : ta torche est cassée !')}
        ${tip('En plein jour, tu ne veux pas de torche ? <code>$Torche.enabled = false</code> l\'éteint.')}`},
      {t: 'Des ombres (si tu veux)', h: `<p>Pour qu'un rocher fasse de l'ombre :</p>${ol(['Sur la lumière, coche ' + E('Shadow', 'Ombre') + ' → ' + E('Enabled', 'Activé') + '.', 'Ajoute au rocher un <b>LightOccluder2D</b>, et dessine sa forme en cliquant autour.'])}
        ${vois('l\'ombre du rocher tourne quand tu marches autour. Magique.')}
        ${info('Les ombres demandent beaucoup de calculs. Garde-les pour les grands moments.')}`}
    ],
    coffre: {t: 'La peur du noir', h: 'Dans les jeux, réduire ce que voit le joueur crée tout de suite du suspense. Une simple torche qui n\'éclaire qu\'autour du héros peut rendre un couloir vide terriblement inquiétant !'},
    bilan: ['CanvasModulate assombrit la scène', 'PointLight2D + GradientTexture2D radiale', 'Un petit hasard sur energy pour faire vaciller']},
  {id: '5-7', num: 7, titre: 'Le « juice » et le donjon de cristal', ico: 'cle', tags: ['effets', 'niveau', 'code'],
    resume: 'Tremblements d\'écran, arrêt sur image, et un donjon d\'énigmes complet',
    fee: "Les créateurs de jeux parlent de « jus » (<i>juice</i>) : tous les petits effets qui rendent un jeu agréable à jouer. Un écran qui tremble, une pause d'un instant quand on frappe... Puis tu construiras ton donjon de cristal, avec toutes les énigmes du monde !",
    objectifs: ['Faire trembler la caméra', 'Un arrêt sur image (hit-stop) quand on frappe', 'Assembler le donjon de cristal'],
    etapes: [
      {t: 'Tremblement de terre', h: `<p>Attache un script à la <b>Camera2D</b> du héros, et mets-la dans le groupe <code>camera</code>.</p>
        ${code(`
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
`, 'GDScript', 'scripts/camera.gd')}
        <p>Puis secoue-la quand le héros a mal. Dans <code>prendre_degats</code>, juste après <code>$SonAie.play()</code> :</p>
        ${code(`
    get_tree().call_group("camera", "secouer", 3.0)
`, 'GDScript', 'heros.gd')}
        ${vois('laisse un slime te toucher : tout l\'écran tremble !')}
        ${info('<code>call_group</code> appelle une fonction chez tous les membres d\'un groupe. Pas besoin de savoir où est la caméra.')}`},
      {t: 'Le temps s\'arrête', h: `<p>Quand l'épée touche, le jeu se fige un tout petit instant. On ne le voit pas, on le <b>sent</b>.</p>
        ${code(`
func arret_sur_image(duree: float = 0.06) -> void:
    Engine.time_scale = 0.05
    await get_tree().create_timer(duree, true, false, true).timeout
    Engine.time_scale = 1.0
`, 'GDScript', 'global.gd')}
        ${code(`
func _on_epee_body_entered(body: Node2D) -> void:
    if body.has_method("subir_coup"):
        body.subir_coup(1, global_position)
        Global.arret_sur_image()
`, 'GDScript', 'heros.gd')}
        ${vois('frappe un ennemi : le coup paraît deux fois plus lourd. Essaie 0,3 pour exagérer.')}
        ${info('<code>time_scale</code> est la vitesse du temps : 1, c\'est normal. 0,05, c\'est presque figé.')}`},
      {t: 'Avec et sans', h: `<p>Joue une minute. Puis mets un <code>#</code> devant les deux lignes que tu viens d'ajouter dans <code>heros.gd</code>, et rejoue.</p>
        ${M.schema('idee_jus', ['Le même coup, sans rien.', 'Avec le tremblement, la pause et les éclats.'])}
        ${vois('... la différence. Ces petits riens s\'appellent le « jus » d\'un jeu. Enlève les <code>#</code>, bien sûr !')}`},
      {t: 'Le donjon de cristal', h: `<p>Tu as tout ce qu'il faut. Une idée par salle, de la plus simple à la plus dure :</p>
        ${M.schema('idee_donjon', ['Des blocs à pousser.', 'Des plaques et une porte de glace.', 'Un lac gelé à traverser.', 'Une grotte sombre, avec ta torche.', 'La salle du boss, fermée à clé.'])}
        ${tip('Pose une statue de sauvegarde au milieu. Personne n\'aime tout recommencer.')}
        ${fee('Les sages des Pics de Givre seraient fiers de toi ! Prépare-toi pour le Golem : ses questions portent sur tout le monde 5.')}`}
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
