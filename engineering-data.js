const engineeringSourceDate = '02/12/2026';
const engineeringOpenStax = (book,chapter,title,evidence)=>[
  'OpenStax · Rice University',title,book==='precalculus-2e'?'2021':book==='chemistry-2e'?'2019':book==='principles-economics-2e'?'2017':'2016',
  'https://openstax.org/books/'+book+'/pages/'+chapter,
  evidence+' Manuel ouvert. Voir les droits propres à l’édition et aux illustrations.','anglais',engineeringSourceDate
];
const engineeringText = (author,title,year,url,evidence)=>[
  author,title,year,url,evidence+' Accès public. Ressource citée par lien.','anglais',engineeringSourceDate
];
const engineeringSources = {
  trig:engineeringOpenStax('precalculus-2e','5-2-unit-circle-sine-and-cosine-functions','Unit Circle: Sine and Cosine Functions','Coordonnées sur le cercle unité et angles en radians.'),
  derivative:engineeringOpenStax('calculus-volume-1','3-1-defining-the-derivative','Defining the Derivative','Taux de variation instantané et pente.'),
  integral:engineeringOpenStax('calculus-volume-1','5-3-the-fundamental-theorem-of-calculus','The Fundamental Theorem of Calculus','Lien entre dérivation, primitives et intégration.'),
  matrices:engineeringText('Gilbert Strang · MIT OpenCourseWare','18.06 Linear Algebra','2010','https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/','Multiplication matricielle et transformations linéaires.'),
  units:engineeringOpenStax('university-physics-volume-1','1-3-unit-conversion','Unit Conversion','Conversion en multipliant par un rapport d’unités équivalentes.'),
  motion:engineeringOpenStax('university-physics-volume-1','3-4-motion-with-constant-acceleration','Motion with Constant Acceleration','Équations de mouvement sous accélération constante.'),
  friction:engineeringOpenStax('university-physics-volume-1','6-2-friction','Friction','Différence entre frottements statique et cinétique.'),
  torque:engineeringOpenStax('university-physics-volume-1','10-6-torque','Torque','Norme et signe du moment d’une force.'),
  energy:engineeringOpenStax('university-physics-volume-1','7-2-kinetic-energy','Kinetic Energy','Énergie cinétique de translation.'),
  mechanicalPower:engineeringOpenStax('university-physics-volume-1','10-8-work-and-power-for-rotational-motion','Work and Power for Rotational Motion','Puissance mécanique de rotation.'),
  induction:engineeringOpenStax('university-physics-volume-2','13-1-faradays-law','Faraday’s Law','Variation de flux, force électromotrice et loi de Lenz.'),
  ohm:engineeringOpenStax('university-physics-volume-2','9-4-ohms-law','Ohm’s Law','Modèle de résistance ohmique et limites.'),
  kirchhoff:engineeringOpenStax('university-physics-volume-2','10-3-kirchhoffs-rules','Kirchhoff’s Rules','Bilans aux nœuds et dans les mailles.'),
  battery:engineeringOpenStax('chemistry-2e','17-5-batteries-and-fuel-cells','Batteries and Fuel Cells','Réactions électrochimiques, piles et batteries rechargeables.'),
  uncertainty:engineeringText('B. N. Taylor et C. E. Kuyatt · NIST','Technical Note 1297 · Guidelines for Evaluating and Expressing the Uncertainty of NIST Measurement Results','1994','https://www.nist.gov/pml/nist-technical-note-1297','Composantes évaluées par les méthodes de type A et de type B.'),
  boolean:engineeringText('MIT OpenCourseWare','6.004 Computation Structures · Gates and Boolean Logic','2009','https://ocw.mit.edu/courses/6-004-computation-structures-spring-2009/pages/tutorial-problems/','Exercices et solutions sur les portes et l’algèbre de Boole.'),
  python:engineeringText('Ana Bell, Eric Grimson et John Guttag · MIT OpenCourseWare','6.0001 Introduction to Computer Science and Programming in Python','2016','https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/','Premiers programmes, types, décomposition et contrôle du flux.'),
  testing:engineeringText('Python Software Foundation','unittest — Unit testing framework','s. d.','https://docs.python.org/3/library/unittest.html','Tests unitaires, assertions et cas attendus.'),
  pwm:engineeringText('Arduino','Use PWM output with Arduino','s. d.','https://support.arduino.cc/hc/en-us/articles/9350537961500-Use-PWM-output-with-Arduino','Broches compatibles et exemple de rapport cyclique sur Uno.'),
  board:engineeringText('Arduino','UNO R3 · Documentation matérielle','s. d.','https://docs.arduino.cc/hardware/uno-rev3/','Caractéristiques, brochage et documentation de la carte.'),
  design:engineeringText('MIT OpenCourseWare','2.007 Design and Manufacturing I','2009','https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/','Démarche de conception, fabrication et vérification.'),
  freecad:engineeringText('Projet FreeCAD','FreeCAD · Features','s. d.','https://www.freecad.org/features','Modèle paramétrique, esquisses contraintes, dessins et export. Présentation indexée consultée, ouverture directe restreinte.'),
  printer:engineeringText('Creality','Ender-3 V3 Plus','s. d.','https://www.creality.com/products/creality-ender-3-v3-plus','Fiche constructeur du modèle utilisé pour AU-01.'),
  polymer:engineeringText('Prusa Research','PETG · Knowledge Base','s. d.','https://help.prusa3d.com/article/petg_2059','Conseils de fabrication et comparaison qualitative. Source fabricant, sans généralisation à toutes les formulations.'),
  drive:engineeringText('Texas Instruments','DRV8833 Dual H-Bridge Motor Driver, rév. E','2015','https://www.ti.com/lit/ds/symlink/drv8833.pdf','Pont en H, logique de commande, limite de courant et protections.'),
  sensor:engineeringText('STMicroelectronics','VL53L0X · Time-of-Flight ranging sensor','s. d.','https://www.st.com/resource/en/datasheet/vl53l0x.pdf','Caractéristiques dans des conditions documentées de cible et d’éclairage.'),
  arm:engineeringText('Kevin M. Lynch et Frank C. Park · Northwestern University','Modern Robotics, 4.1.1 · Product of Exponentials Formula in the Space Frame','2017','https://modernrobotics.northwestern.edu/nu-gm-book-resource/4-1-1-product-of-exponentials-formula-in-the-space-frame/','Repère de base et cinématique directe d’une chaîne ouverte.'),
  mobile:engineeringText('Kevin M. Lynch et Frank C. Park · Northwestern University','Modern Robotics, 13.1 · Wheeled Mobile Robots','2017','https://modernrobotics.northwestern.edu/nu-gm-book-resource/13-1-wheeled-mobile-robots/','Modélisation cinématique et contraintes des robots à roues.'),
  odometry:engineeringText('Kevin M. Lynch et Frank C. Park · Northwestern University','Modern Robotics, 13.4 · Odometry','2017','https://modernrobotics.northwestern.edu/nu-gm-book-resource/13-4-odometry/','Estimation du mouvement du châssis à partir du mouvement des roues.')
};

