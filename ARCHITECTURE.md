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
