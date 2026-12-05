/* Génie mécanique A1 : comparaisons virtuelles d’appuis, engrenages et présentoirs pédagogiques. */
registerA1Inquiry({'genie-mecanique':{
 'transmissions':[
  'Un petit démonstrateur sur papier comporte deux roues dentées. La grande roue rend-elle la rotation plus puissante ou simplement différente ?',
  'Prédis la vitesse relative, le sens et l’évolution du couple. Sépare ce qui dépend de la géométrie de ce qui dépend des pertes.',
  'Modèle fictif sans matériel : deux roues dentées externes de même module, 18 dents en entrée et 54 en sortie, arbre d’entrée à 600 tr/min et 0,030 N·m, rendement global supposé 0,80 en régime établi.',
  'La réduction est 54/18 = 3. La sortie tourne à 200 tr/min, sens opposé, et son couple vaut environ 0,80×3×0,030 = 0,072 N·m. Après conversion en rad/s, les puissances valent environ 1,885 W à l’entrée et 1,508 W à la sortie : la réduction échange vitesse et couple mais ne multiplie pas la puissance. Les pertes réelles dépendent du régime ; le jeu à l’inversion n’est pas calculé.',
  'Un présentoir pédagogique ajoute une roue intermédiaire entre deux roues de papier, sans changer les deux roues extrêmes. Que pourrait changer l’intermédiaire dans le mouvement observé ?',
  'Dans un engrenage simple sans axes composés, les rapports se multiplient et le nombre de dents intermédiaire se simplifie. Deux contacts externes rétablissent le sens initial ; les pertes et le jeu peuvent augmenter. Ne pas traiter une roue intermédiaire sur son propre axe comme deux étages avec un axe portant deux tailles différentes.',
  'Pourquoi le rapport géométrique ne permet-il pas, à lui seul, de calculer le rendement ?',
  'Le rapport impose la relation des vitesses du modèle ; le rendement dépend de l’énergie effectivement dissipée au régime considéré, pas du nombre de dents seul.',
  "Deux engrenages extérieurs de même module, une seule paire : roue motrice 18 dents, roue menée 54 dents. Entrée à 600 tr/min et 0,030 N·m ; rendement global de 80 % supposé à ce point, vitesse constante. On ignore jeu et inertie, les sens se comparent avec le même point de vue. Comparez vitesse, couple et puissance mécanique sur les deux arbres."
 ],
 'axes-roulements':[
  'Un axe idéal qui porte un petit présentoir peut-il faire réagir l’un de ses appuis dans le sens opposé aux efforts habituels ?',
  'Dessine les efforts supposés vers le haut et prédis lequel risque de changer de signe si la charge est déplacée au-delà du dernier appui.',
  'Modèle fictif sans matériel : appui A à 0,00 m, appui B à 0,12 m, poids de l’axe négligé. Une charge verticale de 8 N se place d’abord à x=0,06 m, puis à x=0,15 m. A et B sont supposés pouvoir reprendre les signes calculés pour tester la cohérence du modèle.',
  'Au centre, les réactions valent 4 N chacune. Hors de l’intervalle, le bilan autour de A donne R_B×0,12 = 8×0,15, donc R_B=10 N puis R_A=−2 N. La somme algébrique reste 8 N ; l’appui A doit alors agir vers le bas pour cet équilibre. Un contact qui pousse seulement vers le haut ne pourrait pas réaliser le bilan et pourrait se décoller. Ce seul calcul ne dimensionne ni un roulement, ni un assemblage réel.',
  'Une petite maquette de règle posée sur deux cales bascule quand un poids quitte l’intervalle. Quel changement de modèle faut-il faire avant de calculer à nouveau ?',
  'D’abord identifier si l’une des cales perd le contact ; ensuite ne plus lui attribuer une réaction dans le mauvais sens. L’état d’équilibre à deux appuis n’est alors plus valable. On peut rechercher une configuration sans décollement à partir du poids propre et des positions, plutôt que forcer une réaction inaccessible.',
  'Une réaction d’appui négative est-elle toujours une erreur arithmétique ?',
  'Non. Elle dit que l’effort exigé est opposé au sens choisi. Vérifier si l’appui réel peut reprendre ce signe ; dans le cas contraire les hypothèses du schéma changent.',
  "Axe horizontal en équilibre, poids propre négligé ; appuis A à x = 0 m et B à x = 0,12 m. Une force de 8 N vers le bas est appliquée d’abord à x = 0,06 m, puis à x = 0,15 m. Réactions comptées positivement vers le haut et appuis supposés capables de reprendre un signe négatif dans ce modèle. Comparez les deux réactions et indiquez la limite d’un appui pouvant seulement pousser."
 ],
 'moteurs-et-point-de-service':[
  'Deux entraînements virtuels affichent le même couple maximal. Ce label suffit-il pour que le plateau d’exposition tourne au même rythme sous charge ?',
  'Nomme deux grandeurs à vérifier ensemble et les conditions dont une courbe d’entraînement peut dépendre.',
  'Données fictives, aucune machine : le plateau doit fournir 0,20 N·m à 12 rad/s. À cette vitesse et en régime continu, la courbe virtuelle donne 0,18 N·m pour A et 0,23 N·m pour B. Les deux fiches annoncent 0,60 N·m à l’arrêt.',
  'Le besoin mécanique vaut 0,20×12 = 2,40 W. À la vitesse requise, A ne fournit que 2,16 W et B peut atteindre 2,76 W dans ces conditions fictives. Leur couple à l’arrêt, où la puissance mécanique est nulle, ne départage pas le point demandé. Les courbes ne prouvent ni le comportement au démarrage, ni la marge thermique d’un montage complet ; charge, rendement et durée peuvent modifier l’évaluation.',
  'Un instrument d’exposition doit parfois tourner plus lentement avec un frottement supérieur. Peut-on classer deux dispositifs en comparant leur seule puissance maximale ?',
  'Non. Rechercher la paire couple–vitesse nécessaire à chaque condition, puis la marge à ce point dans la courbe au régime applicable. Deux produits de même puissance maximale peuvent atteindre leur maximum à des vitesses différentes. Les temps de fonctionnement et la dissipation doivent être considérés à part.',
  'Pourquoi un couple élevé à vitesse nulle ne garantit-il aucune puissance mécanique utile à cette vitesse ?',
  'La puissance rotative est le produit du couple et de la vitesse angulaire. Le produit est nul à l’arrêt, même si le couple peut être important.',
  "Plateau virtuel : exigence simultanée de 12 rad/s et 0,20 N·m à l’arbre de sortie, en régime continu. À 12 rad/s les courbes indiquent 0,18 N·m pour A et 0,23 N·m pour B ; à l’arrêt les deux annoncent 0,60 N·m. Les valeurs sont comparables sur le même arbre. Vérifiez le point demandé, pas seulement la donnée à l’arrêt."
 ],
 'statique-flexion':[
  'Une étagère pédagogique est appuyée de part et d’autre. Si on rapproche le même objet d’un appui, que changent les efforts que reprend chacun ?',
  'Dessine les actions sur l’étagère et prédis l’effet du déplacement sur chaque appui. Quel contrôle utiliserais-tu pour vérifier tes résultats ?',
  'Modèle fictif sans matériel : étagère horizontale de portée 0,40 m, poids propre négligé, charge 20 N à 0,10 m de A puis à 0,30 m de A. Les deux positions sont entre les appuis.',
  'Le moment autour de A donne R_B = 20x/0,40. Dans la première position, R_B=5 N et R_A=15 N ; dans la seconde on inverse 5 et 15 N. Les réactions totalisent 20 N dans les deux cas, mais cette seule somme ne suffit pas à les répartir : la conservation des moments ferme le bilan. Déterminer ces actions ne donne pas la flèche de l’étagère, qui demande notamment sa rigidité géométrique et celle du matériau.',
  'Deux lattes d’essai ont la même matière et la même section rectangulaire ; une est tournée pour que sa plus grande dimension devienne verticale. Comment départager une différence de rigidité d’une différence de réaction d’appui ?',
  'Maintenir les mêmes appuis et charge centrée. Les réactions théoriques restent identiques par symétrie, tandis que le moment quadratique de la section dépend du sens de flexion ; la latte placée haute peut fléchir moins. Comparer les flèches dans un modèle élastique, sans en déduire à lui seul la résistance ultime.',
  'Changer la section d’une poutre simplement appuyée modifie-t-il nécessairement les réactions si charges et positions sont inchangées ?',
  'Non dans le modèle statiquement déterminé, poids propre inchangé ou négligé : les réactions viennent de l’équilibre. La géométrie peut en revanche changer rigidité et flèche.',
  "Étagère horizontale à deux appuis A et B, espacés de 0,40 m, poids propre négligé. Objet modélisé par une force verticale de 20 N vers le bas. Il est placé à 0,10 m de A puis déplacé à 0,30 m de A, toujours entre les appuis. Réactions verticales comptées positivement vers le haut ; vérifiez somme des forces et moment autour de A."
 ]
}});

