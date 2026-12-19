/* Leçons autonomes : exemples originaux, lectures externes facultatives. */
const physicsExplainedLessons={
 'intro-physique':[
 ['Pourquoi modéliser un pendule ?','Tu compares deux balançoires vides : celle dont les cordes sont les plus longues semble se balancer plus lentement. Pour comprendre pourquoi, il faut transformer « plus lentement » en quelque chose que l’on peut mesurer. On compte le temps pour revenir à la même position avec le même sens de mouvement. Ce temps est la période.'],
 ['Ce que l’on garde, ce que l’on laisse de côté','Dans un premier modèle, on remplace le siège par une masse, les cordes par un fil et on néglige l’air. Pour de petits écarts par rapport à la verticale, la période T dépend surtout de la longueur L et de la pesanteur locale g : T = 2π√(L/g). La racine carrée signifie qu’allonger le fil augmente la période, mais moins vite que la longueur. La masse ne figure pas dans ce modèle ; ce n’est pas une affirmation sur toutes les balançoires réelles.'],
 ['Passer d’une observation à un test','Si, dans les mêmes conditions, tu passes de 25 cm à 1 m, la longueur est multipliée par quatre. Le modèle prévoit une période multipliée par √4 = 2, pas par quatre. Pour comparer à une observation, chronomètre plusieurs oscillations et divise par leur nombre : l’erreur de réaction au chronomètre pèse moins sur la moyenne. Un écart pousse à vérifier la longueur, l’amplitude et le chronométrage avant de rejeter l’idée. Qu’est-ce qu’une vérification indépendante ? Si, pour 25 cm puis 1 m, tu lis 10 s puis 20 s pour dix allers-retours, tes mesures donnent 1 s puis 2 s par aller-retour : le rapport de 2 concorde avec le modèle. Ce sont ici des nombres inventés pour expliquer le test. Un simulateur qui applique la formule retrouvera aussi ce rapport, mais il n’a rien mesuré.'],
 ['À essayer avant le corrigé','Pourquoi ne pas vérifier le modèle en changeant à la fois la longueur du fil et l’amplitude de départ ?','Tu ne saurais pas attribuer l’écart à l’une ou à l’autre. Fais varier la longueur seule et garde les départs à petite amplitude.']
 ],
 mesures:[
 ['Quand trois lectures ne disent pas tout','Reprenons la même pièce de référence de 15,0 cm (150 mm). A indique 15,3 cm à chaque fois. B indique 14,9 cm, puis 15,0 cm et 15,1 cm. Pose deux questions séparées : les lectures changent-elles d’un essai à l’autre ? Et où se trouve leur moyenne par rapport à 15,0 cm ?'],
 ['Séparer la dispersion du biais','Dispersion : compare les lectures entre elles. Chez A elles sont toutes identiques ; chez B elles s’étalent sur 0,2 cm (15,1 − 14,9). Biais : compare la moyenne à la référence. Chez A, 15,3 − 15,0 = +0,3 cm. A lit 3 mm de trop en moyenne dans cet essai. Chez B, la moyenne vaut 15,0 cm : les écarts de −0,1 et +0,1 cm se compensent. Retenir : la dispersion est la largeur du groupe de lectures ; le biais est le décalage de son centre par rapport à la référence.'],
 ['Interpréter et convertir correctement','15,3 cm = 153 mm = 0,153 m. N’ajoute pas de zéros pour faire croire à une meilleure résolution. En répétant, tu peux mieux estimer la moyenne, mais tu ne ramènes pas une mesure biaisée à la bonne valeur. Pour chercher la cause, vérifie par exemple le zéro de l’appareil, puis teste plusieurs longueurs connues. Dans une vraie mesure, la référence et l’affichage ont aussi leurs limites : l’étendue seule ne donne pas l’incertitude totale. L’étendue est la différence entre les extrêmes ; la demi-étendue de B est 0,2 ÷ 2 = 0,1 cm. Ce n’est ni le biais (ici 0,0 cm pour B), ni automatiquement un « ± 0,1 cm » autour de la longueur réelle : répétabilité, pas d’affichage et qualité de la référence apportent des informations différentes. Avec A, retirer 0,3 cm des trois lectures corrige le décalage constaté à 15,0 cm dans cet exemple ; cela ne prouve pas le même décalage pour toutes les longueurs.'],
 ['À essayer avant le corrigé','La pièce de référence mesure 15,0 cm. Une troisième règle donne ces trois lectures : 14,8 cm ; 14,8 cm ; 14,8 cm. 1. Les trois lectures sont-elles identiques ou différentes ? 2. La règle indique-t-elle une longueur trop grande ou trop petite ? De combien ?','Dispersion (mesurée ici par l’étendue) : 0,0 cm. La plus grande et la plus petite lecture sont identiques : 14,8 − 14,8 = 0,0 cm.\nBiais estimé : −0,2 cm. La moyenne vaut 14,8 cm ; on lui soustrait la référence : 14,8 − 15,0 = −0,2 cm. Le signe moins signifie que la règle indique 2 mm trop peu.']
 ],
 'maths-physicien':[
 ['Lire une histoire sur deux axes','Sur une carte tu vois où se trouve un chariot. Sur un graphe position-temps tu vois comment sa position change. Un point (3 s ; 5 m) ne dit pas que le chariot roule à 5 m/s : il dit qu’à 3 secondes il se trouve à la coordonnée 5 m. Pour connaître son rythme de déplacement, il faut comparer deux points.'],
 ['Pourquoi la pente représente une vitesse','Entre 0 s et 3 s, la position passe de 2 m à 5 m. La variation de position vaut 5 − 2 = 3 m et la durée vaut 3 − 0 = 3 s. Le rapport donne 1 m/s : chaque seconde, la position augmente en moyenne de 1 mètre. Si la ligne est droite, cette pente est la même sur tout le trajet. Sur une courbe, la pente d’une courte sécante approche la vitesse à l’instant considéré.'],
 ['Le signe répond à une autre question','Tu peux commencer à x = 5 m et rouler vers x = 2 m en 3 s. La variation vaut −3 m et la vitesse moyenne −1 m/s, parce que la position diminue suivant l’axe choisi. La valeur −1 ne signifie pas que le mobile roule moins vite que celui à +1 m/s : leurs vitesses ont la même norme, mais un sens opposé. Si x passe de 2 à 5 m puis revient à 2 m en 6 s, le déplacement total est 0 m : la vitesse moyenne signée vaut 0 m/s. Le chariot a pourtant parcouru 3 + 3 = 6 m, donc son allure moyenne est 6 m ÷ 6 s = 1 m/s. Au retour, le signe moins marque le sens, il ne retranche pas des mètres à la distance parcourue.'],
 ['À essayer avant le corrigé','La courbe est horizontale à x = 4 m. Où est le mobile et à quelle vitesse se déplace-t-il ?','À la coordonnée 4 m ; à 0 m/s, car la position ne change pas.']
 ],
 referentiels:[
 ['Immobile et en mouvement à la fois','Dans un train roulant à vitesse constante, une tasse sur la tablette reste devant toi. Pour une personne sur le quai, elle se déplace avec le train. Personne n’a tort : vous ne mesurez pas sa position par rapport au même objet. Un référentiel répond à « par rapport à quoi ? » ; un repère permet ensuite d’indiquer une coordonnée dans ce référentiel.'],
 ['Additionner des changements orientés','Un chariot avance à +0,40 m/s par rapport au sol. Dans son repère, une bille avance à +0,10 m/s. En une seconde, le chariot avance de 0,40 m et la bille gagne encore 0,10 m par rapport à lui : le sol voit donc +0,50 m/s. Si la bille repart en sens inverse à la même vitesse relative, le terme à ajouter vaut −0,10 et le sol voit encore +0,30 m/s.'],
 ['Préciser le modèle','Cette addition ordinaire fonctionne ici parce que les vitesses sont faibles devant celle de la lumière et qu’on a choisi des axes parallèles pour décrire un déplacement en ligne droite. Elle n’est pas une règle universelle : à grande vitesse, la composition relativiste est différente ; dans un repère tournant, il faut aussi préciser l’orientation. Une position se convertit de la même façon : « position vue du sol = position de l’origine du chariot vue du sol + position de la boîte dans le chariot ». Si l’origine du chariot est à 6 m et que la boîte est 2 m derrière cette origine, sa coordonnée embarquée vaut −2 m : le sol la place à 6 + (−2) = 4 m. On ne choisit pas le signe d’après le sens du mouvement, mais d’après le côté où se trouve la boîte.'],
 ['À essayer avant le corrigé','À quelle vitesse une personne doit-elle marcher sur un tapis à +1 m/s pour rester à la même place dans la salle ?','À −1 m/s par rapport au tapis. Dans la salle, la somme fait 0 m/s.']
 ],
 'vitesse-acceleration':[
 ['Avancer, tourner ou ralentir','La vitesse décrit le déplacement et son sens à un instant. L’accélération décrit la manière dont cette vitesse change. Si un vélo passe de 2 à 5 m/s vers l’avant, il accélère dans ce sens. S’il ralentit alors qu’il avance, son accélération pointe dans le sens opposé. Ces signes dépendent du choix de l’axe.'],
 ['Répartir la variation dans le temps','Choisissons l’avant comme sens positif. Un vélo passe de +2 à +5 m/s en 3 s. La variation est +3 m/s, et l’accélération moyenne vaut +3/3 = +1 m/s². C’est « un mètre par seconde de vitesse gagné par seconde ». Si la variation est régulière, c’est aussi l’accélération à chaque instant ; sinon la moyenne ne suffit pas à décrire le détail.'],
 ['Pourquoi un virage compte aussi','Même à vitesse affichée constante, une roue qui tourne change continuellement la direction de la vitesse de chaque point du bord. Dans un mouvement circulaire uniforme, l’accélération est dirigée vers le centre et sa norme vaut v²/r, où r est le rayon. À v = 2 m/s, avec r = 2 m, cela donne 4/2 = 2 m/s². Cette accélération ne fait pas augmenter la norme de la vitesse. Sur un axe, un mobile qui passe de −5 à −2 m/s en 3 s a une accélération moyenne de [−2 − (−5)] ÷ 3 = +1 m/s². Il avance toujours vers les x décroissants mais roule moins vite : sa célérité baisse de 5 à 2 m/s. Le signe « + » indique le sens de la variation de vitesse, pas une accélération au sens courant de « prendre de la vitesse ».'],
 ['À essayer avant le corrigé','Un mobile roule vers x décroissants et ralentit. Quel signe a son accélération moyenne ?','Positif : sa vitesse est négative mais se rapproche de zéro.']
 ],
 'prevoir-mouvement':[
 ['Prévoir une distance de freinage','Un petit chariot roule à 0,30 m/s. Une fois le freinage lancé, supposons que sa vitesse baisse régulièrement de 0,60 m/s chaque seconde. Le départ du calcul est l’instant où il commence réellement à ralentir. Le temps de réaction éventuel s’ajoute à part.'],
 ['Trouver d’abord l’instant de l’arrêt','Avec l’avant positif, v(t) = v₀ + at. On cherche v = 0, avec v₀ = 0,30 m/s et a = −0,60 m/s². L’équation 0 = 0,30 − 0,60t donne t = 0,50 s. Écrire un instant précis évite d’étendre le modèle au-delà de l’arrêt : le chariot ne repart pas en arrière simplement parce que la formule le prédirait.'],
 ['Transformer la vitesse en distance','Sur un graphique vitesse-temps, la distance parcourue ici est l’aire sous une ligne droite qui descend de 0,30 à 0. Le triangle a pour aire ½ × 0,50 s × 0,30 m/s = 0,075 m, soit 7,5 cm. On retrouve le même résultat en multipliant la vitesse moyenne, 0,15 m/s, par la durée. L’aire représente un déplacement signé si la vitesse passe sous zéro. Attention aussi au calcul de la moyenne : additionner vitesse initiale et finale puis diviser par deux fonctionne ici parce que le freinage est uniforme. Si le chariot garde 0,30 m/s pendant 0,40 s, puis freine régulièrement de 0,30 à 0 en 0,10 s, les mêmes vitesses de départ et d’arrivée donnent quand même 0,30 × 0,40 + (0,30 ÷ 2) × 0,10 = 0,135 m, soit 13,5 cm au lieu de 7,5 cm. La forme de la courbe compte.'],
 ['À essayer avant le corrigé','Que faut-il ajouter avec 0,20 s de réaction à vitesse encore constante ?','0,30 m/s × 0,20 s = 0,06 m, soit 6 cm. La distance totale dans ce scénario devient 13,5 cm.']
 ],
 forces:[
 ['Pourquoi le livre ne traverse pas la table','La Terre attire un livre vers le bas. Pourtant le livre posé ne tombe pas : la table exerce une force de contact vers le haut. Ce n’est pas parce que le poids s’est arrêté, mais parce que les deux forces qui s’exercent sur le livre s’équilibrent. L’accélération dépend de la somme des forces sur l’objet choisi, pas du nombre de forces présentes.'],
 ['Dessiner les forces sur un seul objet','Choisis le livre comme système. Son poids de masse m vaut mg vers le bas, avec g ≈ 9,81 m/s² près de la surface. La normale de la table pointe vers le haut. Pour un livre de 0,50 kg à l’arrêt sur une table horizontale, le poids vaut 0,50 × 9,81 ≈ 4,9 N. La normale vaut aussi 4,9 N si rien ne pousse autrement le livre. Les deux forces sont exprimées en newtons. Le pèse-personne réagit à la force exercée par le corps sur son plateau ; la force opposée, exercée par le plateau sur le corps, a la même intensité. Pour une masse de 60 kg, le poids reste 60 × 9,81 ≈ 589 N. Si une cabine monte mais perd 1 m/s de vitesse par seconde, son accélération pointe vers le bas : en prenant le haut positif, la force du plateau vaut 589 − 60 ≈ 529 N. En montant à vitesse constante, elle vaut de nouveau 589 N. Ce n’est pas ta masse qui a changé.'],
 ['Ne pas les confondre avec action et réaction','Le poids et la normale agissent sur le même livre ; ce ne sont donc pas une paire d’action-réaction. Le partenaire de la normale est la force que le livre exerce sur la table. Le partenaire du poids est l’attraction du livre sur la Terre. Pour obtenir l’accélération, ne somme que les flèches qui agissent sur le livre : F nette = ma.'],
 ['À essayer avant le corrigé','Une résultante nulle impose-t-elle l’immobilité ?','Non. Elle impose une accélération nulle : l’objet reste immobile s’il l’était déjà, ou garde une vitesse constante dans le référentiel inertiel choisi.']
 ],
 'gravitation-chute':[
 ['Tomber de la même façon ?','Laisse tomber une feuille et une boule de papier. La feuille plate arrive souvent plus tard : l’air la freine davantage selon la surface qu’elle présente. Cela ne veut pas forcément dire qu’elle perd de la vitesse ; elle peut en gagner moins vite. Le modèle de chute libre ne décrit pas cet effet : il isole l’action de la gravité. Il convient mieux aux objets compacts sur des hauteurs modestes si la résistance de l’air est petite.'],
 ['Pourquoi la masse s’annule','La force de pesanteur vaut mg. Une masse double subit donc une force de pesanteur double ; mais il lui faut aussi deux fois plus de force pour avoir la même accélération. En écrivant ma = mg dans le sens de la chute, on trouve a = g. À proximité du sol, on modélise g comme constant à environ 9,81 m/s².'],
 ['Calculer à partir d’un départ immobile','Lâché sans poussée, un objet descend de h = ½gt². En 1 s, il parcourt environ 4,9 m. S’il doit descendre de 19,6 m, on fait t² = 2h/g ≈ 4 s² puis t ≈ 2 s. Quatre fois la hauteur n’implique que deux fois le temps : l’objet prend de la vitesse pendant sa chute. L’exemple décrit un modèle, pas une manipulation à réaliser. Le mot « lâché » compte : pour une descente de 0,30 m à partir du repos, t = √(2 × 0,30 ÷ 9,81) ≈ 0,247 s. Si l’objet part déjà vers le bas à 1,0 m/s, pendant ces mêmes 0,247 s il ne descendrait pas seulement de 0,30 m : il faut ajouter 1,0 × 0,247 ≈ 0,247 m à la distance due à l’accélération. Il atteint donc 0,30 m plus tôt. Le raccourci h = ½gt² oublie ce déplacement initial.'],
 ['À essayer avant le corrigé','Pourquoi le modèle ne suffit-il pas pour une plume dans l’air ?','L’air exerce une force non négligeable sur la plume. Dire « a = g » suppose que la gravité est la seule force significative.']
 ],
 'frottements-equilibre':[
 ['Le frottement s’adapte avant le glissement','Tire doucement un livre posé sur une table : il peut ne pas bouger. Cela ne veut pas dire que tu n’exerces aucune force. Le frottement statique fournit une force opposée à ta traction. Tant que le livre ne glisse pas, il s’ajuste à l’effort exigé par l’équilibre, jusqu’à une limite.'],
 ['Comparer l’effort à un seuil','Supposons que la table presse normalement le livre avec 10 N et que le coefficient de frottement statique μₛ vaille 0,30. Le seuil du modèle vaut μₛN = 3 N. Une traction horizontale de 2 N peut être compensée par 2 N, pas 3. À 4 N, il faudrait 4 N de frottement pour garder l’équilibre, ce que ce modèle ne permet plus.'],
 ['Ne pas réutiliser le mauvais coefficient','Une fois le livre en mouvement, le frottement de glissement s’oppose au mouvement relatif des surfaces. On utilise en général un autre coefficient, μₖ, pour l’estimer. L’état de surface, l’orientation et la force normale comptent. Sur un plan incliné, la normale ne vaut pas simplement le poids : elle équilibre sa composante perpendiculaire au plan dans le modèle sans autre action. Exemple sur une table horizontale : une main ajoute 5 N vers le bas en plus d’un poids de 10 N. La normale passe à 15 N. Avec μₛ = 0,30, le maximum passe de 3 à 4,5 N, mais le frottement réellement exercé reste de 2 N si la traction reste de 2 N et que le livre est immobile. Appuyer change ce que le contact peut supporter, pas ce qu’il doit opposer à chaque instant.'],
 ['À essayer avant le corrigé','Quand aucune force horizontale ne tend à faire glisser le livre immobile, que vaut le frottement statique ?','Zéro dans ce scénario. Trois newtons est seulement le maximum disponible, pas une valeur permanente.']
 ],
 energie:[
 ['Une force ne transfère pas toujours de l’énergie','Pousser une porte la fait tourner, tandis que pousser contre un mur qui ne bouge pas ne transfère pas de travail mécanique au mur dans le modèle simple. La force seule ne suffit pas : il faut un déplacement du point d’application dans une direction ayant une composante le long de la force.'],
 ['Projeter avant de multiplier','Pour une force constante F et un déplacement de longueur d, le travail vaut W = Fd cos θ. L’angle θ est mesuré entre les deux flèches. Si tu tires avec 10 N pendant un déplacement de 2 m et que l’angle est de 60°, la composante utile au déplacement vaut 10 × 0,5 = 5 N. Le travail vaut 5 N × 2 m = 10 J. Une force strictement perpendiculaire fournit un travail nul sur ce déplacement.'],
 ['Relier au mouvement','L’énergie cinétique de translation d’un objet de masse m et de vitesse de norme v vaut Ec = ½mv². Le travail total des forces fait varier Ec dans le modèle ponctuel. Le travail de ta force peut être positif, mais si le frottement fournit un travail négatif tout aussi grand, Ec ne change pas. Le signe parle du transfert d’énergie, pas de la simple présence d’une force. Sur un déplacement de 2 m, une résistance de 3 N dans le sens opposé fournit −6 J. Si la traction fournit les +10 J calculés plus haut et que les autres forces ne travaillent pas, le travail total vaut 10 − 6 = +4 J : l’énergie cinétique augmente de 4 J malgré le travail négatif de la résistance.'],
 ['À essayer avant le corrigé','Si la vitesse double à masse fixe, de combien Ec est-elle multipliée ?','Par quatre, parce que la vitesse apparaît au carré, pas au premier degré.']
 ],
 'conservation-energie':[
 ['Où passe l’énergie quand le chariot chauffe la piste ?','Un chariot descend une pente : il perd de l’altitude et peut gagner de la vitesse. S’il frotte, il arrive moins vite que dans un modèle sans pertes. Ce n’est pas une disparition de l’énergie. Selon le système choisi, l’énergie mécanique est en partie transformée en énergie interne ou transférée vers l’extérieur.'],
 ['Choisir ce que l’on compte','Si le système inclut le chariot et la Terre, la position en hauteur représente une énergie potentielle gravitationnelle. Près du sol, une descente de h libère mgh. Pour 2 kg et 0,50 m, 2 × 9,81 × 0,50 ≈ 9,8 J. Si le chariot parti de l’arrêt n’a gagné que 7,0 J d’énergie cinétique, il reste environ 2,8 J à expliquer.'],
 ['Quand peut-on dire que l’énergie se conserve ?','L’énergie mécanique Ec + Ep ne reste constante qu’en l’absence de certains transferts ou dissipations. En élargissant le bilan au chariot, à la Terre et à la piste, une partie de l’écart correspond au réchauffement ; un bruit éventuel peut emporter un peu d’énergie hors du système. La conservation s’applique au bilan total correctement délimité. Un écart peut aussi venir d’une mesure incertaine. Dans le cas précédent, 9,81 J de potentiel disparaissent du compte mécanique et 7,0 J passent en énergie cinétique : il en reste environ 2,8 J. Si ton système comprend la piste et si l’on néglige les transferts vers l’extérieur et les autres formes, ces 2,8 J s’ajoutent à l’énergie interne du système. Si du son s’échappe, on ne peut plus attribuer tout le reste à l’échauffement sans une mesure supplémentaire.'],
 ['À essayer avant le corrigé','Si on trouve moins d’énergie mécanique à l’arrivée, le principe de conservation est-il réfuté ?','Non. Il faut chercher les transferts non inclus ou les écarts de mesure. Le principe ne dit pas que chaque forme d’énergie reste constante.']
 ],
 'quantite-mouvement':[
 ['Deux chariots qui restent accrochés','Deux chariots sont sur une piste horizontale. Le premier avance, le second est à l’arrêt. Quand ils se collent, ils repartent ensemble plus lentement que le premier. Pendant le choc, ils se poussent mutuellement ; ces forces internes ne changent pas la somme de leurs quantités de mouvement si l’impulsion extérieure est négligeable.'],
 ['Ce que l’on conserve et dans quel sens','La quantité de mouvement d’un objet vaut p = mv, avec le signe de v sur l’axe. Pour 2 kg à +3 m/s, p = +6 kg·m/s. Si l’autre masse vaut 1 kg et est au repos, le total initial reste +6. Après collage, la masse totale vaut 3 kg et le total vaut 3v. On déduit v = +2 m/s. Si l’autre chariot arrive en sens inverse, sa contribution est négative.'],
 ['Comparer à l’énergie cinétique','Dans cet exemple, l’énergie cinétique vaut ½ × 2 × 3² = 9 J avant le choc et ½ × 3 × 2² = 6 J après. La différence de 3 J ne contredit pas la conservation de la quantité de mouvement. Une collision avec collage transforme de l’énergie de mouvement en déformation, chaleur ou son. Pour comprendre « impulsion extérieure », pense à la variation totale de la quantité de mouvement. Si aucun autre objet n’intervient pendant le choc, les deux efforts entre chariots se compensent dans le bilan du duo. Si une butée extérieure exerce sur le duo une force constante de −4 N pendant 0,50 s, son impulsion est −4 × 0,50 = −2 N·s. Un total initial de +6 kg·m/s deviendrait +4 kg·m/s : 1 N·s équivaut à 1 kg·m/s. C’est la frontière du système qui décide ce qu’on peut conserver.'],
 ['À essayer avant le corrigé','Deux chariots identiques s’opposent à vitesses de même norme et se collent. Quel mouvement final ?','Au repos, si l’impulsion extérieure est négligeable : leurs quantités de mouvement sont égales et opposées.']
 ],
 'etats-matiere':[
 ['Le même matériau, trois comportements','Un glaçon garde sa forme ; l’eau liquide épouse le fond de son verre ; la vapeur d’eau se disperse dans l’air. Les molécules d’eau sont les mêmes. Ce qui change, c’est leur arrangement, leur mouvement et la façon dont leurs interactions contraignent leur voisinage. La matière ne devient pas un autre élément chimique au changement d’état.'],
 ['Comprendre la différence de volume','Dans le solide, les molécules vibrent autour de positions liées à une structure. Dans le liquide, elles restent proches mais changent de voisines. Dans le gaz, elles sont beaucoup plus espacées et occupent le volume accessible. Pousser un piston réduit donc surtout les espaces entre molécules du gaz ; les molécules ne rétrécissent pas.'],
 ['Calculer une conséquence du modèle','Pour un gaz idéal, PV = nRT. P est la pression, V le volume, n la quantité de matière, R une constante et T la température absolue. Dans un récipient fermé, à température maintenue constante, nRT ne change pas : réduire le volume de 2 L à 1 L double la pression. En comprimant rapidement un gaz réel, la température peut aussi monter, ce qui empêche ce calcul simple. Dans un autre modèle, ferme un récipient rigide : ni le nombre de particules ni le volume ne changent. Si la température passe de 300 à 330 K, la pression absolue est multipliée par 330 ÷ 300 = 1,10. Elle passe de 100 à 110 kPa. Il faut donc savoir ce qui est maintenu fixe avant d’utiliser un rapport ; dire simplement « on chauffe le gaz » ne suffit pas à prévoir sa pression.'],
 ['À essayer avant le corrigé','Un gaz occupe le double du volume à température constante, sans fuite. Que devient sa pression idéale ?','Elle est divisée par deux : le produit PV reste constant dans les conditions données.']
 ],
 'pression-fluides':[
 ['Pourquoi les oreilles réagissent sous l’eau','Quand on descend dans l’eau, il y a davantage d’eau au-dessus de nous. Son poids se traduit par une pression plus grande. Dans un liquide immobile, la pression indique la force exercée par unité de surface. À un point donné, cette pression ne dépend pas de l’orientation de la surface. La force exercée est perpendiculaire à cette surface : l’eau pousse donc aussi sur une paroi verticale.'],
 ['Du poids d’une colonne à la pression','Considère une colonne d’eau de hauteur h et de section A. Sa masse vaut ρAh, son poids vaut ρAhg. En divisant le poids par A, tu obtiens la surpression ρgh. La section s’élimine : à une même profondeur dans un liquide au repos, la forme du récipient ne fixe pas cette pression.'],
 ['Appliquer et choisir la référence','À 2 m sous la surface, avec ρ ≈ 1000 kg/m³ et g ≈ 9,81 m/s², ρgh ≈ 19 620 Pa, soit 19,6 kPa. C’est la pression en plus de celle de l’air en surface. Si la pression atmosphérique vaut 101 kPa, la pression absolue vaut environ 121 kPa. Un manomètre étalonné sur l’air environnant indiquera plutôt la surpression. À profondeur égale, deux surfaces ne reçoivent pas forcément la même force. Si la pression est plus élevée de 2 kPa d’un côté que de l’autre, cela fait 2 000 newtons par mètre carré. Sur une petite fenêtre plane de 0,003 m², la force nette vaut 2 000 × 0,003 = 6 N ; sur 0,006 m², elle vaut 12 N. La pression est une grandeur scalaire ; la force est perpendiculaire à la surface dans ce modèle de liquide au repos.'],
 ['À essayer avant le corrigé','Pourquoi un capteur absolu n’indique-t-il pas zéro quand on le sort de l’eau ?','Il mesure encore la pression de l’atmosphère. Seule la différence avec l’air de surface est devenue nulle.']
 ],
 'agitation-thermique':[
 ['Température et énergie totale ne sont pas la même chose','Une grande casserole d’eau tiède peut fournir plus d’énergie en refroidissant qu’une petite gorgée d’eau plus chaude. Le thermomètre renseigne sur l’état thermique, pas sur la quantité totale d’énergie stockée. Pour un gaz idéal, la température se relie à une moyenne microscopique par particule.'],
 ['Une moyenne ne prescrit pas la vitesse de chacun','Les molécules se déplacent à des vitesses différentes. Dans un gaz idéal, leur énergie cinétique moyenne de translation vaut 3kBT/2, où kB est la constante de Boltzmann et T s’exprime en kelvins. Le facteur 3 vient des trois directions de déplacement. Cette relation ne dit pas que toutes les particules ont la même énergie.'],
 ['Pourquoi 40 °C ne fait pas le double de 20 °C','Convertis avant de prendre un rapport : 20 °C correspondent à 293,15 K et 40 °C à 313,15 K. Le rapport des énergies moyennes de translation vaut donc 313,15/293,15 ≈ 1,068 : environ 7 % de plus, pas 100 %. Une différence de 20 °C vaut une différence de 20 K, mais les deux échelles n’ont pas le même zéro. Pourquoi parler de moyenne des carrés ? Pour deux vitesses de 100 et 300 m/s, la moyenne vaut 200 m/s. Mais pour l’énergie, moyenne d’abord 100² et 300² : tu obtiens 50 000 m²/s², pas 200² = 40 000 m²/s². La vitesse qui donnerait cette énergie moyenne pour des particules de même masse est √50 000 ≈ 224 m/s. C’est la vitesse quadratique moyenne, pas la vitesse de tous les atomes.'],
 ['À essayer avant le corrigé','Si on double le nombre de particules sans changer T, leur énergie moyenne de translation double-t-elle ?','Non. La moyenne par particule reste la même, tandis que la somme des énergies de translation double.']
 ],
 'chaleur-changements':[
 ['Pourquoi l’eau et la glace coexistent à presque la même température','Lorsque tu apportes de l’énergie à de la glace proche de 0 °C sous pression atmosphérique, elle peut fondre sans que sa température augmente sensiblement tant que les deux phases coexistent à l’équilibre. L’énergie sert alors à changer la structure de la matière. Une température stable ne signifie donc pas qu’aucune énergie n’entre.'],
 ['Deux calculs pour deux questions','Pour chauffer de l’eau liquide sans changement d’état, on emploie Q = mcΔT : l’énergie transférée dépend de la masse, de la capacité thermique massique et de la hausse de température. Pour fondre une masse m de glace déjà à sa température de fusion, on utilise Q = mL, où L est l’énergie nécessaire par kilogramme à la fusion.'],
 ['Comparer les ordres de grandeur','Pour 0,10 kg de glace à 0 °C, avec L ≈ 334 kJ/kg, il faut environ 33,4 kJ pour fondre la glace. Réchauffer ensuite les 0,10 kg d’eau de 0 à 10 °C demande 0,10 × 4,18 × 10 ≈ 4,18 kJ. Le bilan idéal est d’environ 37,6 kJ. Si le récipient se réchauffe ou si de la chaleur s’échappe, l’énergie fournie sera différente. Avec seulement 16,7 kJ réellement reçus par cette glace à 0 °C, sans pertes, tu ne chauffes pas l’eau liquide à 5 °C : tu fais fondre 16,7 ÷ 334 = 0,050 kg, soit 50 g. Le reste est encore gelé et le mélange est à 0 °C à l’équilibre. Regarder la quantité liquide permet de distinguer ce cas d’un plateau de température sans fusion.'],
 ['À essayer avant le corrigé','Pourquoi ne pas appliquer mcΔT à toute l’opération ?','Pendant la fusion ΔT est presque nul mais il faut fournir de l’énergie : mL représente ce transfert distinct.']
 ],
 'thermodynamique-premier':[
 ['Un gaz s’échauffe aussi sans flamme','Quand on comprime rapidement un gaz, on lui fournit de l’énergie en poussant le piston. Même si la chaleur n’a pas le temps de traverser les parois, l’énergie interne du gaz peut donc augmenter. Il existe deux façons de transférer de l’énergie dans ce problème : le chauffage et le travail mécanique.'],
 ['Fixer les signes avant les nombres','Ici on choisit le gaz comme système et on compte positivement ce qu’il reçoit : ΔU = Q + Wreçu. Q est le transfert thermique ; Wreçu est le travail reçu, positif en compression et négatif si le gaz fournit du travail à l’extérieur. Certains livres écrivent ΔU = Q − Wfourni : la physique est la même, mais le nom du terme et son signe changent.'],
 ['Faire le bilan sur un exemple','Un gaz reçoit 120 J de chaleur et se détend en fournissant 35 J au piston. Dans notre convention, Q = +120 J et Wreçu = −35 J. Donc ΔU = 85 J. Les 35 J ne disparaissent pas : ils ont quitté le gaz sous forme de travail. Cette équation ne prédit pas seule la température finale : il faut aussi un modèle de la substance et de son état. Dans la convention « travail fourni par le gaz », ce même exemple s’écrit Q = +120 J, Wfourni = +35 J et ΔU = 120 − 35 = +85 J. Pour un gaz fermé dans un récipient rigide, sans aucun autre travail, recevoir 85 J de chaleur donnerait le même ΔU. Un même bilan d’énergie ne raconte donc pas le même processus.'],
 ['À essayer avant le corrigé','Une compression isolée fournit 50 J au gaz. Que vaut ΔU ?','+50 J si aucun autre transfert n’intervient : Q = 0 et le gaz reçoit le travail.']
 ],
 'entropie-second':[
 ['Pourquoi la chaleur va spontanément du chaud au froid','Un bol chaud dans une pièce se refroidit. L’inverse, un bol qui se réchaufferait en refroidissant spontanément la pièce, pourrait pourtant respecter la seule conservation de l’énergie. Il faut une autre règle pour expliquer le sens observé : dans un ensemble isolé, l’entropie totale ne diminue pas.'],
 ['Comparer deux échanges en gardant les signes','Pour un grand réservoir à température absolue constante T, une quantité de chaleur reçue Q change son entropie de Q/T. Un réservoir chaud à 400 K perd 120 J : sa variation est −120/400 = −0,30 J/K. Un réservoir froid à 300 K les reçoit : +120/300 = +0,40 J/K. La même énergie produit une variation d’entropie de plus grande amplitude du côté froid.'],
 ['Interpréter le total, pas une ligne isolée','L’entropie du chaud diminue, mais la somme vaut +0,10 J/K. Le transfert inverse donnerait −0,10 J/K pour ce modèle isolé et ne se produirait pas spontanément. Un réfrigérateur peut bien extraire de l’énergie du froid. Il faut alors inclure le travail fourni et l’énergie rejetée dans la pièce ; la situation n’est pas l’inverse spontané des deux seuls réservoirs. Supposons qu’un réfrigérateur retire 120 J au réservoir à 300 K et reçoive 60 J de travail. S’il revient à son état initial, il rejette 180 J au réservoir à 400 K. Les changements d’entropie des réservoirs valent −120/300 = −0,40 J/K et +180/400 = +0,45 J/K. Leur somme vaut +0,05 J/K : elle est compatible avec le second principe. Le réfrigérateur revient au même état, donc son entropie ne change pas sur le cycle.'],
 ['À essayer avant le corrigé','Pourquoi diviser par des kelvins plutôt que par des degrés Celsius ?','L’expression Q/T utilise la température absolue. Ses rapports, et donc le signe du bilan dans l’exemple, doivent s’interpréter sur cette échelle.']
 ],
 'oscillations-pendules':[
 ['Ce qui fait revenir l’oscillateur','Écarte en pensée un pendule de la verticale : la pesanteur tend à le ramener vers cette position. Quand il y arrive, sa vitesse lui fait dépasser l’équilibre, puis il repart dans l’autre sens. Une oscillation se produit parce qu’une action de rappel ramène l’objet, tandis que son inertie l’empêche de s’arrêter à chaque passage.'],
 ['Distinguer amplitude, période et fréquence','L’amplitude est l’écart maximal à la position d’équilibre. La période T est la durée d’un cycle complet, du départ jusqu’au retour à la même position avec le même sens. La fréquence f = 1/T est le nombre de cycles par seconde. Atteindre l’autre extrémité depuis la première ne prend qu’une demi-période.'],
 ['Prédire ce que change la longueur','Pour un petit angle de départ et de faibles pertes, T = 2π√(L/g). Si L = 1 m et g ≈ 9,81 m/s², √(L/g) ≈ 0,319 s et T ≈ 2,0 s ; f ≈ 0,50 Hz. Avec L = 0,25 m, T est divisée par deux. De grandes amplitudes changent la période, et des frottements font diminuer l’amplitude ; aucune de ces propriétés n’est décrite par cette formule idéale. Dans ce modèle, deux pendules de même longueur, mais de masses différentes, lâchés sans élan d’un même petit angle, ont la même période. À longueur de 1 m, si tu pars de l’extrémité gauche, tu atteins la droite en environ 1,0 s et reviens à gauche en environ 2,0 s. Compter gauche puis droite comme deux cycles doublerait à tort la fréquence.'],
 ['À essayer avant le corrigé','Une oscillation complète prend 4 s. À quelle fréquence oscille le pendule ?','0,25 Hz : il fait un quart de cycle en une seconde, ou un cycle en quatre secondes.']
 ],
 ondes:[
 ['La vague voyage sans emporter tout le milieu','Imagine une longue corde qu’on secoue à une extrémité. Une bosse se déplace vers l’autre bout. Chaque point de la corde monte puis redescend ; ce n’est pas le même morceau de corde qui parcourt toute la distance. Une onde transporte une perturbation, et peut transporter de l’énergie, sans transport global de matière dans ce modèle.'],
 ['Deux manières de regarder la même onde','En filmant un point fixe, tu mesures la période T, le temps entre deux passages équivalents, par exemple deux crêtes. En figeant toute la corde, tu mesures la longueur d’onde λ, la distance entre deux crêtes voisines. Un motif avance d’une longueur d’onde en une période. Sa célérité vaut donc v = λ/T = λf, où f = 1/T.'],
 ['Suivre les unités dans le calcul','Pour une fréquence de 5 Hz et deux crêtes espacées de 0,40 m, la célérité vaut 0,40 m × 5/s = 2,0 m/s. Ce n’est pas la vitesse verticale d’un point de la corde. Si la célérité reste la même dans un milieu et que la fréquence double, les crêtes se rapprochent d’un facteur deux. Dans un milieu dispersif, il faut vérifier l’hypothèse de vitesse inchangée. Pour mesurer cette célérité autrement, suis une même crête : si elle a avancé de 0,50 m en 0,25 s sans changer de forme, cela donne 2,0 m/s. Le point de corde marqué au départ n’a pas avancé de 0,50 m. Avec une photo seule, on peut mesurer l’espacement des crêtes, mais il manque soit leur fréquence, soit une deuxième image horodatée pour en déduire une célérité.'],
 ['À essayer avant le corrigé','À 2 m/s, quelle longueur d’onde correspond à 10 Hz ?','λ = v/f = 2/10 = 0,20 m. À célérité fixe, doubler la fréquence divise la longueur d’onde par deux.']
 ],
 'son-acoustique':[
 ['Pourquoi un écho revient plus tard','Quand une impulsion sonore est émise devant un mur, l’air transmet une variation de pression. Le signal atteint le mur, se réfléchit puis revient à l’oreille. Le délai mesuré est donc celui d’un trajet aller-retour, alors que la distance qui t’intéresse est le chemin dans un seul sens.'],
 ['Décomposer le temps de trajet','Si la source et le récepteur sont proches l’un de l’autre et que le mur est à distance d, le son parcourt environ 2d. Dans le modèle où sa célérité v reste constante, 2d = vΔt. Par conséquent d = vΔt/2. Le facteur deux vient du trajet, pas des unités ni d’un réglage du son.'],
 ['Un exemple avec des millisecondes','Pour un écho reçu 100 ms après l’émission, 100 ms = 0,100 s. Dans l’air à température ordinaire, prends v ≈ 343 m/s. Le trajet complet vaut 34,3 m, donc le mur se trouve à environ 17 m. Plusieurs murs ou une source éloignée du récepteur changeraient la géométrie ; la température de l’air change légèrement la célérité. Si la source est à 4 m du mur et le capteur à 3 m, tous deux sur la même droite perpendiculaire au mur, le chemin réfléchi fait 4 + 3 = 7 m, soit environ 20,4 ms à 343 m/s. Diviser 7 m par deux donne 3,5 m : ce n’est la distance ni de la source ni du capteur au mur. Diviser par deux donne la distance au mur si les deux branches sont égales et perpendiculaires à la paroi, comme dans le modèle de départ.'],
 ['À essayer avant le corrigé','Un écho identique revient en 200 ms. Le mur serait à quelle distance ?','Environ 34 m, dans les mêmes conditions. Doubler le délai double la distance estimée.']
 ],
 'interference-diffraction':[
 ['Pourquoi une zone peut être sombre alors que deux faisceaux l’éclairent','Imagine deux petites ouvertures éclairées par la même lumière. Chaque ouverture diffracte la lumière : elle la répartit dans plusieurs directions. Aux endroits où les deux contributions se rencontrent, les champs se superposent. Si une contribution est en avance d’un demi-cycle sur l’autre, elles peuvent se compenser, à condition d’avoir des amplitudes proches.'],
 ['Comparer deux chemins','La différence de trajet δ fait arriver les oscillations avec un décalage. Quand δ = λ, l’une a un cycle entier de retard : leurs phases coïncident et le signal est renforcé. Quand δ = λ/2, elles sont en opposition. Avec deux fentes séparées de a et un écran éloigné de D, l’intervalle entre deux franges brillantes près du centre est environ i = λD/a. Cette approximation suppose de petits angles.'],
 ['Calculer une distance visible','Prends une lumière de λ = 500 nm, une distance écran de 2 m et des fentes espacées de 0,50 mm. Convertis : 500 nm = 5 × 10⁻⁷ m et 0,50 mm = 5 × 10⁻⁴ m. Alors i ≈ (5 × 10⁻⁷ × 2)/(5 × 10⁻⁴) = 2 × 10⁻³ m, soit 2 mm. Le motif d’interférence est modulé par la diffraction de chaque fente. Ajoute une largeur b = 0,10 mm pour chaque fente. Le premier minimum de leur enveloppe se situe à environ λD/b, soit 10 mm de part et d’autre du centre. Le modèle d’interférence seul y placerait sa cinquième frange claire (5 × 2 mm). L’enveloppe y annule la lumière : cette frange manque. Cela distingue l’écart des franges, lié aux centres des fentes, de la taille de l’enveloppe, liée à leur largeur.'],
 ['À essayer avant le corrigé','Que devient l’interfrange si on double l’écartement entre les fentes ?','Il est divisé par deux, toutes choses égales. Ne confonds pas l’écartement des fentes et la largeur d’une seule fente.']
 ],
 'reflexion-refraction':[
 ['Regarder la paille à travers la surface','Une paille plongée dans un verre semble se casser à la surface. La paille ne change pas de forme : les rayons qui viennent de la partie immergée changent de direction en passant de l’eau à l’air. Tes yeux interprètent leur arrivée comme s’ils avaient suivi une droite depuis un autre emplacement.'],
 ['D’où mesurer les angles ?','Trace d’abord la normale, la droite perpendiculaire à la surface. Pour la réflexion, l’angle du rayon renvoyé est égal à l’angle incident. Pour la réfraction, dans le modèle des milieux transparents, n₁ sin i = n₂ sin r. Les indices n décrivent le rapport entre la célérité de la lumière dans le vide et sa célérité dans le matériau. Ne mesure ni i ni r depuis la surface elle-même.'],
 ['Calculer le sens avant la valeur','De l’air (n₁ ≈ 1) vers l’eau (n₂ ≈ 1,33), avec i = 30°, sin r vaut 0,5/1,33 ≈ 0,376. Cela donne r ≈ 22°. Le rayon transmis se rapproche bien de la normale. En sens inverse, de l’eau vers l’air, il peut au contraire s’en éloigner, voire subir une réflexion totale au-delà de l’angle critique. Par exemple, du verre d’indice 1,50 vers l’air d’indice 1,00, l’angle limite vérifie sin i = 1,00 ÷ 1,50 lorsque le rayon transmis serait tangent à la surface (r = 90°). Cela donne environ 41,8°. À 45° d’incidence, au-delà de cette limite, aucun rayon transmis ne se propage dans l’air. Dans l’autre sens, air vers verre, cette condition de réflexion totale n’existe pas.'],
 ['À essayer avant le corrigé','À incidence normale, i = 0. Le rayon transmis change-t-il de direction ?','Non : r = 0. Sa célérité et sa longueur d’onde peuvent néanmoins changer ; la fréquence reste la même à l’interface immobile.']
 ],
 'lentilles-images':[
 ['Quand une image peut se former sur un écran','Imagine une bougie devant une lentille convergente et un écran de l’autre côté. Pour obtenir une image nette, les rayons partis d’un même point de l’objet doivent se recroiser à un même endroit. En décalant l’écran, on intercepte les rayons avant ou après leur croisement : chaque point devient une petite tache. C’est le principe de la mise au point.'],
 ['Prendre une convention qui dit ce que l’on calcule','Dans le cas simple d’un objet réel et d’une image réelle, on prend des distances positives : dₒ pour objet-lentille, dᵢ pour lentille-image, f pour la distance focale de la lentille convergente. La relation de lentille mince est 1/f = 1/dₒ + 1/dᵢ. Elle s’applique dans l’approximation des rayons proches de l’axe, en négligeant l’épaisseur.'],
 ['Trouver la position puis la taille','Avec f = 10 cm et dₒ = 30 cm, 1/dᵢ = 1/10 − 1/30 = 1/15 en cm⁻¹. L’écran doit donc être placé à 15 cm de la lentille. Le grandissement vaut −dᵢ/dₒ = −0,5 : l’image est renversée et mesure la moitié de la hauteur de l’objet. Si l’objet est à l’intérieur de la distance focale, la convention signée donne une image virtuelle, qu’un écran ne recueille pas directement. Dans cette convention, dₒ > 0 pour l’objet réel à gauche, dᵢ > 0 pour une image formée par les rayons à droite ; dᵢ < 0 place l’image virtuelle à gauche. À 5 cm devant la lentille de focale +10 cm, dᵢ = −10 cm et le grandissement vaut +2 : le signe de dᵢ donne le côté, le signe du grandissement indique une image droite. Si l’objet est exactement au foyer (dₒ = f), les rayons d’un même point sortent parallèles : il n’y a pas d’image à distance finie de la lentille.'],
 ['À essayer avant le corrigé','Si dₒ = 2f, que valent dᵢ et le grandissement ?','1/dᵢ = 1/f − 1/(2f) = 1/(2f). Donc dᵢ = 2f et le grandissement vaut −1 : même taille, image renversée.']
 ],
 'charges-coulomb':[
 ['Deux questions différentes : combien et dans quel sens ?','Deux particules chargées immobiles peuvent s’attirer ou se repousser même sans se toucher. Commence par repérer les signes : deux charges de même signe se repoussent, deux signes différents s’attirent. La force est le long de la droite qui les relie. Le signe ne suffit pas à dire son intensité.'],
 ['Pourquoi la distance pèse au carré','Dans le vide, le module de la force vaut F = k|q₁q₂|/r². Les charges sont en coulombs et r est la distance en mètres. Doubler r multiplie la surface d’une sphère de rayon r par quatre : c’est une façon de visualiser la décroissance en 1/r² d’une interaction qui s’étend dans l’espace autour d’une charge ponctuelle.'],
 ['Faire le calcul sans perdre le sens','Deux charges +1 µC et −2 µC sont séparées de 0,30 m. Convertis les microcoulombs en 10⁻⁶ C. Avec k ≈ 9 × 10⁹ dans les unités SI, F ≈ 9 × 10⁹ × 2 × 10⁻¹² / 0,09 = 0,20 N. La valeur est positive parce que c’est une intensité ; les forces pointent l’une vers l’autre, avec la même intensité sur les deux charges. Si les corps de cet exemple ont des masses de 0,010 kg et 0,020 kg et sont libres de bouger, les accélérations initiales dues à la seule force de 0,20 N valent respectivement 20 et 10 m/s², vers l’autre corps. Les deux forces sont égales en intensité ; les accélérations ne le sont pas. On dit « initiales » parce que la distance, et donc la force, changera ensuite.'],
 ['À essayer avant le corrigé','Si on double seulement la distance, que devient cette force ?','Elle passe de 0,20 à 0,050 N, reste attractive et conserve sa direction le long de l’axe des charges.']
 ],
 'champ-potentiel':[
 ['Comment décrire un lieu avant d’y mettre une charge','Le champ électrique associe une flèche à chaque point : c’est la force que sentirait une petite charge positive, divisée par sa charge. Le potentiel, lui, donne une valeur scalaire : c’est une énergie potentielle par unité de charge, à une référence près. Une carte de niveau et la direction de la pente décrivent aussi deux aspects différents d’une même situation.'],
 ['Ce que change le signe de la charge','La force est qE. Une charge négative subit donc une force opposée au champ. Pour un déplacement entre deux points, ΔU = qΔV, où ΔV est le potentiel d’arrivée moins le potentiel de départ. Le potentiel dépend de la région ; la variation d’énergie dépend en plus de la charge qui se déplace.'],
 ['Contrôler le signe sur un exemple','Une charge +2 µC se déplace de 3 V vers 8 V. ΔV = +5 V et ΔU = 2 × 10⁻⁶ × 5 = +10 µJ. Pour −2 µC sur le même trajet, l’énergie potentielle diminue de 10 µJ. On peut obtenir des résultats opposés au même endroit sans changer le champ. En électrostatique, le travail de la force électrique vaut −ΔU. Un champ peut exercer une force même si ΔV = 0 entre deux points. Imagine un champ uniforme vers la droite. Une charge que tu déplaces verticalement traverse deux points au même potentiel. La force électrique est horizontale, donc elle ne fournit aucun travail sur ce trajet vertical, sans pour autant être nulle.'],
 ['À essayer avant le corrigé','Deux points ont le même potentiel. Le champ est-il forcément nul le long de tout le trajet ?','Non. Il peut être non nul et perpendiculaire au déplacement sur une équipotentielle. Ce qui est nul ici est le travail électrique total entre les deux points.']
 ],
 'courant-resistance':[
 ['Ce qu’une lampe ne « consomme » pas','Dans un circuit continu fermé, une lampe reçoit de l’énergie, mais elle ne fait pas disparaître les charges qui la traversent. Sans accumulation de charge, le débit est le même au début et à la fin d’une branche. La tension, le courant et la résistance ne désignent pas la même chose.'],
 ['Donner une unité à chaque idée','Le courant I est une quantité de charge par seconde : un ampère vaut un coulomb par seconde. La tension U entre deux points se mesure en volts : un volt vaut un joule par coulomb. Pour une résistance ohmique R, U = RI. Elle relie l’énergie transférée par charge au débit de charge, sous l’hypothèse que R est constante dans les conditions considérées.'],
 ['Tester ce que prédit la relation','Dans un circuit virtuel, une résistance de 600 Ω est soumise à une tension de 6 V. I = U/R = 6/600 = 0,010 A, soit 10 mA. Si le courant reste constant pendant 20 s, 0,20 C traversent une section du fil. Doubler R à tension constante divise I par deux. Un composant qui chauffe peut ne plus suivre une loi proportionnelle à R constante. Dans le cas à 6 V et 10 mA, la puissance reçue vaut U × I = 6 × 0,010 = 0,060 W ; en 20 s, la résistance reçoit 0,060 × 20 = 1,2 J si la tension et le courant sont constants. On retrouve 1,2 J avec 6 joules par coulomb × 0,20 coulomb. La résistance reçoit de l’énergie, mais le même courant entre et sort en régime stable.'],
 ['À essayer avant le corrigé','Si on remplace 600 Ω par 300 Ω à 6 V, le courant devient-il 5 ou 20 mA ?','20 mA. Diviser le dénominateur par deux double le débit de charge.']
 ],
 'kirchhoff-circuits':[
 ['Suivre les charges et l’énergie, pas un trajet au hasard','Imagine deux lampes en parallèle. Au point de séparation, une partie du courant part dans une branche, le reste dans l’autre. En régime continu stable, aucune charge ne s’amasse au nœud : le courant entrant égale la somme des courants sortants. Pour les tensions, on raisonne cette fois le long d’une boucle fermée.'],
 ['Pourquoi une maille fait un bilan nul','Si l’on revient au même point, le potentiel final est le potentiel initial. Dans un circuit continu où l’induction est négligeable, les variations de tension rencontrées le long d’une maille s’additionnent donc à zéro, avec leurs signes. Une source idéale peut produire une hausse de potentiel, suivie de chutes dans les résistances. Note le sens de parcours avant d’écrire les signes.'],
 ['Exemple avec deux calculs','Deux résistances de 300 et 600 Ω sont branchées en parallèle sur une source idéale de 6 V. Elles relient les mêmes deux nœuds : chacune reçoit 6 V, et non 3 V. Les courants valent 6/300 = 20 mA et 6/600 = 10 mA. La source fournit 30 mA. En série, au contraire, le courant serait le même dans les deux résistances et la tension se partagerait. Si la branche de 600 Ω est ouverte, elle ne conduit plus. La branche de 300 Ω reste entre les mêmes nœuds à 6 V : elle garde 20 mA. Le courant de la source descend de 30 à 20 mA. Avec une source réelle dont la tension varie sous charge, on doit vérifier la tension aux bornes avant de prévoir un courant inchangé.'],
 ['À essayer avant le corrigé','Au nœud, 50 mA arrivent et 30 mA partent dans une branche. Combien partent dans l’autre dans ce modèle ?','20 mA, car la somme des débits sortants doit égaler le débit entrant.']
 ],
 'champs-magnetiques':[
 ['Le champ magnétique peut dévier sans accélérer en ligne droite','Une charge qui entre en mouvement dans un champ magnétique peut tourner alors que sa vitesse garde la même norme. Cela paraît étrange si l’on assimile force et gain de vitesse. Ici la force est perpendiculaire au mouvement instantané : elle change sa direction au lieu de pousser dans le prolongement de la trajectoire.'],
 ['Comprendre le rôle de l’orientation','La norme de la force magnétique est |q|vB sin θ, où B se mesure en teslas, v en m/s et θ est l’angle entre le mouvement et le champ. Quand les deux sont alignés, sin θ = 0, donc pas de déviation magnétique. La force est maximale quand ils sont perpendiculaires. Le signe de q inverse la direction de la force, pas son intensité.'],
 ['Calculer et contrôler','Dans un exemple de simulation, |q| = 2 µC, v = 3 m/s et B = 0,50 T. Si le mouvement est perpendiculaire au champ, F = 2 × 10⁻⁶ × 3 × 0,50 = 3 × 10⁻⁶ N. À 30°, sin 30° = 0,5 : F vaut 1,5 × 10⁻⁶ N. Une force strictement perpendiculaire à la vitesse ne fournit pas de travail instantané ; un champ électrique présent changerait éventuellement la norme de la vitesse. Pour trouver le sens initial, prends l’est comme axe x, le nord comme axe y et le haut comme axe z. Avec la main droite, oriente l’index dans le sens de la vitesse (est) et le majeur dans le sens du champ (nord) : le pouce indique le haut pour q positive. Pour q négative, la force part vers le bas. À vitesse et champ identiques, changer le signe de la charge ne change pas la norme de la force.'],
 ['À essayer avant le corrigé','Si la charge est au repos, suffit-il que B soit grand pour qu’elle subisse cette force ?','Non. Cette force dépend aussi de la vitesse : v = 0 donne une force magnétique nulle.']
 ],
 'induction-ondes-em':[
 ['Pourquoi l’aiguille ne bouge que quand la situation change','Approcher un aimant d’une bobine peut créer une tension mesurable ; laisser l’aimant sans mouvement ne maintient pas la même tension. Ce qui compte dans ce montage est le flux magnétique et surtout sa variation avec le temps. On peut changer le flux en modifiant le champ, l’aire de la boucle ou son orientation.'],
 ['Le flux compte la part du champ qui traverse la boucle','Pour une surface plane A dans un champ uniforme B, Φ = BA cos θ, où θ se mesure avec la normale à la surface. Pour N spires identiques et une orientation fixée, la tension induite moyenne signée vaut −NΔΦ/Δt. Le sens correspond à la loi de Lenz : la réponse s’oppose à la variation qui la provoque, et non toujours au champ lui-même.'],
 ['Lire le résultat et relier à la lumière','Si le flux par spire varie de 0,002 Wb en 0,10 s sur 20 spires, la valeur absolue de la moyenne signée vaut 20 × 0,002/0,10 = 0,40 V. Si le flux revient à sa valeur initiale, la moyenne signée est nulle sans que la tension soit forcément restée nulle. Une onde électromagnétique n’est pas un aimant qui traverse une bobine : c’est une propagation de perturbations des champs électrique et magnétique, dont la lumière visible est un exemple. Compare deux durées différentes : pour 20 spires, une montée de 0,002 Wb en 0,10 s donne une f.é.m. de −0,40 V ; le retour sur 0,20 s donne +0,20 V. On doit pondérer par les durées : (−0,40 × 0,10 + 0,20 × 0,20) ÷ 0,30 = 0 V. La moyenne des valeurs absolues vaut (0,40 × 0,10 + 0,20 × 0,20) ÷ 0,30 ≈ 0,267 V. Faire la moyenne des deux nombres sans tenir compte du temps donnerait un autre résultat.'],
 ['À essayer avant le corrigé','Une grande valeur de flux constant suffit-elle à maintenir une tension induite ?','Non. Si le flux ne varie pas, ΔΦ = 0 dans cet exemple et le modèle donne une tension induite nulle.']
 ],
 'limites-classique':[
 ['Un modèle peut être utile sans être exact partout','La mécanique classique explique très bien la trajectoire d’un vélo. Pour une particule très rapide, elle ne suffit plus toujours. L’enjeu n’est pas de dire qu’elle était inutile, mais de savoir à partir de quelle échelle ou de quelle précision une correction devient visible. Différents problèmes appellent d’autres modèles, par exemple quantiques à l’échelle atomique.'],
 ['Comparer la même grandeur dans deux modèles','Pour deux événements repérés par une horloge qui se déplace à vitesse v constante dans un autre référentiel inertiel, cet autre référentiel mesure un intervalle Δt = γΔτ. Δτ est le temps propre de l’horloge, et γ = 1/√(1 − v²/c²), où c est la célérité de la lumière dans le vide. L’approximation classique revient à prendre γ ≈ 1 pour cette comparaison.'],
 ['Décider selon la précision visée','À v = 0,10c, γ = 1/√0,99 ≈ 1,005. Une seconde propre correspond à environ 1,005 seconde, un écart de 5 ms. Pour une tolérance de 1 %, cette correction est plus petite que la tolérance ; pour 0,1 %, elle ne l’est plus. Une vitesse n’est donc pas « assez petite » indépendamment de ce que tu veux mesurer. À 0,15 c, une durée propre de 10 s devient environ 10,114 s dans le référentiel qui voit bouger l’horloge. L’écart d’environ 0,114 s représente 1,14 % des 10 s : un modèle qui annonce 10 s est trop éloigné pour une tolérance de 1 %, mais reste acceptable à 2 % dans ce cas. Le dénominateur est la durée de référence, pas la vitesse.'],
 ['À essayer avant le corrigé','Dire qu’un écart de 0,5 % est « négligeable » suffit-il ?','Non. Il faut donner le contexte et la précision recherchée. Ce qui est négligeable à 1 % peut être important à 0,1 %.']
 ],
 relativite:[
 ['Comparer deux événements, pas deux impressions','Imagine une horloge de vaisseau qui envoie deux signaux séparés d’une seconde selon elle. Les deux émissions ont lieu au même endroit dans le vaisseau. Dans un référentiel où le vaisseau file à vitesse constante, elles ont lieu en deux positions distinctes. La relativité compare leurs temps coordonnés, pas simplement l’instant où la lumière atteint un observateur.'],
 ['Reconnaître le temps propre','Le temps propre Δτ est celui mesuré par une horloge présente aux deux événements. Pour cette horloge, un tic est un tic normal. Un référentiel inertiel où elle se déplace lui attribue un intervalle Δt = γΔτ, avec γ = 1/√(1 − v²/c²). Le même raisonnement peut être fait pour une autre horloge et d’autres événements : il ne s’agit pas d’une panne ni d’un effet visuel.'],
 ['Un calcul qui montre l’écart','À v = 0,60c, v²/c² = 0,36. Il reste 0,64 sous la racine, qui vaut 0,80, et γ = 1/0,80 = 1,25. Si les deux émissions sont séparées de 4 s dans le vaisseau, l’autre référentiel attribue 5 s à l’intervalle. Ce calcul compare deux événements précis et suppose une vitesse constante dans des référentiels inertiels. Concrètement, sur le quai, on peut imaginer des horloges synchronisées réparties le long de la voie. Celle qui se trouve au premier événement et celle qui se trouve au second donnent les deux dates du quai ; leur différence vaut 5 s dans cet exemple. Une seule horloge voyage avec le vaisseau et peut être présente aux deux événements ; elle donne 4 s. Ce n’est pas le délai entre deux signaux reçus au hasard par un observateur.'],
 ['À essayer avant le corrigé','Pour v = 0 entre les référentiels, que donne la formule ?','γ = 1 et les intervalles sont égaux. Le modèle retrouve le cas où les deux référentiels ne bougent pas l’un par rapport à l’autre.']
 ],
 'photons-photoelectrique':[
 ['Une lumière plus intense ne suffit pas toujours','Dans l’effet photoélectrique, éclairer un métal peut libérer des électrons. Pourtant une lumière trop peu énergétique par photon ne provoque pas l’émission ordinaire même si on en augmente l’intensité, dans le régime où l’électron absorbe un photon à la fois. Changer la couleur, donc la fréquence, change l’énergie apportée par chaque photon.'],
 ['Suivre l’énergie d’un photon','Un photon de fréquence f possède une énergie E = hf, où h est la constante de Planck. Pour extraire un électron du métal, il faut au moins le travail d’extraction Φ. Quand hf atteint le seuil, l’électron peut sortir ; pour hf supérieur au seuil, l’énergie cinétique maximale vaut hf − Φ. D’autres électrons peuvent sortir avec moins d’énergie.'],
 ['Calculer sans mélanger les unités','Suppose que le photon apporte 3,0 eV et que Φ vaut 2,2 eV. L’énergie maximale de l’électron émis vaut 0,8 eV. À 2,0 eV par photon, on est sous le seuil : on n’annonce pas une énergie cinétique négative, on conclut à l’absence d’émission dans ce modèle. À fréquence suffisante, augmenter l’intensité peut augmenter le nombre d’électrons émis sans augmenter leur énergie maximale. Au seuil idéal, un photon de 2,2 eV donne une énergie cinétique maximale nulle : il ne reste rien après extraction. Au-dessus du seuil, compare deux tests différents : augmenter la fréquence à nombre de photons fixé change l’énergie par photon ; augmenter le nombre de photons à fréquence fixée peut changer le débit d’électrons si le rendement reste stable. Ce second test ne relève pas le plafond de 0,8 eV.'],
 ['À essayer avant le corrigé','Deux lumières de fréquence identique au-dessus du seuil ont des intensités différentes. Laquelle donne une énergie cinétique maximale plus élevée ?','Aucune : dans le modèle à un photon, l’énergie maximale dépend de la fréquence et du métal, pas de l’intensité.']
 ],
 'quantique-introduction':[
 ['Une énergie mesurée n’est pas une petite orbite tracée','L’image d’une particule qui suit à tout instant une trajectoire précise suffit souvent en mécanique classique. Dans le modèle quantique d’une particule enfermée sur une ligne, on décrit un état et on en déduit des probabilités pour les mesures. Le modèle ne lui attribue pas une petite position et une trajectoire classiques simplement parce qu’on mesure une énergie.'],
 ['Pourquoi certaines valeurs d’énergie sont séparées','Dans une boîte idéale où la fonction d’onde s’annule aux deux bords, seules certaines formes sont compatibles avec les limites. Imagine des modes de vibration d’une corde attachée aux deux extrémités : seules certaines formes stationnaires tiennent entre les bords. L’analogie explique la sélection des modes, sans transformer la particule en corde. Dans la boîte quantique, les énergies suivent Eₙ = E₁n², n = 1, 2, 3…'],
 ['Relier un résultat à son modèle','Si le premier niveau vaut 0,20 eV, le deuxième vaut 0,80 eV et le troisième 1,80 eV. Ils ne sont pas espacés régulièrement. Si la largeur L de la boîte double, E₁ est divisé par quatre pour la même particule, car les énergies varient comme 1/L² à n fixé. La probabilité de position se lit à partir de |ψ|², et non en interprétant Eₙ comme une position. Pour n = 2, il y a deux demi-ondes le long de la boîte. Le milieu est un nœud : la densité de probabilité de position y est nulle. Les deux bosses ont des signes opposés dans la fonction d’onde ; une fois leur amplitude mise au carré, les deux moitiés ont la même probabilité par symétrie, chacune 1/2. Le signe décrit l’amplitude, pas une probabilité négative.'],
 ['À essayer avant le corrigé','Si le premier niveau vaut 0,20 eV, que vaut le quatrième ?','0,20 × 4² = 3,2 eV. On ne multiplie pas seulement par quatre, puisque la relation dépend du carré de n.']
 ],
 'noyaux-radioactivite':[
 ['Pourquoi on prédit un groupe et pas un noyau','Imagine un grand ensemble de noyaux identiques qui peuvent se désintégrer. Tu peux prédire une proportion moyenne restante au bout d’un temps donné, pas l’instant où un noyau particulier se désintégrera. Cette différence entre prévision collective et événement individuel est au cœur de la notion de demi-vie. Aucun matériau radioactif n’est nécessaire pour étudier le modèle.'],
 ['Des moitiés successives, pas une soustraction fixe','La demi-vie T½ est le temps au bout duquel il reste en moyenne la moitié des noyaux parents. Après deux demi-vies, on divise à nouveau ce qui reste par deux : il reste un quart du départ, pas zéro. Pour un temps t quelconque, le rapport moyen N/N₀ vaut 2^(−t/T½). Le quotient t/T½ est sans unité et doit être calculé avec des unités de temps compatibles.'],
 ['Appliquer et comprendre l’arrondi','Avec 800 noyaux au départ, on attend en moyenne 400, puis 200, puis 100 après trois demi-vies : 100/800 = 12,5 %. Le mot « moyenne » importe : un petit groupe ne suit pas exactement ces nombres à chaque répétition. On compte ici les noyaux parents restants, pas toute la matière ni toutes les particules émises. À partir de 64 noyaux, en moyenne 16 restent après deux demi-vies. Cela n’oblige pas un échantillon à donner 16. Et après une demi-durée de demi-vie, la fraction moyenne restante n’est pas 75 % : elle vaut 2^(−1/2) = 1/√2, soit environ 70,7 %. En appliquant deux fois ce facteur, on retrouve 50 %.'],
 ['À essayer avant le corrigé','Après quatre demi-vies, reste-t-il en moyenne 0, 6,25 % ou 25 % des noyaux parents ?','6,25 %, car (1/2)⁴ = 1/16. À la quatrième étape, on divise par deux les 12,5 % encore présents et non la population du départ.']
 ],
 'questions-contemporaines':[
 ['Lire une mesure sans lui faire dire trop','Deux détecteurs séparés enregistrent un signal très faible à des instants proches. Dans le cas GW150914, la collaboration a rapproché la forme des signaux, leur amplitude et leur délai pour les comparer à des modèles de fusion de trous noirs et à des bruits de fond. Une mesure de délai est un indice utile, mais elle n’est ni une photo de la source ni une preuve isolée.'],
 ['Ce que le délai permet de calculer','Supposons un front d’onde venant de loin qui se déplace à la célérité c. Si l’onde atteint un détecteur 7 ms plus tôt que l’autre, elle a avancé pendant ces 7 ms le long de sa direction de propagation. Comme c ≈ 300 km/ms, la différence de chemin projetée vaut environ 300 × 7 = 2100 km. Cela dépend de la direction d’arrivée par rapport à la ligne entre détecteurs.'],
 ['Pourquoi ce n’est pas la distance aux trous noirs','Les deux détecteurs ont reçu une onde issue du même événement. Soustraire leurs instants d’arrivée ne donne pas le temps écoulé depuis l’émission : ce temps commun se soustrait aussi. Des directions différentes peuvent produire un délai similaire. Pour localiser ou estimer des propriétés de la source, il faut combiner d’autres indices et propager les incertitudes du modèle et des mesures. Autre test, avec des nombres entièrement fictifs : si deux stations sont distantes de 1 200 km, le retard ne peut pas dépasser 1 200 ÷ 300 = 4 ms pour un même front d’onde à cette vitesse. Un délai annoncé de 5 ms correspondrait à 1 500 km de différence de chemin, plus que la séparation des stations. Avant d’en déduire une direction, vérifie les horloges, l’identification du motif et les hypothèses du modèle.'],
 ['À essayer avant le corrigé','Le délai vaut zéro. Peut-on dire que la source est au milieu des deux détecteurs ?','Non. Des fronts d’onde lointains peuvent atteindre les deux en même temps, par exemple si leur direction de propagation est perpendiculaire à la ligne qui les relie.']
 ],
 puissance:[
 ['Monter le même escalier en deux temps différents','Deux personnes de même masse atteignent le même étage. Contre la pesanteur, le travail fourni est le même si l’on ne compte que la variation de hauteur. La personne qui le fait plus vite fournit davantage de travail chaque seconde. C’est ce rythme du transfert d’énergie qu’on appelle la puissance.'],
 ['Passer du travail total au rythme moyen','La puissance moyenne vaut P = W/Δt, en watts. Un watt correspond à un joule par seconde. Pour une masse de 60 kg qui monte de 3 m, le travail contre le poids vaut environ mgh = 60 × 9,81 × 3 ≈ 1770 J. En 6 s, cela donne environ 295 W ; en 12 s, environ 147 W. Ce sont des puissances mécaniques moyennes, pas les dépenses métaboliques.'],
 ['Comparer deux situations avec les mêmes frontières','À un instant donné, pour une force et la vitesse de son point d’application, la puissance mécanique est leur produit scalaire. Quand force et vitesse sont dans le même sens, P = Fv. Il faut préciser quel système reçoit ou fournit l’énergie. Un appareil peut absorber plus de puissance électrique qu’il n’en transmet mécaniquement. Dans la montée de 3 m en 12 s, suppose 4 s de pause. Le gain d’énergie potentielle reste d’environ 1 766 J. Sur les 12 s, la moyenne vaut toujours environ 147 W. Si on ne compte que les 8 s de montée, la moyenne vaut environ 221 W. Aucune des deux moyennes ne donne le pic instantané : elles répondent à deux questions sur deux durées différentes.'],
 ['À essayer avant le corrigé','Si on fournit le même travail dans la moitié du temps, que devient la puissance moyenne ?','Elle double : le travail est inchangé, mais il est réparti sur deux fois moins de secondes.']
 ]
,
 moments:[
  ['Pourquoi un même poids ne fait pas toujours le même effet','Une pile de livres au centre d’une tablette et la même pile près du bord ont le même poids. Pourtant, autour d’un appui donné, la pile ne tend pas à faire tourner la tablette de la même façon. Pour décider si l’ensemble reste immobile, il faut vérifier à la fois les forces et leurs effets de rotation.'],
  ['Mesurer l’effet de rotation','Le moment d’une force autour d’un point vaut ici la force multipliée par la distance perpendiculaire entre ce point et la ligne de la force. Un poids de 10 N qui agit perpendiculairement à 0,30 m produit une norme de 3,0 N·m. Le signe dépend du sens de rotation choisi ; une force dont la ligne passe par le point a un moment nul autour de ce point.'],
  ['Additionner sans perdre de vue les appuis','Pour une tablette idéale reposant sur deux appuis distants de 0,50 m, un poids supplémentaire de 10 N à 0,30 m de gauche donne 3,0 N·m autour de l’appui gauche. La réaction supplémentaire de droite vaut 3,0/0,50 = 6,0 N ; celle de gauche doit apporter les 4,0 N restants. Ce calcul ne comprend pas le poids propre de la tablette et suppose les deux contacts actifs. Vérifie en prenant l’autre appui comme pivot. La pile est alors à 0,50 − 0,30 = 0,20 m de l’appui droit. Son moment a pour norme 10 × 0,20 = 2,0 N·m ; la réaction de gauche, à 0,50 m, doit donc valoir 2,0 ÷ 0,50 = 4,0 N. Le résultat ne dépend pas du point choisi si on a bien compté toutes les forces pertinentes.'],
  ['À essayer avant le corrigé','Pourquoi les deux réactions ne valent-elles pas 5 N dans cet exemple ?','Elles doivent totaliser 10 N, mais aussi annuler le moment du poids décentré. Deux réactions égales ne conviendraient qu’au poids au milieu dans ce modèle.']
 ],
 'induction-rotation':[
  ['Tourner ne suffit pas','Imagine une boucle dessinée sur une carte que l’on tourne au milieu de lignes de champ. Pour savoir si elle donne un signal électrique, on ne compte pas les tours en premier. On regarde quelle quantité de champ traverse la surface de la boucle, et surtout si cette quantité change.'],
  ['Du champ au flux','Avec une boucle plane dans un champ uniforme, le flux vaut BA cos θ, où θ est l’angle entre le champ et la normale à la surface. Le flux s’exprime en webers. Une surface perpendiculaire au champ voit sa normale parallèle au champ et le flux est maximal. L’équation de Faraday relie la tension induite à la vitesse de changement du flux.'],
  ['Lire un exemple en valeurs moyennes','Dans une simulation avec une spire, si le flux passe de +0,004 Wb à 0 en 0,02 s, la tension induite moyenne vaut −(0 − 0,004)/0,02 = +0,20 V selon l’orientation fixée. À flux constant en revanche, la tension est nulle dans ce modèle. Le signe s’inverse si le flux varie dans le sens opposé. Si la spire tourne régulièrement d’un quart de tour en 0,02 s, le flux à mi-temps n’est pas à mi-hauteur : à 45°, il vaut 0,004 × cos 45° ≈ 0,00283 Wb. La moyenne de la f.é.m. vaut environ +0,12 V sur les premières 0,01 s et +0,28 V sur les suivantes. La moyenne de +0,20 V sur le quart de tour n’est pas une valeur valable à chaque instant.'],
  ['À essayer avant le corrigé','Si le champ et l’orientation restent fixes, la présence du champ garantit-elle une tension ?','Non. Le flux peut être non nul et pourtant constant ; c’est sa variation qui produit une tension dans ce modèle.']
 ],
 'champs-et-courant':[
  ['Pourquoi la géométrie change l’action du champ','Dans une simulation, le même conducteur parcouru par le même courant peut être poussé dans un sens, dans l’autre ou pas du tout, selon son orientation. Le champ n’agit donc pas comme une poussée de direction fixe. Pour comprendre la mesure, il faut suivre à la fois le courant et le champ.'],
  ['Lire direction et norme','Pour un segment droit dans un champ uniforme, la norme vaut B I L sin θ, où θ est l’angle entre le courant et le champ. La direction est perpendiculaire au plan formé par les deux directions. L’effet est nul dans l’alignement et maximal à angle droit. Inverser le courant seul inverse la force dans le modèle.'],
  ['Comparer deux orientations dans la simulation','Avec B = 0,02 T, I = 0,10 A et L = 0,05 m, la norme à angle droit vaut 0,00010 N, soit 0,10 mN. À 30°, sin θ vaut 0,5 et la norme vaut 0,05 mN. Cela décrit un segment idéal ; pour un circuit entier, il faut considérer les autres portions du conducteur. Suppose qu’un capteur idéal ne distingue que les forces d’au moins 0,06 mN. À 30°, il ne signalerait pas les 0,05 mN ; à 90°, il détecterait les 0,10 mN. Son silence dans le premier cas ne prouve donc pas l’absence de champ. Si le fil reste immobile, un support peut aussi compenser la force : ne confonds pas le mouvement du fil avec la mesure de la force magnétique.'],
  ['À essayer avant le corrigé','Si le segment est parallèle au champ, augmenter seulement le courant suffit-il à créer une force sur lui ?','Non : l’angle reste nul et sin θ vaut zéro. Changer l’orientation permet de tester l’effet à courant fixé.']
 ]
};

