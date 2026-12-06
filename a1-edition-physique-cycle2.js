registerA1CharterInstaller(()=>installEditorialChapters(physique,{
 forces:{
  quizContext:'On parle d’un objet de masse constante dans un référentiel inertiel.',
  sections:{
   'Pourquoi le livre ne traverse pas la table':`Un livre repose sur une table. Il subit toujours l’attraction de la Terre vers le bas. La table exerce sur le livre une force de contact vers le haut, appelée normale parce qu’elle est perpendiculaire au support. En choisissant le livre comme système, tu peux dessiner ces deux forces sur le même objet. Leur somme vectorielle est nulle si le livre reste à l’arrêt et qu’il n’y a pas d’autre force. La deuxième loi de Newton relie cette somme, appelée résultante, à l’accélération du livre. [1]

Un livre poussé horizontalement peut recevoir deux forces horizontales opposées en plus de ces forces verticales. Examine séparément les composantes suivant chaque axe. Une annulation sur la verticale laisse ouverte la question de l’accélération horizontale.`,
   'Dessiner les forces sur un seul objet':`Prends un livre de 0,50 kg posé sur la table. Le poids a pour intensité mg, avec g ≈ 9,81 m/s². Il vaut donc environ 4,9 N. En prenant le haut positif et en écrivant N − mg = maᵧ, tu trouves N = mg puisque l’accélération verticale aᵧ est nulle. L’égalité entre poids et normale vient des conditions de cet exemple. [1]

Une personne de 60 kg se tient sur le plateau d’un pèse-personne dans une cabine qui monte et ralentit. Si l’accélération vaut −1 m/s² sur l’axe vertical, la relation devient N − mg = −60 N. Le poids est proche de 589 N et la force du plateau vaut 589 − 60 ≈ 529 N. Le plateau et les pieds s’exercent des forces réciproques de cette intensité. À vitesse constante, l’accélération s’annule et le plateau exerce de nouveau environ 589 N. Le signe de l’accélération, et non le sens du déplacement, décide de la différence.`,
   'Ne pas les confondre avec action et réaction':`Le poids et la normale peuvent se compenser parce qu’ils concernent tous deux le livre. Pour trouver une paire d’action-réaction, échange les deux objets qui interagissent. À la force de la table sur le livre correspond celle du livre sur la table. À l’attraction de la Terre sur le livre correspond celle du livre sur la Terre. Chaque paire porte donc sur deux systèmes différents.

Si une résultante s’annule alors qu’un mobile se déplace à +0,50 m/s sur une piste idéale, son accélération devient nulle. Sa vitesse reste +0,50 m/s. Cette conclusion dépend de la vitesse initiale et du référentiel choisi. [1]`
  },
  questions:[
   ['Quel est le partenaire, au sens de l’action-réaction, de la force de la table sur le livre ?', ['La force du livre sur la table.','Le poids du livre.','La force de la Terre sur la table.'],0,'Une paire d’action-réaction échange les deux objets de la même interaction.','Ne pas les confondre avec action et réaction'],
   ['La cabine monte et ralentit. En choisissant le haut positif, quel signe a son accélération ?', ['Positif, car elle monte.','Négatif, car sa vitesse ascendante diminue.','Nul, car elle ne change pas encore de sens.'],1,'La vitesse est positive mais sa variation est négative.','Dessiner les forces sur un seul objet'],
   ['Un livre de 0,50 kg est au repos sur une table horizontale, sans autre action verticale. Avec g ≈ 9,81 m/s², quelle est la normale ?', ['0 N','9,81 N','Environ 4,9 N'],2,'Elle compense le poids qui vaut 0,50 × 9,81 N.','Dessiner les forces sur un seul objet'],
   ['Les forces verticales sur un chariot s’équilibrent. Que faut-il examiner pour décider s’il accélère horizontalement ?', ['La somme des composantes horizontales.','Uniquement le poids.','Le nombre de flèches verticales.'],0,'Dans un référentiel inertiel, chaque composante de la résultante détermine l’accélération sur son axe.','Pourquoi le livre ne traverse pas la table']
  ]
 },
 'gravitation-chute':{
  sections:{
   'Tomber de la même façon ?':`Une feuille et une boule faites du même papier peuvent toucher le sol à des instants différents. La feuille plate présente généralement plus de surface au mouvement de l’air, selon son orientation. Si elle arrive plus tard, sa vitesse a pu augmenter pendant la chute, mais moins vite que dans le modèle sans air. Pour étudier l’effet de la gravité seule, on appelle chute libre le mouvement sous cette action unique. Ce modèle peut approcher un objet compact près du sol si l’air modifie peu son mouvement. [1]`,
   'Pourquoi la masse s’annule':`Oriente un axe vertical vers le bas. Le poids vaut mg sur cet axe. Lorsque c’est la seule force, la deuxième loi s’écrit ma = mg. Le même facteur m apparaît parce qu’un objet plus massif subit un poids plus fort et demande aussi une force plus forte pour la même accélération. En divisant par m non nulle, on obtient a=g. Près du sol et sur une hauteur modeste, on prend ici g constant à 9,81 m/s². Si une force de l’air s’ajoute, il faut la faire apparaître dans le bilan. [1]`,
   'Calculer à partir d’un départ immobile':`Avec la verticale positive vers le bas et v₀=0, la distance descendue vaut h=½gt². En isolant le temps positif, on trouve t=√(2h/g). Par exemple, pour h=19,6 m, 2h/g vaut environ 4 s², donc t≈2 s. Lorsque g reste le même, multiplier la hauteur par quatre multiplie le temps par deux.

Sur une descente modélisée de 0,30 m depuis le repos, le calcul donne environ 0,247 s. Si l’objet part déjà vers le bas à 1,0 m/s, la position comporte en plus le terme v₀t. Pendant ces mêmes 0,247 s, ce terme vaut 1,0 × 0,247 ≈ 0,247 m, en plus de la distance due à g. Pour arriver seulement à 0,30 m, le temps doit donc être plus court. Décrire le départ fait partie de l’énoncé du modèle.`
  },
  questions:[
   ['Près du sol et sans résistance de l’air, deux objets de masses différentes sont lâchés ensemble. Que prédit le modèle pour leur accélération ?', ['La même accélération g.','Une accélération toujours double pour l’objet le plus lourd.','Une accélération nulle pour le plus léger.'],0,'Dans ma=mg, la masse se simplifie pour chaque objet.','Pourquoi la masse s’annule'],
   ['Avec l’axe vers le bas et une vitesse initiale v₀ vers le bas, quelle expression décrit la distance au bout du temps t ?', ['½gt²','v₀t + ½gt²','v₀ + gt'],1,'Le terme v₀t traduit le départ en mouvement. v₀ + gt est la vitesse.','Calculer à partir d’un départ immobile'],
   ['Avec g constant, un objet partant du repos descend 4,905 m en 1 s. Quelle distance descend-il en 2 s ?', ['9,81 m','4,905 m','19,62 m'],2,'La distance est proportionnelle à t². En doublant t, on la multiplie par quatre.','Calculer à partir d’un départ immobile']
  ]
 },
 'frottements-equilibre':{
  sections:{
   'Le frottement s’adapte avant le glissement':`Un livre posé sur une table reste immobile sous une faible traction horizontale. Dans le modèle, la table exerce alors un frottement statique qui équilibre cette traction. Pour comprendre pourquoi l’intensité du frottement change, imagine une seconde traction légèrement plus forte, toujours sans glissement. L’équilibre demande désormais une force opposée plus grande. Le frottement statique prend la valeur nécessaire tant qu’elle reste sous sa limite. [1]`,
   'Comparer l’effort à un seuil':`Sur une table horizontale, suppose un poids de 10 N et aucune autre action verticale. La normale vaut alors 10 N. Pour un coefficient statique μₛ=0,30, le seuil est μₛN=3 N. Une traction de 2 N exige un frottement opposé de 2 N. Pour une traction de 4 N, il faudrait 4 N pour rester en équilibre, ce que le contact ne permet pas dans ce modèle. Le seuil répond à la question « Jusqu’où cet équilibre est-il possible ? ». Le bilan des forces donne le frottement effectivement exercé. [1]`,
   'Ne pas réutiliser le mauvais coefficient':`Une fois que les surfaces glissent l’une sur l’autre, le modèle utilise le coefficient de glissement μₖ. La force s’oppose au mouvement relatif au contact. Sur un plan incliné, la normale doit être recalculée suivant la direction perpendiculaire au support. Elle ne s’obtient pas en reprenant automatiquement l’intensité du poids. [1]

Dans l’exemple horizontal, ajoute une force de 5 N vers le bas. La normale vaut maintenant 15 N. Pour μₛ=0,30, le maximum passe de 3 à 4,5 N, tandis que le frottement reste de 2 N si la traction est toujours de 2 N et que le livre reste immobile. Appuyer a modifié la limite, tandis que l’équilibre horizontal impose toujours le même effort.`
  },
  questions:[
   ['Avec une normale de 10 N et μₛ=0,30, quel maximum donne le modèle de frottement statique ?', ['10 N','0,30 N','3 N'],2,'La limite vaut μₛN = 0,30 × 10 N.','Comparer l’effort à un seuil'],
   ['Le maximum statique est de 3 N et la traction horizontale de 4 N. Que devient l’hypothèse d’un bloc immobile ?', ['Elle est incompatible avec l’équilibre dans ce modèle.','Elle reste valable car une traction ne change rien au seuil.','Elle impose un frottement de 4 N sans autre condition.'],0,'Il faudrait un frottement de 4 N pour équilibrer la traction, au-delà des 3 N disponibles.','Comparer l’effort à un seuil'],
   ['Une force verticale supplémentaire augmente le maximum statique de 3 N à 4,5 N. La traction horizontale reste de 2 N et le bloc ne bouge pas. Quel frottement s’exerce ?', ['4,5 N','2 N','0 N'],1,'L’équilibre horizontal impose toujours une force opposée de 2 N.','Ne pas réutiliser le mauvais coefficient']
  ]
 },
 energie:{
  sections:{
   'Une force ne transfère pas toujours de l’énergie':`Tu peux exercer une force sur un mur sans le déplacer. Dans le modèle où le point de contact reste immobile, cette force ne fournit aucun travail mécanique au mur. Sur une porte qui tourne, le point d’application bouge. Pour savoir si tu fournis du travail, regarde la composante de la force suivant ce déplacement. L’énergie dépensée par les muscles relève d’un autre bilan, qui concerne la personne. [1]`,
   'Projeter avant de multiplier':`Pour une force constante d’intensité F et un déplacement de longueur d, l’angle θ entre elles donne W=Fd cos θ. Si tu tires avec 10 N à 60° pendant 2 m, la composante parallèle vaut 10 × cos 60° = 5 N. Son travail vaut 5 × 2 = 10 J. À 90°, la composante parallèle est nulle. À 180°, la force s’oppose au déplacement et fournit un travail négatif. Le joule est ici un newton-mètre. [1]`,
   'Relier au mouvement':`L’énergie cinétique de translation d’un objet de masse m et de vitesse de norme v vaut Ec = ½mv². Le théorème de l’énergie cinétique dit que sa variation est égale à la somme des travaux des forces dans le modèle ponctuel. Une traction peut effectuer un travail positif alors qu’un frottement retire de l’énergie de mouvement. C’est la somme qui décide de la variation. [1, 2]

Dans le déplacement de 2 m décrit plus haut, ajoute une résistance constante de 3 N dans le sens opposé. Son travail vaut −6 J. Si les autres forces ne travaillent pas, le travail total vaut 10 − 6 = +4 J. L’énergie cinétique augmente de 4 J. Si la résistance fournissait −10 J, la somme et la variation d’énergie cinétique seraient nulles.`
  },
  questions:[
   ['Quel travail fournit une force constante de 8 N perpendiculaire à un déplacement de 1,5 m ?', ['0 J','12 J','−12 J'],0,'Le cosinus de 90° vaut zéro, donc la composante parallèle est nulle.','Projeter avant de multiplier'],
   ['Une force constante de 8 N s’oppose exactement à un déplacement de 1,5 m. Quel est son travail ?', ['+12 J','−12 J','0 J'],1,'L’angle de 180° a pour cosinus −1. Le travail vaut −8 × 1,5 J.','Projeter avant de multiplier'],
   ['Sur un trajet, une traction fournit +10 J et une résistance −6 J. Les autres travaux sont nuls. Que devient l’énergie cinétique ?', ['Elle diminue de 6 J.','Elle augmente de 16 J.','Elle augmente de 4 J.'],2,'La variation vaut la somme des travaux, soit +4 J.','Relier au mouvement'],
   ['Une personne exerce une poussée sur un point fixe d’un mur. Quel est le travail mécanique de la poussée sur ce mur dans le modèle ?', ['Nul, car le point d’application ne se déplace pas.','Positif dès que la poussée est non nulle.','Négatif tant que le point reste immobile.'],0,'Le travail de cette force dépend du déplacement de son point d’application.','Une force ne transfère pas toujours de l’énergie']
  ]
 },
 'conservation-energie':{
  sections:{
   'Où passe l’énergie quand le chariot chauffe la piste ?':`Un chariot arrive au bas d’une pente avec moins de vitesse que dans un calcul sans frottement. Fixe d’abord ta frontière. Si la piste est à l’extérieur du système, une partie de l’énergie peut lui être transférée. Si elle est à l’intérieur, son échauffement contribue à l’augmentation de l’énergie interne du système. La baisse de l’énergie mécanique, qui additionne l’énergie cinétique et l’énergie potentielle, ne suffit donc pas à établir une perte d’énergie totale. [1]`,
   'Choisir ce que l’on compte':`Dans le système chariot et Terre près du sol, une descente de h donne une variation d’énergie potentielle −mgh. Pour m=2 kg, h=0,50 m et g≈9,81 m/s², la baisse vaut 9,81 J. Si le chariot parti de l’arrêt gagne 7,0 J d’énergie cinétique, la variation mécanique vaut 7,0 − 9,81 ≈ −2,8 J. Le signe négatif indique la part sortie du compte mécanique. Il reste à expliquer ce que cette part est devenue. [1]`,
   'Quand peut-on dire que l’énergie se conserve ?':`Dans le bilan de l’exemple, 7,0 J passent en énergie cinétique et environ 2,8 J sortent du compte mécanique. Si le système comprend aussi la piste et si les transferts vers l’extérieur sont négligeables, ces 2,8 J correspondent à une augmentation d’énergie dans les autres formes considérées, par exemple interne. Si du son s’échappe, on doit inclure son transfert dans le bilan. Une différence de mesures peut aussi refléter une incertitude sur la vitesse ou la hauteur. Expliciter les hypothèses permet de dire quelle conclusion tient dans chaque cas. [1]`
  },
  questions:[
   ['Un système perd 9,81 J d’énergie potentielle et gagne 7,0 J d’énergie cinétique. Quelle est sa variation d’énergie mécanique ?', ['Environ −2,8 J','Environ +2,8 J','Environ +16,8 J'],0,'On additionne les variations signées, soit −9,81 + 7,0 J.','Choisir ce que l’on compte'],
   ['La piste fait partie du système et s’échauffe. Dans quelle forme du bilan compte-t-on cet échauffement ?', ['Énergie potentielle gravitationnelle.','Énergie interne du système.','Travail extérieur de la piste sur elle-même.'],1,'Le réchauffement des objets inclus augmente leur énergie interne.','Où passe l’énergie quand le chariot chauffe la piste ?'],
   ['Le chariot et la piste perdent de l’énergie mécanique. Une partie du son quitte le système. Quel terme faut-il aussi examiner ?', ['La masse à vide uniquement.','La seule énergie potentielle de départ.','Le transfert d’énergie vers l’extérieur.'],2,'La conclusion sur le total doit tenir compte de ce qui franchit la frontière choisie.','Quand peut-on dire que l’énergie se conserve ?']
  ]
 },
 'quantite-mouvement':{
  sections:{
   'Deux chariots qui restent accrochés':`Un premier chariot avance et vient se coller à un second, immobile. Pendant le choc, chaque chariot exerce une force sur l’autre. Ces forces ont des contributions opposées dans la somme du duo, car elles sont internes au système retenu. Sur l’axe horizontal, si l’impulsion extérieure est négligeable pendant le choc, la quantité de mouvement totale garde la même valeur. On peut alors calculer la vitesse commune juste après le collage. [1]`,
   'Ce que l’on conserve et dans quel sens':`Sur un axe orienté, la quantité de mouvement p d’un objet est sa masse multipliée par sa vitesse signée v. Ici 2 kg à +3 m/s donnent +6 kg·m/s, tandis que le second chariot de 1 kg contribue pour zéro au départ. Après le choc, la masse totale de 3 kg se déplace à une même vitesse v. Résoudre 3v=+6 donne v=+2 m/s. Une vitesse en sens inverse porterait un signe négatif et changerait le bilan. [1]`,
   'Comparer à l’énergie cinétique':`Avant le choc avec collage, l’énergie cinétique vaut ½ × 2 × 3² = 9 J. Après, elle vaut ½ × 3 × 2² = 6 J. Les 3 J de différence peuvent passer en déformation, en chaleur ou en son. Cette variation de l’énergie cinétique est compatible avec le maintien de la quantité de mouvement du duo. [1]

L’impulsion d’une force constante est son intensité signée multipliée par sa durée. Si une butée extérieure exerce sur le duo une force de −4 N pendant 0,50 s, son impulsion est −2 N·s. Avec +6 kg·m/s au départ, le bilan du duo deviendrait +4 kg·m/s. Les deux unités N·s et kg·m/s désignent la même dimension. Ici la butée est extérieure au système, ce qui explique le changement.`
  },
  questions:[
   ['Deux chariots de 2 kg à +3 m/s et de 1 kg au repos se collent. Avec une impulsion extérieure négligeable, quelle vitesse prennent-ils ?', ['+2 m/s','+3 m/s','+6 m/s'],0,'Le total vaut +6 kg·m/s et la masse commune 3 kg.','Ce que l’on conserve et dans quel sens'],
   ['Le duo passe de 9 J à 6 J d’énergie cinétique pendant un collage. Quel bilan est compatible avec une impulsion extérieure négligeable ?', ['Les deux grandeurs doivent diminuer de 3 unités.','La quantité de mouvement peut rester constante même si l’énergie cinétique baisse.','La masse doit diminuer pour préserver la quantité de mouvement.'],1,'Le critère sur l’impulsion extérieure concerne la quantité de mouvement. Le collage peut transformer une partie de l’énergie cinétique.','Comparer à l’énergie cinétique'],
   ['Une force extérieure de −4 N agit sur un système pendant 0,50 s. Quel changement de quantité de mouvement produit-elle ?', ['−8 kg·m/s','+2 kg·m/s','−2 kg·m/s'],2,'L’impulsion vaut le produit signé −4 × 0,50 N·s.','Comparer à l’énergie cinétique']
  ]
 }
}));
