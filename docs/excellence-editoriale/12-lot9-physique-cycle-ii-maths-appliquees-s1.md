# Phase 12 · Lot 9 · Forces, énergie et mathématiques appliquées, année 1

La V0.72.0 reprend le cycle II de physique « Forces et énergie » et trois chapitres de mathématiques appliquées du semestre I du parcours ingénieur. La leçon de vecteurs déjà reprise est également référencée dans ce semestre. Les quatre entrées de mathématiques appliquées du semestre I disposent donc d’au moins cinq questions corrigées.

## Réécriture et quiz

Les neuf chapitres proposent cinq questions corrigées chacun. Les 32 nouvelles questions renvoient à une section du cours. Les 13 questions historiques conservent leurs énoncés, choix, corrigés et signatures. Les données de contexte ajoutées aux énoncés en précisent le modèle ou les variables. Les activités, dossiers d’enquête, évaluations et identifiants sont maintenus.

| Chapitre | Reprise éditoriale |
|---|---|
| Forces | Le bilan d’un seul objet sépare les forces qui se compensent des paires d’action-réaction. Le cas du plateau explique l’effet de l’accélération selon un axe orienté. |
| Gravitation et chute | Le modèle de gravité seule conduit à la simplification de la masse. Le calcul du temps se compare ensuite à un départ avec vitesse initiale. |
| Frottements et équilibre | Trois valeurs distinguent le seuil statique, le frottement réellement exercé et le cas où l’hypothèse d’équilibre échoue. |
| Travail et énergie cinétique | La projection d’une force permet de calculer son travail signé. Le théorème relie la somme des travaux à la variation de l’énergie cinétique. |
| Conservation de l’énergie | Le calcul distingue la variation de l’énergie mécanique et les autres formes ou transferts selon la frontière du système. |
| Quantité de mouvement | Le choc avec collage donne une vitesse commune. La comparaison avec l’énergie cinétique et l’ajout d’une impulsion extérieure précisent le domaine de conservation. |
| Équations et calibrage affine | L’élimination donne pente et décalage. Le contrôle par un point réservé et l’ajustement de plusieurs mesures distinguent unicité et qualité de l’estimation. |
| Dérivation et optimisation | La limite du taux de variation introduit la dérivée, puis les candidats et les bornes sont comparés. Le quotient centré met en évidence l’effet du pas sur une erreur de mesures. |
| Suites et erreur | L’écart à un point fixe suit une suite géométrique. Le premier rang qui respecte la tolérance est calculé, puis comparé à une règle qui amplifie l’écart. |

## Relectures internes

| Passe | Vérification |
|---|---|
| Documentation | Les ressources ci-dessous ont servi à contrôler les lois et le calcul des modèles. Les valeurs d’entraînement restent identifiées comme calculs ou cas pédagogiques. |
| Spécialité | Contrôle des signes, des unités et des systèmes isolés. Vérification des équations normales, des points critiques et des conditions de tolérance. |
| Progression | Les exemples vont de l’hypothèse et des données au bilan, puis au contrôle d’un cas voisin. |
| Rédaction | 35 passages remaniés. Les titres, l’ordre des sections et les exemples guidés de référence restent retrouvables dans le lecteur et les exports. |
| Lecture autonome | Les nouvelles questions apportent leurs données, proposent une réponse expliquée et indiquent quel passage relire. |
| Contrôle final | Comparaison au catalogue de la V0.71.0, recalcul indépendant et contrôle de lecture, de sauvegarde et de migration. |

### Références de vérification

- Forces et mouvement. [OpenStax, deuxième loi de Newton](https://openstax.org/books/university-physics-volume-1/pages/5-3-newtons-second-law), [frottement](https://openstax.org/books/university-physics-volume-1/pages/6-2-friction), [chute libre](https://openstax.org/books/university-physics-volume-1/pages/3-5-free-fall) et [gravitation](https://openstax.org/books/university-physics-volume-1/pages/13-summary).
- Travail, énergie et collisions. [OpenStax, théorème de l’énergie cinétique](https://openstax.org/books/university-physics-volume-1/pages/7-3-work-energy-theorem), [énergie potentielle et conservation](https://openstax.org/books/university-physics-volume-1/pages/8-summary) et [quantité de mouvement](https://openstax.org/books/university-physics-volume-1/pages/9-summary).
- Calibrage et ajustement. [OpenStax, systèmes d’équations à deux variables](https://openstax.org/books/precalculus-2e/pages/9-1-systems-of-linear-equations-two-variables) et [MIT OpenCourseWare, projections et moindres carrés](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-16-projection-matrices-and-least-squares/).
- Calcul différentiel et suites. [OpenStax, définition de la dérivée](https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative), [maxima et minima](https://openstax.org/books/calculus-volume-1/pages/4-3-maxima-and-minima) et [suites](https://openstax.org/books/calculus-volume-2/pages/5-1-sequences).

## Contrôles effectués

- Inventaire recalculé. Les neuf chapitres du lot ont cinq questions chacun. Le catalogue général compte 105 cours sur 379 au seuil des cinq questions.
- 31 suites statiques réussies. Les 133 ressources critiques et les 51 facultatives figurent dans le manifeste généré. Le contrôle C++ d’AU‑01 réussit.
- Les exemples de forces, de chute, de frottement, de travail, de conservation, de moindres carrés, de maximum et de tolérance ont été contrôlés par un calcul indépendant.
- Le test Chromium mobile ouvre les deux parcours et les neuf cours, soumet les 45 réponses et vérifie les renvois, les copies et la reprise hors connexion.
- La migration ciblée depuis la V0.71.0 retrouve quatre tentatives historiques, dont une au quiz d’application de physique, et les annotations de trois chapitres, y compris après un rechargement hors connexion.
- Les 55 suites navigateur réussissent avec Chromium en contextes isolés. Les contrôles statiques ont aussi vérifié le rendu des citations après reformulation de la notation d’un intervalle. Dans le test de migration, les deux vérifications portant sur la même annotation utilisent la même valeur de départ.

## Mise à jour

La V0.72.0 est publiée depuis le 6 décembre 2026. La [demande de fusion n° 109](https://github.com/webfourmi/Academia-Universalis/pull/109) a intégré le lot dans `main` au commit `4f37242a333d3e791151eebe949684e25328188e`. La version, la page d’entrée, le service worker et les deux fichiers de chapitres servis au public correspondent octet pour octet aux fichiers testés. [Déploiement GitHub Pages](https://github.com/webfourmi/Academia-Universalis/actions/runs/47701906954) · [Application publique](https://webfourmi.github.io/Academia-Universalis/).

## Point de reprise

Ce lot et sa publication sont terminés. Le cycle III de physique débute à `physique:etats-matiere` et les mathématiques appliquées du semestre II à `mathematiques-appliquees:integration-matrices`.
