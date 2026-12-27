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
      {t: 'La nuit n\'est pas noire', h: `<p>Regarde une ville la nuit : les murs sont violets, et les lumières explosent. Range ces couleurs dans une palette « Néon ».</p>
        ${M.schema('px_nuit', ['Quatre violets sombres, pour les murs et le ciel.', 'Quatre couleurs vives, pour les néons. À utiliser par petites touches !'])}
        ${tip('Les codes : <code>#120a2a</code>, <code>#2c1554</code>, <code>#3b1d6e</code>, <code>#5a2aa0</code>, puis <code>#ff5ec8</code>, <code>#62e6ff</code>, <code>#ffd84a</code>, <code>#e8e8ff</code>.')}`},
      {t: 'Le secret du damier', h: `<p>Pour passer d'une couleur à l'autre en douceur, mélange-les en <b>damier</b>. De loin, ton œil croit voir une troisième couleur. Ça s'appelle le <b>tramage</b>.</p>${fig(`<svg viewBox="0 0 48 12" width="288" shape-rendering="crispEdges" style="border:2px solid #1d1530">${(() => { let r = ''; for (let x = 0; x < 48; x++) for (let y = 0; y < 12; y++) { const z = x < 12 ? 0 : x < 24 ? ((x + y) % 4 === 0 ? 1 : 0) : x < 36 ? ((x + y) % 2) : ((x + y) % 4 === 0 ? 0 : 1); r += `<rect x="${x}" y="${y}" width="1" height="1" fill="${z ? '#5a2aa0' : '#120a2a'}"/>`; } return r; })()}</svg>`, 'Du sombre au violet, avec seulement deux couleurs')}<p>Essaie sur un carré de 16 × 16 : du sombre en haut, du violet en bas, et un damier au milieu.</p>${vois('recule d\'un mètre. Le damier disparaît, et il reste un joli dégradé.')}`},
      {t: 'Allume un néon', h: `${ol(['Dessine une petite enseigne rose sur son propre calque : une flèche, une étoile, une pizza...', 'Menu ' + E('Effects', 'Effets') + ' → ' + E('Procedural', 'Procédural') + ' → ' + E('Outline', 'Contour') + '.', 'À côté de ' + E('Fill with color:', 'Remplir avec la couleur :') + ', choisis un rose plus clair, puis clique sur ' + E('OK', 'OK') + '.'])}
        ${M.schema('px_neon', ['L\'enseigne toute simple.', 'La couleur du contour.', 'Avec le contour clair : elle a l\'air allumée !'])}
        ${info('Le menu ' + E('Effects', 'Effets') + ' cache d\'autres surprises, comme ' + E('Drop Shadow', 'Ombre portée') + ', juste en dessous. Essaie-les tous : ' + K('Ctrl', 'Z') + ' annule.')}`},
      {t: 'Une rue, tout de suite', h: `${ol(['Toile de <b>64 × 32</b>. Remplis tout avec du trottoir.', 'Change trois cases : la route, le mur de la tour, une vitre allumée.', 'Exporte <code>tuiles_ville.png</code>, ajoute-la à ton TileSet et peins une première rue.'])}
        ${vois('Néo-Lumen existe déjà ! Ajoute les vitres éteintes, les néons et les grilles quand tu en auras envie.')}`},
      {t: 'Un robot pas très rassurant', h: `<p>Dessine deux images, plus un petit laser :</p>${ul(['un robot de <b>16 × 16</b>, avec un seul œil rouge, bien visible', 'un laser de <b>8 × 4</b>, tout droit, très lumineux'])}<div class="center">${spriteSVG('robot', 96)}</div>${tip('Des angles, un seul œil, des mouvements saccadés : c\'est ce qui rend un robot inquiétant.')}`}
    ],
    coffre: {t: 'Les néons du cinéma', h: 'L\'ambiance « ville de nuit avec des néons roses et bleus » vient de films de science-fiction des années 80. Les artistes de jeux vidéo appellent ce style le <i>cyberpunk</i> ou la <i>synthwave</i>.'},
    bilan: ['Palette de nuit : sombres + néons', 'Le tramage mélange deux couleurs en damier', 'Les effets de calque se règlent sans abîmer le dessin']},
  {id: '4-2', num: 2, titre: 'Une police pixel et un thème', ico: 'parchemin', tags: ['ui'],
    resume: 'Importer une police pixel art et créer un thème pour toute l\'interface',
    fee: "Ton jeu utilise la police que j'avais sous la main. Et si tu choisissais la tienne ? On va installer une autre police rétro et créer un <b>thème</b> : une feuille de style qui habille tous les boutons et les textes d'un coup.",
    objectifs: ['Importer une police pixel art sans flou', 'Créer un Theme', 'L\'appliquer à tout le projet'],
    etapes: [
      {t: 'Choisis ton écriture', h: `${ol(['Avec un adulte, va sur <b>Google Fonts</b> et cherche « pixel ». Par exemple : <b>Pixelify Sans</b>, ou <b>Press Start 2P</b>.', 'Télécharge le fichier <code>.ttf</code>.', 'Dans Godot, crée un dossier <code>polices</code> et glisse-le dedans.'])}<p class="center" style="font-family:Pixelify;font-size:26px">Pixelify Sans</p><p class="center" style="font-family:Press;font-size:18px">Press Start 2P</p>${warn('Gratuit ne veut pas toujours dire « libre ». Ces deux-là ont une licence OFL : tu peux les mettre dans ton jeu.')}`},
      {t: 'Des lettres bien nettes', h: `<p>Godot adoucit les lettres. Pour du pixel art, c'est flou, et c'est moche. Clique sur ta police, puis va dans l'onglet ${E('Import', 'Importer')} :</p>
        ${M.schema('import_police', [E('Antialiasing', 'Anticrénelage') + ' : None.', E('Hinting', 'Optimisation') + ' : None.', E('Subpixel Positioning', 'Positionnement sous-pixel') + ' : Disabled.', 'Clique sur ' + E('Reimport', 'Réimporter') + ', sinon rien ne change.'])}
        ${tip('Il te manque une case ? Fais descendre la liste avec la molette.')}
        ${info('Une police pixel a une taille préférée, souvent 8 ou 16. Garde-la, ou double-la.')}`},
      {t: 'Une tenue pour tout le jeu', h: `<p>Un <b>thème</b> habille tous tes textes et tes boutons d'un coup.</p>${ol(['Clic droit sur <code>polices</code> → ' + E('Create New', 'Créer nouveau') + ' → ' + E('Resource...', 'Ressource...') + ' → <b>Theme</b>. Nom : <code>theme_jeu.tres</code>.', 'Double-clique dessus et règle ces deux cases :'])}
        ${M.schema('theme_jeu', ['Glisse ta police ici.', '8 ou 16, selon ta police.'])}`},
      {t: 'Tout le monde s\'habille', h: `<p>Menu ${E('Project', 'Projet')} → ${E('Project Settings...', 'Paramètres du projet...')} → ${E('General', 'Général')}, puis cherche <b>theme</b> :</p>
        ${M.schema('theme_projet', ['Tape <code>theme</code> dans la recherche.', 'À gauche, sous GUI, clique sur <b>Theme</b>.', 'Sur la ligne <b>Custom</b>, clique sur le dossier et choisis <code>theme_jeu.tres</code>.'])}
        ${vois('lance le jeu : le compteur et les villageois ont changé d\'écriture. Un seul réglage !')}
        ${tip('Ton compteur de rubis est illisible ? Il a gardé une toute petite taille. Dans <code>hud.tscn</code>, clique sur <code>LabelRubis</code> → ' + E('Theme Overrides', 'Surcharges du thème') + ' → ' + E('Font Sizes', 'Tailles de police') + ', et mets la taille de ta police.')}`},
      {t: 'Des boutons à ton goût', h: `<p>Dans l'éditeur de thème, en bas, clique sur le petit <b>＋</b> à côté de <b>Type:</b> et choisis <b>Button</b>. Puis, pour chaque état, crée un <b>StyleBoxFlat</b> :</p>
        ${M.schema('jeu_boutons', [E('normal', 'normal') + ' : fond violet, bordure bleue de 1 pixel.', E('hover', 'survol') + ' : plus clair, quand la souris passe dessus.', E('pressed', 'appuyé') + ' : plus sombre, quand on clique.'])}
        ${tip('Garde des coins à 0. Des coins ronds et du pixel art, ça ne va pas ensemble.')}`}
    ],
    coffre: {t: 'Une police faite main', h: 'Certains créateurs dessinent leur propre police lettre par lettre en pixel art ! Godot sait lire une image avec toutes les lettres alignées : c\'est le format ' + E('Font Data (Image Font)', 'Police à partir d\'image') + '. Un défi pour plus tard ?'},
    bilan: ['Vérifier la licence d\'une police', 'Import : Antialiasing None pour des lettres nettes', 'Un Theme habille toute l\'interface d\'un coup']},
  {id: '4-3', num: 3, titre: "L'écran titre", ico: 'etoile', tags: ['ui', 'code'],
    resume: 'Un menu avec des boutons Jouer, Continuer et Quitter',
    fee: "Le premier écran que verra un joueur, c'est ton <b>écran titre</b>. Il doit donner envie ! On va créer un menu avec le nom de ton jeu, « {JEU} », et des boutons qu'on peut utiliser à la souris et au clavier.",
    objectifs: ['Créer une scène d\'interface (Control)', 'Utiliser le signal pressed des boutons', 'Faire de l\'écran titre la scène principale'],
    etapes: [
      {t: 'Une affiche pour ton jeu', h: `${ol(['Nouvelle scène → <b>' + E('User Interface', 'Interface utilisateur') + '</b>. Renomme le node en <code>Titre</code>.', 'Ajoute un <b>TextureRect</b> nommé <code>Fond</code> avec une belle image de 320 × 180.', 'Ajoute un <b>Label</b> nommé <code>NomDuJeu</code>, bien grand. Écris « {JEU} ».', 'Sauvegarde : <code>scenes/titre.tscn</code>.'])}
        ${M.schema('plein_ecran', ['Clique sur <code>Fond</code>. <code>Titre</code>, lui, remplit déjà tout l\'écran.', 'Au-dessus de la vue, clique sur le rond vert avec une croix.', 'Prends le dernier carré, en bas à droite : c\'est ' + E('Full Rect', 'Rectangle complet') + '. L\'image remplit tout l\'écran.'])}`},
      {t: 'Trois boutons', h: `${ol(['Ajoute à <code>Titre</code> un <b>VBoxContainer</b> nommé <code>Boutons</code>.', 'Ajoute-lui un <b>Button</b> nommé <code>Jouer</code>, et écris « Jouer » dans ' + E('Text', 'Texte') + '.', 'Clic droit sur <code>Jouer</code> → ' + E('Duplicate', 'Dupliquer') + ', deux fois. Puis change les noms et les textes : <code>Continuer</code>, <code>Quitter</code>.'])}
        ${M.schema('jeu_titre', ['Le nom de ton jeu.', 'Les trois boutons, rangés par le VBoxContainer.'])}
        ${vois('lance la scène avec ' + I('clap') + ' : ton écran titre. Les boutons s\'enfoncent, mais ne font rien.')}`},
      {t: 'Quitter, le plus simple', h: `<p>Attache un script à <code>Titre</code>, puis connecte le signal <code>pressed</code> de <code>Quitter</code>.</p>
        ${M.schema('signal_bouton', ['Choisis le bouton.', '<code>pressed()</code> : ce signal sonne quand on clique.'])}
        ${code(`
extends Control

func _ready() -> void:
    $Boutons/Jouer.grab_focus()   # le clavier commence ici

func _on_quitter_pressed() -> void:
    get_tree().quit()
`, 'GDScript', 'scripts/titre.gd')}
        ${vois('Quitter ferme le jeu. Et avec les flèches et ' + K('Entrée') + ', tout marche sans souris.')}`},
      {t: 'Jouer, pour de vrai', h: `<p>Une nouvelle partie doit tout remettre à zéro. C'est un travail pour le grimoire :</p>
        ${code(`
var coffres_ouverts: Array[String] = []   # sauf si tu l'as déjà (défi 3-5)

func nouvelle_partie() -> void:
    vies_max = 3
    vies = vies_max
    rubis = 0
    inventaire = {}
    coffres_ouverts = []
    porte_arrivee = ""
    Aventure.recommencer()   # les salles redeviennent grises
`, 'GDScript', 'global.gd')}
        <p>Connecte le <code>pressed</code> de <code>Jouer</code> :</p>
        ${code(`
func _on_jouer_pressed() -> void:
    Global.nouvelle_partie()
    get_tree().change_scene_to_file("res://scenes/carte.tscn")
`, 'GDScript', 'scripts/titre.gd')}
        ${vois('Jouer t\'envoie sur la carte, et l\'histoire recommence au début. <code>Continuer</code> attendra la séance 6.')}`},
      {t: 'Le premier écran', h: `<p>Ton jeu doit s'ouvrir sur ce titre.</p>
        ${M.schema('scene_principale', ['Clic droit sur <code>titre.tscn</code>.', 'Prends ' + E('Set as Main Scene', 'Définir comme scène principale') + ' : c\'est elle qui s\'ouvrira avec ' + I('jouer') + '.'])}
        ${vois('lance le jeu avec ' + I('jouer') + ' : le titre apparaît en premier. On dirait un vrai jeu, non ? 🎬')}`},
      {t: 'Un titre qui flotte', h: `<p>Ajoute ces trois lignes à la fin de <code>_ready</code> :</p>
        ${code(`
    var t := create_tween().set_loops()
    t.tween_property($NomDuJeu, "position:y", $NomDuJeu.position.y - 4, 1.0).set_trans(Tween.TRANS_SINE)
    t.tween_property($NomDuJeu, "position:y", $NomDuJeu.position.y, 1.0).set_trans(Tween.TRANS_SINE)
`, 'GDScript', 'scripts/titre.gd')}
        ${vois('le nom de ton jeu monte et descend, comme un bateau sur l\'eau.')}
        ${info('<code>TRANS_SINE</code> rend le mouvement doux. Enlève-le pour comparer : on dirait un ascenseur.')}`}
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
      {t: 'Le voile et les boutons', h: `${ol(['Nouvelle scène : un <b>CanvasLayer</b> nommé <code>MenuPause</code>, avec ' + E('Layer', 'Couche') + ' = 5.', 'Ajoute un <b>ColorRect</b> noir, à moitié transparent, en ' + E('Full Rect', 'Rectangle complet') + '.', 'Ajoute un <b>VBoxContainer</b> au milieu, avec un Label « PAUSE » et deux boutons : <code>Reprendre</code> et <code>Titre</code>.', 'Sauvegarde : <code>scenes/menu_pause.tscn</code>.'])}
        ${M.schema('jeu_pause', ['Le voile : on devine le jeu derrière.', 'Le menu, par-dessus.'])}`},
      {t: 'Stop !', h: `<p>Crée l'action <code>pause</code>, avec les touches <b>Échap</b> et <b>P</b>. Puis le script du menu :</p>
        ${code(`
extends CanvasLayer

func _ready() -> void:
    hide()

func _unhandled_input(event: InputEvent) -> void:
    if event.is_action_pressed("pause"):
        basculer()

func basculer() -> void:
    get_tree().paused = not get_tree().paused
    visible = get_tree().paused
`, 'GDScript', 'scripts/menu_pause.gd')}
        <p>Glisse <code>menu_pause.tscn</code> dans <code>hud.tscn</code>. Le HUD est partout, donc la pause aussi.</p>
        ${vois('P : tout s\'arrête. P encore : ... rien. Le jeu est coincé ! Ferme-le, on va comprendre.')}
        ${info('<code>not</code> inverse : vrai devient faux, et faux devient vrai. Une seule touche suffit pour les deux sens.')}`},
      {t: 'Le menu ne dort jamais', h: `<p>La pause endort <b>tout</b>, même le menu qui devrait nous réveiller. Il faut faire une exception. Clique sur <code>MenuPause</code>, puis dans l'${E('Inspector', 'Inspecteur')} :</p>
        ${M.schema('mode_always', ['Ouvre ' + E('Process', 'Traitement') + '.', 'Choisis <b>Always</b> : ce node marche toujours, même en pause.'])}
        ${vois('P, P, P : pause, jeu, pause. Cette fois, ça marche.')}`},
      {t: 'Reprendre, ou partir', h: `<p>Connecte le <code>pressed</code> des deux boutons :</p>
        ${code(`
func basculer() -> void:
    get_tree().paused = not get_tree().paused
    visible = get_tree().paused
    if visible:
        $VBoxContainer/Reprendre.grab_focus()

func _on_reprendre_pressed() -> void:
    basculer()

func _on_titre_pressed() -> void:
    get_tree().paused = false
    get_tree().change_scene_to_file("res://scenes/titre.tscn")
`, 'GDScript', 'scripts/menu_pause.gd')}
        ${vois('le menu marche à la souris et au clavier.')}
        ${warn('<code>paused = false</code> avant de partir, c\'est important. Sinon, l\'écran titre serait endormi lui aussi !')}`},
      {t: 'Et la musique ?', h: `<p>À toi de choisir ce qui se passe pendant la pause. Clique sur <code>Musique</code>, puis ${E('Process', 'Traitement')} → ${E('Mode', 'Mode')} :</p>${tbl(['Réglage', 'Pendant la pause'], [[E('Inherit', 'Hériter'), 'la musique s\'arrête, comme le reste'], ['Always', 'elle continue']])}
        ${tip('L\'onglet ' + E('Game', 'Jeu') + ' de Godot a aussi un bouton ⏸. Lui, il arrête tout le moteur : ce n\'est pas ta pause à toi.')}`}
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
      {t: 'Un grand voile noir', h: `${ol(['Nouvelle scène : un <b>CanvasLayer</b> nommé <code>Transition</code>. ' + E('Layer', 'Couche') + ' = 100, et ' + E('Process', 'Traitement') + ' → ' + E('Mode', 'Mode') + ' = Always.', 'Ajoute un <b>ColorRect</b> nommé <code>Voile</code>, noir, en ' + E('Full Rect', 'Rectangle complet') + '. Règle sa transparence (A) à <b>0</b>.', 'Ajoute un <b>AnimationPlayer</b>, et sauvegarde : <code>scenes/transition.tscn</code>.'])}
        ${M.schema('voile', ['Le voile, invisible au départ.', 'Celui qui va l\'animer.', 'Dans ' + E('Mouse', 'Souris') + ', mets ' + E('Filter', 'Filtre') + ' sur <b>Ignore</b> : le voile ne bloque pas la souris.'])}`},
      {t: 'Deux photos, un film', h: `<p>Tu donnes le début et la fin, et l'<b>AnimationPlayer</b> invente tout ce qu'il y a entre les deux.</p>${ol(['Clique sur <code>AnimationPlayer</code>. En bas : ' + E('Animation', 'Animation') + ' → ' + E('New...', 'Nouvelle...') + '. Nom : <code>fondu</code>.', 'Règle la durée sur <b>0,3</b> seconde.', 'Clique sur <code>Voile</code>. À 0 seconde, clique sur la petite clé, à droite de ' + E('Color', 'Couleur') + '. Si Godot demande une confirmation, réponds ' + E('Create', 'Créer') + '.', 'Va à 0,3 seconde. Mets la transparence (A) au maximum, et reclique sur la clé.'])}
        ${M.schema('cles_fondu', ['La durée du film, à côté du petit chronomètre.', 'Première photo : invisible. Chaque photo est un petit carré de couleur.', 'Dernière photo : tout noir.', 'La clé qui prend la photo.'])}
        ${vois('appuie sur ▶ dans ce panneau : la vue devient noire en douceur.')}`},
      {t: 'Rideau !', h: `<p>Attache un script à <code>Transition</code>. Il ferme le rideau, change le décor, puis rouvre :</p>
        ${code(`
extends CanvasLayer

func changer_scene(chemin: String) -> void:
    get_tree().paused = true                   # personne ne bouge
    $AnimationPlayer.play("fondu")
    await $AnimationPlayer.animation_finished
    get_tree().change_scene_to_file(chemin)
    $AnimationPlayer.play_backwards("fondu")   # le même film, à l'envers
    await $AnimationPlayer.animation_finished
    get_tree().paused = false
`, 'GDScript', 'scripts/transition.gd')}
        <p>Ajoute <code>transition.tscn</code> dans ${E('Autoload', 'Chargement automatique')}, comme <code>dialogue.tscn</code>. La ligne doit s'appeler <code>Transition</code>.</p>`},
      {t: 'Dans tes portes', h: `<p>Dans <code>porte.gd</code>, une seule ligne change, la dernière :</p>
        ${code(`
func _on_body_entered(body: Node2D) -> void:
    if body.is_in_group("joueur"):
        Global.porte_arrivee = arrivee
        Transition.changer_scene(scene_cible)
`, 'GDScript', 'scripts/porte.gd')}
        ${vois('passe une porte : la salle s\'éteint, et la suivante s\'allume. Quelle classe ! 🌑')}`},
      {t: 'Et partout ailleurs', h: `<p>Pour les passages de la carte, change la fin de <code>aventure.gd</code> :</p>
        ${code(`
func aller(scene: String) -> void:
    venu_de = get_tree().current_scene.scene_file_path
    Transition.changer_scene(scene)
`, 'GDScript', 'aventure.gd')}
        <p>Et pour l'écran titre :</p>
        ${code(`
func _on_jouer_pressed() -> void:
    Global.nouvelle_partie()
    Transition.changer_scene("res://scenes/carte.tscn")
`, 'GDScript', 'scripts/titre.gd')}
        ${vois('plus aucun changement brutal, du titre jusqu\'au temple.')}
        ${tip('Un rond qui se ferme, un écran qui glisse... Ajoute d\'autres animations quand tu veux.')}`}
    ],
    coffre: {t: 'L\'animation de tout', h: 'L\'AnimationPlayer peut animer <b>n\'importe quelle</b> propriété : position, couleur, texte, volume, et même appeler des fonctions à un moment précis ! C\'est avec lui qu\'on fait les cinématiques (on s\'en servira dans la citadelle finale).'},
    bilan: ['AnimationPlayer + images clés 🔑', 'play_backwards() pour jouer à l\'envers', 'Un Autoload Transition réutilisable']},
  {id: '4-6', num: 6, titre: 'Sauvegarder la partie', ico: 'parchemin', tags: ['save', 'code'],
    resume: 'Écrire et lire un fichier de sauvegarde en JSON',
    fee: "Perdre tous ses souvenirs d'un coup : c'est arrivé à Néo-Lumen, et ça n'arrivera pas à ton jeu ! Aujourd'hui, il va écrire un <b>fichier de sauvegarde</b> sur le disque, et le relire pour continuer la partie.",
    objectifs: ['Comprendre le dossier user:// et le format JSON', 'Écrire la fonction sauvegarder()', 'Écrire la fonction charger() et le bouton Continuer'],
    etapes: [
      {t: 'Écrire pour se souvenir', h: `<p>Quand tu fermes le jeu, le grimoire s'efface aussi. Il faut écrire sur le <b>disque</b> de l'ordinateur.</p>
        ${M.schema('idee_json', ['Le grimoire, dans la mémoire du jeu.', 'On le transforme en texte.', 'On range ce texte dans un fichier.'])}
        ${info('Ce texte est du ' + G('JSON', 'json') + ' : les humains et les ordinateurs savent le lire. Et <code>user://</code> est le dossier où ton jeu a le droit d\'écrire.')}`},
      {t: 'Une première ligne sur le disque', h: `<p>On commence avec deux choses seulement :</p>
        ${code(`
const FICHIER := "user://sauvegarde.json"

func sauvegarder() -> void:
    var donnees := {
        "rubis": rubis,
        "vies": vies,
    }
    var f := FileAccess.open(FICHIER, FileAccess.WRITE)
    f.store_string(JSON.stringify(donnees, "\\t"))
    print("Partie sauvegardée !")
`, 'GDScript', 'global.gd')}`},
      {t: 'La statue qui se souvient', h: `<p>Il faut un endroit pour sauvegarder. Dessine une statue lumineuse, ou un vieil ordinateur. Copie <code>villageois.tscn</code> en <code>statue.tscn</code>, supprime sa <code>Bulle</code>, et donne-lui ce script :</p>
        ${code(`
extends StaticBody2D

var joueur_proche: bool = false

func _on_zone_parole_body_entered(body: Node2D) -> void:
    if body.is_in_group("joueur"):
        joueur_proche = true

func _on_zone_parole_body_exited(body: Node2D) -> void:
    if body.is_in_group("joueur"):
        joueur_proche = false

func _unhandled_input(event: InputEvent) -> void:
    if joueur_proche and not Global.en_dialogue and event.is_action_pressed("interagir"):
        get_viewport().set_input_as_handled()
        Global.vies = Global.vies_max     # en cadeau, elle soigne !
        Global.sauvegarder()
        Dialogue.lancer(["Ta progression est gravée dans la pierre."])
`, 'GDScript', 'scripts/statue.gd')}
        ${vois('parle à la statue. Puis menu ' + E('Project', 'Projet') + ' → ' + E('Open User Data Folder', 'Ouvrir le dossier des données utilisateur') + ', et ouvre <code>sauvegarde.json</code> avec le Bloc-notes : tes rubis sont écrits là !')}`},
      {t: 'Le bouton Continuer', h: `<p>Maintenant, on relit le fichier. Toujours dans le grimoire :</p>
        ${code(`
func a_une_sauvegarde() -> bool:
    return FileAccess.file_exists(FICHIER)

func charger() -> void:
    if not a_une_sauvegarde():
        return
    var f := FileAccess.open(FICHIER, FileAccess.READ)
    var donnees = JSON.parse_string(f.get_as_text())
    vies = int(donnees.get("vies", 3))
    rubis = int(donnees.get("rubis", 0))
    Transition.changer_scene("res://scenes/carte.tscn")
`, 'GDScript', 'global.gd')}
        <p>Dans <code>titre.gd</code>, connecte le bouton <code>Continuer</code> :</p>
        ${code(`
func _on_continuer_pressed() -> void:
    Global.charger()
`, 'GDScript', 'scripts/titre.gd')}
        <p>Et ajoute cette ligne au début de son <code>_ready</code>, pour griser le bouton s'il n'y a rien à continuer :</p>
        ${code(`
    $Boutons/Continuer.disabled = not Global.a_une_sauvegarde()
`, 'GDScript', 'scripts/titre.gd')}
        ${vois('ferme le jeu, relance-le, clique sur Continuer. Tes rubis sont revenus d\'entre les morts !')}`},
      {t: 'N\'oublie rien', h: `<p>Il manque la salle, le sac, les coffres et l'histoire. Complète la liste :</p>
        ${code(`
func sauvegarder() -> void:
    var donnees := {
        "salle": get_tree().current_scene.scene_file_path,
        "rubis": rubis,
        "vies": vies,
        "vies_max": vies_max,
        "inventaire": inventaire,
        "coffres_ouverts": coffres_ouverts,
        "aventure": Aventure.souvenirs(),   # les salles finies
    }
    var f := FileAccess.open(FICHIER, FileAccess.WRITE)
    f.store_string(JSON.stringify(donnees, "\\t"))
    print("Partie sauvegardée !")
`, 'GDScript', 'global.gd')}
        ${vois('sauvegarde encore, et rouvre le fichier : tout ton voyage tient dans quelques lignes.')}`},
      {t: 'Tout relire', h: `<p>Ce qui est écrit doit être relu, dans le même ordre :</p>
        ${code(`
func charger() -> void:
    if not a_une_sauvegarde():
        return
    var f := FileAccess.open(FICHIER, FileAccess.READ)
    var donnees = JSON.parse_string(f.get_as_text())
    if typeof(donnees) != TYPE_DICTIONARY:
        print("Sauvegarde abîmée...")
        return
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
`, 'GDScript', 'global.gd')}
        ${vois('Continuer te ramène dans la bonne salle, avec tes clés, tes rubis et tes couleurs.')}
        ${info('Pourquoi <code>int(...)</code> ? Le JSON écrit tous les nombres avec une virgule. On remet 3,0 en 3.')}`}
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
      {t: 'Une page d\'options', h: `${ol(['Nouvelle scène ' + E('User Interface', 'Interface utilisateur') + ', nommée <code>Options</code>.', 'Ajoute un <b>VBoxContainer</b> nommé <code>VBox</code>, avec un Label « Musique », un <b>HSlider</b> nommé <code>SliderMusique</code>, et un bouton <code>Retour</code>.', 'Règle le curseur comme ci-dessous, puis sauvegarde : <code>scenes/options.tscn</code>.'])}
        ${M.schema('curseur', ['Tout à gauche : 0, le silence.', 'Tout à droite : 1, le volume normal.', 'Il avance par petits pas.'])}
        <p>Dans l'écran titre, ajoute un bouton <code>Options</code> et connecte-le :</p>
        ${code(`
func _on_options_pressed() -> void:
    get_tree().change_scene_to_file("res://scenes/options.tscn")
`, 'GDScript', 'scripts/titre.gd')}`},
      {t: 'Baisse la musique', h: `<p>Le grimoire sait lire et régler le volume d'un bus :</p>
        ${code(`
func lire_volume(bus: String) -> float:
    return db_to_linear(AudioServer.get_bus_volume_db(AudioServer.get_bus_index(bus)))

func regler_volume(bus: String, valeur: float) -> void:
    AudioServer.set_bus_volume_db(AudioServer.get_bus_index(bus), linear_to_db(valeur))
`, 'GDScript', 'global.gd')}
        <p>Le script de <code>Options</code> s'en sert. Connecte <code>value_changed</code> du curseur, et <code>pressed</code> de <code>Retour</code> :</p>
        ${code(`
extends Control

func _ready() -> void:
    $VBox/SliderMusique.value = Global.lire_volume("Musique")
    $VBox/SliderMusique.grab_focus()

func _on_slider_musique_value_changed(valeur: float) -> void:
    Global.regler_volume("Musique", valeur)

func _on_retour_pressed() -> void:
    get_tree().change_scene_to_file("res://scenes/titre.tscn")
`, 'GDScript', 'scripts/options.gd')}
        ${vois('mets une musique dans <code>Options</code> (bus Musique, ' + E('Autoplay', 'Lecture automatique') + ') et bouge le curseur : elle baisse sous tes doigts.')}
        ${info('Nos oreilles sont bizarres. <code>linear_to_db</code> traduit ton curseur, de 0 à 1, dans leur langue : les décibels.')}`},
      {t: 'Et les bruitages', h: `<p>Copie le Label et le curseur : « Effets » et <code>SliderEffets</code>. Ajoute un <b>AudioStreamPlayer</b> nommé <code>SonTest</code>, avec ton « bling », sur le bus Effets.</p>
        ${code(`
func _ready() -> void:
    $VBox/SliderMusique.value = Global.lire_volume("Musique")
    $VBox/SliderEffets.value = Global.lire_volume("Effets")
    $VBox/SliderMusique.grab_focus()

func _on_slider_effets_value_changed(valeur: float) -> void:
    Global.regler_volume("Effets", valeur)
    $SonTest.play()   # pour entendre la différence
`, 'GDScript', 'scripts/options.gd')}
        ${vois('un « bling » à chaque mouvement du curseur, de plus en plus fort.')}`},
      {t: 'En grand !', h: `<p>Ajoute un <b>CheckButton</b> nommé <code>PleinEcran</code>, et connecte son signal <code>toggled</code> :</p>
        ${code(`
func _on_plein_ecran_toggled(actif: bool) -> void:
    if actif:
        DisplayServer.window_set_mode(DisplayServer.WINDOW_MODE_FULLSCREEN)
    else:
        DisplayServer.window_set_mode(DisplayServer.WINDOW_MODE_WINDOWED)
`, 'GDScript', 'scripts/options.gd')}
        <p>Pour que l'interrupteur soit déjà dans la bonne position, ajoute cette ligne au début de <code>_ready</code> :</p>
        ${code(`
    $VBox/PleinEcran.button_pressed = DisplayServer.window_get_mode() == DisplayServer.WINDOW_MODE_FULLSCREEN
`, 'GDScript', 'scripts/options.gd')}
        ${M.schema('jeu_options', ['Le volume de la musique.', 'Le volume des bruitages.', 'Le plein écran.'])}
        ${warn('Ça ne marche pas quand le jeu s\'affiche <b>dans</b> Godot. Dans le menu de l\'onglet ' + E('Game', 'Jeu') + ', choisis de le lancer dans une fenêtre séparée.')}`},
      {t: 'Il retient tes goûts', h: `<p>Pour de petits réglages, le <b>ConfigFile</b> est plus simple que le JSON.</p>
        ${code(`
const FICHIER_OPTIONS := "user://options.cfg"

func _ready() -> void:
    charger_options()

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
`, 'GDScript', 'global.gd')}
        <p>Il reste à enregistrer en partant :</p>
        ${code(`
func _on_retour_pressed() -> void:
    Global.sauver_options()
    get_tree().change_scene_to_file("res://scenes/titre.tscn")
`, 'GDScript', 'scripts/options.gd')}
        ${vois('baisse la musique, ferme le jeu, relance-le : elle est toujours basse.')}`}
    ],
    coffre: {t: 'L\'accessibilité', h: 'Les options ne servent pas qu\'au confort : elles permettent à plus de gens de jouer. Sous-titres, couleurs adaptées aux daltoniens, vitesse du jeu réglable... On appelle ça l\'<b>accessibilité</b>, et c\'est devenu très important dans les jeux d\'aujourd\'hui.'},
    bilan: ['HSlider + signal value_changed', 'AudioServer et linear_to_db() pour le volume', 'ConfigFile pour retenir des réglages']},
  {id: '4-8', num: 8, titre: 'Les robots à laser', ico: 'robot', tags: ['ia', 'physique', 'code'],
    resume: 'Des projectiles, des tirs réguliers et les couches de collision',
    fee: "Les robots de Néo-Lumen ont un œil rouge... qui tire des lasers ! Pour que les lasers ne se cognent pas au robot qui les tire, tu vas découvrir un outil essentiel : les <b>couches de collision</b>.",
    objectifs: ['Créer un projectile qui avance tout droit', 'Nommer et utiliser les couches de collision', 'Un robot qui tire quand il te voit'],
    etapes: [
      {t: 'Des étages invisibles', h: `<p>Un laser ne doit pas toucher le robot qui le tire. Pour ça, on range chacun sur un étage, qu'on appelle une <b>couche</b>.</p>
        ${M.schema('idee_couches', ['Les murs, les coffres, les statues.', 'Le héros.', 'Les ennemis.', 'Les lasers.'])}
        ${tbl(['Réglage', 'La question'], [[E('Collision Layer', 'Couche de collision'), 'Je suis à quel étage ?'], [E('Collision Mask', 'Masque de collision'), 'Quels étages est-ce que je regarde ?']])}
        <p>Donne-leur des noms : ${E('Project Settings', 'Paramètres du projet')} → ${E('Layer Names', 'Noms des couches')} → ${E('2D Physics', 'Physique 2D')}. Écris <code>monde</code>, <code>joueur</code>, <code>ennemis</code>, <code>tirs</code>.</p>`},
      {t: 'Le héros change d\'étage', h: `<p>Ouvre <code>heros.tscn</code>, clique sur <code>Heros</code>, et cherche ${E('Collision', 'Collision')} dans l'${E('Inspector', 'Inspecteur')}.</p>
        ${M.schema('couche_heros', ['Il est à l\'étage 2.', 'Il regarde les murs (1) et les ennemis (3).'])}
        ${vois('lance le jeu... et plus rien ne marche ! Les rubis t\'ignorent, les portes aussi. Normal : elles regardent toujours l\'étage 1.')}`},
      {t: 'Rends la vue aux objets', h: `<p>Tout ce qui cherche le héros doit maintenant regarder l'étage <b>2</b>. Ouvre ces scènes, clique sur leur Area2D, et n'allume que la case 2 du ${E('Mask', 'Masque')} :</p>
        ${M.schema('masque_zone', ['Seulement la case 2.'])}
        ${ul(['<b>D\'abord</b> : <code>rubis</code>, <code>passage</code>, <code>porte</code>', '<b>Les cadeaux</b> : <code>tresor</code>, <code>potion</code>, <code>pancarte</code>', '<b>Les zones</b> : villageois, statue, coffre, porte scellée, et <code>ZoneVision</code> et <code>ZoneDegats</code> des ennemis'])}
        ${vois('teste après les trois premières : les rubis se ramassent, les portes s\'ouvrent. Continue avec les autres.')}`},
      {t: 'Les ennemis et l\'épée', h: `${tbl(['Qui', E('Layer', 'Couche'), E('Mask', 'Masque')], [['Slime, scarabée, guerrier, tes monstres', '3', '1 et 2'], ['<code>Epee</code>, dans le héros', 'aucune', '1 et 3']])}
        ${vois('l\'épée touche les ennemis, comme avant. Tout est réparé, et bien rangé.')}`},
      {t: 'Pshhh... un laser', h: `${ol(['Crée <code>laser.tscn</code> : un <b>Area2D</b> nommé <code>Laser</code>, étage 4, qui regarde 1 et 2.', 'Ajoute l\'image et la forme.', 'Ajoute un <b>VisibleOnScreenNotifier2D</b> : il prévient quand le laser sort de l\'écran.'])}
        <p>Connecte <code>body_entered</code> et <code>screen_exited</code>, puis écris :</p>
        ${code(`
extends Area2D

@export var vitesse: float = 140.0
var direction := Vector2.RIGHT

func _ready() -> void:
    rotation = direction.angle()

func _physics_process(delta: float) -> void:
    position += direction * vitesse * delta

func _on_body_entered(body: Node2D) -> void:
    if body.has_method("prendre_degats"):
        body.prendre_degats(1, global_position)
    queue_free()

func _on_visible_on_screen_notifier_2d_screen_exited() -> void:
    queue_free()
`, 'GDScript', 'scripts/laser.gd')}
        ${vois('pose un laser dans une salle et lance-la : il file vers la droite, et te pique si tu es sur son chemin.')}
        ${math('140 pixels par seconde, avec 60 images par seconde : il avance de 140 ÷ 60, soit 2,3 pixels par image. <code>delta</code> fait ce calcul pour toi.')}`},
      {t: 'Le robot te repère', h: `<p>Copie <code>scarabee.tscn</code> en <code>robot.tscn</code>. Supprime <code>TimerErrance</code>, et ajoute un petit <b>Sprite2D</b> rouge nommé <code>Oeil</code>.</p>
        ${M.schema('robot', ['Son œil, à part, pour pouvoir l\'allumer.', 'Une minuterie de 1,5 seconde entre deux tirs.', 'Le bruit du laser.'])}
        ${code(`
extends CharacterBody2D

var cible: Node2D = null

func _on_zone_vision_body_entered(body: Node2D) -> void:
    if body.is_in_group("joueur"):
        cible = body
        $TimerTir.start()
        $Oeil.modulate = Color(3, 0.3, 0.3)   # il s'allume !

func _on_zone_vision_body_exited(body: Node2D) -> void:
    if body == cible:
        cible = null
        $TimerTir.stop()
        $Oeil.modulate = Color.WHITE

func _on_zone_degats_body_entered(body: Node2D) -> void:
    if body.has_method("prendre_degats"):
        body.prendre_degats(1, global_position)
`, 'GDScript', 'scripts/robot.gd')}
        ${vois('approche : l\'œil devient rouge vif. Recule : il s\'éteint. Glaçant.')}`},
      {t: 'Feu !', h: `<p>Connecte le <code>timeout</code> de <code>TimerTir</code>. À chaque sonnerie, un laser part vers toi :</p>
        ${code(`
const LASER = preload("res://scenes/laser.tscn")

func _on_timer_tir_timeout() -> void:
    if cible == null:
        return
    var l := LASER.instantiate()
    l.position = position
    l.direction = global_position.direction_to(cible.global_position)
    get_parent().add_child(l)
    $SonLaser.play()
`, 'GDScript', 'scripts/robot.gd')}
        ${vois('un tir toutes les 1,5 seconde. Zigzague !')}
        ${tip('Pour pouvoir le battre, copie aussi <code>vie</code>, <code>recul</code>, <code>subir_coup</code> et <code>mourir</code>, comme pour les autres.')}
        ${fee('Écran titre, pause, sauvegardes, options, robots... {PSEUDO}, c\'est un <b>vrai jeu complet</b>. OMEGA-7 t\'attend au sommet de la tour.')}`},
      {t: 'Point de contrôle : le grimoire Global', h: `<p>Ton grimoire a beaucoup grossi. Vérifie qu'il ne manque rien :</p>${controle('global.gd à la fin du monde 4', CK_GLOBAL_4, 'scripts/global.gd')}${warn('Un script ne peut avoir qu\'<b>une seule</b> fonction <code>_ready()</code>. Si tu en as deux, mets tout dans la même.')}`}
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
