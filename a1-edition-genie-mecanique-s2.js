registerA1CharterInstaller(()=>{
 const worked=id=>genieMecaniqueA1WorkedCases[id][1];
 const lessons=allStudyCourses().find(course=>course.key==='genie-mecanique').lessons;
 installEditorialChapters(lessons,{
  transmissions:{
   quizContext:'Le rapport de réduction est le rapport entre les normes de la vitesse angulaire d’entrée et de sortie.',
   diagram:['Réducteur à deux étages · Valeurs calculées en régime établi',
    ['Étage','Rapport de réduction','Rendement supposé'],[
     ['Premier','3','0,90'],
     ['Second','4','0,85'],
     ['Total','12','0,765']
    ]],
   sections:{
    'Transmission à plusieurs étages':`Pour deux étages en série, la vitesse de sortie du premier devient la vitesse d’entrée du second. Si les rapports de réduction sont i₁=3 et i₂=4, les vitesses sont divisées successivement par trois et par quatre. Le rapport total vaut 12. Si le premier transmet 90 % de sa puissance d’entrée et le second 85 % de celle qu’il reçoit, la fraction totale est 0,90×0,85=0,765. Avec 1 200 tr/min et 0,020 N·m en entrée, la vitesse de sortie vaut 100 tr/min et le couple vaut 0,765×12×0,020≈0,184 N·m. La puissance passe d’environ 2,51 W à 1,92 W. Les deux bilans doivent donner le même rendement. Si les deux étages sont chacun constitués d’une paire d’engrenages extérieurs, ils inversent le sens deux fois, donc le sens final est celui de l’entrée. [1] [2]`,
    'Démonstration énergétique':`Le couple τ mesure l’action qui fait tourner une pièce autour d’un axe. Lorsque τ est dans le sens de la rotation et que l’angle avance d’une petite quantité dθ, le travail transmis vaut dW=τ dθ. En divisant par la durée correspondante, on obtient P=τ dθ/dt=τω, où ω est la vitesse angulaire. En unités SI, τ est en N·m et ω en rad/s, ce qui donne des watts. Pour convertir une vitesse n en tr/min, un tour vaut 2π radians et une minute 60 s. Ainsi ω=2πn/60. Un rapport entre deux vitesses peut être calculé en tr/min. Dans la puissance, utilise les radians par seconde. [1]`,
    'Liaison et guidage':`L’axe du pignon doit rester bien positionné pendant que la denture transmet un effort. Le guidage laisse la rotation possible tout en limitant les déplacements que le montage ne doit pas permettre. Une force radiale est perpendiculaire à l’axe. Une force axiale est parallèle à cet axe. Selon le type de transmission, le maintien axial peut être confié à un appui différent de celui qui garantit la position radiale. Sur un dessin de montage, suis le trajet des efforts depuis la roue jusqu’au châssis pour savoir quels éléments les reprennent. [2]`,
    'Rapports':`Deux roues dentées extérieures de même module ont des rayons primitifs proportionnels à leurs nombres de dents. Sur les cercles primitifs, les vitesses tangentielles de contact ont même norme. Si le pignon possède zₑ dents et la roue zₛ dents, le modèle donne |ωₑ|zₑ=|ωₛ|zₛ. Le rapport i=zₛ/zₑ correspond donc à |ωₑ|/|ωₛ|. Une roue de 48 dents entraînée par un pignon de 12 dents tourne quatre fois moins vite. Les sens sont opposés car les deux roues extérieures se touchent par des côtés opposés de leurs axes. [2]`,
    'Couple et rendement':`Pour un régime établi, le rendement η relie les puissances utiles par Pₛ=ηPₑ. En utilisant P=τω pour les normes des couples transmis et des vitesses, on a τₛωₛ=ητₑωₑ. Comme ωₑ/ωₛ=i en valeurs positives, τₛ=ηiτₑ. La réduction augmente le couple accessible si ηi>1. La puissance utile reste bornée par la puissance fournie. [1]

${worked('transmissions')}`,
    'Montage et limites':`Un calcul de rapport donne la vitesse relative en régime établi. Le jeu entre dents peut retarder la reprise de mouvement lors d’une inversion, et le rendement peut varier avec la vitesse et la charge. Dans le simulateur, note le rapport et le rendement supposé avant de comparer prévision et résultat. Pour une transmission réelle, l’ajustement des axes, le guidage et les limites nominales doivent être vérifiés avant de réutiliser les valeurs de simulation. [2]`
   },
   questions:[
    ['Deux étages ont des rapports de réduction 3 et 4. L’entrée tourne à 1 200 tr/min. Quelle est la norme de la vitesse de sortie ?', ['100 tr/min','171 tr/min environ','400 tr/min'],0,'Les rapports se multiplient. La vitesse vaut 1 200/(3×4).','Transmission à plusieurs étages'],
    ['Un réducteur de rapport 4 et de rendement 0,80 reçoit 0,040 N·m en régime établi. Quel couple utile donne le modèle ?', ['0,010 N·m','0,128 N·m','0,160 N·m'],1,'Le calcul est τₛ=ηiτₑ=0,80×4×0,040.','Couple et rendement'],
    ['Une roue dentée extérieure entraîne directement une autre roue extérieure. Quel est le sens de rotation de la seconde ?', ['Toujours identique.','Il dépend seulement du rendement.','Opposé à la première.'],2,'Au contact, les vitesses tangentielles ont le même sens. Pour des roues extérieures, cela exige des sens de rotation opposés.','Rapports'],
    ['Un arbre reçoit 0,10 N·m à 20 rad/s. Quelle puissance mécanique transmet-il dans le sens de la rotation ?', ['2,0 W','200 W','0,005 W'],0,'La puissance vaut τω, avec la vitesse déjà exprimée en radians par seconde.','Démonstration énergétique']
   ]
  },
  'axes-roulements':{
   diagram:['Axe de portée 100 mm sous charge verticale de 10 N',
    ['Point','Distance depuis A','Force verticale calculée ou imposée'],[
     ['Appui A','0 mm','2 N vers le haut'],
     ['Charge','80 mm','10 N vers le bas'],
     ['Appui B','100 mm','8 N vers le haut']
    ]],
   sections:{
    'Réactions générales et vérification':`Considère un axe horizontal dont le poids est négligé. Les appuis A et B sont séparés de L et une force verticale descendante de norme F se trouve à la distance x de A. Choisis les réactions positives vers le haut et les moments positifs en sens antihoraire. Autour de A, la réaction en A n’a pas de bras de levier. On écrit R_B L−Fx=0, d’où R_B=Fx/L. Le bilan vertical R_A+R_B−F=0 donne R_A=F(1−x/L). Pour 0≤x≤L, les deux réactions sont positives ou nulles. Si x>L, R_B>F et R_A devient négative. Une vérification autour de B permet de confirmer les signes. [2]`,
    'Flexion et géométrie':`Les réactions fixent les efforts transmis aux supports dans le modèle choisi. La déformation dépend aussi de la rigidité de l’axe. En flexion linéaire, le produit EI associe le module de Young E au moment quadratique I de la section autour de l’axe de flexion. Pour une section circulaire pleine de diamètre d, I=πd⁴/64. À matériau identique, doubler d multiplie I et EI par 16. Ce résultat concerne la raideur en flexion à géométrie de chargement donnée. Pour un axe réel, il faut aussi étudier les changements de section, la torsion, les chargements répétés et les tolérances.`,
    'Fonctions d’un guidage':`Le guidage d’un axe définit ce qu’il peut faire par rapport au support. Un axe de roue doit pouvoir tourner tout en restant centré sous charge radiale. Une butée ou un autre élément peut reprendre l’effort axial selon le montage. Un roulement ou un palier ne s’identifie donc pas seulement à son diamètre. Il faut relier son rôle aux directions de charge, à la vitesse, aux frottements et aux interfaces avec les autres pièces. [1]`,
    'Prendre le bon corps libre':`Isole l’axe avec les éléments dont tu veux étudier l’équilibre, puis remplace chaque contact avec le bâti par les efforts qu’il est censé pouvoir transmettre. Un simple appui inférieur pousse vers le haut tant que les surfaces restent en contact. Il ne maintient pas avec une force vers le bas. Si le calcul demande une telle force, il faut vérifier le maintien ou revoir le modèle. [1] [2]

${worked('axes-roulements')}`,
    'Exemple avec porte-à-faux':`Les appuis sont à x=0 et x=0,040 m. Une charge de 10 N agit vers le bas à x=0,060 m, donc au-delà de B. Autour de A, la charge produit un moment de −10×0,060=−0,60 N·m. L’équilibre impose à B un moment de +0,60 N·m, soit R_B=15 N. La somme des forces verticales donne R_A=10−15=−5 N. La réaction d’appui de 15 N peut donc dépasser la charge unique. Le bilan vertical se vérifie avec −5+15−10=0 N. Avec deux contacts qui poussent seulement depuis le dessous, cet équilibre ne peut être maintenu. La force négative révèle qu’il faudrait un maintien capable de tirer vers le bas en A.

Pour refaire le cas dans le laboratoire du cours, saisis une portée de 40 mm et une charge de 10 N. La position de 60 mm représente 100×60/40=150 % de la portée. À 100 %, la force agit juste sur B et la réaction en A vaut zéro. Au-delà, le point de la courbe de R_A passe sous l’axe horizontal.`,
    'Dimensionnement à compléter':`Après le bilan, compare les efforts aux données d’un composant choisi dans les conditions d’usage. Le palier lisse et le roulement ont des comportements différents en vitesse, frottement et encombrement. Une fiche fournit des limites pour une référence précise, sous des conditions déclarées. Les calculs de réactions donnent les sollicitations de départ. Le jeu, la durée de vie et le comportement de la pièce réelle exigent des données et des vérifications supplémentaires. [1]`,
    'Exemple guidé : charger près d’un appui':`Deux appuis distants de 100 mm portent une charge de 10 N située à 80 mm de A, entre les appuis. Convertis le bras de levier et la portée en mètres pour calculer des moments en N·m. Autour de A, R_B×0,100=10×0,080 donne R_B=8 N. Le bilan vertical donne R_A=10−8=2 N. Vérifie autour de B : R_A×0,100=10×0,020=0,20 N·m. Cette vérification réutilise les mêmes forces avec un autre bras de levier et contrôle la répartition trouvée dans le modèle.`
   },
   questions:[
    ['Les appuis sont distants de 100 mm. Une charge de 10 N est appliquée à 80 mm de A, entre les appuis. Quelle est la réaction en B ?', ['8 N','2 N','10 N'],0,'Le bilan autour de A donne R_B=10×80/100=8 N.','Exemple guidé : charger près d’un appui'],
    ['Avec A à 0 m, B à 0,040 m et une charge descendante de 10 N à 0,060 m, quelle réaction doit exercer A ?', ['+5 N','−5 N','−15 N'],1,'R_B=15 N, donc R_A=10−15=−5 N dans la convention positive vers le haut.','Exemple avec porte-à-faux'],
    ['Le calcul exige une réaction dirigée vers le bas en A. Un simple contact placé sous l’axe peut-il l’exercer ?', ['Oui, même si les surfaces se séparent.','Oui dès que le coefficient de frottement est positif.','Non, il faut vérifier un maintien qui peut exercer ce sens de force.'],2,'Le contact normal inférieur peut pousser l’axe vers le haut. Il ne suffit pas pour l’attirer vers le bas.','Prendre le bon corps libre'],
    ['Dans le modèle de poutre circulaire pleine, que devient EI si on double le diamètre en gardant le même matériau ?', ['Il est multiplié par 16.','Il est multiplié par 4.','Il reste constant.'],0,'Le moment quadratique varie comme d⁴, donc le facteur est 2⁴.','Flexion et géométrie']
   ]
  },
  'moteurs-et-point-de-service':{
   sections:{
    'Bilan dynamique en montée':`Choisis un axe le long de la pente, orienté vers le haut. La traction F agit positivement et les pertes de roulement et la composante du poids s’y opposent. Le bilan de translation donne F−mg sin θ−Fpertes=ma. Pour m=2 kg, a=0,20 m/s², θ=5° et Fpertes=0,50 N, les trois termes à fournir valent 0,40 N, environ 1,71 N et 0,50 N. La traction requise est d’environ 2,61 N. Avec deux roues de rayon 0,04 m partageant également l’effort, chacune doit transmettre environ 1,31 N et 0,052 N·m au sol. Le modèle néglige l’inertie de rotation et suppose que les roues adhèrent.`,
    'Couple, vitesse et puissance utile':`À 0,20 m/s, la puissance de traction totale de l’exemple vaut Fv≈2,61×0,20=0,52 W. Si les deux réducteurs fonctionnent chacun avec un rendement de 0,75, les moteurs doivent fournir ensemble environ 0,52/0,75=0,70 W mécaniques. La puissance électrique est plus grande si les moteurs ont également des pertes. Pour estimer la consommation du véhicule, ajoute encore les autres charges électriques en déclarant le point où la puissance est comptée.

${worked('moteurs-et-point-de-service')}`,
    'Partir du besoin':`Pour trouver le point de service, pars de la charge à déplacer, de la vitesse souhaitée et de la pente ou de l’accélération de l’exercice. Une roue de rayon r roulant sans glisser à vitesse v tourne à ωᵣ=v/r. À rayon fixé, une vitesse linéaire plus grande demande une vitesse angulaire plus grande. Si une roue fournit une force tangentielle Fᵣ au sol avec un couple roulant quasi stationnaire, la norme du couple requis est τᵣ=Fᵣr dans le modèle sans autre couple local. Les deux valeurs, couple et vitesse, caractérisent le besoin à la roue. Leur produit donne la puissance mécanique utile.`,
    'Répartir l’effort':`Si les deux roues motrices sont dans les mêmes conditions et que le modèle répartit l’effort également, Fᵣ vaut F/2. Si une roue est moins chargée, l’effort longitudinal qu’elle peut transmettre avant glissement est plus faible à coefficient de frottement identique. Dans un modèle statique simple, la borne d’adhérence vaut μN, où μ est le coefficient de frottement statique et N la réaction normale à cette roue. Une marge de couple moteur reste inutilisable si la roue patine. Il faut donc étudier la motricité séparément du calcul de puissance.`,
    'Relier au moteur':`Pour un réducteur de rapport i=ωₘ/ωᵣ et de rendement η, remonte de la roue au moteur. La vitesse moteur requise vaut iωᵣ et le couple vaut τᵣ/(ηi). Par exemple avec ωᵣ=5 rad/s, τᵣ=0,060 N·m, i=20 et η=0,75, chaque moteur doit fournir 0,0040 N·m à 100 rad/s, soit environ 955 tr/min. Cherche cette combinaison couple-vitesse dans les conditions de tension prévues. Le couple de blocage intervient à vitesse nulle. Il ne donne pas un point continu utilisable et peut s’accompagner d’un courant important et d’un échauffement. [1] [2]`,
    'Épreuve progressive':`Dans le laboratoire virtuel, compare d’abord le point de service calculé à une condition de référence. Change ensuite un seul paramètre, par exemple la pente. Note séparément la variation d’effort, la variation de couple et le changement éventuel de vitesse. Sur un banc adapté, documente la tension source, la charge, le courant et la cadence de mesure. Le point obtenu en régime établi ne donne pas le courant de pointe au départ ni la capacité à soutenir l’effort pendant une durée fixée. [2]`
   },
   questions:[
    ['Une roue de rayon 0,04 m avance sans glisser à 0,20 m/s. Quelle est sa vitesse angulaire ?', ['5 rad/s','0,008 rad/s','20 rad/s'],0,'On divise la vitesse linéaire par le rayon : 0,20/0,04.','Partir du besoin'],
    ['Chaque roue doit fournir 0,060 N·m. Avec un réducteur de rapport 20 et de rendement 0,75, quel couple faut-il au moteur ?', ['0,090 N·m','0,0040 N·m','0,0030 N·m'],1,'Le couple moteur vaut 0,060/(0,75×20).','Relier au moteur'],
    ['Deux roues de rayon 0,04 m se partagent également un effort tangentiel de 3 N. Quel couple faut-il par roue ?', ['0,12 N·m','1,5 N·m','0,060 N·m'],2,'Chaque roue fournit 1,5 N. On multiplie cet effort par le rayon de 0,04 m.','Répartir l’effort'],
    ['À 0,20 m/s, une traction totale vaut 2,61 N. Quelle est la puissance utile totale au sol ?', ['Environ 0,52 W','Environ 13,1 W','2,61 W'],0,'La force et la vitesse étant colinéaires et de même sens, P=Fv.','Couple, vitesse et puissance utile']
   ]
  },
  'statique-flexion':{
   quizContext:'Sauf indication, la charge est non nulle et se trouve entre les deux appuis simples.',
   diagram:['Moment fléchissant pour une charge fixe de 12 N à 200 mm',
    ['Position de la coupe','Moment fléchissant'],
    [['Appui gauche · 0 mm','0 N·m'],['100 mm','0,72 N·m'],['Sous la charge · 200 mm','1,44 N·m'],
     ['350 mm','0,72 N·m'],['Appui droit · 500 mm','0 N·m']]],
   sections:{
    'Isoler la pièce':`Une tablette portant un objet exerce des forces sur ses appuis et reçoit d’eux des réactions. Pour prévoir ces réactions, commence par couper mentalement la tablette du reste du montage. Remplace la liaison gauche par les réactions qu’elle permet et la liaison droite par une réaction verticale si on la modélise comme un appui qui laisse glisser horizontalement. Avec une charge verticale ponctuelle P et aucun effort horizontal, l’équilibre horizontal impose une réaction horizontale nulle. Le poids propre est négligé dans cet exercice. La somme des forces et celle des moments doivent toutes deux s’annuler. [1]`,
    'Calculer depuis un moment':`Pour une portée L=0,50 m et P=12 N appliquée à 0,20 m de l’appui gauche, choisis cet appui comme centre des moments. La force à droite porte un moment de R_D×0,50 qui équilibre le moment de la charge, 12×0,20. Donc R_D=4,8 N. Le bilan vertical donne R_G=12−4,8=7,2 N. La charge est plus proche de la gauche, et la réaction gauche est ici la plus élevée. Si la charge change de position à masse constante, le total des réactions reste le même et leur répartition change. [1]

${worked('statique-flexion')}`,
    'Repérer la section sollicitée':`Une coupe fictive à la position x permet de suivre le moment fléchissant interne nécessaire à l’équilibre de la portion gauche. Avant la charge, la seule force verticale à gauche est R_G et le moment vaut R_G x dans la convention utilisée. Après la charge, elle contribue en sens opposé avec le bras x−0,20 m. On obtient alors M(x)=R_G x−P(x−0,20 m). Avec R_G=7,2 N et P=12 N, le moment croît avant la charge, puis diminue. Il vaut 1,44 N·m sous la charge et redevient nul à x=0,50 m, comme le prévoit un appui simple idéal. Le signe positif correspond ici à une flexion qui tend la face inférieure. En isolant la portion droite après la charge, on retrouve la même valeur avec M(x)=R_D(L−x). [2]

Dans le laboratoire, garde la charge à 40 % de la portée et déplace la coupe. À 70 %, la coupe se trouve à 350 mm et le moment vaut 0,72 N·m. Si tu déplaces la charge elle-même à 70 %, les réactions changent et le moment maximal devient 1,26 N·m. Les deux réglages permettent de distinguer la lecture d’un diagramme de la modification du chargement.`,
    'Expliquer les limites':`Une structure peut avoir les mêmes réactions et un autre déplacement si sa section ou son matériau change. En flexion linéaire, la rigidité dépend de EI. Pour une section rectangulaire de largeur b et de hauteur h orientée dans le plan de flexion, I=bh³/12. Augmenter h change fortement la flèche. Un encastrement, qui peut transmettre un moment, donnerait aussi un autre diagramme que les deux appuis simples. Avant d’utiliser le résultat pour conclure sur une pièce réelle, vérifie le mode de liaison, les limites de déformation, les concentrations locales de contrainte et les efforts répétés. [2]`
   },
   questions:[
    ['Une tablette de portée 0,50 m reçoit une charge de 12 N à 0,20 m du support gauche. Quelle est la réaction à droite ?', ['4,8 N','7,2 N','12 N'],0,'Le moment autour du support gauche impose R_D×0,50=12×0,20.','Calculer depuis un moment'],
    ['Dans ce modèle à charge unique, où le moment de flexion atteint-il sa valeur maximale ?', ['À l’appui droit.','Sous la charge.','À l’appui gauche.'],1,'Le moment croît jusqu’à la charge puis décroît vers l’appui droit.','Repérer la section sollicitée'],
    ['Dans les deux appuis simples idéalisés, que vaut le moment fléchissant à l’appui droit ?', ['1,44 N·m','7,2 N·m','0 N·m'],2,'L’appui ne transmet pas de couple. Le bilan de la portion gauche à x=0,50 m redonne zéro.','Repérer la section sollicitée'],
    ['À largeur b et matériau fixes, combien vaut le facteur sur EI quand la hauteur h de la section rectangulaire double ?', ['8','2','4'],0,'I est proportionnel à h³ dans cette orientation. Le module E reste le même.','Expliquer les limites']
   ]
  }
 });
 for(const id of ['axes-roulements','statique-flexion'])lessons.find(lesson=>lesson.id===id).revision++;
});
