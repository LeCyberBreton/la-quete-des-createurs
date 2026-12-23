/* ===== MONDE 1 : Les Plaines de l'Aube ===== */
const W1 = {
  id: 1, nom: "Les Plaines de l'Aube", court: 'Plaines', ico: 'heros', boss: 'le Roi Gluant', bossIco: 'slime',
  sous: 'Champs dorés, ruines anciennes et villageois accueillants',
  intro: "Bienvenue dans les Plaines de l'Aube, {PSEUDO} ! C'est ici que commence toute grande aventure. Les villageois racontent qu'un héros va bientôt naître... et ce héros, c'est toi qui vas le <b>dessiner</b> et le <b>programmer</b> !",
  histoire: `<p>Il y a très longtemps, les créateurs de mondes utilisaient deux outils magiques : <b>le Pinceau de Pixelorama</b>, qui donne une apparence aux choses, et <b>le Moteur de Godot</b>, qui leur donne la vie. Les ruines des plaines gardent encore leurs secrets.</p><p>Le village est menacé par un slime géant, <b>le Roi Gluant</b>. Pour le vaincre, tu vas créer ton propre héros, sa première salle, des rubis à ramasser... et un premier monstre !</p>`,
  apprendre: ['Installer Pixelorama et Godot sur ton PC', 'Dessiner et animer ton héros en pixel art', 'Comprendre les scènes, les nodes et les coordonnées x/y', 'Écrire ton premier script pour faire bouger le héros', 'Construire une salle avec des murs, des rubis et un monstre'],
  bossIntro: "GLOUP GLOUP ! Je suis le Roi Gluant ! Réponds à mes questions... si tu l'oses ! Il te faut au moins 6 bonnes réponses sur 8 pour me faire fondre.",
  bossWin: "Le Roi Gluant fond comme un glaçon au soleil ! Tu as maîtrisé les bases, {PSEUDO}. Le Désert d'Ambre t'attend, avec ses pyramides et ses créatures mythiques...",
  duo: {titre: 'Le testeur officiel', html: `<p>Le parent joue au jeu de {PSEUDO} pendant 5 minutes, puis note sur une feuille <b>3 choses qu'il a aimées</b> et <b>1 bug ou une idée</b>. Ensuite, on inverse : {PSEUDO} explique comment il a programmé le slime.</p>${tip('Dans les vrais studios de jeux vidéo, des « testeurs » (on dit <i>QA testers</i>) jouent au jeu pour trouver les bugs. C\'est un vrai métier !')}`},
  seances: [
  /* ---------------------------------------------------------------- 1-1 */
  {id: '1-1', num: 1, titre: 'Préparer son camp de base', ico: 'coffre', tags: ['install'],
    resume: 'Installer Pixelorama et Godot sur le PC Windows',
    fee: "Tout aventurier a besoin d'un bon équipement ! Aujourd'hui, on installe nos deux outils magiques. Ils sont <b>gratuits</b> et <b>libres</b> : des milliers de passionnés les fabriquent ensemble.",
    objectifs: ['Créer un dossier bien rangé pour tes jeux', 'Télécharger et lancer Pixelorama', 'Télécharger et lancer Godot 4.8'],
    besoin: 'le PC Windows, une connexion Internet et un adulte pas loin (pour la première installation).',
    etapes: [
      {t: 'Créer ton camp de base (les dossiers)', h: `<p>Un bon créateur range ses affaires. On va créer un dossier pour tout ton travail.</p>${ol(['Ouvre l\'<b>Explorateur de fichiers</b> (l\'icône en forme de dossier jaune dans la barre des tâches, ou les touches ' + K('⊞ Windows', 'E') + ').', 'Clique sur <b>Documents</b> dans la colonne de gauche.', 'Fais un clic droit dans une zone vide, puis <b>Nouveau</b> → <b>Dossier</b>. Nomme-le <code>MesJeux</code>.', 'Entre dans <code>MesJeux</code> et crée trois dossiers : <code>Outils</code>, <code>Dessins</code> et <code>Projets</code>.'])}
        ${fig(`<svg viewBox="0 0 300 120" width="300" style="font-family:Pixelify,sans-serif"><rect width="300" height="120" fill="#fffdf4"/><text x="10" y="22" font-size="15">📁 Documents</text><text x="30" y="44" font-size="15">📁 MesJeux</text><text x="55" y="66" font-size="15">🧰 Outils <tspan fill="#888" font-size="12">(les logiciels)</tspan></text><text x="55" y="88" font-size="15">🎨 Dessins <tspan fill="#888" font-size="12">(fichiers Pixelorama)</tspan></text><text x="55" y="110" font-size="15">🎮 Projets <tspan fill="#888" font-size="12">(tes jeux Godot)</tspan></text></svg>`, 'Ton camp de base bien rangé')}
        ${warn('Évite les accents et les espaces dans les noms de dossiers de projets (par exemple <code>MonJeu</code> plutôt que <code>Mon jeu génial</code>). Les logiciels de jeux les aiment rarement.')}`},
      {t: 'Télécharger Pixelorama (le Pinceau)', h: `<p>Pixelorama sert à dessiner en <b>pixel art</b>, comme dans les jeux rétro. La version actuelle est la <b>1.2.4</b>.</p>${ol(['Avec l\'aide d\'un adulte, va sur la page officielle : <code>orama-interactive.itch.io/pixelorama</code>.', 'Clique sur ' + E('Download Now', 'Télécharger maintenant') + '. Une fenêtre propose de faire un don : clique sur ' + E('No thanks, just take me to the downloads', 'Non merci, emmenez-moi juste aux téléchargements') + '.', 'Clique sur <b>Download</b> à côté de <code>Pixelorama-Windows-64bit.zip</code>.', 'Va dans ton dossier <b>Téléchargements</b>, fais un clic droit sur le fichier <code>.zip</code> → <b>Extraire tout...</b>, et choisis le dossier <code>MesJeux\\Outils</code>.'])}
        ${info('Un fichier <b>.zip</b> est comme une valise compressée : il faut l\'ouvrir (« extraire ») pour utiliser ce qu\'il y a dedans.')}`},
      {t: 'Lancer Pixelorama pour la première fois', h: `${ol(['Dans <code>MesJeux\\Outils\\Pixelorama...</code>, double-clique sur <code>Pixelorama.exe</code>.', 'Si Windows affiche « Windows a protégé votre ordinateur », clique sur <b>Informations complémentaires</b> puis <b>Exécuter quand même</b> (demande à un adulte). C\'est normal pour les logiciels libres qui ne paient pas de certificat.', 'Une fenêtre d\'accueil (' + E('splash screen', 'écran de démarrage') + ') peut apparaître : ferme-la pour l\'instant.', 'Pour retrouver Pixelorama facilement : clic droit sur son icône dans la barre des tâches → <b>Épingler à la barre des tâches</b>.'])}
        ${tip('Si Pixelorama s\'ouvre en français, tu peux le laisser ainsi, ou le passer en anglais pour qu\'il ressemble à ce guide : menu <b>Édition</b> → <b>Préférences</b> → <b>Langue</b> → <b>English</b>. Dans ce guide, chaque mot anglais souligné en pointillés se traduit quand tu cliques dessus. Essaie : ' + E('Pencil', 'Crayon') + ' !')}`},
      {t: 'Télécharger Godot 4.8 (le Moteur)', h: `<p>Godot est un <b>moteur de jeu</b> : le logiciel qui fait vivre tes dessins. La dernière version stable est <b>Godot 4.8</b> (sortie le 10 décembre 2026).</p>${ol(['Va sur <code>godotengine.org</code> et clique sur ' + E('Download', 'Télécharger') + ', puis sur <b>Windows</b>.', 'Clique sur le gros bouton <b>Godot Engine</b> (<u>pas</u> la version « .NET », qui sert à une autre langue de programmation, le C#).', 'Extrais le fichier <code>.zip</code> dans <code>MesJeux\\Outils\\Godot</code>.', 'Tu vois deux fichiers : <code>Godot_v4.8-stable_win64.exe</code> et un autre qui finit par <code>_console.exe</code>. Le bon, c\'est le <b>premier</b>. Épingle-le à la barre des tâches.'])}
        ${info('Godot n\'a pas besoin d\'être « installé » : c\'est un seul fichier qui fonctionne tout de suite. C\'est pratique, et ça ne pèse qu\'environ 150 Mo.')}`},
      {t: 'Premier lancement de Godot', h: `<p>Double-clique sur Godot. Le <b>${E('Project Manager', 'Gestionnaire de projets')}</b> s'ouvre : c'est le hall d'entrée où l'on range tous ses jeux.</p>
        ${M.dialog({title: 'Godot Engine - Project Manager', rows: [['#tabs', ['Projects', 'Asset Library Projects'], 0], ['#html', '<div style="display:flex;gap:5px;margin:4px 0"><span style="background:#3b5d8f;padding:2px 8px;border-radius:3px;outline:2px solid #ff3d71">+ Create</span><span style="background:#3c4352;padding:2px 8px;border-radius:3px">Import</span><span style="background:#3c4352;padding:2px 8px;border-radius:3px">Scan</span><span style="margin-left:auto;background:#3c4352;padding:2px 8px;border-radius:3px;outline:2px solid #ffd84a">⚙ Quick Settings</span></div>'], ['#list', ['<i>(aucun projet pour l\'instant)</i>'], -1]], buttons: ['Quit'], notes: ['Le bouton ' + E('Create', 'Créer') + ' : on s\'en servira à la séance 5.', 'Si Godot s\'affiche en français, ouvre ' + E('Quick Settings', 'Réglages rapides') + ' (ou « Réglages rapides ») et choisis la langue <b>English</b> pour qu\'il ressemble à ce guide.']})}
        ${tip('Pourquoi garder l\'anglais ? Presque tous les tutoriels et vidéos sur Godot dans le monde utilisent l\'interface anglaise. Et ici, tu as la traduction en un clic : c\'est un super entraînement pour tes cours d\'anglais !')}
        <p>Tu peux fermer Godot pour aujourd'hui. Ton camp de base est prêt ! 🏕️</p>`}
    ],
    coffre: {t: 'Le secret du nom « Godot »', h: 'Le nom vient d\'une pièce de théâtre, <i>En attendant Godot</i>, où deux personnages attendent quelqu\'un qui n\'arrive jamais. Les créateurs trouvaient ça drôle pour un logiciel qui « n\'est jamais vraiment fini » !'},
    bilan: ['Ranger son travail dans des dossiers clairs', 'Télécharger et extraire un fichier .zip', 'Lancer Pixelorama et le Project Manager de Godot']},
  /* ---------------------------------------------------------------- 1-2 */
  {id: '1-2', num: 2, titre: "L'atelier du Pinceau : découvrir Pixelorama", ico: 'etoile', tags: ['dessin'],
    resume: "Visiter l'interface de Pixelorama et dessiner tes premiers pixels",
    fee: "Un pixel, c'est un minuscule carré de couleur. Avec des centaines de petits carrés bien placés, on peut dessiner des héros, des dragons, des châteaux... C'est le <b>pixel art</b> !",
    objectifs: ['Connaître les grandes zones de Pixelorama', 'Utiliser le crayon avec le clic gauche et la gomme avec le clic droit', 'Zoomer, se déplacer, annuler, et sauvegarder un fichier .pxo'],
    etapes: [
      {t: 'Créer une toile de 16 × 16 pixels', h: `${ol(['Lance Pixelorama.', 'Menu ' + E('File', 'Fichier') + ' → ' + E('New...', 'Nouveau...') + ' (ou ' + K('Ctrl', 'N') + ').', 'Règle ' + E('Width', 'Largeur') + ' = <b>16</b> et ' + E('Height', 'Hauteur') + ' = <b>16</b>.', 'Clique sur <b>OK</b>.'])}
        ${M.dialog({app: 'pxo', title: 'New...', rows: [['Project name:', 'essai'], ['Templates:', 'Default'], ['Width:', '16', true], ['Height:', '16', true], ['Color mode:', 'RGBA'], ['Fill with color:', '⬜ (transparent)']], buttons: ['Cancel', 'OK'], hlBtn: 1})}
        ${info('16 × 16 pixels, c\'est la taille classique des personnages des jeux 8 et 16 bits. Petit, mais suffisant pour faire des merveilles !')}`},
      {t: "Visiter l'atelier", h: `<p>Voici les grandes zones de Pixelorama. Clique sur les mots anglais pour les traduire !</p>
        ${M.pixelorama({hl: ['menu', 'tools', 'canvas', 'color', 'options', 'palette', 'timeline'], notes: [
          'Le ' + E('menu bar', 'barre de menus') + ' : ' + E('File', 'Fichier') + ', ' + E('Edit', 'Édition') + ', ' + E('View', 'Affichage') + '...',
          'Les ' + E('Tools', 'Outils') + ' : crayon, gomme, pot de peinture... Le trait <b style="color:#3d9bff">bleu</b> montre l\'outil du clic gauche, le trait <b style="color:#ff5d5d">rouge</b> celui du clic droit.',
          'Le ' + E('Canvas', 'Toile') + ' : c\'est ta feuille de dessin. Le damier gris et blanc signifie « transparent ».',
          'Le ' + E('Color Picker', 'Sélecteur de couleur') + ' : la couleur du clic gauche et celle du clic droit.',
          'Les ' + E('Tool Options', 'Options de l\'outil') + ' : la taille du crayon, par exemple.',
          'Les ' + E('Palettes', 'Palettes') + ' : des couleurs prêtes à l\'emploi.',
          'La ' + E('Timeline', 'Ligne de temps') + ' : pour les calques et l\'animation (séance 4).']})}
        ${tip('L\'interface de Pixelorama peut être réorganisée : les panneaux peuvent changer un peu de place selon la taille de ton écran. Si tu as tout dérangé : menu ' + E('Window', 'Fenêtre') + ' → ' + E('Layouts', 'Dispositions') + ' → <b>Default</b>.')}`},
      {t: 'Le crayon et la gomme', h: `<p>Pixelorama a une idée géniale : <b>chaque bouton de la souris a son propre outil</b>.</p>${ol(['Clique avec le bouton <b>gauche</b> sur l\'outil ' + E('Pencil', 'Crayon') + ' (✏️, touche ' + K('P') + ').', 'Clique avec le bouton <b>droit</b> sur l\'outil ' + E('Eraser', 'Gomme') + ' (touche ' + K('E') + ').', 'Choisis une couleur dans la palette avec le clic gauche.', 'Dessine sur la toile avec le <b>clic gauche</b>, et gomme avec le <b>clic droit</b> !'])}
        ${fig(`<svg viewBox="0 0 260 90" width="260" style="font-family:Pixelify,sans-serif"><rect width="260" height="90" rx="8" fill="#fffdf4"/><rect x="100" y="8" width="60" height="76" rx="28" fill="#eee" stroke="#1d1530" stroke-width="3"/><rect x="102" y="10" width="27" height="34" rx="12" fill="#3d9bff"/><rect x="131" y="10" width="27" height="34" rx="12" fill="#ff5d5d"/><line x1="130" y1="10" x2="130" y2="44" stroke="#1d1530" stroke-width="3"/><text x="10" y="30" font-size="14">✏️ Crayon</text><text x="168" y="30" font-size="14">🧽 Gomme</text><text x="18" y="50" font-size="11" fill="#555">clic gauche</text><text x="170" y="50" font-size="11" fill="#555">clic droit</text></svg>`, 'Un outil par bouton de souris')}`},
      {t: 'Zoomer, se déplacer et annuler', h: `${tbl(['Action', 'Comment faire'], [['Zoomer / dézoomer', 'Molette de la souris'], ['Se déplacer sur la toile', 'Maintenir le <b>clic molette</b> (appuyer sur la molette) et bouger, ou maintenir ' + K('Espace') + ' + clic gauche'], ['Annuler la dernière action', K('Ctrl', 'Z') + ' (' + E('Undo', 'Annuler') + ')'], ['Refaire', K('Ctrl', 'Y') + ' (' + E('Redo', 'Rétablir') + ')'], ['Afficher la grille des pixels', 'Menu ' + E('View', 'Affichage') + ' → ' + E('Show Pixel Grid', 'Afficher la grille de pixels')]])}
        ${warn('Sur un clavier AZERTY, ' + K('Ctrl', 'Z') + ' est bien la touche Z (à droite du A). Pas de piège ici !')}
        <p><b>Mini-mission :</b> dessine un smiley 😊 de 16 × 16, puis efface-le à moitié avec le clic droit, et annule avec ${K('Ctrl', 'Z')}.</p>`},
      {t: 'Sauvegarder ton chef-d\'œuvre', h: `${ol(['Menu ' + E('File', 'Fichier') + ' → ' + E('Save as...', 'Enregistrer sous...') + ' (' + K('Ctrl', 'Maj', 'S') + ').', 'Va dans <code>Documents\\MesJeux\\Dessins</code>.', 'Nomme le fichier <code>essai</code> et valide. Il devient <code>essai.pxo</code>.'])}
        ${info('Le format <b>.pxo</b> est le format « de travail » de Pixelorama : il garde tout (calques, images d\'animation...). Pour Godot, on <b>exportera</b> plus tard en <b>.png</b>, le format des images.')}`}
    ],
    defi: {t: 'Le blason du héros', h: '<p>Dessine en 16 × 16 un <b>blason</b> (un bouclier avec un symbole) avec <b>4 couleurs maximum</b>. Utilise le pot de peinture ' + E('Bucket', 'Seau') + ' (touche ' + K('B') + ') pour remplir de grandes zones d\'un coup.</p>', indice: 'Dessine d\'abord le contour du bouclier avec le crayon en couleur foncée, en fermant bien la forme (pas de trou !). Ensuite, prends le ' + E('Bucket', 'Seau') + ' et clique à l\'intérieur : toute la zone se remplit.', solution: 'Contour fermé au crayon (couleur foncée) → remplissage au seau → symbole (étoile, épée, initiale) dessiné au crayon par-dessus. Vérifier : 4 couleurs maximum, contour sans trou (sinon le seau déborde sur toute la toile).'},
    coffre: {t: 'Pourquoi des pixels ?', h: 'Les consoles des années 80 et 90 avaient très peu de mémoire. Un personnage de 16 × 16 pixels, c\'était déjà un luxe ! Les artistes devaient être malins pour faire comprendre une émotion avec seulement quelques points. C\'est pour ça que le pixel art est un vrai art.'},
    bilan: ['Le clic gauche et le clic droit ont chacun leur outil', 'Molette = zoom, ' + K('Ctrl', 'Z') + ' = annuler', 'Le .pxo garde tout le travail, le .png sert pour le jeu']},
  /* ---------------------------------------------------------------- 1-3 */
  {id: '1-3', num: 3, titre: 'Dessiner ton héros', ico: 'heros', tags: ['dessin'],
    resume: 'Créer un personnage de 16 × 16 avec une palette limitée',
    fee: "C'est le grand moment : on dessine <b>TON</b> héros ! Il peut porter une cape, un chapeau de mage, une armure... C'est toi le créateur. Je te montre une méthode en 4 étapes qu'utilisent les pros.",
    objectifs: ['Choisir une petite palette de couleurs', 'Dessiner un personnage vu de face, étape par étape', 'Exporter ton héros en .png'],
    etapes: [
      {t: 'Choisir sa palette (5 à 7 couleurs)', h: `<p>Les jeux rétro utilisent peu de couleurs : ça rend le dessin plus lisible. Prévois :</p>${ul(['1 couleur très foncée pour le <b>contour</b> (pas forcément noir : un violet très sombre est plus joli)', '2 couleurs pour la <b>peau</b> (claire + ombre)', '2 couleurs pour les <b>vêtements</b> (claire + ombre)', '1 couleur pour les <b>cheveux</b>', '1 couleur « bonus » (écharpe, ceinture, gemme...)'])}
        <p>Voici le héros d'exemple de ce guide (tu as le droit de t'en inspirer, mais invente le tien !) :</p><div class="center">${spriteSVG('heros', 128)}</div>
        ${tip('Pour choisir une couleur précise, clique sur le grand carré de couleur dans le ' + E('Color Picker', 'Sélecteur de couleur') + ' : tu peux taper un code comme <code>#3d7bff</code>.')}`},
      {t: 'Étape A : la silhouette', h: `<p>Crée une nouvelle toile 16 × 16 (${K('Ctrl', 'N')}). Avec le crayon et ta couleur de contour, dessine la <b>forme générale</b> : une grosse tête (environ 8 pixels de large), un petit corps, deux jambes.</p>
        ${fig(`<svg viewBox="0 0 16 16" width="160" shape-rendering="crispEdges" style="background:#fff;border:2px solid #1d1530">${(() => { let r = ''; SPRITES.heros.forEach((row, y) => [...row].forEach((c, x) => { if (c === 'k') r += `<rect x="${x}" y="${y}" width="1" height="1" fill="#1d1530"/>`; })); return r; })()}</svg>`, 'Seulement le contour : on dit la « silhouette »')}
        ${info('Dans les jeux vus de dessus, les personnages ont souvent une <b>grosse tête</b> : on les appelle des personnages « chibi ». Ça permet de voir leurs expressions même en tout petit.')}`},
      {t: 'Étape B : les aplats de couleur', h: `<p>Remplis chaque zone avec sa couleur claire : peau, cheveux, vêtements. Le ${E('Bucket', 'Seau')} ${K('B')} va très vite si tes contours sont bien fermés.</p>${tip('Active ' + E('Pixel Perfect', 'Pixel parfait') + ' dans les ' + E('Global Tool Options', 'Options globales des outils') + ' : quand tu traces une ligne, Pixelorama enlève les pixels « en escalier » en trop. Tes traits seront plus propres !')}`},
      {t: 'Étape C : les ombres et les yeux', h: `<p>Imagine que le soleil est <b>en haut à gauche</b>. Ajoute ta couleur d'ombre sur le <b>bas</b> et la <b>droite</b> de chaque zone (sous les cheveux, sous les bras, en bas de la tunique).</p><p>Pour les yeux : <b>2 pixels</b> foncés suffisent, séparés par 2 pixels de peau. Un pixel blanc à côté donne un regard vivant !</p>
        ${fig(`<svg viewBox="0 0 120 70" width="240" style="font-family:Pixelify,sans-serif"><rect width="120" height="70" fill="#fffdf4"/><circle cx="20" cy="14" r="8" fill="#ffd84a"/><text x="32" y="18" font-size="9">la lumière vient d'ici</text><rect x="50" y="30" width="30" height="30" fill="#3d7bff"/><rect x="70" y="30" width="10" height="30" fill="#2552c4"/><rect x="50" y="50" width="30" height="10" fill="#2552c4"/><text x="84" y="58" font-size="9">ombre</text></svg>`, "L'ombre se place du côté opposé à la lumière")}`},
      {t: 'Étape D : sauvegarder et exporter en PNG', h: `${ol(['Sauvegarde ton travail : ' + K('Ctrl', 'S') + ' → <code>MesJeux\\Dessins\\heros.pxo</code>.', 'Menu ' + E('File', 'Fichier') + ' → ' + E('Export...', 'Exporter...') + ' (' + K('Ctrl', 'E') + ').', 'Onglet ' + E('Image', 'Image') + '. Laisse ' + E('Resize', 'Redimensionner') + ' à <b>100 %</b>.', 'Clique sur ' + E('Browse', 'Parcourir') + ', choisis le dossier <code>Dessins</code>, nomme le fichier <code>heros.png</code>, puis clique sur ' + E('Export', 'Exporter') + '.'])}
        ${M.dialog({app: 'pxo', title: 'Export...', rows: [['#tabs', ['Image', 'Spritesheet'], 0], ['Frames:', 'All frames'], ['Layers:', 'Visible layers'], ['Resize:', '100 %', true], ['Path:', 'Documents/MesJeux/Dessins'], ['File name:', 'heros.png', true]], buttons: ['Cancel', 'Export'], hlBtn: 1})}
        ${warn('Ne mets <b>pas</b> le redimensionnement à 400 % pour Godot ! On garde l\'image en vraie taille (16 × 16). C\'est Godot qui l\'agrandira proprement, sans flou.')}`}
    ],
    defi: {t: 'Le héros sous tous les angles', h: '<p>Sur une toile de <b>48 × 16</b>, dessine ton héros 3 fois côte à côte : <b>de face</b>, <b>de dos</b>, et <b>de profil</b> (tourné vers la droite). Garde les mêmes couleurs et la même taille !</p>', indice: 'Copie ton héros de face : outil ' + E('Rectangular Selection', 'Sélection rectangulaire') + ' ' + K('R') + ', sélectionne-le, ' + K('Ctrl', 'C') + ' puis ' + K('Ctrl', 'V') + ', et déplace la copie avec ' + E('Move', 'Déplacer') + ' ' + K('M') + '. De dos : remplace le visage par des cheveux. De profil : un seul œil, le nez qui dépasse d\'un pixel.', solution: 'Toile 48 × 16 (ou ' + E('Project', 'Projet') + ' → ' + E('Resize Canvas', 'Redimensionner la toile') + '). Face en x 0 à 15, dos en 16 à 31 (cheveux à la place du visage, pas d\'yeux), profil en 32 à 47 (un œil, tête décalée, un bras visible). Cette planche sert de référence pour l\'animation de la séance 4.'},
    coffre: {t: 'Le truc des pros : le contour coloré', h: 'Beaucoup d\'artistes n\'utilisent pas de noir pur pour les contours, mais une version très foncée de la couleur voisine (bleu nuit autour du bleu, brun foncé autour de la peau). On appelle ça le « selout » (<i>selective outline</i>). Essaie, c\'est magique !'},
    bilan: ['Une palette limitée rend le pixel art plus lisible', 'Silhouette → aplats → ombres → détails', 'Exporter en .png à 100 % pour Godot']},
  /* ---------------------------------------------------------------- 1-4 */
  {id: '1-4', num: 4, titre: 'Donner vie au héros : l\'animation', ico: 'etoile', tags: ['dessin', 'anim'],
    resume: 'Créer une marche en 6 images et exporter une planche de sprites',
    fee: "Un dessin animé, c'est une suite de dessins qui changent un tout petit peu. En les faisant défiler vite, notre cerveau croit que ça bouge ! On va faire marcher ton héros dans 3 directions.",
    objectifs: ['Comprendre les images (' + E('frames', 'images') + ') et la pelure d\'oignon', 'Créer 2 images de marche pour le bas, le haut et le côté', 'Exporter une ' + E('spritesheet', 'planche de sprites') + ' pour Godot'],
    etapes: [
      {t: 'Les images clés de la marche', h: `<p>Pour une marche simple, il suffit de <b>2 images par direction</b> : jambe gauche en avant, puis jambe droite en avant.</p>
        ${fig(`<svg viewBox="0 0 300 110" width="300" style="font-family:Pixelify,sans-serif"><rect width="300" height="110" fill="#fffdf4"/>${[0, 1, 2, 3, 4, 5].map(i => `<g transform="translate(${8 + i * 48},10)"><rect width="40" height="40" fill="#fff" stroke="#1d1530"/>${spriteSVG('heros', 40).replace('<svg', '<svg x="0" y="0"')}<text x="20" y="56" text-anchor="middle" font-size="11">${i + 1}</text></g>`).join('')}<text x="56" y="92" text-anchor="middle" font-size="12">bas</text><text x="152" y="92" text-anchor="middle" font-size="12">haut</text><text x="248" y="92" text-anchor="middle" font-size="12">côté</text><line x1="104" y1="70" x2="104" y2="100" stroke="#999"/><line x1="200" y1="70" x2="200" y2="100" stroke="#999"/></svg>`, "6 images : 2 vers le bas, 2 vers le haut, 2 sur le côté (vers la droite)")}
        ${info('Pas besoin d\'animer la marche vers la gauche : Godot sait retourner l\'image en miroir ! C\'est une astuce utilisée dans de nombreux jeux.')}`},
      {t: 'Ajouter des images dans la Timeline', h: `${ol(['Ouvre <code>heros.pxo</code>.', 'Dans la ' + E('Timeline', 'Ligne de temps') + ', clique sur le bouton ' + E('Add a new frame', 'Ajouter une nouvelle image') + ' (le <b>+</b>). Une image 2 vide apparaît.', 'Plus pratique : clic droit sur l\'image 1 → ' + E('Clone Frame', 'Cloner l\'image') + '. L\'image 2 est une copie de la 1 : tu n\'as qu\'à modifier les jambes !', 'Répète jusqu\'à avoir <b>6 images</b>.'])}
        ${M.pixelorama({art: 'heros', frames: 6, cur: 1, hl: ['timeline'], notes: ['Chaque case numérotée est une image (' + E('frame', 'image') + '). Celle entourée en jaune est l\'image affichée sur la toile.']})}`},
      {t: 'La pelure d\'oignon', h: `<p>Active le bouton ${E('Onion Skinning', 'Pelure d\'oignon')} (🧅) dans la Timeline. Tu vois alors l'image précédente en transparence, comme sur du papier calque. Parfait pour que ton héros ne « saute » pas d'une image à l'autre !</p>
        ${ol(['Image 1 : face, jambe gauche un pixel plus bas.', 'Image 2 : face, jambe droite un pixel plus bas.', 'Images 3 et 4 : de dos, même principe.', 'Images 5 et 6 : de profil vers la <b>droite</b>, une jambe devant puis l\'autre.'])}
        <p>Clique sur ▶ (${E('Play', 'Lecture')}) pour voir l'animation. Règle ${E('FPS', 'images par seconde')} sur <b>6</b> environ.</p>
        ${tip('Pour une marche plus vivante, fais aussi monter la tête d\'un pixel sur une image sur deux : on dirait que le héros rebondit !')}`},
      {t: 'Exporter la planche de sprites', h: `<p>Une ${G('spritesheet', 'spritesheet')} (planche de sprites) range toutes les images dans un seul fichier PNG, en grille. Godot adore ça !</p>
        ${ol(['Sauvegarde (' + K('Ctrl', 'S') + ').', 'Menu ' + E('File', 'Fichier') + ' → ' + E('Export...', 'Exporter...') + '.', 'Choisis l\'onglet ' + E('Spritesheet', 'Planche de sprites') + '.', E('Orientation', 'Orientation') + ' : choisis <b>Rows</b> (' + E('Rows', 'Rangées') + '). Une case ' + E('Columns:', 'Colonnes :') + ' apparaît juste en dessous : mets <b>2</b>.', 'Nomme le fichier <code>heros_marche.png</code> et clique sur ' + E('Export', 'Exporter') + '.'])}
        ${M.dialog({app: 'pxo', title: 'Export...', rows: [['#tabs', ['Image', 'Spritesheet'], 1], ['Frames:', 'All frames'], ['Orientation:', 'Rows', true], ['Columns:', '2', true], ['Resize:', '100 %'], ['File name:', 'heros_marche.png', true]], buttons: ['Cancel', 'Export'], hlBtn: 1})}
        ${warn('Piège ! L\'option <b>Columns</b> proposée au départ range les images <b>de haut en bas</b>, colonne par colonne : dans Godot, elles seraient dans le désordre. Avec <b>Rows</b>, les images sont rangées comme les mots d\'un livre : de gauche à droite, puis à la ligne. C\'est exactement l\'ordre que Godot lit. Règle à retenir pour toutes tes planches : <b>Orientation = Rows</b>, et <b>Columns</b> = le nombre d\'images par ligne.')}
        ${fig(`<svg viewBox="0 0 120 150" width="120" style="font-family:Pixelify,sans-serif"><rect width="120" height="150" fill="#fffdf4"/>${[0, 1, 2, 3, 4, 5].map(i => `<g transform="translate(${20 + (i % 2) * 40},${10 + Math.floor(i / 2) * 44})"><rect width="38" height="38" fill="#fff" stroke="#1d1530"/>${spriteSVG('heros', 38).replace('<svg', '<svg x="0" y="0"')}<text x="2" y="10" font-size="9">${i + 1}</text></g>`).join('')}</svg>`, 'Le résultat : 2 colonnes × 3 lignes, soit 32 × 48 pixels')}`}
    ],
    defi: {t: 'Le héros qui respire', h: '<p>Crée un nouveau fichier <code>heros_repos.pxo</code> avec une animation « au repos » de 2 images : le héros de face, et le même avec les épaules et la tête un pixel plus bas. Lis-la à 2 FPS : il respire !</p>', indice: 'Clone l\'image 1, sélectionne le haut du corps avec ' + K('R') + ', et descends-le d\'un pixel avec la flèche ' + K('↓') + ' du clavier pendant que l\'outil ' + E('Move', 'Déplacer') + ' est actif.', solution: 'Image 1 = pose normale. Image 2 = clone, sélection rectangulaire de la tête + torse, déplacement de 1 px vers le bas (outil Move + flèche bas), retouche des pixels laissés vides. FPS de la Timeline à 2. Exporter en spritesheet Columns = 2.'},
    coffre: {t: "L'animation en 2 images", h: 'Dans beaucoup de jeux des années 80, les héros n\'avaient que 2 images de marche par direction. Ce n\'est pas la quantité d\'images qui compte, c\'est le choix des bonnes poses !'},
    bilan: ['Une animation = des images qui changent un peu', 'La pelure d\'oignon montre l\'image précédente', 'Une spritesheet range toutes les images dans un seul PNG']},
  /* ---------------------------------------------------------------- 1-5 */
  {id: '1-5', num: 5, titre: 'Le Moteur se réveille : premier projet Godot', ico: 'etoile', tags: ['install', 'scene'],
    resume: "Créer le projet, visiter l'éditeur et régler le pixel art",
    fee: "Godot est un peu comme un immense atelier avec plein d'établis. Ne t'inquiète pas si ça a l'air compliqué au début : on va visiter chaque zone ensemble, et tu n'en utiliseras que quelques-unes.",
    objectifs: ['Créer le projet de ton jeu « {JEU} »', 'Connaître les zones de l\'éditeur', 'Régler Godot pour un pixel art bien net'],
    etapes: [
      {t: 'Créer le projet', h: `${ol(['Lance Godot. Dans le ' + E('Project Manager', 'Gestionnaire de projets') + ', clique sur <b>+ ' + E('Create', 'Créer') + '</b>.', E('Project Name', 'Nom du projet') + ' : écris le nom de ton jeu sans accents ni espaces, par exemple <code>LegendeDuRubis</code>.', E('Project Path', 'Chemin du projet') + ' : clique sur ' + E('Browse', 'Parcourir') + ' et choisis <code>Documents\\MesJeux\\Projets</code>. Laisse ' + E('Create Folder', 'Créer un dossier') + ' coché.', E('Renderer', 'Moteur de rendu') + ' : choisis <b>Compatibility</b>.', 'Clique sur ' + E('Create & Edit', 'Créer et modifier') + '.'])}
        ${M.dialog({title: 'Create New Project', rows: [['Project Name:', 'LegendeDuRubis', true], ['Project Path:', 'C:/.../Documents/MesJeux/Projets/LegendeDuRubis'], ['Create Folder:', '☑ On'], ['Renderer:', '○ Forward+  ○ Mobile  ● Compatibility', true], ['Version Control Metadata:', 'Git']], buttons: ['Cancel', 'Create & Edit'], hlBtn: 1})}
        ${info('<b>Compatibility</b> est le rendu le plus léger : parfait pour la 2D et pour les PC pas très puissants. Il permet aussi, plus tard, de publier ton jeu sur une page web.')}`},
      {t: "Visite guidée de l'éditeur", h: `${M.godot({tree: 'empty', fs: ['📁 res://', '  🖼️ icon.svg'], hl: ['menu', 'main', 'play', 'scene', 'fs', 'viewport', 'inspector', 'bottom'], notes: [
          'Les menus : ' + E('Scene', 'Scène') + ', ' + E('Project', 'Projet') + ', ' + E('Debug', 'Débogage') + ', ' + E('Editor', 'Éditeur') + ', ' + E('Help', 'Aide') + '.',
          'Les écrans principaux : <b>2D</b> (ton monde), <b>3D</b>, ' + E('Script', 'Script') + ' (le code), ' + E('Game', 'Jeu') + ' (le jeu qui tourne) et ' + E('AssetLib', 'Bibliothèque de ressources') + '.',
          'Les boutons pour lancer le jeu : ▶ ' + E('Run Project', 'Lancer le projet') + ' (' + K('F5') + ') et 🎬 ' + E('Run Current Scene', 'Lancer la scène actuelle') + ' (' + K('F6') + ').',
          'Le dock ' + E('Scene', 'Scène') + ' : l\'arbre des éléments de ta scène.',
          'Le dock ' + E('FileSystem', 'Système de fichiers') + ' : les fichiers de ton projet. <code>res://</code> veut dire « le dossier de mon jeu ».',
          'La vue 2D : là où tu poses et vois les éléments. Le rectangle violet est l\'écran du jeu.',
          'L\'' + E('Inspector', 'Inspecteur') + ' : les réglages de l\'élément sélectionné. À côté : ' + E('Signals', 'Signaux') + ' et ' + E('Groups', 'Groupes') + '.',
          'Le panneau du bas : ' + E('Output', 'Sortie') + ' (les messages), ' + E('Debugger', 'Débogueur') + ', ' + E('Animation', 'Animation') + '...']})}
        ${tip('Dans Godot 4.8, tu peux déplacer chaque panneau (on dit un ' + G('dock', 'dock') + ') en le glissant. Si tu t\'es perdu : menu ' + E('Editor', 'Éditeur') + ' → ' + E('Editor Layout', 'Disposition de l\'éditeur') + ' → ' + E('Default', 'Par défaut') + '.')}`},
      {t: 'Ranger le projet', h: `<p>Dans le dock ${E('FileSystem', 'Système de fichiers')}, fais un clic droit sur <code>res://</code> → ${E('Create New', 'Créer nouveau')} → ${E('Folder...', 'Dossier...')}. Crée ces dossiers :</p>
        ${tbl(['Dossier', 'Ce qu\'on y range'], [['<code>art</code>', 'les images PNG (héros, décors, monstres)'], ['<code>scenes</code>', 'les scènes (.tscn) : héros, salles, monstres'], ['<code>scripts</code>', 'le code (.gd)'], ['<code>sons</code>', 'les bruitages et musiques']])}
        <p>Ensuite, ouvre l'Explorateur Windows à côté de Godot, et <b>glisse</b> <code>heros_marche.png</code> depuis <code>MesJeux\\Dessins</code> jusque dans le dossier <code>art</code> du dock ${E('FileSystem', 'Système de fichiers')}. Godot le copie dans ton projet.</p>`},
      {t: 'Réglages magiques du pixel art', h: `<p>Par défaut, Godot lisse les images agrandies : ton héros serait tout flou 😱. On corrige ça une fois pour toutes.</p>
        ${ol(['Menu ' + E('Project', 'Projet') + ' → ' + E('Project Settings...', 'Paramètres du projet...') + '.', 'En haut à droite, active l\'interrupteur ' + E('Advanced Settings', 'Paramètres avancés') + '.', 'Dans la barre ' + E('Filter Settings', 'Filtrer les paramètres') + ', tape <code>texture filter</code>. Dans ' + E('Rendering', 'Rendu') + ' → ' + E('Textures', 'Textures') + ', règle ' + E('Default Texture Filter', 'Filtre de texture par défaut') + ' sur <b>Nearest</b>.', 'Tape maintenant <code>viewport</code> : dans ' + E('Display', 'Affichage') + ' → ' + E('Window', 'Fenêtre') + ', règle ' + E('Viewport Width', 'Largeur de la vue') + ' = <b>320</b> et ' + E('Viewport Height', 'Hauteur de la vue') + ' = <b>180</b>.', 'Juste en dessous : ' + E('Window Width Override', 'Largeur forcée de la fenêtre') + ' = <b>1280</b> et ' + E('Window Height Override', 'Hauteur forcée de la fenêtre') + ' = <b>720</b>.', 'Tape <code>stretch</code> : ' + E('Stretch Mode', 'Mode d\'étirement') + ' = <b>viewport</b>.', 'Ferme la fenêtre (' + E('Close', 'Fermer') + ').'])}
        ${M.dialog({title: 'Project Settings (project.godot)', rows: [['#tabs', ['General', 'Input Map', 'Localization', 'Globals', 'Plugins'], 0], ['Filter Settings:', 'texture filter'], ['Default Texture Filter', 'Nearest', true]], buttons: ['Close']})}
        ${math('Ton jeu fera <b>320 × 180</b> pixels, puis sera agrandi <b>4 fois</b> pour remplir une fenêtre de 1280 × 720 (car 320 × 4 = 1280 et 180 × 4 = 720). Sur un écran Full HD (1920 × 1080), ce sera 6 fois ! Avec des cases de 16 pixels, l\'écran affiche 20 cases de large (320 ÷ 16 = 20).')}`}
    ],
    coffre: {t: 'Godot, fait par le monde entier', h: 'Godot est développé par des milliers de bénévoles de tous les pays. Il est gratuit, et les jeux que tu crées sont 100 % à toi : tu peux même les vendre un jour, sans rien payer à personne !'},
    bilan: ['Un projet Godot est un dossier avec un fichier project.godot', 'Les docks : Scene, FileSystem, Inspector', 'Nearest + 320 × 180 + viewport = pixel art net']},
  /* ---------------------------------------------------------------- 1-6 */
  {id: '1-6', num: 6, titre: 'La carte magique : x, y et les nodes', ico: 'parchemin', tags: ['maths', 'scene'],
    resume: 'Comprendre les coordonnées, les nodes et créer la scène du héros',
    fee: "Dans un jeu vidéo, chaque chose a une <b>adresse</b> sur l'écran, comme une case de bataille navale. Et chaque chose est construite avec des briques appelées <b>nodes</b>. Ce sont les deux secrets les plus importants de Godot !",
    objectifs: ['Comprendre x et y (et pourquoi y descend !)', 'Comprendre les nodes et les scènes', 'Créer la scène du héros'],
    etapes: [
      {t: 'La carte au trésor (x et y)', h: `<p>Pour dire où se trouve un objet, on donne deux nombres :</p>${ul(['<b style="color:#e0344b">x</b> : combien de pixels vers la <b>droite</b>', '<b style="color:#2fa84f">y</b> : combien de pixels vers le <b>bas</b>'])}
        ${demo('xy')}
        ${warn('Surprise ! En maths au collège, y monte vers le haut. Mais dans Godot (et presque tous les jeux vidéo), <b>y descend</b>. Pourquoi ? Parce que les écrans se dessinent ligne par ligne, de haut en bas, comme quand tu lis un livre.')}`},
      {t: 'Et les nombres négatifs ?', h: `<p>Le point (0, 0) n'est pas forcément le bord de l'écran. On peut aller à gauche de 0 ou au-dessus de 0 : on utilise alors des nombres <b>négatifs</b>.</p>
        ${fig(`<svg viewBox="0 0 320 80" width="320" style="font-family:Pixelify,sans-serif"><rect width="320" height="80" fill="#fffdf4"/><line x1="10" y1="40" x2="310" y2="40" stroke="#1d1530" stroke-width="2"/>${[-3, -2, -1, 0, 1, 2, 3].map((n, i) => `<line x1="${40 + i * 40}" y1="34" x2="${40 + i * 40}" y2="46" stroke="#1d1530" stroke-width="2"/><text x="${40 + i * 40}" y="64" text-anchor="middle" font-size="13" fill="${n < 0 ? '#e0344b' : n > 0 ? '#3d7bff' : '#1d1530'}">${n}</text>`).join('')}<text x="80" y="22" font-size="12" fill="#e0344b">⬅ vers la gauche</text><text x="200" y="22" font-size="12" fill="#3d7bff">vers la droite ➡</text></svg>`, 'Sur l\'axe x : négatif = à gauche, positif = à droite')}
        ${tbl(['Si le héros va...', 'x change de', 'y change de'], [['➡ à droite', '<b>+</b> (augmente)', '0'], ['⬅ à gauche', '<b>−</b> (diminue)', '0'], ['⬇ en bas', '0', '<b>+</b> (augmente)'], ['⬆ en haut', '0', '<b>−</b> (diminue)']])}
        ${math('Monter, c\'est donc <b>enlever</b> du y. Un héros en (100, 50) qui monte de 10 pixels arrive en (100, 40).')}`},
      {t: 'Les nodes : des briques de Lego', h: `<p>Dans Godot, tout est fait de ${G('nodes', 'node')} (on prononce « node »). Chaque node a <b>un seul talent</b> : afficher une image, jouer un son, détecter un contact... On les emboîte pour fabriquer des choses plus grandes. Un groupe de nodes enregistré ensemble s'appelle une ${G('scène', 'scene')}.</p>${demo('arbre')}
        ${info('Ton jeu entier sera un assemblage de scènes : la scène du héros, la scène du slime, la scène d\'une salle... Une scène peut contenir d\'autres scènes, comme des poupées russes.')}`},
      {t: 'Créer la scène du héros', h: `${ol(['Menu ' + E('Scene', 'Scène') + ' → ' + E('New Scene', 'Nouvelle scène') + '.', 'Dans le dock ' + E('Scene', 'Scène') + ', clique sur <b>+ ' + E('Other Node', 'Autre node') + '</b>.', 'Dans la fenêtre ' + E('Create New Node', 'Créer un nouveau node') + ', tape <code>CharacterBody2D</code> dans la recherche et double-clique dessus.', 'Double-clique sur son nom dans l\'arbre et renomme-le <code>Heros</code>.', 'Dans l\'' + E('Inspector', 'Inspecteur') + ', règle ' + E('Motion Mode', 'Mode de mouvement') + ' sur <b>Floating</b> (' + E('Floating', 'Flottant') + ').'])}
        ${M.dialog({title: 'Create New Node', rows: [['Search:', 'CharacterBody2D', true], ['#list', ['▾ Node', '  ▾ Node2D', '    ▾ CollisionObject2D', '      ▾ PhysicsBody2D', '        <b>CharacterBody2D</b>'], 4], ['#html', '<div style="color:#8e95a3;padding:4px">Description: A 2D physics body specialized for characters moved by script.</div>']], buttons: ['Cancel', 'Create'], hlBtn: 1})}
        ${info('<b>' + E('CharacterBody2D', 'Corps de personnage 2D') + '</b> est le node parfait pour un personnage qu\'on dirige : il sait se déplacer et s\'arrêter contre les murs. Le mode <b>Floating</b> lui dit qu\'il n\'y a <b>pas de gravité</b> : c\'est le bon réglage pour un jeu vu de dessus. Le mode <b>Grounded</b> (par défaut) est fait pour les jeux de plateforme, avec un sol et un plafond.')}`},
      {t: 'Ajouter l\'image animée et la forme de collision', h: `${ol(['Sélectionne <code>Heros</code>, puis clique sur <b>+</b> (en haut du dock ' + E('Scene', 'Scène') + ') ou ' + K('Ctrl', 'A') + '. Ajoute un <b>AnimatedSprite2D</b>.', 'Resélectionne <code>Heros</code> et ajoute un <b>CollisionShape2D</b>.', 'Un petit triangle ⚠️ apparaît : Godot te dit que la forme n\'est pas choisie. Sélectionne <code>CollisionShape2D</code> ; dans l\'' + E('Inspector', 'Inspecteur') + ', clique sur ' + E('Shape', 'Forme') + ' → <b>New RectangleShape2D</b>.', 'Clique sur le mot <b>RectangleShape2D</b> pour déplier ses réglages, et tape ' + E('Size', 'Taille') + ' : x = <b>10</b>, y = <b>6</b>. Puis, dans ' + E('Transform', 'Transformation') + ', règle ' + E('Position', 'Position') + ' : x = 0, y = <b>−3</b>. Le rectangle est maintenant sous la petite croix : ce seront les <b>pieds</b>.', 'Sélectionne <code>AnimatedSprite2D</code> et règle sa ' + E('Position', 'Position') + ' : x = 0, y = <b>−8</b>. L\'image du héros (16 pixels de haut) sera dessinée juste au-dessus de la croix.', 'Sauvegarde la scène : ' + K('Ctrl', 'S') + ' → dossier <code>scenes</code> → <code>heros.tscn</code>.'])}
        ${M.godot({tree: [['CharacterBody2D', 'Heros'], ['AnimatedSprite2D', 'AnimatedSprite2D', 1], ['CollisionShape2D', 'CollisionShape2D', 1, 'sel']], sceneTab: 'heros', fs: ['📁 res://', '  📁 art', '    🖼️ heros_marche.png', '  📁 scenes', '    🎬 heros.tscn', '  📁 scripts', '  📁 sons'], insp: {type: 'CollisionShape2D', props: [['#', 'CollisionShape2D'], ['Shape', 'RectangleShape2D', true], ['Disabled', '☐'], ['#', 'Transform'], ['Position', 'x 0  y -3']]}, view: `<div style="position:absolute;left:52px;top:32px">${spriteSVG('heros', 16)}</div><div style="position:absolute;left:55px;top:42px;width:10px;height:5px;border:1px solid #6cf;background:#6cf4"></div>`, zoom: '800 %', hl: ['scene', 'inspector'], notes: ['L\'arbre du héros : le parent <code>Heros</code> et ses deux enfants.', 'Les réglages de la forme de collision.']})}
        ${info('Pour l\'instant, tu ne vois pas encore ton héros : son image arrive à la séance suivante. C\'est normal ! La petite croix au milieu de la vue, c\'est l\'<b>origine</b> du héros : sa position (x, y). On la place à ses pieds, comme un pion posé sur un plateau de jeu.')}
        ${tip('Pourquoi la collision seulement sur les pieds ? Dans un jeu vu de dessus, ça permet à la tête du héros de passer « devant » un mur, ce qui donne une jolie impression de profondeur. Et l\'origine aux pieds servira au monde 3 pour savoir qui est devant qui.')}`}
    ],
    defi: {t: 'Le calcul du géomètre', h: '<p>Ton héros est en position (<b>48, 32</b>). Il fait 3 pas vers la droite puis 2 pas vers le haut. Chaque pas mesure 16 pixels. Quelle est sa nouvelle position ? Vérifie avec la démo de l\'étape 1 !</p>', indice: 'Droite = on ajoute à x. Haut = on enlève à y. 3 pas de 16, c\'est 3 × 16 = 48.', solution: 'x = 48 + 3 × 16 = 96 ; y = 32 − 2 × 16 = 0. Réponse : (96, 0), le héros est tout en haut de l\'écran.'},
    coffre: {t: 'Le premier jeu vidéo', h: 'L\'un des tout premiers jeux vidéo, <i>Tennis for Two</i> (1958), affichait une balle sur l\'écran d\'un appareil de laboratoire. Déjà, la position de la balle était calculée avec x et y !'},
    bilan: ['x va vers la droite, y vers le BAS', 'Les nombres négatifs vont à gauche ou en haut', 'Une scène = un arbre de nodes ; CharacterBody2D pour le héros']},
  /* ---------------------------------------------------------------- 1-7 */
  {id: '1-7', num: 7, titre: 'Premiers pas : faire bouger le héros', ico: 'parchemin', tags: ['code', 'anim', 'maths'],
    resume: 'Les animations, les touches ZQSD et ton tout premier script',
    fee: "Aujourd'hui, c'est un grand jour : tu vas écrire ton premier <b>script</b> ! Un script, c'est une liste d'ordres pour l'ordinateur. Il ne comprend pas le français, alors on utilise un langage spécial : le <b>GDScript</b>.",
    objectifs: ['Découper la spritesheet en animations', 'Créer les actions haut, bas, gauche, droite (ZQSD + flèches)', 'Écrire le script de déplacement'],
    etapes: [
      {t: 'Créer les animations', h: `${ol(['Ouvre <code>heros.tscn</code> et sélectionne <code>AnimatedSprite2D</code>.', 'Dans l\'' + E('Inspector', 'Inspecteur') + ', clique sur ' + E('Sprite Frames', 'Images du sprite') + ' → <b>New SpriteFrames</b>, puis clique à nouveau dessus : le panneau ' + E('SpriteFrames', 'Images du sprite') + ' s\'ouvre en bas.', 'Renomme l\'animation <code>default</code> en <code>marche_bas</code> (double-clic sur son nom).', 'Clique sur le bouton ' + E('Add frames from a Sprite Sheet', 'Ajouter des images depuis une planche') + ' (icône en forme de grille ▦) et choisis <code>art/heros_marche.png</code>.', 'Règle ' + E('Horizontal', 'Horizontal') + ' = <b>2</b> et ' + E('Vertical', 'Vertical') + ' = <b>3</b>. Clique sur les images <b>1 et 2</b>, puis sur ' + E('Add 2 Frame(s)', 'Ajouter 2 image(s)') + '.', 'Clique sur ' + E('Add Animation', 'Ajouter une animation') + ' (📄+), nomme-la <code>marche_haut</code> et ajoute les images 3 et 4. Fais pareil pour <code>marche_cote</code> avec les images 5 et 6.', 'Pour chaque animation, règle la vitesse à <b>6 FPS</b>.', 'Ton héros apparaît enfin dans la vue 2D ! Vérifie que le rectangle bleu de collision est bien sous ses pieds. Sinon, corrige la ' + E('Position', 'Position') + ' de l\'AnimatedSprite2D.'])}
        ${M.godot({tree: [['CharacterBody2D', 'Heros'], ['AnimatedSprite2D', 'AnimatedSprite2D', 1, 'sel'], ['CollisionShape2D', 'CollisionShape2D', 1]], sceneTab: 'heros', bottomTabs: ['Output', 'Debugger', 'Audio', 'Animation', 'SpriteFrames'], bottom: {tab: 'SpriteFrames', html: `<div style="display:grid;grid-template-columns:150px 1fr;gap:8px"><div><div style="color:#8e95a3">Animations: 📄+ 📋 🗑</div><div style="background:#3b5d8f;padding:1px 4px">marche_bas</div><div style="padding:1px 4px">marche_haut</div><div style="padding:1px 4px">marche_cote</div><div style="color:#8e95a3;margin-top:4px">Speed: 6 FPS · Loop 🔁</div></div><div><div style="color:#8e95a3">Animation Frames: ▶ ■ <span style="outline:2px solid #ff3d71;padding:0 3px">▦</span> ...</div><div style="display:flex;gap:4px;margin-top:4px"><span style="background:#1c1f26;padding:2px">${spriteSVG('heros', 32)}</span><span style="background:#1c1f26;padding:2px">${spriteSVG('heros', 32)}</span></div></div></div>`}, hl: ['bottom'], notes: ['Le panneau ' + E('SpriteFrames', 'Images du sprite') + ' : la liste des animations à gauche, leurs images à droite. Le bouton entouré ▦ découpe une planche de sprites.']})}`},
      {t: 'Créer les actions du clavier', h: `<p>Au lieu de dire « la touche Z », on crée des <b>actions</b> : « haut », « bas »... Comme ça, on peut associer plusieurs touches (et plus tard une manette) à la même action !</p>
        ${ol(['Menu ' + E('Project', 'Projet') + ' → ' + E('Project Settings...', 'Paramètres du projet...') + ' → onglet ' + E('Input Map', 'Contrôles') + '.', 'Dans le champ ' + E('Add New Action', 'Ajouter une nouvelle action') + ', tape <code>haut</code> puis clique sur <b>+ ' + E('Add', 'Ajouter') + '</b>. Crée aussi <code>bas</code>, <code>gauche</code> et <code>droite</code>.', 'Sur la ligne <code>haut</code>, clique sur le <b>+</b> à droite. La fenêtre ' + E('Event Configuration', 'Configuration de l\'événement') + ' écoute ton clavier : appuie sur <b>Z</b>, puis <b>OK</b>.', 'Clique encore sur le <b>+</b> de <code>haut</code> et appuie sur la <b>flèche du haut</b>, puis OK.', 'Fais pareil : <code>bas</code> = S et ↓, <code>gauche</code> = Q et ←, <code>droite</code> = D et →.'])}
        ${M.dialog({title: 'Project Settings (project.godot)', rows: [['#tabs', ['General', 'Input Map', 'Localization', 'Globals', 'Plugins'], 1], ['#html', '<div style="display:flex;gap:4px;margin-bottom:4px"><span style="flex:1;background:#1c1f26;padding:2px 6px;border-radius:3px">Add New Action</span><span style="background:#3c4352;padding:2px 8px;border-radius:3px">+ Add</span></div>'], ['#list', ['▾ haut <span style="float:right">＋ 🗑</span>', '    ⌨ W (Physical)', '    ⌨ Up (Physical)', '▾ bas', '    ⌨ S (Physical)', '    ⌨ Down (Physical)', '▸ gauche', '▸ droite'], 0]], buttons: ['Close']})}
        ${warn('Godot affiche « W (Physical) » quand tu appuies sur ton Z ? C\'est <b>normal</b> ! Il retient la <b>position</b> de la touche sur le clavier. Sur les claviers anglais (QWERTY), cette touche s\'appelle W. Avantage : ton jeu marchera aussi chez un ami qui a un clavier anglais. C\'est pour ça que les tutos anglais parlent de « WASD » : c\'est notre « ZQSD » !')}`},
      {t: 'Attacher un script au héros', h: `${ol(['Sélectionne le node <code>Heros</code>.', 'Clique sur l\'icône ' + E('Attach Script', 'Attacher un script') + ' (le parchemin 📜 avec un + vert, en haut du dock ' + E('Scene', 'Scène') + ').', 'Dans la fenêtre : ' + E('Language', 'Langage') + ' = GDScript, ' + E('Template', 'Modèle') + ' = <b>Object: Empty</b>, ' + E('Path', 'Chemin') + ' = <code>res://scripts/heros.gd</code>.', 'Clique sur ' + E('Create', 'Créer') + '. L\'écran ' + E('Script', 'Script') + ' s\'ouvre !'])}
        ${M.dialog({title: 'Attach Node Script', rows: [['Language:', 'GDScript'], ['Inherits:', 'CharacterBody2D'], ['Template:', '☑ Object: Empty', true], ['Built-in Script:', '☐ On'], ['Path:', 'res://scripts/heros.gd', true]], buttons: ['Cancel', 'Create'], hlBtn: 1})}
        ${warn('Ne choisis pas le modèle « CharacterBody2D: Basic Movement » : il est fait pour les jeux de plateforme (avec gravité et saut). Notre héros, lui, se promène vu de dessus !')}`},
      {t: 'Écrire le code du déplacement', h: `<p>Recopie ce code (ou utilise le bouton Copier). Lis bien les commentaires après les <code>#</code> : ils expliquent chaque ligne, et l'ordinateur les ignore.</p>
        ${code(`
extends CharacterBody2D
# Ce script est attaché à un CharacterBody2D : il peut donc utiliser ses pouvoirs.

@export var vitesse: float = 80.0   # pixels par seconde

func _physics_process(_delta: float) -> void:
    # 1) On lit les touches : le résultat est une "flèche" (un Vector2)
    var direction := Input.get_vector("gauche", "droite", "haut", "bas")
    # 2) La vitesse du héros = la flèche × la vitesse
    velocity = direction * vitesse
    # 3) On bouge, et on s'arrête contre les murs
    move_and_slide()
`, 'GDScript', 'scripts/heros.gd')}
        ${demo('vecteur')}
        ${math('<code>Input.get_vector</code> donne un ' + G('Vector2', 'vector2') + ' : deux nombres (x ; y) entre −1 et 1. Si tu appuies sur D, c\'est (1 ; 0). Sur Z, c\'est (0 ; −1), car monter, c\'est aller vers les y négatifs ! En diagonale, c\'est environ (0,71 ; 0,71) : Godot raccourcit la flèche pour que le héros n\'aille pas plus vite en diagonale.')}
        ${warn('En GDScript, les <b>décalages</b> au début des lignes (l\'' + G('indentation', 'indentation') + ') sont super importants : ils montrent ce qui est « à l\'intérieur » de la fonction. Utilise la touche ' + K('Tab') + '. Godot le fait souvent tout seul quand tu appuies sur ' + K('Entrée') + ' après les deux-points <code>:</code>.')}`},
      {t: 'Animer selon la direction', h: `<p>Ajoute ce code <b>sous</b> le précédent. La première ligne (<code>@onready</code>) va tout en haut, sous <code>@export</code>.</p>
        ${code(`
@onready var anim: AnimatedSprite2D = $AnimatedSprite2D

# (dans _physics_process, ajoute cette ligne tout à la fin :)
    mettre_a_jour_animation(direction)

# Et cette nouvelle fonction tout en bas du fichier :
func mettre_a_jour_animation(direction: Vector2) -> void:
    if direction == Vector2.ZERO:
        anim.stop()            # immobile : on revient à la 1re image
        return
    if abs(direction.x) > abs(direction.y):
        anim.play("marche_cote")
        anim.flip_h = direction.x < 0   # vers la gauche ? on retourne l'image !
    elif direction.y > 0:
        anim.play("marche_bas")
    else:
        anim.play("marche_haut")
`, 'GDScript', 'à ajouter dans heros.gd')}
        ${tip('Avant de tester : sélectionne <code>Heros</code> et, dans l\'' + E('Inspector', 'Inspecteur') + ', règle ' + E('Transform', 'Transformation') + ' → ' + E('Position', 'Position') + ' sur (160, 90). Sinon, le héros est en (0, 0), tout en haut à gauche de l\'écran du jeu, à moitié caché ! (Quand tu le poseras dans une salle à la séance 8, c\'est sa place dans la salle qui comptera.)')}
        <p>Teste ta scène avec ${K('F6')} (${E('Run Current Scene', 'Lancer la scène actuelle')}). Le jeu apparaît dans l'onglet ${E('Game', 'Jeu')}. Clique dedans, puis appuie sur ZQSD ou les flèches : ton héros marche ! 🎉</p>
        ${info('<code>$AnimatedSprite2D</code> veut dire « mon enfant qui s\'appelle AnimatedSprite2D ». Le <code>$</code> est un raccourci pour trouver un node dans l\'arbre. <code>@onready</code> attend que la scène soit prête avant de le chercher.')}
`}
    ],
    defi: {t: 'Le sprint du héros', h: '<p>Ajoute une action <code>courir</code> (touche <b>Maj</b>). Quand elle est maintenue, le héros va <b>deux fois plus vite</b>.</p>', indice: 'La fonction <code>Input.is_action_pressed("courir")</code> renvoie <code>true</code> (vrai) tant que la touche est enfoncée. Utilise un <code>if</code> pour multiplier la vitesse par 2.', solution: code(`
func _physics_process(_delta: float) -> void:
    var direction := Input.get_vector("gauche", "droite", "haut", "bas")
    var v := vitesse
    if Input.is_action_pressed("courir"):
        v = vitesse * 2
    velocity = direction * v
    move_and_slide()
    mettre_a_jour_animation(direction)`) + '<p>Bonus : <code>anim.speed_scale = 2.0</code> pendant la course pour accélérer aussi l\'animation (et le remettre à 1.0 sinon).</p>'},
    coffre: {t: 'Le secret du _delta', h: '<code>_physics_process</code> est appelée <b>60 fois par seconde</b> ! Le <code>delta</code>, c\'est le temps écoulé depuis la dernière fois (environ 0,016 seconde). On a mis un tiret bas devant (<code>_delta</code>) pour dire à Godot : « je sais, je ne m\'en sers pas ici ». <code>move_and_slide()</code> l\'utilise déjà en secret.'},
    bilan: ['Les actions (Input Map) regroupent plusieurs touches', 'Input.get_vector donne une direction (Vector2)', 'velocity = direction × vitesse, puis move_and_slide()']},
  /* ---------------------------------------------------------------- 1-8 */
  {id: '1-8', num: 8, titre: 'Bâtir la salle des ruines', ico: 'cadenas', tags: ['dessin', 'niveau', 'physique'],
    resume: 'Dessiner des tuiles, les peindre avec TileMapLayer et ajouter des murs',
    fee: "Un héros, c'est bien. Un héros dans un monde, c'est mieux ! Les décors des jeux rétro sont faits de petites tuiles carrées, comme un carrelage. On va en dessiner, puis les peindre dans Godot.",
    objectifs: ['Dessiner un ' + E('tileset', 'jeu de tuiles') + ' de 8 tuiles', 'Créer la scène de la salle avec un TileMapLayer', 'Rendre les murs solides et y placer le héros'],
    etapes: [
      {t: 'Dessiner les tuiles dans Pixelorama', h: `${ol(['Nouvelle toile de <b>64 × 32</b> pixels (4 tuiles de large, 2 de haut).', 'Pour voir les cases : ' + E('Edit', 'Édition') + ' → ' + E('Preferences', 'Préférences') + ' → ' + E('Canvas', 'Toile') + ' → ' + E('Grid', 'Grille') + ' : taille <b>16 × 16</b>. Puis ' + E('View', 'Affichage') + ' → ' + E('Show Grid', 'Afficher la grille') + '.', 'Dessine une tuile par case : herbe, herbe fleurie, chemin, eau (ligne du haut) ; mur de pierre, colonne en ruine, buisson, sol de dalles (ligne du bas).', 'Exporte en PNG : <code>tuiles_plaine.png</code>, puis glisse-le dans le dossier <code>art</code> de Godot.'])}
        ${fig(`<svg viewBox="0 0 64 32" width="256" shape-rendering="crispEdges" style="border:2px solid #1d1530"><rect width="16" height="16" fill="#5cc85a"/><rect x="3" y="4" width="1" height="2" fill="#3a9a3a"/><rect x="11" y="9" width="1" height="2" fill="#3a9a3a"/><rect x="16" width="16" height="16" fill="#5cc85a"/><rect x="20" y="4" width="2" height="2" fill="#ff86c8"/><rect x="26" y="10" width="2" height="2" fill="#ffd84a"/><rect x="32" width="16" height="16" fill="#d8b878"/><rect x="36" y="5" width="2" height="1" fill="#b89858"/><rect x="48" width="16" height="16" fill="#3d9bff"/><rect x="51" y="5" width="4" height="1" fill="#9fd8ff"/><rect y="16" width="16" height="16" fill="#8a8aa0"/><rect y="23" width="16" height="1" fill="#5a5a70"/><rect x="7" y="16" width="1" height="7" fill="#5a5a70"/><rect x="3" y="24" width="1" height="8" fill="#5a5a70"/><rect x="16" y="16" width="16" height="16" fill="#5cc85a"/><rect x="20" y="17" width="8" height="15" fill="#c9c2b0"/><rect x="18" y="17" width="12" height="3" fill="#a8a090"/><rect x="32" y="16" width="16" height="16" fill="#5cc85a"/><rect x="34" y="18" width="12" height="11" fill="#24903a"/><rect x="37" y="20" width="3" height="2" fill="#4fd65a"/><rect x="48" y="16" width="16" height="16" fill="#b4ad9c"/><rect x="48" y="23" width="16" height="1" fill="#8a8478"/><rect x="55" y="16" width="1" height="16" fill="#8a8478"/></svg>`, 'Exemple de tileset 64 × 32 : 8 tuiles de 16 × 16')}
        ${tip('Pour que l\'herbe ne fasse pas de « carrés » visibles quand on la répète, évite de mettre des détails collés aux bords de la tuile.')}`},
      {t: 'Créer la scène de la salle', h: `${ol(['Dans Godot : ' + E('Scene', 'Scène') + ' → ' + E('New Scene', 'Nouvelle scène') + ', puis <b>' + E('2D Scene', 'Scène 2D') + '</b>. Renomme le node en <code>Salle1</code>.', 'Ajoute un enfant <b>TileMapLayer</b> et renomme-le <code>Sol</code>.', 'Dans l\'' + E('Inspector', 'Inspecteur') + ' : ' + E('Tile Set', 'Jeu de tuiles') + ' → <b>New TileSet</b>. Clique dessus pour l\'ouvrir : vérifie que ' + E('Tile Size', 'Taille des tuiles') + ' vaut 16 × 16.', 'En bas, ouvre l\'onglet ' + E('TileSet', 'Jeu de tuiles') + '. Glisse <code>tuiles_plaine.png</code> dans la colonne ' + E('Tiles', 'Tuiles') + ' à gauche.', 'Godot demande s\'il doit créer les tuiles automatiquement : clique sur ' + E('Yes', 'Oui') + '.', 'Sauvegarde : <code>scenes/salle_1.tscn</code>.'])}
        ${M.godot({tree: [['Node2D', 'Salle1'], ['TileMapLayer', 'Sol', 1, 'sel']], sceneTab: 'salle_1', insp: {type: 'TileMapLayer', name: 'Sol', props: [['#', 'TileMapLayer'], ['Tile Map Data', '...'], ['Enabled', '☑'], ['Tile Set', 'TileSet', true], ['#', 'Rendering'], ['Y Sort Origin', '0']]}, bottomTabs: ['Output', 'Debugger', 'Audio', 'Animation', 'TileMap', 'TileSet'], bottom: {tab: 'TileSet', html: '<div style="display:grid;grid-template-columns:110px 110px 1fr;gap:6px"><div><div style="color:#8e95a3">Tiles</div><div style="background:#3b5d8f;padding:1px 4px">🖼 tuiles_plaine</div><div style="color:#8e95a3">+ 🗑</div></div><div><div style="color:#8e95a3">Setup | Select | <b>Paint</b></div></div><div style="background:#1c1f26;height:60px;border-radius:3px;display:grid;place-items:center;color:#8e95a3">(ta planche de tuiles)</div></div>'}, hl: ['inspector', 'bottom'], notes: ['La propriété ' + E('Tile Set', 'Jeu de tuiles') + ' du TileMapLayer.', 'L\'onglet ' + E('TileSet', 'Jeu de tuiles') + ' : on y glisse l\'image des tuiles.']})}`},
      {t: 'Rendre les murs solides', h: `${ol(['Clique sur la ressource ' + E('TileSet', 'Jeu de tuiles') + ' dans l\'' + E('Inspector', 'Inspecteur') + ' pour la déplier. Trouve ' + E('Physics Layers', 'Couches physiques') + ' → ' + E('Add Element', 'Ajouter un élément') + '.', 'Dans l\'onglet ' + E('TileSet', 'Jeu de tuiles') + ' du bas, choisis le mode <b>' + E('Paint', 'Peindre') + '</b>.', 'Dans ' + E('Paint Properties', 'Propriétés à peindre') + ', choisis ' + E('Physics', 'Physique') + ' → ' + E('Physics Layer 0', 'Couche physique 0') + '.', 'Clique sur les tuiles <b>mur</b>, <b>colonne</b>, <b>buisson</b> et <b>eau</b> : un carré bleuté les recouvre. Elles sont maintenant solides !'])}
        ${info('On ne met pas de collision sur l\'herbe, le chemin et les dalles : le héros doit pouvoir marcher dessus.')}`},
      {t: 'Peindre la salle', h: `${ol(['Ouvre l\'onglet ' + E('TileMap', 'Carte de tuiles') + ' en bas.', 'Choisis une tuile d\'herbe, puis l\'outil ' + E('Paint', 'Peindre') + ' (crayon) ou ' + E('Rect', 'Rectangle') + '.', 'Peins un sol de <b>20 × 11 tuiles</b> qui remplit le rectangle violet de l\'écran.', 'Entoure la salle de murs, et ajoute des colonnes en ruine et des buissons. Le <b>clic droit</b> efface une tuile.'])}
        ${fig(`<svg viewBox="0 0 320 176" width="320" shape-rendering="crispEdges" style="border:2px solid #1d1530">${(() => { let r = ''; for (let y = 0; y < 11; y++) for (let x = 0; x < 20; x++) { const wall = x === 0 || y === 0 || x === 19 || y === 10; const col = (x === 5 && y === 3) || (x === 14 && y === 7) || (x === 9 && y === 5); r += `<rect x="${x * 16}" y="${y * 16}" width="16" height="16" fill="${wall ? '#8a8aa0' : col ? '#c9c2b0' : (x + y) % 5 ? '#5cc85a' : '#4fb84a'}" stroke="${wall ? '#5a5a70' : 'none'}"/>`; } return r; })()}<g transform="translate(152,80)">${spriteSVG('heros', 16).replace('<svg', '<svg x="0" y="0"')}</g></svg>`, 'Une salle de 20 × 11 tuiles, avec des murs tout autour')}`},
      {t: 'Placer le héros et lancer le jeu', h: `${ol(['Glisse <code>scenes/heros.tscn</code> depuis le dock ' + E('FileSystem', 'Système de fichiers') + ' jusque dans la vue 2D, au milieu de la salle. Le héros devient un enfant de <code>Salle1</code> (avec une icône 🎬 : c\'est une scène dans la scène !).', 'Appuie sur ' + K('F5') + ' (' + E('Run Project', 'Lancer le projet') + '). Godot demande quelle est la scène principale : clique sur ' + E('Select Current', 'Choisir l\'actuelle') + '.', 'Promène-toi : le héros doit s\'arrêter contre les murs !'])}
        ${M.godot({tree: [['Node2D', 'Salle1'], ['TileMapLayer', 'Sol', 1], ['CharacterBody2D', 'Heros', 1, 'scene sel']], sceneTab: 'salle_1', main: 'Game', view: `<svg viewBox="0 0 320 180" style="width:100%;height:100%" shape-rendering="crispEdges">${(() => { let r = ''; for (let y = 0; y < 12; y++) for (let x = 0; x < 20; x++) { const wall = x === 0 || y === 0 || x === 19 || y === 10; r += `<rect x="${x * 16}" y="${y * 16}" width="16" height="16" fill="${wall ? '#8a8aa0' : '#5cc85a'}"/>`; } return r; })()}<g transform="translate(150,80)">${spriteSVG('heros', 16).replace('<svg', '<svg x="0" y="0"')}</g></svg>`, hl: ['play', 'viewport'], notes: ['Le bouton ▶ ' + E('Run Project', 'Lancer le projet') + ' (' + K('F5') + '). Le bouton ■ ' + E('Stop', 'Arrêter') + ' (' + K('F8') + ') arrête le jeu.', 'Dans Godot 4.8, le jeu s\'affiche directement dans l\'onglet ' + E('Game', 'Jeu') + '. Clique dedans pour que le clavier réponde.']})}
        ${warn('Le héros traverse les murs ? Vérifie que : 1) ta ' + E('Physics Layer', 'Couche physique') + ' est bien peinte sur les tuiles mur ; 2) le ' + E('CollisionShape2D', 'Forme de collision 2D') + ' du héros a bien une forme ; 3) tu as bien écrit <code>move_and_slide()</code>.')}`}
    ],
    defi: {t: 'Le labyrinthe des ruines', h: '<p>Transforme ta salle en petit <b>labyrinthe</b> avec des murs intérieurs, un seul chemin vers un coin secret, et une mare (des tuiles d\'eau) à contourner.</p>', indice: 'Dessine d\'abord ton labyrinthe sur une feuille quadrillée de 20 × 11 cases. Ensuite, peins les murs dans Godot avec l\'outil ' + E('Line', 'Ligne') + ' ou ' + E('Rect', 'Rectangle') + ', c\'est plus rapide.', solution: 'Pas de solution unique. Vérifier : bordure fermée, au moins un chemin praticable de 1 tuile de large (le rectangle de collision du héros fait 10 px, il passe dans 16 px), l\'eau a bien la collision peinte. Tester avec F5.'},
    coffre: {t: 'Les mondes en tuiles', h: 'Les consoles 8 bits ne pouvaient pas stocker de grandes images de décor. Elles gardaient seulement une petite planche de tuiles, et une liste disant « ici la tuile n° 3, là la n° 7 »... C\'est exactement ce que fait ton TileMapLayer !'},
    bilan: ['Un tileset = une planche de tuiles 16 × 16', 'TileMapLayer + TileSet pour peindre le décor', 'Les Physics Layers rendent certaines tuiles solides']},
  /* ---------------------------------------------------------------- 1-9 */
  {id: '1-9', num: 9, titre: 'La chasse aux rubis', ico: 'rubis', tags: ['scene', 'code', 'ui'],
    resume: 'Créer des rubis à ramasser, utiliser un signal et afficher un compteur',
    fee: "Que serait un jeu d'aventure sans trésors ? On va semer des rubis dans la salle. Pour savoir quand le héros en touche un, Godot utilise une magie très puissante : les <b>signaux</b> !",
    objectifs: ['Dessiner un rubis animé', 'Créer une scène Rubis avec un Area2D', 'Utiliser le signal body_entered et afficher le score'],
    etapes: [
      {t: 'Dessiner le rubis', h: `<p>Dans Pixelorama, crée une toile 16 × 16 et dessine un rubis (ou une gemme de la couleur de ton choix). Fais <b>4 images</b> : sur chacune, un petit éclat blanc se déplace sur la pierre ✨.</p><div class="center">${spriteSVG('rubis', 96)}</div><p>Exporte en spritesheet (${E('Orientation', 'Orientation')} = <b>Rows</b>, ${E('Columns', 'Colonnes')} = <b>4</b>) : <code>rubis.png</code> (64 × 16), et glisse-le dans <code>art</code>.</p>`},
      {t: 'La scène Rubis', h: `${ol(['Nouvelle scène, ' + E('Other Node', 'Autre node') + ' : <b>Area2D</b>, renommé <code>Rubis</code>.', 'Ajoute un enfant <b>AnimatedSprite2D</b> avec une animation de 4 images (comme à la séance 7, mais avec ' + E('Horizontal', 'Horizontal') + ' = <b>4</b> et ' + E('Vertical', 'Vertical') + ' = <b>1</b>, puis clique sur les 4 images). Active ' + E('Autoplay on Load', 'Lecture auto au chargement') + ' (le bouton ▶| à côté du nom de l\'animation).', 'Ajoute un enfant <b>CollisionShape2D</b> avec un <b>CircleShape2D</b> qui couvre le rubis.', 'Sauvegarde : <code>scenes/rubis.tscn</code>.'])}
        ${info('Un ' + G('Area2D', 'area2d') + ' est une <b>zone invisible</b> qui détecte quand quelque chose entre dedans... mais elle ne bloque pas le passage, contrairement à un mur. Parfait pour les objets à ramasser, les pièges ou les portes !')}`},
      {t: 'Brancher le signal', h: `<p>Un ${G('signal', 'signal')}, c'est comme une sonnette : quand quelque chose se passe, le node « sonne », et une fonction est appelée.</p>
        ${ol(['Sélectionne le node <code>Rubis</code> et attache-lui un script <code>scripts/rubis.gd</code> (modèle ' + E('Object: Empty', 'Objet : vide') + ').', 'Dans le panneau de droite, clique sur l\'onglet ' + E('Signals', 'Signaux') + ' (à côté de l\'' + E('Inspector', 'Inspecteur') + ').', 'Double-clique sur <code>body_entered(body: Node2D)</code>.', 'Dans la fenêtre, laisse <code>Rubis</code> sélectionné et clique sur ' + E('Connect', 'Connecter') + '. Godot écrit la fonction pour toi !'])}
        ${M.godot({tree: [['Area2D', 'Rubis', 0, 'sel script'], ['AnimatedSprite2D', 'AnimatedSprite2D', 1], ['CollisionShape2D', 'CollisionShape2D', 1]], sceneTab: 'rubis', rightTab: 'Signals', signals: [['#', 'Area2D'], ['area_entered(area: Area2D)'], ['area_exited(area: Area2D)'], ['body_entered(body: Node2D)', true], ['body_exited(body: Node2D)'], ['#', 'CollisionObject2D'], ['input_event(...)'], ['mouse_entered()']], hl: ['inspector'], notes: ['L\'onglet ' + E('Signals', 'Signaux') + ' liste toutes les « sonnettes » du node. <code>body_entered</code> sonne quand un corps (comme le héros) entre dans la zone.']})}`},
      {t: 'Le code du rubis et du héros', h: `<p>Complète <code>rubis.gd</code> :</p>${code(`
extends Area2D

func _on_body_entered(body: Node2D) -> void:
    # Est-ce que ce corps sait ramasser des rubis ? (le héros, oui !)
    if body.has_method("ramasser_rubis"):
        body.ramasser_rubis()
        queue_free()   # le rubis disparaît
`, 'GDScript', 'scripts/rubis.gd')}
        <p>Puis, dans <code>heros.gd</code>, ajoute en haut une variable, et en bas une fonction :</p>${code(`
var rubis: int = 0

func ramasser_rubis() -> void:
    rubis += 1     # c'est pareil que : rubis = rubis + 1
    print("Rubis : ", rubis)
`, 'GDScript', 'à ajouter dans heros.gd')}
        <p>Ouvre <code>salle_1.tscn</code> et glisse 5 rubis dans la salle. Lance avec ${K('F5')} et ramasse-les. Regarde le panneau ${E('Output', 'Sortie')} en bas : « Rubis : 1 », « Rubis : 2 »... 💎</p>
        ${info('<code>print()</code> écrit un message dans le panneau ' + E('Output', 'Sortie') + '. Les développeurs s\'en servent tout le temps pour vérifier que leur code fait bien ce qu\'ils pensent.')}`},
      {t: 'Afficher le compteur à l\'écran', h: `${ol(['Dans <code>salle_1.tscn</code>, ajoute à <code>Salle1</code> un enfant <b>CanvasLayer</b> nommé <code>HUD</code> (il reste fixe à l\'écran, même quand la caméra bouge).', 'Ajoute à <code>HUD</code> un enfant <b>Label</b> nommé <code>LabelRubis</code>. Dans l\'' + E('Inspector', 'Inspecteur') + ', écris ' + E('Text', 'Texte') + ' = <code>Rubis : 0</code>. Place-le en haut à gauche.', 'Dans <code>heros.gd</code>, ajoute en haut : <code>@export var label_rubis: Label</code>.', 'Sélectionne le <code>Heros</code> dans la salle : dans l\'' + E('Inspector', 'Inspecteur') + ', une case ' + E('Label Rubis', 'Label Rubis') + ' est apparue. Clique sur ' + E('Assign...', 'Assigner...') + ' et choisis <code>LabelRubis</code>.'])}
        ${code(`
func ramasser_rubis() -> void:
    rubis += 1
    if label_rubis:
        label_rubis.text = "Rubis : " + str(rubis)
`, 'GDScript', 'nouvelle version dans heros.gd')}
        ${info('<code>str(rubis)</code> transforme le nombre 3 en texte "3", pour pouvoir le coller au mot "Rubis : ". On ne peut pas additionner directement un nombre et un texte !')}
        ${tip('Le texte est trop gros ou flou ? Dans l\'' + E('Inspector', 'Inspecteur') + ' du Label, ouvre ' + E('Theme Overrides', 'Surcharges du thème') + ' → ' + E('Font Sizes', 'Tailles de police') + ' et essaie 8 ou 16. Au monde 4, on mettra une vraie police pixel art.')}`}
    ],
    defi: {t: 'Le grand rubis', h: '<p>Crée un <b>rubis bleu</b> qui vaut <b>5 rubis</b> d\'un coup. Astuce : il peut utiliser la même scène, avec une variable <code>@export var valeur: int = 1</code>.</p>', indice: 'Change <code>ramasser_rubis()</code> pour qu\'elle reçoive un nombre : <code>func ramasser_rubis(nombre: int)</code>. Le rubis l\'appelle avec <code>body.ramasser_rubis(valeur)</code>. Pour le bleu, change <code>valeur</code> dans l\'Inspector et la couleur avec ' + E('Modulate', 'Teinte') + '.', solution: code(`
# rubis.gd
extends Area2D
@export var valeur: int = 1

func _on_body_entered(body: Node2D) -> void:
    if body.has_method("ramasser_rubis"):
        body.ramasser_rubis(valeur)
        queue_free()

# heros.gd
func ramasser_rubis(nombre: int) -> void:
    rubis += nombre
    if label_rubis:
        label_rubis.text = "Rubis : " + str(rubis)`) + '<p>Dans la salle, sélectionner une instance de rubis : Valeur = 5, et ' + E('Visibility', 'Visibilité') + ' → ' + E('Modulate', 'Teinte') + ' = bleu.</p>'},
    coffre: {t: 'Les signaux, une idée géniale', h: 'Sans les signaux, chaque rubis devrait vérifier 60 fois par seconde « est-ce que le héros me touche ? ». Avec les signaux, le rubis attend tranquillement que le moteur physique le prévienne. C\'est plus rapide et plus simple !'},
    bilan: ['Area2D = zone qui détecte sans bloquer', 'Un signal appelle une fonction quand un événement arrive', 'CanvasLayer + Label pour afficher un score']},
  /* ---------------------------------------------------------------- 1-10 */
  {id: '1-10', num: 10, titre: 'Le premier monstre : le slime', ico: 'slime', tags: ['dessin', 'code', 'ia', 'physique'],
    resume: 'Un slime qui patrouille, des points de vie et le retour au début',
    fee: "Attention, {PSEUDO} ! Un slime rôde dans les ruines. Il n'est pas très malin : il fait des allers-retours. Mais s'il te touche, aïe ! Aujourd'hui, tu programmes ton premier ennemi et tes premières <b>conditions</b>.",
    objectifs: ['Dessiner un slime qui rebondit', 'Programmer une patrouille avec <code>if</code>', 'Gérer les dégâts et recommencer la salle'],
    etapes: [
      {t: 'Dessiner le slime', h: `<p>Toile 16 × 16, 2 images : une ronde, une plus écrasée (comme un ballon qui rebondit). Exporte <code>slime.png</code> en spritesheet (${E('Orientation', 'Orientation')} = <b>Rows</b>, ${E('Columns', 'Colonnes')} = <b>2</b>).</p><div class="center">${spriteSVG('slime', 96)}</div>${tip('L\'effet « écraser-étirer » (<i>squash and stretch</i>) est une règle célèbre des dessins animés : un objet qui rebondit s\'aplatit en touchant le sol et s\'étire en remontant.')}`},
      {t: 'La scène du slime', h: `${ol(['Nouvelle scène : <b>CharacterBody2D</b> nommé <code>Slime</code>, avec ' + E('Motion Mode', 'Mode de mouvement') + ' = <b>Floating</b> (comme le héros).', 'Enfants : <b>AnimatedSprite2D</b> (animation « saute » en lecture auto, ' + E('Position', 'Position') + ' y = −8 : l\'origine est aux pieds, comme pour le héros), <b>CollisionShape2D</b> (rectangle sur le bas du slime).', 'Ajoute aussi un enfant <b>Area2D</b> nommé <code>ZoneDegats</code>, avec son propre <b>CollisionShape2D</b> un peu <b>plus grand</b> que celui du slime.', 'Sauvegarde : <code>scenes/slime.tscn</code>.'])}
        ${M.godot({tree: [['CharacterBody2D', 'Slime', 0, 'script'], ['AnimatedSprite2D', 'AnimatedSprite2D', 1], ['CollisionShape2D', 'CollisionShape2D', 1], ['Area2D', 'ZoneDegats', 1, 'sel sig'], ['CollisionShape2D', 'CollisionShape2D', 2]], sceneTab: 'slime', view: `<div style="position:absolute;left:50px;top:30px">${spriteSVG('slime', 20)}</div><div style="position:absolute;left:45px;top:35px;width:30px;height:20px;border:1px dashed #6cf"></div>`, zoom: '600 %', hl: ['scene'], notes: ['Le slime a deux formes : une pour se cogner aux murs, et une zone un peu plus grande qui « blesse » le héros.']})}
        ${info('Pourquoi une zone plus grande ? Le slime et le héros sont tous les deux des corps solides : ils se bloquent mutuellement et leurs formes ne se chevauchent jamais. La zone plus grande dépasse un peu, elle peut donc détecter le héros.')}`},
      {t: 'Programmer la patrouille', h: `<p>Attache un script <code>scripts/slime.gd</code> au <code>Slime</code> :</p>${code(`
extends CharacterBody2D

@export var vitesse: float = 30.0
@export var distance: float = 48.0   # 3 tuiles de chaque côté

var depart: Vector2   # la position de départ
var sens: int = 1     # 1 = vers la droite, -1 = vers la gauche

func _ready() -> void:
    depart = position   # _ready est appelée une fois, au début

func _physics_process(_delta: float) -> void:
    velocity = Vector2(sens * vitesse, 0)
    move_and_slide()
    # Trop loin à droite ? On repart à gauche. Et inversement.
    if position.x > depart.x + distance:
        sens = -1
    elif position.x < depart.x - distance:
        sens = 1
    # On se cogne à un mur ? Demi-tour !
    if is_on_wall():
        sens = -sens
`, 'GDScript', 'scripts/slime.gd')}
        ${demo('patrouille')}
        ${info('<code>if</code> veut dire « si », <code>elif</code> « sinon, si », et <code>else</code> « sinon ». C\'est avec ça que l\'ordinateur prend des décisions. <code>&gt;</code> veut dire « plus grand que » et <code>&lt;</code> « plus petit que ».')}`},
      {t: 'Les dégâts', h: `<p>Sélectionne <code>ZoneDegats</code>, onglet ${E('Signals', 'Signaux')}, connecte <code>body_entered</code> au node <b>Slime</b> (choisis bien <code>Slime</code> dans la liste !). Puis ajoute dans <code>slime.gd</code> :</p>${code(`
func _on_zone_degats_body_entered(body: Node2D) -> void:
    if body.has_method("prendre_degats"):
        body.prendre_degats(1)
`, 'GDScript', 'à ajouter dans slime.gd')}
        <p>Et dans <code>heros.gd</code> :</p>${code(`
var vies: int = 3

func prendre_degats(quantite: int) -> void:
    vies -= quantite
    print("Aïe ! Vies restantes : ", vies)
    if vies <= 0:
        # Plus de vies : on recommence la salle depuis le début
        get_tree().call_deferred("reload_current_scene")
`, 'GDScript', 'à ajouter dans heros.gd')}
        ${info('<code>call_deferred</code> veut dire « fais-le juste après, quand tu auras fini ce que tu fais ». On ne doit pas recharger la scène pendant que le moteur physique calcule les collisions.')}`},
      {t: 'Tester comme un pro', h: `${ol(['Place 1 ou 2 slimes dans <code>salle_1.tscn</code>, loin du héros.', 'Lance le jeu (' + K('F5') + ') et vérifie : le slime fait ses allers-retours, fait demi-tour contre les murs, et te retire une vie quand il te touche.', 'Laisse-toi toucher 3 fois : la salle recommence !'])}
        ${tip('Pour mieux voir les formes invisibles pendant le jeu : menu ' + E('Debug', 'Débogage') + ' → coche ' + E('Visible Collision Shapes', 'Formes de collision visibles') + '. Super utile pour comprendre un bug !')}
        ${fee('Bravo {PSEUDO} ! Tu as un héros qui marche, une salle, des trésors et un monstre : c\'est déjà un vrai petit jeu ! Le Roi Gluant t\'attend sur la carte pour un combat de questions. Révise bien !')}`},
      {t: 'Point de contrôle : le script du héros', h: `<p>Ton héros sait marcher, ramasser des rubis et perdre des vies. Avant le combat contre le Roi Gluant, compare ton script avec celui-ci : c\'est le meilleur moyen de repérer une ligne oubliée ou un décalage.</p>${controle('heros.gd à la fin du monde 1', CK_HEROS_1, 'scripts/heros.gd')}${tip('Si ton jeu marche mais que ton script est un peu différent, garde le tien ! Ce point de contrôle sert surtout quand quelque chose ne marche pas.')}`}
    ],
    defi: {t: 'Le slime vertical', h: '<p>Crée un deuxième type de slime qui patrouille de <b>haut en bas</b> au lieu de gauche à droite. Bonus : une case à cocher <code>@export var vertical: bool</code> pour choisir dans l\'Inspector !</p>', indice: 'Dans la version verticale, c\'est <code>velocity = Vector2(0, sens * vitesse)</code>, et on compare <code>position.y</code> avec <code>depart.y</code>.', solution: code(`
@export var vertical: bool = false

func _physics_process(_delta: float) -> void:
    if vertical:
        velocity = Vector2(0, sens * vitesse)
    else:
        velocity = Vector2(sens * vitesse, 0)
    move_and_slide()
    var ecart := position.y - depart.y if vertical else position.x - depart.x
    if ecart > distance:
        sens = -1
    elif ecart < -distance:
        sens = 1
    if is_on_wall():
        sens = -sens`) + '<p>Grâce au mode <b>Floating</b> réglé à l\'étape 2, <code>is_on_wall()</code> détecte les obstacles de tous les côtés : en haut et en bas aussi.</p>'},
    coffre: {t: 'Le mode Floating', h: 'Les CharacterBody2D ont un réglage ' + E('Motion Mode', 'Mode de mouvement') + '. « Grounded » est pensé pour les jeux de plateforme (avec un sol et un plafond). « Floating » est idéal pour les jeux vus de dessus : tous les obstacles comptent comme des murs. C\'est pour ça que tous nos personnages sont en <b>Floating</b> !'},
    bilan: ['if / elif / else pour prendre des décisions', '_ready() au début, _physics_process() 60 fois par seconde', 'Une fonction peut recevoir des valeurs (prendre_degats(1))']}
  ],
  quiz: [
    {q: 'Dans Pixelorama, à quoi sert le clic droit de la souris ?', c: ['À rien', 'À utiliser le 2e outil (par exemple la gomme)', 'À fermer le logiciel', 'À zoomer'], ok: 1, e: 'Chaque bouton de la souris a son propre outil : gauche = bleu, droite = rouge.'},
    {q: 'Dans Godot, si le héros monte vers le haut de l\'écran, sa position y...', c: ['augmente', 'diminue', 'ne change pas', 'devient x'], ok: 1, e: 'Dans les jeux vidéo, y descend vers le bas. Monter, c\'est donc diminuer y.'},
    {q: 'Quel réglage rend le pixel art bien net dans Godot ?', c: ['Default Texture Filter = Nearest', 'Renderer = Forward+', 'Font Size = 8', 'Loop = On'], ok: 0, e: 'Nearest (le plus proche) agrandit chaque pixel en carré net, sans flou.'},
    {q: 'Quel node choisit-on pour un personnage que le joueur dirige ?', c: ['Sprite2D', 'Area2D', 'CharacterBody2D', 'Label'], ok: 2, e: 'CharacterBody2D sait bouger avec move_and_slide() et s\'arrêter contre les murs.'},
    {q: 'Que renvoie Input.get_vector("gauche", "droite", "haut", "bas") quand on appuie sur D ?', c: ['(0, 1)', '(1, 0)', '(-1, 0)', '(0, -1)'], ok: 1, e: 'D = droite = x positif : (1, 0).'},
    {q: 'Un Area2D sert à...', c: ['bloquer le héros comme un mur', 'détecter quand quelque chose entre dans une zone', 'jouer de la musique', 'dessiner des tuiles'], ok: 1, e: 'L\'Area2D détecte sans bloquer : parfait pour les rubis et les pièges.'},
    {q: 'Que fait queue_free() ?', c: ['Il met le jeu en pause', 'Il supprime le node de la scène', 'Il ajoute un rubis', 'Il sauvegarde'], ok: 1, e: 'queue_free() supprime proprement le node (le rubis disparaît).'},
    {q: 'Pourquoi Godot écrit « W (Physical) » quand on appuie sur Z ?', c: ['C\'est un bug', 'Il retient la position de la touche sur un clavier anglais QWERTY', 'Il ne connaît pas la lettre Z', 'Il faut acheter un autre clavier'], ok: 1, e: 'Le mode Physical retient la position de la touche, comme ça le jeu marche sur tous les claviers.'}
  ]
};
