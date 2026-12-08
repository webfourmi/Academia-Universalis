const freecadManual = 'https://github.com/FreeCAD/FreeCAD-documentation/blob/0499378a238ce4c77c643b9cc4a03d0947381e45/wiki/';
Object.assign(engineeringSources,{
  sketch:engineeringText('Projet FreeCAD','Documentation · Sketch','s. d.',freecadManual+'Sketch.md','Esquisse, géométrie contrainte et opérations dépendantes. Documentation lue dans le dépôt primaire à la révision indiquée.'),
  pad:engineeringText('Projet FreeCAD','Documentation · PartDesign Pad','s. d.',freecadManual+'PartDesign_Pad.md','Extrusion d’un profil et définition de sa longueur. Documentation primaire révisionnée.'),
  techdraw:engineeringText('Projet FreeCAD','Documentation · TechDraw Length Dimension','s. d.',freecadManual+'TechDraw_LengthDimension.md','Cotation linéaire en vue et tolérances supérieure et inférieure. Documentation primaire révisionnée.'),
  printSafe:engineeringText('NIOSH · CDC','Approaches to Safe 3D Printing','2023','https://www.cdc.gov/niosh/publications/numbered/2024-103.html','Émissions, risques d’atelier et méthodes de réduction de l’exposition.'),
  machineElements:engineeringText('Martin Culpepper · MIT OpenCourseWare','2.72 Elements of Mechanical Design · Lecture Notes','2009','https://ocw.mit.edu/courses/2-72-elements-of-mechanical-design-spring-2009/pages/lecture-notes/','Shafts & ways, roulements et actionneurs, séances 3, 7 et 14.'),
  magneticForce:engineeringOpenStax('university-physics-volume-2','11-4-magnetic-force-on-a-current-carrying-conductor','Magnetic Force on a Current-Carrying Conductor','Produit vectoriel et force sur un conducteur rectiligne.'),
  pythonCollections:engineeringText('Python Software Foundation','The Python Tutorial · Data Structures','s. d.','https://docs.python.org/3/tutorial/datastructures.html','Listes, tuples, dictionnaires et parcours.'),
  labWriting:engineeringText('Purdue University · Engelberth Research Group','General Information and Suggestions for Technical Writing','s. d.','https://engineering.purdue.edu/ERG/guide/General%20Info','Construction d’un rapport technique, figures et comparaison au modèle.')
});
engineeringSources.freecad.splice(0,engineeringSources.freecad.length,...engineeringSources.sketch);

addEngineeringYearOne('physique',engineeringLesson('champs-et-courant','Champ magnétique, courant et action mécanique',{
  goal:'Déterminer la direction d’un champ et estimer la force sur une portion de conducteur.',
  prerequisite:'Courant électrique, vecteurs, sens de rotation et unités SI.',
  sections:[
    ['Champ et repère','Un champ magnétique B a une direction et une intensité, en teslas. Les lignes dessinent des directions locales et sont des représentations, sans fils matériels [1]. Décris le repère avant de parler de sens.'],
    ['Force sur un conducteur','Pour un segment rectiligne de longueur L en m, courant I en A et champ uniforme, F=I L⃗×B⃗. La norme vaut BIL sin θ, où θ est l’angle courant–champ [2]. Inverser le courant inverse la force ; si le segment est parallèle au champ, la force idéale est nulle.'],
    ['D’un segment au moteur','Des forces opposées sur deux côtés d’une boucle peuvent produire un couple. Pour relier ce modèle à un moteur réel, il faut la géométrie du bobinage, le nombre de spires et la variation du champ selon la position. La formule du conducteur seul donne un ordre de grandeur.'],
    ['Détecter les effets parasites','Un capteur magnétique lit un champ local qui peut inclure celui des moteurs. Compare un relevé moteurs à l’arrêt et un relevé à la même orientation avec les moteurs en service. Éloigner le capteur ou modifier le chemin des câbles peut réduire une perturbation, à confirmer par mesure.']
  ],
  dossier:'Dans [1], relève les conventions de représentation. Dans [2], repère une orientation donnant une force nulle et une inversion du sens.',
  activity:'Dans un modèle virtuel, un segment rectiligne de 30 mm parcouru par un courant de 0,40 A est soumis à un champ magnétique uniforme de 0,25 T. Calcule le module de la force quand l’angle courant–champ vaut 90°, puis 30°.',
  correction:'1. L=0,030 m. 2. À 90°, F=0,25×0,40×0,030=0,0030 N. 3. À 30°, multiplier par sin 30°=0,5 donne 0,0015 N. 4. Le sens dépend d’un produit vectoriel, donc la norme seule ne suffit pas. Reviens à la section « Force sur un conducteur » si le champ et le courant ont été inversés dans le calcul du signe.',
  quiz:['Que se passe-t-il si le segment est parallèle au champ ?',['Force nulle dans ce modèle','Force maximale','Direction seule indéterminée'],0,'Le produit vectoriel s’annule lorsque les deux directions sont parallèles.'],
  seminar:'Propose comment distinguer un décalage d’orientation d’une perturbation liée à la commande moteur.',
  seminarAnswer:'Immobiliser le capteur et répéter plusieurs valeurs de commande, puis répéter l’essai à une autre orientation. Une variation avec la commande à orientation fixe oriente vers une perturbation locale.',
  glossary:[['Tesla','Unité SI d’induction magnétique.'],['Produit vectoriel','Opération dont la direction suit la règle de la main droite et dont la norme comporte le sinus de l’angle.']],
  sources:['field','magneticForce'],lab:'force-magnetique',
  practice:[['Changer le courant','Un segment rectiligne à angle fixe par rapport à un champ magnétique uniforme et non nul subit une force magnétique initiale non nulle. Sans changer le champ ni la géométrie, double la valeur absolue du courant et inverse son sens. Que devient la force ?','Le modèle est linéaire en I. La force double en norme et sa direction s’inverse. La prédiction suppose que le champ imposé garde sa valeur.']],
  recall:['Quelle hypothèse géométrique utilise BIL sin θ ?','Un segment rectiligne portant un courant et soumis à un champ uniforme sur ce segment.']
}));

addEngineeringYearOne('electronique',engineeringLesson('composants-rc','Diodes, condensateurs et réponse RC',{
  goal:'Distinguer résistance, diode et condensateur, puis estimer le temps de charge d’un RC.',
  prerequisite:'Loi d’Ohm, circuits série et réponse exponentielle du premier ordre.',
  sections:[
    ["Démonstration et condition initiale","La maille donne U=Ri+uC et i=C duC/dt. Donc RC duC/dt+uC=U. Pour une tension initiale u0, la solution est uC(t)=U+(u0−U)exp(−t/RC). En décharge vers zéro, uC=u0 exp(−t/RC). Référence consultée : OpenStax, University Physics 2, §10.5, https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits."],
    ["Exercice corrigé : délai de seuil","Avec τ=0,10 s, une charge initialement nulle atteint 90 % de sa valeur finale après −τ ln(0,10)=0,2303 s. Un filtre RC peut donc retarder une détection ; vérifier ce délai dans le budget temporel global."],
    ['Choisir le modèle de chaque composant','Une résistance idéale donne U=RI. Dans le modèle simplifié, une diode conduit dans un sens au-delà d’une tension qui dépend du courant et de la température. Lire sa fiche. Un condensateur idéal vérifie q=CU, avec q en coulombs et C en farads. Sa tension ne change pas instantanément sous un courant fini.'],
    ['Charge à tension constante','Pour une source idéale U, une résistance R et un condensateur initialement déchargé, uC=U(1−e^(−t/RC)) [1]. R en Ω et C en F donnent τ=RC en s. Le courant vaut (U−uC)/R et décroît vers zéro.'],
    ['Interprétation et ordres de grandeur','Avec R=10 kΩ et C=10 µF, τ=0,10 s. Sous 5 V, après 0,10 s, uC≈3,16 V. Ce délai peut lisser une variation rapide, mais retarde aussi un changement réel. Un lissage matériel ne remplace pas l’arrêt sur données périmées.'],
    ['Éprouver le montage ou le modèle','Comparer uC à t=0, τ et 3τ. En réalisation, vérifier la tension nominale et la polarité d’un condensateur polarisé. Débrancher et s’assurer qu’il est déchargé avant modification. La résistance interne de la source, la fuite et la tolérance de C expliquent une partie des écarts.']
  ],
  dossier:'Dans [1], compare l’évolution de la tension et du courant. Dans [2], relève l’effet de l’impédance d’un voltmètre sur un circuit.',
  activity:'Un condensateur de 47 µF, initialement déchargé, est relié à une source idéale de 5 V par une résistance de 4,7 kΩ. Calcule τ, la tension du condensateur à τ et le courant initial.',
  correction:'1. Convertir : R=4700 Ω, C=47×10⁻⁶ F, donc τ=0,2209 s. 2. uC(τ)=5(1−e⁻¹)≈3,16 V. 3. i(0)=5/4700 A≈1,06 mA. Le courant est maximal au départ, quand le condensateur est déchargé. Vérifie les préfixes k et µ si le temps est irréaliste.',
  quiz:['Que devient le temps de réponse si C double à R constant ?',['Il double','Il est divisé par deux','Il reste identique'],0,'La constante τ est proportionnelle à C.'],
  seminar:'Choisis deux moyens de vérifier le modèle indépendamment de la lecture de la valeur nominale.',
  seminarAnswer:'Mesurer R hors tension et déterminer τ sur un relevé de charge à 63,2 % de la tension finale. Évaluer la résolution, puis comparer τ/R à la valeur de C attendue.',
  glossary:[['Condensateur','Composant qui stocke une charge selon sa capacité et sa tension dans le modèle idéal.'],['Constante RC','Produit R×C donnant l’échelle de temps du circuit.']],
  sources:['rc','meter'],lab:'rc-charge',
  practice:[["TD 1 · Constante de temps","R=2,2 kΩ et C=100 µF. Indice : convertir en SI.","τ=0,22 s."],["TD 2 · Charge","Sous 5 V, condensateur initialement déchargé, τ=0,22 s. Calculer uC après 0,44 s.","5(1−e⁻²)≈4,323 V."],["TD 3 · Décharge","u0=5 V, τ=0,22 s. Quand uC atteint-elle 1 V ?","t=τ ln(5)≈0,354 s."],["TD 4 · Projet","Un filtre RC idéal doit atteindre 90 % d’un échelon en 50 ms au plus. Déduire τ maximale.","τ≤0,05/ln(10)≈21,7 ms. Vérifier tolérances, autres délais et réponse réelle ; ne pas assimiler filtre à sécurité."],['Décharge','Un condensateur à 4 V se décharge à travers un RC de constante 0,5 s. Prédis la tension à 1 s.','uC=4e⁻²≈0,54 V. La décharge tend vers 0 V sans changer la polarité dans le modèle.']],
  recall:['Comment se distinguent la tension et le courant pendant la charge ?','La tension du condensateur monte vers U et le courant décroît depuis U/R vers zéro.']
}));

