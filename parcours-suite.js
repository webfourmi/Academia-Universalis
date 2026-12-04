const elasticitySource = ['OpenStax','Principles of Economics 3e · Price Elasticity of Demand and Price Elasticity of Supply','2022','https://openstax.org/books/principles-economics-3e/pages/5-1-price-elasticity-of-demand-and-price-elasticity-of-supply','Élasticité-prix, méthode du point milieu et recettes.'];
const syncopationSource = ['Open Music Theory','Syncopation in pop/rock music','s. d.','https://openmusictheory.github.io/syncopation.html','Anticipations et décalage entre accent et pulsation.'];
const colorSource = ['OpenStax','Astronomy 2e · Colors of Stars','2022','https://openstax.org/books/astronomy-2e/pages/17-2-colors-of-stars','Couleur du rayonnement stellaire, filtres et température.'];
const focalizationSource = ['Universität Tübingen','Narrative Dynamics · Focalisation','s. d.','https://uni-tuebingen.de/en/233930','Étendue et restriction de l’information narrative.'];

economicsLessons.push(consolidationLesson('elasticite','Économie · Élasticité et recettes','Calculer une élasticité par le point milieu et interpréter la variation des recettes.',[
  ['Mesurer une réaction relative','Une baisse de dix unités vendues ne dit pas à elle seule si la demande réagit fortement. L’élasticité-prix rapporte la variation relative de la quantité à celle du prix. On exprime souvent l’élasticité de la demande en valeur absolue. [1]'],
  ['Choisir une même base dans les deux sens','Dans un cas fictif, le prix passe de 10 à 12 et les ventes de 100 à 90. Le prix varie de 2/11, la quantité de −10/95. La valeur absolue du quotient est proche de 0,58. Les moyennes au dénominateur rendent le résultat indépendant du sens de lecture des deux observations. [1]'],
  ['Comparer prix et recettes','Dans ce cas, les recettes passent de 1 000 à 1 080. Si la quantité tombait de 100 à 70, les recettes passeraient de 1 000 à 840. La réaction des quantités compte autant que la variation du prix. Une comparaison observée entre deux dates ne permet pas d’isoler l’effet du prix si la clientèle ou les conditions de vente ont changé.']
],'Un atelier fait passer le prix de 20 à 24. Les inscriptions passent de 60 à 45. Calculez l’élasticité par le point milieu, puis comparez les recettes. Proposez une explication concurrente à l’effet du prix.',
'La variation du prix vaut 4/22 et celle de la quantité −15/52,5. Leur quotient vaut environ −1,57. Les recettes baissent de 1 200 à 1 080. Un changement d’horaire pourrait avoir touché les inscriptions en même temps que le prix.',
['Quelle base utilise le point milieu ?', ['La moyenne des deux valeurs de la variable.', 'Toujours la première valeur.', 'La somme des recettes.'],0,'Le prix et la quantité utilisent chacun la moyenne de leurs deux valeurs.'],elasticitySource));

