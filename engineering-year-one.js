Object.assign(engineeringSources, {
  combinedUncertainty:engineeringText('NIST','TN 1297, section 5 · Combined Standard Uncertainty','1994','https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-5-combined-standard-uncertainty','Combinaison des composantes et covariances.'),
  expandedUncertainty:engineeringText('NIST','TN 1297, section 6 · Expanded Uncertainty','1994','https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-6-expanded-uncertainty','Facteur de couverture et conditions de validité.'),
  systems:engineeringOpenStax('precalculus-2e','9-1-systems-of-linear-equations-two-variables','Systems of Linear Equations: Two Variables','Substitution, élimination, compatibilité et unicité.'),
  complex:engineeringOpenStax('precalculus-2e','3-1-complex-numbers','Complex Numbers','Forme cartésienne, conjugaison et arithmétique.'),
  polar:engineeringOpenStax('precalculus-2e','8-5-polar-form-of-complex-numbers','Polar Form of Complex Numbers','Module, argument, produit et quotient en forme polaire.'),
  riemann:engineeringOpenStax('calculus-volume-1','5-2-the-definite-integral','The Definite Integral','Sommes de Riemann, signe et propriétés de l’intégrale.'),
  ode:engineeringText('MIT OpenCourseWare','18.03SC · First Order Response to Exponential Input','2011','https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/f53b0774d29ae27ae2092e3c97a573fe_MIT18_03SCF11_s9_1text.pdf','Équations linéaires du premier ordre, exponentielle transitoire et solution particulière.'),
  statistics:engineeringText('Barbara Illowsky et Susan Dean · OpenStax','Introductory Statistics 2e · Measures of the Spread of the Data','2023','https://openstax.org/books/introductory-statistics-2e/pages/2-7-measures-of-the-spread-of-the-data','Variance, écart type et dispersion d’un échantillon.'),
  binomial:engineeringText('Barbara Illowsky et Susan Dean · OpenStax','Introductory Statistics 2e · Binomial Distribution','2023','https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution','Hypothèses de Bernoulli, effectif et probabilité binomiale.'),
  field:engineeringOpenStax('university-physics-volume-2','11-2-magnetic-fields-and-lines','Magnetic Fields and Lines','Direction du champ et représentation de son intensité.'),
  rc:engineeringOpenStax('university-physics-volume-2','10-5-rc-circuits','RC Circuits','Charge et décharge d’un condensateur, constante RC.'),
  meter:engineeringOpenStax('university-physics-volume-2','10-4-electrical-measuring-instruments','Electrical Measuring Instruments','Branchement et perturbation introduite par le voltmètre et l’ampèremètre.'),
  elasticity:engineeringOpenStax('university-physics-volume-1','12-3-stress-strain-and-elastic-modulus','Stress, Strain, and Elastic Modulus','Contrainte, déformation et domaine d’élasticité linéaire.'),
  solids:engineeringOpenStax('chemistry-2e','10-5-the-solid-state-of-matter','The Solid State of Matter','Liaisons métalliques et distinction des structures solides.'),
  arduinoExamples:engineeringText('Arduino','Built-in Examples','s. d.','https://docs.arduino.cc/built-in-examples','Minuterie sans attente bloquante, rebond de bouton et échanges série.'),
  integerTypes:engineeringText('cppreference','Standard library header cstdint (C++11)','s. d.','https://en.cppreference.com/cpp/header/cstdint','Types entiers de largeur définie, disponibles lorsque la cible les prend en charge.'),
  typeA:engineeringText('NIST','Technical Note 1297, 3 · Type A Evaluation of Standard Uncertainty','1994','https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-3-type-evaluation-standard-uncertainty','Écart-type estimé de la moyenne et observations indépendantes.'),
  machineDesign:engineeringText('MIT OpenCourseWare','2.007 Design and Manufacturing I · Lecture Notes','2009','https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/pages/lecture-notes/','Supports de dimensionnement, conception de mécanismes et choix de composants.')
});

const engineeringYearOneLessons = {};

function addEngineeringYearOne(course,lesson) {
  (engineeringYearOneLessons[course]??=[]).push(lesson);
}

