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
  'Le rapport impose la relation des vitesses du modèle ; le rendement dépend de l’énergie effectivement dissipée au régime considéré, pas du nombre de dents seul.'
 ],
 'axes-roulements':[
  'Un axe idéal qui porte un petit présentoir peut-il faire réagir l’un de ses appuis dans le sens opposé aux efforts habituels ?',
  'Dessine les efforts supposés vers le haut et prédis lequel risque de changer de signe si la charge est déplacée au-delà du dernier appui.',
  'Modèle fictif sans matériel : appui A à 0,00 m, appui B à 0,12 m, poids de l’axe négligé. Une charge verticale de 8 N se place d’abord à x=0,06 m, puis à x=0,15 m. A et B sont supposés pouvoir reprendre les signes calculés pour tester la cohérence du modèle.',
  'Au centre, les réactions valent 4 N chacune. Hors de l’intervalle, le bilan autour de A donne R_B×0,12 = 8×0,15, donc R_B=10 N puis R_A=−2 N. La somme algébrique reste 8 N ; l’appui A doit alors agir vers le bas pour cet équilibre. Un contact qui pousse seulement vers le haut ne pourrait pas réaliser le bilan et pourrait se décoller. Ce seul calcul ne dimensionne ni un roulement, ni un assemblage réel.',
  'Une petite maquette de règle posée sur deux cales bascule quand un poids quitte l’intervalle. Quel changement de modèle faut-il faire avant de calculer à nouveau ?',
  'D’abord identifier si l’une des cales perd le contact ; ensuite ne plus lui attribuer une réaction dans le mauvais sens. L’état d’équilibre à deux appuis n’est alors plus valable. On peut rechercher une configuration sans décollement à partir du poids propre et des positions, plutôt que forcer une réaction inaccessible.',
  'Une réaction d’appui négative est-elle toujours une erreur arithmétique ?',
  'Non. Elle dit que l’effort exigé est opposé au sens choisi. Vérifier si l’appui réel peut reprendre ce signe ; dans le cas contraire les hypothèses du schéma changent.'
 ],
 'moteurs-et-point-de-service':[
  'Deux entraînements virtuels affichent le même couple maximal. Ce label suffit-il pour que le plateau d’exposition tourne au même rythme sous charge ?',
  'Nomme deux grandeurs à vérifier ensemble et les conditions dont une courbe d’entraînement peut dépendre.',
  'Données fictives, aucune machine : le plateau doit fournir 0,20 N·m à 12 rad/s. À cette vitesse et en régime continu, la courbe virtuelle donne 0,18 N·m pour A et 0,23 N·m pour B. Les deux fiches annoncent 0,60 N·m à l’arrêt.',
  'Le besoin mécanique vaut 0,20×12 = 2,40 W. À la vitesse requise, A ne fournit que 2,16 W et B peut atteindre 2,76 W dans ces conditions fictives. Leur couple à l’arrêt, où la puissance mécanique est nulle, ne départage pas le point demandé. Les courbes ne prouvent ni le comportement au démarrage, ni la marge thermique d’un montage complet ; charge, rendement et durée peuvent modifier l’évaluation.',
  'Un instrument d’exposition doit parfois tourner plus lentement avec un frottement supérieur. Peut-on classer deux dispositifs en comparant leur seule puissance maximale ?',
  'Non. Rechercher la paire couple–vitesse nécessaire à chaque condition, puis la marge à ce point dans la courbe au régime applicable. Deux produits de même puissance maximale peuvent atteindre leur maximum à des vitesses différentes. Les temps de fonctionnement et la dissipation doivent être considérés à part.',
  'Pourquoi un couple élevé à vitesse nulle ne garantit-il aucune puissance mécanique utile à cette vitesse ?',
  'La puissance rotative est le produit du couple et de la vitesse angulaire. Le produit est nul à l’arrêt, même si le couple peut être important.'
 ],
 'statique-flexion':[
  'Une étagère pédagogique est appuyée de part et d’autre. Si on rapproche le même objet d’un appui, que changent les efforts que reprend chacun ?',
  'Dessine les actions sur l’étagère et prédis l’effet du déplacement sur chaque appui. Quel contrôle utiliserais-tu pour vérifier tes résultats ?',
  'Modèle fictif sans matériel : étagère horizontale de portée 0,40 m, poids propre négligé, charge 20 N à 0,10 m de A puis à 0,30 m de A. Les deux positions sont entre les appuis.',
  'Le moment autour de A donne R_B = 20x/0,40. Dans la première position, R_B=5 N et R_A=15 N ; dans la seconde on inverse 5 et 15 N. Les réactions totalisent 20 N dans les deux cas, mais cette seule somme ne suffit pas à les répartir : la conservation des moments ferme le bilan. Déterminer ces actions ne donne pas la flèche de l’étagère, qui demande notamment sa rigidité géométrique et celle du matériau.',
  'Deux lattes d’essai ont la même matière et la même section rectangulaire ; une est tournée pour que sa plus grande dimension devienne verticale. Comment départager une différence de rigidité d’une différence de réaction d’appui ?',
  'Maintenir les mêmes appuis et charge centrée. Les réactions théoriques restent identiques par symétrie, tandis que le moment quadratique de la section dépend du sens de flexion ; la latte placée haute peut fléchir moins. Comparer les flèches dans un modèle élastique, sans en déduire à lui seul la résistance ultime.',
  'Changer la section d’une poutre simplement appuyée modifie-t-il nécessairement les réactions si charges et positions sont inchangées ?',
  'Non dans le modèle statiquement déterminé, poids propre inchangé ou négligé : les réactions viennent de l’équilibre. La géométrie peut en revanche changer rigidité et flèche.'
 ]
}});