Object.assign(cycleContinuations, {
  musicologie:consolidationLesson('syncope','Musicologie · Entendre la syncope','Garder une pulsation régulière et localiser un accent déplacé.',[
    ['Séparer le battement et les attaques','Comptez à voix haute « un et deux et trois et quatre et ». Les nombres désignent ici les temps et « et » leur subdivision intermédiaire. Faites sonner une note sur le « et » de deux, puis prolongez-la sur trois. La pulsation reste régulière, tandis que l’attaque est anticipée. [1]'],
    ['Comparer deux versions','Jouez les mêmes notes d’abord sur les nombres, puis avancez une attaque d’une demi-pulsation en la tenant au-delà de la suivante. Le déplacement met en relief un endroit intermédiaire. Écoutez la version avec un accompagnement stable, car sans contexte métrique l’effet peut être moins perceptible.'],
    ['Annoter avant d’interpréter','Marquez les temps, le début des notes et les notes prolongées. Distinguez une nouvelle attaque sur le temps fort d’un son commencé auparavant. La seconde situation peut créer la tension métrique de l’exemple.']
  ],'Tapez quatre pulsations régulières du pied. Avec les mains, remplacez l’attaque de trois par une attaque sur le « et » de deux et tenez mentalement le son jusqu’après trois. Annotez le décalage.',
  'La note commence une demi-pulsation avant trois. Aucune attaque nouvelle ne marque trois, alors que le pied continue à compter. Le rythme anticipé peut faire entendre une syncope.',
  ['Quel repère reste constant pendant l’exercice ?', ['La pulsation battue du pied.', 'Le moment de chaque attaque des mains.', 'Le nombre d’accents de la mélodie.'],0,'Le décalage s’entend par rapport à une pulsation maintenue.'],syncopationSource),

  astronomie:consolidationLesson('couleur','Astronomie · Lire la couleur d’une étoile','Relier le maximum d’un spectre thermique à la température et discuter les limites de l’indice.',[
    ['Décrire un spectre','Un spectre compare l’intensité du rayonnement à différentes longueurs d’onde. Dans l’approximation du corps noir, le maximum représenté en fonction de la longueur d’onde se déplace vers les longueurs d’onde plus courtes quand la température augmente. [1]'],
    ['Comparer deux maxima','Pour des spectres idéalisés avec des maxima à 500 et 750 nm, la loi de Wien donne un rapport des températures de 750/500, donc 1,5. Le premier objet est plus chaud dans le modèle. Pour une température absolue, utiliser T = b/λmax avec b ≈ 2,898 × 10⁻³ m·K lorsque le spectre est exprimé par unité de longueur d’onde. Il faut comparer deux maxima définis selon la même convention spectrale.'],
    ['Passer à l’observation','Un indice de couleur compare les magnitudes mesurées dans deux bandes. L’extinction interstellaire peut rougir la lumière observée et imiter une température plus faible. Une estimation de température demande donc d’examiner les mesures, leur calibration et la présence de poussières. [1]']
  ],'Deux spectres thermiques idéaux, tous deux représentés par unité de longueur d’onde, culminent à 400 et 800 nm. Utilisez la loi de Wien λmax T = 2,898 × 10⁻³ m·K et 1 nm = 10⁻⁹ m. Calculez les températures et leur rapport. Donnez un contrôle nécessaire avant d’appliquer la méthode à un spectre stellaire observé.',
  '400 nm = 4,00 × 10⁻⁷ m ; 800 nm = 8,00 × 10⁻⁷ m. En divisant la constante par les longueurs d’onde, on obtient environ 7 245 K et 3 623 K, donc un rapport 2 dans le modèle. Pour une étoile réelle, vérifier l’étalonnage et examiner le rougissement par la poussière. Ne pas appliquer la même constante au maximum d’un spectre représenté par unité de fréquence.',
  ['Pour deux spectres thermiques comparables, quel maximum indique la température la plus élevée ?', ['Celui à 400 nm.', 'Celui à 800 nm.', 'Les deux températures sont égales.'],0,'Le maximum se déplace vers les longueurs d’onde plus courtes quand la température augmente.'],colorSource),

  narratologie:consolidationLesson('focalisation','Narratologie · Qui sait quoi dans le récit ?','Distinguer la voix qui raconte de l’information à laquelle donne accès le récit.',[
    ['Poser deux questions','Qui raconte ? Et sur quelles perceptions ou connaissances le récit s’appuie-t-il ? Dans une narration à la troisième personne, le récit peut être limité à ce qu’un seul personnage sait pendant une scène. L’identité du narrateur et la limitation de l’information sont deux objets d’analyse. [1]'],
    ['Repérer un indice de restriction','Dans « Lina vit le portail ouvert. Derrière, quelqu’un retenait son souffle, mais elle ne l’entendit pas », la deuxième phrase informe le lecteur de quelque chose que Lina ignore. Remplacer cette phrase par « Tout lui parut silencieux » réduit l’accès du lecteur à l’information.'],
    ['Contrôler la portée','Une scène limitée au savoir d’un personnage ne suffit pas pour attribuer la même focalisation à tout le récit. Localisez les changements en suivant les pensées, perceptions ou anticipations que le texte rend accessibles, puis examinez l’effet produit sur l’attente.']
  ],'Réécrivez la scène de Lina en quatre lignes limitées à ses perceptions. Justifiez deux choix qui modifient l’information du lecteur.',
  'On peut faire entendre une feuille qui craque sans dire qui l’a écrasée. Le texte peut décrire le silence tel qu’il est perçu et laisser ouverte la présence derrière le portail. La situation demeure compatible avec la version initiale.',
  ['Que révèle la phrase sur le souffle retenu ?', ['Un fait auquel Lina n’a pas accès.', 'Que Lina raconte nécessairement elle-même.', 'Que le récit ne contient aucun personnage.'],0,'La phrase donne au lecteur plus d’information que le personnage n’en perçoit.'],focalizationSource)
});

