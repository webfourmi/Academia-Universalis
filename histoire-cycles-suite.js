function historyDocumentLesson({
  id, cycle, title, goal, prerequisite, question, sections, timeline, documents, sources,
  quiz, exercise, seminar, research, work, glossary
}) {
  const [premise, firstSource, secondSource, comparison, [,summary]] = sections;
  const [exerciseQuestion, exerciseAnswer] = exercise;
  const [seminarQuestion, seminarAnswer] = seminar;
  const [workTitle, workTask, workCorrection, errors, revised] = work;
  return {
    id, historyCycle:cycle, title, goal, prerequisite,
    overview:`<p>${question}</p><p>Socle : 35 à 45 min. Parcours universitaire : 1 h 40 environ avec le TD. Recherche facultative : prolonger par le séminaire et la lecture des éditions.</p>`,
    plan:[[0,'Se repérer'],[1,'Lire deux documents'],[3,'Comparer les preuves']],
    sections:[premise,firstSource,secondSource,comparison,['Synthèse',summary]],
    diagram:['Repères documentaires',['Lieu ou période','Trace','Portée'],timeline],
    dossier:'Les résumés A et B ci-dessus suffisent pour le travail hors connexion. Les notices ou éditions liées permettent de contrôler leur titre, leur contexte et leurs limites.',
    criticalDocuments:documents.map(([name,,source,question,answer])=>[source,name,question,answer]),
    activity:exerciseQuestion, correction:exerciseAnswer, quiz,
    seminar:seminarQuestion,
    assessmentGuide:{
      quiz:3,exercise:[1,2,3],seminar:[0,1,2,3],
      rubric:['Identification et contexte · 6 points','Comparaison sur preuves citées · 6 points','Limite et stratégie de vérification · 6 points','Clarté · 2 points'],
      answer:seminarAnswer
    },
    glossary, research,
    review:'À J+2, refaites les fiches des deux pièces. À J+7, reformulez le corrigé de l’exercice de mémoire. À J+30, appliquez le contrôle proposé au cas de révision du TD.',
    historyRecall:[
      ['preuve-a','understanding','Compréhension',documents[0][3],documents[0][4],firstSource[0]],
      ['preuve-b','analysis','Analyse documentaire',documents[1][3],documents[1][4],secondSource[0]],
      ['comparaison','transfer','Transfert',exerciseQuestion,exerciseAnswer,comparison[0]]
    ],
    historyWork:{
      title:workTitle,minutes:55,
      corpusLabel:'A et B sont des résumés des documents référencés. Leurs fonctions et limites sont présentées dans le cours.',
      documents:documents.map(([name,description])=>[name,description]),
      task:workTask,
      rubric:[['Identification des traces et chronologie',8],['Analyse comparative',6],['Limite et contrôle proposé',4],['Références et clarté',2]],
      correction:workCorrection,errors,revised
    },
    sources
  };
}

