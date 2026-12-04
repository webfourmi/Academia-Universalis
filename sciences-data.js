const physique = [
  {
    "id": "intro-physique",
    revisionQuestions: [{"kind":"recall","prompt":"Dans le modèle du pendule simple, que devient la période si la longueur est multipliée par quatre ?","answer":"1. Partir de T = 2π√(L/g).\n2. Remplacer L par 4L, en gardant g constant : T′ = 2π√(4L/g).\n3. Extraire √4 = 2 : T′ = 2 × 2π√(L/g) = 2T.\n4. La période double, et non quadruple. Cette conclusion suppose notamment une petite amplitude et un pendule simple idéal.","notionIds":["Modélisation physique","Période du pendule"],"difficulty":"application","remediation":"Relire Étude de cas et Limites ; revoir la racine carrée."}],
    "title": "Qu’est-ce que la physique ?",
    "goal": "Formuler une hypothèse testable et distinguer modèle, observation et prédiction.",
    "prerequisite": "Rappel facultatif : Aucun.",
    "sections": [
      ["Origine du modèle du pendule","Le moment du poids autour du pivot vaut −mgL sin θ. Pour une masse ponctuelle, I=mL² ; ainsi θ″+(g/L)sin θ=0. À faible amplitude, sin θ≈θ (angle en radians), donnant une oscillation harmonique de pulsation √(g/L). La période est donc 2π√(L/g)."],
      [
        "Introduction",
        "Parcours essentiel 30–45 min ; universitaire 1 h 30–2 h ; recherche 3–5 h avec approfondissement. Formuler une hypothèse testable et distinguer modèle, observation et prédiction."
      ],
      [
        "Observer et expliquer",
        "La physique cherche des relations quantitatives entre phénomènes. Un modèle sélectionne des variables et néglige certains effets : il doit annoncer ses hypothèses et son domaine de validité."
      ],
      [
        "Une hypothèse testable",
        "Si la longueur d'un pendule augmente, sa période devrait augmenter, à faible amplitude. Une comparaison exige de garder les autres conditions aussi constantes que possible."
      ],
      [
        "Prédiction et mesure",
        "Une prédiction est une conséquence du modèle ; une mesure résulte d'une procédure. Leur accord dans les limites des incertitudes soutient le modèle sans prouver qu'il est universel."
      ],
      [
        "Étude de cas",
        "Pour un pendule simple idéal, T = 2π√(L/g). À longueur quadruplée, la période double. Cette relation suppose une petite amplitude, un fil léger de longueur mesurée du pivot au centre de masse et une masse assimilable à un point."
      ],
      [
        "Limites",
        "Le frottement de l'air et les grandes amplitudes peuvent modifier le résultat. Une anomalie peut venir du modèle, du protocole ou de l'instrument."
      ],
      [
        "Glossaire",
        "Modèle ? : Représentation simplifiée d'un phénomène. ; Hypothèse testable ? : Proposition dont on peut confronter les conséquences aux observations. ; Prédiction ? : Conséquence attendue du modèle. ; Observation ? : Résultat d'une procédure empirique. ; Variable contrôlée ? : Grandeur maintenue aussi constante que possible."
      ],
      [
        "Document scientifique commenté",
        "Observer l’appareil à pendules, inventaire 982. Pourquoi comparer plusieurs longueurs ? Corrigé : isoler l’influence de la longueur sur la période ; l’objet du XVIIIe siècle ne constitue pas un appareil original de Galilée. [2]"
      ],
      [
        "Bilan éditorial",
        "Exemples numériques fictifs ou prédictions signalés. Références externes à contrôler individuellement ; relecture indépendante non réalisée."
      ]
    ],
    "diagram": [
      "Repères de la leçon",
      [
        "Question",
        "Réponse"
      ],
      [
        [
          "Modèle ?",
          "Représentation simplifiée d'un phénomène."
        ],
        [
          "Hypothèse testable ?",
          "Proposition dont on peut confronter les conséquences aux observations."
        ],
        [
          "Prédiction ?",
          "Conséquence attendue du modèle."
        ],
        [
          "Observation ?",
          "Résultat d'une procédure empirique."
        ]
      ]
    ],
    "dossier": "Lire la section de référence [1], relever les hypothèses, les unités et les limites. Les documents externes nécessitent une connexion. Document institutionnel [2] : Observer l’appareil à pendules, inventaire 982. Pourquoi comparer plusieurs longueurs ? Corrigé : isoler l’influence de la longueur sur la période ; l’objet du XVIIIe siècle ne constitue pas un appareil original de Galilée. Consultation : 27 novembre 2026. Images et manuscrits accessibles par lien externe ; droits de reproduction non établis, aucune copie intégrée.",
    "activity": "Suspendre un petit objet léger à un fil solidement fixé, loin des personnes et objets fragiles. Comparer dix oscillations pour des longueurs de fil de 20 et 80 cm, à faible amplitude ; prendre g = 9,81 m/s² pour les prédictions. Sans matériel, utilise les durées simulées de 9,2 et 17,8 s pour dix oscillations, respectivement. Ne pas utiliser de charge lourde.",
    "correction": "Avec g = 9,81 m/s², T ≈ 0,90 s puis 1,79 s. Dix oscillations durent environ 9 et 18 s. Comparer les mesures et expliquer les écarts ; ces valeurs sont des prédictions, pas des données observées.",
    "quiz": [
      "Que signifie un accord expérimental ?",
      [
        "Le modèle est universellement vrai",
        "Le modèle est compatible avec les observations dans ces conditions",
        "Toute incertitude disparaît"
      ],
      1,
      "Un test ne couvre qu'un domaine de conditions."
    ],
    "seminar": "Rédiger un compte rendu de l'activité : hypothèse, protocole, données brutes, calculs, incertitudes, conclusion et limites. Barème /20 : hypothèse 3, protocole 4, données et unités 4, calculs 5, interprétation 4. Corrigé indicatif : comparer la prédiction aux observations, distinguer données fictives et mesures réelles, discuter les écarts sans surinterprétation.",
    "review": "J+2 rappel des définitions ; J+7 refaire les calculs ; J+30 appliquer à un autre cas.",
    "sources": [
      [
        "OpenStax",
        "University Physics 1, 15.4 Pendulums",
        "2016",
        "https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums",
        "Manuel universitaire, modèles et exemples.",
        "anglais"
      ],
      [
        "Museo Galileo",
        "Science of motion, inventaires 982 et 1041",
        "XVIIIe–XIXe siècles",
        "https://catalogue.museogalileo.it/section/ScienceOfMotion.html",
        "Catalogue institutionnel, photographies et provenance des instruments.",
        "anglais"
      ]
    ],
    "flashcards": [
      [
        "Modèle ?",
        "Représentation simplifiée d'un phénomène."
      ],
      [
        "Hypothèse testable ?",
        "Proposition dont on peut confronter les conséquences aux observations."
      ],
      [
        "Prédiction ?",
        "Conséquence attendue du modèle."
      ],
      [
        "Observation ?",
        "Résultat d'une procédure empirique."
      ],
      [
        "Variable contrôlée ?",
        "Grandeur maintenue aussi constante que possible."
      ],
      [
        "Période ?",
        "Durée d'une oscillation complète."
      ],
      [
        "Longueur quadruplée, période ?",
        "Double dans le modèle du pendule simple."
      ],
      [
        "Hypothèse d'amplitude ?",
        "Petite amplitude."
      ],
      [
        "Accord prouve-t-il universalité ?",
        "Non."
      ],
      [
        "Écart modèle-mesure ?",
        "Examiner incertitudes, protocole et hypothèses."
      ],
      [
        "Pourquoi chronométrer dix oscillations ?",
        "Réduire l'effet relatif du temps de réaction."
      ],
      [
        "Reproductibilité ?",
        "Possibilité de reproduire une procédure documentée."
      ]
    ]
  },
  {
    "id": "mesures", campusSpaces: ["Observatoire"],
    "title": "Grandeurs, unités et incertitudes",
    "goal": "Convertir les unités, calculer une moyenne et distinguer dispersion et biais.",
    "prerequisite": "Rappel facultatif : Calcul élémentaire.",
    "sections": [
      ["Analyse dimensionnelle appliquée","Si une durée dépend seulement de L et g, écrire T=C Lᵃgᵇ. Les dimensions donnent a+b=0 et −2b=1, donc b=−1/2 et a=1/2. On retrouve T=C√(L/g), mais l’analyse dimensionnelle ne détermine pas C ni les hypothèses dynamiques."],
      [
        "Introduction",
        "Parcours essentiel 30–45 min ; universitaire 1 h 30–2 h ; recherche 3–5 h avec approfondissement. Convertir les unités, calculer une moyenne et distinguer dispersion et biais."
      ],
      [
        "Le SI",
        "Le mètre, la seconde et le kilogramme sont des unités de base. La vitesse s'exprime en m/s, l'accélération en m/s². Une grandeur et son unité ne sont pas interchangeables."
      ],
      [
        "Dimensions",
        "Une vitesse a pour dimension L T⁻¹. Une addition de longueur et de durée est incohérente. L'homogénéité dimensionnelle est nécessaire mais ne garantit pas une formule correcte."
      ],
      [
        "Dispersion",
        "Pour 20,1 ; 20,2 ; 20,3 cm, la moyenne vaut 20,2 cm et la demi-étendue 0,1 cm. La demi-étendue décrit ces observations, pas un intervalle de confiance."
      ],
      [
        "Biais et résolution",
        "Un zéro décalé peut déplacer toutes les lectures sans changer leur dispersion. La résolution d'un instrument n'est pas son incertitude totale."
      ],
      [
        "Étude de cas",
        "Le SI définit le mètre à partir de la vitesse de la lumière dans le vide, fixée exactement à 299 792 458 m/s. La réalisation pratique d'une mesure conserve une incertitude."
      ],
      [
        "Glossaire",
        "Unité SI longueur ? : mètre. ; Unité SI durée ? : seconde. ; Unité SI masse ? : kilogramme. ; 1 cm en m ? : 0,01 m. ; 1 ms en s ? : 0,001 s."
      ],
      [
        "Document scientifique commenté",
        "Lire la section 3 et la figure 1 : identifier le trajet de référence et le trajet de mesure. Calculer le temps de vol aller simple sur 1 m dans le vide : 1/c ≈ 3,34 ns. L’air modifie la propagation. [3]"
      ],
      [
        "Recherche originale : gravimétrie",
        "À Gaithersburg, Tate rapporte g = 980,1018 cm/s², incertitude finale estimée à 0,00045 cm/s² avant arrondi (section 7.11). Un tube en silice tombe dans une enceinte sous vide ; des repères optiques permettent de mesurer les durées. Convertir en SI puis comparer à 9,81 m/s². Corrigé : 9,801018 m/s² et 0,0000045 m/s² avant arrondi ; écart relatif à 9,81 ≈ 0,092 %. La dispersion des lectures, les corrections et l’incertitude finale sont des notions distinctes. g dépend du lieu. Voir tableau 4 et conclusion [4]."
      ],
      [
        "Données authentiques : tableau 4 de Tate (1968)",
        "Moyennes par tube en cm/s², III : 980,1012 (8 séries) ; IV : 980,1015 (8) ; V : 980,1012 (12) ; VI : 980,1005 (8). Calculez la moyenne non pondérée et la demi-étendue. Corrigé : 980,1011 et 0,0005 cm/s² à la précision affichée. La valeur de référence 980,1018 résulte ensuite d'une correction de hauteur de +0,0007 cm/s². Le tableau 4 donne un écart-type de la moyenne de 0,0002 cm/s² ; la section 7.11 estime l'incertitude finale à 0,00045 cm/s² avant arrondi. Ne pas confondre dispersion, correction et incertitude. Source : Tate, tableau 4, sections 7.11 et 8, DOI 10.6028/jres.072C.001."
      ],
      [
        "Bilan éditorial",
        "Exemples numériques fictifs ou prédictions signalés. Références externes à contrôler individuellement ; relecture indépendante non réalisée."
      ]
    ],
    "diagram": [
      "Repères de la leçon",
      [
        "Question",
        "Réponse"
      ],
      [
        [
          "Unité SI longueur ?",
          "mètre."
        ],
        [
          "Unité SI durée ?",
          "seconde."
        ],
        [
          "Unité SI masse ?",
          "kilogramme."
        ],
        [
          "1 cm en m ?",
          "0,01 m."
        ]
      ]
    ],
    "dossier": "Lire la section de référence [1], relever les hypothèses, les unités et les limites. Les documents externes nécessitent une connexion. Document institutionnel [3] : Lire la section 3 et la figure 1 : identifier le trajet de référence et le trajet de mesure. Calculer le temps de vol aller simple sur 1 m dans le vide : 1/c ≈ 3,34 ns. L’air modifie la propagation. Consultation : 27 novembre 2026. Images et manuscrits accessibles par lien externe ; droits de reproduction non établis, aucune copie intégrée.",
    "activity": "Mesurer cinq fois une largeur en repositionnant la règle. Noter les lectures brutes et calculer la moyenne et la demi-étendue en mètres. Sans matériel, utilise cinq lectures fictives : 15,0 ; 15,1 ; 15,2 ; 15,1 ; 15,1 cm. Discute si ces lectures seules révèlent un éventuel décalage de zéro de +0,2 cm.",
    "correction": "Exemple fictif 15,0 ; 15,1 ; 15,2 ; 15,1 ; 15,1 cm : moyenne 15,1 cm, demi-étendue 0,1 cm, soit 0,151 m et 0,001 m. Un zéro décalé de 0,2 cm ne serait pas détecté par la seule dispersion.",
    "quiz": [
      "Quel contrôle cible un biais de zéro ?",
      [
        "Répéter sans changer l'instrument",
        "Comparer à une référence",
        "Changer d'unité"
      ],
      1,
      "Une référence permet de rechercher un décalage."
    ],
    "seminar": "Rédiger un compte rendu de l'activité : hypothèse, protocole, données brutes, calculs, incertitudes, conclusion et limites. Barème /20 : hypothèse 3, protocole 4, données et unités 4, calculs 5, interprétation 4. Corrigé indicatif : comparer la prédiction aux observations, distinguer données fictives et mesures réelles, discuter les écarts sans surinterprétation.",
    "review": "J+2 rappel des définitions ; J+7 refaire les calculs ; J+30 appliquer à un autre cas.",
    "sources": [
      [
        "BIPM",
        "Brochure sur le SI, 9e édition",
        "2019",
        "https://www.bipm.org/fr/publications/si-brochure",
        "Définitions officielles des unités.",
        "français"
      ],
      [
        "OpenStax",
        "University Physics 1, 1.5 Estimates and Fermi Calculations",
        "2016",
        "https://openstax.org/books/university-physics-volume-1/pages/1-5-estimates-and-fermi-calculations",
        "Manuel universitaire, modèles et exemples.",
        "anglais"
      ],
      [
        "BIPM",
        "Mise en pratique for the definition of the metre, SI Brochure appendix 2",
        "2026",
        "https://www.bipm.org/fr/publications/mises-en-pratique/",
        "Réalisation du mètre, temps de vol et influence de l'air.",
        "anglais"
      ],
      [
        "D. R. Tate",
        "Acceleration due to gravity at the National Bureau of Standards",
        "1968",
        "https://doi.org/10.6028/jres.072C.001",
        "Publication originale, résultat expérimental et écart-type ; consultée le 27 novembre 2026.",
        "anglais"
      ]
    ],
    "flashcards": [
      [
        "Unité SI longueur ?",
        "mètre."
      ],
      [
        "Unité SI durée ?",
        "seconde."
      ],
      [
        "Unité SI masse ?",
        "kilogramme."
      ],
      [
        "1 cm en m ?",
        "0,01 m."
      ],
      [
        "1 ms en s ?",
        "0,001 s."
      ],
      [
        "Dimension vitesse ?",
        "L T⁻¹."
      ],
      [
        "Dimension accélération ?",
        "L T⁻²."
      ],
      [
        "Moyenne ?",
        "Somme divisée par le nombre de mesures."
      ],
      [
        "Demi-étendue ?",
        "(maximum − minimum)/2."
      ],
      [
        "Demi-étendue = intervalle de confiance ?",
        "Non."
      ],
      [
        "Biais ?",
        "Effet systématique sur le résultat."
      ],
      [
        "Résolution = incertitude totale ?",
        "Non."
      ],
      [
        "Vitesse de la lumière dans le vide ?",
        "299 792 458 m/s exactement."
      ],
      [
        "Homogénéité garantit-elle la vérité ?",
        "Non."
      ],
      [
        "Pourquoi g mesuré diffère-t-il de 9,81 m/s² ?",
        "9,81 est une approximation ; g varie selon le lieu et la mesure comporte des incertitudes."
      ],
      [
        "Pourquoi la moyenne du tableau 4 diffère-t-elle du résultat final de Tate ?",
        "Une correction de hauteur de +0,0007 cm/s² est appliquée au point de référence."
      ]
    ]
  },
  {
    "id": "maths-physicien",
    "title": "Les mathématiques du physicien",
    "goal": "Utiliser proportions, puissances, vecteurs et pente.",
    "prerequisite": "Rappel facultatif : Leçon 2.",
    "sections": [
      ["Projection et produit scalaire","Dans un repère orthonormé, A·B=AₓBₓ+AᵧBᵧ=||A||||B||cos θ. Une force de 10 N inclinée de 60° par rapport à un déplacement de 2 m fournit un travail de 10 J. La projection perpendiculaire ne contribue pas au travail."],
      [
        "Introduction",
        "Parcours essentiel 30–45 min ; universitaire 1 h 30–2 h ; recherche 3–5 h avec approfondissement. Utiliser proportions, puissances, vecteurs et pente."
      ],
      [
        "Notation scientifique",
        "0,00032 m = 3,2 × 10⁻⁴ m. Multiplier les puissances de dix revient à additionner leurs exposants."
      ],
      [
        "Proportionnalité",
        "Si y = kx, doubler x double y. Si y = kx², doubler x quadruple y. Une droite avec ordonnée à l'origine non nulle n'est pas une proportionnalité."
      ],
      [
        "Vecteurs",
        "Un déplacement de 3 m vers l'est et 4 m vers le nord a une norme de 5 m. Les composantes s'additionnent axe par axe."
      ],
      [
        "Fonctions et pentes",
        "Pour x(t) = 2 + 3t en unités SI, la pente est 3 m/s et la position initiale 2 m. La dérivée généralise la pente à un instant."
      ],
      [
        "Aire sous une courbe",
        "Pour une vitesse constante de 3 m/s pendant 4 s, l'aire signée sous v(t) vaut 12 m. L'intégrale généralise cette somme."
      ],
      [
        "Glossaire",
        "Notation scientifique de 0,00032 ? : 3,2 × 10⁻⁴. ; Produit 10² × 10³ ? : 10⁵. ; y=kx, x double ? : y double. ; y=kx², x double ? : y quadruple. ; Vecteur ? : Grandeur avec norme et direction."
      ],
      [
        "Document scientifique commenté",
        "Repérer dans les archives les calculs et diagrammes. Distinguer une table calculée d’un relevé expérimental ; la seule présence de chiffres ne permet pas de trancher. [3]"
      ],
      [
        "Bilan éditorial",
        "Exemples numériques fictifs ou prédictions signalés. Références externes à contrôler individuellement ; relecture indépendante non réalisée."
      ]
    ],
    "diagram": [
      "Repères de la leçon",
      [
        "Question",
        "Réponse"
      ],
      [
        [
          "Notation scientifique de 0,00032 ?",
          "3,2 × 10⁻⁴."
        ],
        [
          "Produit 10² × 10³ ?",
          "10⁵."
        ],
        [
          "y=kx, x double ?",
          "y double."
        ],
        [
          "y=kx², x double ?",
          "y quadruple."
        ]
      ]
    ],
    "dossier": "Lire la section de référence [1], relever les hypothèses, les unités et les limites. Les documents externes nécessitent une connexion. Document institutionnel [3] : Repérer dans les archives les calculs et diagrammes. Distinguer une table calculée d’un relevé expérimental ; la seule présence de chiffres ne permet pas de trancher. Consultation : 27 novembre 2026. Images et manuscrits accessibles par lien externe ; droits de reproduction non établis, aucune copie intégrée.",
    "activity": "Avec x en mètres et t en secondes, trace les deux modèles x(t)=2+3t et x(t)=2+t² pour t = 0 ; 1 ; 2 ; 3 s. Calcule le déplacement de 0 à 3 s et compare les pentes moyennes sur ces trois secondes ; dis si les pentes instantanées restent constantes.",
    "correction": "Positions 2,5,8,11 m ; pente 3 m/s ; déplacement 9 m. Pour le second modèle : 2,3,6,11 m, pente moyenne 3 m/s mais pente instantanée variable.",
    "quiz": [
      "Quelle unité pour la pente de x(t) ?",
      [
        "m",
        "s",
        "m/s"
      ],
      2,
      "La pente divise une variation de position par une durée."
    ],
    "seminar": "Rédiger un compte rendu de l'activité : hypothèse, protocole, données brutes, calculs, incertitudes, conclusion et limites. Barème /20 : hypothèse 3, protocole 4, données et unités 4, calculs 5, interprétation 4. Corrigé indicatif : comparer la prédiction aux observations, distinguer données fictives et mesures réelles, discuter les écarts sans surinterprétation.",
    "review": "J+2 rappel des définitions ; J+7 refaire les calculs ; J+30 appliquer à un autre cas.",
    "sources": [
      [
        "OpenStax",
        "University Physics 1, 2.2 Coordinate Systems and Components of a Vector",
        "2016",
        "https://openstax.org/books/university-physics-volume-1/pages/2-2-coordinate-systems-and-components-of-a-vector",
        "Manuel universitaire, modèles et exemples.",
        "anglais"
      ],
      [
        "OpenStax",
        "University Physics 1, 3.2 Instantaneous Velocity and Speed",
        "2016",
        "https://openstax.org/books/university-physics-volume-1/pages/3-2-instantaneous-velocity-and-speed",
        "Manuel universitaire, modèles et exemples.",
        "anglais"
      ],
      [
        "Max Planck Institute for the History of Science",
        "Manuscripts and Related Writings of the Pioneers of the Scientific Revolution",
        "Archives historiques",
        "https://echo.mpiwg-berlin.mpg.de/content/scientific_revolution.html",
        "Manuscrits numérisés, notes et calculs de Galilée.",
        "anglais"
      ]
    ],
    "flashcards": [
      [
        "Notation scientifique de 0,00032 ?",
        "3,2 × 10⁻⁴."
      ],
      [
        "Produit 10² × 10³ ?",
        "10⁵."
      ],
      [
        "y=kx, x double ?",
        "y double."
      ],
      [
        "y=kx², x double ?",
        "y quadruple."
      ],
      [
        "Vecteur ?",
        "Grandeur avec norme et direction."
      ],
      [
        "Composantes 3 et 4, norme ?",
        "5."
      ],
      [
        "Pente ?",
        "Variation verticale divisée par variation horizontale."
      ],
      [
        "Dérivée ?",
        "Taux de variation instantané."
      ],
      [
        "Intégrale de vitesse ?",
        "Déplacement signé."
      ],
      [
        "Pente de x=2+3t ?",
        "3 m/s."
      ],
      [
        "Position initiale ?",
        "2 m."
      ],
      [
        "Aire de 3 m/s sur 4 s ?",
        "12 m."
      ]
    ]
  },
  {
    "id": "referentiels",
    "title": "Espace, temps et référentiels",
    "goal": "Définir un référentiel et transformer une position en translation uniforme.",
    "prerequisite": "Rappel facultatif : Leçon 3.",
    "sections": [
      ["Composition galiléenne","Pour deux repères de même orientation en translation uniforme, x′=x−Ut, v′=v−U et a′=a. Si U varie, les accélérations diffèrent. Les lois de Newton sous leur forme usuelle supposent un référentiel inertiel ; un repère lié à un robot accéléré ne l’est généralement pas."],
      [
        "Introduction",
        "Parcours essentiel 30–45 min ; universitaire 1 h 30–2 h ; recherche 3–5 h avec approfondissement. Définir un référentiel et transformer une position en translation uniforme."
      ],
      [
        "Système",
        "Choisir l'objet étudié et préciser si sa taille est négligeable pour la question."
      ],
      [
        "Référentiel",
        "Décrire un mouvement exige un référentiel, des axes, une origine et une mesure du temps."
      ],
      [
        "Position et déplacement",
        "En une dimension, Δx = xfinal − xinitial. La distance parcourue est positive et peut dépasser la norme du déplacement."
      ],
      [
        "Translation uniforme",
        "Dans la mécanique classique, si l'origine B se déplace à vitesse U par rapport à A et coïncide à t=0, xB=xA−Ut et vB=vA−U."
      ],
      [
        "Étude de cas",
        "Un passager immobile dans un train à 20 m/s a une vitesse nulle dans le train et 20 m/s dans le référentiel du sol. Le modèle classique néglige les effets relativistes."
      ],
      [
        "Glossaire",
        "Système ? : Objet ou ensemble étudié. ; Référentiel ? : Cadre de description spatiale et temporelle. ; Origine ? : Point de coordonnée zéro. ; Déplacement ? : Position finale moins initiale. ; Distance égale toujours déplacement ? : Non."
      ],
      [
        "Document scientifique commenté",
        "En lisant le commentaire sur la relativité du mouvement, expliquer pourquoi une description exige un référentiel. Corrigé : positions et vitesses dépendent du cadre choisi. [2]"
      ],
      [
        "Bilan éditorial",
        "Exemples numériques fictifs ou prédictions signalés. Références externes à contrôler individuellement ; relecture indépendante non réalisée."
      ]
    ],
    "diagram": [
      "Repères de la leçon",
      [
        "Question",
        "Réponse"
      ],
      [
        [
          "Système ?",
          "Objet ou ensemble étudié."
        ],
        [
          "Référentiel ?",
          "Cadre de description spatiale et temporelle."
        ],
        [
          "Origine ?",
          "Point de coordonnée zéro."
        ],
        [
          "Déplacement ?",
          "Position finale moins initiale."
        ]
      ]
    ],
    "dossier": "Lire la section de référence [1], relever les hypothèses, les unités et les limites. Les documents externes nécessitent une connexion. Document institutionnel [2] : En lisant le commentaire sur la relativité du mouvement, expliquer pourquoi une description exige un référentiel. Corrigé : positions et vitesses dépendent du cadre choisi. Consultation : 27 novembre 2026. Images et manuscrits accessibles par lien externe ; droits de reproduction non établis, aucune copie intégrée.",
    "activity": "Faire glisser une feuille portant un repère sous un petit objet posé sur une table. Comparer ses positions dans les deux repères. Dans le modèle calculable : les axes parallèles A et B sont orientés dans le sens de translation de B, leurs origines coïncident à t = 0, et B avance uniformément à 2 m/s dans A. Calculer xB à t = 3 s si xA vaut alors 8 m.",
    "correction": "xB=8−6=2 m. L'objet peut être immobile dans un repère et mobile dans l'autre. Documenter les origines et les sens positifs.",
    "quiz": [
      "Un passager assis dans un train est-il immobile ?",
      [
        "Dans tous les référentiels",
        "Dans le référentiel du train",
        "Dans aucun"
      ],
      1,
      "Le mouvement dépend du référentiel."
    ],
    "seminar": "Rédiger un compte rendu de l'activité : hypothèse, protocole, données brutes, calculs, incertitudes, conclusion et limites. Barème /20 : hypothèse 3, protocole 4, données et unités 4, calculs 5, interprétation 4. Corrigé indicatif : comparer la prédiction aux observations, distinguer données fictives et mesures réelles, discuter les écarts sans surinterprétation.",
    "review": "J+2 rappel des définitions ; J+7 refaire les calculs ; J+30 appliquer à un autre cas.",
    "sources": [
      [
        "OpenStax",
        "University Physics 1, 4.5 Relative Motion in One and Two Dimensions",
        "2016",
        "https://openstax.org/books/university-physics-volume-1/pages/4-5-relative-motion-in-one-and-two-dimensions",
        "Manuel universitaire, modèles et exemples.",
        "anglais"
      ],
      [
        "Museo Galileo",
        "Galileo and the science of motion",
        "Catalogue institutionnel",
        "https://catalogue.museogalileo.it/multimedia/GalileoScienceMotionBis.html",
        "Contexte historique de la relativité du mouvement.",
        "anglais"
      ]
    ],
    "flashcards": [
      [
        "Système ?",
        "Objet ou ensemble étudié."
      ],
      [
        "Référentiel ?",
        "Cadre de description spatiale et temporelle."
      ],
      [
        "Origine ?",
        "Point de coordonnée zéro."
      ],
      [
        "Déplacement ?",
        "Position finale moins initiale."
      ],
      [
        "Distance égale toujours déplacement ?",
        "Non."
      ],
      [
        "Aller-retour, déplacement ?",
        "Zéro."
      ],
      [
        "Transformation classique xB ?",
        "xA−Ut si origines initialement confondues."
      ],
      [
        "Transformation vitesse ?",
        "vA−U."
      ],
      [
        "Passager assis, vitesse dans train ?",
        "Zéro."
      ],
      [
        "Passager assis, vitesse au sol ?",
        "Vitesse du train."
      ],
      [
        "Référentiel inertiel ?",
        "Cadre où un corps libre a une vitesse constante."
      ],
      [
        "Limite du modèle classique ?",
        "Vitesses proches de celle de la lumière."
      ]
    ]
  },
  {
    "id": "vitesse-acceleration",
    "title": "Vitesse et accélération",
    "goal": "Calculer et interpréter vitesse et accélération signées.",
    "prerequisite": "Rappel facultatif : Leçon 4.",
    "sections": [
      ["Accélération en virage","Même si la norme de la vitesse est constante, sa direction peut varier. Sur un cercle de rayon R à vitesse v constante, l’accélération est dirigée vers le centre et vaut v²/R. À 0,40 m/s sur un rayon de 0,20 m, elle vaut 0,80 m/s²."],
      [
        "Introduction",
        "Parcours essentiel 30–45 min ; universitaire 1 h 30–2 h ; recherche 3–5 h avec approfondissement. Calculer et interpréter vitesse et accélération signées."
      ],
      [
        "Vitesse moyenne",
        "v̄=Δx/Δt. La célérité moyenne est la distance totale divisée par la durée ; elle ne se confond pas avec la norme de la vitesse moyenne."
      ],
      [
        "Vitesse instantanée",
        "v=dx/dt, pente locale de la courbe de position."
      ],
      [
        "Accélération",
        "a=dv/dt, variation instantanée de la vitesse. Une accélération négative ne signifie pas nécessairement ralentissement."
      ],
      [
        "Graphiques",
        "Une droite x(t) traduit une vitesse constante ; une droite v(t) traduit une accélération constante. L'aire signée sous v(t) donne le déplacement."
      ],
      [
        "Étude de cas",
        "Pour x= t² en unités SI, v=2t et a=2 m/s². À t=3 s, x=9 m et v=6 m/s."
      ],
      [
        "Glossaire",
        "Vitesse moyenne ? : Δx/Δt. ; Célérité moyenne ? : Distance totale/durée. ; Vitesse instantanée ? : dx/dt. ; Accélération ? : dv/dt. ; Unité vitesse ? : m/s."
      ],
      [
        "Document scientifique commenté",
        "Observer le plan incliné, inventaire 1041. Pourquoi ralentir la chute ? Corrigé : augmenter la durée observable facilite la mesure ; le roulement n’est pas identique à la chute libre. [2]"
      ],
      [
        "Recherche originale : gravimétrie",
        "À Gaithersburg, Tate rapporte g = 980,1018 cm/s², incertitude finale estimée à 0,00045 cm/s² avant arrondi (section 7.11). Un tube en silice tombe dans une enceinte sous vide ; des repères optiques permettent de mesurer les durées. Convertir en SI puis comparer à 9,81 m/s². Corrigé : 9,801018 m/s² et 0,0000045 m/s² avant arrondi ; écart relatif à 9,81 ≈ 0,092 %. La dispersion des lectures, les corrections et l’incertitude finale sont des notions distinctes. g dépend du lieu. Voir tableau 4 et conclusion [3]."
      ],
      [
        "Bilan éditorial",
        "Exemples numériques fictifs ou prédictions signalés. Références externes à contrôler individuellement ; relecture indépendante non réalisée."
      ]
    ],
    "diagram": [
      "Repères de la leçon",
      [
        "Question",
        "Réponse"
      ],
      [
        [
          "Vitesse moyenne ?",
          "Δx/Δt."
        ],
        [
          "Célérité moyenne ?",
          "Distance totale/durée."
        ],
        [
          "Vitesse instantanée ?",
          "dx/dt."
        ],
        [
          "Accélération ?",
          "dv/dt."
        ]
      ]
    ],
    "dossier": "Lire la section de référence [1], relever les hypothèses, les unités et les limites. Les documents externes nécessitent une connexion. Document institutionnel [2] : Observer le plan incliné, inventaire 1041. Pourquoi ralentir la chute ? Corrigé : augmenter la durée observable facilite la mesure ; le roulement n’est pas identique à la chute libre. Consultation : 27 novembre 2026. Images et manuscrits accessibles par lien externe ; droits de reproduction non établis, aucune copie intégrée.",
    "activity": "À partir de positions fictives 0 ; 1 ; 4 ; 9 m aux temps respectifs 0 ; 1 ; 2 ; 3 s, calculez les vitesses moyennes sur les trois intervalles d’une seconde et interprétez.",
    "correction": "1,3,5 m/s. Leur augmentation régulière est compatible avec une accélération constante de 2 m/s² ; quatre points ne prouvent pas à eux seuls le modèle entre les mesures.",
    "quiz": [
      "v négative et a négative : que devient la norme de v ?",
      [
        "Elle augmente",
        "Elle diminue",
        "Elle reste constante"
      ],
      0,
      "Les deux grandeurs ont le même signe."
    ],
    "seminar": "Rédiger un compte rendu de l'activité : hypothèse, protocole, données brutes, calculs, incertitudes, conclusion et limites. Barème /20 : hypothèse 3, protocole 4, données et unités 4, calculs 5, interprétation 4. Corrigé indicatif : comparer la prédiction aux observations, distinguer données fictives et mesures réelles, discuter les écarts sans surinterprétation.",
    "review": "J+2 rappel des définitions ; J+7 refaire les calculs ; J+30 appliquer à un autre cas.",
    "sources": [
      [
        "OpenStax",
        "University Physics 1, 3.3 Average and Instantaneous Acceleration",
        "2016",
        "https://openstax.org/books/university-physics-volume-1/pages/3-3-average-and-instantaneous-acceleration",
        "Manuel universitaire, modèles et exemples.",
        "anglais"
      ],
      [
        "Museo Galileo",
        "Science of motion, inventaires 982 et 1041",
        "XVIIIe–XIXe siècles",
        "https://catalogue.museogalileo.it/section/ScienceOfMotion.html",
        "Catalogue institutionnel, photographies et provenance des instruments.",
        "anglais"
      ],
      [
        "D. R. Tate",
        "Acceleration due to gravity at the National Bureau of Standards",
        "1968",
        "https://doi.org/10.6028/jres.072C.001",
        "Publication originale, résultat expérimental et écart-type ; consultée le 27 novembre 2026.",
        "anglais"
      ]
    ],
    "flashcards": [
      [
        "Vitesse moyenne ?",
        "Δx/Δt."
      ],
      [
        "Célérité moyenne ?",
        "Distance totale/durée."
      ],
      [
        "Vitesse instantanée ?",
        "dx/dt."
      ],
      [
        "Accélération ?",
        "dv/dt."
      ],
      [
        "Unité vitesse ?",
        "m/s."
      ],
      [
        "Unité accélération ?",
        "m/s²."
      ],
      [
        "Pente de x(t) ?",
        "Vitesse."
      ],
      [
        "Pente de v(t) ?",
        "Accélération."
      ],
      [
        "Aire signée sous v(t) ?",
        "Déplacement."
      ],
      [
        "v et a même signe ?",
        "Norme de vitesse augmente."
      ],
      [
        "v et a signes opposés ?",
        "Norme diminue tant que le signe de v ne change pas."
      ],
      [
        "x=(1 m/s²)t², v à 3 s ?",
        "6 m/s."
      ],
      [
        "x=(1 m/s²)t², accélération ?",
        "2 m/s²."
      ],
      [
        "Pourquoi g mesuré diffère-t-il de 9,81 m/s² ?",
        "9,81 est une approximation ; g varie selon le lieu et la mesure comporte des incertitudes."
      ]
    ]
  },
  {
    "id": "prevoir-mouvement",
    "title": "Décrire et prévoir un mouvement",
    "goal": "Ajuster un modèle de mouvement et tester une prédiction.",
    "prerequisite": "Rappel facultatif : Leçon 5.",
    "sections": [
      ["Intégrer les conditions initiales","Si a est constante, intégrer dv/dt=a donne v=v₀+at. Intégrer ensuite dx/dt=v donne x=x₀+v₀t+at²/2. Ces expressions ne sont pas générales lorsque a dépend du temps ou de la vitesse ; les conditions initiales fixent les constantes."],
      [
        "Introduction",
        "Parcours essentiel 30–45 min ; universitaire 1 h 30–2 h ; recherche 3–5 h avec approfondissement. Ajuster un modèle de mouvement et tester une prédiction."
      ],
      [
        "Mouvement uniforme",
        "x=x₀+v t pour une vitesse constante."
      ],
      [
        "Accélération constante",
        "v=v₀+at et x=x₀+v₀t+½at². Ces équations supposent une accélération constante sur l'intervalle."
      ],
      [
        "Prédiction",
        "Avec x₀=0, v₀=1 m/s, a=2 m/s², à t=3 s : v=7 m/s et x=12 m."
      ],
      [
        "Tester le modèle",
        "Comparer les positions mesurées aux prédictions. Un résidu est la mesure moins la prédiction. Examiner leur taille et leur structure plutôt que de conclure sur un seul point."
      ],
      [
        "Limites",
        "Une accélération variable, un changement de pente ou des frottements peuvent rendre le modèle inadéquat. Une extrapolation hors de l'intervalle mesuré est incertaine."
      ],
      [
        "Glossaire",
        "Mouvement uniforme ? : Vitesse constante. ; Position uniforme ? : x₀+vt. ; Vitesse à a constante ? : v₀+at. ; Position à a constante ? : x₀+v₀t+½at². ; Condition des équations ? : Accélération constante."
      ],
      [
        "Document scientifique commenté",
        "Examiner les notes de mécanique et distinguer hypothèses, calculs et traces d’expériences. Corrigé : un modèle prédit des valeurs ; seules des mesures documentées permettent de tester ces prédictions. [2]"
      ],
      [
        "Recherche originale : gravimétrie",
        "À Gaithersburg, Tate rapporte g = 980,1018 cm/s², incertitude finale estimée à 0,00045 cm/s² avant arrondi (section 7.11). Un tube en silice tombe dans une enceinte sous vide ; des repères optiques permettent de mesurer les durées. Convertir en SI puis comparer à 9,81 m/s². Corrigé : 9,801018 m/s² et 0,0000045 m/s² avant arrondi ; écart relatif à 9,81 ≈ 0,092 %. La dispersion des lectures, les corrections et l’incertitude finale sont des notions distinctes. g dépend du lieu. Voir tableau 4 et conclusion [3]."
      ],
      [
        "Bilan éditorial",
        "Exemples numériques fictifs ou prédictions signalés. Références externes à contrôler individuellement ; relecture indépendante non réalisée."
      ]
    ],
    "diagram": [
      "Repères de la leçon",
      [
        "Question",
        "Réponse"
      ],
      [
        [
          "Mouvement uniforme ?",
          "Vitesse constante."
        ],
        [
          "Position uniforme ?",
          "x₀+vt."
        ],
        [
          "Vitesse à a constante ?",
          "v₀+at."
        ],
        [
          "Position à a constante ?",
          "x₀+v₀t+½at²."
        ]
      ]
    ],
    "dossier": "Lire la section de référence [1], relever les hypothèses, les unités et les limites. Les documents externes nécessitent une connexion. Document institutionnel [2] : Examiner les notes de mécanique et distinguer hypothèses, calculs et traces d’expériences. Corrigé : un modèle prédit des valeurs ; seules des mesures documentées permettent de tester ces prédictions. Consultation : 27 novembre 2026. Images et manuscrits accessibles par lien externe ; droits de reproduction non établis, aucune copie intégrée.",
    "activity": "TP de cycle : filmer un petit objet roulant lentement sur une table dégagée, avec une règle visible et un arrêt avant le bord. Relever au moins cinq positions à des temps connus. Ajuster un modèle uniforme ou uniformément accéléré et réserver un point pour le test.",
    "correction": "Exemple fictif : x=0, 0,10, 0,40, 0,90 m à t=0,1,2,3 s. Modèle x=0,10t², a=0,20 m/s². Prédiction à 4 s : 1,60 m. Si mesure fictive 1,55 m, résidu −0,05 m. Comparer à l'incertitude et ne pas assimiler ces données à une expérience réelle.",
    "quiz": [
      "Quand appliquer x=x₀+v₀t+½at² ?",
      [
        "Toujours",
        "Si a est constante",
        "Seulement si v est nulle"
      ],
      1,
      "La formule est obtenue en intégrant une accélération constante."
    ],
    "seminar": "Rédiger un compte rendu de l'activité : hypothèse, protocole, données brutes, calculs, incertitudes, conclusion et limites. Barème /20 : hypothèse 3, protocole 4, données et unités 4, calculs 5, interprétation 4. Corrigé indicatif : comparer la prédiction aux observations, distinguer données fictives et mesures réelles, discuter les écarts sans surinterprétation.",
    "review": "J+2 rappel des définitions ; J+7 refaire les calculs ; J+30 appliquer à un autre cas.",
    "sources": [
      [
        "OpenStax",
        "University Physics 1, 3.4 Motion with Constant Acceleration",
        "2016",
        "https://openstax.org/books/university-physics-volume-1/pages/3-4-motion-with-constant-acceleration",
        "Manuel universitaire, modèles et exemples.",
        "anglais"
      ],
      [
        "Max Planck Institute for the History of Science",
        "Manuscripts and Related Writings of the Pioneers of the Scientific Revolution",
        "Archives historiques",
        "https://echo.mpiwg-berlin.mpg.de/content/scientific_revolution.html",
        "Manuscrits numérisés, notes et calculs de Galilée.",
        "anglais"
      ],
      [
        "D. R. Tate",
        "Acceleration due to gravity at the National Bureau of Standards",
        "1968",
        "https://doi.org/10.6028/jres.072C.001",
        "Publication originale, résultat expérimental et écart-type ; consultée le 27 novembre 2026.",
        "anglais"
      ]
    ],
    "flashcards": [
      [
        "Mouvement uniforme ?",
        "Vitesse constante."
      ],
      [
        "Position uniforme ?",
        "x₀+vt."
      ],
      [
        "Vitesse à a constante ?",
        "v₀+at."
      ],
      [
        "Position à a constante ?",
        "x₀+v₀t+½at²."
      ],
      [
        "Condition des équations ?",
        "Accélération constante."
      ],
      [
        "x₀=0,v₀=1,a=2,t=3 : x ?",
        "12 m."
      ],
      [
        "Même cas, v ?",
        "7 m/s."
      ],
      [
        "Résidu ?",
        "Mesure moins prédiction."
      ],
      [
        "Pourquoi réserver un point ?",
        "Tester une prédiction hors des points d'ajustement."
      ],
      [
        "Extrapolation ?",
        "Prédiction hors du domaine observé."
      ],
      [
        "x=0,10t² : a ?",
        "0,20 m/s²."
      ],
      [
        "Mesure 1,55, prédiction 1,60 : résidu ?",
        "−0,05 m."
      ],
      [
        "Écart signifie-t-il modèle faux ?",
        "Examiner les incertitudes et hypothèses."
      ],
      [
        "Pourquoi g mesuré diffère-t-il de 9,81 m/s² ?",
        "9,81 est une approximation ; g varie selon le lieu et la mesure comporte des incertitudes."
      ]
    ]
  },
  {
    "id": "forces",
    "title": "Forces · Prévoir une accélération",
    "goal": "Tracer un bilan de forces et en déduire une accélération signée en une dimension.",
    "prerequisite": "Rappel facultatif : Connaître les unités et savoir additionner des nombres signés.",
    "sections": [
      ["Diagramme des forces et adhérence","Isoler le système avant de sommer les forces extérieures. Sur un sol horizontal sans accélération verticale, N=mg si aucune autre force verticale n’agit. Le frottement statique vérifie |Fₜ|≤μₛN dans le modèle de Coulomb ; il ne vaut pas toujours μₛN. Une roue motrice peut perdre son adhérence si la traction demandée dépasse cette limite."],
      [
        "Isoler le système",
        "Une caisse est poussée sur un sol horizontal. Prenez la caisse comme système. Le poids et la réaction normale agissent verticalement, tandis que la poussée et le frottement ont ici une composante horizontale. Une action exercée par la caisse sur le sol appartient au bilan du sol. [1]"
      ],
      [
        "Projeter les forces",
        "Choisissons la droite positive. Une poussée de 12 N et un frottement de 4 N vers la gauche donnent une résultante horizontale de +8 N. Pour une masse constante de 2 kg, la deuxième loi de Newton donne a = +4 m/s² dans le référentiel inertiel choisi. [1]"
      ],
      [
        "Séparer vitesse et accélération",
        "Une accélération positive peut ralentir momentanément un objet qui se déplace vers la gauche. Si la somme des forces est nulle, la vitesse reste constante dans ce modèle. Le repos est un cas particulier. [1]"
      ]
    ],
    "diagram": [
      "Bilan horizontal de la caisse",
      [
        "Force sur la caisse",
        "Projection"
      ],
      [
        [
          "Poussée",
          "+12 N"
        ],
        [
          "Frottement",
          "−4 N"
        ],
        [
          "Résultante",
          "+8 N"
        ]
      ]
    ],
    "dossier": "Dans [1], identifiez le système étudié dans un exemple résolu et dessinez les seules forces qui agissent sur lui.",
    "activity": "Dans le référentiel inertiel du sol, un chariot de 3 kg avance vers la droite. Il reçoit horizontalement 5 N à droite et 11 N à gauche, sans autre force horizontale. Axe positif à droite : calculez l’accélération horizontale et décrivez l’effet immédiat sur sa vitesse.",
    "correction": "La résultante vaut 5 − 11 = −6 N, d’où −2 m/s². Comme la vitesse initiale est positive, sa norme diminue d’abord.",
    "quiz": [
      "Une résultante nulle implique…",
      [
        "Une vitesse constante.",
        "Une position nécessairement constante.",
        "Une vitesse qui diminue."
      ],
      0,
      "La résultante nulle implique une accélération nulle dans un référentiel inertiel."
    ],
    "seminar": "Pourquoi une collision peut-elle donner des accélérations différentes à deux objets soumis à des forces de même norme ?",
    "review": "À J+2, refaites le bilan. À J+7, inversez le sens de la vitesse initiale et interprétez le résultat.",
    "sources": [
      [
        "OpenStax",
        "University Physics Volume 1, §5.3 · Newton’s Second Law",
        "2016",
        "https://openstax.org/books/university-physics-volume-1/pages/5-3-newtons-second-law",
        "Résultante, masse et accélération."
      ]
    ]
  },
  {
    "id": "energie",
    "title": "Énergie · Relier travail et variation de vitesse",
    "goal": "Calculer une variation d’énergie cinétique et expliquer le rôle d’un travail négatif.",
    "prerequisite": "Rappel facultatif : Leçon Forces et calcul d’un carré.",
    "sections": [
      ["Théorème de l’énergie cinétique","Pour une masse constante en translation, F résultante=m dv/dt. Le produit scalaire par v donne F·v=d(mv²/2)/dt. En intégrant dans le temps, le travail de la résultante égale la variation d’énergie cinétique. Pour un robot complet, ajouter les énergies de rotation pertinentes et distinguer énergie mécanique, énergie électrique et pertes."],
      [
        "Comparer deux états",
        "Pour un objet de masse constante, l’énergie cinétique de translation est K = ½mv². Doubler la norme de la vitesse multiplie K par quatre. Cette quantité décrit l’état du mouvement dans le référentiel choisi. [1]"
      ],
      [
        "Relier le chemin aux forces",
        "Pour une force constante parallèle au déplacement, le travail vaut force × distance, positif si les directions coïncident et négatif si elles sont opposées. Le travail total de toutes les forces sur une particule égale K finale moins K initiale. [1]"
      ],
      [
        "Choisir une méthode",
        "Le bilan des forces permet de calculer l’accélération à un instant. Le bilan des travaux relie la vitesse de départ à celle d’arrivée, y compris dans des cas où les forces changent le long du trajet. Les deux répondent à des questions différentes."
      ]
    ],
    "diagram": [
      "Du trajet à la vitesse finale",
      [
        "Action",
        "Quantité à suivre"
      ],
      [
        [
          "Fixer départ et arrivée",
          "Énergie cinétique initiale."
        ],
        [
          "Additionner les travaux",
          "Variation d’énergie cinétique."
        ],
        [
          "Revenir à la vitesse",
          "Racine carrée de 2K/m."
        ]
      ]
    ],
    "dossier": "Dans l’exemple sur le ralentissement de [1], suivez le signe du travail et le choix des états initial et final.",
    "activity": "Une caisse de 2 kg avance à 4 m/s. Une force opposée constante de 2 N agit sur 3 m. Les autres forces ont un travail nul. Calculez l’énergie cinétique finale et la rapidité correspondante.",
    "correction": "K initiale vaut 16 J. Le travail total vaut −6 J, donc K finale vaut 10 J. La vitesse finale vaut √10 ≈ 3,16 m/s. Le mouvement n’a pas cessé sur cette portion.",
    "quiz": [
      "À masse constante, si la vitesse double, K est multipliée par…",
      [
        "2.",
        "4.",
        "8."
      ],
      1,
      "L’énergie cinétique est proportionnelle au carré de la vitesse."
    ],
    "seminar": "Évaluation de synthèse. À partir du cas de la caisse, comparez les prédictions par bilan des forces et bilan d’énergie. Barème sur 20 : système et axes (4), forces (5), calcul des travaux (5), unités (3), interprétation (3).",
    "review": "À J+2, refaites le calcul sans noter les formules. À J+7, calculez la distance nécessaire pour annuler K avec la même force.",
    "sources": [
      [
        "OpenStax",
        "University Physics Volume 1, §7.3 · Work-Energy Theorem",
        "2016",
        "https://openstax.org/books/university-physics-volume-1/pages/7-3-work-energy-theorem",
        "Travail total et variation d’énergie cinétique."
      ]
    ]
  }
];

