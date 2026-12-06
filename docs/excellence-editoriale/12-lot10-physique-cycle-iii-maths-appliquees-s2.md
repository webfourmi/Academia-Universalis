# Phase 12 · Lot 10 · Matière, chaleur et mathématiques appliquées, année 1

La V0.73.0 reprend le cycle III de physique, « Matière et chaleur », et les six chapitres de mathématiques appliquées du semestre II du parcours ingénieur. Le périmètre suit le programme chargé par l’application, qui inclut le chapitre « Rang et projections ».

## Réécriture et quiz

Les douze chapitres présentent cinq questions corrigées chacun. Les 42 nouvelles questions renvoient à un passage du cours. Les 18 questions existantes gardent leurs énoncés, options, corrections et signatures. Les précisions nécessaires sur les modèles, conventions ou références de mesure sont présentées à côté. Les 54 passages réécrits gardent leurs titres et leurs emplacements.

| Chapitre | Avant | Après |
|---|---|---|
| Atomes et états de la matière | Trois états présentés côte à côte, puis une loi. | Du comportement de l’eau à la description microscopique, puis deux calculs qui changent la grandeur maintenue constante. |
| Pression et fluides | Produit ρgh donné après le poids de la colonne. | Équilibre complet de la colonne, choix de la référence et calcul de force sur deux aires. |
| Agitation thermique | (3k_BT/2) donné comme énergie moyenne. | Trois directions et exemple numérique, puis lien avec la vitesse quadratique et comparaison de deux masses. |
| Changements d’état | Deux formules et un bilan thermique. | Fusion partielle reliée à la masse fondue et palier expliqué par un tableau d’états calculés. |
| Premier principe | Deux conventions juxtaposées. | Frontière, sens des transferts et deux processus donnant le même bilan, puis passage au cycle complet. |
| Second principe | Comparaison des signes sur deux thermostats. | Justification du calcul d’entropie, bilan des deux sens et contrôle d’une machine cyclique. |
| Intégrer une vitesse et changer de repère | Principe de l’intégration suivi d’une matrice. | Construction de la matrice par les images des axes, distinction entre déplacement et position, contre-exemple lorsque le cap varie. |
| Intégration numérique | Formule du trapèze et borne données. | Déduction de la formule et de la borne, exemple à pas variable, mise en évidence du biais d’un capteur. |
| Complexes et rotations | Propriétés et règles de calcul séparées. | La multiplication est reliée aux coordonnées et à la norme. Le quadrant et le centre de rotation sont testés sur des cas complets. |
| Équations différentielles | Solution indiquée et conditions de stabilité résumées. | Facteur intégrant détaillé, substitution, calcul d’un délai et dérivation du facteur d’erreur d’Euler. |
| Statistiques d’essais | Définitions et bornes introduites séparément. | Les mêmes mesures servent à comparer biais, dispersion et incertitude. La probabilité du scénario tout succès explique la borne unilatérale. |
| Rang et projections | Conditions d’orthogonalité et de rang données. | Minimisation géométrique démontrée et lien explicite entre indépendance, paramètres identifiables et plan d’essai. |

Trois tableaux d’origine relient les unités et les grandeurs des exemples sur la fusion, les échanges d’entropie et le changement de repère. Ils décrivent des calculs de cours.

## Relectures distinctes

| Passe | Contrôle et résultat |
|---|---|
| Documentation | Les 17 liens distincts des bibliographies de ces chapitres ont répondu. Les passages ci-dessous ont servi à contrôler les lois et le domaine de chaque modèle. |
| Spécialité | Contrôle des dimensions, des conventions thermodynamiques, de l’erreur d’interpolation, de la stabilité d’Euler et de l’inférence binomiale. Les valeurs d’illustration sont distinguées des mesures. |
| Progression | Les questions de modèle, d’application et de transfert suivent la disponibilité des notions. En physique, les bilans vont de la frontière aux termes, puis au résultat et à ses limites. En mathématiques, les exemples suivent les transformations étape par étape. |
| Rédaction | Les titres, l’ordre des sections et les exemples guidés de référence restent repérables. Le texte définit explicitement les conventions qui changent le sens des signes ou la lecture d’un résultat. |
| Lecture autonome | Les nouvelles questions apportent leurs données, donnent une correction argumentée et renvoient à une partie du cours. Les tableaux permettent de comparer plusieurs états sans rechercher les chiffres dans le texte. |
| Contrôle final | Comparaison des données avec la V0.72.0, vérification numérique indépendante et recette dans le lecteur sur mobile. Les relectures sont des contrôles internes. |

