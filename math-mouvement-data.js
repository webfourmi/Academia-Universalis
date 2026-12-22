/* Généré par scripts/compile-vector-dossier.cjs. Modifier la source JSON. */
const mathMouvementDossier = {
  "schemaVersion": 1,
  "id": "math:vecteurs-trigonometrie-vitesse",
  "revision": 4,
  "status": "redigee",
  "title": "Vecteurs, trigonométrie et vitesse instantanée : décrire un mouvement",
  "year": 1,
  "durationMinutes": 150,
  "objectives": [
    "Calculer les composantes d’un vecteur à partir de sa norme et de son angle, puis retrouver sa norme et sa direction.",
    "Additionner des vecteurs composante par composante et calculer une vitesse moyenne vectorielle.",
    "Distinguer vitesse moyenne vectorielle, vitesse instantanée et vitesse scalaire.",
    "Calculer une vitesse instantanée comme limite de vitesses moyennes, en dimension 1 puis dans le plan.",
    "Projeter un déplacement sur une direction non nulle et justifier une distance minimale."
  ],
  "prerequisites": {
    "notes": "Savoir lire des coordonnées cartésiennes, utiliser le théorème de Pythagore et développer le carré d’une somme. Les angles des exemples sont en degrés. Le sinus, le cosinus et la dérivée sont construits dans le chapitre."
  },
  "overview": "Un drone suit un segment de 120 m incliné de 30° au-dessus de l’horizontale vers la droite. Il le parcourt en 8 s. Si tu devais indiquer sa hauteur à l’arrivée sur un plan, que ferais-tu des 120 m ? Si l’on te demandait ensuite la vitesse au départ, voudrais-tu des indications supplémentaires ? Ces deux questions conduisent du dessin aux coordonnées, puis du déplacement global au mouvement instantané.",
  "sections": [
    {
      "id": "vecteur-longueur-direction",
      "title": "Un vecteur : une longueur et une direction",
      "body": "Un compte rendu dit que le drone s’est déplacé de 120 m. Un autre précise que son altitude a augmenté. Ces renseignements ne répondent pas à la même question. Pour décrire le changement de position, on dessine une flèche du point de départ A au point d’arrivée B. Le vecteur déplacement associé permet de décrire cette translation. Une autre flèche, posée plus loin sur le dessin, peut représenter le même vecteur si elle donne le même déplacement.\n\nPrenons un repère orthonormé. Les axes y sont perpendiculaires et une même longueur représente un mètre sur les deux axes. À chaque point correspondent deux coordonnées. Pour isoler le déplacement horizontal, on retranche l’abscisse de départ xA à l’abscisse d’arrivée xB. On fait de même avec les ordonnées. Les différences Δx = xB − xA et Δy = yB − yA sont les composantes du vecteur. Un signe moins indique un déplacement contraire au sens positif de l’axe.\n\nEssaie avec A(2 ; 1) et B(5 ; 5), en mètres. De 2 à 5, on avance de 3 m horizontalement. De 1 à 5, on monte de 4 m. Le déplacement vaut (3 ; 4) m. Les côtés de 3 m et 4 m sont perpendiculaires, et le segment AB est leur hypoténuse. Sa longueur, appelée norme du vecteur, est √(3² + 4²) = 5 m. Si le mobile a d’abord avancé de 3 m puis monté de 4 m, les deux déplacements (3 ; 0) et (0 ; 4) s’additionnent composante par composante. La route fait alors 7 m pour le même déplacement total de norme 5 m. Le dessin du triangle explique pourquoi ces nombres diffèrent. [@s1]"
    },
    {
      "id": "trigonometrie-composantes",
      "title": "Trigonométrie : de la norme et de l’angle aux composantes",
      "body": "Comment retrouver les composantes si l’on connaît seulement la norme et la direction ? Reprenons la montée du drone. Dans la figure, le pied de la verticale qui passe par l’arrivée donne le point C sur l’axe horizontal. Le triangle ACB est rectangle en C. L’angle θ au départ est l’angle de la flèche avec l’axe horizontal positif. Dans un triangle rectangle, le cosinus d’un angle aigu est le rapport du côté adjacent à l’hypoténuse, et le sinus le rapport du côté opposé à l’hypoténuse. Les rapports restent les mêmes dans les triangles de même forme. Multiplier chaque rapport par la longueur de l’hypoténuse r redonne les longueurs des deux côtés.\n\nPour un angle quelconque, imagine maintenant la flèche sur un cercle centré au départ. Sur le cercle de rayon 1, l’abscisse et l’ordonnée de la pointe définissent cos θ et sin θ. Changer le rayon multiplie les deux coordonnées par r. On retrouve les mêmes formules et, cette fois, les composantes portent le signe du côté où tombe la projection. On compte les angles positifs dans le sens inverse des aiguilles d’une montre. [@s1]\n\nDans notre triangle, r = 120 m et θ = 30°. Pour l’horizontale, 120 cos 30° = 60√3 m, soit environ 103,9 m. Pour la verticale, 120 sin 30° = 60 m. Pour vérifier le calcul, élevons les deux valeurs exactes au carré. On obtient 10 800 + 3 600 = 14 400 m², d’où une norme de 120 m. Ce contrôle vérifie la longueur. La direction et le sens exigent de regarder aussi les signes et le mode de la calculatrice.\n\nInversement, pour le vecteur (−3 ; 4), la norme vaut 5. Le rapport 4/3 des longueurs du petit triangle donne un angle aigu de 53,1° depuis l’horizontale dirigée vers la gauche. Depuis l’axe x positif, l’angle est donc 180° − 53,1° = 126,9°. Une calculatrice à laquelle on donne seulement la tangente −4/3 renvoie couramment −53,1°, qui pointe dans le quadrant opposé. Sur l’axe vertical, la direction vaut 90° vers le haut et 270° vers le bas. Le vecteur nul a une norme nulle et ne fournit aucun sens.\n\n**Du drone à la piste la plus proche**\n\nLe drone est au point P=(4,3) sur un plan en mètres. Une piste rectiligne passe par A=(1,0) et suit la direction v=(2,1). Quel point H de cette droite minimise la distance à P ? La piste est oblique. Garder la première coordonnée et annuler la seconde reviendrait à projeter sur l’axe horizontal.\n\nDans un repère orthonormé, le produit scalaire de u et v est u·v = u₁v₁ + u₂v₂. En particulier, v·v est le carré de sa norme. Pourquoi chercher un produit nul ? En développant les carrés des coordonnées, on trouve ‖u−v‖² = ‖u‖² + ‖v‖² − 2u·v. Pour deux vecteurs non nuls, l’égalité de Pythagore et sa réciproque relient donc u·v=0 à la perpendicularité.\n\n**Construire le pied H** [@s5]\n\nCommence par le déplacement u=P−A=(3,3). Tout point de la droite s’écrit A+tv. On cherche H tel que le résidu P−H=u−tv soit orthogonal à v. Ainsi (u−tv)·v=0, donc u·v=t(v·v). Comme v est non nul, on peut diviser. Le coefficient vaut t=(u·v)/(v·v). Le vecteur projeté est tv et le point recherché est A+tv. Ce sont trois objets différents.\n\nIci u·v=3×2+3×1=9 et v·v=4+1=5. On trouve t=9/5, puis H=(23/5,9/5). Le résidu vaut (−3/5,6/5). Son produit avec v vaut −6/5+6/5=0. La distance est √45/5 m, soit environ 1,34 m.\n\n**Pourquoi est-ce le minimum ?**\n\nTout autre point Q de la piste s’écrit H+sv. Par orthogonalité, ‖P−Q‖² = ‖P−H‖² + s²‖v‖². Dès que s est non nul, le second terme est strictement positif. H est donc l’unique point le plus proche.\n\nSi la piste s’arrête en B=A+v, seuls les paramètres de 0 à 1 sont permis. Ici 9/5 dépasse 1. Le paramètre admissible le plus proche de 9/5 est 1. Le point le plus proche du segment est B=(3,1), à √5 m du drone. Dans un exercice de projection sur une droite passant par l’origine, prends simplement A=(0,0) et laisse t parcourir tous les réels."
    },
    {
      "id": "vitesse-moyenne",
      "title": "Vitesse moyenne : un déplacement divisé par une durée",
      "body": "Le drone a parcouru son segment dans un intervalle de 8 s. Divise chacune des composantes du déplacement par cette durée : 60√3/8 ≈ 13,0 m/s horizontalement et 60/8 = 7,5 m/s verticalement. Le quotient donne la vitesse moyenne vectorielle. Il résume le déplacement par seconde qu’aurait produit un mouvement uniforme dans la même direction. Sa norme vaut ici 120/8 = 15 m/s, car les deux composantes ont été divisées par le même nombre positif. Son angle reste 30°. [@s2]\n\nFais un détour par une piste d’athlétisme. Une personne parcourt 400 m en 80 s et revient au départ. Si l’on inscrit au tableau les deux positions, elles sont égales. Les deux composantes du déplacement valent donc zéro, et la vitesse moyenne vectorielle aussi. Si l’on tient compte des pas parcourus sur la piste, la distance est de 400 m et la vitesse scalaire moyenne vaut 400/80 = 5 m/s. Le mot scalaire signifie ici qu’on exprime une grandeur par un nombre et une unité. Le calcul à faire dépend de la question : comment l’arrivée se situe-t-elle par rapport au départ, ou quelle longueur le mobile a-t-il parcourue ?\n\nRevenons au drone. On connaît son trajet et son temps total, et donc sa vitesse moyenne. Une série de positions relevées au cours des 8 s permettrait de distinguer deux vols ayant la même moyenne : un vol uniforme et un vol qui commence lentement avant d’accélérer. Pour parler de la vitesse au départ, il faut préciser comment on exploite une position proche de cet instant."
    },
    {
      "id": "vitesse-instantanee",
      "title": "Vitesse instantanée : la limite des vitesses moyennes",
      "body": "Sur un rail, un chariot a pour position x(t) = 2t², avec t en secondes et x en mètres. Nous cherchons sa vitesse à l’instant 3 s. Entre 3 et 4 s, sa position passe de 18 à 32 m. La vitesse moyenne est 14 m/s. Entre 3 et 3,1 s, il ne gagne que 1,22 m, mais la durée est 0,1 s. La vitesse moyenne vaut alors 12,2 m/s. Une mesure rapprochée donne une autre valeur parce qu’elle décrit une portion différente du trajet.\n\nAppelons h l’écart à 3 s. Pour h négatif, le deuxième point de mesure se trouve dans le passé. En écrivant l’écart de position et celui de temps dans le même ordre, on obtient encore une vitesse moyenne signée. À h = −0,1 s, le numérateur vaut −1,18 m et le dénominateur −0,1 s, d’où 11,8 m/s. Il s’agit du même résultat que si on avait ordonné les deux relevés de 2,9 à 3 s. On compare donc les deux côtés de 3 s en réduisant la valeur absolue de h.\n\nPour comprendre ce que le tableau suggère, développons le carré. Puisque (3 + h)² = 9 + 6h + h², le numérateur 2(3 + h)² − 18 devient 12h + 2h². Pour h différent de zéro, le quotient est 12 + 2h. Lorsque h s’approche de zéro, le terme 2h s’approche de zéro. Les vitesses moyennes se rapprochent donc de 12 m/s. Ce nombre est la limite. Le quotient initial, lui, reste indéfini à h = 0. Simplifier pour h non nul puis calculer la limite sont deux étapes distinctes. [@s3]\n\nOn appelle dérivée de x en t₀ la limite, si elle existe, de ce quotient quand h tend vers zéro. Elle est la vitesse instantanée sur le rail. Dans le graphique de position en fonction du temps, le quotient est la pente de la droite qui joint deux points de la courbe, appelée sécante. La pente limite est celle de la tangente. Il s’agit ici du graphique temps-position : la tangente n’est pas le dessin du rail. En généralisant l’égalité à un t quelconque, on trouve [2(t + h)² − 2t²]/h = 4t + 2h, puis v(t) = 4t à l’intérieur de l’intervalle de mouvement. À une borne comme le départ, les mesures peuvent n’exister que d’un seul côté."
    },
    {
      "id": "mouvement-plan",
      "title": "Assembler : un mouvement dans le plan",
      "body": "Quand un mobile se déplace dans le plan, son vecteur position r(t) contient deux coordonnées x(t) et y(t). Pour passer à la vitesse instantanée on soustrait d’abord les deux positions, puis on divise chaque différence par h. Si les deux quotients ont une limite, leur couple donne la vitesse v(t) = (x′(t) ; y′(t)). Les primes signalent les dérivées. Quand ce vecteur est non nul, il donne la direction tangente et le sens du mouvement. Sa norme est la vitesse scalaire instantanée. [@s2, @s3]\n\nPrenons le modèle r(t) = (3t ; 4t − t²), avec t en secondes et des positions en mètres. Pour x, la variation est 3(t + h) − 3t = 3h : pour tout h non nul, le quotient vaut 3. Pour y, la variation vaut 4h − 2th − h² après développement de (t + h)². La division par h donne 4 − 2t − h. Quand h se rapproche de zéro, il reste 4 − 2t. Les deux calculs donnent donc v(t) = (3 ; 4 − 2t) m/s.\n\nÀ t = 1 s, v(1) = (3 ; 2) m/s. Par Pythagore, la norme vaut √13 m/s, soit environ 3,6 m/s. Le petit triangle des composantes donne tan θ = 2/3, soit un angle de 33,7° au-dessus de l’horizontale. Une seconde plus tard la composante y est nulle alors que la composante x reste égale à 3 m/s. Le point continue vers la droite. Comme la composante verticale passe de positive à négative, le point atteint un maximum d’altitude. On peut le vérifier avec y(t) = 4 − (t − 2)² : le carré est toujours positif ou nul, donc y atteint bien son maximum de 4 m à t = 2 s.\n\nLes deux tangentes rencontrées dans ce cours correspondent à des dessins différents. Dans le graphique temps-position, la pente indique la vitesse signée sur un axe. Sur le dessin de la trajectoire dans le plan, la tangente indique une direction géométrique et le vecteur vitesse ajoute le sens et la norme. Confondre les axes de ces deux figures revient à confondre une seconde écoulée avec une distance horizontale."
    },
    {
      "id": "erreurs-frequentes",
      "title": "Quand le modèle ou les mesures imposent une limite",
      "body": "Un niveau plus approfondi consiste à se demander si une vitesse existe à chaque instant. Supposons que x(t) = |t − 2| pour t ≥ 0, les valeurs de x étant en mètres et les temps en secondes. Les barres indiquent une valeur absolue : avant t = 2 s, x vaut 2 − t ; après, x vaut t − 2. À t = 2 s justement, x vaut zéro. Dans le quotient autour de cet instant, on divise donc |h| par h. Pour h < 0, le résultat est −1 m/s. Pour h > 0, il est +1 m/s. Les valeurs venant des deux côtés ne se rejoignent pas : ce modèle continu a un changement brutal de sens et aucune vitesse instantanée bilatérale à cet instant. Arriver à la même position depuis deux côtés ne suffit pas à obtenir la même pente.\n\nLe laboratoire de ce chapitre utilise une loi exacte, x(t) = 2t². Des positions relevées sur un appareil ont une précision limitée. Supposons que chacune de deux mesures ait une erreur d’au plus 0,01 m. Leur différence peut alors comporter une erreur de 0,02 m. Diviser cette erreur maximale par un pas de 0,1 s donne 0,2 m/s ; avec un pas de 0,01 s, la borne monte à 2 m/s. Un pas plus petit réduit la portion de trajet utilisée mais peut amplifier l’erreur des relevés. C’est une raison de distinguer le calcul d’une limite sur un modèle et l’estimation d’une vitesse à partir de mesures. [@s4]"
    },
    {
      "id": "synthese",
      "title": "Synthèse",
      "body": "Le problème du drone posait deux questions. Pour la hauteur gagnée, il suffisait de projeter un déplacement connu sur l’axe vertical. Pour la vitesse au départ, le temps total et le segment ne suffisaient pas. Une loi de position ou des relevés rapprochés sont nécessaires pour estimer le changement local. Le premier calcul relève de la géométrie des vecteurs, le second mobilise la variation dans le temps.\n\nPour choisir une méthode, commence par nommer l’information demandée. Deux positions donnent un déplacement. Si elles sont datées, leur différence divisée par la durée donne une vitesse moyenne vectorielle. La longueur du chemin détermine plutôt une vitesse scalaire moyenne. Avec la loi de position, le quotient sur un intervalle de durée variable mène à la vitesse instantanée si sa limite existe. Dans le plan, la norme et le sens du vecteur final permettent de contrôler le retour à la situation initiale.\n\nPour une projection, vérifie que le point appartient à la droite et que le résidu est orthogonal à sa direction. Sur un segment, vérifie aussi les deux bornes."
    }
  ],
  "visuals": [
    {
      "id": "v01",
      "type": "table",
      "title": "Projection d’un vecteur unitaire · valeurs calculées à partir de la définition (§2, source [1])",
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
      "title": "À gauche et à droite de 3 s · valeurs du modèle x(t) = 2t² calculées dans ce chapitre",
      "columns": [
        "h (s)",
        "x(3 + h) − x(3) (m)",
        "Vitesse moyenne (m/s)"
      ],
      "rows": [
        [
          "−0,01",
          "−0,1198",
          "11,98"
        ],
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
      "correction": "1. x(1) = −3 m. Pour h = 1 : x(2) = −4, donc v̄ = (−4 + 3) / 1 = −1 m/s. Pour h = 0,1 : x(1,1) = 1,21 − 4,4 = −3,19, donc v̄ = −0,19 / 0,1 = −1,9 m/s. Pour h = 0,01 : x(1,01) = 1,0201 − 4,04 = −3,0199 m. L’écart −0,0199 m, divisé par 0,01 s, donne −1,99 m/s.\n2. [(1 + h)² − 4(1 + h) − (1 − 4)] / h = (2h + h² − 4h) / h = −2 + h. Quand h tend vers 0, on obtient v(1) = −2 m/s.\n3. Pour un t quelconque : [(t + h)² − 4(t + h) − t² + 4t] / h = 2t − 4 + h, donc v(t) = 2t − 4.\n4. v(t) = 0 pour t = 2 s, avec x(2) = −4 m. Avant 2 s, v < 0 : le chariot recule vers les x négatifs. À 2 s, il s’arrête un instant à sa position minimale sur l’axe x, puis v > 0 : il repart vers les x positifs."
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
    "correction": "Pour l’exemple sur le rail, le déplacement de 3 s à 3,1 s est 2 × 3,1² − 18 = 1,22 m. Diviser par 0,1 s donne 12,2 m/s. Entre 3 s et 2,9 s, l’écart de position vaut −1,18 m. On le divise par −0,1 s, ce qui donne 11,8 m/s. Les durées et les écarts doivent être écrits dans le même ordre. En développant le quotient pour h ≠ 0 on obtient 12 + 2h, dont la limite est 12 m/s. Le quotient de départ n’a aucune valeur à h = 0.\n\nDans le plan, le quotient horizontal vaut 3. Le quotient vertical vaut 4 − 2t − h, donc sa limite à t = 2 s vaut zéro. Le vecteur (3 ; 0) m/s pointe vers les x positifs et a une norme de 3 m/s. Sur la boucle du cycliste, le départ et l’arrivée coïncident et le déplacement vaut zéro. Les 400 m parcourus en 80 s donnent une vitesse scalaire moyenne de 5 m/s. Une bonne rédaction associe chaque valeur à la quantité étudiée, montre au moins une étape intermédiaire pour chaque méthode et précise l’unité. Reprends les parties 3 à 5 si tu as utilisé la position à la place du déplacement ou la norme d’une moyenne à la place de la distance parcourue divisée par la durée."
  },
  "quiz": [
    {
      "id": "q01",
      "prompt": "Dans un repère orthonormé, un vecteur de norme 10 forme un angle de +60° mesuré de l’axe x positif dans le sens inverse des aiguilles d’une montre. Quelle est sa composante verticale ?",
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
      "prompt": "Pour un mobile sur un axe, la vitesse moyenne entre 3 s et 3 + h s vaut 12 + 2h (en m/s, avec h en s et h ≠ 0). Que vaut la vitesse instantanée à t = 3 s ?",
      "options": [
        "12 m/s, valeur dont 12 + 2h se rapproche quand h → 0",
        "14 m/s, valeur obtenue avec l’intervalle h = 1 seconde",
        "0 m/s, car pour h = 0 l’intervalle de temps est nul",
        "Elle n’existe pas, car on ne peut pas diviser par zéro"
      ],
      "answer": 0,
      "explanation": "Quand h se rapproche de 0, 2h se rapproche de 0 aussi. La limite de la vitesse moyenne est donc 12 m/s. Les 14 m/s décrivent l’intervalle h = 1 s. Le quotient d’origine est indéfini à h = 0, mais cela n’empêche pas les vitesses de se rapprocher de la même valeur de part et d’autre.",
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
      "accessed": "2026-12-06"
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
      "accessed": "2026-12-06"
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
      "accessed": "2026-12-06"
    },
    {
      "id": "s4",
      "author": "Cours MATH-251(b), EPFL",
      "title": "Numerical Differentiation · Numerical stability",
      "year": "s. d.",
      "url": "https://teaching.matmat.org/numerical-analysis/09_Numerical_differentiation.pdf",
      "role": "Étudier la sensibilité d’une différence divisée au pas et aux erreurs de calcul.",
      "language": "anglais",
      "access": "ouvert",
      "license": "Lien de consultation du cours, aucun visuel reproduit",
      "accessed": "2026-12-06"
    },
    {
      "id": "s5",
      "author": "Gilbert Strang · MIT OpenCourseWare",
      "title": "Linear Algebra · Lecture 15 · Projections onto subspaces",
      "year": "2010",
      "url": "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-15-projections-onto-subspaces/",
      "role": "Projection et orthogonalité du résidu",
      "language": "anglais",
      "access": "ouvert",
      "accessed": "2026-12-22"
    }
  ]
};