function engineeringLesson(id,title,{goal,prerequisite,sections,dossier,activity,correction,quiz,seminar,seminarAnswer,glossary,sources,code,lab,practice,recall}) {
  return {
    id,title,goal,prerequisite,sections,dossier,activity,correction,quiz,seminar,
    assessmentGuide:{
      exercise:[0,1],quiz:1,seminar:[2,3],
      rubric:['Modélisation et hypothèses · 6 points','Raisonnement, calculs ou protocole justifiés · 8 points','Interprétation et limites · 6 points'],
      answer:seminarAnswer
    },
    flashcards:glossary,
    glossary,code,lab,practice,
    learningSummary:recall?.[1],
    revisionQuestions:recall?[{kind:'recall',prompt:recall[0],answer:recall[1],notionIds:[glossary[0][0]],difficulty:'application',remediation:sections[1][0]}]:[],
    sources:sources.map(key=>engineeringSources[key]),
    campusSpaces:['Amphithéâtre'],
    plan:[[0,'Principes et modèle'],[2,'Application et limites']],
    review:'À J+2, explique de mémoire la formule ou la procédure avec ses hypothèses. À J+7, refais le calcul avec les données du séminaire. À J+30, applique la méthode à un résultat du projet et compare avec la prédiction.'
  };
}

