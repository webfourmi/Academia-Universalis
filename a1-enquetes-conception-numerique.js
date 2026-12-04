registerA1Inquiry({
 'conception-numerique':{
  chassis:[
   'En élargissant une boîte d’atelier, deux fixations de son séparateur s’éloignent alors qu’elles devaient rester à distance constante. Qui faut-il corriger : les valeurs inscrites ou le lien qui les fait bouger ?',
   'Sur un croquis, indique les mesures que la largeur est autorisée à changer et celles qui doivent rester identiques.',
   'Maquette virtuelle : le bac passe de 60 à 80 mm de large. La paire de trous du séparateur doit rester à 20 mm d’entraxe, centrée sur la même médiane. Le premier modèle fixe les trous à un tiers et deux tiers de la largeur.',
   'Le modèle au tiers donne un entraxe de 20 mm pour 60 mm, mais 80/3 ≈ 26,7 mm pour la nouvelle largeur. Il faut relier les deux centres à la médiane de la boîte avec des décalages de −10 et +10 mm, plutôt qu’à des fractions de largeur. La vérification virtuelle contrôle une relation géométrique ; elle ne mesure ni les trous ni le jeu de pièces fabriquées.',
   'Sur un présentoir fictif, deux supports gardent la même distance l’un de l’autre, mais tout leur ensemble doit rester à 15 mm du bord gauche quand le socle s’élargit. Que changer dans le modèle ?',
   'Référencer l’ensemble au bord gauche et lui donner un décalage indépendant de 15 mm. Contraindre séparément l’écartement interne. Faire varier la largeur et vérifier les deux mesures : centrer sur le socle ferait glisser l’ensemble.',
   'Un dessin numérique est entièrement contraint. Est-ce une preuve qu’il préserve les bonnes relations si une cote change ?',
   'Non. La résolution des degrés de liberté garantit une définition, pas l’intention. Modifier une cote et comparer les dimensions fonctionnelles au cahier d’exigences.'
  ],
  'cao-cotation':[
   'Le siège d’une étiquette doit rester à 5 mm du bord quand une plaque allonge. Le modèle garde pourtant le trou à la même coordonnée absolue. Ces deux demandes peuvent-elles coexister ?',
   'Choisis d’abord le bord qui sert réellement à monter l’étiquette, et repère ce qui doit bouger quand la plaque change.',
   'Maquette virtuelle : plaque de 40 mm puis 55 mm de longueur, origine fixe au bord gauche, fixation demandée à 5 mm du bord droit. Le modèle a figé le centre à 35 mm de l’origine.',
   'Pour la première longueur, le trou est à 40 − 35 = 5 mm du bord droit. Pour 55 mm il est à 20 mm du bord : la cote absolue n’exprime plus la fonction. Il faut contraindre le centre à longueur moins 5 mm, qui donne 50 mm dans le deuxième modèle. Confirmer sur le dessin et l’esquisse ; la précision de fabrication demande un contrôle distinct.',
   'Une porte-étiquette fictive est retournée pour une version miroir. Le fabricant veut conserver le côté repère indiqué sur le dessin. Quel contrôle évite de mirer la mauvaise cote ?',
   'Marquer la face de référence et l’origine sur les deux vues, puis contrôler la distance mesurée depuis cette face après symétrie. Le modèle peut être géométriquement cohérent et utiliser malgré tout le mauvais bord si l’intention n’est pas notée.',
   'Pourquoi une cote fonctionnelle souvent liée à une face n’est-elle pas forcément la cote la plus facile à mesurer ?',
   'Elle exprime d’abord le besoin d’assemblage. Il faut ensuite prévoir une prise de mesure ou une chaîne de cotes identifiée qui relie l’instrument à cette face.'
  ],
  'fabrication-coupon':[
   'Deux plaquettes s’emboîtent bien une fois. À quel signe peut-on voir qu’une seconde paire du même dessin pourrait coincer ?',
   'Nomme les deux dimensions qu’il faut comparer pour juger des paires autres que la première.',
   'Série fictive pour un trieur de bureau : pattes de 8,00 à 8,08 mm, logements de 8,11 à 8,21 mm ; marges conservatrices de 0,02 mm par cote. Le jeu global nécessaire est de 0,04 à 0,25 mm.',
   'Le jeu géométrique minimal est 8,11 − 8,08 = 0,03 mm ; le maximal vaut 8,21 − 8,00 = 0,21 mm. Deux marges de 0,02 mm élargissent ces bornes à −0,01 et 0,25 mm. On ne démontre ni le montage sur toutes les paires ni un coincement déjà constaté : contrôler le nouveau coupon et la précision de mesure.',
   'Pour des couvercles fictifs, la largeur augmente surtout quand on change l’orientation. Comment faire un contrôle qui sépare orientation et profil sans prendre le premier montage réussi pour preuve ?',
   'Garder fichier, matière, réglages et méthode de mesure comparables ; répéter les deux orientations et documenter les prises. Comparer les intervalles de jeu et un essai d’emboîtement à une règle écrite. Une paire réussie n’échantillonne pas les extrêmes.',
   'Quelle combinaison de dimensions menace d’abord l’emboîtement ?',
   'Le plus petit logement et la plus grande pièce à insérer, avec les marges pertinentes de chaque mesure.'
  ],
  'reception-coupons':[
   'Le jeu observé est dans la plage demandée mais sa marge déborde. Comment noter le résultat sans appeler « rejet certain » une observation encore ambiguë ?',
   'Avant toute soustraction, écris les issues possibles et ce qui les distingue à la frontière.',
   'Données fictives : une rainure reçoit un marque-page. La plage du jeu global est [0,12 ; 0,25] mm. Trois lectures de jeu, avec une marge de ±0,03 mm sur chacune, valent 0,18 ; 0,23 ; 0,29 mm.',
   'Les intervalles sont [0,15 ; 0,21], [0,20 ; 0,26] et [0,26 ; 0,32] mm. Le premier est entièrement admis, le deuxième chevauche la limite et ne permet pas de trancher, le troisième est entièrement hors plage. Ce sont trois décisions selon une règle conservatrice, non une estimation de la qualité d’une série entière.',
   'Deux trieurs de cartons ont des jeux conformes mais l’un accroche parce que ses faces sont granuleuses. Quelle exigence et quel contrôle ajouter avant une réception ?',
   'Conserver le contrôle dimensionnel ; ajouter un critère d’effort de glissement ou de défaut de surface et un essai répété dans les conditions d’usage. Distinguer largeur admissible et fonction, puis documenter les conditions de chaque essai.',
   'Qu’est-ce qu’une petite série de coupons peut démontrer, et qu’est-ce qui reste inconnu ?',
   'Elle démontre les résultats des pièces observées selon la règle choisie. Elle n’établit pas la capabilité de toute une production sans un plan d’échantillonnage et une stabilité du procédé.'
  ]
 }
});
