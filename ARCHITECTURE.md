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

1. Modifier `version.json` (numéro et note de la nouvelle version). Avant de le remplacer,
   conserver l’ancienne entrée du journal en dehors de son bloc généré. Le journal
   historique dans le README est éditorial ; seule sa version courante est générée.
2. Lancer `npm run release:generate` et commiter les blocs générés dans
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

## Contre-épreuve littéraire (A1)

`content/litterature-a1/langage-poetique.json` est la source éditoriale de
« Comprendre le langage poétique ». À la différence du gabarit maths, il
distingue microtexte original, citation (auteur, œuvre, édition, repère,
vers séparés) et activité de lecture. Il conserve le tableau d’analyse,
les références, l’exercice, le séminaire et son corrigé replié. La proximité
des deux gabarits justifie des conventions communes (identifiant, statut,
sources) sans imposer la même liste de champs aux deux disciplines.

La même commande `npm run content:generate` compile le bloc dédié dans
`litterature-cycle3.js`. L’objet compilé est identique à la version précédente
du cours. Les identifiants de leçon, d’annotation et d’évaluation n’ont pas
été modifiés. Les sources externes restent facultatives pour suivre le dossier
hors connexion. Le validateur contrôle les champs et la cohérence interne
des références, pas la qualité de l’interprétation ni l’état des liens
externes.