### Références de vérification

- Gaz idéaux, équipartition et pression. [OpenStax, théorie cinétique des gaz](https://openstax.org/books/university-physics-volume-2/pages/2-summary) et [pression hydrostatique](https://openstax.org/books/university-physics-volume-1/pages/14-1-fluids-density-and-pressure).
- Transferts et bilans. [OpenStax, changements d’état](https://openstax.org/books/university-physics-volume-2/pages/1-5-phase-changes), [premier principe](https://openstax.org/books/university-physics-volume-2/pages/3-summary) et [entropie](https://openstax.org/books/university-physics-volume-2/pages/4-6-entropy).
- Intégration et rotations. [OpenStax, théorème fondamental](https://openstax.org/books/calculus-volume-1/pages/5-3-the-fundamental-theorem-of-calculus), [trapèzes et erreur](https://openstax.org/books/calculus-volume-2/pages/3-6-numerical-integration) et [produits en forme polaire](https://openstax.org/books/precalculus-2e/pages/8-5-polar-form-of-complex-numbers).
- Dynamique et ajustement. [MIT OpenCourseWare, réponse du premier ordre](https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/f53b0774d29ae27ae2092e3c97a573fe_MIT18_03SCF11_s9_1text.pdf) et [projections sur un sous-espace](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-15-projections-onto-subspaces/).
- Répétitions et incertitudes. [NIST, méthode de type A](https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-3-type-evaluation-standard-uncertainty), [incertitude combinée](https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-5-combined-standard-uncertainty) et [élargissement](https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-6-expanded-uncertainty).
- Séries de réussites. [OpenStax, loi binomiale](https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution) et [documentation de R, test exact et intervalle de Clopper–Pearson](https://cran.r-project.org/doc/manuals/r-release/packages/stats/refman/stats.html#binom.test).

## Contrôles effectués

- Les données de catalogue ont été comparées avec la V0.72.0. Les identifiants, les activités, les éléments d’évaluation, les titres et indices de section et les questions historiques correspondent. Les 29 résultats numériques testés ont été reproduits dans un calcul indépendant.
- Les contrôles historiques du chapitre « Rang et projections » ont signalé la reformulation de son exemple guidé. Son texte de référence est conservé dans sa section et précédé d’une démonstration. La section de réglage affiche aussi les deux valeurs trouvées dans le même bilan.

- Inventaire recalculé. Les douze chapitres du lot ont cinq questions. Les dix chapitres de mathématiques appliquées de l’année 1 sont désormais au seuil. Le catalogue général compte 117 leçons sur 379 au seuil.
- 31 suites statiques réussies. Le générateur a contrôlé 135 ressources critiques et 51 facultatives. La compilation et le test C++ d’AU‑01 réussissent.
- 56 suites navigateur réussies après relance ciblée de deux suites. Le test des enquêtes de physique vérifie les 40 ouvertures et les repères numériques historiques. Le test ingénieur vérifie les exemples guidés, les copies et une tentative hors connexion.
- Le test Chromium mobile ouvre les deux parcours et les douze chapitres concernés. Il vérifie les 60 réponses, les renvois, les trois tableaux, les copies de cours et la reprise de toutes les réponses hors connexion.
- La migration ciblée depuis la V0.72.0 retrouve quatre annotations et six tentatives historiques, dont deux quiz d’application de physique. Le scénario vérifie aussi l’installation, la version du manifeste et la reprise hors connexion.

## Mise à jour

La V0.73.0 est publiée depuis le 6 décembre 2026. La [demande de fusion n° 110](https://github.com/webfourmi/Academia-Universalis/pull/110) a intégré le lot dans `main` au commit `43b4218606e3ed1fd2ae467c591a21edc5b245cc`. L’arbre fusionné correspond à celui testé. La version, la page d’entrée, le service worker et les deux fichiers de chapitres servis au public correspondent octet pour octet aux fichiers testés. [Application publique](https://webfourmi.github.io/Academia-Universalis/).

## Point de reprise

Ce lot et sa publication sont terminés. Poursuivre avec le cycle IV de physique « Vibrations, ondes et lumière », à partir de `physique:oscillations-pendules`. Dans le parcours ingénieur, reprendre l’audit des cours de S2 de génie électrique et d’électronique à partir de `electronique:circuits`, avec vérification des laboratoires et des activités existantes, puis réécrire et porter chaque quiz à cinq questions corrigées.