const a1MechanicalCharterRows={
 transmissions:[3,[3,4],[3,4,5],'Un couple autour d’un axe multiplie une force tangentielle par un bras de levier. Avant de calculer la puissance, convertir n tr/min en ω = 2πn/60 rad/s.','Une paire extérieure inverse le sens et impose le rapport des vitesses. La puissance en sortie ne dépasse pas celle d’entrée pour une transmission passive ; le couple utile dépend du rendement.','Écrire rapport, sens et unités avant de multiplier','Comparer vitesse, couple et puissance, puis discuter une limite'],
 'axes-roulements':[4,[0,3,4],[2,3,5],'Isoler l’axe, dessiner les actions et fixer un sens positif, puis écrire les bras de levier en mètres. Un moment de force s’exprime en N·m.','L’appui peut devoir reprendre une action dans le sens opposé au signe supposé au départ. En cas de perte de contact, revoir le schéma plutôt que conserver une réaction impossible.','Séparer action axiale, action radiale et maintien','Vérifier forces, moments et compatibilité avec les appuis'],
 'moteurs-et-point-de-service':[4,[2,3,4],[1,4,5],'La rotation d’une roue de rayon r est liée à sa vitesse périphérique par v = rω si elle roule sans glisser. Pour comparer deux régimes, utiliser ensemble le couple en N·m et ω en rad/s.','Un besoin mécanique est un couple et une vitesse atteignables ensemble. Une caractéristique à vitesse nulle ne garantit ni la puissance utile ni la tenue durable dans une autre condition.','Définir un point complet, pas seulement un couple maximum','Comparer la puissance, les conditions et le domaine de validité'],
 'statique-flexion':[1,[0,1,2],[0,2,3],'Pour un ensemble immobile, choisir une convention et équilibrer les forces verticales ainsi que les moments autour d’un point. Une rotation empêchée peut faire apparaître un moment d’appui.','Les réactions d’une poutre simplement appuyée découlent du bilan statique. La flèche et les contraintes dépendent d’autres propriétés du matériau et de la section : ne pas confondre équilibre et justification d’une tenue.','Isoler le système et écrire les deux bilans','Distinguer réaction, déformée et données nécessaires']
};

