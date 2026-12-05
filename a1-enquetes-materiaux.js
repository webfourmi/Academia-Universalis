registerA1Inquiry({
 materiaux:{
  'polymeres-structure':[
   'Un seul coupon d’une matière fléchit moins qu’un coupon d’une autre, mais ils n’ont pas été fabriqués dans la même orientation. Comment saurais-tu ce qui a fait la différence ?',
   'Prévois le résultat qui ferait changer ton choix entre les deux matières et ce que tu garderais identique entre essais.',
   'Jeu synthétique, même géométrie et effort de 4 N : matière A, 0,50 mm dans l’orientation X, 0,95 mm dans Y ; matière B, 0,70 mm dans X, 0,80 mm dans Y. Les nombres sont des déformations sous charge, pas des ruptures.',
   'Comparer par orientation : A fléchit moins en X (0,50 contre 0,70 mm), mais davantage en Y (0,95 contre 0,80 mm). L’ordre s’inverse : une seule phrase du type « A est plus raide » masque la condition. Pour le même effort, la raideur apparente F/δ de A en X vaut 8 N/mm. L’essai ne teste ni rupture ni durée et demanderait répétitions.',
   'Deux séparateurs de tiroir fictifs en même matière ont des flèches très différentes ; l’un a des nervures et un appui supplémentaire. Comment tester ce qui explique l’écart ?',
   'Faire varier nervures et appui séparément, ou croiser les deux facteurs, avec même matière, orientation, effort et mesure. La raideur observée dépend aussi de la géométrie et du montage : elle ne mesure pas à elle seule une propriété intrinsèque.',
   'Pourquoi une déformation plus faible sous une petite charge ne renseigne-t-elle pas la charge de rupture ?',
   'Elle mesure la réponse dans une condition limitée. Une fissure, la tenue au-delà de cette plage ou une autre orientation peuvent changer le classement.',
   "Quatre coupons virtuels de géométrie identique sont évalués dans le même montage et sous le même effort de 4 N. Flèches sous charge : A en X = 0,50 mm et en Y = 0,95 mm ; B en X = 0,70 mm et en Y = 0,80 mm. X et Y sont deux orientations de fabrication. Compare à orientation fixée ; la grandeur calculée F/δ est une raideur apparente du coupon en N/mm."
  ],
  'energie-stockee':[
   'Deux blocs du catalogue affichent le même nombre de milliampères-heures. Éclaireront-ils forcément le même panneau pendant la même durée ?',
   'Indique quelle autre grandeur du catalogue te semble nécessaire et ce que tu vérifierais du côté du panneau.',
   'Cas fictif, aucun branchement : blocs A et B de 2 Ah, à tensions de référence 5 V et 9 V. Même fraction utile supposée de 70 % et même panneau consommant 3 W du côté utile.',
   'Les ampères-heures sont une quantité de charge. En approximant U par la tension de référence, l’énergie nominale vaut U × capacité, soit 10 Wh et 18 Wh. À 70 % utiles, 7 Wh et 12,6 Wh donnent environ 2,33 h et 4,2 h à 3 W. Ce sont des budgets approximatifs avec hypothèses identiques, pas des garanties d’autonomie ni des indications de branchement.',
   'Une lampe de lecture fictive absorbe 4 W pendant 15 min puis 1 W pendant 45 min. Est-ce son mode le plus puissant qui détermine directement l’énergie dépensée ?',
   'Calculer par phase : 4 × 0,25 = 1 Wh et 1 × 0,75 = 0,75 Wh ; total 1,75 Wh. Le maximum ne renvoie le bon bilan que s’il dure tout le temps. Distinguer énergie nominale, énergie utile et rendement selon le côté mesuré.',
   'Comment repérer une confusion entre Wh et W dans un calcul d’autonomie ?',
   'Une puissance est un débit d’énergie ; diviser une énergie en Wh par une puissance compatible en W donne des heures, pas des watts.',
   "Sans branchement : deux blocs fictifs ont chacun une capacité de 2 Ah. Leurs tensions de référence sont de 5 V pour A et 9 V pour B. Approximativement, énergie nominale = tension de référence × capacité ; 70 % de cette énergie sont supposés disponibles du côté du panneau. Le panneau consomme constamment 3 W du côté utile. Compare les énergies consommables puis les durées."
  ],
  'metaux-rigidite':[
   'Deux bandes de même matériau ne s’allongent pas autant lorsqu’on les tire doucement. L’instrument a-t-il démontré que leur matière est différente ?',
   'Choisis deux grandeurs géométriques à mesurer et annonce celle qui pourrait changer la réponse à effort égal.',
   'Modèle fictif en traction uniforme : E = 3 000 N/mm² pour les deux bandes, effort de 12 N. A a une longueur de 60 mm, une section de 12 mm² ; B fait 90 mm et 9 mm².',
   'La contrainte F/A vaut 1 MPa pour A et environ 1,33 MPa pour B. Dans le modèle élastique, ΔL = FL/(EA), soit 0,020 mm et 0,040 mm : le rapport de deux ne vient pas d’un module différent, mais de la longueur et de la section. Ce calcul ne vaut pas pour une fixation entaillée, une forte déformation ou du fluage prolongé.',
   'Une bande de papier et une languette de polymère d’un montage fictif ont la même raideur mesurée. Donne une comparaison permettant de discuter, sans conclure prématurément, celle qui a le plus grand module.',
   'Mesurer longueur et section, puis estimer E = raideur × longueur / section sous traction axiale linéaire. À raideur identique, la géométrie peut conduire à des modules différents ; contrôler la résolution et vérifier la linéarité par plusieurs petits efforts.',
   'Si la section double alors que le matériau et la longueur restent identiques, que devient le module calculé et la raideur ?',
   'Le module E caractérise le matériau dans le modèle et ne change pas ; la raideur EA/L double.',
   "Modèle fictif : deux bandes du même matériau, traction axiale uniforme de 12 N, loi élastique linéaire et petites déformations. Leur module commun est E = 3 000 N/mm². A : longueur 60 mm, section constante 12 mm² ; B : longueur 90 mm, section constante 9 mm². Compare F/S puis FL/(ES), où S désigne la section de la bande."
  ],
  'fluage-fatigue':[
   'Deux butées de rangement se déforment à peu près autant au premier essai. Comment savoir laquelle risque de perdre sa fonction simplement en restant chargée ?',
   'Distingue un défaut qui dépend du temps sous charge d’un défaut qui dépend du nombre de sollicitations.',
   'Données synthétiques : une butée A sous charge maintenue passe de 0,20 à 0,47 mm en 30 min. Une butée B de même géométrie est chargée puis relâchée 1 200 fois ; le test est arrêté sans fissure observée.',
   'A montre une déformation qui évolue sous charge maintenue (fluage compatible dans ce scénario) ; B décrit un essai cyclique, sans rupture observée à l’arrêt. On ne compare pas une flèche en millimètres à un nombre de cycles. Pour choisir, réaliser sur les deux butées des protocoles comparables, à durée, charge, environnement et seuil de fonction fixés.',
   'Un fermoir fictif reste à longueur fixe pendant une heure et nécessite de moins en moins de force pour tenir cette position. Puis un second fermoir se fissure après des milliers d’ouvertures. Les deux observations mesurent-elles la même propriété ?',
   'À déformation fixée, la baisse de force correspond à une relaxation si le montage ne dérive pas. La fissuration sous répétitions relève d’un essai de fatigue. Garder la température et les conditions du montage comparables, et documenter séparément les grandeurs.',
   'Un essai cyclique est arrêté à 500 répétitions sans fissure détectée. Quelle ligne honnête écrire dans le tableau ?',
   'Aucune fissure détectée jusqu’à 500 cycles, aux conditions et seuil d’observation indiqués ; la durée jusqu’à fissuration n’a pas été mesurée.',
   "Deux essais fictifs emploient des butées de même géométrie mais pas le même protocole. Pour A, la charge est maintenue : la flèche passe de 0,20 mm au début à 0,47 mm après 30 min. Pour B, on charge et relâche 1 200 fois ; aucune fissure n’est détectée avant l’arrêt. La flèche de B sous charge maintenue n’est pas donnée. Sépare les propriétés réellement observées."
  ]
 }
});

