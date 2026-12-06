# Phase 12 · Lot 8 · Logique III et robotique AU‑01, année 1

La V0.71.0 reprend les huit chapitres du cycle III « Modèles, preuve et synthèse » et les six chapitres de robotique du deuxième semestre du parcours ingénieur. La logique de première année compte désormais 19 cours avec au moins cinq questions corrigées. Les douze chapitres d’AU‑01 référencés dans les deux semestres satisfont aussi ce seuil.

## Réécriture et quiz

Les 14 chapitres proposent cinq questions corrigées chacun. Les 56 nouvelles questions gardent un lien vers la section à relire. Les 14 anciennes questions conservent leurs énoncés, choix, corrigés et signatures. Les données utiles ajoutées autour de certains énoncés permettent de répondre sans deviner le contexte. Les activités, dossiers d’enquête, évaluations et identifiants sont maintenus.

| Chapitre | Reprise éditoriale |
|---|---|
| Portée et substitution | La lecture des sous-formules distingue les occurrences libres et liées. Un modèle à deux objets met en évidence le changement de sens dû à une capture. |
| Identité et unicité | Deux noms peuvent désigner le même objet. Un registre vide ou deux témoins permettent de distinguer existence, distinction et unicité. |
| Preuves quantifiées | L’instanciation, la généralisation et l’élimination de l’existence sont suivies ligne par ligne avec les conditions de dépendance du témoin. |
| Normalisation propositionnelle | Un calcul décompose les clauses et transforme une implication avant de vérifier l’équivalence sur les deux valeurs de R. |
| Satisfaisabilité et résolution | Le contre-modèle explique pourquoi on ajoute la négation de la conclusion. Une dérivation de la clause vide et une valuation satisfaisante sont résolues. |
| Induction et données | Les relevés d’un seul créneau éclairent les limites d’une généralisation, puis deux prédictions guident une nouvelle collecte. |
| Raisonnement par cas | Deux sous-preuves aboutissent à la même conclusion. Une valuation montre ce que perd le raisonnement s’il manque une branche. |
| Invariants | Les compteurs sont définis avant l’initialisation et le maintien. Un rejet oublié produit une contre-trace dès la première transition. |
| Actionneurs et intégration | Mesure, ordre et mouvement sont suivis séparément. Chaque observation est rattachée à l’étape de la chaîne qu’elle renseigne. |
| Automate et latence | Une chronologie distingue âge, décision et sortie. La comparaison stricte, le réarmement et le retour à zéro du compteur font l’objet de cas résolus. |
| Modèles et essais | Deux séries sont comparées avec la même convention de résidu. Moyennes, étendues et hypothèses de cause sont examinées séparément. |
| Essais au banc et au sol | Un dossier indique le critère et la trace attendue. Dix relevés fictifs illustrent pourquoi la règle par essai diffère d’une décision à la moyenne. |
| Diagnostic et itération | Deux hypothèses produisent des prédictions différentes autour de l’ordre d’arrêt. Un calcul montre quelle part de l’écart le délai pourrait expliquer. |
| Portfolio de réception | Chaque verdict est relié à une preuve et à sa portée. L’exemple examine dimensions nominales, observation sur banc, simulation et estimation budgétaire. |

## Relectures internes

| Passe | Vérification |
|---|---|
| Documentation | Les ressources ci-dessous ont servi à contrôler les règles et les termes. Les modèles et données fictives sont distingués du cahier des charges et des preuves AU‑01. |
| Spécialité | Contrôle de la portée, du témoin frais, des équivalences et du raisonnement par cas. Vérification des unités, du délai, des résidus et du critère par essai. |
| Progression | Chaque chapitre suit les données du problème jusqu’au résultat, puis donne une façon de changer un cas ou de mettre la conclusion à l’épreuve. |
| Rédaction | 58 passages remaniés. Les titres, l’ordre des sections et les exemples guidés de référence restent retrouvables dans le lecteur et les exports. |
| Lecture autonome | Les nouvelles questions donnent les données nécessaires et un retour vers le passage pertinent. Le tableau F04 permet de suivre le scénario simulé. |
| Contrôle final | Comparaison avec la V0.70.0 et exécution des cas de lecture, de sauvegarde et de migration. La réception physique dépend des observations documentées dans le dossier du projet. |

### Références de vérification

- Portée, identité et preuve. [Open Logic Project, forall x: Calgary](https://forallx.openlogicproject.org/html/) et [Open Logic Text](https://builds.openlogicproject.org/open-logic-complete.pdf).
- Échantillonnage et portée des cas. [OpenStax, Data, Sampling, and Variation in Data and Sampling](https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling).
- Exigences, revue et décision. [NASA Systems Engineering Handbook, Product Verification](https://www.nasa.gov/reference/5-3-product-verification/), [Appendices](https://www.nasa.gov/reference/system-engineering-handbook-appendix/) et [cahier des charges AU‑01](../au-01-cahier-des-charges.md).
- Modèle et mesure du déplacement. [Lynch et Park, Modern Robotics § 13.1](https://modernrobotics.northwestern.edu/nu-gm-book-resource/13-1-wheeled-mobile-robots/), [§ 13.4](https://modernrobotics.northwestern.edu/nu-gm-book-resource/13-4-odometry/), [NIST Technical Note 1297](https://www.nist.gov/pml/nist-technical-note-1297) et [OpenStax, Motion with Constant Acceleration](https://openstax.org/books/university-physics-volume-1/pages/3-4-motion-with-constant-acceleration).
- Interfaces et horloges. [Texas Instruments, DRV8833](https://www.ti.com/lit/ds/symlink/drv8833.pdf) et [Arduino, Blink Without Delay](https://docs.arduino.cc/built-in-examples/digital/BlinkWithoutDelay/).

## Contrôles effectués

- Inventaire recalculé. Les 14 nouveaux chapitres ont cinq questions chacun. Le catalogue général compte 96 cours sur 379 au seuil des cinq questions.
- 31 suites statiques réussies. Les 131 ressources critiques et les 51 facultatives figurent dans le manifeste généré. Le contrôle C++ du projet AU‑01 réussit.
- La FNC, la résolution, le passage par zéro du compteur, les résidus, le seuil par essai et le calcul du délai ont été contrôlés par un calcul indépendant.
- Le test Chromium mobile contrôle l’accès aux deux parcours, ouvre les 14 cours et soumet les 70 questions. Il vérifie les renvois, les copies et la reprise hors connexion.
- Les 54 suites navigateur réussissent avec Chromium en contextes isolés. Le scénario de migration depuis la V0.70.0 retrouve trois tentatives historiques et trois annotations, y compris après un rechargement hors connexion.

## Mise à jour

La V0.71.0 est publiée depuis le 6 décembre 2026. La [demande de fusion n° 108](https://github.com/webfourmi/Academia-Universalis/pull/108) a intégré le lot dans `main` au commit `74eafa00b2c11c715df69b588c9bde718cc8c740`. La version, la page d’entrée, le service worker et les deux fichiers de chapitres servis au public correspondent octet pour octet aux fichiers testés. [Déploiement GitHub Pages](https://github.com/webfourmi/Academia-Universalis/actions/runs/47700636727) · [Application publique](https://webfourmi.github.io/Academia-Universalis/).

## Point de reprise

Ce lot et sa publication sont terminés. Le cycle II de physique commence par `physique:forces`. Les mathématiques appliquées du premier semestre reprennent à `mathematiques-appliquees:equations-calibrage`.
