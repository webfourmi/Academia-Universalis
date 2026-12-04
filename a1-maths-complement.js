/* Les cycles II à VI suivent le PDF Academia_Universalis_Mathematiques_Annee1.pdf. */
Object.assign(mathFoundationSources,{
 precalculus:['OpenStax · Precalculus 2e','https://openstax.org/books/precalculus-2e/pages/1-introduction-to-functions','anglais','Fonctions, équations, trigonométrie et nombres complexes','Jay Abramson · 2021 · CC BY-NC-SA'],
 lineaire:['MIT OpenCourseWare · Linear Algebra 18.06','https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/','anglais','Élimination, espaces vectoriels, orthogonalité, valeurs propres','Gilbert Strang · printemps 2010 · conditions MIT OCW'],
 analyse:['OpenStax · Calculus Volume 1','https://openstax.org/books/calculus-volume-1/pages/1-introduction','anglais','Limites, dérivation et intégration à une variable','Gilbert Strang et Edwin Hermann · 2016 · CC BY-NC-SA'],
 analyse2:['OpenStax · Calculus Volume 2','https://openstax.org/books/calculus-volume-2/pages/1-introduction','anglais','Équations différentielles, suites et séries','Gilbert Strang et Edwin Hermann · 2016 · CC BY-NC-SA'],
 analyse3:['OpenStax · Calculus Volume 3','https://openstax.org/books/calculus-volume-3/pages/1-introduction','anglais','Fonctions de plusieurs variables et dérivées partielles','Gilbert Strang et Edwin Hermann · 2016 · CC BY-NC-SA'],
 probabilites:['OpenStax · Introductory Statistics 2e','https://openstax.org/books/introductory-statistics-2e/pages/1-introduction','anglais','Probabilités, variables, échantillonnage et indicateurs','Barbara Illowsky et Susan Dean · 2023 · CC BY-NC-SA'],
 discretes:['MIT OpenCourseWare · Mathematics for Computer Science','https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/','anglais','Preuves, combinatoire, graphes et congruences','Tom Leighton et Marten van Dijk · automne 2010 · conditions MIT OCW'],
 numerique:['MIT OpenCourseWare · Lecture 33: Numerical Methods—Root Finding','https://ocw.mit.edu/courses/1-00-introduction-to-computers-and-engineering-problem-solving-spring-2012/3ea0ae3f9cebc4a27fc9dfadb047c266_MIT1_00S12_Lec_33.pdf','anglais','Dichotomie, conditions et taille de l’encadrement','MIT · printemps 2012 · conditions MIT OCW']
});

