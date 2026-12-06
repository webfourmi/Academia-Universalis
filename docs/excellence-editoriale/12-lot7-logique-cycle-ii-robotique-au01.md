# Phase 12 · Lot 7 · Logique et robotique AU‑01, année 1

La V0.70.0 reprend le cycle II de logique « De la formule au contre-modèle » dans le parcours libre. Côté ingénieur, elle reprend les deux prolongements de logique présents au premier semestre et les six leçons de « Robotique par le projet » pour AU‑01. Ces leçons sont référencées par les identifiants du programme ingénieur, même lorsque le catalogue général affiche la robotique dans un autre regroupement.

## Réécriture et quiz

Les 14 chapitres proposent cinq questions corrigées chacun. Les 50 compléments s’ajoutent aux 20 questions historiques. Les énoncés historiques, leurs choix et leurs corrections conservent leurs signatures. Un court encadré apporte les données de départ aux questions qui en avaient besoin. Chaque question ajoutée renvoie au passage où le raisonnement est expliqué.

| Parcours et chapitre | Reprise éditoriale |
|---|---|
| Libre · Propositions et connecteurs | Le règlement de prêt permet de comparer cumul, choix inclusif et choix exclusif dans les quatre situations possibles. Les conditions nécessaire et suffisante sont éprouvées sur le cas qui les contredit. |
| Libre · Tables de vérité et équivalences | La table se construit en calculant les sous-formules. L’implication, sa réciproque et les lois de De Morgan sont comparées ligne par ligne. |
| Libre · Déduction naturelle | La preuve est numérotée, de la première prémisse à la fermeture de la sous-preuve. Une valuation montre pourquoi la conclusion intermédiaire ne peut être détachée de son hypothèse. |
| Libre · Quantificateurs | Deux personnes et une relation dont les arguments sont précisés permettent de comparer témoin commun, témoin par personne et négation. |
| Libre · Contre-modèles et vacuité | Un registre vide, puis deux personnes aux statuts différents permettent de distinguer domaine, classe, témoin et exception. |
| Libre · Paradoxe de Russell | La différence entre appartenance et inclusion prépare la contradiction. Le filtrage sur un ensemble donné construit le sous-ensemble et permet de montrer qu’il ne figure pas parmi ses éléments. |
| Ingénieur · Algèbre de Boole | Les entrées deviennent des propositions explicites. Le tableau montre quels changements isolés retirent l’autorisation. Le complément est calculé par les lois de De Morgan. |
| Ingénieur · Algorithmes et états | La priorité des événements, la règle de sortie et une trace sur deux cycles explicitent l’invariant. Une permission conservée à tort fournit un contre-exemple. |
| Ingénieur · Architecture et interfaces | Le besoin devient une exigence mesurable. Les flux d’information, d’énergie et d’action mécanique sont suivis séparément depuis le capteur jusqu’au déplacement observé. |
| Ingénieur · Repères et odométrie | Les signes et les unités précèdent l’équation des roues. Deux déplacements successifs montrent comment passer des coordonnées locales à une pose dans le repère du sol. |
| Ingénieur · Cycle de validation | Deux lectures d’une pièce fictive montrent comment appliquer la règle annoncée. Le raisonnement distingue cote nominale, résultat d’essai, vérification d’exigence et validation d’usage. |
| Ingénieur · Robot différentiel | Le calcul relie vitesses des roues, vitesse du centre, vitesse angulaire et déplacement en arc. Le cas rectiligne est traité avec la même convention de cap. |
| Ingénieur · Capteurs et obstacles | La date et le statut d’une lecture guident la décision. Le calcul du délai et du freinage est déroulé, puis l’inégalité inverse est résolue sur un modèle fictif. |
| Ingénieur · Étalonnage et transformations | Le capteur et la référence sont associés sans confusion. Deux points ajustent une droite, un troisième contrôle la correction et une projection situe la mesure dans le repère du châssis. |

## Relectures internes

