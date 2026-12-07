# Phase 12 · Lot 16 · Analyse et informatique embarquée, année 1

La V0.79.0 réécrit les six chapitres du cycle IV de mathématiques et les douze chapitres du deuxième semestre d’informatique embarquée du parcours ingénieur. Chacun propose cinq questions corrigées. Les 18 questions principales conservent leurs données de tentative. Les 72 nouvelles questions comportent des explications et un renvoi vers leur section.

## Évolution des chapitres

| Chapitre | Avant | Après |
|---|---|---|
| Suites et séries | Critères et sommes finies présentés séparément. | Le rang nécessaire est calculé. La relation entre termes et sommes est démontrée, puis le reste géométrique est chiffré et comparé à la divergence harmonique. |
| Limites et continuité | Dès l’exemple, un quotient et un saut illustrent la règle. | Une marge verticale fournit un voisinage horizontal. Trou et saut conduisent à deux vérifications différentes avant de proposer un prolongement. |
| Dérivation locale | Quotient, tangente et exemples de résidu. | Le développement justifie le passage à la limite. Le reste est comparé pour un carré et un cube, puis testé sur une tolérance. |
| Optimisation | Liste des candidats et définition des dérivées partielles. | Trois exemples montrent un maximum intérieur, un coin et une borne. Deux directions suffisent ensuite à réfuter un extremum en plusieurs variables. |
| Intégration | Sommes, primitive et déplacement regroupés en paragraphes courts. | Les unités et les contributions signées suivent le trajet. Le théorème est relié à la moyenne sur un petit intervalle. |
| Équations différentielles | Famille exponentielle et modèle de température. | Le produit de dérivée nulle donne la famille entière. L’équation et la condition initiale sont testées séparément. |
| Graphes et parcours en largeur | Description de la file et justification courte de la minimalité. | Une file est tracée pas à pas. Le tableau distingue le départ, les deux parents possibles et le sommet inaccessible. |
| SQLite | Contraintes et agrégats juxtaposés. | La relation entre capteur et lecture conduit à la jointure. Le cours compare une mesure à zéro, une mesure absente et un lot dont la transaction est annulée. |
| Traitement reproductible | Liste des éléments à livrer et cas de conversion. | Une recette et deux jeux chiffrés montrent comment isoler unités, arrondis, ordre de sortie et données d’exécution. |
| Octets | Conventions et valeurs témoins. | Le passage de huit bits à l’écriture hexadécimale donne les deux calculs d’ordre et sépare valeur numérique, unité et précision. |
| Microcontrôleur | Broches, PWM et boucle d’essai présentées successivement. | Le rapport cyclique est calculé à partir de durées. Une trace distingue un état stable d’un événement et mène à un premier essai observable. |
| Types et échantillons | Tailles de mémoire et conversion numérique. | Les bornes guident le choix du stockage et de l’accumulateur. Une moyenne de codes est distinguée de leur conversion en millivolts. |
| Mémoire en C | Contrat de taille et durée de vie illustrés. | Une vue bornée, un pointeur local périmé et un résultat de sortie ancien explicitent trois causes d’erreur séparées. |
| Automates | Règles des états et exemple de demande. | La trace complète vérifie l’état et le compteur. Elle explique pourquoi le départage de deux événements datés importe. |
| Boucle sans blocage | Calcul modulaire et conseils de test. | Deux calendriers à 200 et 230 ms explicitent l’effet d’un retard. Le passage à zéro et les instants voisins d’une échéance sont calculés. |
| Boucle C++ embarquée | Budget temporel et rappel des échéances. | Une trace situe le retard de détection. La décision et les sorties matérielles sont distinguées, puis une lecture périmée est contrôlée par son âge. |
| Trames | Format et ordre de vérification. | Deux messages de quatre octets illustrent le calcul du contrôle et la lecture du domaine de mesure. Le cours sépare le décodage d’un message de l’assemblage d’un flux. |
| Intégration et relecture | Chaîne de contrats, compteurs et exemple d’unité. | Les quatre effectifs sont réconciliés. Un test de bout en bout montre comment une conversion oubliée peut échapper aux essais isolés. |

Les 70 sections gardent leurs titres et leurs positions. Les programmes exécutables, activités, laboratoires, exercices et évaluations du lot gardent leurs identifiants. Les deux tableaux sont des calculs originaux sur données fictives. Les traces de matériel sont simulées.

## Contrôles éditoriaux

| Passe | Vérification |
|---|---|
| Documentation | Vérification du périmètre contre le programme de mathématiques A1, pages « Analyse et calcul infinitésimal », puis consultation des sources de cours et des documentations techniques. |
| Spécialité | Contrôle indépendant de 55 résultats numériques et comportementaux, dont les restes, la dérivée, le trajet signé, les agrégats SQL, la durée modulaire et le rejet d’une trame. |
| Progression | Chaque situation annonce ce qui est connu avant de définir la relation, puis rend visible l’étape intermédiaire. |
| Rédaction | Les démonstrations et traces sont intégrées aux passages existants. Les tableaux présentent des valeurs que le lecteur peut recalculer. |
| Lecture autonome | Les questions comportent leurs données, leurs choix et une correction qui indique l’opération ou la propriété utilisée. |
| Relecture finale | Comparaison au catalogue de la V0.78.0. Les questions principales, exemples exécutables, identifiants et activités concordent. Les passes restent des contrôles internes. |

