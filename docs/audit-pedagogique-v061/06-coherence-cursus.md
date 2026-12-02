# Cohérence entre les deux cursus

La V0.60.4 fait référence à un catalogue commun et conserve la progression lors du changement de mode. Les clés des leçons historiques, mathématiques et générales sont différentes dans le code. L’audit les conserve. Les 63 leçons partagées représentent les références de tous les niveaux ingénieur. Parmi elles, 52 sont affectées à l’A1 ingénieur, sur 117 leçons attribuées à l’A1 de l’université. L’empreinte des cours ne trouve aucun doublon textuel exact. Les recouvrements thématiques, dont les leçons Heian et mémoire, demandent une décision éditoriale.

## Articulation et identifiants

| Point vérifié | Observation | Décision proposée |
|---|---|---|
| Catalogue et macaron robot | `curriculumReferences`, `curriculumContains` et `curriculumBadge` utilisent la même référence. Les tests de catalogue résolvent tous les liens. Le SVG est masqué aux technologies d’assistance. | Ajouter un libellé accessible à côté de l’indication visuelle lorsque celle-ci signifie une appartenance. Vérifier bouton, titre et annonce au changement de mode sur Android. |
| Progression commune | Les leçons anciennes d’histoire utilisent leur ID seul dans `S.history`. Le reste utilise `cours:leçon` et les fondements mathématiques utilisent `S.done['math-'+id]`. | Déplacer des liens et unités dans le programme en conservant les clés. Tester l’ouverture des anciennes sauvegardes avant chaque publication. |
| Hébergement des leçons | Trois cours de robotique A1 ingénieur sont rangés sous le conteneur A3 libre. Les fondements mathématiques ont une interface spéciale. | Afficher un lien de passage depuis A1 libre vers les leçons appliquées en conservant leurs routes et états. |
| Graphe de prérequis | L’arbre par compétence existe. Des textes de prérequis figurent dans les leçons. Le planning déduit des signaux du graphe parmi les références disponibles, sans vérifier un résultat de diagnostic par leçon. | Ajouter quelques dépendances, entre identifiants déjà présents, et un test court de la compétence attendue. Conserver un chemin alternatif sur preuve équivalente. |
| Rythme | Le planning prévoit révision, cours, laboratoire et première mission ouverte d’AU-01. En mode ingénieur, le jeu de références agrège actuellement les cinq années. | Proposer A1 par défaut, prochaine activité liée à un objectif et des séances fractionnables. Tester passage au S2 et planning à faible disponibilité. |

## Couverture des 615 h indicatives

Matrice de travail prévisionnelle. Les colonnes de charge répartissent l’enveloppe existante. Les leçons disponibles sont des références du catalogue en V0.60.4. Le total de mots mesure le texte théorique observé et ne donne ni temps de travail réalisé, ni couverture de la compétence. Les pratiques comprennent simulations, production et essais prévus. La preuve attendue définit le travail à écrire, mesurer ou recevoir.