const engineeringMath = [
  engineeringLesson('fonctions-vecteurs','Vecteurs, trigonométrie et vitesse instantanée',{
    goal:'Projeter un déplacement dans un repère et déduire une vitesse d’une fonction de position.',
    prerequisite:'Nombres réels, fonctions et lecture de graphique.',
    sections:[
      ['Repère et échelle','Dans le plan du sol, un emplacement est un couple (x, y) en mètres. Une différence de positions donne un vecteur. Sa norme vaut √(Δx² + Δy²) dans des axes orthonormés.'],
      ['Direction et composantes','Pour un angle θ mesuré depuis +x dans le sens trigonométrique, un déplacement de longueur d a pour composantes d cos θ et d sin θ [1]. Utiliser les radians dans les fonctions des langages usuels.'],
      ['Pente et vitesse','La pente (x(t+h) − x(t))/h s’exprime en m/s. Sa limite lorsque h tend vers zéro est la vitesse suivant x [2]. Pour x(t)=0,2t², x′(t)=0,4t, soit 0,8 m/s à 2 s.'],
      ['Modèle et observations','Un encodeur fournit des incréments mesurés à des instants distincts. La dérivée idéale suppose une trajectoire suffisamment régulière. La division par un petit intervalle peut amplifier le bruit de mesure.']
    ],
    dossier:'Sur le cercle unité [1], relève les signes du sinus et du cosinus au deuxième quadrant. Dans [2], distingue la sécante et la tangente.',
    activity:'Dans un repère orthonormé, projette un déplacement de 0,40 m orienté à 150° depuis l’axe x positif, en sens antihoraire. Calcule ensuite la vitesse moyenne si le déplacement dure 2 s, par composante.',
    correction:'1. 150° = 5π/6 rad. 2. cos θ = −√3/2 et sin θ = 1/2. Le déplacement vaut (−0,346 m, +0,200 m), aux arrondis près. 3. Divise par 2 s : (−0,173 m/s, +0,100 m/s). 4. La norme du vecteur vitesse moyenne vaut 0,20 m/s. La vitesse scalaire moyenne ne lui est égale que si le trajet est rectiligne sans demi-tour. Une coordonnée négative indique un sens sur l’axe.',
    quiz:['Quelle composante est négative à 150° ?',['x','y','Les deux'],0,'Le deuxième quadrant correspond à x négatif et y positif.'],
    seminar:'Un déplacement a pour composantes (−0,346 m ; +0,200 m) dans un repère orthonormé. Donne ses composantes dans le repère dont x′ pointe vers y et y′ vers −x, puis justifie la conservation de la norme.',
    seminarAnswer:'Dans le repère dont x′ pointe vers y et y′ vers −x, les composantes deviennent (0,200 m, 0,346 m). La rotation change les composantes mais conserve la somme de leurs carrés.',
    glossary:[['Projection','Composante d’un vecteur le long d’une direction.'],['Dérivée','Limite d’un taux de variation local lorsqu’elle existe.']],
    sources:['trig','derivative']
  }),
  engineeringLesson('integration-matrices','Intégrer une vitesse et changer de repère',{
    goal:'Calculer un déplacement par intégration et appliquer une matrice de rotation à un vecteur.',
    prerequisite:'Dérivation élémentaire et coordonnées cartésiennes.',
    sections:[
      ['Une somme d’incréments','Pour une vitesse v(t) en m/s, la somme des produits v(tᵢ)Δt (en m) approche le déplacement, dans la limite d’un découpage fin et pour une vitesse intégrable [1]. Une vitesse signée donne un déplacement signé.'],
      ['Primitive','Si x′(t)=v(t) sur l’intervalle et que v est continue, l’intégrale de a à b vaut x(b) − x(a) [1]. Par exemple v(t)=0,3t entre 0 et 2 s donne 0,6 m.'],
      ['Matrice de rotation','Multiplier une matrice 2×2 par une colonne revient à calculer deux produits ligne-colonne [2]. Une rotation de +90° dans un repère fixe transforme (x,y) en (−y,x). Ses lignes sont (0,−1) et (1,0).'],
      ['Ordre et limites','Appliquer successivement deux transformations nécessite de respecter leur ordre. Une rotation conserve les distances. Ajouter une translation demande une addition de vecteur. Les erreurs de l’odométrie s’accumulent en présence de glissement.']
    ],
    dossier:'Dans [1], retrouve le lien entre primitive et intégrale. Dans le MIT OCW [2], repère une leçon sur le produit matriciel.',
    activity:'Le centre d’un chariot avance sans changer de cap. Sa vitesse au sol le long de l’axe avant local est v(t)=(0,5 m/s²)t de 0 à 2 s. Calcule son déplacement global si cet axe avant est orienté à +90° en sens antihoraire par rapport à x.',
    correction:'1. Une primitive est (0,25 m/s²)t². 2. Évalue de 0 à 2 s : 1,0 m. 3. Le déplacement local (1,0) m, multiplié par la matrice donnée, devient (0,1) m. 4. Cette réponse suppose une direction constante et une vitesse déjà exprimée au sol.',
    quiz:['Si le robot est orienté à +90° et avance suivant son axe local, quelle coordonnée globale augmente ?',['x','y','Aucune'],1,'Le vecteur unitaire local (1,0) est envoyé sur (0,1).'],
    seminar:'Un chariot avance droit à 0,4 m/s au sol pendant 3 s. Son axe avant est à 180° de l’axe global x positif. Quel est son déplacement global ?',
    seminarAnswer:'L’intégrale donne 1,2 m. La rotation de 180° donne (−1,2 ; 0) m. Précise si la vitesse est mesurée par une roue ou estimée au sol.',
    glossary:[['Intégrale','Limite d’une somme pondérée sur un intervalle, sous les conditions du modèle.'],['Matrice de rotation','Transformation linéaire qui conserve les longueurs et tourne les directions.']],
    sources:['integral','matrices']
  })
];