addEngineeringYearOne('mathematiques-appliquees',engineeringLesson('equations-calibrage','Équations, systèmes et calibrage affine',{
  goal:'Écrire les équations d’un capteur affine, sélectionner une solution admissible et contrôler une prédiction indépendante.',
  prerequisite:'Fractions, fonctions affines et unités.',
  sections:[
    ["Écriture matricielle et déterminant","Le système s’écrit Aθ=y avec les lignes (x₁,1) et (x₂,1), θ=(a,b). Le déterminant x₁−x₂ est non nul exactement lorsque les références diffèrent. L’inversion est alors unique. Si les références sont très proches, une petite erreur sur les indications peut fortement modifier la pente."],
    ["Au-delà de deux points","Pour n références, minimiser S(a,b)=Σ(yᵢ−axᵢ−b)². Les conditions ∂S/∂a=∂S/∂b=0 donnent b=ȳ−a x̄ et a=Σ(xᵢ−x̄)(yᵢ−ȳ)/Σ(xᵢ−x̄)². Le dénominateur doit être positif. Cette méthode suppose ici des références traitées comme exactes ; elle ne corrige pas automatiquement un biais systématique."],
    ['Progression des modèles','Une relation comme x = at+b associe une demande à un résultat seulement dans le domaine où des observations la soutiennent. Pour un capteur, on écrit y = ax+b, où x et y sont exprimés en mm. La pente a est alors sans dimension et b en mm. x est la référence, y l’indication.'],
    ['Élimination et unicité','Deux points distincts en abscisse fournissent deux équations indépendantes. Soustraire les lignes élimine b : a=(y₂−y₁)/(x₂−x₁). Puis b=y₁−ax₁ [1]. Si les abscisses sont égales, deux indications incompatibles donnent des droites parallèles et aucune solution exacte. Deux répétitions identiques ne donnent qu’une équation.'],
    ['Exemple avec vérification','Les références 100 et 300 mm donnent 108 et 312 mm. On obtient a=204/200=1,02 et b=6 mm. Pour y=210 mm, x=(210−6)/1,02=200 mm. Un point indépendant à x=250 mm serait attendu à y=261 mm. La calibration demande de noter l’écart entre cette prévision et la lecture réelle.'],
    ['Choisir le domaine et les contraintes','Pour une consigne maximale 260 mm et a>0, résoudre y≤260 en isolant x et en conservant le sens de l’inégalité. Si a<0, la division inverse ce sens. En présence de bruit, deux points fixent une droite sans estimer la dispersion. Évite d’extrapoler hors de la plage de référence.'],
    ['Transfert au robot','Un gain se traite avant l’offset dans le calcul direct. Pour inverser le modèle, soustrais l’offset puis divise par le gain. Définis la réaction si une lecture donne une distance hors domaine plutôt que de tronquer silencieusement le résultat.']
  ],
  dossier:'Dans [1], étudie le cas d’un système compatible à solution unique et celui de deux équations dépendantes. Associe chaque cas à des observations de capteur.',
  activity:'Le modèle est y=ax+b, avec x la référence et y l’indication. Le capteur indique 54 mm à la référence 50 mm, et 258 mm à 250 mm. Calcule a et b, puis estime x pour une indication de 156 mm.',
  correction:'1. La différence des références vaut 200 mm et celle des indications 204 mm : a=1,02. 2. b=54−1,02×50=3 mm. 3. x=(156−3)/1,02=150 mm. 4. Vérifie par substitution : 1,02×150+3=156 mm. La valeur est interpolée. On retire le décalage de 3 mm à l’indication avant la division par 1,02 : diviser d’abord change la valeur à soustraire.',
  quiz:['Quand le gain d’un modèle affine est-il identifiable avec deux couples ?',['Lorsque les abscisses diffèrent','Lorsque les indications sont identiques et les abscisses égales','Lorsqu’on répète exactement un seul point'],0,'Le dénominateur x₂−x₁ doit être non nul.'],
  seminar:'Un capteur a été ajusté selon y=1,02x+3 mm à partir des références 50 et 250 mm. Conçois un essai à une troisième référence dans cet intervalle et propose une règle de décision.',
  seminarAnswer:'À 180 mm, l’indication prédite est 186,6 mm. Choisir la tolérance avant l’essai, répéter dans le même montage et comparer l’écart au seuil en tenant compte de la répétabilité et de la résolution.',
  glossary:[['Gain','Variation de l’indication par unité de variation de la référence.'],['Offset','Indication prévue à référence nulle dans le modèle choisi.'],['Résidu','Différence entre observation et prédiction.']],
  sources:['systems'],lab:'calibrage',
  practice:[["TD 1 · Application — gain et offset","Références 20 et 120 mm, indications 25 et 130 mm. Déterminer le modèle. Indice 1 : soustraire les équations. Indice 2 : isoler le gain.","a=105/100=1,05 ; b=25−21=4 mm. Vérification : 1,05×120+4=130. Erreur fréquente : inverser référence et indication. Compétence : résoudre un système affine."],["TD 2 · Projet — contrôle indépendant","Le modèle ajusté est y=1,05x+4 mm. En contrôle indépendant, une référence de 80 mm donne 91 mm. Le seuil de résidu est ±2 mm. Indice : calculer la prédiction avant le résidu.","Prédiction 88 mm ; résidu +3 mm. Critère non satisfait. Ne pas recalibrer sur ce point puis le présenter comme indépendant. Compétence : valider un modèle."],['Le point de contrôle','Le modèle prédit y=1,02x+3 mm. À la référence x=200 mm, un relevé indépendant donne 205 mm. Calcule le résidu (observé moins prédit).', 'Le modèle prédit 1,02×200+3=207 mm. Le résidu mesuré moins prévu vaut −2 mm. Compare sa valeur absolue à la tolérance définie pour la méthode.']],
  recall:['Comment contrôler une calibration affine ?','Estimer gain et offset sur des références distinctes, puis prédire et vérifier au moins un point indépendant dans la plage contrôlée.']
}));

