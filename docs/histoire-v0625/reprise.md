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

## Phase IV · Méditerranée et empires

Deux leçons complètent le cycle : Phéniciens et Carthage, Alexandre et ses successeurs. La navigation ordonne les six entrées et préserve le parcours et les quatre clés `antiquite:*` de Grèce et Rome. Les deux nouvelles leçons ont leur TD. L’épreuve de cycle mobilise un corpus inédit. Les quatre leçons historiques conservent leurs exercices et leurs séminaires, dont la réception scientifique exhaustive reste à documenter.

Sources consultées le 3 décembre : [UNESCO, Carthage](https://whc.unesco.org/fr/list/37), brève synthèse pour le décalage entre fondation et traces ; [Louvre AO 23981](https://collections.louvre.fr/ark:/53355/cl010148834), notice d’objet avec provenance précise incertaine ; University of Canterbury, notices [Ptolémée](https://www.canterbury.ac.nz/about-uc/what-we-do/uc-in-the-community/exhibitions-and-collections/alexander-the-great-exhibition/the-coins-of-alexander-the-great/ptolemy-s-divine-alexander-coin) et [Lysimaque](https://www.canterbury.ac.nz/about-uc/what-we-do/uc-in-the-community/exhibitions-and-collections/alexander-the-great-exhibition/the-coins-of-alexander-the-great/lysimachus--ammon-alexander-coin), types comparés. Résumés originaux sans reproduction.

Tests : `history-cycle.cjs`, `refonte-smoke.cjs`, `git diff --check` et navigateur `history-cycle-browser.cjs` réussis. Vérification du TD Carthage, de la navigation vers Auguste via sa clé existante et du lien vers l’épreuve, en affichage mobile simulé et hors connexion. Le test général a également atteint les 25 plans d’histoire à 390 px.

Prochaine phase : intégrer le cycle V dans l’ordre Koush, Aksoum, Nok, Mésoamérique, Andes et Océanie, puis son épreuve. Consigner les contextes et les sources indépendantes ; conserver Kerma et les chapitres américains du cycle II.

## Phase V · Mondes africains, américains et océaniens

Six leçons avec dossiers, six TD sur 20, quiz, séminaires, révisions et épreuve de 90 minutes. [Registre du cycle](sources-cycle-v.md). Les six séquences sont accessibles depuis le parcours et les passerelles existantes. L’atelier et le carnet utilisent les clés de travail du cours.

Tests réussis : neuf suites Node et contrôle de structure des six dossiers ; navigateur des cycles I à IV ; catalogue des 169 leçons à 320, 390 et 1 366 px, navigation clavier et préférences. La suite générale après le cycle IV a également testé les 25 plans d’histoire aux deux largeurs, sauvegarde et hors connexion. `git diff --check` réussi.

Prochain travail : les cinq séquences du cycle VI, la réception du chapitre de comparaison existant et les évaluations semestrielles et annuelle de la maquette. La protection des copies exige de créer des clés nouvelles pour chaque nouvelle épreuve.

## Phase VI · Intégration de l’année complète

Cinq dossiers supplémentaires et un TD de comparaison complètent le cycle VI. Les quatre leçons historiques du cycle IV reçoivent leurs propres TD, guides de correction et pistes de recherche. Leurs identifiants `antiquite:*` et les clés de quiz et de séminaire sont conservés. Les boutons de leçon précédente et suivante suivent les six cycles, y compris les passages entre Carthage, Grèce et Rome. Les notes des TD restent reliées à leur leçon.

Le [programme annuel](../programme-histoire-annee1.md) relie 36 leçons, 36 TD, six évaluations, deux sujets semestriels et le dossier annuel avec défense orale. Les trois nouveaux rendus longs ont leurs propres clés. Les versions initiale et révisée et leurs notes sont séparées. La défense orale est préparée et sa trace est écrite dans le dossier. Le [registre documentaire](sources-cycle-vi.md) consigne les lectures et leurs limites.

Tests de phase : neuf suites statiques, contrôle C++ de non-régression et `git diff --check` réussis. La suite générale Chromium a parcouru les 36 plans d’histoire aux formats 390 et 1 366 px. Le parcours annuel mobile vérifie la navigation Carthage–Athènes par boutons précédent/suivant, les 36 leçons annoncées, la saisie des notes, l’accès depuis le Carnet et la conservation hors connexion de la seconde production du dossier annuel.

Prochain point de reprise : terminer et consigner la recette complète V0.62.5, puis vérifier la PR #67 depuis son dernier commit. Après réception technique, les contrôles d’usage externes restent le test sur téléphone Android, le lecteur d’écran, la lecture indépendante des corpus et le chronométrage sur copies réelles. Toute note globale dépend de ces résultats.

## Réception technique finale

Consulter le [journal des tests](tests.md) et la [PR #67](https://github.com/webfourmi/Academia-Universalis/pull/67). Le programme est intégré et la recette locale est terminée. La branche de référence pour une prochaine intervention est `v0.62.5-histoire-perse`. Reprendre par les essais sur appareil et la relecture documentaire indépendante, en commençant par un TD du cycle V et l’épreuve annuelle. Évaluer séparément le temps de réalisation, les erreurs de lecture des sources et la concordance des corrections sur le même barème.