const psychologie = [
  {
    id: 'methodes',
    revisionQuestions: [{"kind":"recall","prompt":"Une association entre bruit et baisse de l’attention prouve-t-elle un effet causal ? Proposez un test.","answer":"1. Non : la fatigue peut être associée à la fois au bruit et à la performance.\n2. Répartir aléatoirement les volontaires entre bruit et silence.\n3. Maintenir durée, consignes et difficulté identiques ; compter les cibles correctement repérées.\n4. Comparer les résultats et leur incertitude. Une différence soutient un effet dans ces conditions, sans garantir sa généralisation à toute forme d’attention.","notionIds":["Corrélation et causalité"],"difficulty":"analysis","remediation":"Relire Lire une association et Construire le test ; OpenStax Psychology 2e, §2.3."}], campusSpaces: ["Cabinet de recherche"], title: 'Méthodes · D’une association à un test causal',
    goal: 'Proposer une explication concurrente à une corrélation et concevoir une expérience simple.',
    prerequisite: 'Aucun.',
    sections: [
      ['Définir les variables', 'Pour étudier le lien entre bruit et attention, fixez une mesure observable, par exemple le nombre de cibles repérées en deux minutes. Un résultat concerne la tâche choisie. Sa généralisation à toutes les formes d’attention exige d’autres observations. [1]'],
      ['Lire une association', 'Si, dans un relevé spontané, les personnes exposées au bruit repèrent moins de cibles, la fatigue peut expliquer une partie du lien si les personnes les plus fatiguées travaillent aussi aux heures les plus bruyantes. Une association permet de formuler ces hypothèses. [1]'],
      ['Construire le test', 'Répartir aléatoirement les participants entre silence et bruit aide à équilibrer en moyenne les différences initiales. Même durée, mêmes consignes et même difficulté isolent mieux la manipulation. Il faut ensuite examiner l’ampleur de l’écart, l’incertitude et les limites de la mesure. [1]']
    ],
    diagram: ['Construire une comparaison', ['Étape', 'Choix'], [['Manipulation', 'Bruit ou silence.'], ['Mesure', 'Cibles correctement repérées.'], ['Contrôles', 'Durée et formules de consigne identiques.']]],
    dossier: 'Dans [1], repérez l’exemple d’une troisième variable et identifiez le rôle de l’affectation aléatoire dans la partie consacrée à l’expérience.',
    activity: 'Des étudiants qui fréquentent davantage la bibliothèque obtiennent de meilleures notes. Proposez une explication concurrente et un test à faible enjeu.',
    correction: 'Un intérêt initial pour le cours peut augmenter la fréquentation et les notes. On peut répartir aléatoirement des volontaires entre deux lieux de travail pour une tâche d’étude de même durée, puis mesurer la rétention du même contenu.',
    quiz: ['Que permet l’affectation aléatoire ?', ['Aider à équilibrer les différences initiales.', 'Garantir des résultats identiques.', 'Rendre la mesure inutile.'], 0, 'Elle limite certaines explications concurrentes sans garantir l’égalité sur chaque caractéristique.'],
    seminar: 'Comment tester une hypothèse sur les habitudes d’étude sans faire dépendre les notes de l’expérience ?',
    review: 'À J+2, trouvez une troisième variable. À J+7, transformez une association en protocole testable.',
    sources: [['OpenStax', 'Psychology 2e, §2.3 · Analyzing Findings', '2020', 'https://openstax.org/books/psychology-2e/pages/2-3-analyzing-findings', 'Corrélation, causalité et expérience.']]
  },
  {
    id: 'perception',
    revisionQuestions: [{"kind":"recall","prompt":"Comment isoler l’effet du contexte sur la lecture d’un symbole ambigu ?","answer":"1. Garder la forme centrale identique.\n2. Modifier seulement les voisins : lettres ou nombres.\n3. Contrebalancer l’ordre des présentations entre groupes et garder une consigne neutre.\n4. Comparer les proportions de lectures comme lettre. Une différence soutient un effet du contexte, sans exclure tous les biais de réponse.","notionIds":["Contrôle expérimental"],"difficulty":"application","remediation":"Contrôler l’ordre"}], title: 'Perception · Interpréter un signal en contexte',
    goal: 'Distinguer les indices sensoriels et l’effet du contexte, puis décrire un test qui sépare leurs contributions.',
    prerequisite: 'Rappel facultatif : leçon Méthodes.',
    sections: [
      ['Deux niveaux d’analyse', 'La sensation commence par la détection d’un stimulus par les récepteurs. La perception concerne l’organisation et l’interprétation de ces informations. Reconnaître une forme floue mobilise à la fois ses traits et les catégories déjà connues. [1]'],
      ['Garder le signal constant', 'Imaginez une même forme ambiguë placée entre A et C, puis entre 12 et 14. Le voisinage favorise une lecture comme lettre ou comme nombre. La forme centrale reste fixe. Un changement de lecture renseigne sur l’effet du contexte dans ces conditions.'],
      ['Contrôler l’ordre', 'Voir d’abord une interprétation peut influencer la seconde. Contrebalancer l’ordre entre deux groupes aide à estimer cet effet. Il faut aussi éviter une consigne qui suggère l’interprétation attendue et distinguer une erreur de lecture d’un biais dans la manière de répondre. [1]']
    ],
    diagram: ['Éléments du test', ['Élément', 'Choix'], [['Signal central', 'La même forme ambiguë.'], ['Contexte', 'Lettres ou nombres voisins.'], ['Réponse', 'Identifier la forme centrale.']]],
    dossier: 'Étudiez le schéma de traitement ascendant et descendant dans [1]. Traduisez chaque notion en une question sur l’exemple de la forme ambiguë.',
    activity: 'Écrivez deux versions du protocole avec un ordre opposé et indiquez quel résultat rendrait l’hypothèse de contexte plausible.',
    correction: 'Le groupe 1 voit le contexte lettres puis nombres, le groupe 2 fait l’inverse. Si le même symbole est plus souvent classé comme lettre parmi les lettres dans les deux groupes, l’hypothèse d’un effet du contexte est renforcée.',
    quiz: ['Quel élément doit rester identique pour isoler le contexte ?', ['Les voisins.', 'La forme centrale.', 'Les réponses.'], 1, 'Si le signal change lui aussi, l’effet du contexte ne peut plus être isolé par cette seule comparaison.'],
    seminar: 'Comment distinguer l’effet du contexte de celui d’une consigne qui suggère la réponse ?',
    review: 'À J+2, redessinez le protocole. À J+7, proposez un équivalent sonore.',
    sources: [['OpenStax', 'Psychology 2e, §5.1 · Sensation versus Perception', '2020', 'https://openstax.org/books/psychology-2e/pages/5-1-sensation-versus-perception', 'Traitements ascendant et descendant.']]
  },
  {
    id: 'memoire',
    revisionQuestions: [{"kind":"recall","prompt":"Calculez l’écart de rétention entre 7/12 et 5/12 mots rappelés.","answer":"1. 7÷12×100≈58,3 %.\n2. 5÷12×100≈41,7 %.\n3. Calculer avant arrondi : (7−5)÷12×100≈16,7 points de pourcentage.\n4. Ce résultat fictif individuel ne démontre pas un effet général : difficulté des listes et ordre peuvent intervenir.","notionIds":["Rétention différée"],"difficulty":"application","remediation":"Essayer avec contrôle"}], title: 'Mémoire · Apprendre en se testant',
    goal: 'Comparer rappel actif et relecture à l’aide d’un indicateur de rétention différée.',
    prerequisite: 'Rappel facultatif : leçon Méthodes.',
    sections: [
      ['Distinguer les tâches', 'Reconnaître une réponse dans une liste donne des indices. La restituer sans le document demande une autre opération. Pour comparer deux méthodes de révision, gardez la même tâche finale et le même délai pour les deux conditions. [1]'],
      ['Lire un résultat expérimental', 'Karpicke et Roediger ont étudié l’apprentissage de mots et observé un avantage du rappel répété à un test différé dans les conditions de leur expérience. Leur résultat motive une pratique de révision, avec prudence sur sa généralisation à des tâches complexes comme une démonstration ou une interprétation littéraire. [1]'],
      ['Essayer avec contrôle', 'Formez deux listes de difficulté comparable. Après une étude commune, relisez l’une et essayez de restituer l’autre avant de vérifier vos réponses. Égalisez le temps de pratique. Le lendemain, exigez le même type de rappel pour les deux listes. Un essai individuel sert de démonstration, avec des limites liées au choix des listes et à la répétition.']
    ],
    diagram: ['Comparer à délai constant', ['Moment', 'Relecture', 'Rappel actif'], [['Départ', 'Étude commune', 'Étude commune'], ['Entraînement', 'Relire', 'Restituer puis vérifier'], ['Le lendemain', 'Même test final', 'Même test final']]],
    dossier: 'Lisez le résumé public de [1]. Relevez la nature du matériel et l’ordre des tâches avant d’expliquer la conclusion.',
    activity: 'Résultat fictif : 7 mots sur 12 après rappel actif et 5 sur 12 après relecture. Calculez l’écart en points de pourcentage, puis nommez deux limites.',
    correction: 'L’écart est de 2 mots sur 12, soit environ 16,7 points de pourcentage. La difficulté des listes et l’ordre de révision peuvent l’expliquer en partie. Un individu et deux listes ne suffisent pas pour estimer un effet général.',
    quiz: ['Quel résultat compare directement la rétention ?', ['Une impression de facilité pendant la relecture.', 'Le même test effectué après le même délai.', 'Le nombre de pages parcourues.'], 1, 'Un test différé comparable renseigne directement sur le résultat visé.'],
    seminar: 'Évaluation de synthèse. Concevez une expérience de révision et discutez une explication concurrente. Sur 20 : hypothèse (4), protocole (6), mesure (4), limites (4), clarté (2).',
    review: 'À J+2, rappelez la structure du protocole sans regarder. À J+7, évaluez votre rappel et rectifiez les oublis.',
    sources: [['J. D. Karpicke et H. L. Roediger III', 'The Critical Importance of Retrieval for Learning', '2008', 'https://pubmed.ncbi.nlm.nih.gov/18276894/', 'Résumé public de l’étude expérimentale publiée dans Science.']]
  }
];

