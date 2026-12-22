registerA1CharterInstaller(()=>{
 const chapters={
  'math-a1-07':{
   sections:[
    `Avant de résoudre une équation, cherche où ses deux membres ont un sens. Dans (x²−1)/(x−1), le dénominateur exclut x=1. Pour toute autre valeur, tu peux écrire x²−1=(x−1)(x+1) et simplifier. Le quotient d’origine et x+1 ont alors la même valeur. La formule x+1 est aussi définie en 1, mais ce point ne revient pas dans le domaine du quotient.

Distingue ensuite une transformation réversible d’une transformation qui ne donne qu’une condition nécessaire. Par exemple √(x+2)=x impose d’emblée x≥0 parce que la racine est non négative. Mettre au carré donne x²=x+2. On regroupe tout à gauche et on vérifie en développant que x²−x−2=(x−2)(x+1). Un produit nul a au moins un facteur nul, d’où les candidats 2 et −1. Seul 2 est dans le domaine de résolution retenu et vérifie l’équation initiale. Vérifier les candidats est particulièrement utile après une opération qui peut faire perdre une condition de signe.`,
    `Ajoute ou soustrais une même quantité aux deux membres d’une inégalité. Ils se décalent ensemble et leur ordre est conservé. Multiplier par un nombre positif conserve aussi l’ordre. Le produit par un nombre négatif renverse les positions sur la droite réelle. Comme 2<3, on a −2>−3 après multiplication par −1.

Voici pourquoi la règle vaut aussi pour des lettres. Si a < b, l’écart b − a est positif. Or (−a) − (−b) = b − a. Après changement de signe, c’est donc −a qui est le plus grand. Diviser par −3 revient à diviser par 3 puis à changer de signe. Seule la deuxième opération renverse l’ordre. À l’inverse, retrancher 3 ne change jamais l’écart.

Une réserve de 17 litres perd 3 litres par minute. Quand reste-t-il au moins 5 litres ? On cherche 17 − 3t ≥ 5, soit −3t ≥ −12. Il vient t ≤ 4. Comme le chronomètre part de zéro, on garde 0 ≤ t ≤ 4. Une minute avant la borne, il reste 8 litres. Une minute après, il en reste 2. Ces deux contrôles détectent une inversion oubliée.

Pour résoudre −2x≥6, divise par −2 et inverse le signe d’ordre. Tu obtiens x≤−3. Vérifie la borne : pour x=−3, les deux membres valent 6. À x=−4, le premier vaut 8 et l’inégalité est vraie. À x=0, elle échoue. Si le facteur par lequel tu voudrais diviser dépend de x, traite séparément ses signes et le cas où il s’annule.`,
    `Résous maintenant (x²−1)/(x−1)=2. Sur le domaine x≠1, l’équation est équivalente à x+1=2. Cette dernière désigne 1, justement exclu. L’équation de départ n’a aucune solution. Une formule plus simple n’étend pas à elle seule le domaine de l’écriture de départ.

Dans le prix fictif C(n)=8−3n euros, n compte des bons et appartient aux entiers naturels. « Au plus 2 € » signifie C(n)≤2, donc −3n≤−6. En divisant par −3, on obtient n≥2. Deux bons coûtent exactement 2 € et satisfont la borne. Pour trois bons, la formule brute donne −1 €. Si l’on précise que le prix ne peut pas être négatif, le nouveau modèle max(0 ; 8 − 3n) donne 0 € avec trois bons. Deux bons restent le premier nombre admissible. La solution dépend à la fois de l’inéquation, du domaine de n et de la définition du prix.`
   ],
   summary:'Fixe le domaine, choisis une opération réversible dans chaque cas et vérifie les candidats dans l’énoncé initial.',
   questions:[
    [1,'Quel est le domaine réel de (x²−1)/(x−1) avant toute simplification ?',['Tous les réels sauf 1.','Tous les réels.','Tous les réels sauf −1.'],0,'Seul x=1 annule le dénominateur. Le zéro du numérateur en −1 est admissible.'],
    [1,'Pour √(x+2)=x, la mise au carré donne comme candidats 2 et −1. Lequel convient ?',['−1 seul.','2 seul.','Les deux.'],1,'La racine est non négative. Le candidat −1 ne convient pas, tandis que √4=2.'],
    [2,'On divise les deux membres d’une inégalité par un réel strictement négatif. Que faut-il faire ?', ['Garder le signe d’ordre et supprimer les bornes.','Remplacer l’inégalité par une égalité.','Inverser le sens de l’inégalité.'],2,'Le produit par un nombre négatif inverse l’ordre sur la droite réelle.'],
    [3,'Le prix est max(0 ; 8−3n) euros, avec n entier non négatif. Quel est le premier n pour lequel le prix est au plus 2 € ?',['2','3','1'],0,'Pour n=1, le prix vaut 5 €. Pour n=2, il vaut exactement 2 € et la borne est comprise.']
   ]
  },
  'math-a1-08':{
   sections:[
    `Une composition enchaîne deux opérations. Si f agit en premier et g en second, l’entrée x doit satisfaire deux tests. D’abord x doit se trouver dans le domaine de f. Ensuite le résultat f(x) doit appartenir au domaine de g. On écrit (g∘f)(x)=g(f(x)). La notation se lit en partant de la fonction intérieure.

Par exemple, une borne admet seulement les entrées de 0 à 6. Elle calcule f(x)=4−x puis prend sa racine carrée réelle. Les entrées admissibles satisfont à la fois 0≤x≤6 et 4−x≥0, donc 0≤x≤4. À x=4, la sortie vaut zéro et est définie. À x=5, la première opération fonctionne, mais la seconde recevrait −1 et échoue dans les réels.`,
    `Un capteur donne une tension u(x)=x². Un second appareil calcule v(y)=1/(y−4). Commence par suivre le trajet de −2. Le capteur renvoie 4, puis le second appareil demande de diviser par zéro. La valeur 2 déclenche la même panne. La valeur 4, en revanche, produit 16, puis 1/12. Exclure 4 directement de la liste des entrées éliminerait donc une valeur utilisable.

En général, le second appareil refuse y=4. On cherche toutes les entrées qui donnent ce résultat intermédiaire. L’égalité x²=4 revient à (x−2)(x+2)=0. Il faut donc retirer −2 et 2 du domaine de départ. Le calcul aboutit à 1/(x²−4) pour toutes les autres entrées. Ce retour du résultat interdit vers ses antécédents est la méthode à retenir.

Soient f(x)=x−1 et g(x)=√x. Dans g∘f, f est définie partout, puis g demande x−1≥0. Le résultat est √(x−1), défini pour x≥1. Dans f∘g, la racine intervient dès le départ. On obtient √x−1, défini pour x≥0. Pour x=0, la première composition est indéfinie et la seconde vaut −1. Pour x=4, elles valent respectivement √3 et 1, ce qui confirme que changer l’ordre change aussi la valeur sur leur domaine commun.`,
    `Pour trouver les sorties possibles, il est souvent plus simple d’inverser la question. Un appareil accepte 0 ≤ x ≤ 8 et affiche √(6−x). Il faut aussi 6−x ≥ 0, donc il fonctionne seulement de 0 à 6 inclus. Obtenir 2 demande 6−x=4, soit x=2, qui convient. Obtenir 3 demande x=−3, que l’appareil refuse. Même si la formule donne une réponse, il reste à vérifier que l’entrée est autorisée.

Le domaine indique les entrées qu’on peut employer. L’image rassemble les valeurs effectivement obtenues. Dans y=√(x−1), on peut atteindre tout y≥0 en prenant x=y²+1, qui est bien admissible. Si l’on limite x de 1 à 5, l’image va de 0 à 2. Le nombre 3 demanderait x=10 et ne peut pas être obtenu dans cette fenêtre.

Compare maintenant √(6−2x) et 1/√(6−2x). À x=3, la racine seule vaut zéro et reste définie. Comme le second calcul doit diviser par la valeur de cette racine, il faut 6−2x>0, donc x < 3. La borne est incluse pour la première expression et exclue pour la seconde.`
   ],
   summary:'Pour composer, vérifie l’entrée de la première fonction et la sortie qu’elle transmet à la seconde. Pour trouver l’image, cherche quelles sorties cette chaîne peut atteindre.',
   questions:[
    [1,'Une borne accepte 0≤x≤6, calcule 4−x puis en prend la racine réelle. Quel est son domaine effectif ?',['0≤x≤4','0≤x≤6','x≥4'],0,'Il faut garder la plage d’entrée et imposer 4−x≥0 pour la racine.'],
    [2,'Avec f(x)=x−1 et g(x)=√x, que vaut (f∘g)(4) ?',['√3','1','3'],1,'On calcule d’abord g(4)=2, puis f(2)=1.'],
    [3,'Quelle est l’image de x ↦ √(x−1) lorsqu’on prend 1≤x≤5 ?',['Les réels de 1 à 5.','Tous les réels positifs ou nuls.','Les réels de 0 à 2.'],2,'Le terme x−1 parcourt les réels de 0 à 4 et sa racine parcourt ceux de 0 à 2.'],
    [3,'Pourquoi x=3 est-il exclu pour 1/√(6−2x) ?',['La racine vaut zéro et figure au dénominateur.','Le nombre sous la racine est négatif.','Toute racine à x=3 est indéfinie.'],0,'La racine carrée de zéro existe. Diviser par zéro reste impossible.']
   ]
  },
  'math-a1-09':{
   sections:[
    `Un polynôme P a pour racine a quand P(a)=0. La division par x−a donne un quotient polynôme et un reste constant, qui vaut P(a) quand on évalue en a. À une racine, ce reste est nul et x−a est un facteur. Comment découvrir les facteurs sans les connaître ? Développe (x−u)(x−v) = x² − (u+v)x + uv. Pour x²−7x+12, il faut à la fois un produit de 12 et une somme de 7. Les paires positives (1,12), (2,6) et (3,4) donnent les sommes 13, 8 et 7. On retient donc (x−3)(x−4). Le développement vérifie les trois coefficients. Si les essais entiers échouent, cela ne prouve rien sur l’existence de racines réelles. Par exemple x²−2 a les racines ±√2.

Lis maintenant le signe de (x−3)(x−4). Pour x<3, les deux facteurs sont négatifs et le produit est positif. Entre 3 et 4, ils ont des signes opposés. Au-delà de 4, ils sont tous deux positifs. Le produit s’annule aux deux racines. Trace une droite et place 3 et 4 avant de choisir un nombre dans chacun des trois intervalles. Pourquoi un seul essai par intervalle suffit-il ici ? Chaque facteur du premier degré ne change de signe qu’en sa racine.

Un facteur (x−a)² est positif des deux côtés de a. Si la partie restante est non nulle près de a, le signe du polynôme ne change pas au passage. La multiplicité, c’est-à-dire le nombre de fois que le même facteur intervient, aide ainsi à lire le graphe près d’un zéro.`,
    `Pour (x²−4)/(x−2), le domaine exclut 2. Sur ce domaine, le numérateur vaut (x−2)(x+2) et le quotient vaut x+2. Quand x se rapproche de 2 de part et d’autre, les valeurs se rapprochent de 4. Le graphe suit une droite avec un point manquant. On peut créer un prolongement continu en assignant la valeur 4 en x=2. Le quotient d’origine conserve son point exclu.

Dans 1/(x−2), le facteur qui s’annule est encore au dénominateur. À droite, les valeurs positives augmentent sans borne à l’approche de 2. À gauche, elles deviennent négatives et arbitrairement grandes en valeur absolue. La droite x=2 est une asymptote verticale.`,
    `Reprenons les deux fonctions précédentes en posant x = 2 + h avec h non nul. La première vaut 4 + h, la seconde 1/h. Pour h = −0,1 puis 0,1, on lit d’un côté 3,9 et 4,1, de l’autre −10 et 10. Quand on divise h par dix, la distance à 4 de la première valeur est divisée par dix. La valeur absolue de la seconde est multipliée par dix. Ce calcul explique ce qu’un graphique à échelle fixe peut cacher.

Une annulation du numérateur et du dénominateur au même point demande de comparer le nombre de facteurs. Ainsi (x−5)/(x−5)³ se simplifie en 1/(x−5)² uniquement pour x≠5. Il reste deux facteurs au dénominateur. On obtient des valeurs positives des deux côtés de 5 : à 4,9 et 5,1, elles valent 100, et à 4,99 et 5,01 elles valent 10 000. Il y a donc une asymptote verticale du même signe des deux côtés. Simplifier a révélé le comportement près du point, sans changer l’exclusion initiale.`
   ],
   summary:'Après avoir écrit les exclusions, factorise et compare les facteurs restants. Une limite finie signale un trou réparable par prolongement. Une divergence signale une asymptote.',
   questions:[
    [1,'Pour 2<x<3, quel est le signe de (x−2)(x−3) ?',['Négatif.','Positif.','Nul.'],0,'x−2 est positif et x−3 est négatif, donc leur produit est négatif.'],
    [2,'Que vaut la limite de (x²−4)/(x−2) quand x tend vers 2 ?',['Elle est infinie.','4.','0.'],1,'Pour x≠2 le quotient vaut x+2, qui se rapproche de 4.'],
    [3,'Dans (x−5)/(x−5)³, que révèle le facteur restant au dénominateur près de 5 ?', ['Un trou de limite 0.','Une asymptote avec signes opposés.','Une asymptote avec des valeurs positives des deux côtés.'],2,'Il reste 1/(x−5)² et le carré est positif pour x≠5.'],
    [1,'Au voisinage d’une racine double a, la partie restante du polynôme est non nulle. Que devient le signe au passage par a ?',['Il reste le même de part et d’autre.','Il s’inverse.','Le polynôme est nul partout.'],0,'Le facteur (x−a)² s’annule en a et reste positif des deux côtés.']
   ]
  },
  'math-a1-10':{
   sections:[
    `Une croissance exponentielle multiplie une quantité par un même facteur quand on avance d’un même intervalle de temps. Pour une base a strictement positive, a^(x+y)=aˣaʸ. Si a>1, les valeurs croissent avec x. Si 0<a<1, elles décroissent. Avec a=1, la courbe reste à 1 et ne peut pas être inversée comme une fonction strictement monotone. L’écriture exp(x) correspond à l’exponentielle de base e.

Dans N(t)=N₀ exp(kt), le rapport N(t+Δt)/N(t) vaut exp(kΔt) et ne dépend pas de t. C’est le rapport qui est constant pour un même pas. Une évolution affine, elle, ajoute ou retranche la même quantité. Ces deux modèles peuvent passer par les mêmes mesures aux extrémités d’un intervalle et donner des valeurs différentes à l’intérieur.`,
    `L’exponentielle transforme les réels en nombres strictement positifs. Le logarithme naturel ln fait le chemin inverse. Ainsi ln(exp(x))=x et exp(ln(y))=y pour y>0. Pour u,v>0, écrire u=exp(ln u) et v=exp(ln v) donne uv=exp(ln u+ln v). En appliquant ln, on retrouve ln(uv)=ln u+ln v. Le même raisonnement ne transforme pas ln(u+v) en une somme de logarithmes.

Pour résoudre exp(0,2t)=3, on peut prendre le logarithme car les deux membres sont positifs. On trouve 0,2t=ln 3, donc t=5 ln 3≈5,49. Si t est en heures, le coefficient 0,2 s’exprime en h⁻¹ afin que l’exposant soit sans dimension.`,
    `Une sonde reçoit un signal S(t)=120 exp(−0,25t), avec t en heures. Quand passe-t-il à 30 ? Diviser par 120 isole le facteur d’évolution, exp(−0,25t)=1/4. Comme 1/4 est positif, son logarithme existe. Et puisque 4 × (1/4)=1, on a ln 4 + ln(1/4)=ln 1=0. L’équation devient −0,25t=−ln 4, d’où t=4 ln 4, environ 5,55 h.

Garde l’expression exacte pour vérifier. En la remplaçant dans le signal, tu obtiens 120 exp(−ln 4)=120/4=30. Un temps négatif aurait signalé une erreur de signe puisque le signal décroît à partir de 120. Pour obtenir une demi-vie, le même raisonnement utilise le rapport 1/2.

Avec N₀>0 et k>0, le temps de doublement s’obtient en divisant N(t)=2N₀ par N₀, puis en appliquant ln. Il vaut ln(2)/k. Pour comparer une décroissance, considère 64 g au départ et 48 g au bout d’une heure. Le facteur sur une heure est 48/64=0,75. Une baisse affine donne 56 g à 30 min. Une exponentielle à taux relatif constant doit appliquer deux fois le même facteur de demi-heure pour obtenir 0,75. Ce facteur vaut √0,75 et le modèle donne 64×√0,75≈55,43 g. Une mesure à mi-intervalle permettrait de comparer ces deux prédictions.`
   ],
   summary:'Un taux relatif constant donne un facteur par durée, tandis qu’un modèle affine donne un écart. Le logarithme permet de retrouver la durée quand le facteur est connu.',
   questions:[
    [1,'Dans N(t)=N₀ exp(kt), que vaut N(t+1)/N(t) pour N₀>0 ?',['exp(k)','k','N₀+k'],0,'La division annule N₀ et soustrait kt de k(t+1).'],
    [2,'Quel calcul résout exp(0,2t)=3 ?',['t=3/0,2','t=ln(3)/0,2','t=ln(0,2)/3'],1,'Prendre ln sur les deux membres donne 0,2t=ln 3.'],
    [3,'Une décroissance exponentielle multiplie la masse par 0,75 en 1 h. Quel est le facteur en une demi-heure ?',['0,375','0,875','√0,75'],2,'Deux demi-intervalles appliquent deux fois le même facteur, dont le carré doit valoir 0,75.'],
    [3,'Pour k>0, quel est le temps de doublement de N₀ exp(kt) avec N₀>0 ?',['ln(2)/k','2k','k/ln(2)'],0,'Diviser par N₀ donne exp(kt)=2. Le logarithme permet d’isoler t.']
   ]
  },
  'math-a1-11':{
   sections:[
    `Un angle en radians est la longueur de l’arc orienté divisée par le rayon. Un tour parcourt la circonférence 2πr, donc vaut 2π radians. Un angle de 150° représente 150/360 de tour, soit (150/360)×2π=5π/6. Le sens positif est antihoraire, et un angle négatif correspond à l’autre sens. Des angles qui diffèrent d’un tour entier conduisent au même point du cercle.`,
    `Pour retrouver les valeurs au lieu de les réciter, partage un triangle équilatéral de côté 2 par sa hauteur. Chaque moitié possède une hypoténuse de 2, un petit côté de 1 et une hauteur de √(4−1)=√3. L’angle de 30° est au sommet, entre la hauteur et l’hypoténuse. Divise toutes les longueurs par 2 et place la hauteur à l’horizontale vers la droite. L’extrémité du rayon a pour coordonnées (√3/2, 1/2).

Pour 60°, les rôles des deux côtés s’inversent. À 45°, les deux coordonnées sont égales et positives. Si chacune vaut u, alors 2u²=1 et u=√2/2. Pour les autres quadrants, réfléchis le point par rapport à un axe. Une réflexion par rapport à l’axe vertical conserve la hauteur et change le signe de l’abscisse.

Sur le cercle de rayon 1, tourne depuis le point (1 ; 0). Le point d’angle t a pour abscisse cos t et pour ordonnée sin t. Le théorème de Pythagore donne cos²t+sin²t=1. Dans le deuxième quadrant, l’abscisse est négative et l’ordonnée positive. Pour 150°, l’angle de référence par rapport au demi-tour est 30°. On lit cos 150°=−√3/2 et sin 150°=1/2. Les signes viennent de la position sur le cercle, tandis que les modules viennent de l’angle de référence.`,
    `Dans A cos(ωt+φ)+c avec A≠0 et ω≠0, les valeurs oscillent de c−|A| à c+|A|. L’amplitude est |A| et le niveau médian c. Pour refaire un tour dans l’argument, il faut |ω|T=2π, donc T=2π/|ω|. La phase φ détermine où l’on commence dans le cycle.

Si le coefficient est négatif, la crête se déplace. Pour 1 − 2 cos(3t), le maximum vaut 3 lorsque le cosinus vaut −1. Le premier maximum pour t ≥ 0 est atteint à 3t=π, soit t=π/3. Le suivant survient à 3t=3π. L’écart entre les deux dates est 2π/3, la période. La date de la première crête dépend du départ choisi.

Pour h(t)=2+3 cos(πt/6+π/2) et t en secondes, la période vaut 12 s. À t=0, le cosinus vaut zéro et h vaut 2. Pour trouver un maximum, cherche un angle de la forme 2kπ, avec k entier, puisque le coefficient du cosinus vaut +3. Le premier angle de cette forme atteint à partir de π/2 est 2π. Résoudre πt/6+π/2=2π donne t=9 s. Le premier maximum pour t ≥ 0 est à 9 s et vaut 5.`
   ],
   summary:'Lis la phase sur le cercle et convertis les angles dans la bonne unité. Pour un signal, distingue le niveau médian, l’amplitude, la période et la date d’un maximum.',
   questions:[
    [1,'À combien de radians correspondent 150° ?',['5π/6','3π/2','π/6'],0,'150° représente 150/360 de tour, à multiplier par 2π.'],
    [2,'Quel est le signe de sin(150°) ?',['Négatif.','Positif.','Nul.'],1,'À 150°, le point du cercle est au-dessus de l’axe des abscisses. Son ordonnée est positive.'],
    [3,'Quelle est la période fondamentale de 2+3 cos(πt/6+π/2), avec t en secondes ?',['6 s','9 s','12 s'],2,'L’argument augmente de 2π quand t augmente de 12 s.'],
    [3,'À quelle date arrive le premier maximum de ce signal pour t≥0 ?',['9 s','6 s','0 s'],0,'Le premier angle qui donne cos=1 est 2π à partir de π/2. Résoudre πt/6+π/2=2π donne t=9 s.']
   ]
  },
  'math-a1-12':{
   sections:[
    `Un nombre complexe z=a+ib repère le point (a ; b), avec i²=−1. Le conjugué a−ib correspond au point réfléchi par rapport à l’axe horizontal. Le produit des deux vaut a²+b² : en développant, les termes en ab s’annulent et le terme en i² contribue pour +b². Si z≠0, ce produit est strictement positif. Multiplier le numérateur et le dénominateur de 1/z par le conjugué donne (a−ib)/(a²+b²). Ainsi 1/(1−i)=(1+i)/2 et le produit avec 1−i redonne 1.`,
    `La forme polaire décrit le même point par une distance r=√(a²+b²) et un angle θ depuis l’axe horizontal positif. Pour r>0, on a cos θ=a/r et sin θ=b/r, d’où z=r(cos θ+i sin θ). L’argument θ est défini modulo 2π. À l’origine, r=0 et aucune direction n’est fixée. Pour 1+i, le module vaut √2 et les deux coordonnées sont positives et égales : un argument est π/4. Prendre seulement le quotient b/a ne distingue pas deux directions opposées. Il faut regarder les signes des deux coordonnées.`,
    `Deux points de coordonnées (1,1) et (−1,−1) donnent tous deux le quotient b/a=1. Pourtant le second rayon est le prolongement du premier dans le sens opposé. Son angle peut s’écrire π/4 + π = 5π/4, ou encore −3π/4. Vérifie que le cosinus et le sinus valent tous deux −√2/2. Multiplier chaque coordonnée par le module √2 redonne bien (−1,−1).

Pour comprendre une rotation, multiplie d’abord (a+ib) par cos θ + i sin θ. En regroupant les parties réelle et imaginaire, les nouvelles coordonnées sont a cos θ − b sin θ et a sin θ + b cos θ. Pour θ=π/2, cela donne (−b,a). Le déplacement horizontal de a devient un déplacement vertical de a. Le déplacement vertical de b devient un déplacement horizontal de −b. C’est exactement un quart de tour dans le sens positif.

En posant a = r cos α et b = r sin α dans le calcul précédent, on obtient r(cos α cos θ − sin α sin θ) et r(sin α cos θ + cos α sin θ). Ce sont les formules d’addition de l’angle α + θ. Un facteur supplémentaire de module s multiplie les deux coordonnées par s. Pour deux nombres non nuls, les modules se multiplient donc et les angles s’ajoutent. Par exemple (1+i)² a pour module 2 et pour argument π/2. Il vaut 2i. Le développement cartésien 1+2i+i² confirme le résultat.

Multiplier par i revient à faire un quart de tour positif : i(a+ib)=−b+ia. À partir de (2 ; 1), on arrive en (−1 ; 2). Dans le plan, les rayons ont la même longueur √5 et sont perpendiculaires comme le montre le quart de tour. Tu retrouveras ce contrôle au cycle III sous le nom de produit scalaire, avec 2 × (−1) + 1 × 2 = 0. Le sens se lit sur l’image de (1 ; 0), qui est (0 ; 1).`
   ],
   summary:'Le produit par le conjugué est le carré du module. La forme cartésienne facilite la somme et la division. La forme polaire permet de suivre le module et l’angle d’un produit.',
   questions:[
    [1,'Quel est l’inverse de 1−i ?',['(1+i)/2','1+i','(1−i)/2'],0,'Le produit de 1−i par 1+i vaut 2. En divisant le conjugué par 2, le produit final vaut 1.'],
    [2,'Quel est un argument de 1+i ?',['π/2','π/4','−π/4'],1,'Les deux coordonnées positives sont égales, donc le rayon tourne d’un huitième de tour depuis l’axe positif.'],
    [3,'Que vaut (1+i)² ?',['2','−2','2i'],2,'Le module est (√2)²=2 et l’argument double pour donner π/2.'],
    [3,'Quel point représente i(2+i) ?',['(−1 ; 2)','(2 ; −1)','(1 ; −2)'],0,'Le produit vaut 2i+i²=−1+2i.']
   ]
  }
 };
 for(const lesson of mathAnnualCycleLessons[1]){
  const chapter=chapters[lesson.id];
  const guide=mathFoundationGuides[lesson.id];
  if(!chapter || chapter.sections.length!==lesson.sections.length ||
   guide.quiz.length+chapter.questions.length!==5 || mathFoundationQuizComplements[lesson.id]){
   throw Error('Chapitre ou quiz incomplet : '+lesson.id);
  }
  for(const [index,body] of chapter.sections.entries())lesson.sections[index][1]=mathAnnualMarkup(body);
  mathFoundationSummaries[lesson.id]=mathAnnualMarkup(chapter.summary);
  mathFoundationQuizComplements[lesson.id]=chapter.questions.map(([section,question,options,answer,why])=>
   [0,section,mathAnnualMarkup(question),options.map(mathAnnualMarkup),answer,mathAnnualMarkup(why)]);
  lesson.revision=3;
 }
});

