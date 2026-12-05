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
   'Si l’on compare aussi deux profils, fabriquer des coupons selon quatre combinaisons : orientation 1 avec profil A et avec profil B, puis orientation 2 avec chacun. Garder le fichier, le matériau, le protocole de mesure et les paramètres hors profil identiques ; répéter chaque combinaison. Compare les orientations à profil fixé, puis les profils à orientation fixée : si l’écart change selon le profil, signale que les deux facteurs peuvent interagir. Appliquer le critère de jeu et d’emboîtement à chaque combinaison. Une seule paire réussie n’établit pas la répétabilité.',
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

registerA1CharterInstaller(()=>{
 const cases={
  chassis:[0,'Documentation originale du logiciel · FreeCAD, objet Sketch','Dans une esquisse, les degrés de liberté qui restent indiquent les déplacements encore possibles. Fais d’abord varier la largeur, puis vérifie la cote fonctionnelle de l’entraxe : le contrôle du paramétrage et le contrôle de fabrication restent distincts.','La documentation décrit la fonction du logiciel ; les cotes de la boîte de l’enquête sont construites, pas imprimées.',3,[2,3],
   'Rappel : cote une distance entre deux surfaces ou centres explicitement identifiés. La mesure d’une pièce réelle et la modification d’une esquisse sont deux contrôles différents.'],
  'cao-cotation':[2,'Documentation originale du logiciel · FreeCAD, TechDraw Length Dimension','Une cote de longueur sur le dessin est calculée à partir des éléments sélectionnés. Vérifie que le bord choisi et la mesure d’interface correspondent à la fonction ; fais ensuite varier le paramètre dans l’esquisse du fichier source.','Un plan coté ou un export isolé ne démontre ni l’historique paramétrique ni la précision de la pièce fabriquée.',1,[0,1,3,5],
   'Rappel : sépare le repère du dessin et l’élément appelé par la cote. Un changement de largeur ne doit modifier que les dimensions que la fonction autorise.'],
  'fabrication-coupon':[1,'Guide institutionnel · NIOSH, Approaches to Safe 3D Printing','Le guide décrit la réduction d’exposition aux émissions et les précautions adaptées au poste. Avant un éventuel essai, distinguer la règle de mesure sur coupon et les conditions d’usage du matériel : aucune fabrication n’est imposée pour résoudre l’enquête.','C’est un guide de prévention, pas un résultat de coupon ni une prescription de réglage universelle. Les mesures de l’exercice sont fictives.',1,[1,5,6],
   'Rappel : calculer le jeu global en soustrayant la plus grande pièce du plus petit logement pour chercher le minimum. Les bornes de mesure et les tolérances de fabrication sont distinctes.'],
  'reception-coupons':[0,'Notice de norme · ISO 129-1:2018, présentation des dimensions et tolérances','La notice identifie le domaine de présentation des cotes. Dans le dossier intégré, le jeu fonctionnel admissible et la règle conservatrice de décision sont explicitement définis à part : repère l’exigence, la valeur mesurée et sa marge.','Seul le périmètre public de la norme est cité ; le texte complet n’est ni reproduit ni nécessaire. La règle de réception de l’enquête est pédagogique, pas attribuée à ISO 129-1.',3,[0,1,2,3],
   'Rappel : la conformité selon une règle d’intervalle dépend des deux bornes ; chevaucher une exigence ne démontre ni conformité ni échec certain.']
 };
 const course=allStudyCourses().find(item=>item.key==='conception-numerique');
 const compiled={};
 for(const [id,[source,nature,reading,limit,quiz,exercise,prerequisite]] of Object.entries(cases)){
  const lesson=course.lessons.find(item=>item.id===id);
  if(!lesson||!lesson.sources[source]||!lesson.sections[quiz]||exercise.some(i=>!lesson.sections[i]))throw Error('Document de conception hors catalogue : '+id);
  const [,title,,url]=lesson.sources[source];
  lesson.assessmentGuide={...lesson.assessmentGuide,quiz,exercise};
  if(id==='chassis'&&!lesson.learningSummary&&!lesson.sections.some(([title])=>/^synthèse/i.test(title))){
   lesson.learningSummary='Sur un dessin, choisir des références qui expriment la fonction de la pièce et vérifier que les cotes voulues résistent à une modification du modèle. En fabrication, contrôler séparément les dimensions obtenues puis l’assemblage. Un modèle correctement contraint ne remplace ni la mesure du coupon ni le contrôle du jeu.';
  }
  if(!lesson.prerequisite.includes(prerequisite))lesson.prerequisite=prerequisite+' '+lesson.prerequisite;
  compiled[id]=[nature,title,url,reading,limit+' Source liée, non reproduite.'];
 }
 registerA1CharterCases({'conception-numerique':compiled});
});

// Cas résolus distincts des transferts existants.
registerA1WorkedExamples({
  "conception-numerique": {
    "chassis": [
      "Une cotation qui survit à un socle plus large",
      "Présentoir virtuel : socle large de 90 mm puis 120 mm. Deux marques doivent rester respectivement à 18 et 43 mm du bord gauche ; seule la largeur du socle change.",
      "Dans le repère du bord gauche, fixe la première marque à 18 mm et la seconde à 18 + 25 = 43 mm. Contrôle les deux positions après l’élargissement : elles ne bougent pas. Si on les lie plutôt au milieu, le centre passe de 45 à 60 mm ; les décalages de −27 et −2 mm placent alors les marques à 33 et 58 mm. L’entraxe est toujours 25 mm, mais le bord n’est plus respecté. Ces valeurs valident le modèle virtuel, pas un présentoir fabriqué.",
      "FreeCAD, atelier Sketcher · contraintes géométriques",
      "https://wiki.freecad.org/Sketcher_Workbench"
    ]
  }
});
