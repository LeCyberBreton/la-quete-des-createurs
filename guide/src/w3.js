/* ===== MONDE 3 : La Jungle d'Émeraude ===== */
const W3 = {
  id: 3, nom: "La Jungle d'Émeraude", court: 'Jungle', ico: 'masque', boss: 'le Gardien de Jade', bossIco: 'masque',
  sous: 'Forêt profonde, temple englouti et guerriers masqués',
  intro: "Écoute... des tambours au loin ! Dans la Jungle d'Émeraude, c'est presque tout ce qui reste pour se comprendre : les mots ont disparu. Les guerriers masqués ne peuvent plus dire « Qui va là ? », alors ils chargent. C'est moins poli. Ici, il va falloir <b>se défendre</b>, <b>parler</b> aux habitants et <b>ouvrir des coffres</b>.",
  histoire: `<p>Au cœur de la jungle se dresse un temple de pierre verte, à moitié avalé par les racines. Il abrite <b>l'Épée de l'Aube</b>, forgée par les premiers créateurs. Sur ses murs, ils ont gravé leur histoire... mais quelqu'un a gratté tout un morceau de la fresque.</p><p>Au fond du temple attend <b>le Gardien de Jade</b>, une statue vivante qui ne laisse passer que les esprits aiguisés. Il garde la rune des mots, mais l'Éclipse lui a pris sa voix : pour parler, il doit graver ses phrases sur son propre torse. Il fait donc des phrases courtes.</p>`,
  apprendre: ['Dessiner une animation d\'attaque', 'Programmer l\'épée et une machine à états', 'Donner des points de vie aux ennemis et faire tomber des trésors', 'Créer des PNJ qui parlent avec une boîte de dialogue', 'Ouvrir des coffres, ramasser des objets et utiliser des clés', 'Gérer la profondeur (passer derrière les arbres)'],
  bossIntro: "Le Gardien de Jade ouvre ses yeux de pierre... Des mots se gravent sur son torse : « Prouve que tu mérites l'Épée de l'Aube. » Il te faut 6 bonnes réponses sur 8.",
  bossWin: "« ENFIN ! Trois lunes sans pouvoir dire bonjour ! » Le Gardien de Jade a retrouvé sa voix, et il ne s'arrête plus. L'Épée de l'Aube brille dans ta main ! Sur la fresque, deux petites lumières dansent autour du premier créateur. L'une est toute grattée. L'autre... me ressemble un peu, non ? Euh, oh, regarde là-bas ! Une ville qui clignote : Néo-Lumen !",
  duo: {titre: 'Le doubleur de PNJ', html: `<p>Le parent écrit les répliques d'un PNJ mystérieux (5 lignes, avec un indice pour trouver un coffre caché). {PSEUDO} doit les intégrer dans le jeu, puis le parent joue et trouve le coffre grâce à son propre PNJ. Ensuite, {PSEUDO} écrit un PNJ farceur pour le parent !</p>`},
  seances: [
  {id: '3-1', num: 1, titre: "L'Épée de l'Aube (dessin)", ico: 'epee', tags: ['dessin', 'anim'],
    resume: 'Dessiner une animation d\'attaque en 3 directions',
    fee: "Un héros a besoin d'une arme ! Avant de programmer, on dessine. Une bonne attaque, c'est 3 images : on <b>prépare</b>, on <b>frappe</b>, on <b>revient</b>.",
    objectifs: ['Comprendre les 3 temps d\'une attaque', 'Dessiner une épée et l\'arc de l\'attaque', 'Exporter les animations pour Godot'],
    etapes: [
      {t: 'Les 3 temps d\'une attaque', h: `${fig(`<svg viewBox="0 0 300 90" width="300" style="font-family:Pixelify,sans-serif"><rect width="300" height="90" fill="#fffdf4"/>${['Préparation', 'Frappe !', 'Retour'].map((t, i) => `<g transform="translate(${15 + i * 95},6)"><rect width="70" height="56" fill="#fff" stroke="#1d1530"/>${spriteSVG('heros', 40).replace('<svg', '<svg x="15" y="8"')}${i === 1 ? '<path d="M10,30 Q35,-4 62,30" stroke="#7fe8ff" stroke-width="4" fill="none"/>' : ''}${spriteSVG('epee', 22).replace('<svg', `<svg x="${[44, 46, 40][i]}" y="${[2, 30, 22][i]}"`)}<text x="35" y="76" text-anchor="middle" font-size="12">${i + 1}. ${t}</text></g>`).join('')}</svg>`, 'Une attaque en 3 images')}${info('L\'image de préparation (on lève l\'épée) est très importante : elle annonce l\'attaque et la rend plus puissante à l\'œil. Les animateurs appellent ça l\'<i>anticipation</i>.')}`},
      {t: 'Agrandir la toile pour l\'épée', h: `<p>L'épée dépasse du personnage ! Pour l'attaque, utilise une toile de <b>32 × 32</b> avec le héros au centre. </p>${ol(['Dans Pixelorama, ouvre <code>art/heros_marche.png</code>. Avec la sélection rectangulaire (' + K('R') + '), entoure le premier héros (la case de 16 × 16 en haut à gauche), puis ' + K('Ctrl', 'C') + '.', 'Crée un nouveau dessin de <b>32 × 32</b> (' + K('Ctrl', 'N') + ') et colle avec ' + K('Ctrl', 'V') + '.', 'Place le héros bien au centre : il doit rester <b>8 pixels vides</b> de chaque côté.'])}${warn('Dans Godot, l\'AnimatedSprite2D est centré : une image de 32 × 32 et une de 16 × 16 auront le même centre. Le héros ne « sautera » pas entre la marche et l\'attaque, à condition qu\'il soit bien au milieu de la toile 32 × 32.')}`},
      {t: 'Dessiner les 3 directions', h: `${ol(['Crée 9 images : 3 pour l\'attaque vers le bas, 3 vers le haut, 3 vers la droite.', 'Sur l\'image de frappe, ajoute un « arc » de couleur claire : le trait de l\'épée qui fend l\'air.', 'Utilise des ' + E('Tags', 'Étiquettes') + ' pour nommer les groupes d\'images : clic sur le bouton 🏷 de la Timeline, nomme « bas », « haut », « cote ».'])}${tip('Les étiquettes (' + E('frame tags', 'étiquettes d\'images') + ') te permettent de lire une seule animation à la fois dans Pixelorama, et de bien t\'y retrouver.')}`},
      {t: 'Exporter et importer', h: `<p>Exporte en ${E('Spritesheet', 'Planche de sprites')} avec ${E('Orientation', 'Orientation')} = <b>Rows</b> et ${E('Columns', 'Colonnes')} = <b>3</b> : <code>heros_attaque.png</code> (96 × 96, une ligne par direction).</p>${ol(['Dans Godot, ouvre <code>heros.tscn</code>, sélectionne l\'AnimatedSprite2D : le panneau ' + E('SpriteFrames', 'Images du sprite') + ' s\'ouvre en bas.', 'Clique sur ' + E('Add Animation', 'Ajouter une animation') + ', nomme-la <code>attaque_bas</code>, puis ▦ et choisis <code>heros_attaque.png</code> avec ' + E('Horizontal', 'Horizontal') + ' = 3 et ' + E('Vertical', 'Vertical') + ' = 3. Clique sur les 3 images de la <b>1re ligne</b>.', 'Pareil pour <code>attaque_haut</code> (2e ligne) et <code>attaque_cote</code> (3e ligne).'])}${warn('Pour les 3 animations d\'attaque, <b>désactive la boucle</b> (bouton 🔁 ' + E('Animation Looping', 'Animation en boucle') + ') et mets 12 FPS. Une attaque se joue une seule fois, et vite !')}`}
    ],
    coffre: {t: 'Le « smear frame »', h: 'Pour les mouvements très rapides, les animateurs dessinent parfois une image « étirée » et floue, qu\'on voit à peine : on l\'appelle <i>smear frame</i>. L\'arc blanc de ton épée en est une !'},
    bilan: ['Préparation, frappe, retour', 'Une toile plus grande pour l\'arme, héros centré', 'Animations d\'attaque sans boucle']},
  {id: '3-2', num: 2, titre: 'Frapper avec l\'épée', ico: 'epee', tags: ['code', 'physique'],
    resume: 'Une action attaque, une zone de frappe et une machine à états',
    fee: "Quand tu attaques, ton héros ne doit pas marcher en même temps. Il est soit <b>LIBRE</b>, soit en train d'<b>ATTAQUER</b>. C'est ce qu'on appelle une <b>machine à états</b>, un outil que tous les créateurs de jeux utilisent.",
    objectifs: ['Créer l\'action « attaque » (barre d\'espace)', 'Mémoriser la direction du regard', 'Créer une zone de frappe qui ne s\'active que pendant l\'attaque'],
    etapes: [
      {t: 'L\'action et la zone de frappe', h: `${ol(['Dans ' + E('Input Map', 'Contrôles') + ', crée l\'action <code>attaque</code> avec la touche <b>Espace</b> (et <b>J</b> si tu veux).', 'Dans <code>heros.tscn</code>, ajoute un <b>Area2D</b> nommé <code>Epee</code> avec un CollisionShape2D carré de 14 × 14.', 'Dans l\'' + E('Inspector', 'Inspecteur') + ' de <code>Epee</code>, décoche ' + E('Monitoring', 'Surveillance') + ' : la zone est éteinte par défaut.'])}${M.godot({tree: [['CharacterBody2D', 'Heros', 0, 'script'], ['AnimatedSprite2D', 'AnimatedSprite2D', 1], ['CollisionShape2D', 'CollisionShape2D', 1], ['Camera2D', 'Camera2D', 1], ['Timer', 'TimerInvincible', 1], ['Area2D', 'Epee', 1, 'sel sig'], ['CollisionShape2D', 'CollisionShape2D', 2]], sceneTab: 'heros', insp: {type: 'Area2D', name: 'Epee', props: [['#', 'Area2D'], ['Monitoring', '☐ Off', true], ['Monitorable', '☑ On'], ['Priority', '0'], ['#', 'Transform'], ['Position', 'x 0  y 12']]}, hl: ['inspector'], notes: [E('Monitoring', 'Surveillance') + ' éteint : la zone ne détecte rien tant que le code ne l\'allume pas.']})}`},
      {t: 'La machine à états', h: `${fig(`<svg viewBox="0 0 300 100" width="300" style="font-family:Pixelify,sans-serif"><rect width="300" height="100" fill="#fffdf4"/><rect x="20" y="30" width="90" height="40" rx="20" fill="#4fd65a" stroke="#1d1530" stroke-width="3"/><text x="65" y="55" text-anchor="middle" font-size="14">LIBRE</text><rect x="190" y="30" width="95" height="40" rx="20" fill="#ff9a3c" stroke="#1d1530" stroke-width="3"/><text x="237" y="55" text-anchor="middle" font-size="14">ATTAQUE</text><path d="M110,40 Q150,10 190,40" fill="none" stroke="#1d1530" stroke-width="2" marker-end="url(#m3)"/><path d="M190,62 Q150,92 110,62" fill="none" stroke="#1d1530" stroke-width="2" marker-end="url(#m3)"/><text x="150" y="18" text-anchor="middle" font-size="10">Espace</text><text x="150" y="96" text-anchor="middle" font-size="10">animation finie</text><defs><marker id="m3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8z" fill="#1d1530"/></marker></defs></svg>`, 'Le héros passe d\'un état à l\'autre')}${code(`
enum Etat { LIBRE, ATTAQUE }
var etat: Etat = Etat.LIBRE
var regard := Vector2.DOWN   # la direction où regarde le héros

@onready var epee: Area2D = $Epee
`, 'GDScript', 'heros.gd (en haut)')}${info('Un ' + G('enum', 'enum') + ' est une liste de noms. C\'est plus clair d\'écrire <code>Etat.ATTAQUE</code> que de se souvenir que « 1 veut dire attaque ».')}`},
      {t: 'Le code de l\'attaque', h: `${code(`
func _physics_process(delta: float) -> void:
    recul = recul.move_toward(Vector2.ZERO, 900 * delta)
    if etat == Etat.ATTAQUE:
        velocity = recul          # pendant l'attaque, on ne marche pas
        move_and_slide()
        return
    var direction := Input.get_vector("gauche", "droite", "haut", "bas")
    if direction != Vector2.ZERO:
        regard = direction_4(direction)
    if Input.is_action_just_pressed("attaque"):
        attaquer()
        return
    velocity = direction * vitesse + recul
    move_and_slide()
    mettre_a_jour_animation(direction)

# Transforme une direction en l'une des 4 directions principales
func direction_4(v: Vector2) -> Vector2:
    if abs(v.x) > abs(v.y):
        return Vector2(signf(v.x), 0)
    return Vector2(0, signf(v.y))

func attaquer() -> void:
    etat = Etat.ATTAQUE
    epee.position = Vector2(0, -8) + regard * 12   # depuis le centre du corps, 12 px devant
    epee.set_deferred("monitoring", true)
    if regard.x != 0:
        anim.play("attaque_cote")
        anim.flip_h = regard.x < 0
    elif regard.y > 0:
        anim.play("attaque_bas")
    else:
        anim.play("attaque_haut")
    await anim.animation_finished
    epee.set_deferred("monitoring", false)
    etat = Etat.LIBRE
`, 'GDScript', 'heros.gd')}${math('<code>signf(x)</code> donne le <b>signe</b> d\'un nombre : 1 s\'il est positif, −1 s\'il est négatif, 0 s\'il vaut zéro. Ainsi (0,7 ; −0,3) devient (1 ; 0) : « vers la droite ».')}${info('<code>is_action_just_pressed</code> est vrai <b>une seule fois</b>, au moment où l\'on appuie. <code>is_action_pressed</code>, lui, reste vrai tant qu\'on garde le doigt sur la touche.')}`},
      {t: 'Toucher les ennemis', h: `<p>Connecte le signal <code>body_entered</code> de <code>Epee</code> au héros :</p>${code(`
func _on_epee_body_entered(body: Node2D) -> void:
    if body.has_method("subir_coup"):
        body.subir_coup(1, global_position)
`, 'GDScript', 'heros.gd')}<p>Les ennemis n'ont pas encore de fonction <code>subir_coup</code> : on la crée à la séance suivante. Pour l'instant, teste que l'animation se joue dans les 4 directions et que le héros s'arrête pendant l'attaque.</p>`}
    ],
    defi: {t: 'Le coup chargé', h: '<p>Si le joueur <b>garde Espace enfoncée</b> plus d\'une seconde puis relâche, le héros fait une attaque tournoyante qui touche tout autour de lui (une grande zone ronde).</p>', indice: 'Mesure le temps d\'appui avec une variable augmentée de <code>delta</code> tant que <code>is_action_pressed("attaque")</code> est vrai. Au relâchement (<code>is_action_just_released</code>), choisis l\'attaque normale ou tournoyante. Crée un deuxième Area2D <code>Tourbillon</code> avec un CircleShape2D.', solution: code(`
var charge: float = 0.0

# dans _physics_process, à la place du test is_action_just_pressed :
if Input.is_action_pressed("attaque"):
    charge += delta
    anim.modulate = Color(1.5, 1.5, 1.0) if charge > 1.0 else Color.WHITE
if Input.is_action_just_released("attaque"):
    if charge > 1.0:
        attaque_tournoyante()
    else:
        attaquer()
    charge = 0.0
    anim.modulate = Color.WHITE
    return

func attaque_tournoyante() -> void:
    etat = Etat.ATTAQUE
    $Tourbillon.set_deferred("monitoring", true)
    var t := create_tween()
    t.tween_property(anim, "rotation", TAU, 0.4)
    await t.finished
    anim.rotation = 0
    $Tourbillon.set_deferred("monitoring", false)
    etat = Etat.LIBRE`) + '<p>Connecter body_entered de Tourbillon à la même fonction que l\'épée (ou à une fonction qui inflige 2 dégâts).</p>'},
    coffre: {t: 'Les « hitbox » et « hurtbox »', h: 'Dans le jargon des jeux de combat, la zone qui frappe s\'appelle la <i>hitbox</i>, et la zone qui peut être touchée la <i>hurtbox</i>. Dans les jeux de combat en 2D, chaque image d\'animation a ses propres boîtes, réglées au pixel près !'},
    bilan: ['Une machine à états évite de marcher en attaquant', 'enum pour nommer les états', 'Une zone de frappe allumée seulement pendant l\'attaque']},
  {id: '3-3', num: 3, titre: 'Points de vie et butin', ico: 'rubis', tags: ['code', 'ia', 'effets'],
    resume: 'Les ennemis encaissent des coups, clignotent et lâchent des rubis',
    fee: "Tes ennemis vont enfin pouvoir être vaincus ! Et comme dans tout bon jeu d'aventure, ils laisseront tomber un petit <b>trésor</b>. Tu vas apprendre à faire apparaître un objet par le code.",
    objectifs: ['Donner des points de vie aux ennemis', 'Un flash blanc et un recul quand ils sont touchés', 'Faire apparaître un rubis avec preload et instantiate'],
    etapes: [
      {t: 'La fonction subir_coup', h: `<p>Dans <code>slime.gd</code> (puis dans <code>scarabee.gd</code> et <code>monstre.gd</code>), ajoute :</p>${code(`
@export var vie: int = 2
var recul := Vector2.ZERO

func subir_coup(degats: int, depuis: Vector2) -> void:
    vie -= degats
    recul = depuis.direction_to(global_position) * 160
    # Flash blanc : une couleur plus grande que 1 rend l'image plus lumineuse
    var t := create_tween()
    t.tween_property($AnimatedSprite2D, "modulate", Color(4, 4, 4), 0.05)
    t.tween_property($AnimatedSprite2D, "modulate", Color.WHITE, 0.1)
    if vie <= 0:
        mourir()
`, 'GDScript', 'slime.gd')}<p>Et dans leur <code>_physics_process</code>, ajoute le recul à la vitesse, comme pour le héros : <code>velocity = Vector2(sens * vitesse, 0) + recul</code> et <code>recul = recul.move_toward(Vector2.ZERO, 600 * delta)</code>.</p>${warn('Pour utiliser <code>delta</code>, enlève le tiret bas : <code>func _physics_process(delta: float)</code>. Le tiret bas (<code>_delta</code>) voulait dire « je ne m\'en sers pas » ; maintenant, on s\'en sert !')}`},
      {t: 'Faire apparaître un rubis', h: `${code(`
const SCENE_RUBIS = preload("res://scenes/rubis.tscn")

func mourir() -> void:
    var r := SCENE_RUBIS.instantiate()   # on fabrique un nouveau rubis
    r.position = position                # à l'endroit où était l'ennemi
    get_parent().call_deferred("add_child", r)   # on l'ajoute à la salle
    queue_free()
`, 'GDScript', 'slime.gd')}${fig(`<svg viewBox="0 0 320 90" width="320" style="font-family:Pixelify,sans-serif"><rect width="320" height="90" fill="#fffdf4"/><rect x="10" y="20" width="80" height="44" rx="6" fill="#e2d0ff" stroke="#1d1530" stroke-width="2"/><text x="50" y="40" text-anchor="middle" font-size="11">preload()</text><text x="50" y="55" text-anchor="middle" font-size="9">le moule 📄</text><rect x="120" y="20" width="80" height="44" rx="6" fill="#ffd84a" stroke="#1d1530" stroke-width="2"/><text x="160" y="40" text-anchor="middle" font-size="11">instantiate()</text><text x="160" y="55" text-anchor="middle" font-size="9">un gâteau 🍰</text><rect x="230" y="20" width="80" height="44" rx="6" fill="#4fd65a" stroke="#1d1530" stroke-width="2"/><text x="270" y="40" text-anchor="middle" font-size="11">add_child()</text><text x="270" y="55" text-anchor="middle" font-size="9">sur la table 🍽️</text><path d="M90,42 L118,42 M200,42 L228,42" stroke="#1d1530" stroke-width="2"/></svg>`, 'Le moule, le gâteau, et la table : comment naît un objet')}${info('Une scène, c\'est un <b>moule</b>. <code>preload</code> prépare le moule quand le jeu démarre. <code>instantiate()</code> fabrique un nouvel objet à partir du moule. Et <code>add_child()</code> le pose dans le monde. Sans cette dernière étape, il n\'existe pas encore à l\'écran !')}`},
      {t: 'Un butin au hasard', h: `<p>On améliore <code>mourir()</code> : <b>remplace</b> la fonction de l'étape précédente par celle-ci (garde la constante <code>SCENE_RUBIS</code> en haut du script).</p>${code(`
const SCENE_POTION = preload("res://scenes/potion.tscn")

func mourir() -> void:
    var tirage := randi_range(1, 100)    # un nombre au hasard de 1 à 100
    var butin: Node2D = null
    if tirage <= 50:
        butin = SCENE_RUBIS.instantiate()    # 50 % de chances
    elif tirage <= 65:
        butin = SCENE_POTION.instantiate()   # 15 % de chances
    # sinon (35 %) : rien du tout !
    if butin:
        butin.position = position
        get_parent().call_deferred("add_child", butin)
    queue_free()
`, 'GDScript', 'slime.gd')}${math('Les probabilités : sur 100 tirages, environ 50 donneront un rubis (de 1 à 50), 15 une potion (de 51 à 65), et 35 rien (de 66 à 100). 50 + 15 + 35 = 100 %.')}`},
      {t: 'Une petite explosion', h: `<p>Pour que la mort soit plus spectaculaire, dessine une animation de « pouf » (4 images de fumée) et crée une scène <code>pouf.tscn</code> : un AnimatedSprite2D en lecture auto, sans boucle, avec ce script :</p>${code(`
extends AnimatedSprite2D

func _ready() -> void:
    await animation_finished
    queue_free()   # la fumée disparaît quand l'animation est finie
`, 'GDScript', 'scripts/pouf.gd')}<p>Fais-la apparaître dans <code>mourir()</code> comme le butin, juste avant <code>queue_free()</code> :</p>${code(`
const SCENE_POUF = preload("res://scenes/pouf.tscn")

# dans mourir(), avant queue_free() :
    var p := SCENE_POUF.instantiate()
    p.position = position
    get_parent().call_deferred("add_child", p)
`, 'GDScript', 'slime.gd')}${tip('Le scarabée doit lui aussi pouvoir mourir : copie les constantes, <code>vie</code>, <code>recul</code>, <code>subir_coup()</code> et <code>mourir()</code> dans <code>scarabee.gd</code>. Plus tard, quand tu seras à l\'aise, tu pourras apprendre à partager ce code entre tous les ennemis avec l\'héritage (<code>extends</code>).')}`}
    ],
    defi: {t: 'La barre de vie flottante', h: '<p>Affiche une petite barre de vie <b>au-dessus</b> de chaque ennemi touché, qui diminue à chaque coup.</p>', indice: 'Ajoute à l\'ennemi un <b>ProgressBar</b> (node d\'interface), petit (16 × 3), placé au-dessus de lui, avec ' + E('Show Percentage', 'Afficher le pourcentage') + ' décoché. Règle <code>max_value</code> sur la vie de départ dans <code>_ready()</code>, et mets à jour <code>value</code> dans <code>subir_coup</code>.', solution: code(`
@onready var barre: ProgressBar = $BarreVie

func _ready() -> void:
    barre.max_value = vie
    barre.value = vie
    barre.hide()

func subir_coup(degats: int, depuis: Vector2) -> void:
    vie -= degats
    barre.show()
    barre.value = vie
    # ... (le reste ne change pas)`) + '<p>Pour le style : Theme Overrides → Styles → Fill = StyleBoxFlat rouge, Background = StyleBoxFlat noir.</p>'},
    coffre: {t: 'Le hasard des ordinateurs', h: 'Un ordinateur ne sait pas vraiment tirer au hasard ! Il utilise une formule mathématique qui donne des nombres qui « ont l\'air » aléatoires. On parle de nombres <i>pseudo-aléatoires</i>.'},
    bilan: ['Des points de vie et une fonction subir_coup()', 'preload + instantiate + add_child pour créer un objet', 'randi_range() pour un butin au hasard']},
  {id: '3-4', num: 4, titre: 'Parler aux villageois', ico: 'parchemin', tags: ['ui', 'code'],
    resume: 'Une boîte de dialogue façon RPG avec le texte qui s\'écrit lettre par lettre',
    fee: "Les tribus de la jungle connaissent les secrets du temple, mais elles ne trouvent plus leurs mots. On va leur en rendre quelques-uns ! Il nous faut une jolie <b>boîte de dialogue</b>, comme celle dans laquelle je te parle en ce moment.",
    objectifs: ['Créer une boîte de dialogue réutilisable', 'Faire apparaître le texte lettre par lettre', 'Créer un PNJ qui parle quand on appuie sur E'],
    etapes: [
      {t: 'La boîte de dialogue', h: `${ol(['Nouvelle scène : <b>CanvasLayer</b> nommé <code>Dialogue</code>. Règle son ' + E('Layer', 'Couche') + ' sur 10 (pour qu\'elle soit au-dessus de tout).', 'Ajoute un <b>Panel</b> en bas de l\'écran (environ 300 × 50 pixels), et dans ce Panel un <b>Label</b> nommé <code>Texte</code>, avec ' + E('Autowrap Mode', 'Retour à la ligne auto') + ' = Word.', 'Sauvegarde <code>scenes/dialogue.tscn</code>.'])}${tip('Pour un cadre style RPG, remplace le Panel par un <b>NinePatchRect</b> avec une image de cadre de 24 × 24 dessinée dans Pixelorama. Le NinePatchRect étire le milieu sans déformer les coins !')}`},
      {t: 'Le script de la boîte', h: `${code(`
extends CanvasLayer

signal fini

@onready var texte: Label = $Panel/Texte
var lignes: Array = []
var index: int = 0
var tween: Tween

func _ready() -> void:
    hide()

func lancer(nouvelles_lignes: Array) -> void:
    lignes = nouvelles_lignes
    index = 0
    Global.en_dialogue = true
    show()
    afficher_ligne()

func afficher_ligne() -> void:
    texte.text = lignes[index]
    texte.visible_ratio = 0.0     # on cache tout le texte
    tween = create_tween()        # puis on le dévoile petit à petit
    tween.tween_property(texte, "visible_ratio", 1.0, lignes[index].length() * 0.03)

func _unhandled_input(event: InputEvent) -> void:
    if not visible or not event.is_action_pressed("interagir"):
        return
    get_viewport().set_input_as_handled()
    if tween and tween.is_running():
        tween.kill()                  # on appuie pendant l'écriture : tout afficher
        texte.visible_ratio = 1.0
    else:
        index += 1
        if index < lignes.size():
            afficher_ligne()
        else:
            hide()
            Global.en_dialogue = false
            fini.emit()
`, 'GDScript', 'scripts/dialogue.gd')}${info('<code>visible_ratio</code> est la part du texte visible : 0 = rien, 0,5 = la moitié, 1 = tout. En l\'animant avec un tween, le texte s\'écrit tout seul !')}`},
      {t: 'Une boîte disponible partout', h: `${ol(['Ajoute l\'action <code>interagir</code> dans ' + E('Input Map', 'Contrôles') + ' : touche <b>E</b> et <b>Entrée</b>.', 'Dans <code>global.gd</code>, ajoute : <code>var en_dialogue: bool = false</code>.', 'Dans ' + E('Project Settings', 'Paramètres du projet') + ' → ' + E('Globals', 'Globaux') + ' → ' + E('Autoload', 'Chargement automatique') + ', clique sur ' + E('Select Script/Scene', 'Choisir un script ou une scène') + ' et choisis <code>scenes/dialogue.tscn</code>. La ligne doit s\'appeler <code>Dialogue</code>. Oui, un Autoload peut être une <b>scène entière</b> !', 'Dans <code>heros.gd</code>, au tout début de <code>_physics_process</code> :'])}${code(`
    if Global.en_dialogue and etat == Etat.LIBRE:
        velocity = Vector2.ZERO
        anim.stop()
        return
`, 'GDScript', 'heros.gd')}${info('Pourquoi <code>and etat == Etat.LIBRE</code> ? Si un dialogue commence pendant un coup d\'épée, on laisse l\'attaque se finir. Sinon, <code>anim.stop()</code> couperait l\'animation, le signal <code>animation_finished</code> n\'arriverait jamais... et le héros resterait bloqué en ATTAQUE !')}`},
      {t: 'Le villageois', h: `<p>Dessine un villageois de la jungle (un personnage original : tatouages, plumes, tissu coloré...). Scène <code>villageois.tscn</code> :</p>${M.godot({tree: [['StaticBody2D', 'Villageois', 0, 'script'], ['AnimatedSprite2D', 'AnimatedSprite2D', 1], ['CollisionShape2D', 'CollisionShape2D', 1], ['Area2D', 'ZoneParole', 1, 'sig'], ['CollisionShape2D', 'CollisionShape2D', 2], ['Label', 'Bulle', 1, 'sel']], sceneTab: 'villageois', insp: {type: 'Label', name: 'Bulle', props: [['Text', '[E]'], ['#', 'Visibility'], ['Visible', '☐', true]]}, hl: ['scene'], notes: ['Le villageois est solide (StaticBody2D), avec une zone autour de lui pour savoir si le héros est assez près. La <code>Bulle</code> affiche « [E] » quand on peut lui parler.']})}${code(`
extends StaticBody2D

@export var lignes: Array[String] = ["Bonjour, voyageur !", "Le temple est au nord."]
var joueur_proche: bool = false

func _on_zone_parole_body_entered(body: Node2D) -> void:
    if body.is_in_group("joueur"):
        joueur_proche = true
        $Bulle.show()

func _on_zone_parole_body_exited(body: Node2D) -> void:
    if body.is_in_group("joueur"):
        joueur_proche = false
        $Bulle.hide()

func _unhandled_input(event: InputEvent) -> void:
    if joueur_proche and not Global.en_dialogue and event.is_action_pressed("interagir"):
        get_viewport().set_input_as_handled()
        Dialogue.lancer(lignes)
`, 'GDScript', 'scripts/villageois.gd')}${tip('Grâce à <code>@export</code>, tu peux écrire des répliques différentes pour chaque villageois directement dans l\'' + E('Inspector', 'Inspecteur') + ', sans toucher au code !')}`}
    ],
    defi: {t: 'Le portrait qui parle', h: '<p>Ajoute un <b>portrait</b> du personnage qui parle dans la boîte de dialogue (comme moi, ta fée !). Chaque villageois a son propre portrait.</p>', indice: 'Ajoute un TextureRect <code>Portrait</code> dans le Panel. Change <code>lancer()</code> pour recevoir aussi une texture : <code>func lancer(nouvelles_lignes: Array, portrait: Texture2D = null)</code>. Le villageois a un <code>@export var portrait: Texture2D</code>.', solution: code(`
# dialogue.gd
@onready var image: TextureRect = $Panel/Portrait

func lancer(nouvelles_lignes: Array, portrait: Texture2D = null) -> void:
    image.texture = portrait
    image.visible = portrait != null
    lignes = nouvelles_lignes
    index = 0
    Global.en_dialogue = true
    show()
    afficher_ligne()

# villageois.gd
@export var portrait: Texture2D
# ...
Dialogue.lancer(lignes, portrait)`) + '<p>Penser à décaler le Label vers la droite pour laisser la place au portrait (32 × 32 dessiné dans Pixelorama).</p>'},
    coffre: {t: 'Un son par lettre', h: 'Dans beaucoup de RPG, chaque lettre qui s\'affiche fait un petit « bip ». Certains jeux donnent même un bip plus grave ou plus aigu à chaque personnage, pour leur donner une « voix » sans enregistrer d\'acteur !'},
    bilan: ['Un Autoload peut être une scène entière', 'visible_ratio + tween = texte lettre par lettre', 'set_input_as_handled() pour qu\'une touche ne serve qu\'une fois']},
  {id: '3-5', num: 5, titre: 'Les coffres de la jungle', ico: 'coffre', tags: ['code', 'scene'],
    resume: 'Ouvrir des coffres et ranger des objets dans un inventaire',
    fee: "Tadadadaaa ! Ouvrir un coffre, c'est un des plus beaux moments d'un jeu d'aventure. Pour ranger ce qu'on trouve, on va créer un <b>inventaire</b> dans le grimoire Global, avec une structure magique : le <b>dictionnaire</b>.",
    objectifs: ['Comprendre les dictionnaires', 'Créer un coffre qui s\'ouvre avec E', 'Ajouter les objets trouvés à l\'inventaire'],
    etapes: [
      {t: 'Le dictionnaire, un sac à objets', h: `<p>Un ${G('dictionnaire', 'dictionary')} range des valeurs avec des <b>noms</b> (des « clés »). Comme un sac avec des étiquettes :</p>${code(`
var inventaire: Dictionary = {
    "cle": 2,
    "potion": 1,
    "plume_doree": 5,
}
print(inventaire["cle"])     # affiche 2
inventaire["potion"] += 1    # maintenant 2 potions
`, 'GDScript', 'exemple')}${info('Si tu es curieux : les dictionnaires existent aussi en Python, un autre langage de programmation très connu, et ils marchent presque pareil !')}`},
      {t: 'L\'inventaire dans Global', h: `${code(`
signal inventaire_change

var inventaire: Dictionary = {}

func ajouter_objet(nom: String, nombre: int = 1) -> void:
    inventaire[nom] = inventaire.get(nom, 0) + nombre
    inventaire_change.emit()

func a_objet(nom: String, nombre: int = 1) -> bool:
    return inventaire.get(nom, 0) >= nombre

func retirer_objet(nom: String, nombre: int = 1) -> void:
    inventaire[nom] = inventaire.get(nom, 0) - nombre
    if inventaire[nom] <= 0:
        inventaire.erase(nom)
    inventaire_change.emit()
`, 'GDScript', 'global.gd (ajouts)')}${info('<code>inventaire.get(nom, 0)</code> veut dire : « donne-moi la valeur rangée sous ce nom, ou 0 s\'il n\'y en a pas ». Ça évite une erreur quand l\'objet n\'est pas encore dans le sac.')}`},
      {t: 'Le coffre', h: `<p>Dessine un coffre fermé et ouvert (2 animations : <code>ferme</code> et <code>ouvert</code>). Scène <code>coffre.tscn</code> : StaticBody2D + AnimatedSprite2D + CollisionShape2D + Area2D <code>ZoneOuverture</code>.</p>${code(`
extends StaticBody2D

@export var objet: String = "cle"
@export var nombre: int = 1
@export var message: String = "Tu as trouvé une clé !"
var ouvert: bool = false
var joueur_proche: bool = false

func _on_zone_ouverture_body_entered(body: Node2D) -> void:
    if body.is_in_group("joueur"):
        joueur_proche = true

func _on_zone_ouverture_body_exited(body: Node2D) -> void:
    if body.is_in_group("joueur"):
        joueur_proche = false

func _unhandled_input(event: InputEvent) -> void:
    if joueur_proche and not ouvert and not Global.en_dialogue and event.is_action_pressed("interagir"):
        get_viewport().set_input_as_handled()
        ouvrir()

func ouvrir() -> void:
    ouvert = true
    $AnimatedSprite2D.play("ouvert")
    Global.ajouter_objet(objet, nombre)
    Dialogue.lancer([message])
`, 'GDScript', 'scripts/coffre.gd')}`},
      {t: 'Afficher les clés dans le HUD', h: `<p>Ajoute au HUD une icône de clé et un Label <code>LabelCles</code>. Dans <code>hud.gd</code> :</p>${code(`
func _ready() -> void:
    # ... (les connexions précédentes)
    Global.inventaire_change.connect(_on_inventaire_change)
    _on_inventaire_change()

func _on_inventaire_change() -> void:
    $LabelCles.text = "x " + str(Global.inventaire.get("cle", 0))
`, 'GDScript', 'hud.gd')}`}
    ],
    defi: {t: 'Le coffre qui se souvient', h: '<p>Problème : si tu quittes la salle et que tu reviens, le coffre est de nouveau fermé... et tu peux reprendre la clé ! Fais en sorte qu\'un coffre ouvert le reste.</p>', indice: 'Donne à chaque coffre un identifiant unique (<code>@export var id: String</code>, par exemple "jungle1_coffre_a"). Dans Global, garde une liste <code>coffres_ouverts</code>. Dans le <code>_ready()</code> du coffre, s\'il est dans la liste, affiche-le directement ouvert.', solution: code(`
# global.gd
var coffres_ouverts: Array[String] = []

# coffre.gd
@export var id: String = ""

func _ready() -> void:
    if id in Global.coffres_ouverts:
        ouvert = true
        $AnimatedSprite2D.play("ouvert")

func ouvrir() -> void:
    ouvert = true
    Global.coffres_ouverts.append(id)
    $AnimatedSprite2D.play("ouvert")
    Global.ajouter_objet(objet, nombre)
    Dialogue.lancer([message])`) + '<p>C\'est exactement ce qu\'on sauvegardera au monde 4 !</p>'},
    coffre: {t: 'Le son du coffre', h: 'Une petite mélodie qui monte quand on ouvre un coffre, c\'est devenu une signature de nombreux jeux d\'aventure. Compose la tienne dans BeepBox : 4 ou 5 notes qui montent, et une note longue à la fin. Tu viens d\'en entendre une en ouvrant ce coffre !'},
    bilan: ['Un Dictionary range des valeurs avec des noms', 'get(nom, 0) évite les erreurs', 'Un coffre = StaticBody2D + zone + interaction']},
  {id: '3-6', num: 6, titre: 'Le temple et ses portes scellées', ico: 'cle', tags: ['niveau', 'code', 'dessin'],
    resume: 'Construire le temple, des portes à clé et un passage secret',
    fee: "Le temple est un vrai donjon : des salles, des clés, des portes verrouillées et des passages secrets. C'est le moment de mettre en pratique tout ce que tu as appris en <b>concevant un niveau</b>.",
    objectifs: ['Dessiner les tuiles du temple', 'Créer une porte qui consomme une clé', 'Concevoir un mini-donjon de 3 salles sur papier puis dans Godot'],
    etapes: [
      {t: 'Les tuiles du temple', h: `<p>Dans Pixelorama, dessine un tileset de temple (64 × 32) : dalles de pierre verte, mur sculpté, mur avec lianes, colonne, statue, racine, torche, sol fissuré. Palette conseillée :</p><div class="row">${['#0f2a24', '#1f5a46', '#2f8a6a', '#6ac49a', '#c8f0d8', '#8a6a30', '#ffd84a'].map(c => `<span style="display:inline-block;width:38px;height:38px;background:${c};border:3px solid #1d1530;border-radius:4px"></span>`).join('')}</div>`},
      {t: 'La porte scellée', h: `<p>Scène <code>porte_scellee.tscn</code> : un <b>StaticBody2D</b> (pour bloquer) avec ces enfants : <b>Sprite2D</b>, <b>CollisionShape2D</b>, un <b>Area2D</b> nommé <code>Zone</code> (avec son propre CollisionShape2D un peu plus grand) et un <b>AudioStreamPlayer</b> nommé <code>SonOuverture</code>. Connecte le signal <code>body_entered</code> de <code>Zone</code> à la porte.</p>${code(`
extends StaticBody2D

func _on_zone_body_entered(body: Node2D) -> void:
    if not body.is_in_group("joueur"):
        return
    if Global.a_objet("cle"):
        Global.retirer_objet("cle")
        $SonOuverture.play()
        var t := create_tween()
        t.tween_property(self, "modulate:a", 0.0, 0.4)   # la porte s'efface
        await t.finished
        queue_free()
    else:
        Dialogue.lancer(["La porte est scellée. Il faut une clé..."])
`, 'GDScript', 'scripts/porte_scellee.gd')}`},
      {t: 'Concevoir le donjon sur papier', h: `<p>Les créateurs de niveaux dessinent d'abord sur papier ! Sur une feuille quadrillée, dessine 3 salles reliées :</p>${fig(`<svg viewBox="0 0 320 130" width="320" style="font-family:Pixelify,sans-serif"><rect width="320" height="130" fill="#fffdf4"/><rect x="10" y="40" width="90" height="60" fill="#c8f0d8" stroke="#1d1530" stroke-width="2"/><text x="55" y="66" text-anchor="middle" font-size="11">Entrée</text><text x="55" y="82" text-anchor="middle" font-size="10">🧑 villageois</text><rect x="120" y="40" width="90" height="60" fill="#c8f0d8" stroke="#1d1530" stroke-width="2"/><text x="165" y="66" text-anchor="middle" font-size="11">Salle 2</text><text x="165" y="82" text-anchor="middle" font-size="10">🪲🪲 + 📦 clé</text><rect x="230" y="40" width="80" height="60" fill="#6ac49a" stroke="#1d1530" stroke-width="2"/><text x="270" y="66" text-anchor="middle" font-size="11">Trésor</text><text x="270" y="82" text-anchor="middle" font-size="10">💎 + boss</text><rect x="98" y="62" width="24" height="14" fill="#ffd84a"/><rect x="208" y="62" width="24" height="14" fill="#e0344b"/><text x="220" y="56" text-anchor="middle" font-size="9">🔒</text><text x="160" y="122" text-anchor="middle" font-size="10">Il faut la clé de la salle 2 pour ouvrir la porte rouge</text></svg>`, 'Le plan d\'un mini-donjon')}${tip('Une bonne règle : le joueur doit <b>voir</b> la porte verrouillée <b>avant</b> de trouver la clé. Comme ça, quand il trouve la clé, il sait tout de suite où aller ! C\'est très satisfaisant.')}`},
      {t: 'Construire et tester', h: `${ol(['Crée les 3 salles du temple dans Godot, et relie la première à la carte du monde par un nouveau passage.', 'Ajoute-leur avec les portes (séance 2-4), le coffre à clé et la porte scellée.', 'Place des villageois à l\'entrée pour donner des indices.', 'Fais tester ton donjon à quelqu\'un <b>sans rien lui expliquer</b>. Observe où il hésite : c\'est là qu\'il faut améliorer !'])}`}
    ],
    defi: {t: 'Le mur fissuré', h: '<p>Crée un <b>mur fissuré</b> qui se brise quand on le frappe avec l\'épée, révélant un passage secret.</p>', indice: 'Le mur est un StaticBody2D avec une fonction <code>subir_coup(degats, depuis)</code> : l\'épée l\'appellera automatiquement, comme pour les ennemis !', solution: code(`
extends StaticBody2D

@export var resistance: int = 2

func subir_coup(degats: int, _depuis: Vector2) -> void:
    resistance -= degats
    var t := create_tween()
    t.tween_property(self, "position:x", position.x + 2, 0.03)
    t.tween_property(self, "position:x", position.x, 0.03)
    if resistance <= 0:
        $SonEboulement.play()
        hide()
        $CollisionShape2D.set_deferred("disabled", true)
        await $SonEboulement.finished
        queue_free()`) + '<p>Astuce de design : dessiner le mur fissuré légèrement différent des autres, pour que le joueur attentif le remarque.</p>'},
    coffre: {t: 'La règle des 3', h: 'Beaucoup de créateurs de niveaux suivent la « règle des 3 » : on présente une idée (une porte à clé), on la répète une deuxième fois pour que le joueur la comprenne, puis on la complique la troisième fois (deux clés, une porte cachée...).'},
    bilan: ['Une porte qui consomme un objet de l\'inventaire', 'Concevoir sur papier avant de construire', 'Faire tester son niveau sans expliquer']},
  {id: '3-7', num: 7, titre: 'Les guerriers masqués', ico: 'masque', tags: ['ia', 'code'],
    resume: 'Un ennemi plus malin, qui prévient avant de charger',
    fee: "Les guerriers masqués sont des combattants redoutables. Ils te surveillent, se rapprochent, et quand ils sont prêts... ils <b>chargent</b> ! Mais ils clignotent en rouge juste avant : c'est ta chance d'esquiver.",
    objectifs: ['Une machine à états à 5 états avec match', 'Annoncer l\'attaque (le « télégraphe »)', 'Utiliser un node Timer pour les attentes'],
    etapes: [
      {t: 'Les états du guerrier', h: `${tbl(['État', 'Ce qu\'il fait', 'Il passe à...'], [['GARDE', 'Il reste immobile à son poste', 'POURSUITE s\'il voit le héros'], ['POURSUITE', 'Il s\'approche du héros', 'PREPARE s\'il est assez près'], ['PREPARE', 'Il s\'arrête et rougit (0,5 s)', 'CHARGE'], ['CHARGE', 'Il fonce tout droit, très vite (0,4 s)', 'FATIGUE'], ['FATIGUE', 'Il souffle, immobile (1 s) : c\'est le moment de frapper !', 'POURSUITE ou GARDE']])}`},
      {t: 'Le code avec match', h: `<p>Dessine un guerrier masqué original (masque de bois sculpté, lance, plumes) et crée sa scène comme le scarabée (avec ZoneVision et ZoneDegats), plus un <b>Timer</b> nommé <code>Minuteur</code> en ${E('One Shot', 'Une seule fois')}.</p>${code(`
extends CharacterBody2D

enum Etat { GARDE, POURSUITE, PREPARE, CHARGE, FATIGUE }
var etat: Etat = Etat.GARDE
@export var vitesse: float = 40.0
@export var vie: int = 4
var cible: Node2D = null
var direction_charge := Vector2.ZERO
var recul := Vector2.ZERO

func _physics_process(delta: float) -> void:
    match etat:
        Etat.GARDE, Etat.PREPARE, Etat.FATIGUE:
            velocity = Vector2.ZERO
        Etat.POURSUITE:
            if cible == null:
                etat = Etat.GARDE
            else:
                velocity = global_position.direction_to(cible.global_position) * vitesse
                if global_position.distance_to(cible.global_position) < 48:
                    preparer_charge()
        Etat.CHARGE:
            velocity = direction_charge * 170
    velocity += recul
    recul = recul.move_toward(Vector2.ZERO, 600 * delta)
    move_and_slide()

func attendre(secondes: float) -> void:
    $Minuteur.start(secondes)
    await $Minuteur.timeout

func preparer_charge() -> void:
    etat = Etat.PREPARE
    direction_charge = global_position.direction_to(cible.global_position)
    $AnimatedSprite2D.modulate = Color(2, 0.5, 0.5)   # il rougit : attention !
    await attendre(0.5)
    $AnimatedSprite2D.modulate = Color.WHITE
    etat = Etat.CHARGE
    await attendre(0.4)
    etat = Etat.FATIGUE
    await attendre(1.0)
    etat = Etat.POURSUITE if cible else Etat.GARDE
`, 'GDScript', 'scripts/guerrier.gd')}${info('<code>match</code> compare une valeur à plusieurs possibilités, comme un aiguillage de train. C\'est plus lisible qu\'une longue suite de <code>if</code> / <code>elif</code>.')}`},
      {t: 'Vision, dégâts et coups', h: `<p>Ajoute les mêmes fonctions que le scarabée pour <code>ZoneVision</code> (qui change <code>cible</code> et passe en POURSUITE) et <code>ZoneDegats</code>, ainsi que <code>subir_coup</code> et <code>mourir</code> (séance 3-3).</p>${code(`
func _on_zone_vision_body_entered(body: Node2D) -> void:
    if body.is_in_group("joueur"):
        cible = body
        if etat == Etat.GARDE:
            etat = Etat.POURSUITE
`, 'GDScript', 'guerrier.gd')}${tip('Pendant la CHARGE, si le guerrier touche un mur, ce serait drôle qu\'il soit étourdi plus longtemps : ajoute <code>if etat == Etat.CHARGE and is_on_wall():</code> dans <code>_physics_process</code> !')}`},
      {t: 'Équilibrer le combat', h: `${ol(['Teste : peux-tu esquiver la charge en voyant le guerrier rougir ?', 'Si c\'est trop dur : allonge PREPARE à 0,7 s. Si c\'est trop facile : réduis-la à 0,3 s, ou augmente la vitesse de charge.', 'Vérifie que tu peux le frapper pendant la FATIGUE.'])}${fee('Ce que tu viens de faire s\'appelle « équilibrer » un jeu. Les grands studios y passent des mois ! Un bon ennemi est comme une danse : il annonce son pas, tu esquives, tu ripostes.')}`}
    ],
    defi: {t: 'Le lanceur de javelots', h: '<p>Crée un deuxième type de guerrier qui reste à distance et lance un javelot (un projectile qui avance tout droit) quand il voit le héros.</p>', indice: 'Crée une scène <code>javelot.tscn</code> (Area2D + sprite + collision) avec une variable <code>direction</code> et <code>position += direction * 120 * delta</code> dans <code>_physics_process</code>. Le guerrier fait <code>instantiate()</code> du javelot, règle sa direction et l\'ajoute à la salle.', solution: code(`
# javelot.gd
extends Area2D
var direction := Vector2.RIGHT

func _ready() -> void:
    rotation = direction.angle()

func _physics_process(delta: float) -> void:
    position += direction * 120 * delta

func _on_body_entered(body: Node2D) -> void:
    if body.is_in_group("ennemis"):
        return     # on ne touche pas le lanceur ni ses amis
    if body.has_method("prendre_degats"):
        body.prendre_degats(1, global_position)
    queue_free()   # disparaît au contact (héros ou mur)

# lanceur.gd (extrait)
const JAVELOT = preload("res://scenes/javelot.tscn")

func lancer() -> void:
    var j := JAVELOT.instantiate()
    j.position = position
    j.direction = global_position.direction_to(cible.global_position)
    get_parent().add_child(j)`) + '<p>Mettre les guerriers dans le groupe « ennemis ». Ajouter un VisibleOnScreenNotifier2D au javelot et connecter screen_exited à queue_free pour qu\'il disparaisse hors de l\'écran. Le monde 4 approfondit les projectiles.</p>'},
    coffre: {t: 'Le « télégraphe »', h: 'Quand un ennemi annonce son attaque (il rougit, lève son arme, pousse un cri), les créateurs de jeux appellent ça un <i>telegraph</i>, comme le télégraphe qui envoie des messages. C\'est ce qui rend un combat juste : le joueur peut toujours réagir.'},
    bilan: ['match pour une machine à états lisible', 'Annoncer une attaque pour que le combat soit juste', 'Un node Timer + await pour enchaîner des actions']},
  {id: '3-8', num: 8, titre: 'Derrière les arbres : la profondeur', ico: 'etoile', tags: ['niveau', 'scene'],
    resume: 'Le Y-sort pour passer derrière les arbres et les colonnes',
    fee: "Tu as remarqué ? Quand ton héros passe derrière une colonne, il est dessiné par-dessus, comme s'il flottait devant. Bizarre ! Une option magique de Godot va régler ça : le <b>Y-sort</b>.",
    objectifs: ['Comprendre l\'ordre de dessin', 'Activer le Y-sort', 'Créer des arbres et des colonnes en scènes séparées'],
    etapes: [
      {t: 'L\'ordre de dessin', h: `<p>Godot dessine les nodes dans l'ordre de l'arbre : <b>du haut vers le bas</b>. Le dernier est dessiné par-dessus les autres. Mais dans un jeu vu de dessus, on veut que ce qui est <b>plus bas à l'écran</b> (plus proche de nous) soit dessiné devant.</p>${fig(`<svg viewBox="0 0 300 110" width="300" style="font-family:Pixelify,sans-serif"><rect width="300" height="110" fill="#fffdf4"/><g transform="translate(20,10)"><rect x="20" y="0" width="30" height="70" fill="#5a3a20"/><rect x="0" y="-5" width="70" height="40" fill="#26a05e"/>${spriteSVG('heros', 32).replace('<svg', '<svg x="22" y="30"')}<text x="35" y="95" text-anchor="middle" font-size="11" fill="#e0344b">❌ héros devant</text></g><g transform="translate(170,10)">${spriteSVG('heros', 32).replace('<svg', '<svg x="22" y="22"')}<rect x="20" y="0" width="30" height="70" fill="#5a3a20"/><rect x="0" y="-5" width="70" height="40" fill="#26a05e"/><text x="35" y="95" text-anchor="middle" font-size="11" fill="#2fa84f">✔ héros derrière</text></g></svg>`, 'Le héros est plus haut que le pied de l\'arbre : il doit passer derrière')}`},
      {t: 'Activer le Y-sort', h: `${ol(['Sélectionne le node racine de ta salle (par exemple <code>Jungle1</code>).', 'Dans l\'' + E('Inspector', 'Inspecteur') + ', section ' + E('Ordering', 'Ordre') + ', coche ' + E('Y Sort Enabled', 'Tri en Y activé') + '.', 'Maintenant, les enfants de ce node sont triés selon leur position y : plus un objet est bas, plus il est dessiné devant.'])}${warn('Le TileMapLayer du sol doit rester <b>derrière</b> tout le monde. Place-le en premier dans l\'arbre, et laisse son ' + E('Z Index', 'Indice Z') + ' à 0... ou, plus sûr, mets son ' + E('Z Index', 'Indice Z') + ' à −1.')}`},
      {t: 'Des arbres en scènes', h: `${ol(['Dessine un arbre de 32 × 48 pixels.', 'Scène <code>arbre.tscn</code> : StaticBody2D + Sprite2D + CollisionShape2D sur le <b>tronc</b> seulement (en bas).', 'Très important : déplace le Sprite2D vers le <b>haut</b> pour que l\'origine (la petite croix) du StaticBody2D soit au <b>pied</b> de l\'arbre.', 'Pour le héros et le slime, c\'est déjà fait depuis le monde 1 (image à y = −8). Vérifie que <b>tous</b> tes personnages et décors ont leur origine aux pieds : scarabée, guerrier, villageois, coffre, statues...'])}${info('Le Y-sort compare la position de l\'<b>origine</b> de chaque node. Si l\'origine de l\'arbre est à son pied, et celle du héros aussi, le tri est parfait !')}`},
      {t: 'Décorer la jungle', h: `<p>Remplis ta jungle d'arbres, de buissons et de colonnes du temple. Promène-toi autour : le héros passe devant <i>et</i> derrière ! 🌴</p>${tip('Pour gagner du temps, un TileMapLayer a lui aussi une option ' + E('Y Sort Enabled', 'Tri en Y activé') + ' : chaque tuile est alors triée selon sa ligne. Pratique pour des centaines de petits buissons !')}${fee('Le Gardien de Jade t\'attend au fond du temple. Tu as appris à combattre, à parler, à ouvrir des coffres et à construire un vrai donjon. Courage, {PSEUDO} !')}`},
      {t: 'Point de contrôle : le script du héros', h: `<p>Avec l\'épée et les dialogues, <code>_physics_process</code> est devenue plus longue. L\'ordre des tests est important : d\'abord le dialogue, puis l\'attaque en cours, puis les touches. Compare avec ton script :</p>${controle('heros.gd à la fin du monde 3', CK_HEROS_3, 'scripts/heros.gd')}`}
    ],
    coffre: {t: 'La perspective « 3/4 »', h: 'La plupart des jeux d\'aventure « vus de dessus » ne sont pas vraiment vus d\'en haut ! On voit le dessus des objets <b>et</b> leur face avant. On appelle ça la vue de trois-quarts. C\'est pour ça que le Y-sort est si important.'},
    bilan: ['Godot dessine les nodes dans l\'ordre de l\'arbre', 'Y Sort Enabled trie selon la position y', 'L\'origine des objets doit être à leurs pieds']}
  ],
  quiz: [
    {q: 'Pourquoi l\'image de « préparation » est-elle importante dans une attaque ?', c: ['Elle fait joli', 'Elle annonce l\'attaque et la rend plus puissante', 'Elle est obligatoire dans Pixelorama', 'Elle rend le jeu plus rapide'], ok: 1, e: 'C\'est l\'anticipation : elle prépare l\'œil au coup qui arrive.'},
    {q: 'À quoi sert une machine à états ?', c: ['À sauvegarder le jeu', 'À s\'assurer que le personnage fait une seule chose à la fois (marcher OU attaquer)', 'À dessiner des cartes', 'À jouer de la musique'], ok: 1, e: 'Le héros est soit LIBRE, soit en ATTAQUE, jamais les deux.'},
    {q: 'Quelle est la bonne suite pour faire apparaître un rubis par le code ?', c: ['add_child puis preload', 'preload, instantiate, puis add_child', 'queue_free puis instantiate', 'print puis emit'], ok: 1, e: 'Le moule (preload), le gâteau (instantiate), sur la table (add_child).'},
    {q: 'randi_range(1, 100) <= 25 est vrai environ...', c: ['1 fois sur 100', '1 fois sur 4', '1 fois sur 2', 'tout le temps'], ok: 1, e: '25 chances sur 100, c\'est 25 %, soit 1 fois sur 4.'},
    {q: 'Que fait « texte.visible_ratio = 0.5 » ?', c: ['Le texte devient transparent', 'La moitié du texte est affichée', 'Le texte est deux fois plus petit', 'Le texte clignote'], ok: 1, e: 'visible_ratio est la proportion de lettres affichées.'},
    {q: 'Dans un Dictionary, que renvoie inventaire.get("cle", 0) s\'il n\'y a pas de clé ?', c: ['Une erreur', '0', '"cle"', 'null'], ok: 1, e: 'Le deuxième argument est la valeur par défaut.'},
    {q: 'Pourquoi le guerrier rougit-il avant de charger ?', c: ['Il est timide', 'Pour annoncer l\'attaque et laisser le joueur esquiver', 'C\'est un bug', 'Pour économiser la batterie'], ok: 1, e: 'C\'est le « télégraphe » : un combat juste laisse toujours une chance au joueur.'},
    {q: 'Avec le Y-sort, quel objet est dessiné devant ?', c: ['Celui le plus à gauche', 'Celui le plus bas à l\'écran (y le plus grand)', 'Celui créé en premier', 'Toujours le héros'], ok: 1, e: 'Plus y est grand (plus bas), plus l\'objet est « proche » et dessiné devant.'}
  ]
};