const engineeringPhysics = [
  engineeringLesson('moments','Forces et moments sur un châssis',{
    goal:'Construire un bilan des moments et prédire le signe d’une rotation ou la répartition des appuis.',
    prerequisite:'Bilan des forces, trigonométrie et Newton.',
    sections:[
      ['Choisir le système','Isole le châssis rigide dans le plan. Représente le poids à son centre de masse et les réactions aux points de contact. Choisis l’axe des moments et annonce le sens positif.'],
      ['Bras de levier','La norme du moment vaut rF sin θ en N·m, avec r en m et F en N [1]. En 2D le signe vient du sens de rotation. Multiplier la force par la distance perpendiculaire à sa ligne d’action donne la même norme.'],
      ['Équilibre','À l’équilibre, la somme des forces et celle des moments autour d’un même axe valent zéro. Choisir un pivot au niveau d’un appui élimine le moment de sa réaction et facilite le calcul.'],
      ['Adhérence','Le frottement statique s’ajuste jusqu’à une borne μₛN dans le modèle sec [2]. Un appui déchargé peut limiter l’effort transmissible. Une accélération ou une surface irrégulière modifie le bilan.']
    ],
    dossier:'Compare les exemples de signes et de bras de levier dans [1] avec la borne de frottement statique dans [2].',
    activity:'Un châssis immobile repose sur deux lignes d’appui horizontales espacées de 0,20 m. Son poids de 12 N agit verticalement, à 0,05 m de l’appui arrière vers l’avant. Les appuis ne fournissent que des réactions verticales et aucune autre charge n’agit. Trouve les deux réactions.',
    correction:'1. Pivot arrière, sens antihoraire positif : +0,20 R_av − 0,05 × 12 = 0. 2. R_av = 3 N. 3. La somme verticale impose R_ar = 12 − 3 = 9 N. 4. Les deux valeurs sont positives et l’appui proche du centre de masse porte davantage. L’accélération et les charges latérales sont exclues.',
    quiz:['Quel est le moment d’une force dont la ligne d’action traverse le pivot ?',['F × r','0 N·m','F/r'],1,'Le bras de levier perpendiculaire est nul.'],
    seminar:'Un châssis de poids 12 N repose à l’équilibre sur deux appuis espacés de 0,20 m. Son centre de masse se situe à 0,18 m de l’appui arrière vers l’avant, sans autre charge. Calcule les deux réactions verticales et compare l’adhérence arrière à celle du même châssis avec le centre à 0,05 m de l’appui arrière, pour un même coefficient de frottement statique.',
    seminarAnswer:'On trouve 10,8 N à l’avant et 1,2 N à l’arrière. À coefficient statique égal, l’effort longitudinal transmissible par l’essieu arrière diminue.',
    glossary:[['Moment','Effet de rotation d’une force par rapport à un point ou un axe.'],['Bras de levier','Distance perpendiculaire du pivot à la ligne d’action.']],
    sources:['torque','friction'],lab:'moments'
  }),
  engineeringLesson('induction-rotation','Flux magnétique, induction et rotation',{
    goal:'Prédire la tension induite moyenne et relier couple, vitesse de rotation et puissance.',
    prerequisite:'Fonctions, angles, dérivée et moments.',
    sections:[
      ['Du champ au flux','Avec un champ uniforme, une boucle plane d’aire A et une normale formant l’angle θ avec le champ, Φ=B A cos θ. B s’exprime en teslas, A en m² et le flux en webers [1].'],
      ['Variation du flux','Pour N spires identiques et une orientation fixée, la tension induite vaut −N dΦ/dt, en volts [1]. Le signe de Lenz dépend de l’orientation du contour. Un flux constant ne crée pas de tension induite.'],
      ['Puissance de rotation','Pour un couple τ parallèle à l’axe, P=τω, avec τ en N·m et ω en rad/s [2]. Un couple de 0,10 N·m à 20 rad/s donne 2,0 W mécaniques.'],
      ['Du modèle à la mesure','Le calcul de flux suppose un champ uniforme et néglige la géométrie réelle du bobinage. La puissance calculée correspond à l’arbre. Les pertes électriques et mécaniques demandent des mesures séparées.']
    ],
    dossier:'Dans [1], lis les cas où le champ, l’aire ou l’orientation changent. Dans [2], compare la définition du travail en rotation et celle de sa puissance.',
    activity:'Avec une convention fixe d’orientation du contour et de la normale, le flux orienté par spire passe de +0,006 à +0,002 Wb en 0,20 s, identiquement pour chacune des 50 spires. Calcule la force électromotrice moyenne signée dans cette convention.',
    correction:'1. ΔΦ = −0,004 Wb. 2. Diviser par 0,20 s donne −0,020 Wb/s. 3. Multiplier par −50 donne +1,0 V dans le sens convenu. 4. La valeur instantanée peut varier pendant l’intervalle.',
    quiz:['Quel cas donne une tension induite instantanée nulle ?',['Flux constant','Variation rapide du flux','Changement de flux à aire fixe'],0,'La dérivée d’un flux constant vaut zéro.'],
    seminar:'Dans un modèle idéal à vide, deux bobinages ont respectivement 20 et 50 spires. Chaque spire est soumise à la même variation non nulle de flux magnétique pendant le même intervalle. Calcule le rapport du module de la tension moyenne du second au premier et discute ce qui peut changer avec une charge.',
    seminarAnswer:'Le rapport des tensions à vide idéales vaut 50/20 = 2,5. La résistance interne et la charge peuvent changer le rapport des tensions mesurées.',
    glossary:[['Flux','Intégrale du champ magnétique normal à une surface.'],['Force électromotrice','Travail par unité de charge autour d’un circuit, exprimé en volts.']],
    sources:['induction','mechanicalPower']
  })
];

