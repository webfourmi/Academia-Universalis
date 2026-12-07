# Architecture d’Academia Universalis

## Point d’entrée et chargement

GitHub Pages sert le dépôt tel quel. Aucun bundler, aucun serveur applicatif,
aucune dépendance npm dans le navigateur. Les scripts Node servent seulement à
maintenir et tester le dépôt ; publier les fichiers générés ne demande pas de build.

| Rôle | Fichiers et dépendances actuelles |
| --- | --- |
| Entrée et affichage initial | `index.html` définit le socle, les fonctions partagées et l’ordre des scripts. Garder cet ordre tant que des scripts classiques partagent des noms globaux. |
| Contenus | `*-data.js`, `a1-enquetes-*.js` et les fichiers disciplinaires alimentent les registres de cours avant le premier affichage ; un complément arrive après son registre. |
| Vie du campus | `campus.js`, `navigation.js`, `curriculum.js`, `civilisations.js` orchestrent les pages et les parcours. |
| Outils et données personnelles | `audit-tools.js`, `notes.js`, `progression.js` et `campus-storage.js`. Le stockage est chargé après l’enregistrement des entrées nécessaires et avant le premier rendu. Le registre d’événements est dans `campus-events.js`. |
| Installation et hors connexion | `manifest.json`, `pwa.js`, `sw.js`. Le cache critique s’installe en bloc ; un document facultatif manquant ne bloque pas l’installation. Les packs téléchargés ont un cache séparé. |

Migrer par frontière : choisir une fonction sans effet de bord, écrire un test,
introduire un export/import explicite, puis convertir ses appelants. Ne pas
réordonner les scripts pendant cette phase. Ne pas confondre un futur cache
à l’usage avec un pack que l’on peut télécharger avant de partir hors connexion.

## Préparer une version

1. Lancer `npm run release:prepare -- 0.XX.Y "Note de la nouvelle version"`.
   La commande inscrit la nouvelle note, archive la précédente dans `version.json`
   et génère le journal affiché dans l’application. Les entrées jusqu’à V0.71.0
   sont conservées dans le journal historique de la page.
2. Relancer `npm run release:generate` pour actualiser les blocs si les ressources changent.
   Commiter `version.json` et les blocs générés dans
   `index.html`, `sw.js` et `README.md`. L’affichage, la note courante et la clé de cache
   viennent du même fichier, sans requête réseau au démarrage. Toute publication
   modifiant des fichiers précachés demande un nouveau numéro pour ne pas altérer
   le cache de la version déjà active.
3. Les scripts, feuilles de style et icônes référencés par la page ou le manifeste
   sont critiques. Les documents et modèles proposés hors connexion sont une
   liste éditoriale dans `scripts/precache-extras.json` ; les polices WOFF2
   utilisées par KaTeX sont détectées dans sa feuille de style. Ne pas ajouter
   un dossier de rapports entier au précache.
4. Si un script **inline** change, lancer aussi `node scripts/update-csp-hashes.cjs`.
   Ne pas assouplir la politique de sécurité pour faire passer une modification.

## Tests

Avec Node 22+, Python 3, Git (historique complet) et Chromium Playwright :

```sh
npm ci
npx playwright install chromium --only-shell
npm test
```

`npm run test:static` ne demande pas de navigateur. `npm run test:browser`
démarre et ferme son propre serveur local. `npm test -- --list` montre les
suites découvertes ; `npm test -- --match=pwa-precache` cible une suite.
Un nouveau fichier `tests/nom.cjs` est une suite statique, `tests/nom-browser.cjs`
est une suite navigateur ; le code partagé va dans `tests/helpers/`. Les tests
matériels/compilations C++ et scripts Python ne sont pas découverts automatiquement ;
la CI continue de lancer le test C++ du contrôleur à part.

Les tests en navigateur contrôlent notamment le mobile simulé, l’installation
et la migration depuis les anciennes versions. Ils ne remplacent pas un
essai sur téléphone physique. Garder les clés des leçons, des annotations,
de la progression et les caches de packs stables lors de toute réorganisation.

## Pilote éditorial des Fondements (mathématiques A1)

Les six leçons `fondements-1` à `fondements-6` ont leur source JSON dans
`content/maths-a1/`. Le pilote couvre le contenu principal, l’exercice, le
transfert et les rappels. Les outils interactifs, quiz de cours, guides et
autres compléments restent dans leurs fichiers actuels. Le statut
`redigee` ne vaut ni validation pédagogique ni expertise indépendante.