| Semestre et unité | Leçons disponibles | Mots du cours théorique | Lecture h | Exercices h | Révisions h | Pratique h | Évaluation h | Total h |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| S1 · Mathématiques | 5 | 1398 | 18 | 24 | 8 | 5 | 5 | 60 |
| S1 · Physique | 7 | 2722 | 15 | 17 | 6 | 12 | 5 | 55 |
| S1 · Logique | 4 | 991 | 8 | 12 | 4 | 3 | 3 | 30 |
| S1 · Informatique | 3 | 494 | 10 | 18 | 5 | 12 | 5 | 50 |
| S1 · Conception et fabrication numérique | 3 | 886 | 9 | 10 | 4 | 17 | 5 | 45 |
| S1 · Méthodologie | 4 | 841 | 8 | 9 | 4 | 6 | 3 | 30 |
| S1 · Anglais scientifique et technique | 2 | 386 | 8 | 9 | 4 | 6 | 3 | 30 |
| S1 · AU-01 | 12 missions au total | — | 2 | 1 | 1 | 9 | 2 | 15 |
| **Sous-total S1** | — | — | 78 | 100 | 36 | 70 | 31 | 315 |
| S2 · Mathématiques | 5 | 1456 | 15 | 21 | 7 | 7 | 5 | 55 |
| S2 · Physique | 3 | 520 | 11 | 12 | 5 | 8 | 4 | 40 |
| S2 · Chimie et sciences des matériaux | 3 | 719 | 8 | 8 | 4 | 7 | 3 | 30 |
| S2 · Génie électrique et électronique | 4 | 1015 | 10 | 12 | 5 | 11 | 4 | 42 |
| S2 · Informatique embarquée | 3 | 699 | 8 | 12 | 4 | 10 | 4 | 38 |
| S2 · Génie mécanique | 3 | 861 | 8 | 10 | 4 | 8 | 3 | 33 |
| S2 · Mécatronique et robotique | 3 | 663 | 8 | 10 | 5 | 15 | 4 | 42 |
| S2 · AU-01 | 12 missions au total | — | 2 | 2 | 1 | 12 | 3 | 20 |
| **Sous-total S2** | — | — | 70 | 87 | 35 | 78 | 30 | 300 |
| **Total annuel** | **52** | **13651** | 148 | 187 | 71 | 148 | 61 | 615 |

| Unité | Preuve attendue | Réception à compléter |
|---|---|---|
| S1 · Mathématiques | Résoudre un problème d’échelle et justifier domaine, unités et variation | Séquence explicite trigonométrie–vecteurs–pente avant le bilan de forces. |
| S1 · Physique | Bilan des forces et compte rendu de deux mesures indépendantes | Dossier de métrologie hors simulation et remédiation sur signes et référentiels. |
| S1 · Logique | Contre-modèle, table de vérité et invariant sur trace | Épreuve écrite de déduction et distinction sûreté logique/comportement réel. |
| S1 · Informatique | Programme de lecture et jeu de tests sur journal inédit | Filtrage de validité et d’ancienneté, gestion des erreurs et diagnostic. |
| S1 · Conception et fabrication numérique | Dossier CAO, plan et contrôle d’interface sur coupon | Mesures du coupon et fichier natif avec cotes et preuves de version. |
| S1 · Méthodologie | Exigence reliée à source, instrument, incertitude et seuil | Dépôt de données et protocole complet à reproduire. |
| S1 · Anglais scientifique et technique | Relevé de fiche commenté et présentation courte | Écoute, oral et relecture écrite avec deux versions. |
| S2 · Mathématiques | Comparer intégration, probabilité d’erreur et résultat mesuré | Matrice et changement de repère avant cartographie, biais/dispersion et stabilité. |
| S2 · Physique | Mesure ou jeu de données et modèle électromagnétique annoté | Construire le socle champ/charge avant courant, puissance et induction. |
| S2 · Chimie et sciences des matériaux | Choix documenté d’un matériau et données de coupon | Chimie du solide, propriétés sous contraintes et validation de la comparaison. |
| S2 · Génie électrique et électronique | Calcul et dossier de banc basse tension avec limites | Mesures sous charge, preuve de protection et vérification de la concurrence des hypothèses. |
| S2 · Informatique embarquée | Traces de tests horodatées et matrice cas limites | Clarifier le périmètre hôte, banc logique et intégration. |
| S2 · Génie mécanique | Calcul d’appui, transmission et choix d’actionneur | Introduction à la tenue et contrôle d’assemblage sous charge. |
| S2 · Mécatronique et robotique | Trajectoire simulée, résultat mesuré et diagnostic d’écart | Mesures terrain, réception et traçabilité interdisciplinaire. |

## Prérequis et preuves du projet