const historyLaterLessons = [
  historyDocumentLesson({
    id:'pheniciens-carthage', cycle:4, title:'Phéniciens et Carthage : du port à la cité',
    goal:'Distinguer installation, transaction et domination en comparant un site portuaire et une stèle punique.',
    prerequisite:'Revoir comment les documents d’Uruk renseignent des opérations et comment les cartes se composent de phases distinctes.',
    question:'Un port permet-il de reconnaître une fondation phénicienne ou de mesurer le contrôle de Carthage ? Deux échelles de preuve permettent de préciser ce que de tels termes recouvrent.',
    sections:[
      ['Deux rives et plusieurs périodes','Tyr se situe sur la côte du Levant. Carthage se trouve sur le golfe de Tunis, à l’ouest de la Méditerranée. L’UNESCO rattache sa fondation à la fin du IXe siècle av. n. è. et situe les plus anciens vestiges mentionnés au début du VIIIe siècle. Ces dates ne datent pas la même chose : la première est un repère de fondation transmis par une tradition, la seconde correspond à l’ancienneté des traces décrites dans la notice. Carthage développe sa puissance au cours du premier millénaire. Rome détruit la ville punique en 146 av. n. è., puis une ville romaine est aménagée sur place. [1]'],
      ['A · Carthage et ses ports','Les vestiges de Carthage comprennent des ports antiques et des ensembles de périodes différentes. Le port aménagé étaye une activité organisée et l’investissement dans un lieu. Il invite à étudier les mouillages, les accès et les capacités, puis la phase à laquelle chaque dispositif appartient. L’existence d’un aménagement ne permet pas à elle seule d’identifier la première génération des habitants, la fréquence des traversées ou l’étendue d’une autorité politique. Des sites peuvent partager des techniques, des usages ou des objets sans relever d’une même administration. [1]'],
      ['B · Une dédicace punique','La stèle en calcaire AO 23981 du Louvre provient de Carthage. La notice marque d’un point d’interrogation l’attribution précise au tophet. La dédicace en punique nomme Tanit et conserve une portion lacunaire. Cette trace renseigne un acte votif et l’emploi d’une langue dans un contexte inscrit. Les mots conservés ne donnent ni l’itinéraire d’un navire, ni la date de la fondation, ni la langue de tous les habitants de la ville. La présence d’un objet dans un musée relève de son histoire de collection et ne remplace pas son contexte de découverte. [2]'],
      ['Trois échelles à comparer','Une installation est un ancrage local documenté par des traces d’occupation. Un échange demande une circulation qui peut passer par plusieurs intermédiaires. Une domination politique exige des indices soutenant la capacité d’imposer des décisions ou des obligations. Le port et la stèle appuient deux activités différentes à Carthage. Pour discuter le contrôle d’un autre port, chercher des actes locaux identifiables, des témoignages de part et d’autre et des chronologies contemporaines. [1, 2]'],
      ['Bilan','Savoir qu’un lieu est relié à un réseau ne dit pas qui le gouverne. Séparer la chronologie de l’installation, la circulation des biens et les indices de contrainte permet de formuler des comparaisons contrôlables.']
    ],
    timeline:[['Tyr · Levant','Lien de fondation transmis','Un lien entre lieux demande une datation propre à chaque trace'],['Carthage · golfe de Tunis','Ensembles portuaires et stèle','Supports et phases distincts'],['Carthage après 146 av. n. è.','Occupation romaine','Ne pas attribuer automatiquement un bâtiment à la ville punique']],
    documents:[
      ['A · Site et ports antiques','La notice de l’UNESCO décrit des ports et des vestiges phénico-puniques, romains et postérieurs. Elle situe les plus anciennes traces mentionnées au début du VIIIe siècle av. n. è.',1,'Que date le vestige le plus ancien présenté par une notice ?','L’ancienneté d’une trace identifiée dans l’état du dossier. Un événement fondateur demande une preuve propre.'],
      ['B · Stèle AO 23981, Louvre','Fragment de stèle en calcaire, découvert à Carthage, avec inscription punique dédiée à Tanit. La fiche signale « Tophet ? ». ',2,'Pourquoi conserver le point d’interrogation du catalogue ?','La provenance urbaine est donnée et l’attribution précise à l’aire du tophet reste incertaine.']
    ],
    quiz:['Quelle trace appuierait le plus directement une relation de domination sur un autre port ?',['Un acte local daté fixant une contribution obligatoire à Carthage','Un motif décoratif ressemblant','Un bloc de pierre d’origine inconnue'],0,'Une obligation imposée et attribuée à un pouvoir constitue un indice de contrôle, à confronter à son application.'],
    exercise:['Une amphore de fabrication levantine apparaît à Carthage. Proposez deux mécanismes de circulation et une observation pour les départager.','Un transport direct ou une chaîne d’intermédiaires peuvent laisser la même trace finale. Comparer les contextes d’embarquement, la chronologie et les assemblages de sites intermédiaires. Un seul objet identifie un déplacement matériel probable, sans assigner un trajet complet.'],
    seminar:['En 150 à 220 mots, comparez les indices d’activité portuaire et d’activité votive, puis discutez ce que leurs documents permettent d’attribuer à un réseau.','Le port montre un aménagement et la stèle une dédicace individuelle ou de groupe dans un contexte punique. Le rapprochement éclaire la pluralité des activités urbaines sans fournir une carte d’échanges. Des analyses de provenance et des contextes contemporains d’autres sites préciseraient un réseau.'],
    research:'Vérifiez une autre notice de stèle du Louvre. Comparez les champs provenance, contexte et lecture conservée. Indiquez si deux observations sont suffisamment comparables.',
    work:['TD · Trois échelles de présence méditerranéenne','Classez chaque indice selon sa portée : présence locale, circulation ou domination. Comparez la première mention de la fondation et les plus anciennes traces du dossier. Écrivez un cartel de 140 mots pour le port et la stèle, avec une limite et une preuve complémentaire.',
      ['A rassemble des vestiges de plusieurs phases. La date de fondation attribuée et le plus ancien vestige décrit ont des statuts différents. B est une stèle dédicatoire en calcaire avec un fragment de texte punique.',
       'Les ports renseignent la capacité d’organiser des circulations. La stèle documente une pratique votive. Aucun des deux ne mesure la souveraineté de Carthage sur un site externe.',
       'Comparer des pièces liées à un autre port, avec provenance, date et mentions d’obligation ou de décision. Présenter l’éventuel lien votif comme une question séparée.'],
      'Transformer la date d’un vestige en date exacte de fondation ou une langue d’inscription en preuve de souveraineté.',
      'Un fragment apparenté est signalé hors de Tunisie, sans contexte précis. Indiquez ce que change une découverte datée dans une couche intacte.'],
    glossary:[['Punique','Terme employé pour les formes historiques et linguistiques associées à Carthage et à ses espaces de contact.'],['Tophet','Nom donné à une aire rituelle particulière de certains établissements phénico-puniques, dont l’attribution se juge par contexte.']],
    sources:[
      ['UNESCO, Centre du patrimoine mondial','Site archéologique de Carthage','1979, inscription','https://whc.unesco.org/fr/list/37','Brève synthèse et critères : chronologie, ports, ensembles.','français','03/12/2026'],
      ['Musée du Louvre','Stèle votive AO 23981, CIS 1158','notice s. d.','https://collections.louvre.fr/ark:/53355/cl010148834','Matériau, inscription, provenance et réserve de localisation.','français et punique','03/12/2026']
    ]
  }),
  historyDocumentLesson({
    id:'alexandre-royaumes-hellenistiques', cycle:4, title:'Alexandre et ses successeurs : deux monnaies, deux légitimités',
    goal:'Comparer le traitement du portrait d’Alexandre par deux pouvoirs et distinguer l’émetteur, l’image et le public.',
    prerequisite:'Revoir Bisotun et les édits d’Ashoka. Demandez qui parle, sur quel support et à quelle échelle.',
    question:'Pourquoi le visage d’Alexandre continue-t-il à circuler après sa mort ? Ses successeurs adaptent un portrait reconnaissable à leurs propres programmes politiques.',
    sections:[
      ['De la conquête aux royaumes','Alexandre règne sur la Macédoine, conquiert l’empire achéménide et meurt en 323 av. n. è. Des commandants se disputent et partagent le pouvoir. On les appelle diadoques, ou successeurs. Ptolémée s’établit en Égypte et prend le titre royal vers 305–304. Lysimaque exerce son pouvoir en Thrace et acquiert des territoires en Asie Mineure, notamment après Ipsos en 301. Les deux ensembles ont des trajectoires distinctes. La monnaie permet de comparer des décisions d’émission dans ces espaces, sans faire d’un roi le successeur unique de tout l’empire. [1, 2]'],
      ['A · Types de Ptolémée','Une série égyptienne étudiée par l’université de Canterbury présente Alexandre vêtu d’une dépouille d’éléphant, avec des cornes rapportées à Ammon. Des émissions reprennent le Zeus assis et le nom du roi défunt. D’autres font évoluer le revers vers une Athéna en mouvement et des signes distinctifs de Ptolémée. On lit séparément les faces, l’inscription et la classification des émissions. L’éléphant fonctionne ici comme signe choisi par l’émetteur. Il ne prouve pas une provenance indienne de la pièce, et la date précise des premières émissions reste discutée dans la notice. [1]'],
      ['B · Types de Lysimaque','L’image d’Alexandre sous Lysimaque met au premier plan les cornes d’Ammon, avec les cheveux et le diadème visibles. Le revers de la série décrite comporte une Athéna assise. Le contraste entre Athéna en mouvement dans une série de Ptolémée et Athéna assise chez Lysimaque rend le changement iconographique observable. La présence d’Alexandre des deux côtés de la comparaison indique un répertoire partagé. Le choix écrit et le revers aident à attribuer un type à un émetteur plutôt qu’au personnage représenté. [2]'],
      ['De l’image au public','Une autorité rend visible une relation revendiquée à Alexandre. Pour établir où le type circule, étudier des trésors monétaires, des contextes de perte ou des provenances documentées, avec monnaie résiduelle et variantes. Un trésor montre une sélection et un dépôt, non la fréquence simple de l’usage quotidien. Pour évaluer la réception de l’image, une dispersion des pièces est utile, mais il faut aussi des traces de réemploi, de copie ou d’interprétation. [1, 2]'],
      ['Bilan','Comparer l’image, la légende et l’attribution fait apparaître la construction de pouvoirs distincts après 323. La circulation des pièces et la réception du message forment deux enquêtes séparées.']
    ],
    timeline:[['323 av. n. è.','Mort d’Alexandre','Point de départ des rivalités successorales'],['Égypte','Séries attribuées à Ptolémée','Différents revers selon les phases'],['Thrace et Asie Mineure','Séries attribuées à Lysimaque','Portrait partagé, émission distincte']],
    documents:[
      ['A · Type d’Alexandre sous Ptolémée','Portrait avec dépouille d’éléphant et cornes. La notice distingue un revers avec Zeus et une série ultérieure avec Athéna en mouvement.',1,'Que faut-il comparer avant d’attribuer un revers à une émission ?','Les deux faces, la légende, la chronologie et le type exact dans le catalogue.'],
      ['B · Type de Lysimaque','Portrait cornu et diadémé d’Alexandre, sans dépouille d’éléphant. Athéna assise au revers dans le type décrit.',2,'Qui est représenté et qui émet la pièce ?','Alexandre est représenté et le type est attribué au pouvoir de Lysimaque.']
    ],
    quiz:['Quel indice faut-il chercher pour mesurer la circulation du type ?',['La seule ressemblance du portrait','Des exemplaires trouvés dans des contextes datés et localisés','L’animal figuré sur le droit'],1,'Une provenance contrôlée fournit une information sur la présence d’une pièce en un lieu. Le portrait seul n’indique pas de trajet.'],
    exercise:['Une monnaie au portrait d’Alexandre est trouvée dans une couche datée après 323. Formulez deux explications et un contrôle.','Une émission posthume ou une monnaie plus ancienne demeurée en circulation sont possibles. Identifier le type et l’émetteur par le revers, la légende et le catalogue, puis contrôler la stratigraphie.'],
    seminar:['Comparez les deux répertoires en 150 à 220 mots et expliquez comment vous testeriez un effet sur les publics.','L’image reconnaissable d’Alexandre relie deux émissions posthumes, mais les attributs et revers diffèrent. Comparer séries et trésors pour la circulation, puis tester séparément des apprentissages ou réemplois iconographiques localisés.'],
    research:'Relevez pour une pièce un identifiant de catalogue, un atelier proposé, un contexte de découverte et une réserve. Comparez cette fiche à l’une des notices synthétiques du cours.',
    work:['TD · Identifier un pouvoir à partir des deux faces','Faites un tableau comparant portrait, attributs et revers de A et B. Expliquez comment ils construisent une légitimité. Proposez un moyen de vérifier une attribution et un moyen d’étudier la circulation dans un autre royaume.',
      ['Situer A en Égypte et B dans l’espace de Lysimaque après la mort d’Alexandre. Identifier les cornes dans les deux séries et la dépouille d’éléphant dans la série A.',
       'Le motif partagé soutient une référence politique. Les types et revers varient : un changement n’implique ni un même atelier ni un même public. Distinguer une première émission de ses variantes.',
       'Chercher une légende lisible et un type de référence pour l’attribution. Étudier des dépôts datés et leur composition pour la circulation, en signalant les sélections propres au dépôt.'],
      'Confondre portrait, commanditaire, lieu de frappe et lieu de découverte.',
      'Un trésor contient A et B à côté de pièces plus tardives. Indiquez ce que le dépôt établit sur leur coexistence et ce qui reste impossible à dater précisément.'],
    glossary:[['Droit et revers','Les deux faces d’une monnaie, dont les motifs et les légendes peuvent renvoyer à des informations distinctes.'],['Diadoques','Successeurs d’Alexandre qui se disputèrent ou se partagèrent les territoires conquis après sa mort.']],
    sources:[
      ['University of Canterbury','Ptolemy’s Divine Alexander coin','exposition s. d.','https://www.canterbury.ac.nz/about-uc/what-we-do/uc-in-the-community/exhibitions-and-collections/alexander-the-great-exhibition/the-coins-of-alexander-the-great/ptolemy-s-divine-alexander-coin','Notice, types, succession des revers et prudence sur les premières dates.','anglais','03/12/2026'],
      ['University of Canterbury','Lysimachus’ Ammon Alexander coin','exposition s. d.','https://www.canterbury.ac.nz/about-uc/what-we-do/uc-in-the-community/exhibitions-and-collections/alexander-the-great-exhibition/the-coins-of-alexander-the-great/lysimachus--ammon-alexander-coin','Notice, motifs du portrait, revers et repères du règne.','anglais','03/12/2026']
    ]
  })
];