addEngineeringYearOne('electronique',engineeringLesson('instrumentation-basse-tension','Instrumenter un circuit basse tension et interpréter la lecture',{
  goal:'Choisir la position d’un instrument, calculer son effet et établir un diagnostic de chute de tension.',
  prerequisite:'Loi d’Ohm, puissance en W et règles de nœuds.',
  sections:[
    ["Exercice corrigé : charge de mesure","Deux résistances de 100 kΩ forment un diviseur sous 5 V. Avec un voltmètre de 10 MΩ, la branche basse équivaut à 99,01 kΩ et la lecture est 2,4876 V. L’écart par rapport à 2,5 V vaut −0,0124 V, soit environ −0,50 %. Ce calcul isole l’effet de charge, sans inclure la précision propre du voltmètre."],
    ['Le montage réel','Un voltmètre se branche en parallèle des points mesurés. Un ampèremètre s’insère en série, avec configuration et protection adaptées [1]. Pour un premier essai, travailler sur une source basse tension protégée, vérifier les bornes du multimètre hors alimentation et éviter tout contact direct en mode ampèremètre entre les deux pôles.'],
    ['Mesure indirecte du courant','Une résistance connue de faible valeur en série permet d’estimer I=U/R par une mesure de tension. La chute qu’elle ajoute modifie le circuit et elle dissipe I²R. Choisis une puissance nominale adaptée et commence dans le simulateur.'],
    ['Charge introduite par le voltmètre','Sur un diviseur équilibré de deux résistances de 100 kΩ sous 5 V, on attend 2,50 V à vide. Un voltmètre d’entrée 1 MΩ en parallèle avec la résistance du bas donne une branche équivalente d’environ 90,9 kΩ. La lecture devient 5×90,9/190,9≈2,38 V.'],
    ['Interpréter et isoler','Une chute au démarrage peut venir de la source, d’un câble, d’un connecteur ou de la protection du pilote. Mesure aux bornes de la source puis de la charge, à conditions comparables. L’acquisition lente peut manquer un pic ; consigne alors cette limite au lieu de déclarer le pic absent.']
  ],
  dossier:'Dans [1], compare les impédances idéales et réelles des instruments. Dans [2], repère les conditions de courant et de température du pilote.',
  activity:'Un shunt de 0,20 Ω donne 0,12 V pendant un essai stable. Calcule I et la puissance dissipée par le shunt. La source donne 5,0 V et la charge 4,6 V. Quelle chute reste hors du shunt ?',
  correction:'1. I=0,12/0,20=0,60 A. 2. P=UI=0,12×0,60=0,072 W. 3. La chute totale vaut 0,40 V ; hors shunt, 0,28 V. Ces faits ne localisent pas à eux seuls le défaut. Pour trancher, mesure les chutes élément par élément sous la même charge.',
  quiz:['Pourquoi un ampèremètre ne se branche-t-il pas directement aux bornes de la source ?',['Il a une faible résistance et peut créer un court-circuit','Il annule le champ','Il augmente la résolution du capteur'],0,'Sa faible résistance sert à limiter la perturbation en série.'],
  seminar:'Prépare une série de mesures qui distingue une source insuffisante d’un câble avec mauvais contact.',
  seminarAnswer:'Observer la tension de la source chargée, celle du pilote et celle aux deux extrémités du câble dans la même configuration. Une chute dès la source suggère une limite de celle-ci ; une chute entre source et pilote situe davantage la perte côté câblage.',
  glossary:[['Shunt','Résistance connue servant à estimer un courant par sa chute de tension.'],['Impédance d’entrée','Charge électrique présentée par l’instrument au montage.']],
  sources:['meter','drive'],lab:'instrumentation',
  practice:[["TD 1 · Shunt","R=0,1 Ω, tension 80 mV. Calculer I et P.","I=0,8 A ; P=0,064 W."],["TD 2 · Charge de mesure","Diviseur 10 kΩ + 10 kΩ sous 5 V, voltmètre de 100 kΩ en parallèle sur la branche basse.","R basse équivalente 9,091 kΩ ; lecture 2,381 V ; écart −0,119 V."],["TD 3 · Chute de tension","Source chargée 5,0 V, pilote 4,7 V, courant 0,6 A. Estimer résistance série équivalente du chemin.","0,3/0,6=0,5 Ω ; dissipation 0,18 W si modèle résistif. Ne localise pas le défaut."],["TD 4 · Projet","Un journal lent ne montre aucune chute au démarrage. Peut-on exclure les transitoires ?","Non. Définir cadence et bande passante adaptées, comparer mesures source et charge dans les mêmes conditions. Commencer en simulation ou banc basse tension protégé."],['Contrôle d’unité','Avec le même shunt la lecture est de 45 mV. Convertis puis estime le courant.','0,045 V/0,20 Ω=0,225 A, soit 225 mA. Convertir les millivolts avant la division évite une erreur de facteur 1000.']],
  recall:['Comment chercher une chute de tension parasite ?','Comparer les tensions à la source, à la charge et aux bornes des éléments du chemin, avec la même charge.']
}));

addEngineeringYearOne('genie-mecanique',engineeringLesson('axes-roulements','Guider un axe et répartir les charges aux appuis',{
  goal:'Choisir un schéma de guidage et calculer la répartition des réactions sous une charge latérale.',
  prerequisite:'Schéma d’isolement, moments et liaisons.',
  sections:[
    ["Réactions générales et vérification","Pour une charge verticale F à la distance x de A, avec B à L, le bilan des moments donne RB=Fx/L et RA=F(1−x/L), en négligeant le poids de l’arbre. Vérifier le résultat en prenant les moments autour de B. Un appui unilatéral ne peut reprendre une réaction négative sans autre dispositif. Référence contrôlée : OpenStax University Physics 1 §12.2, https://openstax.org/books/university-physics-volume-1/pages/12-2-examples-of-static-equilibrium."],
    ["Flexion et géométrie","Pour une poutre circulaire pleine idéale, le moment quadratique vaut I=πd⁴/64. À matériau identique, doubler le diamètre multiplie la rigidité de flexion EI par 16. Ce résultat ne suffit pas pour valider un arbre réel soumis aussi à torsion, concentrations de contraintes et fatigue."],
    ['Fonctions d’un guidage','Un arbre de roue doit tourner tout en restant positionné. Distingue la charge radiale perpendiculaire à l’axe et la charge axiale parallèle. Le guidage, le maintien axial et la transmission du couple peuvent être confiés à des interfaces différentes [1].'],
    ['Prendre le bon corps libre','Modélise un axe appuyé en A et B. Une charge F située entre appuis conduit à des réactions positives en général ; un porte-à-faux peut inverser une réaction. Établis la somme des forces et celle des moments en utilisant les distances en m pour obtenir des N·m.'],
    ['Exemple avec porte-à-faux','Les appuis sont à x=0 et x=0,040 m, une charge descendante de 10 N agit à x=0,060 m. Le bilan autour de A donne R_B×0,040=10×0,060, donc R_B=15 N. R_A=10−15=−5 N. Le support doit pouvoir reprendre ce signe.'],
    ['Dimensionnement à compléter','Comparer palier lisse et roulement selon effort, vitesse, frottement et encombrement [1]. Vérifie les charges admissibles et le montage dans la fiche exacte. La résistance de l’axe, le jeu et la durée de vie nécessitent des données supplémentaires ; ce bilan ne les certifie pas.']
  ],
  dossier:'Consulter les séances 3 et 7 du MIT [1] sur arbres et guidage, puis relever l’objectif physique poursuivi par un montage d’appuis.',
  activity:'Deux appuis sont séparés de 50 mm. Une charge de 12 N agit à 20 mm de A, entre les appuis. Calcule R_A et R_B.',
  correction:'1. L=0,050 m et x=0,020 m. 2. Le moment autour de A donne R_B=12×0,020/0,050=4,8 N. 3. R_A=7,2 N. 4. Vérifie la somme et le sens des deux réactions. La charge proche de A produit la plus grande réaction à A.',
  quiz:['Une réaction d’appui peut-elle dépasser la charge unique ?',['Oui, avec un porte-à-faux','Uniquement avec une charge nulle','Non, indépendamment de la géométrie'],0,'Une autre réaction de sens opposé peut conserver la somme des forces.'],
  seminar:'Décris deux observations au banc qui feraient suspecter un défaut de guidage.',
  seminarAnswer:'Vérifier hors alimentation la liberté de rotation, le jeu radial et l’alignement. Comparer ensuite, dans un montage immobilisé, courant à vide et bruit pour des configurations autrement identiques.',
  glossary:[['Porte-à-faux','Partie d’un élément située au-delà de son dernier appui.'],['Charge axiale','Effort appliqué suivant l’axe du guidage.']],
  sources:['machineElements','torque'],lab:'reactions-appuis',
  practice:[["TD 1 · Charge centrée","Deux appuis distants de 60 mm, charge centrale 18 N. Indice : symétrie.","9 N par appui, poids propre négligé."],["TD 2 · Charge décentrée","Même axe, charge 18 N à 20 mm de A.","RB=6 N ; RA=12 N. Vérifier moments et forces."],["TD 3 · Porte-à-faux","Appuis à 0 et 60 mm, charge 18 N à 80 mm.","RB=24 N ; RA=−6 N. Le montage doit pouvoir reprendre la réaction négative."],["TD 4 · Projet","Comparer deux axes pleins de diamètre 4 et 6 mm, même matériau et longueur. Indice : I proportionnel à d⁴.","Rapport EI= (6/4)^4=5,0625. La rigidité de flexion augmente, mais vérifier torsion, fatigue, montage et charges admissibles."],['Réduire le porte-à-faux','Pour l’exemple de 10 N, rapproche la charge de 0,060 à 0,050 m.','R_B=10×0,050/0,040=12,5 N et R_A=−2,5 N. Les deux efforts d’appui sont moins sévères en valeur absolue.']],
  recall:['Quel contrôle simple vérifie le bilan d’un axe ?','Vérifier que la somme des efforts et la somme des moments sont nulles pour les signes et les distances annoncés.']
}));

