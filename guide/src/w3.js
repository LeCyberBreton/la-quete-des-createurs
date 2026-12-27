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
      {t: 'Trois images suffisent', h: `${fig(`<svg viewBox="0 0 300 90" width="300" style="font-family:Pixelify,sans-serif"><rect width="300" height="90" fill="#fffdf4"/>${['On prépare', 'On frappe !', 'On revient'].map((t, i) => `<g transform="translate(${15 + i * 95},6)"><rect width="70" height="56" fill="#fff" stroke="#1d1530"/>${spriteSVG('heros', 40).replace('<svg', '<svg x="15" y="8"')}${i === 1 ? '<path d="M10,30 Q35,-4 62,30" stroke="#7fe8ff" stroke-width="4" fill="none"/>' : ''}${spriteSVG('epee', 22).replace('<svg', `<svg x="${[44, 46, 40][i]}" y="${[2, 30, 22][i]}"`)}<text x="35" y="76" text-anchor="middle" font-size="12">${i + 1}. ${t}</text></g>`).join('')}</svg>`, 'Une attaque complète')}<p>La première image compte beaucoup : l'épée se lève, et ton œil comprend que ça va cogner. Les animateurs appellent ça l'<i>anticipation</i>.</p>`},
      {t: 'Une toile plus grande', h: `<p>Une épée, ça dépasse ! Il faut de la place autour du héros.</p>${ol(['Dans Pixelorama, ouvre <code>heros_marche.png</code>. Avec la sélection ' + I('px_rectangle') + ', entoure le premier héros, puis ' + K('Ctrl', 'C') + '.', 'Crée un dessin de <b>32 × 32</b> et colle avec ' + K('Ctrl', 'V') + '.', 'Place le héros bien au milieu.'])}
        ${M.schema('px_centre', ['La même marge partout : 8 pixels.', 'Le héros, au milieu de la toile.'])}
        ${warn('S\'il n\'est pas au milieu, il sautera sur le côté à chaque coup d\'épée. Drôle, mais pas pratique.')}`},
      {t: 'Un premier coup, vers le bas', h: `${ol(['Dans la Timeline, copie l\'image deux fois avec ' + E('Clone Frame', 'Cloner l\'image') + ', comme pour ton trésor.', 'Image 1 : l\'épée levée. Image 2 : l\'épée devant lui, avec un <b>arc clair</b> derrière elle. Image 3 : il se redresse.', 'Regarde le résultat avec ▶.', 'Exporte en ' + E('Spritesheet', 'Planche de sprites') + ' sur 3 colonnes, dans <code>art</code> : <code>heros_attaque.png</code>.'])}
        ${tip('L\'arc est le secret d\'un coup puissant. Deux ou trois pixels blancs ou bleu très clair suffisent.')}`},
      {t: 'Essaie-le tout de suite dans Godot', h: `${ol(['Ouvre <code>heros.tscn</code> et clique sur <code>AnimatedSprite2D</code>.', 'Ajoute une animation et nomme-la <code>attaque_bas</code>.', 'Ajoute tes images avec le bouton grille : ' + E('Horizontal', 'Horizontal') + ' = 3, ' + E('Vertical', 'Vertical') + ' = 1. Prends les trois.'])}
        ${M.schema('anim_attaque', ['Une nouvelle animation.', 'Éteins la boucle : un coup se joue une seule fois.', '12 images par seconde : c\'est vif !', 'Le bouton grille.', 'Appuie ici pour regarder.'])}
        ${vois('ton héros donne un coup d\'épée dans le panneau du bas. ⚔️')}`},
      {t: 'Vers le haut, et sur le côté', h: `<p>Ajoute 6 images dans le <b>même</b> dessin, à la suite, puis exporte à nouveau, toujours sur 3 colonnes.</p>${tbl(['Ligne de la planche', 'Direction', 'Animation dans Godot'], [['1', 'vers le bas', '<code>attaque_bas</code> (déjà faite)'], ['2', 'vers le haut', '<code>attaque_haut</code>'], ['3', 'vers la droite', '<code>attaque_cote</code>']])}
        <p>Dans Godot, la grille devient 3 sur 3. Pour chaque nouvelle animation, choisis les trois images de sa ligne, éteins la boucle et mets 12 images par seconde.</p>
        ${info('Pas besoin de dessiner la gauche : Godot retournera l\'image de droite, comme pour la marche.')}`}
    ],
    coffre: {t: 'Le « smear frame »', h: 'Pour les mouvements très rapides, les animateurs dessinent parfois une image « étirée » et floue, qu\'on voit à peine : on l\'appelle <i>smear frame</i>. L\'arc blanc de ton épée en est une !'},
    bilan: ['Préparation, frappe, retour', 'Une toile plus grande pour l\'arme, héros centré', 'Animations d\'attaque sans boucle']},
  {id: '3-2', num: 2, titre: 'Frapper avec l\'épée', ico: 'epee', tags: ['code', 'physique'],
    resume: 'Une action attaque, une zone de frappe et une machine à états',
    fee: "Quand tu attaques, ton héros ne doit pas marcher en même temps. Il est soit <b>LIBRE</b>, soit en train d'<b>ATTAQUER</b>. C'est ce qu'on appelle une <b>machine à états</b>, un outil que tous les créateurs de jeux utilisent.",
    objectifs: ['Créer l\'action « attaque » (barre d\'espace)', 'Mémoriser la direction du regard', 'Créer une zone de frappe qui ne s\'active que pendant l\'attaque'],
    etapes: [
      {t: 'Une touche pour frapper', h: `<p>Menu ${E('Project', 'Projet')} → ${E('Project Settings...', 'Paramètres du projet...')} → ${E('Input Map', 'Contrôles')}. Comme pour <code>courir</code>, crée une action et donne-lui une touche.</p>
        ${M.schema('touche_attaque', ['Écris <code>attaque</code>, puis ' + E('Add', 'Ajouter') + '.', 'Avec le <b>＋</b> de la ligne, choisis la barre Espace.'])}`},
      {t: 'La zone qui cogne', h: `${ol(['Dans <code>heros.tscn</code>, ajoute à <code>Heros</code> un <b>Area2D</b> nommé <code>Epee</code>.', 'Donne-lui un <b>CollisionShape2D</b> : un carré de 14 × 14.', 'Clique sur <code>Epee</code> et éteins ' + E('Monitoring', 'Surveillance') + '.'])}
        ${M.schema('zone_epee', ['La zone de l\'épée.', 'Son carré.', 'Éteinte : elle ne touche rien tant que tu n\'attaques pas.'])}`},
      {t: 'Libre, ou en train d\'attaquer', h: `<p>Quand il frappe, le héros ne marche pas. Il est donc toujours dans <b>un</b> état, jamais dans les deux.</p>
        ${M.schema('idee_etats', ['Il marche. Il attend la touche Espace.', 'Il frappe. À la fin de l\'animation, il redevient libre.'])}
        ${code(`
enum Etat { LIBRE, ATTAQUE }
var etat: Etat = Etat.LIBRE

func attaquer() -> void:
    etat = Etat.ATTAQUE
    anim.play("attaque_bas")
    await anim.animation_finished
    etat = Etat.LIBRE
`, 'GDScript', 'heros.gd')}
        ${info('Un ' + G('enum', 'enum') + ' est une liste de noms. <code>Etat.ATTAQUE</code>, c\'est plus clair que « 1 ». Et une fiche d\'états comme celle-ci s\'appelle une <b>machine à états</b>.')}`},
      {t: 'Espace... et paf !', h: `<p>Maintenant, <code>_physics_process</code> regarde l'état avant de bouger :</p>
        ${code(`
func _physics_process(delta: float) -> void:
    recul = recul.move_toward(Vector2.ZERO, 900 * delta)
    if etat == Etat.ATTAQUE:
        velocity = recul          # il frappe : pas de marche
        move_and_slide()
        return
    var direction := Input.get_vector("gauche", "droite", "haut", "bas")
    if Input.is_action_just_pressed("attaque"):
        attaquer()
        return
    velocity = direction * vitesse + recul
    move_and_slide()
    mettre_a_jour_animation(direction)
`, 'GDScript', 'heros.gd')}
        ${vois('appuie sur Espace : il s\'arrête et donne un coup d\'épée. Toujours vers le bas, pour l\'instant.')}
        ${info('<code>just_pressed</code> est vrai une seule fois, au moment où tu appuies. Garder le doigt dessus ne sert à rien.')}`},
      {t: 'Frappe là où tu regardes', h: `<p>Le héros doit se souvenir de la dernière direction. On la range dans <code>regard</code>.</p>
        ${code(`
var regard := Vector2.DOWN

# Garde une seule direction : droite, gauche, haut ou bas
func direction_4(v: Vector2) -> Vector2:
    if abs(v.x) > abs(v.y):
        return Vector2(signf(v.x), 0)
    return Vector2(0, signf(v.y))
`, 'GDScript', 'heros.gd')}
        <p>Dans <code>_physics_process</code>, ajoute ces deux lignes juste après <code>var direction</code> :</p>
        ${code(`
    if direction != Vector2.ZERO:
        regard = direction_4(direction)
`, 'GDScript', 'heros.gd')}
        <p>Et l'attaque choisit la bonne animation :</p>
        ${code(`
func attaquer() -> void:
    etat = Etat.ATTAQUE
    if regard.x != 0:
        anim.play("attaque_cote")
        anim.flip_h = regard.x < 0
    elif regard.y > 0:
        anim.play("attaque_bas")
    else:
        anim.play("attaque_haut")
    await anim.animation_finished
    etat = Etat.LIBRE
`, 'GDScript', 'heros.gd')}
        ${vois('marche vers la gauche, frappe : l\'épée part à gauche. Essaie les quatre côtés.')}
        ${math('<code>signf</code> donne le signe d\'un nombre : 1, −1 ou 0. Ainsi (0,7 ; −0,3) devient (1 ; 0), donc « à droite ».')}`},
      {t: 'La zone suit l\'épée', h: `<p>Ajoute cette ligne en haut du script :</p>
        ${code(`
@onready var epee: Area2D = $Epee
`, 'GDScript', 'heros.gd')}
        <p>Dans <code>attaquer</code>, juste après <code>etat = Etat.ATTAQUE</code>, pose la zone devant le héros et allume-la :</p>
        ${code(`
    epee.position = Vector2(0, -8) + regard * 12   # 12 pixels devant
    epee.set_deferred("monitoring", true)
`, 'GDScript', 'heros.gd')}
        <p>Et juste après le <code>await</code>, éteins-la :</p>
        ${code(`
    epee.set_deferred("monitoring", false)
`, 'GDScript', 'heros.gd')}
        ${vois('coche ' + E('Debug', 'Débogage') + ' → ' + E('Visible Collision Shapes', 'Formes de collision visibles') + ', puis frappe : le carré saute du côté où tu regardes.')}`},
      {t: 'Touché !', h: `<p>Connecte le signal <code>body_entered</code> de <code>Epee</code> au héros. Pour l'essayer, on écrit juste le nom de ce qu'on touche :</p>
        ${code(`
func _on_epee_body_entered(body: Node2D) -> void:
    if body != self:
        print("Touché : ", body.name)
`, 'GDScript', 'heros.gd')}
        ${vois('frappe un slime : <code>Touché : Slime</code> dans ' + E('Output', 'Sortie') + '. Il ne le sait pas encore, mais ses ennuis commencent à la prochaine séance.')}`}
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
      {t: 'Deux coups, et au revoir', h: `<p>L'épée prévient l'ennemi. Dans <code>heros.gd</code>, remplace la fonction de test :</p>
        ${code(`
func _on_epee_body_entered(body: Node2D) -> void:
    if body.has_method("subir_coup"):
        body.subir_coup(1, global_position)
`, 'GDScript', 'heros.gd')}
        <p>Et le slime apprend à encaisser :</p>
        ${code(`
@export var vie: int = 2

func subir_coup(degats: int, _depuis: Vector2) -> void:
    vie -= degats
    if vie <= 0:
        queue_free()
`, 'GDScript', 'slime.gd')}
        ${vois('un coup, rien. Deux coups, plus de slime ! Enfin.')}`},
      {t: 'Ça fait mal, et ça se voit', h: `<p>Sans effet, on ne sait pas si le coup a touché. Ajoute un éclair blanc :</p>
        ${code(`
func subir_coup(degats: int, _depuis: Vector2) -> void:
    vie -= degats
    var t := create_tween()
    t.tween_property($AnimatedSprite2D, "modulate", Color(4, 4, 4), 0.05)
    t.tween_property($AnimatedSprite2D, "modulate", Color.WHITE, 0.1)
    if vie <= 0:
        queue_free()
`, 'GDScript', 'slime.gd')}
        ${M.schema('jeu_flash', ['Avant.', 'Pendant un instant, il devient presque tout blanc.', 'Et il reprend sa couleur.'])}
        ${vois('le slime clignote quand tu le frappes. Tout de suite, l\'épée paraît plus forte.')}
        ${info('Une couleur plus grande que 1 éclaire l\'image. Ici, 4 fois plus.')}`},
      {t: 'Et il recule', h: `<p>Même recette que pour le héros. Ajoute la variable, et une ligne dans <code>subir_coup</code> (enlève le tiret bas de <code>_depuis</code>) :</p>
        ${code(`
var recul := Vector2.ZERO

func subir_coup(degats: int, depuis: Vector2) -> void:
    vie -= degats
    recul = depuis.direction_to(global_position) * 160
    var t := create_tween()
    t.tween_property($AnimatedSprite2D, "modulate", Color(4, 4, 4), 0.05)
    t.tween_property($AnimatedSprite2D, "modulate", Color.WHITE, 0.1)
    if vie <= 0:
        queue_free()
`, 'GDScript', 'slime.gd')}
        <p>Dans <code>_physics_process</code>, enlève aussi le tiret bas de <code>_delta</code>. Puis change le début :</p>
        ${code(`
    velocity = Vector2(sens * vitesse, 0) + recul
    recul = recul.move_toward(Vector2.ZERO, 600 * delta)
`, 'GDScript', 'slime.gd')}
        ${vois('chaque coup repousse le slime. Tu peux jouer au tennis avec.')}`},
      {t: 'Il laisse un rubis', h: `<p>Un ennemi vaincu mérite une récompense. Il faut fabriquer un rubis <b>pendant</b> le jeu, en trois temps :</p>
        ${M.schema('idee_moule', ['<code>preload</code> : on prépare le moule.', '<code>instantiate</code> : on fabrique un rubis.', '<code>add_child</code> : on le pose dans la salle. Sans ça, personne ne le voit.'])}
        ${code(`
const SCENE_RUBIS = preload("res://scenes/rubis.tscn")

func mourir() -> void:
    var r := SCENE_RUBIS.instantiate()
    r.position = position
    get_parent().call_deferred("add_child", r)
    queue_free()
`, 'GDScript', 'slime.gd')}
        <p>À la fin de <code>subir_coup</code>, remplace <code>queue_free()</code> par <code>mourir()</code>.</p>
        ${vois('le slime disparaît, et un rubis brille à sa place. 💎')}`},
      {t: 'Et si c\'était une surprise ?', h: `<p>Un rubis à chaque fois, c'est prévisible. On lance un dé à 100 faces ! Remplace <code>mourir</code> :</p>
        ${code(`
const SCENE_POTION = preload("res://scenes/potion.tscn")

func mourir() -> void:
    var tirage := randi_range(1, 100)
    var butin: Node2D = null
    if tirage <= 50:
        butin = SCENE_RUBIS.instantiate()
    elif tirage <= 65:
        butin = SCENE_POTION.instantiate()
    if butin:
        butin.position = position
        get_parent().call_deferred("add_child", butin)
    queue_free()
`, 'GDScript', 'slime.gd')}
        ${M.schema('idee_hasard', ['De 1 à 50 : un rubis. 50 chances sur 100.', 'De 51 à 65 : une potion. 15 chances sur 100.', 'De 66 à 100 : rien du tout. Pas de chance !'])}
        ${vois('bats cinq slimes : tu n\'auras pas deux fois la même chose.')}`},
      {t: 'Pouf !', h: `<p>Dessine un petit nuage de fumée en 4 images. Crée la scène <code>pouf.tscn</code> : un seul node, un <b>AnimatedSprite2D</b> nommé <code>Pouf</code>, en lecture automatique et <b>sans boucle</b>. Son script :</p>
        ${code(`
extends AnimatedSprite2D

func _ready() -> void:
    await animation_finished
    queue_free()
`, 'GDScript', 'scripts/pouf.gd')}
        <p>Dans <code>slime.gd</code>, prépare le moule en haut du script :</p>
        ${code(`
const SCENE_POUF = preload("res://scenes/pouf.tscn")
`, 'GDScript', 'slime.gd')}
        <p>Puis ajoute ceci dans <code>mourir</code>, juste avant <code>queue_free()</code> :</p>
        ${code(`
    var p := SCENE_POUF.instantiate()
    p.position = position
    get_parent().call_deferred("add_child", p)
`, 'GDScript', 'slime.gd')}
        ${vois('le slime part en fumée. Littéralement.')}`},
      {t: 'À qui le tour ?', h: `<p>Le scarabée et tes monstres méritent le même traitement. Copie ces morceaux de <code>slime.gd</code> dans leurs scripts :</p>${ul(['les trois lignes <code>const</code>, <code>vie</code> et <code>recul</code>', 'les fonctions <code>subir_coup</code> et <code>mourir</code>', 'le recul dans <code>_physics_process</code>, juste avant <code>move_and_slide()</code> : <code>velocity += recul</code>, puis la ligne <code>recul = recul.move_toward(...)</code>'])}
        ${vois('plus personne n\'est à l\'abri. Donne <b>vie</b> = 4 aux plus costauds, dans l\'' + E('Inspector', 'Inspecteur') + '.')}`}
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
      {t: 'Une boîte pour les mots', h: `${ol(['Nouvelle scène : un <b>CanvasLayer</b> nommé <code>Dialogue</code>. Règle ' + E('Layer', 'Couche') + ' sur 10, pour qu\'il passe devant tout.', 'Ajoute un <b>Panel</b> en bas de l\'écran, environ 300 × 50.', 'Dans ce Panel, ajoute un <b>Label</b> nommé <code>Texte</code>, avec ' + E('Autowrap Mode', 'Retour à la ligne auto') + ' = Word.', 'Sauvegarde : <code>scenes/dialogue.tscn</code>.'])}
        ${M.schema('jeu_dialogue', ['Le cadre : le Panel.', 'Les mots : le Label <code>Texte</code>.'])}`},
      {t: 'La boîte sait parler', h: `<p>Attache un script au node <code>Dialogue</code>. Elle est cachée au départ, et s'ouvre quand on l'appelle :</p>
        ${code(`
extends CanvasLayer

@onready var texte: Label = $Panel/Texte

func _ready() -> void:
    hide()

func lancer(nouvelles_lignes: Array) -> void:
    texte.text = nouvelles_lignes[0]
    show()
`, 'GDScript', 'scripts/dialogue.gd')}
        <p>Puis fais-en un <b>Autoload</b>, comme pour le grimoire. Oui, une scène entière peut en être un !</p>
        ${M.schema('autoload_dialogue', ['Choisis <code>scenes/dialogue.tscn</code>.', 'La ligne doit s\'appeler <code>Dialogue</code>.'])}`},
      {t: 'Un villageois', h: `<p>Dessine un habitant de la jungle : des plumes, un masque, un drôle de chapeau... Puis construis <code>villageois.tscn</code> :</p>
        ${M.schema('villageois', ['Un corps solide, qui ne bouge pas.', 'Un cercle autour de lui, pour savoir si tu es près.', 'Un petit texte « [E] » au-dessus de sa tête. Cache-le avec l\'œil 👁.'])}
        <p>Connecte les signaux <code>body_entered</code> et <code>body_exited</code> de <code>ZoneParole</code>. Son script :</p>
        ${code(`
extends StaticBody2D

var joueur_proche: bool = false

func _on_zone_parole_body_entered(body: Node2D) -> void:
    if body.is_in_group("joueur"):
        joueur_proche = true
        $Bulle.show()

func _on_zone_parole_body_exited(body: Node2D) -> void:
    if body.is_in_group("joueur"):
        joueur_proche = false
        $Bulle.hide()
`, 'GDScript', 'scripts/villageois.gd')}
        ${vois('pose-le dans une salle. [E] apparaît quand tu approches, et s\'efface quand tu pars.')}`},
      {t: 'Bonjour !', h: `<p>Crée l'action <code>interagir</code>, avec les touches <b>E</b> et <b>Entrée</b>. Puis donne la parole au villageois :</p>
        ${code(`
@export var lignes: Array[String] = ["Bonjour, voyageur !", "Le temple est au nord."]

func _unhandled_input(event: InputEvent) -> void:
    if joueur_proche and event.is_action_pressed("interagir"):
        get_viewport().set_input_as_handled()   # cette touche a déjà servi
        Dialogue.lancer(lignes)
`, 'GDScript', 'scripts/villageois.gd')}
        ${vois('approche-toi et appuie sur E : « Bonjour, voyageur ! ». Il parle ! Bon, il ne s\'arrête plus, et il oublie sa deuxième phrase. On soigne ça.')}`},
      {t: 'La suite, s\'il te plaît', h: `<p>Tout le jeu doit savoir qu'on discute. Ajoute dans le grimoire :</p>
        ${code(`
var en_dialogue: bool = false
`, 'GDScript', 'global.gd')}
        <p>La boîte retient toutes les phrases, et le numéro de celle qu'elle montre :</p>
        ${code(`
var lignes: Array = []
var index: int = 0

func lancer(nouvelles_lignes: Array) -> void:
    lignes = nouvelles_lignes
    index = 0
    Global.en_dialogue = true
    show()
    afficher_ligne()

func afficher_ligne() -> void:
    texte.text = lignes[index]
`, 'GDScript', 'scripts/dialogue.gd')}
        <p>À chaque appui sur E, elle passe à la suivante. Après la dernière, elle se ferme :</p>
        ${code(`
func _unhandled_input(event: InputEvent) -> void:
    if not visible or not event.is_action_pressed("interagir"):
        return
    get_viewport().set_input_as_handled()
    index += 1
    if index < lignes.size():
        afficher_ligne()
    else:
        hide()
        Global.en_dialogue = false
`, 'GDScript', 'scripts/dialogue.gd')}
        <p>Et le villageois ne recommence pas pendant qu'il parle :</p>
        ${code(`
func _unhandled_input(event: InputEvent) -> void:
    if joueur_proche and not Global.en_dialogue and event.is_action_pressed("interagir"):
        get_viewport().set_input_as_handled()
        Dialogue.lancer(lignes)
`, 'GDScript', 'scripts/villageois.gd')}
        ${vois('E, E, E : deux phrases, puis la boîte se ferme.')}`},
      {t: 'Écoute quand on te parle', h: `<p>Le héros se promène pendant la conversation, c'est malpoli. Au tout début de <code>_physics_process</code> :</p>
        ${code(`
    if Global.en_dialogue and etat == Etat.LIBRE:
        velocity = Vector2.ZERO
        anim.stop()
        return
`, 'GDScript', 'heros.gd')}
        ${vois('le héros attend sagement la fin de la discussion.')}
        ${info('Pourquoi vérifier <code>LIBRE</code> ? S\'il est en plein coup d\'épée, on laisse l\'animation se finir. Sinon, il resterait bloqué en ATTAQUE pour toujours.')}`},
      {t: 'Lettre par lettre', h: `<p>La touche magique des vrais RPG : le texte s'écrit tout seul. <code>visible_ratio</code> dit quelle part du texte on voit. 0 : rien. 0,5 : la moitié. 1 : tout.</p>
        ${code(`
signal fini
var tween: Tween

func afficher_ligne() -> void:
    texte.text = lignes[index]
    texte.visible_ratio = 0.0
    tween = create_tween()
    tween.tween_property(texte, "visible_ratio", 1.0, lignes[index].length() * 0.03)

func _unhandled_input(event: InputEvent) -> void:
    if not visible or not event.is_action_pressed("interagir"):
        return
    get_viewport().set_input_as_handled()
    if tween and tween.is_running():
        tween.kill()                  # trop pressé ? on montre tout
        texte.visible_ratio = 1.0
        return
    index += 1
    if index < lignes.size():
        afficher_ligne()
    else:
        hide()
        Global.en_dialogue = false
        fini.emit()
`, 'GDScript', 'scripts/dialogue.gd')}
        ${vois('les lettres arrivent une par une. Appuie sur E en plein milieu : tout s\'affiche.')}
        ${tip('Pose plusieurs villageois, et change leurs <b>Lignes</b> dans l\'' + E('Inspector', 'Inspecteur') + '. Chacun a son histoire, avec le même script !')}`}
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
      {t: 'Un sac avec des étiquettes', h: `<p>Pour ranger des objets, il existe une sorte de sac où chaque chose a son nom : le ${G('dictionnaire', 'dictionary')}.</p>
        ${M.schema('idee_sac', ['L\'étiquette : <code>"cle"</code>.', 'Ce qu\'il y a derrière : 2.'])}
        ${code(`
var sac := {"cle": 2, "potion": 1}
print(sac["cle"])      # affiche 2
sac["potion"] += 1     # et maintenant, 2 potions
`, 'GDScript', 'un exemple, à ne pas recopier')}`},
      {t: 'Le grimoire a un sac', h: `<p>Ton sac doit te suivre partout. Il va donc dans <code>global.gd</code> :</p>
        ${code(`
signal inventaire_change

var inventaire: Dictionary = {}

func ajouter_objet(nom: String, nombre: int = 1) -> void:
    inventaire[nom] = inventaire.get(nom, 0) + nombre
    inventaire_change.emit()
`, 'GDScript', 'global.gd')}
        ${info('<code>get(nom, 0)</code> veut dire : « donne-moi ce qui est rangé là, ou 0 s\'il n\'y a rien ». Sans ce 0, ta toute première clé ferait une erreur.')}`},
      {t: 'Construis un coffre', h: `<p>Dessine un coffre fermé, puis ouvert. Dans l'AnimatedSprite2D, crée deux animations d'une image : <code>ferme</code> et <code>ouvert</code>.</p>
        ${M.schema('coffre', ['Solide : on ne marche pas dessus.', 'Ses deux images.', 'Un cercle pour savoir si tu es à côté.'])}
        <p>Sauvegarde : <code>scenes/coffre.tscn</code>. Connecte les signaux <code>body_entered</code> et <code>body_exited</code> de <code>ZoneOuverture</code>.</p>`},
      {t: 'Cric... crac !', h: `<p>D'abord, l'ouvrir. Tu connais presque tout, c'est un cousin du villageois :</p>
        ${code(`
extends StaticBody2D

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
`, 'GDScript', 'scripts/coffre.gd')}
        ${vois('E devant le coffre : il s\'ouvre. Il est vide, mais il s\'ouvre !')}`},
      {t: 'Mets un trésor dedans', h: `<p>Trois cases à remplir pour chaque coffre, et deux lignes de plus dans <code>ouvrir</code> :</p>
        ${code(`
@export var objet: String = "cle"
@export var nombre: int = 1
@export var message: String = "Tu as trouvé une clé !"

func ouvrir() -> void:
    ouvert = true
    $AnimatedSprite2D.play("ouvert")
    Global.ajouter_objet(objet, nombre)
    Dialogue.lancer([message])
`, 'GDScript', 'scripts/coffre.gd')}
        ${vois('« Tu as trouvé une clé ! » 🗝️ Change le message dans l\'' + E('Inspector', 'Inspecteur') + ' : chaque coffre peut raconter autre chose.')}`},
      {t: 'Combien de clés ?', h: `<p>Dans <code>hud.tscn</code>, ajoute une image de clé et un <b>Label</b> nommé <code>LabelCles</code>.</p>
        ${M.schema('jeu_cles', ['L\'image de la clé.', 'Le nombre : <code>LabelCles</code>.'])}
        <p>Dans <code>hud.gd</code>, ajoute la fonction :</p>
        ${code(`
func _on_inventaire_change() -> void:
    $LabelCles.text = "x " + str(Global.inventaire.get("cle", 0))
`, 'GDScript', 'hud.gd')}
        <p>Et ces deux lignes à la fin de son <code>_ready</code> :</p>
        ${code(`
    Global.inventaire_change.connect(_on_inventaire_change)
    _on_inventaire_change()
`, 'GDScript', 'hud.gd')}
        ${vois('x 0. Tu ouvres le coffre... x 1 !')}`}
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
      {t: 'D\'abord, une feuille et un crayon', h: `<p>Les pros dessinent leurs donjons sur du papier quadrillé. Fais pareil, avec trois salles :</p>${fig(`<svg viewBox="0 0 320 130" width="320" style="font-family:Pixelify,sans-serif"><rect width="320" height="130" fill="#fffdf4"/><rect x="10" y="40" width="90" height="60" fill="#c8f0d8" stroke="#1d1530" stroke-width="2"/><text x="55" y="66" text-anchor="middle" font-size="11">Entrée</text><text x="55" y="82" text-anchor="middle" font-size="10">🧑 villageois</text><rect x="120" y="40" width="90" height="60" fill="#c8f0d8" stroke="#1d1530" stroke-width="2"/><text x="165" y="66" text-anchor="middle" font-size="11">Salle 2</text><text x="165" y="82" text-anchor="middle" font-size="10">🪲🪲 + 📦 clé</text><rect x="230" y="40" width="80" height="60" fill="#6ac49a" stroke="#1d1530" stroke-width="2"/><text x="270" y="66" text-anchor="middle" font-size="11">Trésor</text><text x="270" y="82" text-anchor="middle" font-size="10">💎</text><rect x="98" y="62" width="24" height="14" fill="#ffd84a"/><rect x="208" y="62" width="24" height="14" fill="#e0344b"/><text x="220" y="56" text-anchor="middle" font-size="9">🔒</text><text x="160" y="122" text-anchor="middle" font-size="10">La clé de la salle 2 ouvre la porte rouge</text></svg>`, 'Un petit donjon')}${tip('Montre la porte fermée <b>avant</b> la clé. Quand le joueur la trouvera, il saura tout de suite où courir.')}`},
      {t: 'Les pierres du temple', h: `<p>Dessine une planche <code>tuiles_temple.png</code> de 64 × 32, comme pour le désert. Commence par remplir toute la toile de dalles vertes, puis change les autres cases : mur sculpté, mur avec des lianes, colonne, statue, racine, torche, sol fissuré.</p>
        ${M.schema('px_temple', ['Les verts de la pierre, du plus sombre au plus clair.', 'Les ors, pour la magie.'])}`},
      {t: 'Une porte qui dit non', h: `<p>Construis <code>porte_scellee.tscn</code>. Elle est solide, et elle a une zone un peu plus grande qu'elle :</p>
        ${M.schema('porte_scellee', ['Le corps, qui bloque le passage.', 'Une zone plus grande, pour te sentir arriver.', 'Le bruit de la porte qui s\'ouvre.'])}
        <p>Connecte <code>body_entered</code> de <code>Zone</code>. Pour commencer, elle refuse :</p>
        ${code(`
extends StaticBody2D

func _on_zone_body_entered(body: Node2D) -> void:
    if body.is_in_group("joueur"):
        Dialogue.lancer(["La porte est scellée. Il faut une clé..."])
`, 'GDScript', 'scripts/porte_scellee.gd')}
        ${vois('approche-toi : elle te bloque, et elle te le dit.')}`},
      {t: 'As-tu la clé ?', h: `<p>Le grimoire apprend deux nouvelles choses : vérifier ton sac, et en retirer un objet.</p>
        ${code(`
func a_objet(nom: String, nombre: int = 1) -> bool:
    return inventaire.get(nom, 0) >= nombre

func retirer_objet(nom: String, nombre: int = 1) -> void:
    inventaire[nom] = inventaire.get(nom, 0) - nombre
    if inventaire[nom] <= 0:
        inventaire.erase(nom)
    inventaire_change.emit()
`, 'GDScript', 'global.gd')}
        <p>La porte s'en sert, puis s'efface en douceur :</p>
        ${code(`
func _on_zone_body_entered(body: Node2D) -> void:
    if not body.is_in_group("joueur"):
        return
    if Global.a_objet("cle"):
        Global.retirer_objet("cle")
        $SonOuverture.play()
        var t := create_tween()
        t.tween_property(self, "modulate:a", 0.0, 0.4)
        await t.finished
        queue_free()
    else:
        Dialogue.lancer(["La porte est scellée. Il faut une clé..."])
`, 'GDScript', 'scripts/porte_scellee.gd')}
        ${vois('sans clé, rien. Avec une clé, la porte disparaît, et le compteur de clés descend.')}`},
      {t: 'Bâtis ton temple', h: `${ol(['Crée les trois salles : copie une salle, change la <b>Cle</b> de sa quête, peins-la avec tes pierres.', 'Relie-les avec tes portes de la séance 2-4, et la première à la carte par un passage.', 'Pose le coffre à clé, la porte scellée, et un villageois qui donne un indice.'])}
        ${vois('un vrai donjon, avec un début, une énigme et un trésor. C\'est toi qui as fait ça !')}`},
      {t: 'Cherche un cobaye', h: `<p>Fais jouer quelqu'un, et <b>ne dis rien</b>. C'est dur, mais très utile.</p>${tbl(['Ce que tu observes', 'Ce que tu peux changer'], [['Il tourne en rond', 'ajoute un indice, ou une fleur devant la bonne porte'], ['Il meurt tout le temps', 'enlève un ennemi, ajoute une potion'], ['Il finit en dix secondes', 'cache mieux la clé !']])}`}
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
      {t: 'Un ennemi qui change d\'humeur', h: `<p>Le guerrier a cinq humeurs, et il passe de l'une à l'autre. C'est encore une machine à états, comme celle du héros.</p>
        ${M.schema('idee_guerrier', ['GARDE : il monte la garde, immobile.', 'POURSUITE : il t\'a vu, il s\'approche.', 'PREPARE : il s\'arrête et rougit. Attention !', 'CHARGE : il fonce tout droit.', 'FATIGUE : il souffle. C\'est ton moment !'])}`},
      {t: 'Il te suit', h: `${ol(['Copie <code>scarabee.tscn</code> en <code>guerrier.tscn</code>. Renomme son premier node en <code>Guerrier</code>, et supprime <code>TimerErrance</code>.', 'Dessine-lui un masque de bois et une lance.', 'Crée <code>scripts/guerrier.gd</code> et glisse-le dans sa case ' + E('Script', 'Script') + '.'])}
        <p>Il reprend les zones du scarabée. Seul son cerveau change :</p>
        ${code(`
extends CharacterBody2D

enum Etat { GARDE, POURSUITE, PREPARE, CHARGE, FATIGUE }
var etat: Etat = Etat.GARDE
@export var vitesse: float = 40.0
var cible: Node2D = null

func _physics_process(_delta: float) -> void:
    match etat:
        Etat.GARDE:
            velocity = Vector2.ZERO
        Etat.POURSUITE:
            if cible == null:
                etat = Etat.GARDE
            else:
                velocity = global_position.direction_to(cible.global_position) * vitesse
    move_and_slide()
`, 'GDScript', 'scripts/guerrier.gd')}
        ${code(`
func _on_zone_vision_body_entered(body: Node2D) -> void:
    if body.is_in_group("joueur"):
        cible = body
        if etat == Etat.GARDE:
            etat = Etat.POURSUITE

func _on_zone_vision_body_exited(body: Node2D) -> void:
    if body == cible:
        cible = null

func _on_zone_degats_body_entered(body: Node2D) -> void:
    if body.has_method("prendre_degats"):
        body.prendre_degats(1, global_position)
`, 'GDScript', 'scripts/guerrier.gd')}
        ${vois('il te suit quand il te voit, et s\'arrête quand il te perd.')}
        ${info('<code>match</code> est un aiguillage : selon l\'état, Godot prend un seul des chemins.')}`},
      {t: 'Il rougit : danger !', h: `<p>Ajoute un <b>Timer</b> nommé <code>Minuteur</code>, avec ${E('One Shot', 'Une seule fois')} coché. Puis une petite fonction pour attendre, et la préparation :</p>
        ${code(`
func attendre(secondes: float) -> void:
    $Minuteur.start(secondes)
    await $Minuteur.timeout

func preparer_charge() -> void:
    etat = Etat.PREPARE
    $AnimatedSprite2D.modulate = Color(2, 0.5, 0.5)   # tout rouge
    await attendre(0.5)
    $AnimatedSprite2D.modulate = Color.WHITE
    etat = Etat.POURSUITE
`, 'GDScript', 'scripts/guerrier.gd')}
        <p>Il se prépare quand tu es à moins de 48 pixels, soit trois cases :</p>
        ${code(`
func _physics_process(_delta: float) -> void:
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
    move_and_slide()
`, 'GDScript', 'scripts/guerrier.gd')}
        ${vois('approche-toi : il se fige et vire au rouge. Il ne charge pas encore, profites-en.')}`},
      {t: 'Il charge !', h: `<p>Il vise l'endroit où tu es, puis il fonce sans pouvoir tourner. Ensuite, il souffle une seconde.</p>
        ${code(`
var direction_charge := Vector2.ZERO

func preparer_charge() -> void:
    etat = Etat.PREPARE
    direction_charge = global_position.direction_to(cible.global_position)
    $AnimatedSprite2D.modulate = Color(2, 0.5, 0.5)
    await attendre(0.5)
    $AnimatedSprite2D.modulate = Color.WHITE
    etat = Etat.CHARGE
    await attendre(0.4)
    etat = Etat.FATIGUE
    await attendre(1.0)
    etat = Etat.POURSUITE if cible else Etat.GARDE
`, 'GDScript', 'scripts/guerrier.gd')}
        <p>Et un chemin de plus dans le <code>match</code>, juste avant <code>move_and_slide()</code> :</p>
        ${code(`
        Etat.CHARGE:
            velocity = direction_charge * 170
`, 'GDScript', 'scripts/guerrier.gd')}
        ${vois('il rougit... fais un pas de côté... il passe à côté de toi. Olé !')}`},
      {t: 'À ton tour de frapper', h: `<p>Copie dans <code>guerrier.gd</code> les constantes, <code>recul</code>, <code>subir_coup</code> et <code>mourir</code> du slime (séance 3-3). Donne-lui plus de vie :</p>
        ${code(`
@export var vie: int = 4
`, 'GDScript', 'scripts/guerrier.gd')}
        <p>Dans <code>_physics_process</code>, enlève le tiret bas de <code>_delta</code>, et ajoute le recul juste avant <code>move_and_slide()</code> :</p>
        ${code(`
    velocity += recul
    recul = recul.move_toward(Vector2.ZERO, 600 * delta)
`, 'GDScript', 'scripts/guerrier.gd')}
        ${vois('esquive, frappe pendant qu\'il souffle, recule. Tu viens de gagner ton premier vrai duel.')}`},
      {t: 'Ni trop dur, ni trop mou', h: `${tbl(['Si c\'est...', 'Change'], [['trop dur', 'la préparation : 0,7 au lieu de 0,5'], ['trop facile', 'la préparation : 0,3. Ou la charge : 200 au lieu de 170'], ['ennuyeux', 'la fatigue : 0,6 au lieu de 1,0']])}
        ${fee('Tu viens d\'« équilibrer » un combat. Un bon ennemi, c\'est comme une danse : il annonce son pas, tu esquives, tu réponds.')}
        ${tip('Envie de rire ? Dans <code>_physics_process</code>, si <code>etat == Etat.CHARGE and is_on_wall()</code>, il vient de se cogner. À toi de décider ce qui lui arrive !')}`}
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
      {t: 'Qui est devant ?', h: `<p>Godot dessine les nodes du haut vers le bas de l'arbre. Le dernier passe devant tout le monde. Mais en vrai, c'est ce qui est <b>le plus bas à l'écran</b> qui est le plus près de nous.</p>${fig(`<svg viewBox="0 0 300 110" width="300" style="font-family:Pixelify,sans-serif"><rect width="300" height="110" fill="#fffdf4"/><g transform="translate(20,10)"><rect x="20" y="0" width="30" height="70" fill="#5a3a20"/><rect x="0" y="-5" width="70" height="40" fill="#26a05e"/>${spriteSVG('heros', 32).replace('<svg', '<svg x="22" y="30"')}<text x="35" y="95" text-anchor="middle" font-size="11" fill="#e0344b">❌ héros devant</text></g><g transform="translate(170,10)">${spriteSVG('heros', 32).replace('<svg', '<svg x="22" y="22"')}<rect x="20" y="0" width="30" height="70" fill="#5a3a20"/><rect x="0" y="-5" width="70" height="40" fill="#26a05e"/><text x="35" y="95" text-anchor="middle" font-size="11" fill="#2fa84f">✔ héros derrière</text></g></svg>`, 'Le héros est plus haut que le pied de l\'arbre : il doit passer derrière')}`},
      {t: 'Plante un arbre', h: `${ol(['Dessine un arbre de 32 × 48.', 'Crée <code>arbre.tscn</code> : un <b>StaticBody2D</b>, avec un Sprite2D et un CollisionShape2D sur le <b>tronc</b> seulement.', 'Remonte le Sprite2D jusqu\'à ce que la petite croix soit au pied de l\'arbre.'])}
        ${M.schema('pied_arbre', ['La croix : c\'est là que l\'arbre est « posé ».', 'Seul le tronc bloque. On passe derrière les feuilles.'])}
        ${vois('pose l\'arbre dans une salle et passe derrière. Raté, tu marches sur les feuilles ! Un clic va réparer ça.')}`},
      {t: 'Le clic magique', h: `<p>Clique sur le premier node de ta salle. Dans l'${E('Inspector', 'Inspecteur')}, ouvre ${E('Ordering', 'Ordre')}.</p>
        ${M.schema('ysort', ['Coche ' + E('Y Sort Enabled', 'Tri en Y activé') + '.'])}
        ${vois('passe derrière l\'arbre, puis devant. Il te cache, puis tu le caches. 🌳')}
        ${info('Godot range maintenant les objets selon leur croix : la plus basse à l\'écran passe devant.')}`},
      {t: 'Le sol reste derrière', h: `<p>Le héros a disparu sous l'herbe ? Clique sur <code>Sol</code> et règle ${E('Z Index', 'Indice Z')} sur <b>−1</b>.</p>
        ${M.schema('sol_derriere', ['−1 : toujours derrière les autres.'])}
        ${tip('Un objet passe devant au mauvais moment ? Sa croix n\'est pas à ses pieds. Vérifie le scarabée, le guerrier, le villageois et le coffre. Pour le héros et le slime, c\'est déjà bon.')}`},
      {t: 'La vraie jungle', h: `<p>Remplis ta salle d'arbres, de buissons, de colonnes. Cache un coffre derrière un gros arbre !</p>
        ${fee('Le Gardien de Jade t\'attend au fond du temple. Tu sais combattre, parler, ouvrir des coffres et bâtir un donjon. Courage, {PSEUDO} !')}`},
      {t: 'Point de contrôle : le script du héros', h: `<p>Avec l'épée et les dialogues, l'ordre des questions compte : on discute ? On frappe déjà ? Sinon, quelles touches ? Compare avec ton script :</p>${controle('heros.gd à la fin du monde 3', CK_HEROS_3, 'scripts/heros.gd')}`}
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
