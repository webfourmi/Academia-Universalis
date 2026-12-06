registerA1CharterInstaller(()=>installEditorialChapters(physique,{
 'charges-coulomb':{
  quizContext:'Les charges sont séparées de 0,30 m et il n’y a pas d’autres charges dans le modèle.',
  sections:{
   'Deux questions différentes : combien et dans quel sens ?':`Deux charges ponctuelles immobiles dans le vide interagissent à distance. Le signe des charges fixe le sens de la force. Si les deux signes concordent, chaque force éloigne la charge qui la subit de l’autre. S’ils diffèrent, chaque charge est attirée vers l’autre. Dans les deux cas, les forces sont portées par la droite qui joint les charges et ont même norme. Elles agissent sur deux objets différents. Pour calculer l’accélération de l’un d’eux s’il est libéré, on utilise la force qu’il subit et sa propre masse. [1]`,
   'Pourquoi la distance pèse au carré':`Pour deux charges q₁ et q₂ écartées d’une distance r, la norme de la force vaut F=k|q₁q₂|/r². Dans le vide, k≈9 × 10⁹ N·m²/C². Le produit des charges s’exprime en C². Après division par r² en m², il reste des newtons. La valeur absolue permet de calculer d’abord une norme positive, puis d’attribuer un sens en regardant les signes. [1]

On peut relier le carré à la géométrie d’une charge ponctuelle isolée. Le champ qu’elle crée est radial et a même norme en tous les points d’une sphère centrée sur elle. Le flux du champ à travers une telle sphère mesure le champ normal multiplié par l’aire. La loi de Gauss montre que ce flux dépend de la charge enfermée et reste le même quand le rayon change. L’aire 4πr² quadruple si le rayon double. La norme du champ, et donc la force sur une charge de test donnée, est alors divisée par quatre.`,
   'Faire le calcul sans perdre le sens':`Deux charges de +1 µC et −2 µC se trouvent à 0,30 m l’une de l’autre. Après conversion en coulombs, |q₁q₂|=2 × 10⁻¹² C². La norme de chaque force vaut 9 × 10⁹ × 2 × 10⁻¹²/0,30²=0,20 N. Les signes opposés indiquent que les deux forces pointent l’une vers l’autre. Si les masses sont de 0,010 et 0,020 kg et que les charges sont libérées, leurs accélérations initiales valent respectivement 20 et 10 m/s². Le calcul concerne l’instant du lâcher, car l’écart change dès qu’elles bougent. [1]

À 0,60 m, le dénominateur est quatre fois plus grand et la force vaut 0,050 N. Si une troisième charge est présente, on calcule séparément les forces sur la charge étudiée et on additionne leurs vecteurs. Additionner seulement leurs normes convient aux contributions colinéaires de même sens.`
  },
  questions:[
   ['Deux charges ponctuelles s’attirent avec une force de norme 0,20 N à 0,30 m. À 0,60 m, toutes choses égales, quelle est la nouvelle norme ?', ['0,050 N','0,10 N','0,40 N'],0,'Doubler r multiplie le dénominateur r² par quatre.','Faire le calcul sans perdre le sens'],
   ['La charge de 0,010 kg et celle de 0,020 kg subissent initialement des forces opposées de norme 0,20 N. Quelle est la norme de l’accélération de la première ?', ['10 m/s²','20 m/s²','40 m/s²'],1,'Pour le premier objet, F/m=0,20/0,010=20 m/s².','Faire le calcul sans perdre le sens'],
   ['Deux charges négatives immobiles sont isolées des autres charges. Que peut-on affirmer ?', ['Elles s’attirent.','Elles n’exercent aucune force l’une sur l’autre.','Elles se repoussent le long de la droite qui les relie.'],2,'Leurs signes sont identiques, ce qui donne deux forces répulsives portées par la même droite.','Deux questions différentes : combien et dans quel sens ?']
  ]
 },
 'champ-potentiel':{
  sections:{
   'Comment décrire un lieu avant d’y mettre une charge':`Laisse en place les charges qui produisent le champ. Pour définir le champ électrique E à un point, imagine une charge de test positive suffisamment petite pour perturber le moins possible les sources. Divise la force qui s’exercerait sur elle par sa charge. Le résultat est un vecteur en newtons par coulomb. Il décrit le lieu, et une charge de test q différente y subirait la force qE. Le potentiel V est un nombre, exprimé en joules par coulomb, donc en volts. Il donne l’énergie potentielle par unité de charge, avec un zéro choisi. Une différence de potentiel est indépendante de ce choix. [1]`,
   'Ce que change le signe de la charge':`L’énergie potentielle varie de ΔEp=q(Varrivée−Vdépart). Si l’on se déplace vers un potentiel plus haut, l’énergie potentielle augmente pour une charge positive et diminue pour une charge négative. En électrostatique, le travail de la force électrique est −ΔEp. Par exemple, pour atteindre un potentiel plus élevé, une charge positive doit gagner de l’énergie potentielle. Si elle est déplacée lentement et que les autres changements d’énergie sont négligeables, cette énergie vient du travail d’un agent extérieur. [1]

Dans un champ uniforme de norme E₀, avance d’une distance d dans le sens du champ. La force sur une charge positive y effectue le travail qE₀d. Ainsi qΔV=−qE₀d et ΔV=−E₀d : le potentiel diminue dans le sens du champ. Un trajet perpendiculaire au champ relie au contraire des points de même potentiel dans ce modèle.`,
   'Contrôler le signe sur un exemple':`Une charge de +2 µC va d’un point à 3 V à un point à 8 V. La différence vaut +5 V. On obtient ΔEp=+10 µJ et un travail électrique de −10 µJ. Pour −2 µC sur le même trajet, la variation devient −10 µJ et le travail électrique +10 µJ. Le champ produit par les sources est le même dans les deux raisonnements. [1]

Dans un champ uniforme vers la droite, déplace une charge positive verticalement. La force électrique est horizontale et son produit scalaire avec le déplacement est nul : elle ne fournit aucun travail sur ce chemin. Deux points au même potentiel peuvent donc se trouver dans une région où le champ est non nul. Cela distingue la direction de la force et la différence d’énergie le long d’un trajet.`
  },
  questions:[
   ['Une charge de −2 µC se déplace de 3 V à 8 V. Quelle est la variation de son énergie potentielle ?', ['−10 µJ','+10 µJ','+5 µJ'],0,'ΔV=+5 V et ΔEp=qΔV. Le signe négatif de la charge donne −10 µJ.','Contrôler le signe sur un exemple'],
   ['Dans un champ électrique uniforme non nul, que vaut le travail électrique pour un déplacement perpendiculaire au champ ?', ['Il est positif pour toute charge positive.','Il est nul.','Il dépend seulement de la longueur du trajet.'],1,'La force électrique est parallèle ou antiparallèle au champ, donc perpendiculaire au déplacement.','Contrôler le signe sur un exemple'],
   ['Quel effet a l’ajout de la même constante aux potentiels de départ et d’arrivée ?', ['Le travail électrique augmente de cette constante.','La force devient nulle.','La différence de potentiel entre ces deux points reste la même.'],2,'La constante disparaît dans la soustraction du potentiel de départ à celui d’arrivée.','Comment décrire un lieu avant d’y mettre une charge']
  ]
 },
 'courant-resistance':{
  sections:{
   'Ce qu’une lampe ne « consomme » pas':`Dans une lampe allumée en régime continu stable, des charges entrent et sortent par ses bornes. Il ne s’y accumule pas de charge, donc le débit entrant égale le débit sortant. La lampe reçoit de l’énergie électrique et la transfère notamment sous forme de lumière et de chaleur. À chaque section de la même branche sans dérivation, le courant a la même valeur. Pour comparer ce que reçoivent différentes lampes, il faut aussi connaître leur tension. [1]`,
   'Donner une unité à chaque idée':`Le courant I est la charge traversant une section par unité de temps. Pour un débit constant, I=Δq/Δt, en coulombs par seconde, donc en ampères. La tension U entre deux points exprime une différence de potentiel, en joules par coulomb. Le produit UI donne des joules par seconde, donc une puissance en watts. Pour un conducteur ohmique dans des conditions données, la relation U=RI définit la résistance R en ohms. On peut alors écrire P=U²/R si la tension est connue ou P=I²R si le courant est connu. Une résistance métallique qui chauffe peut changer de valeur. On doit vérifier les conditions avant de prolonger une droite U en fonction de I. [1]`,
   'Tester ce que prédit la relation':`Sous 6 V, une résistance idéale de 600 Ω donne I=6/600=0,010 A, soit 10 mA. En 20 s à courant constant, 0,20 C traversent une section de la branche. La puissance reçue vaut 6 × 0,010=0,060 W ; en 20 s, l’énergie transférée vaut 0,060 × 20 = 1,2 J. On retrouve cette valeur en multipliant 6 J/C par les 0,20 C qui ont traversé la résistance. Les deux calculs suivent respectivement l’énergie par seconde et l’énergie par unité de charge. [1]

Si R passe à 300 Ω et si la tension reste imposée à 6 V, le courant double à 20 mA et la puissance double. Si, au contraire, on double U pour une même résistance ohmique R, le courant double aussi et la puissance est multipliée par quatre. Indiquer ce que le générateur maintient fixe permet de choisir le bon raisonnement.`
  },
  questions:[
   ['Sous 6 V, une résistance idéale de 600 Ω reçoit un courant de 10 mA pendant 20 s. Quelle énergie reçoit-elle ?', ['1,2 J','0,060 J','12 J'],0,'La puissance vaut 6 × 0,010=0,060 W et l’énergie vaut cette puissance multipliée par 20 s.','Tester ce que prédit la relation'],
   ['En régime continu stable, pourquoi la lampe d’une branche reçoit-elle de l’énergie alors que le courant est le même à l’entrée et à la sortie ?', ['Les charges disparaissent à l’entrée.','Il y a une différence de potentiel entre ses bornes et un transfert d’énergie.','Le courant de sortie n’est pas défini.'],1,'Le débit de charge se conserve, tandis que le transfert de puissance électrique vaut UI.','Ce qu’une lampe ne « consomme » pas'],
   ['Une résistance idéale de 600 Ω est remplacée par une de 300 Ω sous la même tension de 6 V. Que vaut le nouveau courant ?', ['5 mA','10 mA','20 mA'],2,'Le calcul donne 6/300=0,020 A.','Tester ce que prédit la relation']
  ]
 },
 'kirchhoff-circuits':{
  diagram:['Branches en parallèle sous 6 V · Courants calculés avec une source idéale',
   ['État du circuit','Branche 300 Ω','Branche 600 Ω','Courant de source'],[
    ['Deux branches fermées','20 mA','10 mA','30 mA'],
    ['600 Ω ouverte','20 mA','0 mA','20 mA']
   ]],
  sections:{
   'Suivre les charges et l’énergie, pas un trajet au hasard':`À l’embranchement de deux résistances, les charges arrivent et repartent. En régime continu stable, le nœud ne stocke pas de charge. Si 30 mA y entrent et que 20 mA sortent par une branche, les 10 mA restants sortent par l’autre. La loi des nœuds généralise ce bilan. Choisis une flèche pour chaque branche. La somme algébrique des courants entrant dans un nœud est nulle si les courants sortants sont comptés négativement. Un résultat négatif pour un courant inconnu indique un sens réel opposé à la flèche choisie. [1]`,
   'Pourquoi une maille fait un bilan nul':`Une maille est un chemin fermé dans le circuit. En le parcourant, on rencontre successivement des différences de potentiel. Revenir au point de départ impose que leur somme algébrique soit nulle dans ce modèle sans induction. Traverser une source idéale de sa borne négative à sa borne positive donne une hausse +U. Traverser une résistance dans le sens de son courant donne une chute −RI. Avec 6 V et deux résistances de 300 et 600 Ω dans une même branche, la maille donne 6−300I−600I=0. Le courant vaut environ 6,67 mA. Les chutes respectives de 2 et 4 V reconstituent bien les 6 V de la source. [1]`,
   'Exemple avec deux calculs':`Relie maintenant 300 et 600 Ω aux deux mêmes bornes, en parallèle. Chaque branche reçoit 6 V. Leurs courants valent 6/300=20 mA et 6/600=10 mA. Au nœud de séparation, les deux courants totalisent 30 mA. Vérifie le bilan de puissance : la source fournit 6×0,030=0,18 W et les résistances reçoivent 0,12 W et 0,06 W. [1]

Si l’on ouvre la branche de 600 Ω, aucun courant n’y circule. La branche de 300 Ω reste sous 6 V, car on garde une source idéale entre les mêmes nœuds. Son courant reste de 20 mA et le courant de la source descend de 30 à 20 mA. Avec une source réelle, la tension aux bornes peut changer avec le courant total ; il faut alors reprendre le calcul de la branche restée fermée.`
  },
  questions:[
   ['Une source idéale de 6 V alimente 300 Ω et 600 Ω en série. Quel courant traverse chaque résistance ?', ['Environ 6,67 mA','30 mA','20 mA'],0,'La loi des mailles donne I=6/(300+600) A. Le courant est commun aux éléments en série.','Pourquoi une maille fait un bilan nul'],
   ['Une source idéale de 6 V alimente 300 Ω et 600 Ω en parallèle. On ouvre la branche de 600 Ω. Quel courant fournit désormais la source ?', ['10 mA','20 mA','30 mA'],1,'Seule la branche de 300 Ω conduit et reste soumise à 6 V.','Exemple avec deux calculs'],
   ['On compte positivement les courants entrants au nœud. Que signifie une valeur calculée de −10 mA ?', ['Une disparition de 10 mA.','Un courant entrant de 10 mA.','Un courant sortant de 10 mA.'],2,'Le signe indique que le courant va dans le sens opposé à celui compté positivement.','Suivre les charges et l’énergie, pas un trajet au hasard']
  ]
 },
 'champs-magnetiques':{
  sections:{
   'Le champ magnétique peut dévier sans accélérer en ligne droite':`Une force change la vitesse, qui est un vecteur. Elle peut en modifier la direction tout en laissant sa norme constante. Considère une charge qui se déplace dans un champ magnétique sans subir d’autre force. La force magnétique est perpendiculaire au mouvement instantané. Le produit scalaire de la force par la vitesse, c’est-à-dire la puissance mécanique, est nul. L’énergie cinétique et la norme de la vitesse restent donc constantes. Avec un champ uniforme et une vitesse initiale perpendiculaire au champ, la force fournit l’accélération centripète d’un mouvement circulaire. En égalant |q|vB à mv²/r, on obtient r=mv/(|q|B). [1]`,
   'Comprendre le rôle de l’orientation':`La loi vectorielle s’écrit F=q(v×B), où × désigne le produit vectoriel, perpendiculaire aux deux vecteurs. La norme vaut |q|vB sin θ avec θ l’angle entre la vitesse et le champ. Le champ B s’exprime en teslas, la vitesse en m/s et la charge en coulombs. Avec une vitesse parallèle ou antiparallèle au champ, sin θ vaut zéro. Une composante de vitesse perpendiculaire au champ est donc nécessaire à la déviation. Si la vitesse possède aussi une composante parallèle, celle-ci reste constante dans le champ uniforme seul. Le mouvement combine alors la rotation dans un plan et une translation le long du champ, ce qui donne une hélice. [1]`,
   'Calculer et contrôler':`Dans une simulation, |q|=2 µC, v=3 m/s et B=0,50 T. Si la vitesse est perpendiculaire au champ, la norme vaut 2 × 10⁻⁶ × 3 × 0,50 = 3 × 10⁻⁶ N, soit 3 µN. À 30°, sin θ=0,50 et la force vaut 1,5 µN. Pour choisir le sens, dirige l’index de la main droite vers l’est (vitesse) et le majeur vers le nord (champ) en formant un trièdre. Le pouce indique le haut pour q positive. Pour q négative, la force part vers le bas. À orientation et vitesse identiques, inverser q inverse le sens tout en gardant la norme. [1]`
  },
  questions:[
   ['Une charge a une vitesse non nulle parallèle à un champ B uniforme. Quelle est la norme de la force magnétique ?', ['Zéro.','|q|vB.','La moitié de |q|vB.'],0,'L’angle est nul. Le facteur sin θ annule la composante magnétique de la force.','Comprendre le rôle de l’orientation'],
   ['Pour une charge positive allant vers l’est, le champ pointe vers le nord. Dans quel sens s’exerce la force magnétique initiale ?', ['Vers l’est.','Vers le haut.','Vers le bas.'],1,'Le produit vectoriel de l’est par le nord pointe vers le haut dans les axes du chapitre.','Calculer et contrôler'],
   ['Une charge ne subit que la force magnétique et entre perpendiculairement dans un champ uniforme. Que devient sa vitesse ?', ['Elle accélère en ligne droite.','Sa norme diminue à chaque tour.','Sa direction tourne et sa norme reste constante.'],2,'La force centripète est perpendiculaire à la vitesse. Elle ne modifie pas l’énergie cinétique.','Le champ magnétique peut dévier sans accélérer en ligne droite']
  ]
 },
 'induction-ondes-em':{
  quizContext:'On utilise une bobine de N spires identiques et la loi de Faraday, avec une convention d’orientation fixe pendant tout l’intervalle.',
  diagram:['Bobine de 20 spires · Variation de flux par spire et tension moyenne calculées',
   ['Étape','Durée','Variation de flux','F.é.m. moyenne signée'],[
    ['Montée','0,10 s','+0,002 Wb','−0,40 V'],
    ['Retour','0,20 s','−0,002 Wb','+0,20 V'],
    ['Intervalle complet','0,30 s','0 Wb','0 V']
   ]],
  sections:{
   'Pourquoi l’aiguille ne bouge que quand la situation change':`En approchant un aimant d’une bobine fixe, on modifie le champ dans la surface délimitée par ses spires. Un voltmètre peut enregistrer une tension pendant ce mouvement. Quand l’aimant reste en place et que le champ est stable, la tension induite devient nulle. Le mouvement d’un aimant est une façon de changer le flux. On peut aussi faire tourner une spire dans un champ fixe et, dans ce cas, c’est principalement l’orientation de sa surface par rapport au champ qui varie. [1]`,
   'Le flux compte la part du champ qui traverse la boucle':`Choisis une normale à une spire et le sens de parcours associé par la main droite. Pour un champ uniforme B traversant une aire plane A, le flux orienté vaut Φ=BA cos θ, où θ est l’angle entre la normale et le champ. Il s’exprime en webers, avec 1 Wb=1 T·m². Le flux est maximal en valeur absolue lorsque le champ est perpendiculaire au plan, et nul lorsque le champ est parallèle au plan.

Pour N spires identiques traversées par le même flux, la force électromotrice instantanée vaut ℰ=−N dΦ/dt. En intégrant de t₁ à t₂ puis en divisant par la durée Δt, on obtient ℰmoy=−NΔΦ/Δt. Un weber par seconde vaut un volt. Le signe négatif exprime la loi de Lenz : si un courant circule dans une boucle fermée, le champ qu’il produit s’oppose à la variation de flux qui l’a provoqué. Il peut donc renforcer le champ extérieur lorsqu’une diminution du flux extérieur est en cours. [1]`,
   'Lire le résultat et relier à la lumière':`Pour N=20, suppose une augmentation linéaire du flux par spire de 0,002 Wb en 0,10 s et un retour linéaire à la valeur de départ en 0,20 s. La première étape donne −20×0,002/0,10=−0,40 V. La seconde donne +20×0,002/0,20=+0,20 V. Le bilan signé vaut (−0,40 × 0,10 + 0,20 × 0,20)/0,30 = 0 V. La moyenne des valeurs absolues vaut (0,40 × 0,10 + 0,20 × 0,20)/0,30 ≈ 0,267 V. Cette dernière valeur dépend du profil choisi et reste distincte de la moyenne signée. [1]

Une onde électromagnétique propage des variations couplées des champs électrique et magnétique. La lumière visible en est un exemple. Dans une onde plane dans le vide, les deux champs oscillent perpendiculairement à la direction de propagation, et perpendiculairement l’un à l’autre. La bobine de l’exemple sert à mesurer un effet d’induction local. Une onde peut se propager dans le vide sans bobine ni fil conducteur. [2]`
  },
  questions:[
   ['Le champ magnétique uniforme est parallèle au plan d’une spire. Que vaut le flux à travers la spire ?', ['Zéro.','BA.','Il croît avec le temps.'],0,'L’angle avec la normale vaut 90°, donc le facteur cos θ est nul.','Le flux compte la part du champ qui traverse la boucle'],
   ['Vingt spires voient le flux par spire augmenter de 0,002 Wb en 0,10 s dans la convention du chapitre. Quelle est la force électromotrice moyenne signée ?', ['+0,40 V','−0,40 V','−0,020 V'],1,'On calcule −NΔΦ/Δt=−20×0,002/0,10 V.','Lire le résultat et relier à la lumière'],
   ['Une bobine donne −0,40 V durant 0,10 s puis +0,20 V durant 0,20 s. Quelle est la moyenne des valeurs absolues sur l’intervalle complet ?', ['0 V','0,30 V','Environ 0,267 V'],2,'Les valeurs absolues sont pondérées par leurs durées : (0,40 × 0,10 + 0,20 × 0,20)/0,30.','Lire le résultat et relier à la lumière']
  ]
 }
}));