Le semestre 1 construit les compétences nécessaires au cahier des charges, aux premiers modèles de mouvement, au programme hôte et à la CAO. Le semestre 2 poursuit avec composants, mesure, embarqué et intégration. Les 35 heures propres à AU-01 servent à assembler les preuves du projet. Les activités notées dans les unités restent imputées à leur unité d’origine. Un journal unique peut servir à deux matières, en distinguant leurs critères et sans compter deux fois le temps de production.

| Séquence | Travail préalable | Preuve |
|---|---|---|
| Modèle de déplacement | Vecteurs → référentiels → vitesse → forces ou moments | Calcul avec conventions, unités et hypothèses écrit avant simulation. |
| Critère de mesure | Mesures → cahier des charges → métrologie et plan de validation | Instrument, incertitude, seuil et résultat brut, plus décision conditionnelle. |
| Intégration de la boucle | Boole, tests Python → types C → instrumentation → automate embarqué | Trace horodatée en hôte ou simulation, puis essai de banc documenté si autorisé. |
| Assemblage | CAO, choix des matériaux et mécanique → contrôle et revue électrique | Plan, fichiers, révision, coupon et preuves de montage. |
| Réception | Réunir les documents, limites et résultats passés → contrôles et clôture des écarts | Dossier F01–F12 signé ou état « à faire » justifié par exigence. |

`engineeringProjectCatalog` signale AU-01 comme prototype et AU-02 à AU-05 comme projets planifiés. Les simulations, les documents CAO et les tests hôte établissent le statut de ces objets contrôlés. Les essais physiques du robot complet restent à documenter. Une preuve physique exige des observations et références d’essai, pas une déclaration de réussite seule.

| Année | Projet | État du catalogue et dépendance de développement |
|---|---|---|
| A1 | AU-01 · Robot mobile explorateur | 12 missions et critères F01–F12. Terminer preuves de banc et de réception. |
| A2 | AU-02 · Bras robotisé | Planifié. 1 référence à une leçon sur 4 unités, dont 3 sans leçon. D’abord liaisons, cinématique, mesures puis régulation et danger mécanique de la configuration réelle. |
| A3 | AU-03 · Robot explorateur autonome | Planifié. 2 références sur 4 unités, dont 3 sans leçon. D’abord repères, perception, représentation et validation sur scénarios. |
| A4 | AU-04 · Quadrupède ou manipulateur avancé | Planifié. 4 références sur 5 unités, dont 3 sans leçon, surtout IA et psychologie. D’abord dynamique, actionnement et validation d’interaction. |
| A5 | AU-05 · Robot personnel original | Planifié. 4 références à des leçons antérieures sur 4 unités, dont 2 sans leçon. D’abord ingénierie des systèmes et méthode de mémoire. |

La charge de 3 500 h du parcours sur cinq ans est une maquette. La prochaine réception ne doit reconnaître les 615 h d’A1 qu’après contrôle de la durée réelle, du travail livré et des modalités de preuve. Le rythme correspondant sur 40 semaines est de 15 h 23 min environ par semaine. Une grille distincte doit rester visible pour le travail libre à 3, 6 ou 10 h hebdomadaires.

## Règles d’articulation à tester avant modification

- Lorsqu’un cours est commun, le renvoi du cursus ingénieur vise sa compétence et son activité appliquée, avec le même ID. Cas : `physique:forces` couvre le bilan et l’adhérence, exploités ensuite dans la mission forces et frottements.
- Deux corrections ou applications différentes peuvent cohabiter sous une même leçon si leur objectif est explicite et leur trace séparée. Cas : `methode:verification` traite à la fois un habitat et une fiche de composant.
- Le badge, la liste des leçons et le calcul des progrès doivent être vérifiés ensemble. Les prérequis conseillés doivent être franchissables par diagnostic et révisables en libre accès. Les contrôles de passage à un essai réel relèvent des preuves techniques du dossier AU-01.