registerA1CharterInstaller(()=>{
 const cases={
  'polymeres-structure':[0,'Source fabricant originale · Prusa Research, fiche PETG','La fiche fournit des recommandations pour la matière et le procédé visés. Choisis une caractéristique de la pièce qui peut être mesurée après fabrication (flèche, par exemple), puis explique pourquoi il faut garder les conditions comparables pour l’attribuer à une orientation.','Une fiche de fabricant n’est ni une mesure des coupons inventés de ce cours ni une spécification de toutes les marques ou formulations.',5,[2,4,5],
   'Rappel : une flèche s’exprime en mm ; la raideur apparente F/δ dans ce montage est un rapport en N/mm. La charge de rupture est une autre grandeur.'],
  'energie-stockee':[0,'Manuel universitaire · OpenStax Chemistry 2e, §17.5, exemples de batteries documentées','Le manuel sépare des familles de générateurs et leur fonctionnement chimique. Pour un bilan d’énergie, relever les valeurs de capacité et de tension du même composant ; elles représentent charge et énergie par charge. Le dossier fictif ne demande aucun branchement.','La référence explique les mécanismes, pas les performances des deux blocs inventés. Le produit U × Ah suppose une tension de référence et ne garantit pas l’énergie utile réelle.',2,[0,2,3],
   'Rappel : 1 Ah correspond à 3 600 C ; 1 V à 1 J/C et 1 Wh à 3 600 J. Conserver un même côté du bilan lorsqu’on divise par une puissance.'],
  'metaux-rigidite':[1,'Manuel universitaire · OpenStax University Physics 1, §12.3, tableau 12.1','Les exemples et le tableau donnent des modules indicatifs : environ 70 GPa pour l’aluminium, 200 GPa pour l’acier. Dans le même modèle axial, à longueur, section et charge égales, compare les allongements : l’acier de ce tableau s’allonge moins dans le domaine linéaire.','Le tableau décrit des ordres de grandeur de matériau ; il ne valide pas une nuance, une pièce imprimée, un effort près d’une entaille ou une charge durable.',3,[0,1,3,4],
   'Rappel : 1 N/mm² vaut 1 MPa, 1 GPa vaut 1 000 MPa ; si L et ΔL sont en mm, leur rapport n’a pas d’unité.'],
  'fluage-fatigue':[0,'Ressources universitaires originales de laboratoire et de cours · David Roylance, MIT 3.11','Identifier ce que le protocole maintient et observe. Sous contrainte maintenue, suivre la déformation au cours du temps ; sous déformation maintenue, suivre la contrainte. Un décompte de cycles ne doit être interprété que pour un critère d’endommagement déclaré.','Ce document explique les protocoles ; aucune durée ou série de cette enquête n’est présentée comme une mesure de laboratoire.',0,[0,1,2,3],
   'Rappel : une charge répétée et une charge maintenue n’imposent pas le même protocole. Préciser le temps, la température et le critère d’arrêt avant de comparer.']
 };
 const course=allStudyCourses().find(item=>item.key==='materiaux');
 const compiled={};
 for(const [id,[source,nature,reading,limit,quiz,exercise,prerequisite]] of Object.entries(cases)){
  const lesson=course.lessons.find(item=>item.id===id);
  if(!lesson||!lesson.sources[source]||!lesson.sections[quiz]||exercise.some(i=>!lesson.sections[i]))throw Error('Document de matériaux hors catalogue : '+id);
  const [,title,,url]=lesson.sources[source];
  lesson.assessmentGuide={...lesson.assessmentGuide,quiz,exercise};
  const summaries={
   'polymeres-structure':'La propriété utile dépend du service demandé et de la pièce obtenue. Comparer des éprouvettes dans les mêmes conditions avant d’attribuer un écart au matériau plutôt qu’à la forme, à l’orientation ou au montage. Une mesure de flèche ne valide ni la charge de rupture ni la tenue durable.',
   'energie-stockee':'Une autonomie est un budget : distinguer la charge stockée, l’énergie réellement disponible et la puissance consommée au cours du temps. Raisonner avec des grandeurs du même côté du bilan et nommer les pertes et les conditions d’usage. Une valeur nominale ne garantit pas la durée réelle ; respecter les protections et les limites du fabricant.'
  };
  if(summaries[id]&&!lesson.learningSummary&&!lesson.sections.some(([title])=>/^synthèse/i.test(title)))lesson.learningSummary=summaries[id];
  if(!lesson.prerequisite.includes(prerequisite))lesson.prerequisite=prerequisite+' '+lesson.prerequisite;
  compiled[id]=[nature,title,url,reading,limit+' Source liée, non reproduite.'];
 }
 registerA1CharterCases({materiaux:compiled});
});