const mathAnnualData=[
[
 'Calcul algébrique, équations et inéquations','precalculus','Résoudre et vérifier en contrôlant les restrictions.',
 ['Conditions avant calcul','Une fraction exige un dénominateur non nul. Écris cet ensemble avant les transformations ; il ne s’agrandit pas après simplification. Un carré peut faire perdre une condition de signe.'],
 ['Égalité et ordre','Ajouter la même quantité aux deux membres conserve un ordre. Multiplier ou diviser par un réel strictement négatif inverse l’inégalité. Si un facteur dépend de x, traite ses deux signes et éventuellement ses zéros.'],
 ['Comparer avant et après','Pour (x²−1)/(x−1)=2, exclure 1 puis simplifier en x+1=2. Le seul candidat est justement interdit : aucune solution. Une formule égale sur son domaine n’est pas le même objet sur ℝ.'],
 ['Résous −2x+3 ≥ 9.','Soustrais 3 : −2x ≥ 6. Divise par −2 en inversant : x ≤ −3. Vérifie la borne par substitution ; x=0 est rejeté.'],
 ['Résous (x²−4)/(x−2)=4.','Domaine x≠2. La simplification donne x+2=4, donc x=2 seul candidat, interdit. Solution vide.'],
 ['Le bon ensemble pour −2x≥6 est…',['x≥−3','x≤−3','x≤3'],1,'Diviser par un négatif inverse le sens.'],
 ['Équivalence','Deux conditions qui s’impliquent l’une l’autre.']
],
[
 'Fonctions, domaines et composition','precalculus','Déterminer les entrées admissibles avant de composer des fonctions.',
 ['Deux contraintes','Pour g∘f, x doit appartenir au domaine de f et f(x) au domaine de g. On ne peut pas supposer que les domaines restent inchangés quand on compose.'],
 ['Parcourir de droite à gauche','Si f(x)=x−1 et g(x)=√x, alors (g∘f)(x)=√(x−1) pour x≥1. Dans l’autre sens, (f∘g)(x)=√x−1 pour x≥0. Les deux expressions et domaines diffèrent.'],
 ['Image et arrivée','L’image est l’ensemble des sorties effectivement obtenues. Ici √(x−1) atteint tous les réels non négatifs : pour y≥0, prendre x=y²+1. Une restriction de domaine peut réduire l’image.'],
 ['Pour f(x)=x² et g(x)=1/(x−1), donne g∘f et son domaine.','g(f(x))=1/(x²−1), donc x≠−1 et x≠1. f étant partout définie, ce sont les seules exclusions.'],
 ['Détermine l’image de x↦√(x−1) sur [1;5].','La racine est croissante sur [0;4] et tous les y∈[0;2] s’obtiennent avec x=y²+1. Image [0;2].'],
 ['Comment lit-on g∘f ?',['Appliquer g puis f','Appliquer f puis g','Multiplier f et g'],1,'L’expression g(f(x)) applique d’abord la fonction intérieure.'],
 ['Domaine de composition','Entrées x admissibles pour f dont l’image est admissible pour g.']
],
[
 'Polynômes et fonctions rationnelles','precalculus','Factoriser un polynôme et distinguer un trou d’une asymptote.',
 ['Racine et facteur','Si a est racine d’un polynôme P, alors x−a divise P. Une racine double permet de factoriser (x−a)² ; pour un facteur linéaire de multiplicité paire le signe ne change pas au passage.'],
 ['Dénominateur et trou','Dans (x²−4)/(x−2), x=2 est exclu. Pour x≠2 l’expression vaut x+2 ; sa limite en 2 vaut 4. Le point manque, il ne s’agit pas d’une asymptote verticale.'],
 ['Facteur non simplifié','Pour 1/(x−2), les valeurs divergent avec deux signes opposés au voisinage de 2 ; la droite x=2 est une asymptote verticale. Le fait que le dénominateur soit nul doit être suivi d’une analyse du rapport.'],
 ['Factorise x²−5x+6 et donne son signe.','(x−2)(x−3) : positif si x strictement inférieur à 2 ou strictement supérieur à 3, nul aux racines, négatif strictement entre 2 et 3. Les deux facteurs sont de signes opposés seulement sur cet intervalle.'],
 ['Analyse (x−1)/(x−1)² autour de 1.','Il reste 1/(x−1) pour x≠1. La limite à gauche est −∞, à droite +∞ : asymptote verticale.'],
 ['Quand la simplification d’un facteur annule-t-elle une exclusion du domaine d’origine ?',['Toujours','Jamais','Quand la limite est finie'],1,'On peut définir un prolongement, distinct de la fonction d’origine.'],
 ['Prolongement par continuité','Nouvelle fonction obtenue en remplissant une valeur manquante par sa limite finie.']
],
[
 'Exponentielles et logarithmes','precalculus','Inverser une croissance exponentielle et interpréter ses paramètres.',
 ['Exponentielle','Pour une base a>0, aˣ est strictement positive et aˣ⁺ʸ=aˣaʸ. Si a>1, la fonction croît ; si 0<a<1, elle décroît. Le cas a=1 est constant et n’a pas d’inverse usuel.'],
 ['Logarithme naturel','ln est l’inverse de exp sur ]0;+∞[. Ainsi ln(exp(x))=x, et exp(ln(y))=y pour y>0. Pour u et v positifs, ln(uv)=ln u+ln v, mais ln(u+v) ne se développe pas ainsi.'],
 ['Temps de doublement','N(t)=N₀ exp(kt) avec N₀>0 et k>0. Chercher N=2N₀ donne t=ln(2)/k. Si t est en jours, k s’exprime en jour⁻¹ pour que kt soit sans unité.'],
 ['Résous exp(0,2t)=3.','Les deux membres sont positifs : 0,2t=ln3, donc t=5 ln3≈5,49. Vérifie en élevant e à ln3.'],
 ['Pour M(t)=80 exp(−0,1t), quand M atteint-elle 40 ?','On obtient exp(−0,1t)=1/2, donc t=10 ln2≈6,93. Ce temps ne prédit rien si le taux −0,1 varie.'],
 ['Pour quel argument ln est-il défini ?',['−1','0','1'],2,'Le logarithme réel exige un argument strictement positif.'],
 ['Taux continu','Paramètre k multipliant le temps dans une exponentielle.']
],
[
 'Trigonométrie et géométrie du cercle','precalculus','Passer des arcs du cercle à une fonction périodique.',
 ['Radians','Un angle en radians vaut longueur de l’arc orienté divisée par le rayon. Un tour vaut 2π radians, un demi-tour π. Les dérivées usuelles de sin et cos supposent des radians.'],
 ['Lire le cercle unité','Au point d’angle t, les coordonnées sont (cos t,sin t). Elles satisfont cos²t+sin²t=1. Les signes se lisent selon le quadrant : au deuxième, cos est négatif et sin positif.'],
 ['Paramètres périodiques','Dans A cos(ωt+φ)+c avec A≠0 et ω≠0, la période fondamentale vaut 2π/|ω|, l’amplitude |A| et le niveau médian c. Ce niveau n’est pas la valeur initiale, modulée par φ.'],
 ['Convertis 150° en radians et donne cos et sin.','150π/180=5π/6. L’angle de référence π/6 donne cos=−√3/2 et sin=1/2, signes du deuxième quadrant.'],
 ['Donne amplitude, période et maximum de 3 cos(4t)+2.','Amplitude 3 ; période π/2 ; maximum 5 atteint lorsque 4t est un multiple de 2π.'],
 ['Quel couple a un angle au deuxième quadrant ?',['(+, +)','(−, +)','(+, −)'],1,'L’abscisse est négative et l’ordonnée positive.'],
 ['Période','Plus petite durée positive qui reproduit les valeurs d’une fonction périodique non constante, lorsqu’elle existe.']
],
[
 'Nombres complexes','precalculus','Relier formes cartésienne et polaire puis multiplier dans les deux écritures.',
 ['Calcul cartésien','Un complexe z=a+ib a pour conjugué a−ib, avec i²=−1. Le produit z·conjugué(z)=a²+b². Si z≠0, cette relation donne 1/z=(a−ib)/(a²+b²).'],
 ['Forme polaire','Pour z≠0, écris z=r(cosθ+i sinθ) avec r=√(a²+b²)>0. θ est défini modulo 2π. Zéro a un module nul mais aucun argument défini.'],
 ['Effet du produit','Les modules se multiplient et les arguments s’ajoutent modulo 2π. Multiplier par i effectue une rotation de +π/2 sans modifier le module ; (a,b) devient (−b,a).'],
 ['Écris 1+i en forme polaire et calcule son carré.','Module √2, argument π/4. Le carré a module 2 et argument π/2, donc vaut 2i. Cartésien : 1+2i−1=2i.'],
 ['Calcule 1/(1−i).','Multiplie numérateur et dénominateur par 1+i : (1+i)/2. Le produit avec 1−i donne 1 et confirme le résultat.'],
 ['Quel est le module de −3+4i ?',['1','5','25'],1,'Le module est la racine de 9+16.'],
 ['Argument','Angle de direction d’un complexe non nul, défini à 2π près.']
],
[
 'Géométrie analytique et vecteurs','lineaire','Traduire angles, projections et distances en calcul coordonné.',
 ['Vecteurs et points','Soustraire A de B donne le déplacement AB. La norme euclidienne de (x,y) est √(x²+y²). Un point représente une position ; un déplacement représente une différence de positions.'],
 ['Produit scalaire','u·v=uxvx+uyvy. Pour deux vecteurs non nuls, ce produit vaut ‖u‖‖v‖ cosθ. Deux vecteurs non nuls sont perpendiculaires lorsque le produit vaut zéro.'],
 ['Projection','Le projeté de u sur la droite engendrée par v≠0 vaut (u·v)/(v·v) fois v. Le résidu est orthogonal à v, comme le montre la substitution. Le coefficient peut être négatif.'],
 ['Pour u=(3,1) et v=(1,1), calcule le projeté de u et le résidu.','u·v=4, v·v=2. Projeté 2v=(2,2), résidu (1,−1). Produit scalaire du résidu avec v : zéro.'],
 ['Distance du point (3,1) à la droite y=x.','Le résidu entre u et son projeté (2,2) vaut (1,−1), de norme √2.'],
 ['Quel produit scalaire pour u=(2,1) et v=(1,−2) ?',['0','1','4'],0,'2×1+1×(−2)=0.'],
 ['Projection orthogonale','Décomposition d’un vecteur avec un résidu perpendiculaire au sous-espace cible.']
],
[
 'Systèmes linéaires et méthode de Gauss','lineaire','Échelonner un système et lire son nombre de solutions.',
 ['Transformations autorisées','Permuter deux lignes, multiplier une ligne par un scalaire non nul, lui ajouter un multiple d’une autre ne change pas les solutions. Chaque opération possède une inverse.'],
 ['Éliminer sous les pivots','Le pivot permet d’annuler les coefficients d’une variable dans les lignes suivantes. Travaille avec la colonne des constantes incluse. Une ligne 0=1 signale une incompatibilité.'],
 ['Paramétrer plutôt que choisir','Si aucune contradiction n’apparaît mais qu’une variable ne correspond pas à un pivot, elle peut être libre. Donne alors toutes les solutions en fonction d’un paramètre et vérifie-les dans les équations d’origine.'],
 ['Résous x+y=5 et 2x−y=1.','Additionne : 3x=6, donc x=2 puis y=3. La substitution donne 5 et 1, ce qui vérifie les deux équations.'],
 ['Résous x+2y=3 et 2x+4y=6.','La seconde est le double de la première. Avec y=t, x=3−2t, t réel. Il ne faut pas conclure qu’il n’y a pas de solution.'],
 ['Quelle ligne échelonnée prouve une incompatibilité ?',['0=0','0=3','x+2y=3'],1,'Aucune valeur des inconnues ne peut rendre 0 égal à 3.'],
 ['Pivot','Coefficient non nul utilisé pour éliminer une inconnue.']
],
[
 'Matrices et déterminants','lineaire','Calculer un produit et identifier une perte d’aire ou de volume.',
 ['Dimensions avant produit','Une matrice m×n multipliant une matrice n×p donne une matrice m×p. L’entrée i,j est le produit scalaire de la ligne i par la colonne j. Changer AB en BA peut changer le résultat ou rendre le produit impossible.'],
 ['Déterminant en dimension deux','Pour [[a,b],[c,d]], det=ad−bc. Sa valeur absolue multiplie l’aire, son signe indique si l’orientation est conservée. Elle est nulle si les colonnes sont dépendantes.'],
 ['Inversibilité et composition','Le déterminant d’un produit de matrices carrées compatibles est le produit de leurs déterminants. Pour une matrice carrée, det≠0 équivaut à l’inversibilité. Une matrice rectangulaire n’a pas ce déterminant.'],
 ['Pour A=[[2,1],[0,3]], calcule A(1,2), det A et l’aire image d’un carré unité.','A(1,2)=(4,6). det=2×3−1×0=6, aire 6 et orientation conservée.'],
 ['Calcule det[[1,2],[2,4]] et explique géométriquement.','det=4−4=0. Les deux colonnes sont colinéaires : le carré unité s’écrase sur une droite.'],
 ['Quand AB est-il défini ?',['Nombre de lignes de A = lignes de B','Colonnes de A = lignes de B','Colonnes de A = colonnes de B'],1,'La colonne de B et la ligne de A doivent avoir la même longueur.'],
 ['Déterminant non nul','Critère d’inversibilité d’une matrice carrée.']
],
[
 'Espaces vectoriels, bases et dimension','lineaire','Séparer génération et indépendance et trouver une base.',
 ['Étudier une famille','Une combinaison linéaire est une somme de vecteurs avec des coefficients réels. La famille engendre l’ensemble de toutes ses combinaisons. Elle est indépendante si seule la combinaison à coefficients tous nuls donne zéro.'],
 ['Reconnaître un sous-espace','Un sous-espace contient zéro et est stable par addition et multiplication scalaire. La droite y=2x passe ces tests ; la droite y=2x+1 ne contient pas zéro et n’est pas un sous-espace.'],
 ['Base et dimension','Une base est une famille génératrice indépendante. Les coordonnées dans une base sont uniques. En dimension deux, deux vecteurs non colinéaires forment une base de ℝ² ; une famille plus grande ne peut y être indépendante.'],
 ['La famille (1,0),(1,1) est-elle une base de ℝ² ? Donne les coordonnées de (2,3).','Les vecteurs sont non colinéaires. Résous a+b=2 et b=3 : a=−1. Donc (2,3)=−(1,0)+3(1,1).'],
 ['Donne une base du sous-espace x+y+z=0.','Avec y=s,z=t, x=−s−t. Les vecteurs (−1,1,0) et (−1,0,1) engendrent et sont indépendants par lecture des deux dernières coordonnées.'],
 ['Quel ensemble n’est pas un sous-espace de ℝ² ?',['y=x','y=0','y=x+1'],2,'Il ne contient pas le vecteur nul.'],
 ['Base','Famille à la fois génératrice et linéairement indépendante.']
],
[
 'Applications linéaires','lineaire','Lire noyau et image à partir des images des vecteurs de base.',
 ['Linéarité','T est linéaire si T(αu+βv)=αT(u)+βT(v). En particulier T(0)=0. L’application x↦Ax+b avec b≠0 n’est donc pas linéaire.'],
 ['Colonnes de la matrice','Dans les bases indiquées, la colonne j contient les coordonnées de T(ej). Connaître les images des vecteurs de base suffit pour reconstruire T sur toutes les combinaisons.'],
 ['Noyau, image, rang','Le noyau est l’ensemble des entrées envoyées sur zéro ; l’image est l’ensemble des sorties. En dimension finie, dimension de départ = dimension du noyau + dimension de l’image. Un noyau nul caractérise l’injectivité.'],
 ['Pour T(x,y)=(x+2y,0), calcule noyau et image.','Résous x+2y=0 : noyau engendré par (−2,1). Toute sortie vaut (s,0) et chaque s est atteint en prenant (s,0) en entrée. Rang 1 ; bilan 1+1=2.'],
 ['Pour U(x,y)=(x, x+y), calcule la matrice et teste l’injectivité.','U(1,0)=(1,1), U(0,1)=(0,1), donc [[1,0],[1,1]]. Le noyau est nul car x=0 et x+y=0 donnent aussi y=0.'],
 ['Que faut-il pour qu’une application linéaire soit injective ?',['L’image contient zéro','Le noyau est réduit à zéro','Le rang est nul'],1,'T(u)=T(v) équivaut à T(u−v)=0.'],
 ['Noyau','Sous-espace des vecteurs envoyés vers zéro par une application linéaire.']
],
[
 'Valeurs propres et transformations','lineaire','Identifier des directions conservées et les facteurs qui les multiplient.',
 ['Définition','Av=λv avec v≠0 signifie que la droite engendrée par v est conservée par A ; λ=0 signifie que le vecteur est envoyé sur zéro. Un vecteur propre n’est jamais le vecteur nul.'],
 ['Calculer en petite dimension','Résoudre det(A−λI)=0 pour trouver les candidats λ, puis résoudre (A−λI)v=0 pour trouver les vecteurs propres. Un facteur de multiplicité deux ne garantit pas deux directions indépendantes.'],
 ['Interpréter et limiter','Pour diag(2,1/2), itérer A étire l’axe horizontal par 2 et contracte l’axe vertical par 1/2 à chaque étape. Une rotation plane de 90° n’a pas de vecteur propre réel non nul ; le corps de calcul compte.'],
 ['Trouve les valeurs propres de [[3,1],[0,2]] et un vecteur propre pour 2.','Le déterminant caractéristique vaut (3−λ)(2−λ). Pour 2, l’équation x+y=0 donne par exemple (−1,1). A(−1,1)=(−2,2).'],
 ['Pour [[1,1],[0,1]], combien de directions indépendantes pour λ=1 ?','L’équation (A−I)v=0 impose y=0, donc une seule dimension. Ce seul calcul interdit une base de deux vecteurs propres.'],
 ['Quel objet ne peut pas être un vecteur propre ?',['(1,0)','(0,1)','(0,0)'],2,'Le vecteur nul satisferait l’équation pour tout λ, d’où son exclusion.'],
 ['Valeur propre','Facteur de multiplication d’un vecteur propre non nul.']
],
[
 'Suites, limites et introduction aux séries','analyse2','Distinguer la convergence de termes et celle de sommes partielles.',
 ['Suite et limite','Une suite associe une valeur à chaque rang entier. L est une limite si, pour toute précision ε>0, les termes restent à distance moindre que ε de L à partir d’un rang convenable. Pour 1/n, choisir n>1/ε suffit.'],
 ['Série et sommes partielles','La série ∑uₙ converge si la suite des sommes partielles converge. Il faut que uₙ→0, puisque uₙ=Sₙ−Sₙ₋₁. Cette condition n’est pas suffisante : la somme harmonique contient par blocs de tailles 2ᵏ, pris aux indices 2ᵏ+1 à 2ᵏ⁺¹, au moins 1/2 par bloc.'],
 ['Série géométrique','Pour q≠1, 1+q+…+qⁿ=(1−qⁿ⁺¹)/(1−q) par télescopage après multiplication par 1−q. Si |q|<1, la somme infinie vaut 1/(1−q). Pour q=1 les sommes grandissent.'],
 ['Calcule la limite de la somme 1+1/3+…+(1/3)ⁿ.','q=1/3 et qⁿ⁺¹→0. La somme tend vers 1/(1−1/3)=3/2. Le terme seul tend vers 0, ce n’est pas la somme.'],
 ['La suite (−1)ⁿ converge-t-elle ?','Non : les rangs pairs valent toujours 1 et les impairs toujours −1. Deux sous-suites d’une suite convergente auraient la même limite.'],
 ['Que dit uₙ→0 sur ∑uₙ ?',['Elle converge toujours','C’est nécessaire mais non suffisant','Son total est toujours nul'],1,'La série harmonique en est le contre-exemple.'],
 ['Somme partielle','Somme des termes d’une série jusqu’à un rang fini.']
],
[
 'Limites des fonctions et continuité','analyse','Comparer limites latérales et valeur au point.',
 ['Approcher sans égaler','Dans lim x→a f(x), on considère des x proches de a, différents de a. La limite peut exister même quand f(a) n’est pas définie. On vérifie les deux côtés si le point est intérieur au domaine de voisinage.'],
 ['Limite simple par factorisation','Pour x≠1, (x²−1)/(x−1)=x+1, donc sa limite en 1 vaut 2. Définir f(1)=2 rend le prolongement continu ; définir f(1)=0 laisse une discontinuité.'],
 ['Saut et continuité','Si f(x)=0 pour x<0 et f(x)=1 pour x≥0, la limite à gauche vaut 0 et à droite 1. Modifier seulement f(0) ne rendra jamais f continue. Continuité exige lim f(x)=f(a).'],
 ['Calcule lim x→3 (x²−9)/(x−3) et propose un prolongement.','Pour x≠3, le quotient vaut x+3 ; la limite vaut 6. Poser f(3)=6 produit le prolongement x↦x+3.'],
 ['Montre que la fonction f(x)=|x|/x pour x≠0 n’a pas de limite en 0.','Elle vaut −1 à gauche et 1 à droite. Les limites latérales incompatibles empêchent la limite bilatérale.'],
 ['Si f(a) est définie, la limite en a…',['Est toujours égale à f(a)','Peut exister et différer de f(a)','N’existe jamais'],1,'L’existence de la valeur au point ne commande pas les valeurs environnantes.'],
 ['Continuité','Égalité entre la limite en un point du domaine et la valeur en ce point.']
],
[
 'Dérivation et approximation locale','analyse','Passer d’un taux de variation à une tangente puis estimer l’erreur locale.',
 ['Dérivée comme limite','f′(a) est la limite de [f(a+h)−f(a)]/h quand h→0, si elle existe. Pour x², ce quotient vaut 2a+h, donc f′(a)=2a. Une pente s’exprime en unité verticale par unité horizontale.'],
 ['Tangente et approximation','La tangente en a a pour équation y=f(a)+f′(a)(x−a). Si x² est approché près de a par cette expression, l’erreur exacte est (x−a)² ; diviser le déplacement par deux divise cette erreur par quatre.'],
 ['Coin et contrainte','La fonction |x| est continue en 0 mais a une pente −1 à gauche et +1 à droite. Continuité ne garantit donc pas dérivabilité. L’approximation affine est locale, pas une règle globale.'],
 ['Approxime 3,02² avec la tangente en 3, puis donne l’erreur.','La tangente donne 9+6×0,02=9,12. L’erreur positive vaut 0,02²=0,0004 ; valeur exacte 9,1204.'],
 ['Approxime (2,1)² autour de 2 et compare à la vraie valeur.','4+4×0,1=4,4 ; valeur 4,41, erreur 0,01. Le terme carré est négligé, pas nul.'],
 ['La dérivée de |x| en 0 vaut…',['0','1','Elle n’existe pas'],2,'Les quotients de part et d’autre tendent vers deux valeurs différentes.'],
 ['Tangente','Droite passant par le point étudié dont la pente est la dérivée, si elle existe.']
],
[
 'Variations, optimisation et plusieurs variables','analyse3','Identifier les candidats aux extrema et interpréter une dérivée partielle.',
 ['Une variable','Sur un intervalle où f′ est positive, f est croissante ; une dérivée négative donne une décroissance. Un point stationnaire f′(x)=0 n’est qu’un candidat : x³ a une dérivée nulle en 0 mais n’y a pas d’extremum.'],
 ['Bords et contraintes','Pour une fonction continue sur [a;b], un maximum et un minimum existent. Compare les points stationnaires intérieurs, les points où la dérivée n’existe pas et les bornes. Le domaine réel du modèle peut limiter les choix.'],
 ['Plusieurs entrées','Pour f(x,y)=x²+2y², ∂f/∂x=2x en gardant y fixe et ∂f/∂y=4y en gardant x fixe. À (0,0), les deux dérivées sont nulles et ici f≥0 prouve un minimum. Des dérivées partielles nulles ne suffisent pas en général.'],
 ['Maximise A(x)=x(10−x) sur [0;10].','A′=10−2x, positive avant 5, négative après. A(0)=A(10)=0, A(5)=25 : maximum 25. Sous une largeur x et longueur 10−x, les unités de A sont carrées.'],
 ['Calcule les dérivées partielles de x²−y² en 0, puis décide si c’est un extremum.','Les deux valent 0. Mais sur y=0, f=x²>0 hors origine ; sur x=0, f=−y²<0. Ni minimum ni maximum.'],
 ['Dans une optimisation sur [0;10], faut-il tester 0 et 10 ?',['Non','Oui','Seulement si f′ y est nulle'],1,'Une valeur extrême peut être atteinte à une borne sans dérivée nulle.'],
 ['Dérivée partielle','Dérivée par rapport à une variable en gardant les autres fixes.']
],
[
 'Intégration et théorème fondamental','analyse','Relier une accumulation à une primitive et distinguer aire signée et géométrique.',
 ['Sommes d’accumulation','Une intégrale de f sur [a;b] est une limite de sommes f(xᵢ)Δxᵢ. Une vitesse en m/s intégrée sur des secondes donne un déplacement en mètres. Des contributions négatives peuvent compenser les positives.'],
 ['Théorème fondamental','Pour f continue et F une primitive, ∫aᵇ f(x)dx=F(b)−F(a). L’accumulation G(x)=∫aˣ f(t)dt a pour dérivée f(x). Le choix de la constante de F ne change pas la différence.'],
 ['Découper au changement de signe','L’aire entre graphe et axe est ∫|f| lorsque f est continue. ∫ de −1 à 1 de x vaut 0 par symétrie, tandis que ∫|x| vaut 1. Une aire géométrique ne peut être négative.'],
 ['Calcule l’intégrale de 3x² entre 0 et 2.','Une primitive est x³, donc 8−0=8. Vérifier en dérivant x³ ; les bornes sont dans le domaine.'],
 ['Pour v(t)=(1 m/s²)t−1 m/s de 0 à 2 s, calcule le déplacement et la distance parcourue.','La primitive (0,5 m/s²)t²−(1 m/s)t vaut 0 m, −0,5 m puis 0 m à 0, 1 et 2 s. Déplacement nul ; distance parcourue 0,5+0,5=1 m.'],
 ['Que mesure l’intégrale d’une vitesse signée ?',['Distance parcourue','Déplacement signé','Accélération moyenne'],1,'La distance demande d’intégrer la valeur absolue de la vitesse.'],
 ['Primitive','Fonction dont la dérivée est la fonction donnée.']
],
[
 'Introduction aux équations différentielles','analyse2','Résoudre et vérifier un modèle différentiel à une condition initiale.',
 ['Inconnue fonction','Une équation différentielle relie une fonction à ses dérivées. y′=ky impose une vitesse de changement proportionnelle à y. Quand k est constant, y(t)=C exp(kt) vérifie l’équation, y=0 compris.'],
 ['Fixer la condition initiale','Si y(0)=y₀, la constante C vaut y₀. Une solution candidate doit vérifier indépendamment l’équation et la condition initiale. En divisant par y, on doit traiter à part la solution nulle.'],
 ['Approche d’un équilibre','Pour T′=−k(T−Tₐ) avec k>0 constant et ambiance Tₐ fixe, pose u=T−Tₐ. Alors u′=−ku et T=Tₐ+(T₀−Tₐ)exp(−kt). Les variations de Tₐ ou de k sortent de cette hypothèse.'],
 ['Résous y′=−2y, y(0)=5.','y(t)=5 exp(−2t). En dérivant, y′=−10 exp(−2t)=−2y. La valeur initiale vaut 5.'],
 ['Le modèle de refroidissement est T′=−k(T−Tₐ) avec Tₐ=20 °C, T(0)=80 °C et k=0,1 min⁻¹. Quand T atteint-elle 50 °C ?','T−20=60exp(−0,1t). Résoudre 30=60exp(−0,1t) : t=10 ln2≈6,93 min. La valeur est au-dessus de l’équilibre.'],
 ['Pour T₀=Tₐ, quelle trajectoire ?',['Oscillation','Croissance indéfinie','Température constante'],2,'Le terme exponentiel est multiplié par zéro.'],
 ['Condition initiale','Valeur imposée à la solution à un instant de référence.']
],
[
 'Dénombrement et combinatoire','discretes','Décider si l’ordre, la remise et la distinction des objets changent le comptage.',
 ['Produit','Si une première décision offre a choix et chacune ouvre b choix, il y a a×b résultats ordonnés. Exemple : trois couleurs puis deux tailles donnent six paires. Si b varie, additionner les nombres par branche.'],
 ['Arrangements et combinaisons','Sélectionner k objets distincts parmi n sans remise et en tenant compte de l’ordre donne n(n−1)…(n−k+1). Si l’ordre ne compte pas, chaque groupe apparaît k! fois, d’où C(n,k)=n!/[k!(n−k)!].'],
 ['Vérifier le modèle','Choisir président et trésorier parmi quatre donne 4×3=12 choix si les rôles sont différents. Choisir les deux membres sans rôle donne 6. Avec répétition possible dans un code de longueur k, les k choix peuvent tous offrir n symboles.'],
 ['Choisis trois personnes parmi cinq sans ordre.','5×4×3 façons ordonnées ; chaque triplet en est compté 3!=6 fois. On obtient 10 groupes.'],
 ['Combien de codes à trois positions sur {A,B,C,D}, avec répétition ?','Chaque position offre quatre choix indépendamment du choix précédent : 4³=64 codes. Le modèle sans répétition donnerait 4×3×2.'],
 ['Pour deux rôles distincts avec cinq volontaires, combien de choix sans cumul ?',['10','20','25'],1,'5 choix du premier rôle et 4 du deuxième.'],
 ['Combinaison','Choix d’un sous-ensemble sans tenir compte de l’ordre.']
],
[
 'Événements et probabilités','probabilites','Construire une expérience aléatoire et compter des événements sans double comptage.',
 ['Univers et événements','L’univers Ω est l’ensemble des issues. Un événement est un sous-ensemble de Ω. Dans un modèle fini équiprobable, P(A) est nombre de cas favorables divisé par nombre d’issues ; l’équiprobabilité est une hypothèse.'],
 ['Complément et union','P(non A)=1−P(A). Pour A et B, P(A∪B)=P(A)+P(B)−P(A∩B), car l’intersection est comptée deux fois dans la somme. Les événements disjoints ont une intersection vide.'],
 ['Ce que signifie indépendance','A et B sont indépendants si P(A∩B)=P(A)P(B). Deux événements disjoints de probabilités positives ne sont donc pas indépendants. « Ne surviennent pas ensemble » et « ne s’informent pas l’un l’autre » sont différents.'],
 ['Dé équilibré à six faces numérotées de 1 à 6 : A = « obtenir un nombre pair », B = « obtenir un multiple de 3 ». Calcule P(A∪B).','A={2,4,6}, B={3,6}, intersection={6}. P(A∪B)=3/6+2/6−1/6=4/6=2/3.'],
 ['Pour un dé équilibré à six faces numérotées de 1 à 6, A = « obtenir un nombre pair » et B = « obtenir un multiple de 3 ». A et B sont-ils indépendants ?','P(A)P(B)=(1/2)(1/3)=1/6=P(A∩B), oui. Ils ne sont pas disjoints puisque 6 est commun.'],
 ['Pour deux événements disjoints de probabilités 0,3 et 0,2, quelle probabilité pour leur union ?',['0,06','0,3','0,5'],2,'L’intersection est vide, donc on additionne directement.'],
 ['Événement','Ensemble d’issues d’une expérience aléatoire.']
],
[
 'Probabilités conditionnelles et théorème de Bayes','probabilites','Mettre à jour une probabilité en tenant compte du taux de base.',
 ['Fixer le dénominateur','Si P(B)>0, P(A|B)=P(A∩B)/P(B). On ne regarde que la population B. P(B|A) conditionne au contraire sur A ; les deux valeurs ne sont pas interchangeables.'],
 ['Bayes et fréquence','On peut réécrire P(A|B)=P(B|A)P(A)/P(B) en utilisant l’intersection. Pour une partition A et non A, P(B)=P(B|A)P(A)+P(B|non A)P(non A). Ces termes correspondent à deux chemins d’un arbre.'],
 ['Exemple hors santé','Sur 1 000 pièces, 20 sont défectueuses. Un contrôle signale 18 des 20 et 49 des 980 autres. Parmi 67 signalements, 18 sont de vrais défauts : environ 26,9 %, même si 90 % des défauts sont signalés.'],
 ['Une pièce est choisie uniformément dans un lot. Le contrôle a signalé 8 des 10 pièces défectueuses et 22 pièces saines, sans doublon. Calcule P(défaut|signal).','Il y a 30 signaux. Parmi eux 8 défauts : 8/30≈26,7 %. 8/10=80 % répond à la question inverse.'],
 ['S’il n’y a aucun signal, que vaut P(défaut|signal) selon la formule ?','Elle n’est pas définie : on conditionne sur un événement de probabilité nulle. Rien n’autorise à la poser à zéro ici.'],
 ['Dans P(A|B), quel événement correspond au dénominateur ?',['A','B','A∩B'],1,'Le dénominateur mesure l’ensemble sur lequel on conditionne.'],
 ['Taux de base','Probabilité de l’événement avant d’observer le résultat utilisé pour conditionner.']
],
[
 'Variables aléatoires et distributions','probabilites','Calculer espérance et dispersion dans un modèle élémentaire.',
 ['Variable et loi','Une variable aléatoire associe une valeur numérique à chaque issue. La loi liste les probabilités des valeurs. Elles s’additionnent à 1. Deux expériences différentes peuvent produire la même loi.'],
 ['Espérance et variance','E(X)=∑x P(X=x) est la moyenne pondérée. Var(X)=E[(X−E(X))²]=E(X²)−E(X)² ; l’écart-type en est la racine. Si X s’exprime en mètres, la variance est en m².'],
 ['Bernoulli et binomiale','Une Bernoulli vaut 1 avec probabilité p et 0 sinon. Somme de n Bernoulli indépendantes et de même p : loi binomiale, E=np et Var=np(1−p). L’indépendance sert au calcul de la variance de la somme.'],
 ['Lors d’un essai, X vaut 0 avec probabilité 3/4 et 4 avec probabilité 1/4. Calcule E et Var.','E=1 ; E(X²)=16/4=4 ; Var=4−1=3. La moyenne 1 n’est pas une valeur effectivement prise.'],
 ['Trois essais indépendants, probabilité de succès p=1/2. Calcule E et Var du nombre de succès.','E=3/2 et Var=3/4. L’écart-type vaut √3/2. Ne pas arrondir E en nombre entier : c’est une moyenne de répétitions.'],
 ['Quelles unités pour la variance si X est en secondes ?',['s','s²','Sans unité'],1,'On élève les écarts à la moyenne au carré.'],
 ['Distribution','Probabilités associées aux valeurs ou ensembles de valeurs d’une variable.']
],
[
 'Statistiques descriptives et visualisation','probabilites','Comparer indicateurs de centre et dispersion, et lire un graphique adapté.',
 ['Moyenne et médiane','La moyenne utilise chaque valeur numérique. La médiane se lit après partage des valeurs ordonnées en deux moitiés ; à effectif pair on prend ici la moyenne des deux centrales. La médiane est généralement plus résistante aux valeurs extrêmes.'],
 ['Dispersion','L’étendue est max−min et dépend donc des extrêmes. L’écart interquartile mesure l’écart entre les quartiles et décrit une zone centrale ; indiquer la convention choisie. Deux séries de même moyenne peuvent être très différentes.'],
 ['Graphiques et unités','Un histogramme décrit une variable quantitative par classes ; si les largeurs diffèrent, utilise une hauteur proportionnelle à l’effectif divisé par la largeur pour que l’aire représente l’effectif. Pour des catégories, sépare les barres.'],
 ['Calcule moyenne et médiane de 1,2,2,3,12.','Somme 20 sur 5 → moyenne 4. La troisième valeur est 2, médiane. Le 12 influe davantage sur la moyenne.'],
 ['Deux classes de largeurs 1 et 2 contiennent chacune 10 observations. Compare leurs hauteurs de densité d’effectif.','Les hauteurs sont 10/1=10 et 10/2=5. Les aires valent toutes deux 10 : ne pas comparer seulement les hauteurs comme des effectifs.'],
 ['Quel indicateur varie si la dernière valeur de 1,2,3,4,5 devient 500 ?',['La médiane seule','La moyenne seule parmi moyenne et médiane','Ni l’une ni l’autre'],1,'La valeur centrale reste 3, mais la somme augmente.'],
 ['Densité d’effectif','Effectif d’une classe divisé par sa largeur, pour construire un histogramme.']
],
[
 'Échantillonnage, estimation et biais','probabilites','Séparer erreur aléatoire d’échantillonnage et biais systématique.',
 ['Population et plan','Précise qui tu veux décrire, comment recruter et quelles observations manquent. Un échantillon de volontaires ne représente pas forcément ceux qui n’ont pas répondu. Augmenter son effectif ne change pas automatiquement sa sélection.'],
 ['Variabilité d’un estimateur','La moyenne d’échantillon varie d’un tirage à l’autre. Pour n observations indépendantes de même loi et de variance σ², Var de la moyenne = σ²/n. Diviser l’erreur-type par deux demande quatre fois plus d’observations sous ces hypothèses.'],
 ['Séparer deux erreurs','Un instrument ajoute +0,2 à chaque lecture : répéter réduit le bruit mais pas ce décalage. Un biais peut aussi provenir du recrutement. Décris la méthode, annonce les limites et vérifie avec un étalon ou un plan adapté.'],
 ['Si σ=10 et n=25, puis n=100, calcule les deux erreurs-types.','σ/√n donne 2 puis 1. Les observations sont supposées indépendantes et de même variance ; cela ne quantifie pas un biais de sélection.'],
 ['Un sondage interroge uniquement les personnes qui ont ouvert l’application aujourd’hui. Quel risque ?','La population visée peut inclure des utilisateurs moins actifs. Le dispositif favorise les utilisateurs actifs ; une taille élevée ne corrige pas nécessairement cette exclusion.'],
 ['Doubler n divise l’erreur-type par…',['2','√2','4'],1,'Sous indépendance, elle est proportionnelle à 1/√n.'],
 ['Biais','Écart systématique entre la valeur moyenne estimée et la quantité recherchée.']
],
[
 'Arithmétique, divisibilité et cryptographie','discretes','Calculer un PGCD, raisonner modulo n et distinguer un chiffrement jouet d’une sécurité réelle.',
 ['Division euclidienne','Pour a entier et b>0, a=bq+r avec 0≤r<b. a≡c (mod b) si b divise a−c. Pour le reste, −1≡4 (mod 5). Addition et produit respectent la congruence.'],
 ['Algorithme d’Euclide','Un diviseur commun de a et b divise aussi a−bq ; réciproquement un diviseur de b et du reste divise a. Le PGCD ne change donc pas en passant de (a,b) à (b,r). Les restes diminuent jusqu’à zéro.'],
 ['Idée de réversibilité','Sur ℤ/5ℤ, la transformation x↦x+2 est inversée par x↦x−2. x↦2x y est inversible, car 2×3≡1 (mod 5). Sur ℤ/6ℤ, x↦2x ne l’est pas : 0 et 3 ont même image. Ce jouet n’offre aucune sécurité.'],
 ['Calcule pgcd(84,30).','84=2×30+24 ; 30=1×24+6 ; 24=4×6+0. Dernier reste non nul : 6. Les restes forment une suite strictement décroissante.'],
 ['Résous 3x≡2 (mod 7).','3×5≡1 (mod 7). Multiplie par 5 : x≡10≡3. Vérifie 3×3=9≡2.'],
 ['Pourquoi la division par 2 modulo 6 n’est-elle pas unique ?',['2×0 et 2×3 donnent le même reste','6 est trop petit pour compter','Toute multiplication a un inverse'],0,'Multiplier par 2 n’est pas injectif modulo 6.'],
 ['Congruence','Égalité des restes modulo un entier positif.']
],
[
 'Graphes, réseaux et algorithmes','discretes','Modéliser un réseau et choisir un parcours pour le critère annoncé.',
 ['Sommet et arête','Un graphe représente objets et liens. Un arc orienté A→B n’implique pas B→A. Un trajet est une suite de sommets adjacents ; il peut répéter des sommets.'],
 ['Explorer par couches','Un parcours en largeur utilise une file et marque les sommets avant de les enfiler. Pour un graphe sans poids, il découvre d’abord les sommets à distance un, puis deux, et ainsi de suite. On peut enregistrer un prédécesseur pour reconstruire un chemin.'],
 ['Choisir le coût','Si A vers C est une arête de coût 9, et A→B puis B→C coûtent 2 chacun, le chemin à une arête n’est pas le moins coûteux. Un parcours en largeur ne résout pas ce problème pondéré sans adaptation.'],
 ['Graphe orienté A→B, A→C, B→D, C→D et D→A. Quel nombre minimal d’arêtes entre A et D ?','Distance 2 ; A,B,D et A,C,D sont deux chemins. La file marque D à sa première découverte et n’enfile pas A à nouveau depuis D.'],
 ['Dans le graphe orienté A→B, A→C, B→D, C→D et D→A, compare le premier chemin trouvé par parcours en largeur de A à D en traitant les voisins de A dans l’ordre B puis C, ou C puis B. Compare aussi les longueurs.','Dans le graphe précédent, traiter B avant C choisit A,B,D ; traiter C avant B choisit A,C,D. Les deux longueurs sont 2.'],
 ['Un parcours en largeur minimise directement…',['Le nombre d’arêtes pour un graphe non pondéré','Le coût quelconque d’un réseau','La somme des degrés'],0,'Les couches sont des distances en nombre d’arêtes.'],
 ['Adjacence','Relation entre sommets directement reliés.']
],
[
 'Méthodes numériques et erreurs d’approximation','numerique','Encadrer une racine et produire une borne d’erreur.',
 ['Erreur absolue et relative','Pour x vrai et x̃ calculé, l’erreur absolue est |x̃−x|. L’erreur relative divise ce nombre par |x| si x≠0. Une petite erreur absolue peut être considérable près de zéro.'],
 ['Dichotomie pour une racine','Si f est continue et f(a), f(b) sont de signes opposés, il existe au moins une racine entre a et b. Calcule m=(a+b)/2, conserve une moitié présentant les deux signes, ou arrête-toi si f(m)=0. L’existence n’implique pas l’unicité.'],
 ['Contrôler l’arrêt','Après k divisions l’intervalle a pour longueur initiale divisée par 2ᵏ. Son milieu approche une racine du nouvel intervalle avec une erreur au plus égale à la moitié de sa longueur. Dans un logiciel, penser aussi aux arrondis flottants.'],
 ['Deux divisions pour x²−2 sur [1;2] : donne un intervalle et le milieu.','f(1,5)=0,25>0 : garde [1;1,5]. f(1,25)=−0,4375 : garde [1,25;1,5]. Milieu 1,375 et erreur ≤0,125.'],
 ['Combien de divisions pour une longueur ≤0,01 à partir d’une longueur 1 ?','Il faut 2ᵏ≥100. Comme 2⁶=64 et 2⁷=128, sept divisions suffisent. Le milieu est alors à distance au plus 1/256 de la racine.'],
 ['Quelle hypothèse est indispensable pour garantir l’existence par changement de signe ?',['Que f soit continue sur l’intervalle','Que f soit affine','Que f′ soit positive'],0,'Sans continuité un saut peut changer de signe sans atteindre zéro.'],
 ['Encadrement','Intervalle assurément contenant au moins une solution sous les hypothèses du modèle.']
],
[
 'Modèles économiques et financiers','precalculus','Comparer intérêts simples et composés dans un modèle pédagogique.',
 ['Capitalisation simple','Pour capital initial C₀, taux r par période et durée n, un intérêt simple calculé sur le capital d’origine donne Cₙ=C₀(1+nr). L’augmentation par période est constante.'],
 ['Capitalisation composée','Si chaque période applique le taux au capital courant, Cₙ=C₀(1+r)ⁿ. Les intérêts antérieurs capitalisent. Assure-toi que n compte la période du taux ; un taux annuel n’est pas un taux mensuel.'],
 ['Limites du modèle','Les deux formules ne tiennent pas compte des frais, de l’inflation ou de taux variables. Avec taux r₁ puis r₂, les facteurs se multiplient. Une hausse de 10 % suivie d’une baisse de 10 % donne 1,10×0,90=0,99.'],
 ['Un capital initial de 1 000 € est rémunéré à 5 % par période, sans frais ni mouvement. Compare les montants après deux périodes, à intérêt simple puis à intérêt composé.','Simple : 1 000(1+2×0,05)=1 100 €. Composé : 1 000×1,05²=1 102,50 €. L’écart de 2,50 € correspond à l’intérêt de 5 % sur 50 € déjà gagnés.'],
 ['Calcule les effets de deux pourcentages successifs : +20 %, puis −20 %.','Le facteur est 1,2×0,8=0,96, soit une baisse nette de 4 % sur le capital initial. Les bases des deux pourcentages diffèrent.'],
 ['Un taux +10 %, puis −10 % donne…',['Retour exact au départ','−1 %','+1 %'],1,'Le produit des facteurs vaut 0,99 : la seconde variation s’applique à une autre base.'],
 ['Facteur multiplicatif','Nombre par lequel on multiplie le niveau initial, égal à 1+r pour une variation relative r.']
],
[
 'Modélisation du vivant et des phénomènes physiques','analyse2','Poser un modèle, tester ses hypothèses et délimiter son extrapolation.',
 ['Modèle et observations','Un modèle relie des variables sous hypothèses. Décider de mesurer la taille d’une population à temps fixes transforme le problème en une suite Nₙ. Une croissance relative fixe décrit un cas idéal, pas une loi de toutes les populations.'],
 ['Deux scénarios','Une croissance additive Nₙ₊₁=Nₙ+a ajoute a à chaque période. Une croissance multiplicative Nₙ₊₁=(1+r)Nₙ accroît proportionnellement. Quand N₀=100, a=10 et r=10 %, les deux donnent N₁=110 mais divergent ensuite.'],
 ['Comparer avec le réel','Calcule un écart observé−prédit dans l’unité des mesures. Un résidu peut refléter du bruit, un protocole ou une hypothèse fausse. Tester sur une période non utilisée pour l’ajustement ; ne pas extrapoler sans discuter ressources ou changement de conditions.'],
 ['Un effectif part de 100 à n=0. Le premier modèle ajoute 10 à chaque période ; le second augmente de 10 % par période. Calcule les prévisions de chacun à n=2 et n=3.','Additif : 120 puis 130. Multiplicatif : 121 puis 133,1. Les effectifs décimaux sont des valeurs du modèle, non un comptage observé.'],
 ['Un effectif part de 100 au rang 0. Le premier modèle ajoute 10 à chaque période ; le second augmente de 10 % par période. Si l’observation vaut 122 au rang 2, compare les erreurs absolues des deux modèles.','L’additif s’écarte de 2 et le multiplicatif de 1. Un seul écart favorable ne prouve pas une loi ; tester d’autres périodes et la précision des données.'],
 ['Pourquoi séparer données d’ajustement et données de vérification ?',['Pour juger une prédiction hors de la calibration','Pour garantir une extrapolation vraie','Pour supprimer toute mesure'],0,'On limite le risque de seulement reproduire les données déjà utilisées pour régler le modèle.'],
 ['Résidu','Différence signée entre une valeur observée et la valeur prédite.']
],
[
 'Projet de recherche et synthèse mathématique','discretes','Formuler une question vérifiable, présenter une méthode et défendre ses limites.',
 ['Énoncé et hypothèses','Un bon projet part d’une question précise. Par exemple : « le rectangle d’un jardin à périmètre fixé offrant la plus grande aire est-il un carré ? » Précise géométrie plane, périmètre fixé et dimensions positives.'],
 ['Deux preuves qui se contrôlent','Pour périmètre 2s, l’aire A=x(s−x)=s²/4−(x−s/2)² atteint son maximum en x=s/2. On peut aussi dériver : A′=s−2x. Même résultat, deux vérifications ; les hypothèses sont visibles.'],
 ['Conclusion et limites','Un tableau numérique suggère un maximum, mais ne couvre que ses lignes. La preuve vaut pour tout rectangle admissible ; elle ne traite pas toute autre forme, ni une contrainte différente. Joins données, calculs, source et une question de prolongement.'],
 ['Pour périmètre 24 m, calcule les dimensions d’aire maximale.','s=12 m. Les deux côtés valent 6 m, d’où aire 36 m². Le carré complété montre que tout écart de x diminue l’aire d’un carré positif.'],
 ['Parmi les rectangles de périmètre 24 m dont un côté mesure au plus 4 m, quelles dimensions maximisent l’aire et quelle est cette aire ?','A(x)=x(12−x) croît jusqu’à 6, donc sur ]0;4] le maximum est à x=4, largeur restante 8, aire 32 m². La solution non contrainte n’est plus admissible.'],
 ['Que garantit un tableau de cinq valeurs ?',['Une preuve globale d’optimalité','Une comparaison sur les cinq valeurs','Que toutes les valeurs ont été testées'],1,'Une preuve indépendante couvre les valeurs non testées.'],
 ['Reproductibilité','Possibilité pour un lecteur de suivre les mêmes hypothèses, données et étapes.']
]
];

