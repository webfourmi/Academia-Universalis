registerA1CharterInstaller(()=>{
 const worked=id=>robotiqueA1WorkedCases[id][1];
 installEditorialChapters(allStudyCourses().find(course=>course.key==='robotique').lessons,{
  'actionneurs-integration':{
   sections:{
    'Contrat d’interface et défaut injecté':`La chaîne de commande doit prendre une décision même lorsqu’un message manque. Indique, pour chaque donnée, sa grandeur, son unité, son instant d’acquisition et son statut. Le destinataire applique ensuite une règle explicite qui dit quand cette donnée devient trop ancienne. Rejoue séparément une omission, un statut invalide et une lecture expirée dans la simulation. Dans chaque cas, consigne le délai de décision et la sortie. Fais ensuite revenir une lecture valide pour vérifier que l’ancien ordre de départ ne reprend pas tout seul.

${worked('actionneurs-integration')}`,
    'Chaîne fonctionnelle':`Une mesure devient un message. La décision transforme ce message et un état courant en ordre. Le pilote commande le moteur, puis les roues transmettent le mouvement au châssis par leur contact avec le sol. Sur une trace, note trois résultats distincts. L’ordre peut être reçu, le pilote peut changer de sortie et le châssis peut encore parcourir une distance avant l’immobilité. Il faut relier ces événements pour interpréter le délai total. [1, 2]`,
    'Essais séparés':`Le protocole AU-01 commence par la lecture à cible fixe et le rejeu de la décision avec des entrées connues. Il prévoit ensuite un contrôle de la commande et un contrôle supervisé avec roues levées avant le parcours au sol. À chaque étape, annonce l’observation attendue et l’élément qu’elle teste, par exemple la polarité logique d’un ordre dans le journal ou le sens de rotation constaté sur le montage. La fiche du pilote documente ses fonctionnalités et conditions de fonctionnement. Les résultats d’un composant et ceux du système assemblé s’inscrivent dans des lignes distinctes. [1]`,
    'Trajet et freinage':`Pour un trajet, annonce d’abord ce que le modèle prédit, par exemple la distance et l’orientation du robot différentiel. Compare-les à une observation dans un repère extérieur. Pour l’arrêt, place sur une même chronologie l’événement de détection, l’ordre puis l’immobilisation. Le délai entre détection et ordre est un résultat logiciel. La distance parcourue après l’ordre est une autre grandeur, qui dépend entre autres du mouvement et du contact. [2]`,
    'Diagnostic des écarts':`Une dérive avec deux commandes égales admet plusieurs explications. Deux roues peuvent avoir des rayons effectifs différents, l’entraînement peut réagir à la charge, ou une roue peut perdre de l’adhérence. Construis deux hypothèses et annonce la trace que chacune rendrait probable. Observe par exemple si les vitesses divergent déjà sans déplacement au sol. Une distinction entre symptômes guide la suite du test et fixe la portée de la conclusion.`
   },
   questions:[
    ['Une mesure est encore numérique mais son horodatage dépasse l’âge admis. Comment la classer dans le modèle ?', ['Lecture expirée.','Nouvelle lecture valide.','Commande de départ.'],0,'Une valeur numérique doit aussi respecter le contrat de fraîcheur pour être utilisable.','Contrat d’interface et défaut injecté'],
    ['Quel relevé renseigne directement le déplacement du châssis ?', ['La valeur de la commande envoyée au pilote.','Deux positions enregistrées dans le repère du sol.','Le nom du fichier de simulation.'],1,'Comparer les deux positions renseigne le déplacement observé.','Chaîne fonctionnelle'],
    ['Quel intervalle sépare la détection de la décision logicielle ?', ['De l’ordre à l’immobilité.','Du début de l’essai au premier quart de roue.','De l’événement de détection à l’ordre observé.'],2,'Définir l’événement de départ et celui d’arrivée rend le délai interprétable.','Trajet et freinage'],
    ['Une dérive n’apparaît que lorsque le châssis touche le sol. Quelle hypothèse mérite un contrôle dans ces conditions ?', ['La différence de contact ou d’adhérence.','Le nom de la version logicielle comme cause en soi.','L’égalité nécessaire des rayons effectifs.'],0,'Le contact change entre les deux situations. Une observation ciblée doit encore départager ses effets des autres explications.','Diagnostic des écarts']
   ]
  },
  'automate-latence':{
   diagram:['Chronologie du scénario simulé F04',['Instant','Observation','Sortie'],[
    ['100 ms','Âge égal à la limite du critère temps.','La mesure ne déclenche pas l’arrêt pour ce seul critère.'],
    ['120 ms','Âge supérieur à la limite.','Arrêt et état DÉFAUT.'],
    ['140 ms','Nouvelle mesure valide.','Sortie arrêtée.'],
    ['160 ms','Réarmement explicite.','PRÊT, avec sortie arrêtée.']
   ]],
   sections:{
    'Les instants ont des rôles différents':`Si la lecture est acquise à 20 ms et examinée à 70 ms sur la même horloge, son âge vaut 50 ms au moment de la décision. Si la sortie est observée à 85 ms, l’intervalle entre acquisition et observation vaut 65 ms. Ces deux calculs ne répondent pas à la même question. Définis la paire d’instants qui convient avant de parler de fraîcheur ou de réaction. [1]`,
    'Priorité et transitions':`Le critère F04 d’AU-01 demande l’arrêt commandé sur une donnée invalide ou d’âge supérieur à 100 ms. Dans le scénario pédagogique, l’état DÉFAUT mémorise cet événement et garde la sortie arrêtée. Une mesure valide permet d’envisager un réarmement, qui se termine en PRÊT. Un départ explicite distinct reste nécessaire pour revenir en MARCHE. Ce découpage permet d’exercer trois événements séparés dans la trace. [1]`,
    'Lire la trace simulée':`La dernière mesure date de 0 ms. À 100 ms, l’inégalité stricte « âge supérieur à 100 ms » est fausse. À 120 ms, elle est vraie. L’automate passe donc en DÉFAUT et retire la commande de marche. À 140 ms, un nouveau message valide n’efface pas à lui seul l’état mémorisé. À 160 ms, le réarmement ramène à PRÊT. Le tableau rend visible la raison de chaque décision et la distinction entre la sortie simulée et l’arrêt physique observé.

${worked('automate-latence')}`,
    'Tester les frontières':`Construis un cas à 100 ms et un à 101 ms avec le même statut valide. Tu peux ainsi détecter une comparaison stricte qui aurait été remplacée par une comparaison large. Pour une horloge numérique, vérifie aussi la lecture après un passage par zéro. La différence dans le même type entier non signé représente le temps écoulé modulo la capacité du compteur, si la durée réelle est inférieure à un tour complet. Sans cette borne, le même écart numérique correspond à plusieurs durées. [1, 2]`
   },
   questions:[
    ['Une mesure est acquise à 20 ms et utilisée à 70 ms. Quel est son âge à la décision ?', ['90 ms','50 ms','70 ms'],1,'L’âge est la différence entre l’instant d’utilisation et l’acquisition, soit 70 − 20.','Les instants ont des rôles différents'],
    ['Une mesure valide a exactement 100 ms. Déclenche-t-elle l’arrêt par le seul critère « âge > 100 ms » ?', ['Oui, elle dépasse 100 ms.','Oui, l’égalité suffit.','Non, l’inégalité est stricte.'],2,'100 est égal à la limite. Le critère d’âge se déclenche au-delà de cette limite.','Tester les frontières'],
    ['Après un défaut, un réarmement autorisé mène à PRÊT. Que faut-il encore pour passer en MARCHE ?', ['Une demande distincte de départ.','Un deuxième horodatage identique.','La réutilisation de la commande déjà retirée.'],0,'Le réarmement restaure la possibilité d’un départ, qui doit être déclenché séparément.','Priorité et transitions'],
    ['Sur un compteur de période 256, un événement a lieu à 250 et la mesure suivante à 4, moins d’un tour plus tard. Quel temps s’est écoulé ?', ['246 unités.','10 unités.','254 unités.'],1,'Il faut six incréments pour passer de 250 à 0, puis quatre pour atteindre 4.','Tester les frontières']
   ]
  },
  'modeles-essais':{
   sections:{
    'Comparer des grandeurs comparables':`L’odométrie donne un déplacement prévu à partir des roues. Un relevé extérieur mesure le déplacement par rapport au sol. Avant de les soustraire, impose le même départ, la même arrivée, le même axe et la même unité aux deux résultats. Appelle résidu l’observation moins la prédiction. Une valeur négative indique alors un trajet mesuré plus court selon cette convention. [1, 2]`,
    'Calculer sur deux séries':`Dans un exemple simulé, la prédiction vaut 1,00 m. La série A donne 0,98, 0,97 et 0,99 m. Les trois résidus sont −0,02, −0,03 et −0,01 m, donc leur moyenne vaut −0,02 m. Dans la série B, les mesures 0,90, 0,89 et 0,91 m donnent des résidus −0,10, −0,11 et −0,09 m, de moyenne −0,10 m. Dans les deux séries, la différence entre les extrêmes vaut 0,02 m. Le centre des relevés change alors que leur étendue observée est la même.

${worked('modeles-essais')}`,
    'Distinguer deux causes compatibles':`Un rayon utilisé dans la conversion peut surestimer les distances calculées sur les deux sols. Une perte d’adhérence peut augmenter l’écart propre à un sol. Pour séparer ces hypothèses, explicite ce que tu ferais varier, garde une condition de référence et répète les observations comparables. Un écart dépendant du sol aide à orienter l’enquête. Il ne suffit pas à lui seul pour attribuer un mécanisme à un résultat. [1, 3]`,
    'Formuler une conclusion à la bonne échelle':`Pour rapporter ce jeu, donne les résidus, leurs conditions et la taille de chaque série. Tu peux dire que la moyenne observée est plus basse dans B de 0,08 m et que les étendues observées sont identiques. Une décision sur une exigence demanderait un protocole, une référence et une incertitude adaptée. Trois valeurs fictives servent ici au calcul et ne fournissent aucune mesure de réception. [2, 3]`
   },
   questions:[
    ['Le déplacement est observé à 0,97 m et prédit à 1,00 m. Quel résidu donne « observé moins prédit » ?', ['+0,03 m','−0,03 m','+1,97 m'],1,'Soustraire la prédiction de l’observation donne 0,97 − 1,00 = −0,03 m.','Comparer des grandeurs comparables'],
    ['Quelle est l’étendue des mesures 0,90 m, 0,89 m et 0,91 m ?', ['0,01 m','0,90 m','0,02 m'],2,'L’étendue est le maximum moins le minimum, ici 0,91 − 0,89.','Calculer sur deux séries'],
    ['Les résidus moyens valent −0,02 m en A et −0,10 m en B. Quelle est la différence B moins A ?', ['−0,08 m','−0,12 m','+0,08 m'],0,'La différence signée vaut −0,10 − (−0,02) = −0,08 m.','Formuler une conclusion à la bonne échelle'],
    ['Quel changement isole davantage l’effet du sol dans un essai comparatif ?', ['Modifier aussi la masse et la consigne à chaque essai.','Rejouer les mêmes conditions en ne variant que le sol.','Changer de méthode de mesure entre les deux sols.'],1,'Garder les autres conditions comparables aide à interpréter un écart associé au sol.','Distinguer deux causes compatibles']
   ]
  },
  'essais-banc-sol':{
   sections:{
    'Le banc et le sol répondent à des questions distinctes':`Commence par la question que la preuve doit trancher. Une simulation peut montrer que la sortie passe à ARRÊT lorsque la mesure expire. Un essai supervisé sur banc peut relever la sortie du montage et son ordre temporel. Un essai au sol peut mesurer une distance finale et un contact dans les conditions fixées. Le même ordre logique est présent dans plusieurs étapes, mais chaque observation va jusqu’à un point différent de la chaîne. [1, 2]

${worked('essais-banc-sol')}`,
    'Préparer un dossier d’essai':`Pour comparer les essais, identifie l’exigence, la configuration, les critères et les observations à consigner. F04 concerne la réaction à une donnée invalide ou trop ancienne. F06 porte sur une cible et des conditions décrites dans le cahier des charges, avec dix essais supervisés, un arrêt sans contact et une distance finale d’au moins 50 mm. Prépare une ligne par tentative avec sa distance, sa vitesse, le statut de contact et les événements qui interrompent l’essai. [1, 2]`,
    'Décider sur une série synthétique':`Voici dix distances finales fictives, dans l’ordre des essais : 62, 58, 60, 55, 59, 57, 61, 56, 54 et 47 mm. Aucun contact n’est déclaré et les vitesses satisfont le critère annoncé. Le minimum est 47 mm. Le dixième essai manque donc la distance exigée de 3 mm. La moyenne vaut 56,9 mm, mais la règle s’applique à chaque essai. Note le dixième écart et sa configuration. Le calcul porte sur les données fournies et ne produit pas une preuve matérielle. [1, 2]`,
    'Documenter une interruption':`Quand un essai est interrompu, garde son numéro, la dernière observation et la raison de l’arrêt. Si sept résultats sur les dix exigés sont renseignés, la série est incomplète. Les sept relevés gardent leur portée individuelle. Conserve-les avec l’interruption pour pouvoir expliquer la décision et définir la reprise du protocole. [1]`
   },
   questions:[
    ['Quelle preuve relève directement une distance finale sur le dispositif réel ?', ['Une simulation du passage en ARRÊT.','Un relevé au sol avec la mesure de la distance dans les conditions prévues.','La fiche technique du pilote seule.'],1,'La distance finale demande une observation du dispositif dans la situation étudiée.','Le banc et le sol répondent à des questions distinctes'],
    ['Dix essais ont une moyenne de 56,9 mm, mais le dernier vaut 47 mm. Quel résultat décide pour la règle « chaque essai ≥ 50 mm » ?', ['La moyenne au-dessus de 50 mm.','Le seul premier essai.','Le relevé de 47 mm, qui manque la borne.'],2,'Un seul essai sous la borne viole un critère appliqué à chacun des dix.','Décider sur une série synthétique'],
    ['Combien manque-t-il à 47 mm pour atteindre 50 mm ?', ['3 mm','7 mm','0,3 mm'],0,'50 − 47 = 3 mm.','Décider sur une série synthétique'],
    ['Qu’apporte une ligne qui consigne le motif et la dernière observation d’un essai interrompu ?', ['Un résultat inventé pour compléter la série.','Une trace permettant d’expliquer l’état de la série et sa reprise.','La confirmation des essais suivants.'],1,'L’interruption fait partie des résultats du protocole et reste rattachée à sa tentative.','Documenter une interruption']
   ]
  },
  'diagnostic-iteration':{
   quizContext:'Dans l’exercice, l’hypothèse A porte sur un délai avant l’ordre d’arrêt plus long. L’hypothèse B porte sur un freinage différent après l’ordre.',
   sections:{
    'Transformer le symptôme en question':`Deux arrêts observés dans un jeu fictif donnent 44 et 43 mm alors que le modèle prévoit 60 mm. Avant de modifier quoi que ce soit, précise d’où la distance est mesurée et à quel instant. Compare ensuite les versions, les conditions, la chronologie et les données brutes. Ce relevé définit le symptôme à expliquer. Il ne contient pas encore la cause. [1]`,
    'Formuler des prédictions distinctes':`Si le délai de décision est plus grand, on attend une durée plus longue entre la détection et l’ordre. Si le freinage est différent, une durée comparable peut précéder l’ordre tandis que le déplacement après ordre augmente. Pour départager ces hypothèses, associe des positions aux événements horodatés. Des horloges non alignées limitent l’interprétation du délai observé. [1, 2]`,
    'Comparer avant et après correction':`Dans l’exemple synthétique, les délais de décision sont 80 et 130 ms. La différence vaut 50 ms, soit 0,050 s. Si la vitesse reste 0,20 m/s jusque-là, ces 50 ms ajoutent 0,010 m, ou 10 mm, au trajet avant ordre. Si l’écart d’arrêt final entre les deux essais vaut 16 mm, il en reste 6 à expliquer sous cette hypothèse. Compare alors le mouvement après ordre, la vitesse effectivement observée et la référence de mesure. Le calcul chiffre une contribution plausible sous les conditions annoncées. [2]

${worked('diagnostic-iteration')}`,
    'Définir les tests à rejouer':`Une modification doit produire une différence attendue, par exemple ramener le délai à la valeur de référence. Rejoue le cas qui mettait en évidence l’écart avec la même configuration, puis un cas voisin qui pourrait être affecté. Garde le résultat initial et le résultat obtenu, avec les versions et le critère. Un résultat négatif aide aussi à écarter une hypothèse. [1]`
   },
   questions:[
    ['Deux essais donnent 44 et 43 mm au lieu des 60 mm prévus. Que connaît-on directement ?', ['L’écart entre les valeurs observées et la prédiction.','La cause certaine du retard logiciel.','Le défaut électrique précis.'],0,'Les distances chiffrent un symptôme. Elles ne suffisent pas à localiser sa cause.','Transformer le symptôme en question'],
    ['Avec 0,20 m/s et 50 ms de délai supplémentaire, quel trajet supplémentaire prévoit le modèle ?', ['1 mm','10 mm','100 mm'],1,'0,20 × 0,050 = 0,010 m, soit 10 mm.','Comparer avant et après correction'],
    ['Le délai expliquerait 10 mm sur 16 mm d’écart, dans les hypothèses du cours. Quel écart reste à expliquer ?', ['26 mm','16 mm','6 mm'],2,'La différence arithmétique entre l’écart final et la contribution expliquée vaut 16 − 10.','Comparer avant et après correction'],
    ['Après une modification, quel couple de vérifications est utile ?', ['Rejouer le cas initial et un cas voisin qui pourrait subir une régression.','Écarter l’ancien cas et changer la règle de mesure.','Refaire uniquement la présentation du rapport.'],0,'Le premier test contrôle le symptôme et le second examine un comportement que la correction pourrait affecter.','Définir les tests à rejouer']
   ]
  },
  'portfolio-reception':{
   sections:{
    'De la pièce jointe à l’argument':`Un portfolio permet à une autre personne de retrouver le lien entre un critère et une observation. Pour chaque décision, indique l’identifiant de l’exigence, la version de la configuration, la donnée brute, la règle utilisée et la conclusion. Une photo d’une pièce renseigne certaines observations. Une cote ou un essai chronométré demande une autre trace. Le lien doit expliquer pourquoi le document joint suffit à l’affirmation formulée. [1, 2]`,
    'Organiser une matrice F01–F12':`Donne une ligne à chaque exigence. F01 concerne l’encombrement total, F04 la réaction à une donnée non exploitable, F10 les interfaces de fabrication et F12 la reproductibilité du dossier. Une ligne associe critère, méthode, référence de la preuve et décision. Pour F11, indique le périmètre du budget, la date et les provisions. La matrice montre quelles pièces justifient une conclusion et quelles cases attendent encore une observation. [1, 2]

${worked('portfolio-reception')}`,
    'Exemple pédagogique de décision':`Dans un dossier fictif, le dessin nominal indique 240 × 210 × 130 mm. Les trois dimensions sont dans les limites nominales de F01. Pour conclure sur l’encombrement total, on doit encore mesurer l’assemblage. Une simulation F04 détecte une lecture périmée et garde la sortie arrêtée, ce qui vérifie ce scénario simulé. La nomenclature F11 indique 195 € TTC hors livraison, outils et imprimante, dont 12 € de provisions. Elle laisse 5 € sous le plafond de 200 € dans ces hypothèses. Le devis et les quantités restent à vérifier si l’on veut en faire un bilan d’achat. [1, 2]`,
    'Défendre et réviser':`Dans un exposé court, commence par le besoin et le seuil qui te permettent de juger. Présente trois preuves de nature différente et donne à chacune une conclusion proportionnée. Termine en montrant quelle observation pourrait trancher la lacune principale. Si tu reprends ensuite le dossier, conserve la décision d’origine et indique ce que la nouvelle version a modifié.`,
    'Distinguer vérification documentaire, banc et réception':`Prenons un signal de contact fictif qui doit produire un seul événement dans le journal. Le dossier contient une analyse, un rejeu simulé de la trace A–B–B et un essai supervisé où deux événements sont observés. Inscris cet écart sur la ligne de l’essai au banc. La simulation et l’observation sont à examiner ensemble pour trouver ce qui diffère, puis pour préparer un nouvel essai. La réception reste une décision qui dépend des preuves exigées par le protocole. [1, 2]`
   },
   questions:[
    ['Le dessin donne 240 × 210 × 130 mm. Quelle observation permet de conclure sur l’encombrement total ?', ['Une mesure de l’assemblage complet.','Le nom du fichier du dessin.','Une trace simulée de mise en marche.'],0,'Le dessin établit les dimensions nominales. Le critère porte sur le montage assemblé.','Exemple pédagogique de décision'],
    ['La nomenclature fictive prévoit 195 € sur un plafond de 200 €, avec le même périmètre. Quel écart budgétaire reste dans l’estimation ?', ['195 €','5 €','12 €'],1,'La différence est 200 − 195 = 5 €. Les 12 € de provisions sont déjà compris dans les 195 €.','Exemple pédagogique de décision'],
    ['Une simulation prévoit un événement, mais le banc en observe deux. Quel résultat faut-il reporter ?', ['Le résultat du banc est conforme parce que la simulation passe.','La réception est complète.','Un écart au banc, avec sa version et ses conditions.'],2,'Les deux observations concernent des niveaux différents. Le résultat réel doit rester visible et rattaché à l’essai.','Distinguer vérification documentaire, banc et réception'],
    ['Quelles données rendent une ligne de la matrice vérifiable par une autre personne ?', ['L’identifiant, le critère, la version, la preuve et la décision.','Uniquement une mention « fait ».','Le nom du dossier sans résultat.'],0,'Ces champs permettent de remonter du verdict à ce qui a été réellement contrôlé.','Organiser une matrice F01–F12']
   ]
  }
 });
});