function installA1MechanicalCharter(){
 const course=campusCatalog().find(c=>c.key==='genie-mecanique');
 for(const lesson of course.lessons){
  const row=a1MechanicalCharterRows[lesson.id];if(!row)continue;
  const [quiz,exercise,seminar,prerequisite,summary,definition,application]=row;
  const previous=lesson.assessmentGuide||{},inquiry=a1InquiryFor('genie-mecanique',lesson.id);
  lesson.prerequisite=prerequisite;
  lesson.plan=lesson.sections.map(([heading],i)=>[i,heading]);
  lesson.overview=lesson.overview||'<p>Utilise l’enquête virtuelle pour fixer un repère et les conditions du modèle, puis vérifier si le calcul répond à la bonne question.</p>';
  lesson.learningSummary=summary;
  lesson.assessmentGuide={...previous,quiz,exercise,seminar,rubric:[definition+' · 6 points',application+' · 8 points','Nommer hypothèses et limites du modèle · 6 points'],answer:(previous.answer||inquiry[5])+' À reprendre : '+lesson.sections[seminar.at(-1)][0]+'.'};
  lesson.quiz=[...lesson.quiz.slice(0,3),lesson.quiz[3]+' À reprendre : '+lesson.sections[quiz][0]+'.'];
  lesson.correction+=' Vérification : distinguer une égalité du modèle et une mesure. À reprendre : '+lesson.sections[exercise[0]][0]+'.';
 }
 const transmission=course.lessons.find(l=>l.id==='transmissions');
 transmission.activity='Sur un présentoir virtuel, un pignon de 12 dents entraîne une roue de 48 dents dans un modèle régulier. L’entrée tourne à 800 tr/min avec 0,040 N·m ; le rendement supposé vaut 0,80. Compare vitesses, couples et puissances sans réaliser de montage.';
 transmission.correction='Rapport 48/12 = 4 : la sortie tourne à 200 tr/min en sens opposé et transmet 0,80×4×0,040 = 0,128 N·m. Avec ω = 2πn/60, la puissance d’entrée vaut environ 0,040×83,78 = 3,35 W et celle de sortie 0,128×20,94 = 2,68 W. Le rapport 2,68/3,35 ≈ 0,80 vérifie le modèle. Additionner les couples ou multiplier la puissance par quatre confond des grandeurs différentes. Le résultat ne mesure ni pertes réelles ni jeu. À reprendre : Rapports ; Couple et rendement.';
 transmission.seminar='Pour deux présentoirs virtuels, compare une réduction de 2 et une de 4 à vitesse et couple d’entrée fixés. Attends-toi à quoi si leurs rendements diffèrent aussi ?';
 transmission.assessmentGuide.answer='À rendement égal, la réduction 4 tourne deux fois plus lentement que la réduction 2 et restitue deux fois plus de couple ; leurs puissances utiles sont égales. Si les rendements diffèrent, le rapport des couples vaut 2×η₄/η₂ ; la géométrie seule ne donne plus le rapport des couples utiles. Le modèle est établi en régime fixe, pas pendant un départ. Reprends Rapports et Couple et rendement.';
 const support=course.lessons.find(l=>l.id==='axes-roulements');
 support.seminar='Sur deux schémas de présentoir non construit, un axe repose sur des cales ou est retenu par un guidage. Explique comment tester sur papier une réaction vers le bas sans présumer que les deux appuis la reprennent.';
 support.assessmentGuide.answer='Dessiner actions et sens autorisés. L’équation des moments donne la réaction dont le modèle a besoin. Une cale sous l’axe ne peut pas le tirer : si la réaction trouvée est vers le bas, les deux contacts ne sont plus possibles avec cette hypothèse. Comparer à un modèle de guidage autorisant ce signe sans en déduire une capacité mécanique. Reprends Prendre le bon corps libre et Dimensionnement à compléter.';
 const motor=course.lessons.find(l=>l.id==='moteurs-et-point-de-service');
 motor.seminar='Deux entraînements fictifs pour un plateau d’exposition ont la même puissance maximale annoncée. Explique à partir des modèles couple–vitesse ce que cette seule valeur permet de comparer.';
 motor.assessmentGuide.answer='Placer sur chaque courbe le couple requis à la vitesse voulue. Deux points différents peuvent avoir le même produit τω ; savoir quel point est disponible et pour quelle durée apporte une information que le maximum de puissance ne donne pas. Une courbe fictive ne certifie ni alimentation, ni chauffe, ni fonctionnement final. Reprends Couple, vitesse et puissance utile et Relier au moteur.';
}
registerA1CharterInstaller(installA1MechanicalCharter);
registerA1CharterCases({'genie-mecanique':{
 'statique-flexion':['Document universitaire d’origine · MIT 2.080J · note 5, §5.1, équations 5.3–5.9','MIT OpenCourseWare · Solution Method for Beam Deflections','https://ocw.mit.edu/courses/2-080j-structural-mechanics-fall-2013/3533c046dafcc488f1432e92d05ec210_MIT2_080JF13_Lecture5.pdf','Les notes posent séparément les équations d’équilibre de la poutre et la relation M = EIκ qui lie moment et courbure. Pour une planche idéale à deux appuis, compare deux orientations de la même section sous la même charge : les réactions du modèle viennent du bilan statique, mais changer I modifie la courbure. Repère ce que chaque groupe d’équations explique.','Modèle de petite déformation, ce support n’est ni un essai de charge ni une preuve de tenue réelle. Ressource d’enseignement citée par lien ; pas de schéma ou passage reproduit.'],
 transmissions:['Document universitaire de référence · OpenStax University Physics, §10.8, équation 10.31','OpenStax · Travail et puissance en rotation','https://openstax.org/books/university-physics-volume-1/pages/10-8-work-and-power-for-rotational-motion','La relation P = τω relie couple et vitesse angulaire pour une rotation autour d’un axe fixe. À puissance égale, une vitesse divisée par trois demande un couple trois fois supérieur. Dans le modèle de l’enquête, la puissance diminue aussi avec le rendement : ne pas conclure de la seule réduction à un triplement du couple réel.','Commentaire original d’un passage d’enseignement. Ni courbe constructeur ni mesure : le rendement est une hypothèse. Lien seulement, pas de figure reproduite.']
}});

