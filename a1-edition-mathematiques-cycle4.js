registerA1CharterInstaller(()=>{
 const chapters={
  'math-a1-19':{
   sections:[
    `Imagine un trajet dont la longueur du n-ième pas vaut 1/n m. Les pas deviennent aussi petits qu’on le souhaite. Pour garantir une longueur strictement inférieure à 0,01 m, prends n>100. Cette comparaison illustre le sens d’une limite : pour chaque marge ε>0, on doit pouvoir trouver un rang à partir duquel tous les termes restent à moins de ε de la valeur proposée. Ici 1/n tend vers zéro, puisque n>1/ε garantit 1/n<ε. Cette conclusion porte sur la longueur d’un pas, tandis que le trajet dépend de la somme des longueurs.`,
    `Pour une suite de termes u₁,u₂,…, on note Sₙ=u₁+⋯+uₙ la somme des n premiers termes. La série converge précisément lorsque la suite Sₙ admet une limite finie. Si Sₙ tend vers S, la suite décalée Sₙ₋₁ tend aussi vers S. Par différence, uₙ=Sₙ−Sₙ₋₁ tend alors vers zéro. On peut éliminer une série si ses termes ne tendent pas vers zéro. Des termes qui tendent vers zéro demandent encore une étude de leur somme.

Dans la série harmonique, le bloc des rangs 5 à 8 contient quatre nombres d’au moins 1/8, soit au moins 1/2 en tout. Le bloc 9 à 16 contient huit nombres d’au moins 1/16, soit encore au moins 1/2. En général, entre 2ᵏ+1 et 2ᵏ⁺¹, on compte 2ᵏ termes d’au moins 1/2ᵏ⁺¹. Chaque bloc ajoute au moins 1/2. Comme le nombre de blocs grandit sans limite, les sommes partielles deviennent arbitrairement grandes.`,
    `Posons Sₙ=1+q+⋯+qⁿ, avec n+1 termes. En soustrayant qSₙ de Sₙ, les puissances intermédiaires se compensent. Il reste (1−q)Sₙ=1−qⁿ⁺¹. Pour q≠1, la division par 1−q donne la somme finie. Si |q|<1, la puissance qⁿ⁺¹ tend vers zéro et la somme tend vers 1/(1−q). Pour q=1, on additionne n+1 fois 1. Pour |q|≥1, les termes ne tendent de toute façon pas vers zéro.

Avec q=1/2, la somme des huit premiers termes vaut 2×(1−(1/2)⁸)=255/128. La somme infinie vaut 2. La différence est 2−255/128=1/128. On peut donc dire exactement quelle quantité il reste à ajouter après huit termes. Dans la série harmonique, les blocs donnent au contraire une quantité totale sans borne.`
   ],
   summary:'Une suite décrit un terme à chaque rang. Une série s’étudie par ses sommes partielles. Vérifie la limite des termes, puis cherche un argument qui contrôle réellement leur somme.',
   questions:[
    [1,'Pour garantir 1/n<0,01 avec n entier positif, quel est le premier rang possible ?',['101','100','99'],0,'À 100, on obtient exactement 0,01. À partir de 101, l’inégalité stricte est vérifiée.'],
    [2,'Quelle borne inférieure obtient-on en additionnant les termes 1/9 à 1/16 ?',['1/16','1/2','1/8'],1,'Il y a huit termes, chacun d’au moins 1/16, donc au moins 8/16.'],
    [3,'Quelle est la somme infinie 1+1/3+1/9+⋯ ?',['1/3','3','3/2'],2,'C’est la série géométrique de raison 1/3, dont la somme est 1/(1−1/3).'],
    [3,'Combien manque-t-il à 255/128, somme des huit premiers termes de la série 1+1/2+1/4+⋯, pour atteindre sa limite ?',['1/128','1/256','1/8'],0,'La somme infinie vaut 2=256/128. La différence est 1/128.']
   ]
  },
  'math-a1-20':{
   sections:[
    `Que mesure-t-on quand on s’approche d’un instant a sans effectuer la lecture exactement à cet instant ? La limite regarde les valeurs de f(x) quand x devient proche de a tout en restant différent de a. Dire qu’elle vaut L signifie que, pour toute marge verticale ε>0, on sait choisir une distance horizontale δ>0 telle que 0<|x−a|<δ entraîne |f(x)−L|<ε, pour les x du domaine. Si le domaine permet l’approche des deux côtés, les deux limites latérales doivent coïncider.

Pour u(t)=2t+1 quand t≠2, on a |u(t)−5|=2|t−2|. Pour obtenir un écart inférieur à 0,2, impose 0 < |t−2| < 0,1. Plus généralement, δ=ε/2 fonctionne. Ce calcul répond à toutes les marges et fournit l’argument qui justifie la limite 5.`,
    `Le quotient (x²−1)/(x−1) est défini pour x≠1. En factorisant le numérateur en (x−1)(x+1), on trouve x+1 sur ce domaine. On n’a pas rendu l’expression initiale définie en 1. On a décrit ce qu’elle vaut autour du point. Quand x s’approche de 1, x+1 s’approche de 2. Si l’on ajoute une valeur en 1, la seule qui rende le prolongement continu est donc 2.

On peut appliquer le même raisonnement à (x²−9)/(x−3). La simplification autorisée autour de 3 donne x+3, et le prolongement continu prend la valeur 6 en 3. Le calcul du prolongement vient après l’étude du domaine.`,
    `Reprends u(t)=2t+1 pour t≠2. Donner la valeur 4 en t=2 ne change aucune valeur voisine et laisse la limite égale à 5. Donner 5 permet à la limite et à la valeur de coïncider. Laisser u sans valeur en 2 signifie que la continuité de la fonction initiale ne s’y évalue pas.

Compare avec une fonction qui vaut 0 pour x<0 et 1 pour x≥0. Les approches par la gauche donnent 0 et les approches par la droite donnent 1. Même en changeant f(0), les deux côtés restent différents. Aucun choix local ne répare ce saut. Avant de proposer un prolongement continu, vérifie donc qu’il existe une limite commune.`
   ],
   summary:'Lis le domaine, calcule les limites latérales utiles, puis compare la limite obtenue à la valeur au point. Un trou peut parfois être comblé par un prolongement, tandis qu’un saut subsiste.',
   questions:[
    [1,'Pour u(t)=2t+1 près de 2, quelle condition garantit |u(t)−5|<0,2 ?',['0<|t−2|<0,1','0<|t−2|<0,2','t=2 uniquement'],0,'L’écart vertical vaut deux fois l’écart horizontal, donc 2×0,1=0,2 à la borne.'],
    [2,'Quelle valeur ajouter en x=3 au quotient (x²−9)/(x−3) pour un prolongement continu ?',['3','6','9'],1,'Pour x≠3, le quotient vaut x+3 et tend donc vers 6.'],
    [3,'Si u(t)=2t+1 pour t≠2 et u(2)=4, que vaut la limite en 2 ?',['4','Elle n’existe pas.','5'],2,'La valeur isolée ne change pas les valeurs autour de 2, qui tendent vers 5.'],
    [3,'Une fonction vaut 0 à gauche de zéro et 1 à droite. Quelle valeur en zéro rend le prolongement continu ?',['Aucune.','0.','1/2.'],0,'Les deux limites latérales diffèrent, indépendamment de la valeur choisie au point.']
   ]
  },
  'math-a1-21':{
   sections:[
    `Entre les abscisses a et a+h, la pente de la sécante est le changement de valeur divisé par le changement d’abscisse, soit [f(a+h)−f(a)]/h. Si cette pente tend vers un même nombre fini lorsque h tend vers zéro des deux côtés, ce nombre est la dérivée f′(a). La dérivée donne le taux de variation local, en unités de f par unité d’abscisse. Ainsi, pour une position en mètres mesurée en secondes, la dérivée s’exprime en m/s.

Pour f(x)=x² et h≠0, le développement de (a+h)² donne a²+2ah+h². Le quotient vaut (2ah+h²)/h=2a+h. On simplifie avant de laisser h tendre vers zéro et on trouve f′(a)=2a. À a=3, c’est 6, avec un écart de h entre pente de sécante et pente de tangente.`,
    `La tangente en a a pour équation y=f(a)+f′(a)(x−a). Elle reprend la hauteur au point et la pente locale. Pour x=3,02 et f(x)=x², elle prédit 9+6×0,02=9,12. Le développement exact ajoute (0,02)²=0,0004, soit 9,1204. Ici la tangente sous-estime, et réduire de moitié la distance à 3 divise l’erreur par quatre. Pour f(x)=−x², le reste vaut −h² et la tangente surestime. Avec x³ près de zéro, le reste est h³ et la division de |h| par deux réduit l’erreur absolue par un facteur huit. Le contrôle de l’erreur dépend de la fonction.`,
    `Autour de zéro, la pente de la sécante de |x| vaut |h|/h. Elle vaut −1 pour h<0 et +1 pour h>0. La courbe rejoint la valeur zéro des deux côtés, mais les pentes latérales diffèrent : la fonction est continue en zéro et n’y est pas dérivable.

Une approximation peut être vérifiée sur une zone précise. Pour f(x)=(1+x)², la tangente en zéro donne 1+2x, et l’erreur absolue vaut x². Avec une tolérance d’au plus 0,01, on demande x²≤0,01, donc |x| ≤ 0,1. Les deux extrémités sont admises. À x=−0,2, on obtient au contraire 0,04, ce qui excède la tolérance.`
   ],
   summary:'Calcule d’abord le taux de variation puis sa limite. Pour utiliser la tangente comme approximation, chiffre le résidu et vérifie s’il reste dans la tolérance demandée.',
   questions:[
    [1,'Pour f(x)=x², quelle dérivée trouve-t-on en a=3 ?',['6','9','3'],0,'Le quotient de la sécante vaut 2a+h. Quand h tend vers zéro, il tend vers 2a.'],
    [2,'Quelle erreur absolue donne la tangente de x² en 3 quand on approche 3,02² ?',['0,02','0,0004','0,04'],1,'L’écart entre le carré et sa tangente vaut (0,02)²=0,0004.'],
    [3,'Pour f(x)=(1+x)², où la tangente en zéro commet-elle une erreur d’au plus 0,01 ?',['|x|≤0,01','x=0 seulement','|x|≤0,1'],2,'L’erreur vaut x², donc la condition est |x|≤√0,01=0,1.'],
    [2,'Pour x³ et la tangente en zéro, que devient l’erreur absolue si l’on remplace x par x/2 ?',['Elle est divisée par huit.','Elle est divisée par quatre.','Elle est multipliée par huit.'],0,'La tangente est y=0 et la valeur absolue de x³ est multipliée par (1/2)³.']
   ]
  },
  'math-a1-22':{
   sections:[
    `Optimiser consiste à chercher la plus grande ou la plus petite valeur d’une grandeur parmi les choix autorisés. Pour une fonction dérivable sur un intervalle, une dérivée positive sur cet intervalle donne une croissance et une dérivée négative une décroissance. Un point intérieur où la dérivée s’annule est un candidat. Par exemple, x³ a une dérivée 3x² nulle en zéro mais reste croissante de part et d’autre. La dérivée ne passe pas d’un signe à l’autre à ce point.

Pour A(x)=x(10−x) sur [0 ; 10], on trouve A′(x)=10−2x. Le signe est positif avant 5, négatif après 5. La fonction monte puis descend. A(0)=A(10)=0 et A(5)=25. Si les côtés sont en mètres, cette valeur est une aire de 25 m².`,
    `Une fonction continue sur un intervalle fermé et borné atteint ses deux extrema. Pour les localiser, compare les valeurs aux bornes, aux points stationnaires intérieurs et aux points intérieurs où la dérivée n’existe pas.

Par exemple, g(x)=3−|x−1| sur [0 ; 2] vaut 2+x avant 1 et 4−x après 1. Les pentes sont +1 et −1 ; le maximum vaut 3 en x = 1 et la fonction n’est pas dérivable à ce point. Les deux bornes donnent 2. À l’inverse, la fonction x↦2x sur [0 ; 2] atteint son maximum à la borne droite, alors que sa dérivée vaut 2. Les étapes de recherche doivent donc refléter le domaine autorisé.`,
    `Pour f(x,y), une dérivée partielle mesure la pente quand une seule entrée varie et que l’autre reste fixée. Pour f(x,y)=x²+2y², le terme 2y² reste constant quand on dérive selon x, donc ∂f/∂x=2x. En dérivant selon y, on garde x fixe et on obtient 4y. Elles s’annulent toutes les deux en (0 ; 0). Comme f≥0 partout et f(0,0)=0, ce point est un minimum.

Les mêmes annulations se produisent pour p(x,y)=x²−y². Sur la droite y=0, on trouve des valeurs positives aussi près de zéro qu’on veut. Sur x=0, on trouve des valeurs négatives aussi près de zéro qu’on veut. L’origine n’est donc ni minimum ni maximum. Les dérivées partielles proposent un candidat, puis une comparaison des valeurs permet de conclure.`
   ],
   summary:'Annonce le domaine avant de chercher un extremum. En une variable, compare aussi les bords et les points non dérivables. En plusieurs variables, vérifie les valeurs dans plusieurs directions.',
   questions:[
    [1,'Sur [0 ; 10], où A(x)=x(10−x) est-elle maximale ?',['En x=5.','En x=10.','En x=0.'],0,'A′(x)=10−2x est positive avant 5 et négative après. Les deux bornes donnent zéro.'],
    [2,'Où g(x)=3−|x−1| atteint-elle son maximum sur [0 ; 2] ?',['En x=0.','En x=1.','En x=2.'],1,'g croît jusqu’à 1 et décroît ensuite. Le point non dérivable est un candidat.'],
    [3,'Quelle est la dérivée partielle selon y de x²+2y² ?',['2x','2y','4y'],2,'Le terme x² reste constant quand y varie et la dérivée de 2y² vaut 4y.'],
    [3,'Pourquoi (0 ; 0) ne donne-t-il pas d’extremum pour x²−y² ?',['On trouve des valeurs positives sur y=0 et négatives sur x=0, aussi près du point qu’on veut.','Ses deux dérivées partielles valent 1.','La fonction n’est pas définie en zéro.'],0,'Ces valeurs encadrent strictement la valeur zéro dans tout voisinage.']
   ]
  },
  'math-a1-23':{
   sections:[
    `Pour retrouver un déplacement à partir d’une vitesse, découpe la durée en petits intervalles. Sur l’intervalle i, on peut approcher la contribution par f(tᵢ)Δtᵢ, vitesse échantillonnée fois durée. Une vitesse en m/s multipliée par une durée en s donne des mètres. La somme additionne des contributions signées. Dans le cas continu, en raffinant le découpage de sorte que la plus grande largeur tende vers zéro, ces sommes tendent vers l’intégrale. Le choix du point tᵢ dans chaque intervalle cesse alors d’influencer la limite.

Si la vitesse est constante +2 m/s pendant 2 s, puis −1 m/s pendant 1 s, on obtient +4 m puis −1 m. Le déplacement total vaut +3 m. La longueur de trajet, somme des distances de chaque portion, vaut 5 m.`,
    `Soit f continue sur un intervalle. Une primitive F est une fonction dont la dérivée vaut f. Le théorème fondamental donne ∫ₐᵇ f(x) dx=F(b)−F(a). L’accumulation G(x)=∫ₐˣ f(t) dt a pour dérivée f(x) : sur un court intervalle près de x, le quotient d’accroissement de G est la moyenne des valeurs de f sur cet intervalle. Par continuité, cette moyenne tend vers f(x).

Pour ∫₀² 3x² dx, prends F(x)=x³ et vérifie que F′(x)=3x². Les valeurs sont F(2)=8 et F(0)=0. L’intégrale vaut 8. Si tu prends F(x)=x³+7, les valeurs deviennent 15 et 7. La différence reste 8, puisque la constante se retranche aux deux bornes.`,
    `Pour une vitesse qui change de signe, découpe aux changements de sens pour calculer la distance. Par exemple v(t)=2t−2 en m/s, avec t en secondes, s’annule à t=1 s. Une primitive du modèle numérique est F(t)=t²−2t, qui donne des mètres. Les valeurs à t=0, 1 et 3 sont 0, −1 et 3 m. Le premier déplacement vaut −1 m et le second 3−(−1)=+4 m. Le déplacement total vaut +3 m ; la distance parcourue vaut |−1|+|4|=5 m.

Cela correspond à intégrer |v| lorsque l’on veut une longueur. De façon analogue, pour l’aire comprise entre la courbe y=x et l’axe sur [−1 ; 1], les deux triangles valent chacun 1/2. L’intégrale signée de x vaut zéro par compensation et l’aire géométrique vaut 1.`
   ],
   summary:'Relie chaque produit élémentaire à son unité. Une primitive calcule l’accumulation signée. Pour une aire géométrique ou une distance, traite les changements de signe ou intègre la valeur absolue.',
   questions:[
    [1,'Un objet va à +2 m/s pendant 2 s puis −1 m/s pendant 1 s. Quel est son déplacement signé ?',['+3 m','+5 m','−1 m'],0,'La première portion donne +4 m et la seconde −1 m. Leur somme vaut +3 m.'],
    [2,'Que vaut l’intégrale de 3x² de 0 à 2 ?',['6','8','12'],1,'Une primitive est x³, donc la différence aux bornes vaut 2³−0³.'],
    [3,'Avec v(t)=2t−2 en m/s de t=0 à 3 s, quelle distance est parcourue ?',['3 m','4 m','5 m'],2,'On parcourt 1 m avant de changer de sens, puis 4 m.'],
    [3,'Quelle est l’aire géométrique entre y=x et l’axe sur [−1 ; 1] ?',['1','0','2'],0,'Les deux triangles ont chacun une base et une hauteur de 1 et donc une aire de 1/2.']
   ]
  },
  'math-a1-24':{
   sections:[
    `Dans y′=ky, l’inconnue est une fonction du temps, pas une valeur isolée. L’équation impose que le taux de variation à chaque instant soit proportionnel à l’état. Le coefficient k est constant et s’exprime en unité inverse de celle du temps, afin que kt soit sans dimension. Pour tester une fonction, dérive-la et vérifie la relation à tous les instants du modèle.

On obtient une famille de solutions en observant que la dérivée de exp(−kt)y(t) est exp(−kt)(y′−ky), donc nulle. Ce produit est constant. En multipliant par exp(kt), on obtient y(t)=C exp(kt). Ce raisonnement ne demande pas de diviser par y et couvre la solution nulle.`,
    `La condition initiale retient un membre de la famille. Pour y′=−2y et y(0)=5, la valeur initiale impose C=5, puisque exp(0)=1. La solution est y(t)=5 exp(−2t). Dérive-la : y′(t)=−10 exp(−2t), qui vaut bien −2y(t). Puis calcule y(0)=5. Un candidat comme 3 exp(−2t) vérifie la même équation avec une autre condition initiale. Un choix constant de 5 satisfait la condition à t=0 mais échoue à l’équation, puisque sa dérivée vaut zéro au lieu de −10.`,
    `Pour étudier une température T, prends une ambiance constante Tₐ et une loi T′=−k(T−Tₐ) avec k>0. L’écart u=T−Tₐ vérifie u′=−ku parce que la dérivée de Tₐ est nulle. La dérivée de e^(kt)u(t) vaut e^(kt)(ku+u′)=0. On obtient u(t)=u(0)e^(−kt), y compris si u(0)=0.

En revenant à la température, T(t)=Tₐ+(T₀−Tₐ)exp(−kt). Pour t≥0, l’exponentielle est positive et décroît. Le signe de T₀−Tₐ se conserve si l’écart initial est non nul, tandis que sa valeur absolue diminue. Le modèle approche l’équilibre par le côté où il démarre ; si l’état initial est déjà à l’équilibre, il y reste. Ce calcul suppose l’ambiance et le coefficient constants.`
   ],
   summary:'Dérive le candidat, puis vérifie la condition initiale séparément. Pour une approche de l’équilibre, étudie l’écart à l’ambiance et rappelle les hypothèses du modèle.',
   questions:[
    [1,'Pour y′=ky et k constant, quelle expression a une dérivée nulle pour toute solution ?',['exp(−kt)y(t)','exp(kt)y(t)','t y(t)'],0,'La dérivée du produit est exp(−kt)(y′−ky), qui vaut zéro.'],
    [2,'Quelle fonction satisfait y′=−2y et y(0)=5 ?',['5','5 exp(−2t)','3 exp(−2t)'],1,'Elle a pour dérivée −10 exp(−2t) et elle vaut 5 au temps zéro.'],
    [3,'Avec k>0, T₀<Tₐ et T(t)=Tₐ+(T₀−Tₐ)exp(−kt), comment évolue T pour t≥0 ?',['Elle s’éloigne de Tₐ.','Elle dépasse Tₐ après un temps fini.','Elle augmente vers Tₐ par valeurs inférieures.'],2,'L’écart initial est négatif. L’exponentielle reste positive et réduit progressivement sa valeur absolue.'],
    [3,'Si Tₐ=20 °C, T₀=28 °C et exp(−kt)=1/4 à un instant donné, quelle température prévoit le modèle ?',['22 °C','27 °C','7 °C'],0,'Le facteur divise l’écart initial de 8 °C par quatre. La température vaut 20+2=22 °C.']
   ]
  }
 };
 for(const [id,chapter] of Object.entries(chapters)){
  const lesson=mathAnnualCycleLessons[3].find(item=>item.id===id);
  const guide=mathFoundationGuides[id];
  if(!lesson || chapter.sections.length!==lesson.sections.length ||
   guide?.quiz.length+chapter.questions.length!==5 || mathFoundationQuizComplements[id]){
   throw Error('Chapitre ou quiz incomplet : '+id);
  }
  for(const [index,body] of chapter.sections.entries())lesson.sections[index][1]=mathAnnualMarkup(body);
  mathFoundationSummaries[id]=mathAnnualMarkup(chapter.summary);
  mathFoundationQuizComplements[id]=chapter.questions.map(([section,question,options,answer,why])=>
   [0,section,mathAnnualMarkup(question),options.map(mathAnnualMarkup),answer,mathAnnualMarkup(why)]);
  lesson.revision=(lesson.revision??1)+1;
 }
});
