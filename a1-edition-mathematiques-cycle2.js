registerA1CharterInstaller(()=>{
 const chapters={
  'math-a1-07':{
   sections:[
    `Avant de résoudre une équation, cherche où ses deux membres ont un sens. Dans (x²−1)/(x−1), le dénominateur exclut x=1. Pour toute autre valeur, tu peux écrire x²−1=(x−1)(x+1) et simplifier. Le quotient d’origine et x+1 ont alors la même valeur. La formule x+1 est aussi définie en 1, mais ce point ne revient pas dans le domaine du quotient.

Distingue ensuite une transformation réversible d’une transformation qui ne donne qu’une condition nécessaire. Par exemple √(x+2)=x impose d’emblée x≥0 parce que la racine est non négative. Mettre au carré donne x²=x+2, donc les candidats 2 et −1. Seul 2 est dans le domaine de résolution retenu et vérifie l’équation initiale. Vérifier les candidats est particulièrement utile après une opération qui peut faire perdre une condition de signe.`,
    `Ajoute ou soustrais une même quantité aux deux membres d’une inégalité. Ils se décalent ensemble et leur ordre est conservé. Multiplier par un nombre positif conserve aussi l’ordre. Le produit par un nombre négatif renverse les positions sur la droite réelle. Comme 2<3, on a −2>−3 après multiplication par −1.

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
    `Soient f(x)=x−1 et g(x)=√x. Dans g∘f, f est définie partout, puis g demande x−1≥0. Le résultat est √(x−1), défini pour x≥1. Dans f∘g, la racine intervient dès le départ. On obtient √x−1, défini pour x≥0. Pour x=0, la première composition est indéfinie et la seconde vaut −1. Pour x=4, elles valent respectivement √3 et 1, ce qui confirme que changer l’ordre change aussi la valeur sur leur domaine commun.`,
    `Le domaine indique les entrées qu’on peut employer. L’image rassemble les valeurs effectivement obtenues. Dans y=√(x−1), on peut atteindre tout y≥0 en prenant x=y²+1, qui est bien admissible. Si l’on limite x de 1 à 5, l’image va de 0 à 2. Le nombre 3 demanderait x=10 et ne peut pas être obtenu dans cette fenêtre.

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
    `Un polynôme P a pour racine a quand P(a)=0. La division par x−a donne un quotient polynôme et un reste constant, qui vaut P(a) quand on évalue en a. À une racine, ce reste est nul et x−a est un facteur. Par exemple, x²−5x+6=(x−2)(x−3). Pour x<2, les deux facteurs sont négatifs et le produit est positif. Entre 2 et 3, ils ont des signes opposés. Au-delà de 3, ils sont tous deux positifs. Le produit s’annule aux deux racines.

Un facteur (x−a)² est positif des deux côtés de a. Si la partie restante est non nulle près de a, le signe du polynôme ne change pas au passage. La multiplicité, c’est-à-dire le nombre de fois que le même facteur intervient, aide ainsi à lire le graphe près d’un zéro.`,
    `Pour (x²−4)/(x−2), le domaine exclut 2. Sur ce domaine, le numérateur vaut (x−2)(x+2) et le quotient vaut x+2. Quand x se rapproche de 2 de part et d’autre, les valeurs se rapprochent de 4. Le graphe suit une droite avec un point manquant. On peut créer un prolongement continu en assignant la valeur 4 en x=2. Le quotient d’origine conserve son point exclu.

Dans 1/(x−2), le facteur qui s’annule est encore au dénominateur. À droite, les valeurs positives augmentent sans borne à l’approche de 2. À gauche, elles deviennent négatives et arbitrairement grandes en valeur absolue. La droite x=2 est une asymptote verticale.`,
    `Une annulation du numérateur et du dénominateur au même point demande de comparer le nombre de facteurs. Ainsi (x−5)/(x−5)³ se simplifie en 1/(x−5)² uniquement pour x≠5. Il reste deux facteurs au dénominateur. On obtient des valeurs positives des deux côtés de 5 : à 4,9 et 5,1, elles valent 100, et à 4,99 et 5,01 elles valent 10 000. Il y a donc une asymptote verticale du même signe des deux côtés. Simplifier a révélé le comportement près du point, sans changer l’exclusion initiale.`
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
    `Avec N₀>0 et k>0, le temps de doublement s’obtient en divisant N(t)=2N₀ par N₀, puis en appliquant ln. Il vaut ln(2)/k. Pour comparer une décroissance, considère 64 g au départ et 48 g au bout d’une heure. Le facteur sur une heure est 48/64=0,75. Une baisse affine donne 56 g à 30 min. Une exponentielle à taux relatif constant doit appliquer deux fois le même facteur de demi-heure pour obtenir 0,75. Ce facteur vaut √0,75 et le modèle donne 64×√0,75≈55,43 g. Une mesure à mi-intervalle permettrait de comparer ces deux prédictions.`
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
    `Sur le cercle de rayon 1, tourne depuis le point (1 ; 0). Le point d’angle t a pour abscisse cos t et pour ordonnée sin t. Le théorème de Pythagore donne cos²t+sin²t=1. Dans le deuxième quadrant, l’abscisse est négative et l’ordonnée positive. Pour 150°, l’angle de référence par rapport au demi-tour est 30°. On lit cos 150°=−√3/2 et sin 150°=1/2. Les signes viennent de la position sur le cercle, tandis que les modules viennent de l’angle de référence.`,
    `Dans A cos(ωt+φ)+c avec A≠0 et ω≠0, les valeurs oscillent de c−|A| à c+|A|. L’amplitude est |A| et le niveau médian c. Pour refaire un tour dans l’argument, il faut |ω|T=2π, donc T=2π/|ω|. La phase φ détermine où l’on commence dans le cycle.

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
    `En développant le produit de deux formes polaires et en utilisant les formules d’addition du sinus et du cosinus, on voit que les modules se multiplient et que les angles s’ajoutent. Par exemple (1+i)² a pour module 2 et pour argument π/2. Il vaut 2i. Le développement cartésien 1+2i+i² confirme le résultat.

Multiplier par i revient à faire un quart de tour positif : i(a+ib)=−b+ia. À partir de (2 ; 1), on arrive en (−1 ; 2). Dans le plan, les rayons ont la même longueur √5 et sont perpendiculaires car leur produit scalaire vaut 2 × (−1) + 1 × 2 = 0. Le sens se lit sur l’image de (1 ; 0), qui est (0 ; 1).`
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
  lesson.revision=(lesson.revision??1)+1;
 }
});