Object.assign(firstYearCourses, {
  3: {title: 'Physique · Mesurer et expliquer le mouvement', introduction: 'Passer des mesures aux bilans de forces et d’énergie.', key: 'physique', lessons: physique},
  4: {title: 'Psychologie · Observer et tester', introduction: 'Concevoir des comparaisons sur la perception et la mémoire.', key: 'psychologie', lessons: psychologie}
});

const physicsGuides = {
  'intro-physique': {
    question: 'Comment distinguer une prédiction réussie d’une preuve que le modèle marche toujours ?',
    parts: [[0,'Observer et formuler un modèle'],[4,'Mettre le modèle à l’épreuve']],
    quiz: 3, exercise: [2,3,4], seminar: [3,4,5],
    caseText: 'Données fictives pour dix oscillations à faible amplitude : 9,2 s pour un fil de 20 cm et 17,8 s pour 80 cm. Les périodes correspondantes, 0,92 et 1,78 s, se comparent aux prédictions 0,90 et 1,79 s. Le chronométrage manuel et le repérage du centre de l’objet peuvent contribuer aux écarts. [1]',
    task: 'Un pendule oscille à faible amplitude. Dix oscillations durent 9,2 s avec un fil de 20 cm, et 17,8 s avec un fil de 80 cm (mesures simulées). Le modèle prédit des périodes respectives de 0,90 s et 1,79 s. Calculez les périodes mesurées et les écarts, mesure moins prévision. Expliquez le choix de chronométrer dix oscillations et proposez un contrôle qui distinguerait un effet de longueur d’un effet d’amplitude.',
    answer: 'Les écarts sont +0,02 s et −0,01 s par période. Chronométrer dix périodes réduit l’effet d’un même décalage absolu des instants de départ et d’arrêt sur une période estimée. Il faut comparer les longueurs avec une amplitude similaire, puis varier l’amplitude à longueur fixe. Sans estimation des incertitudes, ces écarts ne quantifient pas à eux seuls la qualité de l’accord.',
    synthesis: 'Un modèle formule une prédiction sous des hypothèses. Une mesure a un protocole et une incertitude. L’accord s’apprécie dans les conditions testées.'
  },
  mesures: {
    question: 'Des mesures très proches peuvent-elles toutes être décalées ?',
    parts: [[0,'Unités et dimensions'],[3,'Dispersion, résolution et biais'],[7,'Documents et mesures de gravité']],
    quiz: 4, exercise: [1,3,4,5], seminar: [3,4,9],
    caseText: 'Exemple fictif de cinq lectures en centimètres : 15,0 ; 15,1 ; 15,2 ; 15,1 ; 15,1. La demi-étendue décrit leur dispersion. Une règle dont le zéro ajoute 0,2 cm à chaque lecture déplacerait la moyenne sans modifier cette dispersion. Le tableau de Tate intégré au cours permet ensuite de comparer ce cas à des données authentiques. [4]',
    task: 'Une même largeur donne cinq lectures simulées : 15,0 ; 15,1 ; 15,2 ; 15,1 ; 15,1 cm. 1. Calculez la moyenne et la demi-étendue (la moitié de l’écart entre le maximum et le minimum), en mètres. 2. La règle ajoute 0,2 cm à chaque mesure, indépendamment de la longueur : donnez les cinq lectures corrigées, puis leur moyenne et leur demi-étendue en mètres. 3. Expliquez comment un étalon de longueur connue permettrait de déceler ce biais.',
    answer: 'Moyenne brute : 75,5 cm ÷ 5 = 15,1 cm = 0,151 m. Demi-étendue : (15,2 − 15,0) ÷ 2 = 0,1 cm = 0,001 m. On soustrait 0,2 cm à chaque lecture : 14,8 ; 14,9 ; 15,0 ; 14,9 ; 14,9 cm. La moyenne corrigée vaut 14,9 cm = 0,149 m et la demi-étendue reste 0,1 cm = 0,001 m. Pour déceler le biais, mesurez avec cette règle un étalon de longueur connue et soustrayez sa longueur de référence à la lecture : le modèle donné prédit un écart de +0,2 cm. Les répétitions seules ne le révèlent pas.',
    synthesis: 'Exprimer le résultat dans une unité connue, quantifier la dispersion et rechercher séparément les biais. La demi-étendue n’est pas un bilan complet d’incertitude.'
  },
  'maths-physicien': {
    question: 'Deux mouvements peuvent-ils avoir la même vitesse moyenne et évoluer différemment ?',
    parts: [[0,'Échelles, proportions et vecteurs'],[4,'Lire une pente et une aire']],
    quiz: 4, exercise: [1,2,4], seminar: [3,4,5],
    caseText: 'Pour t = 0, 1, 2 et 3 s, le modèle A donne 2, 5, 8 et 11 m et le modèle B donne 2, 3, 6 et 11 m. Ces valeurs sont calculées, pas mesurées. Dans A, chaque seconde ajoute 3 m. Dans B, les déplacements successifs sont 1, 3 et 5 m. [2]',
    task: 'À t = 0, 1, 2 et 3 s, le modèle A donne x = 2, 5, 8 et 11 m ; le modèle B donne 2, 3, 6 et 11 m, respectivement. Comparez les pentes sur les trois intervalles d’une seconde puis entre 0 et 3 s. Proposez un instant de mesure permettant de distinguer les modèles et expliquez pourquoi les extrémités seules ne suffisent pas.',
    answer: 'Les pentes de A sont 3, 3 et 3 m/s. Celles de B sont 1, 3 et 5 m/s. L’intervalle total donne 9/3 = 3 m/s dans les deux cas. À 1 s, les positions prédites diffèrent de 2 m. Une mesure suffisamment précise à cet instant peut départager les modèles.',
    synthesis: 'La pente de x(t) est une variation de position par durée. Une pente moyenne peut cacher des changements locaux que des points intermédiaires révèlent.'
  },
  referentiels: {
    question: 'Comment le même objet peut-il être immobile et en mouvement sans contradiction ?',
    parts: [[0,'Choisir un système et un point de vue'],[4,'Transformer les coordonnées']],
    quiz: 2, exercise: [2,3,4], seminar: [2,4,5],
    caseText: 'On choisit les axes du quai A et du train B parallèles et positifs dans le sens du train. Les origines coïncident à t = 0. À t = 3 s, le train roulant uniformément à 2 m/s a déplacé son origine de +6 m dans A. Pour un objet repéré à xA = 8 m, xB = 8 − 6 = 2 m. [1]',
    task: 'Un train B avance uniformément à 2 m/s par rapport au quai A. Axes parallèles orientés dans le sens du train, origines confondues à t = 0. Un sac reste à xB = 2 m. Donnez xA à 0 et 3 s puis les vitesses dans les deux référentiels. Précisez ce qui changerait si les origines ne coïncidaient pas au départ.',
    answer: 'Le sac est à 2 puis 8 m dans A, et reste à 2 m dans B. Les vitesses valent +2 m/s dans A et 0 dans B. Si B était initialement décalé, on ajouterait ce décalage lors du passage de B vers A. La différence des vitesses ne changerait pas.',
    synthesis: 'Une position dépend de l’origine et de l’orientation. Dans le modèle de translation, on retranche la position de l’origine mobile avant de lire la coordonnée relative.'
  },
  'vitesse-acceleration': {
    question: 'Pourquoi une accélération négative peut-elle augmenter la rapidité ?',
    parts: [[0,'Mesurer les variations de position'],[3,'Lire les signes et les graphiques'],[7,'Documents et gravimétrie']],
    quiz: 3, exercise: [1,3,4,5], seminar: [1,3,4,5],
    caseText: 'Sur un axe orienté vers la droite, un mobile a v = −2 m/s à t = 0 et une accélération constante a = −1 m/s². Sa vitesse après 2 s vaut −4 m/s. Il se déplace vers les abscisses décroissantes et sa rapidité passe de 2 à 4 m/s. [1]',
    task: 'Sur un axe orienté vers la droite, le mobile A démarre à −2 m/s et le mobile B à +2 m/s à t = 0. Les deux ont une accélération constante de −1 m/s². Comparez leurs évolutions. Décrivez signes, rapidité et sens du mouvement juste avant puis juste après 2 s.',
    answer: 'Dans le second cas, v = 2 − t en m/s pour t en secondes. Avant 2 s, le mobile avance dans le sens positif en ralentissant. À 2 s sa vitesse s’annule. Après, elle devient négative et sa rapidité augmente. Dans le premier cas, vitesse et accélération négatives font croître la rapidité dès le début.',
    synthesis: 'La rapidité est la norme de la vitesse. Sur un axe, tant que v ne s’annule pas, le signe de v par rapport à celui de a indique si la rapidité croît ou décroît.'
  },
  'prevoir-mouvement': {
    question: 'Comment tester une prévision avec une mesure écartée de l’ajustement ?',
    parts: [[0,'Choisir un modèle de mouvement'],[3,'Prédire, tester et interpréter'],[7,'Documents et mesure expérimentale']],
    quiz: 2, exercise: [1,2,3,4], seminar: [2,3,4,5],
    caseText: 'Série fictive pour t = 0, 1, 2 et 3 s : x = 0, 0,10, 0,40 et 0,90 m. Le modèle x = 0,10 t² conduit à a = 0,20 m/s². À 4 s, la mesure réservée vaut fictivement 1,55 m avec une tolérance illustrative de ±0,06 m. [1]',
    task: 'Aux temps t = 0, 1, 2 et 3 s, on relève x = 0, 0,10, 0,40 et 0,90 m (données simulées). Le modèle candidat est x(t) = (0,10 m/s²)t². À t = 4 s, le relevé indépendant donne 1,55 m, avec un seuil de compatibilité de ±0,06 m pour le résidu. Expliquez pourquoi un mouvement uniforme ne convient pas aux quatre premiers points. Calculez la prévision à 4 s et le résidu mesure moins prévision, puis interprétez avec la tolérance fournie.',
    answer: 'Les déplacements sur des durées égales, 0,10, 0,30 et 0,50 m, varient. La prévision vaut 1,60 m et le résidu vaut −0,05 m. Il reste dans la tolérance illustrative. Le test soutient la compatibilité de ce modèle avec ce point et ne permet pas une extrapolation illimitée.',
    synthesis: 'Expliciter le domaine du modèle, séparer ajustement et test, puis interpréter le résidu en fonction de la précision des mesures.'
  },
  forces: {
    question: 'Comment prévoir l’évolution d’une vitesse à partir des forces sur un système ?',
    parts: [[0,'Identifier le système et projeter les forces'],[2,'Interpréter le signe de l’accélération']],
    quiz: 2, exercise: [0,1,2], seminar: [0,1,2,3],
    extension: ['Appliquer la deuxième loi dans un référentiel inertiel','La relation ΣF = ma vaut pour un système de masse constante dans un référentiel inertiel. On représente les forces extérieures sur le système, puis on les projette sur un axe orienté. Si un chariot de 3 kg reçoit 5 N à droite et 11 N à gauche, la résultante horizontale vaut −6 N en prenant la droite positive. L’accélération vaut −2 m/s². Un chariot avançant vers la droite ralentit tant que sa vitesse reste positive. Une résultante nulle conserve la vitesse, qui peut être non nulle. [1]'],
    caseText: 'Deux chariots isolés des autres forces horizontales se repoussent. Pendant un instant du contact, la force sur A, de 2 kg, vaut +6 N et celle sur B, de 3 kg, vaut −6 N. Les valeurs sont fictives. Chaque force agit sur un système distinct. [1]',
    task: 'Dans le référentiel inertiel du sol, deux chariots se repoussent. À l’instant étudié, la force horizontale sur A (2 kg) vaut +6 N et celle sur B (3 kg) −6 N ; aucune autre force horizontale. Faites le bilan pour chacun, calculez les accélérations, puis expliquez en quoi changer la masse changerait le résultat pour une force donnée.',
    answer: 'A : +6/2 = +3 m/s². B : −6/3 = −2 m/s². Les forces de contact de sens opposés agissent sur deux systèmes distincts et ne s’annulent pas dans le bilan d’un chariot isolé. À force donnée, la norme de l’accélération diminue quand la masse augmente.',
    synthesis: 'Système — objet ou ensemble étudié. Résultante — somme vectorielle des forces extérieures. Dans un référentiel inertiel, l’accélération est orientée comme la résultante.'
  },
  energie: {
    question: 'Comment retrouver la rapidité finale à partir du travail des forces ?',
    parts: [[0,'Comparer les états et les travaux'],[2,'Choisir une méthode de calcul']],
    quiz: 0, exercise: [0,1,2], seminar: [0,1,2,3],
    extension: ['Retrouver le résultat par deux méthodes','Pour une force constante parallèle au déplacement, son travail vaut +Fd si elle est dans le même sens, −Fd si elle est opposée et zéro si elle est perpendiculaire. Le théorème de l’énergie cinétique donne Kf = Ki + ΣW, avec K = mv²/2. Pour une accélération constante en ligne droite, le bilan des forces donne a et l’équation vf² = vi² + 2aΔx donne la même norme finale. Le travail s’exprime en joules, avec 1 J = 1 N·m. [1]'],
    caseText: 'Cas calculé : une caisse de 2 kg se déplace à 4 m/s et subit une force de 2 N opposée au déplacement sur 3 m. Les autres forces sont perpendiculaires à la trajectoire ou de travail nul. Le déplacement reste dans le même sens. [1]',
    task: 'Une caisse de 2 kg se déplace à 4 m/s en ligne droite. Sur 3 m, une force constante de 2 N s’oppose au mouvement ; les autres forces sont perpendiculaires au déplacement et se compensent. Trouvez la rapidité finale par bilan d’énergie puis par bilan des forces et cinématique à accélération constante. Expliquez la signification du travail négatif.',
    answer: 'Ki = 16 J, le travail vaut −6 J et Kf = 10 J, donc la rapidité vaut √10 ≈ 3,16 m/s. La force horizontale nette donne a = −1 m/s². Alors vf² = 16 + 2(−1)×3 = 10 m²/s². Le travail net négatif traduit une baisse d’énergie cinétique.',
    synthesis: 'Travail — contribution d’une force sur un déplacement. Énergie cinétique — mv²/2. Le bilan énergétique fournit une norme de vitesse. Le sens demande une information supplémentaire.'
  },
  ondes: {
    question: 'Comment relier le passage de crêtes à leur distance sur une image ?',
    parts: [[0,'Mesurer l’onde dans le temps et l’espace'],[2,'Distinguer et prévoir les mouvements']],
    quiz: 0, exercise: [0,1], seminar: [0,1,2,3],
    caseText: 'Exemple calculé : une crête parcourt 1,2 m en 0,4 s. Deux crêtes passent devant le même repère à 0,25 s d’intervalle. Un flotteur oscille localement au passage de la vague. [1]',
    task: 'Une crête parcourt 1,2 m en 0,4 s à vitesse constante. À un point fixe, deux crêtes consécutives passent à 0,25 s d’intervalle. Ce point est équipé d’un flotteur oscillant verticalement. Calculez la vitesse de la crête, la fréquence et la longueur d’onde, puis expliquez ce que mesure le flotteur.',
    answer: 'La célérité vaut 3 m/s, la fréquence 4 Hz et la longueur d’onde 0,75 m. Le passage périodique renseigne sur l’oscillation locale, tandis que suivre une crête renseigne sur la propagation.',
    synthesis: 'La période se mesure à position fixe. La longueur d’onde se mesure à instant fixe. La célérité vaut λ/T.'
  },
  relativite: {
    question: 'Quelle horloge mesure le temps propre entre deux événements ?',
    parts: [[0,'Choisir les événements et les horloges'],[2,'Calculer et interpréter une durée']],
    quiz: 0, exercise: [0,1,2], seminar: [0,2,3],
    caseText: 'Exemple idéalisé : deux émissions au même endroit dans un véhicule sont séparées par 8 s sur son horloge. Le véhicule se déplace à 0,60 c par rapport à un référentiel inertiel extérieur. [1]',
    task: 'Deux émissions au même endroit dans un véhicule sont séparées de 8 s sur son horloge. Le véhicule se déplace uniformément à 0,60 c par rapport au référentiel inertiel extérieur. Calculez l’intervalle extérieur entre les émissions et expliquez pourquoi ce calcul ne prédit pas la durée séparant les réceptions à distance.',
    answer: 'Le facteur γ vaut 1,25 et l’intervalle extérieur vaut 10 s. Les durées de propagation peuvent différer entre les deux émissions et leurs réceptions. Ce sont des paires d’événements distinctes.',
    synthesis: 'Une horloge au repos au lieu commun des deux événements mesure leur temps propre. Le calcul dépend des événements choisis et du référentiel.'
  },
  puissance: {
    question: 'Comment comparer deux machines qui fournissent le même travail à des rythmes différents ?',
    parts: [[0,'Calculer la puissance moyenne'],[2,'Préciser le système et les transferts']],
    quiz: 0, exercise: [0,1,2], seminar: [0,1,2],
    caseText: 'Deux appareils fournissent chacun un travail mécanique utile de 900 J. Le premier opère en 15 s, le second en 30 s. Les valeurs sont fictives. [1]',
    task: 'Deux appareils fournissent chacun 900 J de travail mécanique utile ; le premier en 15 s, le second en 30 s. Comparez leurs puissances moyennes utiles et expliquez si vous pouvez déduire des données le pic de puissance ou la consommation électrique.',
    answer: 'Les puissances moyennes sont 60 et 30 W. Une moyenne ne détermine pas la puissance maximale. La consommation électrique exige de connaître la puissance absorbée au cours de l’opération ou de disposer d’un bilan des pertes.',
    synthesis: 'La puissance moyenne rapporte un travail à une durée. Préciser le transfert étudié et distinguer moyenne, maximum et puissance absorbée.'
  }
};