addEngineeringYearOne('mathematiques-appliquees',engineeringLesson('derivees-optimisation','Dériver, résoudre un extremum et vérifier les bornes',{
  goal:'Prédire la vitesse d’une rampe et déterminer un maximum admissible avec la dérivée et les bornes.',
  prerequisite:'Fonctions, domaine, taux de variation et équations du premier degré.',
  sections:[
    ["Définition et démonstration","La dérivée en t est la limite de [f(t+h)−f(t)]/h lorsque h tend vers zéro, si elle existe. Pour f(t)=t², le quotient vaut 2t+h, donc la limite est 2t. La linéarité de la limite donne la règle de dérivation des polynômes."],
    ["Condition nécessaire et suffisante","Un extremum intérieur d’une fonction dérivable impose f′=0 : les quotients à gauche et à droite ont des signes opposés ou sont nuls. La réciproque est fausse : t³ a une dérivée nulle en zéro sans extremum. Un changement de signe de + vers − établit un maximum local. La continuité sur un intervalle fermé et borné garantit l’existence des extrema globaux."],
    ['Dériver une variation','La dérivée d’une grandeur décrit sa variation instantanée [1]. Si x est en m et t en s, x′ est en m/s et x″ en m/s². En un point anguleux, comparer les pentes latérales avant de parler de dérivée.'],
    ['Polynômes et composition','Pour p(t)=a+bt+ct², p′=b+2ct. Si y=f(kt), y′=k f′(kt). Le facteur k change l’échelle de temps et donc la vitesse. Contrôle les unités des coefficients : c est en m/s² pour une position quadratique.'],
    ['Extremum sur un intervalle','Pour q(t)=0,40t−0,10t² en m sur l’intervalle de 0 à 3 s, q′=0,40−0,20t. La dérivée s’annule à t=2 s. q(0)=0 m, q(2)=0,40 m, q(3)=0,30 m. Le maximum est 0,40 m, car les points intérieurs critiques et les bornes ont tous été comparés.'],
    ['Données discrètes','Sur des échantillons, le quotient centré [x(t+h)−x(t−h)]/(2h) estime v(t). Avec un écart de l’ordre du millimètre sur chaque position, diminuer h peut augmenter l’erreur estimée. Compare plusieurs pas et indique le lissage éventuel.']
  ],
  dossier:'Dans [1], reconstitue la pente d’une tangente comme limite. Vérifie que le signe de la pente concorde avec la croissance locale.',
  activity:'Entre 0 et 4 s, un modèle donne v(t)=0,30+0,40t−0,10t² m/s. Trouve la vitesse maximale et l’accélération initiale.',
  correction:'1. v′=0,40−0,20t m/s², donc a(0)=0,40 m/s². 2. L’unique point critique est t=2 s. 3. v(0)=v(4)=0,30 m/s, v(2)=0,70 m/s : c’est le maximum. Résoudre v(t)=0 aurait répondu à une question différente. Les coefficients représentent ici un modèle, à confronter à une série de mesures.',
  quiz:['Quelle unité a la dérivée temporelle de la vitesse ?',['m','m/s','m/s²'],2,'Diviser une variation en m/s par une durée en s donne des m/s².'],
  seminar:'Avec v(t)=0,30+0,40t−0,10t² en m/s, t étant la valeur numérique du temps en secondes, quelle est la vitesse maximale entre 0 et 1 s ?',
  seminarAnswer:'La dérivée est positive de 0 à 1 s. Le maximum est à la borne t=1 s, où la vitesse vaut 0,60 m/s.',
  glossary:[['Point critique','Point intérieur où la dérivée est nulle ou n’existe pas.'],['Différence centrée','Estimation locale par une sécante utilisant deux points de part et d’autre.']],
  sources:['derivative'],lab:'optimisation',
  practice:[["TD 1 · Application — extremum","Pour v(t)=0,2+0,6t−0,15t² en m/s, t en secondes, sur [0,3], déterminer le maximum. Indice : comparer point critique et bornes.","v′=0,6−0,3t ; t=2 s. v(0)=0,2, v(2)=0,8, v(3)=0,65 m/s. Maximum 0,8 m/s. Erreur : résoudre v=0. Compétence : optimisation."],["TD 3 · Raisonnement — contrainte","Pour v(t)=0,2+0,6t−0,15t² en m/s, t étant la valeur numérique du temps en secondes, calcule le maximum de 0 à 1 s. Indice : examiner le signe de v′.","v′>0 sur [0,1] ; maximum à 1 s, 0,65 m/s. Le maximum non contraint est inaccessible. Compétence : optimiser sous contrainte."],['Vitesse au milieu','À t=0,9 et 1,1 s, on relève x=0,204 et 0,284 m. Estime x′(1).','La sécante centrée vaut (0,284−0,204)/(1,1−0,9)=0,40 m/s. De part et d’autre du milieu, l’estimation moyenne la fenêtre de 0,2 s.']],
  recall:['Quels candidats comparer pour un maximum sur un intervalle fermé ?','Comparer les deux bornes et les points critiques intérieurs où la dérivée est nulle ou absente.']
}));