registerA1CharterInstaller(()=>{
  const course=campusCatalog().find(c=>c.key==='genie-mecanique');
  const changes={
    transmissions:{
      activity:'Dans un présentoir virtuel en régime établi, deux roues dentées extérieures de même module engrènent : pignon de 12 dents à l’entrée, roue de 48 dents à la sortie. À l’entrée, 800 tr/min et 0,040 N·m ; le rendement supposé est 0,80. Calcule vitesse, sens et couple de sortie, puis compare les puissances (ω=2πn/60 avec n en tr/min).',
      td:[
        [0,'Deux roues dentées extérieures de même module engrènent : pignon d’entrée de 15 dents à 900 tr/min, roue de sortie de 45 dents. Calcule la réduction, le régime et le sens relatif de sortie.'],
        [1,'Dans un modèle de réducteur en régime établi, i=5, rendement 0,8 et couple d’entrée 0,03 N·m. Calcule le couple de sortie.'],
        [2,'Deux étages en série, en régime établi : rapports 3 et 5, rendements respectifs 0,9 et 0,8, entrée 1500 tr/min et 0,02 N·m. Calcule rapport et rendement globaux, régime et couple de sortie, puis puissances d’entrée et de sortie (ω=2πn/60).'],
        [3,'Une roue idéale de rayon 40 mm roule sans glisser à 0,2 m/s. Le moteur tourne à 100 rad/s au même point de service. Calcule la vitesse angulaire de la roue et le rapport de réduction i=ω_moteur/ω_roue.']
      ]
    },
    'axes-roulements':{
      activity:'Un axe horizontal immobile, de poids négligé, est porté par deux appuis idéaux A et B, espacés de 50 mm. Une charge ponctuelle verticale de 12 N agit vers le bas à 20 mm de A, entre les appuis. Calcule les deux réactions verticales, comptées positivement vers le haut.',
      td:[
        [0,'Deux appuis idéaux distants de 60 mm portent un axe horizontal immobile de poids négligé. Une charge verticale de 18 N agit au milieu. Calcule les réactions verticales (indice : symétrie).'],
        [1,'Un axe horizontal immobile de poids négligé repose sur deux appuis idéaux A et B distants de 60 mm. Une charge verticale descendante de 18 N agit entre les appuis, à 20 mm de A. Calcule les réactions.'],
        [2,'Modèle statique : appuis idéaux A et B à 0 et 60 mm, poids propre négligé, charge verticale de 18 N vers le bas à 80 mm de A. Calcule les réactions verticales positives vers le haut, puis indique ce que signifie un résultat négatif pour un appui qui ne peut que pousser vers le haut.'],
        [4,'Appuis idéaux A et B à 0 et 0,040 m, axe immobile de poids négligé, charge verticale descendante de 10 N. Déplace la charge de 0,060 à 0,050 m depuis A et calcule les nouvelles réactions verticales.']
      ]
    },
    'moteurs-et-point-de-service':{
      activity:'Deux roues motrices de rayon 0,04 m roulent sans glisser à 0,20 m/s et se partagent également un effort tangentiel total de 3 N. Chaque roue a son moteur, avec rapport i=ω_moteur/ω_roue=20 et rendement 0,75. Calcule couple et vitesse angulaire à chaque roue et à son moteur.',
      td:[
        [0,'Une roue de rayon 50 mm roule sans glisser à 0,25 m/s. Calcule sa vitesse angulaire en rad/s puis en tr/min (1 tour = 2π rad).'],
        [1,'Deux roues motrices de rayon 50 mm roulent sans glisser à 0,25 m/s et se partagent également 4 N de traction. Calcule le couple par roue et la puissance mécanique totale aux roues.'],
        [2,'Deux roues roulent chacune à 5 rad/s et demandent chacune 0,10 N·m. Chaque moteur entraîne une roue avec i=ω_moteur/ω_roue=10 et rendement 0,8. Calcule vitesse et couple de chaque moteur, puis puissances mécaniques par moteur et au total.'],
        [3,'Modèle de chariot fictif montant une pente de 5° : masse 2 kg, accélération vers le haut 0,1 m/s², résistance au roulement de 0,4 N vers le bas et g=9,81 m/s². Deux roues motrices de rayon 0,04 m roulent sans glisser et se partagent également la traction ; néglige leur inertie de rotation. Calcule l’effort total dans la pente puis le couple par roue.']
      ]
    },
    'statique-flexion':{
      activity:'Une tablette horizontale immobile de portée 0,50 m repose sur deux appuis simples ; son poids propre est négligé. Une charge ponctuelle verticale de 12 N est située à 0,35 m de l’appui gauche. Quel appui devrait reprendre davantage ? Vérifie par les réactions, puis calcule le moment fléchissant maximal.',
      td:[[0,'Une poutre horizontale de portée 0,50 m, de poids négligé, repose sur deux appuis simples et porte une charge verticale ponctuelle de 12 N en son milieu. Calcule les réactions et le moment fléchissant au centre.']]
    }
  };
  for(const l of course.lessons){
    const row=changes[l.id];
    if(!row)continue;
    l.activity=row.activity;
    for(const [index,prompt] of row.td||[])l.practice[index][1]=prompt;
  }
});