const physicsCycleOneEnrichment=[
  [
    "intro-physique",
    "Modèle et test",
    "Pour un pendule idéal de petite amplitude, T=2π√(L/g). Si L quadruple, T double. Tester cette prédiction avec plusieurs longueurs, sans confondre valeurs calculées et mesurées.",
    "Hypothèse : proposition testable ; modèle : représentation simplifiée ; résidu : observation moins prédiction.",
    "Décrire le protocole, contrôler l’amplitude et comparer les écarts aux incertitudes."
  ],
  [
    "mesures",
    "Incertitude de la moyenne",
    "Pour des mesures indépendantes répétées, s=√(Σ(xᵢ−x̄)²/(n−1)) et uA=s/√n. Pour 10,0 ; 10,2 ; 10,4 cm, x̄=10,2 cm, s=0,2 cm et uA≈0,115 cm. Ce seul calcul ne couvre pas l’étalonnage ni les autres contributions.",
    "Mesurande : grandeur à mesurer ; résolution : plus petite variation perceptible ; incertitude-type : incertitude exprimée sous forme d’écart-type.",
    "Distinguer dispersion et biais ; préciser le modèle de mesure et les contributions avant de combiner les incertitudes."
  ],
  [
    "maths-physicien",
    "Dimensions et vecteurs",
    "Pour x=x₀+v₀t+at²/2, chacun des trois termes est une longueur. Si vₓ=3 et vᵧ=4 m/s, la norme vaut 5 m/s ; les composantes dépendent des axes.",
    "Dimension : nature physique d’une grandeur ; composante : projection sur un axe ; norme : longueur du vecteur.",
    "Vérifier unités, signes et axes, puis rappeler qu’une équation homogène peut rester fausse."
  ],
  [
    "referentiels",
    "Transformation galiléenne",
    "Pour des axes parallèles et un référentiel mobile à vitesse constante U, x′=x−Ut, v′=v−U et a′=a. Si v=5 m/s et U=3 m/s, v′=2 m/s.",
    "Référentiel : cadre de description ; origine : point de référence ; transformation galiléenne : changement de coordonnées classique à vitesse relative constante.",
    "Préciser les axes et hypothèses ; ne pas étendre ces relations aux vitesses relativistes."
  ],
  [
    "vitesse-acceleration",
    "Dériver et interpréter",
    "Pour x(t)=2+3t−t² en mètres, v=3−2t et a=−2 m/s². À t=1,5 s, v=0 ; l’accélération reste négative. Avant cet instant le mobile ralentit, après il accélère en sens opposé.",
    "Vitesse instantanée : dérivée de la position ; accélération : dérivée de la vitesse ; rapidité : norme de la vitesse.",
    "Comparer signes de v et a ; distinguer arrêt instantané et accélération nulle."
  ],
  [
    "prevoir-mouvement",
    "Validation hors ajustement",
    "Données fictives : à t=0,1,2 s, x=0,2,8 m. Le modèle x=2t² prévoit 18 m à 3 s. Une observation indépendante de 17,7 m donne un résidu −0,3 m. Une tolérance fixée à 0,5 m est satisfaite, sans prouver que le modèle est unique.",
    "Ajustement : estimation de paramètres ; prédiction : valeur calculée hors données utilisées ; résidu : observation moins prédiction.",
    "Séparer données d’ajustement et de validation, comparer au seuil annoncé et discuter extrapolation."
  ]
];
for(const [id,title,body,glossary,seminarCorrection] of physicsCycleOneEnrichment){const l=physique.find(x=>x.id===id);if(l){l.sections.push([title,body],['Glossaire complémentaire',glossary]);l.seminarCorrection=seminarCorrection;l.revisionQuestions=[...(l.revisionQuestions||[]),{kind:'recall',prompt:'Expliquer et appliquer : '+title,answer:body+' '+seminarCorrection,notionIds:[title],difficulty:'application',remediation:'Relire '+title}];}}
physique.find(l=>l.id==='mesures').sources.push(['JCGM','Guide pour l’expression de l’incertitude de mesure','2008','https://doi.org/10.59161/JCGM100-2008F','Référence métrologique française répertoriée par BIPM ; concepts de mesure, lien externe uniquement.'],['BIPM','Système international d’unités','s. d.','https://www.bipm.org/en/measurement-units','Page institutionnelle consultée le 1 décembre 2026 ; définitions SI.']);

