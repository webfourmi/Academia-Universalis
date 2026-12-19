# Sélecteur de parcours dans toutes les matières

19 décembre 2026 · Branche audit-profondeur-v1 · Base GitHub 9a009f4a87075c945cb5f2a9dca3d1c1aa49cd08

La barre de lecture utilise la sélection existante dans les objectifs et reste visible dans la partie cours. Le menu dépliable donne accès aux activités exigées pour le niveau choisi. La sélection seule ne valide aucune activité. Le pilote de puissance conserve son traitement des démonstrations et des questions de recherche. Les autres textes n’ont pas été réécrits. L’export HTML statique reste indépendant des préférences du campus.

Le catalogue comporte 387 leçons avec un sélecteur. 200 proposent trois niveaux et 187 en proposent deux. Le niveau Recherche reste grisé si le cours n’a pas d’exigence correspondante. Aucun nouveau parcours fictif. La préférence est propre à chaque leçon et persiste dans la sauvegarde existante.

## Vérifications locales

- 38/38 suites statiques, cohérence du manifeste et git diff --check réussis.
- Chromium 143 et Playwright 1.58.2. Catalogue parcouru à 320, 390 et 1 366 px, une barre et une sélection active par leçon. Inspection visuelle mobile en histoire. Décompte des niveaux effectué dans le navigateur.
- Tests réussis pour quick-path-browser, physics-power-pilot-browser, learning-comfort-browser, math-mouvement-browser et catalog-layout. Le test ciblé couvre l’histoire, deux leçons de mathématiques dont les vecteurs, la biologie marine, la robotique et la physique. Synchronisation dans les deux sens, stabilité du passage, reprise hors ligne et navigation vers le cours.
- Pas de test sur téléphone physique ni de publication. Les contrôles ciblés ne remplacent pas la suite CI complète.

## Reprise

Contrôler la suite GitHub Actions du dernier commit de la branche, traiter les écarts éventuels puis recueillir le retour utilisateur avant fusion. Pour reproduire les contrôles ciblés, lancer npm run test:browser -- --match=quick-path puis npm run test:browser -- --match=catalog-layout. Intégration de complexité moyenne, Sol avec raisonnement moyen recommandé. La rédaction des approfondissements absents relève d’une phase éditoriale distincte de complexité haute.