const engineeringLogic = engineeringLesson('boole','Algèbre de Boole et décision du robot',{
  goal:'Écrire une condition d’autorisation, établir sa table de vérité et traduire la règle en algorithme.',
  prerequisite:'Propositions et validité déductive.',
  sections:[
    ['Variables observables','Définis des booléens A = ordre de marche, V = mesure valide et O = obstacle détecté. Sépare les valeurs des mesures (par exemple 0,18 m) des propositions calculées.'],
    ['Portes logiques','ET est vrai si toutes les entrées sont vraies. OU est vrai si au moins une est vraie. NON inverse un bit [1]. La permission de marche M = A ET V ET NON O.'],
    ['Complément et tests','L’arrêt est NON A OU NON V OU O par les lois de De Morgan. Une table à trois entrées a huit lignes. Une seule ligne autorise la marche : A vrai, V vrai et O faux.'],
    ['Du calcul au comportement','Recalculer la règle à chaque lecture. Une lecture indisponible force V à faux. Pour garder une marge d’arrêt, il faut aussi borner le délai de lecture, la vitesse et la distance de freinage. Une décision logique correcte ne garantit pas l’arrêt physique : un défaut du capteur, du pilote ou de l’alimentation peut invalider le modèle. Prévoir une coupure indépendante accessible et ne pas assimiler cet exercice à une fonction de sécurité certifiée.']
  ],
  dossier:'Résous un exercice de table de vérité du MIT [1] et repère la place des parenthèses dans la négation d’une expression.',
  activity:'Un mode d’essai ajoute une autorisation B. Propose une règle où un ordre de marche A ou d’essai B suffit, sous réserve d’une mesure valide et d’une zone libre.',
  correction:'Écrire M=(A OU B) ET V ET NON O. Si A est faux et B vrai, le premier groupe vaut vrai. Il faut encore V vrai et O faux. Écrire A OU (B ET V ET NON O) laisserait A contourner les deux conditions.',
  quiz:['Si V est faux, que vaut M pour la règle de base ?',['Vrai quand A est vrai','Faux','Dépend de O'],1,'Un ET dont une entrée est fausse rend la permission fausse.'],
  seminar:'Écris les huit lignes pour la règle de base et identifie trois tests de faute. Explique comment tester un état « lecture périmée ».',
  seminarAnswer:'Inclure la seule autorisation (1,1,0) et des fautes isolées : ordre absent, mesure invalide, obstacle présent. Traiter un horodatage trop ancien comme V=0 et tester la valeur limite.',
  glossary:[['Prédicat','Condition qui prend la valeur vraie ou fausse.'],['Table de vérité','Recensement des résultats pour toutes les entrées booléennes.']],
  sources:['boolean']
});