const physicsCycleOnePracticals=[
  [
    "intro-physique",
    "Calculer les périodes pour L=0,25 et 1,00 m, avec g=9,81 m/s². Comparer leur rapport. Proposer un protocole de mesure de dix oscillations à faible amplitude.",
    "T₁=2π√(0,25/9,81)≈1,003 s ; T₂≈2,006 s. Le rapport vaut 2. Chronométrer dix périodes, répéter et diviser par dix ; maintenir une faible amplitude et mesurer la longueur du pivot au centre de masse. Les résultats calculés ne sont pas des observations."
  ],
  [
    "mesures",
    "Données fictives : 10,0 ; 10,2 ; 10,4 cm. Calculer moyenne, écart-type expérimental et incertitude-type de la moyenne. Ajouter ensuite 0,3 cm à chaque lecture.",
    "Moyenne 10,2 cm ; somme des carrés des écarts 0,08 cm² ; s=√(0,08/2)=0,2 cm ; uA=0,2/√3≈0,115 cm. Après ajout, moyenne 10,5 cm ; s et uA inchangés. Un biais commun ne se révèle pas par la dispersion seule."
  ],
  [
    "maths-physicien",
    "Données fictives : x = 2 ; 5 ; 8 m aux instants respectifs 0 ; 1 ; 2 s. On suppose le mouvement uniforme jusqu’à 4 s. Détermine pente, ordonnée à l’origine et position à 4 s. Vérifie les dimensions.",
    "Pente (8−2)/(2−0)=3 m/s ; origine 2 m ; x=2 m+(3 m/s)t ; à 4 s, x=14 m. Chaque terme est en mètres. L’extrapolation suppose que le mouvement uniforme se poursuit."
  ],
  [
    "referentiels",
    "Un objet se déplace à 5 m/s dans A. B se déplace à 3 m/s dans le même sens. Les axes parallèles sont positifs dans le sens du mouvement, les origines coïncident à t=0 et l’objet part de x=2 m dans A. Calculer les positions à 4 s.",
    "Dans A : x=2+5×4=22 m. Origine B dans A : 3×4=12 m. Dans B : x′=22−12=10 m, v′=2 m/s. Vérification x′=2+2×4. Hypothèses : axes parallèles, vitesses classiques et constantes."
  ],
  [
    "vitesse-acceleration",
    "Un mobile suit x=2+3t−t² (SI). Calculer v et a, déterminer l’instant du changement de sens et le déplacement entre 0 et 3 s.",
    "v=3−2t ; a=−2 m/s². v=0 à 1,5 s et change de signe. x(0)=2 m, x(3)=2 m, déplacement nul. Distance parcourue : 2×(4,25−2)=4,5 m. Ne pas confondre déplacement et distance."
  ],
  [
    "prevoir-mouvement",
    "Données fictives : x=0,2,8 m à t=0,1,2 s. Comparer x=4t et x=2t². Tester la prédiction à 3 s avec une observation indépendante de 17,7 m et une tolérance de 0,5 m.",
    "Le modèle uniforme donne 4 m à 1 s, écart −2 m ; le modèle quadratique reproduit les trois points. À 3 s il prévoit 18 m, résidu −0,3 m, valeur absolue 0,3 m inférieure à la tolérance. Ce test ne prouve ni unicité ni validité universelle."
  ]
];
for(const [id,task,solution] of physicsCycleOnePracticals){const l=physique.find(x=>x.id===id);if(l){l.activity+='\n\nTravail pratique complémentaire : '+task;l.correction+='\n\nCorrigé du travail pratique : '+solution;}}