libraryAdditions.push(...[
  ['Amériques',elasticitySource,'economie','elasticite'],
  ['International',syncopationSource,'musicologie','syncope'],
  ['Amériques',colorSource,'astronomie','couleur'],
  ['Europe',focalizationSource,'narratologie','focalisation']
].map(([region,[author,title,year,url,evidence],courseKey,lessonId]) => ({
  region,author,title,year,url,evidence,courseKey,lessonId,language:'anglais',level:'premier cycle',
  access:'lecture publique',rights:'Conditions de réutilisation indiquées par la source',consulted:'27/11/2026'
})));

const compositionSource=['J. Paul Getty Museum','Understanding Formal Analysis · Principles of Design','s. d.','https://www.getty.edu/education/teachers/building_lessons/principles_design.pdf','Équilibre, accentuation et mouvement du regard.'];
const cycleSource=['OpenStax','Biology 2e · Biogeochemical Cycles','2018','https://openstax.org/books/biology-2e/pages/46-3-biogeochemical-cycles','Réservoirs et transferts du cycle de l’azote.'];
const playtestSource=['MIT OpenCourseWare','Introduction to Game Design Methods · Syllabus','2016','https://ocw.mit.edu/courses/cms-301-introduction-to-game-design-methods-spring-2016/pages/syllabus/','Prototypage rapide, tests avec des joueurs et itération.'];

