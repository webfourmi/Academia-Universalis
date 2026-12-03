# Histoire, année 1 · Point de reprise

## 3 décembre 2026 · Intégration de V0.62.4.1

`main` est à `a13fa3c` (fusion #68). Les cycles I et II comptent chacun six leçons ; le cycle II vient de recevoir sa relecture documentaire. La V0.62.4 ajoute le guide de correction des séminaires, après les améliorations de sauvegarde et d’affichage de la V0.62.3. La PR #67 porte le dossier de Perse sur la branche V0.62.5. Le présent rapprochement conserve les retouches du cycle II et ajoute la V0.62.4.1 aux versions de départ du test de mise à jour.

Neuf suites Node réussies : `smoke`, `learning-comfort`, `backup-folder`, `adaptive`, `refonte-smoke`, `history-cycle`, `engineering`, `engineering-code` et `engineering-project-state`. Le navigateur local est absent et le téléchargement Playwright standard renvoie 403 ; essais navigateur à relancer avec un exécutable disponible. `git diff --check` réussi.

## Prochain travail

Compléter le cycle III sur la branche existante, à partir de la [maquette annuelle](../audit-pedagogique-v061/05-programmes-annuels.md) : Inde védique, Maurya, Zhou, Qin et Han. Conserver les clés du dossier Perse et les cours chinois existants. Préparer l’épreuve de cycle et consigner les passages consultés. La maquette prévoit aussi les cycles IV à VI, deux épreuves semestrielles et un dossier annuel.

## Phase suivante reçue · Cycle III

Les six leçons sont intégrées avec dossiers, activités corrigées, lectures, séminaires, TD sur 20, révisions et tutorat. Les passerelles Qin et Han mènent aux cours de chinois existants. L’épreuve de 90 minutes est accessible depuis le cours, les évaluations, la progression et le carnet après sauvegarde. Références et limites dans [le registre](sources-cycle-iii.md).

Tests : neuf suites Node au rapprochement, contrôle de structure des trois cycles après intégration, navigateur Chromium sur les cycles I à III à 390 et 1 366 px (cycle III : 390 px), catalogue de 161 leçons à 320, 390 et 1 366 px, 14 migrations PWA réussies. Les tests navigateur ont été récupérés avec Chromium 158, après le téléchargement Playwright refusé. Conservation vérifiée hors connexion des productions du TD et de l’épreuve du cycle III. `git diff --check` réussi.

Bilan : 18 séquences des cycles I à III, quatre leçons historiques du cycle IV et la comparaison du cycle VI. Cela correspond à 23 séquences sur les 36, dont les 18 des trois premiers cycles. Les 13 manquantes se répartissent en 2 au cycle IV, 6 au cycle V et 5 au cycle VI. Les sujets semestriels et le dossier annuel restent à faire.

Prochaine séquence : Phéniciens et Carthage. Associer une notice de site et une pièce de provenance connue pour séparer installation, échange et attribution d’un contrôle fondateur. Puis rédiger Alexandre et les royaumes hellénistiques, avant la réception du cycle IV avec les quatre leçons de Grèce et Rome.
