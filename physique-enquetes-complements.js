const physicsInquiryExtras={
 puissance:{
  question:'La personne qui monte le plus vite a-t-elle forcément fourni plus d’énergie utile ?',
  setup:'Deux personnes de 60 kg gagnent chacune 3,0 m de hauteur en 12 s au total, pause comprise. Une seule fait une pause. Prends g = 9,81 m/s². On compare uniquement la puissance utile associée au gain de hauteur, pas la dépense du corps.',
  prediction:'Compare l’énergie associée à la hauteur gagnée et la puissance moyenne sur l’ensemble du trajet. Quel renseignement manque pour comparer les maximums de puissance ?',
  test:'Dans un cas numérique, suivre seulement le déplacement vertical de chacun. Pour comparer une moyenne sur tout le trajet, inclure la pause. Pour comparer des pics, regarder ce qui se passe sur des fenêtres de temps plus courtes.',
  result:'Données simulées : 60 kg, 3 m et 12 s pour les deux. La hausse d’énergie potentielle est d’environ 1 766 J, donc la puissance utile moyenne associée à la hauteur vaut environ 147 W. Le maximum instantané n’est pas déterminé par ces données.',
  explanation:'La hausse d’énergie potentielle dépend de la masse et du changement de hauteur, pas de l’ordre dans lequel on a parcouru les marches. Ici, 60 × 9,81 × 3 donne environ 1 766 joules. Sur douze secondes, cela représente 147 joules par seconde en moyenne. Pendant une pause, la puissance liée à la montée du centre de masse est nulle, mais le corps peut continuer à dépenser de l’énergie. Reprendre plus vite peut augmenter la puissance utile instantanée. Pour la calculer, il faut une vitesse verticale au cours du temps, pas uniquement un chronomètre final. Ce modèle ne donne pas une dépense métabolique.',
  trap:'Confondre joules (combien) et watts (à quel rythme), ou lire une moyenne comme un maximum.',
  prerequisite:'Diviser une énergie par une durée donne des joules par seconde. Relire le rôle de la hauteur dans l’énergie potentielle.',
  source:['OpenStax · puissance','https://openstax.org/books/university-physics-volume-1/pages/7-4-power']
 },
 moments:{
  question:'Pourquoi une tablette repose-t-elle plus fort sur un support si les livres ne pèsent pas plus ?',
  setup:'Tablette immobile, deux appuis à 50 cm l’un de l’autre. Une pile exerce un poids vertical de 10 N. Compare la pile au milieu puis immobile à 10 cm de l’appui gauche. On ne compte que l’effet supplémentaire de la pile, pas le poids propre de la tablette.',
  prediction:'Après avoir déplacé la pile et l’avoir reposée, prédis ce que montreront deux capteurs placés sous les supports. La somme de leurs indications supplémentaires change-t-elle ?',
  test:'Sur un schéma virtuel, placer deux appuis distants de 50 cm, puis une charge de 10 N à 10 cm de l’appui gauche. Comparer à la charge au milieu. Ne prendre en compte que les forces supplémentaires dues à la pile.',
  result:'Calcul du modèle : charge au milieu, 5 N par appui ; charge à 10 cm de gauche, 8 N à gauche et 2 N à droite. La somme reste 10 N.',
  explanation:'La pile n’a pas gagné de poids. Elle a changé la distance qui sépare la ligne de son poids des appuis. Autour de l’appui gauche, elle produit un moment de 10 × 0,10 = 1,0 N·m ; le soutien de droite doit produire un moment opposé en agissant à 0,50 m, soit une force supplémentaire de 2 N. Le bilan vertical laisse donc 8 N à gauche. Si la tablette bascule ou qu’un appui perd le contact, on doit refaire le bilan avec les appuis réellement actifs. La somme des forces et la somme des moments répondent à deux questions différentes.',
  trap:'Partager le poids en deux par réflexe, sans vérifier où la charge est appliquée.',
  prerequisite:'Le moment dépend du bras perpendiculaire entre le point choisi et la ligne de la force.',
  source:['OpenStax · conditions d’équilibre','https://openstax.org/books/university-physics-volume-1/pages/12-1-conditions-for-static-equilibrium']
 },
 'induction-rotation':{
  question:'Une bobine peut-elle tourner sans produire de tension induite ?',
  setup:'Une spire dans un champ uniforme, avec une orientation de référence fixée. Dans le premier cas, elle tourne autour d’un axe parallèle au champ : l’angle entre champ et normale ne change pas. Dans le second, le flux décroît de +0,004 Wb à 0 en 0,02 s.',
  prediction:'Imagine une boucle mise en rotation. Dans un premier montage son angle avec le champ ne change pas ; dans le second, il change. Prédis ce qui distingue les deux courbes de tension.',
  test:'Dans une simulation avec champ uniforme, faire tourner une spire autour d’un axe parallèle au champ, puis autour d’un axe qui fait varier l’angle de la normale. Suivre la valeur du flux en même temps que celle de la tension.',
  result:'Calcul idéal : flux constant dans le premier cas, tension nulle. Dans le second, un flux passant de +0,004 Wb à 0 en 0,02 s donne une tension moyenne signée de +0,20 V pour l’orientation fixée.',
  explanation:'Le flux indique combien de champ traverse la surface orientée, pas la vitesse de rotation à elle seule. On calcule Φ = BA cos θ, θ étant l’angle de la normale avec le champ. Un changement de signe du flux ou de sa variation ne relève donc pas de la même question. Dans le second cas, la variation est négative et le signe de Faraday donne une tension moyenne positive avec l’orientation choisie. Dans le premier, la boucle bouge mais Φ reste fixe et la tension induite idéale est nulle. Changer les bornes de mesure inverse le signe lu sans modifier la variation physique de flux.',
  trap:'Conclure que toute rotation doit induire une tension sans examiner la géométrie.',
  prerequisite:'Identifier la direction perpendiculaire à la surface et distinguer un niveau d’une variation.',
  source:['OpenStax · loi de Faraday','https://openstax.org/books/university-physics-volume-2/pages/13-1-faradays-law']
 },
 'champs-et-courant':{
  question:'Si la force magnétique sur un fil est trop faible pour être détectée, faut-il conclure que le champ est absent ?',
  setup:'Segment de fil de 5 cm, courant de 0,10 A, champ uniforme de 0,02 T. Compare les angles 0°, 30° et 90° entre le sens du courant et le champ. L’orientation seule change dans le modèle ; on compare la force magnétique sur ce seul segment.',
  prediction:'Une première lecture de force est nulle. Dans la simulation, comment vérifier si l’orientation explique cette lecture ? L’immobilité du fil permet-elle, à elle seule, de trancher ?',
  test:'Faire pivoter un segment droit dans un champ uniforme en gardant sa longueur et son courant. Afficher la force calculée à 0°, 30° et 90° entre le fil et le champ.',
  result:'Modèle : aucune force à 0°, la moitié du maximum à 30°, le maximum à 90°. Pour 0,02 T, 0,10 A et 5 cm, le maximum vaut 0,10 mN.',
  explanation:'Dans ce modèle, la force due au champ est perpendiculaire à la fois au courant et au champ. Sa norme vaut BIL sin θ. Il faut donc convertir 5 cm en 0,05 m avant le calcul, puis orienter le segment. Si les deux directions sont parallèles, sin θ vaut zéro même pour un champ non nul. À courant identique, la variation avec l’angle appuie l’explication géométrique. Un support peut empêcher le fil de bouger même si la force magnétique est non nulle. Si aucune force n’est détectée par le capteur, le champ peut être nul mais le capteur peut aussi être trop peu sensible.',
  trap:'Confondre la force sur un segment avec la force totale sur le circuit, ou prendre une valeur nulle pour une preuve unique.',
  prerequisite:'Le sinus vaut zéro à 0°, 0,5 à 30° et un à 90° ; l’angle se mesure entre les deux directions données.',
  source:['OpenStax · force sur un conducteur','https://openstax.org/books/university-physics-volume-2/pages/11-4-magnetic-force-on-a-current-carrying-conductor']
 }
};
