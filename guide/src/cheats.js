/* ===== PENSE-BÊTES ===== */
const CHEATS = [
  {app: 'Pixelorama', titre: '🎨 Pixelorama : les outils', rows: [
    [I('px_crayon'), 'Crayon (' + E('Pencil', 'Crayon') + ')'],
    [I('px_gomme'), 'Gomme (' + E('Eraser', 'Gomme') + ')'],
    [I('px_seau'), 'Pot de peinture (' + E('Bucket', 'Seau') + ')'],
    [I('px_ombrage'), 'Ombrage (' + E('Shading', 'Ombrage') + ')'],
    [I('px_pipette'), 'Pipette (' + E('Color Picker', 'Pipette') + ') : prend une couleur du dessin'],
    [I('px_ligne'), 'Ligne (' + E('Line', 'Ligne') + ')'],
    [I('px_carre') + ' ' + I('px_rond'), 'Rectangle, ellipse'],
    [I('px_rectangle'), 'Sélection rectangulaire'],
    [I('px_bouger'), 'Déplacer (' + E('Move', 'Déplacer') + ')'],
    [I('px_zoom') + ' ' + I('px_main'), 'Loupe (' + E('Zoom', 'Zoom') + '), main (' + E('Pan', 'Déplacer la vue') + ')'],
    ['Clic gauche sur un outil', 'le met sur le <b>clic gauche</b> de la souris (en bleu)'],
    ['Clic droit sur un outil', 'le met sur le <b>clic droit</b> de la souris (en orange)']
  ]},
  {app: 'Pixelorama', titre: '🎨 Pixelorama : fichiers et vue', rows: [
    [E('File', 'Fichier') + ' → ' + E('New...', 'Nouveau...'), 'Nouveau dessin'],
    [E('File', 'Fichier') + ' → ' + E('Open...', 'Ouvrir...'), 'Ouvrir un fichier (ou glisse-le dans la fenêtre)'],
    [E('File', 'Fichier') + ' → ' + E('Save as...', 'Enregistrer sous...'), 'Enregistrer le projet .pxo'],
    [E('File', 'Fichier') + ' → ' + E('Overwrite', 'Écraser') + ' ou ' + E('Export', 'Exporter'), 'Remplacer l\'image du jeu'],
    [E('File', 'Fichier') + ' → ' + E('Export as...', 'Exporter sous...'), 'Créer une nouvelle image (nom, dossier, planche de sprites)'],
    [K('Ctrl', 'Z') + ' / ' + K('Ctrl', 'Y'), 'Annuler / Rétablir'],
    [K('Ctrl', 'C') + ' / ' + K('Ctrl', 'V'), 'Copier / Coller'],
    ['Molette', 'Zoomer et dézoomer'],
    [E('View', 'Affichage') + ' → ' + E('Show Grid', 'Afficher la grille'), 'Voir les cases'],
    [E('View', 'Affichage') + ' → ' + E('Mirror View', 'Vue en miroir'), 'Voir le dessin en miroir (pour repérer les défauts !)'],
    [I('px_lire'), 'Lire l\'animation, au-dessus des images'],
    [E('Window', 'Fenêtre') + ' → ' + E('Zen Mode', 'Mode zen'), 'Cacher tout sauf le dessin'],
    [E('Select', 'Sélection') + ' → ' + E('Clear', 'Effacer'), 'Enlever la sélection']
  ]},
  {app: 'Godot', titre: '🛠️ Godot : l\'éditeur', rows: [
    [I('jouer'), 'Sauvegarder et lancer tout le jeu'],
    [I('clap'), 'Sauvegarder et lancer seulement la scène ouverte'],
    [I('pause') + ' ' + I('stop'), 'Mettre en pause, arrêter le jeu'],
    [E('Scene', 'Scène') + ' → ' + E('Save Scene', 'Enregistrer la scène'), 'Enregistrer la scène'],
    [I('plus'), 'Ajouter un node enfant (' + E('Add Child Node', 'Ajouter un nœud enfant') + ')'],
    [I('instancier'), 'Ajouter une scène dans la scène (' + E('Instantiate Child Scene', 'Instancier une scène enfant') + ')'],
    ['Clic droit → ' + E('Duplicate', 'Dupliquer'), 'Copier le node'],
    ['Clic droit → ' + E('Rename', 'Renommer'), 'Changer son nom'],
    ['Clic droit → ' + E('Delete', 'Supprimer'), 'Le supprimer'],
    [K('Ctrl', 'Z'), 'Annuler'],
    [E('Help', 'Aide') + ' → ' + E('Search Help...', 'Chercher dans l\'aide...'), 'Chercher dans l\'aide']
  ]},
  {app: 'Godot', titre: '🛠️ Godot : la vue 2D', rows: [
    [I('selection'), 'Sélectionner et déplacer (' + E('Select Mode', 'Mode sélection') + ')'],
    [I('deplacer'), 'Déplacer seulement (' + E('Move Mode', 'Mode déplacement') + ')'],
    [I('tourner'), 'Tourner (' + E('Rotate Mode', 'Mode rotation') + ')'],
    [I('agrandir'), 'Agrandir (' + E('Scale Mode', 'Mode échelle') + ')'],
    [I('centrer'), 'Centrer la vue sur le node choisi'],
    ['Molette', 'Zoomer'],
    ['Clic molette maintenu', 'Déplacer la vue']
  ]},
  {app: 'Godot', titre: '📜 Godot : l\'éditeur de script', rows: [
    [K('Tab'), 'Décaler la ligne vers la droite'],
    ['Clic droit → ' + E('Unindent', 'Désindenter'), 'La décaler vers la gauche'],
    ['Clic droit → ' + E('Toggle Comment', 'Commenter ou décommenter'), 'Ajouter ou enlever le #'],
    [K('Ctrl', 'Z'), 'Annuler'],
    [K('Ctrl', 'C') + ' / ' + K('Ctrl', 'V'), 'Copier / Coller'],
    [K('Ctrl', 'F'), 'Chercher dans le script'],
    [E('Search', 'Rechercher') + ' → ' + E('Replace...', 'Remplacer...'), 'Remplacer un mot'],
    ['Glisser un node dans le script', 'Écrit son chemin $... tout seul']
  ]},
  {app: 'GDScript', titre: '🧪 GDScript : le mémo du sorcier', rows: [
    ['<code>var vies := 3</code>', 'Créer une variable'],
    ['<code>const VITESSE := 80</code>', 'Une constante (qui ne change jamais)'],
    ['<code>@export var degats := 1</code>', 'Variable réglable dans l\'Inspector'],
    ['<code>@onready var anim := $AnimatedSprite2D</code>', 'Récupérer un node enfant'],
    ['<code>func soigner(n: int) -> void:</code>', 'Créer une fonction'],
    ['<code>if vies <= 0:</code> / <code>elif</code> / <code>else:</code>', 'Conditions'],
    ['<code>for i in 5:</code>', 'Répéter 5 fois (i = 0, 1, 2, 3, 4)'],
    ['<code>for e in get_tree().get_nodes_in_group("ennemis"):</code>', 'Pour chaque ennemi'],
    ['<code>signal mort</code> puis <code>mort.emit()</code>', 'Créer et envoyer un signal'],
    ['<code>porte.ouverte.connect(_on_porte_ouverte)</code>', 'Écouter un signal par le code'],
    ['<code>await get_tree().create_timer(1.0).timeout</code>', 'Attendre 1 seconde'],
    ['<code>var t := create_tween()</code>', 'Animer une valeur en douceur'],
    ['<code>queue_free()</code>', 'Faire disparaître un node'],
    ['<code>preload("res://...tscn").instantiate()</code>', 'Créer une copie d\'une scène'],
    ['<code>print("vies = ", vies)</code>', 'Afficher une valeur dans le dock Output'],
    ['<code># un commentaire</code>', 'Une note pour toi, ignorée par Godot']
  ]},
  {app: 'GDScript', titre: '🧭 Les nombres du monde 2D', rows: [
    ['x qui augmente', 'vers la <b>droite</b> ➡️'],
    ['y qui augmente', 'vers le <b>bas</b> ⬇️ (attention, c\'est l\'inverse des maths du collège !)'],
    ['<code>Vector2(0, -1)</code>', 'vers le haut'],
    ['<code>velocity = direction * vitesse</code>', 'la vitesse = une flèche × un nombre'],
    ['<code>a.distance_to(b)</code>', 'la distance entre deux points'],
    ['<code>a.direction_to(b)</code>', 'la flèche qui va de a vers b'],
    ['<code>randi_range(1, 6)</code>', 'un nombre entier au hasard (un dé !)'],
    ['<code>TAU</code> ≈ 6,28', 'un tour complet en radians (PI = un demi-tour)']
  ]},
  {app: 'Dépannage', titre: '🚑 Ça ne marche pas ? Les 8 réflexes', rows: [
    ['Texte rouge dans l\'éditeur de script', 'Regarde la ligne indiquée en bas : souvent un <b>:</b> oublié, une parenthèse, ou un décalage mélangé (espaces et Tab)'],
    ['Le dessin est flou', 'Project Settings → Default Texture Filter = <b>Nearest</b>'],
    ['« Invalid access... on a null instance »', 'Le chemin <code>$...</code> est faux : vérifie le nom exact du node (majuscules comprises)'],
    ['Le héros traverse les murs', 'Le TileSet a-t-il un ' + E('Physics Layer', 'Calque physique') + ' et les tuiles une forme de collision ?'],
    ['Le signal ne fait rien', 'Est-il bien connecté ? (icône 📶 vert à côté du node, dock ' + E('Signals', 'Signaux') + ')'],
    ['Une touche ne répond pas', 'Le nom de l\'action est-il identique dans l\'Input Map et dans le code ?'],
    ['Les rubis ou les portes ne marchent plus (après le monde 4)', 'Coche la case <b>2</b> dans le ' + E('Collision Mask', 'Masque') + ' de leur Area2D : le héros est sur la couche 2'],
    ['Erreur « already exists »', 'Tu as écrit deux fois la même fonction (par exemple deux <code>_ready()</code>) : regroupe-les en une seule'],
    ['Erreur en changeant de salle', 'Utilise <code>call_deferred</code> pour changer de scène ou ajouter un node pendant une collision'],
    ['Vraiment bloqué ?', 'Prends une capture, note ce que tu as essayé, et demande de l\'aide : c\'est ce que font tous les pros !']
  ]}
];
