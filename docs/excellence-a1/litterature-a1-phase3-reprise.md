# Littérature A1 · Phase 3 et reprise après la V1.22.0

1er janvier 2027 · Academia Universalis · Branche `litterature-a1-phase-1-diagnostic` · Fusion dans `main` autorisée par Webfourmi.

## Périmètre et références

La version publiée au début de la phase était la [V1.21.0](https://github.com/webfourmi/Academia-Universalis/commit/689dbe384407cd7175216dee391b1f6150847871). La phase 3 reprend le [diagnostic](litterature-a1-phase1-diagnostic.md), le [bilan de phase 2](litterature-a1-phase2-reprise.md) et les dispositions sur l’évaluation de la [charte Markdown](../CHARTE.md). Les deux contrôles alors en attente ont réussi, [sur le correctif](https://github.com/webfourmi/Academia-Universalis/actions/runs/53038423140) et [sur le dernier commit de phase 2](https://github.com/webfourmi/Academia-Universalis/actions/runs/53038635521).

Les trois phases se trouvent sur la même branche. La V1.22.0 réunit les corrections de lecture et les nouveaux questionnaires. Le journal de version, la version affichée, le README et le cache ont été générés ensemble. Les anciennes entrées du journal restent présentes.

## Révision des questions

Le [registre par cours](litterature-a1-phase3-registre.md) donne les 180 énoncés, leur cible, la réponse attendue, son raisonnement et l’erreur visée par chacune des 360 autres propositions. Ces erreurs sont des hypothèses à confronter à l’usage. Les 12 séries où la bonne réponse était systématiquement la plus longue étaient celles des cours 4, 9, 15, 17, 18, 20, 23, 24, 25, 26, 30 et 36.

| Mesure | Avant | V1.22.0 |
|---|---:|---:|
| Cours obligatoires et questions | 36 × 5 | 36 × 5 |
| Position A / B / C de la bonne réponse | 74 / 60 / 46 | 60 / 60 / 60 |
| Bonne réponse seule la plus longue | 144 | 48 |
| Séries où ce critère donne cinq bonnes réponses | 12 | 0 |
| Réponses corrigées dans la copie autonome | 180 | 180 |
| Laboratoires visibles au Campus après phase 2 | 36 | 36 |
| Encadrés en copie après phase 2 | 46 | 46 |

Les 180 séries de choix ont changé. 125 énoncés ont été reformulés ou remplacés. Les 55 autres ont conservé leur formulation. Chaque cycle compte dix bonnes réponses à chacune des trois positions. Dans 54 questions la bonne réponse est seule la plus courte. Le calcul porte sur les caractères Unicode. Le cours 4 reste à surveiller avec quatre bonnes réponses seules les plus longues sur cinq. L’équilibre des positions et des longueurs ne mesure ni la difficulté réelle ni les acquis des étudiants.

Le cours sur Heian sépare désormais l’organisation des détails et la réception iconographique. Celui sur Hamlet distingue l’alternative initiale et l’objection des rêves. Celui sur Austen et Sand fait comparer des rapports sociaux construits par le dialogue et les positions dans le foyer. Le cours 36 conserve le lien supplémentaire vers le dossier de Carpentaria.

## Maintenance et sauvegardes

- Le [commit fonctionnel](https://github.com/webfourmi/Academia-Universalis/commit/4bb33a909522076c7a24e9a1e935288df4097355) charge [la banque révisée](../../a1-edition-litterature-quiz.js) après les éditions des six cycles. Les titres de sections sont résolus au chargement. En cas de changement de titre, ajuster la banque et contrôler la pertinence du lien dans le lecteur et la copie. Les sources compilées du cycle III restent intactes.
- Les 36 groupes principaux, 30 applications et 36 groupes complémentaires ont chacun une nouvelle signature. Les 102 anciennes signatures ont été comparées à leurs remplaçantes. Les tentatives précédentes gardent leurs propres choix, corrigés, scores et dates. Un groupe révisé commence sans réponse cochée. La révision du chapitre, sa validation et les clés de notes restent en place.
- La comparaison des données assemblées avant/après a confirmé la stabilité des trois compléments, des sections, des références, des encadrés et des autres champs hors questionnaires et cibles. Aucune réécriture des examens ni des chapitres dans cette phase.
- Un téléphone physique, un lectorat indépendant et des données d’usage n’ont pas été mobilisés. La vérification des sources concerne l’accord des propositions avec les dossiers des cours. Les contrôles externes non conclusifs du premier audit restent à reprendre. Le PDF de charte du 4 décembre est antérieur à la référence Markdown du 19 décembre. Sa synchronisation reste distincte.

## Contrôles de livraison

- En local, `npm run test:static` a réussi les 70 suites. Le test dédié a d’abord échoué sur la version antérieure. Le diagnostic a été recalculé avec `node scripts/diagnostic-litterature-a1.cjs`. Le drapeau `--baseline` est réservé à la version initiale.
- [Premier contrôle général](https://github.com/webfourmi/Academia-Universalis/actions/runs/53102626311) sur `4bb33a9` avec 70/70 suites statiques, test C++ réussi et 114/115 suites navigateur. Les parcours de littérature et la migration ont réussi. L’unique échec était une référence fixe à l’ancien cache dans le test des figures mathématiques. Le [correctif du test](https://github.com/webfourmi/Academia-Universalis/commit/c2960d78f3c7c25c8e8cb426db5072120931791e) vérifie que le cache de la version courante existe et contient le fichier requis. Le code de l’application est inchangé par ce correctif.
- [Contrôle complet après correction](https://github.com/webfourmi/Academia-Universalis/actions/runs/53105182848) sur `c2960d7` réussi. 70/70 suites statiques et test C++ validés. 115/115 suites navigateur réussies, dont 99 migrations de caches et la vérification des 27 figures mathématiques. Seuls ce fichier et le registre de révision sont ajoutés après cette exécution.
- Les tests navigateur sont exécutés avec Chromium sur GitHub Actions. Ils couvrent les 180 renvois et le dossier supplémentaire, les réponses enregistrées des six cycles, le retour hors ligne, l’import et la restauration. Le test de mise à jour installe notamment la version de départ V1.21.0 et compare les anciennes copies des cours 1, 7 et 36 après passage à la nouvelle édition. Il vérifie qu’une nouvelle tentative coexiste avec l’ancienne. Pour rejouer ce cas seul avec tout l’historique Git, utiliser `PWA_UPGRADE_BASELINE=academia-v1.21.0 npm run test:browser -- --match=pwa-upgrade`.

## Prochain point de reprise

**Phase 4 · Révision approfondie de 11 cours prioritaires. Complexité haute, Astra avec raisonnement élevé pour l’analyse littéraire, Sol faible pour les mesures répétitives. Attendre la validation de Webfourmi.**

1. Vérifier la dernière version de `main`, la publication et les contrôles de la fusion. Créer une branche à partir de cet état et relire le diagnostic et le registre.
2. Commencer par le cours 5 sur Heian. Comparer les passages proposés, résoudre l’exercice avec les seuls documents accessibles et vérifier le témoin qui permet de départager deux interprétations. Proposer un corrigé qui accueille aussi une autre lecture argumentée.
3. Poursuivre avec les cours 8, 11, 17, 18, 23, 24, 27, 28, 30 et 34. Pour chacun, relever l’édition, la traduction, le passage, les limites du support, les conditions d’usage et les besoins d’illustration. Regrouper les recherches portant sur un même document.
4. Si les paragraphes changent, conserver les repères et tester les annotations avant de publier. Revoir les cinq questions du chapitre à chaque modification. Rejouer les tests des copies et des acquis.
5. Conserver un commit, les résultats effectifs et le prochain point de reprise. La validation de la phase 3 ne lance pas la phase 4.