addEngineeringYearOne('genie-mecanique',engineeringLesson('moteurs-et-point-de-service','Choisir moteur et réducteur à partir d’un point de service',{
  goal:'Associer effort, couple, vitesse et courant à un point de service réaliste du robot.',
  prerequisite:'Puissance, frottement, couples et rapports de transmission.',
  sections:[
    ["Bilan dynamique en montée","Pour un modèle de translation à faible vitesse, F=m a+mg sin θ+Fpertes. Exemple hypothétique : m=2 kg, a=0,2 m/s², θ=5° et pertes=0,5 N donnent F≈2,61 N. Avec deux roues de rayon 0,04 m partageant également la traction, le couple par roue vaut environ 0,052 N·m. Négliger ici l’inertie de rotation ; vérifier adhérence et marge sur le point de service réel."],
    ["Couple, vitesse et puissance utile","À v=0,20 m/s dans cet exemple, la puissance de traction totale est environ 0,52 W. Avec un réducteur de rendement 0,75, les moteurs doivent fournir ensemble environ 0,70 W mécaniques. La puissance électrique est supérieure si leur rendement est inférieur à un ; ajouter les autres consommateurs séparément."],
    ['Partir du besoin','Pour une roue de rayon r en m roulant sans glissement, ω=v/r en rad/s. Un effort tangentiel F fournit τ=Fr au contact. En montée uniforme idéale, une composante du poids m g sin θ s’ajoute aux pertes de roulement et aux autres résistances.'],
    ['Répartir l’effort','Deux roues qui partagent l’effort de manière égale fournissent chacune la moitié de F. Si une roue patine ou porte moins de charge, ce partage devient une approximation. La borne d’adhérence limite l’effort transmissible, même lorsque le moteur peut fournir davantage.'],
    ['Relier au moteur','Pour une réduction i avec rendement η supposé, ω_m=iω_r et τ_m≈τ_r/(iη). Vérifie les deux conditions à la tension prévue sur la courbe du moteur, et le comportement de la source au démarrage. Un couple de blocage ne définit pas un point continu utilisable [1].'],
    ['Épreuve progressive','Vérifier roues levées et alimentation prévue, sous coupure accessible. Ensuite, consigner le courant et la vitesse au sol à faible vitesse avant de changer la pente ou la charge. L’arrêt en cas de chauffe anormale ou comportement imprévu fait partie du protocole.']
  ],
  dossier:'Étudier la séance « Actuators » du MIT [1] et retrouver dans les documents du pilote [2] les conditions de limitation électrique.',
  activity:'Deux roues de rayon 0,04 m partagent F=3 N. La vitesse cible vaut 0,20 m/s. Calcule couple et vitesse par roue, puis les valeurs moteur avec i=20 et η=0,75.',
  correction:'1. Une roue reprend 1,5 N. Son couple vaut 1,5×0,04=0,060 N·m. 2. ω_r=0,20/0,04=5 rad/s. 3. ω_m=100 rad/s, soit environ 955 tr/min, et τ_m=0,060/(20×0,75)=0,0040 N·m. 4. Ce point est requis en régime modélisé et doit être comparé à la courbe constructeur et aux pertes réelles.',
  quiz:['Pourquoi éviter de choisir un moteur uniquement sur son couple de blocage ?',['Il donne une vitesse nulle et un courant élevé','Il donne la vitesse maximale autorisée','Il indique directement l’autonomie'],0,'Le blocage est un cas extrême distinct du fonctionnement utile et souvent thermiquement limité.'],
  seminar:'Explique ce que tu compares entre un essai à vide et un essai sur sol.',
  seminarAnswer:'Mesurer vitesse et courant avec le même réglage, la même alimentation et une durée comparable. L’écart révèle une charge accrue ou des pertes, à isoler ensuite par des essais de roulement, d’alignement et d’adhérence.',
  glossary:[['Point de service','Couple et vitesse nécessaires dans une condition de fonctionnement donnée.'],['Couple de blocage','Couple à vitesse nulle pour la condition d’alimentation spécifiée.']],
  sources:['machineElements','drive'],lab:'dimensionnement-traction',
  practice:[["TD 1 · Roulement","Rayon 50 mm, vitesse 0,25 m/s.","ω=5 rad/s, soit environ 47,75 tr/min, sans glissement."],["TD 2 · Traction","Deux roues partagent 4 N, rayon 50 mm.","Couple par roue 0,10 N·m ; puissance totale à 0,25 m/s=1 W."],["TD 3 · Point moteur","Pour le cas précédent i=10, rendement 0,8.","Chaque moteur : 50 rad/s, 0,0125 N·m, 0,625 W mécaniques. Total 1,25 W."],["TD 4 · Projet en pente","Robot fictif 2 kg, pente 5°, accélération 0,1 m/s², pertes 0,4 N, deux roues de rayon 0,04 m. Calculer effort et couple par roue.","F=2×0,1+2×9,81 sin(5°)+0,4≈2,31 N ; couple par roue ≈0,0462 N·m. Vérifier adhérence, courbe moteur et marge thermique avant choix."],['Effet du rayon','Sans changer v ou F, que fait une roue de rayon double ?', 'Le couple requis double tandis que la vitesse angulaire est divisée par deux. La puissance mécanique idéale Fv reste constante.']],
  recall:['Quelle relation vérifie sommairement ton calcul de transmission ?','La puissance de sortie τω doit être inférieure ou égale à la puissance d’entrée dans un système passif.']
}));

addEngineeringYearOne('materiaux',engineeringLesson('metaux-rigidite','Métaux, polymères et tenue mécanique d’une interface',{
  goal:'Relier structure, masse et rigidité, puis comparer deux matériaux sous hypothèses explicites.',
  prerequisite:'Forces, surfaces et conversions en unités SI.',
  sections:[
    ["Du matériau à la rigidité de la pièce","En traction uniforme et élasticité linéaire, σ=F/A, ε=ΔL/L et σ=Eε, donc ΔL=FL/(EA). La rigidité axiale vaut EA/L. Doubler la section divise l’allongement par deux, sans changer le module de Young. Source vérifiée : OpenStax University Physics 1, §12.3, https://openstax.org/books/university-physics-volume-1/pages/12-3-stress-strain-and-elastic-modulus."],
    ["Exercice corrigé : aluminium et acier","Deux barres idéales de longueur 100 mm et section 10 mm² subissent 100 N en traction. La contrainte vaut 10 MPa. Avec E≈70 GPa pour l’aluminium et 200 GPa pour l’acier (OpenStax tableau 12.1), les allongements valent environ 0,0143 et 0,0050 mm. Ces valeurs indicatives ne garantissent pas la résistance de nuances particulières ni celle d’une pièce percée."],
    ['Structure et usage','Dans un métal, les électrons délocalisés contribuent à des propriétés comme la conduction, mais la famille et son traitement changent la tenue mécanique [1]. Pour une pièce imprimée en polymère, les couches et périmètres créent une dépendance à l’orientation. Compare des critères utiles à la fonction, y compris conductivité, rigidité et masse.'],
    ['Contrainte et déformation','Pour une barre uniforme en traction axiale, σ=F/A en Pa et ε=ΔL/L₀ sans dimension. Dans un domaine élastique linéaire, σ=Eε et ΔL=FL₀/(EA) [2]. La formule suppose une section uniforme et une petite déformation.'],
    ['Comparer à géométrie fixée','Pour L₀=50 mm, A=20 mm² et F=20 N, σ=1 MPa. Avec un module supposé de 2 GPa, ε=0,0005 et ΔL=0,025 mm. Avec 70 GPa, ΔL≈0,00071 mm. Ces valeurs sont des hypothèses d’exercice, pas une fiche de matériau.'],
    ['Choisir et contrôler','Calculer la masse m=ρV pour une pièce pleine, puis comparer aux pièces mesurées si la géométrie interne diffère. Pour une fixation imprimée, un effort près d’un perçage ou un fluage prolongé peut dominer le comportement. Documente l’orientation, le temps sous charge et les anomalies.']
  ],
  dossier:'Dans [1], compare liaison métallique et structure moléculaire. Dans [2], souligne les hypothèses du modèle linéaire et distingue élasticité et limite de rupture.',
  activity:'Une barre de 100 mm et 10 mm² est tirée à 15 N. Avec E=3 GPa supposés, calcule contrainte et allongement.',
  correction:'1. A=10×10⁻⁶ m² et L=0,10 m. 2. σ=15/(10⁻⁵)=1,5×10⁶ Pa, soit 1,5 MPa. 3. ε=1,5×10⁶/(3×10⁹)=0,0005. 4. ΔL=0,10×0,0005=0,00005 m, soit 0,05 mm. L’essai réel doit avoir une résolution permettant de distinguer cet ordre de grandeur.',
  quiz:['Que désigne E dans le modèle ?',['Rigidité élastique du matériau en traction','Force maximale de l’assemblage','Déformation totale en mm'],0,'E est le rapport contrainte/déformation dans le domaine linéaire.'],
  seminar:'Pourquoi une comparaison à section identique peut-elle aboutir à un autre choix qu’une comparaison à masse identique ?',
  seminarAnswer:'À section identique, la géométrie est commune et E agit directement. À masse fixée, la densité change la section disponible et donc la raideur EA/L. La fabrication et la tenue aux efforts locaux ajoutent des contraintes.',
  glossary:[['Contrainte','Effort par unité de surface dans le modèle de traction uniforme.'],['Module d’Young','Rapport entre contrainte et déformation élastique longitudinale.']],
  sources:['solids','elasticity'],lab:'traction',
  practice:[["TD 1 · Contrainte","F=60 N, A=20 mm². Indice : 1 N/mm²=1 MPa.","σ=3 MPa. Compétence : unités."],["TD 2 · Allongement","L=100 mm, A=20 mm², F=60 N, E=3000 MPa supposé. Indice : FL/(EA).","ΔL=0,1 mm, sous hypothèses de traction élastique uniforme."],["TD 3 · Masse","Deux pièces pleines de 10 cm³, densités supposées 1,25 et 2,70 g/cm³.","Masses 12,5 et 27 g. Une pièce imprimée creuse nécessite un autre volume de matière."],["TD 4 · Projet — section","Avec L=100 mm, F=60 N, E=3000 MPa et allongement maximal 0,05 mm, calculer la section minimale idéale.","A≥FL/(EΔL)=40 mm². Vérifier ensuite contraintes locales, fluage et géométrie réelle ; ce calcul ne valide pas un support percé."],['Sensibilité géométrique','Dans l’exercice, double la section en conservant F, L et E.', 'La contrainte est divisée par deux, comme la déformation et l’allongement. Le nouveau ΔL vaut 0,025 mm.']],
  recall:['Quelles hypothèses limitent ΔL=FL/(EA) ?', 'Traction axiale, section constante, petites déformations et comportement élastique linéaire.']
}));

