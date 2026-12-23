# Contrôles automatisés

Ce fichier décrit les contrôles qui font respecter les specs sans compter
sur la vigilance humaine. Ils sont rangés dans `test/` et s'exécutent à deux
moments : sur le poste, avant chaque commit ou avec `npm run check`, et dans
GitHub Actions, avant chaque fusion.

## Outils

| Fichier | Rôle |
| --- | --- |
| `test/privacy/rules.mjs` | Règles partagées : motifs interdits et valeurs autorisées |
| `test/privacy/scan.mjs` | Analyse le contenu et le nom des fichiers suivis par Git |
| `test/privacy/check-commits.mjs` | Vérifie l'auteur, le committer, la date, le format et le contenu des messages |
| `test/privacy/check-text.mjs` | Vérifie le format et le contenu d'un message de commit, ou du titre et de la description d'une PR |
| `test/privacy/privacy.test.mjs` | Teste les règles elles-mêmes avec de faux exemples |
| `test/docs/docs.mjs` | Règles de la documentation : liens, ancres, identifiants, index |
| `test/docs/check-docs.mjs` | Applique ces règles à tous les fichiers suivis |
| `test/docs/docs.test.mjs` | Teste les règles de la documentation avec de faux fichiers |
| `.github/workflows/workflows.yml` | Lance `actionlint` et `zizmor` sur les workflows (CI seulement) |
| `.github/tools/` | Versions épinglées des outils lancés en CI seulement (`go.mod`, `go.sum`, `Dockerfile`, `requirements.txt`) |
| `test/github/settings.mjs` | Réglages GitHub attendus ; listes lues dans [la spec](3_reglages_github.md) |
| `test/github/check-settings.mjs` | Compare un dépôt réel à ces réglages, en lecture seule |
| `test/github/settings.test.mjs` | Teste ces règles avec un dépôt fictif |
| `test/guide/guide.test.mjs` | Teste le guide construit : pages, liens, images, questionnaires, absence d'accès au réseau |
| `test/guide/test_build.py` | Vérifie que le guide versionné correspond à ses sources |
| `biome.jsonc` | Règles de `biome`, qui cherche les erreurs probables dans le JavaScript et le CSS |
| `ruff.toml` | Règles de `ruff`, qui fait de même pour Python (CI seulement) |

Les contrôles demandent Node.js (version 22 ou plus) et Python (3.10 ou plus,
sans dépendance). La seule dépendance npm est `@biomejs/biome`, installée par
`npm ci` (CTL-011).

## Correspondance avec les exigences

