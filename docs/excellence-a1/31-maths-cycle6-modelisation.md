# Mathématiques A1 · Cycle VI · Modélisation et applications

Les six dernières leçons (31 à 36) commencent par un problème complet : données, domaine et hypothèses sont visibles avant la réponse et inclus dans la copie hors connexion. Les exemples sont fictifs et traités dans le texte du cours.

| Leçon | Professeur : distinguer | Débutant : suivre | Examinateur : vérifier |
|---|---|---|---|
| 31 · Congruences | La période n’est pas le nombre de cases du cadran. | Suivre 0 → 12 → 6 → 0 sur un cadran de 18 cases. | Réduire « 18 divise 12k » à « 3 divise 2k », d’où la période 3 ; comparer à m/PGCD(m,d). |
| 32 · Graphes | La longueur minimale n’implique pas l’unicité du chemin. | Suivre la file et le premier prédécesseur dans un réseau orienté. | Inverser les premiers voisins de A : le chemin change, le nombre minimal d’arcs reste 3. |
| 33 · Dichotomie | Distinguer une borne sur l’abscisse et une petite valeur de f(x). | Après chaque division, voir que le milieu est au plus à une demi-largeur d’une racine encadrée. | Avec une longueur 3, 3/256 ne garantit pas 0,01 ; 3/512 le garantit sous les hypothèses du cours. |
| 34 · Pourcentages | La hausse inverse change de base et n’est pas définie après une baisse de 100 %. | Faire passer 100 à 60, puis rapporter les 40 manquants aux 60 restants. | Vérifier le retour par 0,60×5/3=1 ; +40 % aboutit seulement à 84. |
| 35 · Modèles | Une mesure compatible ne prouve pas une loi. | Comparer les prédictions 70 et 72 à deux mesures dotées de précisions différentes. | Les deux valeurs sont dans [69;73], seule 72 est dans [71,5;72,1]. Conclusion limitée au relevé testé. |
| 36 · Optimisation | Un optimum continu peut être inaccessible ; une contrainte change l’ensemble admissible. | Partager 11 places entières et regarder autour de 5,5. | L’énumération donne 5 et 6 sans parité imposée, puis 6 seul si le groupe A doit être pair. |

## Sources et vérification

- [MIT 6.006, Introduction to Algorithms, récitation 9](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/6afd7e9a85d7d36e204533569f9fccf6_MIT6_006S20_r09.pdf#page=3) : parcours en largeur, couches et prédécesseurs. Le petit graphe et les deux parcours sont originaux.
- [OpenStax, Calculus Volume 1, §2.4](https://openstax.org/books/calculus-volume-1/pages/2-4-continuity) : continuité et théorème des valeurs intermédiaires ; la longueur après k divisions et la demi-largeur se déduisent directement du découpage de l’intervalle.
- [OpenStax, Precalculus 2e, §4.1](https://openstax.org/books/precalculus-2e/pages/4-1-exponential-functions) : application répétée d’un facteur. Les montants ne sont ni des prix ni des conseils financiers. La baisse inverse est calculée directement.
- Les exemples de congruence, de compatibilité avec un intervalle de mesure et d’optimum entier sont contrôlés par calcul indépendant dans `tests/excellence-maths.cjs`. Aucun emprunt de texte ou d’illustration.

## Réception et point de reprise

36 leçons de mathématiques A1 (6 cycles) ont un énoncé autonome et une explication inédite intégrée au texte. Les huit champs d’enquête historiques ont été conservés, ainsi que les identifiants, les archives et barèmes. Contrôles : données avant réponse, corrigés historiques et nouveaux séparés, rappels J+7 et copie hors connexion, mobile simulé. Pas de test sur téléphone réel, de revue scientifique par un tiers, ni de validation sur copies d’étudiants. L’achèvement de cette passe éditoriale ne certifie pas tous les articles de la charte ; le contrôle GitHub est rattaché à la PR brouillon.

Prochain lot de relecture approfondie : **Histoire A1**. Partir de la fiche leçon par leçon et de l’audit d’histoire déjà documentés, puis vérifier que chaque découverte peut se faire sans lire le corrigé, que dates et sources sont attribuées, et que les exercices demandent de conclure à partir de documents réellement fournis. Pas de fusion sans accord final.
