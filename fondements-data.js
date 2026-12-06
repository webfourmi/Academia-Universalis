const coreEconomy = ['OpenStax', 'Principles of Economics 2e · Choices under scarcity', '2017', 'https://openstax.org/books/principles-economics-2e/pages/2-key-concepts-and-summary', 'Contrainte budgétaire, arbitrages et raisonnement marginal.'];
const markets = ['OpenStax', 'Principles of Economics 3e · Demand, Supply, and Equilibrium', '2022', 'https://openstax.org/books/principles-economics-3e/pages/3-1-demand-supply-and-equilibrium-in-markets-for-goods-and-services', 'Équilibre et lecture des courbes.'];
const argumentation = ['OpenStax', 'Introduction to Philosophy · Arguments', '2022', 'https://openstax.org/books/introduction-philosophy/pages/5-3-arguments', 'Prémisses, validité et arguments inductifs.'];
const mandarin = ['Julian K. Wheatley · MIT OpenCourseWare', 'Learning Chinese · Sounds and Symbols: An Overview of Pinyin', '2011', 'https://ocw.mit.edu/courses/res-21g-003-learning-chinese-a-foundation-course-in-mandarin-spring-2011/01af9a25b804b7d58a26fa580691df4f_MITRES_21G_003S11_pinyin.pdf', 'Notation des sons et des tons du mandarin standard.'];
const qin = ['Smithsonian National Museum of Asian Art', 'Qin Dynasty (221–206 BCE)', 's. d.', 'https://asia.si.edu/education/educator-resources/teaching-china-with-the-smithsonian/explore-by-dynasty/qin-dynasty/', 'Conquête et administration impériale.'];

const economicsLessons = [
  {
    id: 'arbitrages',
    revisionQuestions: [{"kind":"recall","prompt":"Une heure de tutorat rapporte 22 €, la traduction 18 € et la saisie 12 €. Le trajet du tutorat coûte 6 €. Quel choix maximise le gain net ?","answer":"1. Calculer le gain net du tutorat : 22 − 6 = 16 €.\n2. Comparer les trois gains nets : 16 €, 18 €, 12 €.\n3. Choisir la traduction (18 €), soit 2 € de plus que le tutorat.\n4. Le coût d’opportunité du tutorat est 18 €, valeur de la meilleure alternative, et non la somme des alternatives. Le modèle ignore la fatigue et la formation.","notionIds":["Coût d’opportunité","Choix sous contrainte"],"difficulty":"application","remediation":"Reprendre Identifier les options et Poser un modèle."}], title: 'Choisir sous contrainte',
    goal: 'Calculer un coût d’opportunité et justifier une décision à la marge.',
    prerequisite: 'Rappel facultatif : Opérations arithmétiques simples.',
    sections: [
      ['Identifier les options', 'Un coût d’opportunité est la valeur de la meilleure option à laquelle on renonce. Si trois activités sont possibles au même moment, on compare l’activité choisie à la meilleure alternative réalisable. Additionner les deux alternatives reviendrait à supposer qu’on pouvait les exercer ensemble.'],
      ['Raisonner à la marge', 'Une décision sur une heure de travail supplémentaire se juge à partir de son bénéfice et de son coût supplémentaires. Même si les trois premières heures de travail étaient très productives, la quatrième peut rapporter moins que ce qu’apporterait une heure de repos.'],
      ['Poser un modèle', 'Le résultat dépend des options, de la contrainte et du critère retenu. Des gains en euros, du temps libre et de la fatigue ne s’additionnent pas sans convention. Précisez l’unité de comparaison et les éléments laissés hors du calcul.']
    ],
    diagram: ['Une heure disponible', ['Option', 'Valeur fictive'], [['Tutorat', '22 €'], ['Traduction', '18 €'], ['Saisie', '12 €']]],
    dossier: 'Dans [1], repérez une situation où le budget réduit l’ensemble des choix possibles. Identifiez l’option sacrifiée à la marge.',
    activity: 'Dans le tableau, calculez le coût d’opportunité du tutorat. Si le tutorat entraîne 6 € de trajet et les autres options aucun frais, que choisissez-vous sur le seul critère monétaire ?',
    correction: '1) Comparer les alternatives au tutorat : 18 € > 12 €, donc son coût d’opportunité est 18 €. 2) Soustraire les frais du gain brut : 22 − 6 = 16 €. 3) Comparer 16 €, 18 € et 12 € : la traduction maximise le gain net, avec 2 € de plus que le tutorat. Cette conclusion repose sur le seul critère monétaire.',
    quiz: ['Quel montant désigne la meilleure alternative au tutorat avant frais ?', ['12 €', '18 €', '30 €'], 1, 'La traduction domine la saisie si les activités sont mutuellement exclusives.'],
    seminar: 'Qu’ajouteriez-vous au modèle pour tenir compte d’un objectif de formation ?',
    review: 'À J+2, refaites le calcul avec un trajet à 3 €. À J+7, trouvez un exemple sans argent.',
    sources: [coreEconomy]
  },
  {
    id: 'equilibre',
    revisionQuestions: [{"kind":"recall","prompt":"Si Qd = 24 − 2P et Qs = 2P, calculez le prix et la quantité d’équilibre.","answer":"1. À l’équilibre, Qd = Qs : 24 − 2P = 2P.\n2. Ajouter 2P aux deux membres : 24 = 4P.\n3. Diviser par 4 : P = 6.\n4. Remplacer P dans l’offre : Q = 2 × 6 = 12. Vérifier la demande : 24 − 12 = 12.\n5. Par rapport au modèle initial (P = 5, Q = 10), les deux augmentent. Ce résultat dépend des courbes supposées ; il ne constitue pas un jugement sur l’équité.","notionIds":["Équilibre de marché"],"difficulty":"application","remediation":"Relire Trouver le point commun ; OpenStax Principles of Economics 3e, §3.1."}], title: 'Offre, demande et équilibre',
    goal: 'Calculer un prix d’équilibre et distinguer un mouvement sur une courbe de son déplacement.',
    prerequisite: 'Rappel facultatif : Résoudre une équation du premier degré.',
    sections: [
      ['Lire les courbes', 'Une courbe de demande associe à chaque prix une quantité demandée en maintenant constants les autres facteurs du modèle. Une variation du seul prix change la quantité demandée le long de cette courbe. Un changement des préférences peut modifier la quantité demandée à chaque prix.'],
      ['Trouver le point commun', 'Avec Qd = 20 − 2P et Qs = 2P, l’équilibre vérifie 20 − 2P = 2P, donc P = 5 et Q = 10. À P = 4, la demande vaut 12 et l’offre 8. Le modèle indique un excès de demande de 4 unités.'],
      ['Interpréter avec prudence', 'Le modèle décrit un marché stylisé. Stocks, contrats, rationnement, délais et pouvoir de marché peuvent influer sur l’ajustement observé. L’équilibre n’indique pas qui bénéficie du marché ni si le résultat est souhaitable.']
    ],
    diagram: ['Quantités fictives', ['Prix', 'Demandée', 'Offerte'], [['4', '12', '8'], ['5', '10', '10'], ['6', '8', '12']]],
    dossier: 'Dans [1], vérifiez comment les auteurs définissent un excès d’offre et un excès de demande.',
    activity: 'Supposez que la demande devienne Qd = 24 − 2P. Recalculez le prix et la quantité et décrivez le changement de la courbe.',
    correction: '1) Égaliser offre et demande : 24 − 2P = 2P. 2) Ajouter 2P aux deux membres : 24 = 4P. 3) Diviser par 4 : P = 6. 4) Substituer dans l’offre : Q = 2 × 6 = 12 ; vérifier dans la demande : 24 − 2 × 6 = 12. 5) Comparer au modèle initial : à chaque prix, la demande augmente de 4 unités. La courbe de demande se déplace ; le nouvel équilibre se situe plus haut sur la courbe d’offre inchangée.',
    quiz: ['À P = 6 dans le tableau initial, l’excès d’offre est de…', ['2 unités', '4 unités', '6 unités'], 1, '12 unités offertes moins 8 demandées donnent 4.'],
    seminar: 'Que faudrait-il mesurer pour distinguer un choc de coûts d’un changement de préférences ?',
    review: 'À J+2, refaites le calcul de mémoire. À J+7, dessinez les courbes.',
    sources: [markets]
  },
  {
    id: 'institutions',
    revisionQuestions: [{"kind":"recall","prompt":"Dans le modèle du cours, un prix plafond de 4 est imposé. Calculez la pénurie et expliquez pourquoi elle ne suffit pas à juger l’équité.","answer":"1. Au prix 4, Qd = 20 − 2 × 4 = 12.\n2. Qs = 2 × 4 = 8.\n3. Excès de demande : 12 − 8 = 4 unités.\n4. Le plafond est inférieur au prix d’équilibre 5 : il est contraignant sous les hypothèses du modèle.\n5. L’équité dépend notamment de la répartition des 8 unités et des coûts d’accès. Il faut un critère normatif explicite.","notionIds":["Prix plafond","Rationnement","Analyse positive et normative"],"difficulty":"analysis","remediation":"Reprendre Modifier une règle et Évaluer une proposition."}], title: 'Règles de marché et accès aux biens',
    goal: 'Séparer un résultat positif (ce qui se produit) d’un jugement normatif (ce qui devrait être).',
    prerequisite: 'Rappel facultatif : Offre, demande et équilibre.',
    sections: [
      ['Modifier une règle', 'Considérons l’équilibre fictif P = 5, Q = 10 du cours précédent. Une règle qui fixe un prix maximum à 4 rend la contrainte active dans ce modèle. Elle crée un excès de demande de 4 unités si les courbes sont maintenues et si les échanges respectent le plafond.'],
      ['Décrire l’allocation', 'Quand les demandes dépassent l’offre, le prix officiel ne suffit plus à dire qui reçoit le bien. File d’attente, critères administratifs ou accès privilégié peuvent déterminer les bénéficiaires. Il faut mesurer à la fois le prix, la quantité réellement obtenue et les coûts d’accès.'],
      ['Évaluer une proposition', 'Un prix affiché plus bas et un accès plus équitable sont deux résultats distincts. Juger l’équité exige un critère explicite, par exemple la priorité aux personnes les plus dépendantes du bien, et des données sur sa mise en œuvre.']
    ],
    diagram: ['Évaluer une règle', ['Dimension', 'Indicateur'], [['Prix', 'Prix payé.'], ['Accès', 'Quantité et temps d’attente.'], ['Répartition', 'Bénéficiaires par groupe.']]],
    dossier: 'Utilisez le modèle de [1] pour comparer prix d’équilibre et excès de demande. Explicitez les hypothèses que vous maintenez.',
    activity: 'Écrivez deux critères pour comparer une file d’attente et l’attribution sur dossier, puis proposez une mesure pour chacun.',
    correction: 'On peut comparer le temps d’accès et la part de bénéficiaires appartenant à un groupe prioritaire. La première mesure demande des temps observés, la seconde des critères et des effectifs. Les conclusions peuvent diverger selon le critère.',
    quiz: ['Quel indicateur renseigne directement sur le rationnement ?', ['Le nombre de demandes non satisfaites.', 'Le nom de la règle.', 'L’unité monétaire.'], 0, 'Le rationnement se manifeste dans l’accès effectif au bien.'],
    seminar: 'Peut-on juger une règle en comparant seulement les prix affichés ?',
    review: 'À J+2, séparez une prédiction d’un jugement. À J+7, critiquez une affirmation sur le prix et l’accès.',
    sources: [markets]
  }
];