// Cas résolus distincts des transferts existants.
registerA1WorkedExamples({
  "genie-mecanique": {
    "statique-flexion": [
      "Tourner la latte : le poids ne change pas, la flexion oui",
      "Latte fictive à section rectangulaire 10×20 mm, deux appuis symétriques et charge centrée. On ne change ni matériau, ni portée, ni charge. La première orientation place 10 mm en hauteur ; la seconde, 20 mm.",
      "Les réactions verticales restent symétriques dans les deux cas. En flexion verticale, le moment quadratique de la section vaut bh³/12 : avec b=20 et h=10, environ 1 667 mm⁴ ; avec b=10 et h=20, environ 6 667 mm⁴. Il est donc multiplié par quatre. Pour la même poutre simplement appuyée, dans le modèle de flexion élastique à petites déformations, la flèche centrale est inversement proportionnelle à ce moment et est divisée par quatre. La charge de rupture ne se déduit pas de ce calcul seul.",
      "David Roylance, MIT OpenCourseWare · Beam Displacements",
      "https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/13534abb67b86d2fb8ee11a1f4f2b8c4_MIT3_11F99_bdisp.pdf#page=1"
    ]
  }
});

// Approfondissement : les exemples complètent les passages sans déplacer leurs annotations.
const genieMecaniqueA1WorkedCases={
 "transmissions": [
  "Couple et rendement",
  "Exemple guidé. Dans un présentoir virtuel, une roue d’entrée de 20 dents entraîne une roue de 40 dents. À 300 tr/min en entrée, la sortie tourne à 150 tr/min en sens inverse. Avec 0,040 N·m en entrée et un rendement supposé de 75 %, le couple de sortie vaut 0,75 × 2 × 0,040 = 0,060 N·m. La vitesse d’entrée vaut 10π rad/s, celle de sortie 5π rad/s ; les puissances sont environ 1,26 W et 0,94 W. Le couple augmente, mais la puissance baisse ; ce point ne fixe pas le couple transitoire au démarrage."
 ],
 "axes-roulements": [
  "Prendre le bon corps libre",
  "Exemple guidé. Un présentoir fictif de portée 0,20 m porte une charge verticale de 12 N à 0,25 m de l’appui A ; le poids propre est négligé. Les moments autour de A imposent 0,20 m × RB = 0,25 m × 12 N ; donc RB = 15 N et RA = −3 N. Vérification : −3 + 15 = 12 N. Le signe négatif exige une action vers le bas à A. Un simple contact qui ne peut que pousser vers le haut ne réalise pas cet équilibre ; ces efforts seuls ne dimensionnent pas la pièce."
 ],
 "moteurs-et-point-de-service": [
  "Couple, vitesse et puissance utile",
  "Exemple guidé. Un plateau fictif doit maintenir 0,30 N·m à 8 rad/s, soit 2,40 W mécaniques. À cette vitesse précise, X est limité à 0,28 N·m (2,24 W), Y à 0,34 N·m (2,72 W). Le seul Y couvre donc le couple utile à ce point du modèle, avec une marge de 0,04 N·m. Un couple maximal indiqué à vitesse nulle ne donne aucune puissance mécanique à l’arrêt ; il faut aussi considérer la durée et les conditions thermiques avant toute conclusion sur une machine réelle."
 ],
 "statique-flexion": [
  "Calculer depuis un moment",
  "Exemple guidé. Sur une tablette fictive de portée 0,60 m dont le poids est négligé, deux charges verticales de 6 N et 18 N sont placées à 0,10 m et 0,40 m de A. La réaction B vérifie 0,60 × RB = 6 × 0,10 + 18 × 0,40 = 7,80 N·m, donc RB = 13 N. La somme des réactions vaut 24 N, d’où RA = 11 N. Déplacer la charge de 18 N à mi-portée sans bouger l’autre modifierait les réactions, même si les 24 N restent les mêmes ; aucune flèche ne se déduit sans rigidité."
 ]
};
registerA1CharterInstaller(()=>{
 const lessons=campusCatalog().find(course=>course.key==="genie-mecanique")?.lessons||[];
 for(const lesson of lessons){
  const example=genieMecaniqueA1WorkedCases[lesson.id];if(!example)continue;
  const [title,analysis]=example;
  const matches=lesson.sections.filter(([anchor])=>anchor===title);
  if(matches.length!==1)throw Error('Ancre de cours indisponible : '+lesson.id+' / '+title);
  matches[0][1]+=' '+analysis;
  lesson.revision=(lesson.revision||1)+1;
 }
});
