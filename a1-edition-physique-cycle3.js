registerA1CharterInstaller(()=>installEditorialChapters(physique,{
 'etats-matiere':{
  sections:{
   'Le même matériau, trois comportements':`Un glaçon posé dans un verre garde sa forme pendant les premiers instants. L’eau fondue s’étale au fond et garde une surface libre. La vapeur d’eau se mélange à l’air et se répartit dans l’espace disponible. Le changement d’état laisse intactes les molécules H₂O. Le nuage blanc qu’on aperçoit parfois au-dessus d’une eau chaude contient surtout des gouttelettes formées par condensation. La vapeur d’eau elle-même est invisible.

Dans la glace, les molécules vibrent autour de positions moyennes dans un réseau. Dans l’eau liquide, elles restent proches et peuvent changer de voisines. Dans le gaz dilué, elles passent l’essentiel du temps loin les unes des autres. Ces modèles expliquent trois comportements à notre échelle. Le solide résiste à un changement de forme, le liquide s’écoule et le gaz remplit le volume accessible.`,
   'Comprendre la différence de volume':`Imagine un piston mobile qui ferme un cylindre contenant un gaz dilué. La pression sur le piston vient des collisions des molécules avec sa surface. Si l’on réduit le volume sans perte de gaz et que sa température revient à la valeur de départ, le gaz contient le même nombre de molécules, avec la même énergie cinétique moyenne de translation, dans un espace plus petit. Les chocs sur le piston sont alors plus fréquents par unité de surface dans le modèle idéal.

La loi pV = nRT résume cette relation. p est la pression absolue, V le volume, n la quantité de matière en moles, T la température absolue et R la constante des gaz parfaits. À n et T fixées, le produit pV reste constant. Un passage de 2 L à 1 L double donc p. L’hypothèse de température inchangée compte. Pendant une compression rapide, le travail reçu peut augmenter la température et renforcer la hausse de pression. [1]`,
   'Calculer une conséquence du modèle':`Un récipient rigide et fermé contient un gaz idéal à 300 K sous 100 kPa. Il est réchauffé jusqu’à 330 K. Dans pV = nRT, seuls p et T changent. La division des deux bilans donne p₂/p₁ = T₂/T₁ = 330 ÷ 300 = 1,10. La pression absolue finale vaut donc 110 kPa. La hausse de pression est de 10 kPa. Ce résultat suppose que le volume reste le même et qu’aucune molécule ne sort. [1]

À l’approche d’une condensation, la température et la pression peuvent conduire à la coexistence d’un liquide et d’un gaz. Les interactions deviennent alors indispensables pour expliquer la transition. Le calcul du gaz idéal ne prévoit pas la quantité de liquide qui se forme.`
  },
  questions:[
   ['Quel changement explique d’abord la réduction du volume d’un gaz dilué comprimé à température constante ?', ['Les molécules se rapprochent.','Le rayon des molécules est divisé par deux.','La masse de chaque molécule diminue.'],0,'À quantité de matière fixée, le volume disponible par molécule diminue.','Comprendre la différence de volume'],
   ['Un gaz idéal fermé dans un volume fixe passe de 300 à 330 K. Sa pression absolue initiale vaut 100 kPa. Quelle pression prédit le modèle ?', ['90 kPa','110 kPa','130 kPa'],1,'À n et V fixes, on multiplie 100 kPa par 330/300.','Calculer une conséquence du modèle'],
   ['Autour d’un verre d’eau chaude, que contient surtout le petit nuage blanc issu de la condensation ?', ['Des molécules d’eau isolées sous forme de gaz uniquement.','Des cristaux de sel.','Des gouttelettes d’eau liquide.'],2,'De petites gouttes diffusent la lumière. La vapeur d’eau gazeuse est invisible.','Le même matériau, trois comportements']
  ]
 },
 'pression-fluides':{
  practiceQuizContext:'Les deux points du même liquide se trouvent sous la même surface de référence, à pression de surface commune.',
  sections:{
   'Pourquoi les oreilles réagissent sous l’eau':`Au fond d’un bassin, l’eau pousse aussi bien sur le sol que sur les parois. Un élément de paroi subit une force perpendiculaire à sa surface. Dans un liquide immobile, la pression p est la force normale par unité de surface dans la limite d’une très petite surface. Elle donne la même valeur dans toutes les orientations à un point donné. L’orientation de la force suit celle de la surface. Un pascal (Pa) vaut un newton par mètre carré. [1]`,
   'Du poids d’une colonne à la pression':`Découpe par la pensée une colonne de liquide à section horizontale A, de la surface à une profondeur h. Le liquide au-dessous pousse la colonne vers le haut avec la force p(h)A. L’air exerce la force p₀A vers le bas à la surface. Les côtés verticaux ne contribuent pas au bilan vertical. Si la masse volumique ρ est uniforme, la colonne a pour masse ρAh et pour poids ρAhg. L’équilibre impose p(h)A = p₀A + ρAhg. En divisant par A, on obtient p(h) = p₀ + ρgh. [1]

La section a disparu du résultat. Deux points du même liquide au repos, à égale profondeur sous la même surface, ont la même pression. Le résultat suppose une masse volumique uniforme et une accélération g uniforme sur l’épaisseur étudiée.`,
   'Appliquer et choisir la référence':`À 2 m sous la surface, avec ρ = 1 000 kg/m³ et g = 9,81 m/s², l’écart ρgh vaut 19 620 Pa, soit 19,62 kPa. Pour une pression atmosphérique de 101 kPa, la pression absolue vaut 120,62 kPa. Un capteur référencé à l’atmosphère indique 19,62 kPa. Sorti de l’eau, ce capteur revient à zéro, tandis qu’un capteur absolu indique encore 101 kPa. [1]

Sur une petite fenêtre plane, supposons que la différence de pression entre les deux faces soit uniforme et égale à 2 kPa. Sur 0,003 m², la force nette vaut 2 000 × 0,003 = 6 N. Doubler la surface à différence identique donne 12 N. Pour une grande fenêtre verticale, la pression change avec la profondeur et il faut sommer les forces sur les différents éléments de surface.`
  },
  questions:[
   ['Sous une atmosphère à 101 kPa, un point immergé présente une surpression de 19,62 kPa. Quelle pression absolue lit-on ?', ['120,62 kPa','81,38 kPa','19,62 kPa'],0,'La pression absolue vaut celle de la surface plus la surpression.','Appliquer et choisir la référence'],
   ['Dans le bilan vertical d’une colonne fictive de liquide immobile, quelle force équilibre ensemble le poids et la pression à la surface ?', ['La force des parois verticales.','La force de pression vers le haut exercée sous la colonne.','La poussée vers le bas du liquide au-dessous.'],1,'La pression au bas de la colonne fournit la seule force verticale dirigée vers le haut.','Du poids d’une colonne à la pression'],
   ['Une petite fenêtre de 0,006 m² sépare deux faces dont les pressions diffèrent uniformément de 2 kPa. Quelle est la force nette ?', ['3 N','6 N','12 N'],2,'On convertit 2 kPa en 2 000 Pa, puis on multiplie par 0,006 m².','Appliquer et choisir la référence']
  ]
 },
 'agitation-thermique':{
  sections:{
   'Température et énergie totale ne sont pas la même chose':`Une grande casserole d’eau tiède peut céder plus d’énergie en refroidissant qu’une petite gorgée d’eau plus chaude. Pour expliquer le rôle de la quantité de matière avec un modèle simple, considère deux échantillons du même gaz idéal à 300 K. Si le second contient deux fois plus de particules, la moyenne de leurs énergies cinétiques de translation est la même dans les deux. La somme de ces énergies est deux fois plus grande dans le second. [1]`,
   'Une moyenne ne prescrit pas la vitesse de chacun':`Une particule de masse m et de vitesse de norme v possède l’énergie cinétique de translation mv²/2. Pour un gaz idéal à l’équilibre, la moyenne du terme quadratique vaut kBT/2 pour chaque direction cartésienne. C’est le résultat d’équipartition utilisé ici. Les trois directions donnent ⟨Eᶜ⟩ = 3kBT/2, où kB = 1,380649 × 10⁻²³ J/K. À 300 K on trouve 1,5 × 1,380649 × 10⁻²³ × 300 ≈ 6,21 × 10⁻²¹ J par particule. [1]

En égalant m⟨v²⟩/2 et 3kBT/2, on trouve vᵣₘₛ = √(3kBT/m). C’est la racine de la moyenne des carrés des vitesses, ou vitesse quadratique moyenne. À même température, une particule quatre fois plus massive appartient à une espèce dont la vitesse quadratique moyenne est deux fois plus petite. Les deux espèces ont la même énergie moyenne de translation. Les éventuels mouvements internes d’une molécule demandent un bilan distinct.`,
   'Pourquoi 40 °C ne fait pas le double de 20 °C':`Le zéro Celsius est décalé par rapport au zéro absolu. Pour comparer les énergies moyennes à 20 et 40 °C, utilise 293,15 et 313,15 K. Le rapport 313,15/293,15 vaut environ 1,068. L’énergie moyenne de translation augmente donc d’environ 6,8 %. Un écart de 20 °C correspond à 20 K, tandis qu’un rapport dépend de l’origine de l’échelle. [1]

Pour deux particules de même masse à 100 et 300 m/s, la moyenne des vitesses vaut 200 m/s. La moyenne des carrés vaut (100² + 300²)/2 = 50 000 m²/s². La vitesse quadratique moyenne est donc √50 000 ≈ 224 m/s. Élever d’abord la vitesse moyenne au carré aurait donné 40 000 m²/s² et sous-estimé l’énergie moyenne de ces deux particules.`
  },
  questions:[
   ['Un gaz idéal à 300 K contient désormais deux fois plus de particules. Que devient l’énergie cinétique moyenne de translation par particule à l’équilibre ?', ['Elle reste la même.','Elle double.','Elle est divisée par deux.'],0,'La moyenne par particule dépend de T. C’est la somme qui double.','Température et énergie totale ne sont pas la même chose'],
   ['Deux espèces d’un mélange ont la même température. Une particule de la seconde est quatre fois plus massive. Quel est le rapport des vitesses quadratiques moyennes, seconde sur première ?', ['1','1/2','1/4'],1,'À température commune, la vitesse quadratique moyenne varie comme l’inverse de la racine de la masse.','Une moyenne ne prescrit pas la vitesse de chacun'],
   ['Deux particules de même masse ont des vitesses de normes 100 et 300 m/s. Quelle vitesse commune reproduirait la même énergie cinétique moyenne ?', ['200 m/s','250 m/s','Environ 224 m/s'],2,'Il faut prendre la racine de (100² + 300²)/2.','Pourquoi 40 °C ne fait pas le double de 20 °C']
  ]
 },
 'chaleur-changements':{
  diagram:['Glace et eau à pression atmosphérique · Bilan calculé pour 0,10 kg, hors pertes',
   ['État à l’équilibre','Chaleur reçue depuis le départ','Température'],[
    ['Glace au début de la fusion','0 kJ','0 °C'],
    ['Mélange de 50 g de glace et 50 g d’eau','16,7 kJ','0 °C'],
    ['Toute la glace vient de fondre','33,4 kJ','0 °C'],
    ['Eau liquide réchauffée','37,58 kJ','10 °C']
   ]],
  sections:{
   'Pourquoi l’eau et la glace coexistent à presque la même température':`Dans un mélange d’eau pure et de glace à l’équilibre sous la pression atmosphérique, le thermomètre reste près de 0 °C tant que les deux phases coexistent. Quand le mélange reçoit de la chaleur et que de la glace fond, de plus en plus de matière quitte le réseau solide. Deux mesures successives peuvent donc indiquer la même température alors que la masse de glace a diminué. Cette observation aide à interpréter un palier sur une courbe d’échauffement. [1]`,
   'Deux calculs pour deux questions':`Dans une seule phase et si sa capacité thermique massique c est presque constante sur l’intervalle, on calcule le transfert à pression constante par Q = mcΔT, en l’absence d’autre travail que celui de la pression. Avec m en kilogrammes et c en J/(kg·K), Q est en joules. Doubler m double l’énergie à transférer pour une même hausse de température.

À la température de fusion sous la pression étudiée, l’énergie Q = m_fondue L correspond à la transformation de la masse m_fondue. Pour la glace à 0 °C et à la pression atmosphérique, L ≈ 334 kJ/kg. On applique ces relations par étapes. Pour de la glace initialement sous 0 °C, il faudrait d’abord chauffer le solide, puis compter la fusion, puis le chauffage du liquide si toute la glace a fondu. [1]`,
   'Comparer les ordres de grandeur':`Pour 0,10 kg de glace déjà à 0 °C, la fusion complète demande 0,10 × 334 = 33,4 kJ. Le chauffage des 0,10 kg d’eau de 0 à 10 °C demande 0,10 × 4,18 × 10 = 4,18 kJ, avec c ≈ 4,18 kJ/(kg·K). Le total idéal vaut 37,58 kJ.

Si le mélange a reçu seulement 16,7 kJ, cette énergie sert à fondre 16,7 ÷ 334 = 0,050 kg. On obtient 50 g d’eau et 50 g de glace à 0 °C, à l’équilibre et hors pertes. Dans une mesure réelle, le récipient peut aussi se réchauffer et de la chaleur peut partir vers l’air. Une dérive de température pendant le palier peut notamment refléter un gradient ou le placement du capteur.`
  },
  questions:[
   ['Une masse de 0,10 kg de glace à 0 °C reçoit 16,7 kJ, sans pertes. Avec L = 334 kJ/kg, quelle masse fond ?', ['50 g','10 g','100 g'],0,'La masse fondue vaut Q/L = 16,7/334 kg, soit 50 g.','Comparer les ordres de grandeur'],
   ['Pour chauffer 0,10 kg d’eau liquide de 0 à 10 °C à c = 4,18 kJ/(kg·K), quel transfert est requis dans le modèle ?', ['0,418 kJ','4,18 kJ','41,8 kJ'],1,'On multiplie la masse par c, puis par l’écart de 10 K.','Comparer les ordres de grandeur'],
   ['Dans quel ordre faut-il traiter la transformation de glace à −5 °C en eau liquide à 10 °C sous la pression atmosphérique ?', ['Fusion, chauffage de la glace, chauffage de l’eau.','Chauffage unique à la capacité thermique de l’eau.','Chauffage de la glace, fusion, puis chauffage de l’eau.'],2,'La glace atteint d’abord sa température de fusion. Le liquide peut ensuite être chauffé dès que tout le solide a fondu.','Deux calculs pour deux questions']
  ]
 },
 'thermodynamique-premier':{
  quizContext:'On étudie un gaz fermé, avec des variations négligeables de ses énergies cinétique macroscopique et potentielle.',
  practiceQuizContext:'Le travail qu’on dit reçu par le gaz est apporté par l’extérieur. Le système est fermé et les énergies macroscopiques sont constantes.',
  sections:{
   'Un gaz s’échauffe aussi sans flamme':`Dans un cylindre fermé, on peut chauffer un gaz en le plaçant au contact d’une paroi chaude. On peut aussi lui donner de l’énergie en comprimant le gaz avec un piston. La chaleur désigne le transfert provoqué par une différence de température. Le travail mécanique correspond ici au transfert lié à la force et au déplacement du piston. L’énergie interne U appartient à l’état du gaz et compte notamment ses énergies microscopiques. Chaleur et travail décrivent le processus qui change cet état. [1]`,
   'Fixer les signes avant les nombres':`Prends pour système le gaz, à quantité de matière fixe. Supposons négligeables les changements de son énergie cinétique d’ensemble et de son énergie potentielle. Appelle Q le transfert thermique reçu et W le travail fourni par le gaz. Le bilan s’écrit ΔU = Q − W. Si le piston comprime le gaz, W est négatif dans ce modèle car le gaz reçoit du travail. Une autre convention nomme le travail reçu Wᵣ = −W et écrit ΔU = Q + Wᵣ. Indique toujours laquelle tu utilises. [1]

Une compression suffisamment rapide ou bien isolée peut se modéliser avec Q ≈ 0 sur l’intervalle. Si le gaz reçoit 50 J de travail, ΔU ≈ 50 J. Pour un gaz idéal de composition constante, l’énergie interne augmente avec la température. Dans ce cas, le gaz s’échauffe même si le transfert thermique est négligeable.`,
   'Faire le bilan sur un exemple':`Le gaz reçoit 120 J de la source chaude et se détend en fournissant 35 J au piston. Avec la convention du travail fourni, Q = +120 J et W = +35 J. La différence donne ΔU = 120 − 35 = +85 J. Les 35 J ont été transférés au piston. Dans un récipient fermé et rigide, sans autre forme de travail, le même ΔU serait obtenu par un apport thermique de 85 J. Les deux voies donnent le même bilan d’énergie interne et mobilisent des transferts différents. [1]

À l’échelle d’un cycle complet, le gaz retrouve son état initial et ΔU = 0. Le total algébrique Q reçu sur le cycle doit alors être égal au travail net W fourni. Ce raisonnement ne suffit pas à dire quels échanges sont réalisables. Pour cela, il faut aussi étudier le second principe.`
  },
  questions:[
   ['Un gaz fermé, aux énergies macroscopiques constantes, reçoit 50 J de travail par compression pendant un processus adiabatique. Que vaut ΔU ?', ['+50 J','0 J','−50 J'],0,'Adiabatique signifie ici Q = 0. Dans la convention ΔU = Q − W, le travail fourni W vaut −50 J.','Fixer les signes avant les nombres'],
   ['Un gaz est chauffé de 85 J dans un récipient fermé et rigide, sans autre travail et avec énergies macroscopiques constantes. Quel bilan obtient-on ?', ['ΔU = 0','ΔU = +85 J','ΔU = −85 J'],1,'Le terme de travail est nul. Tout le transfert thermique augmente l’énergie interne.','Faire le bilan sur un exemple'],
   ['Après un cycle, un gaz fermé retrouve son état initial et a fourni 25 J de travail net. Quel transfert thermique net a-t-il reçu, si les énergies macroscopiques reviennent aussi à leur valeur initiale ?', ['−25 J','0 J','+25 J'],2,'Comme ΔU = 0 et W = +25 J, le bilan Q − W = 0 impose Q = +25 J.','Faire le bilan sur un exemple']
  ]
 },
 'entropie-second':{
  quizContext:'Les deux températures sont celles de thermostats maintenus à température constante. L’énergie passe uniquement entre ces deux thermostats.',
  diagram:['Deux thermostats idéaux · Bilan calculé du transfert de 120 J',
   ['Thermostat','Chaleur reçue','Variation d’entropie'],[
    ['Chaud, 400 K','−120 J','−0,30 J/K'],
    ['Froid, 300 K','+120 J','+0,40 J/K'],
    ['Total','0 J','+0,10 J/K']
  ]],
  sections:{
   'Pourquoi la chaleur va spontanément du chaud au froid':`Un bol chaud se refroidit dans une pièce plus froide. Un transfert de même valeur en sens inverse respecterait le bilan d’énergie puisqu’une perte serait toujours compensée par un gain. Pour rendre compte du sens observé, le second principe introduit l’entropie S, une grandeur d’état exprimée en J/K. L’entropie d’un ensemble isolé augmente lors d’un processus irréversible et reste constante dans le cas réversible idéal. Le bol seul peut perdre de l’entropie en cédant de la chaleur à la pièce. [1]`,
   'Comparer deux échanges en gardant les signes':`Un thermostat est un réservoir assez grand pour que le transfert étudié ne modifie pas sensiblement sa température absolue T. Pour son bilan d’entropie, on a alors ΔS = Q/T, où Q est la chaleur qu’il reçoit algébriquement. Cette expression vient du calcul de la variation d’entropie le long d’un chemin réversible reliant les mêmes états du réservoir. Un transfert réel entre des températures différentes reste irréversible. [1]

Si 120 J passent d’un thermostat à 400 K à un thermostat à 300 K, le premier perd 120/400 = 0,30 J/K et le second gagne 120/300 = 0,40 J/K. La même énergie produit une variation d’entropie plus grande en valeur absolue à la température la plus faible. Le total vaut +0,10 J/K. Le transfert inverse donnerait −0,10 J/K, ce qui contredirait le second principe pour l’ensemble isolé. Si la température d’un corps varie sensiblement, on ne peut pas employer une seule valeur de T pour toute l’opération.`,
   'Interpréter le total, pas une ligne isolée':`Un réfrigérateur peut extraire de l’énergie du froid en recevant du travail. Supposons qu’il retire 120 J à un thermostat froid à 300 K et reçoive 60 J de travail. S’il revient à son état initial et qu’il n’échange de chaleur qu’avec les deux thermostats, il doit rejeter 180 J au thermostat chaud à 400 K. Les changements d’entropie des réservoirs valent −120/300 = −0,40 J/K et +180/400 = +0,45 J/K. Celui de la machine est nul sur ce cycle. Les thermostats et la machine donnent au total +0,05 J/K. Ce bilan suppose que le travail provient d’une réserve idéale, sans variation d’entropie. Il est compatible avec le second principe. [1]`
  },
  questions:[
   ['120 J passent d’un thermostat à 400 K à un autre à 300 K. Quelle est la variation d’entropie du thermostat chaud ?', ['−0,30 J/K','+0,30 J/K','−0,40 J/K'],0,'Q est négatif pour le chaud, donc ΔS = −120 J/400 K.','Comparer deux échanges en gardant les signes'],
   ['Pourquoi le transfert spontané inverse serait-il exclu pour ces deux mêmes thermostats isolés ensemble ?', ['Le bilan d’énergie serait positif.','L’entropie totale diminuerait.','L’entropie de chaque thermostat resterait constante.'],1,'Le froid perdrait 0,40 J/K et le chaud gagnerait 0,30 J/K, soit −0,10 J/K au total.','Comparer deux échanges en gardant les signes'],
   ['Une machine cyclique retire 120 J à 300 K et reçoit 60 J de travail. Elle rejette 180 J à 400 K. Quelle est la variation d’entropie totale des deux thermostats ?', ['0 J/K','−0,05 J/K','+0,05 J/K'],2,'Les termes sont −120/300 et +180/400, soit −0,40 + 0,45 J/K.','Interpréter le total, pas une ligne isolée']
  ]
 }
}));