addEngineeringYearOne('conception-numerique',engineeringLesson('cao-cotation','Dessiner, coter et modifier une pièce dans FreeCAD',{
  goal:'Créer une esquisse contrainte, produire une extrusion et contrôler un plan coté après modification.',
  prerequisite:'Leçon sur le châssis. Repère XY, dimensions fonctionnelles et mesure au pied à coulisse.',
  sections:[
    ["Degrés de liberté et intention de conception","Un point libre dans une esquisse plane possède deux degrés de liberté. Un cercle libre en possède trois : deux coordonnées du centre et un rayon. Fixer seulement son diamètre laisse deux translations possibles. Une esquisse entièrement contrainte ne garantit pas une bonne intention de conception : préférer les relations fonctionnelles aux coordonnées figées."],
    ["Chaîne paramétrique et assemblage","Définir L, W, épaisseur et entraxe comme paramètres indépendants ; dériver les positions symétriques x=L/2±entraxe/2. Pour L=60 mm et entraxe=40 mm, les axes sont à 10 et 50 mm. Si L devient 70 mm, ils passent à 15 et 55 mm. Vérifier également l’espace réservé aux têtes de vis, aux câbles et à leur démontage."],
    ['Dessin d’interface','Définis le plan de référence A (face d’appui) et deux directions de référence perpendiculaires B et C. Cote la largeur, l’épaisseur, le diamètre et la position des perçages depuis une référence commune. Évite de coter deux fois le même degré de liberté.'],
    ['Esquisse et volume','Crée un document FreeCAD et un corps Part Design. Crée sur XY une esquisse rectangulaire. Contraints les sommets, l’horizontalité et la verticalité, puis fixe la position et deux dimensions. Quand le solveur indique zéro degré de liberté, extrude par Protusion/Pad sur la longueur voulue [1] [2]. Vérifie que le solide n’a pas plusieurs pièces disjointes.'],
    ['Plan de fabrication','Dans TechDraw, insère une page et une vue du solide. Utilise des vues orthogonales ou une coupe si une cote est cachée. Sélectionne deux sommets ou une arête et ajoute une cote de longueur ; ajoute les écarts admissibles dans les propriétés [3]. Une dimension lue en vue projetée dépend de la direction de projection.'],
    ['Essai de modification','Change seulement la largeur de 30 à 34 mm et recompute. Le trou attaché à l’axe médian doit se déplacer de 2 mm si la référence gauche reste fixe. Vérifie la vue cotée : une opération qui change la topologie peut rendre une cote invalide [3]. Confirme les dimensions d’ensemble et les interfaces avant export.'],
    ['Contrat de livraison','Conserve le FCStd paramétrique et un plan indiquant unité, échelle, version et tolérances. Un fichier d’impression à maillage sert à fabriquer ; il ne porte pas les intentions de cotation. Vérifie dans le trancheur la largeur et l’épaisseur avant d’envoyer un travail.']
  ],
  dossier:'Les pages officielles révisionnées [1] à [3] permettent de vérifier géométrie contrainte, extrusion et cotation. Compare une cote pilotante dans l’esquisse et une cote documentaire dans TechDraw.',
  activity:'Modélise une plaque de 60×30×3 mm, avec un trou de diamètre 4 mm centré sur la largeur, à 10 mm du bord gauche dans le sens de la longueur. La largeur passe à 34 mm. Sans changer la longueur ni la cote à 10 mm, donne les coordonnées du centre avant et après le changement. Prends pour origine le coin inférieur gauche, x suivant la longueur et y suivant la largeur.',
  correction:'1. Choisir le coin inférieur gauche comme origine, x suivant la longueur et y suivant la largeur. 2. Le centre initial est (10,15) mm et devient (10,17) mm. 3. La surface supérieure est à z=3 mm et le trou doit traverser les 3 mm. 4. Contrôler le diamètre dans l’esquisse et la position sur une vue de dessus. Si y reste 15 mm, remplacer la cote fixe par une symétrie ou une relation largeur/2.',
  quiz:['Quel fichier conserve les dimensions pilotantes et l’historique ?',['Le modèle FCStd','Un export STL seul','Une capture de vue'],0,'Le document natif conserve les objets et contraintes. Le STL ne porte que le maillage.'],
  seminar:'Propose une stratégie de cotation du plan quand quatre fixations doivent rester alignées à un boîtier.',
  seminarAnswer:'Positionner les axes des trous depuis deux références partagées, spécifier les écarts et vérifier les entraxes réels du boîtier. Modifier les paramètres en contrôlant les quatre positions et leur symétrie.',
  glossary:[['Cote pilotante','Dimension liée à la géométrie et dont la modification met le modèle à jour.'],['Vue orthogonale','Projection suivant une direction perpendiculaire au plan de projection.'],['Cote fonctionnelle','Dimension dont l’intervalle découle du bon fonctionnement ou assemblage.']],
  sources:['sketch','pad','techdraw'],
  practice:[["TD 1 · Contraintes","Un cercle libre possède un centre (x,y) et un rayon r. Fixer le diamètre puis imposer x=10 mm. Combien de degrés de liberté restent ? Indice : compter les paramètres indépendants.","Il reste y, soit un degré de liberté. Une cote redondante ne supprime pas nécessairement un degré de liberté. Compétence : analyser une esquisse."],["TD 2 · Paramétrage","Plaque de longueur 80 mm, deux trous symétriques d’entraxe 50 mm. Calculer leurs abscisses depuis le bord gauche puis pour L=90 mm. Indice : L/2±entraxe/2.","15 et 65 mm, puis 20 et 70 mm. L’entraxe reste 50 mm. Erreur : conserver une abscisse fixe au lieu de la symétrie. Compétence : conception paramétrique."],["TD 3 · Plan fonctionnel","Plaque 60×30×3 mm, quatre trous traversants Ø4 mm, centres à 5 mm des deux bords adjacents à chaque coin. Donner les coordonnées et les entraxes. Indice : origine au coin inférieur gauche.","Centres (5,5),(55,5),(5,25),(55,25) mm ; entraxes 50 et 20 mm. Ligament nominal minimal au bord 5−2=3 mm ; cela ne démontre pas la résistance. Compétence : cotation."],["TD 4 · Projet — interface moteur","Créer dans FreeCAD une plaque pédagogique L=60 mm, W=30 mm, épaisseur 3 mm, deux trous Ø4 espacés de 40 mm sur l’axe médian. Modifier L à 70 et W à 34 mm. Indice : exprimer les centres par L/2±20 et W/2.","Centres initiaux (10,15),(50,15), finaux (15,17),(55,17) mm. Contrôler esquisse, solide, trous traversants et plan après recompute. Livrer FCStd et plan versionné. Dimensions fictives : relever le moteur réel avant fabrication. Compétence : dossier CAO."],['Plan relu','Pourquoi relever de nouveau la cote après un changement de géométrie ?', 'La modification peut modifier les références de la vue ou déplacer le trou. Comparer les cotes, vérifier l’absence de repère cassé et réviser le numéro du plan si le fichier est envoyé à l’impression.']],
  recall:['Quelle différence entre cote pilotante et cote de plan ?', 'La première impose la géométrie dans l’esquisse, la seconde communique une mesure ou une exigence de fabrication dans une vue.']
}));

addEngineeringYearOne('conception-numerique',engineeringLesson('fabrication-coupon','Fabriquer un coupon sur Ender‑3 V3 Plus et vérifier la tolérance',{
  goal:'Préparer un test de jeu sur la machine disponible et prendre une décision appuyée par des mesures.',
  prerequisite:'Exporter un solide et comprendre les plages de cotes.',
  sections:[
    ["Anisotropie et orientation","Une pièce déposée couche par couche peut présenter des propriétés différentes dans le plan des couches et à travers leurs interfaces. Orienter les éprouvettes selon les sollicitations prévues ; une cote correcte ne démontre pas la résistance mécanique. Comparer les ruptures et déformations sous un protocole identique, sans extrapoler un résultat à tous les filaments."],
    ["Exercice corrigé : chaîne de cotes","Un logement est spécifié 20,30±0,10 mm, une pièce mâle 20,00±0,08 mm. Le jeu minimal vaut 20,20−20,08=0,12 mm ; le maximal 20,40−19,92=0,48 mm. Une exigence de 0,15 à 0,45 mm n’est donc pas garantie. Avec les mêmes centres et des demi-tolérances de 0,07 mm chacune, le jeu théorique devient [0,16 ; 0,44] mm. Vérifier expérimentalement que le procédé atteint ces tolérances ; distinguer tolérance spécifiée et incertitude de mesure."],
    ['Préparer un coupon économique','Prendre un coupon court reproduisant l’interface et l’orientation du châssis. Dans le trancheur, sélectionner le profil Ender‑3 V3 Plus et le profil correspondant au filament et à la buse effectivement installée. Les valeurs d’un profil avec buse de 0,4 mm ne s’appliquent pas directement à une buse de 0,25 mm. Vérifie la fiche de la machine [1].'],
    ['Contrôler le fichier et la première couche','Mesure le coupon dans l’aperçu, contrôle hauteur, contour interne et temps estimé. Vérifie que la zone de mouvement est dégagée et observe la première couche à distance. En cas de défaut, relève le symptôme, arrête selon la procédure constructeur et laisse refroidir avant d’intervenir.'],
    ['Contrôler les risques d’atelier','Suivre les instructions du fabricant, préserver une ventilation ou une maîtrise des émissions adaptée au local, tenir les mains hors des organes mobiles et ne jamais toucher la buse chaude [2]. Consigner le filament exact et éviter de supposer qu’un type de filament donne les mêmes émissions dans tous les cas.'],
    ['Mesures et marge','Mesure la patte et le logement à plusieurs points après refroidissement. Dans le pire cas, jeu min=logement min−patte max, jeu max=logement max−patte min. Ajoute la marge de mesure dans la décision et note si la pièce coince, flotte ou se déforme.'],
    ['Itération isolée','Si les trous sont serrés, mesure un coupon orienté de la même façon avant d’ajuster le dessin. Ne change qu’un facteur par itération : dimension nominale, orientation ou réglage. Vérifie l’entraxe et la surface d’appui sur le châssis final.']
  ],
  dossier:'Lire la fiche machine [1] et les consignes sur les contrôles d’exposition [2]. Le plan d’expérience relève le profil et l’orientation : il ne fixe pas une température universelle.',
  activity:'Patte mesurée entre 9,92 et 10,04 mm. Logement entre 10,15 et 10,25 mm. Exigence 0,10 à 0,40 mm. Avec une marge de 0,02 mm sur chaque cote, décide si le coupon prouve l’exigence.',
  correction:'1. Sans marge, le jeu varie de 10,15−10,04=0,11 à 10,25−9,92=0,33 mm. 2. Deux cotes ajoutent jusqu’à 0,04 mm au bilan conservateur : intervalle [0,07 ; 0,37] mm. 3. La borne basse passe sous 0,10 mm ; le coupon ne prouve donc pas l’exigence selon cette règle. Ajuster le logement ou réduire l’incertitude avant validation.',
  quiz:['Quelle valeur utiliser pour vérifier un coincement possible ?',['Le plus petit logement et la plus grande patte','Les deux cotes moyennes','La plus petite patte et le plus grand logement'],0,'Cette combinaison donne le jeu minimal avant prise en compte de la marge.'],
  seminar:'Conçois un plan de trois éprouvettes pour tester l’effet d’une orientation sans confondre avec l’effet du profil.',
  seminarAnswer:'Consigner le même filament, la géométrie, le profil et la méthode de mesure. Comparer une éprouvette de référence et deux orientations, avec répétitions si possible. Examiner cote et tenue séparément.',
  glossary:[['Coupon','Petite éprouvette qui reproduit une interface ou une condition de fabrication.'],['Pire des cas','Combinaison des bornes dimensionnelles qui donne le jeu extrême.'],['Trancheur','Logiciel qui calcule les trajectoires d’impression et les paramètres de fabrication.']],
  sources:['printer','printSafe'],lab:'tolerances',
  practice:[["TD 1 · Jeu nominal","Patte 12,00 mm, logement 12,30 mm. Calculer le jeu total et le jeu par côté si la patte est centrée. Indice : différence des largeurs.","Jeu total 0,30 mm ; 0,15 mm par côté. Ne pas confondre jeu diamétral ou total et jeu unilatéral. Compétence : interface."],["TD 2 · Pire des cas","Patte 12,00±0,06 mm, logement 12,30±0,08 mm. Calculer l’intervalle de jeu. Indice : soustraire les bornes opposées.","Minimum 12,22−12,06=0,16 mm ; maximum 12,38−11,94=0,44 mm. Une exigence [0,15;0,45] mm est satisfaite par les cotes spécifiées, pas encore démontrée sur les pièces réelles. Compétence : chaîne de cotes."],["TD 3 · Mesure et décision","Patte mesurée 12,02 mm, logement 12,22 mm ; marge conservatrice ±0,03 mm par mesure. Exigence [0,15;0,45] mm. Indice : additionner les marges dans le pire cas.","Jeu estimé 0,20 mm, intervalle conservateur [0,14;0,26] mm. Conformité non démontrée selon cette règle ; ne pas conclure automatiquement à une non-conformité physique. Compétence : métrologie."],["TD 4 · Projet — coupon comparatif","Préparer trois logements nominaux 12,20, 12,30, 12,40 mm pour une patte de 12 mm. Décrire le protocole sur Ender-3 V3 Plus. Indice : garder les autres facteurs constants.","Jeux nominaux 0,20, 0,30, 0,40 mm. Conserver filament, orientation, buse et profil compatibles identiques ; vérifier aperçu, suivre les consignes constructeur, mesurer après refroidissement et répéter si possible. Consigner cotes, marge et résultat d’assemblage. Choisir selon les résultats, pas selon le seul nominal. Compétence : validation de fabrication."],['Rétablir la marge basse','Dans un modèle où le jeu minimal de 0,07 mm augmente d’autant que la largeur nominale du logement (toutes les autres cotes et marges étant inchangées), de combien faut-il agrandir le logement pour atteindre au moins 0,10 mm ?', 'Il manque 0,03 mm à la borne basse. Ajouter 0,03 mm déplace aussi la borne haute à 0,40 mm. Ces valeurs sont à la frontière et supposent des dispersions inchangées ; vérifier un nouveau coupon.']],
  recall:['Quelles mesures gouvernent le jeu minimal ?', 'La plus petite cote du logement et la plus grande cote de la patte, avec les marges pertinentes.']
}));