function installPhysicsExplained(){
 for(const lesson of physique){
   const data=physicsExplainedLessons[lesson.id];
   if(!data)continue;
   const start=lesson.sections.length;
   const [situation,reasoning,example,check]=data;
   lesson.sections.push(situation,reasoning,example);
   lesson.physicsExplained={start,check:check.slice(1)};
   lesson.revision=(lesson.revision??1)+1;
 }
}

function renderPhysicsForceDiagram(lesson){
 if(lesson.id!=='forces')return '';
 return `<section class="card" aria-labelledby="physics-force-projection" data-physics-force-diagram>
   <h3 id="physics-force-projection" tabindex="-1">Séparer le mouvement des forces</h3>
   <svg viewBox="0 0 360 160" width="360" height="160" style="max-width:100%;height:auto" role="img" aria-labelledby="au-freebody-title au-freebody-desc">
     <title id="au-freebody-title">Quatre forces sur le même chariot</title>
     <desc id="au-freebody-desc">La traction de 5 newtons vers la droite et la résistance de 5 newtons vers la gauche se compensent. La force normale vers le haut et le poids vers le bas se compensent aussi.</desc>
     <g stroke="currentColor" stroke-width="2" fill="none">
       <rect x="163" y="67" width="34" height="24" rx="4"/>
       <path d="M197 79H266l-8-5m8 5-8 5 M163 79H94l8-5m-8 5 8 5 M180 67V37l-5 8m5-8 5 8 M180 91v30l-5-8m5 8 5-8"/>
     </g>
     <g fill="currentColor" font-size="12">
       <text x="275" y="83">traction</text><text x="20" y="83">résistance</text>
       <text x="180" y="28" text-anchor="middle">réaction du sol</text><text x="180" y="140" text-anchor="middle">poids</text>
     </g>
   </svg>
   <p>Système : le chariot seul. La corde exerce 5 N vers la droite ; la résistance vaut 5 N vers la gauche. Leur somme horizontale vaut 5 − 5 = 0 N. Le poids et la réaction du sol se compensent verticalement dans ce modèle horizontal sans accélération verticale. Les quatre flèches décrivent des forces sur le chariot : aucune ne représente sa vitesse.</p>
   <p>Dans le référentiel inertiel du sol, la résultante nulle donne une accélération nulle. Si le chariot avançait déjà, il continue à la même vitesse ; s’il était immobile, il le reste. Pour distinguer des forces qui se compensent de l’absence de forces horizontales, il faut rechercher une force individuelle, pas seulement mesurer le mouvement.</p>
 </section>`;
}