| Exigence | Ce qui est détecté |
| --- | --- |
| [CONF-001](2_confidentialite.md#identité-et-historique-git), CONF-005 | Auteur ou committer autre que le mainteneur, GitHub ou le robot Dependabot |
| CONF-002 | Nom d'outil ou d'éditeur d'IA, trailer de co-auteur, mention « generated » |
| CONF-003 | Date de commit hors UTC (avertissement seulement) ; les commits de fusion créés par GitHub ne sont pas contrôlés par `check-commits.mjs` |
| CONF-010 | Bloc de clé privée, jeton au format connu, fichier de clé |
| CONF-011 | Fichier `.env` réel (et `.dev.vars` du profil Cloudflare) |
| CONF-012 | Identifiant hexadécimal de 32 caractères, `account_id` dans Wrangler |
| CONF-020 | Chemin absolu `/home/…`, `/Users/…`, `C:\Users\…` |
| CONF-021 | Adresse IPv4 ou IPv6 hors plages de documentation (`127.0.0.1` et `0.0.0.0` permises ; les formes IPv6 commençant par `::` ne sont pas analysées) |
| CONF-022 | `.DS_Store`, `Thumbs.db`, fichiers `*.local.*` |
| CONF-023 | Métadonnées EXIF dans les images JPEG et PNG |
| CONF-025 | Caractère Unicode invisible ou de direction (espace de largeur nulle, contrôles bidirectionnels, caractères « étiquette ») |
| CONF-031 | Fichier dont le nom contient un nom d'outil d'IA |
| CONF-032 | Adresse `*.workers.dev` sans le pseudonyme |
| CONF-041 | Courriel hors domaines réservés et adresse masquée |
| CONF-043 | Numéro de téléphone au format réel |
| [COM-020](6_commits.md#format-des-messages) à COM-022 | Première ligne d'un message de commit ou d'un titre de PR : format `type: description`, type autorisé, 72 caractères au plus |
| [DOC-001](1_introduction.md#exigences), DOC-002 | Identifiant d'exigence cité mais jamais défini, ou défini deux fois |
| DOC-004 | Spec ou profil de plus de 200 lignes |
| DOC-007 | Lien relatif vers un fichier ou une ancre qui n'existe pas |
| CTL-009 | Filtre `paths` ou `branches-ignore` sur `pull_request` dans un workflow |
| DOC-008, DOC-009 | Spec mal nommée, ou absente de son index |
| [GUI-001](20_guide.md#contenu-et-construction), GUI-010 | Ressource externe chargée par le guide, ou fonction d'envoi de données |
| GUI-002 | Guide versionné différent du résultat de `guide/build.py` |
| GUI-043 | Mention de droit d'auteur, licence ou adresse des sources absente en tête du guide |
| [COM-010](6_commits.md#signature) | Signature SSH non configurée (avertissement du `pre-commit` seulement) |

Les noms d'outils interdits sont stockés en base64 (un simple encodage
réversible) dans `rules.mjs`, pour que le fichier de règles ne contienne
pas lui-même les mots qu'il interdit.

## Exigences

- **CTL-001** Chaque contributeur DOIT activer les hooks locaux une fois
  par clone :

  ```sh
  npm run hooks:install
  ```

  Un *hook* est un script que Git lance automatiquement : `pre-commit`
  vérifie l'identité Git, la configuration de la signature et les fichiers
  ajoutés, `commit-msg` vérifie le format et le contenu du message.
- **CTL-002** Les contrôles CI ci-dessous DOIVENT être obligatoires avant
  fusion ([GH-044](3_reglages_github.md#dépôt--rules--rulesets)).
- **CTL-003** Toute nouvelle règle DOIT être ajoutée à `rules.mjs` avec au
  moins un faux exemple refusé et un exemple autorisé dans
  `privacy.test.mjs`.
- **CTL-004** Les faux exemples des tests DOIVENT être construits par
  concaténation, pour que le fichier de test passe lui-même l'analyse.
- **CTL-005** Seuls `LICENSE`, `package-lock.json` et
  `LICENSES/OFL-1.1-press-start-2p.txt` sont exclus de l'analyse du contenu.
  Toute nouvelle exclusion DOIT être justifiée ici. Le dernier fichier est la
  licence d'une police : elle impose de garder la mention de droit d'auteur,
  qui contient l'adresse publique de son auteur.
- **CTL-006** Chaque refus DOIT indiquer, en plus de l'exigence en cause,
  comment le corriger (champ `fix` des règles, avec un test qui l'impose) :
  le message s'adresse autant à un humain qu'à un agent.
- **CTL-007** `npm run check` DOIT lancer l'ensemble des contrôles locaux.
  Tout nouveau contrôle y est ajouté.
- **CTL-008** Les contrôles écrits dans un autre langage que Node.js
  (`actionlint` en Go, `zizmor` et `ruff` en Rust) ne tournent qu'en CI, pour
  ne pas imposer leur installation. Leurs versions sont épinglées dans
  `.github/tools` : `go.mod` et `go.sum` pour `actionlint`, un
  `Dockerfile` avec l'empreinte de l'image pour `zizmor`, `requirements.txt`
  avec les empreintes des paquets pour `ruff`. Deux exceptions tournent aussi
  sur le poste : `biome`, que npm installe, et `test_build.py`, car Python sert
  déjà à construire le guide. Dependabot met ces versions à jour par PR
  ([CHA-010](9_dependances.md#mises-à-jour)).
- **CTL-009** Un workflow dont le contrôle est obligatoire
  (CTL-002) NE DOIT PAS avoir de filtre
  `paths` ni `branches-ignore` sur `pull_request` : un contrôle qui ne
  s'exécute pas reste « en attente » et bloque la PR.
- **CTL-010** `npm run github:check` reste en dehors de `npm run check` et
  de la CI : il demande le réseau et un accès administrateur, qu'aucun
  workflow NE DOIT recevoir sous forme de secret pour cela
  ([GH-074](3_reglages_github.md#vérification-des-réglages)).
- **CTL-011** `biome` DOIT rester un outil de vérification : le guide ne dépend
  d'aucun paquet npm. Il a été préféré à ESLint, qui installe une soixantaine
  de paquets au lieu de deux
  ([CHA-001](9_dependances.md#bibliothèques)). Seules les règles qui trouvent
  des erreurs probables sont actives, pas celles de style. Toute règle
  désactivée DOIT être justifiée dans `biome.jsonc`.
- **CTL-012** Un nom utilisé par plusieurs fichiers de `guide/src` DOIT être
  ajouté à la liste `globals` de `biome.jsonc` : ces fichiers sont réunis en un
  seul script, mais `biome` les lit séparément.

## CI

| Contrôle | Déclencheur | Vérifie |
| --- | --- | --- |
| `privacy / files` | PR et `main` | Tests des règles et analyse de tous les fichiers |
| `privacy / commits` | PR | Chaque commit de la PR |
| `privacy / pull request text` | PR ouverte ou modifiée | Titre et description de la PR ([PR-013](7_pull_requests.md#contenu-dune-pr)) |
| `docs / check` | PR et `main` | Tests des règles de documentation et de réglages, analyse de la documentation |
| `code / check` | PR et `main` | Erreurs probables (`biome`, `ruff`), tests du guide, guide à jour avec ses sources |
| `workflows / lint` | PR et `main` | Syntaxe (`actionlint`) et sécurité (`zizmor`) des workflows ([CHA-023](9_dependances.md#actions-github)) |
| `dependency review` | PR | Dépendances vulnérables ajoutées ([CHA-011](9_dependances.md#mises-à-jour)) |
| `scorecard analysis` (facultatif) | Chaque semaine, `main`, changement de règle de branche | Note OpenSSF Scorecard des pratiques de sécurité ([CHA-030](9_dependances.md#évaluation)) |

Les contrôles marqués facultatifs ne sont pas dans la liste de
[GH-044](3_reglages_github.md#ajouter-les-contrôles-obligatoires-gh-044) :
ils ne bloquent pas la fusion.

Le contrôle de la description se relance dès qu'elle est modifiée : il
suffit de corriger le texte pour débloquer la PR.

## Commandes utiles

```sh
npm ci                 # installe biome, une fois par clone puis à chaque mise à jour
npm run check          # lance tous les contrôles ci-dessous, sauf github:check
npm run lint           # cherche les erreurs probables (JavaScript, CSS)
npm test               # lance tous les tests test:* ci-dessous, sauf test:python
npm run test:guide     # teste le guide construit
npm run test:python    # vérifie que le guide correspond à ses sources
npm run test:privacy   # teste les règles de confidentialité
npm run privacy:scan   # analyse tous les fichiers suivis
npm run test:docs      # teste les règles de la documentation
npm run docs:check     # vérifie liens, ancres et identifiants
npm run test:github    # teste les règles de réglages GitHub
npm run github:check   # compare les réglages du dépôt réel (réseau, `gh`)
```

Pour lancer sur le poste les contrôles réservés à la CI, avec les versions de
`.github/tools` :

```sh
uvx ruff@<version de requirements.txt> check
uvx zizmor@<version du Dockerfile> --persona pedantic .github/workflows
go -C .github/tools build -o <dossier>/actionlint github.com/rhysd/actionlint/cmd/actionlint
<dossier>/actionlint   # à lancer depuis la racine du dépôt
```

## Limites

Ces contrôles ne détectent pas tout : un vrai prénom, un vrai magasin ou
une adresse postale ne sont pas reconnaissables par un motif. La langue des
messages de commit (COM-020) n'est pas vérifiée non plus. Ce qu'on écrit dans la consigne d'un agent, ou ce que son éditeur
conserve, échappe aussi aux contrôles ([IA-040 à IA-043](10_agents_ia.md#données-confiées-à-lagent)). La relecture
de chaque PR reste nécessaire, ainsi que le *secret scanning* de GitHub
([GH-022](3_reglages_github.md#dépôt--advanced-security)).
