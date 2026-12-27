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
      {t: 'Imagine le grand méchant', h: `<p>Trois questions, avant de dessiner. Note tes réponses dans ton <a href="#profil">carnet d'idées</a>.</p>
        ${ul(['Quelle <b>forme</b> ? Des ailes, des cornes, une couronne...', 'Quelles <b>couleurs</b> ? Du noir et du violet, avec des yeux dorés ?', 'Comment voit-on qu\'il est <b>fatigué</b> ? Il baisse la tête, il devient bleu...'])}
        ${tip('Vole des idées à tes propres mondes : une couronne de cristal, des yeux de robot, un masque de la jungle.')}`},
      {t: 'Neuf fois plus grand', h: `<p>Ton boss fait <b>48 × 48</b>. Pour ne pas t'y perdre, dessine-le par morceaux, un calque à la fois :</p>
        ${M.schema('px_boss', ['Les ailes, tout au fond.', 'Le corps.', 'Les détails : couronne, armure, bijoux.', 'La lumière : les yeux et ce qui brille.'])}
        ${vois('un monstre qui fait presque peur. Mets-le à côté de ton héros pour comparer !')}`},
      {t: 'Trois humeurs', h: `${M.schema('px_humeurs', ['<b>repos</b> (4 images) : sa cape bouge doucement.', '<b>attaque</b> (3 images) : il lève les bras.', '<b>vulnerable</b> (2 images) : il est à genoux, épuisé.'])}
        <p>Fais une étiquette par humeur, comme pour ton héros. Puis exporte <code>boss.png</code>.</p>
        ${vois('on devine son humeur sans rien lire. C\'est ça qui aidera le joueur à le battre.')}`},
      {t: 'Une boule d\'ombre et une arène', h: `${ul(['Une <b>boule d\'ombre</b> de 8 × 8, bien visible : <code>boule_ombre.png</code>.', 'Trois tuiles pour l\'arène : une dalle noire, une dalle à ligne dorée, un pilier brisé.', 'Une salle toute simple avec ces tuiles : <code>arene.tscn</code>. Laisse beaucoup de place pour courir !'])}
        ${vois('ton héros se promène dans une arène vide. Trop vide...')}`}
    ],
    coffre: {t: 'Les boss géants', h: 'Sur les vieilles consoles, certains boss étaient si grands qu\'ils ne pouvaient pas être des sprites : ils étaient dessinés dans le décor lui-même, et c\'est tout le décor qui bougeait autour du joueur ! Une illusion géniale.'},
    bilan: ['Une silhouette forte et un signe clair de vulnérabilité', 'Des calques pour un grand sprite', 'Des étiquettes pour chaque animation']},
  {id: '7-2', num: 2, titre: 'Le cerveau du boss', ico: 'crane', tags: ['code', 'ia'],
    resume: 'Une machine à états, une boucle de combat et un point faible',
    fee: "Un boss, c'est comme un chef d'orchestre : il enchaîne ses attaques dans un certain ordre, avec des pauses. Son « cerveau » sera une <b>boucle</b> qui tourne tant qu'il est vivant.",
    objectifs: ['Les états du boss', 'Une boucle de combat avec while et await', 'Un boss qu\'on ne peut toucher qu\'au bon moment'],
    etapes: [
      {t: 'Il arrive', h: `<p>Crée <code>boss.tscn</code>. Tu connais déjà toutes les pièces :</p>
        ${M.schema('boss_arbre', ['Dans le groupe <code>ennemis</code>, étage 3, et ' + E('Motion Mode', 'Mode de mouvement') + ' = Floating.', 'Tes trois animations. Position y = −24 : ses pieds sont au point zéro.', 'Elle sent le héros (étage 2). Connecte <code>body_entered</code>.', 'Un Timer, avec ' + E('One Shot', 'Une seule fois') + ' coché.'])}
        <p>Pose-le au milieu de l'arène.</p>
        ${vois('il est là, immobile. Il attend son cerveau.')}`},
      {t: 'Une ronde sans fin', h: `${fig(`<svg viewBox="0 0 320 130" width="320" style="font-family:Pixelify,sans-serif"><rect width="320" height="130" fill="#fffdf4"/><rect x="10" y="50" width="70" height="30" rx="15" fill="#c9c9d8" stroke="#1d1530" stroke-width="2"/><text x="45" y="69" text-anchor="middle" font-size="11">ATTENTE</text><rect x="120" y="10" width="80" height="26" rx="13" fill="#ff9a3c" stroke="#1d1530" stroke-width="2"/><text x="160" y="27" text-anchor="middle" font-size="10">CERCLE</text><rect x="120" y="52" width="80" height="26" rx="13" fill="#ff9a3c" stroke="#1d1530" stroke-width="2"/><text x="160" y="69" text-anchor="middle" font-size="10">SPIRALE</text><rect x="120" y="94" width="80" height="26" rx="13" fill="#ff9a3c" stroke="#1d1530" stroke-width="2"/><text x="160" y="111" text-anchor="middle" font-size="10">CHARGE</text><rect x="230" y="50" width="84" height="30" rx="15" fill="#62e6ff" stroke="#1d1530" stroke-width="2"/><text x="272" y="69" text-anchor="middle" font-size="10">VULNÉRABLE</text><text x="100" y="47" font-size="14">🎲</text><path d="M80,65 L118,24 M80,65 L118,65 M80,65 L118,107 M200,24 L228,62 M200,65 L228,65 M200,107 L228,70" stroke="#1d1530" stroke-width="1.5"/><path d="M272,82 Q160,135 45,82" fill="none" stroke="#1d1530" stroke-dasharray="4"/></svg>`, 'Il attend, il attaque, il se fatigue... et il recommence')}
        <p>D'abord, ce que le boss sait de lui-même :</p>
        ${code(`
extends CharacterBody2D

signal vie_change(vie: int, vie_max: int)
signal vaincu

enum Etat { ENTREE, ATTENTE, CERCLE, SPIRALE, CHARGE, VULNERABLE, MORT }
var etat: Etat = Etat.ENTREE
@export var vie_max: int = 30
var vie: int
var phase: int = 1
`, 'GDScript', 'scripts/boss.gd')}`},
      {t: 'Son cerveau s\'allume', h: `<p><code>while</code> veut dire « tant que » : tant qu'il n'est pas mort, il recommence.</p>
        ${code(`
func _ready() -> void:
    vie = vie_max
    commencer()          # pour essayer

func attendre(secondes: float) -> void:
    $Minuteur.start(secondes)
    await $Minuteur.timeout

func commencer() -> void:
    while etat != Etat.MORT:
        etat = Etat.ATTENTE
        $AnimatedSprite2D.play("repos")
        await attendre(1.2)
        etat = Etat.VULNERABLE
        $AnimatedSprite2D.play("vulnerable")
        await attendre(2.0)
`, 'GDScript', 'scripts/boss.gd')}
        ${vois('il respire... puis il s\'écroule... puis il respire. Ton boss vit !')}
        ${warn('Une boucle <code>while</code> sans <code>await</code> dedans fige tout le jeu. Ici, chaque pause laisse le jeu respirer.')}`},
      {t: 'Touche-le au bon moment', h: `<p>Son armure le protège, sauf quand il est épuisé :</p>
        ${code(`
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

func mourir() -> void:
    etat = Etat.MORT
    vaincu.emit()
    queue_free()
`, 'GDScript', 'scripts/boss.gd')}
        ${vois('trop tôt : « Bloqué ! ». Au bon moment : il devient tout blanc. Voilà le secret de presque tous les boss.')}`},
      {t: 'Lui aussi, il fait mal', h: `${code(`
func subir_magie(s: Sort, depuis: Vector2) -> void:
    subir_coup(s.degats, depuis)

func _on_zone_degats_body_entered(body: Node2D) -> void:
    if body.has_method("prendre_degats"):
        body.prendre_degats(1, global_position)
`, 'GDScript', 'scripts/boss.gd')}
        ${vois('tes boules de feu marchent aussi. Et si tu le touches, aïe !')}
        ${tip('30 points de vie, c\'est long pour essayer. Mets ' + E('Vie Max', 'Vie Max') + ' sur 5 dans l\'' + E('Inspector', 'Inspecteur') + ', et remonte-le plus tard.')}`}
    ],
    coffre: {t: 'Les patterns de boss', h: 'Les joueurs appellent « pattern » (motif) la suite d\'attaques d\'un boss. Les meilleurs joueurs les apprennent par cœur et peuvent battre certains boss les yeux presque fermés !'},
    bilan: ['while + await pour une boucle de combat', 'Le boss n\'encaisse que quand il est vulnérable']},
  {id: '7-3', num: 3, titre: 'Les motifs d\'attaque : cercles et spirales', ico: 'etoile', tags: ['code', 'maths', 'effets'],
    resume: 'Des tirs en cercle, en spirale et une charge, avec des angles',
    fee: "C'est le moment de sortir le compas ! Un cercle de boules d'ombre, une spirale hypnotique... Tous ces motifs se calculent avec des <b>angles</b>. Tu vas voir, les maths deviennent vraiment magiques ici.",
    objectifs: ['Comprendre les angles en radians', 'Tirer en cercle avec une boucle', 'Une spirale, une charge, et une attaque tirée au hasard'],
    etapes: [
      {t: 'Une pizza de boules', h: `${fig(`<svg viewBox="-80 -80 160 160" width="200" style="font-family:Pixelify,sans-serif"><rect x="-80" y="-80" width="160" height="160" fill="#fffdf4"/><circle r="60" fill="#fffdf4" stroke="#1d1530" stroke-width="2"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = Math.PI * 2 * i / 8; return `<line x1="0" y1="0" x2="${Math.cos(a) * 60}" y2="${Math.sin(a) * 60}" stroke="#b07aff"/><circle cx="${Math.cos(a) * 60}" cy="${Math.sin(a) * 60}" r="5" fill="#2b1420"/>`; }).join('')}<text x="64" y="4" font-size="9">0</text><text x="-6" y="74" font-size="9">PI/2</text><text x="-78" y="4" font-size="9">PI</text><text x="-12" y="-66" font-size="9">3PI/2</text></svg>`, '8 boules, comme 8 parts de pizza')}
        <p>Pour tirer partout à la fois, on coupe le tour en parts égales.</p>
        ${math('Godot mesure les angles en <b>radians</b>. Un tour complet s\'appelle <code>TAU</code> (environ 6,28), un demi-tour <code>PI</code>. La boule numéro <code>i</code> sur 8 part donc à <code>TAU × i ÷ 8</code>.')}`},
      {t: 'La boule d\'ombre', h: `<p>C'est le laser du monde 4 avec un autre dessin ! Duplique <code>laser.tscn</code> en <code>boule_ombre.tscn</code>, change l'image, et garde le même script.</p><p>Le boss sait maintenant tirer dans n'importe quelle direction :</p>
        ${code(`
const BOULE = preload("res://scenes/boule_ombre.tscn")

func tirer(angle: float, vitesse: float = 90.0) -> void:
    var b := BOULE.instantiate()
    b.position = position + Vector2(0, -20)   # depuis son torse
    b.direction = Vector2.from_angle(angle)   # l'angle devient une flèche
    b.vitesse = vitesse
    get_parent().add_child(b)
`, 'GDScript', 'scripts/boss.gd')}`},
      {t: 'Le cercle', h: `${code(`
func attaque_cercle() -> void:
    etat = Etat.CERCLE
    $AnimatedSprite2D.play("attaque")
    var nombre := 12 if phase == 1 else 18
    for vague in 3:
        var decalage := vague * 0.25      # chaque vague est un peu tournée
        for i in nombre:
            tirer(TAU * i / nombre + decalage)
        await attendre(0.6)
`, 'GDScript', 'scripts/boss.gd')}
        <p>Dans <code>commencer</code>, juste avant <code>etat = Etat.VULNERABLE</code>, ajoute :</p>
        ${code(`
        await attaque_cercle()
`, 'GDScript', 'scripts/boss.gd')}
        ${vois('trois vagues de boules s\'ouvrent comme des fleurs. Cours entre elles !')}
        ${tip('Mets <code>decalage</code> à 0 : les trous restent au même endroit, et c\'est trop facile. Voilà pourquoi il tourne.')}`},
      {t: 'La spirale', h: `${fig(`<svg viewBox="-70 -70 140 140" width="180"><rect x="-70" y="-70" width="140" height="140" fill="#1d0a12"/>${Array.from({length: 30}, (_, i) => { const a = i * .35, r = 6 + i * 2; return `<circle cx="${Math.cos(a) * r}" cy="${Math.sin(a) * r}" r="3" fill="#b07aff"/><circle cx="${Math.cos(a + Math.PI) * r}" cy="${Math.sin(a + Math.PI) * r}" r="3" fill="#ffcf5a"/>`; }).join('')}</svg>`, 'Deux branches qui tournent : l\'angle grandit à chaque tir')}
        ${code(`
func attaque_spirale() -> void:
    etat = Etat.SPIRALE
    $AnimatedSprite2D.play("attaque")
    var angle := 0.0
    for i in 40:
        tirer(angle, 70.0)
        tirer(angle + PI, 70.0)   # l'autre branche, en face
        angle += 0.35             # on tourne un peu
        await attendre(0.07)
`, 'GDScript', 'scripts/boss.gd')}
        <p>Pour la voir, remplace <code>attaque_cercle()</code> par <code>attaque_spirale()</code> dans <code>commencer</code>.</p>
        ${vois('un tourbillon hypnotique. Tourne avec lui !')}`},
      {t: 'La charge', h: `${M.schema('jeu_charge', ['Il clignote en rouge : attention...', '... il fonce là où tu étais. Tu t\'es poussé à temps !'])}
        ${code(`
var direction_charge := Vector2.ZERO

func _physics_process(_delta: float) -> void:
    velocity = direction_charge * 200 if etat == Etat.CHARGE else Vector2.ZERO
    move_and_slide()

func attaque_charge() -> void:
    var joueur := get_tree().get_first_node_in_group("joueur") as Node2D
    if joueur == null:
        return
    var t := create_tween().set_loops(3)     # il clignote
    t.tween_property($AnimatedSprite2D, "modulate", Color(3, 0.4, 0.4), 0.1)
    t.tween_property($AnimatedSprite2D, "modulate", Color.WHITE, 0.1)
    await attendre(0.7)
    direction_charge = global_position.direction_to(joueur.global_position)
    etat = Etat.CHARGE
    await attendre(0.6)
    direction_charge = Vector2.ZERO
    get_tree().call_group("camera", "secouer", 4.0)
`, 'GDScript', 'scripts/boss.gd')}
        <p>Essaie-la aussi dans <code>commencer</code>.</p>
        ${vois('il rougit, il fonce, l\'écran tremble. Brrr.')}`},
      {t: 'Surprise !', h: `<p>Si on sait ce qui arrive, on n'a plus peur. Lance les dés. La version finale de <code>commencer</code> :</p>
        ${code(`
func commencer() -> void:
    while etat != Etat.MORT:
        etat = Etat.ATTENTE
        $AnimatedSprite2D.play("repos")
        await attendre(1.2 if phase == 1 else 0.7)
        var attaque: Etat = [Etat.CERCLE, Etat.SPIRALE, Etat.CHARGE].pick_random()
        match attaque:
            Etat.CERCLE:
                await attaque_cercle()
            Etat.SPIRALE:
                await attaque_spirale()
            Etat.CHARGE:
                await attaque_charge()
        etat = Etat.VULNERABLE
        $AnimatedSprite2D.play("vulnerable")
        await attendre(2.0)
`, 'GDScript', 'scripts/boss.gd')}
        ${vois('impossible de deviner la suite. C\'est un vrai combat de boss !')}`}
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
    bilan: ['Les angles en radians : TAU = un tour', 'Vector2.from_angle() transforme un angle en direction', 'Cercle = angles répartis, spirale = angle qui augmente', 'pick_random() pour choisir au hasard']},
  {id: '7-4', num: 4, titre: 'Barre de vie et deuxième phase', ico: 'coeur', tags: ['ui', 'code', 'effets'],
    resume: 'Une grande barre de vie et un boss qui se met en colère à mi-vie',
    fee: "Le joueur doit voir qu'il progresse ! Une grande barre de vie en bas de l'écran, et quand elle arrive à la moitié... le boss se met en <b>colère</b> : il devient plus rapide et plus dangereux.",
    objectifs: ['Une barre de vie stylée (ProgressBar + StyleBox)', 'La connecter au signal du boss', 'Déclencher une deuxième phase'],
    etapes: [
      {t: 'Une barre digne d\'un roi', h: `<p>Dans <code>arene.tscn</code>, ajoute :</p>
        ${M.schema('barre_boss', ['Un CanvasLayer nommé <code>InterfaceBoss</code>.', 'Un Label avec le nom de ton boss.', 'Une ProgressBar en bas de l\'écran, de 260 × 8.', 'Le résultat.'])}
        ${tip('Pour les couleurs : ' + E('Theme Overrides', 'Surcharges du thème') + ' → ' + E('Styles', 'Styles') + '. Un <b>StyleBoxFlat</b> rouge pour ' + E('Fill', 'Remplissage') + ', un noir à bord doré pour ' + E('Background', 'Fond') + '.')}`},
      {t: 'Elle descend !', h: `<p>Le boss sonne à chaque coup reçu. L'arène l'écoute. Donne-lui un nouveau script, <code>scripts/arene.gd</code>, à la place de <code>salle.gd</code> :</p>
        ${code(`
extends "res://scripts/salle.gd"   # l'arène est une salle, avec un boss en plus

func _ready() -> void:
    super()                         # d'abord, tout ce que fait une salle
    $Boss.vie_change.connect(_on_boss_vie_change)

func _on_boss_vie_change(vie: int, vie_max: int) -> void:
    var barre: ProgressBar = $InterfaceBoss/BarreBoss
    barre.max_value = vie_max
    create_tween().tween_property(barre, "value", vie, 0.3)
`, 'GDScript', 'scripts/arene.gd')}
        <p>Règle aussi ${E('Max Value', 'Valeur max')} et ${E('Value', 'Valeur')} de la barre sur 30, pour qu'elle commence pleine.</p>
        ${vois('chaque coup réussi grignote la barre. On se sent fort !')}`},
      {t: 'Il se fâche', h: `<p>À la moitié de sa vie, il change. Ajoute au boss un son <code>SonRugissement</code> et des particules sombres nommées <code>Aura</code>, avec ${E('Emitting', 'Émission')} décoché.</p>
        ${code(`
func passer_phase_2() -> void:
    phase = 2
    get_tree().call_group("camera", "secouer", 6.0)
    Global.arret_sur_image(0.2)
    $SonRugissement.play()
    $AnimatedSprite2D.self_modulate = Color(1.3, 0.8, 1.3)   # violet
    $Aura.emitting = true
`, 'GDScript', 'scripts/boss.gd')}
        <p>Dans <code>subir_coup</code>, juste après <code>vie -= degats</code> :</p>
        ${code(`
    if phase == 1 and vie <= vie_max / 2:
        passer_phase_2()
`, 'GDScript', 'scripts/boss.gd')}
        ${vois('à mi-vie, il rugit et devient violet. Plus de boules, moins de repos : tu l\'avais déjà préparé avec <code>phase</code> !')}
        ${info('Godot met un petit avertissement jaune sur <code>vie_max / 2</code>. C\'est normal : entre deux nombres entiers, il oublie le reste. 31 ÷ 2 donne 15.')}`},
      {t: 'Une fin explosive', h: `<p>Un boss ne disparaît pas d'un coup. Il explose huit fois, puis il s'efface :</p>
        ${code(`
const ECLATS = preload("res://scenes/eclats.tscn")

func mourir() -> void:
    etat = Etat.MORT
    $ZoneDegats.set_deferred("monitoring", false)
    get_tree().set_group("joueur", "collision_layer", 0)   # le héros ne risque plus rien
    Global.arret_sur_image(0.3)
    for i in 8:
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
`, 'GDScript', 'scripts/boss.gd')}
        <p>Attention, il ne doit pas se relever après sa mort ! Dans <code>commencer</code>, ajoute ce test <b>deux fois</b> : juste après <code>await attendre(1.2...)</code>, et juste avant <code>etat = Etat.VULNERABLE</code>.</p>
        ${code(`
        if etat == Etat.MORT:
            return
`, 'GDScript', 'scripts/boss.gd')}
        ${vois('BOUM, boum, boum... et le silence. Tu l\'as fait !')}`}
    ],
    coffre: {t: 'La barre qui ment', h: 'Dans certains jeux, la barre de vie du boss descend un peu plus vite au début, pour encourager le joueur, et un peu plus lentement à la fin pour faire durer le suspense. Petite tricherie de game designer !'},
    bilan: ['ProgressBar + StyleBoxFlat pour une barre stylée', 'Un signal vie_change(vie, vie_max)', 'Une phase 2 qui change le comportement']},
  {id: '7-5', num: 5, titre: 'La cinématique d\'entrée', ico: 'parchemin', tags: ['anim', 'scene'],
    resume: 'La porte qui se ferme, la caméra qui montre le boss, et ses premiers mots',
    fee: "Lumières éteintes, musique qui monte, caméra qui glisse vers le trône... Le boss se lève ! Une <b>cinématique</b>, c'est un petit film dans ton jeu. L'AnimationPlayer peut animer la caméra, les couleurs, et même <b>appeler des fonctions</b>.",
    objectifs: ['Une zone qui déclenche la cinématique une seule fois', 'Animer une caméra de cinéma', 'Appeler une fonction depuis l\'AnimationPlayer'],
    etapes: [
      {t: 'Le plan du film', h: `${M.schema('idee_film', ['Le héros entre, la porte claque.', 'La caméra glisse vers le trône.', 'Le boss apparaît.', 'Il parle... et le combat commence.'])}
        <p>Une <b>cinématique</b>, c'est un petit film dans le jeu. Tu es à la fois l'auteur et le caméraman.</p>`},
      {t: 'Les décors du film', h: `<p>Ajoute quatre choses à <code>arene.tscn</code> :</p>
        ${M.schema('film_arbre', ['Une zone juste après l\'entrée. ' + E('Mask', 'Masque') + ' = 2. Connecte <code>body_entered</code>.', 'Une porte fermée, cachée avec l\'œil. Coche ' + E('Disabled', 'Désactivé') + ' sur sa forme.', 'Une caméra de cinéma. Décoche ' + E('Enabled', 'Activé') + '.', 'Le projecteur : il jouera le film.'])}
        <p>Cache aussi <code>InterfaceBoss</code> avec l'œil. Et dans <code>boss.gd</code>, enlève la ligne <code>commencer()</code> de <code>_ready</code> : maintenant, c'est le film qui lancera le combat.</p>`},
      {t: 'CLAC ! La porte se ferme', h: `${code(`
var deja_vu: bool = false

func _on_declencheur_body_entered(body: Node2D) -> void:
    if body.is_in_group("joueur") and not deja_vu:
        deja_vu = true
        $PorteArene.show()
        $PorteArene/CollisionShape2D.set_deferred("disabled", false)
        lancer_combat()

func lancer_combat() -> void:
    Dialogue.lancer([
        "Ainsi... tu as traversé tous mes mondes.",
        "Mais ici, c'est MOI qui écris l'histoire !",
    ])
    await Dialogue.fini
    $InterfaceBoss.show()
    $Boss.commencer()
`, 'GDScript', 'scripts/arene.gd')}
        ${vois('tu entres, la porte claque, le boss te parle... et il attaque. Tu es coincé avec lui !')}
        ${info('<code>await Dialogue.fini</code> attend que tu aies tout lu. Ce signal, tu l\'as inventé au monde 3 !')}`},
      {t: 'La caméra s\'envole', h: `<p>Crée une animation <code>entree_boss</code> de <b>4 secondes</b>. Avec le bouton 🔑, pose ces images clés :</p>
        ${M.schema('piste_film', ['0 s : <code>CameraCine</code> est devant la porte.', '2,5 s : elle est devant le trône.', '2,5 s : le boss est invisible (' + E('Modulate', 'Teinte') + ', alpha 0).', '3,5 s : le voilà (alpha 255) !'])}
        ${vois('bouton ▶ du panneau : la caméra glisse, puis le boss sort de l\'ombre. Tu peux tout regarder sans lancer le jeu.')}`},
      {t: 'Action !', h: `<p>Le film doit lancer le combat à la dernière seconde. Une piste spéciale sait <b>appeler une fonction</b> :</p>
        ${ol(['Bouton ' + E('Add Track', 'Ajouter une piste') + ' → ' + E('Call Method Track', 'Piste d\'appel de méthode') + ', puis choisis la racine de l\'arène.', 'À 4 s, clic droit sur la piste → ' + E('Insert Key...', 'Insérer une clé...') + ' → <code>lancer_combat</code>.'])}
        ${M.schema('piste_methode', ['La nouvelle piste.', 'À 4 s, elle appelle ta fonction.'])}`},
      {t: 'Silence, on tourne', h: `<p>Maintenant, c'est le film qui démarre quand on entre :</p>
        ${code(`
func _on_declencheur_body_entered(body: Node2D) -> void:
    if body.is_in_group("joueur") and not deja_vu:
        deja_vu = true
        Global.en_dialogue = true          # le héros ne bouge plus
        $PorteArene.show()
        $PorteArene/CollisionShape2D.set_deferred("disabled", false)
        $CameraCine.global_position = $Heros/Camera2D.get_screen_center_position()
        $CameraCine.enabled = true
        $CameraCine.make_current()         # on filme avec elle
        $AnimationPlayer.play("entree_boss")
`, 'GDScript', 'scripts/arene.gd')}
        <p>Et à la fin, on rend sa caméra au héros :</p>
        ${code(`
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
`, 'GDScript', 'scripts/arene.gd')}
        ${vois('tout s\'enchaîne : la porte, la caméra, l\'ombre, les mots, la musique. Comme au cinéma. 🎬')}
        ${tip('Pas encore de musique de boss ? Enlève les deux lignes <code>$Musique</code>. Tu en composeras une plus tard.')}`}
    ],
    coffre: {t: 'Les cinématiques « en jeu »', h: 'Avant, les cinématiques étaient souvent des vidéos préenregistrées. Aujourd\'hui, la plupart sont jouées directement avec le moteur du jeu, comme la tienne. Avantage : le héros porte son équipement actuel dans la cinématique !'},
    bilan: ['make_current() pour changer de caméra', 'L\'AnimationPlayer anime la caméra comme au cinéma', 'Call Method Track pour appeler du code au bon moment']},
  {id: '7-6', num: 6, titre: 'La fin et les crédits', ico: 'etoile', tags: ['ui', 'anim'],
    resume: 'Un écran de victoire et des crédits qui défilent avec ton nom',
    fee: "Le boss de ton jeu peut être vaincu. Et après ? L'Éclipse a volé la Fin de toutes les histoires, alors on va en fabriquer une : une petite scène de victoire, puis les <b>crédits</b> qui défilent, avec ton nom tout en haut. Quand on crée, on signe !",
    objectifs: ['Passer à la scène de fin quand le boss est vaincu', 'Des crédits qui défilent avec un tween', 'Remercier les créateurs des outils et des musiques'],
    etapes: [
      {t: 'Gagné ! Et après ?', h: `<p>Le boss sonne une dernière fois : <code>vaincu</code>. L'arène l'entend et lance la fin.</p>
        ${code(`
func _ready() -> void:
    $Boss.vie_change.connect(_on_boss_vie_change)
    $Boss.vaincu.connect(_on_boss_vaincu)

func _on_boss_vaincu() -> void:
    Global.partie_terminee = true
    Global.sauvegarder()
    await get_tree().create_timer(1.5).timeout
    Transition.changer_scene("res://scenes/fin.tscn")
`, 'GDScript', 'scripts/arene.gd')}
        <p>Global doit s'en souvenir :</p>
        ${code(`
var partie_terminee: bool = false
`, 'GDScript', 'global.gd')}
        <p>Dans <code>sauvegarder</code>, une ligne de plus :</p>
        ${code(`
        "partie_terminee": partie_terminee,
`, 'GDScript', 'global.gd')}
        <p>Et dans <code>charger</code>, avant <code>Aventure.reprendre</code> :</p>
        ${code(`
    partie_terminee = donnees.get("partie_terminee", false)
`, 'GDScript', 'global.gd')}`},
      {t: 'Écris ton nom', h: `<p>Crée <code>fin.tscn</code> : un <b>Control</b> noir nommé <code>Fin</code>, et dedans un VBoxContainer <code>Credits</code>, plein de Labels.</p>
        ${M.schema('credits', ['Mets-le <b>sous</b> l\'écran : y = 200.', 'Un Label par ligne.', 'Ce que verra le joueur.'])}
        ${tip('Remercie tout le monde : tes testeurs, les auteurs de tes musiques, et Godot et Pixelorama, faits par des bénévoles.')}`},
      {t: 'Que ça défile !', h: `${code(`
extends Control

func _ready() -> void:
    var credits: VBoxContainer = $Credits
    await get_tree().process_frame            # le temps que tout se range
    var arrivee := -credits.size.y - 20.0     # tout en haut, hors de l'écran
    var t := create_tween()
    t.tween_property(credits, "position:y", arrivee, 25.0)
    await t.finished
    Engine.time_scale = 1.0
    Transition.changer_scene("res://scenes/titre.tscn")
`, 'GDScript', 'scripts/fin.gd')}
        ${vois('ton nom monte lentement dans le noir, comme au cinéma. Puis on revient à l\'écran titre.')}`},
      {t: 'Avance rapide', h: `<p>25 secondes, c'est long quand on est pressé. En gardant <b>E</b> enfoncé, on accélère le temps :</p>
        ${code(`
func _unhandled_input(event: InputEvent) -> void:
    if event.is_action_pressed("interagir"):
        Engine.time_scale = 4.0
    elif event.is_action_released("interagir"):
        Engine.time_scale = 1.0
`, 'GDScript', 'scripts/fin.gd')}
        ${vois('garde E enfoncé : ça file quatre fois plus vite.')}
        ${info('C\'est pour ça que <code>_ready</code> remet le temps à 1 avant de partir. Sinon, tout le jeu resterait accéléré !')}`},
      {t: 'Une étoile sur l\'écran titre', h: `<p>Le joueur mérite une trace de sa victoire. Dessine une étoile dorée, et ajoute-la à <code>titre.tscn</code> dans un Sprite2D nommé <code>Etoile</code>. Au début du <code>_ready()</code> de <code>titre.gd</code> :</p>
        ${code(`
    $Etoile.visible = Global.partie_terminee
`, 'GDScript', 'scripts/titre.gd')}
        ${M.schema('jeu_etoile', ['Elle n\'apparaît que si le boss est vaincu.'])}
        ${vois('après les crédits, l\'étoile brille au-dessus du nom de ton jeu.')}
        ${fee('Il ne reste qu\'une étape, {PSEUDO} : faire de ton projet un vrai programme, que l\'on peut lancer même sans Godot !')}`}
    ],
    coffre: {t: 'Les crédits géants', h: 'Les crédits de certains grands jeux durent plus de 20 minutes et contiennent des milliers de noms ! Ton jeu à toi a été créé par une seule personne... avec l\'aide de milliers de bénévoles qui ont créé Godot et Pixelorama.'},
    bilan: ['Un signal vaincu pour déclencher la fin', 'Un tween sur position:y pour faire défiler', 'Créditer tous ceux qui ont contribué']},
  {id: '7-7', num: 7, titre: 'Exporter et partager ton jeu', ico: 'coffre', tags: ['export'],
    resume: 'Créer un .exe pour Windows et le faire tester à ta famille',
    fee: "Le grand jour ! Jusqu'ici, ton jeu ne pouvait tourner que dans Godot. Maintenant, tu vas créer un <b>vrai programme</b> : un fichier .exe qu'on peut copier sur une clé USB et lancer sur n'importe quel PC Windows. Ton jeu va voyager !",
    objectifs: ['Installer les modèles d\'export', 'Créer un préréglage Windows', 'Exporter, tester et partager'],
    besoin: 'une connexion Internet (les modèles d\'export pèsent environ 1 Go) et l\'aide d\'un adulte.',
    etapes: [
      {t: 'Télécharge la machine à jeux', h: `<p>Il faut un « modèle d'export » : une version de Godot qui ne sait faire qu'une chose, lancer ton jeu.</p><p>Menu ${E('Editor', 'Éditeur')} → ${E('Manage Export Templates...', 'Gérer les modèles d\'export...')}.</p>
        ${M.schema('modeles', ['Tu lis « Offline mode » en bas de la fenêtre ? Clique d\'abord sur ' + E('Go Online', 'Passer en ligne') + '.', 'Sous <b>Windows</b>, coche cette ligne.', 'En haut à droite, ce bouton s\'allume : il lance le téléchargement.'])}
        ${info('Ça peut prendre plusieurs minutes. Le bon moment pour un goûter.')}`},
      {t: 'Un jeu pour Windows', h: `<p>Menu ${E('Project', 'Projet')} → ${E('Export...', 'Exporter...')} :</p>
        ${M.schema('export', ['Bouton ' + E('Add...', 'Ajouter...') + ', puis choisis Windows Desktop.', 'Coche ' + E('Embed PCK', 'Intégrer le PCK') + ' : tout le jeu tiendra dans <b>un seul</b> fichier.', 'Fais descendre la liste et écris le nom de ton jeu dans ' + E('Product Name', 'Nom du produit') + '.', 'Pour l\'étape suivante !'])}`},
      {t: 'Fabrique ton .exe', h: `${ol(['Crée un dossier <code>MesJeux\\Export</code>.', 'Clique sur ' + E('Export Project...', 'Exporter le projet...') + ', choisis ce dossier, et écris un nom sans accents.', 'Décoche ' + E('Export With Debug', 'Exporter avec débogage') + ', puis ' + E('Save', 'Enregistrer') + '.'])}
        ${vois('un fichier <code>.exe</code> dans le dossier. Ferme Godot, double-clique dessus... 🎉 C\'est <b>ton</b> jeu !')}`},
      {t: 'Il voyage', h: `<p>Copie-le sur une clé USB et fais-le essayer à ta famille.</p>
        ${warn('Sur un autre PC, Windows peut dire « Windows a protégé votre ordinateur ». C\'est normal : ton jeu n\'a pas de signature payante. Clique sur <b>Informations complémentaires</b> → <b>Exécuter quand même</b>.')}
        ${tip('Regarde-les jouer <b>sans rien dire</b>. Le plus dur, c\'est de se taire ! Note où ils se perdent : ce sont tes prochaines améliorations.')}
        ${info('Avec un adulte, tu peux aussi le publier sur un site comme <b>itch.io</b>, pour tout le monde ou seulement pour tes amis.')}
        ${fee('Félicitations, {PSEUDO} ! Tu as dessiné, animé, programmé et <b>terminé</b> un jeu vidéo. Peu de gens peuvent en dire autant, et surtout pas le Seigneur de l\'Éclipse. Il t\'attend pour le combat final... et ensuite, une île secrète !')}`}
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
