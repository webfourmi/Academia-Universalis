registerA1CharterInstaller(()=>installEditorialChapters(physique,{
 'oscillations-pendules':{
  practiceQuizContext:'On mesure la période d’un pendule simple de faible amplitude pour plusieurs longueurs L. On cherche quelle grandeur issue de ces mesures serait directement proportionnelle à L.',
  sections:{
   'Ce qui fait revenir l’oscillateur':`Écarte d’un petit angle une masse suspendue à un fil et lâche-la sans élan. Une composante de son poids l’accélère vers la verticale. Lorsqu’elle passe par ce point, la composante tangentielle est nulle à cet instant, mais la masse a déjà pris de la vitesse. Elle poursuit sa course. Sur l’autre côté, le poids la freine puis la ramène. L’oscillation naît de l’action de rappel du poids et de l’inertie de la masse.

Dans le modèle du pendule simple, une masse ponctuelle m est au bout d’un fil tendu de longueur L et de masse négligeable. Pour un angle θ compté depuis la verticale, la composante tangentielle du poids est −mg sin θ. Le déplacement le long de l’arc vaut Lθ, avec θ en radians. Une double dérivation par rapport au temps donne l’accélération tangentielle Lθ″. La deuxième loi de Newton donne alors mLθ″ = −mg sin θ. On peut simplifier par la masse. À petit angle exprimé en radians, sin θ ≈ θ, donc θ″ ≈ −(g/L)θ. La solution oscille avec une pulsation ω=√(g/L), en radians par seconde. En effet, dériver deux fois une fonction cos(ωt) la multiplie par −ω². [1]`,
   'Distinguer amplitude, période et fréquence':`L’amplitude est ici l’écart angulaire maximal à la verticale. La période T est le temps d’un cycle complet. On peut la mesurer entre deux extrema successifs du même côté ou entre deux passages à la verticale dans le même sens. Les passages aller et retour à la verticale se ressemblent sur une image fixe, mais ont des vitesses opposées. Ils sont séparés d’une demi-période. La fréquence f=1/T compte les cycles par seconde en hertz. La pulsation ω est l’avancement de la phase par seconde. Un cycle avance de 2π radians, donc T=2π/ω. [1]`,
   'Prédire ce que change la longueur':`Avec L=1 m et g≈9,81 m/s², T=2π√(L/g)≈2,0 s et f≈0,50 Hz. Depuis l’extrémité gauche, la masse atteint l’extrémité droite en environ 1,0 s puis revient à gauche en environ 2,0 s. Avec L=0,25 m dans les mêmes conditions, la période est divisée par deux. Mesurer T² pour plusieurs longueurs et tracer T² en fonction de L permet de contrôler la pente 4π²/g du modèle. En pratique, mesurer la durée de plusieurs oscillations et diviser par leur nombre réduit l’influence d’une erreur de déclenchement sur chaque période.

À grande amplitude, le remplacement de sin θ par θ devient insuffisant. Les frottements dissipent de l’énergie et peuvent faire diminuer l’amplitude au fil des oscillations. Une variation mesurée de période doit donc se comparer à l’amplitude de départ, à la mesure de la longueur et aux incertitudes du chronométrage. [1]`
  },
  questions:[
   ['Deux passages successifs à la verticale en sens opposés sont espacés de 0,75 s. Quelle est la période dans le modèle idéal ?', ['1,50 s','0,75 s','3,00 s'],0,'Ces passages sont séparés d’une demi-période. Un passage avec le même sens marque le retour à l’état initial.','Distinguer amplitude, période et fréquence'],
   ['La longueur d’un pendule de faible amplitude passe de 1,00 à 0,25 m, à gravité identique. Quel changement de période le modèle prévoit-il ?', ['Elle est divisée par quatre.','Elle est divisée par deux.','Elle double.'],1,'Le rapport des périodes est la racine du rapport des longueurs : √0,25 = 0,50.','Prédire ce que change la longueur'],
   ['Au premier passage à la verticale après le lâcher d’un pendule idéal, pourquoi la masse dépasse-t-elle le point d’équilibre ?', ['La composante tangentielle du poids y est maximale.','Sa vitesse est nulle à la verticale.','Elle arrive avec une vitesse non nulle et poursuit son mouvement.'],2,'Elle a accéléré pendant la descente. À la verticale, la composante tangentielle du poids s’annule à cet instant.','Ce qui fait revenir l’oscillateur']
  ]
 },
 ondes:{
  sections:{
   'La vague voyage sans emporter tout le milieu':`Tends par la pensée une corde horizontale et marque un point de la corde. Quand on imprime un mouvement vertical à une extrémité, une bosse apparaît, puis se transmet d’un voisinage au suivant. Le point marqué monte et redescend et la bosse, elle, poursuit son chemin. Dans ce modèle d’onde transversale, l’oscillation de la matière se fait perpendiculairement à la direction de propagation. Une onde peut transmettre de l’énergie. Le trajet d’une crête et celui du point marqué décrivent deux mouvements distincts. [1]`,
   'Deux manières de regarder la même onde':`Photographie une onde périodique à un instant précis. Sur cette photographie, la distance entre deux crêtes successives donne la longueur d’onde λ. Si, au contraire, tu observes un seul point au fil du temps, la durée entre deux passages successifs de crête donne la période T. Après une période, le motif s’est déplacé d’une longueur d’onde dans la direction de propagation. La célérité du motif est donc v=λ/T=λf, où f=1/T. Avec λ en mètres et f en hertz, v s’exprime en m/s.

Pour une onde sinusoïdale d’amplitude A, c’est-à-dire de déplacement vertical maximal A, on peut écrire la hauteur à la position x et à l’instant t sous la forme y(x,t)=A cos(2π(x/λ−t/T)). Par exemple, suivre une crête revient à maintenir x/λ−t/T constant et donc à faire croître x de λ quand t augmente de T. À position x fixe, c’est le temps t qui fait osciller la hauteur y. [1]`,
   'Suivre les unités dans le calcul':`Si les crêtes sont espacées de 0,40 m et passent cinq fois par seconde en un point fixe, la célérité vaut 0,40 × 5 = 2,0 m/s. On peut vérifier la valeur en repérant la même crête sur deux images. Si elle a avancé de 0,50 m en 0,25 s, on obtient aussi 2,0 m/s. Sur les images, le point de corde marqué garde sensiblement sa position horizontale. Il change de hauteur au passage de la perturbation.

Dans un milieu où la célérité reste la même lorsqu’on modifie la fréquence, doubler f divise λ par deux. Dans un milieu dispersif, des fréquences différentes peuvent avoir des célérités différentes. Pour comparer deux régimes, il faut alors vérifier la célérité de chacun avant de conclure sur leur longueur d’onde. [1]`
  },
  questions:[
   ['Une onde régulière a des crêtes espacées de 0,40 m et une fréquence de 5 Hz. Quelle est sa célérité ?', ['2,0 m/s','0,080 m/s','12,5 m/s'],0,'Le motif avance de 0,40 m cinq fois par seconde : v=λf.','Suivre les unités dans le calcul'],
   ['Que mesure le temps entre deux crêtes successives observées au même point ?', ['La longueur d’onde.','La période.','La vitesse transversale du point.'],1,'La période est la répétition temporelle en un point, tandis que λ est une distance à instant fixé.','Deux manières de regarder la même onde'],
   ['Dans le modèle d’une onde transversale sur une corde horizontale, que fait un point marqué pendant le passage d’une bosse ?', ['Il suit la bosse sur toute la corde.','Il reste immobile.','Il monte et redescend près de sa position horizontale de départ.'],2,'La perturbation se transmet de proche en proche et le point marqué oscille transversalement.','La vague voyage sans emporter tout le milieu'],
   ['Un dispositif crée une onde dont la célérité reste 2,0 m/s. La fréquence passe de 5 à 10 Hz. Quelle devient la longueur d’onde ?', ['0,20 m','0,40 m','0,80 m'],0,'À célérité fixe, λ=v/f=2,0/10=0,20 m.','Suivre les unités dans le calcul']
  ]
 },
 'son-acoustique':{
  diagram:['Trajet de l’écho dans le modèle · Source et capteur au même point',
   ['Étape','Trajet','Distance'],[
    ['Émission','Du capteur à la paroi','d'],
    ['Réflexion','De la paroi au capteur','d'],
    ['Durée mesurée','Les deux trajets','2d']
   ]],
  sections:{
   'Pourquoi un écho revient plus tard':`Une impulsion sonore est une variation brève de pression qui se propage dans l’air. Une paroi en réfléchit une partie. Le capteur reçoit l’écho après le temps nécessaire au signal pour gagner la paroi et revenir. Ce délai peut renseigner sur la distance si la célérité est connue et si l’on a bien identifié le trajet. Plusieurs murs peuvent produire plusieurs retours. Le niveau du premier écho dépend aussi de la géométrie et du matériau. [1]`,
   'Décomposer le temps de trajet':`Suppose que l’émetteur et le récepteur occupent le même point à distance d d’un mur plan et que le retour suit la normale au mur. Le son parcourt d à l’aller et d au retour. Pour une célérité constante v, les deux temps valent d/v et s’additionnent. Le délai Δt vaut 2d/v, donc d=vΔt/2. Le facteur deux vient du trajet. Un changement de la célérité modifie la distance déduite dans la même proportion. Dans l’air, la température influence cette célérité. [1]`,
   'Un exemple avec des millisecondes':`Un écho revient 100 ms après l’émission. En secondes, le délai est 0,100 s. À 343 m/s, le trajet complet vaut 34,3 m, donc la distance au mur vaut 17,15 m dans cette géométrie. Si l’émetteur est à 4 m du mur et le capteur à 3 m, tous deux sur la même normale au mur, le chemin réfléchi fait 4 + 3 = 7 m. Le retour arrive environ 20,4 ms après l’émission. Diviser 7 m par deux donne 3,5 m, la moyenne des distances des deux appareils au mur. Elle ne donne la distance d’aucun des deux.

Un écho supplémentaire peut correspondre à un autre réflecteur ou à plusieurs réflexions. Pour attribuer un retour avec confiance, compare les temps attendus des différents trajets et la résolution temporelle du capteur. Deux retours trop rapprochés dans le temps peuvent se confondre.`
  },
  questions:[
   ['Un écho normal revient au point d’émission après 100 ms, avec v=343 m/s. À quelle distance est la paroi ?', ['17,15 m','34,3 m','1,715 m'],0,'On convertit 100 ms en 0,100 s puis on divise le trajet 34,3 m par deux.','Un exemple avec des millisecondes'],
   ['L’émetteur est à 4 m du mur et le récepteur à 3 m, sur la même normale. Quel trajet suit le signal réfléchi ?', ['3,5 m','7 m','1 m'],1,'Le signal parcourt 4 m pour atteindre le mur puis 3 m pour atteindre le capteur.','Un exemple avec des millisecondes'],
   ['Pour un aller-retour identifié, on a utilisé une célérité 2 % trop grande sans erreur sur le délai. Quel effet sur la distance calculée ?', ['Elle est 2 % trop petite.','Elle est inchangée.','Elle est 2 % trop grande.'],2,'Dans d=vΔt/2, d est proportionnelle à la célérité employée pour un même Δt.','Décomposer le temps de trajet']
  ]
 },
 'interference-diffraction':{
  practiceQuizContext:'d désigne l’écartement entre les centres des deux fentes. L’écran est loin et on examine les franges près du centre.',
  sections:{
   'Pourquoi une zone peut être sombre alors que deux faisceaux l’éclairent':`Deux fentes éclairées par la même lumière monochromatique, de longueur d’onde λ, donnent deux contributions en un même point de l’écran. Chaque fente diffracte la lumière, ce qui élargit l’onde transmise. Les champs lumineux se superposent. Une différence de phase décrit leur décalage au cours d’un cycle. Si le décalage est d’un demi-cycle et les amplitudes égales, les champs se compensent. Pour voir des franges immobiles, il faut des contributions cohérentes, c’est-à-dire dont la différence de phase reste stable pendant l’observation. [1] [2]`,
   'Comparer deux chemins':`Avec des fentes éclairées en phase, une différence de trajet δ égale à un multiple entier de λ produit des contributions en phase. Un multiple demi-entier de λ les place en opposition. Si les fentes sont séparées de d et l’écran est éloigné, la projection de cet écart sur la direction du rayon donne δ≈d sin θ, où θ est l’angle par rapport à l’axe central. Sur l’écran à distance D, la coordonnée transversale vaut y=D tan θ. Près du centre, sin θ et tan θ sont proches, donc δ≈dy/D. Les maxima du modèle à fentes fines vérifient alors yₘ≈mλD/d, m étant l’ordre entier. L’écart entre deux positions successives vaut i≈λD/d. [1]`,
   'Calculer une distance visible':`Pour λ=500 nm=5 × 10⁻⁷ m, D=2 m et d=0,50 mm=5 × 10⁻⁴ m, on trouve i≈(5 × 10⁻⁷ × 2)/(5 × 10⁻⁴)=2 × 10⁻³ m, soit 2 mm. La largeur b de chaque fente intervient dans une autre relation. La première extinction de la diffraction survient à b sin θ=λ. Dans le modèle de diffraction lointaine, les contributions de deux points de la même fente séparés de b/2 ont alors un demi-cycle de décalage et se compensent deux à deux. [2]

Avec b=0,10 mm, l’enveloppe atteint ainsi son premier minimum à environ λD/b, soit 10 mm du centre. Le modèle des deux fentes de largeur négligeable placerait à cet endroit la cinquième frange claire, puisque 5 × 2 mm = 10 mm. Dans le modèle avec largeur finie, elle manque. La position des franges et celle des minima de l’enveloppe renseignent donc sur deux longueurs différentes du montage.`
  },
  questions:[
   ['Deux contributions sont initialement en phase. Avec une différence de trajet de λ/2, quelle est la différence de phase à l’écran ?', ['Un demi-cycle.','Un cycle complet.','Zéro.'],0,'Un chemin plus long de la moitié d’une longueur d’onde produit un retard d’une demi-oscillation.','Comparer deux chemins'],
   ['L’interfrange vaut 2 mm. Le premier minimum de l’enveloppe de diffraction se trouve à 10 mm du centre. Quel ordre clair théorique disparaît à cet endroit ?', ['Le deuxième.','Le cinquième.','Le dixième.'],1,'La frange d’ordre 5 serait à 5 × 2 mm. L’enveloppe s’annule à cette position.','Calculer une distance visible'],
   ['Dans le modèle des petits angles, λ et D restent fixes et l’on divise par deux la largeur b de chaque fente sans changer leur écartement. Que devient le premier minimum de l’enveloppe ?', ['Il se rapproche du centre d’un facteur deux.','Il ne bouge pas.','Sa distance au centre double.'],2,'Elle vaut environ λD/b. L’interfrange dépend de d, l’écartement maintenu fixe.','Calculer une distance visible']
  ]
 },
 'reflexion-refraction':{
  sections:{
   'Regarder la paille à travers la surface':`Le morceau immergé d’une paille semble décalé par rapport au morceau à l’air libre. L’œil reçoit des rayons qui ont changé de direction à l’interface eau-air. En prolongeant en ligne droite les rayons qui lui parviennent, il situe l’image de la partie immergée ailleurs que la paille réelle. Pour analyser l’effet, trace au point d’incidence le rayon qui arrive, celui qui se réfléchit et, s’il se propage dans le second milieu, celui qui est transmis. [1]`,
   'D’où mesurer les angles ?':`La normale est la perpendiculaire à la surface au point d’incidence. Les angles se mesurent entre cette droite et les rayons. Un rayon arrivant à 30° de la surface a ainsi un angle d’incidence de 60°. À la réflexion, l’angle du rayon renvoyé est égal à l’angle d’incidence, de l’autre côté de la normale. Pour la réfraction, la loi de Snell-Descartes donne n₁ sin i = n₂ sin r. L’indice n=c/v est le rapport entre la célérité dans le vide c et celle dans le milieu v. À même angle incident, entrer dans un milieu d’indice plus grand réduit sin r et rapproche le rayon transmis de la normale. [1]`,
   'Calculer le sens avant la valeur':`De l’air d’indice 1,00 vers l’eau d’indice 1,33, avec une incidence de 30°, sin r=0,5/1,33≈0,376 et r≈22°. En sens inverse, en entrant dans un milieu d’indice plus faible, r est plus grand que i tant qu’un rayon réfracté se propage. Lorsque r atteint 90°, le rayon est tangent à la surface. Du verre d’indice 1,50 vers l’air, ce cas limite donne sin i=1,00/1,50. L’angle critique vaut environ 41,8°. À 45°, la formule demanderait un sinus supérieur à 1. Il y a réflexion totale et aucun rayon réfracté ne se propage dans l’air dans ce modèle. En incidence normale, le rayon transmis garde sa direction, même si sa célérité et sa longueur d’onde changent. La fréquence reste la même à une interface immobile. [1]`
  },
  questions:[
   ['Un rayon fait 30° avec la surface au point d’incidence. Quel angle doit-on utiliser dans la loi de Snell-Descartes ?', ['60°','30°','90°'],0,'La normale est perpendiculaire à la surface. Les deux angles d’un même rayon sont complémentaires.','D’où mesurer les angles ?'],
   ['Verre d’indice 1,50 vers air d’indice 1,00, avec un angle d’incidence de 45°. Que prévoit le modèle ?', ['Une réfraction à environ 28°.','Une réflexion totale.','Une transmission normale.'],1,'L’incidence dépasse l’angle critique d’environ 41,8°.','Calculer le sens avant la valeur'],
   ['Pour la lumière transmise à travers une interface immobile, quelle grandeur garde la même valeur ?', ['La célérité.','La longueur d’onde.','La fréquence.'],2,'La fréquence se conserve à l’interface. Le changement de célérité s’accompagne d’un changement de longueur d’onde.','Calculer le sens avant la valeur']
  ]
 },
 'lentilles-images':{
  quizContext:'La lumière va de l’objet vers la lentille, puis vers le côté où se place l’écran. Les distances proposées sont des valeurs positives sur ce côté de sortie.',
  diagram:['Lentille mince convergente de focale +10 cm · Images calculées',
   ['Distance objet','Distance image','Lecture du résultat'],[
    ['30 cm','+15 cm','Image réelle, renversée'],
    ['10 cm','Pas de valeur finie','Rayons parallèles après la lentille'],
    ['5 cm','−10 cm','Image virtuelle, droite']
   ]],
  sections:{
   'Quand une image peut se former sur un écran':`Imagine un objet lumineux devant une lentille convergente et un écran de l’autre côté. Pour obtenir une image nette, les rayons issus d’un même point de l’objet doivent se recroiser au même point de l’écran dans le modèle idéal. Déplacer l’écran avant ou après leur croisement transforme le point en tache. Pour construire l’image d’un point sur un dessin, on peut suivre un rayon parallèle à l’axe, qui ressort en passant par le foyer image, et un rayon passant par le centre optique, qui se poursuit en ligne droite dans le modèle de la lentille mince. [1]`,
   'Prendre une convention qui dit ce que l’on calcule':`On dirige la lumière de gauche à droite. Pour un objet réel à gauche, la distance dₒ est positive. Pour une lentille convergente, f est positive. La distance dᵢ d’une image réelle à droite est positive. Si les rayons sortants divergent et que leurs prolongements vers l’arrière se croisent à gauche, l’image est virtuelle et dᵢ est négative. Avec ces conventions, 1/f = 1/dₒ + 1/dᵢ. La relation vaut pour une lentille idéalement mince et des rayons proches de l’axe et peu inclinés sur lui.

Le grandissement signé m est le rapport de la hauteur image à la hauteur objet, avec le même axe vertical. Le rayon qui passe par le centre forme des triangles de mêmes proportions de part et d’autre de la lentille. On en tire m=−dᵢ/dₒ. Une valeur négative indique une image renversée et la valeur absolue donne le facteur de taille. [1]`,
   'Trouver la position puis la taille':`Avec f=10 cm et dₒ=30 cm, 1/dᵢ = 1/10−1/30 = 1/15 en cm⁻¹. Donc dᵢ=+15 cm et m=−0,50. Pour un objet haut de 2 cm, l’image obtenue sur l’écran est renversée et mesure 1 cm. En rapprochant l’objet à 5 cm, 1/dᵢ=1/10−1/5=−1/10. On obtient dᵢ=−10 cm et m=+2. Les prolongements des rayons se croisent à gauche et l’image virtuelle est droite, deux fois plus grande. On peut la regarder à travers la lentille. Un écran dans le faisceau sortant ne recueille pas directement cette image. [1]

À dₒ=f, 1/dᵢ s’annule. Les rayons d’un même point émergent parallèles et il n’y a pas d’image à distance finie. À grande distance de l’objet, c’est au contraire 1/dₒ qui devient négligeable et dᵢ se rapproche de f. Ces deux cas limites aident à contrôler le sens d’un résultat.`
  },
  questions:[
   ['Une lentille convergente a f=10 cm et un objet réel se trouve à 5 cm. Que donne la convention du chapitre ?', ['dᵢ=−10 cm et image virtuelle.','dᵢ=+10 cm et image réelle.','dᵢ=+5 cm et image réelle.'],0,'1/dᵢ=1/10−1/5=−1/10 cm⁻¹. Le signe négatif place l’image virtuelle du côté de l’objet.','Trouver la position puis la taille'],
   ['L’objet est exactement au foyer d’une lentille convergente mince. Que deviennent les rayons issus d’un même point de l’objet ?', ['Ils se croisent à une distance 2f.','Ils ressortent parallèles.','Ils se croisent dans le plan de la lentille.'],1,'Le terme 1/dᵢ est nul. Dans le modèle, aucune position d’image finie ne convient.','Trouver la position puis la taille'],
   ['Un objet de 2 cm a un grandissement m=−0,50. Que voit-on dans l’image ?', ['Une image droite de 4 cm.','Une image droite de 1 cm.','Une image renversée de 1 cm.'],2,'Le signe indique le renversement. La taille vaut 0,50 × 2 cm.','Prendre une convention qui dit ce que l’on calcule']
  ]
 }
}));