Object.assign(cycleContinuations,{
  art:consolidationLesson('composition','Histoire de l’art · Suivre le regard','Justifier une lecture de composition par deux indices visuels.',[
    ['Repérer l’accent','Un contraste de valeur, une grande forme ou un détail isolé peut attirer l’attention. Sur une image, décrivez d’abord le contraste et sa position, puis demandez dans quelle mesure d’autres éléments lui disputent la priorité. [1]'],
    ['Éprouver une interprétation','Esquissez la distribution des masses sans le détail. Puis cachez la zone qui attire votre regard. Si une diagonale reste perceptible, elle contribue à la composition indépendamment de la figure masquée. Ce test aide à formuler une lecture argumentée.'],
    ['Distinguer structure et intention','Décrire un effet visuel s’appuie sur des éléments de l’œuvre. Attribuer cet effet à une intention documentée suppose des sources supplémentaires, par exemple un dessin préparatoire ou un texte contemporain.']
  ],'Comparez deux miniatures fictives : une tache claire au milieu d’un fond sombre, puis trois taches claires de même taille alignées. Justifiez une différence de lecture.',
  'Dans la première, l’isolement renforce l’accent central. Dans la seconde, la répétition peut distribuer l’attention le long de l’axe. Un contraste supplémentaire ou la proximité d’un bord pourrait modifier cet effet.',
  ['Quel indice soutient directement une analyse de composition ?', ['La position relative des trois taches.', 'Le nom du propriétaire seul.', 'Une date de restauration sans description.'],0,'La relation spatiale entre les éléments peut être vérifiée dans l’image.'],compositionSource),
  ecologie:consolidationLesson('azote','Écologie · Suivre l’azote dans un écosystème','Distinguer réservoir, transfert interne et sortie d’un système.',[
    ['Délimiter le système','Un bassin versant peut contenir de l’azote dans des sols, des organismes et des eaux. Pour établir son bilan, annoncez un périmètre et une durée. Un transfert du sol à une plante modifie la répartition dans le bassin si les deux y sont inclus. [1]'],
    ['Décrire une sortie','L’azote transporté par une rivière qui quitte le bassin franchit la frontière choisie. Une transformation chimique peut modifier la forme de l’azote, tandis qu’un transfert franchissant la frontière modifie la quantité comptabilisée. Ces questions doivent être suivies séparément. [1]'],
    ['Fermer un bilan fictif','Si 14 unités arrivent et 9 quittent le bassin pendant une année, le stock total augmente de 5 unités dans ce modèle à flux exhaustifs. Le calcul ne permet pas de localiser l’accumulation sans mesures des réservoirs.']
  ],'Pendant une année, un bassin fictif reçoit 18 kg d’azote et en exporte 11 kg. On suppose que ces données couvrent tous les flux qui franchissent la frontière. Les plantes absorbent aussi 6 kg d’azote déjà présents dans son sol. Calculez la variation du stock total ; si le stock au début était de 50 kg, quel est le stock final ? Peut-on en déduire le stock final du sol seul ?',
  '∆stock total = 18 − 11 = +7 kg d’azote sur l’année. Le stock final vaut 50 + 7 = 57 kg dans le bilan supposé exhaustif. Les 6 kg se déplacent du sol vers les plantes à l’intérieur du même périmètre : ils ne modifient pas le total. La répartition finale exige les stocks initiaux par compartiment et leurs flux propres.',
  ['Quel flux réduit directement le stock du bassin ?', ['L’export par la rivière à sa sortie.', 'Le transfert local du sol aux racines.', 'Le déplacement entre deux parcelles du bassin.'],0,'L’export franchit la frontière du système étudié.'],cycleSource),
  jeu:consolidationLesson('observation','Game design · Mener un test de jeu','Distinguer une observation de test et une décision de conception.',[
    ['Définir une question de test','Choisissez une règle de votre prototype et la conduite attendue. Si une règle doit créer un arbitrage, relevez les options réellement envisagées. Préparez le même scénario de départ afin de comparer plusieurs essais. [1]'],
    ['Observer avant d’intervenir','Notez les premiers choix, les hésitations et les erreurs de compréhension. Si vous devez expliquer une règle, indiquez le moment de votre intervention. Un court entretien après la partie permet de vérifier pourquoi la personne a agi ainsi.'],
    ['Préparer une itération','Un comportement peut venir du coût de l’action ou d’un manque de lisibilité. Choisissez une hypothèse, modifiez un seul élément et testez à nouveau. Conservez un exemple qui contredit votre attente pour guider la suite. [1]']
  ],'Trois joueurs ignorent une action de secours. Écrivez deux hypothèses et un plan de test qui mesure séparément visibilité et intérêt.',
  'Vérifiez d’abord si les joueurs peuvent décrire l’action après lecture. Comparez ensuite, dans des situations similaires, leur usage avec le même affichage et un coût différent. Une option connue mais rarement rentable suggère une autre intervention qu’une option passée inaperçue.',
  ['Quelle note constitue une observation directe ?', ['Deux joueurs n’ont jamais utilisé l’action de secours.', 'L’action est inutile dans tous les cas.', 'Les joueurs détestent cette règle.'],0,'La fréquence observée ne présuppose pas les motivations ni une conclusion générale.'],playtestSource)
});