const mathAnnualTitles=[
 'Les fondements du raisonnement','Algèbre, fonctions et représentations','Géométrie et algèbre linéaire',
 'Analyse et calcul infinitésimal','Probabilités et statistiques','Modélisation et mathématiques appliquées'
];
const mathAnnualCycleLessons=[mathFoundationLessons.slice(0,6)];
// Numéros de sections tels qu’affichés dans le cours : chaque quiz renvoie à la notion interrogée.
const mathAnnualQuizSections=[
 2,2,2,2,2,2, 2,2,1,2,3,1, 2,1,3,2,1,3, 2,2,1,2,1,2, 3,2,2,3,3,3
];
const mathAnnualEntryChecks=[
 'Savoir isoler un terme dans une égalité et repérer un dénominateur nul.',
 'Vérifier si une racine carrée réelle accepte une entrée négative.',
 'Développer (x−a)(x+a) et retrouver les zéros de ses facteurs.',
 'Manipuler un produit de puissances de même base et lire une inégalité stricte.',
 'Lire le signe des coordonnées d’un point dans les quatre quadrants.',
 'Calculer √(a²+b²) et se repérer sur le cercle unité.',
 'Lire deux coordonnées dans un repère orthonormé et calculer la norme d’un vecteur.',
 'Résoudre une égalité linéaire en une inconnue et vérifier par substitution.',
 'Compter les lignes et les colonnes d’un tableau, puis effectuer un produit scalaire.',
 'Former une combinaison de deux vecteurs et reconnaître deux vecteurs colinéaires.',
 'Vérifier les images des vecteurs de la base usuelle et résoudre un système homogène.',
 'Calculer un déterminant de taille 2 et résoudre un système homogène.',
 'Distinguer terme d’une suite et somme de plusieurs termes.',
 'Factoriser une différence de deux carrés et lire une limite latérale sur un croquis.',
 'Calculer un taux de variation entre deux points et en donner l’unité.',
 'Lire le signe d’une dérivée et distinguer un intervalle ouvert d’un intervalle fermé.',
 'Vérifier une primitive en la dérivant et lire une aire signée sur un dessin.',
 'Dériver une exponentielle et appliquer une condition à t=0.',
 'Distinguer choix ordonné, répétition et choix sans remise.',
 'Construire une union et une intersection de deux petits ensembles.',
 'Former une fréquence comme nombre favorable divisé par taille du groupe.',
 'Calculer une moyenne pondérée et mettre une unité au carré.',
 'Ordonner une série de nombres et calculer une moyenne.',
 'Calculer une moyenne et reconnaître à quoi correspond la population visée.',
 'Calculer un reste pour un entier négatif ou positif.',
 'Distinguer une correspondance orientée et une relation symétrique.',
 'Vérifier la continuité d’une fonction sur un segment où elle change de signe.',
 'Traduire une variation relative en facteur multiplicatif.',
 'Distinguer augmentation constante et maintien d’un taux relatif.',
 'Contrôler le domaine admissible d’un optimum et vérifier un résultat dans le problème posé.'
];
const mathAnnualMarkup=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
for(const [i,d] of mathAnnualData.entries()){
 const [title,source,objective,notion,technique,example,[prompt,solution],[transfer,transferSolution],quiz,term]=d;
 const rank=i+7,cycle=Math.floor((rank-1)/6)+1;
 const id='math-a1-'+String(rank).padStart(2,'0');
 const t=mathAnnualMarkup;
 const sections=[notion,technique,example].map(row=>row.map(t));
 const question='Comment justifier la méthode dans ce cas : '+t(prompt);
 const lesson={id,title,source,objective,cycle,revision:1,prerequisite:'Rappel facultatif : '+mathAnnualEntryChecks[i],
   sections,prompt:t(prompt),solution:t(solution),transfer:t(transfer),transferSolution:t(transferSolution),
   criterion:'J’ai explicité les hypothèses, justifié la transformation et vérifié la conclusion.',
   recall:[t(quiz[0]),t(quiz[3])],
   revisionQuestions:[{kind:'recall',prompt,answer:solution,notionIds:[term[0]],difficulty:'application',remediation:notion[0]}]};
 mathFoundationLessons.push(lesson);
 (mathAnnualCycleLessons[cycle-1]??=[]).push(lesson);
 mathFoundationGuides[id]={
  question,objectives:[objective,'Vérifier la réponse sur un cas inédit.'],exercise:[1,2,3],
  method:['Contrôles avant de conclure','Reprends l’exemple guidé de la section 3 en repérant le domaine, la transformation autorisée et la vérification. Pour le problème rédigé, conserve ces trois étapes sans reprendre automatiquement les hypothèses de l’exemple.'],
  table:[['Départ','Hypothèses et domaine',t(notion[0])],['Démarche','Choisir une opération et la justifier',t(technique[0])],['Contrôle','Comparer au modèle de la situation',t(example[0])]],
  quiz:[[0,mathAnnualQuizSections[i],t(quiz[0]),quiz[1].map(t),quiz[2],t(quiz[3])]],
  seminar:[t('Compare les deux cas suivants, annonce les conditions nécessaires et donne les résultats contrôlés. Cas A : '+prompt+' Cas B : '+transfer),
    ['Contrat : '+t(notion[1]),'Cas A : '+t(solution),'Cas B : '+t(transferSolution)]],
  terms:[term.map(t)],
  research:t('Fais varier une hypothèse utilisée dans le cas de transfert. Donne un exemple calculé où le résultat reste vrai, puis un cas où la démarche ne s’applique plus. Explique la différence et relie-la à la lecture facultative.')
 };
}