const physicsCycleOneTransfer=[
  [
    "intro-physique",
    "Modèle et test",
    "Un pendule de 0,36 m est remplacé par un pendule de 0,81 m. Quel rapport des périodes prévoir ?",
    "T₂/T₁=√(0,81/0,36)=1,5. La période augmente de 50 %, à g constant et petite amplitude.",
    "Une mesure contredit cette prédiction. Faut-il rejeter immédiatement le modèle ?",
    "Non. Vérifier longueur effective, amplitude, chronométrage et incertitudes ; répéter puis examiner les limites du modèle."
  ],
  [
    "mesures",
    "Incertitude de la moyenne",
    "Quatre mesures indépendantes ont un écart-type de 0,4 cm. Calculer uA.",
    "uA=s/√n=0,4/2=0,2 cm. Cela ne couvre pas toutes les contributions.",
    "Un instrument ajoute systématiquement 0,5 cm. Répéter cent fois élimine-t-il ce biais ?",
    "Non. La répétition réduit la contribution aléatoire à la moyenne, pas un décalage commun. Examiner l’étalonnage."
  ],
  [
    "maths-physicien",
    "Dimensions et vecteurs",
    "Un vecteur vitesse a pour composantes −6 et 8 m/s. Calculer sa norme.",
    "√(36+64)=10 m/s. La norme est positive, même si une composante est négative.",
    "Pourquoi x=v+t est-il dimensionnellement incorrect ?",
    "Une vitesse et une durée ne peuvent être additionnées pour donner une longueur. Le produit vt a la dimension d’une longueur."
  ],
  [
    "referentiels",
    "Transformation galiléenne",
    "Sur des axes parallèles de même orientation, un objet a une vitesse de −2 m/s dans A, et le repère B se déplace dans A à +4 m/s. Calculer la vitesse de l’objet dans B avec le modèle classique.",
    "v′=v−U=−6 m/s. Les axes sont parallèles et les vitesses classiques.",
    "Pourquoi l’accélération est-elle identique dans deux référentiels en translation uniforme ?",
    "En dérivant v′=v−U, on obtient a′=a car U est constante. Cela ne vaut pas pour un repère accéléré."
  ],
  [
    "vitesse-acceleration",
    "Dériver et interpréter",
    "v(t)=4−2t en SI. Quand la rapidité est-elle minimale ?",
    "À t=2 s, v=0 et |v|=0. L’accélération reste −2 m/s².",
    "Une vitesse négative et une accélération négative signifient-elles un ralentissement ?",
    "Non. Leur même signe implique une augmentation de |v| tant que v reste négative."
  ],
  [
    "prevoir-mouvement",
    "Validation hors ajustement",
    "Une prédiction vaut 12,4 m et une mesure 12,0 m. Calculer le résidu.",
    "Résidu observation moins prédiction =−0,4 m. Sa valeur absolue est 0,4 m.",
    "Pourquoi réserver des données indépendantes pour tester un modèle ?",
    "Un modèle peut reproduire ses données d’ajustement sans bien prédire de nouvelles observations. Un test indépendant évalue cette capacité, dans le domaine étudié."
  ]
];
for(const [id,notion,p1,a1,p2,a2] of physicsCycleOneTransfer){const l=physique.find(x=>x.id===id);if(l){l.revisionQuestions=[...(l.revisionQuestions||[]),{kind:'recall',prompt:p1,answer:a1,notionIds:[notion],difficulty:'application',remediation:'Relire '+notion},{kind:'recall',prompt:p2,answer:a2,notionIds:[notion],difficulty:'analysis',remediation:'Relire '+notion}];}}