libraryAdditions.push(...[
  [compositionSource,'art','composition'],
  [cycleSource,'ecologie','azote'],
  [playtestSource,'jeu','observation']
].map(([[author,title,year,url,evidence],courseKey,lessonId])=>({
  region:'Amériques',author,title,year,url,evidence,courseKey,lessonId,language:'anglais',
  level:'premier cycle',access:'lecture publique',rights:'Conditions de réutilisation indiquées par la source',consulted:'27/11/2026'
})));

/* Économie I : six cas d’application originaux et leurs références. */
const economicsCycleOneCases = [
  [
    "arbitrages",
    "Comparer des gains nets",
    "Deux créneaux incompatibles : tutorat à 24 € avec 7 € de trajet, traduction à 19 € sans frais. Que choisir et quel est le coût d’opportunité de ce choix ?",
    "1. Le tutorat rapporte 24 − 7 = 17 € nets. 2. La traduction rapporte 19 €. 3. Choisir la traduction sur le seul critère monétaire. 4. Le coût d’opportunité est la valeur de la meilleure option abandonnée, soit 17 €. L’avantage net du choix est de 2 €. Si un créneau de repos est mieux valorisé, le classement peut changer.",
    "Coût d’opportunité : valeur de la meilleure possibilité réalisable à laquelle on renonce.",
    [
      "CORE Econ",
      "The Economy 2.0 Microeconomics · Unité 3",
      "s. d.",
      "https://books.core-econ.org/the-economy/en/index.html",
      "Arbitrage entre revenu et temps libre."
    ]
  ],
  [
    "equilibre",
    "Comparer deux équilibres",
    "Avec Qd = 28 − 2P et Qs = 2P, calculez l’équilibre, puis recommencez si la constante de demande passe à 32.",
    "1. Résoudre 28 = 4P, soit P = 7 et Q = 14. 2. Après changement, 32 = 4P, soit P = 8 et Q = 16. 3. La demande s’est déplacée : à chaque prix elle augmente de quatre unités. L’offre reste identique et la quantité offerte augmente le long de la courbe. Vérifier les unités et préciser que le modèle suppose les autres facteurs constants.",
    "Équilibre partiel : prix et quantité qui égalisent offre et demande sur le marché modélisé.",
    null
  ],
  [
    "institutions",
    "Distinguer accès et prix réglementé",
    "Dans le modèle Qd = 20 − 2P et Qs = 2P, comparez les effets des plafonds à 3 et 6. Que faut-il savoir pour juger l’accès ?",
    "1. P équilibre = 5, Q = 10. 2. À 3, Qd = 14 et Qs = 6. L’excès de demande vaut 8 unités. 3. À 6, le plafond est supérieur au prix d’équilibre et ne s’applique pas au résultat. 4. Identifier les bénéficiaires, les critères d’attribution et la qualité. Le calcul seul ne détermine pas l’équité.",
    "Excès de demande : quantité demandée moins quantité offerte au prix considéré.",
    [
      "OpenStax",
      "Principles of Economics 3e · §3.5",
      "2022",
      "https://openstax.org/books/principles-economics-3e/pages/3-5-demand-supply-and-efficiency",
      "Effets des plafonds et limites d’une appréciation par le surplus."
    ]
  ],
  [
    "monnaie",
    "Relier bilan bancaire et pouvoir d’achat",
    "Une banque accorde un prêt de 200 € et crédite le dépôt de son client. Indiquez les deux écritures pour la banque. Que devient le nombre de paniers achetables avec 200 € si le panier passe de 40 € à 50 € ?",
    "1. À l’actif, la banque inscrit une créance de 200 €. 2. Au passif, elle inscrit un dépôt de 200 €. Ce bilan décrit l’octroi, avant un paiement ou un remboursement. 3. 200 ÷ 40 = 5 paniers, puis 200 ÷ 50 = 4. 4. La quantité achetable baisse de 20 % et le prix du panier monte de 25 %. Un panier isolé ne mesure pas l’inflation générale.",
    "Dépôt bancaire : créance du client et dette de la banque à son égard.",
    [
      "McLeay, Radia et Thomas · Bank of England",
      "Money creation in the modern economy",
      "2014",
      "https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy",
      "Écritures de prêt et dépôt, et contraintes imposées à la création monétaire."
    ]
  ],
  [
    "crises",
    "Distinguer liquidité et solvabilité",
    "Une banque fictive a 15 en caisse et 95 de prêts. Ses engagements valent 90 et elle reçoit 30 de demandes de remboursement. Calculez le besoin de liquidité et l’effet d’une décote de 25 sur les prêts.",
    "1. À la valeur retenue initialement, 15 + 95 − 90 = 20 d’actif net. 2. La caisse manque de 30 − 15 = 15 pour les retraits immédiats. 3. Après la décote, l’actif net est 20 − 25 = −5. 4. La banque était initialement illiquide face à ces retraits, puis devient insolvable dans le modèle si la baisse de valeur se matérialise. Les deux diagnostics supposent une date et des valeurs d’actifs explicites.",
    "Liquidité : capacité à payer à temps. Solvabilité : capacité à couvrir les engagements avec la valeur des actifs dans le cadre retenu.",
    [
      "Gary Richardson · Federal Reserve History",
      "Banking Panics of 1930–31",
      "2013",
      "https://www.federalreservehistory.org/essays/banking-panics-1930-31",
      "Étude historique américaine, distincte du bilan fictif."
    ]
  ],
  [
    "elasticite",
    "Relier sensibilité et recettes",
    "Le prix passe de 8 à 12 et la quantité de 120 à 80. Calculez l’élasticité-prix de la demande par le point milieu et comparez les recettes.",
    "1. Variation relative de Q : −40 ÷ 100 = −40 %. 2. Variation relative de P : 4 ÷ 10 = +40 %. 3. Élasticité signée = −1, valeur absolue = 1. 4. Recettes : 8 × 120 = 960 et 12 × 80 = 960. Les recettes sont identiques aux deux points. Cela ne décrit ni le bénéfice ni l’élasticité en dehors de cet intervalle.",
    "Élasticité-prix : rapport d’une variation relative de quantité à une variation relative de prix.",
    [
      "OpenStax",
      "Principles of Economics 3e · §5.3",
      "2022",
      "https://openstax.org/books/principles-economics-3e/pages/5-3-elasticity-and-pricing",
      "Relation entre élasticité et recettes."
    ]
  ]
];
for (const [id, title, task, correction, glossary, source] of economicsCycleOneCases) {
  const lesson = economicsLessons.find(item => item.id === id);
  lesson.sections.push([title, task], ['Notion à retenir', glossary]);
  lesson.activity += '\n\nTravail pratique complémentaire : ' + task;
  lesson.correction += '\n\nCorrigé du travail pratique : ' + correction;
  lesson.revisionQuestions = [
    ...(lesson.revisionQuestions || []),
    {kind:'recall', prompt:task, answer:correction, notionIds:[title], difficulty:'application', remediation:'Reprendre les calculs et isoler la conclusion qui dépend des hypothèses.'}
  ];
  if (source) lesson.sources.push(source);
}

