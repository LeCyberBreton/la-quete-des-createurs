/* ===== MONDE 1 : Les Plaines de l'Aube ===== */
const W1 = {
  id: 1, nom: "Les Plaines de l'Aube", court: 'Plaines', ico: 'heros', boss: 'Sire Gélatine', bossIco: 'slime',
  sous: 'Champs dorés, ruines anciennes et villageois accueillants',
  intro: "Bienvenue dans les Plaines de l'Aube, {PSEUDO} ! Enfin, ce qu'il en reste. L'Éclipse avance sur toute l'île, et les couleurs s'en vont : même les villageois pâlissent (ils sont un peu vexés). Pour lui tenir tête, il nous faut un jeu qu'elle ne pourra pas effacer. J'en ai commencé un. Tu vas le <b>jouer</b>, le <b>détraquer</b>, puis en faire <b>le tien</b> !",
  histoire: `<p>Il y a très longtemps, les créateurs de mondes utilisaient deux outils magiques : <b>le Pinceau de Pixelorama</b>, qui donne une apparence aux choses, et <b>le Moteur de Godot</b>, qui leur donne la vie. Puis vint <b>le Seigneur de l'Éclipse</b>. Depuis, les jeux s'effacent, et sept trésors ont disparu : les couleurs, la musique, les mots, les souvenirs, la lumière, la magie... et un septième, dont personne n'ose parler.</p><p>Chaque trésor est enfermé dans une rune. Celle des couleurs est dans le ventre d'un slime géant, <b>Sire Gélatine</b>. Pour la reprendre, il te faut un jeu bien à toi. Le tien, « {JEU} », tourne déjà : une île, trois salles, des slimes. À toi de le transformer jusqu'à ce que personne ne le reconnaisse ! L'Éclipse ne l'a pas encore remarqué.</p>`,
  apprendre: ['Transformer un jeu Godot qui marche déjà', 'Changer le héros, les monstres et les décors', 'Dessiner tes propres sprites et les animer', 'Lire et modifier du code', 'Ajouter des salles à la carte et réécrire l\'histoire'],
  bossIntro: "GLOUP GLOUP ! Je suis Sire Gélatine ! Les couleurs ? Avalées ! Toutes ! Même le beige ! Réponds à mes questions... si tu l'oses ! Il te faut au moins 6 bonnes réponses sur 8 pour me faire fondre.",
  bossWin: "Sire Gélatine fond comme un glaçon au soleil, et les couleurs jaillissent jusqu'au désert ! « Gloup... je ne les volais pas, je les <b>cachais</b> ! IL les cherche. Celui qui porte une lune noire en couronne... » Tu as maîtrisé les bases, {PSEUDO}. Suivons sa trace jusqu'au Désert d'Ambre. Il paraît que là-bas, on n'entend plus un bruit...",
  duo: {titre: 'Le testeur officiel', html: `<p>Le parent joue au jeu de {PSEUDO} pendant 5 minutes, puis note sur une feuille <b>3 choses qu'il a aimées</b> et <b>1 bug ou une idée</b>. Ensuite, on inverse : {PSEUDO} explique comment il a programmé le slime.</p>${tip('Dans les vrais studios de jeux vidéo, des « testeurs » (on dit <i>QA testers</i>) jouent au jeu pour trouver les bugs. C\'est un vrai métier !')}`},
  seances: [
  /* ---------------------------------------------------------------- 1-1 */
  {id: '1-1', num: 1, titre: 'Ton jeu tourne déjà !', ico: 'coffre', tags: ['install', 'scene'],
    resume: 'Installer Godot, ouvrir ton jeu, y jouer... et tricher',
    fee: "J'ai caché un petit jeu pour toi avant que l'Éclipse n'arrive : une île, un héros, des slimes et un mystère. Il s'appelle « {JEU} » et il est à toi. Il manque juste le Moteur pour le réveiller !",
    objectifs: ['Installer Godot 4.8 sur le PC', 'Ouvrir ton jeu et y jouer', 'Changer le jeu depuis l\'Inspector'],
    besoin: 'le PC Windows, une connexion Internet et un adulte pas loin (pour l\'installation).',
    etapes: [
      {t: 'La seule corvée : installer Godot', h: `${ol(['Ouvre l\'<b>Explorateur de fichiers</b> : c\'est le dossier jaune, en bas de l\'écran. Dans <b>Documents</b>, crée un dossier <code>MesJeux</code>, et dedans un dossier <code>Outils</code>.', 'Va sur <code>godotengine.org</code>, clique sur ' + E('Download', 'Télécharger') + ', puis sur <b>Windows</b> et sur le gros bouton <b>Godot Engine</b> (<u>pas</u> la version « .NET »).', 'Dans <b>Téléchargements</b>, clic droit sur le fichier <code>.zip</code> → <b>Extraire tout...</b>, et choisis <code>MesJeux\\Outils</code>.', 'Double-clique sur <code>Godot_v4.8-stable_win64.exe</code> (pas celui qui finit par <code>_console</code>). Astuce : clic droit sur son icône dans la barre des tâches → <b>Épingler</b>.'])}
        ${warn('Windows affiche « Windows a protégé votre ordinateur » ? Avec un adulte, clique sur <b>Informations complémentaires</b>, puis sur <b>Exécuter quand même</b>.')}
        ${tip('Pendant que ça télécharge, <a href="#prologue">retourne embêter les slimes</a> ! Et si Godot s\'ouvre en français, choisis <b>English</b> dans les réglages, en haut à droite : il ressemblera à ce guide. Ici, chaque mot souligné en pointillés se traduit d\'un clic. Essaie : ' + E('Play', 'Jouer') + '.')}`},
      {t: 'Ouvre ton jeu', h: `<p>Voilà ton jeu. Si tu as redessiné ton héros dans la séance 0, il est déjà dedans !</p>${boutonDepart()}
        ${ol(['Dans Godot, clique sur ' + E('Import', 'Importer') + '.', 'Va dans <b>Téléchargements</b> et double-clique sur <code>MonJeu.zip</code>. Pas besoin de l\'extraire.', 'À côté de ' + E('Project Installation Path', 'Dossier d\'installation du projet') + ', clique sur ' + E('Browse', 'Parcourir') + ' et choisis <code>Documents\\MesJeux</code>.', 'Clique sur ' + E('Import', 'Importer') + '. Godot s\'ouvre sur ton jeu.'])}
        ${M.schema('import', ['Chez toi, le chemin commence par <code>C:</code>. L\'important, c\'est qu\'il finisse par <code>MesJeux</code>, ou <code>MesJeux\\mon-jeu</code>.', 'Quand les deux coches sont vertes, c\'est parti !'])}`},
      {t: 'Joue !', h: `${M.schema('jeu')}
        ${ol(['Clique sur ' + I('jouer') + ', en haut à droite. Si Godot montre la 3D, ne t\'inquiète pas : le jeu, lui, est en 2D.', 'Clique dans le jeu. ' + K('Entrée') + ' fait avancer les bulles.', 'Bouge avec les flèches ou ZQSD, et entre dans <b>La Plaine</b>.', 'Ramasse tous les rubis. Regarde bien le décor pendant ce temps-là... 🎨'])}
        <p>Un slime te touche ? Le héros devient tout rouge. Au bout de trois fois, la salle recommence. Joue autant que tu veux : il y a trois salles, et un passage bizarre.</p>
        <p>Pour arrêter le jeu : ${I('stop')}, à côté du triangle.</p>`},
      {t: 'Triche !', h: `${ol(['Clique sur <b>2D</b>, tout en haut, pour voir l\'île. La molette zoome.', 'À gauche, dans le dock ' + E('Scene', 'Scène') + ', clique sur la petite icône 🎬 à côté de <code>Heros</code> : sa scène s\'ouvre.', 'Clique sur <code>Heros</code>. À droite, dans l\'' + E('Inspector', 'Inspecteur') + ', change <b>Vitesse</b> : 80 devient <b>300</b>.', 'Clique sur ' + I('jouer') + ' : Godot sauvegarde tout seul et lance le jeu. Accroche-toi !'])}
        ${M.schema('clap', ['Le bouton <b>2D</b>.', 'Le petit 🎬 de <code>Heros</code>. Il ouvre sa scène.'])}
        ${M.schema('triche', ['C\'est ici qu\'on triche.', 'Le triangle lance le jeu.'])}
        ${tip('Tu as fait une bêtise ? ' + K('Ctrl', 'Z') + ' annule. Tu peux tout essayer : au pire, tu reprends un jeu de départ tout neuf.')}`}
    ],
    defi: {t: 'Le slime turbo', h: '<p>Le slime a aussi des réglages : <b>Vitesse</b> et <b>Distance</b>. Rends-le tellement rapide que la Plaine devient presque impossible à traverser. Presque.</p>', indice: 'Dans le dock ' + E('FileSystem', 'Système de fichiers') + ', ouvre <code>scenes</code> puis double-clique sur <code>salle_1.tscn</code>. Clique sur <code>Slime</code>, puis essaie Vitesse = 200 et Distance = 120. Trop dur ? Baisse un seul des deux nombres à la fois.', solution: 'Pas de solution unique. Vérifier que les nombres sont changés sur le node Slime de la salle, et que la scène est sauvegardée (Scene → Save Scene).'},
    coffre: {t: 'Le secret du nom « Godot »', h: 'Le nom vient d\'une pièce de théâtre, <i>En attendant Godot</i>, où deux personnages attendent quelqu\'un qui n\'arrive jamais. Les créateurs trouvaient ça drôle pour un logiciel qui « n\'est jamais vraiment fini » !'},
    bilan: ['Le triangle ▶ lance le jeu, le carré ■ l\'arrête', 'Un clic sur un élément montre ses réglages dans l\'Inspector', 'Changer un nombre, tester, recommencer : c\'est comme ça qu\'on fait un jeu']},
  /* ---------------------------------------------------------------- 1-2 */
  {id: '1-2', num: 2, titre: 'Mets le bazar dans la salle', ico: 'slime', tags: ['niveau', 'code'],
    resume: 'Multiplier les slimes, repeindre la salle et changer tes premières lignes de code',
    fee: "Un seul slime dans toute la Plaine... c'est un peu calme, non ? Aujourd'hui, tu as le droit de tout déranger. C'est même le but.",
    objectifs: ['Copier et déplacer des éléments', 'Peindre des murs, de l\'eau et des chemins', 'Modifier une ligne de code sans rien casser'],
    etapes: [
      {t: 'Une armée de slimes', h: `${ol(['Dans le dock ' + E('FileSystem', 'Système de fichiers') + ', ouvre <code>scenes</code>, puis double-clique sur <code>salle_1.tscn</code> : c\'est la Plaine. Clique sur <b>2D</b>.', 'Dans le dock ' + E('Scene', 'Scène') + ', fais un <b>clic droit</b> sur <code>Slime</code> → ' + E('Duplicate', 'Dupliquer') + '. Un <code>Slime2</code> apparaît, pile au-dessus du premier.', 'Attrape-le à la souris dans la salle et pose-le ailleurs.', 'Recommence autant que tu veux.'])}
        ${M.schema('dupliquer', ['Clic droit ici : c\'est bien <code>Slime</code>, et pas un autre.', 'Puis ici.'])}
        ${M.schema('slimes', ['La copie est choisie : elle est en gris clair dans la liste.', 'Une fois déplacé, <code>Slime2</code> vit sa propre vie.'])}
        ${warn('Tu vois <code>Heros2</code> ou <code>Passage2</code> dans la liste ? Tu as copié le mauvais. ' + K('Ctrl', 'Z') + ', et on recommence avec <code>Slime</code>.')}
        <p>Maintenant, lance <b>seulement</b> cette salle, avec le petit clap ${I('clap')} :</p>
        ${M.schema('lancer', ['Vérifie que c\'est bien l\'onglet de <code>salle_1</code> qui est ouvert.', 'Le petit clap : la salle ouverte, tout de suite.', 'Le triangle : tout le jeu, depuis la carte.'])}
        ${info('Le clap est devenu une flèche bleue ? Le jeu tourne déjà : arrête-le d\'abord avec ' + I('stop') + '. Et la porte violette ramène à la carte : pars vers la droite ou vers le bas.')}
        ${tip('Chaque copie a ses propres réglages. Fais-en un géant tout lent, et un minuscule très rapide.')}`},
      {t: 'Repeins le décor', h: `${ol(['Clique sur <code>Sol</code>. En bas, l\'onglet ' + E('TileMap', 'Carte de tuiles') + ' s\'ouvre avec les 8 carreaux du décor : on les appelle des <b>tuiles</b>.', 'Clique sur la tuile du mur, puis peins dans la salle. Le <b>clic droit</b> efface.', 'Essaie l\'eau, les colonnes et les buissons : eux aussi bloquent le passage.', 'Lance la salle avec ' + I('clap') + ' : tes murs sont déjà solides.'])}
        ${M.schema('tuiles', ['Clique d\'abord sur <code>Sol</code>.', 'Ensuite, choisis une tuile. Ici, le mur.', 'Puis peins !'])}
        ${warn('Plus rien ne se peint ? Vérifie que <code>Sol</code> est bien sélectionné à gauche.')}
        ${info('Tu es perdu dans la vue ? Clique sur <code>Heros</code> dans la liste, puis sur ' + I('centrer') + ', en haut à gauche de la vue : la salle revient. Les cadenas 🔒 empêchent la salle, <code>Sol</code> et <code>Passage</code> de bouger par accident.')}
        <p><b>Ta salle est décalée quand tu joues ?</b> Elle a été attrapée sans faire exprès. ${K('Ctrl', 'Z')} la remet en place. Trop tard pour annuler ? Clique sur <code>Salle1</code>, la première ligne, et ouvre ${E('Transform', 'Transformation')} :</p>
        ${M.schema('decor', ['Clique sur la flèche ↺ : les deux nombres reviennent à 0.'])}
        <p>Si le compteur de rubis a disparu, clique sur <code>LabelRubis</code> : dans ${E('Layout', 'Disposition')} → ${E('Transform', 'Transformation')}, écris 5 et 3 dans ${E('Position', 'Position')}.</p>`},
      {t: 'Ta première ligne de code', h: `<p>À côté de <code>Heros</code>, clique sur le petit parchemin 📜. Voilà le vrai code de ton héros. Va tout en bas et trouve ces lignes :</p>${code(`
    print("Aïe ! Vies restantes : ", vies)
    # Un éclair rouge, puis le héros reprend ses couleurs.
    modulate = Color.RED
`, 'GDScript', 'dans heros.gd')}
        ${M.schema('code', ['Ton cri de douleur se change ici.', 'Et la couleur, ici. Le petit carré montre laquelle.'])}
        ${ol(['Remplace <code>Aïe !</code> par ton propre cri de douleur. Garde bien les guillemets.', 'Remplace <code>Color.RED</code> par <code>Color.GREEN</code>, <code>Color.BLUE</code> ou <code>Color.HOT_PINK</code>.', 'Lance le jeu avec ' + I('jouer') + ', et va te faire toucher exprès par un slime. Ton message s\'affiche en bas, dans le panneau ' + E('Output', 'Sortie') + '.'])}
        ${info('Une ligne rouge dans le code veut dire que Godot n\'a pas compris. Le plus souvent, il manque un guillemet ou une parenthèse. ' + K('Ctrl', 'Z') + ' et on recommence.')}`},
      {t: 'Le slime apprend la diagonale', h: `<p>Ouvre le parchemin du <code>Slime</code> et cherche cette ligne :</p>${code('    velocity = Vector2(sens * vitesse, 0)', 'GDScript', 'dans slime.gd')}
        <p>Le premier morceau le fait bouger de gauche à droite. Le <code>0</code>, c'est de haut en bas : il ne fait rien. Donne-lui quelque chose à faire :</p>${code('    velocity = Vector2(sens * vitesse, sens * vitesse)', 'GDScript', 'dans slime.gd')}
        <p>Lance le jeu avec ${I('jouer')} : <b>tous</b> les slimes partent en diagonale. Une seule ligne, et toute l'armée obéit ! Garde ta version préférée : Godot la sauvegarde chaque fois que tu lances le jeu.</p>`}
    ],
    defi: {t: 'La salle infernale', h: '<p>Construis une salle où il faut ramasser tous les rubis <b>sans se faire toucher une seule fois</b>. Puis fais-la essayer à quelqu\'un de ta famille.</p>', indice: 'Commence avec deux slimes et un seul passage étroit. Si toi, tu n\'y arrives pas en trois essais, personne n\'y arrivera : élargis un peu.', solution: 'Pas de solution unique. Vérifier que le trajet est possible et que la salle reste fermée par des murs.'},
    coffre: {t: 'Le métier de mettre le bazar', h: 'Dans les studios, des personnes passent leurs journées à placer des murs, des monstres et des pièges, puis à regarder les autres jouer. On les appelle des <i>level designers</i>. Tu viens de faire leur travail.'},
    bilan: ['Clic droit → Duplicate copie un élément', 'Le TileMapLayer « Sol » se peint comme un dessin', 'Changer une ligne d\'un script change tous ceux qui l\'utilisent']},
  /* ---------------------------------------------------------------- 1-3 */
  {id: '1-3', num: 3, titre: 'Relooke ton héros', ico: 'heros', tags: ['install', 'dessin'],
    resume: 'Installer Pixelorama et changer le héros pour de bon, en un clic',
    fee: "Le Pinceau, maintenant ! Avec <b>Pixelorama</b>, tu changes une couleur, tu reviens dans le jeu... et ton héros a déjà changé. J'adore cette magie-là.",
    objectifs: ['Installer Pixelorama', 'Se servir du pot de peinture, du crayon et de la gomme', 'Voir ses dessins dans le jeu'],
    besoin: 'une connexion Internet et un adulte pas loin (deux minutes, pour installer le Pinceau).',
    etapes: [
      {t: 'Installer le Pinceau', h: `${ol(['Va sur <code>orama-interactive.itch.io/pixelorama</code> et clique sur ' + E('Download Now', 'Télécharger maintenant') + '. La page propose un don : tu peux cliquer sur ' + E('No thanks, just take me to the downloads', 'Non merci, emmenez-moi juste aux téléchargements') + '.', 'Télécharge <code>Pixelorama-Windows-64bit.zip</code> et extrais-le dans <code>MesJeux\\Outils</code>, comme pour Godot.', 'Lance <code>Pixelorama.exe</code>, ferme la fenêtre d\'accueil et épingle-le à la barre des tâches.'])}
        ${tip('Pour le mettre en anglais, comme dans ce guide : <b>Édition</b> → <b>Préférences</b> → <b>Langue</b> → <b>English</b>.')}`},
      {t: 'Ouvre ton héros', h: `${ol(['Dans Godot, dock ' + E('FileSystem', 'Système de fichiers') + ' : ouvre <code>art</code>, puis clic droit sur <code>heros_marche.png</code> → ' + E('Show in File Manager', 'Afficher dans le gestionnaire de fichiers') + '.', 'Attrape le fichier <code>heros_marche.png</code> et lâche-le dans la fenêtre de Pixelorama.'])}
        ${M.schema('menu_dossier', ['Clic droit sur le fichier.', 'Tout en bas du menu.'])}
        ${info('Pixelorama demande « Please Confirm » ? Laisse <b>New project</b> et clique sur <b>OK</b>.')}
        <p>Six petits héros ! Deux de face, deux de dos et deux de profil. En les affichant l'un après l'autre, le jeu donne l'impression qu'il marche.</p>
        ${M.schema('pixelorama', ['Les ' + E('Tools', 'Outils') + '. Chaque bouton de la souris a le sien : bleu pour le gauche, orange pour le droit.', 'La ' + E('Canvas', 'Toile') + '. Le damier veut dire « transparent ». La molette zoome.', 'Le ' + E('Color Picker', 'Sélecteur de couleur') + '.', 'Les ' + E('Tool Options', 'Options de l\'outil') + '.'])}`},
      {t: 'Une nouvelle couleur partout', h: `${ol(['Prends le ' + E('Bucket', 'Seau') + ' ' + I('px_seau') + '.', 'Dans ses options, règle ' + E('Fill area', 'Zone à remplir') + ' sur <b>' + E('Similar colors', 'Couleurs semblables') + '</b>.', 'Choisis une couleur, puis clique sur l\'écharpe d\'un seul héros. Les six changent d\'un coup !', 'Enregistre : menu ' + E('File', 'Fichier') + ' → ' + E('Overwrite', 'Écraser') + '.', 'Retourne dans Godot et clique sur ' + I('jouer') + '. 😎'])}
        ${M.schema('seau', ['Avec ce réglage, un seul clic change les six héros.'])}
        ${M.schema('ecraser', ['Ouvre le menu ' + E('File', 'Fichier') + '.', E('Overwrite', 'Écraser') + ' : ton image remplace l\'ancienne, et le jeu la prend tout seul.', E('Export as...', 'Exporter sous...') + ' : pour créer un <b>nouveau</b> fichier. Ça servira plus tard.'])}
        ${info('Les parties à l\'ombre ont une couleur un peu plus foncée : clique aussi dessus, avec une version sombre de ta nouvelle couleur.')}`},
      {t: 'Ajoute ta touche', h: `<p>Fais un <b>clic gauche</b> sur le ${E('Pencil', 'Crayon')} ${I('px_crayon')} et un <b>clic droit</b> sur la ${E('Eraser', 'Gomme')} ${I('px_gomme')} : chaque bouton de la souris a son outil. Ajoute une couronne, des cornes, une moustache ou une capuche.</p>
        ${ol(['Dessine la même chose sur les six héros. Sinon, l\'accessoire clignote quand il marche... ce qui peut être drôle aussi.', 'Dans Pixelorama : ' + E('File', 'Fichier') + ' → ' + E('Overwrite', 'Écraser') + '. Dans Godot : ' + I('jouer') + '. Recommence jusqu\'à ce que ça te plaise.', 'Une erreur ? ' + K('Ctrl', 'Z') + '.'])}
        ${M.schema('couronne', ['Le crayon et la gomme, juste en dessous.', 'Un début de couronne. Il en reste cinq !'])}
        ${tip('La même méthode marche avec <code>slime.png</code>. Un slime rose à lunettes, par exemple.')}`}
    ],
    defi: {t: 'Le jumeau maléfique', h: '<p>Transforme le slime en version maléfique du héros : mêmes couleurs, mais avec un air vraiment méchant.</p>', indice: 'Ouvre <code>art/slime.png</code>. Prends les couleurs du héros avec la pipette (' + E('Color Picker', 'Pipette') + '), puis remplis avec le seau. Pour l\'air méchant, des sourcils en V de deux pixels suffisent.', solution: 'Vérifier que l\'image garde sa taille (32 × 16) : sinon, les images de l\'animation sont mal découpées. Enregistrer avec File → Overwrite slime.png.'},
    coffre: {t: 'Pourquoi des pixels ?', h: 'Les consoles des années 80 et 90 avaient très peu de mémoire. Un personnage de 16 × 16 pixels, c\'était déjà un luxe ! Les artistes devaient être malins pour faire comprendre une émotion avec seulement quelques points. C\'est pour ça que le pixel art est un vrai art.'},
    bilan: ['Le clic gauche et le clic droit ont chacun leur outil', 'File → Overwrite remplace l\'image, et Godot la recharge tout seul', 'Une marche, c\'est quelques images qui se suivent']},
  /* ---------------------------------------------------------------- 1-4 */
  {id: '1-4', num: 4, titre: 'Un slime sur la tête', ico: 'parchemin', tags: ['maths', 'scene'],
    resume: 'Découvrir de quoi ton héros est fait, et lui poser un chapeau très bizarre',
    fee: "Ton héros a l'air entier, mais non : il est fait de morceaux emboîtés, comme des Lego. On va l'ouvrir pour regarder. Il ne sentira rien, promis.",
    objectifs: ['Comprendre les nodes et les scènes', 'Placer un élément avec x et y', 'Ajouter un morceau au héros'],
    etapes: [
      {t: 'Ouvre le héros', h: `${ol(['Ouvre <code>scenes/heros.tscn</code> : double-clic dans le dock ' + E('FileSystem', 'Système de fichiers') + '.', 'Tu vois trois morceaux. Ce sont des ' + G('nodes', 'node') + ', et chacun a un seul talent.'])}
        ${tbl(['Node', 'Son talent'], [['<code>Heros</code> (CharacterBody2D)', 'Il se déplace et s\'arrête contre les murs.'], ['<code>AnimatedSprite2D</code>', 'Il montre les images de la marche.'], ['<code>CollisionShape2D</code>', 'C\'est la partie solide : un petit rectangle, aux pieds.']])}
        ${demo('arbre')}
        <p>Un groupe de nodes enregistré ensemble s'appelle une ${G('scène', 'scene')}. Chaque salle contient la scène du héros et celle du slime, comme des poupées russes.</p>
        ${tip('Pour voir les parties solides pendant le jeu : menu ' + E('Debug', 'Débogage') + ' → coche ' + E('Visible Collision Shapes', 'Formes de collision visibles') + ', puis lance le jeu avec ' + I('jouer') + '.')}`},
      {t: 'Pose-lui un slime sur la tête', h: `${ol(['Sélectionne <code>Heros</code>, puis clique sur ' + I('plus') + ', en haut du dock ' + E('Scene', 'Scène') + '. Cherche <b>Sprite2D</b> et double-clique dessus : c\'est un node qui montre une image.', 'Renomme-le <code>Chapeau</code> (clic droit → ' + E('Rename', 'Renommer') + ').', 'Depuis le dock ' + E('FileSystem', 'Système de fichiers') + ', glisse <code>art/slime.png</code> dans la case ' + E('Texture', 'Texture') + ' de l\'' + E('Inspector', 'Inspecteur') + '.', 'Deux slimes ? Normal, l\'image en contient deux. Déplie ' + E('Animation', 'Animation') + ' et mets ' + E('Hframes', 'Images en largeur') + ' à <b>2</b>.', 'Déplie ' + E('Transform', 'Transformation') + ' et règle ' + E('Position', 'Position') + ' : x = <b>0</b>, y = <b>-20</b>. Puis ' + I('jouer') + ' !'])}
        ${M.schema('sprite2d', ['Écris le nom du node.', 'Choisis-le dans la liste.', 'Et voilà.'])}
        ${M.schema('chapeau', ['Glisse l\'image ici.', 'Deux images en largeur.', 'Son adresse. Moins 20, c\'est au-dessus de la tête.'])}`},
      {t: 'x et y, l\'adresse de chaque chose', h: `<p>Tu viens d'écrire une adresse. Deux nombres suffisent :</p>${ul(['<b style="color:var(--bad)">x</b> : combien de pixels vers la <b>droite</b>. Négatif, c\'est vers la gauche.', '<b style="color:var(--vert)">y</b> : combien de pixels vers le <b>bas</b>. Négatif, c\'est vers le haut. Voilà pourquoi le chapeau est à -20 !'])}
        ${demo('xy')}
        ${warn('Au collège, y monte vers le haut. Dans presque tous les jeux vidéo, <b>y descend</b> : les écrans se dessinent ligne par ligne, de haut en bas, comme on lit un livre.')}`},
      {t: 'Les réglages que j\'ai déjà faits pour toi', h: `<p>Regarde un instant : menu ${E('Project', 'Projet')} → ${E('Project Settings...', 'Paramètres du projet...')}. En haut à droite, active ${E('Advanced Settings', 'Paramètres avancés')}.</p>
        ${tbl(['Cherche', 'Réglage', 'À quoi ça sert'], [['<code>texture filter</code>', E('Default Texture Filter', 'Filtre de texture par défaut') + ' = <b>Nearest</b>', 'Des pixels bien nets. Essaie <b>Linear</b> : beurk, tout est flou !'], ['<code>viewport</code>', '320 × 180', 'La taille de ton jeu : 20 tuiles de large.'], ['<code>stretch</code>', E('Mode', 'Mode') + ' = <b>viewport</b>', 'Le petit jeu est agrandi pour remplir la fenêtre.']])}
        ${M.schema('nettete', ['La recherche.', 'Clique sur <b>Textures</b>, à gauche, si tu ne vois pas cette ligne.'])}
        <p>Si tu as essayé Linear, remets <b>Nearest</b> avant de fermer.</p>`}
    ],
    defi: {t: 'La tour de slimes', h: '<p>Un slime sur la tête, c\'est bien. <b>Trois slimes empilés</b>, c\'est mieux. Bonus : le plus haut est minuscule.</p>', indice: 'Copie <code>Chapeau</code> (clic droit → ' + E('Duplicate', 'Dupliquer') + '), puis enlève encore environ 12 à y pour chaque étage : -20, -32, -44. Pour la taille, c\'est ' + E('Scale', 'Échelle') + '.', solution: 'Trois Sprite2D enfants de Heros, avec Hframes = 2 et des y de -20, -32 et -44 environ. Le dernier avec Scale = 0,5.'},
    coffre: {t: 'Le premier jeu vidéo', h: 'L\'un des tout premiers jeux vidéo, <i>Tennis for Two</i> (1958), affichait une balle sur l\'écran d\'un appareil de laboratoire. Déjà, la position de la balle était calculée avec x et y !'},
    bilan: ['Une scène est un arbre de nodes', 'x va vers la droite, y vers le BAS', 'Nearest garde les pixels nets']},
  /* ---------------------------------------------------------------- 1-5 */
  {id: '1-5', num: 5, titre: 'Pirate le cerveau du héros', ico: 'parchemin', tags: ['code', 'maths'],
    resume: 'Comprendre le code du déplacement en le détraquant exprès',
    fee: "Ton héros a un cerveau de quelques lignes. Le meilleur moyen de le comprendre, c'est de le détraquer. On inverse les touches, on le rend ivre de vitesse, puis on répare !",
    objectifs: ['Lire un script <b>GDScript</b>', 'Comprendre la direction et la vitesse', 'Voir les touches dans l\'Input Map'],
    etapes: [
      {t: 'Lis dans ses pensées', h: `<p>Ouvre <code>heros.gd</code> (le parchemin 📜 à côté de <code>Heros</code>). Voici la partie qui le fait bouger :</p>${code(`
# Godot appelle cette fonction 60 fois par seconde.
func _physics_process(_delta: float) -> void:
    var direction := Input.get_vector("gauche", "droite", "haut", "bas")
    velocity = direction * vitesse
    move_and_slide()
    mettre_a_jour_animation(direction)
`, 'GDScript', 'dans heros.gd')}
        ${ul(['<code>Input.get_vector</code> regarde les touches et fabrique une flèche.', '<code>velocity</code> : la flèche, multipliée par la vitesse.', '<code>move_and_slide()</code> : bouge, et arrête-toi contre les murs.'])}
        ${demo('vecteur')}
        ${warn('Les <b>décalages</b> au début des lignes (l\'' + G('indentation', 'indentation') + ') comptent : ils montrent ce qui est à l\'intérieur de la fonction. On les fait avec la touche ' + K('Tab') + '.')}`},
      {t: 'Détraque-le', h: `<p>Essaie ces sabotages un par un, et relance le jeu avec ${I('jouer')} entre chaque. Devine d'abord ce qui va se passer !</p>
        ${tbl(['Écris', 'Et regarde'], [['<code>velocity = -direction * vitesse</code>', 'Fais essayer quelqu\'un d\'autre sans rien lui dire.'], ['<code>velocity = direction * vitesse * randf_range(0, 3)</code>', 'Quelqu\'un a mis du slime dans sa boisson.'], ['<code>velocity = Vector2(direction.x, 0) * vitesse</code>', 'Il a oublié une dimension.']])}
        <p>Quand tu as bien ri, remets la ligne d'origine : <code>velocity = direction * vitesse</code>.</p>
        ${math('<code>get_vector</code> donne deux nombres entre −1 et 1. Vers la droite, c\'est (1 ; 0). Vers le haut, c\'est (0 ; −1). Le signe moins retourne la flèche, voilà pourquoi tout s\'inverse.')}`},
      {t: 'Les touches du jeu', h: `<p>D'où viennent <code>"gauche"</code> et <code>"haut"</code> ? Menu ${E('Project', 'Projet')} → ${E('Project Settings...', 'Paramètres du projet...')} → onglet ${E('Input Map', 'Contrôles')}. Chaque <b>action</b> a une liste de touches.</p>
        ${M.schema('touches', ['L\'onglet des touches.', 'Le Z de ton clavier.'])}
        ${warn('« W (Physical) » pour ton Z ? C\'est <b>normal</b> ! Godot retient la <b>place</b> de la touche sur un clavier anglais, où le Z s\'appelle W. Ton jeu marchera donc sur tous les claviers.')}`},
      {t: 'Comment il choisit ses images', h: `<p>Plus bas, la fonction <code>mettre_a_jour_animation</code> prend des décisions avec <code>if</code> (« si ») et <code>else</code> (« sinon ») :</p>${code(`
    if abs(direction.x) > abs(direction.y):
        anim.play("marche_cote")
        anim.flip_h = direction.x < 0
`, 'GDScript', 'dans heros.gd')}
        <p>S'il va surtout sur le côté, il joue l'animation de côté. Et s'il va vers la gauche (x négatif), l'image est retournée comme dans un miroir. Remplace <code>&lt;</code> par <code>&gt;</code> : il marche à reculons, comme une vraie star. Remets <code>&lt;</code> ensuite.</p>`}
    ],
    defi: {t: 'Le sprint du héros', h: '<p>Ajoute une touche pour courir : tant que <b>Maj</b> est enfoncée, le héros va <b>deux fois plus vite</b>.</p>', indice: 'Dans l\'' + E('Input Map', 'Contrôles') + ', écris <code>courir</code>, clique sur <b>+ ' + E('Add', 'Ajouter') + '</b>, puis sur le <b>+</b> de sa ligne et appuie sur Maj. Dans le code, <code>Input.is_action_pressed("courir")</code> vaut <code>true</code> tant que la touche est enfoncée : utilise-le dans un <code>if</code>.', solution: code(`
func _physics_process(_delta: float) -> void:
    var direction := Input.get_vector("gauche", "droite", "haut", "bas")
    var v := vitesse
    if Input.is_action_pressed("courir"):
        v = vitesse * 2
    velocity = direction * v
    move_and_slide()
    mettre_a_jour_animation(direction)`) + '<p>Bonus : <code>anim.speed_scale = 2.0</code> pendant la course pour accélérer aussi l\'animation (et le remettre à 1.0 sinon).</p>'},
    coffre: {t: 'Le secret du _delta', h: '<code>_physics_process</code> est appelée <b>60 fois par seconde</b> ! Le <code>delta</code>, c\'est le temps écoulé depuis la dernière fois (environ 0,016 seconde). Le tiret bas devant <code>_delta</code> dit à Godot : « je sais, je ne m\'en sers pas ici ».'},
    bilan: ['Input.get_vector donne une direction (Vector2)', 'velocity = direction × vitesse, puis move_and_slide()', 'L\'Input Map relie des touches à des actions']},
  /* ---------------------------------------------------------------- 1-6 */
  {id: '1-6', num: 6, titre: 'Crée ton propre monstre', ico: 'slime', tags: ['dessin', 'code', 'ia', 'anim'],
    resume: 'Partir du slime pour inventer un ennemi à toi, avec sa tête et son cerveau',
    fee: "Les slimes, ça va cinq minutes. Il est temps d'inventer un monstre que personne n'a jamais vu. On triche un peu : on copie le slime, puis on change tout !",
    objectifs: ['Copier une scène et un script', 'Créer une animation à partir d\'une planche', 'Donner un comportement à un ennemi'],
    etapes: [
      {t: 'Copie le slime', h: `${ol(['Dans le dock ' + E('FileSystem', 'Système de fichiers') + ', clic droit sur <code>scenes/slime.tscn</code> → ' + E('Duplicate...', 'Dupliquer...') + '. Nomme la copie <code>monstre.tscn</code>.', 'Fais pareil avec <code>scripts/slime.gd</code> → <code>monstre.gd</code>.', 'Ouvre <code>monstre.tscn</code> (double-clic) et renomme le premier node en <code>Monstre</code>.', 'Dans l\'' + E('Inspector', 'Inspecteur') + ', tout en bas, glisse <code>monstre.gd</code> dans la case ' + E('Script', 'Script') + '. Sauvegarde : ' + E('Scene', 'Scène') + ' → ' + E('Save Scene', 'Enregistrer la scène') + '.'])}
        ${M.schema('copie', ['Change le nom, mais garde <code>.tscn</code> à la fin.'])}
        ${M.schema('cerveau', ['Le nouveau cerveau de ton monstre.'])}
        ${info('Pourquoi copier aussi le script ? Sinon, le monstre et le slime auraient le même cerveau, et changer l\'un changerait l\'autre.')}`},
      {t: 'Donne-lui une tête', h: `${ol(['Ouvre <code>art/slime.png</code> dans Pixelorama, comme à la séance 3.', 'Dessine ton monstre par-dessus : un œil géant, des tentacules, une chaussette hantée... Il a <b>deux images</b>, côte à côte : change un petit détail entre les deux, et il bougera.', 'Cette fois, on veut un <b>nouveau</b> fichier : ' + E('File', 'Fichier') + ' → ' + E('Export as...', 'Exporter sous...') + ', remplace le nom par <code>monstre.png</code>, puis ' + E('Export', 'Exporter') + '.'])}
        <div class="center">${['scarabee', 'masque', 'robot', 'crane'].map(n => spriteSVG(n, 56)).join(' ')}</div>
        ${M.schema('export_monstre', ['Le nouveau nom : <code>monstre.png</code>. Chez toi, le chemin commence par <code>C:</code>.', 'Et on enregistre.'])}
        ${tip('Une bonne silhouette se reconnaît même toute noire. Des pointes font peur, des ronds font rire.')}`},
      {t: 'Branche les images', h: `${ol(['Dans <code>monstre.tscn</code>, sélectionne <code>AnimatedSprite2D</code>.', 'Dans l\'' + E('Inspector', 'Inspecteur') + ', à droite de ' + E('Sprite Frames', 'Images du sprite') + ', clique sur la petite flèche <b>⌄</b>, puis sur <b>SpriteFrames</b> sous le mot New. Les images du slime disparaissent, et un panneau vide s\'ouvre en bas. (Pas de panneau ? Clique sur la case <b>SpriteFrames</b>.)', 'Clique sur ' + E('Add Frames from Sprite Sheet', 'Ajouter des images depuis une planche') + ' (la grille ▦) et choisis <code>art/monstre.png</code>.', 'Règle ' + E('Horizontal', 'Horizontal') + ' = <b>2</b> et ' + E('Vertical', 'Vertical') + ' = <b>1</b>, clique sur les deux images, puis sur ' + E('Add 2 Frame(s)', 'Ajouter 2 images') + '.', 'Active ' + E('Autoplay on Load', 'Lecture auto au chargement') + ' (le bouton ▶ entouré d\'un A, à côté de la corbeille).'])}
        ${M.schema('planche_vide', ['La petite flèche.', 'Celui du haut, sous le mot New.'])}
        ${M.schema('grille', ['La grille ▦ ouvre ta planche.'])}
        ${M.schema('decoupe', ['Deux images en largeur, une en hauteur.', 'Clique sur chaque image : elle s\'entoure de bleu.', 'Le bouton compte tes images.'])}
        ${M.schema('auto', ['Le ▶ entouré d\'un A. Bleu, il est allumé.'])}`},
      {t: 'Choisis son cerveau', h: `<p>Pour l'instant, il pense comme un slime : aller, demi-tour, retour.</p>${demo('patrouille')}
        <p>Ouvre <code>monstre.gd</code> et remplace <b>toute</b> la fonction <code>_physics_process</code> par un de ces cerveaux :</p>${code(`
# LE CHASSEUR : il fonce vers le héros
func _physics_process(_delta: float) -> void:
    var heros := get_node("../Heros")
    velocity = position.direction_to(heros.position) * vitesse
    move_and_slide()
`, 'GDScript', 'scripts/monstre.gd')}
        ${code(`
# LE FANTÔME : il tourne en rond autour de sa maison
func _physics_process(_delta: float) -> void:
    var temps := Time.get_ticks_msec() / 1000.0
    position = depart + Vector2(cos(temps), sin(temps)) * distance
`, 'GDScript', 'scripts/monstre.gd')}
        <p>Envie d'un trouillard ? Prends le chasseur et ajoute un signe moins : <code>velocity = -position.direction_to(...</code></p>`},
      {t: 'Lâche-le !', h: `${ol(['Ouvre une salle, par exemple <code>salle_2.tscn</code>.', 'Glisse <code>scenes/monstre.tscn</code> depuis le dock ' + E('FileSystem', 'Système de fichiers') + ' jusque dans la salle, loin du passage.', 'Lance la salle avec ' + I('clap') + '... et cours !', 'Trop fort ? Baisse sa <b>Vitesse</b> dans l\'' + E('Inspector', 'Inspecteur') + '. Un bon monstre fait peur, mais on peut lui échapper.'])}
        ${M.schema('lache', ['Le voilà chez lui.'])}`}
    ],
    defi: {t: 'Le monstre à deux humeurs', h: '<p>Il dort tant que le héros est loin. Si le héros approche à moins de <b>60 pixels</b>, il se réveille et le poursuit !</p>', indice: 'La distance entre les deux, c\'est <code>position.distance_to(heros.position)</code>. Mets la poursuite dans un <code>if</code>, et <code>velocity = Vector2.ZERO</code> dans le <code>else</code>.', solution: code(`
func _physics_process(_delta: float) -> void:
    var heros := get_node("../Heros")
    if position.distance_to(heros.position) < 60:
        velocity = position.direction_to(heros.position) * vitesse
    else:
        velocity = Vector2.ZERO
    move_and_slide()`)},
    coffre: {t: 'Écraser, étirer', h: 'Pourquoi le slime s\'aplatit-il en rebondissant ? C\'est une règle célèbre des dessins animés (<i>squash and stretch</i>) : ce qui s\'écrase et s\'étire a l\'air vivant. Essaie sur ton monstre !'},
    bilan: ['Copier une scène pour en inventer une autre', 'Une planche de sprites devient une animation', 'direction_to donne la flèche vers une cible']},
  /* ---------------------------------------------------------------- 1-7 */
  {id: '1-7', num: 7, titre: 'Invente un trésor', ico: 'rubis', tags: ['dessin', 'anim', 'scene', 'code'],
    resume: 'Dessiner un trésor de zéro et le faire entrer dans le jeu',
    fee: "Des rubis, encore des rubis... Et si on trouvait autre chose dans ton île ? Une pizza sacrée ? Une chaussette en or ? Cette fois, tu crées tout, du premier pixel à la dernière ligne.",
    objectifs: ['Dessiner et animer un sprite de zéro', 'Construire une scène avec un Area2D', 'Brancher un signal'],
    etapes: [
      {t: 'Dessine-le', h: `${ol(['Dans Pixelorama : ' + E('File', 'Fichier') + ' → ' + E('New...', 'Nouveau...') + ', ' + E('Width', 'Largeur') + ' = <b>16</b> et ' + E('Height', 'Hauteur') + ' = <b>16</b>.', 'Commence par le contour, en couleur très foncée. Ferme-le bien : sinon, le ' + E('Bucket', 'Seau') + ' déborde partout.', 'Remplis, puis ajoute une ombre en bas à droite et un éclat blanc en haut à gauche.'])}
        ${M.schema('nouveau', ['Un petit carré de 16 pixels.', 'Au travail !'])}
        ${fig(`<svg viewBox="0 0 300 116" width="300" style="font-family:Pixelify,sans-serif"><rect width="300" height="116" fill="#fffdf4"/>${['rubis_etape1', 'rubis_etape2', 'rubis_dore'].map((nom, i) => `<g transform="translate(${10 + i * 96},8)">${spriteSVG(nom, 80).replace('<svg', '<svg x="4" y="0"')}<text x="44" y="100" text-anchor="middle" font-size="12">${['1. contour', '2. couleurs', '3. lumière'][i]}</text></g>`).join('')}</svg>`, 'La lumière vient toujours du même côté : en haut à gauche')}
        ${tip('Sauvegarde aussi ton dessin de travail avec ' + E('File', 'Fichier') + ' → ' + E('Save as...', 'Enregistrer sous...') + ' (<code>tresor.pxo</code>) : il garde les calques et les images.')}`},
      {t: 'Fais-le briller', h: `<p>On va faire <b>4 images</b> où l'éclat se déplace.</p>${ol(['Dans la ' + E('Timeline', 'Ligne de temps') + ', clic droit sur l\'image 1 → ' + E('Clone Frame', 'Cloner l\'image') + '. Fais-le 3 fois.', 'Sur chaque image, déplace l\'éclat d\'un pixel. Sur la dernière, efface-le.', 'Active la ' + E('Onion Skinning', 'Pelure d\'oignon') + ' 🧅 pour voir l\'image d\'avant en transparence, puis ▶ pour admirer.'])}
        <div class="center">${[1, 2, 3, 4].map(i => spriteSVG(`rubis_eclat${i}`, 56)).join(' ')}</div>
        ${M.schema('clone', ['Trois fois, et tu as quatre images.'])}
        ${M.schema('images', ['Tes quatre images.', 'La pelure d\'oignon.', 'Le bouton pour admirer.'])}
        <p>Pour l'enregistrer : ${E('File', 'Fichier')} → ${E('Export as...', 'Exporter sous...')}, onglet ${E('Spritesheet', 'Planche de sprites')}. Avec ${E('Browse', 'Parcourir')}, va dans le dossier <code>art</code> de ton jeu, et nomme l'image <code>tresor.png</code>.</p>
        ${M.schema('planche', ['Le bon onglet.', 'Une ligne d\'images.', 'Quatre images dans la ligne.', 'Dans le dossier <code>art</code> de ton jeu.'])}
        ${warn('À retenir pour toutes tes planches : <b>Orientation = Rows</b>, et <b>Columns</b> = le nombre d\'images par ligne. Garde 100 % : c\'est Godot qui agrandit.')}`},
      {t: 'Construis sa scène', h: `${ol(['Dans Godot : ' + E('Scene', 'Scène') + ' → ' + E('New Scene', 'Nouvelle scène') + ', puis ' + E('Other Node', 'Autre node') + ' : cherche <b>Area2D</b>. Renomme-le <code>Tresor</code>.', 'Ajoute un enfant <b>AnimatedSprite2D</b> avec tes 4 images, comme pour le monstre (' + E('Horizontal', 'Horizontal') + ' = <b>4</b>, ' + E('Vertical', 'Vertical') + ' = <b>1</b>, et ' + E('Autoplay on Load', 'Lecture auto au chargement') + ').', 'Ajoute à <code>Tresor</code> un enfant <b>CollisionShape2D</b>. À droite de ' + E('Shape', 'Forme') + ', clique sur la petite flèche <b>⌄</b>, choisis <b>CircleShape2D</b> et règle le rond autour du dessin.', 'Sélectionne <code>Tresor</code>, onglet ' + E('Groups', 'Groupes') + ' à droite (tu ne le vois pas ? Clique sur la petite flèche <b>›</b> à côté des onglets), puis <b>+</b> : écris <code>tresors</code>. Grâce à cette étiquette, la salle attendra qu\'on le ramasse.', 'Sauvegarde avec le menu ' + E('Scene', 'Scène') + ' → ' + E('Save Scene', 'Enregistrer la scène') + ' : <code>scenes/tresor.tscn</code>.'])}
        ${M.schema('area2d', ['Le bouton du premier node.', 'Cherche son nom.', 'Double-clique dessus.'])}
        ${M.schema('rond', ['La petite flèche.', 'Le rond.'])}
        ${M.schema('etiquette', ['La flèche qui fait apparaître l\'onglet ' + E('Groups', 'Groupes') + '.', 'Le bouton + ajoute une étiquette.', 'Écris bien <code>tresors</code>, avec un s, puis ' + E('Create', 'Créer') + '.'])}
        ${info('Un ' + G('Area2D', 'area2d') + ' est une <b>zone invisible</b> qui détecte ce qui entre, sans bloquer le passage. Parfait pour les trésors, les pièges et les portes.')}`},
      {t: 'Branche la sonnette', h: `<p>Un ${G('signal', 'signal')}, c'est une sonnette : quand quelqu'un entre dans la zone, elle sonne et une fonction répond.</p>
        ${ol(['Clic droit sur <code>Tresor</code> → ' + E('Attach Script', 'Attacher un script') + ', chemin <code>res://scripts/tresor.gd</code>, puis ' + E('Create', 'Créer') + '.', 'À droite, onglet ' + E('Signals', 'Signaux') + ' : double-clique sur <code>body_entered</code>, puis ' + E('Connect', 'Connecter') + '.', 'Complète le script pour obtenir ceci :'])}
        ${code(`
extends Area2D

func _on_body_entered(body: Node2D) -> void:
    if body.has_method("ramasser_rubis"):
        # Un trésor vaut 5 rubis : on recommence 5 fois
        for i in 5:
            body.ramasser_rubis()
        queue_free()   # le trésor disparaît
`, 'GDScript', 'scripts/tresor.gd')}
        ${M.schema('attacher', ['Remplace <code>scenes</code> par <code>scripts</code>.', 'Le script est né.'])}
        ${M.schema('sonnette', ['L\'onglet des sonnettes.', '<code>body_entered</code> sonne quand un corps, comme le héros, entre dans la zone.', 'On branche !'])}
        <p>Glisse <code>tresor.tscn</code> dans une salle, puis lance-la avec ${I('clap')}. Tu viens d'ajouter au jeu quelque chose qui n'existait pas. 💎</p>`}
    ],
    defi: {t: 'Le trésor réglable', h: '<p>Un petit trésor vaut 2, un énorme vaut 50. Fais en sorte que sa valeur se règle dans l\'' + E('Inspector', 'Inspecteur') + ', trésor par trésor.</p>', indice: 'En haut du script, ajoute <code>@export var valeur: int = 5</code>. Une nouvelle case apparaît dans l\'Inspector. Dans la boucle, remplace le 5 par <code>valeur</code>.', solution: code(`
extends Area2D

@export var valeur: int = 5

func _on_body_entered(body: Node2D) -> void:
    if body.has_method("ramasser_rubis"):
        for i in valeur:
            body.ramasser_rubis()
        queue_free()`)},
    coffre: {t: 'Les signaux, une idée géniale', h: 'Sans les signaux, chaque trésor devrait vérifier 60 fois par seconde « est-ce que le héros me touche ? ». Avec les signaux, il attend tranquillement que le moteur le prévienne. C\'est plus rapide et plus simple !'},
    bilan: ['Un sprite de 16 × 16 avec 4 images', 'Area2D détecte sans bloquer', 'Un signal appelle une fonction, et queue_free() fait disparaître']},
  /* ---------------------------------------------------------------- 1-8 */
  {id: '1-8', num: 8, titre: 'Repeins le monde entier', ico: 'cadenas', tags: ['dessin', 'niveau', 'physique'],
    resume: 'Changer une seule image, et toutes les salles changent en même temps',
    fee: "Tout le décor de l'île tient dans une image minuscule. Change-la, et le monde entier change d'un coup. L'Éclipse déteste ce genre de tour.",
    objectifs: ['Dessiner des tuiles', 'Choisir ce qui bloque et ce qui laisse passer', 'Donner une ambiance au jeu'],
    etapes: [
      {t: 'Une image pour tout un monde', h: `${ol(['Ouvre <code>art/tuiles_plaine.png</code> dans Pixelorama. Huit tuiles de 16 × 16 : herbe, fleurs, chemin et eau en haut ; mur, colonne, buisson et dalles en bas.', 'Affiche les cases : ' + E('View', 'Affichage') + ' → ' + E('Show Grid', 'Afficher la grille') + '. La taille se règle dans ' + E('Edit', 'Édition') + ' → ' + E('Preferences', 'Préférences') + ' → ' + E('Canvas', 'Toile') + ' : <b>16 × 16</b>.', 'Fais un essai rapide : seau sur ' + E('Similar colors', 'Couleurs semblables') + ', transforme l\'herbe en violet, puis ' + E('File', 'Fichier') + ' → ' + E('Overwrite', 'Écraser') + '.', 'Lance le jeu avec ' + I('jouer') + ' : l\'île est devenue extraterrestre.'])}
        ${M.schema('grille16', ['La page ' + E('Canvas', 'Toile') + '.', 'Descends jusqu\'à ' + E('Grid size', 'Taille de la grille') + '.'])}
        ${tip('Au départ, tout est gris dans le jeu : ramasse les rubis pour voir revenir <b>tes</b> couleurs.')}`},
      {t: 'Choisis ton ambiance', h: `<p>Redessine les 8 tuiles pour changer d'univers. Garde chaque tuile à sa place : la salle sait seulement « ici, la tuile n° 3 ».</p>
        ${tbl(['Tuile', 'Monde de bonbons', 'Planète', 'Maison hantée'], [['Herbe', 'glaçage rose', 'sable rouge', 'parquet'], ['Eau', 'chocolat fondu', 'lave', 'trou noir'], ['Mur', 'gaufrette', 'cratère', 'tapisserie'], ['Buisson', 'cupcake', 'cristal', 'citrouille']])}
        ${tip('Pour que le sol ne fasse pas de carrés visibles, évite les détails collés aux bords de la tuile.')}`},
      {t: 'Marche sur l\'eau', h: `<p>Ce qui bloque se décide dans Godot, pas dans le dessin. Et si ton héros marchait sur l'eau ?</p>${ol(['Ouvre <code>salle_2.tscn</code> et clique sur <code>Sol</code>.', 'En bas, ouvre l\'onglet ' + E('TileSet', 'Jeu de tuiles') + ' et choisis la planche, puis le mode <b>' + E('Paint', 'Peindre') + '</b>.', 'Dans ' + E('Paint Properties', 'Propriétés à peindre') + ', choisis ' + E('Physics', 'Physique') + ' → ' + E('Physics Layer 0', 'Couche physique 0') + '. Les tuiles solides apparaissent recouvertes de bleu.', 'Juste en dessous, ouvre le petit menu <b>⋮</b> et choisis ' + E('Clear', 'Effacer') + ' : le carré solide disparaît.', 'Clique sur la tuile d\'eau : elle ne bloque plus. Pour la rendre solide à nouveau, prends ' + E('Reset to default tile shape', 'Réinitialiser à la forme de tuile par défaut') + ' dans le même menu, puis clique dessus.', 'Lance la salle avec ' + I('clap') + ', et promène-toi sur le marais.'])}
        ${M.schema('solide', ['Le mode peinture.', 'Ce qu\'on peint : la partie solide.', 'Le petit menu ⋮.', 'La tuile d\'eau. Bleue, elle bloque encore.'])}
        ${M.schema('effacer', ['Le menu ⋮ ouvert.', 'Celui-ci enlève le carré solide.'])}
        ${info('Chaque salle a son propre réglage. Dans celle-ci, l\'eau ne bloque plus. Dans les autres, elle bloque toujours.')}`}
    ],
    defi: {t: 'Le passage secret', h: '<p>Cache un <b>faux mur</b> dans une salle : il a l\'air solide, mais on passe à travers. Derrière, mets ton trésor.</p>', indice: 'Prends une tuile solide que tu utilises peu, comme la colonne ou le buisson. Dessine-la exactement comme le mur, puis enlève sa collision dans cette salle.', solution: 'Copier le dessin du mur sur la tuile « buisson » (ou « colonne »), File → Overwrite, puis retirer la physique de cette tuile dans l\'onglet TileSet de la salle. Peindre une ou deux tuiles de faux mur devant la cachette.'},
    coffre: {t: 'Les mondes en tuiles', h: 'Les consoles 8 bits ne pouvaient pas stocker de grandes images de décor. Elles gardaient seulement une petite planche de tuiles, et une liste disant « ici la tuile n° 3, là la n° 7 »... C\'est exactement ce que fait ton TileMapLayer !'},
    bilan: ['Un tileset = une planche de tuiles 16 × 16', 'La même planche sert à toutes les salles', 'La couche physique décide de ce qui bloque']},
  /* ---------------------------------------------------------------- 1-9 */
  {id: '1-9', num: 9, titre: 'Ta salle sur la carte', ico: 'cle', tags: ['niveau', 'scene'],
    resume: 'Construire la quatrième salle, l\'ajouter à la carte et réorganiser le monde',
    fee: "Tu te souviens du passage « ??? » ? Derrière, il n'y a rien. Il attend depuis le début... quelqu'un comme toi.",
    objectifs: ['Créer une salle complète', 'La relier à la carte du monde', 'Ajouter, déplacer et supprimer des passages'],
    etapes: [
      {t: 'Fais naître une salle', h: `${ol(['Dans le dock ' + E('FileSystem', 'Système de fichiers') + ', clic droit sur <code>scenes/salle_1.tscn</code> → ' + E('Duplicate...', 'Dupliquer...') + ' : <code>ma_salle.tscn</code>. Ouvre-la.', 'Renomme le premier node en <code>MaSalle</code>.', 'Clique sur le node <code>Quete</code> et écris <code>ma_salle</code> dans la case <b>Cle</b>. C\'est son nom dans l\'histoire.', 'Maintenant, efface, repeins et remplis tout comme tu veux : <code>Sol</code>, slimes, monstres, rubis, trésors...'])}
        ${M.schema('cle', ['Le nom secret de ta salle.'])}
        ${warn('Garde les nodes <code>Sol</code>, <code>Heros</code>, <code>HUD</code>, <code>Quete</code> et <code>Passage</code> : la salle en a besoin. Laisse aussi une case libre sous le passage, c\'est là que le héros arrive. Pour déplacer <code>Passage</code>, clique d\'abord sur son cadenas 🔒.')}`},
      {t: 'Ouvre le passage', h: `${ol(['Ouvre <code>scenes/carte.tscn</code> : c\'est l\'île.', 'Clique sur le passage <code>???</code> (<code>Passage4</code>).', 'Dans l\'' + E('Inspector', 'Inspecteur') + ', case <b>Vers</b> : clique sur le dossier 📁 et choisis <code>ma_salle.tscn</code>.', 'Change son <b>Nom</b>.', 'Pour l\'essayer tout de suite, mets <b>Salles a Finir</b> à <b>0</b>. Puis ' + I('jouer') + ' !'])}
        ${M.schema('passage', ['Le passage <code>???</code>, choisi.', 'Le petit dossier, à droite, ouvre la liste de tes scènes.', 'Son nouveau nom.', 'Zéro : il est ouvert tout de suite.'])}
        ${tip('Remets <b>3</b> quand c\'est prêt : ta salle redeviendra le secret de la fin.')}`},
      {t: 'Encore des salles !', h: `<p>Rien ne t'arrête à quatre.</p>${ol(['<b>Ajouter</b> : clic droit sur un passage → ' + E('Duplicate', 'Dupliquer') + '. Déplace la copie sur l\'île, et choisis une autre salle dans <b>Vers</b>.', '<b>Déplacer</b> : attrape un passage à la souris. Garde une case libre juste en dessous.', '<b>Supprimer</b> : clic droit sur un passage → ' + E('Delete', 'Supprimer') + '. La salle existe toujours dans tes fichiers, mais plus personne n\'y va.', 'Repeins aussi l\'île : clique sur <code>Sol</code>, puis ajoute des plages, des ponts, une deuxième île...'])}
        ${info('La carte reprend ses couleurs à mesure que les salles sont finies. Avec 6 salles, chacune en ramène un sixième : le jeu compte tout seul.')}`}
    ],
    defi: {t: 'La salle dans la salle', h: '<p>Un passage peut aussi se trouver <b>dans une salle</b>. Cache dans les Ruines un passage vers une salle secrète, qui n\'apparaît nulle part sur la carte.</p>', indice: 'Glisse <code>scenes/passage.tscn</code> dans <code>salle_3</code> et choisis ta salle secrète dans <b>Vers</b>. Dans la salle secrète, le passage de sortie doit mener vers <code>salle_3.tscn</code>.', solution: 'Dupliquer une salle en <code>secret.tscn</code>. Dans <code>salle_3</code>, ajouter un passage avec Vers = secret.tscn. Dans <code>secret</code>, régler le Passage existant : Vers = salle_3.tscn. Vérifier qu\'il y a une case libre sous chaque passage.'},
    coffre: {t: 'Les cartes des grands jeux', h: 'Beaucoup de jeux ont un « hub » : un endroit calme qui relie tous les niveaux. On y souffle, on choisit où aller, et on le voit changer au fil de l\'aventure. Le tien reprend ses couleurs.'},
    bilan: ['Une salle est une scène comme une autre', 'Un passage relie deux scènes', 'Ajouter ou enlever une salle ne casse pas le jeu']},
  /* ---------------------------------------------------------------- 1-10 */
  {id: '1-10', num: 10, titre: 'Réécris l\'histoire', ico: 'livre', tags: ['code', 'ui'],
    resume: 'Changer les dialogues, faire parler une pancarte et inventer ta propre fin',
    fee: "Voilà le dernier pouvoir, et le plus grand. Toute l'histoire est écrite dans un fichier. Même ce que <b>moi</b>, je dis. Euh... sois gentil avec moi, d'accord ?",
    objectifs: ['Modifier les textes du jeu', 'Déclencher un dialogue depuis un objet', 'Écrire la fin de l\'aventure'],
    etapes: [
      {t: 'Le livre de l\'histoire', h: `${ol(['Ouvre <code>scripts/histoire.gd</code>. Tu reconnais les phrases ?', 'Change ce que la fée dit au début du jeu, puis lance-le avec ' + I('jouer') + '.'])}${code(`
    "debut": [
        "{FEE} : {PSEUDO} ! Cette fois, c'est MOI qui écris l'histoire.",
        "{FEE} : Attends, quoi ?",
    ],
`, 'GDScript', 'dans histoire.gd')}
        ${M.schema('histoire', ['Les premières bulles du jeu. Ce sont elles que tu remplaces.'])}
        ${warn('Trois règles : chaque phrase est entre <b>guillemets</b>, chaque ligne finit par une <b>virgule</b>, et on n\'efface pas les crochets. Une phrase tient dans la bulle jusqu\'à environ 100 lettres.')}`},
      {t: 'Raconte ta salle', h: `<p>Ta salle de la séance 9 s'appelle <code>ma_salle</code> dans l'histoire. Le jeu cherche donc <code>ma_salle_debut</code> quand on arrive, et <code>ma_salle_fin</code> quand tout est ramassé. Ajoute-les juste avant la dernière accolade <code>}</code> :</p>${code(`
    "ma_salle_debut": [
        "Une voix : Qui a construit cet endroit ?",
        "{PSEUDO} : C'est moi.",
    ],
    "ma_salle_fin": [
        "La voix : Alors c'est toi que j'attendais...",
    ],
`, 'GDScript', 'à ajouter dans histoire.gd')}
        ${tip('Tu manques d\'idées ? Qui est S.G. ? Pourquoi écrit-il des mots collants ? Qui est « IL » ? Personne ne le sait encore. Donc tu peux décider.')}`},
      {t: 'Une pancarte qui parle', h: `${ol(['Nouvelle scène : <b>Area2D</b> nommé <code>Pancarte</code>, avec un <b>Sprite2D</b> (ton dessin) et un <b>CollisionShape2D</b>, comme pour le trésor.', 'Attache-lui <code>scripts/pancarte.gd</code> et connecte <code>body_entered</code>.', 'Sauvegarde <code>scenes/pancarte.tscn</code> et pose des pancartes où tu veux.'])}${code(`
extends Area2D

@export var cle: String = "pancarte"

func _on_body_entered(body: Node2D) -> void:
    if body.has_method("ramasser_rubis"):
        Aventure.raconter(cle, true)   # true : on peut la relire
`, 'GDScript', 'scripts/pancarte.gd')}
        <p>Écris ensuite son texte dans <code>histoire.gd</code> :</p>${code(`
    "pancarte": [
        "ATTENTION : SLIME GENTIL. (C'est faux.)",
    ],
`, 'GDScript', 'à ajouter dans histoire.gd')}
        ${info('Avec la case <b>Cle</b>, chaque pancarte peut raconter autre chose : un indice, une blague, un gros mensonge...')}`},
      {t: 'Ta fin à toi', h: `<p>Quand toutes les salles de la carte sont finies, le jeu raconte <code>"epilogue"</code>. Trouve ce morceau dans <code>histoire.gd</code> et écris la fin que tu veux : heureuse, triste, absurde, ou avec un énorme suspense.</p>
        ${ol(['Écris ton épilogue.', 'Mets une vraie salle derrière <b>chaque</b> passage de la carte, sinon l\'épilogue attend.', 'Joue ton jeu du début à la fin.', 'Puis donne la souris à quelqu\'un, et <b>ne dis rien</b> pendant qu\'il joue. C\'est le plus difficile.'])}
        ${fee('Un héros à toi, des monstres à toi, des salles, une carte et une histoire... {PSEUDO}, ce n\'est plus mon jeu. C\'est le tien. Mais quelqu\'un t\'attend sur la carte du guide, avec des taches de peinture partout. Il dit qu\'il s\'appelle S.G.')}`},
      {t: 'Avant de continuer : le script du héros', h: `<p>Dans les mondes suivants, on ajoute des pouvoirs au héros. Ton script doit donc contenir au moins tout ceci :</p>${controle('heros.gd à la fin du monde 1', CK_HEROS_1, 'scripts/heros.gd')}${tip('Tu as ajouté des choses, comme le sprint ? Garde-les ! Ce point de contrôle sert seulement si quelque chose ne marche plus.')}`}
    ],
    defi: {t: 'La salle qui ment', h: '<p>Fais croire au joueur qu\'il a gagné... alors que pas du tout. Il ramasse le dernier rubis, la fée le félicite, et la suite lui prouve le contraire.</p>', indice: 'Tout se joue dans <code>ma_salle_fin</code> : une première bulle qui félicite, une deuxième qui hésite, une troisième qui panique. Pour aller plus loin, mets dans la salle un passage vers une autre salle, bien plus difficile.', solution: 'Pas de solution unique. Vérifier que le fichier <code>histoire.gd</code> n\'affiche pas d\'erreur : guillemets, virgule à la fin de chaque ligne, crochets fermés.'},
    coffre: {t: 'Qui écrit les jeux ?', h: 'Dans les studios, des <i>narrative designers</i> écrivent les dialogues et décident quand ils arrivent. Leur secret : faire court. Une bonne bulle fait sourire ou donne envie de connaître la suite. Sinon, on la coupe.'},
    bilan: ['Les textes sont rangés à part, dans histoire.gd', 'Une clé relie un moment du jeu à un dialogue', 'Un jeu fini, c\'est un jeu que quelqu\'un d\'autre a joué']}
  ],
  quiz: [
    {q: 'Dans Pixelorama, à quoi sert le clic droit de la souris ?', c: ['À rien', 'À utiliser le 2e outil (par exemple la gomme)', 'À fermer le logiciel', 'À zoomer'], ok: 1, e: 'Chaque bouton de la souris a son propre outil : gauche = bleu, droite = orange.'},
    {q: 'Dans Godot, si le héros monte vers le haut de l\'écran, sa position y...', c: ['augmente', 'diminue', 'ne change pas', 'devient x'], ok: 1, e: 'Dans les jeux vidéo, y descend vers le bas. Monter, c\'est donc diminuer y.'},
    {q: 'Tu viens de redessiner <code>slime.png</code> dans Pixelorama. Comment l\'envoyer dans le jeu ?', c: ['Menu File, puis Overwrite slime.png', 'Menu File, puis Quit', 'Il faut recréer tout le jeu', 'Il faut le demander gentiment au slime'], ok: 0, e: 'Overwrite enregistre le PNG au même endroit, et Godot le recharge tout seul.'},
    {q: 'Quel node choisit-on pour un personnage que le joueur dirige ?', c: ['Sprite2D', 'Area2D', 'CharacterBody2D', 'Label'], ok: 2, e: 'CharacterBody2D sait bouger avec move_and_slide() et s\'arrêter contre les murs.'},
    {q: 'Que renvoie Input.get_vector("gauche", "droite", "haut", "bas") quand on va vers la droite ?', c: ['(0, 1)', '(1, 0)', '(-1, 0)', '(0, -1)'], ok: 1, e: 'Vers la droite, x est positif : (1, 0).'},
    {q: 'Un Area2D sert à...', c: ['bloquer le héros comme un mur', 'détecter quand quelque chose entre dans une zone', 'jouer de la musique', 'dessiner des tuiles'], ok: 1, e: 'L\'Area2D détecte sans bloquer : parfait pour les rubis et les pièges.'},
    {q: 'Que fait queue_free() ?', c: ['Il met le jeu en pause', 'Il supprime le node de la scène', 'Il ajoute un rubis', 'Il sauvegarde'], ok: 1, e: 'queue_free() supprime proprement le node (le rubis disparaît).'},
    {q: 'Tu as créé une nouvelle salle. Comment y aller depuis la carte du monde ?', c: ['Il faut la dessiner sur la carte', 'Elle s\'ajoute toute seule', 'On pose un passage et on choisit la salle dans sa case « Vers »', 'On demande la route à un slime'], ok: 2, e: 'Un passage relie deux scènes. La case Vers dit où il mène.'}
  ]
};
