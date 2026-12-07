registerA1CharterInstaller(()=>{
 const chapters={
  'math-a1-31':{
   sections:[
    `Sur un cadran de cinq cases, partir de zéro et reculer d’une case amène à la case 4. La division euclidienne donne −1=5×(−1)+4. Le quotient peut être négatif, tandis que le reste appartient toujours à {0,1,2,3,4}. Plus généralement, pour un entier a et un diviseur entier b>0, une seule écriture a=bq+r vérifie 0≤r<b. Deux entiers sont congrus modulo b si leur différence est un multiple de b, ce qui revient à avoir le même reste. Par exemple, 11 et −1 sont congrus modulo 6, car leur différence vaut 12 et leurs deux restes valent 5. On peut remplacer un entier par son reste dans une somme ou dans un produit avant de reprendre le reste final.`,
    `Pour calculer le plus grand commun diviseur de 84 et 30, retire de 84 le plus grand multiple de 30 qui lui est inférieur ou égal. Il reste 24, donc 84=2×30+24. Tout diviseur commun de 84 et 30 divise aussi 24. Réciproquement, tout diviseur commun de 30 et 24 divise 84 en recomposant la somme. Les deux couples ont le même PGCD. Poursuis : 30=1×24+6, puis 24=4×6+0. Il reste PGCD(6,0)=6, puisque tout diviseur de 6 divise zéro. À chaque étape, le nouveau reste positif est plus petit que le précédent. Ce mécanisme assure l’arrêt de l’algorithme d’Euclide.`,
    `Sur un cadran de 18 cases, un bond de 12 se répète k fois avant le retour à zéro si 18 divise 12k. Le PGCD vaut 6. En simplifiant, on demande que 3 divise 2k. Comme 3 et 2 sont premiers entre eux, il faut et il suffit que 3 divise k. Le premier retour est donc 0 → 12 → 6 → 0, au troisième bond. Pour m cases et un bond d, cette réduction donne m/PGCD(m,d) bonds. Les cases 0, 12 et 6 forment ici toute l’orbite de départ.

La réversibilité est une autre question. Ajouter 2 puis retrancher 2 ramène au point de départ. Multiplier par 2 modulo 5 est aussi réversible, car 2×3≡1 (mod 5). Multiplier par 2 modulo 6 donne la même image à 0 et à 3. À partir de cette image, on ne peut plus savoir quelle entrée a été choisie. Ce modèle de cadran sert à comprendre une transformation réversible. Les exigences de sécurité d’un véritable système dépassent la seule possibilité d’inverser une opération.`
   ],
   summary:'Écris la division avec un reste entre zéro et b−1. Garde le dernier reste non nul d’Euclide. Sur un cadran, sépare la période d’un trajet et la réversibilité de la transformation.',
   questions:[
    [1,'Quel est le reste de −7 dans la division euclidienne par 5 ?',['2','−2','3'],2,'−7=5×(−2)+3. Le reste appartient à {0,1,2,3,4}.'],
    [2,'Pour 84 et 30, les restes successifs sont 24, 6 et 0. Quel est le PGCD ?',['24','6','0'],1,'Le dernier reste non nul est 6. Le couple final (6,0) a le même PGCD.'],
    [3,'Sur un cadran de 18 cases et avec des bonds de 12, à quel bond revient-on à zéro pour la première fois ?',['6','2','3'],2,'18 doit diviser 12k, donc 3 doit diviser 2k. Le plus petit k positif est 3.'],
    [3,'Quel facteur annule une multiplication par 2 modulo 5 ?',['3','2','4'],0,'2×3=6, dont le reste modulo 5 vaut 1.']
   ]
  },
  'math-a1-32':{
   sections:[
    `Sur un plan de salles, on peut représenter chaque salle par un sommet et chaque passage à sens unique par un arc. Si A→B existe, le trajet inverse exige un arc B→A. Écrire A→C→D signifie que les deux arcs sont autorisés et que le trajet passe par C. Pour compter les étapes, compte les arcs, donc deux dans cet exemple. Pour calculer une durée, il faudra aussi une durée par arc et une règle pour les additionner. La même carte peut ainsi mener à deux questions différentes.`,
    `Suppose que seuls A→B, A→C, B→D, C→D et D→E soient autorisés. Place A dans une file où le premier arrivé sort le premier, et marque-le comme découvert. En traitant A, marque puis ajoute B et C à distance 1. En traitant B, découvre D à distance 2, avec B pour prédécesseur. C atteint aussi D, mais D est déjà marqué. En traitant D, découvre E à distance 3. Remonte les prédécesseurs E, D, B, A et lis en sens inverse : A→B→D→E.

La file termine les sommets d’une couche avant de traiter la suivante. Si un trajet plus court vers D existait, son avant-dernier sommet aurait été traité à une couche précédente et aurait déjà marqué D. Inverser les premiers voisins de A peut donc changer le chemin reconstruit. La distance minimale reste la même. Un sommet jamais marqué reste inaccessible depuis A par les arcs donnés.`,
    `Ajoute des durées exprimées en minutes. Si A→C prend 9 et que A→B puis B→C prennent chacun 2, le trajet direct comporte un arc et coûte 9 minutes. Le second comporte deux arcs et coûte 4 minutes. Le parcours en largeur choisit le premier si la question porte sur le nombre d’arcs. Pour la durée, on compare les sommes des coûts. Sur un réseau plus grand à coûts non négatifs, un algorithme comme celui de Dijkstra traite d’abord le sommet de plus petite distance cumulée provisoire. Avant de choisir un parcours, précise comment on mesure le coût et dans quel sens les passages sont utilisables.`
   ],
   summary:'Traduis d’abord les passages autorisés en arcs. La file donne des couches en nombre d’arcs. Une distance pondérée demande un coût cumulé et une méthode adaptée.',
   questions:[
    [1,'Le plan porte seulement l’arc A→B. Quel trajet est garanti par cet arc ?',['B→A','Les deux sens','A→B'],2,'Un arc orienté représente le trajet dans le sens de sa flèche.'],
    [2,'On part de A dans le graphe A→B, A→C, B→D, C→D, D→E. Quelle distance en nombre d’arcs atteint E ?',['2','4','3'],2,'E est découvert depuis D, à la couche suivante après D qui est à deux arcs.'],
    [2,'Dans ce même graphe, la file traite C avant B. Avec quel prédécesseur D est-il découvert ?',['C','B','E'],0,'C découvre D avant B. Le marquage à l’insertion conserve ce premier prédécesseur.'],
    [3,'A→C coûte 9 min. A→B et B→C coûtent 2 min chacun. Quel est le trajet le moins long en temps ?',['Les deux trajets durent autant.','A→C','A→B→C'],2,'Le détour coûte 2+2=4 minutes, contre 9 pour le trajet direct.']
   ]
  },
  'math-a1-33':{
   sections:[
    `Si une longueur de référence vaut 50 mm et que le calcul annonce 49,5 mm, l’erreur absolue est |49,5−50|=0,5 mm. L’erreur relative vaut 0,5/50=0,01, soit 1 %. La même erreur absolue sur une référence de 1 mm vaut 50 %. L’erreur relative rapporte donc l’écart à une échelle. Elle est définie pour une référence non nulle. Dans une recherche de racine, la valeur exacte manque souvent. On peut toutefois borner l’erreur en montrant que la racine reste dans un intervalle dont on connaît les deux bornes.`,
    `Prenons f(x)=x²−2 sur [1;2]. La fonction est continue et les valeurs aux bornes sont −1 et +2. Le théorème des valeurs intermédiaires garantit au moins une racine à l’intérieur. Au milieu 1,5, f vaut +0,25. On garde [1;1,5], où les signes restent opposés. Au milieu 1,25, f vaut −0,4375. On garde [1,25;1,5]. Le calcul s’arrête immédiatement si la valeur au milieu est nulle. La continuité assure qu’une racine est encadrée après chaque étape. Ici l’unicité vient en plus de la croissance de x² sur l’intervalle positif.

Si la fonction vaut −1 pour x<0 et +1 pour x≥0, elle change de signe entre −1 et 1 mais ne s’annule jamais. Diviser l’intervalle resserrerait la position du saut. C’est la continuité qui permet d’interpréter l’encadrement comme celui d’une racine.`,
    `Après k divisions, la largeur vaut L/2ᵏ, où L est la largeur initiale. En rendant le milieu du dernier intervalle, on garantit une erreur sur l’abscisse d’au plus L/2ᵏ⁺¹. Pour L=3 et une tolérance de 0,01, sept divisions donnent 3/256 ≈ 0,01172. Huit divisions donnent 3/512 ≈ 0,00586 et garantissent la précision demandée.

Ce contrôle s’exprime dans l’unité de x. La valeur de f au milieu peut avoir une autre unité, par exemple des degrés pour une abscisse en secondes. En calcul flottant, il faut aussi vérifier que le milieu calculé diffère bien des bornes lorsque l’intervalle devient très petit.`
   ],
   summary:'Vérifie continuité et signes, puis conserve un intervalle qui encadre une racine. Fixe l’arrêt par la demi-largeur si la tolérance est donnée sur x.',
   questions:[
    [1,'Une longueur de référence vaut 50 mm et le calcul donne 49,5 mm. Quelle est l’erreur relative ?',['50 %','1 %','0,5 %'],1,'L’écart vaut 0,5 mm. On divise par 50 mm, ce qui donne 0,01.'],
    [2,'Pour f(x)=x²−2 sur [1;2], la valeur en 1,5 est positive. Quel intervalle garde des signes contraires ?',['[1;1,25]','[1,5;2]','[1;1,5]'],2,'f(1) est négative et f(1,5) est positive.'],
    [3,'Après trois divisions d’un intervalle de largeur initiale 2, quelle erreur maximale garantit le milieu ?',['1/16','1/8','1/4'],1,'La largeur vaut 2/8=1/4, et l’erreur maximale vaut sa moitié.'],
    [3,'Avec une largeur initiale de 3 et une tolérance de 0,01 sur x, quel nombre minimal de divisions suffit pour garantir cette erreur si on rend le milieu ?',['8','7','6'],0,'À sept divisions, 3/256 dépasse 0,01. À huit, 3/512 est inférieur à 0,01.']
   ]
  },
  'math-a1-34':{
   sections:[
    `Dans un modèle fictif, 1 000 € sont rémunérés à 5 % par période et le montant ajouté est toujours calculé sur les 1 000 € initiaux. Chaque période ajoute 50 €. On obtient 1 050 €, puis 1 100 €. Si le capital initial est C₀ et le taux par période r, on ajoute n fois rC₀, ce qui donne Cₙ=C₀(1+nr). Dans ce cadre, la suite gagne le même montant à chaque étape. Il faut donner la même unité de temps à r et à n.`,
    `Suppose maintenant que chaque période applique les 5 % au montant courant. La première ajoute 50 €, la seconde 0,05×1 050=52,50 €. Le total est 1 102,50 €. À chaque période, le montant précédent est multiplié par 1+r. En répétant n fois, on obtient Cₙ=C₀(1+r)ⁿ. Les 2,50 € d’écart après deux périodes viennent des 5 % appliqués aux 50 € de la première période. Quand les taux changent, applique successivement leurs facteurs. Une hausse de 25 %, suivie d’une baisse de 20 % du nouveau montant, donne 1,25×0,80=1.`,
    `Pour annuler une baisse de 40 % sur 100 unités, repars des 60 unités restantes. Les 40 unités manquantes représentent 40/60, soit 66⅔ %. Vérifie la hausse de retour par 0,60×5/3=1. Ajouter 40 % aux 60 unités donnerait 84. Une baisse de 100 % conduit à zéro, et tout facteur multiplicatif appliqué à zéro donne encore zéro.

Ces comparaisons supposent l’absence de frais et de mouvements, avec un taux donné pour chaque période. Pour changer le modèle, précise d’abord quand un flux intervient et quelle base il modifie. Une hausse affichée et le gain de pouvoir d’achat répondent à deux questions différentes si les prix changent.`
   ],
   summary:'Repère la base de chaque pourcentage. Additionne un montant fixe dans le modèle simple et multiplie le montant courant dans le modèle composé. Pour inverser une variation, utilise la nouvelle base.',
   questions:[
    [1,'Un capital fictif de 1 000 € porte un intérêt simple de 5 % par période. Quel montant donne la troisième période révolue ?',['1 050 €','1 150 €','1 157,63 €'],1,'Trois périodes ajoutent chacune 50 € au capital initial.'],
    [2,'Pour 1 000 € à 5 % composés par période, quel intérêt la deuxième période ajoute-t-elle ?',['52,50 €','102,50 €','50 €'],0,'Elle applique 5 % au montant de 1 050 € atteint après la première période.'],
    [2,'Quel facteur global donnent une hausse de 25 % puis une baisse de 20 % ?',['0,95','1,05','1'],2,'Les facteurs 1,25 et 0,80 se multiplient. Leur produit vaut 1.'],
    [3,'Après une baisse de 40 %, quelle hausse rétablit le niveau initial ?',['66⅔ %','60 %','40 %'],0,'Sur une base initiale de 100, il faut regagner 40 à partir de 60.']
   ]
  },
  'math-a1-35':{
   sections:[
    `Imagine un indicateur fictif relevé à la fin de chaque semaine, par exemple la masse en grammes d’une solution dans une expérience. On note Nₙ la valeur modélisée à la semaine n et on précise l’état initial N₀, l’unité et les conditions du protocole. Une mesure répond à un instant et à un instrument. Le modèle fixe une règle entre deux instants. Avant de projeter, demande quelles autres variables peuvent changer, comme le volume du récipient ou l’apport de matière, et dans quel intervalle de durée la règle paraît plausible.`,
    `À partir de 100 unités, compare une augmentation de 10 unités par semaine à une augmentation de 10 % par semaine. Les deux règles donnent 110 la première semaine. À la deuxième, la première ajoute encore 10 et donne 120. La seconde ajoute 10 % de 110, soit 11, et donne 121. À la troisième, elles prévoient 130 et 133,1. L’écart apparaît parce que le modèle multiplicatif modifie la base à chaque pas. Pour une grandeur qui compte des individus, un nombre décimal prédit représente une valeur du modèle. Toute règle d’arrondi doit être annoncée si le problème demande un nombre entier.`,
    `Teste les modèles sur un relevé qui n’a pas servi à les régler. Pour une valeur mesurée de 71 unités avec une erreur bornée à ±2, la valeur compatible avec la mesure se trouve dans [69;73]. Les prédictions 70 et 72 y sont toutes deux. Si un relevé indépendant indique 71,8 avec une erreur bornée à ±0,3, l’intervalle [71,5;72,1] contient 72 seulement. Cela écarte 70 pour ce relevé si les prédictions sont considérées comme exactes dans leur modèle.

Le résidu est la valeur observée moins la prédiction, dans la même unité. Des résidus successifs qui changent avec les semaines peuvent signaler une hypothèse à revoir ou un changement du protocole. Une valeur compatible aujourd’hui ouvre un contrôle à d’autres instants. Si le modèle produit lui aussi une incertitude, il faut la prendre en compte avant de comparer les valeurs.`
   ],
   summary:'Précise grandeur, unité, horizon et hypothèses. Calcule les deux premières étapes pour distinguer les règles. Utilise ensuite des données indépendantes et leur précision pour juger les prédictions.',
   questions:[
    [1,'On relève une grandeur chaque semaine. Que désigne N₂ si N₀ est la valeur initiale ?',['La valeur modélisée deux semaines après le départ.','La variation entre la première et la deuxième semaine.','La somme des deux premières valeurs.'],0,'L’indice désigne la semaine du relevé. Une variation se calcule par différence entre valeurs.'],
    [2,'Depuis 100, une grandeur croît de 10 % par semaine. Quelle valeur prédit-on après deux semaines ?',['110','121','120'],1,'La première étape donne 110. La deuxième ajoute 11, soit 10 % de 110.'],
    [3,'Un relevé vaut 71,8 avec une erreur bornée à ±0,3. Parmi 70 et 72, quelle prédiction est compatible avec ce relevé ?',['Les deux','70 seulement','72 seulement'],2,'L’intervalle [71,5;72,1] contient 72 et exclut 70.'],
    [3,'Pour une valeur observée de 122 et une prédiction de 120, quel est le résidu ?',['−2','+2','0'],1,'Par définition, c’est 122−120 dans l’unité des mesures.']
   ]
  },
  'math-a1-36':{
   sections:[
    `Un jardin rectangulaire a 24 m de périmètre. On cherche la plus grande aire parmi les rectangles de côtés strictement positifs. Pour un côté x, l’autre vaut 12−x, donc 0<x<12. La grandeur à maximiser est A(x)=x(12−x) en m². Un tableau donne par exemple A(4)=32 et A(6)=36. Il aide à conjecturer, puis on démontre pour le domaine entier. La démarche commence donc par fixer l’objectif, les variables, les contraintes et leur unité.`,
    `Pour un périmètre 2s, l’aire s’écrit A(x)=sx−x². En développant (x−s/2)², on obtient x²−sx+s²/4, donc A(x)=s²/4−(x−s/2)². La quantité retranchée est positive ou nulle et s’annule en x=s/2. Les deux côtés y valent s/2. Pour s=12 m, cela donne 36 m². On peut aussi dériver : A′(x)=s−2x est positive avant s/2 et négative après. Ces deux preuves montrent que 36 m² est le maximum sur tout le domaine continu.`,
    `Si un côté doit mesurer au plus 4 m, le meilleur x admissible est 4, car A croît sur ]0;4]. Le rectangle mesure alors 4 m par 8 m. Pour une autre maquette, partage 11 places entières entre deux groupes, en maximisant le produit des effectifs. L’expression x(11−x)=30,25−(x−5,5)² indique pourquoi le meilleur entier doit être proche de 5,5. Les valeurs 5 et 6 donnent 30. Si le groupe A doit avoir un effectif pair, A=6, B=5 devient alors l’unique optimum. La preuve se transporte si l’on actualise le domaine admissible. Dans le dossier final, expose les hypothèses, les étapes qui couvrent ce domaine et une limite ou une question à prolonger.`
   ],
   summary:'Pars de la question et des valeurs admissibles. Utilise les calculs pour conjecturer et une preuve pour couvrir le domaine. Reprends les contraintes avant de transposer la solution.',
   questions:[
    [1,'Pour un rectangle de périmètre 24 m et de côtés positifs, quel domaine convient à un côté x ?',['0<x<24','x=12 seulement','0<x<12'],2,'L’autre côté vaut 12−x. Les deux longueurs doivent rester positives.'],
    [2,'Quelle est l’aire maximale d’un rectangle de périmètre 24 m sans autre contrainte ?',['36 m²','24 m²','32 m²'],0,'Le carré complété montre que le maximum survient pour x=6 et l’autre côté vaut aussi 6.'],
    [3,'Avec le même périmètre, un côté doit mesurer au plus 4 m. Quelle aire maximale obtient-on ?',['32 m²','36 m²','16 m²'],0,'L’aire croît jusqu’à 6 m. La plus grande valeur autorisée est atteinte en x=4, avec l’autre côté égal à 8.'],
    [3,'On partage 11 places entières entre A et B. Si A doit être pair, quel partage maximise le produit ?',['A=5 et B=6','A=4 et B=7','A=6 et B=5'],2,'L’effectif pair le plus proche du sommet continu 5,5 est 6.']
   ]
  }
 };
 for(const [id,chapter] of Object.entries(chapters)){
  const lesson=mathAnnualCycleLessons[5].find(item=>item.id===id);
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
