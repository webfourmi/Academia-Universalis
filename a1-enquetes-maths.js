/* Enquêtes originales : tous les exemples numériques sont construits, sauf source explicitement mentionnée. */
registerA1Inquiry({math:{
 'fondements-1':[
 'Huit rectangles de côtés entiers et de périmètre pair ont une aire paire. A-t-on trouvé un théorème ?',
 'Écris ce qui est observé, puis une affirmation générale qu’on pourrait tenter de réfuter.',
 'Décris un rectangle d’entiers strictement positifs avec des côtés impairs. Calcule aire et périmètre.',
 'Le rectangle 3 × 5 a un périmètre de 16 et une aire de 15. Ses mesures satisfont les hypothèses, pas la conclusion : l’universelle est fausse. En revanche toute aire est paire si au moins un côté est pair, car le produit contient alors un facteur 2. Un cas peut réfuter, non prouver, une règle universelle.',
 'Un élève affirme que tout carré d’entier laisse un reste 0 ou 1 dans la division par 4 après avoir testé les entiers de 0 à 9. Quel statut donner à l’affirmation, et comment l’établir ou la contester ?',
 'Les essais suggèrent une conjecture. Tout entier est pair (2k) ou impair (2k+1). Les carrés valent 4k² ou 4k(k+1)+1 ; les restes sont donc 0 ou 1. La preuve vaut aussi pour les entiers négatifs, contrairement au seul tableau observé.',
 'Une machine produit des résultats plausibles pour cent entrées, mais se trompe à la cent-unième. Que sait-on de la règle « elle réussit pour chaque entrée » ?',
 'Le cas en échec contredit la règle si l’entrée est dans le domaine. Les cent réussites restent des observations et non une démonstration universelle.',
 'On considère des rectangles dont les longueurs des deux côtés sont des entiers strictement positifs. Pour des côtés a et b, le périmètre vaut 2(a + b) et l’aire vaut a × b. Les huit premiers cas observés ne sont pas un inventaire de tous les rectangles.'
 ],
 'fondements-2':[
 'Partager trois litres en quatre parts impose-t-il de quitter l’ensemble des entiers ?',
 'Propose une écriture du résultat et situe-le dans les ensembles que tu connais.',
 'Vérifie si quatre parts strictement égales peuvent être des nombres entiers de litres ; compare avec l’unité centilitre.',
 'La part vaut 3/4 L, rationnelle, mais pas un nombre entier de litres ; 75 cL représente la même mesure. La fermeture d’un ensemble concerne les nombres et l’opération dans les unités choisies. Changer d’unité ne transforme pas la fraction 3/4 elle-même en entier.',
 'Un registre n’accepte que des variations de stock entières. Peut-il enregistrer le résultat de toute différence de deux variations admissibles ? Peut-il partager sans perte n’importe quelle variation totale entre six équipes en gardant cette contrainte ?',
 'La différence de deux entiers est entière, y compris si elle est négative. En revanche une variation de 5 ne peut donner six parts entières égales : 5/6 n’est pas entier. Le partage est exact dans cet ensemble seulement quand le total est multiple de 6.',
 'Dans quel plus petit ensemble usuel vit le quotient −9/3 ? Que garantit le fait que les deux opérandes soient entiers ?',
 'Le quotient vaut −3, entier relatif mais non naturel. Des opérandes entiers avec dénominateur non nul garantissent un rationnel, pas un entier en général.',
 'On partage exactement 3 L entre 4 récipients, sans perte et en quantités égales. On demande d’abord si chaque valeur est un nombre entier de litres ; on peut ensuite écrire la même mesure en centilitres, avec 1 L = 100 cL.'
 ],
 'fondements-3':[
 'Chaque clé ouvre un seul casier, mais deux clés ouvrent le même. La correspondance permet-elle de retrouver une clé unique ?',
 'Distingue unicité de la sortie et unicité de l’entrée retrouvée.',
 'Sur trois clés a,b,c et trois casiers 1,2,3, compare a→1, b→1, c→2 aux casiers réellement atteints.',
 'Chaque clé a une image unique, donc c’est une fonction. Le casier 1 a deux antécédents et le 3 aucun : elle n’est ni injective ni surjective sur l’arrivée annoncée. Réduire l’arrivée à {1,2} rétablit la surjectivité mais ne résout pas la collision.',
 'Sur des fiches de bibliothèque, chaque personne est associée à sa première lettre de nom. On souhaite reconstituer le nom entier à partir de la seule initiale. Explique pourquoi l’opération ne peut pas être fiable même si toutes les lettres sont utilisées.',
 'Que toutes les lettres soient atteintes est une propriété de l’arrivée, pas de l’unicité des entrées. Deux noms comme Martin et Moreau partagent M. Sans information supplémentaire, cette sortie n’isole pas un nom. Il faut une clé qui distingue les personnes ou admettre plusieurs candidats.',
 'Un graphe de correspondances omet une entrée. Peut-il tout de même définir une fonction sur le domaine entier annoncé ?',
 'Non si l’entrée annoncée n’a pas d’image : chaque élément du domaine doit en recevoir exactement une. On peut redéfinir un domaine plus petit, pas ignorer cette condition.',
 'Départ : trois clés a, b et c. Arrivée annoncée : trois casiers 1, 2 et 3. La règle fournit a → 1, b → 1 et c → 2. Un casier peut avoir zéro, une ou plusieurs clés.'
 ],
 'fondements-4':[
 '« Chaque élève peut appeler un mentor » implique-t-il qu’un seul mentor répond à tous ?',
 'Écris les deux lectures en distinguant quand le choix du mentor est fait.',
 'Prends deux élèves A et B et deux mentors α et β ; seul A peut appeler α et seul B peut appeler β.',
 'Pour chaque élève il existe un mentor accessible. Aucun mentor n’est accessible aux deux. Le témoin peut dépendre de l’élève lorsque l’existence est placée après le quantificateur universel. Le petit modèle distingue les affirmations sans prétendre décrire une vraie école.',
 'Un rapport promet « pour tout chapitre publié, il existe une relecture datée ». Quel constat précis suffirait pour contredire cette promesse, et pourquoi n’a-t-on pas besoin d’inspecter tous les chapitres ?',
 'Il suffit d’un chapitre publié pour lequel aucune relecture datée n’existe. Nier ∀chapitre ∃date inverse chacun des quantificateurs sans changer leur ordre : ∃chapitre ∀date, la propriété échoue. Un chapitre non publié ne constitue pas un contre-exemple.',
 'Quelle différence entre « si j’ai un ticket, je peux entrer » et « si je peux entrer, j’ai un ticket » ?',
 'Ce sont une implication et sa réciproque. On peut imaginer une entrée autorisée par invitation sans ticket : la première règle n’est pas contredite mais la seconde l’est.',
 'Deux élèves A et B et deux mentors α et β. A peut appeler uniquement α ; B peut appeler uniquement β. On compare « pour chaque élève, au moins un mentor accessible » et « un même mentor accessible à tous ».'
 ],
 'fondements-5':[
 'Si le carré d’un entier est un multiple de 4, que peut-on affirmer de l’entier ?',
 'Formule une piste et indique quelle hypothèse alternative pourrait contredire la divisibilité.',
 'Étudie la forme générale d’un entier impair et calcule le reste de son carré modulo 4.',
 'Si n=2k+1, alors n²=4k(k+1)+1, donc il ne peut pas être multiple de 4. Par contraposée l’hypothèse 4 divise n² impose n pair. Ce raisonnement utilise le découpage pair/impair des entiers ; appliquer les mêmes mots à des réels n’a pas de sens.',
 'Un registre enregistre le produit de deux entiers sans indiquer les facteurs. Le produit est divisible par 6. Peut-on garantir qu’un facteur est lui-même divisible par 6 ? Que suffirait-il d’observer ?',
 'Non : 2×3=6 alors que 2 et 3 ne sont pas divisibles par 6. Un seul couple dans le domaine suffit. Les facteurs 2 et 3 peuvent se trouver dans des membres distincts ; ce n’est pas pareil qu’un produit par un nombre premier.',
 'Pour réfuter « tous les objets de A ont P », quel type de cas faut-il exhiber ?',
 'Un objet appartenant à A qui ne satisfait pas P. Un objet extérieur à A ou un seul exemple favorable ne réfute rien.',
 'n désigne un entier relatif. On suppose que n² est divisible par 4, c’est-à-dire n² = 4m pour un entier m. Tout entier est soit pair (2k), soit impair (2k + 1), avec k entier.'
 ],
 'fondements-6':[
 'Un pavage a deux cases au rang 0 et gagne trois cases à chaque étape. Peut-on justifier la formule 2+3n à tous les rangs entiers n≥0 ?',
 'Repère ce qui doit être vrai au départ et ce qui doit rester vrai après un ajout.',
 'Compare les rangs 0 et 1, puis écris la relation entre les rangs n et n+1.',
 'Si A₀=2 et Aₙ₊₁=Aₙ+3, A₀=2+3×0. En supposant Aₙ=2+3n, l’ajout donne 2+3(n+1). Initialisation et passage à tout rang couvrent les entiers n≥0. Observer les premiers rangs sans vérifier la règle ne couvre pas le reste.',
 'Une borne d’un jeu donne deux jetons à chaque nouvelle étape et n’en retire jamais. Elle démarre avec cinq jetons. Un total pair est-il possible après un nombre entier d’étapes ? Justifie sans lister toutes les parties.',
 'L’état initial 5 est impair. Ajouter 2 à un impair donne encore un impair. Par maintien de cette propriété, aucun total pair n’est atteint pour ce modèle. Changer la règle de retrait ou d’ajout peut faire disparaître la garantie.',
 'Si une propriété se transmet de n à n+1, mais est seulement vérifiée au rang 4, que peut-on conclure sur les rangs 0 à 3 ?',
 'Rien par ce seul raisonnement ; on établit la propriété à tous les rangs ≥4, pas rétroactivement.',
 'Les rangs sont les entiers n ≥ 0. Le pavage a deux cases au rang 0 et gagne exactement trois cases à chaque passage au rang suivant, sans retrait. On cherche à justifier Aₙ = 2 + 3n.'
 ],
 'math-a1-07':[
 'Un abonnement prélève 8 € de base et rembourse 3 € par bon. Combien de bons faut-il pour ne payer au plus que 2 € selon ce modèle ?',
 'Traduis « au plus », puis prévois de quel côté de la borne les nombres de bons se situent.',
 'Écris 8−3n≤2 pour n entier naturel ; contrôle les nombres 1, 2 et 3 dans le tarif.',
 'On obtient −3n≤−6 puis n≥2 ; diviser par un négatif inverse le signe. Deux bons donnent 2 €. Trois donnent −1 € dans la formule, indiquant qu’un tarif réel pourrait imposer un plancher ; la conclusion s’entend pour les bons permis.',
 'Une salle interdit les groupes dont la moyenne des dépenses dépasse 11 €. Quatre personnes ont déjà dépensé ensemble 39 €. Une cinquième rejoint le groupe : quel montant maximal peut-elle dépenser sans infraction ?',
 'La moyenne vaut (39+x)/5. Le seuil correspond à une somme au plus égale à 55 €, donc x≤16 €. Pour une dépense x≥0, l’intervalle est [0;16] ; à 16 € la moyenne vaut exactement 11 €.',
 'Pourquoi tester un résultat d’équation après avoir divisé par une expression contenant x ?',
 'Cette division exige que l’expression ne soit pas nulle. Il faut examiner séparément ses zéros, puis vérifier les candidats dans l’équation initiale.',
 'Le modèle de prix est C(n) = 8 − 3n euros, où n est un nombre entier de bons, n ≥ 0. Le seuil est 2 €, égalité comprise. Pour cette question on utilise le modèle tel quel, sans ajouter de plancher à zéro.'
 ],
 'math-a1-08':[
 'Un moteur convertit une longueur disponible puis calcule sa racine. Quel réglage empêche le second calcul de démarrer ?',
 'Énonce une condition sur la longueur après le premier calcul.',
 'Pour un réglage x réel, le capteur renvoie 6−2x et le traitement calcule √(6−2x).',
 'La première formule marche pour tout réel, mais la racine exige 6−2x≥0, donc x≤3. La sortie 0 est admise pour x=3. Si le réglage technique avait un domaine plus restreint, prendre l’intersection des deux conditions.',
 'Un graphique étire d’abord chaque distance x positive par le facteur 3 puis l’augmente de 4 ; un autre la décale de 4 puis l’étire. Peuvent-ils indiquer la même valeur pour une distance admissible ?',
 'Premier pipeline : 3x+4 ; second : 3(x+4)=3x+12. L’écart constant vaut 8 et aucune distance ne les rend égaux. Composer ne revient pas à commuter les opérations.',
 'Pour évaluer ln(v) après une première transformation, quelle condition faut-il imposer à v ? Que vérifier encore sur l’entrée ?',
 'Exiger v>0 et vérifier que l’entrée est dans le domaine de la première transformation. C’est la sortie intermédiaire qui entre dans ln.',
 'Le réglage x peut être n’importe quel réel. L’appareil calcule d’abord y = 6 − 2x, puis √y. Il s’agit d’une racine réelle : elle est définie pour y ≥ 0, zéro compris.'
 ],
 'math-a1-09':[
 'Un lecteur voit une valeur manquer dans un tableau et signale une explosion de la courbe. Le trou suffit-il à le prouver ?',
 'Précise quelles valeurs voisines pourraient distinguer une limite finie d’une divergence.',
 'Compare (x²−25)/(x−5) et 1/(x−5) sur des valeurs x de part et d’autre de 5.',
 'Pour x≠5, le premier donne x+5 et tend vers 10 : absence du point, non asymptote verticale. Le second s’écarte sans borne (signes opposés à gauche et à droite). Annuler un facteur n’autorise pas à remettre son zéro dans le domaine original.',
 'Un automate annonce un produit strictement positif à x=1 et à x=4. Sa formule est (x−2)(x−3). Peut-on extrapoler cette indication à toutes les valeurs entre 1 et 4 ?',
 'Non. Les facteurs sont de signes opposés pour 2<x<3, donc produit négatif ; aux bornes 2 et 3 il est nul, et dans les deux autres sous-intervalles positifs. Les valeurs 1 et 4 ne contrôlent pas l’intérieur.',
 'Un facteur apparaît au carré au numérateur et une fois au dénominateur. Sa simplification change-t-elle les exclusions du domaine ?',
 'Non, la formule simplifiée vaut hors du zéro interdit ; on pourra éventuellement prolonger, mais c’est une nouvelle fonction au point exclu.',
 'Compare f(x) = (x² − 25)/(x − 5) et g(x) = 1/(x − 5). Dans les deux cas, x est réel et x ≠ 5. On s’intéresse aux valeurs proches de 5, de chaque côté, et non à la valeur au point exclu.'
 ],
 'math-a1-10':[
 'Un traceur perd la même proportion par heure. Sa vitesse de perte en grammes reste-t-elle constante ?',
 'Prédit la perte de la première et de la deuxième heure si la proportion est 25 %.',
 'Pars de 64 g ; applique successivement le facteur 0,75, puis compare les quantités retirées.',
 'Les stocks deviennent 48 et 36 g. On perd 16 g puis 12 g : le taux est constant mais la base diminue. Le modèle discret donne Mₙ=64×0,75ⁿ ; interpoler à un instant non entier demande d’annoncer un modèle supplémentaire.',
 'Deux débits initialement égaux évoluent en continu : l’un est multiplié par 2 au bout de 3 h, l’autre par 4 au bout de 8 h. Chacun a son propre taux relatif constant. Lequel croît plus vite dans ce modèle ?',
 'Les taux sont ln2/3 et ln4/8 = ln2/4, en h⁻¹. Le premier est plus grand, même si le second a affiché un facteur final plus grand sur une durée différente. La conclusion ne tient que tant que les taux restent constants.',
 'Peut-on utiliser ln(a+b)=ln a+ln b pour deux nombres positifs ? Donne un contrôle simple.',
 'Non : ln(1+1)=ln2 et ln1+ln1=0. L’identité avec une somme de logarithmes concerne le produit ab.',
 'À l’instant de départ, la masse fictive est de 64 g. À la fin de chaque heure, il reste 75 % de ce qui était présent une heure plus tôt. Compare les pertes en grammes pendant la première et la deuxième heure.'
 ],
 'math-a1-11':[
 'Un cadran tourne de trois quarts de tour en sens antihoraire. Dans quelle direction pointe-t-il si le départ est l’axe horizontal positif ?',
 'Fais un croquis et annonce les signes des deux coordonnées après une rotation positive.',
 'Sur le cercle unité, avance de trois quarts de tour et lis l’angle, l’abscisse et l’ordonnée.',
 'Trois quarts de 2π donnent 3π/2 rad. Le point est (0,−1), donc cos=0 et sin=−1. Les signes dépendent du sens de rotation ; le point atteint ne donne pas le nombre complet de tours.',
 'Une balise répète ses éclats toutes les 12 s. Après 44 s, le technicien veut comparer l’état du cycle à un relevé de sa première période. Quel instant chercher, et quelle hypothèse rend cette comparaison légitime ?',
 '44 = 3×12+8 : chercher à 8 s. La balise doit reproduire le même cycle avec la même phase de départ et la même période ; on ne déduit pas la luminosité sans le relevé.',
 'Convertis un angle de 135° et explique sans calculatrice le signe de son cosinus.',
 '135×π/180=3π/4 rad. Au deuxième quadrant l’abscisse du point du cercle est négative ; le cosinus l’est donc.',
 'Cercle de rayon 1, centré à l’origine du repère, départ au point (1 ; 0). On tourne de trois quarts de tour dans le sens inverse des aiguilles d’une montre, convention positive. Un tour fait 2π radians.'
 ],
 'math-a1-12':[
 'Peut-on tourner la direction d’un point sans changer sa distance à l’origine en multipliant son écriture complexe ?',
 'Prévois ce que fait la multiplication par −1, puis propose un facteur pour un quart de tour.',
 'Teste z=2+i avec −1 et avec i ; compare les normes et les directions sur un dessin.',
 '−z=−2−i donne un demi-tour et iz=−1+2i un quart de tour positif. Leur norme reste √5, car |−1|=|i|=1. Un facteur de module différent de 1 change aussi l’échelle ; zéro n’a pas de direction.',
 'Une caméra fait correspondre le point 2 à l’écran au point 2+2i après une transformation centrée en l’origine, identique pour tous les points et décrite par un facteur complexe. Où ira le point 2i ? Décris ce que fait la transformation à une distance.',
 'Le facteur est (2+2i)/2=1+i. Appliqué à 2i il donne −2+2i. Le module du facteur vaut √2 : toutes les distances à l’origine sont multipliées par √2 ; l’angle ajouté vaut π/4.',
 'Pourquoi 0 ne peut-il pas fournir l’angle à additionner dans une écriture polaire ?',
 'Un angle représente une direction non nulle ; avec un rayon nul, tous les angles donnent le même point 0 et aucun argument n’est défini.',
 'On représente z = 2 + i par le point (2 ; 1). On compare les produits (−1)z et iz, avec i² = −1. La distance d’un complexe a + ib à l’origine vaut √(a² + b²).'
 ],
 'math-a1-13':[
 'Deux déplacements de même longueur dans des directions différentes donnent-ils la même avancée vers l’est ?',
 'Distingue longueur totale et composante le long d’une direction.',
 'Compare u=(5,0) et v=(3,4) dans un repère est/nord, en mètres.',
 'Les deux normes valent 5 m ; leurs composantes vers l’est sont 5 et 3 m. Le produit scalaire avec le vecteur unité de l’est extrait cette projection. Avant de comparer des directions, préciser le repère et si les axes sont orthonormés.',
 'Dans un repère orthonormé en mètres, une paroi est modélisée par la droite passant par l’origine et dirigée par (2,1). Un capteur se trouve en (1,3). Donne le déplacement minimal jusqu’à la paroi et sa longueur.',
 'Projection : (1×2+3×1)/(2²+1²)=1, donc projeté (2,1). Le déplacement depuis (1,3) est (1,−2) ; son produit scalaire avec (2,1) est nul. Sa longueur √5 m est la distance pour une paroi assimilée à la droite entière.',
 'Deux vecteurs non nuls ont un produit scalaire négatif. Dans quel intervalle se trouve l’angle non orienté entre eux ?',
 'Leur norme étant positive, le cosinus est négatif : l’angle est supérieur à 90° et au plus 180°.',
 'Repère orthonormé en mètres : première coordonnée vers l’est, seconde vers le nord. Compare deux déplacements u = (5 ; 0) et v = (3 ; 4). La longueur totale est la norme du vecteur ; l’avancée vers l’est est sa composante horizontale signée.'
 ],
 'math-a1-14':[
 'Deux observations proches donnent-elles toujours un système qui fixe deux inconnues ?',
 'Avant de résoudre, regarde si la seconde mesure apporte une relation indépendante.',
 'Compare x+3y=7 avec 2x+6y=14, puis remplace 14 par 15.',
 'Soustraire deux fois la première ligne à la seconde donne 0=0, puis 0=1 dans le second scénario. Le premier système laisse y libre ; le second est incompatible. La méthode préserve l’ensemble des solutions, elle ne fabrique pas une mesure indépendante.',
 'Un commerçant a vendu des carnets et des stylos. Deux carnets et trois stylos coûtent 13 € ; six carnets et neuf stylos coûtent 39 €. Peut-on connaître chaque prix ? Quelle commande différente serait informative ?',
 'La deuxième relation est trois fois la première ; elle ne permet pas de trancher. Un carnet plus un stylo, par exemple, donne une relation non proportionnelle. Il faut relever son prix et vérifier la cohérence du résultat.',
 'Lors d’une élimination, une ligne entière peut-elle être multipliée par zéro sans risque pour l’équivalence ?',
 'Non : cette opération n’est pas inversible et efface sa contrainte. Il faut un multiplicateur non nul.',
 'Les inconnues x et y sont réelles. Dans les deux cas, la première relation est x + 3y = 7. Dans A, la seconde est 2x + 6y = 14. Dans B, elle est 2x + 6y = 15. Toutes les valeurs sont exactes.'
 ],
 'math-a1-15':[
 'Deux transformations planes superposées donnent-elles toujours le même résultat dans les deux ordres ?',
 'Choisis un point test et annonce comment son parcours permettrait de départager les ordres.',
 'Étire x par 2 et fais une rotation de +90° autour de l’origine. Compare les images de (1,0) dans les deux ordres.',
 'Étirement puis rotation : (1,0)→(2,0)→(0,2). Rotation puis étirement : (1,0)→(0,1)→(0,1). Les produits matriciels diffèrent ; leurs déterminants sont pourtant tous deux 2 et l’aire seule ne distingue pas les transformations.',
 'Une transformation linéaire envoie les vecteurs de la base usuelle (1,0) et (0,1) sur (2,1) et (4,2). Un déplacement obtenu en sortie permet-il de retrouver son antécédent de manière unique ? Justifie sans faire confiance à l’écran.',
 'Les colonnes sont dépendantes ; le déterminant vaut 2×2−4×1=0. L’image se trouve sur une droite et l’entrée (−2,1) donne zéro comme l’entrée nulle. L’inversion n’est pas unique.',
 'Une transformation plane linéaire de déterminant −3 conserve-t-elle l’orientation ? Que devient l’aire d’un carré unité ?',
 'Elle inverse l’orientation (signe négatif) et multiplie l’aire par 3 (valeur absolue).',
 'Dans le plan, garde l’origine fixe. L’étirement double uniquement la coordonnée horizontale x. La rotation de +90° est dans le sens inverse des aiguilles d’une montre. Essaie les deux ordres sur le point (1 ; 0).'
 ],
 'math-a1-16':[
 'Trois flèches dans le plan permettent-elles nécessairement de donner des coordonnées uniques ?',
 'Dis ce qui pourrait échouer même si toutes les positions restent atteignables.',
 'Compare (1,0),(0,1),(1,1) et cherche deux combinaisons pour écrire (1,1).',
 'On peut écrire (1,1) comme troisième flèche seule ou comme somme des deux premières. La famille engendre le plan mais n’est pas indépendante. L’unicité des coordonnées demande les deux propriétés, pas le seul accès à toute position.',
 'Un tableau de réglages est soumis à u+v+w=0 et v=w. Une commande doit envoyer n’importe quel réglage admissible avec le moins de nombres possible. Combien faut-il en transmettre et comment ?',
 'Fixer v=w=t et u=−2t. Les réglages sont t(−2,1,1) : une direction non nulle engendre tout, et un seul nombre suffit. Zéro seul ne permettrait pas de reproduire les réglages non nuls.',
 'La droite affine y=2x+3 est-elle un sous-espace vectoriel ? Quel test rapide tranche ?',
 'Non, elle ne contient pas le vecteur nul (0,0), condition nécessaire indépendamment de la pente.',
 'Dans le plan réel ℝ², les trois flèches sont (1 ; 0), (0 ; 1) et (1 ; 1). On peut combiner les flèches avec n’importe quels coefficients réels. Cherche si l’on peut écrire de deux façons le vecteur (1 ; 1).'
 ],
 'math-a1-17':[
 'Un transformateur efface une coordonnée. Quelles différences d’entrées deviennent alors invisibles ?',
 'Compare des entrées qui varient d’une même quantité et recherche une différence envoyée sur zéro.',
 'Pour T(x,y)=(x−y,x−y), compare (4,2) et (7,5).',
 'Les deux images valent (2,2). Leur différence (3,3) est dans le noyau, ici la droite x=y ; les sorties forment la diagonale. Le noyau indique les variations non observables dans ce modèle linéaire, pas des erreurs de lecture.',
 'Deux prises de mesure donnent le total x+y de deux masses inconnues et leur différence signée x−y, dans cet ordre. Peut-on déduire séparément les deux masses si les mesures sont exactes ?',
 'Notons x la première masse, y la seconde, et prenons la différence dans l’ordre x−y. Les sorties sont (x+y,x−y). Si elles sont toutes deux nulles, additionner et soustraire donne x=y=0. Le noyau nul établit l’injectivité ; inversement x=(total+différence)/2 et y=(total−différence)/2. La différence peut être négative ; les lectures sont incompatibles avec des masses non négatives si le total est inférieur à la valeur absolue de la différence.',
 'Un réglage donne T(0)=(3,0). Peut-il être linéaire ?',
 'Non, une application linéaire envoie zéro sur zéro. Un décalage indépendant des entrées donne éventuellement une transformation affine.',
 'On utilise exactement la règle T(x,y) = (x−y, x−y) avec x et y réels. Compare les entrées (4 ; 2) et (7 ; 5) et leur différence. On raisonne sur le modèle, sans erreur de mesure.'
 ],
 'math-a1-18':[
 'Un matériau idéal est doublé le long d’un axe et inversé le long de l’autre. Toutes ses directions sont-elles conservées ?',
 'Compare une flèche sur un axe et une flèche diagonale ; annonce ce que signifie un facteur négatif.',
 'Applique la matrice diagonale (2,−1) à (1,0), (0,1) et (1,1).',
 '(1,0) donne (2,0), (0,1) donne (0,−1) : les droites sont invariantes et les facteurs valent 2 et −1. (1,1) donne (2,−1), non colinéaire. Un facteur négatif inverse le sens tout en conservant la droite.',
 'Un modèle multiplie à chaque pas les écarts horizontaux par 0,7 et les écarts verticaux par −0,4. Une petite erreur quelconque a-t-elle tendance à grandir, et laquelle des composantes peut alterner de signe ?',
 'Après n pas, les écarts valent 0,7ⁿx₀ et (−0,4)ⁿy₀. Les deux modules tendent vers zéro ; le signe vertical alterne si y₀≠0. Cette stabilité décrit le modèle linéaire et des facteurs constants, pas tous les systèmes réels.',
 'Pourquoi une rotation à angle droit en dimension deux n’a-t-elle pas de vecteur propre réel non nul ?',
 'Une telle rotation envoie toute flèche non nulle sur une flèche perpendiculaire, qui ne peut être un multiple réel de la première.',
 'Dans ℝ², la transformation A envoie (x ; y) sur (2x ; −y). Compare les trois vecteurs non nuls (1 ; 0), (0 ; 1) et (1 ; 1). On s’intéresse à la droite portée par chacun, pas seulement au sens de sa flèche.'
 ],
 'math-a1-19':[
 'Si des pas deviennent minuscules, suffit-il que leur longueur tende vers zéro pour limiter le trajet total ?',
 'Compare une série avec pas divisés par deux et une autre dont le n-ième pas vaut 1/n.',
 'Additionne les premiers termes ; puis regroupe la seconde suite en blocs d’indices de 2ᵏ+1 à 2ᵏ⁺¹.',
 'Les pas divisés par deux donnent une somme bornée grâce à la formule géométrique. Dans l’autre cas, un bloc de 2ᵏ pas vaut au moins 2ᵏ/2ᵏ⁺¹=1/2 ; les blocs s’accumulent sans borne même si chaque pas tend vers zéro. Une liste finie donne seulement une illustration.',
 'Un mécanisme idéal parcourt d’abord 6 m, puis à chaque fois le tiers de la distance précédente. Quelle longueur au total serait défendable au bout d’une infinité d’étapes ? Quel contrôle simple permet de réfuter la valeur 18 m ?',
 'La somme géométrique est 6/(1−1/3)=9 m. Après le premier pas la somme restante est un tiers du total, d’où S=6+S/3. La valeur 18 contredit directement cette relation. Il s’agit d’une limite idéale, pas d’une réalisation infinie.',
 'Que peut-on conclure sur une série si ses termes ne tendent pas vers zéro ?',
 'Elle ne converge pas : si ses sommes partielles tendaient vers une même limite, leur différence consécutive tendrait vers zéro.',
 'Les pas sont numérotés n ≥ 1. Série A : premier pas de 1 m et chaque pas suivant vaut la moitié du précédent. Série B : le pas de rang n vaut 1/n m. Compare les sommes des distances, pas seulement la longueur du dernier pas.'
 ],
 'math-a1-20':[
 'Un graphique peut-il rester continu quand une donnée manque exactement à une abscisse ?',
 'Distingue la limite des valeurs voisines et la valeur effectivement attribuée au point.',
 'Considère u(t)=2t+1 pour t≠2, et un fichier proposant successivement les valeurs 4 puis 5 en t=2.',
 'De part et d’autre u approche 5. Donner 4 crée un écart ; donner 5 définit le prolongement continu. Une fonction non définie en t=2 n’est pas continue en ce point au sens ordinaire : le prolongement est une nouvelle définition.',
 'Un tarif vaut 8 € pour une quantité strictement inférieure à 10, puis 12 € dès qu’elle atteint 10. Est-il possible d’effacer le saut sans changer les prix à côté du seuil ?',
 'Non. La limite à gauche est 8 €, à droite 12 €. Changer la seule valeur à 10 ne les rapproche pas ; il faudrait une modification des tarifs dans un voisinage.',
 'Si une fonction continue en a vaut 7, que doivent donner ses limites à gauche et à droite lorsqu’elles existent des deux côtés ?',
 'Elles valent toutes deux 7. La continuité impose que la limite bilatérale égale la valeur attribuée en a.',
 'Pour tout t réel sauf 2, le fichier donne u(t) = 2t + 1. Aucune valeur n’est définie à t = 2 au départ. Compare deux compléments proposés à ce seul point : u(2) = 4 ou u(2) = 5.'
 ],
 'math-a1-21':[
 'Une approximation affine devient-elle toujours quatre fois meilleure quand l’écart au point de référence est divisé par deux ?',
 'Compare deux calculs voisins puis formule une limite à cette régularité.',
 'Pour f(t)=t³, compare la courbe à sa tangente en 1 d’abord pour h=0,2, puis pour h=0,1. Développe (1+h)³ si nécessaire et cherche d’où vient l’écart.',
 'Comme (1+h)³=1+3h+3h²+h³, le taux de variation vaut 3+3h+h² et tend vers 3. La tangente donne 1+3h : elle écarte 3h²+h³. Le reste vaut 0,128 pour h=0,2 et 0,031 pour h=0,1 : rapport ≈4,13, non 4 exactement. Le terme quadratique domine ici près de 1, mais il peut être absent ailleurs.',
 'Une commande convertit un réglage u en une valeur f(u)=1/(1+u), les deux sans unité. On veut annoncer f(0,1) à partir de la tangente au réglage u=0. Donne l’estimation puis décide si elle est suffisante pour une tolérance d’erreur absolue de 0,005.',
 'f(0)=1. Pour h non nul près de zéro, le taux de variation vaut ((1/(1+h))−1)/h=−1/(1+h), qui tend vers −1. La tangente donne 1−0,1=0,9. La valeur exacte est 10/11 et l’erreur vaut 10/11−9/10=1/110≈0,00909. Elle dépasse 0,005 ; l’estimation sous-estime et ne suffit pas.',
 'Une courbe continue fait un angle net en un point. Quel contrôle indique si une pente unique y existe ?',
 'Comparer les limites des taux de variation à gauche et à droite. Des limites différentes empêchent la dérivée, même si la fonction est continue.',
 'On prend f(t) = t³ et on l’approche par sa tangente en t = 1. La distance au point de référence est divisée par deux : compare h = 0,2 et h = 0,1. Par « meilleure », on entend une erreur absolue plus petite entre la valeur exacte et son approximation.'
 ],
 'math-a1-22':[
 'Une rampe a une pente nulle à un endroit. Cet endroit est-il forcément le plus haut ou le plus bas ?',
 'Prédit ce qui distingue un aplatissement d’un changement de direction des variations.',
 'Compare h(t)=t³ et k(t)=t² près de 0 des deux côtés ; examine signes des dérivées et valeurs.',
 'Les deux dérivées s’annulent en 0. h reste croissante et traverse 0 ; k décroît avant 0 puis croît, ce qui donne un minimum. Une dérivée nulle désigne un candidat. Il faut aussi contrôler les bornes et les contraintes du problème.',
 'Un atelier modélise son bénéfice B en unités monétaires par B(q)=−q²+8q, où q est la quantité commandée et 0≤q≤3. La commande 4, suggérée par un collègue, est-elle utile pour décider ? Quelle commande conseiller dans ce modèle ?',
 'Le sommet sans contrainte est q=4, hors domaine. B′=8−2q reste positive sur [0;3] : le maximum admissible est q=3 et B=15 unités. Tester seulement les points stationnaires aurait manqué la borne.',
 'Dans g(x,y)=3x²+y, que donne le changement infinitésimal selon y à x fixe ?',
 'La dérivée partielle par rapport à y vaut 1 ; le terme en x est constant pendant cette comparaison.',
 'On compare deux courbes sur un voisinage de 0 des deux côtés : h(t) = t³ et k(t) = t². Le paramètre t est réel. Cherche si les valeurs passent de la hausse à la baisse, de la baisse à la hausse, ou continuent dans le même sens autour de 0.'
 ],
 'math-a1-23':[
 'Un tapis avance puis recule. Son déplacement nul à la fin signifie-t-il qu’il n’a parcouru aucune distance ?',
 'Prédit ce qui se compense et ce qui doit au contraire s’additionner.',
 'Prends v=+2 m/s pendant 1 s puis −1 m/s pendant 2 s ; représente les deux rectangles vitesse–temps.',
 'Les aires signées sont +2 m et −2 m, donc le déplacement est nul. Leurs valeurs absolues donnent une distance de 4 m. Cette distinction suppose une vitesse exprimée avec signe sur le même axe et le même référentiel.',
 'Un débit mesuré dans un tuyau est q(t)=3(t/(1 min))² litres par minute de t=1 à t=2 min et ne change pas de sens. Entre deux lectures, de combien le réservoir se remplit-il ?',
 'En prenant u=t/(1 min), le volume en litres vaut l’intégrale de 3u² entre 1 et 2. Une primitive est u³, donc le volume vaut 7 L. Multiplier la valeur finale 12 L/min par 1 min supposerait à tort un débit déjà constant pendant tout l’intervalle.',
 'Une primitive reçoit une constante +12. Cette constante change-t-elle une intégrale entre deux bornes fixes ?',
 'Non, elle figure dans les deux valeurs de la primitive et disparaît dans leur différence.',
 'Sur le même axe, pendant la première seconde la vitesse vaut +2 m/s. Pendant les deux secondes suivantes elle vaut −1 m/s. Prends l’aller comme sens positif. On compare déplacement signé et distance parcourue sur les 3 s.'
 ],
 'math-a1-24':[
 'Un signal revient vers une valeur de repos : quelle quantité décroît vraiment selon le modèle ?',
 'Propose deux trajectoires selon que la valeur initiale se trouve au-dessus ou au-dessous du repos.',
 'Modélise x′=−0,5(x−10), avec x(0)=14 ou 6. Vérifie le signe de x′ au premier instant.',
 'Les écarts au repos valent ±4e^(−0,5t). Dans un cas x diminue, dans l’autre x augmente, mais la norme de l’écart décroît dans les deux. Vérifier la dérivée et la condition initiale ; le coefficient doit avoir l’unité inverse de celle du temps.',
 'Une sonde dans une pièce à 18 °C est initialement à 26 °C. Deux minutes plus tard, l’écart à la pièce est divisé par deux. Si la vitesse de retour est à chaque instant proportionnelle à l’écart avec un coefficient constant et que la pièce ne varie pas, que lira-t-elle à six minutes ?',
 'L’écart initial est 8 °C. Le modèle exponentiel et le même facteur chaque deux minutes donnent 8×(1/2)³=1 °C ; lecture prévue 19 °C. La conclusion ne tient que si les conditions et le taux restent fixes.',
 'Une solution vérifie l’équation différentielle mais ne passe pas par la valeur demandée à t=0. Est-ce une réponse au problème posé ?',
 'Non. L’équation impose une famille de trajectoires, la condition initiale sélectionne le bon membre ; il faut contrôler les deux.',
 'Le signal x est sans unité et t est en secondes. Le modèle est x′ = −0,5(x−10), avec un taux de 0,5 s⁻¹ et un repos fixé à 10. Compare x(0) = 14 et x(0) = 6 pour t ≥ 0.'
 ],
 'math-a1-25':[
 'Combien de propositions différentes peut-on établir avec les mêmes trois ingrédients si leur ordre n’est pas évalué ?',
 'Teste deux listes réordonnées et annonce à quel moment elles représentent la même sélection.',
 'À partir de A,B,C,D,E, choisis trois ingrédients distincts ; compare ABC et BCA, puis compte via les choix successifs.',
 'En tenant compte de l’ordre : 5×4×3=60. Si un groupe ABC ne change pas quand on le permute, ses 3!=6 listes représentent un seul choix ; on a dix groupes. Avec répétition ou priorité, le contrat serait différent.',
 'Un musée met en vitrine deux objets parmi six. Deux cas : les places gauche et droite sont distinctes, ou l’annonce indique seulement quels objets sont exposés. Combien d’annonces différentes dans chaque cas ?',
 'Les places distinctes donnent 6×5=30 affectations. L’annonce sans ordre identifie les deux permutations de chaque paire, donc 15 possibilités. Si les deux places peuvent présenter le même objet, cette hypothèse n’est plus valable.',
 'Quand un mot de quatre signes peut utiliser plusieurs fois chaque signe, la formule n!/(n−4)! convient-elle ?',
 'Non, cette formule suppose des choix sans remise. Si chacun des n signes est disponible à chaque position, le nombre est n⁴.',
 'On dispose de cinq ingrédients distincts A, B, C, D et E. Une proposition en retient exactement trois, sans reprendre deux fois le même. Seule la composition compte : changer l’ordre de présentation ne change pas la proposition.'
 ],
 'math-a1-26':[
 'Additionner deux taux de signalement donne-t-il la proportion touchée par au moins un signal ?',
 'Indique ce qui arrive aux objets signalés par les deux tests.',
 'Sur dix fiches, quatre ont A, cinq ont B, et trois portent les deux. Compte l’union.',
 'Additionner 4+5 compte deux fois les 3 fiches communes. L’union contient donc 6 fiches ; sous un tirage équiprobable, sa probabilité est 0,6. On ne suppose pas l’indépendance des tests, et une fréquence de dix fiches n’est pas un taux de population.',
 'Deux alertes A et B ne se déclenchent jamais ensemble. Elles concernent respectivement un quart et un tiers des passages. Un technicien les dit indépendantes : est-ce possible dans ce modèle ?',
 'L’intersection est vide, donc P(A∩B)=0. L’indépendance exigerait 1/4×1/3=1/12, incompatible. La proportion ayant au moins une alerte est 1/4+1/3=7/12, non le produit.',
 'Si un tirage donne autant de chances à chacun des douze objets et que trois sont rouges, quelle est la probabilité de ne pas tirer rouge ?',
 'Il y a neuf objets non rouges, soit 9/12=3/4. Le complément vaut 1−3/12.',
 'On tire une fiche au hasard parmi dix fiches équiprobables. Quatre portent le signal A, cinq portent le signal B, dont trois qui portent à la fois A et B. « Au moins un » signifie A seul, B seul ou les deux.'
 ],
 'math-a1-27':[
 'Un tri détecte presque tous les objets abîmés, mais ils sont très rares. Que peut-on affirmer après sonnerie ?',
 'Écris quel groupe doit être au dénominateur quand on connaît la sonnerie.',
 'Lot fictif : 5 objets abîmés sur 1000, tous signalés ; 40 objets intacts déclenchent aussi. Sépare les deux chemins de signalement.',
 'Le signal regroupe 45 objets dont 5 abîmés, donc environ 11,1 % sont abîmés sachant la sonnerie. La sensibilité est 5/5 = 100 %, pas la valeur recherchée. Les quantités décrivent le lot synthétique ; un autre taux de base change le résultat.',
 'Deux ateliers utilisent un même contrôle qui signale 9 défauts sur 10 et 1 pièce saine sur 10. Les vrais défauts sont beaucoup plus courants dans l’un des ateliers. Dans lequel un signal est-il plus convaincant ? Illustre par 1000 pièces contenant 10 ou 100 défauts.',
 'Pour 10 défauts : 9 vrais et 99 faux signaux, donc 9/108≈8,3 %. Pour 100 défauts : 90 vrais et 90 faux, soit 50 %. Le contrôle a le même comportement par catégorie mais la composition des catégories et donc la valeur du signal changent.',
 'Lors d’un classement fictif, 12 des 40 affiches restaurées sont exposées. Il y a 30 affiches exposées en tout. Une affiche est choisie au hasard parmi les exposées : quelle fraction a été restaurée ? Explique pourquoi tu ne divises pas par 40.',
 'Restaurées et exposées : 12 ; exposées : 30. La probabilité est 12/30=40 %. Le rapport 12/40=30 % répond à la question inverse, la proportion d’exposées parmi les restaurées.',
 'On choisit au hasard un objet parmi 1 000 objets équiprobables. Sur les 5 objets abîmés, les 5 déclenchent un signal. Sur les 995 objets intacts, 40 déclenchent un signal. Chaque objet ne compte qu’une fois.'
 ],
 'math-a1-28':[
 'Deux jeux donnant le même bénéfice moyen ont-ils le même niveau de risque ?',
 'Compare le résultat certain de 2 points et un résultat de 0 ou 4 points avec probabilités égales.',
 'Calcule les deux espérances puis la moyenne des carrés des écarts au centre dans le second jeu.',
 'Les espérances valent 2 points. Dans le jeu fixe la variance est 0 ; dans l’autre elle vaut (4+4)/2=4 points², soit un écart-type de 2 points. La moyenne n’est pas une garantie pour une seule partie.',
 'Un appareil affiche 10 min à chaque essai. Un deuxième affiche 7 ou 13 min avec chances égales dans un modèle. Un groupe peut-il les distinguer avec seulement leurs moyennes théoriques ? Propose un autre indicateur et calcule-le.',
 'Non, même moyenne 10 min. Pour le second, les deux écarts ±3 donnent variance 9 min², écart-type 3 min. Le premier a variance nulle dans ce modèle. Dans un échantillon réel, il faut aussi vérifier le protocole et la répétabilité.',
 'Un dé fictif ne donne que 0 ou 1. Son espérance vaut 0,2. Que représente alors 0,2 ?',
 'La probabilité d’obtenir 1, égale à la moyenne théorique d’une variable de Bernoulli. Ce n’est pas une sortie individuelle du dé.',
 'Le premier jeu donne toujours 2 points. Le second donne soit 0, soit 4 points, chacun avec une probabilité de 1/2. Pour comparer la dispersion, mesure les écarts à la moyenne du jeu concerné.'
 ],
 'math-a1-29':[
 'Une unique valeur aberrante peut-elle faire gagner un groupe au classement sans déplacer son centre médian ?',
 'Anticipe la réaction de la médiane et de la moyenne avant de remplacer la dernière valeur.',
 'Compare 5,6,6,7,8 et 5,6,6,7,26. Calcule chacune des deux statistiques.',
 'La médiane reste 6, alors que la moyenne passe de 32/5=6,4 à 50/5=10. Le changement de la moyenne est de (26−8)/5=3,6. Il faut vérifier si l’extrême est une erreur ou une observation significative, pas le supprimer automatiquement.',
 'Une figure compare des effectifs par durée. La classe [0;2[ compte 12 entrées ; [2;6[ en compte 18. Qu’est-ce qui doit être plus haut dans un histogramme et quelle aire doit être plus grande ?',
 'Les densités sont 12/2=6 et 18/4=4,5 entrées par unité de durée. La première barre est plus haute mais sa superficie correspond à 12 ; la seconde a une plus grande aire (18). Comparer seulement les hauteurs fausserait le nombre.',
 'Deux séries ont la même moyenne. Est-il possible d’en reconnaître une plus dispersée ?',
 'Oui. Comparer un indicateur tel que l’écart-type, l’étendue ou l’écart interquartile selon le but. La moyenne ne renseigne pas sur les écarts.',
 'Voici deux séries fictives de cinq scores, déjà rangés : (5, 6, 6, 7, 8) puis (5, 6, 6, 7, 26). Seule la dernière valeur change. La moyenne est la somme divisée par cinq ; la médiane se lit à la troisième place.'
 ],
 'math-a1-30':[
 'Dix fois plus de réponses suffisent-elles si elles proviennent toujours du même quartier ?',
 'Nomme d’abord la population visée et les personnes réellement joignables.',
 'Propose deux plans fictifs : 1000 réponses d’un seul quartier et 200 invitations réparties selon une règle explicite entre quartiers.',
 'Le grand effectif peut rendre une moyenne plus stable pour le quartier observé sans décrire la ville. Répartir les invitations peut traiter la couverture mais il faut contrôler la non-réponse et la sélection. Aucun effectif seul ne donne un échantillon représentatif.',
 'Une commune veut estimer la part de tous ses ménages favorables à de nouveaux horaires. Les deux quartiers comptent chacun 1 000 ménages. Elle invite 100 ménages tirés au hasard dans chaque quartier. Parmi les réponses, on compte 64 oui sur 80 dans le Nord et 4 oui sur 20 dans le Sud. Compare la proportion brute et une moyenne donnant le même poids aux deux quartiers. Pourquoi aucune des deux ne suffit-elle à elle seule ? Propose un contrôle.',
 'Proportion brute : (64+4)/(80+20)=68 %, dominée par le Nord qui répond davantage. Les quartiers ont le même effectif, donc la moyenne des deux proportions de répondants vaut (80 % + 20 %)/2=50 %. Mais elle suppose, sans preuve, que dans chaque quartier les répondants ressemblent aux non-répondants. Relancer par un autre canal un sous-échantillon tiré au hasard parmi les non-répondants, puis comparer, permet de vérifier en partie cette limite.',
 'Sous indépendance et variance commune, combien de fois plus d’observations pour diviser l’erreur-type par trois ?',
 'Neuf fois plus, car elle est proportionnelle à 1/√n. Ce calcul ne corrige ni biais ni dépendance.',
 'On veut décrire l’ensemble des habitants d’une ville fictive composée de plusieurs quartiers. Plan A : 1 000 réponses, toutes du même quartier. Plan B : 200 invitations réparties entre quartiers ; leur mode de répartition reste à définir. Une invitation n’est pas une réponse.'
 ],
 'math-a1-31':[
 'Un cadran ne comporte que douze cases : avancer toujours de trois cases permet-il de toutes les visiter ?',
 'Prédit quelles cases on reverra et quand la trajectoire reviendra au point de départ.',
 'Depuis la case 0, note les restes modulo 12 après chaque pas de 3.',
 'Le trajet donne 0,3,6,9,0 ; les multiples de 3 seulement sont atteints. On revient après quatre pas, car 4×3 est le plus petit multiple positif de 12 obtenu ainsi. L’opération additive est réversible pas à pas mais l’orbite n’est pas toute la grille.',
 'Un code pédagogique à 10 valeurs applique x↦4x modulo 10. Le récepteur affirme qu’il retrouvera toujours x. Peut-on produire deux entrées différentes qui donnent le même résultat ? Explique ce que cela prouve.',
 '0 et 5 donnent tous deux 0 modulo 10 (4×5=20). La transformation n’est pas injective, donc l’inversion unique est impossible. Il s’agit d’un modèle de congruences, non d’un protocole de sécurité.',
 'Quel moyen rapide de vérifier que 49 et 7 ont le même reste modulo 6 ?',
 'Leur différence 42 est divisible par 6 ; les deux restes valent 1.',
 'Le cadran comporte les cases 0 à 11. Pars de 0 et avance de 3 à chaque pas, toujours dans le même sens. Après 11 on revient à 0 : la case obtenue est le reste de la division du nombre total de cases parcourues par 12.'
 ],
 'math-a1-32':[
 'Quand le chemin avec le moins d’étapes est-il aussi le plus rapide ?',
 'Imagine un raccourci direct mais lent et prédis s’il gagnera selon les deux critères.',
 'A→D prend 8 min, A→B puis B→D prennent chacune 2 min. Compare nombre d’arcs et durée.',
 'L’arc direct gagne en nombre d’étapes (1 au lieu de 2), perd en durée (8 min contre 4). Un parcours en largeur minimise les arcs si le graphe est non pondéré ou les coûts positifs tous égaux. Les données de durée demandent un calcul approprié au coût choisi.',
 'Un service affirme que tout site joignable depuis l’accueil peut revenir à l’accueil. On a les liens A→B, A→C, B→D, D→A. Depuis quel site l’affirmation échoue-t-elle, et comment l’établir sans inventer des liens ?',
 'C est joignable depuis A mais n’a aucun arc sortant : aucun chemin de retour. Pour B, B→D→A ; pour D, D→A. Sur un graphe orienté les deux sens ne s’infèrent pas l’un de l’autre.',
 'Quelle information ajouter à un parcours en largeur pour expliquer le chemin découvert, pas seulement la distance ?',
 'Enregistrer un prédécesseur pour chaque sommet lors de sa première découverte ; remonter ces liens pour reconstruire le chemin.',
 'Le graphe est orienté ; les seuls trajets directs sont A→D (8 min), A→B (2 min) et B→D (2 min). Le départ est A et l’arrivée D. Chaque flèche compte pour une étape, quelle que soit sa durée.'
 ],
 'math-a1-33':[
 'Un programme détecte un changement de signe. Peut-il promettre une racine sans regarder le comportement entre les bornes ?',
 'Propose deux courbes de mêmes signes aux extrémités, dont une saute la valeur zéro.',
 'Compare f(x)=x et g(x)=−1 pour x<0, +1 sinon, sur [−1;1].',
 'Les deux vont d’un signe négatif à un signe positif, mais seule f est continue et atteint zéro. Pour g, le saut contredit l’hypothèse du théorème des valeurs intermédiaires. Réduire la largeur d’un intervalle autour d’un saut ne fabrique pas une racine.',
 'Une fonction continue f est comparée à zéro par un appareil dont chaque indication a une erreur absolue au plus de 0,03. Aux entrées 2 et 6, il affiche −0,10 et +0,12. À l’entrée 4, il affiche +0,01. Quelle existence peut-on garantir, et peut-on réduire l’intervalle grâce à cette troisième indication ?',
 'Aux bornes les vraies valeurs sont dans [−0,13;−0,07] et [+0,09;+0,15] : signes certains et racine garantie dans [2;6] par continuité. Au milieu, l’intervalle [−0,02;+0,04] contient les deux signes et zéro. On ne peut pas garantir la conservation d’une racine dans une moitié en se fondant sur ce seul signe affiché. Il faut une meilleure précision ou une autre indication dont le signe soit certain.',
 'Pourquoi une erreur absolue de 0,01 peut-elle être faible dans un problème et forte dans un autre ?',
 'Elle doit être comparée à l’échelle de la quantité : près de zéro une même erreur absolue représente une fraction beaucoup plus grande, si la valeur n’est pas nulle.',
 'Sur [−1;1], compare deux fonctions : f(x)=x ; g(x)=−1 lorsque x est strictement négatif, et g(x)=+1 lorsque x est positif ou nul. Leurs valeurs aux bornes sont négatives à gauche et positives à droite.'
 ],
 'math-a1-34':[
 'Deux variations de +25 % puis −20 % s’annulent-elles ?',
 'Ne te fie pas à leur somme ; prévois leurs bases puis choisis un prix de départ simple.',
 'Sur 100 unités, applique successivement les facteurs 1,25 puis 0,80.',
 'Le niveau passe de 100 à 125 puis à 100. Les variations s’annulent car 1,25×0,80=1, non parce que leurs pourcentages s’ajoutent. Cet exemple idéal ne tient compte ni de frais ni de changements de convention.',
 'Deux filières réduisent un budget de 18 %. La première applique une unique remise de 18 %. La seconde propose deux remises de 9 % sur le montant courant. Sont-elles équivalentes ?',
 'Montants finaux : 0,82 du prix initial et 0,91²=0,8281. La seconde réduit de 17,19 %, un peu moins. Les deux remises n’ont pas la même base. C’est une comparaison arithmétique, pas une recommandation financière.',
 'Dans un modèle d’intérêt simple, sur quel capital applique-t-on chaque taux de période ?',
 'Sur le capital initial. En capitalisation composée, le taux s’applique au capital de la période, intérêts précédents compris.',
 'On part d’un montant fictif de 100 unités. Il augmente d’abord de 25 %, puis baisse de 20 % du nouveau montant. Il n’y a ni frais, ni autre mouvement entre les deux variations.'
 ],
 'math-a1-35':[
 'Deux modèles collent aux deux premières observations. Leur accord suffit-il à prévoir la troisième ?',
 'Fabrique deux règles plausibles qui partent des mêmes données et donnent ensuite des prévisions différentes.',
 'Mesures fictives 50 à t=0 et 60 à t=1. Compare « +10 chaque période » et « ×1,2 chaque période » à t=2 et t=3.',
 'L’additif donne 70 puis 80 ; le multiplicatif 72 puis 86,4. Les deux modèles sont ajustés aux mêmes points, mais extrapoler suppose que le mécanisme retenu se maintient. Une erreur de mesure pourrait masquer l’écart au début ; réserver des points indépendants pour départager.',
 'Un particulier suit la température d’un contenant au fil de mesures fictives. Les changements observés deviennent plus faibles à l’approche de la pièce. Une règle de baisse de 5 degrés à chaque minute peut-elle convenir longtemps ? Quel essai pourrait départager deux modèles ?',
 'Une baisse absolue constante finirait par traverser la température de la pièce. Un retour proportionnel à l’écart prévoit au contraire un rapprochement. Relever des écarts à pas de temps réguliers, comparer différence constante et rapport constant sur des points qui n’ont pas servi au réglage, tenir compte du bruit et de la stabilité de la pièce.',
 'Pourquoi des résidus calculés sur les seules données de réglage ne valident-ils pas les prédictions futures ?',
 'Un modèle se règle précisément sur ces données et peut apprendre leur bruit ou leur intervalle limité. Tester sur de nouvelles observations et annoncer les conditions.',
 'Deux mesures fictives d’une même quantité sont disponibles : 50 au départ (t=0) et 60 une période plus tard (t=1). Les périodes sont de même durée. Le premier modèle ajoute 10 à chaque pas ; le second multiplie la valeur courante par 1,2 à chaque pas.'
 ],
 'math-a1-36':[
 'Avoir optimisé un résultat sans contrainte suffit-il à prendre une décision réelle ?',
 'Annonce les hypothèses, puis invente une restriction qui changerait la solution.',
 'Dans un problème fictif, deux groupes se partagent 14 places et l’on maximise le produit des effectifs. Compare le partage libre et la contrainte qu’un groupe ait au plus 4 places.',
 'Avec x places dans un groupe, x(14−x)=49−(x−7)² : maximum libre à 7 et 7. Sous 0≤x≤4, la meilleure borne est 4 et 10, produit 40. Une solution calculée peut être inapplicable si elle oublie le domaine du projet.',
 'Une bibliothèque veut équilibrer deux plages de rendez-vous en répartissant exactement 15 créneaux, chacun indivisible. Son critère d’équilibre est de réduire l’écart d’effectif. Donne une recommandation et justifie pourquoi une solution continue ne suffit pas.',
 'Un partage continu donnerait 7,5 de chaque côté, irréalisable. Les entiers les plus proches sont 7 et 8, écart 1 ; écart 0 impossible car 15 est impair. Annoncer le critère choisi, vérifier la capacité des deux plages et noter que l’équilibre ne mesure pas leur fréquentation effective.',
 'Dans ton dossier, que doit pouvoir refaire un autre lecteur sans t’interroger ?',
 'Retrouver question, domaine, données, hypothèses, calcul et contrôle, puis vérifier la portée et les limites de la conclusion.',
 'Répartis 14 places entre un groupe A et un groupe B sans laisser de place libre. Les effectifs entiers sont positifs ou nuls. Compare le meilleur produit des deux effectifs sans autre limite, puis si le groupe A a au plus 4 places.'
 ]
}});

