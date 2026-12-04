# Informatique, logique, conception, méthode et finance · données et corrigés

Périmètre du relevé : exercices et corrigés principaux de 24 leçons d’informatique, 19 de logique, quatre de conception numérique, 12 de méthodologie et une ouverture de finance, plus les deux épreuves d’informatique et des TD chiffrés représentatifs. Les cas d’atelier, invariants et questions de raisonnement n’ont pas tous une réponse numérique unique. On conserve les identifiants, notes et anciens résultats.

| Domaine | Données rajoutées ou correction |
|---|---|
| Informatique | Valeurs initiales de la moyenne Python ; convention de seuil ; domaine inclusif et unités CSV ; distinction vide/zéro ; politique de file pleine ; départ et ordre des voisins du graphe ; différence entre COUNT(*) et comptage des mesures non nulles ; format et contrôle d’une trame ; statut initial et règles de replay. Ces règles figurent maintenant dans les énoncés concernés, pas seulement dans les explications du cours. |
| Logique | Domaine et couples qui rendent R vrai dans l’exercice des quantificateurs ; définition de l’ensemble restreint de Russell ; clauses restantes au séminaire de satisfaisabilité ; rôle des trois compteurs et transitions de l’invariant. |
| Conception numérique | Repère et demande précise en cotation, centres mesurés depuis les bords adjacents, unités de plan, et plage admissible explicitée dans les deux exercices de réception. |
| Méthodologie | Jeux de données A et B, unité, règle NA et effectifs dans les exercices de reproductibilité et de comparaison ; documents fictifs A/B/C et observations de relecture dans les tâches textuelles ; distinction entre la somme et le dénominateur quand un manquant est remplacé par zéro. |
| Finance (A3) | Taux explicite par an, versement à la fin de la deuxième année et actualisation composée. C’est un modèle pédagogique, pas une recommandation de placement. |

### Vérifications chiffrées et logiques

- En informatique, 180 mm = 0,180 m, donc répond au seuil inclusif de 0,20 m. À 240 mm, les âges de 100 et 101 ms sont de part et d’autre de la condition « au plus 100 ». La trame d’exemple passe le contrôle 1+1+2=4 et code 258 mm ; remplacer 4 par 5 la rend invalide. Le cas CSV donne 0,50 m, 0 m et deux rejets numérotés.
- Moyenne des trois mesures originales Python : 0,9/3=0,30 m ; après remplacement : 0,6/3=0,20 m. Pour les trois codes 100,103,110, (313+1) divisé en entier par 3 vaut 104. Pour 64 codes pouvant atteindre 65 535, le total maximal vaut 4 194 240. Les calculs de moyenne décrivent le modèle, pas les performances d’un appareil.
- En conception, positions (10,15) puis (10,17) mm ; patte/logement 0,11 à 0,33 mm sans marge, 0,07 à 0,37 mm avec deux marges de 0,02 mm ; réception 0,28±0,03 mm, soit [0,25 ; 0,31] mm. Cette plage n’est pas incluse dans [0,10 ; 0,25] mm ; le contact à 0,25 mm empêche aussi d’affirmer que tout l’intervalle est hors spécification.
- En méthode, 26/2=13 et 26/3≈8,67 mm ; variation −4,33 mm. À 20 mm de référence, erreurs absolues moyennes A=(2+1+0)/3=1 mm, B=(3+0+3)/3=2 mm, mais les moyennes sont 19 et 20 mm. La différence de critère change le choix.
- En logique, R(A,A) et R(B,B) seuls vrais donnent un témoin par personne, mais aucun témoin commun ; pour 9 bus en retard sur 12, 9/12=75 % de l’échantillon, pas une propriété de toutes les heures.
- En finance, 121/(1,10)²=100 unités et 121/1²=121 unités.

Les tests vérifient des cas précis. Les variantes adaptatives, exercices générés par un tuteur, toutes les combinaisons de simulateur et les supports provenant de tiers ne sont pas couverts par ce seul contrôle.
