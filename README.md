# La Quête des Créateurs

Un guide interactif en français pour les jeunes adolescents qui aiment les
jeux vidéo et qui débutent en informatique. Séance après séance, ils dessinent
leurs personnages en pixel art et programment leur propre jeu d'aventure avec
deux logiciels libres et gratuits : [Godot](https://godotengine.org/) et
[Pixelorama](https://orama-interactive.itch.io/pixelorama).

## Commencer

1. Télécharger
   [la-quete-des-createurs.html](guide/la-quete-des-createurs.html) (bouton
   **Download raw file**).
2. Ouvrir le fichier dans un navigateur. Il fonctionne ensuite sans connexion.

La première séance explique comment installer Godot 4.8 et Pixelorama sur un
PC Windows, avec l'aide d'un adulte.

## Contenu

- 7 mondes et un chapitre bonus, soit 59 séances d'environ 30 minutes : dessin,
  animation, code, niveaux, interface, sauvegarde, ennemis et boss final.
- Une progression façon jeu de rôle : points d'expérience, coffres, défis et
  un questionnaire contre un boss à la fin de chaque monde.
- Un lexique, des pense-bêtes et une recherche.
- Un espace parent, avec des notes pour accompagner et les solutions des défis.
  Le code par défaut est `1234` ; il est à changer dès la première utilisation.

## Vie privée

Aucun compte, aucun traceur, aucune donnée envoyée. La progression reste dans
le navigateur ; pensez à l'exporter depuis le profil avant de changer
d'appareil. Détails : [la spec du guide](documentation/specs/20_guide.md).

## Modifier le guide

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

## Contribuer et signaler une faille

- [Guide de contribution](CONTRIBUTING.md)
- [Politique de sécurité](SECURITY.md)

## Licences

Copyright (C) 2026 LeCyberBreton.

- Code : [GNU Affero General Public License v3.0](LICENSE).
- Textes et illustrations du guide, au choix :
  [CC BY-SA 4.0](LICENSES/CC-BY-SA-4.0.txt) ou [AGPL-3.0](LICENSE).
- Exemples de code montrés dans les séances :
  [CC0 1.0](LICENSES/CC0-1.0.txt). Chacun peut les reprendre dans son jeu,
  sans condition ni mention.
- Polices Pixelify Sans et Press Start 2P : SIL Open Font License 1.1
  ([textes et auteurs](LICENSES/)).

Ce guide est un projet indépendant, sans lien officiel avec Godot ni
Pixelorama.