addEngineeringYearOne('mathematiques-appliquees',engineeringLesson('integration-numerique','Intégrer des données mesurées et contrôler l’erreur',{
  goal:'Approximer une intégrale par trapèzes et distinguer déplacement, distance et incertitude de mesure.',
  prerequisite:'Primitives et sommes de Riemann.',
  sections:[
    ["Démonstration du trapèze","Sur [a,b], l’interpolant affine est L(t)=v(a)+(v(b)−v(a))(t−a)/(b−a). Son intégrale vaut (b−a)v(a)+(b−a)(v(b)−v(a))/2, soit (b−a)(v(a)+v(b))/2."],
    ["Convergence et borne d’erreur","Si v possède une dérivée seconde continue bornée en valeur absolue par M, l’erreur absolue du trapèze sur un intervalle de largeur h est au plus Mh³/12. Pour n intervalles égaux sur une durée T, la borne totale est MT³/(12n²). Cette borne concerne la discrétisation du modèle, non le bruit de mesure. Pour v(t)=(1 m/s³)t², M=2 m/s³ ; avec T=2 s et n=2, la borne vaut 1/3 m, égale à l’erreur observée."],
    ['Du modèle à la table','Le déplacement est l’intégrale signée de la vitesse ; la distance totale est l’intégrale de |v|. Lorsque v change de signe, les contributions au déplacement se compensent [1]. Une valeur en m/s multipliée par un pas en s donne des m.'],
    ['Trapèzes sur pas variables','Tracer une interpolation linéaire entre deux points et en intégrer l’aire : Δxᵢ≈(tᵢ₊₁−tᵢ)(vᵢ+vᵢ₊₁)/2. Utiliser chaque durée réelle. Pour la distance, couper le segment interpolé lorsqu’il traverse zéro, puis sommer les aires positives.'],
    ['Exemple exact et erreur','Pour v(t)=(1 m/s³)·t² de 0 à 2 s, échantillonnée chaque seconde, la somme vaut (0+1)/2+(1+4)/2=3 m, alors que l’intégrale vaut 8/3 m. Les cordes d’une fonction convexe sont au-dessus de la courbe. Resserre le pas pour étudier un biais de discrétisation.'],
    ['Synchronisation et données manquantes','Trier les temps et rejeter les temps dupliqués pour l’estimation d’une pente. Une longue interruption impose de signaler la zone interpolée. La réduction du pas améliore la discrétisation d’une fonction régulière, mais le biais du capteur et les décalages d’horloge peuvent demeurer.']
  ],
  dossier:'Dans [1], compare somme signée, choix du découpage et limite. Explique pourquoi le trapèze est exact sur un segment de droite.',
  activity:'Les temps en secondes valent 0, 0,5 et 1,5, et les vitesses 0, 0,20 et 0,40 m/s. Estime le déplacement par trapèzes.',
  correction:'1. Les durées sont 0,5 et 1,0 s. 2. La première aire vaut 0,5×0,10=0,05 m. La seconde vaut 1,0×0,30=0,30 m. 3. On obtient 0,35 m. Comme les vitesses interpolées ne sont pas négatives, cette estimation est aussi celle de la distance. Diviser le temps total par deux supposerait à tort un pas uniforme.',
  quiz:['Quand le déplacement et la distance peuvent-ils différer ?',['Lorsque la vitesse change de signe','Seulement avec un pas uniforme','Uniquement si la première mesure est nulle'],0,'La distance additionne les longueurs tandis que le déplacement additionne les incréments signés.'],
  seminar:'Une vitesse va de +0,20 à −0,20 m/s en 1 s suivant un segment. Compare déplacement et distance.',
  seminarAnswer:'Le trapèze signé donne 0 m. Le zéro se trouve à 0,5 s. Deux triangles de base 0,5 s et de hauteur 0,20 m/s donnent 0,10 m au total.',
  glossary:[['Quadrature','Approximation numérique d’une intégrale.'],['Interpolant','Fonction construite entre des échantillons selon une règle choisie.']],
  sources:['riemann','integral'],lab:'integration',
  practice:[["TD 2 · Données discrètes","Aux temps 0,1,2 s, vitesses 0,2 ; 0,4 ; 0,2 m/s. Estimer le déplacement par trapèzes. Indice : moyenne des deux extrémités de chaque intervalle.","Chaque trapèze vaut 0,3 m ; total 0,6 m. Erreur : additionner les vitesses sans durée. Compétence : quadrature."],["TD 3 · Distance et déplacement","v(t)=t−1 en m/s sur [0,2] s, coefficients exprimés en unités SI. Calculer déplacement et distance. Indice : séparer à t=1.","Intégrale signée nulle ; distance = 0,5+0,5=1 m. Compétence : interpréter une intégrale signée."],['Énergie par échantillons','Une puissance passe de 2 à 6 W en 3 s. Quelle énergie donne le trapèze ?', 'La puissance moyenne de l’interpolation vaut 4 W, donc l’énergie vaut 12 J. Une courbe réelle non linéaire peut donner une autre valeur.']],
  recall:['Comment calculer le trapèze avec un pas variable ?','Prendre la moyenne des deux vitesses de bord et multiplier par la durée réelle du segment.']
}));