registerA1CharterInstaller(()=>{
  const course=campusCatalog().find(c=>c.key==='materiaux');
  const changes={
    'polymeres-structure':{
      activity:'Dans un même montage de flexion, une charge de 5 N déplace deux coupons de même géométrie de 0,7 mm et 1,1 mm. Calcule leur raideur apparente F/δ et indique la seule conclusion comparative que ces déplacements soutiennent.',
      td:[[0,'Dans un même montage de flexion, des coupons fléchissent de 0,5 mm et 0,8 mm sous 4 N. Calcule et compare leurs raideurs apparentes F/δ, en N/mm.']]
    },
    'energie-stockee':{
      activity:'Budget fictif sans branchement : un bloc présente une tension de référence de 6 V et une capacité de 2 Ah. On estime l’énergie nominale par U×Q et suppose 75 % utilisables à la charge, qui absorbe 3 W en moyenne. Calcule les énergies nominale et utile, puis estime l’autonomie.',
      seminar:'Un budget fictif dispose de 9 Wh, utilisables à la charge. Compare les autonomies si la charge consomme 3 W ou 4,5 W en moyenne. Explique comment estimer une puissance moyenne à partir d’un relevé fictif tension–courant.',
      td:[
        [0,'Un bloc fictif a une tension de référence de 6 V et une capacité de 1,5 Ah. Estime l’énergie nominale en Wh par U×Q, puis convertis en J (1 Wh=3600 J).'],
        [2,'Un bloc fictif contient 12 Wh nominaux. On en extrait 75 % à l’entrée d’un convertisseur de rendement 0,8. Si la charge consomme 3 W constants à la sortie, calcule l’énergie utile côté charge et l’autonomie.']
      ]
    },
    'metaux-rigidite':{
      activity:'Une barre droite de longueur 100 mm et de section constante 10 mm² subit une traction axiale uniforme de 15 N. Dans le modèle élastique linéaire de petites déformations, E=3 GPa. Calcule la contrainte et l’allongement.',
      td:[
        [0,'Une éprouvette de section 20 mm² est tirée dans l’axe par une force de 60 N répartie uniformément. Calcule la contrainte moyenne ; 1 N/mm²=1 MPa.'],
        [1,'Une barre en traction axiale uniforme et élasticité linéaire a L=100 mm, A=20 mm², F=60 N et E=3000 MPa ; 1 MPa=1 N/mm². Calcule son allongement FL/(EA).'],
        [2,'Deux pièces pleines occupent chacune 10 cm³. Leurs masses volumiques supposées sont 1,25 et 2,70 g/cm³. Calcule la masse de chacune en grammes.'],
        [3,'Une barre en traction axiale uniforme, avec élasticité linéaire, a L=100 mm, F=60 N et E=3000 MPa (1 MPa=1 N/mm²). Pour un allongement maximal autorisé de 0,05 mm, calcule la section minimale du modèle.'],
        [4,'Une barre en traction axiale élastique linéaire s’allonge initialement de 0,05 mm. On double sa section sans changer l’effort, la longueur ou le module de Young. Que deviennent la contrainte, la déformation et l’allongement ?']
      ]
    },
    'fluage-fatigue':{activity:'Dans un jeu synthétique de fluage, les butées A et B ont à 10 min des déplacements de 0,28 mm et 0,43 mm. Pour chaque valeur, une marge de ±0,03 mm définit l’intervalle à comparer au déplacement maximal admissible de 0,35 mm à 10 min. Quelle butée respecte le seuil sur tout son intervalle ?'}
  };
  for(const l of course.lessons){
    const row=changes[l.id];
    if(!row)continue;
    l.activity=row.activity;
    if(row.seminar)l.seminar=row.seminar;
    for(const [index,prompt] of row.td||[])l.practice[index][1]=prompt;
  }
});