function renderPhysicsExplained(lesson,cite){
 const {start}=lesson.physicsExplained;
 const sections=lesson.sections.slice(start);
 const methodPilot=Object.hasOwn(physicsMethodCases,lesson.id)?physicsMethodCases[lesson.id]:null;
 const plan=`<nav class="card lesson-plan physics-reading-plan" aria-label="Plan du cours de physique">
    <strong>Plan du cours</strong><ol>${sections.map(([heading],i)=>`<li><a href="#lesson-section-${start+i}" data-plan-link>${e(heading)}</a></li>`).join('')}
    ${lesson.id==='forces'?'<li><a href="#physics-force-projection" data-plan-link>Séparer le mouvement des forces</a></li>':''}
    <li><a href="#physics-check" data-plan-link>Vérifier que j’ai compris</a></li>
    ${methodPilot?`<li><a href="#physics-practice-method-choice" data-plan-link>${e(methodPilot.links[0])}</a></li><li><a href="#physics-practice-method-transfer" data-plan-link>${e(methodPilot.links[1])}</a></li>`:''}
    ${Object.hasOwn(physicsExcellenceSeminars,lesson.id)?'<li><a href="#physics-excellence-seminar" data-plan-link>Nouveau séminaire de transfert</a></li>':''}</ol></nav>`;
 const compact=lesson.powerPilot?`<div class="power-switch" role="group" aria-label="Parcours de lecture rapide">
    ${learningPaths.map(({id,label},i)=>`<button type="button" data-power-choice="${i}" data-power-level="${id}" aria-pressed="false">${e(label)}</button>`).join('')}
    </div><div class="power-guide"><div data-power-route role="status"></div>
    <button type="button" data-power-resume hidden>Reprendre</button>
    <details><summary>Sommaire des séquences</summary>${plan}</details></div>`:plan;
 const intro=`<section class="physics-explained" aria-label="Cours expliqué" data-physics-explained>
    ${sections.map(([heading,text],i)=>lesson.powerPilot?powerSequence(lesson,i,cite):`<h3 id="lesson-section-${start+i}" tabindex="-1">${i+1}. ${e(heading)}</h3>${text.split('\n\n').map((paragraph,j)=>`<p>${cite(e(paragraph))}</p>${powerFigureMarkup(lesson,i,j)}`).join('')}`).join('')}
   ${renderPhysicsForceDiagram(lesson)}
   ${physicsPracticeCard(lesson,'memory')}
   ${methodPilot?physicsPracticeCard(lesson,'method-choice')+physicsPracticeCard(lesson,'method-transfer'):''}
   </section>`;
 // Garder les anciennes sections au même indice : notes, sélections et signets restent associés au texte d’origine.
 const old=renderLessonPlan({...lesson,sections:lesson.sections.slice(0,start)},cite);
 const previous=`<details class="card physics-reference-notes"><summary>Fiche de révision et anciens passages annotés</summary>${old.plan.replace('>Plan du cours<','>Plan des anciens passages<')}${old.body.replaceAll('>Retour au plan du cours<','>Retour au plan des anciens passages<')}</details>`;
 return {plan:compact,body:intro+previous};
}