| Passe | Vérification |
|---|---|
| Documentation | Les chapitres de logique s’appuient sur les manuels et l’article de référence indiqués ci-dessous. Les chapitres ingénieur distinguent le dossier AU‑01, les documents de référence et les exemples fictifs. |
| Spécialité | Contrôle des règles propositionnelles, de la portée des quantificateurs, des conventions de repère et des équations du déplacement. Vérification des unités, du résidu d’étalonnage et de la portée des preuves simulées. |
| Progression | Les exemples commencent avec des hypothèses explicites, donnent le raisonnement intermédiaire et reviennent aux cas limites. Les laboratoires conservent leurs entrées et leurs résultats. |
| Rédaction | 63 passages remaniés. Les titres, l’ordre des sections, les exemples guidés de référence et les ancres sont retrouvés par le lecteur. |
| Lecture autonome | Les questions complètes indiquent leur contexte, donnent un corrigé raisonné et proposent une section de retour. Les preuves et calculs peuvent être rejoués avec les données fournies. |
| Contrôle final | Comparaison des données avec la V0.69.0, recalcul des exemples numériques et vérification des scénarios de lecture et de persistance. Les observations physiques restent celles que le dossier a effectivement documentées. |

### Références de vérification

- Propositions, tables, preuve et logique du premier ordre. [Open Logic Project, forall x: Calgary](https://forallx.openlogicproject.org/html/) et [Open Logic Text](https://builds.openlogicproject.org/open-logic-complete.pdf).
- Appartenance, paradoxe et séparation. [Stanford Encyclopedia of Philosophy, Russell’s Paradox](https://plato.stanford.edu/entries/russell-paradox/).
- Logique combinatoire et machines à états. [MIT OpenCourseWare, Computation Structures](https://ocw.mit.edu/courses/6-004-computation-structures-spring-2009/pages/tutorial-problems/).
- Architecture, exigences et preuves dans le contexte du projet. [NASA Systems Engineering Handbook, appendices](https://www.nasa.gov/reference/system-engineering-handbook-appendix/), [Product Verification](https://www.nasa.gov/reference/5-3-product-verification/) et [cahier des charges AU‑01](../au-01-cahier-des-charges.md).
- Modèle différentiel et estimation de pose. [Lynch et Park, Modern Robotics § 13.1](https://modernrobotics.northwestern.edu/nu-gm-book-resource/13-1-wheeled-mobile-robots/) et [§ 13.4](https://modernrobotics.northwestern.edu/nu-gm-book-resource/13-4-odometry/).
- Conditions de mesure, calcul de freinage et incertitude. [STMicroelectronics, VL53L0X](https://www.st.com/resource/en/datasheet/vl53l0x.pdf), [OpenStax, Motion with Constant Acceleration](https://openstax.org/books/university-physics-volume-1/pages/3-4-motion-with-constant-acceleration) et [NIST Technical Note 1297](https://www.nist.gov/pml/nist-technical-note-1297).

## Contrôles effectués

- Inventaire recalculé. 14 chapitres avec cinq questions chacun. Le catalogue général compte 82 cours sur 379 au seuil des cinq questions.
- 31 suites statiques réussies. Les 129 ressources critiques et les 51 facultatives figurent dans le manifeste généré. Le contrôle C++ d’AU‑01 réussit.
- Les tables de vérité, deux ordres de quantificateurs, l’odométrie, les phases de freinage et la correction affine ont été vérifiés par un calcul indépendant.
- Le test Chromium mobile contrôle l’accès aux deux parcours, ouvre les 14 chapitres et soumet leurs 70 réponses, puis vérifie la remédiation, les copies HTML et la reprise hors connexion.
- La migration ciblée depuis la V0.69.0 retrouve quatre tentatives historiques, dont une au quiz d’application de logique, et les trois annotations correspondantes, y compris après un rechargement hors connexion.
- Les 53 suites navigateur réussissent avec Chromium. Le passage général a confirmé les 53 résultats. Une seconde exécution a vérifié 35 suites en parallèle avec des contextes isolés. Le scénario de migration locale sélectionne la V0.69.0. Un contrôle ciblé supplémentaire confirme la migration directe depuis la V0.68.0.

## Mise à jour

La V0.70.0 est publiée depuis le 6 décembre 2026. La [demande de fusion n° 107](https://github.com/webfourmi/Academia-Universalis/pull/107) a intégré le lot dans `main` au commit `866dd354eaf60aa740635214d9f786d4b5cb43b2`. La version, la page d’entrée, le service worker et les deux fichiers de chapitres servis au public correspondent octet pour octet aux fichiers testés. [Déploiement GitHub Pages](https://github.com/webfourmi/Academia-Universalis/actions/runs/47695694987) · [Application publique](https://webfourmi.github.io/Academia-Universalis/).

## Point de reprise

Ce lot et sa publication sont terminés. Le lot 8 reprend la phase 12 sur la V0.70.0. Pour poursuivre les mêmes séquences, les points de départ sont `logique:logique-portee-substitution` au cycle III et `robotique:actionneurs-integration` au deuxième semestre d’AU‑01.
