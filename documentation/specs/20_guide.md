# Le guide

Ce fichier contient les règles propres à ce projet : un guide interactif en
français, destiné aux jeunes adolescents qui débutent en informatique, pour
créer un jeu avec Godot et Pixelorama.

## Contenu et construction

- **GUI-001** Le guide DOIT rester un seul fichier HTML, utilisable sans
  connexion : aucune ressource externe chargée, aucun serveur.
- **GUI-002** Les sources sont dans `guide/src`. Toute modification DOIT être
  suivie de `python3 guide/build.py` (Python 3.10 ou plus, sans dépendance),
  et le fichier `guide/la-quete-des-createurs.html` obtenu est versionné dans
  la même PR, pour être téléchargeable directement.
- **GUI-003** Les textes s'adressent à un lecteur quelconque : aucun prénom,
  lieu ni détail sur une personne réelle.

## Données

Rien n'est envoyé : la progression reste dans le stockage local du navigateur
(`localStorage`, un espace de données propre à chaque navigateur). Le projet
ne reçoit donc aucune donnée. Le tableau demandé par
[RGPD-010](5_donnees_personnelles.md#registre-et-durée-de-conservation) :

| Donnée | Finalité | Base légale | Durée | Lieu |
| --- | --- | --- | --- | --- |
| Pseudo, nom de la fée et du jeu, dessin du héros, notes et idées | Personnaliser le guide | Sans objet : aucun traitement par le projet | Jusqu'à « Tout effacer » | Navigateur |
| Progression, dates des séances, réglages | Reprendre où l'on s'est arrêté | Sans objet : aucun traitement par le projet | Jusqu'à « Tout effacer » | Navigateur |

- **GUI-010** Le guide NE DOIT envoyer aucune donnée : ni compte, ni mesure
  d'audience, ni traceur.
- **GUI-011** Le fichier exporté depuis le profil contient ces données. Il
  NE DOIT pas être joint à une issue ni versionné.

## Public mineur

Le guide vise les adolescents, ce qui est une exception à
[DRO-030](19_droits_et_information.md#mineurs). Elle est justifiée : il n'y a
ni compte, ni collecte, ni échange entre utilisateurs, donc ni consentement
ni vérification d'âge à recueillir.

- **GUI-020** Toute fonction qui enverrait une donnée ou mettrait des
  utilisateurs en relation DOIT d'abord faire réviser cette exception.

## Sécurité

- **GUI-030** Niveau visé : ASVS niveau 1
  ([SEC-001](4_securite.md#niveau-visé)). Les exigences sur les sessions, les
  en-têtes HTTP, le transport et le contrôle d'accès sont sans objet, faute de
  serveur.
- **GUI-031** Le code parental évite de lire les solutions trop vite. Il
  n'est pas une protection : il est vérifié dans le navigateur et se contourne
  facilement. Il NE DOIT protéger aucune donnée sensible.

## Licences

- **GUI-040** Le code est sous AGPL-3.0-only, dans [LICENSE](../../LICENSE).
- **GUI-041** Les textes et les illustrations sont, au choix de la personne
  qui les réutilise, sous
  [CC BY-SA 4.0](../../LICENSES/CC-BY-SA-4.0.txt) ou sous AGPL-3.0-only, même
  quand ils se trouvent dans un fichier de code.
- **GUI-042** Les polices intégrées restent sous licence OFL 1.1, avec leur
  mention de droit d'auteur :
  [Pixelify Sans](../../LICENSES/OFL-1.1-pixelify-sans.txt) et
  [Press Start 2P](../../LICENSES/OFL-1.1-press-start-2p.txt). Les fichiers
  `woff2` sont repris tels que publiés : les modifier obligerait à renommer
  Press Start 2P, dont le nom est réservé.
- **GUI-043** Le fichier HTML circule seul : il DOIT contenir en tête les
  mentions de droit d'auteur, les licences et l'adresse des sources.
- **GUI-044** Le guide PEUT montrer des captures d'écran de Godot et de
  Pixelorama, deux logiciels sous licence MIT. Chaque capture DOIT venir de la
  version citée dans le guide, être limitée à la partie utile et ne montrer ni
  logo ni donnée personnelle. Le fichier HTML DOIT porter les mentions de
  licence des deux logiciels. Toute autre capture d'un logiciel tiers reste
  interdite. Les marques sont citées seulement pour désigner leur produit.
- **GUI-045** Les exemples de code montrés aux lecteurs, solutions et points de
  contrôle compris, sont sous [CC0 1.0](../../LICENSES/CC0-1.0.txt) : chacun
  peut les reprendre dans son jeu, sans condition ni mention.
