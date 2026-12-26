/* ===== CHAPITRE BONUS : L'Île de la Manette ===== */
const WB = {
  id: 8, bonus: true, nom: "L'Île de la Manette", court: 'Bonus', ico: 'manette',
  sous: 'Jouer à ton jeu avec une manette, comme sur console',
  intro: "Bravo, {PSEUDO} ! Après la victoire, une petite île secrète est apparue sur la carte. Mon petit frère y est déjà : il veut jouer à « {JEU} » avec une <b>manette</b>, exactement comme sur une console. Ton jeu va passer un vrai cap !",
  histoire: `<p>Sur l'Île de la Manette vivent les Artisans du Toucher : ils fabriquent des contrôleurs capables de faire vibrer les mains des héros. Ils ont entendu parler de ta victoire et veulent t'apprendre leur secret. En échange, ils aimeraient que l'ancien Seigneur de l'Éclipse arrête d'appuyer sur tous les boutons.</p><p>Il te faut une manette USB ou Bluetooth (Xbox, PlayStation, Switch Pro ou compatible) branchée sur le PC.</p>`,
  apprendre: ['Brancher une manette et vérifier que Godot la voit', 'Ajouter les boutons et le stick dans l\'Input Map', 'Naviguer dans les menus avec la manette', 'Afficher les bons boutons à l\'écran (clavier ou manette)', 'Faire vibrer la manette', 'Mettre le jeu en pause si la manette se débranche'],
  duo: {titre: 'Le duel des manettes', html: `<p>Un joue au clavier, l'autre à la manette : qui finit le premier donjon le plus vite ? Puis on échange ! À la fin, chacun dit ce qu'il a préféré. Bonus : {PSEUDO} peut ajouter un réglage pour choisir la force des vibrations.</p>`},
  seances: [
  {id: 'B-1', num: 1, titre: 'Brancher la manette', ico: 'manette', tags: ['manette', 'code'],
    resume: 'Les boutons et le stick dans l\'Input Map, le héros se déplace à la manette',
    fee: "Bonne nouvelle : tu as utilisé des <b>actions</b> depuis le début (<code>haut</code>, <code>attaque</code>, <code>magie</code>...). Ton code ne parle jamais des touches ! Il suffit donc d'ajouter les boutons de la manette aux actions, et tout fonctionnera sans changer une ligne.",
    objectifs: ['Vérifier que la manette est reconnue', 'Ajouter le stick gauche aux déplacements', 'Ajouter les boutons aux autres actions'],
    besoin: 'une manette branchée sur le PC',
    etapes: [
      {t: 'La manette est-elle reconnue ?', h: `<p>Branche ta manette <b>avant</b> d'ouvrir Godot (en USB, c'est le plus simple). Pour vérifier, ajoute la boucle <code>for</code> ci-dessous à la fin de la fonction <code>_ready()</code> de <code>global.gd</code> (si cette fonction n'existe pas encore, crée-la comme ici) :</p>${code(`func _ready() -> void:
    for appareil in Input.get_connected_joypads():
        print("Manette ", appareil, " : ", Input.get_joy_name(appareil))`, 'GDScript', 'scripts/global.gd')}<p>Lance le jeu (${K('F5')}) et regarde le dock ${E('Output', 'Sortie')} : tu dois voir par exemple <code>Manette 0 : Xbox Series Controller</code>.</p>${warn('Rien ne s\'affiche ? Débranche et rebranche la manette, puis relance le jeu. Une manette Bluetooth doit d\'abord être appairée dans les paramètres de Windows.')}`},
      {t: 'Les noms des boutons', h: `<p>Chaque marque nomme ses boutons à sa façon. Godot, lui, les nomme par leur <b>position</b>, comme pour les touches « Physical » du clavier :</p>${tbl(['Nom dans Godot', 'Xbox', 'PlayStation', 'Switch'], [[E('Bottom Action', 'Action du bas'), 'A', '✕', 'B'], [E('Right Action', 'Action de droite'), 'B', '◯', 'A'], [E('Left Action', 'Action de gauche'), 'X', '▢', 'Y'], [E('Top Action', 'Action du haut'), 'Y', '△', 'X'], [E('Back', 'Retour'), 'View / Back', 'Select / Share', '−'], [E('Start', 'Démarrer'), 'Menu', 'Options', '+']])}${tip('Grâce aux positions, ton jeu marchera de la même façon avec toutes les manettes : le bouton du bas sera toujours « interagir », quelle que soit la lettre écrite dessus.')}`},
      {t: 'Le stick gauche pour bouger', h: `${ol(['Ouvre ' + E('Project', 'Projet') + ' → ' + E('Project Settings...', 'Paramètres du projet...') + ' → ' + E('Input Map', 'Contrôles') + '.', 'Sur la ligne <code>gauche</code>, clique sur le <b>+</b>. La fenêtre ' + E('Event Configuration', 'Configuration de l\'événement') + ' écoute : <b>pousse le stick gauche vers la gauche</b>. Godot affiche <code>Joypad Motion on Axis 0 (Left Stick X-Axis...) with Value -1.00</code>. Clique sur OK.', 'Pareil pour <code>droite</code> (stick vers la droite, Value 1.00), <code>haut</code> (Axis 1, Value -1.00) et <code>bas</code> (Axis 1, Value 1.00).', 'Ajoute aussi la croix directionnelle : ' + E('D-pad Left', 'Croix gauche') + ', ' + E('D-pad Right', 'Croix droite') + '...'])}
        ${M.dialog({title: 'Event Configuration - Action: gauche', rows: [['#html', '<div style="background:#1c1f26;padding:6px;border-radius:3px;margin-bottom:4px">Listening for Input...</div>'], ['#html', '<div style="background:#2a2f3a;padding:6px;border-radius:3px;outline:2px solid #ff3d71">Joypad Motion on Axis 0 (Left Stick X-Axis, Joystick 0 X-Axis) with Value -1.00</div>'], ['Device:', 'All Devices']], buttons: ['Cancel', 'OK'], hlBtn: 1, notes: ['Value -1.00 = vers la gauche (ou vers le haut sur l\'axe 1). Ça te rappelle le repère du monde 1 ?']})}
        ${math('Sur le stick, l\'axe 0 est le <b>x</b> et l\'axe 1 est le <b>y</b>. Comme à l\'écran, le y négatif est <b>en haut</b>. Si tu pousses le stick à moitié, la valeur vaut 0,5 : <code>Input.get_vector()</code> donne alors une flèche plus courte, et le héros marche plus lentement. C\'est automatique !')}`},
      {t: 'La zone morte', h: `<p>Un stick n'est jamais parfaitement au centre : même lâché, il peut indiquer 0,05. Sans protection, le héros glisserait tout seul ! La ${E('Deadzone', 'Zone morte')} ignore les petites valeurs. Elle vaut <b>0.2</b> par défaut, à droite de chaque action dans l'Input Map. Si ton héros bouge tout seul, monte-la à 0.25.</p>`},
      {t: 'Les autres actions', h: `${tbl(['Action', 'Bouton conseillé'], [['<code>interagir</code>', 'Bottom Action (A / ✕)'], ['<code>attaque</code>', 'Left Action (X / ▢)'], ['<code>magie</code>', 'Right Action (B / ◯)'], ['<code>changer_sort</code>', 'Top Action (Y / △)'], ['<code>inventaire</code>', 'Back'], ['<code>pause</code>', 'Start']])}<p>Pour chaque action : <b>+</b>, appuie sur le bouton de la manette, OK. Puis lance le jeu et joue un donjon entier à la manette !</p>`}
    ],
    defi: {t: 'Courir avec la gâchette', h: '<p>Crée une action <code>courir</code> sur la gâchette droite (et Maj au clavier) : tant qu\'elle est enfoncée, le héros va 1,6 fois plus vite. Si tu as déjà fait le défi « Le sprint du héros » (séance 1-5), l\'action existe : ajoute-lui juste la gâchette !</p>', indice: 'Pousse la gâchette droite dans la fenêtre Event Configuration (Axis 5). Dans <code>_physics_process</code>, multiplie la vitesse si <code>Input.is_action_pressed("courir")</code>.', solution: code(`func _physics_process(_delta: float) -> void:
    var direction := Input.get_vector("gauche", "droite", "haut", "bas")
    var v := vitesse
    if Input.is_action_pressed("courir"):
        v *= 1.6
    velocity = direction * v
    move_and_slide()`, 'GDScript', 'scripts/heros.gd')},
    coffre: {t: 'La première manette', h: 'Les premières consoles de salon avaient des manettes avec un seul bouton ! La croix directionnelle, si pratique, a été inventée au début des années 1980 pour une console de poche, puis tout le monde l\'a adoptée.'},
    bilan: ['Une action peut avoir des touches ET des boutons de manette', 'Godot nomme les boutons par leur position', 'Le stick donne des valeurs entre -1 et 1, la zone morte ignore les petites']},

  {id: 'B-2', num: 2, titre: 'Menus et boutons à l\'écran', ico: 'manette', tags: ['manette', 'ui', 'code'],
    resume: 'Naviguer dans les menus à la manette et afficher les bonnes icônes',
    fee: "Essaie ton écran titre avec la manette... Tu peux te déplacer entre les boutons, mais impossible de valider ! On va régler ça, puis faire en sorte que le jeu affiche « Appuie sur A » ou « Appuie sur E » selon ce que tu tiens dans les mains.",
    objectifs: ['Valider et annuler dans les menus avec la manette', 'Détecter si le joueur utilise le clavier ou la manette', 'Changer les textes d\'aide automatiquement'],
    etapes: [
      {t: 'Les actions cachées de Godot', h: `<p>Les menus utilisent des actions déjà prêtes, qui commencent par <code>ui_</code>. Dans l'Input Map, active l'interrupteur ${E('Show Built-in Actions', 'Afficher les actions intégrées')} pour les voir.</p>${ul(['<code>ui_up</code>, <code>ui_down</code>, <code>ui_left</code>, <code>ui_right</code> : ont déjà la croix et le stick. Tu n\'as rien à faire.', '<code>ui_accept</code> (valider) : seulement Entrée et Espace ! Ajoute <b>Bottom Action</b>.', '<code>ui_cancel</code> (annuler) : seulement Échap. Ajoute <b>Right Action</b>.'])}${M.dialog({title: 'Project Settings (project.godot)', rows: [['#tabs', ['General', 'Input Map', 'Localization', 'Globals', 'Plugins'], 1], ['#html', '<div style="display:flex;gap:4px;margin-bottom:4px"><span style="flex:1;background:#1c1f26;padding:2px 6px;border-radius:3px">Filter by Name</span><span style="background:#3c4352;padding:2px 8px;border-radius:3px;outline:2px solid #ff3d71">Show Built-in Actions ◉</span></div>'], ['#list', ['▾ ui_accept <span style="float:right">＋ 🗑</span>', '    ⌨ Enter', '    ⌨ Kp Enter', '    ⌨ Space', '    🎮 Joypad Button 0 (Bottom Action...)', '▾ ui_cancel', '    ⌨ Escape', '    🎮 Joypad Button 1 (Right Action...)'], 4]], buttons: ['Close'], notes: ['Les lignes 🎮 sont celles que tu ajoutes.']})}${warn('Rappel du monde 4 : un menu n\'est navigable que si un bouton a le <b>focus</b>. Vérifie que ton écran titre appelle bien <code>grab_focus()</code> sur le premier bouton.')}`},
      {t: 'Qui tient la manette ?', h: `<p>Dans <code>global.gd</code>, on écoute <b>tous</b> les événements avec <code>_input()</code> pour savoir quel appareil le joueur vient d'utiliser :</p>${code(`signal appareil_change(nom: String)

var appareil := "clavier":
    set(valeur):
        if valeur != appareil:
            appareil = valeur
            appareil_change.emit(appareil)

func _input(event: InputEvent) -> void:
    if event is InputEventJoypadButton:
        appareil = "manette"
    elif event is InputEventJoypadMotion and absf(event.axis_value) > 0.5:
        appareil = "manette"
    elif event is InputEventKey or event is InputEventMouseButton:
        appareil = "clavier"`, 'GDScript', 'scripts/global.gd')}${info('<code>event is InputEventJoypadMotion</code> veut dire « cet événement est-il un mouvement de stick ? ». On vérifie que le stick est vraiment poussé (plus de 0,5) pour ne pas réagir aux petits tremblements.')}`},
      {t: 'Les icônes de boutons', h: `<p>Dessine dans Pixelorama deux petites icônes de 12 × 12 : une touche de clavier avec « E » et un rond vert avec « A ». Dans le villageois (monde 3), ajoute un ${E('TextureRect', 'Rectangle de texture')} nommé <code>Aide</code> au-dessus de sa tête :</p>${code(`const ICONE_CLAVIER := preload("res://art/touche_e.png")
const ICONE_MANETTE := preload("res://art/bouton_a.png")

func _ready() -> void:
    Global.appareil_change.connect(_mettre_a_jour_icone)
    _mettre_a_jour_icone(Global.appareil)

func _mettre_a_jour_icone(nom: String) -> void:
    if nom == "manette":
        $Aide.texture = ICONE_MANETTE
    else:
        $Aide.texture = ICONE_CLAVIER`, 'GDScript', 'scripts/villageois.gd')}<p>Lance le jeu, approche du villageois, puis touche la manette, puis le clavier : l'icône change toute seule !</p>`}
    ],
    defi: {t: 'Les textes d\'aide', h: '<p>Sur l\'écran titre, affiche un Label qui dit « Entrée pour commencer » au clavier et « A pour commencer » à la manette.</p>', indice: 'Même principe que l\'icône : connecte <code>Global.appareil_change</code> à une fonction qui change le <code>text</code> du Label.', solution: code(`func _ready() -> void:
    Global.appareil_change.connect(_aide)
    _aide(Global.appareil)

func _aide(nom: String) -> void:
    $Aide.text = "A pour commencer" if nom == "manette" else "Entrée pour commencer"`, 'GDScript', 'scripts/titre.gd')},
    coffre: {t: 'Le secret des icônes', h: 'Les grands jeux changent leurs icônes de boutons au moment exact où tu touches la manette. Certains vont même jusqu\'à reconnaître la marque de la manette pour afficher ✕ ou A ! Avec <code>Input.get_joy_name()</code>, tu pourrais faire pareil.'},
    bilan: ['Les actions ui_ servent aux menus', '_input() voit passer tous les événements', 'Un signal pour prévenir tout le jeu d\'un changement d\'appareil']},

  {id: 'B-3', num: 3, titre: 'Vibrations et débranchement', ico: 'manette', tags: ['manette', 'effets', 'code'],
    resume: 'Faire vibrer la manette et mettre en pause si elle se débranche',
    fee: "Dernière leçon des Artisans du Toucher : faire <b>sentir</b> le jeu dans les mains du joueur. Un coup reçu, un boss qui tombe... ça vibre ! Et si la manette se débranche (batterie vide !), le jeu se met en pause poliment.",
    objectifs: ['Faire vibrer la manette au bon moment', 'Doser la force et la durée', 'Réagir au débranchement d\'une manette'],
    etapes: [
      {t: 'La première vibration', h: `<p>Une manette a deux moteurs : un <b>faible</b> (petit et rapide) et un <b>fort</b> (gros et lourd). Ajoute cette fonction dans <code>global.gd</code> :</p>${code(`func vibrer(faible: float, fort: float, duree: float) -> void:
    if appareil == "manette":
        Input.start_joy_vibration(0, faible, fort, duree)`, 'GDScript', 'scripts/global.gd')}${ul(['<code>0</code> : la manette numéro 0 (la première branchée)', '<code>faible</code> et <code>fort</code> : la force de chaque moteur, de 0 à 1', '<code>duree</code> : en secondes'])}`},
      {t: 'Des vibrations partout', h: `${tbl(['Moment', 'Appel', 'Ressenti'], [['Le héros est touché', '<code>Global.vibrer(0.3, 0.6, 0.2)</code>', 'un choc'], ['Coup d\'épée qui touche', '<code>Global.vibrer(0.5, 0.0, 0.08)</code>', 'un petit tic'], ['Le Golem tape le sol', '<code>Global.vibrer(0.0, 1.0, 0.4)</code>', 'un gros boum'], ['Le boss final meurt', '<code>Global.vibrer(0.6, 1.0, 1.5)</code>', 'un séisme']])}${tip('Moins, c\'est mieux ! Si ça vibre tout le temps, le joueur ne sent plus rien. Garde les vibrations fortes pour les moments importants.')}`},
      {t: 'La manette se débranche', h: `<p>Godot prévient avec le signal <code>Input.joy_connection_changed</code>. Dans <code>global.gd</code>, ajoute la ligne <code>connect</code> dans ton <code>_ready()</code> existant (un script ne peut avoir qu'<b>une seule</b> fonction <code>_ready()</code>), puis la nouvelle fonction en dessous :</p>${code(`func _ready() -> void:
    Input.joy_connection_changed.connect(_manette_branchee)

func _manette_branchee(appareil_id: int, connectee: bool) -> void:
    if not connectee and appareil == "manette":
        get_tree().paused = true
        Dialogue.lancer(["Ta manette s'est débranchée !", "Rebranche-la puis appuie sur une touche."])
        await Dialogue.fini
        get_tree().paused = false`, 'GDScript', 'scripts/global.gd')}${warn('Pour que le dialogue s\'affiche pendant la pause, ton autoload Dialogue doit avoir ' + E('Process Mode', 'Mode de traitement') + ' = <b>Always</b> (comme le menu pause du monde 4).')}`}
    ],
    defi: {t: 'Le réglage des vibrations', h: '<p>Ajoute dans l\'écran d\'options une case à cocher « Vibrations » enregistrée dans le ConfigFile (monde 4).</p>', indice: 'Crée une variable <code>vibrations_actives := true</code> dans Global, vérifie-la dans <code>vibrer()</code>, et connecte le signal <code>toggled</code> du CheckBox.', solution: code(`# global.gd
var vibrations_actives := true

func vibrer(faible: float, fort: float, duree: float) -> void:
    if appareil == "manette" and vibrations_actives:
        Input.start_joy_vibration(0, faible, fort, duree)

# options.gd
func _on_vibrations_toggled(active: bool) -> void:
    Global.vibrations_actives = active
    config.set_value("options", "vibrations", active)
    config.save("user://options.cfg")`, 'GDScript', 'scripts/global.gd + options.gd')},
    coffre: {t: 'Pourquoi ça vibre ?', h: 'Dans chaque moteur tourne un petit poids décentré, comme une roue mal équilibrée. Plus il tourne vite, plus ça vibre ! Les manettes récentes ont des moteurs encore plus précis capables d\'imiter la pluie ou le sable.'},
    bilan: ['start_joy_vibration : deux moteurs, une force, une durée', 'Les vibrations se dosent pour rester spéciales', 'joy_connection_changed prévient quand une manette part ou arrive']}
  ]
};