/* V0.63.6 · rappels de lecture et synthèses, sans réécriture des passages déjà annotables. */
// Ajouts en fin de paragraphe uniquement : garder indices et texte annoté préexistant.
const physicsCharterDetails={
 mesures:[1,' Pour tester un décalage de zéro, compare la lecture à un repère de zéro connu, puis répète avec une longueur étalon. Une lecture qui coïncide au zéro n’exclut pas une erreur d’échelle ailleurs.'],
 'prevoir-mouvement':[2,' Plus généralement, sous accélération constante, le trapèze donne Δx = v₀t + ½at², donc x = x₀ + v₀t + ½at². Le calcul concerne la seule durée où cette accélération vaut encore a ; après l’arrêt il faut redéfinir la phase.'],
 forces:[2,' Par exemple, un mobile lancé sur une piste horizontale idéale garde v = +0,50 m/s si la résultante devient nulle. L’accélération tombe à zéro, pas la vitesse ; il serait resté immobile seulement si sa vitesse initiale l’était déjà.'],
 'agitation-thermique':[1,' À 300 K, kB = 1,380649 × 10⁻²³ J/K donne ⟨Ec⟩ = (3/2) × 1,380649 × 10⁻²³ × 300 J ≈ 6,21 × 10⁻²¹ J : le kelvin disparaît dans le produit. Il s’agit d’une moyenne de translation, pas de l’énergie totale de toutes les molécules.'],
 'lentilles-images':[2,' Si l’objet est à 5 cm devant une lentille de +10 cm, 1/di = 1/10 − 1/5 = −1/10 cm⁻¹ : di = −10 cm et le grandissement −di/do vaut +2. Les rayons transmis divergent ; leurs prolongements arrière se rencontrent du côté de l’objet et ne donnent pas d’image sur un écran.'],
 'induction-rotation':[1,' En langage de variation locale, pour N spires identiques et une orientation choisie, la tension instantanée vaut −N dΦ/dt. Un flux constant, même élevé, a une dérivée nulle ; un retour à sa valeur initiale ne donne qu’une moyenne nulle sur l’intervalle.']
};
const physicsCharterReading={
 'intro-physique':['Reconnaître le retour à la même position dans le même sens.','Une prédiction chiffrée se teste dans des conditions précisées. L’accord rend le modèle utile dans ces conditions ; il ne rend pas ses hypothèses vraies partout.'],
 mesures:['Repérer le zéro d’une règle, comparer des lectures sur la même échelle et calculer leur moyenne.','Répéter aide à estimer une dispersion. Pour identifier un biais, compare à une référence indépendante : une série resserrée peut rester décalée. La dispersion seule n’est pas un bilan d’incertitude.'],
 'maths-physicien':['Identifier les unités portées par deux axes ; calculer un rapport entre une variation verticale et une variation horizontale.','La pente de x(t) représente une vitesse selon l’axe choisi, en m/s si x est en mètres et t en secondes. Elle ne s’identifie ni à la position ni à la hauteur sur le dessin.'],
 referentiels:['Choisir une origine et un sens positif ; additionner et soustraire des déplacements signés.','Immobile ou en mouvement dépend du repère nommé. Pour des repères en translation uniforme, les positions et vitesses s’ajustent, tandis qu’une même accélération est retrouvée.'],
 'vitesse-acceleration':['Lire le signe d’une vitesse sur un axe, puis calculer une variation sur une durée.','L’accélération est une variation de la vitesse orientée par unité de temps. La vitesse peut changer de direction sans changer de norme ; sur un axe, vitesse et accélération de même signe accroissent la norme hors instant où v = 0.'],
 'prevoir-mouvement':['Lire un graphe vitesse–temps, reconnaître sa pente et calculer l’aire d’un triangle ou d’un trapèze.','Avec accélération constante, la courbe vitesse–temps est rectiligne et son aire orientée donne le déplacement. Une fois la phase de freinage terminée, on ne prolonge pas son équation sans vérifier le nouveau mouvement.'],
 forces:['Dessiner les forces appliquées à un objet isolé puis additionner leurs composantes.','La résultante détermine l’accélération du corps isolé. Si la résultante est nulle dans un référentiel galiléen, la vitesse est constante, pas nécessairement nulle. L’action-réaction porte sur deux corps distincts.'],
 'gravitation-chute':['Lire un carré et sa racine ; distinguer hauteur de chute, durée et accélération.','Dans le vide près du sol, la masse inertielle se simplifie avec la masse du terme gravitationnel ; depuis le repos, le temps varie comme la racine de la hauteur à g fixé. L’air peut changer l’observation.'],
 'frottements-equilibre':['Décomposer la poussée et la réaction du support ; comparer une sollicitation à un seuil.','Le frottement statique s’ajuste jusqu’à sa borne ; le glissement suit une autre relation dans ce modèle. Ne remplace pas l’ajustement sous le seuil par le frottement maximal.'],
 energie:['Calculer un carré et projeter une force sur la direction du déplacement.','Le travail est un transfert signé, lié à la composante de la force selon le déplacement. Le travail de la résultante fait varier l’énergie cinétique du modèle ponctuel.'],
 'conservation-energie':['Identifier la frontière du système et distinguer énergie cinétique, potentielle et interne.','Un déficit d’énergie mécanique peut correspondre à un transfert ou à une conversion. Il ne prouve pas une perte d’énergie totale ; examiner également les incertitudes de mesure.'],
 'quantite-mouvement':['Donner un signe à une vitesse et tracer la frontière qui sépare forces internes et extérieures.','La somme des quantités de mouvement se conserve si l’impulsion extérieure est négligeable. Elle est orientée ; son bilan diffère du bilan de l’énergie cinétique pendant un choc.'],
 'etats-matiere':['Distinguer pression, volume, quantité de matière et température en kelvins.','À quantité de matière et température constantes, la pression idéale varie en raison inverse du volume. Les molécules d’un gaz comprimé ne rétrécissent pas ; leurs distances changent.'],
 'pression-fluides':['Relier force et surface, puis choisir une profondeur et une pression de référence.','Dans un liquide au repos et de masse volumique uniforme, la surpression ρgh dépend de la profondeur, non directement de la forme du récipient. Ajouter la pression de surface seulement si la grandeur demandée est absolue.'],
 'agitation-thermique':['Passer des degrés Celsius aux kelvins avant un rapport ; distinguer moyenne et somme.','Dans un gaz idéal, l’énergie cinétique moyenne de translation dépend de la température absolue. Doubler le nombre de particules ne change pas cette moyenne à T fixée.'],
 'chaleur-changements':['Identifier les phases présentes et distinguer un changement de température d’un changement d’état.','Calculer séparément chauffage et changement d’état. Pendant une fusion à l’équilibre, la température est stable alors qu’un apport d’énergie reste nécessaire.'],
 'thermodynamique-premier':['Tracer une frontière et donner un sens à la chaleur reçue et au travail fourni.','Écrire la convention de signe avant le bilan : si W est le travail fourni par le système, ΔU = Q − W. Une compression peut accroître U sans échange de chaleur important.'],
 'entropie-second':['Choisir le système total et convertir les températures absolues en kelvins.','Calculer le terme de chaque thermostat avec le signe du transfert. Une perte d’entropie locale est possible ; c’est la somme pour un système isolé qui contraint le sens du processus.'],
 'oscillations-pendules':['Compter un aller-retour complet, lire une longueur du pivot au centre de masse et calculer une racine.','À petite amplitude, le modèle donne T = 2π√(L/g), indépendant de la masse. Multiplier la longueur par quatre double la période plutôt que de la quadrupler.'],
 ondes:['Différencier une durée mesurée en un point et une distance lue sur une photographie du motif.','La célérité relie fréquence et longueur d’onde. À célérité fixée, un écart entre crêtes plus petit accompagne une fréquence plus grande ; une particule du milieu ne voyage pas avec la crête.'],
 'son-acoustique':['Convertir des millisecondes en secondes et distinguer trajet direct et trajet réfléchi.','Un délai d’écho compte les deux branches du trajet. Convertir les unités et diviser par deux si émetteur et récepteur sont au même point et si l’on identifie correctement la paroi.'],
 'interference-diffraction':['Convertir des longueurs dans une même unité ; distinguer largeur d’une ouverture et écartement entre deux centres.','La différence de marche organise les interférences. Le pas des franges dans le régime des petits angles n’est pas la largeur de l’enveloppe de diffraction.'],
 'reflexion-refraction':['Tracer la normale à la surface au point d’incidence et utiliser une calculatrice en degrés.','Les angles de réflexion et de réfraction se mesurent à la normale. En passant du milieu le plus réfringent au moins réfringent, un angle suffisant produit une réflexion totale interne.'],
 'lentilles-images':['Situer l’axe, le centre et les foyers, puis calculer avec des distances signées.','Les rayons réels peuvent converger sur un écran ; dans une image virtuelle, seuls leurs prolongements arrière se rencontrent. Dans la convention annoncée, le signe de di indique le côté, celui du grandissement l’orientation.'],
 'charges-coulomb':['Convertir µC en C et reconnaître un effet de l’inverse du carré.','La norme varie comme le produit des valeurs absolues des charges divisé par la distance au carré. L’attraction ou la répulsion dépend des signes et ne se lit pas sur une norme.'],
 'champ-potentiel':['Distinguer énergie, potentiel et charge de signe positif ou négatif.','Le potentiel caractérise un lieu dans le modèle choisi ; la variation d’énergie d’une charge dépend de son signe : ΔEp = qΔV. Un champ demande aussi une direction et n’est pas un potentiel.'],
 'courant-resistance':['Lire tension, courant et résistance en V, A et Ω, et convertir des milliampères.','La relation U = RI relie trois grandeurs distinctes dans le modèle ohmique. Le courant n’est pas une énergie consommée : la puissance électrique transférée demande de considérer aussi la tension.'],
 'kirchhoff-circuits':['Repérer nœuds, branches et mailles dans un schéma, en orientant chaque courant.','Au nœud, conserver le courant total ; dans la maille, additionner les tensions avec leurs signes. Deux branches en parallèle soumises à la même tension peuvent recevoir des courants différents.'],
 'champs-magnetiques':['Reconnaître l’angle entre vitesse et champ ; savoir que le sinus vaut zéro lorsque les directions sont parallèles.','La force magnétique sur une charge dépend du mouvement et de son orientation ; elle est perpendiculaire à la vitesse. Seule, elle peut dévier la trajectoire, mais ne change pas la norme de la vitesse dans ce modèle.'],
 'induction-ondes-em':['Lire la variation d’une grandeur orientée, distinguer sa valeur et son évolution, et contrôler le signe.','Une variation de flux à travers une boucle peut produire une tension. Si le flux final égale le flux initial, la moyenne signée sur l’intervalle est nulle sans l’être nécessairement à chaque instant. Une onde électromagnétique n’est pas ce seul mécanisme local.'],
 'limites-classique':['Lire v/c, comparer deux résultats et calculer leur écart relatif.','La qualité d’un modèle dépend du domaine et de la précision visée. Un modèle classique peut donner une approximation excellente à faible v/c sans être valable au même seuil près de c.'],
 relativite:['Associer deux événements à une même horloge dans son repère et convertir une fraction de c.','Le temps propre est mesuré par une horloge présente aux deux événements. Un calcul de dilatation compare les mêmes événements dans deux référentiels, pas deux lectures prises au hasard.'],
 'photons-photoelectrique':['Comparer des énergies dans la même unité et distinguer fréquence et intensité lumineuse.','L’énergie d’un photon dépend de la fréquence. Si elle dépasse le travail de sortie, le surplus donne l’énergie cinétique maximale dans le modèle ; accroître seulement l’intensité ne franchit pas le seuil.'],
 'quantique-introduction':['Reconnaître une condition aux bords et calculer le carré d’un entier.','Dans la boîte idéale, les conditions aux bords sélectionnent des longueurs d’onde puis des énergies discrètes. Le modèle n’affirme pas que toute observable est discrète ni que la particule suit une trajectoire classique.'],
 'noyaux-radioactivite':['Reconnaître une réduction répétée de moitié et distinguer fraction moyenne et nombre dans un échantillon.','Une demi-vie caractérise la réduction moyenne de la population de noyaux parents ; la désintégration individuelle n’a pas un horaire prévisible. Ne confonds pas population, activité et dose.'],
 'questions-contemporaines':['Convertir des millisecondes en secondes et distinguer une différence de trajets d’une distance absolue.','Un décalage d’arrivée entre sites renseigne une projection géométrique et aide à contraindre une direction. Il ne donne pas seul la distance jusqu’à la source ; une comparaison complète examine les formes d’onde et les incertitudes.'],
 puissance:['Distinguer hauteur et durée et se rappeler que 1 W équivaut à 1 J/s.','Une même hausse d’énergie ne demande pas la même puissance si la durée diffère. Indiquer s’il s’agit d’une moyenne sur tout le trajet ou d’une puissance instantanée.'],
 moments:['Isoler le corps et choisir un point de calcul ; mesurer le bras de levier perpendiculairement à la ligne d’action.','Le moment mesure une action de rotation autour d’un point. En statique, vérifier à la fois sommes des forces et des moments, et conserver les signes liés au sens de rotation.'],
 'induction-rotation':['Reconnaître l’angle entre normale à la spire et champ et comparer un flux constant et variable.','Faire tourner une bobine ne suffit pas : c’est la variation du flux qui compte. Un flux constant implique une tension induite nulle dans le modèle, quelle que soit sa valeur.'],
 'champs-et-courant':['Repérer le sens du courant et l’orientation du champ ; utiliser un angle et exprimer les longueurs en mètres.','La force magnétique sur un segment varie comme BIL sin θ et s’annule à l’alignement. Le bilan d’un circuit entier inclut les autres segments et une absence de signal ne prouve pas seule l’absence de champ.']
};
function installPhysicsCharterReading(){
 for(const lesson of physique){
   const rec=physicsCharterReading[lesson.id];if(!rec)continue;
   lesson.prerequisite='Repère facultatif : '+rec[0]+' Les exemples guidés et le dossier intégré suffisent pour travailler hors connexion.';
   lesson.learningSummary=rec[1];
   const addition=physicsCharterDetails[lesson.id];
   if(addition&&lesson.physicsExplained){
    const i=lesson.physicsExplained.start+addition[0];
    const [heading,body]=lesson.sections[i];lesson.sections[i]=[heading,body+addition[1]];
   }
 }
 registerA1CharterInstaller(installPhysicsPowerPilot);
 registerA1CharterInstaller(installMomentReading);
 registerA1CharterInstaller(installMechanicsReadings);
}

/* Pilote de profondeur V1 : les passages déjà publiés gardent leur texte et leur indice.
   Les chiffres des exemples de cours sont des modèles ; le document NREL est un rapport de conception. */
const physicsPowerPilotSections=[
 ['Monter le même escalier : pourquoi le temps compte',`Imaginons deux monte-charges qui transportent chacun une caisse de 20 kg jusqu'à une plateforme située trois mètres plus haut. La première installation réalise l'opération en six secondes ; la seconde en douze. Les deux caisses gagnent la même énergie potentielle de pesanteur. Pourtant, le premier appareil doit délivrer cette énergie deux fois plus rapidement. Cette distinction entre le montant d'un transfert et sa rapidité fonde la notion de puissance. Elle intervient aussi bien dans la mécanique d'un véhicule que dans le dimensionnement d'un moteur ou la lecture d'un compteur électrique.

Pour étudier correctement une situation, commence par définir ton système. Si le système est la caisse, le monte-charge lui transmet une énergie mécanique. Si le système comprend le moteur, il faut également expliquer l'énergie électrique reçue et la chaleur dissipée. Si l'on considère la caisse et la Terre ensemble, la montée correspond à une augmentation de leur énergie potentielle de pesanteur. Ces descriptions sont compatibles, mais elles ne mesurent pas la même grandeur. La même opération peut donc conduire à plusieurs valeurs de puissance, selon le transfert observé et la frontière adoptée.

Cette leçon suppose que tu sais lire une durée, calculer une vitesse moyenne et reconnaître une force. Nous reconstruirons le travail et son unité avant d'aborder la notion de dérivée. Au terme du chapitre, tu devras savoir distinguer une puissance instantanée d'une moyenne, retrouver un travail à partir d'une courbe, interpréter les signes et dresser un bilan simple de conversion. Pour le parcours essentiel, étudie les quatre premières sections, la rotation et la synthèse, puis effectue les exercices et le quiz ; le parcours universitaire ajoute le rendement, l'électricité, le dossier documentaire et la démarche de mesure. La recherche prolonge facultativement le dossier à l'aide du rapport original. [1]`],
 ['Travail, énergie et puissance moyenne : construire les relations',`Lorsqu'une force constante agit sur un objet qui se déplace, elle peut lui transférer de l'énergie. On note W le travail de cette force, F sa norme, d la longueur du déplacement, et θ l'angle entre force et déplacement. La relation est W = F d cos θ. La projection F cos θ sélectionne la composante parallèle au déplacement. Si la force est orientée dans le sens du mouvement, le travail est positif ; si elle s'y oppose, il est négatif. Une force perpendiculaire au déplacement ne réalise aucun travail sur le point considéré. [6]

Dans le Système international (SI), une force est mesurée en newtons (N), une distance en mètres (m) et un travail en joules (J). Un joule correspond au travail d'une force de un newton déplacée d'un mètre dans sa propre direction. La puissance moyenne P_moy sur une durée Δt strictement positive est le quotient W/Δt, où la lettre W dans la formule représente ici un travail, et non le symbole d'unité watt. Le watt (W) vaut un joule par seconde : 1 W = 1 J/s = 1 kg·m²·s⁻³. Ainsi, transmettre 600 J en vingt secondes représente 30 W. [1,3]

Reprenons le monte-charge. Dans le modèle idéal, au début et à la fin les vitesses sont égales, et l'on néglige les frottements. La variation de l'énergie potentielle vaut mgh = 20 × 9,81 × 3 = 588,6 J. Pour gagner cette hauteur en 6 s, la puissance utile moyenne est 588,6/6 = 98,1 W. Pour 12 s elle vaut 49,05 W. Doubler la durée, à travail identique, divise la puissance moyenne par deux. Le travail de la pesanteur pendant la montée vaut −588,6 J ; le travail de la traction est positif. Attention : le travail total des forces sur la caisse mesure sa variation d'énergie cinétique, et vaut zéro entre ces deux états de même vitesse. Ne confonds pas le travail utile de levage avec le travail résultant. [7]

Le laboratoire interactif du chapitre conserve un transfert utile de 600 J et permet de varier la durée de 5 à 60 s. Prédis la puissance à 10, 20 puis 40 s, compare le calcul et observe la courbe : le produit puissance × durée reste constant. Cette manipulation ne prétend pas simuler un moteur particulier.

Une machine de 100 W n'est pas nécessairement capable de fournir n'importe quelle quantité d'énergie dans un délai arbitrairement court. Si elle fournit effectivement 100 W de façon constante pendant 15 s, elle transmet 1 500 J. Si la puissance indiquée est seulement sa valeur nominale, il faut connaître la puissance réellement délivrée au cours de l'opération. Dans tous les calculs, indique d'abord quel transfert est étudié, puis la durée et les unités.`],
 ['Puissance instantanée : relier la force au mouvement',`Une moyenne masque les variations au cours du temps. Avec une masse de 60 kg et un gain de hauteur de 3 m, on obtient mgh = 1 765,8 J. En douze secondes, la moyenne de puissance utile sur le trajet entier vaut environ 147 W. Si ces douze secondes comportent une interruption de quatre secondes, il ne reste que 8 s de montée ; la moyenne pendant ces huit secondes vaut environ 221 W. Les deux résultats sont corrects. Aucun ne donne la puissance maximale, car le mouvement pendant les phases actives peut être irrégulier.

On peut découper le mouvement en intervalles de plus en plus courts. Entre t et t + Δt, la puissance moyenne s'écrit ΔW/Δt. Lorsque cette durée tend vers zéro et que le transfert est dérivable, le quotient tend vers P(t) = dW/dt. C'est la puissance instantanée. Pour une force appliquée à un point matériel, son travail élémentaire est le produit scalaire de la force et du déplacement élémentaire : dW = F⃗ · dr⃗. En divisant par dt, on obtient P = F⃗ · v⃗, car v⃗ = dr⃗/dt. Cette relation vaut dans un référentiel choisi, pour la vitesse du point où la force s'applique. [1,6]

Le produit scalaire se développe sous la forme P = F v cos θ. Une traction de 50 N appliquée à un chariot avançant à 2 m/s délivre 100 W lorsqu'elle est parallèle et de même sens. À 60° par rapport à la vitesse, elle ne délivre que 50 W : seul le déplacement dans la direction de la force contribue. Si elle est perpendiculaire, P = 0. Si elle est opposée, P = −100 W. Le signe négatif signifie que cette force retire de l'énergie mécanique au mobile ; il ne signifie pas que l'énergie ou la vitesse de l'objet sont négatives.

Prenons un cycle idéal sur une route horizontale à vitesse constante de 5 m/s. La traction vers l'avant vaut 30 N, les résistances vers l'arrière 30 N. La première fournit 150 W et les secondes −150 W. La puissance résultante des forces vaut zéro : l'énergie cinétique du modèle ponctuel ne varie pas. Pourtant, le moteur doit bien délivrer une puissance mécanique pour compenser les résistances. C'est pourquoi « vitesse constante » n'est pas synonyme de « pas de transfert énergétique ».`],
 ['Lire une courbe et retrouver une énergie',`La puissance peut être visualisée de deux manières complémentaires. Si l'on représente le travail cumulé W(t) sur un graphique dont l'abscisse est le temps, sa pente locale est la puissance instantanée. Une droite ascendante correspond à une puissance positive constante. Une courbe horizontale signifie qu'aucun travail supplémentaire n'est transféré par la force considérée. Une pente plus forte correspond à un transfert plus rapide. Une portion décroissante traduit un travail négatif : le transfert énergétique est orienté dans l'autre sens.

Si l'on représente directement P(t), le travail entre t₁ et t₂ est l'aire algébrique comprise entre la courbe et l'axe du temps. En notation mathématique, W = ∫ de t₁ à t₂ P(t) dt. Même si tu ne maîtrises pas encore les intégrales, tu peux commencer avec des rectangles et des triangles : la largeur est exprimée en secondes, la hauteur en watts ; leur produit est donc en joules. Les portions situées sous l'axe sont soustraites, et non additionnées en valeur absolue. Cette propriété découle du fait que P est le taux de variation du travail. [1]

Exemple simulé : un actionneur délivre 120 W pendant les quatre premières secondes, puis 0 W pendant deux secondes, puis 60 W pendant quatre secondes. Les trois transferts sont 480 J, 0 J et 240 J. Le travail total vaut 720 J ; la durée totale, dix secondes ; la puissance moyenne vaut 72 W, alors que le maximum du profil proposé est 120 W. La moyenne arithmétique des trois niveaux serait 60 W : elle est incorrecte parce que ces niveaux ne durent pas aussi longtemps. Il faut pondérer chaque niveau par sa durée. Les deux nombres 720 J et 72 W répondent à des questions différentes.

Dans un second scénario simulé, la puissance augmente linéairement de 0 à 100 W en cinq secondes, puis reste à 100 W durant trois secondes. La première aire est un triangle de 5 × 100/2 = 250 J ; la seconde est un rectangle de 3 × 100 = 300 J. Le transfert total vaut 550 J et sa moyenne 68,75 W. Pour une courbe mesurée et irrégulière, on peut approcher l'aire en additionnant des trapèzes entre points consécutifs. Plus la cadence d'échantillonnage est faible, plus on risque d'ignorer des pics étroits. Le calcul numérique ne remplace donc pas une réflexion sur la qualité des mesures.`],
 ['Bilans de conversion : puissance absorbée, utile et rendement',`Une machine réelle échange plusieurs formes d'énergie avec son environnement. Supposons qu'un moteur reçoit une puissance électrique P_entrée, livre une puissance mécanique P_utile à son arbre et dissipe de l'énergie sous forme de chaleur et d'autres transferts non recherchés. En régime stationnaire, lorsque son stockage interne d'énergie ne varie pas, P_entrée = P_utile + P_pertes. Si la température ou la vitesse de rotation change, une partie de l'énergie peut momentanément s'accumuler dans le système ; il faut ajouter le taux de variation de cette énergie stockée au bilan.

Le rendement énergétique η, lettre grecque êta, rapporte ce que l'on souhaite obtenir à ce que l'on a fourni. Sur un intervalle donné, η = E_utile/E_entrée. En régime stable, ou pour des puissances moyennes calculées sur le même intervalle et représentant ces mêmes transferts, on peut écrire η = P_utile/P_entrée. Il s'agit d'un rapport sans unité, souvent exprimé en pourcentage. Il est indispensable de définir le service attendu : l'énergie dissipée sous forme de chaleur constitue une perte pour un moteur de traction, mais peut être le résultat utile d'un chauffage électrique.

Imaginons un treuil qui absorbe 250 W et transmet 200 W à la charge en régime stable. Les pertes sont 50 W et le rendement vaut 200/250 = 0,80, soit 80 %. Pendant trente secondes, le transfert utile est 6 000 J, l'énergie reçue 7 500 J et la différence 1 500 J. Si l'on connaît au contraire la puissance utile demandée et le rendement de 80 %, on trouve la puissance absorbée en divisant par 0,80 : pour 200 W utiles, 250 W doivent entrer. Multiplier 200 W par 0,80 conduirait à une puissance d'entrée inférieure à la sortie, ce qui contredirait le modèle sans déstockage.

Le rendement ne dit pas tout de la performance. Un moteur efficace peut délivrer peu de puissance ; un moteur plus puissant peut gaspiller davantage d'énergie. Un rendement indiqué à une charge donnée ne s'applique pas nécessairement à toutes les vitesses. Au démarrage, à l'arrêt ou en récupération, les flux et les conventions de signe peuvent changer. Une comparaison honnête impose les mêmes conditions d'utilisation et la même définition de l'énergie utile.`],
 ['Rotation : couple, vitesse angulaire et puissance à l’arbre',`Pour décrire une action tournante, on utilise le moment d'une force, appelé couple lorsqu'il s'agit notamment de caractériser la transmission de rotation. Autour d'un axe fixe, notons τ le couple signé selon l'orientation de cet axe, et ω la vitesse angulaire signée. Le travail élémentaire vaut dW = τ dθ, où θ représente cette fois un angle de rotation exprimé en radians. En divisant par le temps, on obtient P = τω. Le résultat est une puissance, et non un couple : τ se mesure en N·m et ω en rad/s. Le radian est un rapport de longueurs, sans dimension physique. [2]

On peut retrouver cette formule à partir de la translation. Imagine une force tangentielle appliquée à la périphérie d'un disque de rayon r. Pour une rotation élémentaire dθ, son point d'application parcourt une longueur r dθ. Avec une force tangentielle F_t, le travail vaut F_t r dθ. Or le produit F_t r est précisément le moment autour de l'axe ; lorsque la vitesse tangentielle vaut rω, la puissance est F_t rω = τω. Une composante radiale ne fournit pas de travail instantané dans ce modèle à axe fixe.

Exemple : un arbre tourne à 120 tours par minute et reçoit un couple de 3 N·m dans son sens de rotation. Convertis d'abord 120 tr/min en 2 tr/s, puis multiplie par 2π radians par tour : ω = 4π ≈ 12,57 rad/s. On obtient P = 3 × 12,57 ≈ 37,7 W. Utiliser directement 120 dans le produit donnerait 360, un résultat erroné dont les unités ne conviendraient pas. Un arbre qui ne tourne pas peut exercer un couple, mais la puissance mécanique délivrée à cet arbre vaut zéro à cet instant.

Un réducteur idéal divise la vitesse de sortie par quatre et multiplie le couple par quatre : il conserve la puissance. Avec 3 N·m et 12,57 rad/s à l'entrée, on obtiendrait 12 N·m et 3,14 rad/s en sortie. Un réducteur réel dissipe une partie de la puissance et ne peut pas dans ces conditions conserver les 37,7 W utiles. Les couples et les vitesses doivent toujours appartenir au même axe ou à la même interface mécanique ; les mélanger entre entrée et sortie donnerait un bilan fictif. Cette règle est fondamentale lorsqu'on dimensionne une transmission.`],
 ['Électricité : distinguer watts, wattheures et énergie',`Dans un circuit continu, une différence de potentiel U mesurée aux bornes d'un récepteur représente l'énergie transférée par unité de charge. Le courant I représente la charge qui traverse une section par unité de temps. Dans la convention récepteur, lorsque le courant entre par la borne de potentiel supérieur, le produit P = UI donne une puissance électrique reçue positive. Le volt multiplié par l'ampère donne un watt. Une alimentation de 12 V délivrant 2 A à un récepteur fournit donc 24 W dans ce modèle. Pour un moteur en particulier, cette puissance électrique n'est pas la puissance mécanique à l'arbre. [5]

Les mesures peuvent varier au cours d'une utilisation. Si un appareil électrique absorbe 24 W pendant une demi-heure à puissance constante, il reçoit 24 × 1 800 = 43 200 J. On peut exprimer la même énergie en wattheures : 12 Wh. Par définition 1 Wh = 3 600 J ; 1 kWh = 3,6 MJ. Un kilowatt est en revanche une puissance de 1 000 W, pas une énergie. Un compteur facturant une énergie au kWh cumule les transferts de puissance dans le temps. Un radiateur idéal de 1 000 W utilisé deux heures reçoit 2 kWh, tandis qu'un appareil idéal de 2 000 W utilisé une demi-heure reçoit 1 kWh.

Il faut éviter de multiplier des moyennes indépendantes lorsqu'une tension et un courant varient conjointement. Le transfert sur une durée se déduit de l'intégrale du produit instantané u(t)i(t). En courant alternatif sinusoïdal, le produit des valeurs efficaces de tension et de courant exprime une puissance apparente ; la puissance active dépend également du déphasage pour une charge linéaire. Les circuits alternatifs seront étudiés ultérieurement : la formule continue UI ne doit pas être transposée sans établir les conditions.

Un appareil portant l'indication de 24 W n'est pas forcément en train de recevoir 24 W. La valeur peut caractériser un fonctionnement nominal, une limite ou un point de service. Pour estimer une énergie effectivement utilisée, on a besoin de la puissance observée, du temps et, éventuellement, des phases de veille. On doit également préciser si l'on raisonne sur l'entrée électrique, la sortie mécanique ou les deux. Toutes ces grandeurs peuvent être exprimées en watts mais ne représentent pas le même transfert.`],
 ['Document de recherche : une éolienne de référence de 5 MW',`Nous allons appliquer le cours à un rapport technique publié en 2009 par Jason Jonkman, Sandy Butterfield, Walt Musial et George Scott au National Renewable Energy Laboratory (NREL). Le rapport propose un modèle de référence d'éolienne offshore afin que différentes équipes puissent comparer leurs simulations. Les chercheurs ne décrivent pas une mesure de production électrique réalisée sur une machine particulière ; ils définissent des paramètres communs pour des études numériques. Le tableau 5-1 donne une vitesse nominale du rotor de 12,1 tr/min, une vitesse nominale de la génératrice de 1 173,7 tr/min, un rapport de multiplication de vitesse de 97 et un rendement de génératrice de 94,4 %. Dans l'analyse de commande, chapitre 7, figure aussi une puissance mécanique nominale de 5,296610 MW. [4]

Reconstituons le bilan. Arrondissons cette entrée mécanique à 5,30 MW. En appliquant le rendement de 0,944 au point nominal, la puissance électrique obtenue est voisine de 5,00 MW. La différence est proche de 0,30 MW. Ce calcul ne donne pas les pertes de toute l'installation offshore : il concerne le modèle de conversion décrit, avec une transmission supposée sans pertes de frottement dans le rapport. Il ne faut donc pas interpréter ce rendement comme une proportion de toute l'énergie cinétique traversant la surface balayée par le rotor.

Pour la vitesse de l'arbre lent, ω = 12,1 × 2π/60 ≈ 1,267 rad/s. Avec une puissance mécanique voisine de 5,30 millions de watts, le couple équivalent vaut environ 4,18 millions de N·m, ce qui illustre l'importance de la rotation lente et du couple élevé. L'arbre rapide tourne environ 97 fois plus vite et, en négligeant les pertes de transmission, le couple y est environ 97 fois plus faible. La puissance reste la même dans cette transmission idéale. Il s'agit de valeurs calculées à partir de paramètres publiés, non de mesures indépendantes.

La valeur de 5 MW est une puissance nominale. Si le modèle fournissait effectivement cette puissance pendant une heure entière, il produirait 5 MWh d'énergie. Une estimation annuelle exigerait les vitesses du vent, les limites de fonctionnement, la commande, les indisponibilités et des données temporelles. Le rapport emploie notamment des simulations avec vent uniforme et stationnaire pour une partie de l'analyse ; un site réel présente des variations et turbulences. Cette différence entre un point nominal, un modèle et une observation réelle est essentielle pour interpréter une étude scientifique. Tu disposes ici de toutes les données nécessaires aux calculs ; la consultation du rapport est réservée à l'approfondissement.`],
 ['Mesurer, comparer et critiquer une puissance',`Pour déterminer une puissance mécanique de levage moyenne, on peut estimer la masse déplacée, le gain de hauteur et la durée. L'expérience doit être pensée avant le calcul : que désigne le système, le démarrage et le ralentissement font-ils partie de la mesure, mesure-t-on une différence de hauteur ou une longueur de trajet ? Une hauteur de trois mètres sur une rampe de six mètres ne signifie pas qu'il faut multiplier le poids par six. Pour le travail contre la pesanteur, seul le gain d'altitude importe. Pour le travail des résistances au mouvement, c'est une autre histoire. Avec des frottements, leur travail dépend notamment de la force de résistance et du trajet.

Supposons une petite charge de 2,00 kg élevée de 0,80 m en 4,00 s. La puissance utile moyenne vaut environ 3,92 W. Les valeurs sont fictives. Si le temps est seulement connu entre 3,90 et 4,10 s, tandis que masse et hauteur sont supposées exactes pour isoler l'effet du chronométrage, le résultat est compris approximativement entre 3,83 et 4,02 W. La mesure la plus courte donne la puissance la plus grande. Dans une expérience réelle, il faudrait également évaluer les erreurs de masse, de hauteur et la validité de l'hypothèse de vitesse initiale et finale comparable.

Pour obtenir une puissance instantanée, il faut des mesures synchronisées de force et de vitesse, ou, sur un arbre, de couple et de vitesse angulaire. Le produit de deux signaux décalés temporellement peut fabriquer un résultat qui ne représente aucun instant réel. Le calcul d'une moyenne à partir d'un graphique dépend aussi de la fréquence des acquisitions ; un capteur lent peut manquer une pointe de puissance. On ne doit pas déduire une valeur maximale d'un simple travail total et de la durée sans information supplémentaire. Une méthode expérimentale explique où, quand et comment les grandeurs sont mesurées.

Enfin, confronte les unités et les ordres de grandeur. Une force de cinq newtons appliquée à une vitesse de deux mètres par seconde ne devrait pas donner des kilowatts. Un résultat annoncé de 120 % de rendement invite à vérifier le système, les signes et un éventuel déstockage d'énergie. L'erreur n'est pas nécessairement dans l'arithmétique : elle peut se situer dans la définition du problème. Cette vigilance distingue une application mécanique d'une véritable démarche de physicien.`],
 ['Synthèse : choisir le bon modèle',`Pour résoudre un problème de puissance, commence par écrire le système et le transfert qui t'intéressent. Si l'énoncé fournit un travail et une durée, choisis P_moy = W/Δt. Si le mouvement et la force à un instant sont connus, choisis P = F⃗ · v⃗. Si l'action se fait autour d'un axe, utilise le couple et la vitesse angulaire de cet axe : P = τω. Pour un récepteur électrique en courant continu, P = UI. Si une puissance est constante et que tu cherches une énergie, multiplie par le temps ; si elle varie, cherche l'aire algébrique sous la courbe.

Vérifie ensuite que toutes les grandeurs utilisent des unités compatibles. Un tour n'est pas un radian, une minute n'est pas une seconde et un watt n'est pas un wattheure. Analyse le signe de chaque transfert avant de faire le bilan. Une force perpendiculaire à la vitesse ne travaille pas ; le travail net d'une force résultante renseigne sur la variation de l'énergie cinétique, pas sur tous les transferts individuels. Pour comparer une puissance d'entrée et une puissance utile, prends le même intervalle, délimite les frontières et vérifie si le stockage interne d'énergie change.

Tu peux maintenant interpréter un cas de fonctionnement plus complexe sans mémoriser une nouvelle formule pour chaque machine. Ce que nous avons construit est un principe commun : la puissance décrit la rapidité d'un transfert énergétique. Les méthodes de calcul dépendent de la nature du transfert et des informations disponibles. Entraîne-toi à expliquer avec tes propres mots pourquoi deux processus de même énergie peuvent avoir des durées et des pics de puissance différents, puis à justifier le choix de tes relations dans l'exercice et le séminaire. [1,2,5]`]
];