function showMathAnnualIndex(content){
 const done=mathFoundationLessons.filter(({id})=>S.done['math-'+id]).length;
 const total=mathFoundationLessons.length;
 const catalogue=mathAnnualCycleLessons.map((lessons,i)=>
  '<section class="card" aria-labelledby="math-a1-c'+(i+1)+'"><h3 id="math-a1-c'+(i+1)+'">Cycle '+['I','II','III','IV','V','VI'][i]+' · '+e(mathAnnualTitles[i])+'</h3>'+
  '<ol start="'+(i*6+1)+'">'+lessons.map(lesson=>'<li><button type="button" class="title-action" data-math-year-open="'+lesson.id+'">'+e(lesson.title)+pathBadge('math-'+lesson.id,S.done['math-'+lesson.id])+'</button></li>').join('')+
  '</ol><button type="button" data-math-year-exam="math-cycle'+(i+1)+'-examen">Évaluation du cycle '+(i+1)+' · sur 20</button></section>'
 ).join('');
 content.innerHTML='<section class="card"><h3>Programme de première année</h3><p>'+done+' leçons autoévaluées sur '+total+'. Tu peux suivre les cycles dans l’ordre ou ouvrir une leçon directement.</p><p><a href="docs/Academia_Universalis_Mathematiques_Annee1.pdf" target="_blank" rel="noopener">Programme de référence (PDF)</a></p><button type="button" data-math-year-open="diagnostic">Diagnostic facultatif</button></section>'+catalogue+
  '<section class="card"><h3>Épreuve annuelle</h3><p>Un problème inédit mêle plusieurs méthodes, sans devoir consulter les sources externes.</p><button type="button" data-math-year-exam="math-annee1-examen">Ouvrir l’épreuve annuelle · sur 20</button></section>';
 content.querySelectorAll('[data-math-year-open]').forEach(x=>x.onclick=()=>showMath(x.dataset.mathYearOpen));
 content.querySelectorAll('[data-math-year-exam]').forEach(x=>x.onclick=()=>{showWrittenProjects();jumpToStudySection('project-'+x.dataset.mathYearExam);});
}