const economicsCycleOneSeminars = [
  [
    "arbitrages",
    "Une ville peut ouvrir une salle de révision ou un espace associatif pendant les mêmes heures. Construire une comparaison et distinguer coûts, bénéfices et effets distributifs.",
    "Critères : contrainte et options (5), comparaison marginale (7), bénéficiaires et limites (8). Fixer le budget et la période. Comparer les bénéfices de l’option retenue à ceux de la meilleure option réalisable écartée. Tester l’effet d’un changement du nombre de personnes concernées. Décrire séparément coûts monétaires, temps d’accès et accès des groupes. Sans pondération justifiée, présenter plusieurs conclusions conditionnelles."
  ],
  [
    "equilibre",
    "Deux déplacements de courbes font monter le prix et baisser la quantité. Quelles hypothèses peut-on écarter dans le modèle du cours ?",
    "Critères : hypothèses (6), raisonnement (8), données et limites (6). À demande inchangée, une contraction de l’offre produit les deux signes. Une hausse seule de la demande augmente normalement les deux dans ce modèle. Un mouvement conjoint des deux courbes reste possible. Chercher des données sur coûts, volumes et caractéristiques du marché, puis préciser la période et la comparabilité."
  ],
  [
    "institutions",
    "Comparer un prix plafond et une aide ciblée pour améliorer l’accès à une ressource rare. Proposer des indicateurs de résultat et des groupes à comparer.",
    "Critères : mécanismes (7), indicateurs (7), limites (6). Le plafond contraignant peut créer un excès de demande et déplacer l’attribution vers la file d’attente. L’aide ciblée réduit le prix payé par certains ménages, mais une part peut se répercuter dans le prix du marché selon les réponses de l’offre et de la demande. Comparer taux d’accès, délais, qualité, coût public et effets pour les personnes non aidées."
  ],
  [
    "monnaie",
    "Deux ménages reçoivent la même hausse de revenu nominal, mais composent des paniers différents. Comment comparer l’évolution de leur pouvoir d’achat ?",
    "Critères : définition (5), procédure (8), limites (7). Fixer les quantités de chaque panier et calculer son coût aux deux dates. Rapporter le revenu disponible au coût du panier pour exprimer le nombre de paniers achetables. Les résultats peuvent diverger si les prix relatifs changent. Documenter les sources de prix, la couverture et la substitution possible."
  ],
  [
    "crises",
    "Comment un soutien de liquidité et une garantie des dépôts peuvent-ils agir sur les retraits ? Distinguer une difficulté temporaire et une perte persistante de valeur.",
    "Critères : diagnostic (7), mécanismes (7), limites (6). Comparer la caisse aux retraits à l’échéance et la valeur des actifs aux engagements. Un soutien de liquidité peut éviter de vendre des actifs en urgence. Une garantie crédible peut réduire l’incitation à retirer avant les autres. Une valeur d’actif durablement insuffisante réclame un diagnostic de solvabilité et d’autres mesures. Mentionner les conditions d’éligibilité et les incitations."
  ],
  [
    "elasticite",
    "Une entreprise relève son prix et voit ses recettes augmenter. Peut-on déduire une hausse du bénéfice ou estimer l’élasticité à partir de ces deux observations ?",
    "Critères : données et calcul (7), identification (7), portée (6). Les quantités et prix aux deux dates sont nécessaires au calcul du point milieu. Pour l’interpréter comme un mouvement le long d’une demande, examiner promotions, concurrence et saisonnalité. La hausse de recettes ne suffit pas pour déduire le bénéfice, qui dépend aussi des coûts. Proposer une comparaison et définir l’intervalle étudié."
  ]
];
for (const [id, task, correction] of economicsCycleOneSeminars) {
  const lesson = economicsLessons.find(item => item.id === id);
  lesson.seminar = task;
  lesson.seminarCorrection = correction;
  const rubric = correction.slice(10, correction.indexOf(').') + 1).split(', ');
  lesson.assessmentGuide = {...lesson.assessmentGuide, rubric, answer: correction};
}