// Les dessins et les lectures numériques partagent les mêmes paramètres.
const algebraModels=[
 ['Lire une inéquation', 'Déplace x dans 7 − 2x ≥ 3. Repère la dernière valeur admise.', 'x',-3,5,0.5,2,'reels','Nombres réels'],
 ['Deux calculs à la suite','Prévois où le calcul de 1/(x² − 4) va s’arrêter. Teste les deux signes de x.', 'x',-4,4,0.5,-2,'ensembles','Applications et composition'],
 ['Trou ou asymptote ?', 'Approche 2 par la gauche puis par la droite. Compare (x² − 4)/(x − 2) et 1/(x − 2).','x',1,3,0.05,1.75,'fonctions','Limites et fonctions continues'],
 ['La moitié du signal','Le signal vaut 120 exp(−0,25t). Estime sa demi-vie, puis compare à 4 ln 2.', 'Temps en heures',0,10,0.1,2.8,'usuelles','Logarithme et exponentielle'],
 ['Lire les projections','Fais tourner le rayon. Observe les signes du cosinus et du sinus à 30°, 150° et 210°.','Angle en degrés',0,360,15,150,'complexes','Argument et trigonométrie'],
 ['Multiplier par i','Pars de z = 2 + i. Multiplie par i à chaque cran. Combien de quarts de tour ramènent au départ ?', 'Nombre de quarts de tour',0,4,1,1,'complexes','Nombres complexes']
];
function algebraFigure(n,v){
 const fmt=x=>(Math.abs(x)<0.00005?0:x).toLocaleString('fr-FR',{maximumFractionDigits:4});
 const blue='#124e76',red='#a53619',ink='#21384a',gray='#728698';
 const line=(x,y,u,w,c=gray,dash=false,width=1.5)=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${w}" stroke="${c}" stroke-width="${width}" ${dash?'stroke-dasharray="4 3"':''}/>`;
 const dot=(x,y,c=red,open=false)=>`<circle cx="${x}" cy="${y}" r="4" fill="${open?'white':c}" stroke="${c}" stroke-width="2"/>`;
 const label=(x,y,t,c=ink)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-size="12" font-family="system-ui,sans-serif">${t}</text>`;
 const curve=(a,b,f,c)=>`<polyline fill="none" stroke="${c}" stroke-width="2.4" points="${Array.from({length:101},(_,i)=>f(a+(b-a)*i/100).join(',')).join(' ')}"/>`;
 let art='',reading='';
 if(n===7){
   const X=x=>24+(x+3)*31;
   art=label(148,35,'Solutions de 7 − 2x ≥ 3',blue)+line(24,92,272,92)+line(24,92,X(2),92,blue,false,6)+dot(X(2),92,blue);
   for(let i=-3;i<=5;i++)art+=line(X(i),86,X(i),99,ink)+label(X(i),115,i);
   art+=line(X(v),57,X(v),85,red)+dot(X(v),77)+label(148,153,'x = '+fmt(v)+'     →     '+fmt(7-2*v)+(v<=2?' ≥ 3':' < 3'),red);
   reading=`Pour x = ${fmt(v)}, le membre de gauche vaut ${fmt(7-2*v)}. ${v===2?'Égalité, la borne est comprise.':v<2?'La condition est satisfaite.':'La condition échoue.'} Sur ℝ, la solution se prolonge vers la gauche sans limite.`;
 }else if(n===8){
   const y=v*v;
   const values=[fmt(v),fmt(y),fmt(y-4),y===4?'interdit':fmt(1/(y-4))];
   ['Entrée x','Carré x²','Retirer 4','Inverse'].forEach((t,i)=>{
     const h=10+i*43,c=i===3&&y===4?red:blue;
     art+=`<rect x="22" y="${h}" width="252" height="32" rx="8" fill="#edf4f8" stroke="${c}"/>`+label(87,h+21,t)+label(209,h+21,values[i],c);
     if(i<3)art+=line(148,h+32,148,h+43,ink);
   });
   reading=`Le carré de ${fmt(v)} vaut ${fmt(y)}. ${y===4?'Le dénominateur est nul. Les deux valeurs −2 et 2 sont exclues.':'On peut inverser '+fmt(y-4)+'. Résultat arrondi si nécessaire, '+values[3]+'.'}`;
 }else if(n===9){
   const X=x=>148+122*(x-2),Y=y=>94-8*y,h=v-2;
   art=line(26,94,270,94)+line(148,12,148,174,red,true)+line(26,Y(3),270,Y(5),blue,false,2.5);
   for(const sign of [-1,1])art+=curve(0.1,1,t=>[X(2+sign*t),Y(sign/t)],red);
   art+=dot(148,Y(4),blue,true)+label(14,86,1)+label(135,109,2)+label(281,109,3)+label(73,24,'Quotient',blue)+label(218,162,'Inverse',red);
   if(h!==0)art+=line(X(v),12,X(v),174,gray,true)+dot(X(v),Y(v+2),blue)+(Math.abs(h)>=0.099?dot(X(v),Y(1/h)):'');
   reading=h===0?'À x = 2, aucune des deux expressions n’est définie. Le cercle vide indique la valeur 4 du prolongement.':`x = ${fmt(v)}. Quotient en bleu, ${fmt(v+2)}. Inverse en rouge, ${fmt(1/h)}${Math.abs(h)<0.099?' (hors cadre, échelle de −10 à 10)':''}.`;
 }else if(n===10){
   const X=t=>38+23*t,Y=y=>154-y,signal=t=>120*Math.exp(-t/4);
   art=line(38,25,38,154)+line(38,154,268,154)+line(38,94,268,94,gray,true)+label(19,38,120)+label(21,98,60)+label(21,157,0);
   for(let i=0;i<=10;i+=2)art+=label(X(i),171,i);
   art+=label(220,27,'Temps (h)')+curve(0,10,t=>[X(t),Y(signal(t))],blue)+line(X(v),Y(signal(v)),X(v),154,red,true)+dot(X(v),Y(signal(v)));
   reading=`À ${fmt(v)} h, le signal vaut environ ${fmt(signal(v))}. Il ${signal(v)>60?'dépasse encore':'est passé sous'} la moitié du signal initial. La demi-vie vaut environ ${fmt(4*Math.log(2))} h.`;
 }else{
   const circle=n===11,r=circle?72:31,angle=v*Math.PI/180;
   const [x,y]=circle?[Math.cos(angle),Math.sin(angle)]:[[2,1],[-1,2],[-2,-1],[1,-2],[2,1]][v];
   const u=148+r*x,w=91-r*y;
   art=`<circle cx="148" cy="91" r="${circle?r:r*Math.sqrt(5)}" fill="none" stroke="${gray}" stroke-width="1.5"/>`+
     line(41,91,255,91)+line(148,9,148,173)+label(270,95,circle?'cos':'Re')+label(171,16,circle?'sin':'Im');
   if(!circle)art+=line(148,91,210,60,gray,true)+dot(210,60,gray,true);
   art+=line(u,w,u,91,red,true)+line(u,w,148,w,blue,true)+line(148,91,u,w,ink,false,2.4)+dot(u,91,blue)+dot(148,w,red)+dot(u,w,ink);
   const radians=['0','π/12','π/6','π/4','π/3','5π/12','π/2','7π/12','2π/3','3π/4','5π/6','11π/12','π','13π/12','7π/6','5π/4','4π/3','17π/12','3π/2','19π/12','5π/3','7π/4','11π/6','23π/12','2π'];
   reading=circle?`${v}° = ${radians[v/15]} rad. Abscisse cos ≈ ${fmt(x)}. Ordonnée sin ≈ ${fmt(y)}.`:
     `Après ${v} quart${v>1?'s':''} de tour, on lit (${x} ; ${y}). Le module reste √5. ${v===4?'On retrouve 2 + i car i⁴ = 1.':'Le point de départ est (2 ; 1).'}`;
 }
 return {art,reading};
}
function algebraPanel(n){
 const [title,task,axis,min,max,step,start]=algebraModels[n-7];
 return `<section class="card" data-algebra><h3>${title}</h3><p>${task}</p>
   <svg viewBox="0 0 296 184" role="img" aria-label="${title}" style="display:block;width:100%;max-width:440px;margin:auto;background:white;border-radius:12px"></svg>
   <label>${axis} = <output></output><input type="range" min="${min}" max="${max}" step="${step}" value="${start}" style="display:block;width:100%;min-height:44px"></label>
   <p role="status"></p><button type="button" data-reset-model>Revenir au départ</button></section>`;
}
function bindAlgebraPanel(content,n){
 const root=content.querySelector('[data-algebra]'),slider=root.querySelector('input');
 const update=()=>{
   const v=Number(slider.value),{art,reading}=algebraFigure(n,v);
   root.querySelector('svg').innerHTML=art;
   root.querySelector('output').textContent=v.toLocaleString('fr-FR');
   root.querySelector('[role=status]').textContent=reading;
 };
 slider.oninput=update;
 root.querySelector('[data-reset-model]').onclick=()=>{slider.value=slider.defaultValue;update();};
 update();
}

function algebraTrial(n,round){
 const k=2+round%7,b=1+round%4;
 function task(question,choices,answer,hint,why){
   return {title:'À toi de résoudre',question,choices,answer,hint,why};
 }
 switch(n){
  case 7:return task(`Résous ${k*b+3} − ${b===1?"":b}x ≥ 3 dans ℝ.`,[`x ≥ ${k}`,`x ≤ ${k}`,`x < ${k}`],1,
    ['Soustrais 3 aux deux membres.','Quel est le signe du coefficient de x ?'],
    `−${b===1?"":b}x ≥ −${k*b}. La division par −${b} inverse l’ordre et conserve l’égalité. À ${k}, le premier membre vaut 3.`);
  case 8:return task(`Pour f(x) = ${k} − x puis g(y) = 1/√y, quelles entrées réelles sont admises ?`,
    [`x ≤ ${k}`,`x > ${k}`,`x < ${k}`],2,
    ['La racine exige un nombre positif ou nul.','Que devient le dénominateur à la borne ?'],
    `La racine doit être définie et non nulle. Il faut ${k} − x > 0, donc x < ${k}.`);
  case 9:return task(`Quels sont les zéros de x² − ${2*k+1}x + ${k*(k+1)} ?`,
    [`${k} et ${k+1}`,`−${k} et −${k+1}`,`${k-1} et ${k+2}`],0,
    ['Développe (x − u)(x − v).','Vérifie à la fois la somme et le produit.'],
    `${k} + ${k+1} = ${2*k+1} et ${k} × ${k+1} = ${k*(k+1)}. Le produit (x − ${k})(x − ${k+1}) s’annule à ces deux valeurs.`);
  case 10:return task(`Quand exp(−t/${k}) atteint-elle 1/${k+1} ?`,
    [`−${k} ln ${k+1}`,`${k} ln ${k+1}`,`(ln ${k+1})/${k}`],1,
    ['Prends ln des deux côtés.','ln(1/u) = −ln u pour u positif.'],
    `−t/${k} = −ln ${k+1}. Multiplie les deux membres par −${k}. Le temps est positif, comme prévu pour une décroissance depuis 1.`);
  case 11:return task(`Quelle est la période fondamentale de ${b} + 3 cos(${k}t) ?`,
    [`2π × ${k}`,`π/${k}`,`2π/${k}`],2,
    ['Un tour complet ajoute 2π à l’angle.','Quelle est la variation de l’angle pendant T ?'],
    `Le décalage ${b} et l’amplitude 3 ne changent pas la période. Le premier tour donne ${k}T = 2π.`);
  case 12:return task(`Quel point représente i(${k} + ${b===1?"":b}i) ?`,
    [`(−${b} ; ${k})`,`(${b} ; −${k})`,`(−${k} ; −${b})`],0,
    ['Distribue i sur les deux termes.','Le terme contenant i² devient réel.'],
    `On obtient ${k}i − ${b}. Le quart de tour positif envoie (a ; b) sur (−b ; a).`);
 }
}
const algebraMock=[
 ['Inéquation',3,'Une carte de 26 € perd 4 € par trajet. Combien de trajets entiers au maximum permettent de garder au moins 7 € ?',
 '26 − 4n ≥ 7 (1 pt), donc −4n ≥ −19 et n ≤ 4,75 (1 pt). On garde 4 trajets, car il reste 10 € après quatre et 6 € après cinq (1 pt).'],
 ['Composition',3,'Une machine accepte x entre 0 et 9 inclus, puis calcule √(8 − 2x). Donne son domaine effectif et toutes ses sorties. Peut-elle afficher 2 ?',
 '8 − 2x ≥ 0 impose 0 ≤ x ≤ 4 compte tenu de la machine (1 pt). Pour 0 ≤ y ≤ √8, x = (8 − y²)/2 appartient à cet intervalle et redonne y. Les sorties sont exactement comprises entre 0 et √8 (1 pt). Pour y = 2 on trouve x = 2 (1 pt).'],
 ['Fonction rationnelle',4,'Étudie (x² − 16)/(x − 4). Donne le domaine, la formule simplifiée, le signe et la nature du point exclu.',
 '4 est exclu (1 pt). Le numérateur vaut (x − 4)(x + 4), donc il reste x + 4 sur le domaine (1 pt). Le quotient est négatif avant −4, nul en −4, positif après −4 sauf en 4 (1 pt). Sa limite en 4 vaut 8, donc il y a un trou en (4 ; 8) (1 pt).'],
 ['Décroissance',3,'À quelle date le signal 90 exp(−t/6) atteint-il 30, avec t en heures ? Donne la valeur exacte et vérifie.',
 'Après division par 90, exp(−t/6) = 1/3 (1 pt). Le logarithme donne −t/6 = −ln 3, donc t = 6 ln 3 h (1 pt). On retrouve 90 exp(−ln 3) = 90/3 = 30 (1 pt).'],
 ['Signal périodique',4,'Pour h(t) = 4 − 2 cos(πt/3), détermine amplitude, période, maximum et première date du maximum à partir de t = 0.',
 'Amplitude 2 (1 pt). La période est 2π/(π/3) = 6 (1 pt). Le signe négatif place le maximum à cos = −1, soit h = 6 (1 pt). Pour la première fois πt/3 = π, donc t = 3 (1 pt).'],
 ['Plan complexe',3,'Pour z = −2 − 2i, donne le module, un argument et les coordonnées après multiplication par i.',
 'Le module vaut √8 = 2√2 (1 pt). Les coordonnées sont négatives et égales, donc 5π/4 est un argument (1 pt). Le produit −2i − 2i² = 2 − 2i donne (2 ; −2) (1 pt).']
];