addEngineeringYearOne('mathematiques-appliquees',engineeringLesson('complexes-rotation','Nombres complexes, phases et rotations planes',{
  goal:'Passer d’une représentation cartésienne à une représentation polaire et composer deux rotations.',
  prerequisite:'Trigonométrie du cercle unité et vecteurs dans le plan.',
  sections:[
    ["Rotation comme application linéaire","Multiplier x+jy par cos θ+j sin θ donne (x cos θ−y sin θ)+j(x sin θ+y cos θ). La matrice associée a pour lignes (cos θ,−sin θ) et (sin θ,cos θ). Ses colonnes sont orthonormées et son déterminant vaut 1 : la rotation conserve les longueurs et l’orientation."],
    ["Composition et inverse","Deux rotations planes successives correspondent au produit des facteurs complexes unitaires, donc à l’addition des angles. La rotation inverse utilise le conjugué cos θ−j sin θ. Un angle n’est défini qu’à 2π près ; utiliser atan2(y,x) plutôt que arctan(y/x) pour distinguer les quadrants."],
    ['Forme algébrique','Écris z=a+jb avec j²=−1. En électrotechnique, j évite la confusion avec le symbole du courant. Le conjugué est a−jb, et z conj(z)=a²+b². Cette identité explique la division par un nombre complexe non nul en multipliant par son conjugué [1].'],
    ['Module et argument','Le module vaut √(a²+b²) et l’argument se déduit de atan2(b,a). Il est défini modulo 2π et n’est pas défini pour z=0. Si z représente un déplacement, son module a l’unité du déplacement ; l’argument est exprimé en radians [2].'],
    ['Le produit comme rotation','Multiplier par cos θ+j sin θ tourne le vecteur de θ et conserve le module. Multiplier deux nombres polaires revient à multiplier les modules et additionner les arguments [2]. Pour un point (0,30 ; 0,10) m tourné de +90°, la multiplication par j donne (−0,10 ; 0,30) m.'],
    ['Faisceau et limite','On peut représenter un trajet dans le plan complexe, mais additionner des orientations suppose de préciser la convention du repère. Dans les futurs filtres, une phase compare deux oscillations de même fréquence en régime sinusoïdal. Une multiplication complexe ne représente pas une translation.']
  ],
  dossier:'Dans [1], vérifier le rôle du conjugué. Dans [2], comparer l’argument issu d’un simple quotient b/a aux quadrants du plan.',
  activity:'Avec j²=−1 et l’argument principal choisi dans ]−π;π], calcule (2+j)(1−j), son module et son argument principal. Vérifie ce module à partir du produit des modules.',
  correction:'1. Développer : 2−2j+j−j²=3−j. 2. Le module vaut √10. Son argument principal est −arctan(1/3)≈−0,322 rad. 3. Les modules initiaux sont √5 et √2, et leur produit confirme √10. La partie imaginaire négative place 3−j dans le quatrième quadrant.',
  quiz:['Que fait la multiplication par −j dans le plan ?',['Rotation de +90°','Rotation de −90°','Translation de −1 m'],1,'−j a un module de 1 et un argument principal de −π/2.'],
  seminar:'Fais deux rotations successives de 60° puis 240°. Explique les écritures 300° et −60°.',
  seminarAnswer:'L’angle s’additionne et vaut 300°, congru à −60° modulo un tour. La rotation représente le même état final, même si les descriptions peuvent raconter des trajets distincts.',
  glossary:[['Conjugué','Nombre obtenu en inversant le signe de la partie imaginaire.'],['Argument','Angle de direction d’un nombre complexe non nul.'],['Module','Distance entre l’origine et le point du plan complexe.']],
  sources:['complex','polar'],lab:'rotations',
  practice:[["TD 1 · Rotation","Tourner le vecteur (3,4) de 90° dans le sens trigonométrique. Indice : multiplier 3+4i par i.","−4+3i, soit (−4,3). Norme 5 conservée. Erreur : changer seulement le signe de y. Compétence : rotation plane."],["TD 3 · Composition","Appliquer deux rotations de 30° et 60° au vecteur (2,0). Indice : additionner les arguments.","Rotation totale 90°, résultat (0,2). La rotation inverse ramène (2,0). Compétence : composer et inverser."],['Comparer des directions','Pour z=−1+j, trouve le module et l’argument.','Le module vaut √2 et, puisque le point est dans le deuxième quadrant, l’argument principal vaut 3π/4 rad. arctan(−1) seul donnerait un quadrant incorrect.']],
  recall:['Comment la multiplication agit-elle sur les modules et arguments ?','Elle multiplie les modules et additionne les arguments modulo 2π.']
}));

