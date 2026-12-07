# Phase 12 · Lot 15 · Mathématiques III et conception numérique, année 1

La V0.78.0 poursuit la réécriture du cycle III de mathématiques « Géométrie et algèbre linéaire » et couvre les quatre chapitres de conception et fabrication numérique du parcours ingénieur. Les neuf chapitres retravaillés proposent chacun cinq questions corrigées. Le dossier de vecteurs, déjà réécrit, porte à six le nombre de chapitres du cycle III disposant d’au moins cinq questions.

## Avant et après

| Chapitre | Avant | Après |
|---|---|---|
| Systèmes linéaires | Opérations de Gauss, exemple numérique et paramètre libre. | Les droites donnent une première interprétation. L’inversion d’une opération, le choix du pivot et le contrôle de toutes les solutions sont expliqués. |
| Matrices et déterminants | Règles du produit, de l’aire et de l’inversibilité. | Le produit est calculé entrée par entrée. Le carré unité aide à lire le signe et la perte d’aire. Deux compositions de même déterminant sont comparées sur un même vecteur. |
| Espaces, bases et dimension | Critères et exemples courts. | Les coordonnées sont construites à partir de déplacements. L’unicité est démontrée par soustraction de deux écritures et les conditions de sous-espace sont vérifiées. |
| Applications linéaires | Définition, colonnes et théorème du rang. | Deux mesures égales conduisent au noyau par une différence d’entrées. L’image, le rang et les colonnes sont calculés sur la même application. |
| Valeurs propres | Règles de calcul et mise en garde sur les itérations. | Le déterminant intervient à partir de l’exigence d’un vecteur non nul. Deux directions sont calculées puis vérifiées. Une seconde matrice montre ce qu’une valeur propre répétée laisse indéterminé. |
| Châssis paramétrique | Consignes de dessin et exemple de fixation. | Le modèle par fractions est comparé aux cotes depuis la médiane, puis depuis un bord. Un tableau suit les deux centres et l’entraxe. |
| Cotation FreeCAD | Procédure de modélisation et de production du plan. | Le cercle introduit les degrés de liberté. Deux modifications distinguent une cote fixe, une symétrie et une cote attachée au bord droit. |
| Coupon et tolérances | Règles de l’atelier et calcul des jeux extrêmes. | Le calcul distingue les limites spécifiées, les dimensions mesurées et la marge retenue. L’essai explique quels facteurs fixer pour comparer deux orientations. |
| Réception des coupons | Trois mesures et quelques observations aux frontières. | Le jeu global est distingué du jeu d’un seul côté. Un tableau donne les trois décisions possibles et situe l’égalité à la limite. |

Les 38 sections réécrites gardent leurs titres et leurs positions. Les neuf questions historiques conservent leur texte, leurs options, leur correction et leur signature. Les 36 questions nouvelles renvoient à un passage du cours. Les tableaux sont des calculs originaux sur données fictives. Les exercices, travaux dirigés, activités et évaluations du lot gardent leurs identifiants.

## Relectures distinctes

| Passe | Contrôle effectué |
|---|---|
| Documentation | Les liens de cours, notices techniques et sources de vérification ci-dessous ont été consultés. Les trois pages FreeCAD révisionnées ont été récupérées dans le dépôt primaire à la révision déjà citée. |
| Spécialité | Contrôle des opérations réversibles, de l’ordre des matrices, de l’inclusion dans un intervalle et du cumul des marges de mesure. |
| Progression | À chaque calcul, le texte explicite ce qui est connu, la relation utilisée et la façon de contrôler le résultat. |
| Rédaction | Les sections décrivent successivement le raisonnement et son application. Les deux tableaux présentent des comparaisons qui demanderaient plusieurs allers-retours entre paragraphes. |
| Lecture autonome | Les questions nouvelles contiennent les données nécessaires et les corrections expliquent la règle. Les exercices de fabrication peuvent être préparés avec les données fictives. |
| Contrôle final | Comparaison au catalogue de la V0.77.1, 46 vérifications numériques indépendantes et recette sur téléphone simulé. Ces passes sont des contrôles internes. |

## Sources vérifiées

