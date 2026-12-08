# Phase 12 · Lot 29 · Fin de la méthodologie A1

La V0.92.0 reprend les neuf leçons de Méthode II, III et IV. Les élèves y trouvent des situations chiffrées, les étapes qui mènent au résultat et quatre nouvelles questions corrigées par leçon. Le quiz principal porte le total à cinq. Les douze leçons du programme représentent soixante questions corrigées.

| Bloc | Raisonnements et gestes repris |
| --- | --- |
| Méthode II · Écrire avec les preuves | Relier la phrase au passage précis, reconnaître les reprises d’une seule collecte, comparer les objets de deux études et traiter une objection. Distinguer extrait, paraphrase et hypothèse personnelle. Vérifier un chiffre attribué à un article lors d’un usage autorisé de l’IA. |
| Méthode III · Mesurer et tester | Transformer un besoin en exigence mesurable dans l’exercice virtuel AU-01. Décrire le relevé, la grandeur, les lectures manquantes et l’incertitude. Appliquer une règle de décision fixée à l’avance et garder un fichier qui permet de rejouer le calcul. |
| Méthode IV · Projet et autonomie | Fixer les règles de traitement avant la réception des données. Distinguer l’écart signé, l’erreur absolue moyenne et l’écart maximal. Répondre aux remarques de relecture en indiquant la pièce et le passage modifié. |

## Sources reprises

- La synthèse relie des résultats à une même question et qualifie leur comparabilité. Les deux exemples sur les réservations et les tests de mémoire sont fictifs. [UNC Writing Center, revue de littérature](https://writingcenter.unc.edu/tips-and-tools/literature-reviews/) · [Purdue OWL, synthétiser des sources](https://owl.purdue.edu/owl/research_and_citation/conducting_research/research_overview/synthesizing_sources.html) · [Australian National University, évaluer des sources](https://www.anu.edu.au/students/academic-skills/study-skills/finding-and-evaluating-sources).
- La référence métrologique définit l’évaluation des composantes et la communication de l’incertitude élargie. Les règles à marge fixe sont des conventions des exercices. Le rapport des National Academies précise le sens donné à la reproductibilité et à la réplication. [NIST TN 1297, rapporter l’incertitude](https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-7-reporting-uncertainty) · [NIST/SEMATECH, manuel statistique](https://www.itl.nist.gov/div898/handbook/) · [National Academies, conclusion 3-1](https://www.nationalacademies.org/read/25303/chapter/6).
- La vérification des textes générés renvoie au document d’origine. La distinction entre anonymisation et pseudonymisation guide le choix de traiter des exemples fictifs. [CNRS, responsabilité de recherche](https://www.cnrs.fr/fr/le-cnrs/responsabilites/responsabilite-de-recherche) · [CNIL, anonymisation](https://www.cnil.fr/fr/technologies/lanonymisation-de-donnees-personnelles).

## Contrôles

- Les 31 suites statiques et la compilation stricte du contrôleur AU-01 ont réussi. L’inventaire d’exécution a vérifié la réécriture de 33 sections, les 12 identifiants, les titres et l’ordre des sections, les quiz principaux, le rattachement des corrections, les guides d’évaluation et les cinq examens.
- Le test de lecture sur Pixel 7 simulé vérifie les quatre blocs de méthodologie et les deux blocs d’informatique du premier semestre. Il répond aux 120 questions, contrôle les liens de remédiation et les corrections dans la copie hors ligne. Après rechargement sans réseau, il retrouve les réponses sur un cours de chaque bloc de méthodologie ainsi que sur un cours d’informatique.
- La migration depuis la V0.91.0 vérifie les annotations, validations et réponses aux quiz principaux de synthèse, de validation expérimentale et de relecture, ainsi que le journal, le manifeste et la reprise hors connexion.
- Les 74 suites Chromium et les 70 scénarios de migration ont réussi.

## Publication

Les contrôles [Academia checks](https://github.com/webfourmi/Academia-Universalis/actions/runs/48050764231) et [Contrôles refonte](https://github.com/webfourmi/Academia-Universalis/actions/runs/48050764387) ont réussi. La [demande n° 130](https://github.com/webfourmi/Academia-Universalis/pull/130) a été fusionnée le 8 décembre 2026 dans `c68f1640c9ccc65e4201a175201dbc7f8fff2a4d`. Le [déploiement GitHub Pages](https://github.com/webfourmi/Academia-Universalis/actions/runs/48053160102) a réussi. Sept fichiers publics ont été comparés octet par octet à la version testée. Le journal public conserve toutes les entrées de la V0.71.0 à la V0.92.0, dans l’ordre et sans doublon.

## Point de reprise

Ouvrir Informatique A1 au bloc Graphes, données et reproductibilité, à `informatique:graphes-bfs`. Les 24 leçons ont déjà cinq questions. Vérifier les exemples exécutables des deux semestres en commençant par la distance d’un sommet inaccessible, la distinction entre zéro et absence en SQL et la reproductibilité de la moyenne après conversion d’unités. Corriger les écarts constatés et consigner les vérifications sous [le dossier informatique](../excellence-a1/55-informatique-a1-cas-limites-et-tests.md).