addEngineeringYearOne('informatique',engineeringLesson('python-journal','Python : structurer et trier un journal de mesures',{
  goal:'Traiter un journal dont l’unité d’entrée (mm) a déjà été établie, convertir les distances en mètres et expliquer chaque rejet.',
  prerequisite:'Variables, boucles, conditions et fonctions Python.',
  sections:[
    ["Contrat et conservation des données","Conserver les lignes brutes, puis produire une liste dérivée validée. sorted(records, key=lambda r: r['time_ms']) crée une nouvelle liste et préserve l’ordre relatif des clés égales. Cela ne copie pas profondément les objets. Deux horodatages égaux doivent être signalés avant tout calcul de pente. [3]"],
    ["Exercice corrigé : ordre et doublons","Trois couples (temps en ms, distance en mm) arrivent dans l’ordre (20,120), (10,130), (20,119). Après tri stable : (10,130), (20,120), (20,119). Les deux dernières lectures ne définissent pas une vitesse par quotient : Δt=0. Conserver les deux lectures et signaler le doublon plutôt que choisir silencieusement."],
    ['Structurer avant de calculer','Un enregistrement est un dictionnaire avec temps, distance et validité ; une liste conserve l’ordre d’acquisition [1]. Évite de laisser les unités implicites. Cette fonction valide seulement la distance de chaque ligne. Un autre étage du traitement vérifie les horodatages et leur fraîcheur, avant tout calcul temporel. Un indicateur matériel de validité se vérifie également à cette étape, séparément de la plage de distance.'],
    ['Décomposer l’algorithme','Pour chaque enregistrement, extraire la distance, rejeter ce que le schéma interdit, convertir les millimètres en mètres, puis ajouter les valeurs valides à une nouvelle liste. Le nombre d’éléments visités croît linéairement avec le nombre d’observations.'],
    ['Prévoir les cas de test','Construis un cas nominal, une entrée vide et une série mêlant valeurs valides et invalides. Vérifie que l’entrée n’est jamais modifiée et que deux lectures valides gardent leur ordre relatif.'],
    ['Interpréter et export','Une liste filtrée ne suffit pas à diagnostiquer une perte de mesures. Garde l’index et le motif des rejets, puis rapproche leur total du nombre de lignes brutes. Une moyenne ne doit jamais être calculée sur une liste vide sans définir le traitement du cas vide.']
  ],
  code:`import math

def rapport_distances(records):
    """Sépare distances admises en mètres et rejets (index, motif)."""
    valides, rejets = [], []
    for index, row in enumerate(records):
        if not isinstance(row, dict):
            motif = "ligne non structurée"
        elif "distance_mm" not in row or row["distance_mm"] is None:
            motif = "absent"
        else:
            value = row["distance_mm"]
            if type(value) not in (int, float):
                motif = "type incorrect"
            elif type(value) is float and not math.isfinite(value):
                motif = "non fini"
            elif not 0 <= value <= 4000:
                motif = "hors domaine"
            else:
                valides.append(value / 1000)
                continue
        rejets.append((index, motif))
    return valides, rejets

def distances_en_metres(records):
    """Projection du rapport, lorsque seuls les résultats sont utiles."""
    return rapport_distances(records)[0]

brut = [{"distance_mm": 250}, {}, {"distance_mm": -10},
        {"distance_mm": float("nan")}, {"distance_mm": 0}]
assert rapport_distances(brut) == (
    [0.25, 0.0], [(1, "absent"), (2, "hors domaine"), (3, "non fini")]
)
assert distances_en_metres([]) == []
assert rapport_distances([None, {"distance_mm": True},
                          {"distance_mm": 4001}]) == (
    [], [(0, "ligne non structurée"), (1, "type incorrect"), (2, "hors domaine")]
)`,
  dossier:'Dans [1], distingue un accès par clé d’un accès par indice et identifie comment conserver l’ordre des mesures.',
  activity:'Un journal contient, dans cet ordre : 125 mm, une valeur absente, 4 500 mm et 230 mm. On accepte les valeurs de 0 à 4 000 mm inclus et on conserve leur ordre. Donne la liste des mesures en mètres et, pour chaque rejet, son motif et son indice à partir de 0.',
  correction:'La valeur 125 devient 0,125 m et 230 devient 0,230 m. L’absence et la mesure hors domaine sont rejetées. La liste de résultat contient [0,125 ; 0,230] m. rapport_distances signale l’indice 1 pour l’absence et l’indice 2 pour le dépassement. Leur classement permet de retrouver les lignes brutes sans inventer des mesures.',
  quiz:['Quand déclarer explicitement l’unité en entrée ?', ['Avant d’implémenter et de tester la fonction','Seulement dans le commentaire final','Jamais si la variable est numérique'],0,'Le même nombre peut décrire des grandeurs différentes selon l’unité.'],
  seminar:'Propose deux tests pour une suite de mesures qui contient des valeurs invalides au milieu.',
  seminarAnswer:'Un test vérifie les cas limite 0 et 4000 mm en présence d’une valeur non finie ou manquante. Un autre vérifie que l’ordre des mesures valides et les motifs de rejet sont conservés.',
  glossary:[['Dictionnaire','Association de clés à des valeurs.'],['Contrat d’entrée','Conditions qui définissent ce que la fonction accepte et la manière dont elle traite les écarts.']],
  sources:['pythonCollections','testing'],
  practice:[["TD 1 · Filtrage","Prédire distances_en_metres pour 0, 4000, 4001, True et NaN. Indice : vérifier type, finitude et bornes.","[0.0, 4.0]. True est exclu par le test de type exact, NaN par isfinite. Compétence : validation."],["TD 2 · Tri stable","Trier (30,4),(10,8),(30,5) par temps. Indice : sorted conserve l’ordre des clés égales.","(10,8),(30,4),(30,5). Le doublon temporel interdit un quotient de différences entre les deux dernières lignes. Compétence : intégrité des données."],["TD 3 · Tests de non-mutation","Écrire un test vérifiant que le filtrage ne modifie pas une liste de dictionnaires. Indice : deepcopy avant appel.","import copy ; avant=copy.deepcopy(records) ; distances_en_metres(records) ; assert records==avant. Utiliser des données finies pour ce test d’égalité. Compétence : test de contrat."],["TD 4 · Projet — journal des rejets","Pour 100, −1, valeur absente et 4001 mm, proposer une sortie diagnostique. Indice : conserver index et motif.","Une mesure valide 0,1 m ; rejets aux indices 1 (hors domaine : négatif), 2 (absent), 3 (hors domaine : trop grand). Conserver le journal brut. Ne pas remplacer les rejets par zéro. Compétence : traçabilité."],['Changer le domaine','Comment passer de 4000 mm à une borne configurable sans changer les tests de base ?', 'Ajouter un argument explicite maximum_mm avec valeur par défaut à rapport_distances, puis le transmettre via distances_en_metres. Conserver les tests historiques, puis tester une valeur à et au-dessus de la nouvelle limite.']],
  recall:['Pourquoi séparer filtrage et calcul de moyenne ?', 'Le filtrage isole les entrées valides et ses rejets sont auditables. La moyenne peut ensuite gérer explicitement le cas sans valeurs.']
}));