const logicLessons = [
  {
    id: 'premisses',
    correctionAfterAttempt: true,
    revisionQuestions: [{"kind":"recall","prompt":"Un projet coûte plus que les recettes prévues. Faut-il nécessairement trouver un financement supplémentaire ?","answer":"1. Identifier la prémisse explicite : dépenses supérieures aux recettes.\n2. Identifier la conclusion proposée : financement supplémentaire nécessaire.\n3. Ajouter les conditions : dépenses maintenues, aucune autre recette disponible.\n4. Sans ces conditions, réduire les dépenses est une alternative. La conclusion est donc conditionnelle.","notionIds":["Prémisses implicites"],"difficulty":"analysis","remediation":"Restaurer une étape implicite"}], title: 'Reconstruire un argument',
    goal: 'Identifier une conclusion, une prémisse explicite et une prémisse implicite.',
    prerequisite: "Aucun prérequis technique. Savoir reformuler une phrase avec ses propres mots suffit. Prévois une première lecture suivie de l’exercice de budget.",
    sections: [
      ["Repérer le rôle de chaque phrase", "À la bibliothèque, l’étage ferme. Une personne propose d’ouvrir plus longtemps au rez-de-chaussée. Peut-être es-tu déjà en train de chercher combien de places il reste. Avant d’enquêter sur les places, séparons ce que la personne cherche à obtenir de la raison qu’elle donne. Elle cherche à faire accepter une décision, prolonger les horaires. La fermeture de l’étage sert de raison à cette décision. Dans le sens étudié ici, un argument est un ensemble de raisons proposées à l’appui d’une conclusion. Chaque raison utilisée dans ce rôle est une prémisse. La conclusion est l’affirmation que le raisonnement cherche à rendre acceptable, qu’il s’agisse d’un fait ou d’une décision. [1, 2]\n\nDans « Puisque l’étage ferme, il faudrait prolonger les horaires au rez-de-chaussée », la raison vient en premier. Réécris la même phrase ainsi : « Il faudrait prolonger les horaires au rez-de-chaussée, puisque l’étage ferme. » Les rôles restent les mêmes. Le mot « puisque » introduit ici la raison, quelle que soit sa place. « Donc » annonce souvent la conclusion, mais le meilleur test consiste à demander : si l’on contestait l’affirmation principale, que proposerait l’auteur pour la défendre ?\n\nCompare « L’étage ferme à dix-huit heures. Le rez-de-chaussée ouvre à neuf heures. » avec « Puisque l’étage ferme, il faudrait prolonger les horaires du rez-de-chaussée. » Dans le premier passage, deux informations sont données sans qu’une phrase soit présentée comme une raison d’accepter l’autre. Dans le second, on peut décrire un passage de la raison à la conclusion. Ce passage s’appelle une inférence. Repérer l’inférence permet de formuler la question qui manquait : pourquoi la fermeture de l’étage justifierait-elle précisément d’ouvrir plus longtemps ?"],
      ["Restaurer une étape implicite", "Une prémisse est explicite si le texte la donne. Elle est implicite si on doit la formuler pour rendre intelligible le passage proposé. Revenons à la bibliothèque. Si la fermeture ne gêne personne aux horaires habituels, le constat reste exact alors que la décision paraît peu motivée. Premier lien possible : la fermeture laissera des lecteurs sans possibilité de venir étudier. Même dans ce cas, ouvrir plus longtemps ne serait utile que si certains lecteurs pouvaient venir au nouveau créneau. Ce second lien concerne l’effet de la solution. Le tableau du chapitre indique où chaque pièce intervient.\n\nOn pourrait reconstruire l’argument sous une forme plus forte : « Cette fermeture laissera des lecteurs sans place à tout moment. Prolonger les horaires est la seule solution. » Rien dans le texte ne permet d’attribuer ces deux affirmations à la personne. Une reconstruction fidèle note le statut de chaque ajout. On peut écrire : « L’argument suppose, par exemple, qu’une partie du public perdra un accès utile et pourra se reporter sur les heures ajoutées. » On obtient deux hypothèses que les horaires actuels, le taux d’occupation et les disponibilités du public permettraient d’examiner.\n\nPrenons un cas fictif plus court. « La salle B est libre ce soir, donc déplaçons-y la réunion. » Une salle libre est disponible à l’horaire demandé. Pour conseiller le déplacement, il faut aussi qu’elle soit utilisable pour la réunion. Si la réunion compte 25 personnes et que la salle en accueille 12, la raison initiale reste vraie, mais la conclusion perd son appui. Si la salle accueille les 25 personnes et satisfait les autres contraintes déjà posées, elle devient une option raisonnable. Cette lecture ajoute juste ce qu’il faut pour mettre le raisonnement à l’épreuve."],
      ["Reformuler puis évaluer", "On peut maintenant poser deux questions dans l’ordre. D’abord, quelle reconstruction rend le passage intelligible tout en restant fidèle au texte ? Ensuite, et seulement une fois cette lecture explicite, qu’est-ce qui mérite notre assentiment ? Une objection peut viser la vérité d’une prémisse, comme une réouverture de l’étage qui contredirait le constat. Elle peut aussi viser le lien. Si l’étage ferme mais que le bas reste peu occupé aux horaires habituels, le constat tient et la solution proposée perd de sa force. Un cas construit où la raison donnée résiste mais où la conclusion n’est plus justifiée est ici un contre-exemple à la suffisance de cette raison.\n\nLa reconstruction gagne en force si on peut dire ce qu’il faudrait observer. Dans notre cas, compter les places aux heures chargées établirait l’existence d’un manque. Demander quels lecteurs peuvent utiliser une plage plus tardive évaluerait l’effet de la solution. Ces deux contrôles portent sur deux prémisses distinctes. Si la solution reste une préférence à discuter, plusieurs options peuvent demeurer raisonnables. Une déduction est plus exigeante : elle prétend que la conclusion doit suivre si les prémisses sont vraies. Ce cas sera approfondi dans le cours sur la validité. [1, 2]\n\nRelis une dernière fois la proposition du début. Reformule-la avec « parce que », indique une hypothèse sous la forme « cela suppose que… », puis imagine un cas où la phrase de départ resterait vraie et où tu ne suivrais pas le conseil. Tu as alors séparé la raison donnée, le lien proposé et le jugement porté sur l’argument. Le même travail s’applique à une interprétation d’archive ou à une décision prise à partir d’une mesure."]
    ],
    diagram: ["Anatomie de l’argument de la bibliothèque · Cas construit pour ce chapitre à partir de la distinction entre prémisse et conclusion [1, 2]", ["Fonction", "Énoncé", "Contrôle possible"], [["Raison donnée", "L’étage ferme.", "Vérifier la fermeture et sa durée."], ["Hypothèse sur le besoin", "Des lecteurs perdront un accès utile aux horaires habituels.", "Mesurer l’occupation et la demande."], ["Hypothèse sur la solution", "Les heures ajoutées leur seront accessibles.", "Vérifier quand le public concerné peut venir."], ["Conclusion proposée", "Prolonger les horaires au rez-de-chaussée.", "Comparer cette proposition aux autres possibilités."]]],
    dossier: "Dans [1], observer comment une affirmation devient prémisse par le rôle qu’elle joue. Dans [2], le chapitre d’ouverture fait varier la place de la conclusion dans de courts textes. Chercher quel mot aide au repérage, puis vérifier que le rôle resterait reconnaissable si ce mot disparaissait.",
    activity: "Analysez « La dépense dépasse la recette prévue, donc le projet nécessite une autre source de financement. » Repérez la raison donnée et la conclusion. Expliquez quelle condition rend nécessaire le financement supplémentaire. Donnez enfin un cas où la raison est vraie mais où le financement supplémentaire pourrait être évité.",
    correction: "La raison donnée est que la dépense dépasse la recette prévue. La conclusion propose une solution précise : trouver une autre source de financement. Si les dépenses prévues doivent être maintenues et que la recette annoncée représente toutes les ressources déjà disponibles, il reste une somme à couvrir. Imaginez maintenant que la dépense soit de 1 050 € pour 1 000 € de recettes et qu’on puisse supprimer une dépense facultative de 50 €. L’écart annoncé était réel mais le budget révisé est équilibré. Le raisonnement a besoin d’une contrainte qui exclut cette révision. Si vous avez écrit « dépassement » dans la conclusion, reprenez la distinction entre la raison et la décision dans la première partie.",
    quiz: ['« La dépense dépasse la recette prévue, donc le projet nécessite une autre source de financement. » Quelle est la conclusion de ce raisonnement ?', ['La dépense dépasse la recette.', 'Le projet nécessite une autre source de financement.', 'Une source était prévue.'], 1, 'La personne donne le dépassement comme raison. Après « donc », elle dit ce qu’elle en conclut : le projet nécessite une autre source de financement.'],
    quizComplement: [
      ['« Il faudrait prolonger les horaires au rez-de-chaussée, puisque l’étage de la bibliothèque ferme. » Quelle raison la personne donne-t-elle ?', [
        'L’étage ferme.', 'Il faut prolonger les horaires.', 'Le rez-de-chaussée est complet.'
      ], 0, '« Puisque » introduit ici la raison. La fermeture est donc la prémisse explicite, même si elle vient après la conclusion. Le texte ne donne aucune information sur l’occupation du rez-de-chaussée.', 0],
      ['« L’étage ferme. Des lecteurs n’auront plus de place aux heures habituelles. Il faudrait donc ouvrir plus tard en bas. » Quelle hypothèse relie le manque de places à cette solution ?', [
        'L’étage fermera sans interruption.', 'Les lecteurs concernés pourront venir sur les heures ajoutées.', 'Tous les lecteurs préfèrent le rez-de-chaussée.'
      ], 1, 'Le problème est déjà formulé. Il reste à établir que des lecteurs concernés pourront utiliser les nouveaux horaires. Les deux autres propositions ne disent rien sur l’utilité de ce créneau pour ces lecteurs.', 1],
      ['« La salle B est libre ce soir, donc déplaçons-y la réunion de 25 personnes. » Quel cas met en défaut ce conseil tout en laissant vraie la raison donnée ?', [
        'La salle B est réservée et peut accueillir 30 personnes.', 'La salle B est libre et remplit toutes les conditions de la réunion.', 'La salle B est libre et ne peut accueillir que 12 personnes.'
      ], 2, 'Les 12 places laissent 13 personnes sans place. La salle reste libre, mais sa disponibilité ne suffit pas à justifier le déplacement. Une réservation contredirait plutôt la prémisse.', 2],
      ['« Le laboratoire a reçu 20 cartouches, donc toutes les équipes pourront faire leur essai demain. » Chaque essai utilise une cartouche et tous nécessitent le même modèle. Que faut-il vérifier pour établir que la livraison suffit ?', [
        'Le nombre d’essais prévus et combien des 20 cartouches sont du modèle requis.', 'La date de la livraison et le nombre de cartons.', 'Le nom du fournisseur et le prix de la livraison.'
      ], 0, 'Il faut une cartouche du bon modèle par essai. Pour 18 essais et 16 cartouches du bon modèle, deux essais resteraient sans cartouche malgré la livraison de 20. Le nombre d’essais et le stock utilisable permettent ce contrôle.', 2]
    ],
    seminar: "Une reformulation charitable peut-elle devenir trop généreuse avec l’auteur ? Reprenez l’argument de budget qui précède. Proposez une hypothèse plausible et une autre qui renforcerait le texte au-delà de ce qu’il dit. Pour chacune, précisez quelle information aiderait à en juger.",
    review: "À J+2, expliquer comment reconnaître la conclusion même lorsqu’elle apparaît en premier. À J+7, reconstruire l’argument sur le vernissage proposé dans le rappel actif, puis traiter le cas inédit de la numérisation.",
    sources: [argumentation, ["P. D. Magnus et al.", "forall x: Calgary · chapitre 1, Arguments", "2019", "https://openlogicproject.org/wp-content/uploads/2019/03/forallxyyc.pdf#page=11", "Comparer les rôles de la prémisse et de la conclusion à partir des exemples d’ouverture.", "anglais", "06/12/2026"]]
  },
  {
    id: 'validite',
    revision: 2,
    correctionAfterAttempt: true,
    revisionQuestions: [{"kind":"recall","prompt":"Si P implique Q et Q est vraie, peut-on conclure P ?","answer":"1. Tester P fausse et Q vraie.\n2. Dans ce cas P implique Q est vraie et Q est vraie.\n3. La conclusion P est pourtant fausse.\n4. Ce contre-modèle réfute la validité de l’affirmation du conséquent.","notionIds":["Validité déductive"],"difficulty":"analysis","remediation":"Construire un échec"}], title: 'Validité, vérité et contre-exemple',
    goal: 'Distinguer vérité, validité et solidité, appliquer le modus ponens et contrôler une déduction par un contre-modèle.',
    prerequisite: 'Savoir repérer les prémisses et la conclusion d’un argument. Le chapitre Reconstruire un argument peut servir de rappel.',
    sections: [
      ['Tester une forme', [
        'Dans un dossier d’archives, une fiche porte une date. Le règlement dit que toute fiche validée doit être datée. Peut-on classer cette fiche parmi les documents validés ? La date serait une excellente piste pour orienter une recherche. Pour trancher à partir de cette seule information, il faut toutefois savoir si une fiche peut être datée avant sa validation.',
        'Dans le chapitre précédent, tu as appris à distinguer la raison donnée et la conclusion. Reprenons ce geste. La règle sur les fiches validées est la première prémisse. Le fait que la fiche devant nous est datée est la seconde. La conclusion est que cette fiche est validée. Un raisonnement déductif prétend que la conclusion doit suivre dès que toutes ses prémisses sont vraies. On dit qu’il est valide quand aucune situation ne permet d’avoir à la fois toutes les prémisses vraies et une conclusion fausse. [1, 2]',
        'La vérité concerne un énoncé. Pour savoir si la fiche est validée, on pourrait consulter le registre de validation. La validité concerne le passage des prémisses à la conclusion. Pour la tester, on examine les situations compatibles avec les prémisses, y compris celles qui diffèrent de ce que l’on observe. Si le passage est valide et que les prémisses sont établies, on dit que l’argument est solide. [1, 2]'
      ].join('\n\n')],
      ['Reconnaître une forme valide', [
        'Changeons une seule chose. Imaginons que le registre confirme la validation de la fiche. La règle dit toujours que toute fiche validée porte une date. Appliquée à cette fiche, elle donne « si cette fiche est validée, alors elle porte une date ». Si la fiche est validée et qu’elle ne porte aucune date, la règle a été violée. Il est donc impossible de garder la règle et le constat de validation vrais dans un cas où la date serait absente.',
        'Notons P « cette fiche est validée » et Q « cette fiche porte une date ». La flèche de P → Q se lit « si P, alors Q ». Dans ce conditionnel, P est l’antécédent et Q le conséquent. Nous avons P → Q, puis P, et nous concluons Q. C’est le modus ponens. Le raisonnement a la même force lorsqu’on change le sujet. Si le règlement prévoit un courriel pour chaque inscription confirmée et si ton inscription est confirmée, le règlement te donne droit à un courriel. Pour établir qu’il est effectivement arrivé, il faut une information sur sa réception. [1, 2]',
        'On peut même raisonner correctement avec une règle qui se révélera fausse. Suppose que le règlement annonce à tort que tous les locaux autorisés ont été inspectés. À partir de cette règle et d’une autorisation particulière, l’inspection suit formellement. L’argument échoue comme preuve de l’inspection tant que la règle reste douteuse. Voilà pourquoi, dans un dossier réel, on vérifie aussi le contenu des prémisses.'
      ].join('\n\n')],
      ['Construire un échec', [
        'Reprenons la fiche datée du début. Pour éprouver le raisonnement, construis une situation qui préserve chacune des deux prémisses. Imaginons une fiche validée mardi, datée comme le règlement l’exige, et un brouillon créé mercredi, dont la date a été inscrite à la création. La fiche que nous étudions est le brouillon. Toutes les fiches validées sont datées dans cet exemple. Le brouillon étudié est lui aussi daté. Pourtant il est encore en attente de validation.',
        'Nous avons obtenu un contre-modèle, c’est-à-dire une situation où les prémisses sont toutes vraies et la conclusion fausse. La forme P → Q, Q, donc P est appelée affirmation du conséquent. Pour la réfuter, le tableau réunit les trois vérifications dans la même situation. Imaginer à la place une fiche validée sans date contredirait la règle. Cela renseignerait sur sa vérité, sans éprouver l’inférence à partir de cette règle. [1, 2]',
        'Supposons maintenant que le registre confirme effectivement la validation de la fiche datée. Cette confirmation rend la conclusion vraie dans le cas étudié. Le brouillon reste un contre-modèle qui montre ce que les prémisses auraient permis dans un autre cas. Pour déduire la validation à partir de la date, on pourrait ajouter « toute fiche datée est validée » ou « seules les fiches validées portent une date ». Cette dernière phrase signifie que la validation est nécessaire pour qu’une fiche soit datée. Elle impose Q → P, la réciproque du conditionnel de départ. Dans une archive qui date aussi ses brouillons, il faudrait écarter cette réciproque et chercher une autre preuve.'
      ].join('\n\n')],
      ['Réutiliser le test', [
        'Un rapport public indique qu’un vote a eu lieu. Le règlement garantit la publication d’un rapport si un projet est adopté. Pour évaluer l’inférence « le projet a été adopté », cherche une autre raison de publier un rapport. Un rejet peut laisser une trace au même endroit si le vote fait lui aussi l’objet d’une publication. Vérifie ensuite séparément le règlement, la présence du rapport et l’absence d’adoption. L’exercice te propose de mener ce raisonnement jusqu’au bout.',
        'Au moment de relire une déduction, écris les prémisses et la conclusion dans des phrases séparées. Demande-toi ensuite quelle situation rendrait la conclusion fausse tout en respectant toutes les prémisses. Si tu en construis une, précise pour chaque prémisse pourquoi elle reste vraie. Si tu défends la validité, explique quelle prémisse serait violée si la conclusion était fausse. Au prochain chapitre, on examinera des raisonnements qui soutiennent une conclusion avec des observations et dont la force peut changer avec de nouvelles données.'
      ].join('\n\n')]
    ],
    diagram: ['Vérifier un contre-modèle · Exemple construit pour ce chapitre à partir du test de validité [1, 2]', ['À vérifier', 'Situation du brouillon', 'Valeur'], [
      ['Règle P → Q', 'Toute fiche validée porte une date.', 'Vraie'],
      ['Prémisse Q', 'Le brouillon étudié porte une date.', 'Vraie'],
      ['Conclusion P', 'Le brouillon a été validé.', 'Fausse']
    ]],
    glossary: [
      ['Validité déductive', 'Impossibilité d’avoir toutes les prémisses vraies et la conclusion fausse dans une même situation.'],
      ['Solidité', 'Dans un argument déductif, validité et vérité de toutes les prémisses.'],
      ['Modus ponens', 'Passage de P → Q et P à Q.'],
      ['Contre-modèle', 'Situation où toutes les prémisses sont vraies et la conclusion est fausse.']
    ],
    dossier: 'Dans [1], suivre l’exemple qui oppose validité et solidité. Dans [2], lire la définition de validité puis construire un exemple personnel où toutes les phrases sont vraies dans la situation observée, alors que le raisonnement est invalide.',
    activity: 'Examine « Si le projet est adopté, un rapport est publié. Un rapport sur ce projet a été publié. Donc le projet a été adopté. » Construis un contre-modèle. Justifie la vérité des deux prémisses et la fausseté de la conclusion dans ce même cas. Quelle règle supplémentaire suffirait pour rendre ce passage valide ?',
    correction: 'Imaginons un règlement qui impose un rapport après chaque vote, adoption ou rejet. Le projet est rejeté et le rapport est publié. La règle qui figure dans la première prémisse est respectée : les projets adoptés donnent lieu à un rapport. La seconde prémisse est vraie puisque le rapport sur le projet rejeté existe. La conclusion est fausse puisque le vote a rejeté le projet. Si l’on pouvait établir que seuls les projets adoptés donnent lieu à un rapport, la publication impliquerait l’adoption. Notre contre-modèle montre précisément ce que cette nouvelle règle exclurait.',
    quiz: ['Pour invalider une forme, il suffit d’un cas où…', ['les prémisses et la conclusion sont vraies.', 'les prémisses sont vraies et la conclusion est fausse.', 'les prémisses sont fausses.'], 1, 'Ce cas montre que la conclusion ne découle pas nécessairement des prémisses.'],
    quizComplement: [
      ['« Tous les livres sont rouges. Ce volume est un livre. Donc il est rouge. » La première prémisse est fausse dans notre bibliothèque. Comment classer l’argument ?', [
        'Solide, si le volume examiné se trouve être rouge.', 'Invalide, puisque la première prémisse est fausse.', 'Valide, avec une prémisse fausse, donc non solide.'
      ], 2, 'Si tous les livres étaient rouges et si le volume était un livre, il serait rouge dans toute situation où ces prémisses sont vraies. La forme est valide. La solidité exige aussi que les prémisses soient effectivement vraies.', 0],
      ['Le règlement dit « Toute inscription confirmée donne droit à un courriel ». L’inscription de Sam est confirmée. Quelle conclusion suit nécessairement ?', [
        'Sam a droit à un courriel.', 'Sam a déjà reçu le courriel.', 'Les personnes sans confirmation ne reçoivent aucun courriel.'
      ], 0, 'Le règlement relie la confirmation au droit à un courriel. La confirmation étant donnée, ce droit suit. La réception du courriel et le traitement des autres inscriptions demandent des informations supplémentaires.', 1],
      ['« Toute fiche validée est datée. Cette fiche est datée. Donc elle est validée. » Quel cas est un contre-exemple à cette inférence ?', [
        'Une fiche validée et datée.', 'Un brouillon daté, jamais validé.', 'Une fiche validée et non datée.'
      ], 1, 'Le brouillon est daté et peut exister avec la règle qui exige une date pour les fiches validées. Les deux prémisses peuvent donc être vraies malgré une conclusion fausse. La fiche validée et non datée enfreindrait déjà la règle.', 2],
      ['« Si un atelier est complet, les inscriptions sont fermées. Les inscriptions sont fermées. Donc l’atelier est complet. » Quelle règle supplémentaire suffirait à rendre ce raisonnement valide ?', [
        'Un atelier complet accueille au moins un participant.', 'Les inscriptions à un atelier sont parfois ouvertes le matin.', 'Lorsque les inscriptions sont fermées, l’atelier est complet.'
      ], 2, 'La règle ajoutée relie la fermeture au fait que l’atelier est complet dans le sens requis. Dès lors, la fermeture suffit à conclure. Il reste à vérifier que ce nouveau règlement correspond bien à la pratique.', 2]
    ],
    seminar: '« Tout local autorisé a été inspecté. Ce local est autorisé. Il a donc été inspecté. » Explique pourquoi la déduction est valide, puis indique ce que tu vérifierais pour l’employer comme preuve d’une inspection effective.',
    review: 'À J+2, construis un contre-modèle pour l’affirmation du conséquent. À J+7, compare une déduction valide avec prémisse incertaine et une inférence invalide dont la conclusion se trouve être vraie.',
    sources: [argumentation, ['P. D. Magnus et al.', 'forall x: Calgary · chapitre 2, Valid arguments', '2019', 'https://openlogicproject.org/wp-content/uploads/2019/03/forallxyyc.pdf#page=17', 'Vérifier le test de validité, puis distinguer arguments valides et solides.', 'anglais', '06/12/2026']]
  },
  {
    id: 'induction',
    revision: 2,
    correctionAfterAttempt: true,
    revisionQuestions: [{"kind":"recall","prompt":"Un club de lecture compte 85 % de lecteurs hebdomadaires parmi les répondants. Peut-on généraliser à toute l’université ?","answer":"1. Définir la population visée : toute l’université.\n2. Identifier le recrutement : répondants du club de lecture.\n3. Le recrutement peut favoriser les lecteurs réguliers.\n4. Limiter la conclusion aux répondants ; recruter dans les différentes filières et documenter la non-réponse.","notionIds":["Biais de sélection"],"difficulty":"analysis","remediation":"Tester la sélection"}], title: 'Induction et qualité des preuves',
    goal: 'Délimiter la portée d’une généralisation, diagnostiquer sélection et non-réponse, et concevoir une comparaison qui départage deux explications.',
    prerequisite: 'Revoir la distinction entre prémisses et conclusion. Savoir calculer une proportion en divisant un effectif par le total.',
    sections: [
      ['Mesurer la portée', [
        'À l’entrée d’une bibliothèque universitaire, 36 personnes sur 40 déclarent être venues au moins trois fois cette semaine. Le résultat paraît impressionnant. Si la direction veut décider des horaires pour ses usagers actuels, ces réponses offrent un début d’enquête. Si elle veut savoir combien d’étudiants n’utilisent jamais la bibliothèque, le lieu où elle a posé la question devient un problème.',
        'La population est le groupe sur lequel on veut conclure. Ici, on peut viser les étudiants inscrits ce semestre. L’échantillon est la partie de ce groupe qu’on observe. Dans notre exemple, si les 40 répondants sont bien inscrits, la proportion observée est 36 ÷ 40 = 0,90, soit 90 %. C’est une proportion calculée sur leurs déclarations. Pour la présenter comme une estimation de la fréquentation de tous les étudiants, il faudrait justifier le passage des répondants à la population. [2]',
        'Ce passage relève de l’induction. Les observations apportent une raison d’accepter une conclusion plus large, avec une force qui dépend des conditions de l’enquête. Dans la déduction étudiée au chapitre précédent, une conclusion valide doit suivre si les prémisses sont vraies. Ici, les 36 réponses positives sont compatibles aussi bien avec une université où la bibliothèque est largement fréquentée qu’avec une université où un petit noyau revient souvent. Les données disponibles orientent une hypothèse. Une enquête adaptée peut l’affermir ou la faire réviser. [1, 2]'
      ].join('\n\n')],
      ['Tester la sélection', [
        'Reprenons l’enquête à l’entrée. Les étudiants qui ne viennent jamais ne peuvent pas y être abordés. Ceux qui passent tous les jours ont davantage d’occasions de rencontrer l’enquêteur que ceux qui viennent une fois par mois. On appelle biais de sélection une distorsion systématique liée à la manière dont les observations entrent dans l’étude. Porter l’échantillon à 1 000 au même endroit et par le même procédé laisse intact le mécanisme de sélection. [2]',
        'Pour élargir le recrutement, on peut utiliser la liste des étudiants du semestre et tirer des invitations au sort dans chaque filière. Cette manière de faire s’appelle un échantillonnage stratifié lorsque les filières forment des sous-groupes définis à l’avance et que l’on tire dans chacun. Si l’on invite la même proportion dans chaque filière, les invitations suivent les effectifs. Si l’on en invite autant dans une petite filière que dans une grande, il faut tenir compte de leurs tailles avant d’agréger les résultats de l’université. [2]',
        'Le tirage règle une partie du problème. Suppose qu’on invite 100 étudiants inscrits à un club et 100 autres. Si 80 membres et 40 non-membres répondent, les taux de réponse sont respectivement 80 % et 40 %. Les membres passent de la moitié des invités aux deux tiers des répondants. Si l’appartenance au club est liée aux habitudes étudiées, la non-réponse peut déplacer le résultat. Cette comparaison révèle un écart de participation. Elle ne permet pas de reconstituer les déclarations des 80 invités qui n’ont pas répondu.'
      ].join('\n\n')],
      ['Comparer les explications', [
        'Deux filières affichent des taux de lecture différents. En lettres, on a demandé « Lisez-vous régulièrement ? ». En sciences, on a demandé « Lisez-vous au moins un livre par semaine ? ». Certaines personnes peuvent se dire lectrices régulières en lisant deux livres par mois. Une différence de taux peut donc tenir à la formulation, aux pratiques des étudiants ou aux deux. La comparaison initiale fait varier la filière et la question en même temps.',
        'Pour examiner l’effet des mots, répartis au hasard les deux formulations à l’intérieur de chaque filière. Dans une même filière, une différence qui se répète entre les questionnaires rend l’explication par les mots plus plausible. Avec une formulation identique dans les deux filières, tu peux ensuite comparer leurs taux déclarés. Cette seconde comparaison ne prouve pas qu’étudier dans une filière cause une pratique de lecture. Les étudiants peuvent y arriver avec des habitudes différentes. La répartition aléatoire des questionnaires et le recrutement des personnes répondent à deux problèmes différents. [2]',
        'Avant de collecter, note quelle observation affaiblirait chacune des explications. Si les deux formulations donnent des résultats proches dans les deux filières, les mots seuls expliqueront mal un écart important entre filières. Si l’écart disparaît quand les filières répondent à la même question, une différence de pratiques rend moins bien compte du premier résultat. Dans les deux cas, indique combien de personnes ont été interrogées et quelle incertitude demeure.'
      ].join('\n\n')],
      ['Rédiger une conclusion à la mesure des preuves', [
        'Commence par le nombre de réponses, le groupe observé et ce que la question mesure. Dans l’enquête d’entrée, écris « 36 des 40 étudiants interrogés à l’entrée déclarent trois visites ou plus cette semaine ». Pour une affirmation plus large, nomme la population et indique quelle partie du recrutement l’autorise. Si le public cible est précisément les répondants d’un club, leur participation volontaire délimite la conclusion. Si tu veux parler de tous les étudiants, elle devient un facteur à examiner.',
        'Tu disposes maintenant de trois points d’appui pour lire un résultat. Le recrutement détermine qui peut entrer dans l’étude. La non-réponse détermine qui répond parmi les personnes sollicitées. La formulation détermine en partie ce que leurs réponses signifient. Reprends les chiffres de départ avec ces trois questions, puis essaie le cas du club de lecture. Il te demande de séparer un calcul exact d’une généralisation à justifier.'
      ].join('\n\n')]
    ],
    diagram: ['De l’enquête à la conclusion · Cas fictif de la bibliothèque, construit d’après les principes d’échantillonnage [2]', ['Étape', 'Ce que l’on sait', 'Vérification utile'], [
      ['Population', 'Tous les étudiants inscrits ce semestre sont visés.', 'Préciser le semestre et les filières.'],
      ['Recrutement', 'On aborde seulement des personnes à l’entrée.', 'Inviter aussi des étudiants qui ne fréquentent pas les lieux.'],
      ['Réponse', '36 étudiants sur 40 déclarent venir souvent.', 'Définir « souvent » et relever qui a été sollicité sans répondre.'],
      ['Conclusion', '90 % des répondants déclarent trois visites ou plus.', 'Établir la portée du résultat avant de l’étendre à toute l’université.']
    ]],
    glossary: [
      ['Induction empirique', 'Inférence qui étend une observation à une conclusion plus large et révisable.'],
      ['Population', 'Groupe sur lequel porte la conclusion recherchée.'],
      ['Échantillon', 'Partie de la population retenue pour l’étude.'],
      ['Biais de sélection', 'Distorsion systématique liée aux conditions d’inclusion dans l’étude.'],
      ['Non-réponse', 'Absence de réponse d’une personne sollicitée.']
    ],
    dossier: 'Dans [1], comparer argument déductif et argument inductif. Dans [2], lire les exemples de recrutement aléatoire, stratifié et de convenance, puis décrire ce que chacun changerait dans l’enquête de la bibliothèque.',
    activity: 'Un club de lecture interroge 20 de ses membres. Les 20 répondent, et 17 déclarent lire chaque semaine. Calcule la proportion observée et rédige une conclusion limitée à ces réponses. Propose ensuite un recrutement pour étudier toute l’université et indique comment tu examinerais la non-réponse.',
    correction: '17 divisé par 20 donne 0,85, soit 85 %. Sur les 20 membres interrogés, 17 déclarent lire chaque semaine. Ce résultat porte sur les membres interrogés et sur leurs déclarations. Pour viser tous les étudiants, tire des invitations dans la liste des inscrits en couvrant plusieurs filières et années. Pose à tous la même question et utilise la même période de rappel. Pour chaque filière, relève le nombre d’invités et de répondants, puis calcule leur rapport. Si des groupes répondent moins, indique ce déséquilibre et limite la portée du résultat en fonction du recrutement et des réponses.',
    quizContext: 'On cherche à étudier les habitudes de lecture de tous les étudiants de l’université. Jusqu’ici, les réponses proviennent uniquement des membres du club de lecture.',
    quiz: ['Quel changement traite en priorité le biais de sélection ?', ['Interroger plus de membres du même club.', 'Recruter dans la population visée.', 'Arrondir le pourcentage.'], 1, 'Le recrutement doit permettre d’atteindre d’autres groupes que les lecteurs du club.'],
    quizComplement: [
      ['Un club de lecture compte 80 répondants, dont 60 déclarent lire chaque semaine. Quelle conclusion est directement étayée par ces réponses ?', [
        '75 % des répondants du club déclarent lire chaque semaine.', '75 % de tous les membres du club lisent chaque semaine.', '75 % des étudiants de l’université lisent chaque semaine.'
      ], 0, '60 divisé par 80 donne 0,75. Cette proportion porte sur les répondants et sur leurs déclarations. Pour l’étendre aux autres membres ou à toute l’université, il faut examiner comment ils ont été recrutés et qui a répondu.', 0],
      ['Pour estimer la fréquentation de la bibliothèque dans toute l’université, on interroge 1 000 étudiants en les abordant uniquement à l’entrée de la bibliothèque. Quel problème persiste malgré les 1 000 réponses ?', [
        'Une proportion ne peut pas être calculée avec 1 000 réponses.', 'Le recrutement exclut les étudiants qui ne viennent jamais sur place.', 'Le résultat est forcément trop faible.'
      ], 1, 'Les étudiants absents du lieu de recrutement ne peuvent pas entrer dans cet échantillon. Augmenter le nombre d’entretiens au même endroit ne donne aucune chance de répondre à ceux qui ne viennent jamais.', 1],
      ['Chaque filière est invitée à un sondage sur le temps de lecture. Dans chaque filière, les étudiants déjà inscrits à un club répondent bien plus souvent. Quelle vérification aide à juger la portée du résultat ?', [
        'Compter combien de mots contient le questionnaire.', 'Comparer les deux dernières réponses reçues.', 'Calculer les taux de réponse des membres et des non-membres du club, lorsque ces statuts sont connus.'
      ], 2, 'Une invitation large couvre les filières, mais la participation peut encore favoriser un groupe. Les taux de réponse par groupe aident à repérer ce déséquilibre. Ils ne donnent pas à eux seuls le temps de lecture des absents.', 1],
      ['Deux groupes reçoivent des questions différentes sur la lecture. Le groupe de lettres lit « Lisez-vous régulièrement ? », le groupe de sciences lit « Lisez-vous au moins un livre par semaine ? ». Quel suivi aide à distinguer un effet de filière d’un effet de formulation ?', [
        'Répartir au hasard les deux formulations à l’intérieur de chaque filière, puis comparer les réponses.', 'Augmenter les effectifs en gardant une seule formulation par filière.', 'Moyenner les deux taux obtenus.'
      ], 0, 'Dans le premier sondage, la filière et la formulation changent ensemble. Donner chaque formulation à une partie de chaque filière permet de comparer les mots à filière identique et les filières à formulation identique.', 2]
    ],
    seminar: 'Un club veut d’abord améliorer son offre pour les membres qui répondent à ses enquêtes. L’université veut ensuite comprendre les habitudes de lecture de tous ses étudiants. Dans laquelle de ces deux enquêtes les mêmes réponses volontaires couvrent-elles le public visé ? Propose un moyen de mieux couvrir le second public.',
    review: 'À J+2, distingue invités, répondants et population dans le cas du club. À J+7, reprends un chiffre d’enquête et vérifie le recrutement, la non-réponse et la formulation.',
    sources: [argumentation, ['Barbara Illowsky et Susan Dean · OpenStax', 'Introductory Statistics 2e · Data, Sampling, and Variation in Data and Sampling', '2023', 'https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling', 'Comparer échantillonnage aléatoire, stratifié et de convenance, puis relever les biais d’enquête.', 'anglais', '06/12/2026']]
  }
];

