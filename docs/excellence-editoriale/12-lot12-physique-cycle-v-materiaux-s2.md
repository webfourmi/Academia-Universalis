# Phase 12 · Lot 12 · Électricité, magnétisme et sciences des matériaux, année 1

La V0.75.0 reprend le cycle V de physique, « Électricité et magnétisme », et les quatre chapitres de chimie et sciences des matériaux que propose le semestre II du parcours ingénieur. Le périmètre a été vérifié dans le catalogue actif, qui comprend le chapitre « Fluage, fatigue et choix de matériaux ».

## Réécriture et quiz

Les dix chapitres offrent cinq questions corrigées chacun. Les 34 nouvelles questions fournissent les données nécessaires et renvoient à un passage du cours. Les 16 questions historiques gardent leurs énoncés, options, corrections et signatures. Les clarifications sur les hypothèses figurent à côté des questions. Quarante passages ont été réécrits en conservant les titres, l’ordre des sections et les exemples guidés de référence.

| Chapitre | Avant | Après |
|---|---|---|
| Charges et loi de Coulomb | Règle des signes, formule et exemple. | Forces rapportées séparément aux deux objets, justification géométrique de la dépendance en distance et calcul des deux accélérations. |
| Champ et potentiel | Champ et potentiel définis séparément. | Charge de test, sens du déplacement, choix du zéro et comparaison des travaux pour deux signes. |
| Courant et résistance | Grandeurs, relation d’Ohm et règles de variation. | Bilan de charge dans la lampe, dérivation de la puissance par les unités et comparaison des situations à tension ou résistance fixe. |
| Lois de Kirchhoff | Règles des nœuds et des mailles suivies d’un circuit parallèle. | Sens de parcours, circuit série résolu, contre-vérification par la puissance et tableau après ouverture d’une branche. |
| Champs magnétiques | Force et direction données, exemple de calcul. | Produit vectoriel, travail nul et déduction du rayon, puis passage du cercle à l’hélice. |
| Induction et ondes | Formule du flux et exemple de moyenne. | Orientation fixée, passage de la force électromotrice instantanée à la moyenne et différence entre moyenne signée et moyenne des modules. |
| Choix de matériaux | Propriétés et précautions d’essai présentées séparément. | Critère de service, raideur apparente mesurée et comparaison de coupons en deux orientations. |
| Batteries et autonomie | Approximation de l’énergie et consommation moyenne. | Charge, énergie disponible et rendement distingués, calcul à phases de durées inégales et comparaison de la moyenne et de la pointe. |
| Rigidité mécanique | Formules et matériaux comparés. | Déduction de la raideur de la pièce à partir du module, contrôle des unités et limites près d’une fixation. |
| Fluage et fatigue | Définitions et exemples synthétiques. | Tableau des protocoles, décision avec une marge de mesure et distinction entre arrêt d’un essai et nombre de cycles à rupture. |

Quatre tableaux d’origine relient les grandeurs des exemples aux résultats des calculs. Ils présentent un circuit avec branche ouverte, un cycle d’induction, un cycle de consommation et les protocoles mécaniques. Les valeurs d’exercice sont identifiées comme calculées ou fictives.

## Relectures distinctes

| Passe | Contrôle et résultat |
|---|---|
| Documentation | Les 14 liens distincts des bibliographies des chapitres ont répondu. Les références ci-dessous indiquent les passages utilisés dans le contrôle des modèles. |
| Spécialité | Contrôle des signes, de la normalisation des unités, du produit vectoriel, de la pondération temporelle et des limites des essais de matériaux. |
| Progression | Chaque modèle précise le système et la grandeur imposée. Les exemples font varier un paramètre identifiable et en tirent une conclusion délimitée. |
| Rédaction | Les titres et indices de section sont conservés. Le texte enchaîne hypothèse, équation, résultat et interprétation, notamment en induction et pour les essais sous charge. |
| Lecture autonome | Les nouvelles questions apportent leurs données, donnent un corrigé argumenté et indiquent quel passage relire. Le quiz de sélection de filament précise la charge, la géométrie commune et la grandeur mesurée. |
| Contrôle final | Comparaison au catalogue de la V0.74.0, contrôles numériques indépendants et vérification dans le lecteur mobile. Ces relectures sont des contrôles internes. |

