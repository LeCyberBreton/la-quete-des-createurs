/* ===== MONDE 4 : Néo-Lumen, la cité des machines ===== */
const W4 = {
  id: 4, nom: 'Néo-Lumen, la cité des machines', court: 'Néo-Lumen', ico: 'robot', boss: 'OMEGA-7', bossIco: 'robot',
  sous: 'Ville futuriste, néons violets et robots inquiétants',
  intro: "Whoa... Des tours de verre, des néons roses et bleus, et des robots dans des rues désertes. Néo-Lumen fonctionne toute seule, mais elle a perdu ses souvenirs. Tiens, ma lumière baisse un peu, aussi. Ce n'est rien, sûrement les piles. Ici, tout est <b>interface</b> : menus, écrans, boutons. Tu vas apprendre à faire de ton jeu un <b>vrai jeu complet</b>.",
  histoire: `<p>Néo-Lumen fut bâtie par des inventeurs qui voulaient une ville parfaite. Ils confièrent sa gestion à une intelligence artificielle, <b>OMEGA-7</b>. Puis l'Éclipse effaça sa mémoire. Le lendemain, OMEGA-7 ne reconnut plus personne, prit les habitants pour des erreurs et les mit tous dehors. Depuis, ses robots surveillent chaque rue... et leurs yeux rouges ne clignent jamais.</p><p>La rune des souvenirs est au cœur de la tour centrale. Pour l'atteindre, il te faudra un écran titre, un menu pause, un système de sauvegarde... et éviter les tirs laser !</p>`,
  apprendre: ['Dessiner une ville de nuit avec des néons et du tramage', 'Mettre une police pixel art et un thème à ton interface', 'Créer un écran titre et un menu pause', 'Des transitions en fondu entre les salles', 'Sauvegarder et charger une partie', 'Un menu d\'options (volume, plein écran)', 'Des robots qui tirent des lasers, et les couches de collision'],
  bossIntro: "« ANALYSE EN COURS... CRÉATURE ORGANIQUE DÉTECTÉE. ERREUR À CORRIGER. » OMEGA-7 va tester ta logique. Il te faut 6 bonnes réponses sur 8.",
  bossWin: "« ERREUR... ERREUR... L'ERREUR, C'ÉTAIT MOI. » OMEGA-7 retrouve la mémoire et rouvre les portes : les habitants vont pouvoir revenir ! Un vieux fichier s'affiche : « JEU N° 1 : TERMINÉ. JEU N° 2 : COMMENCÉ, PUIS OUBLIÉ. » Commencé, mais jamais fini... Bizarre. Au nord, les Pics de Givre se dressent dans le noir...",
  duo: {titre: 'Le menu de nos rêves', html: `<p>Ensemble, dessinez sur une feuille l'écran titre idéal pour « {JEU} » : le titre, le fond, la musique imaginée, les boutons. Puis {PSEUDO} le construit dans Godot pendant que le parent compose (ou cherche) la musique du menu dans BeepBox.</p>`},
  seances: [
  {id: '4-1', num: 1, titre: 'Peindre la ville néon', ico: 'robot', tags: ['dessin'],
    resume: 'Couleurs de nuit, néons, tramage et effets de Pixelorama',
    fee: "La nuit, les couleurs changent : tout devient bleu et violet, et les lumières brillent d'autant plus fort. Aujourd'hui, tu découvres le <b>tramage</b> (dithering), une technique de pixel art très rétro, et les <b>effets</b> de Pixelorama.",
    objectifs: ['Choisir une palette de nuit avec des couleurs néon', 'Utiliser le tramage pour faire des dégradés', 'Appliquer des effets de calque (contour, ombre)'],
    etapes: [
      {t: 'Une palette de nuit', h: `<div class="row">${['#120a2a', '#2c1554', '#3b1d6e', '#5a2aa0', '#ff5ec8', '#62e6ff', '#ffd84a', '#e8e8ff'].map(c => `<span style="display:inline-block;width:38px;height:38px;background:${c};border:3px solid #1d1530;border-radius:4px"></span>`).join('')}</div><p>Les bâtiments sont en violets sombres, et les néons en rose vif, cyan et jaune. Le contraste entre le sombre et le très lumineux donne tout de suite une ambiance futuriste.</p>`},
      {t: 'Le tramage (dithering)', h: `<p>Pour passer d'une couleur à l'autre sans ajouter de nouvelles couleurs, on alterne les pixels en <b>damier</b>. De loin, l'œil mélange les deux !</p>${fig(`<svg viewBox="0 0 48 12" width="288" shape-rendering="crispEdges" style="border:2px solid #1d1530">${(() => { let r = ''; for (let x = 0; x < 48; x++) for (let y = 0; y < 12; y++) { const z = x < 12 ? 0 : x < 24 ? ((x + y) % 4 === 0 ? 1 : 0) : x < 36 ? ((x + y) % 2) : ((x + y) % 4 === 0 ? 0 : 1); r += `<rect x="${x}" y="${y}" width="1" height="1" fill="${z ? '#5a2aa0' : '#120a2a'}"/>`; } return r; })()}</svg>`, '4 zones : couleur sombre, peu de violet, damier 50 %, beaucoup de violet')}${tip('Dans Pixelorama, le ' + E('Bucket', 'Seau') + ' et les outils de forme ont une option de remplissage par motif (' + E('Pattern', 'Motif') + ') : tu peux créer un petit motif de damier et remplir une zone avec.')}`},
      {t: 'Les effets de calque', h: `<p>Menu ${E('Effects', 'Effets')} : Pixelorama propose ${E('Outline', 'Contour')}, ${E('Drop Shadow', 'Ombre portée')}, ${E('Gradient', 'Dégradé')}, ${E('Adjust Hue/Saturation/Value', 'Ajuster teinte/saturation/luminosité')}... Essaie ${E('Outline', 'Contour')} sur un calque de néon : un contour cyan donne l'impression qu'il brille !</p>${info('Pixelorama 1.2 a des <b>effets de calque non destructifs</b> : l\'effet est appliqué « par-dessus » sans modifier tes pixels. Tu peux l\'enlever ou le régler à tout moment depuis les propriétés du calque.')}`},
      {t: 'Le robot et les tuiles de la ville', h: `<p>Dessine :</p>${ul(['un tileset de ville 64 × 32 : trottoir, route, mur de tour, vitre allumée, vitre éteinte, néon rose, néon bleu, grille d\'aération', 'un robot de patrouille original en 16 × 16, avec un <b>œil rouge</b> bien visible (2 images de marche)', 'un petit laser de 8 × 4 pixels'])}<div class="center">${spriteSVG('robot', 96)}</div>${tip('Pour qu\'un robot soit « inquiétant », donne-lui des formes anguleuses, un seul œil et des mouvements saccadés (peu d\'images d\'animation).')}`}
    ],
    coffre: {t: 'Les néons du cinéma', h: 'L\'ambiance « ville de nuit avec des néons roses et bleus » vient de films de science-fiction des années 80. Les artistes de jeux vidéo appellent ce style le <i>cyberpunk</i> ou la <i>synthwave</i>.'},
    bilan: ['Palette de nuit : sombres + néons', 'Le tramage mélange deux couleurs en damier', 'Les effets de calque se règlent sans abîmer le dessin']},
  {id: '4-2', num: 2, titre: 'Une police pixel et un thème', ico: 'parchemin', tags: ['ui'],
    resume: 'Importer une police pixel art et créer un thème pour toute l\'interface',
    fee: "Ton jeu utilise la police que j'avais sous la main. Et si tu choisissais la tienne ? On va installer une autre police rétro et créer un <b>thème</b> : une feuille de style qui habille tous les boutons et les textes d'un coup.",
    objectifs: ['Importer une police pixel art sans flou', 'Créer un Theme', 'L\'appliquer à tout le projet'],
    etapes: [
      {t: 'Trouver une police libre', h: `<p>Avec un adulte, télécharge une police pixel art <b>gratuite et libre</b>, par exemple <b>Pixelify Sans</b> ou <b>Press Start 2P</b> sur Google Fonts (licence OFL : utilisable dans tes jeux). C'est d'ailleurs la police des titres de ce guide !</p>${ol(['Récupère le fichier <code>.ttf</code>.', 'Crée un dossier <code>polices</code> dans ton projet et glisse le fichier dedans.'])}${warn('Vérifie toujours la <b>licence</b> d\'une police, d\'une musique ou d\'une image avant de la mettre dans ton jeu. « Gratuit » ne veut pas toujours dire « libre d\'utilisation ».')}`},
      {t: 'Importer sans flou', h: `${ol(['Sélectionne le fichier de police dans le dock ' + E('FileSystem', 'Système de fichiers') + ', puis ouvre l\'onglet ' + E('Import', 'Importer') + '.', E('Antialiasing', 'Anticrénelage') + ' = <b>None</b>, ' + E('Hinting', 'Optimisation') + ' = <b>None</b>, ' + E('Subpixel Positioning', 'Positionnement sous-pixel') + ' = <b>Disabled</b>.', 'Clique sur ' + E('Reimport', 'Réimporter') + '.'])}${info('Les polices pixel art ont une taille « naturelle » : souvent 8 ou 16 pixels (ou leurs multiples). À d\'autres tailles, les lettres peuvent être déformées.')}`},
      {t: 'Créer un thème', h: `${ol(['Clic droit dans le dossier <code>polices</code> → ' + E('Create New', 'Créer nouveau') + ' → ' + E('Resource...', 'Ressource...') + ' → cherche <b>Theme</b> → nomme-le <code>theme_jeu.tres</code>.', 'Double-clique dessus : l\'éditeur de thème s\'ouvre en bas.', 'Dans l\'' + E('Inspector', 'Inspecteur') + ' du thème, ' + E('Default Font', 'Police par défaut') + ' = ta police, ' + E('Default Font Size', 'Taille de police par défaut') + ' = 8 ou 16.', 'Dans l\'éditeur de thème, clique sur ' + E('Add Type', 'Ajouter un type') + ' → <b>Button</b>, puis personnalise ses couleurs (' + E('font_color', 'couleur du texte') + ', ' + E('font_hover_color', 'couleur au survol') + ').'])}`},
      {t: 'L\'appliquer partout', h: `<p>${E('Project Settings', 'Paramètres du projet')} → ${E('General', 'Général')} → ${E('GUI', 'Interface')} → ${E('Theme', 'Thème')} → ${E('Custom', 'Personnalisé')} : choisis <code>theme_jeu.tres</code>. Tous tes Labels et boutons utilisent maintenant ta police !</p>${tip('Pour les boutons, un style pixel art : dans le thème, Button → ' + E('Styles', 'Styles') + ' → ' + E('normal', 'normal') + ' → <b>New StyleBoxFlat</b> : fond violet, bordure de 1 pixel cyan, coins à 0. Fais pareil pour ' + E('hover', 'survol') + ' et ' + E('pressed', 'appuyé') + ' avec d\'autres couleurs.')}`}
    ],
    coffre: {t: 'Une police faite main', h: 'Certains créateurs dessinent leur propre police lettre par lettre en pixel art ! Godot sait lire une image avec toutes les lettres alignées : c\'est le format ' + E('Font Data (Image Font)', 'Police à partir d\'image') + '. Un défi pour plus tard ?'},
    bilan: ['Vérifier la licence d\'une police', 'Import : Antialiasing None pour des lettres nettes', 'Un Theme habille toute l\'interface d\'un coup']},
  {id: '4-3', num: 3, titre: "L'écran titre", ico: 'etoile', tags: ['ui', 'code'],
    resume: 'Un menu avec des boutons Jouer, Continuer et Quitter',
    fee: "Le premier écran que verra un joueur, c'est ton <b>écran titre</b>. Il doit donner envie ! On va créer un menu avec le nom de ton jeu, « {JEU} », et des boutons qu'on peut utiliser à la souris et au clavier.",
    objectifs: ['Créer une scène d\'interface (Control)', 'Utiliser le signal pressed des boutons', 'Faire de l\'écran titre la scène principale'],
    etapes: [
      {t: 'La scène du titre', h: `${ol(['Nouvelle scène → <b>' + E('User Interface', 'Interface utilisateur') + '</b> : un node <b>Control</b> apparaît. Renomme-le <code>Titre</code>.', 'Dans la barre au-dessus de la vue 2D, clique sur l\'icône des ancres et choisis ' + E('Full Rect', 'Rectangle complet') + ' : le Control prend tout l\'écran.', 'Ajoute un <b>TextureRect</b> pour l\'image de fond (dessine une belle vue de la ville en 320 × 180 !), aussi en ' + E('Full Rect', 'Rectangle complet') + '.', 'Ajoute un <b>Label</b> pour le titre du jeu, bien grand.', 'Ajoute un <b>VBoxContainer</b> nommé <code>Boutons</code> avec 3 enfants <b>Button</b> : <code>Jouer</code>, <code>Continuer</code>, <code>Quitter</code>. Écris leur ' + E('Text', 'Texte') + '.'])}${M.godot({tree: [['Control', 'Titre', 0, 'script'], ['TextureRect', 'Fond', 1], ['Label', 'NomDuJeu', 1], ['VBoxContainer', 'Boutons', 1], ['Button', 'Jouer', 2, 'sel sig'], ['Button', 'Continuer', 2, 'sig'], ['Button', 'Quitter', 2, 'sig']], sceneTab: 'titre', view: `<div style="position:absolute;left:61px;top:41px;width:239px;height:134px;background:linear-gradient(#2a1050,#7a3cc8)"><div style="color:#ffd84a;font-family:Pixelify;font-size:16px;text-align:center;margin-top:16px">{JEU}</div><div style="display:grid;gap:4px;width:80px;margin:14px auto">${['Jouer', 'Continuer', 'Quitter'].map(b => `<span style="background:#5a2aa0;border:1px solid #62e6ff;color:#fff;text-align:center;font-size:9px">${b}</span>`).join('')}</div></div>`, rightTab: 'Signals', signals: [['#', 'BaseButton'], ['button_down()'], ['button_up()'], ['pressed()', true], ['toggled(toggled_on: bool)']], hl: ['scene', 'inspector'], notes: ['L\'arbre de l\'écran titre : des nodes verts d\'interface.', 'Le signal <code>pressed()</code> sonne quand on clique sur le bouton.']})}`},
      {t: 'Brancher les boutons', h: `<p>Attache un script au node <code>Titre</code>, puis connecte le signal <code>pressed</code> de chaque bouton :</p>${code(`
extends Control

func _ready() -> void:
    $Boutons/Jouer.grab_focus()   # le clavier commence sur « Jouer »

func _on_jouer_pressed() -> void:
    Global.nouvelle_partie()
    get_tree().change_scene_to_file("res://scenes/carte.tscn")

func _on_continuer_pressed() -> void:
    pass   # on écrira la sauvegarde à la séance 6

func _on_quitter_pressed() -> void:
    get_tree().quit()
`, 'GDScript', 'scripts/titre.gd')}<p>Et dans <code>global.gd</code>, une fonction qui remet tout à zéro :</p>${code(`
func nouvelle_partie() -> void:
    vies_max = 3
    vies = vies_max
    rubis = 0
    inventaire = {}
    coffres_ouverts = []
    porte_arrivee = ""
    Aventure.recommencer()   # les salles redeviennent grises
`, 'GDScript', 'global.gd')}${warn('Si tu n\'as pas fait le défi « Le coffre qui se souvient » (séance 3-5), ajoute d\'abord cette ligne en haut de <code>global.gd</code> : <code>var coffres_ouverts: Array[String] = []</code>. Elle servira aussi pour la sauvegarde.')}${info('<code>grab_focus()</code> met le bouton en « sélection clavier ». Le joueur peut alors utiliser les flèches et ' + K('Entrée') + ' sans toucher la souris. Indispensable pour jouer à la manette plus tard !')}`},
      {t: 'Devenir la scène principale', h: `<p>${E('Project Settings', 'Paramètres du projet')} → ${E('Application', 'Application')} → ${E('Run', 'Exécution')} → ${E('Main Scene', 'Scène principale')} : choisis <code>titre.tscn</code>. Ou plus rapide : clic droit sur <code>titre.tscn</code> dans le dock ${E('FileSystem', 'Système de fichiers')} → ${E('Set as Main Scene', 'Définir comme scène principale')}.</p><p>Appuie sur ${K('F5')} : ton jeu commence par l'écran titre ! 🎬</p>`},
      {t: 'Un titre qui bouge', h: `<p>Un petit mouvement rend l'écran vivant. Ajoute dans <code>_ready()</code> :</p>${code(`
    var t := create_tween().set_loops()
    t.tween_property($NomDuJeu, "position:y", $NomDuJeu.position.y - 4, 1.0).set_trans(Tween.TRANS_SINE)
    t.tween_property($NomDuJeu, "position:y", $NomDuJeu.position.y, 1.0).set_trans(Tween.TRANS_SINE)
`, 'GDScript', 'titre.gd')}${info('<code>set_loops()</code> sans nombre : la boucle est infinie. <code>TRANS_SINE</code> rend le mouvement doux, comme une vague, au lieu d\'un mouvement robotique.')}`}
    ],
    defi: {t: 'Le bouton qui grossit', h: '<p>Quand la souris passe sur un bouton (ou qu\'il est sélectionné au clavier), il grossit un peu et joue un petit son.</p>', indice: 'Les boutons ont les signaux <code>mouse_entered</code> et <code>focus_entered</code>. Utilise un tween sur <code>scale</code>. Attention : pour grossir depuis le centre, règle d\'abord ' + E('Pivot Offset', 'Décalage du pivot') + ' au milieu du bouton.', solution: code(`
func _ready() -> void:
    for b in $Boutons.get_children():
        b.pivot_offset = b.size / 2
        b.focus_entered.connect(_grossir.bind(b))
        b.mouse_entered.connect(b.grab_focus)
        b.focus_exited.connect(_retrecir.bind(b))
    $Boutons/Jouer.grab_focus()

func _grossir(b: Button) -> void:
    create_tween().tween_property(b, "scale", Vector2(1.15, 1.15), 0.1)
    $SonClic.play()

func _retrecir(b: Button) -> void:
    create_tween().tween_property(b, "scale", Vector2.ONE, 0.1)`) + '<p><code>bind(b)</code> ajoute le bouton comme argument au moment de la connexion : une seule fonction sert pour tous les boutons.</p>'},
    coffre: {t: 'Le « press start »', h: 'Pourquoi tant de vieux jeux affichent « PRESS START » au lieu d\'un menu ? Dans les salles d\'arcade, l\'écran titre devait attirer les passants avec une démo du jeu, et le bouton Start signifiait « j\'ai mis ma pièce, je joue ! ».'},
    bilan: ['Une interface = des nodes Control (verts)', 'Le signal pressed des boutons', 'grab_focus() pour jouer au clavier']},
  {id: '4-4', num: 4, titre: 'Le menu pause', ico: 'cadenas', tags: ['ui', 'code'],
    resume: 'Mettre le jeu en pause sans geler le menu',
    fee: "Le téléphone sonne, le repas est prêt... Il faut pouvoir mettre le jeu en <b>pause</b> ! Le secret : dire à Godot que tout s'arrête, <i>sauf</i> le menu pause.",
    objectifs: ['Mettre l\'arbre de scène en pause', 'Comprendre le Process Mode', 'Créer un menu Reprendre / Retour au titre'],
    etapes: [
      {t: 'La scène du menu pause', h: `${ol(['Nouvelle scène : <b>CanvasLayer</b> nommé <code>MenuPause</code>, ' + E('Layer', 'Couche') + ' = 5.', 'Ajoute un <b>ColorRect</b> noir à moitié transparent en ' + E('Full Rect', 'Rectangle complet') + ' (le voile).', 'Ajoute un <b>VBoxContainer</b> centré avec un Label « PAUSE » et deux boutons : <code>Reprendre</code> et <code>Titre</code>.', 'Très important : sélectionne <code>MenuPause</code>, et dans l\'' + E('Inspector', 'Inspecteur') + ' → ' + E('Process', 'Traitement') + ' → ' + E('Mode', 'Mode') + ', choisis <b>Always</b>.'])}${info('Le ' + E('Process Mode', 'Mode de traitement') + ' dit à un node s\'il doit continuer à fonctionner quand le jeu est en pause. ' + E('Inherit', 'Hériter') + ' (par défaut) : il fait comme son parent. <b>Always</b> : il marche toujours. ' + E('When Paused', 'Quand en pause') + ' : seulement pendant la pause.')}`},
      {t: 'Le code', h: `<p>Crée l'action <code>pause</code> avec la touche <b>Échap</b> et <b>P</b>.</p>${code(`
extends CanvasLayer

func _ready() -> void:
    hide()

func _unhandled_input(event: InputEvent) -> void:
    if event.is_action_pressed("pause"):
        basculer()

func basculer() -> void:
    get_tree().paused = not get_tree().paused   # on inverse : pause <-> jeu
    visible = get_tree().paused
    if visible:
        $VBoxContainer/Reprendre.grab_focus()

func _on_reprendre_pressed() -> void:
    basculer()

func _on_titre_pressed() -> void:
    get_tree().paused = false
    get_tree().change_scene_to_file("res://scenes/titre.tscn")
`, 'GDScript', 'scripts/menu_pause.gd')}${info('<code>not</code> inverse une valeur vraie/fausse. Si <code>paused</code> était <code>false</code>, il devient <code>true</code>, et inversement. Un seul bouton pour mettre et enlever la pause !')}`},
      {t: 'Ajouter la pause partout', h: `<p>Le plus simple : ajoute <code>menu_pause.tscn</code> dans ta scène <code>hud.tscn</code>. Comme le HUD est dans toutes les salles, la pause aussi !</p>${warn('Pendant que le jeu est en pause dans l\'onglet ' + E('Game', 'Jeu') + ' de l\'éditeur, ne confonds pas avec le bouton ⏸ de Godot : lui, il met en pause tout le moteur pour le débogage.')}`},
      {t: 'Tester', h: `${ol(['Lance le jeu, appuie sur Échap : tout s\'arrête (ennemis, animations, musique ?).', 'Les boutons doivent marcher à la souris et au clavier.', 'Remarque : la musique continue ! Si tu veux qu\'elle s\'arrête, laisse son ' + E('Process Mode', 'Mode de traitement') + ' sur ' + E('Inherit', 'Hériter') + ' ; si tu veux qu\'elle continue, mets-la en Always.'])}`}
    ],
    defi: {t: 'L\'inventaire en pause', h: '<p>Dans le menu pause, affiche la liste des objets de l\'inventaire avec leur nombre (« cle × 2 », « potion × 1 »...).</p>', indice: 'Ajoute un Label <code>ListeObjets</code> dans le menu. Quand on ouvre la pause, construis le texte avec une boucle <code>for nom in Global.inventaire:</code>.', solution: code(`
func basculer() -> void:
    get_tree().paused = not get_tree().paused
    visible = get_tree().paused
    if visible:
        var texte := ""
        for nom in Global.inventaire:
            texte += nom + " x " + str(Global.inventaire[nom]) + "\\n"
        $VBoxContainer/ListeObjets.text = texte if texte != "" else "(sac vide)"
        $VBoxContainer/Reprendre.grab_focus()`) + '<p><code>"\\n"</code> est le caractère « retour à la ligne ».</p>'},
    coffre: {t: 'La pause interdite', h: 'Dans certains jeux en ligne, la pause n\'existe pas : le monde continue même si tu t\'en vas ! C\'est pour ça qu\'on y trouve un menu qui ne gèle rien du tout.'},
    bilan: ['get_tree().paused met le jeu en pause', 'Process Mode Always pour le menu pause', 'not inverse vrai et faux']},
  {id: '4-5', num: 5, titre: 'Fondus au noir', ico: 'etoile', tags: ['anim', 'effets', 'scene'],
    resume: 'Une transition élégante entre les salles avec l\'AnimationPlayer',
    fee: "Quand on passe une porte, l'écran change d'un coup : c'est brutal ! Les jeux pros utilisent un <b>fondu au noir</b>. Tu vas découvrir l'<b>AnimationPlayer</b>, l'outil qui peut animer n'importe quelle propriété, comme dans un logiciel de dessin animé.",
    objectifs: ['Créer une animation avec l\'AnimationPlayer', 'Faire un Autoload de transition', 'L\'utiliser dans les portes'],
    etapes: [
      {t: 'La scène Transition', h: `${ol(['Nouvelle scène : <b>CanvasLayer</b> nommé <code>Transition</code>, ' + E('Layer', 'Couche') + ' = 100.', 'Ajoute un <b>ColorRect</b> nommé <code>Voile</code>, ' + E('Full Rect', 'Rectangle complet') + ', couleur noire avec alpha (transparence) à <b>0</b>. Règle ' + E('Mouse Filter', 'Filtre souris') + ' = <b>Ignore</b> pour ne pas bloquer les clics.', 'Ajoute un <b>AnimationPlayer</b>.', 'Mets <code>Transition</code> en ' + E('Process Mode', 'Mode de traitement') + ' <b>Always</b>.'])}`},
      {t: 'Animer le voile', h: `${ol(['Sélectionne l\'AnimationPlayer : le panneau ' + E('Animation', 'Animation') + ' s\'ouvre en bas. Clique sur ' + E('Animation', 'Animation') + ' → ' + E('New', 'Nouvelle') + ', nomme-la <code>fondu</code>.', 'Règle la durée à <b>0,3</b> seconde (le champ à droite de l\'horloge ⏱).', 'Sélectionne <code>Voile</code>. Place la tête de lecture à 0 : dans l\'' + E('Inspector', 'Inspecteur') + ', clique sur la petite <b>clé 🔑</b> à côté de ' + E('Color', 'Couleur') + ' (alpha 0) pour créer une image clé.', 'Place la tête de lecture à 0,3, règle l\'alpha de ' + E('Color', 'Couleur') + ' à 255 (opaque), et clique à nouveau sur la clé 🔑.'])}${M.godot({tree: [['CanvasLayer', 'Transition', 0, 'script'], ['ColorRect', 'Voile', 1, 'sel'], ['AnimationPlayer', 'AnimationPlayer', 1]], sceneTab: 'transition', bottom: {tab: 'Animation', html: '<div style="display:flex;gap:6px;color:#9da4b2"><span>▶ ⏹</span><span>Animation ▾ <b style="color:#fff">fondu</b></span><span style="margin-left:auto">⏱ 0.3 s 🔁</span></div><div style="display:grid;grid-template-columns:120px 1fr;margin-top:6px"><div>Voile : color</div><div style="position:relative;height:16px;background:#1c1f26"><span style="position:absolute;left:0;color:#ffd84a">◆</span><span style="position:absolute;right:0;color:#ffd84a">◆</span></div></div>'}, insp: {type: 'ColorRect', name: 'Voile', props: [['Color', '■ #000000 (a 0) 🔑', true], ['#', 'Mouse'], ['Filter', 'Ignore']]}, hl: ['bottom', 'inspector'], notes: ['La piste d\'animation : les losanges ◆ sont les images clés (au début et à la fin).', 'La clé 🔑 à côté d\'une propriété crée une image clé à l\'instant de la tête de lecture.']})}`},
      {t: 'Le script et l\'Autoload', h: `${code(`
extends CanvasLayer

func changer_scene(chemin: String) -> void:
    get_tree().paused = true               # personne ne bouge pendant le fondu
    $AnimationPlayer.play("fondu")
    await $AnimationPlayer.animation_finished
    get_tree().change_scene_to_file(chemin)
    $AnimationPlayer.play_backwards("fondu")   # la même animation, à l'envers !
    await $AnimationPlayer.animation_finished
    get_tree().paused = false
`, 'GDScript', 'scripts/transition.gd')}<p>Ajoute <code>transition.tscn</code> en Autoload avec le nom <code>Transition</code>.</p>`},
      {t: 'L\'utiliser dans les portes', h: `<p>Dans <code>porte.gd</code>, remplace la ligne du changement de scène par :</p>${code(`
        Transition.changer_scene(scene_cible)
`, 'GDScript', 'porte.gd')}<p>Pour les passages de la carte, c'est dans <code>aventure.gd</code>, à la fin de la fonction <code>aller</code>. Remplace la dernière ligne par :</p>${code(`
    Transition.changer_scene(scene)
`, 'GDScript', 'aventure.gd')}<p>Fais pareil dans l'écran titre. Admire ce joli fondu ! 🌑</p>${tip('Tu peux créer d\'autres animations dans la même Transition : un cercle qui se referme, un écran qui glisse... Il suffit d\'ajouter une animation et un paramètre pour choisir laquelle jouer.')}`}
    ],
    coffre: {t: 'L\'animation de tout', h: 'L\'AnimationPlayer peut animer <b>n\'importe quelle</b> propriété : position, couleur, texte, volume, et même appeler des fonctions à un moment précis ! C\'est avec lui qu\'on fait les cinématiques (on s\'en servira dans la citadelle finale).'},
    bilan: ['AnimationPlayer + images clés 🔑', 'play_backwards() pour jouer à l\'envers', 'Un Autoload Transition réutilisable']},
  {id: '4-6', num: 6, titre: 'Sauvegarder la partie', ico: 'parchemin', tags: ['save', 'code'],
    resume: 'Écrire et lire un fichier de sauvegarde en JSON',
    fee: "Perdre tous ses souvenirs d'un coup : c'est arrivé à Néo-Lumen, et ça n'arrivera pas à ton jeu ! Aujourd'hui, il va écrire un <b>fichier de sauvegarde</b> sur le disque, et le relire pour continuer la partie.",
    objectifs: ['Comprendre le dossier user:// et le format JSON', 'Écrire la fonction sauvegarder()', 'Écrire la fonction charger() et le bouton Continuer'],
    etapes: [
      {t: 'Le format JSON', h: `<p>Le ${G('JSON', 'json')} est une façon d'écrire des données sous forme de texte, lisible par les humains <b>et</b> les ordinateurs. Ta sauvegarde ressemblera à ça :</p>${code(`
{
    "salle": "res://scenes/desert_2.tscn",
    "rubis": 42,
    "vies": 3,
    "vies_max": 4,
    "inventaire": { "cle": 1, "potion": 2 },
    "coffres_ouverts": ["jungle1_a", "temple_b"]
}
`, 'JSON', 'sauvegarde.json')}${info('Le dossier <code>user://</code> est un dossier spécial réservé à ton jeu sur l\'ordinateur du joueur. Sous Windows, il se trouve dans <code>%APPDATA%\\Godot\\app_userdata\\NomDuJeu</code>. Godot y a le droit d\'écrire, contrairement à <code>res://</code>.')}`},
      {t: 'Sauvegarder', h: `${code(`
const FICHIER := "user://sauvegarde.json"

func sauvegarder() -> void:
    var donnees := {
        "salle": get_tree().current_scene.scene_file_path,
        "rubis": rubis,
        "vies": vies,
        "vies_max": vies_max,
        "inventaire": inventaire,
        "coffres_ouverts": coffres_ouverts,
        "aventure": Aventure.souvenirs(),   # les salles finies et l'histoire
    }
    var f := FileAccess.open(FICHIER, FileAccess.WRITE)
    f.store_string(JSON.stringify(donnees, "\\t"))
    print("Partie sauvegardée !")

func a_une_sauvegarde() -> bool:
    return FileAccess.file_exists(FICHIER)
`, 'GDScript', 'global.gd')}`},
      {t: 'Charger', h: `${code(`
func charger() -> void:
    if not a_une_sauvegarde():
        return
    var f := FileAccess.open(FICHIER, FileAccess.READ)
    var donnees = JSON.parse_string(f.get_as_text())
    if typeof(donnees) != TYPE_DICTIONARY:
        print("Sauvegarde abîmée...")
        return
    # Le JSON range les nombres en nombres à virgule : on les remet en entiers
    vies_max = int(donnees.get("vies_max", 3))
    vies = int(donnees.get("vies", 3))
    rubis = int(donnees.get("rubis", 0))
    inventaire = {}
    var sac: Dictionary = donnees.get("inventaire", {})
    for nom in sac:
        inventaire[nom] = int(sac[nom])
    coffres_ouverts.assign(donnees.get("coffres_ouverts", []))
    Aventure.reprendre(donnees.get("aventure", {}))
    Transition.changer_scene(donnees.get("salle", "res://scenes/carte.tscn"))
`, 'GDScript', 'global.gd')}<p>Dans <code>titre.gd</code> :</p>${code(`
func _ready() -> void:
    $Boutons/Continuer.disabled = not Global.a_une_sauvegarde()
    $Boutons/Jouer.grab_focus()

func _on_continuer_pressed() -> void:
    Global.charger()
`, 'GDScript', 'titre.gd')}`},
      {t: 'La statue de sauvegarde', h: `<p>Dessine une statue lumineuse (ou un terminal futuriste !). Crée sa scène sur le modèle du villageois : StaticBody2D + Sprite2D + CollisionShape2D + un Area2D <code>ZoneParole</code>. Son script commence par <code>extends StaticBody2D</code> et <code>var joueur_proche: bool = false</code>, puis reprend les deux fonctions <code>_on_zone_parole_body_entered</code> et <code>_on_zone_parole_body_exited</code> du villageois (sans la Bulle si tu n\'en veux pas). On change seulement ce qui se passe quand on appuie sur E :</p>${code(`
func _unhandled_input(event: InputEvent) -> void:
    if joueur_proche and not Global.en_dialogue and event.is_action_pressed("interagir"):
        get_viewport().set_input_as_handled()
        Global.vies = Global.vies_max     # bonus : la statue soigne !
        Global.sauvegarder()
        Dialogue.lancer(["Ta progression est gravée dans la pierre."])
`, 'GDScript', 'scripts/statue.gd')}${tip('Pour vérifier ton fichier : menu ' + E('Project', 'Projet') + ' → ' + E('Open User Data Folder', 'Ouvrir le dossier des données utilisateur') + '. Tu peux ouvrir <code>sauvegarde.json</code> avec le Bloc-notes !')}`}
    ],
    defi: {t: 'Plusieurs emplacements', h: '<p>Propose <b>3 emplacements</b> de sauvegarde (comme dans les vrais RPG) : sauvegarde_1, sauvegarde_2, sauvegarde_3.</p>', indice: 'Ajoute un paramètre : <code>func sauvegarder(numero: int)</code> et construis le nom de fichier avec <code>"user://sauvegarde_" + str(numero) + ".json"</code>. Dans le titre, un petit menu de choix avec 3 boutons.', solution: code(`
var emplacement: int = 1

func fichier() -> String:
    return "user://sauvegarde_" + str(emplacement) + ".json"

# Remplacer FICHIER par fichier() dans sauvegarder(), charger(), a_une_sauvegarde().
# Écran titre : 3 boutons « Emplacement 1/2/3 » qui font
#   Global.emplacement = n
#   puis nouvelle partie ou charger().
# Afficher dans chaque bouton les rubis de la sauvegarde (en lisant le fichier).`)},
    coffre: {t: 'Les mots de passe', h: 'Avant les sauvegardes sur cartouche, certains jeux donnaient un long <b>mot de passe</b> à noter sur papier ! En le retapant, on retrouvait sa progression. Ce guide utilise une idée similaire avec le « code de transfert » de ton profil.'},
    bilan: ['user:// est le dossier où le jeu peut écrire', 'JSON.stringify() et JSON.parse_string()', 'FileAccess pour écrire et lire un fichier']},
  {id: '4-7', num: 7, titre: 'Le menu des options', ico: 'manette', tags: ['ui', 'son', 'save'],
    resume: 'Régler le volume de la musique et des effets, et le plein écran',
    fee: "Certains joueurs aiment la musique forte, d'autres préfèrent le silence. Un bon jeu laisse le choix ! On va utiliser les <b>bus audio</b> créés dans le désert.",
    objectifs: ['Des curseurs (HSlider) pour le volume', 'Un interrupteur pour le plein écran', 'Retenir les réglages avec un ConfigFile'],
    etapes: [
      {t: 'La scène des options', h: `<p>Scène <code>options.tscn</code> (Control) avec un VBoxContainer nommé <code>VBox</code> : un Label « Musique » + un <b>HSlider</b> <code>SliderMusique</code>, un Label « Effets » + <code>SliderEffets</code>, un <b>CheckButton</b> <code>PleinEcran</code>, et un bouton <code>Retour</code>.</p><p>Pour chaque HSlider : ${E('Min Value', 'Valeur min')} = 0, ${E('Max Value', 'Valeur max')} = 1, ${E('Step', 'Pas')} = 0,05.</p>`},
      {t: 'Le code du volume', h: `${code(`
extends Control

func _ready() -> void:
    $VBox/SliderMusique.value = lire_volume("Musique")
    $VBox/SliderEffets.value = lire_volume("Effets")
    $VBox/PleinEcran.button_pressed = DisplayServer.window_get_mode() == DisplayServer.WINDOW_MODE_FULLSCREEN
    $VBox/SliderMusique.grab_focus()

func lire_volume(bus: String) -> float:
    return db_to_linear(AudioServer.get_bus_volume_db(AudioServer.get_bus_index(bus)))

func regler_volume(bus: String, valeur: float) -> void:
    AudioServer.set_bus_volume_db(AudioServer.get_bus_index(bus), linear_to_db(valeur))

func _on_slider_musique_value_changed(valeur: float) -> void:
    regler_volume("Musique", valeur)

func _on_slider_effets_value_changed(valeur: float) -> void:
    regler_volume("Effets", valeur)
    $SonTest.play()   # pour entendre le nouveau volume

func _on_plein_ecran_toggled(actif: bool) -> void:
    if actif:
        DisplayServer.window_set_mode(DisplayServer.WINDOW_MODE_FULLSCREEN)
    else:
        DisplayServer.window_set_mode(DisplayServer.WINDOW_MODE_WINDOWED)

func _on_retour_pressed() -> void:
    get_tree().change_scene_to_file("res://scenes/titre.tscn")
`, 'GDScript', 'scripts/options.gd')}${math('Les oreilles humaines n\'entendent pas le volume de façon « régulière ». Les décibels suivent une échelle spéciale (logarithmique). <code>linear_to_db()</code> transforme notre curseur simple (0 à 1) en décibels. Exemple : 0,5 donne environ −6 dB, et 0 donne « silence total ».')}`},
      {t: 'Ouvrir les options depuis le titre', h: `<p>Ajoute un bouton <code>Options</code> dans le VBoxContainer <code>Boutons</code> de l'écran titre, connecte son signal <code>pressed</code>, et écris :</p>${code(`
func _on_options_pressed() -> void:
    get_tree().change_scene_to_file("res://scenes/options.tscn")
`, 'GDScript', 'titre.gd')}<p>Teste : bouge les curseurs, la musique change de volume ! (Pour entendre le curseur des effets, ajoute à <code>options.tscn</code> un AudioStreamPlayer <code>SonTest</code> avec un petit son, sur le bus Effets.)</p>${warn('Le plein écran ne fonctionne pas toujours quand le jeu est affiché <b>dans</b> l\'éditeur (onglet ' + E('Game', 'Jeu') + '). Pour le tester, passe en fenêtre séparée avec les boutons d\'affichage de l\'onglet ' + E('Game', 'Jeu') + ' (mode ' + E('floating', 'flottant') + ' ou ' + E('disabled', 'désactivé') + ').')}`},
      {t: 'Retenir les réglages', h: `<p>Pour que les réglages soient gardés au prochain lancement, on utilise un ${E('ConfigFile', 'Fichier de configuration')}, plus simple que le JSON pour ce genre de petits réglages :</p>${code(`
const FICHIER_OPTIONS := "user://options.cfg"

func sauver_options() -> void:
    var cfg := ConfigFile.new()
    cfg.set_value("son", "musique", lire_volume("Musique"))
    cfg.set_value("son", "effets", lire_volume("Effets"))
    cfg.save(FICHIER_OPTIONS)

func charger_options() -> void:
    var cfg := ConfigFile.new()
    if cfg.load(FICHIER_OPTIONS) == OK:
        regler_volume("Musique", cfg.get_value("son", "musique", 1.0))
        regler_volume("Effets", cfg.get_value("son", "effets", 1.0))
`, 'GDScript', 'à mettre dans global.gd')}${ol(['<b>Coupe</b> les fonctions <code>lire_volume</code> et <code>regler_volume</code> de <code>options.gd</code> et colle-les dans <code>global.gd</code> (ainsi, Global peut s\'en servir au démarrage du jeu).', 'Dans <code>options.gd</code>, écris maintenant <code>Global.lire_volume(...)</code> et <code>Global.regler_volume(...)</code> à la place de <code>lire_volume(...)</code> et <code>regler_volume(...)</code>.', 'Dans <code>global.gd</code>, appelle <code>charger_options()</code> dans la fonction <code>_ready()</code> (crée-la si elle n\'existe pas encore).', 'Dans <code>options.gd</code>, enregistre les réglages quand on quitte :'])}${code(`
func _on_retour_pressed() -> void:
    Global.sauver_options()
    get_tree().change_scene_to_file("res://scenes/titre.tscn")
`, 'GDScript', 'options.gd')}`}
    ],
    coffre: {t: 'L\'accessibilité', h: 'Les options ne servent pas qu\'au confort : elles permettent à plus de gens de jouer. Sous-titres, couleurs adaptées aux daltoniens, vitesse du jeu réglable... On appelle ça l\'<b>accessibilité</b>, et c\'est devenu très important dans les jeux d\'aujourd\'hui.'},
    bilan: ['HSlider + signal value_changed', 'AudioServer et linear_to_db() pour le volume', 'ConfigFile pour retenir des réglages']},
  {id: '4-8', num: 8, titre: 'Les robots à laser', ico: 'robot', tags: ['ia', 'physique', 'code'],
    resume: 'Des projectiles, des tirs réguliers et les couches de collision',
    fee: "Les robots de Néo-Lumen ont un œil rouge... qui tire des lasers ! Pour que les lasers ne se cognent pas au robot qui les tire, tu vas découvrir un outil essentiel : les <b>couches de collision</b>.",
    objectifs: ['Créer un projectile qui avance tout droit', 'Nommer et utiliser les couches de collision', 'Un robot qui tire quand il te voit'],
    etapes: [
      {t: 'Les couches de collision', h: `<p>Chaque objet physique a deux réglages :</p>${ul(['<b>' + E('Collision Layer', 'Couche de collision') + '</b> : « je suis sur quelles couches ? » (ce que je <i>suis</i>)', '<b>' + E('Collision Mask', 'Masque de collision') + '</b> : « quelles couches est-ce que je détecte ? » (ce que je <i>vois</i>)'])}<p>Dans ${E('Project Settings', 'Paramètres du projet')} → ${E('Layer Names', 'Noms des couches')} → ${E('2D Physics', 'Physique 2D')}, nomme les couches :</p>${tbl(['Couche', 'Nom', 'Qui est dessus ?'], [['1', 'monde', 'murs, tuiles, statues, coffres'], ['2', 'joueur', 'le héros'], ['3', 'ennemis', 'slimes, scarabées, robots'], ['4', 'tirs', 'lasers, javelots']])}${fig(`<svg viewBox="0 0 300 80" width="300" style="font-family:Pixelify,sans-serif"><rect width="300" height="80" fill="#fffdf4"/><text x="10" y="20" font-size="12">Laser : Layer = 4 · Mask = 1 + 2</text>${[1, 2, 3, 4].map(n => `<rect x="${20 + n * 50}" y="34" width="36" height="30" rx="4" fill="${n <= 2 ? '#4fd65a' : '#ddd'}" stroke="#1d1530" stroke-width="2"/><text x="${38 + n * 50}" y="54" text-anchor="middle" font-size="12">${n}</text>`).join('')}<text x="290" y="76" text-anchor="end" font-size="9" fill="#555">vert = détecté</text></svg>`, 'Le laser détecte le monde et le joueur, mais pas les ennemis')}`},
      {t: 'Régler chaque objet', h: `${tbl(['Objet', E('Collision Layer', 'Couche'), E('Collision Mask', 'Masque')], [['Tuiles (Physics Layer du TileSet)', '1', '—'], ['Héros', '2', '1, 3'], ['Ennemis', '3', '1, 2'], ['ZoneDegats des ennemis', '—', '2'], ['Épée du héros', '—', '1, 3'], ['Laser (et le javelot du monde 3)', '4', '1, 2'], ['<b>Toutes les zones qui cherchent le héros</b> : Passage, Porte, Rubis, Trésor, Pancarte, Potion, ZoneParole, ZoneOuverture, ZoneVision...', '—', '<b>2</b>']])}${warn('Très important : avant ce monde, le héros était sur la couche 1, comme tout le monde. Maintenant qu\'il est sur la couche <b>2</b>, une zone qui ne regarde que la couche 1 ne le voit plus ! Ouvre chacune de tes scènes (passage, rubis, trésor, pancarte, potion, porte, villageois, coffre, statue, scarabée, guerrier...) et coche la case <b>2</b> dans le ' + E('Collision Mask', 'Masque') + ' de leurs Area2D. Ensuite, lance le jeu et vérifie : les rubis se ramassent, les portes marchent, les villageois parlent.')}${info('Clique sur les petites cases numérotées dans l\'' + E('Inspector', 'Inspecteur') + ' (section ' + E('Collision', 'Collision') + ') pour les allumer ou les éteindre. Survole-les : Godot affiche le nom que tu leur as donné !')}`},
      {t: 'Le laser', h: `<p>Scène <code>laser.tscn</code> : Area2D (Layer 4, Mask 1 et 2) + Sprite2D + CollisionShape2D + <b>VisibleOnScreenNotifier2D</b>.</p>${code(`
extends Area2D

var direction := Vector2.RIGHT
@export var vitesse: float = 140.0

func _ready() -> void:
    rotation = direction.angle()   # le laser pointe dans sa direction

func _physics_process(delta: float) -> void:
    position += direction * vitesse * delta

func _on_body_entered(body: Node2D) -> void:
    if body.has_method("prendre_degats"):
        body.prendre_degats(1, global_position)
    queue_free()

func _on_visible_on_screen_notifier_2d_screen_exited() -> void:
    queue_free()   # sorti de l'écran : on le supprime
`, 'GDScript', 'scripts/laser.gd')}${math('<code>position += direction * vitesse * delta</code> : à chaque image, le laser avance de 140 × 1/60 ≈ 2,3 pixels. En une seconde (60 images), il parcourt 140 pixels. Multiplier par <code>delta</code> rend la vitesse identique sur un PC rapide ou lent !')}`},
      {t: 'Le robot tireur', h: `<p>Le robot reprend la ZoneVision du scarabée, plus un <b>Timer</b> <code>TimerTir</code> (1,5 s) :</p>${code(`
extends CharacterBody2D

const LASER = preload("res://scenes/laser.tscn")
@export var vie: int = 3
var cible: Node2D = null

func _on_zone_vision_body_entered(body: Node2D) -> void:
    if body.is_in_group("joueur"):
        cible = body
        $TimerTir.start()
        $Oeil.modulate = Color(3, 0.3, 0.3)   # l'œil s'allume !

func _on_zone_vision_body_exited(body: Node2D) -> void:
    if body == cible:
        cible = null
        $TimerTir.stop()
        $Oeil.modulate = Color.WHITE

func _on_timer_tir_timeout() -> void:
    if cible == null:
        return
    var l := LASER.instantiate()
    l.position = position
    l.direction = global_position.direction_to(cible.global_position)
    get_parent().add_child(l)
    $SonLaser.play()
`, 'GDScript', 'scripts/robot.gd')}${tip('L\'œil (<code>$Oeil</code>) est un petit Sprite2D séparé, dessiné en rouge par-dessus le robot. Comme ça, on peut le faire briller tout seul. Ajoute aussi <code>subir_coup</code> et <code>mourir</code> comme pour les autres ennemis !')}${fee('Bravo {PSEUDO} ! Ton jeu a maintenant un écran titre, une pause, des sauvegardes, des options et des robots tireurs. C\'est un <b>vrai jeu complet</b>. OMEGA-7 t\'attend au sommet de la tour...')}`},
      {t: 'Point de contrôle : le grimoire Global', h: `<p>Ton script <code>global.gd</code> est devenu le cerveau de ton jeu : vies, rubis, inventaire, sauvegarde et options. Vérifie qu\'il ne manque rien :</p>${controle('global.gd à la fin du monde 4', CK_GLOBAL_4, 'scripts/global.gd')}${warn('Un script ne peut avoir qu\'<b>une seule</b> fonction <code>_ready()</code>. Si tu en as écrit deux dans <code>global.gd</code>, Godot affiche une erreur : regroupe leur contenu dans une seule.')}`}
    ],
    defi: {t: 'La salve de 3 tirs', h: '<p>Le robot tire <b>3 lasers en éventail</b> (un droit devant, un légèrement à gauche, un légèrement à droite).</p>', indice: 'Fais une boucle sur 3 angles : −0,3, 0, +0,3 (en radians). <code>direction.rotated(angle)</code> tourne un vecteur.', solution: code(`
func _on_timer_tir_timeout() -> void:
    if cible == null:
        return
    var vise := global_position.direction_to(cible.global_position)
    for angle in [-0.3, 0.0, 0.3]:
        var l := LASER.instantiate()
        l.position = position
        l.direction = vise.rotated(angle)
        get_parent().add_child(l)`) + '<p>0,3 radian ≈ 17 degrés (1 radian ≈ 57°).</p>'},
    coffre: {t: 'Les jeux de « bullet hell »', h: 'Il existe des jeux où l\'écran est rempli de centaines de tirs ennemis formant de jolis motifs ! On les appelle des <i>bullet hell</i> (l\'enfer des balles). Le secret de leurs motifs : des boucles et des angles, exactement comme ta salve.'},
    bilan: ['Collision Layer = ce que je suis, Mask = ce que je vois', 'Un projectile avance de direction × vitesse × delta', 'VisibleOnScreenNotifier2D pour nettoyer ce qui sort de l\'écran']}
  ],
  quiz: [
    {q: 'Pourquoi met-on Antialiasing = None sur une police pixel art ?', c: ['Pour qu\'elle soit plus grosse', 'Pour que les lettres restent nettes, sans flou', 'Pour changer sa couleur', 'Pour l\'écrire en gras'], ok: 1, e: 'L\'anticrénelage lisse les bords : très bien pour les polices normales, mais il rend le pixel art flou.'},
    {q: 'Quel signal sonne quand on clique sur un Button ?', c: ['body_entered', 'pressed', 'timeout', 'value_changed'], ok: 1, e: 'pressed() est émis quand le bouton est activé (souris, clavier ou manette).'},
    {q: 'Pour que le menu pause fonctionne pendant la pause, son Process Mode doit être...', c: ['Inherit', 'Disabled', 'Always', 'Pausable'], ok: 2, e: 'Always : il fonctionne toujours, même quand get_tree().paused est vrai.'},
    {q: 'Où le jeu a-t-il le droit d\'écrire sa sauvegarde ?', c: ['res://', 'user://', 'Dans le dossier Windows', 'Sur internet'], ok: 1, e: 'user:// est le dossier réservé au jeu sur l\'ordinateur du joueur.'},
    {q: 'Que fait JSON.stringify(donnees) ?', c: ['Il transforme les données en texte', 'Il supprime les données', 'Il chiffre les données', 'Il envoie les données sur internet'], ok: 0, e: 'stringify = « transformer en chaîne de caractères » (du texte qu\'on peut écrire dans un fichier).'},
    {q: 'Que fait play_backwards("fondu") ?', c: ['Il joue l\'animation à l\'envers', 'Il la joue deux fois', 'Il la supprime', 'Il la met en pause'], ok: 0, e: 'Une seule animation suffit pour le fondu au noir et le retour à la lumière.'},
    {q: 'Le laser est sur la couche 4 avec le masque 1 et 2. Que détecte-t-il ?', c: ['Les ennemis seulement', 'Le monde et le joueur', 'Rien du tout', 'Uniquement les autres lasers'], ok: 1, e: 'Le masque dit ce qu\'on « voit » : couche 1 (monde) et 2 (joueur).'},
    {q: 'Pourquoi multiplie-t-on la vitesse par delta ?', c: ['Pour aller plus vite', 'Pour que la vitesse soit la même sur un PC rapide ou lent', 'C\'est juste une décoration', 'Pour économiser la mémoire'], ok: 1, e: 'delta est le temps écoulé entre deux images : on avance donc d\'une distance proportionnelle au temps.'}
  ]
};
