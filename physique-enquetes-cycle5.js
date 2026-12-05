/* Cycle V : expériences de pensée et calculs simulés, sans montage électrique. */
const physicsInquiryCycle5={
 'charges-coulomb':{
  question:'Sur deux charges de signes opposés, la force exercée sur la charge de plus grande valeur absolue est-elle plus forte ? Et que change réellement un doublement de la distance ?',
  setup:'Deux charges ponctuelles immobiles dans le vide : +1 µC à gauche et −2 µC à droite. Compare 0,30 m et 0,60 m, avec k ≈ 9,0 × 10⁹ N·m²/C² et 1 µC = 10⁻⁶ C. Aucun autre champ n’est pris en compte.',
  prediction:'Sur deux points alignés, dessine la flèche de force sur chaque charge. Note le rapport des deux intensités, puis prévois le rapport entre les intensités à 0,30 m et à 0,60 m. Justifie chaque choix.',
  test:'Dans un modèle papier ou sur écran, place une charge +1 µC à gauche et une charge −2 µC à droite. Compare les flèches et les intensités à 0,30 m, puis à 0,60 m, sans changer les charges. Aucune charge n’est produite ou manipulée.',
  result:'Résultats simulés : à 0,30 m, la charge de gauche subit une force de 0,20 N vers la droite, et celle de droite une force de 0,20 N vers la gauche. À 0,60 m, les deux intensités valent environ 0,050 N ; les directions ne changent pas.',
  explanation:'La loi de Coulomb contient le produit des deux charges : une force ne dépend pas de la seule charge qui la subit. Pour l’intensité, on prend la valeur absolue de ce produit : 9,0 × 10⁹ × 2,0 × 10⁻¹² / 0,30² ≈ 0,20 N. Doubler la distance multiplie le dénominateur par quatre ; les forces diminuent donc d’un facteur quatre. Les signes opposés donnent des forces attractives, dirigées l’une vers l’autre. Ce sont deux forces opposées sur deux corps distincts, non deux forces à additionner sur un seul corps. Le calcul suppose deux charges ponctuelles fixes dans le vide, sans autre source de champ ; il ne prédit pas, à lui seul, leurs accélérations.',
  trap:'Confondre valeur de la charge et force subie, ou annuler les deux forces comme si elles s’appliquaient au même objet.',
  prerequisite:'Convertir les microcoulombs en coulombs ; distinguer module et sens d’un vecteur et revoir les actions réciproques.',
  source:['OpenStax · University Physics 2, §5.3, loi de Coulomb','https://openstax.org/books/university-physics-volume-2/pages/5-3-coulombs-law']
 },
 'champ-potentiel':{
  question:'Si on change le zéro du potentiel, change-t-on la variation d’énergie d’une charge ? Et si on change plutôt le signe de la charge ?',
  setup:'Le trajet va de A (2 V) à B (6 V) dans un champ électrostatique. Utilise successivement une charge de +3 µC et de −3 µC, puis ajoute 10 V aux deux potentiels sans changer le champ ni le trajet. 1 V = 1 J/C.',
  prediction:'Remplis un tableau de signes pour le trajet A → B : variation de potentiel, variation d’énergie et travail électrique. Compare une charge positive, une charge négative et un nouveau zéro de potentiel.',
  test:'Sur un schéma virtuel, fixe A à 2 V et B à 6 V. Compare le même trajet imposé pour q = +3 µC puis q = −3 µC. Recommence après avoir ajouté 10 V aux deux valeurs du potentiel, sans modifier le champ ni le trajet. Aucun circuit ni déplacement électrique réel.',
  result:'Résultats simulés : le trajet correspond à ΔV = +4 V avec les deux zéros. Pour +3 µC, ΔEₚ = +12 µJ et le travail électrique vaut −12 µJ ; pour −3 µC, ΔEₚ = −12 µJ et le travail vaut +12 µJ.',
  explanation:'On soustrait d’abord le potentiel du départ à celui de l’arrivée : 6 − 2 = 4 V. Ajouter 10 V aux deux potentiels donne 16 − 12 = 4 V ; ce choix de référence n’a donc aucun effet sur le bilan. L’énergie potentielle varie de qΔV : +3 µC × 4 V donne +12 µJ, car 1 V = 1 J/C. Remplacer la charge par −3 µC inverse ce signe sans modifier le champ électrique imposé ni ΔV. Le travail de la force électrostatique vaut −ΔEₚ : les signes sont opposés. Le trajet est imposé dans un champ électrostatique ; on ne déduit pas de ce seul bilan le sens du mouvement spontané.',
  trap:'Prendre V de départ ou V d’arrivée pour ΔV, ou supposer qu’une hausse de potentiel augmente l’énergie de toute charge.',
  prerequisite:'Calculer une différence arrivée − départ et distinguer charge, énergie potentielle, travail et référence additive.',
  source:['OpenStax · University Physics 2, §7.2, potentiel et différence de potentiel','https://openstax.org/books/university-physics-volume-2/pages/7-2-electric-potential-and-potential-difference']
 },
 'courant-resistance':{
  question:'Deux éléments virtuels laissent passer le même courant sous 3 V. Ce seul point suffit-il à prévoir le courant sous 6 V ?',
  setup:'Relevés fictifs : à 3 V, A et B conduisent chacun 25 mA. À 6 V, A conduit 50 mA et B conduit 40 mA. Compare ces couples tension–courant à un modèle proportionnel. 1 mA = 0,001 A.',
  prediction:'Note ce qu’un modèle à résistance constante prédit sous 6 V, puis indique la comparaison qui te permettrait de décider si chacun des deux éléments suit ce modèle. Distingue ampères et milliampères.',
  test:'On compare uniquement deux séries fictives sur écran. Utilise les relevés de l’énoncé : compare les rapports U/I aux deux points pour chacun des éléments. Aucun montage ni raccordement au secteur.',
  result:'Données simulées : sous 3 V, A et B laissent chacun passer 25 mA. Sous 6 V, A laisse passer 50 mA et B 40 mA. Les rapports U/I valent 120 Ω aux deux points pour A ; ils passent de 120 à 150 Ω pour B.',
  explanation:'Une relation de proportionnalité doit conserver le rapport U/I lorsqu’on change la tension. À 3 V, 25 mA valent 0,025 A ; on trouve 3/0,025 = 120 Ω pour les deux éléments. À 6 V, A respecte la prédiction de 50 mA du modèle à 120 Ω. En revanche, pour B, 6/0,040 = 150 Ω : le modèle à résistance constante ne décrit pas ses deux points. Le rapport calculé à un point ne doit pas être extrapolé sans contrôle. Deux points compatibles avec une résistance constante ne démontrent pas que toute la courbe est une droite. Les valeurs sont fictives et ne permettent pas d’attribuer l’écart de B à un mécanisme précis, comme un échauffement.',
  trap:'Choisir la même résistance pour les deux éléments sur la seule foi d’un point, ou diviser des volts par une valeur en mA en l’appelant directement des ohms.',
  prerequisite:'Convertir 25 mA en ampères ; savoir reconnaître une proportionnalité entre deux grandeurs.',
  source:['OpenStax · University Physics 2, §9.4, loi d’Ohm et domaine ohmique','https://openstax.org/books/university-physics-volume-2/pages/9-4-ohms-law']
 },
 'kirchhoff-circuits':{
  question:'Dans un réseau parallèle, si une branche s’ouvre, est-ce le courant de l’autre qui change, ou seulement celui fourni au réseau ?',
  setup:'Source idéale de tension : 6 V. Deux branches en parallèle relient les mêmes nœuds, l’une avec 100 Ω, l’autre avec 300 Ω. Compare le circuit fermé puis le circuit où seule la branche de 300 Ω est ouverte.',
  prediction:'Repère les deux nœuds communs, puis prédis avant/après les variations du courant de chaque branche et du courant total. Explique le rôle attribué à la source.',
  test:'Sur un schéma simulé de source idéale 6 V, avec une branche de 100 Ω et une de 300 Ω en parallèle, relever la tension et le courant de chaque branche. Ouvrir seulement la branche de 300 Ω dans le modèle, puis refaire les bilans. Aucun circuit réel.',
  result:'Résultats simulés : avant ouverture, la branche 100 Ω conduit 60 mA, la branche 300 Ω 20 mA, et la source fournit 80 mA. Après ouverture, elles conduisent respectivement 60 mA et 0 mA ; le total tombe à 60 mA et la tension de la branche intacte reste 6 V.',
  explanation:'Les deux branches sont reliées aux mêmes nœuds. La source idéale maintient entre eux 6 V, même quand une branche est ouverte. La maille de la branche intacte donne alors 6 V − 100 Ω × I₁ = 0, donc I₁ = 0,060 A. Avant ouverture, I₂ = 6 V / 300 Ω = 0,020 A ; après ouverture, aucun chemin fermé ne subsiste dans cette branche et I₂ = 0. Le bilan au nœud donne un courant fourni de 80 puis 60 mA, et non une redistribution qui conserverait 80 mA. Dans un système réel, la tension de la source peut changer avec la charge. L’absence de changement dans la branche intacte caractérise ici l’hypothèse de tension idéale.',
  trap:'Supposer que la source conserve le courant total quand on l’a définie comme source idéale de tension ; ne pas confondre branche ouverte et branche court-circuitée.',
  prerequisite:'Appliquer U = RI ; repérer des branches partageant les mêmes nœuds et convertir les ampères en mA.',
  source:['OpenStax · University Physics 2, §10.3, lois de nœud et de maille','https://openstax.org/books/university-physics-volume-2/pages/10-3-kirchhoffs-rules']
 },
 'champs-magnetiques':{
  question:'Une particule chargée se déplace dans un champ magnétique uniforme : que peut-on prévoir séparément pour sa direction et sa rapidité ?',
  setup:'Charge +2 µC, rapidité 100 m/s, champ magnétique uniforme de 0,50 T vers le nord. Compare une vitesse initiale vers le nord (0°) et vers l’est (90°). Pas de champ électrique ni d’autre force dans le modèle.',
  prediction:'Prends un axe dans le sens du champ. Dessine la vitesse et la force à l’instant initial, puis indique ce que tu prédis séparément pour la composante parallèle au champ, la direction et la rapidité.',
  test:'Dans une simulation conceptuelle, comparer deux trajectoires sans champ électrique : une charge de +2 µC se déplace à 100 m/s dans un champ uniforme de 0,50 T. Sa vitesse fait d’abord 0°, puis 90° avec le champ. Comparer les flèches instantanées et la rapidité. Aucune bobine ni particule réelle.',
  result:'Résultats simulés : à 0°, la force magnétique est nulle et la trajectoire reste rectiligne. À 90°, la force initiale vaut 100 µN vers le haut et courbe la trajectoire. Dans les deux cas, la rapidité reste 100 m/s.',
  explanation:'Le module de la force vaut |q|vB sin θ. À 0°, le sinus s’annule. À 90°, il vaut 1 : 2 × 10⁻⁶ C × 100 m/s × 0,50 T = 1,0 × 10⁻⁴ N, soit 100 µN. Pour une charge positive, le produit vectoriel vitesse vers l’est × champ vers le nord pointe vers le haut au départ. Cette force n’est pas nulle, mais elle reste perpendiculaire à la vitesse instantanée. Sa puissance est donc nulle : elle dévie le vecteur vitesse sans changer l’énergie cinétique ni la rapidité. La force est aussi perpendiculaire au champ, donc ne change pas la composante de la vitesse parallèle à celui-ci. Ce bilan suppose un champ magnétique uniforme imposé et aucune autre force ; en présence d’un champ électrique, le bilan du travail pourrait être différent.',
  trap:'Croire qu’une force non nulle augmente nécessairement la rapidité, ou qu’un travail nul impose une force nulle.',
  prerequisite:'Distinguer vecteur vitesse et rapidité ; reconnaître qu’un produit scalaire est nul entre vecteurs perpendiculaires.',
  source:['OpenStax · University Physics 2, §11.3, mouvement d’une charge en champ magnétique','https://openstax.org/books/university-physics-volume-2/pages/11-3-motion-of-a-charged-particle-in-a-magnetic-field']
 },
 'induction-ondes-em':{
  question:'Le flux magnétique augmente puis retrouve sa valeur de départ. Le signal est-il nul tout le temps, ou seulement quand on en calcule une certaine moyenne ?',
  setup:'20 spires et une orientation fixe. Le flux par spire monte régulièrement de 0 à +0,002 Wb en 0,10 s, puis redescend régulièrement à 0 en 0,10 s, sans palier. On compare deux moyennes sur les 0,20 s.',
  prediction:'Dessine la trace signée que tu attends pendant l’aller puis le retour. Indique la différence éventuelle entre la moyenne de cette trace et la moyenne de sa valeur absolue sur toute la durée.',
  test:'Simulation sans montage : choisir une orientation fixe pour 20 spires virtuelles. Faire croître uniformément le flux par spire de 0 à +0,002 Wb pendant 0,10 s, puis le faire revenir uniformément à 0 en 0,10 s, sans palier. Lire séparément les deux phases, puis faire les deux moyennes sur 0,20 s.',
  result:'Résultats simulés : avec l’orientation fixée, la lecture est −0,40 V à l’aller, +0,40 V au retour (hors changement idéal de pente). Moyenne signée sur 0,20 s : 0 V. Moyenne de la valeur absolue sur le même intervalle : 0,40 V.',
  explanation:'Pour une orientation fixée, la loi de Faraday donne la force électromotrice (f.é.m.) signée autour du contour, en volts, à partir de la variation du flux : ℰ = −N dΦ/dt. À l’aller, la pente vaut +0,002/0,10 = +0,020 Wb/s ; avec 20 spires, on obtient −0,40 V. Au retour, la pente s’inverse et le signal vaut +0,40 V. Les deux phases durent autant : les valeurs opposées s’annulent dans la moyenne signée. En revanche, la valeur absolue vaut 0,40 V à chacune des deux phases : sa moyenne n’est pas nulle. L’égalité entre flux initial et final garantit la moyenne signée nulle dans ce modèle, pas un signal identiquement nul. Le calcul porte sur un contour soumis à un flux imposé ; il ne décrit pas la propagation d’une onde libre.',
  trap:'Prendre la valeur absolue après avoir moyenné pour calculer la moyenne des modules ; oublier de fixer l’orientation ou de préciser l’intervalle.',
  prerequisite:'Lire la pente d’un graphe et calculer la moyenne temporelle de deux phases ; distinguer une grandeur signée de son module.',
  source:['OpenStax · University Physics 2, §13.1, loi de Faraday','https://openstax.org/books/university-physics-volume-2/pages/13-1-faradays-law']
 }
};
