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
   'Elle mesure la réponse dans une condition limitée. Une fissure, la tenue au-delà de cette plage ou une autre orientation peuvent changer le classement.'
  ],
  'energie-stockee':[
   'Deux blocs du catalogue affichent le même nombre de milliampères-heures. Éclaireront-ils forcément le même panneau pendant la même durée ?',
   'Indique quelle autre grandeur du catalogue te semble nécessaire et ce que tu vérifierais du côté du panneau.',
   'Cas fictif, aucun branchement : blocs A et B de 2 Ah, à tensions de référence 5 V et 9 V. Même fraction utile supposée de 70 % et même panneau consommant 3 W du côté utile.',
   'Les ampères-heures sont une quantité de charge. En approximant U par la tension de référence, l’énergie nominale vaut U × capacité, soit 10 Wh et 18 Wh. À 70 % utiles, 7 Wh et 12,6 Wh donnent environ 2,33 h et 4,2 h à 3 W. Ce sont des budgets approximatifs avec hypothèses identiques, pas des garanties d’autonomie ni des indications de branchement.',
   'Une lampe de lecture fictive absorbe 4 W pendant 15 min puis 1 W pendant 45 min. Est-ce son mode le plus puissant qui détermine directement l’énergie dépensée ?',
   'Calculer par phase : 4 × 0,25 = 1 Wh et 1 × 0,75 = 0,75 Wh ; total 1,75 Wh. Le maximum ne renvoie le bon bilan que s’il dure tout le temps. Distinguer énergie nominale, énergie utile et rendement selon le côté mesuré.',
   'Comment repérer une confusion entre Wh et W dans un calcul d’autonomie ?',
   'Une puissance est un débit d’énergie ; diviser une énergie en Wh par une puissance compatible en W donne des heures, pas des watts.'
  ],
  'metaux-rigidite':[
   'Deux bandes de même matériau ne s’allongent pas autant lorsqu’on les tire doucement. L’instrument a-t-il démontré que leur matière est différente ?',
   'Choisis deux grandeurs géométriques à mesurer et annonce celle qui pourrait changer la réponse à effort égal.',
   'Modèle fictif en traction uniforme : E = 3 000 N/mm² pour les deux bandes, effort de 12 N. A a une longueur de 60 mm, une section de 12 mm² ; B fait 90 mm et 9 mm².',
   'La contrainte F/A vaut 1 MPa pour A et environ 1,33 MPa pour B. Dans le modèle élastique, ΔL = FL/(EA), soit 0,020 mm et 0,040 mm : le rapport de deux ne vient pas d’un module différent, mais de la longueur et de la section. Ce calcul ne vaut pas pour une fixation entaillée, une forte déformation ou du fluage prolongé.',
   'Une bande de papier et une languette de polymère d’un montage fictif ont la même raideur mesurée. Donne une comparaison permettant de discuter, sans conclure prématurément, celle qui a le plus grand module.',
   'Mesurer longueur et section, puis estimer E = raideur × longueur / section sous traction axiale linéaire. À raideur identique, la géométrie peut conduire à des modules différents ; contrôler la résolution et vérifier la linéarité par plusieurs petits efforts.',
   'Si la section double alors que le matériau et la longueur restent identiques, que devient le module calculé et la raideur ?',
   'Le module E caractérise le matériau dans le modèle et ne change pas ; la raideur EA/L double.'
  ],
  'fluage-fatigue':[
   'Deux butées de rangement se déforment à peu près autant au premier essai. Comment savoir laquelle risque de perdre sa fonction simplement en restant chargée ?',
   'Distingue un défaut qui dépend du temps sous charge d’un défaut qui dépend du nombre de sollicitations.',
   'Données synthétiques : une butée A sous charge maintenue passe de 0,20 à 0,47 mm en 30 min. Une butée B de même géométrie est chargée puis relâchée 1 200 fois ; le test est arrêté sans fissure observée.',
   'A montre une déformation qui évolue sous charge maintenue (fluage compatible dans ce scénario) ; B décrit un essai cyclique, sans rupture observée à l’arrêt. On ne compare pas une flèche en millimètres à un nombre de cycles. Pour choisir, réaliser sur les deux butées des protocoles comparables, à durée, charge, environnement et seuil de fonction fixés.',
   'Un fermoir fictif reste à longueur fixe pendant une heure et nécessite de moins en moins de force pour tenir cette position. Puis un second fermoir se fissure après des milliers d’ouvertures. Les deux observations mesurent-elles la même propriété ?',
   'À déformation fixée, la baisse de force correspond à une relaxation si le montage ne dérive pas. La fissuration sous répétitions relève d’un essai de fatigue. Garder la température et les conditions du montage comparables, et documenter séparément les grandeurs.',
   'Un essai cyclique est arrêté à 500 répétitions sans fissure détectée. Quelle ligne honnête écrire dans le tableau ?',
   'Aucune fissure détectée jusqu’à 500 cycles, aux conditions et seuil d’observation indiqués ; la durée jusqu’à fissuration n’a pas été mesurée.'
  ]
 }
});