// Cas résolus distincts des transferts existants.
registerA1WorkedExamples({
  "materiaux": {
    "metaux-rigidite": [
      "Deux pièces aussi raides, deux modules différents",
      "Deux éprouvettes virtuelles en traction axiale linéaire. A : longueur 50 mm, section 5 mm² ; B : longueur 100 mm, section 5 mm². Chaque éprouvette s’allonge de 0,10 mm sous un effort de 50 N.",
      "Les deux pièces ont une raideur 50/0,10 = 500 N/mm. Pour obtenir le module, compare la contrainte 50/5 = 10 MPa à la déformation relative : 0,10/50 = 0,002 pour A et 0,10/100 = 0,001 pour B. E vaut 5 000 MPa pour A et 10 000 MPa pour B. La même raideur ne signifie donc pas la même propriété intrinsèque. Ce calcul suppose une traction uniforme dans la zone utile ; aucune fiche matière n’est validée par ce modèle.",
      "OpenStax, University Physics · contrainte, déformation et module",
      "https://openstax.org/books/university-physics-volume-1/pages/12-3-stress-strain-and-elastic-modulus"
    ]
  }
});

// Approfondissement : les exemples complètent les passages sans déplacer leurs annotations.
const materiauxA1WorkedCases={
 "polymeres-structure": [
  "Orientation et fabrication",
  "Exemple guidé. Sous 3 N dans un montage fictif identique, la matière C fléchit de 0,60 mm en X et 1,20 mm en Y ; la matière D, de 0,75 mm en X et 1,00 mm en Y. En X, C a 3/0,60 = 5 N/mm contre 4 N/mm pour D ; en Y, C a 2,5 N/mm contre 3 N/mm pour D. Le choix s’inverse : observe l’orientation prévue pour la pièce avant de conclure. Ces rapports décrivent les coupons sous 3 N, pas un module intrinsèque ni la charge de rupture."
 ],
 "energie-stockee": [
  "Capacité et énergie",
  "Exemple guidé. Budget sur papier : un bloc fictif de 7,5 V et 1,6 Ah a environ 7,5 × 1,6 = 12 Wh nominaux. Avec une fraction utile supposée de 60 %, cela donne 7,2 Wh. Si un panneau consomme 2,4 W constants du côté utile, la durée estimée est 7,2/2,4 = 3 h. Le pourcentage s’applique une fois, pas une fois à chaque facteur. La tension véritable varie et le rendement dépend du système : aucune autonomie réelle ni compatibilité de branchement n’est garantie."
 ],
 "metaux-rigidite": [
  "Comparer à géométrie fixée",
  "Exemple guidé. Deux languettes fictives du même matériau (E = 2 000 N/mm²) ont toutes deux une longueur de 80 mm. Leurs sections constantes sont 8 et 16 mm² ; une traction axiale uniforme de 10 N s’applique à chacune. Les contraintes sont 1,25 et 0,625 MPa (1 N/mm² = 1 MPa). Dans le régime linéaire, ΔL = FL/(ES) vaut 0,050 puis 0,025 mm : doubler la section divise l’allongement par deux, sans changer le module. Une mesure dont la résolution ne distingue pas ces écarts ne permettrait pas de vérifier ce résultat."
 ],
 "fluage-fatigue": [
  "Choisir sur des preuves comparables",
  "Exemple guidé. Deux butées de rangement virtuelles sont comparées sous charge constante de 6 N, à même température et pendant 20 min. Elles commencent à 0,16 mm ; après 20 min A vaut 0,36 mm, B 0,27 mm. Sous une limite de 0,30 mm à 20 min, B passe dans ces données, pas A. Les augmentations de flèche sont 0,20 et 0,11 mm. Cette comparaison porte sur la déformation avec le temps sous charge maintenue ; elle ne permet pas de prévoir le nombre de manœuvres répétées avant fissuration."
 ]
};
registerA1CharterInstaller(()=>{
 const lessons=campusCatalog().find(course=>course.key==="materiaux")?.lessons||[];
 for(const lesson of lessons){
  const example=materiauxA1WorkedCases[lesson.id];if(!example)continue;
  const [title,analysis]=example;
  const matches=lesson.sections.filter(([anchor])=>anchor===title);
  if(matches.length!==1)throw Error('Ancre de cours indisponible : '+lesson.id+' / '+title);
  matches[0][1]+=' '+analysis;
  lesson.revision=(lesson.revision||1)+1;
 }
});
