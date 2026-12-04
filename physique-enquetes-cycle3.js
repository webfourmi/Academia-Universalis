/* Cycle III : toutes les observations numériques de ces enquêtes sont simulées. */
const physicsInquiryCycle3={
 'etats-matiere':{
  question:'Deux enceintes de démonstration peuvent contenir la même quantité de gaz, à la même température, mais leurs volumes sont différents. Que changera le choix de l’enceinte pour la pression ? Un liquide se comporterait-il de la même façon ?',
  prediction:'Avant d’ouvrir le résultat, classe les pressions dans les volumes de 0,50 L et 1,00 L. Justifie ton choix en imaginant les particules, puis propose une comparaison qualitative avec un liquide.',
  test:'Utilise seulement deux enceintes virtuelles contenant chacune 0,020 mol de gaz idéal à 300 K. Change le volume de 0,50 L à 1,00 L tout en gardant la température et la quantité de matière fixes. Compare les pressions absolues ; ne manipule aucun récipient pressurisé.',
  result:'Résultats simulés, non mesurés : environ 99,8 kPa dans 0,50 L et 49,9 kPa dans 1,00 L. Le produit pression × volume reste constant dans les deux cas.',
  explanation:'À température fixe, l’agitation moyenne des particules ne change pas. Dans le modèle dilué, doubler le volume réduit leur densité ; les impacts sur une même unité de surface deviennent moins fréquents. Pour chiffrer la pression, applique p = nRT/V. Le numérateur vaut 0,020 × 8,314 × 300 ≈ 49,9 J. Dans 0,50 L, soit 0,00050 m³, cela donne 99 800 Pa puisque 1 J/m³ = 1 Pa. Dans 1,00 L, la pression tombe à environ 49,9 kPa. Il s’agit d’une pression absolue. Un liquide possède déjà des constituants proches et se comprime peu sous des pressions ordinaires ; l’équation du gaz idéal ne lui est pas applicable et ne modélise pas non plus une condensation.',
  trap:'Laisser le volume en litres tout en annonçant des Pa crée une erreur d’un facteur mille. Déduire que les molécules ralentissent confond densité et température.',
  prerequisite:'Convertir litres en mètres cubes et distinguer pression absolue, température et quantité de matière.',
  source:['MIT OpenCourseWare · Jaramillo, cours 7 : transformations de gaz idéaux','https://ocw.mit.edu/courses/3-020-thermodynamics-of-materials-spring-2021/mit3_020s21_l07.pdf']
 },
 'pression-fluides':{
  question:'Deux fenêtres de réservoir sont à la même profondeur mais ne font pas la même taille. Pour mesurer la poussée de l’eau, faut-il comparer seulement leur profondeur ?',
  prediction:'Prédis si les surpressions et les forces nettes exercées sur les deux fenêtres seront égales. Explique séparément ce que pourrait changer la surface.',
  test:'Dans un dispositif virtuel, compare deux très petites fenêtres planes dont les centres sont à 0,25 m sous une même surface d’eau immobile. Leurs aires sont de 10 et 20 cm² ; la face extérieure est à la même pression atmosphérique que la surface de l’eau. Considère la surpression uniforme sur chacune.',
  result:'Résultats simulés, non mesurés : environ 2,45 kPa de surpression aux deux fenêtres. La force nette vaut environ 2,45 N sur la petite et 4,91 N sur la grande.',
  explanation:'La colonne d’eau impose une surpression qui dépend de la profondeur, pas de l’aire de la fenêtre. Avec ρ = 1 000 kg/m³, g = 9,81 m/s² et h = 0,25 m, le calcul Δp = ρgh donne 2 452,5 Pa. Un pascal est un newton par mètre carré. Comme l’atmosphère agit aussi à l’extérieur, c’est cette différence de pression qui intervient dans F ≈ Δp × A. Les aires de 10 et 20 cm² valent 0,0010 et 0,0020 m² : doubler l’aire double donc la force nette. Si la pression extérieure était différente, il faudrait changer le bilan ; pour une grande paroi, on tient compte de la variation de pression avec la profondeur.',
  trap:'Confondre une force en N et une pression en Pa, ou multiplier la pression absolue intérieure par l’aire en oubliant la face extérieure.',
  prerequisite:'Savoir convertir cm² en m² et interpréter 1 Pa comme 1 N/m².',
  source:['MIT OpenCourseWare · chapitre 1 : hydrostatique et pression de la colonne d’eau','https://ocw.mit.edu/courses/12-090-introduction-to-fluid-motions-sediment-transport-and-current-generated-sedimentary-structures-fall-2006/3e34a955bb11b113c29b172eeb7cb054_ch1.pdf']
 },
 'agitation-thermique':{
  question:'Dans une enceinte virtuelle à température uniforme, des particules légères et lourdes cohabitent. Partager la même température implique-t-il de partager la même vitesse typique ?',
  prediction:'Compare l’hélium et le néon à 300 K : qui a la plus grande vitesse quadratique moyenne, ou sont-elles égales ? Prédis aussi si leurs énergies de translation moyennes diffèrent.',
  test:'Simule un mélange dilué à l’équilibre, à 300 K. Compare l’hélium (masse par atome 6,64 × 10⁻²⁷ kg) et le néon (3,35 × 10⁻²⁶ kg). Relève les moyennes du modèle par espèce, non la vitesse d’un seul atome ; aucun gaz réel n’est nécessaire.',
  result:'Résultats simulés, non mesurés : les deux moyennes d’énergie valent environ 6,21 × 10⁻²¹ J par atome. Les vitesses quadratiques moyennes valent environ 1,37 × 10³ m/s pour He et 6,09 × 10² m/s pour Ne.',
  explanation:'Dans un mélange idéal monoatomique à l’équilibre, la même température fixe la même énergie cinétique moyenne de translation pour les deux espèces, selon ⟨Ec⟩ = 3kBT/2. En utilisant kB = 1,380649 × 10⁻²³ J/K et T = 300 K, on trouve environ 6,21 × 10⁻²¹ J par particule. Mais cette énergie est aussi m⟨v²⟩/2 : à énergie égale, une masse supérieure exige une valeur inférieure de ⟨v²⟩. La vitesse quadratique moyenne, racine de ⟨v²⟩, est donc plus faible pour le néon. Les vitesses individuelles varient et leurs distributions peuvent se recouvrir ; le calcul ne dit pas que tout atome d’hélium passe devant tout atome de néon. Il ne concerne ni des flux macroscopiques ni des gaz hors équilibre.',
  trap:'Assimiler température et vitesse unique, ou oublier la racine quand on passe de la moyenne des carrés à une vitesse.',
  prerequisite:'Relier énergie cinétique et vitesse, utiliser les kelvins et comparer des masses exprimées en kg.',
  source:['MIT OpenCourseWare · Cinétique des gaz, §29.4','https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/mit8_01scs22_chapter29.pdf#page=9']
 },
 'chaleur-changements':{
  question:'Une courbe de fusion reste parfois plate alors qu’un apport d’énergie se poursuit. Comment savoir si ce plateau vient d’une pause de l’apport ou d’un changement dans la matière ?',
  prediction:'À puissance reçue identique, compare des masses de glace de 20 g et 40 g déjà à 0 °C. Prédit ce qui change dans l’évolution de leur température et dans la durée du palier.',
  test:'Dans une simulation sans pertes, à pression voisine de la pression atmosphérique, injecte une puissance thermique constante de 10 W dans chacune des deux quantités fictives de glace initialement à 0 °C. Compare la température et la proportion fondue pendant l’apport ; aucun chauffage réel.',
  result:'Résultats simulés, non mesurés : à 0 °C pendant la coexistence des phases, la fusion complète demande environ 668 s (11,1 min) pour 20 g et 1 336 s (22,3 min) pour 40 g. La quantité liquide augmente tout au long du palier.',
  explanation:'Tant que glace et eau liquide coexistent à l’équilibre à cette pression, la température reste proche de 0 °C. L’énergie transférée ne cesse pas d’entrer : elle transforme une partie du solide en liquide. Pour 20 g de glace, Q = mLf = 0,020 kg × 334 000 J/kg = 6 680 J. À 10 W, soit 10 J/s réellement reçus dans la simulation, la durée vaut Q/P = 668 s. Pour 40 g, le besoin et la durée sont doubles. Avant le palier, de la glace initialement sous 0 °C devrait d’abord se réchauffer ; après lui, l’eau peut se réchauffer. Dans une expérience réelle, pertes, pression, gradients de température et inertie du capteur empêchent d’assimiler automatiquement la courbe au modèle.',
  trap:'Employer mcΔT pendant la fusion et conclure de ΔT = 0 que l’énergie reçue est nulle.',
  prerequisite:'Distinguer puissance et énergie, convertir g en kg et savoir que 1 W = 1 J/s.',
  source:['UCLA · D. Bauer, capacité thermique et transitions de phase','https://dbauer.physics.ucla.edu/5b/02-specific-heat-and-phase-changes/']
 },
 'thermodynamique-premier':{
  question:'Deux gaz virtuels reçoivent le même transfert thermique, mais l’un soulève un piston et l’autre est comprimé. Leur énergie interne évolue-t-elle de la même façon ?',
  prediction:'Dessine les flèches d’énergie pour chaque gaz. Compare leurs variations d’énergie interne en prenant le gaz seul comme système, sans supposer que chaleur reçue et travail reçu ont le même sens physique.',
  test:'Dans deux bilans virtuels, fixe la chaleur reçue à 80 J et suppose le système fermé, avec énergie macroscopique inchangée. Dans le scénario A, le gaz effectue 30 J de travail sur le piston ; dans le B, l’extérieur effectue 30 J de travail sur le gaz. N’utilise aucun montage réel.',
  result:'Bilans simulés, non mesurés : ΔU = +50 J dans le scénario A et +110 J dans le scénario B. Les 80 J de chaleur reçue sont identiques ; c’est le sens du travail qui change.',
  explanation:'La frontière choisie enferme le gaz, pas le piston ni l’extérieur. Compte positivement la chaleur reçue et le travail produit par le gaz. Le premier principe s’écrit alors ΔU = Q − W. Dans A, la chaleur apporte 80 J, tandis que le gaz cède 30 J en soulevant le piston : le bilan interne est +50 J. Dans B, l’extérieur fournit 30 J au gaz, donc W = −30 J ; soustraire cette valeur donne +110 J. Les deux transferts sont des énergies, en joules, et non des contenus stockés. Une autre convention peut ajouter un travail reçu ; on obtient les mêmes nombres si les signes sont cohérents. Si de la matière traversait la frontière, ce bilan fermé ne suffirait plus.',
  trap:'Écrire 80 + 30 à chaque fois parce que les deux valeurs sont positives dans l’énoncé, sans décider quel côté reçoit le travail.',
  prerequisite:'Délimiter le système et attribuer un signe à un échange qui traverse sa frontière.',
  source:['MIT OpenCourseWare · Jaramillo, cours 3 : variables de processus et premier principe','https://ocw.mit.edu/courses/3-020-thermodynamics-of-materials-spring-2021/mit3_020s21_l03.pdf']
 },
 'entropie-second':{
  question:'Un transfert fait perdre autant d’énergie à un réservoir qu’il en apporte à l’autre. Ce bilan suffit-il à décider lequel des deux sens peut se produire spontanément ?',
  prediction:'Dans une enceinte isolée du reste, envisage 60 J du thermostat à 350 K vers celui à 280 K, puis la même quantité en sens inverse. Prédis ce que chaque sens implique pour les deux bilans, énergie et entropie.',
  test:'Sur les deux thermostats virtuels de températures fixes, compare le bilan quand 60 J circulent du plus chaud au plus froid et quand le modèle inverse hypothétiquement le signe du transfert. N’ajoute ni appareil ni travail au bilan ; il s’agit d’un test de compatibilité théorique.',
  result:'Calculs simulés, non mesurés : dans les deux sens, le bilan énergétique du couple vaut 0 J. Pour 60 J du chaud vers le froid, ΔS totale ≈ +0,0429 J/K ; pour le sens inverse supposé, ≈ −0,0429 J/K.',
  explanation:'Le premier principe vérifie seulement que la chaleur perdue par un thermostat est reçue par l’autre. Le second demande aussi que l’entropie totale du couple isolé ne diminue pas. Pour 60 J cédés à 350 K, ΔSchaud = −60/350 ≈ −0,1714 J/K. Pour 60 J reçus à 280 K, ΔSfroid = +60/280 ≈ +0,2143 J/K. La contribution du plus froid l’emporte parce que la même énergie est divisée par une température plus petite, d’où une hausse de 0,0429 J/K. Intervertir les transferts inverse tous les signes et rend ce scénario incompatible avec un échange spontané isolé. Un réfrigérateur peut transférer du froid vers le chaud grâce à une autre frontière et à du travail fourni ; on doit alors refaire le bilan complet.',
  trap:'Annuler les deux variations d’entropie parce que les deux quantités de chaleur s’annulent, ou utiliser des degrés Celsius dans Q/T.',
  prerequisite:'Distinguer le système isolé de ses sous-systèmes, travailler en kelvins et interpréter un bilan signé.',
  source:['MIT OpenCourseWare · Heat Transfer and the Second Law, bilan d’entropie','https://ocw.mit.edu/courses/2-141-modeling-and-simulation-of-dynamic-systems-fall-2006/5b5774760fca05d98c89ba06b88808d0_heat_transfer.pdf']
 }
};