// Psychologie I : nouveaux identifiants, préservation des leçons historiques.
const psychologyCycleOneNew=[
  {
    "id": "intro-psychologie",
    "title": "La psychologie comme science",
    "goal": "Distinguer observation, hypothèse et prédiction.",
    "prerequisite": "Rappel facultatif : démarche expérimentale.",
    "sections": [
      [
        "Introduction",
        "Parcours universitaire : 1 h 30 à 2 h."
      ],
      [
        "Objet de la psychologie",
        "Étudier les comportements et les processus mentaux au moyen de méthodes explicites."
      ],
      [
        "Opérationnalisation",
        "Transformer un concept comme la concentration en indicateur observable, sans assimiler cet indicateur au concept entier."
      ],
      [
        "Éthique",
        "Une démonstration pédagogique doit rester volontaire, sans collecte de données sensibles ni diagnostic."
      ]
    ],
    "diagram": [
      "Démarche",
      [
        "Étape",
        "Question"
      ],
      [
        [
          "Hypothèse",
          "Que prévoit-on ?"
        ],
        [
          "Mesure",
          "Quel indicateur ?"
        ],
        [
          "Interprétation",
          "Quelles limites ?"
        ]
      ]
    ],
    "dossier": "Consulter la référence et identifier le chapitre pertinent ; distinguer définition et exemple.",
    "activity": "Proposer deux indicateurs de concentration.",
    "correction": "Nombre de cibles détectées et erreurs de sélection ; ces mesures décrivent une tâche, pas une capacité générale.",
    "quiz": [
      "Qu’est-ce qu’une hypothèse testable ?",
      [
        "Une proposition associée à des observations susceptibles de la contredire",
        "Une opinion irréfutable",
        "Un diagnostic"
      ],
      0,
      "Nombre de cibles détectées et erreurs de sélection ; ces mesures décrivent une tâche, pas une capacité générale."
    ],
    "seminar": "Proposer une comparaison contrôlée et discuter une explication concurrente.",
    "review": "À J+2, restituer les définitions ; à J+7, proposer un exemple nouveau.",
    "sources": [
      [
        "OpenStax",
        "Psychology 2e",
        "2020",
        "https://openstax.org/books/psychology-2e/pages/preface",
        "Manuel universitaire ; référence générale, sections détaillées à vérifier."
      ]
    ]
  },
  {
    "id": "attention",
    "title": "Attention · Sélectionner les informations",
    "goal": "Distinguer sélection attentionnelle et détection.",
    "prerequisite": "Rappel facultatif : démarche expérimentale.",
    "sections": [
      [
        "Introduction",
        "Parcours universitaire : 1 h 30 à 2 h."
      ],
      [
        "Sélection",
        "La présence d’un signal ne garantit pas sa perception consciente."
      ],
      [
        "Mesurer",
        "Comparer les cibles repérées et les fausses alarmes dans deux conditions de tâche."
      ],
      [
        "Limites",
        "Une différence de performance peut aussi refléter la difficulté, la stratégie ou la fatigue."
      ]
    ],
    "diagram": [
      "Démarche",
      [
        "Étape",
        "Question"
      ],
      [
        [
          "Hypothèse",
          "Que prévoit-on ?"
        ],
        [
          "Mesure",
          "Quel indicateur ?"
        ],
        [
          "Interprétation",
          "Quelles limites ?"
        ]
      ]
    ],
    "dossier": "Consulter la référence et identifier le chapitre pertinent ; distinguer définition et exemple.",
    "activity": "Sur 20 cibles, 16 sont détectées en condition A et 12 en B. Calculer les taux.",
    "correction": "16/20=80 %, 12/20=60 %, écart de 20 points. Examiner aussi les fausses alarmes et l’ordre des tâches.",
    "quiz": [
      "Que mesure directement le taux de détection ?",
      [
        "La performance dans la tâche",
        "Toute l’intelligence",
        "Un diagnostic clinique"
      ],
      0,
      "16/20=80 %, 12/20=60 %, écart de 20 points. Examiner aussi les fausses alarmes et l’ordre des tâches."
    ],
    "seminar": "Proposer une comparaison contrôlée et discuter une explication concurrente.",
    "review": "À J+2, restituer les définitions ; à J+7, proposer un exemple nouveau.",
    "sources": [
      [
        "OpenStax",
        "Psychology 2e",
        "2020",
        "https://openstax.org/books/psychology-2e/pages/5-summary",
        "Manuel universitaire ; référence générale, sections détaillées à vérifier."
      ]
    ]
  },
  {
    "id": "mecanismes-memoire",
    "title": "Mémoire · Encodage et récupération",
    "goal": "Distinguer encodage, conservation et récupération.",
    "prerequisite": "Rappel facultatif : démarche expérimentale.",
    "sections": [
      [
        "Introduction",
        "Parcours universitaire : 1 h 30 à 2 h."
      ],
      [
        "Opérations",
        "L’encodage transforme une information en représentation exploitable ; la récupération permet son utilisation ultérieure."
      ],
      [
        "Mesures",
        "Rappel libre et reconnaissance imposent des exigences différentes."
      ],
      [
        "Interprétation",
        "Un oubli apparent peut dépendre des indices disponibles au moment du test. Une réponse correcte ne révèle pas à elle seule le mécanisme responsable."
      ]
    ],
    "diagram": [
      "Démarche",
      [
        "Étape",
        "Question"
      ],
      [
        [
          "Hypothèse",
          "Que prévoit-on ?"
        ],
        [
          "Mesure",
          "Quel indicateur ?"
        ],
        [
          "Interprétation",
          "Quelles limites ?"
        ]
      ]
    ],
    "dossier": "Consulter la référence et identifier le chapitre pertinent ; distinguer définition et exemple.",
    "activity": "Comparer un rappel libre à un test de reconnaissance.",
    "correction": "Utiliser des listes comparables et un délai identique ; comparer les résultats sans conclure que les deux tâches mesurent la même opération.",
    "quiz": [
      "Quel test fournit des options de réponse ?",
      [
        "Reconnaissance",
        "Rappel libre",
        "Aucun"
      ],
      0,
      "Utiliser des listes comparables et un délai identique ; comparer les résultats sans conclure que les deux tâches mesurent la même opération."
    ],
    "seminar": "Proposer une comparaison contrôlée et discuter une explication concurrente.",
    "review": "À J+2, restituer les définitions ; à J+7, proposer un exemple nouveau.",
    "sources": [
      [
        "OpenStax",
        "Psychology 2e",
        "2020",
        "https://openstax.org/books/psychology-2e/pages/preface",
        "Manuel universitaire ; référence générale, sections détaillées à vérifier."
      ]
    ]
  }
];
psychologie.splice(2, 0, psychologyCycleOneNew[2]);

/* Psychologie I : enrichissement des fondements, identifiants historiques conservés. */
const psychologyCycleOneEnrichment=[
['methodes','Évaluer une différence expérimentale','Données fictives : 18 participants sur 30 réussissent une tâche en silence, contre 12 sur 30 avec bruit. Les proportions sont 60 % et 40 %, soit 20 points de pourcentage de différence. Cet écart descriptif ne suffit pas à établir sa précision ni sa généralisation.','Variable indépendante : facteur manipulé ; variable dépendante : résultat mesuré ; facteur de confusion : facteur susceptible de brouiller une association.','Utiliser une tâche sans conséquence scolaire, obtenir le consentement, répartir aléatoirement les volontaires, égaliser le temps de travail et mesurer la rétention avec un test commun. Discuter les biais et le droit de retrait.'],
['perception','Signal, contexte et décision','Données fictives : un symbole identique est classé comme lettre dans 24 réponses sur 30 en contexte alphabétique, contre 9 sur 30 en contexte numérique. Les proportions sont 80 % et 30 %. Le contraste est de 50 points. Il ne permet pas à lui seul de localiser le mécanisme dans le traitement perceptif plutôt que dans la décision.','Sensation : détection sensorielle ; perception : organisation et interprétation ; contrebalancement : variation organisée de l’ordre des conditions.','Croiser contexte et formulation de consigne dans quatre conditions, conserver le symbole identique, comparer les proportions et discuter un éventuel biais de réponse.'],
['memoire','Rétention et performance immédiate','Une performance élevée pendant la pratique ne garantit pas une bonne rétention différée. Pour comparer rappel et relecture, égaliser le temps, contrebalancer les listes et utiliser un test final commun. L’étude de Karpicke et Roediger (2008) porte sur un apprentissage de vocabulaire ; elle ne démontre pas un avantage universel pour toutes les tâches. [1]','Encodage : acquisition de l’information ; récupération : accès à une information mémorisée ; rétention : maintien évalué après un délai.','Hypothèse : le rappel répété améliore le résultat différé. Répartir les listes et conditions, contrôler le temps, mesurer la proportion de mots rappelés après un délai identique, discuter difficulté, ordre et généralisation.']
];
for(const [id,title,body,glossary,seminarCorrection] of psychologyCycleOneEnrichment){
 const l=psychologie.find(x=>x.id===id);
 l.sections.push([title,body],['Glossaire complémentaire',glossary]);
 l.seminarCorrection=seminarCorrection;
 l.revisionQuestions=[...(l.revisionQuestions||[]),{kind:'recall',prompt:'Expliquer et appliquer : '+title,answer:body+' '+seminarCorrection,notionIds:[title],difficulty:'analysis',remediation:'Relire '+title}];
}

const psychologyNewLessons=[
{id:'intro-psychologie',title:'La psychologie comme science',goal:'Distinguer hypothèse, observation et théorie.',prerequisite:'Aucun.',sections:[['Objet et méthode','La psychologie scientifique étudie les comportements et les processus mentaux au moyen de méthodes explicites. Une théorie organise des observations et produit des hypothèses testables.'],['Opérationnaliser','Pour étudier la concentration, définir une tâche et un indicateur observable, sans assimiler cet indicateur à toute la concentration.'],['Limites','Une observation isolée ne suffit pas à établir une loi générale. La réplication et la convergence de méthodes renforcent les conclusions.'],['Glossaire','Hypothèse : proposition testable ; théorie : cadre explicatif ; opérationnalisation : traduction d’un concept en mesure.']],activity:'Transformer « le sommeil aide à apprendre » en hypothèse testable.',correction:'Définir une durée de sommeil observée, une tâche commune et un test différé. Contrôler les connaissances initiales et discuter les facteurs de confusion ; ne pas imposer de privation de sommeil.',quiz:['Une théorie scientifique est-elle une simple opinion ?',['Oui','Non, elle organise des résultats et permet des tests'],1,'Une théorie doit être confrontée aux observations.'],seminar:'Pourquoi une mesure ne résume-t-elle pas un processus mental ?',seminarCorrection:'Une mesure opérationnalise une partie du concept. Comparer plusieurs tâches et discuter validité, fidélité et contexte.',sources:[['OpenStax','Psychology 2e','2020','https://openstax.org/books/psychology-2e/pages/1-introduction','Introduction générale.']]},
{id:'attention',title:'Attention et ressources cognitives',goal:'Comparer sélection attentionnelle et partage des ressources.',prerequisite:'Méthodes et perception.',sections:[['Sélection','Une tâche peut exiger de sélectionner une cible parmi des distracteurs. La performance dépend notamment des consignes et de la difficulté.'],['Double tâche','Comparer une tâche seule à la même tâche accompagnée d’une seconde activité. Une baisse de performance peut signaler une interférence. Plusieurs mécanismes peuvent la produire selon les tâches [2].'],['Cas fictif','Une personne détecte 18 cibles sur 20 seule et 14 sur 20 en double tâche : 90 % contre 70 %, soit 20 points de différence.'],['Glossaire','Attention sélective : priorité donnée à certaines informations ; interférence : perturbation entre tâches.']],activity:'Proposer une comparaison simple et calculer la différence du cas fictif.',correction:'18/20=90 % ; 14/20=70 % ; différence de 20 points. Contrebalancer l’ordre, garder les cibles comparables et mesurer aussi la seconde tâche.',quiz:['Que faut-il contrôler ?',['La difficulté des tâches','La couleur des chaussures'],0,'Une différence de difficulté peut brouiller la comparaison.'],seminar:'Une baisse en double tâche prouve-t-elle une limite universelle ?',seminarCorrection:'Non. Examiner difficulté, stratégies, entraînement, ordre et compromis entre vitesse et précision.',sources:[['OpenStax','Psychology 2e','2020','https://openstax.org/books/psychology-2e/pages/5-1-sensation-versus-perception','Attention et perception.']]},
{id:'apprentissage',title:'Apprentissage et stratégies de mémorisation',goal:'Concevoir un programme de rappel espacé avec retour correctif.',prerequisite:'Mémoire.',sections:[['Rappel','Tenter de restituer une information avant de consulter la réponse. Corriger ensuite les erreurs.'],['Espacement','Répartir les occasions de pratique dans le temps. Le délai pertinent dépend de la tâche et de l’horizon de rétention.'],['Évaluer','Comparer les méthodes à temps de pratique égal et avec un test différé commun. Ne pas confondre facilité ressentie et rétention.'],['Glossaire','Rappel actif : récupération sans réponse visible ; espacement : distribution temporelle de la pratique.']],activity:'Construire un planning sur sept jours pour douze notions.',correction:'Étudier à J1, rappeler et corriger à J2, J4 et J7. Adapter les reprises aux erreurs. Ce calendrier est un exemple à adapter au délai de rétention visé [2].',quiz:['Quel indicateur mesure la rétention ?',['Le sentiment de facilité','Un test différé commun'],1,'Le test mesure la performance à un délai défini.'],seminar:'Comment comparer deux calendriers de révision ?',seminarCorrection:'Égaliser le temps total, répartir les contenus, contrôler les connaissances initiales et utiliser un test commun au même délai.',sources:[['Karpicke et Roediger','The Critical Importance of Retrieval for Learning','2008','https://pubmed.ncbi.nlm.nih.gov/18276894/','Étude du rappel répété ; ne démontre pas à elle seule un calendrier optimal.']]}
];
for (const lesson of psychologyNewLessons.slice(0, 2)) {
 const previous = psychologyCycleOneNew.find(item => item.id === lesson.id);
 lesson.diagram = previous.diagram;
 lesson.dossier = previous.dossier;
 lesson.review = previous.review;
 lesson.sections.push(previous.sections[3]);
}
for(const l of psychologyNewLessons){l.revisionQuestions=[{kind:'recall',prompt:l.activity,answer:l.correction,notionIds:[l.title],difficulty:'application',remediation:'Relire le cours'},{kind:'recall',prompt:l.seminar,answer:l.seminarCorrection,notionIds:[l.title],difficulty:'analysis',remediation:'Revoir les limites'}];}
psychologie.unshift(psychologyNewLessons[0]);
psychologie.splice(psychologie.findIndex(l=>l.id==='memoire'),0,psychologyNewLessons[1]);
psychologie.push(psychologyNewLessons[2]);