function installPhysicsPowerPilot(){
 const lesson=physique.find(l=>l.id==='puissance');
 if(!lesson?.physicsExplained||lesson.powerPilot)throw Error('Pilote puissance : base inattendue');
 const start=lesson.sections.length,previousStart=lesson.physicsExplained.start;
 // L'ancien cours expliqué reste dans les anciens passages avec ses identifiants intacts.
 lesson.sections.push(...physicsPowerPilotSections);
 lesson.physicsExplained={...lesson.physicsExplained,start};
 lesson.powerPilot={start,previousStart};
 lesson.physicsAnnualLab=auPhysicsLab('Durée pour transmettre 600 J','s',5,60,1,20,'Puissance moyenne utile','W',t=>600/t,30);
 lesson.revision=(lesson.revision??1)+1;
 lesson.goal='Calculer et interpréter puissance moyenne et instantanée, lire un bilan énergétique, distinguer énergie, travail et puissance, puis appliquer les modèles de translation, de rotation et de conversion.';
 lesson.prerequisite='Repères : forces, énergie cinétique, produit scalaire, vitesse et unités SI. La dérivée et la rotation sont reconstruites dans le cours ; les calculs fondamentaux ne nécessitent aucune lecture externe.';
 lesson.learningSummary='La puissance décrit un transfert d’énergie par unité de temps. Préciser le système, l’intervalle, les unités et les signes ; distinguer la moyenne du pic, la traction de la résultante et les puissances d’entrée et de sortie.';
 lesson.sources.push(
  ['BIPM','Le Système international d’unités, 9e édition, tableau des unités dérivées','2019, mise à jour 2026','https://www.bipm.org/fr/publications/si-brochure/','Définitions du joule et du watt, brochure en accès libre, CC BY 4.0.','français','18/12/2026'],
  ['J. Jonkman, S. Butterfield, W. Musial et G. Scott · NREL','Definition of a 5-MW Reference Wind Turbine for Offshore System Development · NREL/TP-500-38060','2009','https://docs.nlr.gov/docs/fy09osti/38060.pdf','Tableau 5-1 et chapitre 7 : paramètres nominaux et rendement du modèle. DOI 10.2172/947422. Rapport public, aucune figure reproduite.','anglais','18/12/2026'],
  ['OpenStax · Rice University','University Physics Volume 2 · 9.5 Electrical Energy and Power','2016','https://openstax.org/books/university-physics-volume-2/pages/9-5-electrical-energy-and-power','Puissance électrique et énergie, manuel ouvert.','anglais','18/12/2026'],
  ['OpenStax · Rice University','University Physics Volume 1 · 7.1 Work','2016','https://openstax.org/books/university-physics-volume-1/pages/7-1-work','Travail, produit scalaire et signe. Manuel ouvert.','anglais','18/12/2026'],
  ['OpenStax · Rice University','University Physics Volume 1 · 7.3 Work-Energy Theorem','2016','https://openstax.org/books/university-physics-volume-1/pages/7-3-work-energy-theorem','Lien entre travail total des forces et variation d’énergie cinétique. Manuel ouvert.','anglais','18/12/2026']
 );
 // Ne modifie ni les formulations ni les réponses du quiz : les tentatives historiques restent interprétables.
 const anchors=[1,5,2,2];
 lesson.quizComplement=lesson.quizComplement.map((row,i)=>[...row.slice(0,4),start+anchors[i]]);
 const existing=lesson.glossary||[];
 const terms=[['Puissance moyenne','Travail ou énergie transférée divisé par la durée considérée.'],['Puissance instantanée','Taux de transfert énergétique à un instant.'],['Watt','Unité SI de puissance, joule par seconde.'],['Wattheure','Unité d’énergie égale à 3 600 joules.'],['Rendement','Rapport entre énergie utile et énergie reçue sur un même intervalle.'],['Couple','Action mécanique de rotation ; le couple autour d’un axe est exprimé en N·m.'],['Vitesse angulaire','Variation de l’angle par unité de temps, généralement en rad/s.'],['Puissance nominale','Puissance spécifiée pour certaines conditions de fonctionnement.']];
 const seen=new Set(existing.map(([name])=>name.toLocaleLowerCase('fr')));
 lesson.glossary=[...existing,...terms.filter(([name])=>!seen.has(name.toLocaleLowerCase('fr')))];
 lesson.dossier+=' Le dossier intégré « Document de recherche : une éolienne de référence de 5 MW » présente les données, leur contexte et les calculs. Le rapport NREL [4] est facultatif pour le cours ; aucun téléchargement ni achat n’est requis pour les exercices.';
 lesson.research='À partir du dossier NREL intégré, refaire les calculs de vitesse angulaire, couple et conversion. En recherche facultative, ouvrir le rapport [4], comparer le tableau 5-1 avec les hypothèses du chapitre 7 et expliquer pourquoi ces paramètres de simulation ne sont pas un relevé de production annuelle.';
}

// Dessins originaux du pilote. Les dimensions du graphique et du bilan suivent les données du cours.
function powerFigure(section,paragraph){
 const ink='#183c49',green='#006c63',rust='#a13e20',mint='#b5e3d8',gold='#ffd59b';
 const line=(d,c=ink,w=2,fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"/>`;
 const box=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
 const label=(x,y,t,c=ink,s=15)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${s}" text-anchor="middle" font-weight="600">${t}</text>`;
 const arrow=(x,y,u,v,c=green)=>`<g transform="translate(${x} ${y}) rotate(${Math.atan2(v-y,u-x)*180/Math.PI})">${line('M0 0H'+Math.hypot(u-x,v-y),c,3)}${line('M-8 -4L0 0L-8 4',c,3).replace('<path', '<path transform="translate('+Math.hypot(u-x,v-y)+' 0)"')}</g>`;
 const fig=(name,title,art,caption)=>({name,title,caption,svg:`<svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 360 238" role="img" aria-label="${title}" font-family="DejaVu Sans, sans-serif"><title>${title}</title>${box(0,0,360,238,'#f3f8f6',14)}${art}</svg>`});
 switch(section+'-'+paragraph){
 case '0-0':{
  const lift=(x,time,power,c)=>`<g transform="translate(${x} 0)">${label(0,26,time,c,18)}
  ${line('M-55 168H55M-45 168V46H45V168','#78949a',3)}
  ${line('M0 46V66')}${box(-33,66,66,40,gold,3)}${line('M-33 66H33V106H-33Z')}
  ${label(0,91,'20 kg')}${arrow(0,157,0,115,c)}${label(0,193,power,c,17)}</g>`;
  return fig('levage','Deux caisses de 20 kg élevées de 3 m en 6 et 12 secondes',lift(82,'6 s','98,1 W',green)+lift(278,'12 s','49,05 W',rust)+line('M170 106H190M180 106V168M170 168H190')+box(159,125,42,24,'#f3f8f6')+label(180,143,'3 m')+label(180,222,'588,6 J pour chaque montée'), 'Le même travail en deux fois moins de temps demande deux fois plus de puissance moyenne.');
 }
 case '9-0':{
  const row=(y,left,right)=>box(10,y,168,38,mint,6)+label(94,y+24,left,ink,14)+arrow(185,y+19,209,y+19)+box(217,y,133,38,gold,6)+label(283,y+24,right,ink,14);
  return fig('synthese','Choix de la formule selon les données disponibles',
   label(94,24,'Données')+label(283,24,'Puissance')+
   row(35,'Travail et durée','W / Δt')+row(84,'Force et vitesse','F v cos θ')+
   row(133,'Couple et rotation','τ ω')+row(182,'Courant continu','U I'),
   'La première ligne donne une moyenne. Les trois suivantes relient des grandeurs prises au même instant. Dans chaque cas, vérifie que le résultat est en watts.');
 }
 case '2-2':
  return fig('traction','Traction de 50 N à 60 degrés par rapport au mouvement horizontal',
   box(26,144,74,34,gold,4)+line('M26 144H100V178H26Z')+line('M12 195H344','#78949a')+
   [42,84].map(x=>`<circle cx="${x}" cy="186" r="9" fill="${ink}"/>`).join('')+
   '<path d="M170 23V144" stroke="#799097" stroke-dasharray="4 4" stroke-width="2"/>'+
   arrow(100,144,170,23,rust)+arrow(100,144,170,144)+line('M138 144A38 38 0 0 0 119 111',ink)+
   label(154,119,'60°')+label(89,49,'50 N',rust,17)+label(243,139,'25 N utiles',green)+
   arrow(211,175,319,175,ink)+label(265,166,'2 m/s')+label(180,222,'25 N × 2 m/s = 50 W',green,17),
   'La flèche verte représente la projection de la traction sur la direction du mouvement. À 60°, seule la moitié des 50 N contribue à la puissance.');
 case '3-2':
  return fig('aire','Puissance en fonction du temps, avec deux rectangles de 480 et 240 joules',
   label(75,24,'P (W)')+box(52,42,112,132,mint)+box(220,108,112,66,gold)+
   line('M52 108H220','#9fb6ba',1)+line('M52 34V174H340')+line('M52 42H164V174H220V108H332',green,3)+
   label(27,48,'120')+label(31,113,'60')+label(108,96,'480 J',green,18)+label(276,147,'240 J',rust,17)+
   label(192,163,'0 J')+[0,4,6,10].map(t=>line('M'+(52+28*t)+' 174v5')+label(52+28*t,196,t)).join('')+
   label(309,221,'t (s)')+label(136,222,'720 J en 10 s',green,17),
   'De 4 à 6 s, la puissance est nulle. Ces deux secondes comptent dans la durée totale. Les aires colorées donnent 480 + 240 = 720 J, soit 72 W en moyenne.');
 case '4-2':
  return fig('rendement','Répartition des 250 W reçus par le treuil entre 200 W utiles et 50 W de pertes',
   label(180,31,'Puissance reçue',ink,16)+label(180,58,'250 W',ink,22)+line('M30 81V72H330V81')+
   box(30,91,240,59,green)+box(270,91,60,59,gold)+label(150,127,'200 W utiles','white',18)+label(300,126,'50 W',rust,15)+
   label(150,174,'80 %',green,18)+label(300,174,'20 %',rust,16)+label(300,195,'pertes',rust,14)+label(149,219,'η = 200 / 250 = 0,80'),
   'Chaque cinquième de la barre représente 50 W. Quatre cinquièmes servent au levage. Le dernier correspond aux pertes en régime stationnaire.');
 case '5-1':
  return fig('rotation','Force tangentielle au bord d’un disque et rayon perpendiculaire',
   '<circle cx="110" cy="128" r="75" fill="'+mint+'" stroke="'+green+'" stroke-width="2"/>'+
   line('M110 128V53M110 65H122V53')+arrow(110,53,298,53,rust)+label(231,35,'Force tangentielle',rust,15)+
   label(83,95,'r',ink,18)+line('M140 145A35 35 0 0 1 80 145',green,3)+line('M79 155L80 145L90 149',green,3)+
   '<circle cx="110" cy="128" r="5" fill="'+ink+'"/>'+label(110,190,'ω',green,19)+
   label(266,109,'Couple')+label(266,135,'τ = r × Fₜ',green,18)+label(266,172,'Puissance')+label(266,198,'P = τ × ω',green,18),
   'Au sommet du disque, la force est perpendiculaire au rayon. En un petit angle dθ, son point d’application parcourt r dθ. Cela explique le facteur r dans le couple.');
 case '7-2':{
  const blade=a=>`<g transform="rotate(${a} 69 84)">${line('M69 84Q53 49 69 13Q75 45 74 75Z',green,1,mint)}</g>`;
  return fig('eolienne','Éolienne de référence, de la rotation lente du rotor à la génératrice',
   line('M64 87L57 167H81L73 87Z',ink,2,'#d3e2e2')+line('M24 168H114M20 175Q35 169 50 175T80 175T110 175',green)+
   line('M69 84H142',ink,7)+[0,120,240].map(blade).join('')+'<circle cx="69" cy="84" r="8" fill="'+green+'"/>'+
   box(142,59,70,50,gold,6)+label(177,90,'× 97',rust,18)+arrow(214,84,252,84)+box(256,59,86,50,green,6)+label(299,90,'94,4 %','white',16)+
   label(177,43,'Engrenages',ink,13)+label(298,43,'Génératrice',ink,13)+label(183,139,'1 173,7 tr/min',ink,14)+
   line('M232 91V120H183',ink,1)+arrow(299,114,299,158)+label(299,181,'5 MW',green,19)+label(72,200,'12,1 tr/min')+label(180,225,'Modèle NREL · régime nominal',ink,14),
   'Le multiplicateur augmente la vitesse de rotation dans un rapport de 97. La génératrice reçoit environ 5,30 MW mécaniques et livre 5 MW électriques au régime nominal du modèle [4].');
 }
 }
}
function powerFigureMarkup(lesson,section,paragraph){
 if(!lesson.powerPilot)return '';
 const f=mechanicsReadings[lesson.id]?mechanicsFigure(lesson.id,section,paragraph):lesson.id==='moments'?momentFigure(section,paragraph):powerFigure(section,paragraph);
 return f?`<figure class="power-figure" data-power-figure="${f.name}">${f.svg}<figcaption>${f.caption}</figcaption></figure>`:'';
}

// Chaque entrée associe une question, une relation, une interprétation et un piège.
const powerSteps=[
 ['Que change la durée du trajet ?',5,'Même charge · même hauteur','Les deux caisses gagnent autant d’énergie potentielle. La plus rapide la reçoit en deux fois moins de temps.','Choisis le système avant de comparer deux puissances.','Confondre la consommation du moteur avec l’énergie reçue par la caisse.'],
 ['Calculer une puissance moyenne',7,'Pₘₒᵧ = W / Δt','W désigne le travail en joules et Δt la durée en secondes. Le résultat est une puissance en watts.','À travail égal, doubler la durée divise la puissance moyenne par deux.','Lire le W du travail comme une unité. Dans 30 W, le W désigne le watt.'],
 ['Pourquoi la direction compte-t-elle ?',6,'P = F × v × cos θ','F est la force en newtons, v la vitesse en m/s et θ l’angle entre les deux vecteurs.','La composante parallèle à la vitesse détermine le signe de la puissance.','Déduire la puissance maximale à partir de la seule moyenne.'],
 ['Lire une énergie sur une courbe',6,'W = Σ Pᵢ × Δtᵢ','Pour des paliers, multiplie chaque puissance Pᵢ par sa durée Δtᵢ, puis additionne les travaux signés.','Sur une courbe de puissance, les aires représentent des énergies.','Oublier les pauses dans la durée totale ou donner le même poids à des durées différentes.'],
 ['Où passe l’énergie du moteur ?',6,'η = Énergie utile / Énergie reçue','Le rendement η compare deux énergies mesurées sur le même intervalle. Il est sans unité.','À régime stable, 250 W reçus et 200 W utiles laissent 50 W de pertes.','Multiplier la puissance utile par le rendement pour retrouver la puissance absorbée. Il faut diviser.'],
 ['Passer de la force au couple',7,'P = τ × ω','Le couple τ est exprimé en N·m et la vitesse angulaire ω en rad/s.','Mesure le couple et la vitesse sur le même arbre.','Utiliser directement des tours par minute. Multiplie par 2π puis divise par 60.'],
 ['Distinguer watts et wattheures',5,'P = U × I','En courant continu, la tension U en volts multipliée par le courant I en ampères donne la puissance en watts.','Un appareil de 24 W alimenté pendant une demi-heure à cette puissance reçoit 12 Wh.','Prendre la puissance nominale pour une mesure permanente.'],
 ['Interpréter les données d’une éolienne',9,'5,30 MW × 0,944 ≈ 5,00 MW','Au point nominal du modèle, la génératrice convertit 94,4 % de la puissance mécanique reçue en puissance électrique.','Une puissance nominale décrit un point de fonctionnement.','Extrapoler une production annuelle sans données sur le vent et les arrêts.'],
 ['Quelle précision peut-on annoncer ?',6,'Pₘₒᵧ = m × g × h / Δt','Pour un levage, m est la masse, g l’accélération de la pesanteur, h le gain de hauteur et Δt la durée.','Teste les deux bornes de la durée pour encadrer la puissance utile.','Remplacer le gain de hauteur par la longueur de la rampe.'],
 ['Choisir sa méthode',5,'1 W = 1 J/s','Le watt mesure la rapidité du transfert. Le joule en mesure la quantité.','Nomme le système, précise la durée et vérifie les unités avant de conclure.','Assimiler un travail total nul à une absence de transferts individuels.']
];
const powerEssential=[0,1,2,3,5,9];
const powerDeeper={'0-2':'Organisation du chapitre','1-4':'Limites de la puissance nominale','2-1':'Démontrer la formule instantanée','3-3':'Intégrer une rampe de puissance','4-3':'Comparer deux moteurs','5-1':'Démontrer la relation de rotation','6-2':'Cas du courant alternatif','7-3':'Du modèle à la production réelle','8-2':'Synchroniser les capteurs','9-2':'Préparer le séminaire'};
const powerExample={
 '1-2':['Calculer le travail de levage','20 × 9,81 × 3 = 588,6 J','Comparer les deux durées','588,6 ÷ 6 = 98,1 W et 588,6 ÷ 12 = 49,05 W'],
 '3-2':['Additionner les aires','120 × 4 + 0 × 2 + 60 × 4 = 720 J','Diviser par la durée totale','720 ÷ 10 = 72 W'],
 '5-2':['Convertir la vitesse','120 ÷ 60 = 2 tr/s, soit 4π rad/s','Appliquer le couple','3 × 4π ≈ 37,7 W']
};
function powerSequence(lesson,i,cite,offline=false){
 const cfg=mechanicsReadings[lesson.id],moments=lesson.id==='moments';
 const [title,minutes,formula,meaning,take,trap]=(cfg?.steps||(moments?momentSteps:powerSteps))[i];
 const start=lesson.physicsExplained.start;
 const [heading,body]=lesson.sections[start+i];
 const blocks=body.split('\n\n').map((p,j)=>{
  const key=i+'-'+j,more=(cfg?.deep||(moments?momentDeep:powerDeeper))[key],steps=(cfg?.examples||(moments?momentExamples:powerExample))[key];
  const parts=p.split(/(?<=[.!?]) (?=[A-ZÀÉÈÎÇ])/u);
  const prose=parts.map((part,k)=>`<span${k&&k%2===0?' class="power-break"':''}>${cite(e(part))}</span>`).join(' ');
  let text=`<p data-power-paragraph="${key}" tabindex="-1">${prose}</p>`;
  if(steps&&j>0){
   const items=[0,2].map(n=>`<li><strong>${steps[n]}</strong><br>${steps[n+1]}</li>`).join('');
   text=`<ol class="power-calculation">${items}</ol><details class="power-extra"><summary>Lire le raisonnement complet</summary>${text}</details>`;
  }
  if(more)text=`<details class="power-extra"><summary>${more}</summary>${text}</details>`;
  const relation=j===0?`<aside class="power-rule"><strong>${formula}</strong>${meaning}</aside>`:'';
  return text+relation+powerFigureMarkup(lesson,i,j);
 }).join('');
 const research=i!==7?'':moments?`<aside data-power-research><strong>Enquête sur les balances</strong><p>Propose un protocole pour séparer un défaut de zéro et un déséquilibre de charge. Compare tes hypothèses avec les exemples de statique ${cite('[4]')}.</p></aside>`:`<aside data-power-research><strong>Enquête sur le rapport NREL</strong><p>Retrouve dans le tableau 5-1 deux données de conception. Quel relevé faudrait-il ajouter pour estimer la production d’un mois ? Explique comment tu traiterais les périodes d’arrêt. ${cite('[4]')}</p></aside>`;
 return `<details class="power-step" data-power-step="${i}" ${i===0?'open':''}>
 <summary>${i+1}. ${title} <small>≈ ${minutes} min</small></summary>
 <h3 id="lesson-section-${start+i}" tabindex="-1">${e(heading)}</h3>
 ${blocks}${research}<aside class="power-take"><strong>À retenir</strong> ${take}</aside>
 <aside class="power-trap"><strong>Erreur fréquente</strong> ${trap}</aside>
 ${offline?'':`<button type="button" data-power-next="${i}">Suite</button>`}</details>`;
}
function bindPowerReading(view,lesson,resume){
 const root=view.querySelector('[data-physics-explained]');
 const steps=[...root.querySelectorAll('.power-step')];
 const cfg=mechanicsReadings[lesson.id],moments=lesson.id==='moments',sequence=cfg?.steps||(moments?momentSteps:powerSteps),essential=cfg?[0,1,2,3,4,5]:moments?[0,1,2,3,4,6]:powerEssential;
 const key=cfg?'auPhysicsReading.'+lesson.id:moments?'auMomentsReading.v1':'auPowerReading.v1',button=view.querySelector('[data-power-resume]');
 const paragraphs=[...root.querySelectorAll('[data-power-paragraph],.power-calculation,.power-figure,.power-rule,.power-take,.power-trap')];
 for(const el of paragraphs)if(!el.dataset.powerParagraph){
  el.dataset.powerParagraph=el.closest('.power-step').dataset.powerStep+'-'+(el.dataset.powerFigure||el.className);
  el.tabIndex=-1;
 }
 let saved;
 try{saved=JSON.parse(localStorage.getItem(key));}catch{}
 const target=()=>paragraphs.find(p=>p.dataset.powerParagraph===saved?.id);
 function refresh(){
  const p=target();
  button.hidden=!p;
  if(p)button.textContent='Reprendre · '+sequence[Number(p.closest('.power-step').dataset.powerStep)][0];
 }
 function restore(){
  const p=target();
  if(!p)return;
  for(let el=p.parentElement;el;el=el.parentElement)if(el.tagName==='DETAILS')el.open=true;
  p.focus({preventScroll:true});
  window.scrollBy({top:p.getBoundingClientRect().top+(Number(saved.fraction)||0)*p.offsetHeight-innerHeight*.25,behavior:'instant'});
 }
 function record(){
  const y=innerHeight*.25;
  if(!root.isConnected||root.getBoundingClientRect().top>y||steps.at(-1).getBoundingClientRect().bottom<y)return;
  const visible=paragraphs.filter(p=>!p.closest('details:not([open])')&&p.getClientRects().length);
  const p=visible.filter(el=>el.getBoundingClientRect().top<=y).at(-1)||visible[0];
  if(!p)return;
  saved={id:p.dataset.powerParagraph,fraction:Math.min(.95,Math.max(0,(y-p.getBoundingClientRect().top)/p.offsetHeight))};
  try{localStorage.setItem(key,JSON.stringify(saved));}catch{}
  refresh();
 }
 refresh();
 button.onclick=restore;
 const choices=[...view.querySelectorAll('[data-path-choice]')];
 const bar=view.querySelector('.power-switch');
 const quick=[...bar.querySelectorAll('[data-power-choice]')];
 const level=()=>choices.findIndex(b=>b.getAttribute('aria-pressed')==='true');
 const prompts=cfg?cfg.prompts:moments?momentPrompts:[
  'Quelles mesures permettraient de comparer les consommations électriques des deux monte-charges ?',
  'Le calcul reste-t-il valable si la caisse arrive avec une vitesse supérieure à celle du départ ? Distingue travail utile et travail de traction.',
  'Quels profils de vitesse différents pourraient produire la même puissance moyenne sur douze secondes ?',
  'Un relevé toutes les deux secondes suffit-il pour repérer une pointe de puissance de 0,1 seconde ? Justifie avec un exemple.',
  'Comment vérifier expérimentalement que le moteur ne stocke plus d’énergie au moment de la mesure ?',
  'Quelles mesures aux deux extrémités du réducteur permettraient d’estimer ses pertes ?',
  'Comment mesurer l’énergie reçue si la tension et le courant varient simultanément ?',
  null,
  'Quelle autre mesure faudrait-il encadrer si la hauteur était connue à deux centimètres près ?',
  'Choisis deux méthodes indépendantes pour estimer la puissance de levage et explique un écart possible.'
 ];
 for(const [i,step] of steps.entries()){
  if(!prompts[i])continue;
  const question=document.createElement('aside');
  question.dataset.powerQuestion='';
  question.innerHTML='<strong>Question de recherche</strong>'+e(prompts[i]);
  step.querySelector('[data-power-next]').before(question);
 }
 function switchHere(i){
  if(i===level()||choices[i].disabled)return;
  // Rester sur le même élément malgré les changements de hauteur en amont.
  const line=bar.getBoundingClientRect().bottom+12;
  const candidates=[...root.querySelectorAll('summary,h3,[data-power-paragraph],.power-figure,.power-rule,.power-take,.power-trap,.power-calculation,button[data-power-next]')];
  const anchor=candidates.find(el=>{
   const container=el.matches('summary')?el.parentElement.parentElement:el;
   if(container.closest('details:not([open])')||!el.getClientRects().length)return false;
   const box=el.getBoundingClientRect();
   return box.bottom>line&&box.top<innerHeight;
  });
  const fallback=anchor?.closest('.power-extra')?.querySelector('summary');
  const top=anchor?.getBoundingClientRect().top;
  choices[i].click();
  if(!anchor)return;
  // Laisser Chromium appliquer son ancrage natif avant de corriger le décalage résiduel.
  const scrollOrigin=window.scrollY;
  const node=!anchor.closest('.power-extra:not([open])')?anchor:fallback;
  if(node)window.scrollTo({top:scrollOrigin+node.getBoundingClientRect().top-(node===anchor?top:line),behavior:'instant'});
  record();
 }
 quick.forEach((b,i)=>{
  b.disabled=choices[i].disabled;
  b.onclick=()=>switchHere(i);
 });
 function adjust(){
  const chosen=level();
  quick.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===chosen)));
  root.querySelectorAll('[data-power-question]').forEach(q=>q.hidden=chosen!==2);
  view.querySelector('[data-power-route]').textContent=cfg?['Essentiel · 6 séquences et schémas','Universitaire · 6 séquences et 5 approfondissements','Recherche · 6 séquences et 6 questions d’enquête'][chosen]:moments?['Essentiel · 6 séquences · environ 34 min','Universitaire · 8 séquences avec les démonstrations','Recherche · 8 séquences et une enquête expérimentale'][chosen]:[
   'Essentiel · 6 séquences · environ 36 min',
   'Universitaire · 10 séquences avec les démonstrations',
   'Recherche · 10 séquences et une enquête sur le rapport NREL'
  ][chosen];
  if(!cfg)root.querySelector('[data-power-research]').hidden=chosen!==2;
  for(const [i,step] of steps.entries()){
   step.classList.toggle('power-optional',!chosen&&!essential.includes(i));
   for(const extra of step.querySelectorAll('.power-extra'))extra.open=chosen>0;
   const next=chosen?i+1:essential.find(n=>n>i);
   const advance=step.querySelector('[data-power-next]');
   advance.textContent=steps[next]?'Suite · '+sequence[next][0]:'Vérifier ma compréhension';
   advance.onclick=()=>{
    if(steps[next])step.open=false;
    jumpToStudySection(steps[next]?'lesson-section-'+(lesson.physicsExplained.start+next):'physics-check');
   };
  }
 }
 adjust();
 choices.forEach(b=>b.addEventListener('click',adjust));
 if(resume&&target())restore();
 return record;
}