Après édition, lancer `npm run content:generate` et versionner le bloc généré
dans `mathematiques-cycle1.js`. Le lanceur de tests vérifie le schéma du pilote,
les références au catalogue de sources et la synchronisation du bloc. Le
navigateur lit toujours le format historique précaché, sans nouvelle requête.

Douze cartes du cycle I ont un identifiant explicite (deux par leçon). Pour une
reformulation qui n’évalue rien de nouveau, garder l’identifiant et conserver
ses alias historiques. Pour une nouvelle compétence, créer un autre
identifiant, sans alias. La migration relie les dates et réponses enregistrées
à la nouvelle clé au chargement et à l’import. Un chargement seul n’écrit pas
dans le stockage. Si deux historiques existent déjà, la clé actuelle reste
prioritaire et l’ancienne est conservée sans fusion des scores. Les cartes des
autres leçons et les anciens quiz ne sont pas modifiés dans ce pilote.

La V0.64.6 étend le format aux trois dernières leçons sans retoucher leur
contenu. `tests/maths-cycle1-content.cjs` compare le contenu chargé à la
V0.64.5 ; le test de mise à jour depuis cette version couvre la réimportation
d’une sauvegarde et la reprise jusqu’à l’épreuve du cycle I hors connexion.

## Cycle III de littérature (A1)

Les six sources JSON de `content/litterature-a1/` alimentent le bloc généré
dans `litterature-cycle3.js`. L’ordre du programme reste explicite dans le
compilateur et ne dépend pas du tri des noms de fichiers.

Le premier dossier sépare microtexte original et citation littérale (auteur,
œuvre, édition, repère et vers). Les cinq autres distinguent les paraphrases
et les rattachent chacune à leur référence, dans l’ordre du dossier. Les
paraphrases restent des reformulations, jamais des citations attribuées.
Les deux formats partagent la structure de leçon, pas la structure de corpus.

Après modification, utiliser `npm run content:generate` et versionner source et
bloc généré. Le compilateur vérifie les champs et la cohérence interne des
références, pas l’interprétation du texte ou l’état des liens externes. Le
navigateur ne charge aucun fichier de plus. Pour la V0.64.7, un test compare
les six leçons compilées et leurs références à la V0.64.6 ; un test de mise
à niveau ouvre le cycle et reprend une ancienne copie hors connexion.

## Ordre des prochains lots

1. Étendre le format par cycle, à pédagogie et rendu constants. Choisir le
   prochain cycle sur l’inventaire réel ; ne pas déduire le statut d’un cours
   du nombre de mots, ni mêler cette migration à une réécriture.
2. Ajouter un suivi de couverture séparant structure, relecture interne et
   expertise indépendante. N’attribuer un statut qu’avec une preuve datée.
3. Avant de normaliser les références ou de rapprocher deux leçons, vérifier
   leurs différences et tester une ancienne sauvegarde. Ne pas supprimer de
   clés historiques simplement parce que deux titres se ressemblent.

Chaque lot se vérifie sur trois plans : contenu inchangé, anciennes données
récupérées, parcours terminé hors ligne. Publier sur demande après CI.

## Dossier Vecteurs et mouvement

Le dossier transversal expérimente le schéma fourni dans
`schema/lesson.schema.json`, sans migrer les deux formats existants.
Sa source est `lecons/math/vecteurs-trigonometrie-vitesse.lesson.json`.
Le compilateur vérifie les identifiants, citations, réponses, barème,
dimensions des tableaux et empreinte de révision. Pour une modification
éditoriale, ajouter une révision dans la source, puis lancer
`node scripts/compile-vector-dossier.cjs --record-hash` et
`npm run content:generate`.

Depuis la V0.64.9, le dossier est le contenu courant de `math-a1-13`,
au cycle III. Le routeur garde l’ancienne adresse du dossier comme alias.
Cours, quiz, exercices et révisions reprennent les rubriques mathématiques
habituelles. Les clés des activités du dossier V0.64.8 sont conservées ; les
anciennes clés et les productions du cours de vecteurs restent accessibles sous
« Ancienne version et réponses conservées ». Les validations acquises ne sont
pas réattribuées au nouveau quiz, et une copie de cours téléchargeable
actualisée propose le nouveau texte. Aucune ancienne copie n’est écrasée
automatiquement. Les scripts du nouveau cours restent précachés.