### Références de vérification

- Électrostatique. [OpenStax, charges et champs](https://openstax.org/books/university-physics-volume-2/pages/5-summary), [loi de Gauss](https://openstax.org/books/university-physics-volume-2/pages/6-summary) et [potentiel électrique](https://openstax.org/books/university-physics-volume-2/pages/7-summary).
- Circuits et champs. [OpenStax, loi d’Ohm](https://openstax.org/books/university-physics-volume-2/pages/9-4-ohms-law), [lois de Kirchhoff](https://openstax.org/books/university-physics-volume-2/pages/10-3-kirchhoffs-rules) et [forces magnétiques](https://openstax.org/books/university-physics-volume-2/pages/11-summary).
- Induction et ondes. [OpenStax, loi de Faraday](https://openstax.org/books/university-physics-volume-2/pages/13-1-faradays-law), [loi de Lenz](https://openstax.org/books/university-physics-volume-2/pages/13-2-lenzs-law) et [ondes électromagnétiques](https://openstax.org/books/university-physics-volume-2/pages/16-1-maxwells-equations-and-electromagnetic-waves).
- Énergie et choix de procédé. [OpenStax, électrochimie des batteries](https://openstax.org/books/chemistry-2e/pages/17-5-batteries-and-fuel-cells), [Texas Instruments, conditions de fonctionnement du pilote DRV8833](https://www.ti.com/lit/ds/symlink/drv8833.pdf) et [Prusa, fiche du PETG](https://help.prusa3d.com/article/petg_2059).
- Tenue mécanique. [OpenStax, contrainte, déformation et module](https://openstax.org/books/university-physics-volume-1/pages/12-3-stress-strain-and-elastic-modulus) et [MIT OpenCourseWare, modules de mécanique des matériaux](https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/pages/modules/), notamment les lectures sur le fluage et la fatigue.

## Contrôles effectués

- Les données du catalogue ont été comparées à la V0.74.0. Les identifiants, activités, éléments d’évaluation, titres et positions des sections et quiz historiques correspondent.
- 38 résultats numériques ont été reproduits dans un calcul indépendant, de la force entre charges à l’intervalle de flèche. L’inventaire dénombre 138 leçons sur 379 au seuil des cinq questions.
- 31 suites statiques réussies. Le générateur a contrôlé 139 ressources critiques et 51 facultatives. La compilation et le test C++ d’AU‑01 réussissent.
- 58 suites navigateur réussies. Les contrôles incluent le campus, la navigation, la progression, les annotations, les restaurations et le service worker.
- Le test Chromium mobile ouvre les dix chapitres, soumet les 50 réponses et les retrouve après un rechargement hors connexion. Il contrôle les copies, les renvois et les quatre tableaux. Les trois laboratoires ingénieur ont recalculé leurs résultats et enregistré des comptes rendus. Celui de traction a aussi été rouvert hors connexion.
- Les six laboratoires de physique sont accessibles. Les six comparaisons entre prédiction et résultat simulé ont été vérifiées sur les valeurs des exemples.
- La migration ciblée depuis la V0.74.0 a retrouvé quatre annotations et six tentatives historiques, dont deux quiz d’application de physique. Le scénario vérifie aussi l’installation, le manifeste et la reprise hors connexion.

## Mise à jour

La V0.75.0 est en ligne depuis le 7 décembre 2026. La [demande de fusion n° 112](https://github.com/webfourmi/Academia-Universalis/pull/112) a intégré le lot dans `main` au commit `474f9a63a6438919b6ffe4df2e598f95892f4638`. L’arbre fusionné correspond à celui testé. La version, la page d’entrée, le service worker et les deux fichiers de chapitres servis au public correspondent octet pour octet aux fichiers testés. [Application publique](https://webfourmi.github.io/Academia-Universalis/).

## Point de reprise

Ce lot et sa publication sont terminés. Poursuivre avec le cycle VI de physique « Aux frontières de la physique », à partir de `physique:limites-classique`. Dans le parcours ingénieur, reprendre le génie mécanique du second semestre à partir de `genie-mecanique:transmissions`.