const momentSections=[
 [
  "Une batterie change de place",
  "Un petit robot porte une batterie que l’on peut faire coulisser entre les roues arrière et les roues avant. On glisse une balance sous chaque essieu. Quand on avance la batterie, la balance avant indique davantage et la balance arrière indique moins. Pourtant, personne n’a ajouté ni retiré de pièce. Quelle grandeur la batterie a-t-elle modifiée pour que les deux instruments s’en aperçoivent ?\n\nAvant tout calcul, imagine une planche que deux personnes tiennent par les extrémités. Une troisième dépose un sac au milieu. Par symétrie, chacune des deux premières personnes supporte la moitié du poids ajouté. Déplace maintenant le sac jusqu’à une main. La personne de ce côté sent presque toute la charge. L’autre main reste en place, mais son effort diminue. La position du sac a changé la façon dont le poids tend à faire tourner la planche autour de chaque main.\n\nRemplaçons les mains par deux appuis et le sac par une batterie. Les balances mesurent chacune une force de contact. Sur une balance graduée en kilogrammes, l’affichage habituel représente une masse équivalente. Pour travailler en newtons, multiplie cette indication par l’accélération locale de la pesanteur, environ 9,81 m/s². Dans les exemples qui suivent, les forces sont déjà données en newtons.\n\nNous chercherons d’abord à prévoir les lectures des balances. Nous ferons ensuite le chemin inverse pour localiser le centre de masse sans démonter le robot. À la fin du cours, tu pourras expliquer pourquoi une roue motrice peut perdre de l’adhérence alors même que la masse totale du véhicule reste identique."
 ],
 [
  "Dessiner les actions extérieures",
  "Regarde le châssis de profil, l’arrière à gauche. Appelons A le contact arrière et B le contact avant. La distance horizontale entre les deux vaut L. Une verticale passant par le centre de masse G coupe la ligne AB à la distance x de A. Ce choix d’origine doit accompagner chaque valeur de position. Dire « à cinq centimètres » ne permet aucun calcul tant que l’on ignore depuis quel appui on mesure.\n\nIsole le robot entier, batterie et roues comprises. Dans un champ de pesanteur pratiquement uniforme, les poids des pièces ont le même effet global qu’une force unique P dirigée vers le bas et appliquée en G. L’action de la batterie sur son support appartient aux interactions internes du système choisi. Si tu ajoutes cette action au poids total, tu comptes deux fois sa contribution.\n\nLe sol pousse le robot vers le haut en A et en B. Nous notons ces réactions normales Rₐ et Rᵦ. Sur le dessin du robot isolé, les deux flèches montent. Les forces vers le bas exercées par les roues sur les balances figureraient sur un dessin des balances elles-mêmes. Cette distinction permet d’éviter une erreur classique qui consisterait à annuler chaque réaction par son action réciproque. [3]\n\nNous supposons un sol horizontal, un châssis rigide, deux contacts actifs et aucune autre action extérieure que le poids et ces réactions. Chaque appui représente ici un essieu entier. Le dessin de profil ne fournit aucune information sur la répartition entre roues gauche et droite. Pour la déterminer, il faudrait notamment connaître la position latérale du centre de masse et la façon dont la suspension se déforme."
 ],
 [
  "Trouver le vrai bras de levier",
  "Imagine une clé qui serre un écrou. Pousse son extrémité dans le prolongement du manche. Même avec un effort important, tu tournes difficilement l’écrou. Sans déplacer ta main, pousse maintenant perpendiculairement au manche. L’effet de rotation devient maximal pour cette même intensité de force. La distance entre la main et l’écrou est restée constante. La direction de la poussée a changé.\n\nTrace la droite qui prolonge la flèche de la force dans les deux sens. C’est sa ligne d’action. Depuis le centre O de l’écrou, trace la plus courte distance jusqu’à cette droite. Ce segment lui est perpendiculaire. Sa longueur d constitue le bras de levier. La valeur absolue du moment est le produit de la force F par cette distance. Une droite qui traverse O donne d = 0, même si la main est loin de O. [1]\n\nAvec une clé de 20 cm et une force de 15 N perpendiculaire, le moment a pour norme 15 × 0,20 = 3 N·m. Si l’angle entre le manche et la force vaut 30°, le bras de levier devient 0,20 × sin 30° = 0,10 m. Le moment tombe à 1,5 N·m. La composante parallèle au manche ne contribue pas à la rotation autour de l’écrou.\n\nPour retrouver le sinus, considère le triangle rectangle formé par O, la main et le pied de la perpendiculaire. La distance r de O à la main constitue l’hypoténuse. Le côté opposé à l’angle aigu vaut r sin θ. Pour un angle obtus, son supplémentaire donne le même sinus. On retrouve ainsi d = r sin θ pour un angle compris entre 0° et 180°. Le signe du moment se détermine séparément.\n\nAu laboratoire « Forces et moments », règle la force sur 12 N et la distance sur 0,05 m. Prédis ce qui se passe quand l’angle signé passe de −90° à −30°, puis à 0°. Le sinus vaut successivement −1, −0,5 et 0. Le moment passe donc de −0,60 à −0,30 N·m puis s’annule. Cette fois l’angle signé encode directement le sens de rotation."
 ],
 [
  "Donner un signe à chaque rotation",
  "Fixons une convention pour toute la page. Une rotation dans le sens inverse des aiguilles d’une montre reçoit le signe positif. Une rotation dans le sens horaire reçoit le signe négatif. Pour attribuer un signe, imagine que la pièce puisse tourner autour du point choisi et que seule la force étudiée subsiste. Dans quel sens partirait-elle ?\n\nUne force de 10 N vers le bas située à 0,30 m à droite de A ferait descendre le côté droit. Son moment autour de A vaut donc −3,0 N·m. Une réaction vers le haut appliquée au même endroit fait l’inverse. À gauche de A, la même force descendante donnerait un moment positif. Le mot « vers le bas » ne détermine donc pas à lui seul le signe du moment.\n\nPour un corps au repos dans un référentiel supposé galiléen, les composantes horizontales et verticales de la résultante doivent être nulles. Il faut également que la somme des moments autour d’un même point soit nulle. Dans notre problème plan, ces conditions maintiennent le repos initial tant que le modèle reste valable. [3]\n\nPourquoi deux vérifications ? Pose mentalement deux forces de 5 N sur une barre horizontale, l’une vers le bas à gauche et l’autre vers le haut à droite. La somme vectorielle vaut zéro. Si les lignes d’action sont distantes de 0,40 m, le moment total autour du point gauche vaut pourtant +2 N·m. Ce couple peut mettre la barre en rotation. À l’inverse, une poussée unique passant par le centre de masse peut accélérer la translation sans produire de moment autour de ce centre."
 ],
 [
  "Résoudre le problème des deux balances",
  "Le robot pèse 12 N. L’empattement, c’est-à-dire la distance entre les deux essieux, vaut 20 cm. Le centre de masse se projette 5 cm devant A. Avant d’écrire les équations, prédis quel appui porte le plus. Le poids agit près de A. Nous attendons donc une réaction arrière supérieure à la réaction avant.\n\nLe bilan vertical donne Rₐ + Rᵦ = 12 N. Les couples de valeurs 6 et 6, 8 et 4 ou encore 9 et 3 satisfont tous cette égalité. Pour trancher, prenons les moments autour de A. La réaction arrière passe par A et son bras de levier est nul. Elle disparaît de cette équation, tout en restant présente dans le bilan vertical. C’est précisément l’intérêt de ce choix de pivot. [4]\n\nLa réaction avant donne un moment positif de 0,20 Rᵦ. Le poids donne un moment négatif de −0,05 × 12 = −0,60 N·m. À l’équilibre, 0,20 Rᵦ − 0,60 = 0. En divisant 0,60 N·m par 0,20 m, on obtient Rᵦ = 3 N. Il reste Rₐ = 12 − 3 = 9 N à l’arrière. La prédiction est confirmée et les deux appuis poussent effectivement vers le haut.\n\nVérifie maintenant le même résultat autour de B. Le poids se situe 0,15 m à sa gauche. Son moment vaut +1,80 N·m. La réaction arrière donne −0,20 × 9 = −1,80 N·m. La somme vaut zéro. Si tu trouves une valeur différente en changeant de pivot, vérifie d’abord les distances et les signes avant de recommencer les divisions."
 ],
 [
  "Déplacer la charge et vérifier les limites",
  "En remplaçant les nombres par leurs symboles, le bilan autour de A devient L Rᵦ = x P. Divise par L. La fraction du poids portée à l’avant vaut x/L. La part arrière vaut ce qui reste, soit (L − x)/L. Ces rapports sans dimension permettent une vérification immédiate. Au milieu, x/L vaut un demi. À la verticale de A, il vaut zéro. À la verticale de B, il vaut un.\n\nReviens à la tablette de l’enquête. Deux appuis sont espacés de 0,50 m. Un poids supplémentaire de 10 N est posé à 0,10 m du gauche. La réaction droite augmente de 10 × 0,10 / 0,50 = 2 N et la gauche de 8 N. Il s’agit des variations dues au poids ajouté. Pour obtenir les lectures totales, il faut aussi connaître les réactions dues à la tablette vide.\n\nDéplace ce poids à 0,30 m de gauche. La droite reçoit maintenant 6 N supplémentaires. Pour vérifier la gauche, choisis B. Le bras du poids vaut 0,20 m et son moment a pour norme 2,0 N·m. La réaction supplémentaire gauche vaut 2,0 ÷ 0,50 = 4,0 N. Le déplacement a transféré 4 N d’un appui à l’autre sans changer la somme.\n\nQue prédirait la formule si le centre de masse de l’ensemble se projetait au-delà de B ? Avec L = 0,20 m et x = 0,22 m, le modèle donne Rᵦ = 13,2 N et Rₐ = −1,2 N pour un poids de 12 N. Un appui simple peut pousser, mais ne retient pas le châssis vers le bas. Cette solution signale que l’équilibre supposé avec deux contacts est impossible. À la limite x = L, la réaction arrière s’annule. Une fixation capable de tirer conduirait à un autre modèle."
 ],
 [
  "Relier répartition du poids et adhérence",
  "Le moteur entraîne les roues arrière. Sur sol horizontal, quel effort longitudinal pourraient-elles transmettre sans glisser ? Dans le modèle simple de frottement sec, la valeur absolue de la force tangentielle statique est au plus égale au coefficient de frottement statique μₛ multiplié par la réaction normale N. Cette limite dépend des surfaces en contact et de la charge normale. [2]\n\nChoisissons μₛ = 0,60 pour un exemple fictif. Lorsque l’arrière porte 9 N, sa borne d’adhérence vaut 0,60 × 9 = 5,4 N. Si une résistance extérieure équilibrée exige une traction de 2 N et que les réactions restent inchangées, le frottement mobilisé vaut 2 N. Il reste une marge de 3,4 N. En l’absence de sollicitation tangentielle, le frottement peut être nul.\n\nSi la projection du centre de masse avance jusqu’à 0,18 m de A, l’avant porte 12 × 0,18 / 0,20 = 10,8 N. L’arrière ne porte plus que 1,2 N. Sa borne tombe à 0,72 N. Une demande de 2 N dépasse maintenant cette valeur. Le modèle permet de détecter la perte possible d’adhérence. Il ne donne ni la vitesse de glissement ni le comportement précis du pneu.\n\nCe raisonnement compare deux états à répartition verticale supposée connue. Une force horizontale appliquée en hauteur peut aussi modifier les réactions par son moment. Un démarrage rapide introduit des accélérations. Une pente modifie les composantes du poids. Dans chacune de ces situations, il faut redessiner les actions et reprendre les équations avant d’utiliser la borne de frottement."
 ],
 [
  "Retrouver le centre de masse par la mesure",
  "Deux balances indiquent 7,5 N à l’arrière et 4,5 N à l’avant. Les appuis sont espacés de 20 cm. Où passe la verticale du centre de masse ? La somme donne le poids de 12 N. La balance avant porte 4,5 / 12 = 0,375 du total. La projection se trouve donc à 0,375 × 20 = 7,5 cm de A. Le modèle fournit une position horizontale. Il ne révèle pas à quelle hauteur la batterie est installée.\n\nPour contrôler l’expérience, place les deux surfaces d’appui au même niveau et vérifie leur zéro. Relève les deux indications ensemble, puis permute les instruments en conservant le même sens du châssis. Une différence qui suit la balance suggère un décalage instrumental. Une différence qui reste liée à la position peut être due à la répartition de la masse ou à la géométrie des appuis. Répéter une mesure permet d’en observer la dispersion.\n\nAvec un poids total supposé connu exactement, une variation de 0,1 N sur l’indication avant déplace la position calculée de 20 × 0,1 / 12 cm, soit environ 1,7 mm. Lorsque le poids total provient lui aussi des deux balances, la même lecture intervient au numérateur et au dénominateur. Il faut alors recalculer la fraction avec les deux mesures modifiées de façon cohérente.\n\nPour finir, cache les calculs et décris la démarche à quelqu’un qui n’a pas vu le dessin. Nomme les actions extérieures. Indique l’origine des distances et le sens des rotations. Choisis le point qui élimine une inconnue, résous les deux bilans puis teste les signes des réactions. La meilleure vérification consiste à prévoir ce qui doit se produire quand on déplace la charge, avant de regarder les balances."
 ]
];
const momentSteps=[
 ['Déplacer la batterie',5,'Même poids, appuis différents','La somme des lectures reste constante sur sol horizontal, au repos.','La position de la charge modifie les efforts.','Comparer directement des kilogrammes et des newtons.'],
 ['Isoler le châssis',5,'Rₐ + Rᵦ = P','Les réactions verticales équilibrent le poids P.','Dessine les actions reçues par le système.','Compter deux fois la batterie.'],
 ['Mesurer le bras de levier',6,'|M| = F × d','d est la distance perpendiculaire à la ligne d’action.','Une force passant par le pivot a un moment nul.','Employer toute la longueur de la clé pour une force oblique.'],
 ['Choisir les signes',5,'ΣF⃗ = 0 et ΣMₐ = 0','Les deux bilans doivent être satisfaits simultanément.','Choisis un sens positif et conserve-le.','Changer de point au milieu du bilan.'],
 ['Calculer les réactions',7,'Rᵦ = P × x / L','x se mesure depuis A et L sépare les appuis.','Choisir A élimine le moment de sa réaction.','Répartir automatiquement la charge à parts égales.'],
 ['Tester les cas limites',6,'Rₐ = P × (L − x) / L','Ce modèle suppose les deux contacts actifs.','Vérifie que chaque réaction est possible.','Confondre charge ajoutée et poids total.'],
 ['Prévoir le glissement',6,'|fₛ| ≤ μₛ N','N désigne ici la réaction normale au contact.','Le frottement s’adapte à la demande dans sa limite.','Remplacer systématiquement une inégalité par une égalité.'],
 ['Exploiter les mesures',7,'x = L × Rᵦ / (Rₐ + Rᵦ)','Les deux indications doivent utiliser la même unité.','Vérifie le résultat en changeant de pivot.','Déduire la hauteur du centre de masse des deux seules lectures.']
];
const momentDeep={'0-2':'Interpréter une balance','1-3':'Limites de la vue de profil','2-3':'Retrouver le sinus','3-3':'Pourquoi les deux bilans sont nécessaires','4-3':'Vérification autour de B','5-3':'Perte de contact','6-3':'Limites du modèle statique','7-2':'Sensibilité de la mesure'};
const momentExamples={'4-2':['Équilibrer les moments','Rᵦ = 0,60 / 0,20 = 3 N','Équilibrer les forces','Rₐ = 12 − 3 = 9 N'],'6-1':['Calculer la borne','0,60 × 9 = 5,4 N','Comparer à la demande','5,4 − 2 = 3,4 N de marge']};
const momentPrompts=['Comment distinguer un déplacement de batterie d’un ajout de masse ?','Pourquoi deux balances ne permettent-elles pas de connaître la charge de chaque roue ?','Quelle direction maximise le moment à force donnée ?','Comment vérifier le résultat en inversant toute la convention de signe ?','Quel choix de pivot permet de calculer directement la réaction arrière ?','Comment une fixation modifierait-elle la condition de basculement ?','Quelles données manquent pour étudier un démarrage en pente ?',null];
function installMomentReading(){
 const l=physique.find(row=>row.id==='moments');
 const start=l.sections.length;
 l.powerPilot={start,previousStart:l.physicsExplained.start};
 l.physicsExplained={start,check:['Une tablette porte 10 N à 30 cm de l’appui gauche, sur une portée de 50 cm. Pourquoi deux réactions supplémentaires de 5 N ne conviennent-elles pas ?','Autour de la gauche, le poids produit −3 N·m et 5 N à droite ne donnent que +2,5 N·m. Il faut 6 N à droite et 4 N à gauche.']};
 l.sections.push(...momentSections);
 l.revision++;
 l.sources.push(...[['12-1-conditions-for-static-equilibrium','12.1 Conditions for Static Equilibrium','Équilibre en translation et en rotation.'],['12-2-examples-of-static-equilibrium','12.2 Examples of Static Equilibrium','Diagrammes, choix du pivot et calcul des réactions.']].map(([slug,title,note])=>['OpenStax · Rice University',title,'2016','https://openstax.org/books/university-physics-volume-1/pages/'+slug,note,'anglais','19/12/2026']));
 l.quizComplement=l.quizComplement.map(([q,o,a,r],i)=>[i?q:q.replace('verticale de 10 N','verticale de 10 N dirigée vers le bas'),o,a,r,start+[3,4,6,5][i]]);
 l.assessmentGuide={...l.assessmentGuide,exercise:[start+1,start+4],quiz:start+2,seminar:[start+4,start+6]};
 l.research='Les balances indiquent 7,5 N et 4,5 N. Propose deux explications concurrentes à cet écart. Construis un tableau de mesures après permutation des appareils, prédis les résultats selon chaque hypothèse et précise ce que le protocole ne permet pas de trancher. Justifie ton modèle à partir des bilans du chapitre et de la référence [4].';
 l.dossier='À partir des lectures de 7,5 N et 4,5 N, retrouve la position de la charge. Compare les deux choix de pivot. Les exemples [3,4] permettent de prolonger cette étude.';
 l.glossary.push(['Réaction normale','Force exercée perpendiculairement à la surface de contact.'],['Empattement','Distance longitudinale entre les essieux.'],['Couple de forces','Deux forces opposées, de même intensité et de lignes distinctes.'],['Adhérence','Contact sans glissement relatif.'],['Ligne d’action','Droite passant par le point d’application et parallèle à la force.']);
}
function momentFigure(i,j){
 const text=(x,y,t,c='#183c49')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-size="15" font-weight="600">${t}</text>`;
 const path=(d,c='#183c49',w=3)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
 const fig=(name,title,art,caption)=>({name,title,caption,svg:`<svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 360 204" role="img" aria-label="${title}" font-family="DejaVu Sans,sans-serif"><rect width="360" height="204" rx="14" fill="#f3f8f6"/>${art}</svg>`});
 const teal='#006c63',red='#a13e20';
 if(i===2&&j===2)return fig('cle','Clé de 20 cm et force inclinée à 30 degrés',
 path('M60 155H260',teal,8)+path('M110 68L260 155L337 199','#839b9c',1)+path('M260 155L156 95M160 105L156 95L167 94',red)+path('M60 155L110 68L121 74L115 84',teal,2)+text(55,103,'10 cm',teal)+text(160,182,'20 cm')+text(191,83,'15 N',red)+text(193,146,'30°')+text(38,161,'O')+text(180,30,'Bras de levier perpendiculaire'),'Le segment oblique vert mesure 10 cm. Il rejoint à angle droit la ligne de la force. Le manche mesure 20 cm.');
 if(i===6&&j===2)return fig('adherence','Bornes de traction arrière pour deux positions de la batterie',
 text(180,26,'Traction maximale à l’arrière')+text(118,58,'Charge arrière de 9 N')+path('M40 78H310',teal,18).replace('round','butt')+text(274,63,'5,4 N',teal)+text(123,120,'Charge arrière de 1,2 N')+path('M40 142H76',red,18).replace('round','butt')+text(117,147,'0,72 N',red)+text(180,185,'Même coefficient de 0,60'),'La seconde borne ne représente que 13,3 % de la première. Une demande de 2 N la dépasse.');
 const data={'0-0':[.5,'P','P / 2','P / 2','Charge centrée','Les deux balances reçoivent la même charge lorsque le centre de masse est au milieu.'],'1-0':[.35,'P','Rₐ','Rᵦ','Vue de profil','Les appuis poussent vers le haut et le poids agit vers le bas. Les flèches indiquent les directions.'],'4-2':[.25,'12 N','9 N','3 N','5 cm sur 20 cm','Le poids est au quart de la portée. L’avant porte un quart de la charge.'],'5-2':[.6,'10 N','4 N','6 N','30 cm sur 50 cm','Les flèches représentent uniquement les forces supplémentaires dues au poids ajouté.'],'7-0':[.375,'12 N','7,5 N','4,5 N','7,5 cm sur 20 cm','La position se déduit de la part de charge mesurée à droite.']}[i+'-'+j];
 if(!data)return;
 const [ratio,p,a,b,title,caption]=data,x=50+260*ratio;
 return fig('appuis-'+i,title,path('M50 104H310',teal,10)+path(`M${x} 59v37m-6 -8l6 8 6 -8`,red)+text(x,50,p,red)+
 [50,310].map((u,k)=>path(`M${u} 157V113m-6 8l6 -8 6 8`,teal)+text(u,180,k?b:a,teal)+text(u,89,k?'B':'A')).join('')+text(180,22,title)+path(`M50 134H${x}v-7`,'#8e9b9b',1)+text((50+x)/2,151,'x'),caption+' Les longueurs des flèches sont indicatives.');
}

