registerA1CharterInstaller(()=>{
 const chapters={
  'math-a1-25':{
   sections:[
    `Avant de compter, décris un résultat. Pour un menu composé d’un plat et d’une boisson, deux choix de plat et trois boissons possibles avec chacun donnent deux branches de trois menus, donc 2×3=6. Si un plat ne peut être accompagné que d’une boisson, les branches contiennent trois et une possibilités. Il reste 3+1=4 menus. Le produit est le raccourci permis par des branches de même taille. La somme branche par branche fonctionne aussi lorsque les tailles diffèrent.`,
    `Quatre cartes A, B, C et D sont distinctes. Choisir deux cartes sans remise en notant le premier puis le second tirage donne 4×3=12 suites. Si seul le groupe compte, AB et BA représentent le même groupe. Chaque groupe de deux cartes distinctes apparaît exactement deux fois. Il reste 12/2=6 groupes.

Avec k objets distincts choisis parmi n, 0≤k≤n, la liste ordonnée se compte par n(n−1)…(n−k+1). Chaque groupe donne k! ordres, d’où C(n,k)=n!/[k!(n−k)!]. Pour trois cartes parmi cinq, on passe de 60 listes à 60/6=10 groupes. Si l’ordre compte et qu’il y a remise, les n choix restent possibles à chaque place : on obtient nᵏ listes.`,
    `Construis un badge en prenant deux lettres dans {A, B, C}, avec répétition autorisée, et lis le badge dans les deux sens. Parmi les neuf suites orientées, AA, BB et CC restent identiques quand on les retourne. Les six autres se mettent par paires : AB avec BA, AC avec CA et BC avec CB. On trouve 3+6/2=6 badges. Diviser les neuf suites par deux traiterait les répétitions comme une paire.

Pour transposer le raisonnement à des rangées de trois perles, demande-toi quand la première et la dernière couleur coïncident. Si le règlement impose qu’elles diffèrent, chaque rangée a une autre rangée pour image et ces deux rangées forment une paire.`
   ],
   summary:'Définis le résultat avant de compter. Multiplie lorsque les branches ont la même taille. Pour ignorer l’ordre, vérifie combien de listes représentent chaque résultat.',
   questions:[
    [1,'Avec trois boissons disponibles pour un plat et une pour l’autre, combien de menus plat-boisson peut-on commander ?',['3','4','6'],1,'Les deux branches sont distinctes et contiennent trois et un menus. Leur somme vaut 4.'],
    [2,'Combien de groupes de trois cartes parmi cinq cartes distinctes, sans remise et sans ordre ?',['10','60','15'],0,'Les 5×4×3 listes se regroupent par 3!=6 ordres par groupe.'],
    [2,'Combien de codes ordonnés de longueur trois avec quatre symboles et répétition autorisée ?',['64','24','12'],0,'Chacune des trois places offre quatre possibilités, soit 4³.'],
    [3,'Deux lettres dans {A,B,C}, répétition autorisée et ordre ignoré : combien de badges ?',['9','3','6'],2,'Il y a trois doubles et trois groupes de lettres distinctes.']
   ]
  },
  'math-a1-26':{
   sections:[
    `L’univers Ω décrit les issues que le modèle retient. Sur un dé à six faces, on peut prendre Ω={1,2,3,4,5,6}. L’événement « pair » rassemble alors 2, 4 et 6. Si le dé est équilibré, chacune des six faces a probabilité 1/6, donc P(pair)=3/6. Si le dé est chargé, on conserve le même événement et on additionne les probabilités des trois faces paires. C’est l’hypothèse d’équiprobabilité qui autorise la division par six.`,
    `Avec le même dé équilibré, A signifie « pair » et B « multiple de 3 ». Les deux listes sont {2,4,6} et {3,6}. Dans l’union « A ou B », on accepte toute issue présente dans au moins une liste. Ajouter 3+2 compte le 6 deux fois. En retranchant l’intersection {6}, on obtient 4/6=2/3. Le complément rassemble 1 et 5, de probabilité 1/3. Les deux groupes recouvrent l’univers sans partage d’issue. En général, P(A∪B)=P(A)+P(B)−P(A∩B) et P(non A)=1−P(A).`,
    `Pour deux lancers indépendants d’une pièce équilibrée, PP, PF, FP et FF ont chacun une chance sur quatre. Sachant que le premier lancer donne pile, il reste PP et PF. Une seule des deux issues donne pile au second, dont la probabilité reste 1/2. Le produit P(pile au premier)×P(pile au second)=1/4 retrouve la probabilité de PP : c’est le critère d’indépendance.

Les événements « pile au premier » et « face au premier » ne peuvent pas coïncider. Leur intersection a probabilité zéro, alors que le produit de leurs probabilités vaut 1/4. Deux événements incompatibles de probabilités positives se renseignent donc l’un sur l’autre : la survenue de l’un exclut l’autre.`
   ],
   summary:'Précise l’univers et les poids des issues. Dans une union, retranche ce qui a été compté deux fois. Pour vérifier l’indépendance, compare l’intersection au produit des probabilités.',
   questions:[
    [1,'Sur un dé chargé dont les probabilités de 2, 4 et 6 valent respectivement 0,1, 0,2 et 0,3, quelle est la probabilité d’une face paire ?',['0,6','0,5','0,2'],0,'Les trois issues sont distinctes et leurs probabilités s’additionnent.'],
    [2,'Avec un dé équilibré, quelle est la probabilité d’obtenir un nombre pair ou multiple de 3 ?',['2/3','5/6','1/6'],0,'L’union est {2,3,4,6}. On compte le 6 une seule fois.'],
    [2,'Si un événement a une probabilité de 2/3, quelle est celle de son complément ?',['2/3','1/3','1/6'],1,'Les probabilités de l’événement et de son complément totalisent 1.'],
    [3,'Deux événements incompatibles ont chacun une probabilité de 1/2. Pourquoi sont-ils dépendants ?',['Leur intersection vaut 1/4 et le produit vaut 0.','Leur intersection vaut 0 et le produit vaut 1/4.','Ils ont la même probabilité.'],1,'L’égalité entre probabilité de l’intersection et produit échoue.']
   ]
  },
  'math-a1-27':{
   sections:[
    `Le mot « sachant » indique le groupe où l’on compte. On tire uniformément une carte parmi vingt. Huit sont bleues et cinq sont étoilées, dont deux bleues. Si la carte est étoilée, la sélection restante contient cinq cartes et deux bleues : P(bleue|étoile)=2/5. Si la carte est bleue, il reste huit cartes et deux étoiles : P(étoile|bleue)=2/8.

Les deux cartes communes restent au numérateur. En probabilités, pour P(B)>0, on divise P(A∩B) par P(B). Dans cet exemple, (2/20)/(5/20)=2/5. Il faut une condition de probabilité positive pour que ce quotient soit défini.`,
    `Quand on connaît P(B|A) et P(A), on retrouve la probabilité commune en multipliant : P(A∩B)=P(B|A)P(A). C’est la même intersection que dans la formule précédente. En remplaçant le numérateur, on obtient P(A|B)=P(B|A)P(A)/P(B). Si les deux groupes de départ ont une probabilité positive, la probabilité de B s’obtient en additionnant les contributions de A et de son complément : P(B|A)P(A)+P(B|non A)P(non A). Cette lecture suit les branches qui aboutissent à B, puis demande quelle part est partie de A.`,
    `Le lot fictif du tableau contient 1 000 pièces. Le contrôle signale 18 pièces défectueuses et 49 pièces saines. Les 2 autres pièces défectueuses et les 931 autres pièces saines totalisent 933 non signalées. Parmi les 67 signalées, la part de défauts vaut 18/67≈26,9 %. Parmi les 20 défectueuses, la part de pièces signalées vaut 18/20=90 %. Les deux pourcentages répondent à deux questions différentes.

En fréquences sur tout le lot, les deux branches donnent 18/1 000 et 49/1 000. Le défaut est rare au départ (20/1 000), si bien qu’un petit taux de signalement parmi les pièces saines produit tout de même 49 alertes. Pour transposer le résultat à un autre lot, il faut actualiser ce taux de départ et vérifier que les taux de signalement restent pertinents.`
   ],
   summary:'Écris la condition et son dénominateur avant le calcul. Pour inverser une condition, reconstitue la probabilité commune et additionne toutes les façons d’obtenir le signal.',
   questions:[
    [1,'Sur cinq cartes étoilées, deux sont bleues. Sur huit bleues, deux sont étoilées. Quelle est P(étoilée|bleue) pour un tirage uniforme ?',['5/8','2/5','2/8'],2,'On conditionne sur les huit bleues et on compte les deux étoilées de ce groupe.'],
    [2,'Si P(A)=0,2 et P(B|A)=0,5, combien vaut P(A∩B) ?',['0,4','0,1','0,7'],1,'La branche qui passe par A puis B pèse 0,2×0,5.'],
    [3,'Dans un lot, un contrôle signale 18 pièces défectueuses et 49 pièces saines. Quel rapport donne la part de défauts parmi les signalées ?',['18/67','18/20','18/49'],0,'Le groupe conditionnant contient les 18+49 pièces signalées.'],
    [3,'Sur 980 pièces saines, 49 sont signalées. Quelle est la part de signalement parmi les saines ?',['49 %','4,9 %','5 %'],2,'Le dénominateur est 980, donc 49/980=0,05.']
   ]
  },
  'math-a1-28':{
   sections:[
    `Une issue décrit ce qui s’est produit et une variable aléatoire en extrait un nombre. Deux lancers indépendants d’une pièce équilibrée donnent PP, PF, FP ou FF. Pour X, le nombre de piles, PF et FP prennent la même valeur 1. La loi de X regroupe donc les quatre issues en trois valeurs : P(X=0)=1/4, P(X=1)=1/2 et P(X=2)=1/4. La somme vaut 1. Compter trois valeurs possibles ne les rend pas équiprobables.`,
    `Un trajet fictif dure 6 min avec probabilité 3/4 et 14 min avec probabilité 1/4. Pour lire ces poids, imagine quatre trajets au prorata : trois courts et un long donnent (3×6+14)/4=8 min. C’est l’espérance E(X)=∑x P(X=x). Dans ce modèle, aucun trajet ne dure 8 min.

Les écarts à 8 sont −2 et +6 min. Pondérés, ils s’annulent : (3/4)(−2)+(1/4)(6)=0. Pour mesurer la dispersion, on pondère les carrés : Var(X)=(3/4)×4+(1/4)×36=12 min². La racine √12≈3,46 redonne des minutes. En développant le carré autour de E(X), on retrouve le calcul équivalent E(X²)−E(X)².`,
    `Un indicateur de Bernoulli vaut 1 en cas de succès (probabilité p) et 0 sinon. Son espérance vaut p et, puisque son carré est le même indicateur, sa variance vaut p−p². Si n essais sont indépendants et gardent le même p, leur somme suit une loi binomiale : la moyenne vaut np et la variance np(1−p). Pour quatre essais avec p=1/2, on attend en moyenne 2 succès, avec une variance de 1 et un écart-type de 1 succès. On peut tout de même en observer zéro sur une série.

L’espérance s’additionne même si les essais sont dépendants. En revanche, la formule de variance ci-dessus utilise l’indépendance. Un tirage sans remise peut modifier la probabilité du succès suivant et demander un autre modèle.`
   ],
   summary:'Regroupe les issues donnant la même valeur. Pèse ensuite les valeurs et les écarts au carré. Vérifie indépendance et probabilité commune avant d’utiliser la loi binomiale.',
   questions:[
    [1,'Quelle est la probabilité d’obtenir pile exactement une fois en deux lancers indépendants d’une pièce équilibrée ?',['1/3','1/4','1/2'],2,'Les suites PF et FP pèsent chacune 1/4.'],
    [2,'Un trajet dure 6 min avec probabilité 3/4 et 14 min avec probabilité 1/4. Quelle est son espérance ?',['6 min','8 min','10 min'],1,'La moyenne pondérée vaut (3×6+14)/4.'],
    [2,'Avec variance de 12 min², quel écart-type trouve-t-on ?',['6 min','√12 min','12 min'],1,'On prend la racine carrée de la variance, unités comprises.'],
    [3,'Quatre essais indépendants ont chacun une probabilité de succès de 1/2. Quelle est la variance du nombre de succès ?',['1','2','1/2'],0,'La variance binomiale vaut 4×(1/2)×(1/2)=1.']
   ]
  },
  'math-a1-29':{
   sections:[
    `Compare les scores fictifs 5, 6, 6, 7, 8 et 5, 6, 6, 7, 26. Dans la première série, la somme 32 donne la moyenne 6,4. Remplacer 8 par 26 ajoute 18 à la somme et fait passer la moyenne à 10. Les deux séries ont cinq mesures et la troisième reste 6 : leur médiane vaut 6. À effectif pair, on prend ici la moyenne des deux valeurs centrales après tri. La moyenne représente un partage à parts égales du total. La médiane se repère par position.`,
    `L’étendue calcule l’écart entre les deux extrêmes. Elle vaut 8−5=3 puis 26−5=21. Les deux moyennes peuvent aussi coïncider pour des répartitions différentes : 4, 6, 8 et 1, 6, 11 ont toutes deux une moyenne de 6, avec des étendues de 4 et 10. Pour décrire le milieu de la distribution, on peut donner l’écart Q₃−Q₁. Un quartile dépend de la convention : avec la règle des rangs arrondis au supérieur, les quartiles de 2, 4, 6, 8, 10, 12, 14, 16 sont les valeurs de rang 2 et 6, soit 4 et 12. L’écart interquartile vaut 8.`,
    `Dans un histogramme, c’est l’aire du rectangle qui représente l’effectif. Si les classes [0;2[ et [2;6[ minutes comptent respectivement 12 et 18 entrées, leurs hauteurs de densité sont 12/2=6 et 18/4=4,5 entrées par minute. La première barre est plus haute et la seconde représente plus d’observations. Pour des catégories distinctes, un diagramme en barres compare directement les hauteurs.

Si deux durées sont inférieures à 10 min et les trois autres dans [10;20[, le rang médian est le troisième, donc la médiane se situe dans [10;20[. Les jeux (1, 2, 11, 12, 13) et (1, 2, 17, 18, 19) produisent les mêmes effectifs par classe, mais donnent 11 et 17 min. L’histogramme localise le rang, tandis que la valeur exacte demande les données brutes.`
   ],
   summary:'Choisis un indicateur de centre et un de dispersion selon la question. Dans un histogramme, lis les aires et précise ce que le regroupement empêche de retrouver.',
   questions:[
    [1,'Pour les valeurs triées 2, 4, 6, 20, quelle est la médiane avec la convention du cours ?',['6','8','5'],2,'Les deux valeurs centrales sont 4 et 6. Leur moyenne vaut 5.'],
    [2,'Quelle est l’étendue de 1, 6, 11 ?',['6','12','10'],2,'La plus grande valeur est 11 et la plus petite 1. Leur différence vaut 10.'],
    [3,'Une classe de largeur 4 minutes compte 18 entrées. Quelle hauteur lui donner si l’aire mesure l’effectif ?',['4,5 entrées/min','18','72'],0,'On divise l’effectif par la largeur pour obtenir la densité.'],
    [3,'Deux durées sont dans [0;10[ et trois dans [10;20[. Quelle information sur la médiane est garantie ?',['Elle vaut 15 min.','Elle est dans [10;20[, sans valeur exacte connue.','Elle se trouve dans [0;10[.'],1,'Le troisième rang est dans la seconde classe, mais les positions à l’intérieur sont inconnues.']
   ]
  },
  'math-a1-30':{
   sections:[
    `Une commune veut connaître l’avis de tous ses ménages. Une enquête accessible uniquement via une application touche d’abord ceux qui l’utilisent. Même mille réponses peuvent laisser invisibles les ménages sans accès ou sans usage récent. Définis la population cible, la liste utilisée pour recruter les ménages et la procédure de tirage. Note ensuite qui répond : tirer au hasard parmi tous les ménages n’empêche pas que certains groupes répondent moins.`,
    `Même avec un bon plan, deux échantillons donnent des moyennes différentes. Avec n observations indépendantes de même loi et de variance σ², leurs variances s’additionnent pour la somme, donnant nσ². Diviser la somme par n divise sa variance par n². La variance de la moyenne est donc σ²/n et son erreur-type σ/√n. Avec σ=10, passer de 25 à 100 observations fait passer l’erreur-type de 2 à 1. Ici le calcul vaut pour le modèle indépendant. Des mesures prises dans des conditions très proches peuvent partager une partie de leurs variations.`,
    `Une commune fictive a 800 ménages au Nord et 200 au Sud. Dans chaque quartier, on tire au hasard 50 ménages et tous répondent. Le Nord donne 10 « oui », soit 20 %, le Sud 40 « oui », soit 80 %. En réunissant les réponses, on obtient 50 %. Ce calcul donne à chaque quartier la moitié du poids, alors que le Nord regroupe quatre cinquièmes de la population. En donnant à chaque taux son poids dans la ville, on obtient 0,8×20 %+0,2×80 %=32 %.

Cette estimation dépend du plan de tirage. Si les ménages favorables répondent davantage à l’intérieur d’un quartier, corriger le poids des quartiers ne suffit plus. Une relance par un autre canal auprès d’un sous-échantillon tiré au hasard parmi les non-répondants peut éclairer cet écart. Le même principe vaut pour un instrument décalé de +0,2 : plus de lectures réduisent le bruit indépendant, tandis que le décalage se vérifie avec un étalon.`
   ],
   summary:'Définis qui tu veux décrire et comment tu l’atteins. Sépare la variation entre tirages et les erreurs systématiques. Quand les parts d’échantillon diffèrent des parts de population, explicite les poids utilisés.',
   questions:[
    [1,'On veut décrire tous les ménages, mais le sondage passe uniquement par une application. Quel défaut menace d’abord le recrutement ?',['Une partie de la population est moins accessible ou exclue.','La moyenne est forcément impossible à calculer.','Tous les ménages ont la même chance de répondre.'],0,'La liste accessible par l’application peut couvrir seulement une partie de la population cible.'],
    [2,'Si σ=10 pour des observations indépendantes de même loi et n=100, quelle est l’erreur-type de leur moyenne ?',['0,1','1','10'],1,'On divise 10 par √100=10.'],
    [3,'Deux quartiers représentent 80 % et 20 % de la population et leurs taux estimés sont 20 % et 80 %. Quel est le taux pondéré ?',['32 %','68 %','50 %'],0,'Les deux contributions sont 0,8×20 %=16 % et 0,2×80 %=16 %.'],
    [3,'Quel contrôle aide à étudier un biais de non-réponse au sein d’un quartier ?',['Interroger encore les mêmes répondants.','Donner le même poids à tous les quartiers.','Relancer au hasard certains non-répondants par un autre canal.'],2,'La relance apporte des observations sur une partie des ménages dont les réponses manquent.']
   ]
  }
 };
 for(const [id,chapter] of Object.entries(chapters)){
  const lesson=mathAnnualCycleLessons[4].find(item=>item.id===id);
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
