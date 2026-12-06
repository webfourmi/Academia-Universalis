registerA1CharterInstaller(()=>{
 const worked=id=>mathematiquesAppliqueesA1WorkedCases[id][1];
 installEditorialChapters(allStudyCourses().find(course=>course.key==='mathematiques-appliquees').lessons,{
  'equations-calibrage':{
   quizContext:'Dans y = ax + b, x désigne une distance de référence et y l’indication. Le gain est la pente a.',
   sections:{
    'Écriture matricielle et déterminant':`Quand un capteur affiche 108 mm pour une référence de 100 mm, un écart de 8 mm apparaît à ce point. Pour distinguer un décalage d’un changement d’échelle, suppose y = ax+b, où x est la référence et y l’indication. Les deux mesures sont en millimètres, donc a est sans dimension et b s’exprime en mm. Chaque couple impose une équation aux deux inconnues a et b.

Avec deux couples, range les coefficients de a et de b dans les lignes (x₁, 1) et (x₂, 1) de la matrice. Son déterminant vaut x₁−x₂. Quand les deux références diffèrent, le système possède une solution unique. Quand elles sont très proches, l’écart des indications est divisé par un petit nombre. Une variation sur une indication peut alors déplacer sensiblement la pente calculée. L’unicité algébrique et la robustesse de l’estimation répondent à deux questions différentes. [1]`,
    'Au-delà de deux points':`Plusieurs observations bruitées peuvent ne pas tenir exactement sur une seule droite. Pour évaluer une droite candidate, calcule au point i le résidu rᵢ = yᵢ−(axᵢ+b). Les moindres carrés minimisent la somme S(a,b)=Σrᵢ². En dérivant S par rapport à b puis à a, on obtient les deux conditions Σrᵢ=0 et Σxᵢrᵢ=0. La première donne b=ȳ−a x̄. En la remplaçant dans la seconde, on trouve a=Σ(xᵢ−x̄)(yᵢ−ȳ)/Σ(xᵢ−x̄)².

Quand les références ne sont pas toutes identiques, le dénominateur est positif. Si on déplace la droite ajustée, les termes linéaires dans la différence des sommes de carrés s’annulent par les deux conditions. Il reste la somme des carrés des variations de prédiction. Elle est positive pour toute modification non nulle de a et b avec au moins deux références distinctes. Cette méthode traite ici les références comme données et n’efface pas à elle seule une erreur de référence ou un biais systématique.`,
    'Progression des modèles':`Un modèle affine relie aussi d’autres grandeurs, par exemple un temps t et une position f(t)=at+b. Dans ce cas, a et b prennent les unités de la situation. Reviens ensuite au capteur et demande à quoi correspondent les écarts. Si les résidus changent systématiquement avec la distance, le domaine de validité ou la forme de la relation mérite un nouveau contrôle. Comparer les indications à des points réservés apporte une preuve différente de l’ajustement lui-même.`,
    'Élimination et unicité':`Écris y₁ = ax₁ + b et y₂ = ax₂ + b. Soustraire la première équation de la seconde élimine le décalage et donne y₂−y₁ = a(x₂−x₁). Si x₂ diffère de x₁, divise par leur écart, puis calcule b = y₁−ax₁. Avec la même référence et deux indications contradictoires, une droite exacte est impossible. Avec deux copies identiques du même couple, on n’obtient qu’une équation et de nombreuses droites peuvent passer par ce point. [1]`,
    'Exemple avec vérification':`Pour x₁=100 mm et x₂=300 mm, on lit y₁=108 mm et y₂=312 mm. L’écart 204 mm divisé par 200 mm donne a=1,02. En remplaçant x par 100 mm, le premier point donne b=108−1,02×100=6 mm. Si une indication ultérieure valide vaut 210 mm, retire 6 mm et divise par 1,02. La référence estimée vaut 200 mm.

Pour un contrôle à 250 mm, la droite prédit une indication de 261 mm. Compare cette prévision à la lecture effectivement obtenue à ce point et indique le sens de la soustraction. Une seule lecture de contrôle ne définit ni la dispersion ni tout le domaine de validité.

${worked('equations-calibrage')}`,
    'Choisir le domaine et les contraintes':`Si les indications doivent rester au plus à 260 mm, résous ax+b≤260. Pour a>0, la division conserve le sens et donne x≤(260−b)/a. Pour a<0, elle inverse le sens. Avec a=0, toute référence donne la même indication b et la contrainte dépend seulement de b. Dans les trois cas, garde en plus la plage sur laquelle tu peux interpréter la droite ajustée.`,
    'Transfert au robot':`Le calcul direct applique d’abord le gain à la référence puis ajoute le décalage. Le calcul inverse annule les opérations dans l’ordre inverse, à condition que a soit non nul. Si l’indication sort de la plage prévue, rattache-la à son statut dans la trace. Une valeur tronquée sans mention de l’écart rendrait le contrôle de l’interface plus difficile.`
   },
   questions:[
    ['Les références 100 et 300 mm donnent 108 et 312 mm. Quel décalage b obtient-on dans y=1,02x+b ?', ['6 mm','1,02 mm','−6 mm'],0,'À x=100 mm, on retire 1,02×100 de l’indication 108 mm.','Exemple avec vérification'],
    ['Deux relevés reproduisent exactement le même couple (x,y). Que permettent-ils d’identifier exactement ?', ['Une pente et un décalage uniques.','Une seule équation pour les deux inconnues.','Deux références distinctes.'],1,'Les équations identiques ne donnent pas une seconde contrainte indépendante.','Élimination et unicité'],
    ['Quelle quantité minimise la méthode des moindres carrés étudiée ?', ['La somme des références.','Le plus grand résidu signé.','La somme des carrés des écarts entre indications et prédictions.'],2,'Chaque résidu est élevé au carré, puis on minimise le total sur les paramètres de la droite.','Au-delà de deux points'],
    ['Pour a<0, que donne ax+b≤260 en isolant x ?', ['x≥(260−b)/a','x≤(260−b)/a','x=(260−b)/a dans tous les cas'],0,'On soustrait b puis on divise par un nombre négatif, ce qui inverse le sens de l’inégalité.','Choisir le domaine et les contraintes']
   ]
  },
  'derivees-optimisation':{
   sections:{
    'Définition et démonstration':`Le quotient (f(t+h)−f(t))/h compare deux valeurs à distance h non nulle. Il donne une variation moyenne par unité de t. La dérivée est la limite de ce quotient quand h tend vers zéro, si elle existe. Pour f(t)=t², développe (t+h)²=t²+2th+h². Après soustraction et division par h, il reste 2t+h, qui tend vers 2t. Les deux signes de h conduisent ici à la même valeur. [1]`,
    'Condition nécessaire et suffisante':`À un maximum intérieur, les valeurs proches sont au plus égales à celle du maximum. Le numérateur du quotient est donc négatif ou nul des deux côtés. Avec h positif le quotient est négatif ou nul, et avec h négatif il est positif ou nul. Si les deux côtés ont une limite commune, cette limite vaut zéro. Une dérivée nulle signale un candidat, comme t=0 pour t³, dont les valeurs continuent à croître de part et d’autre. Un changement de signe de la dérivée de positif à négatif suffit en revanche pour établir un maximum local. Pour un maximum global sur un intervalle fermé et borné, la continuité assure l’existence et on compare aussi les bornes.`,
    'Dériver une variation':`Pour une position x en mètres selon t en secondes, la vitesse x′ est en m/s. La dérivée de cette vitesse donne x″ en m/s². La division par l’unité de t revient à chaque dérivation temporelle. Si la courbe possède un angle, les pentes latérales peuvent différer et ne pas définir de dérivée commune. [1]`,
    'Polynômes et composition':`Pour p(t)=a+bt+ct², la constante disparaît, bt donne b et ct² donne 2ct. Ainsi p′(t)=b+2ct. Si p mesure une position, b est en m/s et c en m/s², de sorte que les deux termes de p′ ont la même unité. La composition y=f(kt) ajoute un facteur k à la dérivée, y′(t)=k f′(kt). Ce facteur traduit le changement d’échelle de l’entrée de f.`,
    'Extremum sur un intervalle':`Soit q(t)=0,40t−0,10t² en mètres, avec t compris entre 0 et 3 s. La dérivée vaut 0,40−0,20t, soit zéro à t=2. Elle est positive avant 2 et négative après. Compare néanmoins q(0)=0 m, q(2)=0,40 m et q(3)=0,30 m. Le maximum vaut 0,40 m. Si le domaine observable commence à 2,5 s, le maximum sur cette nouvelle fenêtre est au bord, car la courbe y décroît.

${worked('derivees-optimisation')}`,
    'Données discrètes':`Sur des échantillons, le quotient centré (x(t+h)−x(t−h))/(2h) estime une vitesse. Si chaque position a une erreur absolue au plus ε, l’erreur due à ces deux positions peut atteindre 2ε au numérateur. Après division, cette contribution est bornée par ε/h. Rapprocher les deux instants peut réduire une erreur de discrétisation et augmenter l’effet d’une même perturbation sur les positions. Compare des pas et précise le calcul effectué.`
   },
   questions:[
    ['Pour f(t)=t², que devient le quotient (f(t+h)−f(t))/h après simplification, si h est non nul ?', ['2t','2t+h','t+h'],1,'Le développement du carré laisse 2th+h² au numérateur, puis on divise par h.','Définition et démonstration'],
    ['La dérivée de t³ vaut zéro à t=0. Que faut-il en conclure ?', ['Ce point est un maximum strict.','Ce point est un minimum strict.','La dérivée nulle suffit à retenir un candidat, puis il faut examiner la variation.'],2,'La fonction t³ est croissante de part et d’autre de zéro, malgré la dérivée nulle en ce point.','Condition nécessaire et suffisante'],
    ['Entre 0 et 3 s, q(t)=0,40t−0,10t². Quelle valeur maximale obtient-on en comparant les candidats et les bornes ?', ['0,40 m','0,30 m','0 m'],0,'q(2)=0,40 m dépasse q(0) et q(3).','Extremum sur un intervalle'],
    ['Chaque position comporte une erreur absolue au plus ε. Quelle borne donne-t-on à sa contribution au quotient centré, pour h positif ?', ['2εh','ε/h','ε²'],1,'Les deux erreurs s’additionnent au plus à 2ε, puis sont divisées par 2h.','Données discrètes']
   ]
  },
  'suites-erreur':{
   sections:{
    'Distinguer suite et courbe':`Un algorithme fournit une valeur xₙ à chaque rang entier n. On peut les dessiner à des abscisses entières, mais une courbe qui les relie ajoute des valeurs intermédiaires qui ne font pas partie de la suite. Pour une relation xₙ₊₁=g(xₙ), si la suite converge vers L et si g est continue en L, alors en passant à la limite des deux côtés on obtient L=g(L). Un nombre qui satisfait cette équation s’appelle un point fixe. Pour savoir si l’algorithme atteint ce voisinage, il reste à étudier les itérations. [1]`,
    'Calculer une erreur':`Partons de x₀=10 et xₙ₊₁=(xₙ+4)/2. Le point fixe vérifie L=(L+4)/2, d’où L=4. Pose eₙ=xₙ−4. Soustraire 4 des deux côtés de la relation donne eₙ₊₁=(xₙ−4)/2=eₙ/2. Avec e₀=6, la répétition donne eₙ=6×2⁻ⁿ. Cette suite géométrique tend vers zéro, ce qui démontre que xₙ tend vers 4. [1]`,
    'Décider avant de calculer':`Avec une tolérance |eₙ|≤0,1, il faut 6/2ⁿ≤0,1, donc 2ⁿ≥60. Au rang 5, l’erreur vaut 0,1875 et dépasse la limite. Au rang 6, elle vaut 0,09375. Elle décroît, donc 6 est le premier rang admissible. Le symbole ≤ signifie que l’égalité exacte serait admise. Une tolérance écrite avec < donnerait une autre décision sur la frontière.

${worked('suites-erreur')}`,
    'Identifier ce qui peut échouer':`La règle yₙ₊₁=4+2(yₙ−4) a le même point fixe 4. Cette fois l’écart à 4 double à chaque rang. Si y₀ diffère de 4, aucun petit plateau d’affichage ne suffit à montrer que l’erreur diminue. Pour une règle de la forme eₙ₊₁=k eₙ, le module |k| renseigne la contraction ou l’amplification. Un signe négatif fait alterner l’écart sans décider de son amplitude. En calcul numérique, un affichage identique peut aussi cacher une petite variation sous le pas d’arrondi.`
   },
   questions:[
    ['Si x₀=10 et xₙ₊₁=(xₙ+4)/2, quelle relation vérifie eₙ=xₙ−4 ?', ['eₙ₊₁=eₙ/2','eₙ₊₁=eₙ+4','eₙ₊₁=2eₙ'],0,'Soustraire 4 ramène la mise à jour à la moitié de l’écart précédent.','Calculer une erreur'],
    ['Avec |eₙ|=6/2ⁿ et un seuil de 0,1, quel est le premier rang admissible ?', ['5','6','7'],1,'2⁵=32 est inférieur à 60 et 2⁶=64 dépasse 60.','Décider avant de calculer'],
    ['Si eₙ₊₁=−0,5eₙ et e₀>0, comment évolue l’écart ?', ['Il reste toujours positif et double.','Son signe reste constant.','Son signe alterne et son module est divisé par deux.'],2,'Le signe du facteur inverse l’écart et son module vaut 0,5.','Identifier ce qui peut échouer'],
    ['Avec yₙ₊₁=4+2(yₙ−4) et y₀≠4, que devient la distance à 4 ?', ['Elle double à chaque rang.','Elle est divisée par deux.','Elle s’annule au premier rang.'],0,'La différence yₙ₊₁−4 vaut 2(yₙ−4), donc son module double.','Identifier ce qui peut échouer']
   ]
  }
 });
});