addEngineeringYearOne('informatique',engineeringLesson('c-types-echantillons','C : types, tableaux bornés et conversion entière',{
  goal:'Écrire une fonction C sans allocations pour vérifier une série de valeurs et éviter dépassement et confusion d’unités.',
  prerequisite:'Boucles, fonctions et catégories de données en Python.',
  sections:[
    ["Dimensionner la mémoire et les accumulateurs","Un tableau de 128 valeurs uint16_t occupe 256 octets si ce type existe et si l’octet contient huit bits. Pour 128 mesures au maximum de 65535, la somme maximale vaut 8388480 : un accumulateur uint32_t suffit, contrairement à uint16_t. Vérifier aussi les promotions entières avant un produit. Référence complémentaire C++ : https://en.cppreference.com/cpp/types/integer"],
    ["Exercice corrigé : quantification","Un convertisseur idéal à 10 bits représente 1024 codes de 0 à 1023. Pour une convention de conversion 5000×code/1023 en mV, le code 512 correspond à environ 2502,44 mV. Calculer le produit dans un type assez large avant division ; une division entière tronque à 2502 mV. Cette convention de mise à l’échelle ne remplace pas le modèle de transfert de l’ADC réel."],
    ['Choisir le type et ses limites','Un entier peut avoir une taille dépendant de la cible. Les types de largeur explicite, comme uint16_t, documentent le domaine si la cible les fournit [1]. Un code analogique 10 bits va de 0 à 1023. C’est une donnée quantifiée, à relier à la référence analogique de la carte.'],
    ['Interpréter un tableau','Une fonction recevant un pointeur en C ne connaît pas la taille du tableau. Passe la longueur en paramètre et spécifie les cas sans données. Ne lis jamais au-delà des n éléments annoncés. Dans cet exercice, on impose au plus 32 valeurs.'],
    ['Dimensionner l’accumulateur','Trente-deux mesures au maximum de 1023 donnent 32736. Un accumulateur de 32 bits couvre cette charge avec marge. Avant de multiplier par une référence en millivolts, élargir explicitement l’opération et vérifier le calcul maximal.'],
    ['Conversion et résolution','La conversion d’exercice utilise v≈code×référence/1023, convention de mise à l’échelle des extrémités. Elle ne modélise pas exactement les seuils du convertisseur et suppose une référence stable. Avec une sortie entière, préciser qu’on arrondit ici au millivolt.']
  ],
  code:`#include <assert.h>
#include <stddef.h>
#include <stdint.h>

int moyenne_adc(const uint16_t *codes, size_t count, uint16_t *result) {
    if (!codes || !result || count == 0 || count > 32) return 0;
    uint32_t sum = 0;
    for (size_t i = 0; i < count; ++i) {
        if (codes[i] > 1023) return 0;
        sum += codes[i];
    }
    *result = (uint16_t)((sum + count / 2) / count);
    return 1;
}

int main(void) {
    const uint16_t normal[] = {300, 301};
    const uint16_t invalid[] = {1024};
    uint16_t measured = 0;
    assert(moyenne_adc(normal, 2, &measured) && measured == 301);
    assert(!moyenne_adc(normal, 0, &measured));
    assert(!moyenne_adc(invalid, 1, &measured));
    return 0;
}`,
  dossier:'Les types dans [1] proviennent de stdint.h côté C. Dans [2], repère les exemples de lecture analogique et confirme la résolution de la cible dans sa documentation.',
  activity:'Le programme accepte au plus 32 codes entiers de 0 à 1 023 inclus. Avec n codes valides, il calcule la partie entière de (somme + partie entière de n/2) / n. Calcule le résultat pour 100, 103 et 110, puis indique ce que le contrat (retour 0, sortie inchangée en cas d’entrée invalide) impose si on remplace 110 par 1 024.',
  correction:'La somme vaut 313 et la moyenne 104,333. La formule ajoute 1 puis effectue 314/3 en division entière, soit 104. Le code 1024 dépasse 1023 : la fonction retourne 0 avant d’écrire le résultat. Il faut donc vérifier la valeur de retour avant d’utiliser une ancienne lecture.',
  quiz:['Quel argument empêche de supposer une longueur arbitraire ?', ['count','result','La valeur de la dernière mesure'],0,'La mémoire ne contient pas automatiquement la longueur avec un simple pointeur. Le contrat exige que count soit exact.'],
  seminar:'Propose deux tests vérifiant que le programme n’utilise pas d’ancienne sortie.',
  seminarAnswer:'Initialiser la sortie avec une valeur connue, puis appeler la fonction avec un tableau invalide et avec un tableau vide. Vérifier le retour 0 dans les deux cas et n’utiliser la sortie que sur succès.',
  glossary:[['Quantification','Conversion d’une mesure en un ensemble discret de valeurs.'],['Accumulateur','Variable de type dimensionné pour stocker une somme.'],['Pointeur','Valeur qui désigne une adresse mémoire ou une absence d’adresse.']],
  sources:['integerTypes','arduinoExamples'],lab:'compteur-modulaire',
  practice:[["TD 1 · Accumulateur","64 codes uint16_t peuvent valoir 65535 chacun. Calculer la somme maximale. Indice : multiplier les bornes.","4194240 ; uint16_t insuffisant, uint32_t suffisant. Compétence : dimensionnement des types."],["TD 2 · Arrondi","Appliquer moyenne_adc aux codes 100,101. Indice : somme plus count/2 avant division entière.","(201+1)/2=101. Erreur : attendre 100,5 d’une sortie entière. Compétence : arithmétique entière."],["TD 3 · Frontières","Proposer des tests pour count=0,32,33 et code=1024. Indice : respecter la taille réelle des tableaux.","0 et 33 refusés ; 32 codes valides acceptés si tableau de 32 éléments ; code 1024 refusé. Ne jamais annoncer une longueur supérieure à la mémoire disponible. Compétence : tests de bornes."],["TD 4 · Projet — conversion ADC","Avec la convention 3300×code/1023 mV, convertir le code 512 par division entière. Indice : élargir avant multiplication.","((uint32_t)512*3300)/1023=1651 mV par troncature. Le produit 1689600 dépasse uint16_t. Compétence : conversion et prévention du débordement."],['Vérifier la borne','Si 32 valeurs égales à 1023 sont acceptées, quelle somme et quelle sortie obtient-on ?', 'La somme vaut 32736, la sortie vaut 1023. Une 33e valeur est rejetée par le contrat avant lecture.']],
  recall:['Que faut-il vérifier avant de lire la sortie ?', 'Le code de retour de la fonction et la validité du tableau et de la longueur sont essentiels.']
}));

addEngineeringYearOne('informatique',engineeringLesson('cpp-boucle-embarquee','C++ embarqué : horodatage, fraîcheur et journal série',{
  goal:'Exécuter une décision périodique sans attente bloquante et vérifier les valeurs de frontière sur ordinateur.',
  prerequisite:'Types C, algèbre de Boole, entrées/sorties et PWM.',
  sections:[
    ["Temps modulaire et échéances","Sur un compteur uint32_t en millisecondes, la soustraction convertie en uint32_t donne la durée modulo 2³². Une durée réelle inférieure à un tour complet est récupérable ; vérifier suffisamment souvent pour ne pas manquer un tour. Ne pas comparer directement maintenant à début+intervalle au voisinage du débordement."],
    ["Exercice corrigé : budget temporel","Une acquisition prend au plus 12 ms, le calcul 3 ms et une transmission bloquante 40 ms dans un scénario supposé. Le cycle séquentiel peut durer 55 ms : une exigence de 50 ms n’est pas garantie par ces bornes. Découpler ou borner la transmission, puis mesurer les délais réels et tester leur effet sur la commande."],
    ['Cœur de calcul testable','La décision reçoit une mesure, un horodatage et l’ordre de marche. Elle retourne un état sans écrire sur une broche. Un pilote spécifique à la carte transforme les décisions en action. Durant les premiers tests, utilise une LED ou un journal en laissant les moteurs déconnectés.'],
    ['Durée par soustraction','Après conversion en entier non signé de 32 bits, age=maintenant−instant calcule le temps modulo 2³². Si les deux instants proviennent de la même horloge dans une fenêtre de moins d’un tour, ce calcul supporte le franchissement de zéro [1]. Rejette l’absence de mesure explicitement.'],
    ['Planifier et enregistrer','Le programme principal vérifie une échéance en reprenant le principe Blink Without Delay [2]. L’acquisition, la décision et l’affichage sont des tâches qui doivent terminer rapidement. Côté série, note t_ms, distance_mm, validité et décision. Une ligne longue ou un débit trop faible peut allonger le cycle.'],
    ['Régler les états physiques ensuite','Bornes, logique de broche et fréquence PWM dépendent de la cible et du pilote. Lire la documentation [3]. Une lecture périmée ou trop proche inhibe ici toute avance. Sur banc, vérifier démarrage sans mesure, égalité au seuil et état d’arrêt accessible.']
  ],
  code:`#include <cassert>
#include <cstdint>

struct Lecture {
    std::uint16_t distance_mm;
    std::uint32_t instant_ms;
    bool valide;
};

bool avance_autorisee(Lecture lecture, bool commande, std::uint32_t maintenant) {
    const std::uint32_t age = maintenant - lecture.instant_ms;
    return commande && lecture.valide && age <= 100
        && lecture.distance_mm > 180 && lecture.distance_mm <= 1200;
}

int main() {
    assert(avance_autorisee({181, 100, true}, true, 200));
    assert(!avance_autorisee({180, 100, true}, true, 200));
    assert(!avance_autorisee({181, 100, true}, true, 201));
    assert(!avance_autorisee({181, 100, false}, true, 200));
    assert(!avance_autorisee({181, 100, true}, false, 200));
    assert(avance_autorisee({181, 0xfffffff0u, true}, true, 16u));
}`,
  dossier:'Comparer types et limites dans [1], puis lire le principe de la minuterie et les exemples série dans le catalogue [2]. Vérifier la distinction entre décision et sortie PWM dans [3].',
  activity:'Dans cette simulation, AVANCER n’est autorisé que si l’ordre est actif, la mesure valide, son âge au plus égal à 100 ms et la distance strictement supérieure à 180 mm et inférieure ou égale à 1 200 mm. Une mesure valide de 240 mm date de 1 000 ms et l’ordre est actif. Donne l’âge de la mesure et la décision à 1 100 ms puis à 1 101 ms.',
  correction:'1. À 1100 ms, l’âge vaut 100 ms et la condition age≤100 tient. La distance est dans l’intervalle ]180 ; 1200] mm, donc avance possible. 2. À 1101 ms, l’âge vaut 101 ms : la fonction refuse l’avance. Compare ces cas aux tests d’égalité pour distinguer une erreur de frontière d’une erreur de conversion.',
  quiz:['Quelle méthode conserve la durée au passage de zéro ?', ['Soustraire les compteurs dans un domaine non signé connu','Comparer des compteurs par maintenant > instant uniquement','Réinitialiser tous les états lorsque maintenant vaut zéro'],0,'La soustraction modulo représente la durée écoulée si elle reste dans la plage définie.'],
  seminar:'Donne un plan de test pour une boucle qui doit informer le journal à une fréquence plus basse que la décision.',
  seminarAnswer:'Fixer des échéances distinctes, par exemple décision simulée toutes les 20 ms et journal toutes les 200 ms. Relever les temps d’exécution, tester un rapport de débit défavorable et vérifier que l’arrêt survient à la limite prévue.',
  glossary:[['Fraîcheur','Âge maximal admis pour utiliser une mesure.'],['Attente non bloquante','Contrôle d’échéance qui permet de poursuivre d’autres traitements.'],['Frontière','Valeur égale à une borne dont le traitement doit être testé.']],
  sources:['integerTypes','arduinoExamples','pwm'],lab:'temporisation-boucle',
  practice:[["TD 1 · Débordement temporel","instant=0xfffffff0, maintenant=24, compteur uint32_t en ms. Indice : soustraction modulo 2³².","Âge=40 ms si moins d’un tour réel s’est écoulé. Compétence : horodatage."],["TD 2 · Conditions limites","Pour une mesure valide et commande vraie, tester distances 180,181,1200,1201 mm avec âge 100 ms. Indice : lire les comparateurs.","Respectivement faux, vrai, vrai, faux. À 101 ms toutes sont refusées. Compétence : tests de frontière."],["TD 3 · Budget de cycle","Acquisition 14 ms, calcul 4 ms, journal 18 ms, autres tâches 6 ms, bornes séquentielles supposées. Exigence 40 ms. Indice : sommer.","42 ms : ces bornes ne garantissent pas 40 ms. Réduire ou découpler le journal et mesurer les délais. Compétence : analyse temporelle."],["TD 4 · Projet — séparation décision/action","Proposer des tests de avance_autorisee sans moteur pour absence de commande, mesure invalide et âge expiré. Indice : appeler la fonction pure.","assert(!avance_autorisee({200,0,true},false,10)); assert(!avance_autorisee({200,0,false},true,10)); assert(!avance_autorisee({200,0,true},true,101)); Ces tests ne valident ni réarmement ni arrêt physique. Compétence : tests unitaires."],['Passage de compteur','instant=0xfffffff0, maintenant=16 sur 32 bits. Calcule l’âge.', 'Il y a 16 ms du premier instant jusqu’au retour à zéro puis 16 ms jusqu’à la lecture. La soustraction non signée donne 32 ms.']],
  recall:['Pourquoi tester la décision séparément du pilote ?', 'Les transitions et cas limites sont vérifiables sans matériel. Un essai séparé doit encore valider les broches, les protections et l’arrêt.']
}));