const psychologyPracticals=[
['intro-psychologie','Deux tâches de concentration donnent des scores différents. Proposer deux explications et un contrôle.','1. Distinguer le concept des indicateurs. 2. Examiner difficulté et familiarité des tâches. 3. Comparer plusieurs mesures avec des consignes standardisées. 4. Ne pas conclure à une absence de concentration.','Pourquoi une mesure reproductible peut-elle manquer de validité ?','Elle peut mesurer régulièrement un autre phénomène que le concept visé.'],
['methodes','Données fictives : 18/30 réussites en silence, 12/30 avec bruit. Calculer le contraste et proposer un protocole.','1. 18/30=60 %. 2. 12/30=40 %. 3. Différence de 20 points. 4. Répartir aléatoirement les volontaires, standardiser la tâche et estimer l’incertitude. Une différence descriptive ne suffit pas à établir un effet général.','La randomisation garantit-elle des groupes identiques ?','Non, elle équilibre les différences en moyenne, pas nécessairement dans chaque échantillon.'],
['perception','Données fictives : 24/30 lectures comme lettre en contexte alphabétique, 9/30 en contexte numérique. Calculer et interpréter.','1. 24/30=80 %. 2. 9/30=30 %. 3. Écart de 50 points. 4. Maintenir le stimulus constant et contrebalancer l’ordre. Le résultat ne distingue pas à lui seul perception et décision.','Pourquoi garder la forme centrale identique ?','Pour éviter de confondre effet du contexte et modification du signal.'],
['attention','Données fictives : 18/20 cibles détectées seul et 14/20 en double tâche. Proposer un contrôle supplémentaire.','1. 90 % contre 70 %. 2. Écart de 20 points. 3. Mesurer aussi la performance secondaire et les temps de réponse. 4. Contrebalancer l’ordre et discuter les stratégies.','Pourquoi mesurer la seconde tâche ?','Une personne peut préserver la première performance en sacrifiant la seconde.'],
['memoire','Données fictives : 9/15 mots rappelés après récupération active et 6/15 après relecture. Calculer le contraste.','1. 9/15=60 %. 2. 6/15=40 %. 3. Écart de 20 points. 4. Égaliser temps et délai, contrebalancer les listes. Ne pas extrapoler à toutes les formes de mémoire.','Pourquoi un test immédiat ne suffit-il pas ?','Il ne mesure pas directement la rétention au délai visé.'],
['apprentissage','Comparer quatre séances de dix minutes réparties sur une semaine à une séance de quarante minutes.','1. Temps total identique : 40 minutes. 2. Garder matériel et feedback comparables. 3. Fixer un délai commun depuis la dernière pratique. 4. Mesurer la rétention et discuter les différences de calendrier.','Pourquoi contrôler le délai depuis la dernière pratique ?','Pour éviter de confondre espacement et récence de la dernière séance.']
];
for(const [id,task,answer,prompt,response] of psychologyPracticals){const l=psychologie.find(x=>x.id===id);l.activity+='\n\nTravail pratique complémentaire : '+task;l.correction+='\n\nCorrigé détaillé : '+answer;l.revisionQuestions=[...(l.revisionQuestions||[]),{kind:'recall',prompt:task,answer,notionIds:[l.title],difficulty:'application',remediation:'Reprendre le travail pratique'},{kind:'recall',prompt,answer:response,notionIds:[l.title],difficulty:'analysis',remediation:'Revoir les limites du protocole'}];}

/* Psychologie I : notions et corrigés consultables dans la leçon. */
const psychologyCycleOneSeminars = [
  [
    "intro-psychologie",
    "Opérationnalisation : choix d’un indicateur observable pour étudier un concept. Fidélité : cohérence des mesures répétées.",
    "Comparer cibles détectées et fausses alarmes : répondre plus souvent peut augmenter les deux. Garder les consignes identiques et ajouter une tâche différente. Un score reproductible peut surtout mesurer la vitesse de réponse. Indiquer quelle observation affaiblirait chacune des interprétations."
  ],
  [
    "methodes",
    "Affectation aléatoire : répartition des volontaires par tirage au sort entre conditions. Facteur de confusion : facteur qui varie avec la condition et peut influer sur le résultat.",
    "Prévoir un effet du lieu d’étude sur le rappel différé. Recruter des volontaires, garantir le droit de retrait, travailler sur des supports sans incidence scolaire et répartir au hasard. Égaliser contenu, durée et délai. Comparer les résultats à un test commun, avec leur incertitude. Si les personnes avaient choisi leur groupe, leurs connaissances ou leur motivation pourraient aussi expliquer l’écart."
  ],
  [
    "perception",
    "Contrebalancement : répartition organisée des ordres de présentation. Biais de réponse : préférence pour une option indépendamment de la discrimination du signal.",
    "Croiser contexte alphabétique ou numérique et consigne neutre ou suggestive. Utiliser le même symbole dans les quatre conditions et équilibrer l’ordre. Comparer les effets du contexte sous chaque consigne. Si l’écart dépend de la consigne, envisager une interaction. Un classement en lettre ou en chiffre laisse ouverte la contribution respective de l’interprétation perceptive et de la décision."
  ],
  [
    "attention",
    "Double tâche : réalisation de deux activités pendant une période commune. Fausse alarme : réponse positive quand la cible est absente.",
    "Comparer les performances seules et simultanées pour les deux tâches. Examiner cibles détectées, fausses alarmes et temps de réponse. Équilibrer l’ordre et varier les consignes de priorité. Une baisse limitée à une consigne peut refléter une stratégie. Proposer une répétition à une autre difficulté avant de généraliser."
  ],
  [
    "mecanismes-memoire",
    "Rappel libre : restitution sans liste de réponses proposées. Reconnaissance : identification d’éléments déjà présentés parmi des options.",
    "Répartir deux listes comparables entre les formats et équilibrer l’attribution des listes et l’ordre des conditions. Maintenir le même délai. Relever les mots rappelés et les intrusions, puis les reconnaissances correctes et les fausses alarmes. Une réussite supérieure en reconnaissance peut tenir aux indices ou aux réponses devinées. Expliquer comment la ressemblance des distracteurs pourrait modifier le résultat."
  ],
  [
    "memoire",
    "Rétention différée : performance mesurée après un intervalle défini. Indice de récupération : information disponible au test qui facilite l’accès à une réponse mémorisée.",
    "Sur 20, notions et question (5) : distinguer rappel actif et relecture, puis prédire le résultat au test différé. Comparaison et mesures (6) : répartir les listes entre les méthodes, équilibrer l’ordre et égaliser le temps, le feedback et le délai. Prédiction ou interprétation (5) : comparer les proportions rappelées au test final commun et relier le résultat à la prédiction. Limites (4) : examiner la difficulté des listes, les acquis initiaux et la généralisation à d’autres tâches."
  ],
  [
    "apprentissage",
    "Espacement : répartition des séances dans le temps. Pratique massée : regroupement des séances sur une période courte. Rappel actif : tentative de restitution avant de consulter la réponse.",
    "Comparer des séances distribuées et massées à temps total égal. Répartir les contenus, contrôler les acquis initiaux et prévoir le même feedback. Placer le test commun au même délai après la dernière séance. Discuter l’intervalle entre séances et la durée totale du calendrier. La synthèse de Cepeda et ses collègues indique que l’intervalle favorable dépend notamment du délai visé pour le test de rappel verbal."
  ]
];
const memoryMechanisms = psychologie.find(lesson => lesson.id === 'mecanismes-memoire');
memoryMechanisms.seminar = 'Comment comparer le rappel libre et la reconnaissance en tenant compte des indices et du hasard ?';
memoryMechanisms.sources = [
 ['OpenStax','Psychology 2e, §8.1 · How Memory Functions','2020','https://openstax.org/books/psychology-2e/pages/8-1-how-memory-functions','Encodage, stockage, rappel et reconnaissance.']
];
const psychologyLearning = psychologie.find(lesson => lesson.id === 'apprentissage');
psychologyLearning.dossier = 'Dans la synthèse de Cepeda et ses collègues [2], distinguez l’intervalle entre deux séances du délai avant le test. Expliquez pourquoi un calendrier comparé sur un test de rappel verbal à une semaine pourrait donner un résultat différent à un mois.';
psychologyLearning.sources.push(
 ['Cepeda et al.','Distributed practice in verbal recall tasks: A review and quantitative synthesis','2006','https://pubmed.ncbi.nlm.nih.gov/16719566/','Méta-analyse centrée sur des tâches de rappel verbal.']
);
for (const [id, glossary, correction] of psychologyCycleOneSeminars) {
 const lesson = psychologie.find(item => item.id === id);
 lesson.sections.push(['Notions du séminaire', glossary]);
 lesson.seminarCorrection = correction;
}

psychologie.find(lesson => lesson.id === 'intro-psychologie').sources.push(
 ['OpenStax','Psychology 2e, §2.4 · Ethics','2020','https://openstax.org/books/psychology-2e/pages/2-4-ethics','Consentement éclairé et retrait dans le cadre présenté par le manuel.']
);
psychologie.find(lesson => lesson.id === 'attention').sources.push(
 ['H. Pashler','Dual-task interference in simple tasks: data and theory','1994','https://pubmed.ncbi.nlm.nih.gov/7972591/','Résumé de revue. Les tâches simples expérimentales illustrent plusieurs formes d’interférence.']
);


// V0.60.1 : TD de physique, données pédagogiques fictives.
for (const [id, title, prompt, answer] of [["intro-physique","Pendule et modèle","Pour L=0,25 m et g=9,81 m/s², prévoir la période puis proposer un contrôle. Indice : T=2π√(L/g).","T≈1,003 s ; chronométrer plusieurs oscillations à faible amplitude, comparer la moyenne par oscillation à la prédiction. Ne pas présenter la prédiction comme une mesure."],["mesures","Unités et biais","Une référence de 50 mm donne 51, 52, 53 mm. Convertir la moyenne en mètres et calculer le biais estimé. Indice : moyenne moins référence.","Moyenne 52 mm=0,052 m ; biais +2 mm. Écart-type échantillonnal 1 mm. Ne pas confondre biais et dispersion."],["maths-physicien","Travail et produit scalaire","Une force constante de 10 N fait un angle de 60° avec un déplacement de 2 m. Indice : projeter la force.","W=10×2×cos 60°=10 J. La composante perpendiculaire ne travaille pas."],["referentiels","Composition des vitesses","Un chariot avance à 0,4 m/s par rapport au sol. Un objet avance à 0,1 m/s dans le même sens par rapport au chariot. Indice : addition vectorielle galiléenne.","0,5 m/s par rapport au sol. Si le mouvement relatif est opposé, 0,3 m/s."],["vitesse-acceleration","Accélération centripète","Une roue de rayon 0,04 m tourne à 5 rad/s. Calculer vitesse périphérique et accélération centripète. Indice : v=rω.","v=0,20 m/s ; a=v²/r=1 m/s² vers le centre. La norme de la vitesse constante n’implique pas une accélération nulle."],["prevoir-mouvement","Freinage idéal","Un mobile à 0,3 m/s ralentit à accélération constante −0,6 m/s². Calculer durée et distance jusqu’à immobilité. Indice : résoudre v=0.","t=0,5 s ; d=0,3×0,5−0,6×0,5²/2=0,075 m. Exclut latence et variations d’adhérence ; ne garantit pas un arrêt réel."],["forces","Adhérence et pente","Un bloc de 2 kg repose sur une pente de 10°, μs=0,25, g=9,81 m/s². Peut-il rester immobile ? Indice : comparer mg sin θ et μs mg cos θ.","Effort tangent ≈3,41 N ; normale ≈19,32 N ; limite statique ≈4,83 N. Équilibre possible dans ce modèle ; frottement effectif 3,41 N et non 4,83 N."],["energie","Bilan énergétique","Un mobile de 2 kg passe de 0 à 0,5 m/s. Le travail moteur vaut 0,40 J. Calculer la variation d’énergie cinétique de translation et le travail des autres forces dans un modèle ponctuel. Indice : théorème de l’énergie cinétique.","ΔEc=0,25 J ; autres travaux −0,15 J. Le modèle néglige l’énergie de rotation ; ne pas assimiler le travail moteur à l’énergie électrique."]]) {
 const l=physique.find(x=>x.id===id);
 if(l) l.revisionQuestions=[...(l.revisionQuestions||[]),{kind:'recall',prompt:'TD · '+title+' : '+prompt,answer,notionIds:[title],difficulty:'application',remediation:'Reprendre les hypothèses, les unités et le corrigé.'}];
}