- Élimination et résolution d’un système. [MIT OpenCourseWare, élimination par matrices](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/elimination-with-matrices/) et [forme échelonnée et résolution](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/solving-ax-b-row-reduced-form-r/).
- Matrices, bases et applications. [MIT OpenCourseWare, cours de Gilbert Strang cité dans l’application](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/), [produit](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/multiplication-and-inverse-matrices/), [indépendance et dimension](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/independence-basis-and-dimension/) et [applications linéaires](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/positive-definite-matrices-and-applications/linear-transformations-and-their-matrices/).
- Valeurs propres et itérations. [MIT OpenCourseWare, valeurs et vecteurs propres](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/eigenvalues-and-eigenvectors/) et [diagonalisation et puissances](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/diagonalization-and-powers-of-a/).
- Modèle et dessin. [FreeCAD, esquisse](https://github.com/FreeCAD/FreeCAD-documentation/blob/0499378a238ce4c77c643b9cc4a03d0947381e45/wiki/Sketch.md), [protrusion](https://github.com/FreeCAD/FreeCAD-documentation/blob/0499378a238ce4c77c643b9cc4a03d0947381e45/wiki/PartDesign_Pad.md) et [cotation](https://github.com/FreeCAD/FreeCAD-documentation/blob/0499378a238ce4c77c643b9cc4a03d0947381e45/wiki/TechDraw_LengthDimension.md). [MIT OpenCourseWare, cours de conception et fabrication](https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/) et [supports de cours](https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/pages/lecture-notes/).
- Fabrication, tolérancement et décision. [Creality, fiche de l’Ender-3 V3 Plus](https://www.creality.com/products/creality-ender-3-v3-plus), [NIOSH, contrôle de l’exposition](https://www.cdc.gov/niosh/publications/numbered/2024-103.html), [notice publique ISO 129-1](https://committee.iso.org/cms/live/live/en/sites/isoorg/contents/data/standard/06/40/64007.html) et [BIPM, rôle de l’incertitude dans la décision de conformité](https://www.bipm.org/en/doi/10.59161/JCGM106-2012). La règle d’intervalle du cours est une convention pédagogique annoncée dans l’énoncé.

## Contrôles effectués

- Les 46 calculs indépendants couvrent notamment les solutions paramétrées, les produits de matrices, la valeur propre répétée, les jeux aux bornes et les décisions de réception.
- La comparaison avec la V0.77.1 retrouve les mêmes questionnaires principaux, repères, exercices et activités pour les neuf chapitres. Le dossier de vecteurs reste inchangé.
- Le test Chromium mobile ouvre les neuf chapitres, enregistre leurs 45 réponses et les retrouve après rechargement hors connexion. Il confronte les nouveaux calculs au laboratoire de tolérances et vérifie les tableaux et corrections de la copie de cours.
- Le correctif du journal de la V0.77.1 est conservé. Le journal de migration vérifie la présence des versions historiques, la nouvelle note et le journal hors connexion.
- 31 suites statiques, 61 suites sous Chromium et tests C++ du projet AU-01 réussis. Les deux suites historiques qui contrôlaient la formulation des exemples ont été adaptées aux passages réécrits et rejouées. Le précache inclut 145 ressources critiques et 51 facultatives.
- La migration ciblée depuis la V0.77.1 vérifie quatre tentatives historiques, quatre annotations, deux brouillons et deux indicateurs de progression de mathématiques, ainsi que l’installation et la navigation hors connexion.

## Mise à jour

La V0.78.0 est en ligne depuis le 7 décembre 2026. La [demande de fusion n° 116](https://github.com/webfourmi/Academia-Universalis/pull/116) a intégré le lot dans `main` au commit `3c19695358059a268e4ccff48f4ae780e644fddd`. L’arbre fusionné correspond à celui testé. La page d’entrée, le service worker, le fichier de version et les deux modules de chapitres publics correspondent octet pour octet aux fichiers testés. Le journal public affiche V0.78.0, V0.77.1 et toutes les versions de V0.77.0 à V0.71.0 dans l’ordre et sans doublon. [Application publique](https://webfourmi.github.io/Academia-Universalis/).

## Point de reprise

Poursuivre le cycle IV de mathématiques « Analyse et calcul infinitésimal » à partir de `math:math-a1-19`. Dans le parcours ingénieur, reprendre l’informatique embarquée du deuxième semestre à partir de `informatique:graphes-bfs`.