const mechanicsReadings={
  "frottements-equilibre": {
    "steps": [
      [
        "Pourquoi le livre reste-t-il en place ?",
        6,
        "ΣFₓ = 0",
        "À l’équilibre, la somme des forces sur chaque axe est nulle.",
        "La surface peut pousser et retenir le livre.",
        "Annuler deux forces exercées sur des corps différents."
      ],
      [
        "Le seuil d’adhérence",
        6,
        "0 ≤ intensité du frottement ≤ μₛ N",
        "Le coefficient statique μₛ est sans unité. N désigne la force normale.",
        "Calcule la force nécessaire avant de la comparer à la limite.",
        "Attribuer le maximum à tous les contacts."
      ],
      [
        "Le passage au glissement",
        6,
        "fₖ = μₖ N en intensité",
        "Une fois le glissement établi, la force s’oppose au glissement relatif.",
        "Vérifie l’état du contact avant de choisir la loi.",
        "Calculer une accélération avec le seul seuil statique."
      ],
      [
        "Modifier la pression de contact",
        6,
        "N + Tᵧ − P = 0",
        "Tᵧ est la composante verticale signée de l’effort appliqué et P le poids.",
        "Le bilan vertical détermine la normale.",
        "Écrire systématiquement N = P."
      ],
      [
        "Incliner la table",
        6,
        "tan α ≤ μₛ",
        "Pour un bloc sans autre sollicitation, cette condition autorise le repos sur une pente d’angle α.",
        "Les axes parallèles au plan simplifient le calcul.",
        "Utiliser la hauteur de la pente comme angle."
      ],
      [
        "Tester une explication",
        6,
        "μₛ ≈ F au départ / N",
        "Utilise le dernier effort avant le glissement lors d’une montée lente de la traction.",
        "Distingue mesure expérimentale et hypothèse de calcul.",
        "Mélanger des essais avec des surfaces ou des angles différents."
      ]
    ],
    "sections": [
      [
        "Dessiner les forces de contact",
        "Un livre est posé sur une table. Tu accroches un dynamomètre à sa couverture et tu tires doucement. Le ressort de l’instrument s’allonge. Son aiguille indique deux newtons, pourtant le livre reste en place. Où sont passés ces deux newtons ? Pour répondre, dessine uniquement ce qui agit sur le livre. Ta main agit sur le dynamomètre et celui-ci tire sur le livre. Il suffit de représenter cette dernière traction.\n\nUn livre posé sur une table reste immobile sous une faible traction horizontale. Dans le modèle, la table exerce alors un frottement statique qui équilibre cette traction. Pour comprendre pourquoi l’intensité du frottement change, imagine une seconde traction légèrement plus forte, toujours sans glissement. L’équilibre demande désormais une force opposée plus grande. Le frottement statique prend la valeur nécessaire tant qu’elle reste sous sa limite. [1]\n\nSur ton schéma, trace un axe horizontal positif vers la droite. Le poids est vertical vers le bas. La réaction de la table possède une composante perpendiculaire au plateau, appelée normale, et une composante parallèle, appelée frottement. Ces deux flèches représentent deux composantes de la même action de contact. Elles peuvent avoir des intensités très différentes. [2]\n\nLa traction vaut +2 N. Si le repos persiste, l’accélération horizontale est nulle. L’équation devient 2 + f = 0, donc f = −2 N. Le signe situe la force vers la gauche. Son intensité vaut 2 N. Si tu relâches le ressort, le livre reste en place avec un frottement horizontal nul. La normale subsiste, puisque la table doit toujours soutenir le livre.\n\nTourne le dynamomètre pour tirer vers la gauche avec une intensité de 1,5 N. Conserve le même axe. Quelle flèche change de sens ? La traction vaut maintenant −1,5 N et le frottement doit valoir +1,5 N si l’équilibre est possible. Le poids et la normale gardent leur direction. Une simple inversion du dessin n’aurait pas suffi si tu avais aussi modifié l’inclinaison du fil."
      ],
      [
        "Décider si le repos est possible",
        "Sur une table horizontale, suppose un poids de 10 N et aucune autre action verticale. La normale vaut alors 10 N. Pour un coefficient statique μₛ=0,30, le seuil est μₛN=3 N. Une traction de 2 N exige un frottement opposé de 2 N. Pour une traction de 4 N, il faudrait 4 N pour rester en équilibre, ce que le contact ne permet pas dans ce modèle. Le seuil répond à la question « Jusqu’où cet équilibre est-il possible ? ». Le bilan des forces donne le frottement effectivement exercé. [1]\n\nLa distinction entre une valeur nécessaire et une valeur disponible est essentielle. Une traction horizontale de 2 N fixe ce que le contact doit fournir pour maintenir le repos. Les matériaux et la force qui presse les surfaces l’une contre l’autre fixent ce que ce contact peut fournir au maximum. Ces deux calculs répondent à des questions différentes.\n\nLe coefficient μₛ est défini ici par le rapport de la force tangentielle limite à la normale. Comme le numérateur et le dénominateur s’expriment tous deux en newtons, les unités se simplifient. Une valeur de 0,30 signifie que, dans les conditions étudiées, la limite correspond à trente centièmes de la réaction normale. Ce nombre caractérise une paire de surfaces dans un état donné.\n\nÀ exactement 3 N de traction, le modèle admet encore une solution au repos. Une augmentation, même petite, écarte cette solution. Si le dynamomètre n’affiche que des dixièmes de newton, une indication de 3,0 N ne suffit donc pas à établir de quel côté du seuil se situe l’expérience. Observe le mouvement et indique la précision de la lecture.\n\nSuppose que le livre reste au repos sous 2,8 N et qu’il démarre avant que la traction atteigne 3,2 N lors d’une augmentation lente. Pour une normale de 10 N, le modèle encadre μₛ entre 0,28 et 0,32. Si tu disposes seulement du premier essai, tu peux affirmer que le coefficient atteint au moins 0,28. Il pourrait être beaucoup plus grand."
      ],
      [
        "Lire le laboratoire virtuel",
        "Le laboratoire utilise un deuxième objet. Ici le seuil vaut 8 N et le frottement pendant le glissement vaut 6 N. Ne réutilise donc pas le seuil de 3 N du livre. Chaque position du curseur décrit un essai où la poussée augmente depuis le repos. Commence par prévoir le résultat pour 6, 7, 8 puis 9 N avant de dévoiler la courbe.\n\nÀ 6 N, le contact fournit exactement 6 N en sens opposé. À 7 N, il fournit 7 N. À 8 N, il atteint sa limite. Place le curseur sur 9 N. Il faudrait une force statique de 9 N pour maintenir l’immobilité. Cette valeur est impossible dans le modèle. Après le démarrage, la force opposée vaut 6 N. La résultante horizontale vaut alors 9 − 6 = 3 N vers la droite.\n\nSi la masse de ce deuxième objet vaut 2 kg, cette résultante donne une accélération de 3 / 2 = 1,5 m/s². On utilise maintenant la loi de Newton pour un mobile accéléré. Le passage d’une limite de 8 N à une résistance de 6 N représente ici un choix de modélisation. L’allure détaillée de la transition réelle dépend du contact et de la manière de tirer. [2]\n\nUne fois l’objet en mouvement vers la droite, réduis mentalement la poussée à 7 N. Si le glissement continue, la résistance reste de 6 N et la résultante vaut encore +1 N. Or un objet initialement immobile soumis à 7 N pouvait rester au repos. Le curseur du laboratoire repart de l’état initial à chaque essai. Il ne suit pas cette histoire de réduction de la poussée. Voilà une limite précise de la simulation."
      ],
      [
        "Appuyer ou soulever",
        "Une fois que les surfaces glissent l’une sur l’autre, le modèle utilise le coefficient de glissement μₖ. La force s’oppose au mouvement relatif au contact. Sur un plan incliné, la normale doit être recalculée suivant la direction perpendiculaire au support. Elle ne s’obtient pas en reprenant automatiquement l’intensité du poids. [1]\n\nDans l’exemple horizontal, ajoute une force de 5 N vers le bas. La normale vaut maintenant 15 N. Pour μₛ=0,30, le maximum passe de 3 à 4,5 N, tandis que le frottement reste de 2 N si la traction est toujours de 2 N et que le livre reste immobile. Appuyer a modifié la limite, tandis que l’équilibre horizontal impose toujours le même effort.\n\nPour séparer les effets, reprends la traction horizontale de 2 N et ajoute maintenant une force verticale de 5 N vers le haut. La normale ne vaut plus que 5 N. Le frottement nécessaire au repos atteint toujours 2 N, mais la limite tombe à 1,5 N. Le même effort horizontal qui était insuffisant pour provoquer le départ suffit désormais.\n\nAvec un seul fil oblique, une même traction T modifie les deux bilans simultanément. Pour un angle θ au-dessus de l’horizontale, la composante vers la droite vaut T cos θ et celle vers le haut vaut T sin θ. La première augmente la demande tangentielle. La seconde diminue la normale tant que le contact persiste.\n\nPour P = 10 N, T = 3 N et θ = 30°, la normale vaut 10 − 3 × 0,5 = 8,5 N. Le maximum statique vaut donc 2,55 N. La composante horizontale vaut environ 2,60 N. Dans ce modèle idéal, le repos est exclu de justesse. Une petite erreur sur l’angle ou le coefficient pourrait inverser cette conclusion expérimentale. Si une équation imposait une normale négative, il faudrait examiner la perte de contact."
      ],
      [
        "Projeter le poids sur les bons axes",
        "Sur une planche inclinée, le poids reste vertical alors que la normale tourne avec le support. Choisis cette fois un axe parallèle à la pente, orienté vers le bas, et un axe perpendiculaire sortant de la planche. La composante du poids le long de la pente entraîne le bloc vers le bas. Si le bloc reste au repos, le frottement doit donc pointer vers le haut.\n\nLe triangle des projections donne une composante tangentielle de norme mg sin α et une composante normale de norme mg cos α. Pour vérifier ce choix, imagine la planche horizontale. Le sinus s’annule, le cosinus vaut un. Sur une surface verticale, la composante tangentielle retrouve tout le poids et aucune force ne presse le bloc contre la paroi.\n\nPour un poids de 10 N et une pente de 15°, le frottement nécessaire vaut environ 2,59 N. La normale vaut environ 9,66 N. Avec μₛ = 0,30, la limite atteint 2,90 N. Le repos reste possible. À 20°, la demande passe à 3,42 N pour une limite de 2,82 N. Le modèle prévoit un départ entre ces deux angles.\n\nÉcris mg sin α ≤ μₛ mg cos α. Pour une masse positive et une pente inférieure à 90°, on peut diviser les deux côtés par mg cos α. Il reste tan α ≤ μₛ. L’angle critique vaut donc arctan 0,30, environ 16,7°. Cette conclusion suppose que le bloc ne bascule pas avant de glisser et que le coefficient reste indépendant de la charge dans les conditions considérées."
      ],
      [
        "Construire un protocole et interpréter les écarts",
        "Voici des données fictives. Trois essais de mise en mouvement sur un plateau horizontal donnent 2,9 N, 3,1 N et 3,0 N pour une normale de 10 N. Leur moyenne vaut 3,0 N. Le coefficient estimé vaut donc 0,30. Les trois rapports individuels sont 0,29, 0,31 et 0,30. Leur dispersion donne une indication sur la répétabilité de la procédure.\n\nUne autre série donne 4,4 N, 4,6 N et 4,5 N sous 15 N. Le rapport moyen retrouve 0,30. Ces observations sont compatibles avec une force limite proportionnelle à la normale dans la plage étudiée. Deux niveaux de charge ne suffisent pas à établir cette proportionnalité pour toutes les masses, tous les matériaux et toutes les vitesses de sollicitation.\n\nAvant de conclure, imagine que le dynamomètre indique déjà 0,2 N sans traction. Si ce décalage se retrouve pour toutes les lectures, la moyenne de la première série corrigée devient 2,8 N. Répéter cent fois la mesure avec le même défaut ne le supprime pas. La vérification du zéro et la répétition renseignent sur deux problèmes différents.\n\nExercice de synthèse. Une boîte de poids 20 N reste au repos sous une traction horizontale de 5 N. Une élève annonce que μₛ vaut 0,25. Que manque-t-il ? Le bilan impose un frottement de 5 N. Seule la limite doit être au moins égale à cette valeur. Le rapport 5 / 20 donne donc une borne inférieure. Pour estimer le coefficient, il faut rechercher le seuil de départ. Le chapitre suivant examinera ce que devient l’énergie lorsque le déplacement commence."
      ]
    ],
    "deep": {
      "0-4": "Exercice de lecture du dessin",
      "1-4": "Estimer un coefficient avec des données incomplètes",
      "2-3": "Une même poussée, deux histoires",
      "3-4": "Calcul guidé avec une corde inclinée",
      "4-3": "Démontrer le critère angulaire"
    },
    "prompts": [
      "Comment observer une force sans déplacement ?",
      "Que permet de conclure une expérience où le livre ne glisse jamais ?",
      "Comment distinguer une transition brusque d’un phénomène mal échantillonné ?",
      "Une traction inclinée facilite-t-elle toujours le départ ?",
      "Pourquoi la masse disparaît-elle du critère ?",
      "Que faudrait-il maintenir constant pour comparer deux matériaux ?"
    ],
    "examples": {},
    "offsets": [
      1,
      1,
      3
    ],
    "sources": [
      [
        "6-2-friction",
        "6.2 Friction",
        "Seuil statique et force de glissement."
      ]
    ]
  },
  "energie": {
    "steps": [
      [
        "Pourquoi un effort peut-il ne rien déplacer ?",
        6,
        "W = F × d × cos θ",
        "Pour une force constante, d est la norme du déplacement de son point d’application.",
        "Le travail décrit un transfert d’énergie associé à une force.",
        "Confondre fatigue et travail mécanique reçu par un objet."
      ],
      [
        "Le signe du travail",
        6,
        "W = F∥ × d",
        "La composante F∥ est positive dans le sens du déplacement et négative dans le sens opposé.",
        "Prédis le signe avant de multiplier.",
        "Mesurer l’angle par rapport à la verticale lorsque le déplacement est horizontal."
      ],
      [
        "Comment la vitesse intervient-elle ?",
        6,
        "E꜀ = ½ m v²",
        "Avec m en kilogrammes et v en mètres par seconde, le résultat est en joules.",
        "Doubler la vitesse multiplie l’énergie cinétique par quatre.",
        "Confondre variation du carré et carré de la variation."
      ],
      [
        "Additionner les travaux",
        6,
        "ΔE꜀ = ΣW",
        "Soustrais l’énergie initiale de l’énergie finale. Additionne tous les travaux avec leurs signes.",
        "Le travail total décide du gain ou de la perte de rapidité.",
        "Ne compter que la force qui tire."
      ],
      [
        "Le mobile s’arrête-t-il avant l’arrivée ?",
        6,
        "d arrêt = E꜀ initiale / F",
        "Cette formule suppose une force résistante constante et aucun autre travail.",
        "Une énergie cinétique négative signale une hypothèse impossible.",
        "Prolonger une force de freinage au-delà de l’arrêt sans réexaminer sa direction."
      ],
      [
        "Quand la force varie",
        6,
        "W = aire algébrique sous Fₓ(x)",
        "Une largeur en mètres multipliée par une hauteur en newtons donne des joules.",
        "Vérifie les axes avant d’interpréter une aire.",
        "Lire un graphique force–temps comme un travail."
      ]
    ],
    "sections": [
      [
        "Identifier la force et son point d’application",
        "Tu peux exercer une force sur un mur sans le déplacer. Dans le modèle où le point de contact reste immobile, cette force ne fournit aucun travail mécanique au mur. Sur une porte qui tourne, le point d’application bouge. Pour savoir si tu fournis du travail, regarde la composante de la force suivant ce déplacement. L’énergie dépensée par les muscles relève d’un autre bilan, qui concerne la personne. [1]\n\nReprésente maintenant une caisse sur un sol horizontal. Trace un premier point là où la corde est fixée au départ et un second à l’arrivée. La flèche qui joint ces points donne le déplacement. Une autre flèche représente la force exercée par la corde sur la caisse. Pour déterminer le travail de cette force constante, il faut combiner ces deux vecteurs dans le même référentiel. Nous choisirons celui du sol. [3]\n\nDans le langage courant, travailler signifie souvent consacrer du temps et de l’effort à une tâche. En mécanique, la durée ne figure pas directement dans le calcul du travail d’une force constante pour un déplacement imposé. Tirer deux fois plus longtemps avec la même force sur la même distance donne le même travail si l’orientation reste identique. Ce qui change alors est la puissance moyenne.\n\nLe symbole W désigne ici le travail. Son unité est le joule, abrégé J. Un newton agissant dans le sens du déplacement sur un mètre fournit un joule. Le newton-mètre apparaît aussi dans les moments de forces. Lequel des deux calculs effectues-tu ? Dans un travail, tu prends la composante parallèle au déplacement. Dans un moment, c’est la distance perpendiculaire à la ligne d’action qui intervient.\n\nDeux personnes observent une caisse immobile sur le plancher d’un wagon qui avance à vitesse constante. Une personne exerce sur la caisse une poussée horizontale compensée par le frottement. Pour le voyageur, la caisse ne se déplace pas. Pour la personne sur le quai, elle se déplace avec le train. Les travaux individuels diffèrent selon le référentiel. Dans chacun, le travail total reste nul puisque la vitesse y est constante."
      ],
      [
        "Comparer trois orientations",
        "Pour une force constante d’intensité F et un déplacement de longueur d, l’angle θ entre elles donne W=Fd cos θ. Si tu tires avec 10 N à 60° pendant 2 m, la composante parallèle vaut 10 × cos 60° = 5 N. Son travail vaut 5 × 2 = 10 J. À 90°, la composante parallèle est nulle. À 180°, la force s’oppose au déplacement et fournit un travail négatif. Le joule est ici un newton-mètre. [1]\n\nApplique maintenant une force constante de 8 N pendant un déplacement de 1,5 m. Si les deux flèches ont le même sens, le calcul donne +12 J. Si la force est perpendiculaire, le résultat est nul. Si les deux flèches ont des sens opposés, il vaut −12 J. Les trois expériences utilisent la même force en intensité et la même distance. Une réponse qui ne dépendrait que de ces deux nombres serait donc incomplète.\n\nSur une trajectoire horizontale, le poids et la réaction normale verticale ont chacun un travail nul. Pourtant, la réaction empêche la caisse de traverser le sol. Une force qui ne travaille pas peut exercer un rôle déterminant sur la trajectoire. Dans un mouvement circulaire uniforme, une résultante constamment perpendiculaire à la vitesse en modifie la direction sans en changer la norme.\n\nUn dynamomètre indique 20 N. Le travail de la traction sur 3 m vaut 30 J. La force est constante et le trajet rectiligne. Son intensité parallèle vaut 30 / 3 = 10 N. Donc cos θ = 10 / 20 = 0,5 et l’angle entre force et déplacement vaut 60°. Un travail annoncé de 75 J serait incompatible avec les données, car la projection ne peut pas dépasser les 20 N disponibles."
      ],
      [
        "Construire l’énergie cinétique",
        "Une caisse de 2 kg se déplace à 2 m/s. Son énergie cinétique vaut ½ × 2 × 2² = 4 J. À 4 m/s, elle atteint 16 J. Le supplément nécessaire pour passer de 2 à 4 m/s vaut 12 J. Repartir du repos et atteindre 2 m/s ne demandait pourtant que 4 J. Les deux augmentations de vitesse sont identiques, les variations d’énergie diffèrent. [2]\n\nLe carré rend l’énergie cinétique positive ou nulle. Sur un axe, deux objets identiques qui avancent à +4 m/s et −4 m/s possèdent la même énergie cinétique. Connaître cette énergie permet donc de calculer la rapidité, autrement dit la norme de la vitesse. Pour retrouver le sens du mouvement, il faut une information supplémentaire.\n\nLa masse intervient au premier degré. Deux caisses identiques se déplaçant ensemble à la même vitesse possèdent deux fois l’énergie d’une seule. Dans le modèle où elles se déplacent sans tourner, leur énergie totale de translation vaut celle d’une caisse unique de masse double. Si des roues tournent, une part supplémentaire de l’énergie cinétique peut être associée à leur rotation.\n\nSur une ligne droite, une force résultante constante produit une accélération constante a. La vitesse moyenne vaut alors la demi-somme des vitesses initiale et finale. Multiplie cette moyenne par la durée pour obtenir le déplacement. Remplace ensuite la durée par la variation de vitesse divisée par a, lorsque a est non nulle. On obtient 2aΔx = v finale au carré − v initiale au carré. Multiplier par m/2 donne maΔx = ½mv finale au carré − ½mv initiale au carré. Le membre de gauche représente le travail de la résultante. Voilà pourquoi le facteur un demi apparaît. [1]"
      ],
      [
        "Passer du bilan à une vitesse",
        "L’énergie cinétique de translation d’un objet de masse m et de vitesse de norme v vaut Ec = ½mv². Le théorème de l’énergie cinétique dit que sa variation est égale à la somme des travaux des forces dans le modèle ponctuel. Une traction peut effectuer un travail positif alors qu’un frottement retire de l’énergie de mouvement. C’est la somme qui décide de la variation. [1, 2]\n\nDans le déplacement de 2 m décrit plus haut, ajoute une résistance constante de 3 N dans le sens opposé. Son travail vaut −6 J. Si les autres forces ne travaillent pas, le travail total vaut 10 − 6 = +4 J. L’énergie cinétique augmente de 4 J. Si la résistance fournissait −10 J, la somme et la variation d’énergie cinétique seraient nulles.\n\nPour donner une vitesse à cette conclusion, supposons que la caisse de 2 kg entre dans la zone avec une rapidité de 3 m/s. Elle possède déjà 9 J. À la sortie, le gain de 4 J porte son énergie à 13 J. Le calcul inverse donne v = √(2 × 13 / 2) = √13, soit environ 3,61 m/s. L’énergie gagnée et l’énergie finale ne sont donc pas interchangeables.\n\nSi la résistance avait fourni exactement −10 J, la vitesse aurait eu la même norme aux deux extrémités. Cela n’obligerait pas chaque force à être nulle. Cela ne garantirait pas non plus une rapidité constante entre les deux points. La caisse aurait pu accélérer au début puis ralentir d’autant à la fin.\n\nPour une trajectoire courbe, découpe le trajet en petits déplacements. Sur chacun, projette la force locale sur le déplacement correspondant. La variation d’énergie sur un morceau se termine là où la suivante commence. En additionnant, les valeurs intermédiaires se compensent. Seules les énergies aux deux extrémités subsistent. Dans la limite de déplacements infinitésimaux, le travail devient l’intégrale du produit scalaire de la force et du déplacement élémentaire. Cette construction suppose ici une masse constante et un référentiel galiléen. [1,3]"
      ],
      [
        "Vérifier qu’un état final est accessible",
        "Une caisse de 2 kg arrive à 4 m/s dans une zone où une résistance constante de 2 N s’oppose au mouvement. Les autres forces ont un travail nul. Cherchons d’abord si elle atteint une marque à 3 m. L’énergie initiale vaut 16 J. Chaque mètre parcouru retire 2 J. À la marque, le travail de la résistance vaut −6 J et il reste 10 J. La rapidité vaut √10, environ 3,16 m/s.\n\nOù la caisse s’arrêterait-elle si cette résistance persistait ? Il faut retirer les 16 J initiaux. À raison de 2 J par mètre, il faut 8 m. La caisse franchit donc la première marque. À une seconde marque située à 9 m, le calcul formel donnerait 16 − 18 = −2 J. Cette valeur impossible indique que le mouvement étudié s’est terminé avant la marque.\n\nÀ résistance identique, une caisse lancée deux fois plus vite doit perdre quatre fois plus d’énergie. Il faut donc quatre fois la distance dans ce modèle. Cette comparaison suppose une résistance constante sur les deux trajets. Une résistance aérodynamique, par exemple, peut varier avec la rapidité. Il faudrait alors connaître cette variation pour établir la distance.\n\nLa force nette orientée vaut −2 N. Pour une masse de 2 kg, l’accélération vaut −1 m/s². La relation v² = v₀² + 2aΔx donne 16 − 2 × 3 = 10 en unités SI, soit le même résultat. Le temps d’arrêt découle de v = v₀ + at et vaut 4 s. La vitesse moyenne sur cette phase vaut 2 m/s, d’où une distance de 8 m. Deux méthodes apportent ici des contrôles complémentaires sur les signes et les unités."
      ],
      [
        "Lire une courbe force–position",
        "Un actionneur pousse un chariot sur trois mètres. Pendant les deux premiers mètres, sa force augmente linéairement de 0 à 6 N. Pendant le dernier mètre, elle reste à 6 N. Le déplacement se fait toujours vers la droite. Dessine la position sur l’axe horizontal et la composante horizontale de la force sur l’axe vertical.\n\nLa première partie est un triangle de base 2 m et de hauteur 6 N. Son aire vaut 2 × 6 / 2 = 6 J. La seconde est un rectangle de largeur 1 m et de hauteur 6 N, soit 6 J également. Le travail moteur vaut donc 12 J. Une résistance constante de 2 N sur les trois mètres fournit −6 J. Le gain d’énergie cinétique vaut finalement 6 J.\n\nPour un relevé expérimental, approxime la courbe entre deux mesures par une droite. Multiplie la moyenne des deux forces par l’écart entre les positions. Additionne les trapèzes en conservant les signes. Cette méthode est exacte pour les segments de notre exemple. Si la force change brutalement entre deux lectures éloignées, l’estimation peut manquer une partie du travail.\n\nProlongement au laboratoire. Le simulateur de hauteur utilise une masse de 2 kg. Compare les valeurs à 1 m et à 4 m. La différence vaut 2 × 9,81 × 3 = 58,86 J. Pour la montée, le travail du poids vaut −58,86 J. Si un moteur élève la charge sans variation de rapidité ni frottement, il fournit exactement +58,86 J. Cette façon de calculer le travail du poids à partir de deux hauteurs prépare la notion d’énergie potentielle."
      ]
    ],
    "deep": {
      "0-4": "Le choix du référentiel",
      "1-3": "Résoudre un problème inverse",
      "2-3": "Retrouver le facteur un demi",
      "3-4": "Pourquoi le résultat dépasse le cas des forces constantes",
      "4-3": "Contrôler avec la cinématique"
    },
    "prompts": [
      "Comment distinguer une déformation minuscule d’un contact parfaitement fixe ?",
      "Comment retrouver expérimentalement la composante parallèle ?",
      "À quantité de mouvement identique, quel objet possède le plus d’énergie cinétique ?",
      "Un gain de 4 J permet-il de deviner les forces individuelles ?",
      "Comment distinguer une résistance constante d’une résistance qui dépend de la vitesse ?",
      "Quels points faudrait-il ajouter pour mieux mesurer l’aire sous une courbe irrégulière ?"
    ],
    "examples": {},
    "offsets": [
      1,
      1,
      3,
      0
    ],
    "sources": [
      [
        "7-1-work",
        "7.1 Work",
        "Travail et projection des forces."
      ]
    ]
  },
  "conservation-energie": {
    "steps": [
      [
        "Le chariot remonte-t-il aussi haut ?",
        6,
        "ΔE = E finale − E initiale",
        "Une variation négative indique que la grandeur étudiée diminue.",
        "Compare deux instants du même système.",
        "Confondre la hauteur d’une piste et la longueur parcourue."
      ],
      [
        "D’où vient l’énergie de pesanteur ?",
        6,
        "ΔEₚ = mg × (h finale − h initiale)",
        "Les hauteurs sont comptées vers le haut depuis une origine commune.",
        "Une descente rend la variation de potentiel négative.",
        "Compter à la fois le travail du poids et la même variation de potentiel."
      ],
      [
        "Prédire la vitesse idéale",
        6,
        "Eₘ = E꜀ + Eₚ",
        "L’énergie mécanique rassemble ici le mouvement de translation et la pesanteur.",
        "Une grandeur peut rester constante alors que ses deux termes varient.",
        "Supposer la conservation mécanique sans vérifier les hypothèses."
      ],
      [
        "Expliquer un écart de bilan",
        6,
        "ΔEₘ = ΔE꜀ + ΔEₚ",
        "La diminution mécanique est comptée avec un signe négatif. La quantité dissipée est souvent annoncée positivement.",
        "Le système choisi détermine comment décrire un transfert.",
        "Attribuer tout écart à de la chaleur sans autre preuve."
      ],
      [
        "Deux remontées, deux diagnostics",
        6,
        "E mécanique perdue = mg × (h départ − h retour)",
        "On compare deux points où le chariot et ses roues sont au repos.",
        "Les hauteurs permettent d’estimer une différence mécanique.",
        "Expliquer la cause précise d’un écart avec les seules hauteurs."
      ],
      [
        "Confronter un modèle aux mesures",
        6,
        "Gain cinétique = 20 J − D",
        "D représente la part dissipée dans la simulation. Les autres échanges sont exclus.",
        "Une prédiction vaut pour les hypothèses qui la définissent.",
        "Traiter la sortie du simulateur comme une mesure indépendante."
      ]
    ],
    "sections": [
      [
        "Choisir les états à comparer",
        "Place mentalement une petite voiture en haut d’une piste en forme de U. Tu la lâches sans la pousser. Elle accélère dans la descente, traverse le fond puis ralentit en remontant. Au point le plus haut du retour, sa vitesse s’annule brièvement. Si elle s’arrête plus bas que son point de départ, quelle grandeur a diminué ? Et que peut-on réellement affirmer à propos de l’énergie totale ?\n\nUn chariot arrive au bas d’une pente avec moins de vitesse que dans un calcul sans frottement. Fixe d’abord ta frontière. Si la piste est à l’extérieur du système, une partie de l’énergie peut lui être transférée. Si elle est à l’intérieur, son échauffement contribue à l’augmentation de l’énergie interne du système. La baisse de l’énergie mécanique, qui additionne l’énergie cinétique et l’énergie potentielle, ne suffit donc pas à établir une perte d’énergie totale. [1]\n\nFixons deux instants. À l’instant A, le chariot quitte sa position initiale sans vitesse. À l’instant B, il atteint son premier point de rebroussement de l’autre côté. À ces deux instants, son énergie cinétique de translation est nulle. Il est donc possible de comparer les états à partir des hauteurs seules si les roues ne tournent plus et si aucun autre mécanisme ne stocke d’énergie mécanique.\n\nChoisir le fond de la piste comme état final conduirait à une autre méthode. La vitesse y est importante et il faudrait la mesurer ou la déduire d’un modèle. Un choix judicieux des deux instants réduit parfois beaucoup le travail expérimental. Avant de sortir une formule, entoure sur le dessin les deux positions que tu veux comparer et inscris ce que tu sais déjà à chacune.\n\nAu point de rebroussement, la rapidité vaut zéro mais la composante du poids le long de la pente peut rester non nulle. Le chariot peut donc être accéléré alors même qu’il est momentanément immobile. Il repart vers le bas. Une photographie isolée où il apparaît arrêté ne permettrait pas de distinguer cet instant d’un véritable équilibre."
      ],
      [
        "Passer du travail du poids à la hauteur",
        "Le poids exerce sur un mobile une force verticale dirigée vers le bas. Lors d’une montée verticale de hauteur h, son travail vaut −mgh. Sur une rampe, seule la projection verticale du déplacement intervient dans le produit scalaire avec le poids. Les déplacements horizontaux ne contribuent pas à ce travail. Décompose mentalement un trajet en nombreux petits segments. Les variations de hauteur intermédiaires se compensent. [3]\n\nCette propriété permet de définir une énergie potentielle de pesanteur pour le système formé par le mobile et la Terre. Sa variation est l’opposé du travail du poids. En montant, on accroît l’énergie potentielle. En descendant, on la diminue. Près de la surface terrestre et sur une faible variation d’altitude, on peut considérer g comme constant.\n\nChoisis le fond de la piste comme hauteur zéro. Un chariot de 0,50 kg à 0,20 m possède alors une énergie potentielle de 0,981 J. Si tu choisis pour origine un point situé 0,10 m sous le fond, les hauteurs deviennent 0,30 m et 0,10 m. Leur différence reste 0,20 m. L’énergie disponible pour la descente n’a pas changé.\n\nSi tu étudies le mobile seul, tu peux écrire la variation de son énergie cinétique comme la somme du travail du poids et des autres travaux. Remplace le travail du poids par l’opposé de la variation d’énergie potentielle, puis déplace ce terme à gauche. Tu obtiens ΔE꜀ + ΔEₚ = travail des autres forces dans ce modèle ponctuel. Ajouter encore le travail du poids à droite compterait deux fois la même interaction."
      ],
      [
        "Échanger énergie potentielle et énergie cinétique",
        "Considérons un petit mobile qui glisse sans frottement sur une piste fixe. Nous négligeons l’air et toute rotation. La réaction de la piste est perpendiculaire au déplacement à chaque instant. Elle guide le mobile sans effectuer de travail. Le seul travail restant est celui du poids. Dans ces conditions, la hausse de l’énergie cinétique compense exactement la baisse de l’énergie potentielle. [2]\n\nLe mobile part du repos à 0,20 m au-dessus du fond. On obtient ½mv² = mgh au point bas. La masse apparaît des deux côtés et se simplifie. La vitesse vaut √(2gh), soit √(2 × 9,81 × 0,20) ≈ 1,98 m/s. Ce résultat donne une rapidité. Pour dessiner le vecteur vitesse, il faut aussi connaître la tangente à la piste et le sens du trajet.\n\nÀ mi-hauteur, il reste la moitié de l’énergie potentielle initiale. La moitié de cette énergie initiale a donc été convertie en énergie cinétique. La vitesse à cet endroit vaut environ 1,40 m/s. Elle dépasse la moitié de la vitesse au fond, car l’énergie cinétique dépend du carré de la vitesse. Refaire le calcul à plusieurs hauteurs permet de tester le modèle tout au long du parcours.\n\nSur un chariot roulant, une fraction de l’énergie peut mettre les roues en rotation. Pour une roue de moment d’inertie I tournant à la vitesse angulaire ω, le terme correspondant vaut ½Iω². Il faut l’ajouter pour chaque roue. Une vitesse de translation inférieure à la prévision du glissement idéal ne démontre donc pas, à elle seule, une dissipation. Commence par rechercher les formes mécaniques oubliées."
      ],
      [
        "De la mécanique à l’énergie interne",
        "Dans le système chariot et Terre près du sol, une descente de h donne une variation d’énergie potentielle −mgh. Pour m=2 kg, h=0,50 m et g≈9,81 m/s², la baisse vaut 9,81 J. Si le chariot parti de l’arrêt gagne 7,0 J d’énergie cinétique, la variation mécanique vaut 7,0 − 9,81 ≈ −2,8 J. Le signe négatif indique la part sortie du compte mécanique. Il reste à expliquer ce que cette part est devenue. [1]\n\nDans le bilan de l’exemple, 7,0 J passent en énergie cinétique et environ 2,8 J sortent du compte mécanique. Si le système comprend aussi la piste et si les transferts vers l’extérieur sont négligeables, ces 2,8 J correspondent à une augmentation d’énergie dans les autres formes considérées, par exemple interne. Si du son s’échappe, on doit inclure son transfert dans le bilan. Une différence de mesures peut aussi refléter une incertitude sur la vitesse ou la hauteur. Expliciter les hypothèses permet de dire quelle conclusion tient dans chaque cas. [1]\n\nPour savoir où inscrire une quantité, décris la frontière de ton système par une phrase précise. Dans un premier bilan, le chariot et la Terre sont inclus, la piste est traitée séparément. Si une partie de l’énergie est transmise à la piste par contact, elle quitte le système choisi. Si tu inclus également la piste, cet échange devient interne. La même énergie ne doit plus figurer parmi les sorties par cette frontière.\n\nLe terme « énergie interne » rassemble les contributions microscopiques associées à l’état de la matière. Une surface déformée ou échauffée peut recevoir de l’énergie sans que son centre de masse avance. Pour annoncer une variation de température, il faudrait encore savoir quelles pièces ont reçu l’énergie, connaître leurs masses et leurs capacités thermiques, puis préciser les échanges avec l’environnement.\n\nConserve la valeur non arrondie du déficit mécanique, soit 2,81 J. Supposons que 0,11 J soient transmis vers l’extérieur sous forme sonore et que le seul autre changement soit interne. L’augmentation interne nécessaire est alors 2,70 J. Vérifie la somme signée −2,81 + 2,70 = −0,11 J. Le système a perdu exactement ce qui est sorti. La répartition choisie est fictive, elle illustre une possibilité parmi plusieurs."
      ],
      [
        "Comparer des hauteurs de retour",
        "L’enquête compare deux essais avec un chariot de 0,50 kg libéré à 0,20 m. Au premier essai, la hauteur de retour vaut 0,18 m. Au second, elle vaut 0,12 m. Les deux valeurs sont mesurées depuis le même niveau. Choisis pour repère le même point sur le chariot, à une hauteur qui représente celle du centre de masse ou dont le décalage reste constant.\n\nAu premier essai, la différence de hauteur vaut 0,02 m. La diminution d’énergie mécanique atteint 0,50 × 9,81 × 0,02 = 0,0981 J. Au second, la différence de hauteur vaut 0,08 m et la diminution atteint 0,3924 J. Le deuxième déficit est quatre fois plus grand. Cela ne signifie pas que la force de frottement est quatre fois plus forte. La longueur des trajets et la répartition des résistances peuvent aussi changer.\n\nRapporte maintenant ces valeurs aux 0,981 J initialement disponibles au-dessus du fond. Le premier essai laisse 90 % de cette énergie mécanique à la remontée. Le second en laisse 60 %. Les proportions sont particulièrement simples car la même masse et le même champ de pesanteur figurent dans les deux termes du rapport. Dans un compte rendu, précise le niveau de référence utilisé pour ces pourcentages.\n\nSi chaque hauteur est connue à 0,005 m près, l’erreur maximale sur une différence peut atteindre 0,010 m lorsque les deux erreurs vont en sens opposé. En négligeant les autres incertitudes, cela correspond à environ 0,049 J. Cette marge représente la moitié du premier déficit. Les intervalles des deux essais restent séparés, mais la valeur exacte du rapport quatre est bien moins solide que la conclusion selon laquelle le second déficit est supérieur."
      ],
      [
        "Du laboratoire au compte rendu",
        "Dans le laboratoire, la baisse d’énergie potentielle vaut 20 J. Choisis une dissipation de 5 J. Avant de cliquer, écris les signes. La variation de potentiel vaut −20 J, la hausse d’énergie interne supposée vaut +5 J. Pour que la somme des variations soit nulle, il faut un gain cinétique de 15 J. Vérifie ensuite les deux extrêmes du curseur.\n\nAvec une dissipation nulle, les 20 J deviennent disponibles pour le mouvement. Avec une dissipation de 20 J, le gain cinétique est nul. Cela signifie que les valeurs initiale et finale de l’énergie cinétique coïncident. On ne peut conclure à une vitesse finale nulle que si le départ se fait au repos et si la masse reste la même.\n\nPour confronter le modèle à un mouvement réel, on pourrait repérer deux positions distantes de 0,10 m franchies en 0,050 s. La vitesse moyenne serait de 2,0 m/s sur ce segment. Pour l’utiliser comme estimation locale, il faut que la vitesse varie peu sur l’intervalle. Rapprocher les repères réduit l’étendue spatiale, mais augmente l’importance relative d’une erreur de chronométrage donnée.\n\nExercice final. Un mobile part avec 4 J d’énergie cinétique, perd 20 J d’énergie potentielle et transfère 5 J à d’autres formes. Quelle énergie cinétique possède-t-il à l’arrivée ? Son gain est de 15 J. En ajoutant les 4 J du départ, on obtient 19 J. Termine le contrôle en comparant les comptes. Les 24 J disponibles se retrouvent dans les 19 J du mouvement et les 5 J transférés. Toute autre conclusion doit expliquer quel terme supplémentaire a été introduit."
      ]
    ],
    "deep": {
      "0-4": "Que signifie l’arrêt instantané ?",
      "1-3": "Deux écritures d’un même bilan",
      "2-3": "Pourquoi une voiture à roues peut aller moins vite",
      "3-4": "Fermer un bilan chiffré",
      "4-3": "Examiner la résolution de la lecture"
    },
    "prompts": [
      "Quelle observation ferait soupçonner une impulsion au départ ?",
      "Comment comparer deux trajets de formes différentes ayant les mêmes extrémités ?",
      "Quelles mesures permettraient de séparer roulement et glissement ?",
      "Comment modifier le système pour inclure une partie du son émis ?",
      "Quel protocole pourrait isoler l’effet du revêtement ?",
      "Quelle série de mesures pourrait réfuter le modèle à dissipation constante ?"
    ],
    "examples": {},
    "offsets": [
      3,
      3,
      3
    ],
    "sources": [
      [
        "8-3-conservation-of-energy",
        "8.3 Conservation of Energy",
        "Bilan mécanique et dissipation."
      ],
      [
        "8-1-potential-energy-of-a-system",
        "8.1 Potential Energy of a System",
        "Travail du poids et variation de hauteur."
      ]
    ]
  }
};
function installMechanicsReadings(){
 for(const [id,cfg] of Object.entries(mechanicsReadings)){
  const l=physique.find(row=>row.id===id);
  const start=l.sections.length;
  l.powerPilot={start,previousStart:l.physicsExplained.start};
  l.physicsExplained={...l.physicsExplained,start};
  l.sections.push(...cfg.sections);
  l.revision++;
  l.sources.push(...cfg.sources.map(([slug,title,note])=>['OpenStax · Rice University','University Physics Volume 1 · '+title,'2016','https://openstax.org/books/university-physics-volume-1/pages/'+slug,note,'anglais','19/12/2026']));
  l.quizComplement=l.quizComplement.map((row,i)=>[...row.slice(0,4),start+cfg.offsets[i]]);
  if(id==="frottements-equilibre")l.quizComplement.push(["Un bloc glisse vers la droite. La poussée vaut 7 N vers la droite et le frottement cinétique 6 N. Quelle est la résultante horizontale ?",["0 N","1 N vers la droite","13 N vers la droite"],1,"Le glissement est établi. La somme algébrique vaut 7 − 6 = 1 N.",start+2]);
  if(id==="conservation-energie")l.quizComplement.push(["Le mobile part du repos à 20 cm et remonte à 12 cm. Quelle fraction de son énergie mécanique initiale reste au point de retour, avec le fond pour origine et sans rotation ?",["40 %","60 %","80 %"],1,"Aux deux arrêts, seule la pesanteur intervient. Le rapport vaut 12 / 20 = 0,60.",start+4]);
  l.assessmentGuide={...l.assessmentGuide,exercise:[start+1,start+3],quiz:physicsQuizSection(l),seminar:[start+4,start+5]};
 }
}