const engineeringMethod = engineeringLesson('protocole-robotique','Cahier des charges, protocole et incertitudes',{
  goal:'Transformer un besoin en exigences mesurables et définir un essai falsifiable.',
  prerequisite:'Vérification d’une source et conversion d’unités.',
  sections:[
    ['Du besoin à l’exigence','Définir l’usage, l’environnement et les limites. Au lieu de « le robot freine vite », écrire « sur ce sol et à 0,20 m/s au plus, l’arrêt doit intervenir dans les 0,12 m après détection ». La valeur est un exemple de cahier des charges, à vérifier.'],
    ['Protocole avant essai','Consigner la version du code, la charge de la batterie, le sol, la cible, la méthode de chronométrage et les limites des instruments. Prévoir un moyen d’arrêt et faire d’abord des répétitions en simulation ou roues levées.'],
    ['Incertitudes','La dispersion de répétitions informe une composante de type A. Résolution et étalonnage peuvent informer une composante de type B [1]. Il faut identifier le mesurande et les conditions avant de combiner les composantes.'],
    ['Décision prudente','Si le seuil est 12 cm et une mesure vaut 11,8 cm avec une marge de mesure fixée à 0,5 cm, sa borne supérieure est 12,3 cm. Ce résultat ne confirme pas le respect de l’exigence avec cette règle de décision.']
  ],
  dossier:'Dans [1], compare l’évaluation de type A et de type B. Dans [2], cherche comment l’évaluation du prototype guide une itération de conception.',
  activity:'Trois distances finales simulées sont 10,5 ; 11,0 ; 11,8 cm (sol plat, résolution 1 mm). Le critère est : plus grande distance + marge de 0,5 cm ≤ 12 cm. Calcule la borne retenue, décide si les données suffisent à valider le critère, puis propose une méthode de relevé reproductible.',
  correction:'1. Comparer selon une règle décidée avant l’essai. 2. Avec la règle « maximum observé + marge ≤ seuil », prendre 11,8 cm. 3. 11,8 + 0,5 = 12,3 cm, au-delà de 12 cm. 4. Conclure que la série ne valide pas cette exigence. Des répétitions dans les mêmes conditions et sous d’autres conditions sont nécessaires avant de généraliser.',
  quiz:['Quelle donnée faut-il conserver pour reproduire un test ?',['Le score final seul','La charge, le sol et la version de configuration','Seulement la marque du capteur'],1,'Les conditions et la configuration identifient le système réel éprouvé.'],
  seminar:'Propose trois exigences traçables pour AU-01 et une observation qui invaliderait chacune.',
  seminarAnswer:'Exemples : masse maximale et réponse de la balance, dérive latérale sur une distance donnée et mesure de l’écart, arrêt avant une limite matérialisée et relevé de distance. Précise chaque condition d’essai et chaque unité.',
  glossary:[['Mesurande','Grandeur que l’on cherche à mesurer.'],['Exigence','Critère observable, accompagné de ses conditions de vérification.']],
  sources:['uncertainty','design'],lab:'incertitudes'
});
