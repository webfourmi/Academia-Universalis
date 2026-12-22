registerA1CharterInstaller(()=>{
 const chapters={
  'math-a1-14':{
   sections:[
    `Deux capteurs fournissent des combinaisons différentes de deux grandeurs inconnues. Chaque égalité indique quelles paires seraient compatibles avec l’une des observations. Résoudre le système consiste à trouver les paires qui satisfont les deux observations à la fois. Dans le plan, si chaque équation décrit une droite, la solution est leur intersection.

La méthode de Gauss transforme les équations en un système plus facile à lire. On peut les permuter, multiplier une équation par un nombre non nul ou ajouter à une équation un multiple d’une autre, en gardant cette autre équation. Chacune de ces opérations est réversible. Par exemple, après avoir retranché deux fois la première ligne à la seconde, il suffit d’ajouter deux fois la première pour retrouver les données initiales. L’opération porte sur toute l’équation, terme constant compris.`,
    `Dans x+y=5 et 2x−y=1, on prend le coefficient 1 de x dans la première ligne comme pivot. C’est le terme non nul qui sert à éliminer x de la ligne suivante. En retranchant deux fois la première ligne à la seconde, on obtient (2−2)x+(−1−2)y=1−2×5, donc −3y=−9. On en déduit y=3 et, par retour à la première équation, x=2. Vérifie les deux mesures : 2+3=5 et 2×2−3=1.

Si le coefficient proposé comme pivot est nul, on cherche dans la même colonne une ligne disponible dont le coefficient est non nul. On peut la remonter par permutation. Si toutes les lignes disponibles ont zéro dans cette colonne, on avance à la suivante. Une ligne 0=1 obtenue après élimination établit une contradiction. Elle signifie qu’aucune paire ne satisfaisait le système initial.`,
    `Fais varier la seconde mesure. Prenons x+y=4 et 2x+ay=10. En soustrayant deux fois la première ligne à la seconde, on obtient (a−2)y=2. Avant de diviser, sépare deux cas. Pour a=3, y=2 puis x=2. Pour a=2, la ligne demande 0=2. On ne peut pas réparer cette contradiction en choisissant une autre valeur de x.

Si le second capteur affiche 8 au lieu de 10 et si a=2, la dernière ligne devient 0=0. Elle n’impose aucune nouvelle condition. La première mesure reste valable. Choisir y=t impose x=4−t, et chaque réel t donne une solution. Pour déterminer les deux inconnues, il faut une mesure qui distingue ces solutions. Le capteur x−y le ferait puisque sa lecture 4−2t varie avec t.

Compare maintenant x+2y=4 et 3x+6y=c. Soustraire trois fois la première ligne à la seconde donne 0=c−12. Si c=13, on lit 0=1. Les deux droites sont parallèles et distinctes. Si c=12, la ligne 0=0 est satisfaite par tous les nombres. Elle n’ajoute aucune condition, mais la première ligne reste à respecter.

Pour décrire toutes les solutions du cas c=12, pose y=t, où t est un réel quelconque. Alors x=4−2t. Les paires (4−2t ; t) conviennent, puisque leur substitution donne 4 dans la première équation et 12 dans la seconde. Réciproquement, toute solution a une valeur y=t et la première ligne force x=4−2t. On a ainsi établi à la fois que le paramétrage ne produit aucun intrus et qu’il n’oublie aucune solution.`
   ],
   summary:'Élimine par des opérations réversibles sur les lignes entières. Lis séparément les pivots, la contradiction éventuelle et les variables libres, puis vérifie la solution dans les données initiales.',
   questions:[
    [1,'Quelle opération garantit que le système garde exactement ses solutions ?',['Ajouter deux fois la première ligne à la seconde en gardant la première.','Multiplier la première ligne par zéro.','Modifier les coefficients d’une ligne en gardant toujours son terme constant.'],0,'L’addition indiquée est défaite en retranchant deux fois la première ligne à la seconde.'],
    [2,'Pour x+y=5 et 2x−y=1, que donne la seconde ligne moins deux fois la première ?',['−3y=1','−3y=−9','3y=−9'],1,'Le coefficient de y vaut −1−2 et le terme constant 1−10.'],
    [3,'Quelles paires résolvent x+2y=4 et 3x+6y=12 ?',['Uniquement (4 ; 0).','Toutes les paires (x ; y).','Toutes les paires (4−2t ; t), avec t réel.'],2,'La seconde équation est le triple de la première. Prendre y=t laisse x=4−2t.'],
    [2,'La première ligne commence par 0x et la seconde par 3x. Que faire pour choisir un pivot en x en première position ?',['Permuter les deux lignes.','Diviser la première ligne par zéro.','Effacer le terme constant de la première ligne.'],0,'La permutation apporte le coefficient 3 en première position et préserve le système.']
   ]
  },
  'math-a1-15':{
   sections:[
    `Une matrice représente une transformation linéaire une fois les bases choisies. Une matrice à n colonnes reçoit n coordonnées. Avec m lignes, elle produit m coordonnées. Dans le produit AB appliqué à un vecteur v, B agit d’abord, puis A agit sur Bv. Pour que le passage soit possible, le nombre de colonnes de A doit correspondre au nombre de lignes de B.

Soient A=[[1,2],[0,1]] et B=[[3,1],[2,4]]. Pour l’entrée en première ligne et seconde colonne de AB, prends la première ligne de A, (1 ; 2), et la seconde colonne de B, (1 ; 4). Leur produit scalaire vaut 1×1+2×4=9. En calculant les trois autres entrées de la même façon, on obtient [[7,9],[2,4]].`,
    `Pour une matrice carrée [[a,b],[c,d]], les colonnes sont les images des vecteurs de la base usuelle. Le carré unité devient le parallélogramme construit sur (a ; c) et (b ; d). Son aire signée vaut ad−bc, le déterminant. On peut lire le signe en regardant l’ordre des colonnes. Ainsi [[0,1],[1,0]] échange les axes, garde l’aire et inverse l’orientation : son déterminant vaut −1.

Écris M=[[2,1],[0,−1]]. Son action se lit colonne par colonne. Le déplacement horizontal unité devient u=(2,0), le vertical devient v=(1,−1). Le point (3,2) demande donc trois pas u et deux pas v, soit (8,−2). Vérifie ligne par ligne, 2×3+1×2=8 et 0×3−1×2=−2.

Pour tracer l’image du carré, relie dans l’ordre 0, u, u+v et v, puis ferme la figure. La base mesure 2 et la hauteur 1. L’aire vaut 2 tandis que le déterminant vaut −2. Le signe indique que le parcours des sommets a changé de sens. Si l’on remplace le 1 de la seconde colonne par 5, le bord supérieur de l’image initiale reste en place et le bord inférieur glisse horizontalement. La hauteur et l’aire restent inchangées.

Si les deux colonnes sont colinéaires, le parallélogramme s’aplatit et son aire est nulle. Par exemple, [[1,2],[2,4]] envoie les deux vecteurs de base dans la même direction. Son déterminant vaut 4−4=0 et la transformation ne peut pas retrouver une entrée unique à partir de sa sortie.`,
    `Une matrice carrée est inversible si son déterminant est non nul. Elle représente alors une transformation que l’on peut défaire. Pour deux matrices carrées de même ordre, det(AB)=det(A) det(B). En dimension deux, cette formule exprime notamment que les facteurs d’aire et les changements d’orientation se composent.

Considère D(x,y)=(2x,y) et R(x,y)=(−y,x). En appliquant D puis R à (1 ; 0), le point intermédiaire est (2 ; 0) et la sortie (0 ; 2). En faisant R puis D, l’intermédiaire est (0 ; 1), qui reste inchangé sous D. Les deux transformations composées multiplient pourtant les aires par 2. Pour comparer deux transformations linéaires, il suffit de comparer leurs effets sur tous les vecteurs d’une base. Un seul vecteur qui donne deux images différentes suffit à établir qu’elles diffèrent.`
   ],
   summary:'Dans AB, applique B puis A. Les colonnes donnent les images des vecteurs de base. Le déterminant porte sur une matrice carrée et permet de décider si sa transformation est inversible.',
   questions:[
    [1,'Si A est une matrice 2×3 et B une matrice 3×4, quelle taille a AB ?',['2×4','3×3','4×2'],0,'B produit trois coordonnées pour l’entrée de A. Le produit reçoit quatre coordonnées et en fournit deux.'],
    [1,'Pour A=[[1,2],[0,1]] et B=[[3,1],[2,4]], quelle est l’entrée de AB à la première ligne et seconde colonne ?',['5','9','7'],1,'Le produit de (1 ; 2) par la colonne (1 ; 4) vaut 1+8.'],
    [2,'Que vaut le déterminant de [[0,1],[1,0]] ?',['+1','0','−1'],2,'Le calcul est 0×0−1×1. L’aire est préservée avec inversion de l’orientation.'],
    [3,'Si D(x,y)=(2x,y) et R(x,y)=(−y,x), que vaut D(R(1,0)) ?',['(0 ; 1)','(0 ; 2)','(2 ; 0)'],0,'R agit en premier et donne (0 ; 1). D double la première coordonnée, déjà nulle.']
   ]
  },
  'math-a1-16':{
   sections:[
    `Suppose que deux commandes déplacent un plateau dans les directions u=(1 ; 0) et v=(1 ; 1). Une combinaison linéaire est une somme a u+b v, où a et b peuvent être réels, y compris négatifs. Ici cette somme vaut (a+b ; b). Pour atteindre un point quelconque (x ; y), prends b=y, puis a=x−y. Les deux directions engendrent donc tout ℝ², c’est-à-dire qu’elles permettent d’obtenir chacun de ses vecteurs.

Pour tester l’indépendance, cherche maintenant quand a u+b v donne zéro. La seconde coordonnée impose b=0, puis la première impose a=0. Aucun choix non nul de coefficients ne s’annule. Si on ajoute w=(2 ; 1)=u+v, la relation u+v−w=0 montre que la nouvelle famille est dépendante, même si elle engendre toujours ℝ².`,
    `Un sous-espace d’un espace vectoriel contient zéro et garde le résultat des sommes et des multiplications par des scalaires. La droite y=2x est l’ensemble des vecteurs t(1 ; 2), avec t réel. Elle contient zéro pour t=0. Ajouter deux de ces vecteurs donne (t₁+t₂)(1 ; 2) et en multiplier un par k donne (kt)(1 ; 2). Ces deux résultats sont encore sur la droite.

La droite y=2x+1 a la même direction, mais le point (0 ; 0) n’y appartient pas. Elle échoue donc au premier test. Une contrainte linéaire homogène, où le membre droit est zéro, permet ici de garder la stabilité. Un décalage indépendant des coordonnées change la situation.`,
    `Dans ℝ³, étudie le plan 2x−y+z=0. Choisis les coordonnées libres y=s et z=t. On obtient x=(s−t)/2. Tout vecteur du plan est donc s(1/2,1,0)+t(−1/2,0,1). Réciproquement, remplacer x,y,z dans l’équation donne s−t−s+t=0 pour tout couple (s,t). Les deux vecteurs engendrent exactement le plan.

Reste à exclure une redondance. Si cette combinaison vaut zéro, sa deuxième coordonnée impose s=0 et la troisième impose t=0. La famille est libre. Les deux tests réunis donnent une base et la dimension 2. Pour éviter les fractions, on peut doubler chaque vecteur. Les coefficients d’un point donné sont alors divisés par deux.

Une base d’un espace engendre cet espace et est indépendante. L’engendrement garantit l’existence des coordonnées. Pour leur unicité, suppose qu’un même vecteur possède deux jeux de coefficients. Soustrais les deux écritures. Tu obtiens une combinaison nulle, et l’indépendance oblige tous les écarts de coefficients à être nuls. Le nombre de vecteurs d’une base est la dimension de l’espace.

Dans ℝ³, les vecteurs (1 ; 0 ; 0) et (0 ; 1 ; 0) sont indépendants : leurs coefficients se lisent séparément. Leurs combinaisons ont toujours une troisième coordonnée nulle. Ils forment donc une base du plan z=0, de dimension 2. Ils ne peuvent pas produire (0 ; 0 ; 1), qui appartient à ℝ³. La mention de l’espace visé fait partie de la réponse.`
   ],
   summary:'Indique l’espace visé. Vérifie d’abord quels vecteurs la famille engendre, puis montre que seule la combinaison aux coefficients nuls s’annule.',
   questions:[
    [1,'Avec u=(1 ; 0) et v=(1 ; 1), quels coefficients donnent (4 ; 3)=a u+b v ?',['a=1 et b=3','a=4 et b=3','a=3 et b=1'],0,'La deuxième coordonnée impose b=3, puis a+b=4 impose a=1.'],
    [1,'Si w=u+v, que prouvent les coefficients (1 ; 1 ; −1) pour la famille (u,v,w) ?',['La famille est indépendante.','La famille est dépendante.','La famille n’engendre aucun espace.'],1,'Ils donnent la combinaison nulle u+v−w alors qu’ils ne sont pas tous nuls.'],
    [2,'Quel ensemble est un sous-espace de ℝ² ?',['La droite y=2x+1.','L’ensemble x≥0.','La droite y=2x.'],2,'Tous les vecteurs de la droite sont des multiples de (1 ; 2) et forment un ensemble stable.'],
    [3,'De quel espace les vecteurs (1 ; 0 ; 0) et (0 ; 1 ; 0) sont-ils une base ?',['Le plan z=0.','Tout ℝ³.','La droite z=0 et y=0.'],0,'Leurs combinaisons sont exactement les vecteurs (a ; b ; 0) et leurs deux coefficients sont uniques.']
   ]
  },
  'math-a1-17':{
   sections:[
    `On modélise un dispositif par une application T qui associe une sortie à chaque entrée. Pour qu’elle soit linéaire, l’image d’une combinaison αu+βv doit valoir αT(u)+βT(v) pour tous les vecteurs u,v et tous les scalaires α,β. Cette propriété exprime ensemble l’addition des réponses et leur proportionnalité aux coefficients. Elle entraîne T(0)=0, par exemple en prenant les deux coefficients nuls.

Si le dispositif ajoute un décalage constant b≠0 au produit Ax, sa sortie au zéro vaut b. Il échoue au test nécessaire. Inversement, F(x)=x² sur ℝ envoie bien zéro sur zéro, mais F(2×1)=4 et 2F(1)=2. Une vérification au zéro suffit à éliminer certains modèles. Pour établir la linéarité, il faut vérifier la propriété de combinaison pour toutes les entrées.`,
    `Dans ℝ², prends les vecteurs de base e₁=(1 ; 0) et e₂=(0 ; 1). Si T(e₁)=(1 ; 0) et T(e₂)=(2 ; 0), la linéarité impose T(x,y)=xT(e₁)+yT(e₂)=(x+2y ; 0). Les coordonnées de ces deux images sont les colonnes de la matrice [[1,2],[0,0]]. Dans d’autres bases, les colonnes se lisent de la même façon, avec les coordonnées mesurées dans la base d’arrivée.

Ainsi T(1,2)=(5 ; 0). La matrice indique à la fois comment prédire une sortie et quelles directions contribueront de la même façon. Ici chaque colonne est horizontale, ce qui annonce que les sorties sont toutes sur un même axe.`,
    `Pour comprendre ce que perd une mesure, prends F(x,y)=(x−y,2x−2y). Ses deux colonnes (1,2) et (−1,−2) sont opposées. Toutes les sorties ont la forme (s,2s). Est-ce toute cette droite ? Oui, car l’entrée (s,0) réalise n’importe quelle valeur de s. Une sortie (3,5) est donc impossible, alors que (3,6) possède une infinité d’antécédents (3+t,t).

Compare deux entrées u et v. Par linéarité, F(u)=F(v) équivaut à F(u−v)=0. Or F(x,y)=0 revient à x=y. On peut déplacer l’entrée de n’importe quel multiple de (1,1) sans changer la lecture. Cette direction invisible explique à la fois pourquoi on ne retrouve pas l’entrée et pourquoi toutes les solutions pour (3,6) dépendent d’un seul paramètre.

Le noyau est l’ensemble des entrées envoyées sur zéro. Ici x+2y=0 donne (x ; y)=t(−2 ; 1). L’image est l’ensemble des sorties. Comme T(a,0)=(a ; 0) pour tout réel a, elle est exactement l’axe horizontal. Sa dimension, appelée rang, vaut 1. La dimension du noyau vaut aussi 1, ce qui vérifie le théorème du rang : en dimension finie, dimension de départ = dimension du noyau + rang.

Par linéarité, T(u)=T(v) équivaut à T(u−v)=0. Une variation d’entrée suivant le noyau est donc invisible à la sortie. Par exemple T(1,2) et T(−1,3) donnent la même valeur (5 ; 0), car les deux entrées diffèrent de (−2 ; 1). Dans le cas général, T est injective exactement quand son noyau se réduit à zéro. Ici, mesurer la sortie ne permet pas de retrouver une entrée unique.`
   ],
   summary:'Les colonnes sont les images des vecteurs de base. Le noyau décrit les variations invisibles, l’image les sorties accessibles et le rang la dimension de ces sorties.',
   questions:[
    [1,'Quel calcul suffit à établir que F(x)=x² sur ℝ ne peut pas être linéaire ?',['F(2×1)=4 alors que 2F(1)=2.','F(0)=0.','F(1)=1.'],0,'La linéarité impose de pouvoir sortir le facteur 2 pour toute entrée.'],
    [2,'Si T est linéaire avec T(1,0)=(1 ; 0) et T(0,1)=(2 ; 0), quelle est T(1,2) ?',['(3 ; 0)','(5 ; 0)','(1 ; 4)'],1,'On calcule une fois la première image et deux fois la seconde, soit (1+4 ; 0).'],
    [3,'Pour T(x,y)=(x+2y ; 0), quelle variation laisse la sortie inchangée ?',['(1 ; 1)','(2 ; 1)','(−2 ; 1)'],2,'Cette variation vérifie −2+2×1=0 et appartient au noyau.'],
    [3,'Quel est le rang de T(x,y)=(x+2y ; 0) ?',['1','0','2'],0,'Les sorties décrivent tout l’axe horizontal, de dimension 1.']
   ]
  },
  'math-a1-18':{
   sections:[
    `Une transformation représentée par A mêle en général les coordonnées d’un vecteur. Certaines directions se comportent plus simplement. Sur ces directions, il existe un vecteur v non nul et un nombre λ tels que Av=λv. On appelle v vecteur propre et λ valeur propre. Tous les multiples non nuls de v ont alors la même valeur propre.

Si λ>0, la transformation garde le sens de v. Si λ<0, elle l’inverse. Pour λ=0, elle envoie toute la droite sur zéro. La droite est alors stable, au sens où son image est incluse dans elle-même. On exclut le vecteur nul parce que A0=λ0 serait vérifié pour n’importe quel nombre λ.`,
    `Réarrange Av=λv sous la forme (A−λI)v=0, où I est la matrice qui laisse chaque vecteur inchangé. Pour obtenir une solution v non nulle, la matrice A−λI doit avoir un noyau non trivial. Son déterminant doit donc être nul. Après avoir trouvé une valeur λ, résous l’équation du noyau pour obtenir les directions correspondantes.

Avec A=[[2,1],[0,3]], le déterminant vaut (2−λ)(3−λ). Pour λ=2, l’égalité Av=2v impose y=0, donc (1 ; 0) est un vecteur propre. Pour λ=3, la première coordonnée impose 2x+y=3x, donc y=x et (1 ; 1) convient. Vérifie A(1 ; 1)=(3 ; 3). Ces deux vecteurs sont indépendants et forment ici une base propre.`,
    `Une matrice non triangulaire oblige à calculer le déterminant entier. Prenons B=[[2,1],[1,2]]. Les deux termes diagonaux égaux à 2 pourraient faire croire que 2 est valeur propre. Pourtant det(B−λI)=(2−λ)²−1=(1−λ)(3−λ). Les valeurs propres sont 1 et 3.

Pour λ=1, la première ligne demande x+y=0. La seconde répète la même contrainte. Le choix x=1 donne (1,−1). Pour λ=3, on lit −x+y=0. Le choix x=1 donne (1,1). Contrôle directement B(1,−1)=(1,−1) et B(1,1)=(3,3). L’une des diagonales du plan reste fixe et l’autre est étirée d’un facteur trois.

Le vecteur (2,0) est la somme de ces deux vecteurs propres. Après deux applications, il devient (1,−1)+9(1,1)=(10,8). Vérifie par deux produits successifs, d’abord (4,2) puis (10,8).

Le calcul des valeurs propres doit préciser le corps utilisé. En coordonnées réelles, un quart de tour n’a pas de vecteur propre non nul : il envoie chaque direction sur une perpendiculaire. Les itérations, elles, se lisent directement sur un vecteur propre : Aⁿv=λⁿv. Si les vecteurs propres forment une base, on peut décomposer toute entrée et suivre chaque composante ainsi.

Une valeur propre répétée ne garantit pas une base propre. Pour A(x,y)=(x+y,y), le déterminant de A−λI vaut (1−λ)². Pour λ=1, l’équation impose y=0, donc on ne dispose que d’une droite propre. Partant de (0 ; 1), on obtient (1 ; 1), puis (2 ; 1). Comme l’ordonnée reste 1, on ajoute 1 à l’abscisse à chaque pas et la sortie après n pas vaut (n ; 1). La norme grandit malgré une seule valeur propre, de module 1. Avant d’utiliser les valeurs propres pour prévoir des itérations, vérifie que la décomposition utilisée est possible.`
   ],
   summary:'Cherche d’abord les racines du déterminant de A−λI, puis le noyau associé à chacune. Pour suivre toutes les composantes d’une itération par leurs valeurs propres, vérifie l’existence d’une base propre.',
   questions:[
    [2,'Avec A=[[2,1],[0,3]], quelles sont les valeurs propres ?',['2 et 3','1 et 0','5 et 6'],0,'Le déterminant de A−λI est (2−λ)(3−λ). Il s’annule pour 2 et 3.'],
    [2,'Quel vecteur est propre pour λ=3 lorsque A=[[2,1],[0,3]] ?',['(1 ; 0)','(1 ; 1)','(0 ; 1)'],1,'L’équation de la première coordonnée impose y=x. A(1 ; 1) vaut (3 ; 3).'],
    [1,'Que devient A⁴v si v est un vecteur propre et Av=(−2)v ?',['−8v','−16v','16v'],2,'Quatre applications multiplient par (−2)⁴, qui vaut 16.'],
    [3,'Si A(x,y)=(x+y,y), quelle sortie suit trois applications à (0 ; 1) ?',['(3 ; 1)','(0 ; 1)','(3 ; 3)'],0,'L’ordonnée reste 1 et l’abscisse reçoit trois fois cette valeur.']
   ]
  }
 };
 for(const [id,chapter] of Object.entries(chapters)){
  const lesson=mathAnnualCycleLessons[2].find(item=>item.id===id);
  const guide=mathFoundationGuides[id];
  if(!lesson || chapter.sections.length!==lesson.sections.length ||
   guide?.quiz.length+chapter.questions.length!==5 || mathFoundationQuizComplements[id]){
   throw Error('Chapitre ou quiz incomplet : '+id);
  }
  for(const [index,body] of chapter.sections.entries())lesson.sections[index][1]=mathAnnualMarkup(body);
  mathFoundationSummaries[id]=mathAnnualMarkup(chapter.summary);
  mathFoundationQuizComplements[id]=chapter.questions.map(([section,question,options,answer,why])=>
   [0,section,mathAnnualMarkup(question),options.map(mathAnnualMarkup),answer,mathAnnualMarkup(why)]);
  lesson.revision=3;
 }
});
