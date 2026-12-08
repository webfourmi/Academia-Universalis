# Phase 12 · Lot 30 · Recette des programmes d’informatique A1

La V0.93.0 vérifie les programmes commentés des 24 leçons. Les contrôles reprennent les chaînes de code affichées par le campus. Les 19 programmes Python et SQLite, les trois programmes C et les deux exemples C++ ont été exécutés sur l’hôte. L’exemple Arduino utilise un port série et une minuterie simulés. Le résultat décrit le comportement du programme dans ces conditions.

| Leçon | Alignement entre cours, programme et atelier |
| --- | --- |
| Graphes et parcours en largeur | Les trois supports partagent le graphe orienté A, B, C, D et E, avec un retour de D à A. Depuis A, le chemin affiché vers D comporte deux arcs, E est inaccessible et le chemin vers A a zéro arc. Inverser les deux voisins de A change le parent retenu et conserve la distance. |
| SQLite | Un capteur A possède une seule lecture qui vaut 0 mm. B n’a aucune lecture. La jointure affiche respectivement (1, 0 mm) et (0, NULL). Un lot de deux insertions est annulé lorsque la seconde référence un capteur absent. La lecture initiale reste dans la base. |
| Reproductibilité | Le calcul retrouve 2,5 m pour 200 et 300 cm et 2 m pour 100, 100 et 400 cm. Une mesure de 0 cm produit une moyenne de 0 m. Pour une liste vide, la moyenne est absente. La lecture et la validation du fichier précèdent le calcul. |

La copie HTML créée depuis la fiche de la matière reprend les 24 programmes avec leurs retours à la ligne et leur indentation. Le code est affiché comme texte. Les 120 questions corrigées et les deux examens ont été comparés à la V0.92.0. Les identifiants, les textes des sujets, les sections et les guides d’évaluation ont gardé leurs repères.

## Références et vérifications

- Les distances du parcours en largeur sont exprimées en nombre d’arcs dans le graphe de l’exercice. La référence universitaire décrit la recherche par couches et les parents. [MIT OpenCourseWare, Introduction to Algorithms, notes sur le parcours en largeur](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/).
- Le cas B reproduit le comportement de la jointure externe, de COUNT et d’AVG. Le retour arrière est exécuté par le gestionnaire de contexte de la connexion Python. [SQLite, SELECT](https://www.sqlite.org/lang_select.html) · [SQLite, agrégats](https://www.sqlite.org/lang_aggfunc.html) · [Python, module sqlite3](https://docs.python.org/3/library/sqlite3.html#how-to-use-the-connection-context-manager).
- Les cas de moyenne sont rejoués avec des données synthétiques. Le programme prévoit explicitement le résultat d’une liste vide. [Python, moyenne arithmétique](https://docs.python.org/3/library/statistics.html#statistics.mean).

## Contrôles

- Les 31 suites statiques, l’exécution des 24 programmes et la compilation stricte du contrôleur AU-01 ont réussi. L’inventaire compare les 24 identités, les 120 questions, les sources, les corrections et les deux examens.
- Le test de lecture sur Pixel 7 simulé compare chaque programme du campus à la copie HTML chargée hors connexion. Il contrôle aussi les cinq questions corrigées de chaque cours, la reprise d’une tentative et l’affichage du code sans débordement horizontal du document.
- La migration ciblée depuis la V0.92.0 retrouve les notes, validations et réponses des trois chapitres mis à jour. Elle contrôle le journal, le manifeste et la reprise hors connexion.
- Les 74 suites Chromium et les 71 scénarios de migration ont réussi.

## Publication

Les contrôles [Academia checks](https://github.com/webfourmi/Academia-Universalis/actions/runs/48062753597) et [Contrôles refonte](https://github.com/webfourmi/Academia-Universalis/actions/runs/48062753550) ont réussi. La [demande n° 131](https://github.com/webfourmi/Academia-Universalis/pull/131) a été fusionnée le 8 décembre 2026 dans `62f7ee82442d4bd86f639b972f82b78971f4a2a8`. Le [déploiement GitHub Pages](https://github.com/webfourmi/Academia-Universalis/actions/runs/48064926332) a réussi. Huit fichiers publics ont été comparés octet par octet à la version testée. Le journal public conserve toutes ses entrées de la V0.71.0 à la V0.93.0, dans l’ordre et sans doublon.

## Point de reprise

Ouvrir la réception du parcours ingénieur A1 à `electronique:composants-rc`. Vérifier le lien entre le calcul de la constante de temps, les unités de saisie et le résultat de l’atelier RC, puis comparer les exercices et simulations des sept matières. [Dossier ingénieur A1](../excellence-a1/56-ingenieur-a1-sept-matieres.md).