const mandarinLessons = [
  {
    id: 'tons',
    revisionQuestions: [{"kind":"recall","prompt":"Pourquoi nǐ hǎo s’écrit-il avec deux troisièmes tons alors que le premier est généralement montant ?","answer":"1. Les marques indiquent les tons lexicaux : nǐ et hǎo sont au troisième ton.\n2. Dans cet enchaînement de deux troisièmes tons, le premier se réalise normalement avec un contour montant.\n3. Distinguer notation lexicale et réalisation phonétique ; ne pas remplacer systématiquement la marque écrite.","notionIds":["Sandhi tonal"],"difficulty":"analysis","remediation":"Lire quatre contours"}], title: 'Mandarin · Lire les tons en pinyin',
    goal: 'Identifier les quatre tons à partir de leur marque et décrire leur contour de citation.',
    prerequisite: 'Aucun.',
    sections: [
      ['Lire le système', 'Le pinyin note la prononciation du mandarin standard en lettres latines. Une syllabe peut porter une marque tonale. Les graphies latines ne se prononcent pas toutes comme en français, et le ton fait partie de la syllabe.'],
      ['Lire quatre contours', 'Sur ma, mā représente un ton haut et relativement plat, má un ton montant, mǎ un ton bas au contour descendant-remontant en citation, et mà un ton descendant. Le troisième ton est souvent réalisé bas dans la parole enchaînée. Le ton neutre se note généralement sans accent dans les exercices de pinyin.'],
      ['S’entraîner à écouter', 'Pour une première écoute, concentrez-vous sur le mouvement de hauteur et reproduisez-le sur une voyelle. Comparez ensuite deux syllabes dans la même voix. En parlant, le rythme et le contexte modifient les contours. La courbe de citation constitue un repère de travail.']
    ],
    diagram: ['Marques tonales de citation', ['Pinyin', 'Contour'], [['mā', 'Haut et plat.'], ['má', 'Montant.'], ['mǎ', 'Bas, avec remontée possible en finale.'], ['mà', 'Descendant.']]],
    dossier: 'Lisez la section sur les tons de [1] et comparez la notation du ton isolé aux exemples en contexte.',
    activity: 'Classez nǐ, hǎo, shì et rén par ton. Dites le numéro correspondant avant de vérifier.',
    correction: 'nǐ et hǎo sont au troisième ton en notation. shì est au quatrième ton et rén au deuxième. Le ton de la première syllabe de nǐ hǎo se réalise normalement montant en raison du changement de ton.',
    quiz: ['Quelle syllabe porte le quatrième ton ?', ['má', 'mǎ', 'mà'], 2, 'L’accent grave marque le ton descendant.'],
    seminar: 'Pourquoi le numéro de ton écrit peut-il différer du contour entendu dans une expression ?',
    review: 'À J+2, écrivez les quatre marques. À J+7, retrouvez le contour d’une syllabe sans tableau.',
    sources: [mandarin]
  },
  {
    id: 'saluer', title: 'Mandarin · Saluer et se présenter',
    goal: 'Lire un échange bref et créer une présentation personnelle en deux répliques.',
    prerequisite: 'Reconnaître les marques de ton en pinyin.',
    sections: [
      ['Écouter une salutation', '你好。Nǐ hǎo. Bonjour. Les deux syllabes sont écrites au troisième ton. Dans l’enchaînement, la première prend normalement un contour montant. Écrivez les tons lexicaux dans vos notes et indiquez séparément la réalisation entendue.'],
      ['Présenter son nom', '我叫安娜。Wǒ jiào Ānnà. Je m’appelle Anna. 我 wǒ correspond ici à « je » et 叫 jiào introduit le nom. Remplacez 安娜 par votre prénom en gardant la même structure.'],
      ['Poser la question', '你叫什么名字？Nǐ jiào shénme míngzi? Comment t’appelles-tu ? 什么 shénme signifie ici « quel » et 名字 míngzi « nom ». Après la question, donnez votre prénom dans une phrase courte et revenez à la salutation.']
    ],
    diagram: ['Un échange simple', ['Réplique', 'Fonction'], [['你好。 Nǐ hǎo.', 'Saluer.'], ['你叫什么名字？ Nǐ jiào shénme míngzi?', 'Demander le nom.'], ['我叫安娜。 Wǒ jiào Ānnà.', 'Répondre.']]],
    dossier: 'Utilisez les conventions de [1] pour annoter les marques tonales de l’échange. Entourez les syllabes sans marque dans shénme et míngzi.',
    activity: 'Écrivez un mini-dialogue entre Anna et un autre personnage. Les deux se saluent, l’un demande le prénom et l’autre répond.',
    correction: 'Anna : 你好！你叫什么名字？ Nǐ hǎo! Nǐ jiào shénme míngzi? Réponse : 你好！我叫李明。 Nǐ hǎo! Wǒ jiào Lǐ Míng.',
    quiz: ['Quel segment introduit « je m’appelle » ?', ['我叫 wǒ jiào', '你好 nǐ hǎo', '名字 míngzi'], 0, '我 fournit le sujet et 叫 introduit le nom dans cette construction.'],
    seminar: 'Comparez l’ordre des mots de la question mandarine et de sa traduction française.',
    review: 'À J+2, reconstituez les trois répliques. À J+7, écrivez les marques sans regarder.',
    sources: [mandarin]
  },
  {
    id: 'qin', title: 'Civilisation chinoise · Qin et l’échelle impériale',
    goal: 'Expliquer pourquoi une administration qui s’étend a intérêt à standardiser certaines pratiques.',
    prerequisite: 'Savoir séparer un objet, son contexte et son interprétation.',
    sections: [
      ['Situer la rupture', 'En 221 avant notre ère, l’État de Qin achève la conquête des autres royaumes majeurs et fonde la dynastie Qin. La dynastie s’achève en 206. Quinze ans de dynastie ne disent pas la durée des politiques antérieures du royaume ni celle de leur héritage. [1]'],
      ['Administrer les écarts', 'Un pouvoir territorial peut utiliser des normes communes pour rendre comparables des documents et des mesures produits dans des lieux différents. Une norme peut avoir des applications inégales selon les lieux et les acteurs. Pour en étudier l’effet, comparez sa formulation et ses traces matérielles.'],
      ['Distinguer mots et institutions', '秦朝 Qíncháo désigne la dynastie Qin, 朝 cháo désignant ici une dynastie. Dans une notice, séparez le nom de la dynastie, la date de l’objet et l’institution à laquelle le catalogue attribue son usage. Comparez ces éléments à la chronologie du cours.']
    ],
    diagram: ['Décrire une norme', ['Aspect', 'Question'], [['Proclamation', 'Que demande le pouvoir ?'], ['Diffusion', 'Où retrouve-t-on la pratique ?'], ['Application', 'Où observe-t-on des variantes ?']]],
    dossier: 'Consultez [1]. Repérez une transformation administrative et notez quels éléments relèvent de la synthèse du musée.',
    activity: 'Expliquez en 200 mots comment une norme de mesure pourrait faciliter les prélèvements et quel vestige permettrait d’en tester l’usage.',
    correction: 'Des unités communes permettent de comparer les quantités entre localités et de consolider leurs relevés. Des poids ou récipients datés, trouvés dans plusieurs contextes administratifs, permettraient de comparer la norme et certaines mises en pratique. Un objet isolé ne suffit pas à établir une application générale.',
    quiz: ['Que peut établir le plus solidement un objet normalisé isolé ?', ['L’application uniforme à tout l’empire.', 'Un exemple local de la norme selon son contexte.', 'La disparition des usages locaux.'], 1, 'La généralisation demande une série provenant de lieux et de situations différents.'],
    seminar: 'Une norme commune implique-t-elle un contrôle politique quotidien des pratiques locales ?',
    review: 'À J+2, replacez 221 et 206. À J+7, définissez 秦朝 et comparez les trois types de preuves.',
    sources: [qin, mandarin]
  }
];