const mandarinCycleOneCases = [
  [
    "tons",
    "Lire un ton lexical",
    "Associer mā, má, mǎ et mà aux tons 1 à 4. Dans nǐ hǎo, distinguer la notation usuelle et la réalisation du premier ton dans la séquence.",
    "1. mā = 1, má = 2, mǎ = 3, mà = 4. 2. La graphie usuelle nǐ hǎo conserve les tons lexicaux 3 + 3. 3. Devant un troisième ton, le premier se réalise typiquement avec une montée proche d’un deuxième ton. 4. Le pinyin donne une convention de transcription. Pour juger la réalisation, comparer des enregistrements de différents locuteurs.",
    "Sandhi tonal : changement de la réalisation tonale selon l’environnement."
  ],
  [
    "saluer",
    "Se présenter en trois répliques",
    "Produire un dialogue comportant une salutation, une présentation avec 我叫 et une question sur le nom. Ajouter le pinyin et la traduction.",
    "Exemple : A 你好！我叫李明。你叫什么名字？ Nǐ hǎo! Wǒ jiào Lǐ Míng. Nǐ jiào shénme míngzi? Bonjour, je m’appelle Li Ming. Comment t’appelles-tu ? B 我叫王丽。 Wǒ jiào Wáng Lì. Je m’appelle Wang Li. Vérifier les accents, les syllabes neutres de shénme et míngzi et l’ordre de la question.",
    "Pinyin : transcription du mandarin standard avec un alphabet latin et des marques de ton."
  ],
  [
    "caracteres",
    "Comparer la forme et la lecture",
    "Comparer 妈 mā, 马 mǎ et 吗 ma. Dire quelle forme se répète, puis préciser ce qui doit être contrôlé dans le lexique.",
    "1. 马 apparaît seul et comme composant dans 妈 et 吗. 2. Il peut orienter vers une famille sonore. Vérifier le sens, la lecture et le ton pour chaque entrée. 3. 妈 mā désigne la mère, 马 mǎ le cheval, et 吗 ma intervient comme particule interrogative dans un énoncé comme 你好吗？. La présence d’un composant ne garantit ni un ton ni un sens.",
    "Composant : élément graphique d’un caractère. Son rôle peut être lié au sens, à la prononciation ou à l’histoire graphique."
  ],
  [
    "qin",
    "Interpréter une inscription",
    "Une notice fictive signale un objet portant une inscription administrative datée des Qin. Formuler une observation, une hypothèse et une vérification.",
    "1. L’inscription est signalée dans la notice. Noter transcription, datation et provenance si elles sont données. 2. Une fonction administrative est une hypothèse. Comparer des objets de contexte identifié, avec des inscriptions similaires. 3. Une seule inscription ne suffit pas à estimer l’uniformité de l’administration dans tout l’empire.",
    "Provenance : origine documentée d’un objet. Le lieu de découverte et le lieu de production peuvent différer."
  ],
  [
    "han",
    "Distinguer dépôt et usage quotidien",
    "Un objet est trouvé dans une tombe d’élite Han. Quelles informations sont nécessaires pour décider s’il était utilisé de la même façon hors de la tombe ?",
    "1. Distinguer sa présence attestée dans le dépôt et l’usage proposé. 2. Examiner matériau, traces d’usure et objets comparables dans des habitations et d’autres tombes. 3. Préciser le statut social et la date des comparaisons. 4. Une absence dans les habitations peut dépendre de la conservation ou des fouilles.",
    "Contexte archéologique : position d’un objet et relations documentées avec les dépôts et objets voisins."
  ]
];
for (const [id,title,task,correction,glossary] of mandarinCycleOneCases) {
  const lesson = mandarinLessons.find(item => item.id === id);
  lesson.sections.push([title, task], ['Notion à retenir',glossary]);
  lesson.activity += '\n\nTravail pratique : '+task;
  lesson.correction += '\n\nCorrigé détaillé : '+correction;
  lesson.seminar = task+' Justifiez vos choix et précisez ce que votre réponse permet de vérifier.';
  lesson.seminarCorrection = correction;
  lesson.revisionQuestions = [...(lesson.revisionQuestions || []), {
    kind:'recall',prompt:task,answer:correction,notionIds:[title],difficulty:'application',
    remediation:'Reprendre les formes ou les observations une à une et vérifier leurs limites dans le dossier du cours.'
  }];
}