addEngineeringYearOne('mathematiques-appliquees',engineeringLesson('equations-differentielles','Équations différentielles : démarrage, arrêt et constante de temps',{
  goal:'Résoudre une équation linéaire du premier ordre à consigne constante et confronter le modèle à une mesure.',
  prerequisite:'Dérivées, intégrales, exponentielle et manipulation d’équations.',
  sections:[
    ["Résolution par facteur intégrant","Pour τ y′+y=Ku avec τ>0 et u constant, multiplier y′+y/τ=Ku/τ par exp(t/τ). Le membre gauche devient la dérivée de exp(t/τ)y. Après intégration et application de y(0)=y₀, on obtient y(t)=Ku+(y₀−Ku)exp(−t/τ). Vérifier par substitution dans l’équation."],
    ["Stabilité et validité du modèle","L’écart à l’équilibre décroît exponentiellement pour τ>0. Après 5τ, il reste exp(−5), soit environ 0,67 % de l’écart initial. Cette conclusion ne vaut que pour le modèle linéaire du premier ordre à entrée constante ; saturation, frottement sec ou retard peuvent modifier la réponse réelle."],
    ['Écrire l’état et ses unités','Pour une vitesse y en m/s, une constante τ>0 en s et une commande u sans dimension, τy′+y=Ku. Les deux termes de gauche sont en m/s. Un changement de commande déplace l’équilibre, tandis que τ fixe l’allure du retour vers cet équilibre [1].'],
    ['Résoudre par écart à l’équilibre','Pour u constant, y∞=Ku. Pose z=y−y∞. Alors z′=−z/τ et z(t)=z(0)e^(−t/τ). On obtient y(t)=y∞+[y(0)−y∞]e^(−t/τ). Vérifie en t=0, en limite et par substitution de y′.'],
    ['Estimer un paramètre','À t=τ, l’écart restant vaut e⁻¹≈0,368 fois l’écart initial. Un démarrage depuis zéro atteint environ 63,2 % de sa valeur finale en τ. Si une zone morte ou un délai est visible, ne le confonds pas avec la constante de temps ; indique une origine de temps justifiée.'],
    ['Comparer exact et discret','Euler explicite donne yₙ₊₁=yₙ+(Δt/τ)(Ku−yₙ). Le facteur d’erreur est 1−Δt/τ. Pour ce modèle, la suite converge si 0<Δt<2τ, mais un pas supérieur à τ produit une alternance artificielle autour de la consigne. Préfère un pas bien plus petit que τ lorsque ce schéma est utilisé.'],
    ['Application à la commande','La réponse à une entrée fixe identifie une première approximation de la dynamique. Teste le montage en charge et plusieurs amplitudes avant de réutiliser K et τ. Le modèle ignore la saturation de courant, la friction sèche et les délais du logiciel.']
  ],
  dossier:'Dans [1], sépare la solution particulière et la solution homogène, puis transpose l’idée à un ordre de marche maintenu.',
  activity:'Une vitesse y suit τy′+y=Ku, avec y(0)=0, K=0,60 m/s par unité de commande, u=0,50 constant et τ=0,40 s. Calcule y(0,40 s) et y(1,20 s).',
  correction:'1. L’équilibre vaut 0,60×0,50=0,30 m/s. 2. À τ, y=0,30(1−e⁻¹)≈0,190 m/s. 3. À 3τ, y=0,30(1−e⁻³)≈0,285 m/s. 4. Les deux vitesses sont comprises entre 0 et l’équilibre. Oublier la condition initiale donnerait une réponse constante égale à 0,30 m/s.',
  quiz:['Que vaut l’écart restant à l’équilibre après une constante de temps ?',['Environ 36,8 % de l’écart initial','50 % exactement','Environ 63,2 % de l’écart initial'],0,'Le facteur transitoire est e⁻¹ ; 63,2 % correspond à la part du changement déjà effectuée.'],
  seminar:'À t=0, la vitesse vaut 0,30 m/s puis vérifie τy′+y=0 avec τ=0,40 s. Calcule le temps pour descendre à 0,03 m/s.',
  seminarAnswer:'0,03/0,30=0,1=e^(−t/τ), donc t=τ ln(10)≈0,921 s. Cette estimation n’est valable que pour le modèle utilisé.',
  glossary:[['État','Grandeur nécessaire pour calculer l’évolution future à partir d’une entrée donnée.'],['Constante de temps','Durée qui divise l’écart transitoire par e.'],['Régime permanent','Limite de la sortie pour une commande constante stable.']],
  sources:['ode'],lab:'premier-ordre',
  practice:[["TD 2 · Réponse transitoire","La vitesse suit τy′+y=Ku, avec τ=0,5 s, K=0,8 m/s par unité de commande, u=0,5 constant et y(0)=0. Calculer y(1 s). Indice : y∞=Ku.","y∞=0,4 m/s ; y(1)=0,4(1−exp(−2))≈0,346 m/s. Erreur : oublier le rapport t/τ. Compétence : résoudre une EDO."],["TD 4 · Projet — délai","La vitesse suit y(t)=(0,4 m/s)[1−exp(−t/(0,5 s))], t≥0. Calcule le premier temps auquel elle atteint 95 % de sa limite. Indice : isoler l’exponentielle.","t=−0,5 ln(0,05)≈1,498 s. Ce délai modélisé ne garantit pas la réponse physique. Compétence : dimensionner un délai."],['Pas de calcul','Un écart non nul z satisfait z′=−z/τ avec τ=0,4 s. Compare les facteurs multiplicatifs du schéma d’Euler explicite pour Δt=0,1 s et 0,9 s et déduis leur effet sur l’erreur à l’équilibre.', 'Les facteurs 0,75 et −1,25 donnent respectivement une convergence monotone et une divergence alternée. Le modèle continu reste stable, d’où une erreur liée au schéma.']],
  recall:['Pourquoi soustraire l’équilibre ?','Le changement de variable z=y−Ku élimine le second membre constant et donne z′=−z/τ.']
}));