Object.assign(firstYearCourses, {
  5: {title:'Économie · Choisir, échanger, répartir', introduction:'Construire et discuter des modèles élémentaires d’allocation.', key:'economie', lessons:economicsLessons},
  6: {title:'Logique · Évaluer les raisons', introduction:'Reconstruire un raisonnement, tester sa forme et évaluer la preuve.', key:'logique', lessons:logicLessons},
  7: {title:'Chinois · Langue et civilisation', introduction:'Lire les tons, se présenter et contextualiser un objet de l’époque Qin.', key:'chinois', lessons:mandarinLessons}
});

/* Logique I : cas originaux, contre-modèles et critères de révision. */
const formalLogicSource = ['Open Logic Project','forall x: Calgary · An Introduction to Formal Logic','s. d.','https://forallx.openlogicproject.org/','Conséquence logique, logique propositionnelle et tables de vérité.'];
const logicCycleOneCases = [
  [
    "premisses",
    "Reconstruire un argument",
    "« Aucun manuscrit non daté n’entre dans la sélection. Ce fragment est non daté, il n’entre donc pas dans la sélection. » Identifier les prémisses et la conclusion. Tester le raisonnement si la première phrase devient « Certains manuscrits non datés n’entrent pas dans la sélection ».",
    "1. La première phrase énonce une règle universelle, la seconde classe le fragment. 2. La conclusion applique la règle au fragment. 3. Une règle portant seulement sur certains manuscrits ne couvre pas forcément ce cas. Contre-exemple : deux manuscrits non datés existent, un seul est écarté et le fragment est celui qui reste.",
    "Prémisse : proposition avancée à l’appui d’une conclusion. Contre-modèle : situation où les prémisses sont vraies et la conclusion fausse.",
    "Reconstruire deux arguments qui aboutissent à la même conclusion, l’un valide et l’autre invalide. Indiquer comment vérifier la vérité d’une de leurs prémisses.",
    "Barème sur 20. Quatre points pour la conclusion commune, six pour l’inférence valide, six pour le contre-modèle et quatre pour la méthode de vérification. Exemple : Tous les documents authentifiés ont une notice. A est authentifié. Donc A a une notice. Inverser la première prémisse en affirmant seulement que tous les documents avec notice sont authentifiés, sans changer l’application, produit une autre structure si l’on part de A authentifié pour inférer sa notice : un document authentifié sans notice suffit à l’invalider. Vérifier la règle dans le règlement ou par un audit des documents."
  ],
  [
    "validite",
    "Tester par une valuation",
    "Comparer P → Q, P, donc Q, et P → Q, Q, donc P. Construire une valuation qui réfute l’une des deux formes.",
    "1. Dans la première, P est vrai. La seule façon de rendre P → Q vrai impose Q vrai. 2. Dans la seconde, choisir P faux et Q vrai. Alors P → Q et Q sont vrais et P est faux. 3. Le cas montre l’invalidité de l’affirmation du conséquent. Une conclusion peut être vraie dans d’autres cas sans rendre l’inférence valide.",
    "Validité : absence de contre-modèle. Implication matérielle : fausse uniquement si l’antécédent est vrai et le conséquent faux.",
    "Comparer « si la date est vérifiée, une mention figure au catalogue » et « une mention figure au catalogue seulement si la date est vérifiée ». Écrire les deux implications et donner un scénario qui les distingue.",
    "Barème sur 20. Quatre points pour définir P (date vérifiée) et Q (mention), huit pour les traductions P → Q et Q → P, quatre pour le scénario P faux et Q vrai, quatre pour l’explication des deux valeurs de vérité. Dans le scénario, la première implication est vraie et la seconde fausse."
  ],
  [
    "induction",
    "Évaluer une généralisation",
    "Une bibliothèque a reçu 90 réponses positives sur 100 parmi les personnes inscrites à son bulletin. Peut-on conclure que 90 % de tous ses visiteurs sont satisfaits ?",
    "1. La proportion est 90 % parmi les répondants. 2. La population visée comprend aussi des personnes non inscrites et les inscrits n’ayant pas répondu. 3. L’échantillonnage et la non-réponse peuvent modifier l’estimation. 4. Proposer une sélection aléatoire sur plusieurs créneaux, documenter la non-réponse et distinguer l’estimation de la certitude déductive.",
    "Induction : inférence dont les prémisses peuvent soutenir la conclusion sans l’impliquer. Biais de sélection : distorsion liée aux modalités d’inclusion.",
    "Deux sondages donnent des résultats divergents. Le premier sollicite les habitués. Le second interroge des visiteurs sur plusieurs créneaux, mais exclut le week-end. Comparer les conclusions admissibles et proposer une amélioration.",
    "Barème sur 20. Quatre points pour les deux populations effectivement observées, six pour les mécanismes de sélection, six pour un protocole couvrant semaine et week-end et quatre pour une conclusion nuancée. Le deuxième plan couvre des visiteurs différents, mais sa meilleure couverture ne garantit pas la représentativité sans méthode de tirage et contrôle de la non-réponse."
  ]
];
for (const [id, title, task, correction, glossary, seminar, seminarCorrection] of logicCycleOneCases) {
  const lesson = logicLessons.find(item => item.id === id);
  lesson.sections.push([title, task], ['Notion à retenir', glossary]);
  lesson.activity += '\n\nTravail pratique : '+task;
  lesson.correction += '\n\nCorrigé détaillé : '+correction;
  lesson.seminar = seminar;
  lesson.seminarCorrection = seminarCorrection;
  lesson.revisionQuestions = [...(lesson.revisionQuestions || []), {
    kind:'recall', prompt:task, answer:correction, notionIds:[title], difficulty:'application',
    remediation:'Identifier ce qui est admis et ce qui doit être établi, puis essayer un contre-exemple.'
  }];
  if (id !== 'induction') lesson.sources.push(formalLogicSource);
}