registerA1CharterCases({math:{
 'fondements-2':[
  'Albert R. Meyer et Ronitt Rubinfeld · MIT, 6.042J/18.062J, exercice de cours du 12 septembre 2005, p. 1 · anglais. Consulté le 4 décembre 2026.',
  'Lire une preuve d’irrationalité',
  'https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2005/da284f811125570135690a010a7f528e_cp2m.pdf#page=1',
  'Observe où intervient l’hypothèse que la fraction est déjà simplifiée : rendre seulement le numérateur pair ne suffirait pas. Il faut établir le même facteur dans le dénominateur.',
  'Le cours donne sa propre démonstration ; le PDF de référence est proposé par lien, sans reproduction. La preuve concerne une valeur exacte et non ses approximations.'
 ],
 'math-a1-08':[
  'Jay Abramson · OpenStax, Precalculus 2e, §1.4 « Composition of Functions », 2021 · anglais. Consulté le 4 décembre 2026.',
  'Lire le domaine d’une composition',
  'https://openstax.org/books/precalculus-2e/pages/1-4-composition-of-functions',
  'En composant deux fonctions, contrôle d’abord l’entrée de la fonction intérieure puis sa sortie, qui sera l’entrée de la seconde. L’ordre intervient jusque dans le domaine, indépendamment de la présentation graphique.',
  'Exercices et cas dans Academia originaux ; lecture facultative en ligne, proposée sans reproduction.'
 ],
 'math-a1-21':[
  'Gilbert Strang et Edwin Hermann · OpenStax, Calculus Volume 1, §4.2 « Linear Approximations and Differentials », 2016 · anglais. Consulté le 4 décembre 2026.',
  'Distinguer tangente et valeur exacte',
  'https://openstax.org/books/calculus-volume-1/pages/4-2-linear-approximations-and-differentials',
  'Au voisinage d’un point de référence, la tangente reproduit la valeur et la pente. Pour une tolérance demandée, ce ne sont pourtant pas ces seules données qui suffisent : il faut comparer l’approximation et la courbe, ou borner l’erreur.',
  'Exemples originaux étalonnés par calcul exact dans le cours ; la source est proposée par lien, sans reproduction.'
 ],
 'math-a1-24':[
  'Gilbert Strang et Edwin Hermann · OpenStax, Calculus Volume 2, §4.3 « Separable Equations », 2016 · anglais. Consulté le 4 décembre 2026.',
  'Deux vérifications pour une solution différentielle',
  'https://openstax.org/books/calculus-volume-2/pages/4-3-separable-equations',
  'Dans la méthode de séparation, repérer d’abord les éventuelles solutions constantes. La condition initiale sert ensuite à choisir la constante d’intégration : elle ne remplace pas l’équation satisfaite par la dérivée.',
  'Le modèle exponentiel étudié porte sur un coefficient et un niveau d’équilibre constants. La ressource est proposée par lien sans reproduction.'
 ],
 'math-a1-27':[
  'OpenStax · Principles of Data Science, §3.4 « Probability Theory », édition publique · anglais. Consulté le 4 décembre 2026.',
  'Justifier le dénominateur d’une probabilité conditionnelle',
  'https://openstax.org/books/principles-data-science/pages/3-4-probability-theory',
  'La formule de Bayes change le sens du conditionnement. Un tableau d’effectifs rend visibles le groupe où l’on compte et les deux types de signal, au lieu de confondre probabilité d’un signal et valeur du signal.',
  'Les effectifs du cours sont construits pour apprendre. Aucune inférence sur un véritable système de contrôle ; source proposée par lien, sans reproduction.'
 ],
 'math-a1-30':[
  'Barbara Illowsky et Susan Dean · OpenStax, Introductory Statistics 2e, §1.2 « Data, Sampling, and Variation », 2023 · anglais. Consulté le 4 décembre 2026.',
  'Biais de couverture et non-réponse',
  'https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling',
  'Compare la population cible, les personnes invitées et celles qui répondent réellement. Un plan de tirage peut répondre au premier problème sans résoudre le second.',
  'Les proportions affichées dans la leçon sont fictives. Pondérer la réponse par quartier ne vérifie pas la ressemblance entre répondants et non-répondants. Source proposée par lien, sans reproduction.'
 ],
 'math-a1-33':[
  'Gilbert Strang et Edwin Hermann · OpenStax, Calculus Volume 1, §2.4 « Continuity », exemple 2.36, 2016 · anglais. Consulté le 4 décembre 2026.',
  'Un changement de signe fiable borne une racine',
  'https://openstax.org/books/calculus-volume-1/pages/2-4-continuity',
  'Avec une fonction continue sur l’intervalle et des signes opposés aux bornes, le théorème des valeurs intermédiaires garantit au moins un zéro. Les calculs de dichotomie du cours exploitent cette garantie, à chaque étape où les deux signes restent certains.',
  'L’existence n’est pas l’unicité. L’incertitude de mesure du cas de transfert est fictive, distincte du théorème. Source proposée par lien, sans reproduction.'
 ],
 'math-a1-07':[
  'Témoin manuscrit numérisé, en arabe · Bodleian Libraries, University of Oxford, MS. Huntington 214. Traité attribué à Muḥammad ibn Mūsā al-Khwārizmī, rédigé au IXe siècle ; la numérisation est celle d’une copie postérieure. Consulté le 4 décembre 2026.',
  'Al-jabr : comparer une résolution géométrique et l’écriture moderne',
  'https://digital.bodleian.ox.ac.uk/inquire/p/279c00b0-6f7e-49a1-ab39-9d6296260a18',
  'Le traité classe notamment les problèmes associant carrés, racines et nombres. Dans le problème historique modernisé x²+10x=39, ajouter 25 permet de former le carré (x+5)²=64. La longueur positive attendue est x=3. Compare avec la lecture sur ℝ : x=−13 vérifie aussi l’équation, mais ne représente pas cette longueur.',
  'Ce calcul est notre reformulation en notation moderne, non une transcription et non une image d’origine. Le cadre géométrique et la sélection de longueurs ne sont pas un défaut de la méthode. Notice et numérisation citées par lien, sans reproduction.'
 ],
 'math-a1-31':[
  'Texte ancien en édition digitale commentée · Euclide, Éléments, livre IX, proposition 20, v. 300 av. notre ère. Traduction et présentation en anglais : David E. Joyce, Clark University. Consulté le 4 décembre 2026.',
  'Éléments : une quantité de nombres premiers sans borne finie',
  'https://mathcs.clarku.edu/~djoyce/java/elements/bookIX/propIX20.html',
  'Euclide prend un multiple commun des nombres premiers donnés puis lui ajoute une unité. Aucun des premiers donnés ne divise ce nouveau nombre puisque chacun laisse un reste 1. S’il n’est pas premier, un de ses diviseurs premiers fournit un nouvel élément. Teste le piège sur le produit de 2, 3, 5, 7, 11 et 13 : son successeur 30 031 est composé (59×509) mais ses facteurs sont nouveaux.',
  'Exemple numérique moderne, non présent dans le texte ancien ; le raisonnement s’appuie sur divisibilité et existence d’un facteur premier. Traduction et version numérique citées par lien, sans recopie.'
 ],
 'math-a1-32':[
  'Publication d’origine en latin · Leonhard Euler, mémoire E53 écrit en 1735, publié en 1741 dans les Commentarii de l’Académie de Saint-Pétersbourg, volume 8, p. 128–140. Archive : University of the Pacific. Consultée le 4 décembre 2026.',
  'Les sept ponts de Königsberg : déplacer la question de la longueur vers les connexions',
  'https://scholarlycommons.pacific.edu/euler-works/53/',
  'Observe que les longueurs des ponts ne comptent pas quand le problème exige de traverser chacun une seule fois. À chaque territoire intérieur au parcours, une arrivée doit s’apparier à un départ. Le modèle a quatre territoires de degrés 5, 3, 3 et 3 : plus de deux degrés impairs rendent impossible le trajet demandé ; au plus deux peuvent être des extrémités.',
  'Le graphe est une lecture moderne du problème historique. Ce test n’est ni une carte actuelle ni une recherche du chemin le plus court ; la source est citée sans reproduction du plan.'
 ]
}});