addEngineeringYearOne('logique',engineeringLesson('algorithmes-etats','Algorithmes, invariants et machine à états du robot',{
  goal:'Établir une table de transition et vérifier que toute faute interdit la marche.',
  prerequisite:'Expressions booléennes et algèbre de Boole.',
  sections:[
    ["Algèbre de Boole et autorisation","Notons M l’état Marche, V la validité et fraîcheur de la mesure, L la zone libre, A la demande d’arrêt et D le défaut. Une autorisation logique possible est U=M∧V∧L∧¬A∧¬D. Par les lois de De Morgan, ¬U=¬M∨¬V∨¬L∨A∨D. Une seule condition d’interdiction suffit. Ce modèle suppose des entrées correctement acquises ; il ne constitue pas un dispositif de sécurité certifié."],
    ["Déterminisme et exhaustivité","Une transition est une fonction de l’état courant et des événements échantillonnés. Pour chaque combinaison admissible, définir exactement un état suivant et une sortie. Si plusieurs gardes sont vraies, fixer une priorité explicite ; si aucune ne l’est, définir le comportement par défaut. Une entrée inconnue ou périmée ne doit pas être assimilée à une zone libre."],
    ["Preuve inductive et contre-exemple","Poser P : U implique M∧V∧L∧¬A∧¬D. Initialement U est faux. À chaque cycle, calculer les entrées, choisir l’état suivant, puis recalculer U avec cet état et les conditions du cycle. La formule d’autorisation implique P par construction. Une sortie conservée du cycle précédent pourrait violer P lorsque V devient faux. Cette preuve porte sur les instants de calcul, pas sur le mouvement physique entre deux cycles."],
    ["Sûreté logique et vivacité","Une propriété de sûreté interdit un comportement indésirable ; une propriété de vivacité demande qu’un événement attendu puisse finalement survenir sous des hypothèses explicites. Un programme toujours arrêté satisfait l’invariant d’autorisation mais ne remplit pas sa mission. Tester séparément le refus des ordres interdits et la progression normale après un nouvel ordre valide."],
    ['État et événement','Une machine à états mémorise une situation au-delà d’une lecture instantanée. Pour un robot pédagogique, considère Arrêt, Prêt, Marche et Défaut. Un événement peut être un ordre, une mesure récente, un obstacle ou un signal de panne.'],
    ['Priorité des transitions','Traiter d’abord arrêt demandé, invalidité et obstacle. Définir ensuite les transitions normales [1]. Un défaut actif garde le robot au repos. Une réinitialisation ne relance pas le robot : depuis Défaut, elle revient vers Arrêt sous conditions, puis un nouvel ordre explicite est requis.'],
    ['Invariant vérifiable','L’invariant de commande est que le moteur ne reçoit une autorisation qu’en Marche et en présence de conditions valides. Démontre-le à l’initialisation et pour chaque transition. En programmation, tester aussi les événements simultanés et les données périmées.'],
    ['Exemple et limites','Marche + mesure expirée → Défaut et sortie arrêt. Prêt + ordre et capteur libre → Marche. Si arrêt et marche arrivent ensemble, l’arrêt l’emporte. Ces règles logiques ne mesurent pas la durée réelle du freinage : elle reste une preuve expérimentale. Un capteur unique et un logiciel ordinaire ne garantissent pas la sécurité. Prévoir une coupure indépendante de la commande, accessible à l’opérateur, et tester à faible vitesse dans une zone dégagée, sans personne sur la trajectoire.']
  ],
  dossier:'Utiliser les outils booléens du MIT [1] pour construire des conditions exclusives et couvrir les cas par une table.',
  activity:'Complète les transitions pour démarrage avec capteur invalide, marche avec obstacle, réinitialisation alors que l’obstacle reste et nouvel ordre une fois la zone libre.',
  correction:'1. Au démarrage, la sortie reste arrêtée et le robot attend une mesure valide. 2. Obstacle en Marche : arrêter et passer au statut qui impose un nouvel ordre. 3. Réinitialiser sans zone libre laisse l’autorisation inactive. 4. Une fois la zone libre et la lecture valide, passer par Prêt puis exiger un ordre nouveau. Justifie explicitement la priorité donnée à l’interdiction.',
  quiz:['Que faire avec un ordre de marche reçu au même instant qu’un ordre d’arrêt ?', ['Choisir l’arrêt','Alterner selon la fréquence','Vérifier seulement l’ordre de marche'],0,'L’invariant demande que les conditions d’arrêt priment sur l’autorisation.'],
  seminar:'Décris trois lignes de table dont une révèle un redémarrage inattendu après panne.',
  seminarAnswer:'Inclure Marche+capteur périmé, Défaut+réarmement+capteur encore invalide, et zone rétablie avec ordre maintenu. La dernière ligne n’autorise pas Marcher sans nouveau front d’ordre.',
  glossary:[['Transition','Passage d’un état à un autre sous une condition définie.'],['Invariant','Propriété qui demeure vraie après toute transition admissible.']],
  sources:['boolean','arduinoExamples'],lab:'automate-robot',
  practice:[["TD 1 · Table de vérité","Pour U=M∧V∧L∧¬A∧¬D, combien de lignes contient la table complète ? Combien autorisent U ? Indice : cinq variables binaires indépendantes.","2⁵=32 lignes, une seule autorise U : M=V=L=1 et A=D=0. Erreur fréquente : compter seulement les états de la machine. Compétence : énumération exhaustive."],["TD 1 · Lois de De Morgan","Nier U=M∧V∧L∧¬A∧¬D. Indice : nier chaque terme et remplacer les conjonctions.","¬U=¬M∨¬V∨¬L∨A∨D. Une seule interdiction suffit. Erreur : conserver les conjonctions. Compétence : équivalence booléenne."],["TD 2 · Implication et réciproque","U implique V. La validité V implique-t-elle U ? Indice : chercher une affectation où V est vraie mais A aussi.","Non : V=1 et A=1 imposent U=0. V est nécessaire mais non suffisante. Compétence : construire un contre-exemple."],["TD 2 · Invariant de boucle","Un compteur k part de 0 et une somme s de 0. À chaque tour, incrémenter k puis ajouter k à s. Montrer que s=k(k+1)/2. Indice : initialisation puis passage de k à k+1.","Initialement 0=0. Si s=k(k+1)/2, après un tour s′=k(k+1)/2+k+1=(k+1)(k+2)/2. Par induction la propriété est conservée. Pour un programme réel, vérifier aussi les bornes des types entiers. Compétence : preuve inductive."],["TD 3 · Priorité des événements","En Marche, une mesure devient invalide au même cycle qu’un ordre de marche. Proposer une transition et une sortie. Indice : les interdictions priment.","État suivant Défaut, U=0. Un réarmement valide revient à Arrêt, sans redémarrage ; un nouvel ordre explicite est requis après passage à Prêt. Erreur : traiter le dernier ordre reçu comme prioritaire. Compétence : déterminisme."],["TD 3 · Contre-exemple temporel","La commande U est recalculée seulement lors d’un changement d’état. En Marche, V passe à faux sans transition immédiate. Montrer le défaut. Indice : comparer la sortie mémorisée à la formule.","U peut rester vraie alors que V=0. Recalculer l’autorisation à chaque cycle à partir des entrées fraîches et de l’état suivant ; traiter l’expiration comme interdiction. Cela ne garantit pas la réaction physique entre cycles. Compétence : analyse de trace."],["TD 4 · Projet — plan de tests","Construire quatre essais sur banc immobilisé ou en simulation : arrêt et marche simultanés, mesure expirée, réarmement avec défaut actif, ordre maintenu après réarmement. Indice : définir l’attendu avant chaque essai.","Pour chacun, U=0. Le défaut actif empêche le réarmement ; un ordre maintenu ne constitue pas un nouveau front. Consigner entrées, état précédent, état suivant et sortie. Aucun essai ne certifie la sécurité physique. Compétence : validation logique."],["TD 4 · Projet — sûreté et vivacité","Un programme impose U=0 en permanence. Respecte-t-il l’invariant U⇒V ? Remplit-il la mission de déplacement ? Indice : distinguer implication et existence d’une progression.","L’implication est vraie puisque U est toujours fausse, mais la mission n’est pas remplie. Tester aussi qu’un nouvel ordre valide en Prêt, sans interdiction, permet Marche dans le modèle. Compétence : distinguer sûreté logique et vivacité."],['Contre-exemple','Que se passe-t-il si le test réarmement est traité avant le test de faute ?', 'Avec une faute présente et un réarmement simultané, une logique mal ordonnée peut passer à Prêt ou Marche. Exécuter d’abord le test de faute et ajouter ce cas à la table.']],
  recall:['Quelle différence entre événement et état ?', 'Un événement arrive à un instant ; l’état décrit la situation conservée après le traitement.']
}));

addEngineeringYearOne('methode',engineeringLesson('validation-experimentale','Planifier et documenter une campagne de validation',{
  goal:'Relier les exigences à des essais, traiter les anomalies et préparer une décision justifiée.',
  prerequisite:'Lecture de sources, cahier des charges, statistiques d’essais.',
  sections:[
    ["Documenter l’incertitude","Selon le NIST TN 1297 §7, communiquer l’incertitude-type composée ou l’incertitude élargie avec son facteur de couverture, les composantes et leur méthode d’évaluation. Exemple pédagogique : (100,0 ± 0,8) mm avec uc=0,4 mm et k=2. Ne pas attribuer automatiquement une probabilité de 95 % sans justification. https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-7-reporting-uncertainty"],
    ["Conception expérimentale","Distinguer répétitions indépendantes et mesures successives d’un même essai. Pour comparer deux orientations de pièce, conserver les autres facteurs pertinents, alterner ou randomiser l’ordre des essais si possible, consigner les exclusions et conserver les résultats négatifs. Un échantillon de convenance ne justifie pas une généralisation à toute la production."],
    ['Matrice de traçabilité','Attribue un identifiant à chaque exigence. Associe-lui une grandeur, une situation, une limite, un moyen de mesure et une preuve attendue. Exemple E03 : arrêt avant 120 mm sur le sol A à une vitesse indiquée.'],
    ['Préparer les séries','Décrire la version du châssis, de l’alimentation et du code, la température ou l’état de charge si pertinents, et les appareils utilisés. Choisir le nombre de répétitions avant l’essai. Conserver les données brutes et les absences de lecture.'],
    ['Règle de décision','Fixer avant l’essai la manière dont la tolérance et l’incertitude seront appliquées. Pour un seuil haut, une règle prudente peut comparer la valeur maximale retenue plus une marge au seuil. La construction de l’incertitude nécessite des données et des hypothèses expliquées [1].'],
    ['Analyser un écart','Écrire le résultat attendu, le résultat observé, les hypothèses candidates et l’essai qui permet de choisir entre elles. Une correction de code demande une nouvelle référence de version et une réexécution des essais concernés, y compris les cas qui fonctionnaient déjà.']
  ],
  dossier:'Utiliser [1] pour la distinction entre dispersion des mesures et de la moyenne et [2] pour présenter résultats et comparaison au modèle.',
  activity:'Dans une série de trois arrêts, la limite vaut 120 mm, la marge vaut 4 mm et les distances observées sont 103, 113 et 117 mm. Applique une règle max+marge et propose la suite.',
  correction:'1. Prendre le maximum 117 mm. 2. Ajouter la marge 4 mm, ce qui donne 121 mm. 3. La règle n’est pas satisfaite. Vérifier la vitesse et la précision de la mesure de départ, puis réduire la vitesse ou revoir le seuil de détection. Rejouer la série après modification. Une moyenne de 111 mm masquerait le résultat près de la limite.',
  quiz:['Quand définir la règle de conformité ?', ['Avant d’observer la série','Après avoir choisi la meilleure mesure','Une fois le projet terminé'],0,'Une règle fixée à l’avance réduit la sélection opportuniste des critères.'],
  seminar:'Conçois un plan où deux essais départagent un défaut de capteur d’une roue qui patine.',
  seminarAnswer:'Sur banc immobilisé, tester les lectures pour plusieurs distances et éclairages sans mouvement. Ensuite, comparer encodeurs et déplacement mesuré au sol avec un capteur vérifié. Chaque essai doit reproduire les conditions où l’écart a été observé.',
  glossary:[['Traçabilité','Lien reproductible entre une exigence, une mesure et une décision.'],['Non-conformité','Écart à un critère d’acceptation documenté.']],
  sources:['uncertainty','labWriting'],
  practice:[["TD 1 · Critère","Limite haute 120 mm, maximum observé 115 mm, marge 4 mm.","119 mm : critère satisfait pour cette série selon la règle annoncée."],["TD 2 · Incertitude","Deux composantes-types indépendantes 0,3 et 0,4 mm. Calculer uc et U pour k=2.","uc=0,5 mm ; U=1 mm. Ne pas attribuer automatiquement 95 %."],["TD 3 · Répétitions","Dix lectures successives sur une seule pièce suffisent-elles à estimer la dispersion entre pièces ?","Non. Il faut des pièces distinctes et un plan d’échantillonnage adapté ; conserver les deux niveaux de variation."],["TD 4 · AU-01","Construire une matrice pour trois exigences fictives : vitesse, distance d’arrêt et autonomie.","Pour chaque exigence : identifiant, seuil défini avant essai, conditions, instrument, répétitions, règle de décision, données brutes, version et statut. Distinguer simulation et preuve physique."],['Donnée manquante','Un essai n’a donné aucune lecture à cause d’une perte de liaison. Le retirer du calcul suffit-il ?', 'Le marquer comme essai sans donnée et traiter la panne de mesure. Une série incomplète peut demander de réviser le protocole. Conserver l’anomalie et décider de la suite selon la règle prédéfinie.']],
  recall:['Que relie chaque ligne d’une matrice de validation ?', 'Une exigence, un montage et des conditions, des moyens de mesure, un seuil et une preuve qui appuie la décision.']
}));