## Sources vérifiées

- Séries et équations différentielles. [OpenStax, séries infinies](https://openstax.org/books/calculus-volume-2/pages/5-2-infinite-series) et [équations séparables](https://openstax.org/books/calculus-volume-2/pages/4-3-separable-equations).
- Limites, approximation et intégration. [OpenStax, définition d’une limite](https://openstax.org/books/calculus-volume-1/pages/2-5-the-precise-definition-of-a-limit), [approximation affine](https://openstax.org/books/calculus-volume-1/pages/4-2-linear-approximations-and-differentials), [extrema](https://openstax.org/books/calculus-volume-1/pages/4-3-maxima-and-minima), [extrema à plusieurs variables](https://openstax.org/books/calculus-volume-3/pages/4-7-maxima-minima-problems) et [théorème fondamental](https://openstax.org/books/calculus-volume-1/pages/5-3-the-fundamental-theorem-of-calculus).
- Graphes et tests. [MIT OpenCourseWare, cours 9 sur le parcours en largeur](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/), [Python, files](https://docs.python.org/fr/3/library/collections.html), [Python, unittest](https://docs.python.org/fr/3/library/unittest.html) et [Stanford, CS106A](https://web.stanford.edu/class/cs106a/syllabus).
- Intégrité et requêtes. [SQLite, clés étrangères](https://www.sqlite.org/foreignkeys.html), [jointures](https://www.sqlite.org/lang_select.html), [agrégats](https://www.sqlite.org/lang_aggfunc.html) et [Python, sqlite3](https://docs.python.org/fr/3/library/sqlite3.html).
- Représentation et durée de vie. [MIT OpenCourseWare, structures de calcul](https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/), [Python, struct](https://docs.python.org/fr/3/library/struct.html), [projet public C11, §§ 6.2.4, 6.2.5 et 6.5.6](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf) et [cppreference, cstdint](https://en.cppreference.com/cpp/header/cstdint).
- Carte, PWM et boucle non bloquante. [Arduino Uno Rev3](https://docs.arduino.cc/hardware/uno-rev3/), [Arduino, PWM](https://support.arduino.cc/hc/en-us/articles/9350537961500-Use-PWM-output-with-Arduino), [Arduino, source de Blink Without Delay](https://github.com/arduino/arduino-examples/blob/main/examples/02.Digital/BlinkWithoutDelay/BlinkWithoutDelay.ino), [Arduino, catalogue des exemples](https://docs.arduino.cc/built-in-examples) et [Texas Instruments, fiche DRV8833](https://www.ti.com/lit/ds/symlink/drv8833.pdf).

## Contrôles techniques

- Les données du catalogue ont été comparées à la V0.78.0. Les titres, positions, quiz historiques, code, laboratoires, exercices et évaluations correspondent.
- La suite statique d’informatique exécute les exemples Python et SQLite, compile les exercices C et contrôle les cas limites. Le projet AU-01 compile et passe sa suite C++.
- La V0.79.0 passe par la préparation de version qui archive automatiquement la V0.78.0 et conserve les entrées rétablies en V0.77.1. Le service worker compte 147 ressources critiques et 51 facultatives.
- Les 31 suites statiques et les 62 suites Chromium ont réussi. Deux suites ont été rejouées après correction d’un sélecteur de laboratoire et mise à jour des repères de texte.
- Sur téléphone simulé, le test ouvre les 18 chapitres, enregistre les 90 réponses et les retrouve après rechargement hors connexion. Il contrôle trois laboratoires, les deux tableaux et les questions corrigées dans les copies de mathématiques et d’informatique. Le catalogue des 24 chapitres d’informatique de première année compte désormais cinq questions par chapitre.
- La migration depuis la V0.78.0 vérifie cinq tentatives historiques, cinq annotations, deux brouillons, deux repères de progression, le manifeste et le journal rétabli.

## Mise à jour

La V0.79.0 est en ligne depuis le 7 décembre 2026. La [demande de fusion n° 117](https://github.com/webfourmi/Academia-Universalis/pull/117) a intégré le lot dans `main` au commit `d3cdaf76c69a4e3f07aabffa5da1177be1bd8df6`. L’arbre fusionné correspond à celui testé. La page d’entrée, le service worker, le fichier de version et les deux modules publics correspondent octet pour octet aux fichiers testés. Le journal public affiche V0.79.0, V0.78.0, V0.77.1 et toutes les versions de V0.77.0 à V0.71.0 dans l’ordre et sans doublon. [Application publique](https://webfourmi.github.io/Academia-Universalis/).

## Point de reprise

Poursuivre le cycle V de mathématiques « Probabilités et statistiques » à partir de `math:math-a1-25` et la réécriture du cycle II d’histoire « Premières villes et États » à partir de `histoire:uruk`. Pour ce dernier, reprendre les fiches de réception existantes, qui documentent les sources et la chronologie.
