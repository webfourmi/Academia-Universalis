# Phase 12 · Lot 11 · Vibrations, ondes, lumière et électronique, année 1

La V0.74.0 reprend le cycle IV de physique et les cinq chapitres de génie électrique et électronique que propose le semestre II du parcours ingénieur. Le périmètre a été vérifié dans le catalogue chargé, qui comprend le chapitre « Source réelle, réseau et charge de mesure ».

## Réécriture et quiz

Les onze chapitres proposent cinq questions corrigées chacun. Les 39 nouvelles questions incluent les données nécessaires et renvoient à un passage du cours. Les 16 questions historiques conservent leurs énoncés, options, corrections et signatures. Les précisions utiles sur les conventions et le modèle figurent près des énoncés concernés. La réécriture de 46 passages maintient les titres, l’ordre des sections et les exemples guidés de référence.

| Chapitre | Avant | Après |
|---|---|---|
| Oscillations et pendules | Période donnée directement par la relation du pendule simple. | Première mise en mouvement, loi tangentielle puis approximation aux petits angles. La période se déduit de la pulsation et se contrôle sur une série de longueurs. |
| Ondes | Écart des crêtes et fréquence présentés côte à côte. | Deux protocoles de mesure distincts, description sinusoïdale et contrôle de la célérité entre deux images. |
| Son et acoustique | Division du trajet total par deux. | Déduction géométrique de l’aller-retour, unités et cas résolu où le trajet n’a pas deux branches égales. |
| Interférences et diffraction | Conditions de maxima et interfrange donnés. | Dérivation par la différence de chemin, puis calcul d’une frange supprimée par le premier minimum de diffraction. |
| Réflexion et réfraction | Lois données avec des calculs d’angles. | La normale est construite, l’indice est relié à la célérité et le cas critique est comparé aux incidences normale et oblique. |
| Lentilles | Relation de conjugaison et cas usuels résumés. | Construction de l’image, convention signée et grandissement expliqués à partir des rayons, puis trois cas comparés dans un tableau. |
| Réseaux simples | Lois et résultat du nœud présentés séparément. | Potentiel calculé par un bilan orienté et contrôlé par la puissance. Les résistances équivalentes se déduisent des connexions. |
| Commande et protections | Les limites du moteur et du pilote étaient énumérées. | Le modèle explique le démarrage, le courant de blocage et le rôle du pont en H. Le budget de courant est assorti de ses hypothèses. |
| Composants et RC | Expression exponentielle donnée après la maille. | Équation et solution vérifiées, effet de la condition initiale, unités et calcul du seuil. |
| Instrumentation | Effets de branchement et exemples séparés. | Courant déduit d’une chute mesurée, charge d’un voltmètre calculée et interprétation de l’écart selon le point et la cadence de mesure. |
| Source réelle | Modèle et exemples résumés. | Tension à vide, tension sous charge et effet de l’appareil réunis dans un même raisonnement, suivi d’une prédiction vérifiable. |

Trois tableaux d’origine relient les données aux résultats dans les exemples d’écho, de lentille et de réseau série ou parallèle. Les expériences et mesures citées comme fictives servent au calcul et à la simulation.

## Relectures distinctes

| Passe | Contrôle et résultat |
|---|---|
| Documentation | Les 15 liens distincts des bibliographies des chapitres ont répondu. Les références ci-dessous indiquent les passages utilisés dans le contrôle des modèles. |
| Spécialité | Contrôle des dimensions, des approximations aux petits angles, des signes de distance et de courant, des bilans de puissance et des transitoires RC. |
| Progression | Le cas simple rend explicite ce qu’il faut maintenir constant. Un second cas montre ensuite pourquoi la méthode change quand la géométrie, le branchement ou la condition initiale change. |
| Rédaction | Les sections existantes gardent leurs titres et leurs emplacements. Le chapitre de lentille explique le lien entre le dessin de rayons et les signes, et le chapitre du voltmètre indique le circuit formé par l’appareil lui-même. |
| Lecture autonome | Les nouvelles questions apportent leurs données, donnent un corrigé argumenté et indiquent quel passage relire. Les tableaux associent les grandeurs, les unités et leur interprétation. |
| Contrôle final | Comparaison du catalogue avec la V0.73.0, contrôles numériques indépendants et vérification dans le lecteur mobile. Ces relectures sont des contrôles internes. |

