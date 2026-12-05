/* Généré par scripts/compile-vector-dossier.cjs. Modifier la source JSON. */
const mathMouvementDossier = {
  "schemaVersion": 1,
  "id": "math:vecteurs-trigonometrie-vitesse",
  "revision": 2,
  "status": "redigee",
  "title": "Vecteurs, trigonométrie et vitesse instantanée : décrire un mouvement",
  "year": 1,
  "durationMinutes": 150,
  "objectives": [
    "Calculer les composantes d’un vecteur à partir de sa norme et de son angle, puis retrouver sa norme et sa direction.",
    "Additionner des vecteurs composante par composante et calculer une vitesse moyenne vectorielle.",
    "Distinguer vitesse moyenne vectorielle, vitesse instantanée et vitesse scalaire.",
    "Calculer une vitesse instantanée comme limite de vitesses moyennes, en dimension 1 puis dans le plan."
  ],
  "prerequisites": {
    "notes": "Triangle rectangle et théorème de Pythagore, repère cartésien, calcul algébrique sur des polynômes du second degré. Aucune notion de dérivée n’est supposée : elle est construite dans la leçon."
  },
  "overview": "Un drone suit un segment de 120 m incliné de 30° au-dessus de l’horizontale vers la droite. Il le parcourt en 8 s. Avant de calculer : a-t-il gagné moins, autant ou plus de 60 m d’altitude ? Les mêmes 8 s permettent-elles de connaître sa vitesse exactement au départ ? On va relier un dessin, des coordonnées et une mesure qui dépend du temps.",
  "sections": [
    {
      "id": "vecteur-longueur-direction",
      "title": "Un vecteur : une longueur et une direction",
      "body": "Un déplacement de 5 m ne dit pas où l’on va. On le décrit par un vecteur, qui, s’il est non nul, indique une longueur, une direction et un sens. Dans un repère orthonormé (axes perpendiculaires et même unité sur les deux axes), le vecteur qui mène du point A(xA ; yA) au point B(xB ; yB) a pour composantes (xB − xA ; yB − yA). Sa norme est ‖AB‖ = √(Δx² + Δy²), d’après le théorème de Pythagore.\n\nPour additionner deux vecteurs, on additionne leurs composantes : (a ; b) + (c ; d) = (a + c ; b + d). Exemple : 3 m vers l’est puis 4 m vers le nord donnent le déplacement (3 ; 4), de norme √(9 + 16) = 5 m. Les normes ne s’additionnent pas : 3 + 4 = 7 mesure le chemin parcouru, pas la distance entre le départ et l’arrivée. [@s1]"
    },
    {
      "id": "trigonometrie-composantes",
      "title": "Trigonométrie : de la norme et de l’angle aux composantes",
      "body": "On mesure θ depuis l’axe x positif, dans le sens inverse des aiguilles d’une montre. Pour voir pourquoi vₓ = r cos θ et vᵧ = r sin θ, dessine le triangle de projection : la longueur r est l’hypoténuse, la projection horizontale est le côté adjacent et la verticale est le côté opposé. Sur tout le cercle, les signes des composantes suivent ceux de cos θ et sin θ.\n\nPour retrouver l’angle, calcule d’abord r = √(vₓ² + vᵧ²). Si vₓ ≠ 0, tan θ = vᵧ/vₓ ; vérifie les signes pour retrouver le bon quadrant. Exemple : (−3 ; 4) pointe vers le haut et la gauche. Sa norme vaut 5, et l’angle depuis x positif vaut environ 126,9°, pas −53,1°. Si vₓ = 0, le vecteur pointe à 90° quand vᵧ > 0 et à 270° quand vᵧ < 0 ; le vecteur nul n’a pas d’angle.\n\nExemple : Δx = 120 cos 30° = 60√3 ≈ 103,9 m ; Δy = 120 sin 30° = 60 m. La norme retrouvée vaut √(10 800 + 3 600) = 120 m. Attention : une erreur degrés/radians peut changer l’angle sans changer la norme. Vérifie le mode « degrés » et retrouve une montée de 60 m, la moitié de 120 m. [@s1]"
    },
    {
      "id": "vitesse-moyenne",
      "title": "Vitesse moyenne : un déplacement divisé par une durée",
      "body": "Entre deux instants t₁ et t₂, la vitesse moyenne est le vecteur v̄ = Δr / Δt : le déplacement divisé par la durée. Le drone passe de (0 ; 0) à (103,9 ; 60) en 8 s. Sa vitesse moyenne est (13,0 ; 7,5) m/s, de norme 15 m/s et de direction 30°.\n\nIl ne faut pas la confondre avec la vitesse scalaire moyenne, égale à la distance parcourue divisée par la durée. Un coureur qui fait un tour complet de piste (400 m en 80 s) a une vitesse scalaire moyenne de 5 m/s, mais une vitesse moyenne vectorielle nulle : son déplacement entre le départ et l’arrivée est nul. [@s2]"
    },
    {
      "id": "vitesse-instantanee",
      "title": "Vitesse instantanée : la limite des vitesses moyennes",
      "body": "Une vitesse se calcule sur une durée. Comment parler de la vitesse « à l’instant t » ? On calcule des vitesses moyennes sur des intervalles de plus en plus courts et on observe leur comportement.\n\nPrenons x(t) = 2t² (x en mètres, t en secondes) et l’instant t = 3 s. Entre 3 s et 3 + h s, la vitesse moyenne vaut [2(3 + h)² − 2 × 3²] / h = (12h + 2h²) / h = 12 + 2h. Le tableau compare deux côtés du même instant : à h = −0,1 s (de 2,9 s à 3 s), on trouve 11,8 m/s ; à h = +0,1 s (de 3 s à 3,1 s), 12,2 m/s. C’est |h| qui diminue. Le tableau suggère 12 m/s ; l’expression 12 + 2h le démontre.\n\nOn définit donc la vitesse instantanée comme la limite, si elle existe, quand h tend vers 0 sans être nul, de [x(t₀ + h) − x(t₀)] / h. Graphiquement, c’est la pente de la tangente à la courbe de x(t) en t₀.\n\nRemarquez l’ordre des opérations : on simplifie pour h ≠ 0, puis on calcule la limite ; on ne substitue pas 0 dans le quotient initial, car pour h = 0 le quotient s’écrirait 0 / 0, ce qui n’a pas de sens. Le même calcul en un instant t quelconque donne [2(t + h)² − 2t²] / h = 4t + 2h, donc v(t) = 4t, et l’on retrouve v(3) = 12 m/s. La vitesse instantanée est la dérivée de la position. [@s3]"
    },
    {
      "id": "mouvement-plan",
      "title": "Assembler : un mouvement dans le plan",
      "body": "Dans un plan, la position est un vecteur r(t) = (x(t) ; y(t)). La vitesse instantanée est le vecteur v(t) = (x′(t) ; y′(t)), obtenu en appliquant la définition à chaque composante. Quand la vitesse est non nulle, elle indique la direction tangente à la trajectoire ; sa norme est la vitesse scalaire instantanée.\n\n**Exemple.** r(t) = (3t ; 4t − t²). Pour y : [4(t + h) − (t + h)² − 4t + t²] / h = 4 − 2t − h, donc y′(t) = 4 − 2t et v(t) = (3 ; 4 − 2t). À t = 1 s, v = (3 ; 2) : norme √13 ≈ 3,6 m/s, angle d’environ 33,7° au-dessus de l’axe x. À t = 2 s, v = (3 ; 0) m/s : la composante verticale s’annule, la vitesse est horizontale, et c’est le sommet de la trajectoire, où y atteint 4 m. [@s2, @s3]"
    },
    {
      "id": "erreurs-frequentes",
      "title": "Cinq erreurs fréquentes",
      "body": "- **Additionner des normes** au lieu des composantes : 3 m + 4 m ne font 7 m que pour des déplacements alignés et de même sens.\n- **Permuter cos et sin** : avec un angle mesuré depuis l’axe x, la composante horizontale utilise le cosinus et la verticale le sinus.\n- **Laisser la calculatrice dans le mauvais mode** : 60 degrés et 60 radians ne donnent pas le même résultat.\n- **Annuler h trop tôt** : remplacer h par 0 dans le quotient donne 0 / 0. Il faut d’abord simplifier.\n- **Confondre vitesse moyenne vectorielle et vitesse scalaire moyenne** : la première dépend seulement du départ et de l’arrivée, la seconde de tout le chemin."
    },
    {
      "id": "synthese",
      "title": "Synthèse",
      "body": "Un vecteur se décrit par ses composantes ; la trigonométrie relie composantes, norme et angle (vx = r cos θ, vy = r sin θ). La vitesse moyenne est un déplacement divisé par une durée. La vitesse instantanée est la limite de ces vitesses moyennes quand l’intervalle tend vers 0 : une dérivée, qui donne dans le plan un vecteur qui, s’il n’est pas nul, donne la direction tangente à la trajectoire. La compétence centrale est de passer d’une représentation à l’autre et de vérifier un résultat en contrôlant la norme, mais aussi le sens et l’angle."
    }
  ],
  "visuals": [
    {
      "id": "v01",
      "type": "table",
      "title": "Valeurs remarquables du cosinus et du sinus",
      "columns": [
        "Angle",
        "cos",
        "sin"
      ],
      "rows": [
        [
          "0°",
          "1",
          "0"
        ],
        [
          "30°",
          "√3/2 ≈ 0,866",
          "1/2"
        ],
        [
          "45°",
          "√2/2 ≈ 0,707",
          "√2/2 ≈ 0,707"
        ],
        [
          "60°",
          "1/2",
          "√3/2 ≈ 0,866"
        ],
        [
          "90°",
          "0",
          "1"
        ]
      ]
    },
    {
      "id": "v02",
      "type": "table",
      "title": "Vitesses moyennes de x(t) = 2t² entre t = 3 s et t = 3 s + h",
      "columns": [
        "h (s)",
        "x(3 + h) − x(3) (m)",
        "Vitesse moyenne (m/s)"
      ],
      "rows": [
        [
          "−0,1",
          "−1,18",
          "11,8"
        ],
        [
          "1",
          "14",
          "14"
        ],
        [
          "0,1",
          "1,22",
          "12,2"
        ],
        [
          "0,01",
          "0,1202",
          "12,02"
        ],
        [
          "0,001",
          "0,012002",
          "12,002"
        ]
      ]
    }
  ],
  "activities": [
    {
      "id": "a01",
      "kind": "exercice",
      "estimatedMinutes": 25,
      "prompt": "Un drone effectue un premier déplacement u de norme 100 m, tel que cos θ = 0,8 et sin θ = 0,6 (θ mesuré depuis l’axe x), puis un second déplacement w = (−20 ; 20) m.\n1. Donnez les composantes de u.\n2. Donnez le déplacement total et sa norme.\n3. Le trajet dure 20 s : calculez la vitesse moyenne vectorielle et sa norme.\n4. Calculez la vitesse scalaire moyenne en supposant deux segments rectilignes. Pourquoi diffère-t-elle de la norme trouvée à la question 3 ?",
      "correction": "1. u = (100 × 0,8 ; 100 × 0,6) = (80 ; 60) m.\n2. Déplacement total : (80 − 20 ; 60 + 20) = (60 ; 80) m, de norme √(3 600 + 6 400) = √10 000 = 100 m.\n3. v̄ = (60 / 20 ; 80 / 20) = (3 ; 4) m/s, de norme √(9 + 16) = 5 m/s.\n4. Distance parcourue : 100 + ‖w‖ = 100 + 20√2 ≈ 128,3 m, d’où une vitesse scalaire moyenne d’environ 128,3 / 20 ≈ 6,4 m/s. Les deux valeurs diffèrent car la vitesse moyenne vectorielle ne dépend que du départ et de l’arrivée (ligne droite de 100 m), alors que la vitesse scalaire moyenne dépend du chemin suivi (128,3 m). Elles ne coïncident que pour un trajet rectiligne sans demi-tour."
    },
    {
      "id": "a02",
      "kind": "exercice",
      "estimatedMinutes": 25,
      "prompt": "La position d’un chariot sur un rail est x(t) = t² − 4t (en mètres, t en secondes, pour t ≥ 0).\n1. Calculez la vitesse moyenne entre t = 1 s et t = 1 s + h pour h = 1, 0,1 puis 0,01.\n2. Donnez l’expression de cette vitesse moyenne en fonction de h, puis la vitesse instantanée à t = 1 s.\n3. Déterminez v(t) pour t > 0.\n4. À quel instant la vitesse instantanée est-elle nulle ? Décrivez le mouvement avant et après cet instant.",
      "correction": "1. x(1) = −3 m. Pour h = 1 : x(2) = −4, donc v̄ = (−4 + 3) / 1 = −1 m/s. Pour h = 0,1 : x(1,1) = 1,21 − 4,4 = −3,19, donc v̄ = −0,19 / 0,1 = −1,9 m/s. Pour h = 0,01 : v̄ = −1,99 m/s.\n2. [(1 + h)² − 4(1 + h) − (1 − 4)] / h = (2h + h² − 4h) / h = −2 + h. Quand h tend vers 0, on obtient v(1) = −2 m/s.\n3. Pour un t quelconque : [(t + h)² − 4(t + h) − t² + 4t] / h = 2t − 4 + h, donc v(t) = 2t − 4.\n4. v(t) = 0 pour t = 2 s, avec x(2) = −4 m. Avant 2 s, v < 0 : le chariot recule vers les x négatifs. À 2 s, il s’arrête un instant à sa position minimale sur l’axe x, puis v > 0 : il repart vers les x positifs."
    },
    {
      "id": "a03",
      "kind": "exercice",
      "estimatedMinutes": 15,
      "prompt": "Transfert à J+7. Un robot se déplace dans un entrepôt : de A(0 ; 0) à B(−3 ; 4), puis il revient à A. Les coordonnées sont en mètres ; chaque trajet dure 5 s et suit une ligne droite. 1. Trouve la norme et la direction du déplacement aller. 2. Compare la norme de la vitesse moyenne vectorielle et la vitesse scalaire moyenne sur l’aller-retour. 3. Ces seules données suffisent-elles à connaître sa vitesse instantanée à mi-chemin de l’aller ?",
      "correction": "1. Le déplacement (−3 ; 4) a une norme de 5 m et un angle d’environ 126,9° depuis l’axe x positif. 2. L’aller-retour s’achève en A : la vitesse moyenne vectorielle vaut (0 ; 0) m/s. Le robot parcourt 10 m en 10 s : vitesse scalaire moyenne 1 m/s. 3. Non. Un trajet rectiligne fixe la direction du déplacement mais n’impose pas une vitesse constante. Pour connaître la vitesse instantanée, il faut la loi de position ou des mesures proches de l’instant demandé."
    }
  ],
  "seminar": {
    "prompt": "400 à 600 mots. On mesure le temps t en secondes et les coordonnées en mètres. 1. Avec x(t) = 2t² pour t ≥ 0, explique pourquoi on ne divise pas par une durée nulle. Calcule d’abord les vitesses moyennes de part et d’autre de t = 3 s pour h = −0,1 s et +0,1 s, puis déduis la vitesse instantanée. 2. Pour r(t) = (3t ; 4t − t²) avec t ≥ 0, explique la direction du mouvement à t = 2 s et donne la vitesse scalaire à cet instant. 3. Un cycliste fait une boucle de 400 m en 80 s : compare la vitesse moyenne vectorielle et la vitesse scalaire moyenne. Argumente à partir des définitions.",
    "minWords": 400,
    "maxWords": 600,
    "totalPoints": 20,
    "rubric": [
      {
        "criterion": "définitions",
        "points": 6
      },
      {
        "criterion": "usage de l’exemple chiffré",
        "points": 5
      },
      {
        "criterion": "distinction vectoriel / scalaire",
        "points": 4
      },
      {
        "criterion": "qualité de l’argumentation",
        "points": 5
      }
    ],
    "correction": "Attendus. Définitions : la vitesse moyenne est un déplacement divisé par une durée ; pour une durée nulle, le quotient devient 0 / 0, sans valeur. Limite : on étudie [x(t₀ + h) − x(t₀)] / h pour h non nul de plus en plus petit. Exemple : pour x(t) = 2t² en t₀ = 3, le quotient vaut 12 + 2h, valeurs 14 ; 12,2 ; 12,02…, qui tendent vers 12 m/s ; la simplification par h précède le passage à h = 0. Interprétation : pente de la tangente à x(t). Plan : on applique la définition à chaque composante, v(t) = (x′(t) ; y′(t)), et, si le vecteur obtenu est non nul, les directions des cordes s’approchent de sa direction, celle de la tangente. Distinction : la norme de v(t) est la vitesse scalaire instantanée ; la vitesse moyenne vectorielle sur un aller-retour est nulle alors que la vitesse scalaire moyenne ne l’est pas. Pour le cas plan, v(2) = (3 ; 0) m/s : mouvement horizontal vers x positif, vitesse scalaire 3 m/s. Sur la boucle, le déplacement est nul mais la distance vaut 400 m : vitesse moyenne vectorielle nulle et vitesse scalaire moyenne 5 m/s."
  },
  "quiz": [
    {
      "id": "q01",
      "prompt": "Un vecteur de norme 10 fait un angle de 60° avec l’axe x. Quelle est sa composante verticale ?",
      "options": [
        "5, car 10 × cos 60° = 5",
        "5√3 ≈ 8,7, car 10 × sin 60° = 5√3",
        "10, car la norme ne change pas",
        "√3/2 ≈ 0,87, car on lit sin 60° sans multiplier"
      ],
      "answer": 1,
      "explanation": "La composante verticale vaut r sin θ = 10 × √3/2 = 5√3 ≈ 8,7. La valeur 5 est la composante horizontale (r cos θ), 10 est la norme du vecteur, et 0,87 oublie de multiplier par la norme.",
      "notions": [
        "Composantes d’un vecteur",
        "Sinus et cosinus"
      ],
      "difficulty": "application",
      "remediation": "Relire « Trigonométrie : de la norme et de l’angle aux composantes »."
    },
    {
      "id": "q02",
      "prompt": "Un marcheur fait 3 m vers l’est puis 4 m vers le nord. Quelle est la norme de son déplacement total ?",
      "options": [
        "7 m, car on additionne les deux distances parcourues",
        "1 m, car on retranche la plus petite distance à l’autre",
        "12 m, car on multiplie les deux distances entre elles",
        "5 m, car √(3² + 4²) = 5"
      ],
      "answer": 3,
      "explanation": "On additionne les vecteurs par composantes : (3 ; 0) + (0 ; 4) = (3 ; 4), de norme √(9 + 16) = 5 m. Les 7 m sont la distance parcourue, pas le déplacement. Soustraire ou multiplier les longueurs n’a pas de sens géométrique ici.",
      "notions": [
        "Addition de vecteurs",
        "Norme"
      ],
      "difficulty": "understanding",
      "remediation": "Relire « Un vecteur : une longueur et une direction »."
    },
    {
      "id": "q03",
      "prompt": "Pour x(t) = 2t², la vitesse moyenne entre 3 s et 3 + h s vaut 12 + 2h (m/s). Que vaut la vitesse instantanée à t = 3 s ?",
      "options": [
        "12 m/s, valeur dont 12 + 2h se rapproche quand h → 0",
        "14 m/s, valeur obtenue avec l’intervalle h = 1 seconde",
        "0 m/s, car pour h = 0 l’intervalle de temps est nul",
        "Elle n’existe pas, car on ne peut pas diviser par zéro"
      ],
      "answer": 0,
      "explanation": "La vitesse instantanée est la limite des vitesses moyennes quand h tend vers 0 : 12 + 2h tend vers 12. Les 14 m/s ne sont que la vitesse moyenne pour h = 1. Annuler h trop tôt ne donne pas 0 m/s : après simplification par h, l’expression est bien définie et vaut 12 pour h = 0.",
      "notions": [
        "Vitesse instantanée",
        "Limite"
      ],
      "difficulty": "understanding",
      "remediation": "Relire « Vitesse instantanée : la limite des vitesses moyennes »."
    },
    {
      "id": "q04",
      "prompt": "Un coureur fait un tour complet de piste de 400 m en 80 s. Quelle est sa vitesse moyenne vectorielle sur ce tour ?",
      "options": [
        "5 m/s, car on divise la distance par la durée",
        "Dirigée vers l’avant, de norme 2,5 m/s",
        "Nulle, car le déplacement entre départ et arrivée est nul",
        "Impossible à calculer sans connaître le rayon de la piste"
      ],
      "answer": 2,
      "explanation": "La vitesse moyenne vectorielle est Δr / Δt. Le coureur revient à son point de départ, donc Δr = 0 et la vitesse moyenne est nulle. Les 5 m/s (400 / 80) sont sa vitesse scalaire moyenne. Le rayon de la piste n’intervient pas.",
      "notions": [
        "Vitesse moyenne vectorielle",
        "Vitesse scalaire"
      ],
      "difficulty": "understanding",
      "remediation": "Relire « Vitesse moyenne : un déplacement divisé par une durée »."
    },
    {
      "id": "q05",
      "prompt": "La position d’un point est r(t) = (3t ; 4t − t²). Quelle est sa vitesse instantanée à t = 2 s ?",
      "options": [
        "(3 ; 2) m/s, de norme √13 m/s",
        "(6 ; 4) m/s, obtenue en remplaçant t par 2 dans r(t)",
        "(3 ; 4) m/s, la composante verticale reste inchangée",
        "(3 ; 0) m/s, vitesse horizontale au sommet"
      ],
      "answer": 3,
      "explanation": "On a v(t) = (3 ; 4 − 2t), donc v(2) = (3 ; 0). Le vecteur (3 ; 2) correspond à t = 1 s. Le vecteur (6 ; 4) est la position à t = 2 s, pas la vitesse. Garder 4 pour la composante verticale oublie la dérivée de t².",
      "notions": [
        "Vitesse instantanée dans le plan",
        "Tangente à la trajectoire"
      ],
      "difficulty": "application",
      "remediation": "Relire « Assembler : un mouvement dans le plan »."
    },
    {
      "id": "q06",
      "prompt": "Un objet a pour position x(t) = t² − 4t. Il est en x = 0 à t = 0 et à t = 4 s. Que dire des vitesses entre 0 et 4 s ?",
      "options": [
        "Moyenne nulle, donc la vitesse instantanée est nulle à chaque instant",
        "Moyenne nulle ; instantanée nulle seulement à t = 2 s",
        "Moyenne non nulle, car l’objet bouge pendant toute la durée",
        "Moyenne nulle ; vitesse instantanée toujours positive pendant 4 s"
      ],
      "answer": 1,
      "explanation": "Δx = x(4) − x(0) = 0, donc la vitesse moyenne est nulle. Mais v(t) = 2t − 4 s’annule seulement à t = 2 s : elle est négative avant et positive après. Une vitesse moyenne nulle ne signifie pas qu’il n’y a pas eu de mouvement.",
      "notions": [
        "Vitesse moyenne et instantanée",
        "Signe de la vitesse"
      ],
      "difficulty": "analysis",
      "remediation": "Refaire l’exercice 2."
    }
  ],
  "review": [
    {
      "id": "r01",
      "kind": "recall",
      "prompt": "Comment passe-t-on de la norme r et de l’angle θ aux composantes d’un vecteur, et inversement ?",
      "answer": "vx = r cos θ et vy = r sin θ, avec θ mesuré depuis l’axe x. Inversement, r = √(vx² + vy²), et l’angle se déduit de tan θ = vy / vx en tenant compte des signes pour choisir le quadrant. Si vₓ = 0, le signe de vᵧ donne haut ou bas ; si les deux composantes sont nulles, il n’y a pas d’angle.",
      "notions": [
        "Composantes d’un vecteur"
      ],
      "difficulty": "recall"
    },
    {
      "id": "r02",
      "kind": "recall",
      "prompt": "Pourquoi ne peut-on pas additionner les normes de deux vecteurs pour obtenir celle de leur somme ?",
      "answer": "Parce que la norme dépend aussi de la direction : on additionne les composantes, puis on calcule la norme. Par exemple, 3 m vers l’est et 4 m vers le nord donnent 5 m, pas 7 m. Les normes ne s’additionnent que pour deux vecteurs de même direction et de même sens.",
      "notions": [
        "Addition de vecteurs"
      ],
      "difficulty": "understanding"
    },
    {
      "id": "r03",
      "kind": "recall",
      "prompt": "Quelle différence y a-t-il entre la vitesse moyenne vectorielle et la vitesse scalaire moyenne ?",
      "answer": "La vitesse moyenne vectorielle est le déplacement divisé par la durée : elle ne dépend que du départ et de l’arrivée. La vitesse scalaire moyenne est la distance parcourue divisée par la durée : elle dépend du chemin. Sur un tour complet de piste, la première est nulle et la seconde ne l’est pas.",
      "notions": [
        "Vitesse moyenne vectorielle",
        "Vitesse scalaire"
      ],
      "difficulty": "understanding"
    },
    {
      "id": "r04",
      "kind": "recall",
      "prompt": "Définissez la vitesse instantanée à partir des vitesses moyennes.",
      "answer": "v(t₀) est la limite, quand h tend vers 0, de [x(t₀ + h) − x(t₀)] / h. Graphiquement, c’est la pente de la tangente à la courbe de x(t) en t₀. C’est la dérivée de la position.",
      "notions": [
        "Vitesse instantanée",
        "Limite"
      ],
      "difficulty": "recall"
    },
    {
      "id": "r05",
      "kind": "recall",
      "prompt": "Pourquoi simplifie-t-on par h avant de faire tendre h vers 0 ?",
      "answer": "Pour h = 0, le quotient s’écrit 0 / 0, qui n’a pas de sens. Après simplification, l’expression (par exemple 12 + 2h) est définie en h = 0 et sa valeur est la limite cherchée.",
      "notions": [
        "Limite",
        "Vitesse instantanée"
      ],
      "difficulty": "analysis"
    },
    {
      "id": "r06",
      "kind": "recall",
      "prompt": "Dans un mouvement plan, que dire de la direction de la vitesse instantanée ?",
      "answer": "Si le vecteur vitesse est non nul, il donne la direction tangente à la trajectoire. Ses composantes sont (x′(t) ; y′(t)) et sa norme est la vitesse scalaire instantanée. Le vecteur nul n’indique aucune direction.",
      "notions": [
        "Vitesse instantanée dans le plan"
      ],
      "difficulty": "understanding"
    }
  ],
  "reviewSchedule": "J+2 : dessiner les projections d’un vecteur et définir la vitesse instantanée de mémoire. J+7 : faire le transfert « robot en entrepôt » sans notes. J+30 : pour x(t) = 3t² − 2t, t ≥ 0 en secondes et x en mètres, retrouver la vitesse à t = 2 s par la limite du quotient et interpréter son signe.",
  "glossary": [
    {
      "term": "Vecteur",
      "definition": "Objet mathématique décrit par ses composantes ; s’il est non nul, il possède une norme, une direction et un sens."
    },
    {
      "term": "Norme",
      "definition": "Longueur d’un vecteur : √(vx² + vy²) pour un vecteur du plan."
    },
    {
      "term": "Composantes",
      "definition": "Nombres (vx ; vy) qui décrivent un vecteur dans un repère ; vx = r cos θ et vy = r sin θ."
    },
    {
      "term": "Vitesse moyenne vectorielle",
      "definition": "Déplacement divisé par la durée : v̄ = Δr / Δt."
    },
    {
      "term": "Vitesse scalaire moyenne",
      "definition": "Distance parcourue divisée par la durée."
    },
    {
      "term": "Vitesse instantanée",
      "definition": "Limite des vitesses moyennes quand l’intervalle de temps tend vers 0 ; dérivée de la position."
    },
    {
      "term": "Tangente",
      "definition": "Droite dont la direction traduit l’orientation locale de la courbe au voisinage d’un point régulier ; elle peut traverser la courbe."
    }
  ],
  "sources": [
    {
      "id": "s1",
      "author": "Moebs, Ling et Sanny (OpenStax)",
      "title": "University Physics Volume 1 · 2.2 Coordinate Systems and Components of a Vector",
      "year": "2016",
      "url": "https://openstax.org/books/university-physics-volume-1/pages/2-2-coordinate-systems-and-components-of-a-vector",
      "role": "Composantes, norme et angle d’un vecteur dans le plan",
      "language": "anglais",
      "access": "ouvert",
      "license": "CC BY (mention affichée sur le chapitre 2)",
      "accessed": "2026-12-05"
    },
    {
      "id": "s2",
      "author": "Moebs, Ling et Sanny (OpenStax)",
      "title": "University Physics Volume 1 · 4.1 Displacement and Velocity Vectors",
      "year": "2016",
      "url": "https://openstax.org/books/university-physics-volume-1/pages/4-1-displacement-and-velocity-vectors",
      "role": "Déplacement et vitesse moyenne comme vecteurs ; vitesse instantanée en deux dimensions",
      "language": "anglais",
      "access": "ouvert",
      "license": "CC BY (mention affichée sur le chapitre 4)",
      "accessed": "2026-12-05"
    },
    {
      "id": "s3",
      "author": "Moebs, Ling et Sanny (OpenStax)",
      "title": "University Physics Volume 1 · 3.2 Instantaneous Velocity and Speed",
      "year": "2016",
      "url": "https://openstax.org/books/university-physics-volume-1/pages/3-2-instantaneous-velocity-and-speed",
      "role": "Vitesse instantanée comme limite des vitesses moyennes ; dérivée ; vitesse scalaire",
      "language": "anglais",
      "access": "ouvert",
      "license": "CC BY-NC-SA (mention affichée sur le chapitre 3)",
      "accessed": "2026-12-05"
    }
  ]
};
