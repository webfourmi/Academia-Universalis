# Mathématiques · audit des énoncés et des corrigés

Périmètre : 36 leçons du tronc commun (six cycles), 5 exercices du Cabinet/Atelier, 7 questions de diagnostic et 7 examens écrits (six cycles et épreuve annuelle), ainsi que 10 leçons de mathématiques appliquées A1 et les 5 questions d’évaluation ingénieur explicitement associées à cette matière. Les enquêtes des 46 leçons ont été lues, notamment leurs expériences, transferts et rappels ; les cartes documentaires ne constituent pas une seconde banque d’examens. Les questions libres de recherche ne doivent pas fournir le résultat à trouver ni supposer qu’il existe une réponse unique. Pas de nouvelle validation par des copies ni par un enseignant indépendant.

## Défauts corrigés

| Ensemble | Exemples de correction |
|---|---|
| Mathématiques, fondements | Aucune référence implicite aux couples d’une page précédente pour la bijection ; rang de récurrence entier ; pavage initial de deux cases et sens du mouvement angulaire explicités. |
| Mathématiques, cycles II à VI | Le dé donne l’ensemble de ses six issues ; le tirage uniforme et l’absence de signaux comptés deux fois rendent Bayes calculable. Les données des graphes, de la croissance des effectifs et du périmètre restent identiques lorsque le transfert est lu seul. Unités et paramètres explicités pour vitesse et refroidissement ; distinction entre différence signée et valeur absolue. |
| Épreuve intégrée | L’ancien énoncé annonçait deux capteurs en ne donnant qu’un tableau de comptage. Le nouveau décrit un capteur, une pièce uniforme, un signal au plus par pièce, puis demande une preuve sur les entiers n≥1 et un contrôle indépendant du modèle. La formule est homogène, y compris dans l’exposant. |
| Enquêtes de géométrie et d’analyse | La direction seule ne définissait pas la paroi à rejoindre : la droite passe désormais par l’origine et les coordonnées sont en mètres, en repère orthonormé. La différence de deux masses est explicitement signée. Le débit polynomial utilise un temps sans dimension dans le carré. |
| Maths appliquées · repères et statistiques | Angle, sens, référentiel, point observé pendant une rotation sur place, modèle du segment de vitesse et nature de l’écart-type sont spécifiés. La norme de la vitesse moyenne n’est plus confondue avec la moyenne des normes sur un parcours quelconque. |
| Maths appliquées · étalonnage et EDO | Les exercices et TD répètent leur droite d’étalonnage, le sens du résidu et, lorsque nécessaire, le modèle différentiel complet, le pas et l’état initial. La question sur le critère d’arrêt donne le point fixe. Les évaluations ingénieur dissocient modèle et mesures, et demandent les erreurs signées que le corrigé calcule. |

## Contrôles indépendants des résultats

- Examens I–III : substitutions dans la somme au rang suivant, dans le quotient à x=4 et dans la matrice sur les vecteurs propres ; pour la projection, (2,1)−(1,5;1,5)=(0,5;−0,5), orthogonal à (1,1).
- Examen IV : en secondes/mètres, x(0)=5, x(1)=4 et x(3)=8 ; distance 1+4=5 m. Le terme négligé pour t=1,1 s vaut 0,01 m.
- Examen V : 20/25=80 %, 20/(20+19)≈51,28 %, et 8/√16=2. Examen VI : 200×1,05⁴=243,10125 ; deux divisions pour √5 donnent [2;2,25] et ±0,125 pour le milieu.
- Annuel : optimisation et limites ne sont pas confondues avec ajustement physique. t=2 ln(2)≈1,38629 s ; [1,25;1,5] encadre, milieu 1,375 avec erreur ≤0,125 s ; 32/(32+48)=40 %. La récurrence utilise (n+1)²−n²=2n+1.
- Droite et mesure : origine et direction imposées, projeté (2,1) et résidu observation moins projeté (−1,2), orthogonal car −2+2=0 ; le déplacement demandé est de signe opposé. En étalonnage 1,02×200+3=207 mm, donc résidu −2 mm ; le contrôle à 80 mm de l’autre modèle prédit 88 mm, résidu +3 mm au-delà de 2 mm. Les coefficients arrondis Norris donnent à x=337,4 une lecture ajustée ≈337,85, résidu ≈+0,95.
- Intégration/rotation : −0,2 à +0,2 m/s avec interpolation affine sur une seconde donne 0 m de déplacement et 0,10 m de distance. Aux points (0 s,0 m/s), (0,5 s,0,25 m/s), (1 s,0,34 m/s), les trapèzes totalisent 0,210 m, devenu (0 ; 0,210) m après rotation.
- Dynamique/statistiques : à τ=0,4 s, les facteurs d’Euler 1−Δt/τ valent 0,75 et −1,25 ; le délai de décroissance à 10 % vaut 0,4 ln10≈0,921 s. Dans les 20 réussites binomiales indépendantes, 0,05^(1/20)≈0,861, et sur 5 essais de p=0,95, 1−p⁵≈0,226. Aucun de ces résultats ne prouve une fiabilité universelle.
- Vérification d’autres calculs : suites d’approche de 8 (n=8 : écart 1,20135 ; n=9 : 0,90102), projection de (5,1) sur (1,2) (facteur 7/5, résidu orthogonal), et arithmétique des modèles contrastés (128/1000 contre 31/1000 pour les deux restes d’approximation cubique ; croissance 120 contre 121 au rang 2).

Les tests de catalogue et de parcours complètent cette relecture mais ne prouvent pas la correction de tous les raisonnements ouverts ni les résultats expérimentaux : les données de scénario restent modélisées ou fictives.