### Références de vérification

- Oscillations, propagation et acoustique. [OpenStax, pendules](https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums), [mathématiques des ondes](https://openstax.org/books/university-physics-volume-1/pages/16-2-mathematics-of-waves) et [célérité du son](https://openstax.org/books/university-physics-volume-1/pages/17-2-speed-of-sound).
- Optique. [OpenStax, interférences de Young](https://openstax.org/books/university-physics-volume-3/pages/3-summary), [diffraction à deux fentes](https://openstax.org/books/university-physics-volume-3/pages/4-3-double-slit-diffraction), [réflexion totale](https://openstax.org/books/university-physics-volume-3/pages/1-4-total-internal-reflection) et [formation des images](https://openstax.org/books/university-physics-volume-3/pages/2-4-thin-lenses).
- Circuits continus. [OpenStax, loi d’Ohm](https://openstax.org/books/university-physics-volume-2/pages/9-4-ohms-law), [lois de Kirchhoff](https://openstax.org/books/university-physics-volume-2/pages/10-3-kirchhoffs-rules) et [force électromotrice et résistance interne](https://openstax.org/books/university-physics-volume-2/pages/10-1-electromotive-force).
- Instrumentation et réponse transitoire. [OpenStax, voltmètres et ampèremètres](https://openstax.org/books/university-physics-volume-2/pages/10-4-electrical-measuring-instruments) et [circuits RC](https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits).
- Commande et électronique de puissance. [Texas Instruments, fiche du pilote DRV8833](https://www.ti.com/lit/ds/symlink/drv8833.pdf) et [Arduino, commande PWM](https://support.arduino.cc/hc/en-us/articles/9350537961500-Use-PWM-output-with-Arduino).

## Contrôles effectués

- Les données du catalogue ont été comparées à la V0.73.0. Les identifiants, activités, éléments d’évaluation, titres et positions des sections et quiz historiques correspondent.
- 33 résultats numériques ont été reproduits dans un calcul indépendant, du pendule au diviseur en charge. L’inventaire dénombre 128 leçons sur 379 au seuil des cinq questions.

- 31 suites statiques réussies. Le générateur a contrôlé 137 ressources critiques et 51 facultatives. La compilation et le test C++ d’AU‑01 réussissent.
- 57 suites navigateur réussies après relance du test ciblé. Ce dernier ouvre le panneau des laboratoires avant d’interagir avec les commandes de simulation.
- Sur Chromium mobile, les 55 réponses ont été soumises et retrouvées après rechargement hors connexion. Les trois tableaux, les renvois et les copies hors connexion ont été vérifiés. Les quatre laboratoires d’électronique ont recalculé leurs résultats et enregistré des comptes rendus. Celui du circuit RC a aussi été rouvert hors connexion.
- Les six laboratoires de physique sont accessibles. Les résultats des cinq laboratoires à prédiction numérique ont été comparés aux calculs de leurs exemples.
- La migration ciblée depuis la V0.73.0 conserve quatre annotations, six tentatives historiques dont deux quiz d’application de physique, et un compte rendu de laboratoire RC. La vérification inclut l’installation, le manifeste et la reprise hors connexion.

## Mise à jour

La V0.74.0 est en ligne. La [demande de fusion n° 111](https://github.com/webfourmi/Academia-Universalis/pull/111) a intégré le lot dans `main` au commit `e48dd02e4a0654966478db38ef57aaae5e70dbfa`. Le 7 décembre 2026, la version, la page d’entrée, le service worker et les deux fichiers de chapitres servis au public correspondaient octet pour octet aux fichiers testés. [Application publique](https://webfourmi.github.io/Academia-Universalis/).

## Point de reprise

Ce lot et sa publication sont terminés. Poursuivre avec le cycle V de physique « Électricité et magnétisme », à partir de `physique:charges-coulomb`. Dans le parcours ingénieur, reprendre la chimie et les sciences des matériaux du second semestre à partir de `materiaux:polymeres-structure`, puis contrôler les exemples, exercices, laboratoires et quiz avant publication.
