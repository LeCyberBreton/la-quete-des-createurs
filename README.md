![La Quête des Créateurs : dessine ton héros, code ton jeu](documentation/images/banniere.svg)

# La Quête des Créateurs

**Tu aimes les jeux vidéo ? Et si le prochain, c'était le tien ?**

La Quête des Créateurs est un guide interactif en français pour les jeunes
adolescents qui débutent en informatique. Séance après séance, tu dessines tes
personnages en pixel art et tu programmes ton propre jeu d'aventure avec deux
logiciels libres et gratuits : [Godot](https://godotengine.org/) et
[Pixelorama](https://orama-interactive.itch.io/pixelorama).

[![Télécharger le guide](documentation/images/bouton-telecharger.svg)](guide/la-quete-des-createurs.html)

## 🎮 Lancer la partie

1. Ouvre la page de
   [la-quete-des-createurs.html](guide/la-quete-des-createurs.html) et clique
   sur le bouton **Download raw file**.
2. Ouvre le fichier téléchargé dans un navigateur. Il fonctionne ensuite sans
   connexion.
3. Joue à la séance 0 : un petit jeu à trafiquer, sans rien installer. Ensuite,
   choisis ton pseudo et entre dans le premier monde.

**Équipement de départ :** un PC Windows et un adulte pour t'aider à installer
Godot 4.8, puis Pixelorama à la troisième séance. Le guide explique tout. Aucune expérience
n'est demandée : tu commences au niveau 1, comme tout le monde.

## 🗺️ La carte des mondes

7 mondes et un chapitre bonus, soit 59 séances d'environ 30 minutes. À la fin
de chaque monde, un gardien t'attend.

| Monde | Ce que tu vas créer |
| --- | --- |
| ![Décor du monde : Les Plaines de l'Aube](documentation/images/monde-1.svg) | **1. Les Plaines de l'Aube**<br>Un jeu déjà jouable, avec une île et trois salles, que tu transformes : ton héros, tes monstres, tes décors, tes salles et ton histoire.<br>⚔️ Gardien : Sire Gélatine |
| ![Décor du monde : Le Désert d'Ambre](documentation/images/monde-2.svg) | **2. Le Désert d'Ambre**<br>Une caméra qui suit le héros, des portes entre les salles, des cœurs, de la musique et un ennemi qui te poursuit.<br>⚔️ Gardien : le Sphinx des Sables |
| ![Décor du monde : La Jungle d'Émeraude](documentation/images/monde-3.svg) | **3. La Jungle d'Émeraude**<br>Une attaque à l'épée, des villageois qui parlent, des coffres, des clés et du butin.<br>⚔️ Gardien : le Gardien de Jade |
| ![Décor du monde : Néo-Lumen, la cité des machines](documentation/images/monde-4.svg) | **4. Néo-Lumen, la cité des machines**<br>Un écran titre, un menu pause, des options, une sauvegarde et des robots à laser.<br>⚔️ Gardien : OMEGA-7 |
| ![Décor du monde : Les Pics de Givre](documentation/images/monde-5.svg) | **5. Les Pics de Givre**<br>Des énigmes, des blocs à pousser, de la glace qui glisse, de la neige et des lumières.<br>⚔️ Gardien : le Golem de Givre |
| ![Décor du monde : La Tour des Arcanes](documentation/images/monde-6.svg) | **6. La Tour des Arcanes**<br>Un inventaire, de l'artisanat, de l'équipement et des sorts à fusionner.<br>⚔️ Gardien : l'Archimage Égaré |
| ![Décor du monde : La Citadelle de l'Éclipse](documentation/images/monde-7.svg) | **7. La Citadelle de l'Éclipse**<br>Un boss final en deux phases, une cinématique, un générique et ton jeu exporté pour Windows.<br>⚔️ Gardien : le Seigneur de l'Éclipse |
| ![Décor du monde : L'Île de la Manette](documentation/images/bonus.svg) | **Bonus. L'Île de la Manette**<br>Ton jeu jouable à la manette, avec les vibrations. |

## ⚔️ Les règles du jeu

| Une séance | Un combat de boss |
| --- | --- |
| ![Une séance du guide, avec sa mission](documentation/images/capture-seance.png) | ![Le questionnaire contre Sire Gélatine](documentation/images/capture-boss.png) |

- ✨ **Gagne de l'expérience** à chaque étape et monte de niveau, d'Apprenti à
  Maître du Jeu.
- 🎁 **Trouve les coffres secrets** cachés dans les séances et collectionne les
  runes.
- 🏆 **Relève les défis**, seul ou à deux. Bloqué ? Les indices sont
  gratuits.
- 👾 **Bats le boss** de chaque monde en répondant à son questionnaire.
- 📖 **Garde ton équipement à portée de main** : un lexique, des pense-bêtes et
  une recherche.

## 👪 Pour les parents

Un espace parent contient des notes pour accompagner et les solutions des
défis. Le code par défaut est `1234` ; il est à changer dès la première
utilisation.

## 🛡️ Vie privée

Aucun compte, aucun traceur, aucune donnée envoyée. La progression reste dans
le navigateur ; pensez à l'exporter depuis le profil avant de changer
d'appareil. Détails : [la spec du guide](documentation/specs/20_guide.md).

## 🔧 Modifier le guide

Le guide est écrit en HTML, CSS et JavaScript, sans bibliothèque. Les sources
sont dans `guide/src` et un script Python (3.10 ou plus) les assemble :

```sh
python3 guide/build.py  # rebuilds guide/la-quete-des-createurs.html
npm ci                  # installs the linter, once per clone
npm run check           # runs every repository check (Node.js 22 or later)
```

Les règles du projet sont dans
[l'index des spécifications](documentation/specs/0_index.md). Profil technique
actif : [Node.js](documentation/profils/node.md), pour les contrôles.

## 🤝 Contribuer et signaler une faille

- [Guide de contribution](CONTRIBUTING.md)
- [Politique de sécurité](SECURITY.md)

## 📜 Licences

Copyright (C) 2026 LeCyberBreton.

- Code : [GNU Affero General Public License v3.0](LICENSE).
- Textes et illustrations du guide et de cette page, au choix :
  [CC BY-SA 4.0](LICENSES/CC-BY-SA-4.0.txt) ou [AGPL-3.0](LICENSE).
- Exemples de code montrés dans les séances :
  [CC0 1.0](LICENSES/CC0-1.0.txt). Chacun peut les reprendre dans son jeu,
  sans condition ni mention.
- Polices Pixelify Sans et Press Start 2P : SIL Open Font License 1.1
  ([textes et auteurs](LICENSES/)).
- Captures d'écran de Godot et de Pixelorama : logiciels sous
  [licence MIT](LICENSES/MIT.txt).

Ce guide est un projet indépendant, sans lien officiel avec Godot ni
Pixelorama.
