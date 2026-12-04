/* Cycle I · Les questions précèdent le modèle. Valeurs construites, pas de mesures de terrain. */
const physicsInquiryCycle1={
 'intro-physique':{
  question:'Dans une maquette, deux pendules démarrent en même temps. Le fil du second fait quatre fois la longueur du premier. Si le premier fait dix allers-retours, combien le second aura-t-il eu le temps d’en faire ?',
  prediction:'Choisis un nombre approximatif et note pourquoi. Qu’est-ce que les deux essais doivent garder identique pour que la comparaison soit utile ?',
  test:'Dans le laboratoire virtuel, compare 0,20 m et 0,80 m sans changer la gravité. Un aller-retour se compte entre deux passages au même endroit dans le même sens. Compare les durées pour dix allers-retours, pas seulement le nombre affiché de la période.',
  result:'Résultats simulés à g = 9,81 m/s² : environ 0,90 s et 1,79 s pour un aller-retour, soit 9,0 s et 17,9 s pour dix. Pendant les dix allers-retours du pendule court, le long en fait environ cinq. Ces nombres sont des prédictions du modèle, pas des observations d’un pendule réel.',
  explanation:'Le pendule revient en bas deux fois par aller-retour, mais dans des sens opposés. On appelle période T le temps jusqu’au retour à la même position dans le même sens. Le modèle d’un fil léger portant une masse compacte, pour un départ près de la verticale, donne T = 2π√(L/g). Si seule la longueur L passe de 0,20 m à 0,80 m, elle est multipliée par quatre : comme elle est sous une racine carrée, la période double. À durée égale, le nombre d’allers-retours est donc divisé par deux. L’essai virtuel applique cette règle. Pour la mettre à l’épreuve dans le monde réel, il faudrait mesurer indépendamment les durées et examiner les écarts, notamment si l’amplitude augmente.',
  trap:'Compter deux traversées du milieu comme deux oscillations, ou traiter l’accord entre une formule et une simulation fondée sur elle comme une validation expérimentale.',
  prerequisite:'Diviser une durée totale par le nombre d’allers-retours ; une racine carrée de 4 vaut 2.',
  source:['OpenStax (Rice University) · University Physics 1, §15.4 « Pendulums »','https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums']
 },
 mesures:{
  question:'Comparer les mesures des appareils A et B',
  setup:'La pièce fait 15,0 cm d’après une mesure de référence indépendante. On mesure cette même pièce trois fois avec chaque appareil. Les données ci-dessous sont simulées, toutes en centimètres.',
  readings:[['Appareil A','15,3','15,3','15,3'],['Appareil B','14,9','15,0','15,1']],
  prompts:['Quel appareil donne les lectures les plus régulières ? Réponds A ou B.','Pour quel appareil la moyenne des trois lectures est-elle la plus proche de 15,0 cm ? Réponds A ou B.'],
  prediction:'Écris tes deux réponses dans la même case, en les numérotant 1 et 2. Explique chaque choix en une phrase. Tu peux choisir le même appareil deux fois.',
  test:'Fais deux comparaisons. 1. Pour chaque appareil, soustrais la plus petite lecture de la plus grande : tu obtiens l’étendue. 2. Additionne ses trois lectures et divise par trois. Soustrais ensuite la référence (15,0 cm) à cette moyenne.',
  result:'Appareil A : les lectures ne bougent pas (étendue 0,0 cm). Leur moyenne est 15,3 cm, soit 15,3 − 15,0 = +0,3 cm. Appareil B : les lectures bougent (étendue 15,1 − 14,9 = 0,2 cm). Leur moyenne est 15,0 cm, donc l’écart moyen est nul dans cet exemple.',
  explanation:'Un biais, c’est un décalage qu’on estime par rapport à une valeur connue. Imagine une règle qui ajoute toujours 3 mm : mesurer dix fois ne fera pas disparaître ces 3 mm. C’est le cas de A dans l’exemple : son biais vaut +0,3 cm ici, le signe + veut dire qu’il indique trop. La dispersion, elle, dit seulement si les lectures se tiennent ou s’éparpillent. A est donc plus régulier, et B plus proche de la référence en moyenne sur ces trois mesures. Une mesure isolée ne suffit pas à séparer les deux effets. Trois lectures ne prouvent pas non plus que B est sans biais à toutes les longueurs.',
  trap:'Confondre « toujours le même résultat » et « le bon résultat ». Le pas d’affichage de 0,1 cm ne garantit pas non plus une erreur inférieure à 0,1 cm.',
  prerequisite:'Pour une moyenne de trois lectures, additionne les trois nombres et divise par trois. 0,1 cm vaut 1 mm.',
  source:['BIPM/JCGM · Vocabulaire international de métrologie, §2.18 « Biais de mesure »','https://jcgm.bipm.org/vim/fr/2.18.html']
 },
 'maths-physicien':{
  question:'À la troisième seconde, deux patins passent devant la même marque à 5 m. Leurs traces se croisent sur le graphe. Ce croisement signifie-t-il qu’ils se déplacent à la même allure et dans le même sens ?',
  prediction:'Prends position. Sur la trace de chacun avant et après le croisement, de quelles informations aurais-tu besoin pour justifier ta réponse ?',
  test:'Place les points d’un relevé fictif sur des axes temps (s) et position (m). À 2, 3 et 4 s, le patin A est à 4, 5 et 6 m, et B à 7, 5 et 3 m. Dans ce modèle, relie les points de chaque patin par des segments droits. Compare les évolutions sur une même durée.',
  result:'Relevé simulé : de 2 à 4 s, A passe de 4 m à 6 m, soit +2 m en 2 s ; B passe de 7 m à 3 m, soit −4 m en 2 s. Les vitesses suivant l’axe valent +1 m/s pour A et −2 m/s pour B sur ces segments. Le point commun est seulement (3 s ; 5 m).',
  explanation:'Sur un graphique position–temps, l’ordonnée dit où se trouve le patin, pas sa vitesse. Pour trouver cette dernière, lis deux positions et soustrais ancienne à nouvelle : 6 − 4 = +2 m pour A. Divise par le temps écoulé, 4 − 2 = 2 s, pour obtenir +1 m/s. Pour B, (3 − 7)/2 = −2 m/s. Le signe négatif signifie qu’il avance vers les coordonnées décroissantes ; sa célérité est 2 m/s, supérieure à celle de A. Ce calcul donne d’abord une vitesse moyenne. Les traces rectilignes de l’exemple autorisent une vitesse constante dans le modèle choisi. Si la trace courbe ou si les points sont espacés, il faut regarder des intervalles plus courts pour estimer la vitesse instantanée.',
  trap:'Lire la hauteur commune de 5 m comme une vitesse, ou croire que −2 m/s est « plus lent » que +1 m/s parce que le nombre signé est plus petit.',
  prerequisite:'Sur un graphique, lire la grandeur et l’unité de chaque axe avant de comparer deux points.',
  source:['OpenStax (Rice University) · University Physics 1, §3.2 « Instantaneous Velocity and Speed »','https://openstax.org/books/university-physics-volume-1/pages/3-2-instantaneous-velocity-and-speed']
 },
 referentiels:{
  question:'Deux caméras filment la même boîte : celle vissée au chariot ne la voit jamais quitter le repère à 2 m ; celle fixée au sol annonce qu’elle a atteint la marque des 8 m. Comment vérifier si les deux films se contredisent ?',
  prediction:'Dessine ce que chaque caméra prend pour origine au départ et trois secondes plus tard. Dis quel fait tu chercherais dans les deux films avant de désigner une caméra fautive.',
  test:'Dans un relevé fictif, les axes des deux caméras sont parallèles et les origines coïncident à 0 s. Le chariot se déplace à +2 m/s par rapport au sol. À 3 s, utilise le laboratoire virtuel pour cette vitesse du repère et compare le résultat à la coordonnée de la boîte donnée par la caméra fixée au sol. Suis aussi la position du repère mobile à 0 s et 3 s.',
  result:'Résultats simulés : à 0 s, l’origine mobile est à 0 m et la boîte à 2 m dans le repère du sol. À 3 s, l’origine est à 6 m et la boîte à 8 m. La boîte se trouve à +2 m de l’origine mobile aux deux instants.',
  explanation:'Une coordonnée est une distance orientée à une origine, dans un référentiel. La caméra au sol voit l’origine du chariot avancer : +2 m/s × 3 s = +6 m. Pour savoir où elle place la boîte, elle ajoute les +2 m mesurés depuis cette origine : 6 + 2 = 8 m. La caméra embarquée soustrait au contraire la position du chariot : 8 − 6 = 2 m. Côté sol, la boîte gagne 6 m en 3 s, soit +2 m/s ; côté chariot, sa coordonnée ne bouge pas, donc 0 m/s. Ce calcul suffit pour des déplacements sur des axes parallèles orientés de la même façon, aux vitesses ordinaires ; une rotation ou un changement d’axe demande des précautions supplémentaires.',
  trap:'Comparer les nombres 2 et 8 sans préciser les origines, ou retrancher automatiquement les valeurs absolues même lorsque les axes ont été orientés différemment.',
  prerequisite:'Choisis le sens positif avant de lire les distances ; note « par rapport à » pour chacune des valeurs.',
  source:['OpenStax (Rice University) · University Physics 1, §4.5 « Relative Motion in One and Two Dimensions »','https://openstax.org/books/university-physics-volume-1/pages/4-5-relative-motion-in-one-and-two-dimensions']
 },
 'vitesse-acceleration':{
  question:'Deux points lumineux parcourent un écran avec le même nombre de mètres par seconde. L’un continue droit ; l’autre tourne autour d’un repère central. Peut-on dire qu’ils gardent tous les deux la même vitesse ?',
  prediction:'Indique ce que tu comparerais dans deux images prises à des instants proches. Ton verdict change-t-il selon ce que mesure précisément l’affichage ?',
  test:'Sur un schéma virtuel, compare deux flèches de déplacement sur des intervalles très courts. Les deux points ont une célérité de 1 m/s. Pour celui qui tourne sur un cercle de rayon 0,50 m, prends deux endroits séparés d’un quart de tour et dessine la flèche tangente à chacun. Dans les deux cas, respecte le sens du trajet.',
  result:'Exemple calculé, non mesuré : on peut avoir pour le point rectiligne deux vitesses identiques (+1 ; 0) m/s et, pour le point circulaire, (+1 ; 0) puis (0 ; +1) m/s. La célérité est 1 m/s partout, mais la seconde direction change. L’accélération du cercle uniforme vaut 2 m/s² vers le centre.',
  explanation:'La célérité est la norme du vecteur vitesse : elle donne la valeur en m/s, sans le sens. L’accélération mesure la variation du vecteur vitesse par unité de temps. Dans le mouvement droit du test, les deux flèches sont identiques ; la variation est nulle. Dans le virage, elles ont la même longueur mais pointent différemment : leur différence n’est pas nulle. Pour un cercle parcouru à célérité constante, l’accélération instantanée pointe vers le centre et sa norme vaut v²/r. Avec 1 m/s et 0,50 m, (1 m/s)² ÷ 0,50 m = 2 m/s². Cette formule ne vaut pas telle quelle pour un virage de rayon variable où la célérité change aussi ; il faut alors examiner les composantes de l’accélération.',
  trap:'Confondre une accélération avec un gain de célérité : le compteur peut rester constant alors que la trajectoire change de direction.',
  prerequisite:'Une flèche représente une valeur, une direction et un sens ; deux flèches de même longueur ne sont pas forcément égales.',
  source:['OpenStax (Rice University) · University Physics 1, §4.4 « Uniform Circular Motion »','https://openstax.org/books/university-physics-volume-1/pages/4-4-uniform-circular-motion']
 },
 'prevoir-mouvement':{
  question:'Un tapis de tri virtuel transporte un colis. Après un signal, le tapis garde son allure un court instant, puis freine jusqu’à l’arrêt. Le colis parcourra-t-il plus ou moins de 20 cm après le signal ?',
  prediction:'Fais une première estimation et indique les deux durées qu’il faudrait mesurer. Pourrait-on trancher en connaissant seulement l’allure au départ ?',
  test:'Dans un scénario fictif, l’allure vaut +0,40 m/s à l’instant du signal et reste constante 0,30 s. Ensuite, elle baisse régulièrement de 0,80 m/s à chaque seconde jusqu’à zéro, sans marche arrière. Dessine vitesse et temps sur deux axes, repère quand le freinage commence et sépare les deux parties de la trace.',
  result:'Résultat calculé, pas mesuré : 0,12 m avant le freinage, puis 0,10 m pendant le freinage ; total 0,22 m, soit 22 cm. Arrêt 0,80 s après le signal (0,30 s d’attente + 0,50 s de freinage).',
  explanation:'D’abord, le colis roule à vitesse constante : 0,40 m/s × 0,30 s = 0,12 m. Au début du freinage, il reste 0,40 m/s à perdre. Avec une variation régulière de −0,80 m/s chaque seconde, cela prend 0,40 ÷ 0,80 = 0,50 s. La vitesse descend en ligne droite jusqu’à zéro ; sa moyenne vaut 0,20 m/s sur ce seul intervalle. Le déplacement de freinage vaut donc 0,20 m/s × 0,50 s = 0,10 m. Le total est 0,22 m. Sur le graphe, on peut vérifier en additionnant les aires du rectangle et du triangle. La loi de freinage s’arrête à vitesse nulle : prolonger la droite ferait repartir le colis en arrière sans justification.',
  trap:'Multiplie-t-on la vitesse initiale par les 0,80 s ? Ce serait supposer qu’elle ne baisse jamais. À l’inverse, n’utiliser que le triangle oublierait le trajet avant freinage.',
  prerequisite:'Une aire sur un graphique vitesse–temps donne un déplacement signé : s × m/s = m.',
  source:['OpenStax (Rice University) · University Physics 1, §3.4 « Motion with Constant Acceleration »','https://openstax.org/books/university-physics-volume-1/pages/3-4-motion-with-constant-acceleration']
 }
};