const mathAnnualExamData=[
 ['Cycle I · Généralité et preuves','30 min',
  'Démontre que pour tout entier n≥1, 1+2+…+n=n(n+1)/2. Puis nie correctement l’énoncé. Pourquoi vérifier seulement n=1,2,3 ne suffit-il pas ?',
  ['Initialisation et domaine · 4 points','Hérédité avec calcul · 8 points','Négation correcte et justification · 5 points','Limites du contrôle fini · 3 points'],
  'Au rang 1, 1=1×2/2. Si la formule vaut pour un entier n≥1 arbitraire, ajouter n+1 donne n(n+1)/2+(n+1)=(n+1)(n+2)/2. Par récurrence, elle vaut pour tout entier n≥1. La négation est « il existe un entier n≥1 pour lequel les deux membres diffèrent ». Trois contrôles ne prouvent pas le passage de tout rang au suivant.'],
 ['Cycle II · Changer de représentation','40 min',
  'Résous (x²−9)/(x−3)≥7 en donnant le domaine. Résous ensuite e^(−0,1t)=1/4 pour t≥0. Enfin, calcule module et argument d’un complexe z=−1+i et vérifie par ses coordonnées.',
  ['Domaine et inéquation · 7 points','Équation exponentielle · 6 points','Forme polaire justifiée · 7 points'],
  'Exclure x=3 ; quotient x+3, donc x≥4. Le seuil 4 vérifie le quotient égal à 7. Comme 1/4>0, −0,1t=−ln4 donc t=10ln4. Pour z, r=√2 et θ=3π/4 à 2π près ; √2 cosθ=−1 et √2 sinθ=1.'],
 ['Cycle III · Vecteurs et transformations','45 min',
  'Pour T(x,y)=(2x+y,y), établis la matrice, le noyau et l’image, puis calcule les valeurs propres et un vecteur propre de chaque. Calcule aussi la projection de (2,1) sur la droite engendrée par (1,1).',
  ['Matrice, noyau et image · 8 points','Valeurs et vecteurs propres · 8 points','Projection vérifiée · 4 points'],
  'La matrice est [[2,1],[0,1]]. Son déterminant 2 est non nul : noyau {0}, image ℝ². Les valeurs propres sont 2 et 1. Pour 2, prendre (1,0) ; pour 1, prendre (−1,1). Le projeté vaut (3/2,3/2), le résidu (1/2,−1/2) est orthogonal à (1,1).'],
 ['Cycle IV · Évolution et accumulation','45 min',
  'Entre 0 et 3 s, un mobile a pour vitesse v(t)=(2 m/s²)t−2 m/s et pour position initiale x(0)=5 m. Calcule x(t), son minimum sur l’intervalle et la distance parcourue. Approxime x(1,1) par la tangente en 1 et vérifie l’erreur.',
  ['Primitive et condition initiale · 6 points','Minimum justifié · 5 points','Distance et unités · 5 points','Tangente et erreur · 4 points'],
  'x(t)=5+t²−2t. v s’annule à 1 et change de négative à positive : minimum x(1)=4 m. Positions 5,4,8 aux instants 0,1,3 ; distance 1+4=5 m. La tangente en 1 est horizontale, approximation 4 m. La valeur exacte est 4,01 m : erreur 0,01 m.'],
 ['Cycle V · Interpréter une incertitude','40 min',
  'Parmi 500 pièces, 25 sont défectueuses. Un contrôle signale 20 des 25 pièces défectueuses et 19 pièces saines. Choisis ensuite une pièce uniformément dans le lot. Calcule P(signal|défaut), P(défaut|signal) et une phrase qui les distingue. Une mesure non biaisée d’écart-type individuel σ=8 unités est répétée 16 fois indépendamment : quelle est l’erreur-type de sa moyenne ? Que change un décalage systématique de +2 ?',
  ['Tableau de fréquences · 4 points','Calcul conditionnel et interprétation · 8 points','Erreur-type et hypothèses · 4 points','Discussion du biais · 4 points'],
  'Parmi les 25 défauts, 20 signaux : 80 %. Parmi les 39 signaux, 20 défauts : 20/39≈51,3 %. Le premier conditionne sur les défauts, le second sur les signaux. Sous indépendance, erreur-type 8/√16=2 unités. Un décalage constant de +2 déplace la moyenne attendue de 2 et ne se corrige pas en répétant.'],
 ['Cycle VI · Justifier une modélisation','45 min',
  'Une suite de 200 objets croît de 10 par période dans le modèle A et de 5 % dans le modèle B. Compare n=1 et n=4. L’observation à n=4 est 242 : discute le choix de modèle. Enfin, effectue deux divisions dichotomiques pour approcher √5 sur [2;3] et donne une erreur maximale pour le milieu.',
  ['Deux modèles et calculs · 7 points','Comparaison et limites · 6 points','Dichotomie et erreur · 7 points'],
  'n=1 : 210 pour les deux. n=4 : 240 et 200×1,05⁴≈243,10. Les erreurs absolues sont 2 et environ 1,10. Un seul point, sans incertitude ni validation hors calibration, ne suffit pas pour choisir une loi générale. Pour f=x²−5, f(2,5)>0 et f(2,25)>0 ; garde [2;2,25]. Le milieu 2,125 a une erreur ≤0,125.'],
 ['Épreuve intégrée','90 min',
  'La distance en mètres est modélisée par x(t)=(12 m)−(6 m)e^(−t/(2 s)) pour t≥0. A : donne x(0), les variations et le temps où x atteint 9 m. B : justifie une approximation de ce temps à 0,125 s près en partant de [1;2], avec deux divisions et un milieu. C : un capteur donne au plus un signal pour chaque pièce. Parmi 1 000 pièces, 40 sont défectueuses : 32 d’entre elles déclenchent le signal, ainsi que 48 pièces saines. Pour une pièce choisie uniformément dans le lot, interprète P(défaut sachant signal). D : démontre que 1+3+…+(2n−1)=n² pour tout entier n≥1 et propose une vérification par mesures, indépendante du calcul, du modèle de distance.',
  ['Fonction, dérivée, équation · 6 points','Encadrement justifié · 5 points','Conditionnement et interprétation · 4 points','Preuve et limites · 5 points'],
  'A : x(0)=6 m, x′=(3 m/s)e^(−t/(2 s))>0, donc croissance. x=9 donne e^(−t/2)=1/2 puis t=2ln2≈1,386 s. B : x(1)≈8,36, x(2)≈9,79. x(1,5)≈9,17>9 ; garde [1;1,5]. x(1,25)≈8,79<9 ; garde [1,25;1,5]. Milieu 1,375 et erreur ≤0,125 s. C : 80 signaux dont 32 vrais, donc 40 %. Ce n’est pas 32/40=80 %, probabilité du signal sachant le défaut. D : rang 1 : 1=1² ; ajouter 2(n+1)−1 au total n² donne (n+1)². Par récurrence, l’égalité vaut à chaque entier n≥1. Pour vérifier le modèle physique, réserve plusieurs instants non employés pour l’ajuster, relève les distances et compare mesure et prédiction en tenant compte de la précision du dispositif.']
];
const mathAnnualProjects=mathAnnualExamData.map(([label,minutes,question,rubric,correction],i)=>({
 id:i===6?'math-annee1-examen':'math-cycle'+(i+1)+'-examen',
 courseKey:'math',title:'Mathématiques · '+label+' ('+minutes+')',question:mathAnnualMarkup(question),rubric,correction:mathAnnualMarkup(correction)
}));