function mechanicsFigure(id,i,j){
 if(j!==0)return;
 const ink='#193e50',blue='#116984',gold='#aa481d',green='#11735e';
 const label=(x,y,t,c=ink)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-size="15" font-weight="600">${t}</text>`;
 const line=(d,c=ink)=>`<path d="${d}" stroke="${c}" stroke-width="3" fill="none"/>`;
 const arrow=(x,y,n,a,c)=>`<g transform="translate(${x} ${y}) rotate(${a})">${line('M0 0H'+n,c)}<path d="M${n} 0l-10 -5v10Z" fill="${c}"/></g>`;
 const fig=(caption,d)=>({name:id+'-'+i,caption,svg:`<svg viewBox="0 0 360 180" width="100%" role="img" aria-label="${caption}" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="180" rx="14" fill="#f3f8f6"/>${d}</svg>`});
 const bars=(title,rows,k)=>fig(title,rows.map(([t,v,u,c],r)=>{
  const y=30+r*44;
  return label(58,y+5,t)+`<rect x="118" y="${y-10}" width="${v*k}" height="20" rx="3" fill="${c||blue}"/>`+label(320,y+5,u);
 }).join(''));
 if(id==='frottements-equilibre'){
  if(i===0)return fig('Sur le livre, la traction et le frottement se compensent, tout comme le poids et la réaction normale. Longueurs schématiques.',
   '<rect x="126" y="70" width="108" height="40" rx="4" fill="#c1dfda"/>'+line('M25 111H335')+arrow(180,90,60,-90,green)+arrow(180,90,60,90,gold)+arrow(180,90,104,0,blue)+arrow(180,90,104,180,gold)+label(180,20,'Normale')+label(180,171,'Poids')+label(72,59,'Frottement')+label(285,59,'Traction'));
  if(i===1)return bars('Le contact fournit les 2 N nécessaires. Il reste une marge de 1 N avant la limite.',[['Traction',2,'2 N'],['Frottement',2,'2 N',green],['Limite',3,'3 N',gold]],53);
  if(i===2)return bars('Même poussée de 7 N vers la droite. La résistance dépend de l’état du contact.',[['Poussée',7,'7 N'],['Au repos',7,'7 N',green],['En glissant',6,'6 N',gold],['Résultante',1,'1 N'] ],21);
  if(i===3)return bars('Appuyer de 5 N augmente la normale de 10 à 15 N. Le seuil augmente dans la même proportion.',[['Normale',10,'10 N'],['Seuil',3,'3 N',gold],['En appuyant',15,'15 N'],['Seuil',4.5,'4,5 N',gold]],10);
  if(i===4)return fig('À 15°, le poids de 10 N se décompose en 2,59 N le long du plan et 9,66 N vers le plan.',line('M20 115L340 29M20 115H340')+arrow(190,69,96,90,gold)+arrow(190,69,25,165,green)+arrow(190,69,93,75,blue)+label(96,65,'2,59 N',green)+label(275,151,'9,66 N',blue)+label(149,166,'10 N',gold)+label(129,109,'15°'));
 }else if(id==='energie'){
  if(i===0)return fig('Seule la projection de la force dans le sens du déplacement intervient dans le travail.',arrow(52,136,260,0,ink)+arrow(52,136,180,-30,blue)+line('M208 46V136','#8fa7af')+arrow(52,136,156,0,green)+label(170,36,'Force',blue)+label(129,159,'Projection',green)+label(282,159,'Trajet')+label(115,125,'θ'));
  if(i===1)return fig('Pour 8 N sur 1,5 m vers la droite, le signe dépend du sens de la force.',[0,-90,180].map((a,r)=>{const x=62+r*117;return arrow(x-41,103,82,0,ink)+arrow(x,78,46,a,[green,blue,gold][r])+label(x,134,['0°','90°','180°'][r])+label(x,158,['+12 J','0 J','−12 J'][r]);}).join(''));
  if(i===2)return bars('À masse constante de 2 kg, doubler la vitesse quadruple l’énergie cinétique.',[['2 m/s',4,'4 J'],['4 m/s',16,'16 J',green],['6 m/s',36,'36 J',gold]],4.4);
  if(i===3)return bars('Une traction de travail +10 J et une résistance de travail −6 J augmentent l’énergie de 4 J.',[['Départ',9,'9 J'],['Après bilan',13,'13 J',green],['Gain',4,'4 J',gold]],12);
  if(i===4)return bars('Chaque mètre parcouru retire 2 J. La caisse s’arrête à 8 m.',[0,2,6,8].map(x=>[x+' m',16-2*x,(16-2*x)+' J']),10);
  if(i===5)return fig('L’aire sous la courbe donne le travail. Triangle et rectangle apportent chacun 6 J.', '<path d="M44 140L224 32H314V140Z" fill="#b5ded2"/>'+line('M44 12V140H336M224 32V140')+line('M44 140L224 32H314',blue)+label(20,36,'6 N')+label(44,162,'0')+label(224,162,'2 m')+label(314,162,'3 m')+label(170,113,'6 J')+label(270,95,'6 J'));
 }else{
  if(i===0)return fig('Comparer les hauteurs depuis le même niveau. Le chariot s’immobilise brièvement avant de repartir.',line('M26 26Q180 258 334 26',blue)+line('M22 142H338')+'<circle cx="26" cy="26" r="8" fill="#11735e"/><circle cx="296" cy="76" r="8" fill="#aa481d"/>'+label(83,22,'Départ')+label(247,65,'Retour')+label(180,164,'Niveau de référence'));
  if(i===1)return bars('Énergie de pesanteur pour 0,50 kg avec le fond comme origine.',[['20 cm',.981,'0,981 J'],['10 cm',.4905,'0,491 J'],['0 cm',0,'0 J']],153);
  if(i===2)return fig('Sans dissipation, la somme reste fixe. Le bleu représente la pesanteur et le vert le mouvement.',[0,1,2].map(n=>label(60,36+44*n,['Départ','Mi-hauteur','Fond'][n])+`<rect x="114" y="${16+n*44}" width="${220-110*n}" height="26" fill="${blue}"/><rect x="${334-110*n}" y="${16+n*44}" width="${110*n}" height="26" fill="${green}"/>`).join('')+label(118,163,'Pesanteur',blue)+label(252,163,'Mouvement',green));
  if(i===3)return bars('Sur 9,81 J libérés, le gain cinétique est de 7 J. Le reste doit être expliqué.',[['Disponibles',9.81,'9,81 J'],['Mouvement',7,'7 J',green],['Écart',2.81,'2,81 J',gold]],16);
  if(i===4)return bars('Les hauteurs atteintes représentent 90 % puis 60 % de la hauteur initiale.',[['Départ',20,'20 cm'],['Retour A',18,'18 cm',green],['Retour B',12,'12 cm',gold]],8);
  if(i===5)return bars('Une baisse de 20 J avec une dissipation de 5 J donne un gain cinétique de 15 J.',[['Baisse',20,'20 J'],['Dissipation',5,'5 J',gold],['Gain',15,'15 J',green]],8);
 }
}
