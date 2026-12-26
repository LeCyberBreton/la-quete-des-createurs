/* ===== MONDE 7 : La Citadelle de l'Éclipse (final) ===== */
const W7 = {
  id: 7, nom: "La Citadelle de l'Éclipse", court: 'Citadelle', ico: 'crane', boss: "le Seigneur de l'Éclipse", bossIco: 'crane',
  sous: 'Le boss final, la cinématique, la fin... et ton jeu prêt à partager',
  intro: "Nous y voilà, {PSEUDO}. Les six runes ont ouvert la Citadelle de l'Éclipse. Tout ce que tu as appris va servir ici : dessin, animation, code, interface, magie. Tu vas créer un <b>vrai boss final</b>, une <b>fin</b> digne de ce nom... et faire de « {JEU} » un jeu que tout le monde pourra lancer ! Il me reste juste assez de lumière pour voir ça.",
  histoire: `<p>Qu'est-ce qui commence et ne finit jamais ? Un jeu oublié dans un tiroir. Voilà d'où vient <b>le Seigneur de l'Éclipse</b>. Il a affolé Sire Gélatine, piégé le Sphinx, volé la voix du Gardien de Jade, effacé la mémoire d'OMEGA-7, réveillé le Golem et égaré l'Archimage. Mais le septième trésor, il le garde pour lui : c'est <b>la Fin</b>. Son histoire n'en a pas, alors aucune autre n'en aura.</p><p>Aller jusqu'au bout, c'est la seule chose qu'il ne sait pas faire. Toi, tu as le <b>Pinceau</b>, le <b>Moteur</b> et un jeu qui avance. Et si tu fais une pause, pas de panique : une pause, ce n'est pas un oubli.</p>`,
  apprendre: ['Dessiner un grand boss sur plusieurs calques', 'Une machine à états de boss avec des attaques au hasard', 'Des motifs de tirs en cercle et en spirale', 'Une barre de vie de boss et une deuxième phase', 'Une cinématique avec l\'AnimationPlayer', 'Un écran de fin et des crédits qui défilent', 'Exporter ton jeu en .exe pour Windows'],
  bossIntro: "Le Seigneur de l'Éclipse déploie ses ailes d'ombre. « Une fin ? Personne ne m'en a donné une. Alors personne n'en aura ! » Les six runes s'allument autour de toi : couleurs, musique, mots, souvenirs, lumière, magie. Voici le combat final : il te faut 7 bonnes réponses sur 10.",
  bossWin: "La septième rune s'ouvre, et un rayon de lumière perce l'éclipse ! La grande ombre rapetisse, rapetisse... Il ne reste qu'un minuscule jeu de trois pixels, qui a enfin sa fin. « C'était bien. On recommence ? » Ma lumière est revenue, {PSEUDO}, et les jeux aussi. Tu as rejoint les <b>véritables créateurs de jeux vidéo</b>. Tiens, une île secrète vient d'apparaître sur la carte...",
  duo: {titre: 'La soirée de lancement', html: `<p>Organisez une vraie « soirée de lancement » de « {JEU} » : {PSEUDO} présente son jeu à la famille (comme dans une conférence de jeux vidéo !), puis chacun y joue. Le parent prépare un diplôme et note les meilleurs temps. Pensez à faire des captures d'écran souvenirs !</p>`},
  seances: [
  {id: '7-1', num: 1, titre: 'Dessiner le Seigneur de l\'Éclipse', ico: 'crane', tags: ['dessin', 'anim'],
    resume: 'Un grand sprite de 48 × 48 sur plusieurs calques, et l\'arène',
    fee: "Un boss doit impressionner dès qu'il apparaît ! Il sera beaucoup plus grand que les autres personnages : <b>48 × 48 pixels</b>, soit 9 fois la surface de ton héros. On va travailler avec des calques pour s'y retrouver.",
    objectifs: ['Concevoir un boss original et lisible', 'Dessiner sur plusieurs calques', 'Préparer 3 animations : repos, attaque, vulnérable'],
    etapes: [
      {t: 'Concevoir le boss', h: `<p>Avant de dessiner, réponds à ces questions dans ton <a href="#profil">carnet d'idées</a> :</p>${ul(['Quelle est sa forme générale ? (une silhouette reconnaissable : des ailes, des cornes, une couronne...)', 'Quelle est sa couleur dominante ? (le noir et le violet de l\'éclipse, avec des yeux dorés ?)', 'Comment le joueur voit-il qu\'il est <b>vulnérable</b> ? (il baisse la tête, son armure s\'ouvre, il devient bleu...)'])}${tip('Un bon boss reprend souvent des éléments des mondes précédents. Pourquoi pas une couronne de cristal (Givre), des yeux de robot (Néo-Lumen) et un masque (Jungle) ?')}`},
      {t: 'Les calques du boss', h: `<p>Toile de <b>48 × 48</b>. Crée 4 calques :</p>${tbl(['Calque', 'Contenu'], [['Ailes', 'tout au fond, elles pourront battre séparément'], ['Corps', 'le torse, la tête, les bras'], ['Détails', 'armure, couronne, bijoux'], ['Lumière', 'les yeux et la lueur : couleurs très vives']])}${M.pixelorama({art: 'crane', artSize: 150, layers: ['Ailes', 'Corps', 'Détails', 'Lumière'], frames: 4, size: '48×48', hl: ['timeline'], tags: [['#b07aff', 2], ['#ff5d5d', 2]], notes: ['4 calques et des étiquettes (tags) de couleur pour chaque animation.']})}`},
      {t: 'Les animations', h: `${ul(['<b>repos</b> (4 images) : les ailes montent et descendent, les yeux clignotent', '<b>attaque</b> (3 images) : il lève les bras, une boule d\'ombre se forme', '<b>vulnerable</b> (2 images) : il est essoufflé, à genoux'])}<p>Dessine aussi une <b>boule d'ombre</b> de 8 × 8 (son projectile) et le tileset de l'arène (dalles noires, lignes dorées, piliers brisés). Exporte tout en spritesheets.</p>`}
    ],
    coffre: {t: 'Les boss géants', h: 'Sur les vieilles consoles, certains boss étaient si grands qu\'ils ne pouvaient pas être des sprites : ils étaient dessinés dans le décor lui-même, et c\'est tout le décor qui bougeait autour du joueur ! Une illusion géniale.'},
    bilan: ['Une silhouette forte et un signe clair de vulnérabilité', 'Des calques pour un grand sprite', 'Des étiquettes pour chaque animation']},
  {id: '7-2', num: 2, titre: 'Le cerveau du boss', ico: 'crane', tags: ['code', 'ia'],
    resume: 'Une machine à états avec une boucle de combat et des attaques au hasard',
    fee: "Un boss, c'est comme un chef d'orchestre : il enchaîne ses attaques dans un certain ordre, avec des pauses. Son « cerveau » sera une <b>boucle</b> qui tourne tant qu'il est vivant.",
    objectifs: ['Les états du boss', 'Une boucle de combat avec while et await', 'Choisir une attaque au hasard avec pick_random()'],
    etapes: [
      {t: 'La scène du boss', h: `<p>Scène <code>boss.tscn</code> : CharacterBody2D (${E('Motion Mode', 'Mode de mouvement')} Floating, groupe <code>ennemis</code>, couche 3) + AnimatedSprite2D (Position y = −24 : l\'origine aux pieds, comme tous tes personnages) + CollisionShape2D + ZoneDegats (masque 2) + un Timer <code>Minuteur</code> en ${E('One Shot', 'Une seule fois')}.</p>${fig(`<svg viewBox="0 0 320 130" width="320" style="font-family:Pixelify,sans-serif"><rect width="320" height="130" fill="#fffdf4"/><rect x="10" y="50" width="70" height="30" rx="15" fill="#c9c9d8" stroke="#1d1530" stroke-width="2"/><text x="45" y="69" text-anchor="middle" font-size="11">ATTENTE</text><rect x="120" y="10" width="80" height="26" rx="13" fill="#ff9a3c" stroke="#1d1530" stroke-width="2"/><text x="160" y="27" text-anchor="middle" font-size="10">CERCLE</text><rect x="120" y="52" width="80" height="26" rx="13" fill="#ff9a3c" stroke="#1d1530" stroke-width="2"/><text x="160" y="69" text-anchor="middle" font-size="10">SPIRALE</text><rect x="120" y="94" width="80" height="26" rx="13" fill="#ff9a3c" stroke="#1d1530" stroke-width="2"/><text x="160" y="111" text-anchor="middle" font-size="10">CHARGE</text><rect x="230" y="50" width="84" height="30" rx="15" fill="#62e6ff" stroke="#1d1530" stroke-width="2"/><text x="272" y="69" text-anchor="middle" font-size="10">VULNÉRABLE</text><text x="100" y="47" font-size="14">🎲</text><path d="M80,65 L118,24 M80,65 L118,65 M80,65 L118,107 M200,24 L228,62 M200,65 L228,65 M200,107 L228,70" stroke="#1d1530" stroke-width="1.5"/><path d="M272,82 Q160,135 45,82" fill="none" stroke="#1d1530" stroke-dasharray="4"/></svg>`, 'Le cycle du boss : attendre, attaquer au hasard, être vulnérable, recommencer')}`},
      {t: 'La boucle de combat', h: `${code(`
extends CharacterBody2D

signal vie_change(vie: int, vie_max: int)
signal vaincu

enum Etat { ENTREE, ATTENTE, CERCLE, SPIRALE, CHARGE, VULNERABLE, MORT }
var etat: Etat = Etat.ENTREE
@export var vie_max: int = 30
var vie: int
var phase: int = 1

func _ready() -> void:
    vie = vie_max

func attendre(secondes: float) -> void:
    $Minuteur.start(secondes)
    await $Minuteur.timeout

# Appelée par la cinématique, quand le combat commence
func commencer() -> void:
    while etat != Etat.MORT:
        etat = Etat.ATTENTE
        $AnimatedSprite2D.play("repos")
        await attendre(1.2 if phase == 1 else 0.7)
        if etat == Etat.MORT:
            return
        var attaque: Etat = [Etat.CERCLE, Etat.SPIRALE, Etat.CHARGE].pick_random()
        match attaque:
            Etat.CERCLE:
                await attaque_cercle()
            Etat.SPIRALE:
                await attaque_spirale()
            Etat.CHARGE:
                await attaque_charge()
        if etat == Etat.MORT:
            return
        etat = Etat.VULNERABLE
        $AnimatedSprite2D.play("vulnerable")
        await attendre(2.0)
`, 'GDScript', 'scripts/boss.gd')}${info('<code>while</code> veut dire « tant que » : la boucle recommence tant que la condition est vraie. Attention, une boucle <code>while</code> sans <code>await</code> à l\'intérieur bloquerait tout le jeu ! Ici, les <code>await</code> laissent le jeu respirer.')}`},
      {t: 'Encaisser les coups seulement quand il est vulnérable', h: `${code(`
func subir_coup(degats: int, _depuis: Vector2) -> void:
    if etat != Etat.VULNERABLE:
        Global.texte_flottant("Bloqué !", global_position)
        return
    vie -= degats
    vie_change.emit(vie, vie_max)
    var t := create_tween()
    t.tween_property($AnimatedSprite2D, "modulate", Color(4, 4, 4), 0.05)
    t.tween_property($AnimatedSprite2D, "modulate", Color.WHITE, 0.1)
    if vie <= 0:
        mourir()

func subir_magie(s: Sort, depuis: Vector2) -> void:
    subir_coup(s.degats, depuis)
`, 'GDScript', 'boss.gd')}${tip('C\'est le principe de presque tous les boss : une phase où il attaque (on esquive), puis une ouverture où on peut frapper. Le joueur apprend son « rythme ».')}`}
    ],
    coffre: {t: 'Les patterns de boss', h: 'Les joueurs appellent « pattern » (motif) la suite d\'attaques d\'un boss. Les meilleurs joueurs les apprennent par cœur et peuvent battre certains boss les yeux presque fermés !'},
    bilan: ['while + await pour une boucle de combat', 'pick_random() pour choisir au hasard', 'Le boss n\'encaisse que quand il est vulnérable']},
  {id: '7-3', num: 3, titre: 'Les motifs d\'attaque : cercles et spirales', ico: 'etoile', tags: ['code', 'maths', 'effets'],
    resume: 'Des tirs en cercle, en spirale et une charge, avec des angles',
    fee: "C'est le moment de sortir le compas ! Un cercle de boules d'ombre, une spirale hypnotique... Tous ces motifs se calculent avec des <b>angles</b>. Tu vas voir, les maths deviennent vraiment magiques ici.",
    objectifs: ['Comprendre les angles en radians', 'Tirer en cercle avec une boucle', 'Une spirale et une charge annoncée'],
    etapes: [
      {t: 'Les angles en radians', h: `${fig(`<svg viewBox="-80 -80 160 160" width="200" style="font-family:Pixelify,sans-serif"><rect x="-80" y="-80" width="160" height="160" fill="#fffdf4"/><circle r="60" fill="#fffdf4" stroke="#1d1530" stroke-width="2"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = Math.PI * 2 * i / 8; return `<line x1="0" y1="0" x2="${Math.cos(a) * 60}" y2="${Math.sin(a) * 60}" stroke="#b07aff"/><circle cx="${Math.cos(a) * 60}" cy="${Math.sin(a) * 60}" r="5" fill="#2b1420"/>`; }).join('')}<text x="64" y="4" font-size="9">0</text><text x="-6" y="74" font-size="9">PI/2</text><text x="-78" y="4" font-size="9">PI</text><text x="-12" y="-66" font-size="9">3PI/2</text></svg>`, '8 boules réparties sur un tour complet : TAU (environ 6,28)')}${math('Dans Godot, les angles se mesurent en <b>radians</b>. Un tour complet vaut <code>TAU</code> (≈ 6,28), un demi-tour <code>PI</code> (≈ 3,14). Pour répartir 8 boules, on divise le tour en 8 : chaque boule est à <code>TAU × i ÷ 8</code>. Et attention : comme y descend dans Godot, les angles tournent dans le sens des aiguilles d\'une montre !')}`},
      {t: 'Tirer en cercle', h: `${code(`
const BOULE = preload("res://scenes/boule_ombre.tscn")

func tirer(angle: float, vitesse: float = 90.0) -> void:
    var b := BOULE.instantiate()
    b.position = position + Vector2(0, -20)   # depuis le torse du boss (son origine est à ses pieds)
    b.direction = Vector2.from_angle(angle)   # l'angle devient une flèche
    b.vitesse = vitesse
    get_parent().add_child(b)

func attaque_cercle() -> void:
    etat = Etat.CERCLE
    $AnimatedSprite2D.play("attaque")
    var nombre := 12 if phase == 1 else 18
    for vague in 3:
        var decalage := vague * 0.25      # chaque vague est un peu tournée
        for i in nombre:
            tirer(TAU * i / nombre + decalage)
        await attendre(0.6)
`, 'GDScript', 'boss.gd')}<p>La <code>boule_ombre.tscn</code> est presque le laser du monde 4 (couche 4, masque 1 et 2), avec une variable <code>vitesse</code>.</p>${tip('Le décalage entre les vagues crée des « trous » qui changent de place : le joueur doit bouger pour les trouver. Sans décalage, il suffirait de rester au même endroit !')}`},
      {t: 'La spirale', h: `${code(`
func attaque_spirale() -> void:
    etat = Etat.SPIRALE
    $AnimatedSprite2D.play("attaque")
    var angle := 0.0
    for i in 40:
        tirer(angle, 70.0)
        tirer(angle + PI, 70.0)   # une deuxième branche, à l'opposé
        angle += 0.35             # on tourne un peu à chaque tir
        await attendre(0.07)
`, 'GDScript', 'boss.gd')}${fig(`<svg viewBox="-70 -70 140 140" width="180"><rect x="-70" y="-70" width="140" height="140" fill="#1d0a12"/>${Array.from({length: 30}, (_, i) => { const a = i * .35, r = 6 + i * 2; return `<circle cx="${Math.cos(a) * r}" cy="${Math.sin(a) * r}" r="3" fill="#b07aff"/><circle cx="${Math.cos(a + Math.PI) * r}" cy="${Math.sin(a + Math.PI) * r}" r="3" fill="#ffcf5a"/>`; }).join('')}</svg>`, 'Une double spirale : l\'angle augmente un peu à chaque tir')}`},
      {t: 'La charge annoncée', h: `${code(`
var direction_charge := Vector2.ZERO

func _physics_process(_delta: float) -> void:
    velocity = direction_charge * 200 if etat == Etat.CHARGE else Vector2.ZERO
    move_and_slide()

func attaque_charge() -> void:
    var joueur := get_tree().get_first_node_in_group("joueur") as Node2D
    if joueur == null:
        return
    # Le télégraphe : il clignote en rouge avant de foncer
    var t := create_tween().set_loops(3)
    t.tween_property($AnimatedSprite2D, "modulate", Color(3, 0.4, 0.4), 0.1)
    t.tween_property($AnimatedSprite2D, "modulate", Color.WHITE, 0.1)
    await attendre(0.7)
    direction_charge = global_position.direction_to(joueur.global_position)
    etat = Etat.CHARGE
    await attendre(0.6)
    direction_charge = Vector2.ZERO
    get_tree().call_group("camera", "secouer", 4.0)
`, 'GDScript', 'boss.gd')}`}
    ],
    defi: {t: 'Le tir visé en éventail', h: '<p>Crée une 4e attaque : 5 boules en éventail qui visent le joueur, répétée 3 fois.</p>', indice: 'Calcule l\'angle vers le joueur avec <code>global_position.angle_to_point(joueur.global_position)</code>, puis tire à angle − 0,4, − 0,2, 0, + 0,2, + 0,4. N\'oublie pas d\'ajouter l\'attaque à la liste du <code>pick_random()</code> et au <code>match</code>.', solution: code(`
func attaque_eventail() -> void:
    var joueur := get_tree().get_first_node_in_group("joueur") as Node2D
    for vague in 3:
        var vise := global_position.angle_to_point(joueur.global_position)
        for k in range(-2, 3):          # k = -2, -1, 0, 1, 2
            tirer(vise + k * 0.2, 110.0)
        await attendre(0.5)`) + '<p><code>range(-2, 3)</code> compte de −2 jusqu\'à 2 (le 3 est exclu). Ajouter Etat.EVENTAIL à l\'enum.</p>'},
    coffre: {t: 'Les maths des artistes', h: 'Les motifs de tirs de certains jeux sont si beaux qu\'on dirait des fleurs ou des mandalas. Leurs créateurs utilisent exactement tes outils : des boucles, des angles, et un peu de cosinus et de sinus (cachés dans <code>Vector2.from_angle()</code>).'},
    bilan: ['Les angles en radians : TAU = un tour', 'Vector2.from_angle() transforme un angle en direction', 'Cercle = angles répartis, spirale = angle qui augmente']},
  {id: '7-4', num: 4, titre: 'Barre de vie et deuxième phase', ico: 'coeur', tags: ['ui', 'code', 'effets'],
    resume: 'Une grande barre de vie et un boss qui se met en colère à mi-vie',
    fee: "Le joueur doit voir qu'il progresse ! Une grande barre de vie en bas de l'écran, et quand elle arrive à la moitié... le boss se met en <b>colère</b> : il devient plus rapide et plus dangereux.",
    objectifs: ['Une barre de vie stylée (ProgressBar + StyleBox)', 'La connecter au signal du boss', 'Déclencher une deuxième phase'],
    etapes: [
      {t: 'La barre de vie', h: `${ol(['Dans la scène de l\'arène, ajoute un CanvasLayer <code>InterfaceBoss</code> avec un Label (le nom du boss) et une <b>ProgressBar</b> <code>BarreBoss</code> en bas de l\'écran (260 × 8 pixels), ' + E('Show Percentage', 'Afficher le pourcentage') + ' décoché.', E('Theme Overrides', 'Surcharges du thème') + ' → ' + E('Styles', 'Styles') + ' → ' + E('Fill', 'Remplissage') + ' : <b>StyleBoxFlat</b>, rouge vif, et ' + E('Background', 'Fond') + ' : StyleBoxFlat noir avec une bordure dorée de 1 pixel.', 'Cache l\'interface au départ (' + E('Visible', 'Visible') + ' décoché).'])}${code(`
func _ready() -> void:
    $Boss.vie_change.connect(_on_boss_vie_change)

func _on_boss_vie_change(vie: int, vie_max: int) -> void:
    var barre: ProgressBar = $InterfaceBoss/BarreBoss
    barre.max_value = vie_max
    create_tween().tween_property(barre, "value", vie, 0.3)   # elle descend en douceur
`, 'GDScript', 'scripts/arene.gd')}`},
      {t: 'La deuxième phase', h: `<p>Dans <code>subir_coup</code> du boss, après <code>vie -= degats</code> :</p>${code(`
    if phase == 1 and vie <= vie_max / 2:
        passer_phase_2()

func passer_phase_2() -> void:
    phase = 2
    get_tree().call_group("camera", "secouer", 6.0)
    Global.arret_sur_image(0.2)
    $SonRugissement.play()
    $AnimatedSprite2D.self_modulate = Color(1.3, 0.8, 1.3)   # une aura violette
    $Aura.emitting = true                                    # des particules sombres
`, 'GDScript', 'boss.gd')}${info('<code>vie_max / 2</code> avec deux nombres entiers donne une <b>division entière</b> : 30 / 2 = 15, mais 31 / 2 = 15 aussi (on oublie le reste). Godot affiche un petit avertissement jaune pour te le rappeler : c\'est normal ici.')}<p>Grâce à <code>phase</code>, les attaques sont déjà plus fortes : plus de boules dans le cercle, et des pauses plus courtes !</p>`},
      {t: 'La mort du boss', h: `${code(`
func mourir() -> void:
    etat = Etat.MORT
    $ZoneDegats.set_deferred("monitoring", false)
    # Le héros a gagné : les dernières boules d'ombre le traversent
    get_tree().set_group("joueur", "collision_layer", 0)
    Global.arret_sur_image(0.3)
    for i in 8:                        # 8 petites explosions
        var e := ECLATS.instantiate()
        e.position = position + Vector2(randf_range(-20, 20), randf_range(-20, 20))
        get_parent().add_child(e)
        get_tree().call_group("camera", "secouer", 3.0)
        await get_tree().create_timer(0.15).timeout
    var t := create_tween()
    t.tween_property(self, "modulate:a", 0.0, 1.0)
    await t.finished
    vaincu.emit()
    queue_free()
`, 'GDScript', 'boss.gd')}<p>(Avec <code>const ECLATS = preload("res://scenes/eclats.tscn")</code> en haut du script.)</p>`}
    ],
    coffre: {t: 'La barre qui ment', h: 'Dans certains jeux, la barre de vie du boss descend un peu plus vite au début, pour encourager le joueur, et un peu plus lentement à la fin pour faire durer le suspense. Petite tricherie de game designer !'},
    bilan: ['ProgressBar + StyleBoxFlat pour une barre stylée', 'Un signal vie_change(vie, vie_max)', 'Une phase 2 qui change le comportement']},
  {id: '7-5', num: 5, titre: 'La cinématique d\'entrée', ico: 'parchemin', tags: ['anim', 'scene'],
    resume: 'La porte qui se ferme, la caméra qui montre le boss, et ses premiers mots',
    fee: "Lumières éteintes, musique qui monte, caméra qui glisse vers le trône... Le boss se lève ! Une <b>cinématique</b>, c'est un petit film dans ton jeu. L'AnimationPlayer peut animer la caméra, les couleurs, et même <b>appeler des fonctions</b>.",
    objectifs: ['Une zone qui déclenche la cinématique une seule fois', 'Animer une caméra de cinéma', 'Appeler une fonction depuis l\'AnimationPlayer'],
    etapes: [
      {t: 'Le déclencheur et la porte', h: `<p>Dans l'arène : un Area2D <code>Declencheur</code> juste après l'entrée (${E('Collision Mask', 'Masque')} = 2, pour sentir le héros), une porte (StaticBody2D) <code>PorteArene</code> cachée et désactivée au départ, une <b>Camera2D</b> <code>CameraCine</code> (${E('Enabled', 'Activé')} décoché), et un <b>AnimationPlayer</b>.</p>${code(`
var deja_vu: bool = false

func _on_declencheur_body_entered(body: Node2D) -> void:
    if body.is_in_group("joueur") and not deja_vu:
        deja_vu = true
        Global.en_dialogue = true          # le héros ne bouge plus
        $PorteArene.show()
        $PorteArene/CollisionShape2D.set_deferred("disabled", false)
        $CameraCine.global_position = $Heros/Camera2D.get_screen_center_position()
        $CameraCine.enabled = true          # une caméra doit être activée pour devenir la caméra courante
        $CameraCine.make_current()
        $AnimationPlayer.play("entree_boss")
`, 'GDScript', 'arene.gd')}`},
      {t: 'Animer la caméra', h: `${ol(['Crée l\'animation <code>entree_boss</code> de 4 secondes.', 'À 0 s : clé 🔑 sur ' + E('Position', 'Position') + ' de <code>CameraCine</code> (devant la porte).', 'À 2,5 s : déplace <code>CameraCine</code> devant le trône du boss, clé 🔑.', 'À 2,5 s : clé sur ' + E('Modulate', 'Teinte') + ' du boss (alpha 0), et à 3,5 s : alpha 255. Il apparaît !', 'Clique sur une image clé de la caméra et règle l\'' + E('Easing', 'Adoucissement') + ' pour un mouvement doux.'])}`},
      {t: 'Appeler une fonction : la piste de méthode', h: `${ol(['Dans le panneau ' + E('Animation', 'Animation') + ', clique sur le bouton <b>+</b> (' + E('Add Track', 'Ajouter une piste') + ') → ' + E('Call Method Track', 'Piste d\'appel de méthode') + ' → choisis le node racine de l\'arène.', 'À 4 s, clic droit sur la piste → ' + E('Insert Key...', 'Insérer une clé...') + ' → choisis la fonction <code>lancer_combat</code>.'])}${code(`
func lancer_combat() -> void:
    Dialogue.lancer([
        "Ainsi... tu as traversé tous mes mondes.",
        "Mais ici, c'est MOI qui écris l'histoire !",
    ])
    await Dialogue.fini
    $Heros/Camera2D.make_current()
    $InterfaceBoss.show()
    $Musique.stream = preload("res://sons/boss.ogg")
    $Musique.play()
    $Boss.commencer()
`, 'GDScript', 'arene.gd')}${info('<code>await Dialogue.fini</code> attend que le joueur ait lu tout le dialogue. Souviens-toi : on avait créé ce signal <code>fini</code> au monde 3. Il sert enfin !')}${tip('Ajoute une option pour passer la cinématique (touche Échap) : les joueurs qui recommencent le combat te remercieront.')}`}
    ],
    coffre: {t: 'Les cinématiques « en jeu »', h: 'Avant, les cinématiques étaient souvent des vidéos préenregistrées. Aujourd\'hui, la plupart sont jouées directement avec le moteur du jeu, comme la tienne. Avantage : le héros porte son équipement actuel dans la cinématique !'},
    bilan: ['make_current() pour changer de caméra', 'L\'AnimationPlayer anime la caméra comme au cinéma', 'Call Method Track pour appeler du code au bon moment']},
  {id: '7-6', num: 6, titre: 'La fin et les crédits', ico: 'etoile', tags: ['ui', 'anim'],
    resume: 'Un écran de victoire et des crédits qui défilent avec ton nom',
    fee: "Le boss de ton jeu peut être vaincu. Et après ? L'Éclipse a volé la Fin de toutes les histoires, alors on va en fabriquer une : une petite scène de victoire, puis les <b>crédits</b> qui défilent, avec ton nom tout en haut. Quand on crée, on signe !",
    objectifs: ['Passer à la scène de fin quand le boss est vaincu', 'Des crédits qui défilent avec un tween', 'Remercier les créateurs des outils et des musiques'],
    etapes: [
      {t: 'Vers la fin', h: `${code(`
func _ready() -> void:
    $Boss.vie_change.connect(_on_boss_vie_change)
    $Boss.vaincu.connect(_on_boss_vaincu)

func _on_boss_vaincu() -> void:
    Global.partie_terminee = true
    Global.sauvegarder()
    await get_tree().create_timer(1.5).timeout
    Transition.changer_scene("res://scenes/fin.tscn")
`, 'GDScript', 'arene.gd')}<p>(Ajoute <code>var partie_terminee: bool = false</code> dans Global, et à la sauvegarde !)</p>`},
      {t: 'La scène des crédits', h: `<p>Scène <code>fin.tscn</code> : Control noir, avec un <b>VBoxContainer</b> <code>Credits</code> plein de Labels centrés, placé <b>sous</b> l'écran (position y = 200).</p>${tbl(['Exemple de crédits'], [['<b>{JEU}</b>'], ['Un jeu créé par {PSEUDO}'], ['Dessins et animations : {PSEUDO}'], ['Programmation : {PSEUDO}'], ['Musiques : (tes musiques BeepBox, ou les auteurs trouvés sur OpenGameArt)'], ['Testeurs : (ta famille !)'], ['Fait avec Godot Engine et Pixelorama, deux logiciels libres'], ['Merci d\'avoir joué !']])}${code(`
extends Control

func _ready() -> void:
    var credits: VBoxContainer = $Credits
    await get_tree().process_frame                 # on attend que le conteneur ait calculé sa taille
    var arrivee := -credits.size.y - 20.0          # tout en haut, hors de l'écran
    var t := create_tween()
    t.tween_property(credits, "position:y", arrivee, 25.0)   # 25 secondes de défilement
    await t.finished
    Engine.time_scale = 1.0                        # on remet le temps normal avant de partir
    Transition.changer_scene("res://scenes/titre.tscn")

func _unhandled_input(event: InputEvent) -> void:
    if event.is_action_pressed("interagir"):
        Engine.time_scale = 4.0        # on accélère en gardant le bouton
    elif event.is_action_released("interagir"):
        Engine.time_scale = 1.0
`, 'GDScript', 'scripts/fin.gd')}${warn('As-tu vu la ligne <code>Engine.time_scale = 1.0</code> juste avant <code>Transition.changer_scene</code> ? Sans elle, si le joueur garde le bouton enfoncé jusqu\'à la fin, tout le jeu resterait accéléré 4 fois !')}${info('Pourquoi <code>await get_tree().process_frame</code> ? Au tout début, le VBoxContainer n\'a pas encore rangé ses Labels : sa taille vaut encore 0. On attend une image, et il a fini de se ranger.')}`},
      {t: 'Un écran titre qui change', h: `<p>Petite récompense : si <code>Global.partie_terminee</code> est vrai, l'écran titre affiche une étoile dorée ⭐ et un ciel de jour au lieu de l'éclipse. Le joueur sait qu'il a fini le jeu !</p>${fee('Il ne reste qu\'une étape, {PSEUDO} : faire de ton projet un vrai programme que tout le monde peut lancer, même sans Godot !')}`}
    ],
    coffre: {t: 'Les crédits géants', h: 'Les crédits de certains grands jeux durent plus de 20 minutes et contiennent des milliers de noms ! Ton jeu à toi a été créé par une seule personne... avec l\'aide de milliers de bénévoles qui ont créé Godot et Pixelorama.'},
    bilan: ['Un signal vaincu pour déclencher la fin', 'Un tween sur position:y pour faire défiler', 'Créditer tous ceux qui ont contribué']},
  {id: '7-7', num: 7, titre: 'Exporter et partager ton jeu', ico: 'coffre', tags: ['export'],
    resume: 'Créer un .exe pour Windows et le faire tester à ta famille',
    fee: "Le grand jour ! Jusqu'ici, ton jeu ne pouvait tourner que dans Godot. Maintenant, tu vas créer un <b>vrai programme</b> : un fichier .exe qu'on peut copier sur une clé USB et lancer sur n'importe quel PC Windows. Ton jeu va voyager !",
    objectifs: ['Installer les modèles d\'export', 'Créer un préréglage Windows', 'Exporter, tester et partager'],
    besoin: 'une connexion Internet (les modèles d\'export pèsent environ 1 Go) et l\'aide d\'un adulte.',
    etapes: [
      {t: 'Installer les modèles d\'export', h: `${ol(['Menu ' + E('Editor', 'Éditeur') + ' → ' + E('Manage Export Templates...', 'Gérer les modèles d\'export...') + '.', 'Si Godot écrit « Offline mode », clique sur ' + E('Go Online', 'Se connecter') + ' juste à côté.', 'Dans la liste, sous <b>Windows</b>, coche <b>Windows x86_64</b>, puis clique sur ' + E('Install Selected Templates', 'Installer les modèles choisis') + '. Godot prend les modèles qui vont exactement avec ta version (4.8).', 'Attends la fin du téléchargement (ça peut prendre quelques minutes).'])}${info('Les ' + E('export templates', 'modèles d\'export') + ' sont des versions spéciales de Godot qui savent faire tourner un jeu sans l\'éditeur. Il en faut un pour chaque système : Windows, Linux, Android, Web...')}`},
      {t: 'Le préréglage Windows', h: `${ol(['Menu ' + E('Project', 'Projet') + ' → ' + E('Export...', 'Exporter...') + '.', 'Clique sur ' + E('Add...', 'Ajouter...') + ' → <b>Windows Desktop</b>.', 'Dans les options, coche ' + E('Embed PCK', 'Intégrer le PCK') + ' : tout le jeu sera dans un seul fichier .exe.', 'Tu peux remplir ' + E('Application', 'Application') + ' → ' + E('Product Name', 'Nom du produit') + ' avec le nom de ton jeu.'])}${M.dialog({title: 'Export', rows: [['#list', ['<b>Windows Desktop (Runnable)</b>'], 0], ['#tabs', ['Options', 'Resources', 'Features', 'Encryption', 'Scripts'], 0], ['Binary Format → Embed PCK', '☑ On', true], ['Application → Product Name', '{JEU}'], ['Export Path', 'C:/.../MesJeux/Export/{JEU}.exe']], buttons: ['Export PCK/ZIP...', 'Export Project...', 'Close'], hlBtn: 1, notes: []})}`},
      {t: 'Exporter !', h: `${ol(['Crée un dossier <code>MesJeux\\Export</code>.', 'Clique sur ' + E('Export Project...', 'Exporter le projet...') + ', choisis ce dossier, nomme le fichier (sans accents).', 'Décoche ' + E('Export With Debug', 'Exporter avec débogage') + ' pour la version finale, puis ' + E('Save', 'Enregistrer') + '.', 'Va dans le dossier et double-clique sur ton .exe. 🎉 Ton jeu se lance, sans Godot !'])}${warn('Sur un autre PC, Windows peut afficher « Windows a protégé votre ordinateur », comme pour Pixelorama au tout début : c\'est parce que ton jeu n\'a pas de signature numérique payante. On clique sur <b>Informations complémentaires</b> → <b>Exécuter quand même</b>.')}`},
      {t: 'Partager et recueillir des avis', h: `${ul(['Copie ton .exe sur une clé USB et fais jouer ta famille et tes amis.', 'Observe-les jouer <b>sans les aider</b> et note où ils bloquent.', 'Demande-leur : qu\'as-tu préféré ? Qu\'est-ce qui était trop dur ? Une idée pour la suite ?', 'Avec un adulte, tu peux aussi publier ton jeu sur un site comme <b>itch.io</b> (en mode privé ou public). Le rendu Compatibility permet même un export <b>Web</b> pour y jouer dans le navigateur !'])}${fee('Félicitations, {PSEUDO} ! Tu as dessiné, animé, programmé et terminé un jeu vidéo complet. Peu de gens peuvent en dire autant, et surtout pas le Seigneur de l\'Éclipse. Il t\'attend pour le combat final... et ensuite, une île secrète !')}`}
    ],
    coffre: {t: 'Les jeux faits par une seule personne', h: 'Certains jeux très célèbres ont été créés par une seule personne ou une toute petite équipe : jeux de ferme, jeux d\'exploration, jeux de plateforme... Beaucoup de ces créateurs ont commencé exactement comme toi, avec des petits projets pour le plaisir.'},
    bilan: ['Les export templates permettent de créer un .exe', 'Embed PCK = un seul fichier', 'Faire tester sans aider, et écouter les avis']}
  ],
  quiz: [
    {q: 'Que se passe-t-il avec une boucle while sans aucun await à l\'intérieur ?', c: ['Rien de spécial', 'Elle peut bloquer tout le jeu', 'Elle s\'arrête toute seule après 1 seconde', 'Elle accélère le jeu'], ok: 1, e: 'Le jeu ne peut plus rien faire d\'autre tant que la boucle tourne !'},
    {q: 'Que fait [a, b, c].pick_random() ?', c: ['Il trie la liste', 'Il choisit un élément au hasard', 'Il supprime un élément', 'Il mélange la liste pour toujours'], ok: 1, e: 'Parfait pour choisir la prochaine attaque du boss.'},
    {q: 'Combien vaut TAU (un tour complet) en radians ?', c: ['360', 'Environ 6,28', '1', 'Environ 3,14'], ok: 1, e: 'TAU = 2 × PI ≈ 6,28. PI est un demi-tour.'},
    {q: 'Pour tirer 10 boules en cercle, l\'angle de la boule n° i est...', c: ['i × 10', 'TAU × i / 10', 'i / TAU', 'PI × 10'], ok: 1, e: 'On divise le tour complet en 10 parts égales.'},
    {q: 'Que fait Vector2.from_angle(angle) ?', c: ['Il donne la distance', 'Il transforme un angle en flèche de direction', 'Il tourne le sprite', 'Il calcule un angle'], ok: 1, e: 'Un angle devient un vecteur de longueur 1 qui pointe dans cette direction.'},
    {q: 'À quoi sert une « Call Method Track » dans l\'AnimationPlayer ?', c: ['À jouer un son', 'À appeler une fonction à un moment précis de l\'animation', 'À changer de scène', 'À dessiner'], ok: 1, e: 'Idéal pour lancer le dialogue ou le combat pile au bon moment de la cinématique.'},
    {q: 'Que fait make_current() sur une Camera2D ?', c: ['Il supprime la caméra', 'Il en fait la caméra active', 'Il la fait trembler', 'Il la zoome'], ok: 1, e: 'On peut passer de la caméra du héros à une caméra de cinéma, et revenir.'},
    {q: 'Quelle est 31 / 2 en division entière ?', c: ['15,5', '15', '16', '31'], ok: 1, e: 'Entre deux nombres entiers, la division oublie le reste.'},
    {q: 'Que faut-il installer pour exporter son jeu en .exe ?', c: ['Un autre logiciel de dessin', 'Les modèles d\'export (export templates)', 'Rien du tout', 'Une manette'], ok: 1, e: 'Editor → Manage Export Templates, puis Install Selected Templates.'},
    {q: 'Que fait l\'option Embed PCK ?', c: ['Elle met tout le jeu dans un seul fichier .exe', 'Elle compresse les images', 'Elle ajoute une manette', 'Elle protège par un mot de passe'], ok: 0, e: 'Sans elle, il faut distribuer le .exe ET un fichier .pck à côté.'}
  ]
};