addEngineeringYearOne('anglais-technique',engineeringLesson('rapport-laboratoire','Technical English : méthode, résultat et diagnostic',{
  goal:'Rédiger un compte rendu en anglais avec une méthode reproductible, des unités et une conclusion prudente.',
  prerequisite:'Lecture d’une fiche technique et unités SI.',
  sections:[
    ["Exercice corrigé : conclusion scientifique","Données fictives : valeur 100,0 mm, incertitude élargie 0,8 mm, k=2, intervalle admissible [99,5 ; 100,5] mm. Écrire : The measured length was 100.0 mm, with an expanded uncertainty of 0.8 mm (k=2). Under the stated decision rule requiring the entire uncertainty interval to lie within the tolerance limits, conformity was not demonstrated. Cette conclusion ne signifie pas que la pièce est nécessairement hors tolérance."],
    ['Décrire un montage','Employe des phrases vérifiables : “The wheels were raised and the 5 V supply was current-limited.” Donne le modèle, la version et les protections du banc. Le lecteur doit pouvoir identifier les conditions d’observation [1].'],
    ['Rédiger le résultat','Sépare “expected” de “observed”. Écris par exemple “The estimate was 3.00 V; the measured value was 2.82 V under load.” Énonce ensuite la différence, le sens et l’unité. En anglais, utilise un point décimal dans un rapport et dans les données échangeables.'],
    ['Exprimer une portée','“The result suggests…” ouvre une hypothèse. “In this setup…” restreint la conclusion. “The difference was within the stated tolerance” suppose un seuil indiqué. “It worked” n’indique ni résultat, ni méthode, ni conditions.'],
    ['Rédiger une anomalie','Dans une note de diagnostic : expected behavior, observed behavior, evidence, possible cause et next test. Précise le statut de la cause. “We will repeat the test at a lower load” est une action à faire, distincte d’un résultat déjà observé [1].']
  ],
  dossier:'Relever dans [1] comment les tableaux, figures et comparaisons renforcent un rapport. Écrire une légende qui cite le dispositif et les conditions.',
  activity:'Rédige quatre courtes phrases pour rapporter une demande de 0,25 m/s, un relevé de 0,19 m/s, un sol rugueux et un nouvel essai prévu sur surface lisse.',
  correction:'“The target speed was 0.25 m/s. On the rough surface, the measured speed was 0.19 m/s. The measured speed was 0.06 m/s below the target. We will repeat the test on a smooth surface under the same electrical and load conditions.” La comparaison future ne permet pas encore d’attribuer l’écart à la surface.',
  quiz:['Quelle formule indique une cause encore hypothétique ?', ['“The difference may be due to slip.”','“Slip was measured directly.”','“The sensor measured 0.25 m/s.”'],0,'May be due to distingue une explication possible d’une observation.'],
  seminar:'Écris en anglais une entrée d’anomalie sur une distance devenue périmée après 150 ms.',
  seminarAnswer:'“Expected: a fresh reading every 50 ms. Observed: the last valid reading was 151 ms old and the controller requested a stop. A slow read or serial blocking is a possible cause. We will compare timestamps before and after each operation.”',
  glossary:[['Under load','Sous une charge indiquée.'],['Repeatability','Répétabilité sous des conditions similaires.'],['Acceptance threshold','Seuil à respecter pour une décision de conformité.']],
  sources:['labWriting'],
  practice:[["TD 1 · Units","Écrire en anglais une vitesse cible de 0,25 m/s.","The target speed was 0.25 m/s."],["TD 2 · Deviation","Cible 0,25 m/s, mesure 0,20 m/s. Calculer et rédiger l’écart relatif.","The measured speed was 0.05 m/s below the target, a relative deviation of −20%."],["TD 3 · Evidence","Reformuler The motor failed because of friction alors que seule une hausse du courant est observée.","The motor current increased under load. Friction may be a contributing factor. Further tests are required to identify the cause."],["TD 4 · AU-01","Rédiger un résumé de recette à partir de trois essais fictifs 105, 110, 117 mm, limite 120 mm et marge 4 mm.","The maximum observed stopping distance was 117 mm. With the stated 4 mm margin, the decision value was 121 mm. The acceptance criterion was not met under this rule. Further testing is required. Préciser version, montage et conditions dans le rapport."],['Éviter une généralisation','Réécris “The robot is reliable” pour 3 essais conformes sur une seule surface.', '“In three trials on the same surface, the robot met the stopping criterion.” Ajouter ensuite le seuil et les conditions. La phrase ne garantit pas la fiabilité sur toute autre surface.']],
  recall:['Comment séparer une hypothèse et une observation en anglais ?', 'Employer observed/measured pour un relevé et may/suggests pour une cause possible, puis proposer un test.']
}));

addEngineeringYearOne('robotique',engineeringLesson('actionneurs-integration','Intégrer capteur, pilote et actionneurs au banc du robot',{
  goal:'Exécuter des essais progressifs et interpréter un écart entre commande, vitesse et distance d’arrêt.',
  prerequisite:'Liaisons mécaniques, protections électriques, décision temporisée et robot différentiel.',
  sections:[
    ["Contrat d’interface et défaut injecté","Définir pour chaque message la grandeur, l’unité, l’horodatage, la validité et le comportement à expiration. En simulation ou banc immobilisé sans mouvement, injecter une mesure expirée, une valeur hors domaine et une absence de message. Vérifier la commande d’arrêt et l’absence de redémarrage automatique. La preuve logicielle ne mesure pas la distance physique d’arrêt."],
    ['Chaîne fonctionnelle','Capteur → lecture horodatée → décision → pilote → moteur → roue → déplacement. Chaque frontière possède des unités et une information de validité. Une topologie correcte distingue les flux d’énergie des flux d’information.'],
    ['Essais séparés','Tester le capteur en situation fixe, la décision sur une table et la sortie sans moteur. Après vérification du pilote et de la coupure, tester un moteur puis les deux roues levées [1]. Vérifie les signes gauche et droite avant un essai à même vitesse au sol.'],
    ['Trajet et freinage','Pour un déplacement différentiel, comparer la distance et l’orientation prévues [2] à l’essai réel. L’arrêt doit être visible dans le journal à la détection et mesuré jusqu’à l’immobilité. Considérer la fréquence de lecture, l’état de charge et le sol.'],
    ['Diagnostic des écarts','Une dérive à commande égale peut venir de roues différentes, d’un moteur moins chargé, d’un capteur de vitesse ou d’un glissement. Échange les conditions une à une ou compare les mesures roues levées puis au sol. Un essai ne valide que les cas effectivement testés.']
  ],
  dossier:'Dans [1], choisis les commandes d’arrêt prévues par le pilote exact. Dans [2], relis l’hypothèse de roulement et le signe des vitesses.',
  activity:'Le robot devrait avancer droit. Au sol il tourne vers la gauche. En banc roues levées, la vitesse droite est 0,16 m/s et la gauche 0,10 m/s pour une voie de 0,20 m. Donne le signe de la rotation et un contrôle.',
  correction:'1. La moyenne prévue est 0,13 m/s. 2. ω=(0,16−0,10)/0,20=+0,30 rad/s : rotation vers la gauche dans la convention du cours. 3. L’essai roues levées indique déjà un déséquilibre. Vérifier le sens, la conversion des encodeurs et le frottement mécanique puis répéter au sol. Une roue libre ne fournit pas à elle seule une vitesse au sol.',
  quiz:['Quel essai précède un parcours au sol ?', ['Vérifier sens et coupure avec roues levées','Augmenter le courant sans mesure','Valider le projet sur le seul résultat de simulation'],0,'L’essai immobilisé permet d’isoler sens et commande avant d’exposer le châssis au mouvement.'],
  seminar:'Propose comment dissocier deux hypothèses : mauvais repère de mesure et patinage.',
  seminarAnswer:'Comparer les mesures de roues et d’orientation dans un protocole connu sur banc. Puis mesurer la trajectoire sur deux surfaces avec réglages identiques et repères communs. Un écart dépendant du sol après correction des signes est plus compatible avec le glissement.',
  glossary:[['Essai de sous-système','Vérification d’une fonction isolée avant intégration.'],['Essai d’intégration','Vérification d’un comportement quand plusieurs fonctions interagissent.']],
  sources:['drive','mobile'],
  practice:[["TD 1 · Interfaces","Identifier les unités d’une lecture de distance et de son horodatage.","Par exemple mm et ms, avec validité explicite et horloge définie."],["TD 2 · Diagnostic","b=0,2 m, vG=0,14 et vD=0,10 m/s. Prédire le sens du virage.","v=0,12 m/s, ω=−0,2 rad/s : virage à droite dans le modèle."],["TD 3 · Défaut injecté","En simulation, remplacer une lecture fraîche par une lecture expirée alors que la marche est demandée.","Autorisation inactive ; journaliser la faute et exiger un nouvel ordre après réarmement valide. Ne pas assimiler arrêt commandé et immobilité."],["TD 4 · Projet — recette","Définir une séquence de validation de la chaîne complète.","Simulation, banc immobilisé sans moteur, contrôle de compatibilité et coupure, roues levées, puis essai lent en zone dégagée avec obstacle inerte. Documenter critères, résultats et anomalies ; ne pas exposer une personne à la trajectoire."],['Cause et preuve','Un arrêt réussi sans cible noire peut-il servir à valider un scénario avec cible noire ?', 'Le scénario n’a pas été couvert. Vérifier les conditions optiques du capteur et tester une cible de réflectance représentative, avec conditions et distance de décision documentées.']],
  recall:['Pourquoi commencer par des essais séparés ?', 'Isoler les entrées, la décision et chaque sortie rend un dysfonctionnement observable avant qu’il soit masqué par l’intégration.']
}));