addEngineeringYearOne('mathematiques-appliquees',engineeringLesson('statistiques-essais','Statistiques de mesures et fiabilité d’une série d’essais',{
  goal:'Calculer moyenne, dispersion et incertitude de répétabilité, puis interpréter une série de succès.',
  prerequisite:'Sommes et probabilités élémentaires.',
  sections:[
    ["Ce que signifie une série sans échec","Si n essais sont indépendants et de même probabilité de succès p, la probabilité de n succès vaut pⁿ. Dix succès ne prouvent donc pas p=1. Une borne inférieure unilatérale exacte à 95 % après dix succès est 0,05^(1/10)≈0,741. Elle repose sur les hypothèses binomiales et ne couvre pas les conditions non testées."],
    ["Variance et unités","La variance d’échantillon s²=Σ(xᵢ−x̄)²/(n−1) exige n≥2 et s’exprime dans l’unité de x au carré. L’écart type s retrouve l’unité de x. Le dénominateur n−1 corrige le biais de l’estimateur de variance sous échantillonnage indépendant identiquement distribué ; cela ne rend pas s lui-même sans biais."],
    ['Mesures descriptives','La moyenne x̄ est la somme divisée par n. L’écart type expérimental s vaut √[Σ(xᵢ−x̄)²/(n−1)] pour n≥2 [1]. Ils ont l’unité des mesures, tandis que la variance a l’unité au carré. La médiane résiste davantage à une valeur éloignée.'],
    ['Incertitude de la moyenne','Pour des répétitions indépendantes dans les mêmes conditions, s/√n estime la composante d’incertitude de la moyenne [2]. Le biais estimé est la différence entre la moyenne et la référence ; une erreur individuelle compare une lecture à la référence, tandis qu’un résidu compare une observation à la prédiction du modèle. Répéter une mesure biaisée peut resserrer sa dispersion moyenne sans améliorer sa justesse.'],
    ['Combiner et élargir les incertitudes','Le type A repose sur une analyse statistique ; le type B exploite notamment les certificats et spécifications. Pour des composantes indépendantes déjà exprimées dans la même unité, u_c=√(u_A²+u_B²) [4]. Avec u_A=0,30 mm et u_B=0,40 mm, u_c=0,50 mm. Pour k=2, U=1,00 mm [5]. Une couverture proche de 95 % suppose notamment une distribution approximativement normale et une estimation suffisamment fiable de u_c. Une corrélation impose de prendre en compte les covariances.'],
    ['Succès et échecs','Si n essais sont indépendants, de même probabilité p et à deux issues, la probabilité de k succès est C(n,k)pᵏ(1−p)ⁿ⁻ᵏ [3]. Avec p=0,9, trois succès ont une probabilité 0,9³=0,729. Le modèle repose sur p spécifié et ne fournit pas une garantie à partir d’une seule série.'],
    ['Protocole exploitable','Conserve les valeurs brutes, les conditions, la chronologie et les répétitions. Si la batterie se vide ou si les essais suivent une même panne, les hypothèses d’indépendance et de probabilité constante peuvent être fausses. Présente les essais par scénario plutôt que de tout moyenner.']
  ],
  dossier:'Dans [1] et [2], compare la dispersion des observations et celle de la moyenne. Compare avec les hypothèses du modèle binomial dans [3].',
  activity:'Trois mesures répétées indépendantes de même loi donnent 98, 100 et 102 mm à une référence de 99 mm. Calcule la moyenne, le biais observé, l’écart-type d’échantillon (diviseur n−1) et l’incertitude-type de répétabilité de la moyenne.',
  correction:'1. x̄=100 mm, biais observé +1 mm. 2. Les écarts à la moyenne sont −2, 0, +2 mm. La variance d’échantillon vaut (4+0+4)/2=4 mm², donc s=2 mm. 3. s/√3≈1,15 mm si les répétitions sont indépendantes. Le biais ne se soustrait pas de cette incertitude et son estimation nécessite une référence traçable.',
  quiz:['Quel effet a n multiplié par 4 sur s/√n à s fixé ?',['Le divise par 2','Le multiplie par 2','Le supprime'],0,'La racine carrée de 4 vaut 2. Les biais ne suivent pas cette loi.'],
  seminar:'Interprète dix arrêts réussis dans dix essais réalisés sur un même sol.',
  seminarAnswer:'Le taux observé est 100 % dans ces conditions. Un échantillon fini ne prouve pas une probabilité de succès égale à 1. Renouveler les conditions selon le cahier des charges et documenter les dépendances éventuelles.',
  glossary:[['Biais observé','Écart entre une moyenne mesurée et une valeur de référence.'],['Écart type','Mesure de dispersion des observations autour de leur moyenne.'],['Bernoulli','Essai à deux résultats avec probabilité p du succès.']],
  sources:['statistics','typeA','binomial','combinedUncertainty','expandedUncertainty'],lab:'incertitudes',
  practice:[["TD 2 · Dispersion","Mesures indépendantes 98,100,102 mm, référence 100 mm. Calculer moyenne, biais estimé et écart-type échantillonnal. Indice : diviser la somme des carrés par n−1.","Moyenne 100 mm ; biais estimé nul ; s=√(8/2)=2 mm. Incertitude-type de moyenne sous hypothèses iid : 2/√3≈1,155 mm. Compétence : distinguer dispersion et biais."],["TD 4 · Projet — succès répétés","20 essais indépendants de même probabilité de succès, tous réussis. Calculer la borne inférieure exacte unilatérale à 95 %. Indice : résoudre p²⁰=0,05.","p=0,05^(1/20)≈0,861. Vingt succès ne démontrent pas une fiabilité de 99 %. Compétence : interpréter la portée statistique."],['Au moins un échec','Sous p=0,95 et indépendance, calcule la probabilité d’au moins un échec sur cinq essais.', 'Prendre le complément de cinq succès : 1−0,95⁵≈0,226, soit 22,6 %. Cela suppose le même p à chaque essai.']],
  recall:['Quelle différence entre s et s/√n ?','s résume les écarts des observations ; s/√n estime la dispersion de la moyenne dans un modèle de répétitions indépendantes.']
}));
