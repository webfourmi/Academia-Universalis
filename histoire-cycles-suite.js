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
  }),
  historyDocumentLesson({
    id:'koush-meroe',cycle:5,title:'Koush : deux traces de pouvoir à Méroé',
    goal:'Comparer le remploi d’une image romaine et une inscription méroïtique en identifiant le contexte et les limites de chaque trace.',
    prerequisite:'Revoir Kerma et la lecture d’une image politique. Kerma et le royaume de Koush renvoient à des contextes chronologiques distincts.',
    question:'Comment étudier une rencontre entre deux pouvoirs avec un objet déplacé et une inscription partiellement comprise ?',
    sections:[
      ['De la vallée du Nil à Méroé','Le royaume de Koush se développe au premier millénaire av. n. è. dans la vallée nubienne du Nil, dans l’actuel Soudan. Napata et Méroé renvoient à des lieux et à des phases politiques. Les pièces de ce dossier relèvent de l’époque méroïtique et des contacts avec l’Égypte sous pouvoir romain à la fin du Ier siècle av. n. è. On distinguera cette comparaison de la phase de Kerma étudiée au cycle II. [1, 2]'],
      ['A · La tête d’Auguste','La tête de bronze découverte à Méroé sous un accès de temple provient d’une statue romaine. Le British Museum la rattache à un contexte d’affrontement et de butin. Le lieu de découverte atteste une disposition particulière à Méroé. L’hypothèse d’une humiliation rituelle du portrait est une interprétation qui s’appuie sur son emplacement et sur le contexte historique. Un portrait trouvé hors de son contexte de production atteste un déplacement, avec un mécanisme à établir. [1, 2]'],
      ['B · La stèle de Hamadab','La stèle de Hamadab porte une longue inscription méroïtique. La présentation du British Museum y associe les noms d’Amanirenas et d’Akinidad. Pouvoir reconnaître une écriture et des noms ne suffit pas à traduire librement des passages dont la langue reste imparfaitement comprise. La stèle est un témoignage local. Elle ne sert pas à attribuer au texte une description complète de la guerre que l’archéologue n’a pas pu lire. [1]'],
      ['Vérifier une relation','A fournit un témoignage sur le traitement d’une image venue d’ailleurs. B donne une source locale, avec des contraintes de lecture. Les deux pièces convergent vers une question sur les interactions entre pouvoirs. Pour les relier au même événement, vérifier phases, lieux, identifications et éventuelles mentions communes. Une hypothèse devient plus forte si ce rapprochement tient face à un document indépendant et contemporain. [1, 2]'],
      ['Bilan','Comparer les deux contextes rend visible la capacité d’action d’un pouvoir nubien. L’histoire du déplacement de l’objet et la lecture de la stèle restent deux enquêtes à documenter.']
    ],
    timeline:[['Méroé, Soudan','Tête impériale déplacée','Lieu de dépôt distinct de l’origine'],['Hamadab, Soudan','Stèle et noms royaux','Sens intégral limité'],['Égypte romaine','Contexte d’affrontement','L’événement exact demande des sources croisées']],
    documents:[
      ['A · Tête d’Auguste à Méroé','Tête de bronze d’une statue impériale, découverte sous un passage de temple à Méroé.',2,'Distinguez le lieu de production culturelle et celui du dépôt.','Image impériale romaine, dépôt matériel à Méroé. Le trajet précis relève d’une enquête.'],
      ['B · Stèle de Hamadab','Le British Museum présente la stèle méroïtique en relation avec Amanirenas et Akinidad.',1,'Reconnaître des noms suffit-il à traduire le texte ?','La reconnaissance de formes et de noms ne donne pas une traduction complète de la langue.']
    ],
    quiz:['Quel élément établit directement une présence romaine matérielle à Méroé ?',['La tête d’une statue romaine découverte sur place','La seule présence d’un texte méroïtique','Une traduction complète inventée'],0,'La présence de l’objet est établie par le contexte de découverte. Elle ne transforme pas Méroé en ville administrée par Rome.'],
    exercise:['Interprétez deux identifications possibles d’un portrait impérial déposé sous un passage : trophée ou matériau de remploi. Quel indice départagerait ces lectures ?','La position choisie sous l’accès et l’état du portrait peuvent appuyer un traitement signifiant. Examiner la stratigraphie, le mobilier associé et les autres dépôts du bâtiment pour comparer un réemploi utilitaire et une mise en scène.'],
    seminar:['Comparez la visibilité du pouvoir dans A et B. Distinguez une observation, une interprétation et une lacune pour chacune des pièces.','A atteste le dépôt local d’une image impériale, dont la portée symbolique est une hypothèse. B atteste un acte d’écriture local avec des noms identifiés et un sens partiellement accessible. Une convergence sur un événement demanderait une correspondance datée indépendante.'],
    research:'Comparez la notice du moulage de Cambridge avec le document du British Museum. Indiquez quel musée conserve l’original et comment la copie est identifiée.',
    work:['TD · Un objet déplacé et une parole locale','Établissez deux notices en distinguant provenance, nature de la trace et interprétation. Défendez une conclusion sur les contacts politiques et indiquez ce qui manque pour attribuer A et B à un événement unique.',
      ['Situer les deux pièces dans le royaume de Koush et séparer production, dépôt et redécouverte.',
       'La tête documente le déplacement et le dépôt, la stèle un acte d’écriture local. Selon le contexte, un déplacement peut relever du butin, de l’échange ou du remploi.',
       'Comparer chronologies, traces de chantier et témoignages indépendants. Attribuer explicitement à la notice la lecture des noms.'],
      'Déduire une domination romaine du portrait trouvé à Méroé ou traduire un passage lacunaire de façon affirmative.',
      'Un fragment identique est trouvé dans un autre dépôt non stratifié. Comment ce nouvel indice modifie-t-il votre récit du remploi ?'],
    glossary:[['Méroïtique','Écriture et langue du royaume de Méroé. L’écriture est lisible dans une mesure qui dépasse celle de la compréhension détaillée de la langue.'],['Remploi','Réutilisation d’un objet dans un contexte ou un usage différent de son usage d’origine.']],
    sources:[
      ['British Museum','African Kingdoms Timeline · Kush','s. d.','https://www.britishmuseum.org/sites/default/files/2024-04/African_Kingdoms_Timeline.pdf#page=1','Entrées sur Koush, la tête d’Auguste et la stèle.','anglais','03/12/2026'],
      ['Museum of Classical Archaeology, Cambridge','Meroë Augustus','s. d.','https://museum.classics.cam.ac.uk/collections/casts/mero%C3%AB-augustus','Notice du moulage et contexte du bronze original.','anglais','03/12/2026']
    ]
  }),
  historyDocumentLesson({
    id:'aksoum-monnaie',cycle:5,title:'Aksoum : lire les échanges dans les monnaies',
    goal:'Former une hypothèse sur l’usage d’une monnaie et expliquer comment la confronter à ses lieux de découverte.',
    prerequisite:'Revoir le rôle d’une légende et du métal dans le dossier sur les successeurs d’Alexandre.',
    question:'Reconnaître des signes sur une pièce permet-il de savoir qui s’en servait ?',
    sections:[
      ['Les hautes terres et la mer Rouge','Aksoum, dans le nord de l’Éthiopie actuelle, donne son nom à un royaume qui a développé des relations avec la mer Rouge et l’Arabie. Une monnaie peut être frappée à l’intérieur des terres et circuler dans plusieurs circuits. Une carte d’ateliers, une carte de trouvailles et une carte des échanges ne répondent pas aux mêmes questions. Pour ce cours, comparer une pièce d’Endubis, vers la fin du IIIe siècle, et les types attribués à Ezana au IVe siècle. [1, 2, 3]'],
      ['A · Endubis, une monnaie d’or','La notice présente un portrait d’Endubis encadré par deux épis et surmonté d’un disque et d’un croissant. Le métal, le poids, les inscriptions et la typologie permettent de comparer des exemplaires. L’hypothèse d’un usage dans les échanges lointains se nourrit de ces propriétés et des rapprochements pondéraux. La valeur de cette hypothèse dépend aussi du contexte des trouvailles. Une apparence compatible avec des paiements transrégionaux ne mesure pas directement leur volume. [1]'],
      ['B · Les types d’Ezana','Butts présente notamment un type d’or à croix et des types au disque et au croissant attribués à Ezana. Il distingue les registres de langage dans les inscriptions et les symboles monétaires. Le corpus donne une preuve de l’emploi d’images chrétiennes par le pouvoir dans certaines émissions. Un symbole ne fixe pas à lui seul la chronologie d’adoption pour tous les publics. Assigner un métal, un atelier et une date suppose d’identifier la série précise. [2]'],
      ['Comparer les circuits','Un dépôt monétaire dit où des monnaies ont été sélectionnées et enfouies. Un contexte de perte isolé éclaire une présence ponctuelle. Comparer un port et une localité intérieure exige d’enregistrer dates, nombre de pièces, mode de découverte et pièces concurrentes. Si la série à croix domine un ensemble local, cela teste une distribution des monnaies dans cet ensemble. Il faut d’autres sources pour étudier un changement religieux dans la population. [1, 2]'],
      ['Bilan','Le type monétaire associe une décision d’émission et des signes choisis. Sa présence archéologique renseigne une histoire de circulation. Les critères de lecture et les dénominateurs doivent être explicités pour relier ces deux niveaux.']
    ],
    timeline:[['Fin du IIIe siècle','Type d’Endubis en or','Iconographie et convention pondérale'],['IVe siècle','Types d’Ezana','Croix sur certaines pièces et autres symboles sur d’autres'],['Sites côtiers et intérieurs','Trouvailles à comparer','Lieu de dépôt distinct de l’atelier']],
    documents:[
      ['A · Or d’Endubis','Portrait royal, épis, disque et croissant. La pièce présentée est datée vers 270–300.',1,'Quelle différence entre poids théorique et circulation réelle ?','Le poids permet de comparer un choix d’émission. Les trouvailles et leurs contextes aident à étudier les usages.'],
      ['B · Types d’Ezana','L’article présente entre autres un type à croix et des types au disque et au croissant.',2,'La croix d’un type décrit-elle l’ensemble des monnaies d’Ezana ?','Elle caractérise le type observé. L’article montre aussi des types attribués au même souverain avec d’autres symboles.']
    ],
    quiz:['Quelle observation apporterait un contrôle direct à l’hypothèse d’une circulation entre deux ports ?',['Une seule ressemblance de portrait','Un dépôt de provenance inconnue','Des exemplaires identifiés dans des ensembles datés des deux ports'],2,'Une présence documentée dans deux contextes permet de discuter la circulation, en gardant ouverte la question des intermédiaires.'],
    exercise:['Un lot de vingt monnaies à croix provient d’un seul dépôt. Expliquez pourquoi vingt est un mauvais dénominateur pour mesurer la diffusion d’une croyance.','Le dépôt rassemble une sélection et ne recense ni les personnes ni leurs pratiques. Pour étudier la diffusion monétaire, comparer dépôts et découvertes isolées. Pour étudier les croyances, ajouter des sources indépendantes sur des pratiques situées.'],
    seminar:['Formulez un argument sur l’ouverture des échanges d’Aksoum et une limite de l’argument. Appuyez-vous sur les propriétés d’une monnaie, puis sur l’échantillon que vous chercheriez.','Des émissions en métal précieux et des standards comparables rendent une fonction transrégionale plausible. Rechercher des trouvailles documentées dans plusieurs régions pour contrôler la diffusion. Clarifier ce qui dépend des méthodes de collecte.'],
    research:'Comparez les légendes ou motifs des figures utilisées par Butts et les interprétations concurrentes proposées. Décrivez le passage consulté.',
    work:['TD · Du type monétaire au réseau','Comparez trois propriétés des types A et B. Proposez deux ensembles de trouvaille qui permettraient de tester un circuit côtier. Distinguez signe royal et choix individuel de croyance.',
      ['Identifier Émetteur, métal connu et signes. Les types ne sont pas forcément des pièces contemporaines en circulation.',
       'Le standard et le métal sont compatibles avec une hypothèse d’échange. Un type à croix atteste un programme sur une émission, avec une portée à contrôler.',
       'Documenter des dépôts datés et des pertes isolées de même période. Indiquer comment la découverte et la conservation peuvent modifier les effectifs.'],
      'Confondre lieu de frappe et lieu d’usage, ou symbolique officielle et adhésion de toute la population.',
      'Le même type est trouvé dans un port lointain, en dépôt de bijouterie. Expliquez l’interprétation supplémentaire que ce contexte rend possible.'],
    glossary:[['Type monétaire','Catégorie qui regroupe des pièces selon leurs éléments d’émission identifiables.'],['Standard pondéral','Convention de poids servant à fabriquer ou comparer des unités monétaires.']],
    sources:[
      ['Smarthistory','Aksumite coins','2016','https://smarthistory.org/aksumite-coins/','Notice d’Endubis, métal, symboles et hypothèse d’usage.','anglais','03/12/2026'],
      ['Aaron Michael Butts','Ezana of Aksum: The First Christian African King · Aethiopica','2025','https://journals.sub.uni-hamburg.de/aethiopica/article/download/2433/2360#page=5','Figures 2 et 3, discussion des types et des formulations religieuses.','anglais','03/12/2026'],
      ['British Museum','African Kingdoms Timeline · Aksum','s. d.','https://www.britishmuseum.org/sites/default/files/2024-04/African_Kingdoms_Timeline.pdf#page=1','Repères régionaux et commerce.','anglais','03/12/2026']
    ]
  }),
  historyDocumentLesson({
    id:'nok-contextes',cycle:5,title:'Nok : dater une terre cuite et son contexte',
    goal:'Évaluer une attribution Nok avec un classement de poterie, des datations et la relation entre échantillon et objet.',
    prerequisite:'Revoir la calibration radiocarbone et le rôle de la stratigraphie dans la leçon de méthodes archéologiques.',
    question:'Pourquoi l’âge d’un charbon associé à une tête en terre cuite ne donne-t-il pas directement l’âge de la figure ?',
    sections:[
      ['Une chronologie construite au Nigeria central','Les fouilles et l’analyse des poteries documentent environ quinze siècles, du milieu du deuxième millénaire av. n. è. à l’approche du début de notre ère. Franke situe une phase ancienne vers 1500–900 av. n. è. dans son modèle. Les figurines en terre cuite et les indices de production du fer n’apparaissent pas partout dès cette phase. Le mot Nok désigne un ensemble archéologique et ses variantes comparées, sans attribuer automatiquement un nom de peuple ou une langue. [1, 2]'],
      ['A · Une série de dates et de formes','Franke combine les caractères des poteries avec des datations absolues enregistrées à plusieurs sites. Une série permet de repérer des associations récurrentes et de dresser une succession proposée. Un résultat radiocarbone s’applique d’abord au matériau organique daté. Sa relation avec une figurine dépend de la formation du contexte, et une longue durée entre la combustion, la mise au rebut ou le dépôt peut brouiller le lien. [1]'],
      ['B · Des fragments issus de recherches de terrain','Rupp, Breunig et Kahlheber présentent un projet de fouilles d’établissements visant à replacer les figurines dans leurs contextes. Des fragments associés à d’autres vestiges apportent une information absente d’un objet isolé. Les analyses de restes végétaux élargissent l’histoire vers les occupations et les activités de subsistance. Un fragment de figure et une graine issus de deux couches différentes ne forment pas une même unité de date. [2]'],
      ['Un objet attribué, trois contrôles','Comparer l’objet à la série de caractères, vérifier la provenance et tester l’association de l’échantillon daté à l’objet. Une pièce sans lieu de découverte peut être rapprochée stylistiquement d’un ensemble, avec une attribution d’amplitude et de confiance réduites. Rechercher aussi des traces indépendantes de fabrication ou d’usage pour étayer une datation de l’objet lui-même. [1, 2]'],
      ['Bilan','Le classement archéologique prend sa force d’un ensemble de contextes. Une attribution stylistique, une date mesurée et une date de fabrication sont trois propositions à éprouver séparément.']
    ],
    timeline:[['Environ 1500–900 av. n. è.','Phase ancienne du modèle de Franke','Classement et dates de contextes'],['Phases suivantes','Assemblages où figurent terres cuites et traces de fer','Répartition variable'],['Objet sans provenance','Rapprochement de style','Contexte et datation directe manquants']],
    documents:[
      ['A · Série étudiée par Franke','Classement de céramiques et datations associées de plusieurs sites du Nigeria central.',1,'Pourquoi avoir besoin d’une série de contextes ?','Une récurrence de caractères et des dates bien associées donnent un contrôle que ne fournit pas un objet isolé.'],
      ['B · Les recherches de terrain Nok','Fragments de terres cuites et données de subsistance documentés dans des fouilles d’établissements.',2,'Que perd-on lorsque la pièce est séparée de son contexte ?','Relations de dépôt, assemblage, association aux échantillons datables et indices d’usage.']
    ],
    quiz:['Que date une mesure radiocarbone sur un charbon ?',['Le fondeur de toute figure trouvée près de lui','Le matériau organique analysé','La langue de ses utilisateurs'],1,'Il faut documenter le lien stratigraphique avec la figurine ou l’activité qu’on cherche à dater.'],
    exercise:['Une figurine est trouvée dans une fosse et un charbon dans une couche que cette fosse coupe. Le charbon date-t-il directement la figurine ?','La fosse recoupe la couche et lui est postérieure si la relation est sûre. La date du charbon s’applique à son matériau, puis éventuellement à la couche si son association est démontrée. Chercher un échantillon en place dans le comblement et contrôler le remploi.'],
    seminar:['Comparez deux manières de raconter Nok : par les œuvres collectées ou par les dépôts fouillés. Indiquez ce que gagnerait un récit qui les relie.','Une collection permet souvent une comparaison iconographique. Les contextes fouillés permettent de tester la chronologie et les associations. Le rapprochement se justifie par des traces précises tout en gardant les réserves de provenance.'],
    research:'Comparez les limites de phase dans le texte de Franke et les éléments matériels employés pour les définir.',
    work:['TD · Une date pour quelle trace ?','Classez style, mesure et contexte. Pour une figure provenant d’une fosse recoupant une couche à charbon, tracez la relation d’antériorité et proposez deux contrôles.',
      ['Situer le modèle dans le Nigeria central. La taille ou le style décrivent l’objet et le radiocarbone décrit l’échantillon.',
       'La coupe peut ordonner les dépôts. Elle ne transforme pas le charbon en date de cuisson de la figure. Discuter l’état de conservation et l’association.',
       'Chercher plusieurs échantillons à vie courte en place et comparer les assemblages avec des sites documentés. Attribuer les plages au modèle précis.'],
      'Confondre phase archéologique, style, période d’usage d’un objet et groupes linguistiques.',
      'Un second échantillon date un dépôt plus ancien, mais le charbon pourrait être résiduel. Dites ce qui reste solide dans l’ordre des événements.'],
    glossary:[['Résiduel','Objet ou matériau plus ancien qu’un dépôt qui le contient à la suite d’un transfert.'],['Assemblage','Ensemble de vestiges considérés avec leurs contextes, leurs associations et leurs phases.']],
    sources:[
      ['Gabriele Franke','A Chronology of the Central Nigerian Nok Culture','2016','https://brill.com/downloadpdf/view/journals/jaa/14/3/article-p257_2.pdf#page=16','Conclusion et phases, passages indexés ; p. 257–289 pour l’article.','anglais','03/12/2026'],
      ['Nicole Rupp, Peter Breunig et Stefanie Kahlheber','Exploring the Nok enigma · Antiquity Project Gallery','2008','https://www.antiquity.ac.uk/projgall/kahlheber316','Résumé du projet, fragments, établissements et subsistance ; texte de la galerie de projet.','anglais','03/12/2026']
    ]
  }),
  historyDocumentLesson({
    id:'mesoamerique-tikal',cycle:5,title:'Mésoamérique : Tikal et Teotihuacan',
    goal:'Comparer des indices de pouvoir entre deux centres et expliquer pourquoi une image étrangère n’établit pas à elle seule une domination.',
    prerequisite:'Revoir Teotihuacan et les différences entre plan urbain, contexte de fouille et récit commémoratif.',
    question:'Comment rechercher l’origine d’une transformation politique quand un texte rétrospectif et des vestiges de quartier parlent à deux échelles ?',
    sections:[
      ['Deux centres, deux archives','Tikal se situe dans les basses terres mayas, au Guatemala actuel. Teotihuacan se trouve dans le bassin de Mexico. Les deux centres connaissent une occupation importante pendant la première moitié du premier millénaire de notre ère. Le rapprochement porte sur deux types de preuve : un texte monumental de Tikal et un ensemble de quartier excavé à Teotihuacan. Deux centres peuvent être reliés sans subir la même chronologie politique. [1, 2]'],
      ['A · Stèle 31 de Tikal','La stèle est dédiée en 445 de n. è. par Siyaj Chan K’awiil. Dans son étude, David Stuart décrit une partie de l’inscription consacrée à l’apparition de Siyaj K’ahk’ en 378 et au règne de Nun Yax Ahiin. La stèle met en relation des faits antérieurs et la légitimité du présent. Sa date de dédicace et celles des événements évoqués sont différentes. Certaines parties sont endommagées, et des lectures demeurent ouvertes. [1]'],
      ['B · Teopancazco, à Teotihuacan','L’étude de Linda Manzanilla présente un centre de quartier dont des matériaux et activités sont liés à des échanges, et propose une lecture de la diversité de populations et des formes d’organisation à l’échelle locale. La présence d’activités et de provenances variées fait de ce quartier un observatoire des relations urbaines. Le dossier ne renseigne pas directement les décisions de la dynastie de Tikal. [2]'],
      ['Trois modèles de relation','Un objet ou un usage peut circuler avec des échanges, des mobilités de personnes ou une intervention politique. Ces mécanismes peuvent coexister. Rapprocher un objet de son contexte, puis rechercher des inscriptions indépendantes, des séquences d’occupation et des changements attribuables dans plusieurs sites permet de départager certaines hypothèses. Une stèle rétrospective porte la perspective de son commanditaire. [1, 2]'],
      ['Bilan','Comparer les deux villes exige de justifier le passage d’un quartier ou d’un monument à une proposition sur les liens entre pouvoirs. L’écart de date entre le récit et l’événement ne disparaît pas dans une frise.']
    ],
    timeline:[['378 de n. è.','Épisode évoqué à Tikal','Reconstruit à travers des textes'],['445 de n. è.','Dédicace de la stèle 31','Production du monument'],['Teotihuacan','Teopancazco','Contexte d’un quartier, non archive de Tikal']],
    documents:[
      ['A · Stèle 31 de Tikal','David Stuart distingue le texte de la dédicace de 445 et des passages revenant sur 378.',1,'Que date 445 ?','La dédicace du monument. Les événements rappelés gardent leurs propres repères.'],
      ['B · Étude de Teopancazco','Fouilles comparées et interprétation de l’organisation d’un quartier de Teotihuacan.',2,'À quelle échelle l’étude travaille-t-elle directement ?','Le quartier de Teopancazco. Les extrapolations vers toute la ville ou vers Tikal demandent d’autres archives.']
    ],
    quiz:['Quelle conclusion est compatible avec les deux documents ?',['Le pouvoir de Tikal se déduit de l’inventaire d’un seul quartier','Les deux archives permettent de poser une question de relations à vérifier','La stèle a été dédiée en 378'],1,'Les archives ont des lieux, temporalités et fonctions distincts. Leur comparaison motive une recherche.'],
    exercise:['Proposez deux mécanismes expliquant la présence d’un objet de style teotihuacain dans un contexte de Tikal, puis un moyen de les tester.','Une importation ou une fabrication locale inspirée d’un répertoire externe sont possibles. Étudier matériau, technique de fabrication, contexte et pièces comparables, avant de discuter le mécanisme de déplacement.'],
    seminar:['Discutez comment passer du constat de relations à une hypothèse d’intervention politique. Précisez les preuves qui vous feraient changer de conclusion.','Une hypothèse d’intervention demande plusieurs traces convergentes et datées sur les acteurs et les effets locaux. La variation des objets et un récit officiel sont insuffisants à eux seuls. Une autre chronologie ou des provenances locales affaibliraient certains rapprochements.'],
    research:'Dans l’étude de la stèle, choisissez un bloc analysé et notez une incertitude explicitement décrite par Stuart.',
    work:['TD · Distinguer une chronologie et une causalité','Construisez trois repères en distinguant date de l’événement, date du récit et phase du vestige. Formulez deux hypothèses sur les relations entre centres et un contrôle pour chacune.',
      ['Séparer 378 et 445, préciser l’auteur de la dédicace et le contexte matériel du quartier.',
       'Un lien formel ou matériel peut découler d’échange, de mobilité ou d’intervention. Citer l’indice disponible et son échelle.',
       'Comparer plusieurs archives datées et réfuter une hypothèse avec un résultat possible. Tenir compte de la lecture partielle du monument.'],
      'Lire une dédicace comme si elle était contemporaine de tous les événements qu’elle évoque.',
      'Un objet de style externe est fabriqué avec une argile locale. Indiquez ce que cela change dans vos hypothèses et quelle donnée transporterait la comparaison vers le pouvoir.'],
    glossary:[['Épigraphie','Étude des inscriptions dans leur matérialité, leurs conventions et leur contexte.'],['Récit rétrospectif','Récit qui sélectionne et organise des événements antérieurs à sa production.']],
    sources:[
      ['David Stuart','Some Working Notes on the Text of Tikal Stela 31','2011','https://www.mesoweb.com/stuart/notes/Tikal.pdf#page=1','P. 1, introduction, figure et découpage chronologique.','anglais','03/12/2026'],
      ['Linda R. Manzanilla','Cooperation and tensions in multiethnic corporate societies using Teotihuacan as a case study','2015','https://pmc.ncbi.nlm.nih.gov/articles/PMC4522775/','Sections sur Teopancazco, interprétation et discussion.','anglais','03/12/2026']
    ]
  }),
  historyDocumentLesson({
    id:'andes-moche-nasca',cycle:5,title:'Andes : comparer les centres de Moche et de Nasca',
    goal:'Comparer deux ensembles monumentaux en séparant construction, usages et interprétation institutionnelle.',
    prerequisite:'Revoir Caral, notamment ce que date un prélèvement associé à une construction.',
    question:'Un aménagement monumental manifeste un travail important. Quelles traces permettent de comparer les formes de pouvoir qui l’ont organisé ?',
    sections:[
      ['Deux régions de la côte péruvienne','Le complexe des Huacas de Moche se trouve dans une vallée de la côte nord du Pérou actuel. Cahuachi se situe dans la vallée de Nasca, au sud. La comparaison vise des usages documentés au premier millénaire de notre ère. La durée de chaque chantier et les transformations des deux sites doivent être établies séparément. Qualifier deux ensembles de monumentaux ne superpose pas leurs phases. [1, 2, 3]'],
      ['A · Huacas de Moche','Le projet de l’Universidad Nacional de Trujillo décrit deux édifices monumentaux, un noyau urbain et le contexte de la vallée. Les fouilles du noyau urbain permettent de dissocier espaces de construction et activités dans des unités distinctes. La notice associe le lieu à un système d’irrigation et à une société organisée. Une inférence sur le contrôle de l’eau se teste avec des traces de construction, d’entretien et d’accès indépendantes de la seule proximité entre bâtiments et terres irriguées. [1, 2]'],
      ['B · Cahuachi','L’inventaire péruvien présente à Cahuachi des bâtiments cérémoniels, des zones différenciées et de grandes enceintes. L’architecture donne des indices d’organisation de l’accès et de rassemblement. Le terme cérémoniel oriente une interprétation qui peut être confrontée aux dépôts et aux usages successifs. Les murs ne donnent pas directement le nombre de visiteurs, la durée de leur séjour ni la forme d’un territoire politique. [3]'],
      ['Comparer un critère à la fois','Pour étudier la coordination, choisir une unité comparable, par exemple un chantier reconstruit dans une phase, puis chercher les matériaux, les volumes, la séquence de construction et la provenance des ressources. Pour étudier l’usage résidentiel, chercher des sols, des rejets, des structures domestiques et leur répartition à une date donnée. Le dossier monumental ne suffit pas à mesurer une urbanisation totale ou à voir les limites d’un État. [1, 2, 3]'],
      ['Bilan','Comparer des ensembles monumentaux exige de tenir ensemble contexte et différence de fonction. Une comparaison reste vérifiable si elle explicite la trace susceptible de contredire l’interprétation.']
    ],
    timeline:[['Côte nord','Huacas de Moche et noyau urbain','Édifices, activités et espaces distincts'],['Côte sud','Enceintes et bâtiments de Cahuachi','Organisation des accès et fonctions à vérifier'],['Premier millénaire','Chronologies régionales','Comparer des phases explicites']],
    documents:[
      ['A · Huacas de Moche','Deux édifices monumentaux et un noyau urbain dans un contexte irrigué. Des fouilles analysent les secteurs du noyau.',1,'Que faut-il pour passer de proximité à contrôle de l’irrigation ?','Des traces de décisions, de travaux et d’entretien avec chronologie et acteurs associés.'],
      ['B · Centre de Cahuachi','La fiche décrit plusieurs zones et des bâtiments cérémoniels entourés de murs.',3,'Que peut documenter une enceinte ?','Un choix d’aménagement et de délimitation. L’accès ou l’usage réel demandent l’étude des ouvertures, phases et dépôts.']
    ],
    quiz:['Quel critère fournit une comparaison proportionnée ?',['Surface totale sans distinction de phase','Envergure d’un chantier dans une phase documentée de chaque site','Supposer une seule autorité pour tous les ensembles'],1,'L’emploi d’un même indicateur et le contrôle de la phase rendent les observations comparables.'],
    exercise:['Deux enceintes de même surface sont reconstruites à des phases différentes. Que pouvez-vous comparer et quelle conclusion éviter ?','Comparer une dimension observée avec sa méthode. On ne peut pas inférer une population, un usage contemporain ou une autorité identique de la seule surface.'],
    seminar:['Choisissez un indicateur d’organisation du travail et comparez A et B. Présentez un indice qui soutiendrait une hypothèse concurrente.','Comparer la séquence d’un chantier et les ressources engagées dans chaque site. Un accès fragmenté ou des constructions en étapes distinctes peuvent être compatibles avec des initiatives de groupes, à distinguer d’un programme central unique.'],
    research:'Dans le rapport de fouille des Huacas, isolez une unité d’observation avec phase et méthode. Cherchez une donnée comparable pour Cahuachi et expliquez votre choix.',
    work:['TD · Comparer deux monuments par phases','Présentez les deux dossiers. Choisissez un indicateur de travail et un indicateur d’usage. Pour chacun, donnez l’observation requise pour éviter une conclusion uniforme.',
      ['Donner région et type de trace pour A et B. Les publications n’observent pas exactement les mêmes unités.',
       'L’importance d’un chantier et la fréquentation sont des grandeurs différentes. Les traces résidentielles ou rituelles demandent des contextes contemporains.',
       'Comparer une phase et des documents de terrain. Définir les résultats qui soutiendraient deux mécanismes d’organisation.'],
      'Chronologie unique des Andes ou équivalence directe entre taille d’un édifice et taille d’un État.',
      'Des analyses révèlent deux phases séparées dans une enceinte. Recalculez la portée de votre comparaison sans additionner leurs traces.'],
    glossary:[['Huaca','Terme employé ici pour désigner un édifice ou espace de caractère sacré ou cérémoniel nommé dans le dossier.'],['Noyau urbain','Ensemble d’espaces bâtis et d’activités étudiés à une échelle locale dans un site.']],
    sources:[
      ['Proyecto Huacas de Moche · Universidad Nacional de Trujillo','Huacas de Moche · Reseña','s. d.','https://huacasdemoche.pe/?idiomaid=2','Présentation du complexe et situation dans la vallée.','espagnol','03/12/2026'],
      ['Congreso Nacional de Arqueología, Pérou','Excavaciones en el Núcleo Urbano del Complejo Huacas del Sol y de la Luna · temporada 2016','2017','https://congresoarqueologia.cultura.gob.pe/sites/default/files/acta/archivos/CNA%20IV%20%282%29.%20Vol%20I%20Baja.pdf#page=37','Actes IV, entrée sur le secteur urbain.','espagnol','03/12/2026'],
      ['MINCETUR, Pérou','Centro Ceremonial Cahuachi · fiche 251','s. d.','https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=251','Inventaire, description des ensembles et bibliographie.','espagnol','03/12/2026']
    ]
  }),
  historyDocumentLesson({
    id:'oceanie-lapita',cycle:5,title:'Océanie : dater et comparer les traversées lapita',
    goal:'Séparer le déplacement d’un tesson, la datation d’un dépôt et la reconstitution d’une traversée.',
    prerequisite:'Revoir les phases archéologiques et le principe d’une comparaison de provenance.',
    question:'Quels indices renseignent un voyage quand les embarcations ne sont pas conservées ?',
    sections:[
      ['Changer d’échelle en Océanie','L’archipel des Bismarck se situe près de la Nouvelle-Guinée, les îles Santa Cruz plus à l’est, et Tonga encore plus loin vers la Polynésie occidentale. Le style de poterie lapita se retrouve dans plusieurs archipels avec des chronologies et des techniques étudiées localement. Un motif peut circuler avec ou sans les personnes qui l’ont conçu. Le dossier travaille sur le site de Nukuleka, à Tongatapu. [1, 2]'],
      ['A · Style et pâte des tessons','Burley et Dickinson comparent les décors et les inclusions minérales de tessons issus du niveau ancien de Nukuleka. Des tessons ont un dégraissant considéré comme étranger à Tonga, et l’un est comparable à un échantillon des îles Santa Cruz. La comparaison pétrographique apporte un indice indépendant du décor, à condition de connaître les matériaux de référence. Elle étaye un déplacement de matériau ou d’objet. Elle ne donne pas les escales, le nombre de traversées ou l’identité de chaque voyageur. [1]'],
      ['B · Datation de pièces de corail','Burley et ses collègues discutent des datations uranium-thorium réalisées sur des râpes en corail, utilisées pour travailler des surfaces telles que le bois ou le coquillage. La méthode date le carbonate analysé. Pour l’utiliser dans une histoire de peuplement, examiner la relation entre croissance du corail, fabrication de l’outil et dépôt. Une datation de haute précision peut resserrer un repère tout en laissant une incertitude sur le lien entre l’échantillon et le premier établissement. [2]'],
      ['Tester des modèles de déplacement','Voir ensemble le décor et les inclusions minérales réduit l’ambiguïté d’une lecture purement visuelle. Un seul assemblage peut rester compatible avec une traversée directe, des relais d’île en île ou des échanges postérieurs à l’installation. Comparer les phases de plusieurs sites et les caractéristiques des matières localisées, puis contrôler la cohérence des méthodes de datation. [1, 2]'],
      ['Bilan','Provenance, date et itinéraire répondent à trois questions. Les tessons et datations contribuent chacun à une partie du raisonnement, sans donner un récit complet de chaque voyage.']
    ],
    timeline:[['À l’ouest','Bismarck et traditions anciennes','Repère régional'],['Îles Santa Cruz','Échantillons comparés','Similarité pétrographique dans le corpus'],['Tonga, Nukuleka','Niveau ancien et coraux analysés','Établissement et circulation à étudier séparément']],
    documents:[
      ['A · Tessons de Nukuleka','Certains tessons portent des inclusions étrangères à Tonga. L’un possède un dégraissant proche d’un tesson des Santa Cruz.',1,'Quel contrôle apporte la pétrographie ?','Elle compare des propriétés matérielles, indépendamment du seul décor. Plusieurs provenances proches restent à comparer.'],
      ['B · Corail, étude U-Th','Une râpe de la couche IV a livré 2 838 ± 8 ans BP par U–Th. Les auteurs contrôlent l’altération par des mesures appariées et comparent avec le radiocarbone du contexte.',2,'Quel événement dépend d’une hypothèse d’association ?','La première installation ou l’usage d’un outil. Le résultat date d’abord le matériau.']
    ],
    quiz:['Quelle observation étaye une circulation matérielle au-delà d’un motif partagé ?',['La comparaison des inclusions minérales avec des échantillons de référence','La similitude d’un seul motif','L’alignement de trois lieux sur une carte'],0,'Une propriété de la matière peut être comparée indépendamment du style. Elle n’assigne pas une route unique.'],
    exercise:['Deux fragments de même décor contiennent des matières locales différentes. Quelles hypothèses sont possibles ?','Le motif a pu être appris et reproduit sur place, ou voyager avec des artisans travaillant une pâte locale. La technique, la chronologie et les assemblages voisins aident à comparer ces possibilités.'],
    seminar:['Défendez une conclusion sur le lien maritime avec une preuve de provenance et une limite chronologique.','Les propriétés d’un tesson rapprochent certains matériaux de zones extérieures à Tonga. Les datations contrôlent les contextes, avec des étapes entre croissance, usage et dépôt. La preuve d’une circulation ne donne pas seule les escales et ne date pas toutes les installations.'],
    research:'Comparez les méthodes et plages chronologiques des publications [1] et [2], en précisant quel échantillon et quelle unité chaque auteur emploie.',
    work:['TD · Matière, style et date dans le Pacifique','Classez les indices de A et B par problème. Expliquez deux itinéraires compatibles avec les indices et proposez une observation qui en fragiliserait un.',
      ['A documente matière et décor, B une mesure sur support. Situer sites et échelle sans tracer d’itinéraire inventé.',
       'Des trajets directs ou par intermédiaires sont compatibles. Le contexte de dépôt ne raconte pas chaque étape du transfert.',
       'Comparer des séries pétrographiques de sites intermédiaires et des phases correctement datées. Expliquer le rôle exact de l’échantillon corallien.'],
      'Assimiler une ressemblance à un trajet précis ou une mesure du corail à une date d’arrivée certaine.',
      'Un tesson importé vient d’un niveau remanié. Délimitez ce que l’analyse de matière continue de montrer et ce qu’elle perd dans la chronologie.'],
    glossary:[['Dégraissant','Inclusions du matériau céramique, ajoutées ou présentes dans la pâte, dont certaines aident à comparer les provenances.'],['Pétrographie','Description et comparaison des constituants minéraux d’un matériau.']],
    sources:[
      ['David V. Burley et William R. Dickinson','Origin and significance of a founding settlement in Polynesia','2001','https://doi.org/10.1073/pnas.181335398','Résumé, introduction, provenance des tessons et figure de contexte.','anglais','03/12/2026'],
      ['David Burley et al.','High Precision U/Th Dating of First Polynesian Settlement','2012','https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0048769','Résumé et méthode U-Th, contexte des râpes coralliennes.','anglais','03/12/2026']
    ]
  }),
  historyDocumentLesson({
    id:'routes-terrestres',cycle:6,title:'Routes terrestres : reconnaître des réseaux en mouvement',
    goal:'Distinguer déplacement d’une personne, circulation d’un écrit et échange de biens en comparant deux archives du corridor du Hexi.',
    prerequisite:'Revoir les rapports du relais Han à Xuanquan. Un lieu nommé dans un document peut être une destination, un départ ou un lieu simplement évoqué.',
    question:'Un réseau peut exister avant qu’une lettre ne le traverse. Comment retrouver ses connexions, ses ruptures et ses intermédiaires ?',
    sections:[
      ['Un corridor sur plusieurs siècles','Le corridor du Hexi relie des régions au nord-ouest de la Chine actuelle. Dunhuang fournit un repère près de son extrémité occidentale. Les documents du relais de Xuanquan relèvent des Han occidentaux. Les lettres sogdiennes du dossier datent du début du IVe siècle de notre ère. Partager une région ne permet pas de poser une continuité de personnel, de route ou d’institution entre ces époques. [1, 2]'],
      ['A · La lettre de Nanai-vandak','La lettre sogdienne no 2 est adressée à des correspondants de Samarkand. Son auteur transmet des nouvelles de Chine et des instructions sur des avoirs. Le lieu de rédaction est discuté, souvent rapproché de Jincheng, et la date est reconstituée à partir du calendrier et des événements mentionnés. La lettre a été retrouvée près d’une tour à l’ouest de Dunhuang. L’adresse donne une destination prévue et la découverte documente la conservation de la lettre ailleurs. [1]'],
      ['B · Les écrits du relais Han','Les dossiers de Xuanquan enregistrent des opérations liées au relais. Un rapport s’attache à un cheval malade et une liste à la coordination de plusieurs animaux. Leur usage se distingue de celui d’une lettre d’affaires et de famille. La documentation du relais appuie l’existence d’une infrastructure à une époque donnée. Comparer les genres permet de voir ce qui devient visible dans un bureau et dans la correspondance d’un marchand. [2]'],
      ['Trois traces de circulation','Si un objet fabriqué ailleurs est retrouvé sur un site, il faut rechercher sa provenance et son contexte. Si une lettre indique une destination, vérifier le dépôt, l’acheminement et les indices de réception. Si un nom de personne apparaît dans deux lieux, vérifier l’identité, la chronologie et les formes de transcription avant d’inférer un trajet. Une carte construite avec ces archives doit distinguer les liens attestés des segments simplement plausibles. [1, 2]'],
      ['Bilan','Les sources montrent des circulations de types et d’époques différents. Un réseau se dessine par des liens partiellement documentés. Les lacunes font partie du résultat.']
    ],
    timeline:[['Han occidentaux','Xuanquan, relais','Opérations du bureau'],['Vers 312–314 de n. è.','Lettre sogdienne no 2','Datation proposée, destination Samarkand'],['Ouest de Dunhuang','Découverte de la lettre','Un dépôt ne prouve pas une livraison']],
    documents:[
      ['A · Lettre sogdienne no 2','Nanai-vandak s’adresse à ses correspondants de Samarkand et transmet des nouvelles et instructions. Le document a été découvert à l’ouest de Dunhuang.',1,'Quelle différence entre la destination et le lieu de découverte ?','La destination est celle indiquée au lecteur ou au porteur. La découverte concerne la conservation du document.'],
      ['B · Archive Han de Xuanquan','Des opérations du relais apparaissent dans des listes et rapports sur les chevaux.',2,'Quelles circulations ces pièces sélectionnent-elles ?','Elles décrivent des opérations institutionnelles et la gestion du relais, sans recenser tous les déplacements régionaux.']
    ],
    quiz:['Quel indice étayerait que les instructions d’une lettre ont effectivement été exécutées ?',['L’adresse écrite sur la lettre','Une réponse ou un écrit d’exécution explicitement rattaché à la demande','Une autre découverte dans le même pays'],1,'Une trace reliée à la demande permet d’observer la réception ou l’exécution. Une destination ne suffit pas.'],
    exercise:['Représentez la situation de la lettre avec trois points : rédaction probable, découverte, destination. Indiquez lequel des segments vous n’affirmeriez pas.','Indiquez Jincheng comme lieu proposé, l’ouest de Dunhuang comme découverte et Samarkand comme destination. Le trajet complet et l’arrivée à Samarkand ne sont pas établis.'],
    seminar:['Comparez les circulations visibles chez le marchand et dans le relais. Proposez un résultat qui appuierait une continuité régionale sans confondre les deux périodes.','La lettre rend visibles informations et avoirs, le relais une organisation de ressources. Des séries de sites et documents dans les périodes intermédiaires aideraient à tester une continuité particulière, à définir par son rôle plutôt que par une ressemblance.'],
    research:'Comparez la filiation des traductions et deux dates proposées pour la lettre no 2. Expliquez le rôle des événements cités dans le calcul.',
    work:['TD · Dessiner un réseau avec des liens incertains','Dressez trois colonnes « observé », « suggéré » et « ouvert » pour A et B. Proposez un schéma reliant les lieux en marquant la portée des liens, puis décrivez une trace de réception.',
      ['Présenter l’époque de chaque source et ses producteurs. Distinguer provenance, destination et événements rapportés.',
       'L’adresse documente un réseau envisagé. Le relais documente des opérations locales plus anciennes. L’affirmation d’un même circuit continu nécessite des étapes intermédiaires.',
       'Un accusé de réception, un engagement comptable cité ou une réponse identifiée fournirait un contrôle distinct. Le schéma doit expliciter les traits hypothétiques.'],
      'Tracer une route continue à partir de deux points, ou traiter toute la région comme une seule institution.',
      'Un reçu est découvert à Samarkand ; il mentionne le montant mais sans identifier le nom du marchand. Quels contrôles permettent de relier les deux pièces ?'],
    glossary:[['Sogdien','Langue iranienne attestée notamment dans des communautés présentes en Asie centrale et en Chine.'],['Intermédiaire','Acteur ou étape qui relaie un transfert sans en être nécessairement le producteur ou le destinataire.']],
    sources:[
      ['Nicholas Sims-Williams, trad. et Daniel C. Waugh, introd.','Sogdian Ancient Letters · Silk Road Seattle','2004, édition numérique','https://depts.washington.edu/silkroad/texts/sogdlet.html','Introduction et lettre no 2, contexte de découverte et traduction.','anglais','03/12/2026'],
      ['Kelsey Granger','Early China 47 · Xuanquan administrative documents','2024, en ligne 2025','https://doi.org/10.1017/eac.2024.7','Sections sur les dossiers des chevaux et le relais.','anglais et chinois','03/12/2026']
    ]
  }),
  historyDocumentLesson({
    id:'reseaux-maritimes',cycle:6,title:'Réseaux maritimes : lire des ports dans le Périple',
    goal:'Comparer les circuits d’Adulis et de Barygaza et distinguer un inventaire marchand d’une mesure des flux.',
    prerequisite:'Revoir le rôle du port dans la leçon Carthage et la distinction entre atelier et lieu de trouvaille à Aksoum.',
    question:'Les marchandises nommées dans un guide de navigation suffisent-elles à tracer les flux entre les ports ?',
    sections:[
      ['Un document et plusieurs espaces','Le Périple de la mer Érythrée est un texte grec antique habituellement placé au Ier siècle de notre ère. Il décrit notamment des ports de la mer Rouge et de l’ouest de l’océan Indien. Il sélectionne des itinéraires et renseignements utiles au commerce. Adulis se situe sur la mer Rouge, dans l’Érythrée actuelle. Barygaza correspond à Bharuch, dans l’actuel Gujarat. Le cours compare deux passages d’un même guide, avec les biais d’un même regard. [1]'],
      ['A · Adulis et son arrière-pays','Dans les paragraphes 4–6, le Périple décrit l’accès à Adulis, un port et ses connexions. Il indique notamment un mouvement de l’ivoire de l’intérieur vers Adulis, via un établissement associé aux Aksoumites. Le renseignement offre une chaîne proposée dans le texte. Les lieux de collecte, de regroupement et d’expédition ont des rôles différents. La mention d’une denrée ne donne pas sa quantité vendue. [1]'],
      ['B · Barygaza et les listes de produits','Les paragraphes 48–49 distinguent des biens amenés depuis l’intérieur, importés et exportés à Barygaza. Le texte cite notamment métaux et vin parmi les importations, et tissus de coton et pierres parmi les sorties. Il indique aussi des échanges monétaires. Lister une denrée dans deux ports ne suffit pas à prouver un trajet direct entre eux. La nature du produit doit aussi être contrôlée, par exemple poivre long et poivre noir. [1, 2]'],
      ['Comparer les supports','Un texte marchand fournit des noms, relations et catégories d’intérêt. Un reste botanique dans un contexte de port aide à contrôler la présence d’une espèce, sans dire à lui seul combien de cargaisons ont circulé. Relier une liste à des restes matériels demande d’établir chronologie, provenance, dépôt et identification du produit. Le mot port ne suffit pas à assigner la fonction de chaque secteur du site. [1, 2]'],
      ['Bilan','Les ports associent des échanges maritimes et des routes intérieures. Il faut nommer et vérifier le type de lien entre lieux avant d’estimer un flux.']
    ],
    timeline:[['Mer Rouge','Adulis, Périple §4–6','Approche et arrière-pays'],['Gujarat','Barygaza, §48–49','Listes du commerce'],['Port fouillé','Restes et contextes matériels','Test indépendant de certaines présences']],
    documents:[
      ['A · Adulis, §4–6','Le Périple associe accès au mouillage et acheminement de l’ivoire depuis l’intérieur.',1,'Qu’établit une chaîne décrite par le guide ?','Elle fait connaître un itinéraire ou un circuit rapporté. La régularité et le volume réclament d’autres données.'],
      ['B · Barygaza, §48–49','Le guide distingue biens venus de l’intérieur, importations et exportations.',1,'Une même denrée nommée dans les deux ports prouve-t-elle un trajet direct ?','Non. Ses circuits peuvent comporter plusieurs origines et intermédiaires.']
    ],
    quiz:['Quelle donnée permettrait de comparer les volumes de deux ports ?',['Le nombre de denrées citées par un guide','Une série de quantités comparables datées avec même unité et période','Le seul nom du port'],1,'Un inventaire de types de biens ne fournit pas un dénombrement d’échanges.'],
    exercise:['Un site livre du poivre noir, tandis que le texte étudié cite du poivre long. Reformulez la conclusion avec un contrôle.','La découverte atteste du poivre noir dans son contexte, sans confirmer directement le poivre long nommé. Vérifier l’espèce, la provenance, la phase et les conventions de traduction.'],
    seminar:['Comparez trois types de liens, de l’intérieur au port, du port au port et du port au consommateur. Indiquez ce que A et B documentent.','Les deux passages documentent des circuits mentionnés et la sélection du guide. Ils relient des hinterlands aux ports, mais la consommation et les volumes imposent des preuves supplémentaires.'],
    research:'Comparez les notices de deux passages du Périple et notez une différence de traduction d’un nom de lieu ou de produit.',
    work:['TD · Tracer les liens d’un port','Faites un tableau des denrées et des liens rapportés, puis formulez une hypothèse distincte pour les échanges directs et indirects. Donnez une information que le guide ne peut pas quantifier.',
      ['Localiser chaque port. Attribuer par paragraphe le circuit de l’ivoire et les catégories de produits de Barygaza.',
       'Comparer type d’information et échelle. Une présence dans les listes permet plusieurs itinéraires plausibles. Les listes ne sont pas un registre comptable.',
       'Chercher un document de chargement, des contextes de dépôt ou des analyses botaniques concordantes pour évaluer un lien précis.'],
      'Déduire des volumes du nombre de types de biens, ou assimiler des noms traduits sans contrôle.',
      'Un récipient importé dans un port a été réutilisé localement. Indiquez ce qu’il dit sur le récipient et ce qui reste à prouver sur son contenu.'],
    glossary:[['Périple','Description écrite d’itinéraires maritimes et des lieux qu’ils desservent.'],['Arrière-pays','Zone intérieure reliée à un port par des flux dont les mécanismes se documentent.']],
    sources:[
      ['Auteur anonyme, traduction Wilfred H. Schoff','Periplus of the Erythraean Sea · §§4–6, 48–49','1912 pour la traduction','https://topostext.org/work/491','Texte intégral en anglais, deux séries de paragraphes.','anglais','03/12/2026'],
      ['Himanshu Prabha Ray, dir.','Bridging the Gulf · Archaeology of Indo-Gulf Relations','2016','https://www.ancientportsantiques.com/wp-content/uploads/Documents/PLACES/IndOc-Gulf/IndianOcean-Ray2016.pdf#page=67','Passage sur le poivre à Berenike et les observations botaniques, p. 67 imprimée.','anglais','03/12/2026']
    ]
  }),
  historyDocumentLesson({
    id:'religions-circulation',cycle:6,title:'Religions en circulation : du savoir oral au manuscrit',
    goal:'Distinguer pratique, voyage et transmission textuelle en analysant le récit de Faxian et un autre dossier d’Asie du Sud.',
    prerequisite:'Revoir le lien entre tradition orale et manuscrit dans l’Inde védique, ainsi que l’adresse d’un texte dans la leçon sur Ashoka.',
    question:'Comment une règle transmise oralement devient-elle un texte que l’on peut rapporter d’un voyage ?',
    sections:[
      ['Un voyage et un corpus','Au tournant des IVe et Ve siècles de notre ère, le moine chinois Faxian parcourt plusieurs régions à la recherche de textes bouddhiques. Son récit se lit avec ses objectifs, les choix d’une traduction et la distance entre observation locale et description générale. Le chapitre XXVII de l’édition de Legge fournit un dossier sur Pataliputra dans l’Inde du Nord. Ce voyage est postérieur de plusieurs siècles aux inscriptions d’Ashoka. [1, 2]'],
      ['A · Obtenir et copier des règles','Faxian cherche des exemplaires de règles monastiques, ou Vinaya. Dans le chapitre XXVII, il explique avoir rencontré dans des royaumes du Nord une transmission des règles de maître à élève sans exemplaires écrits auxquels il avait accès. Il décrit à Pataliputra l’obtention de textes et le travail d’apprentissage et de copie. Cette opposition est celle de son parcours et de sa recherche. Le récit ne permet pas d’estimer le nombre de communautés ayant des exemplaires écrits. [1]'],
      ['B · Ashoka et l’inscription publique','Les édits associent un programme moral à un support public et à plusieurs adaptations linguistiques. La comparaison porte sur la transmission, avec des acteurs différents : commanditaire royal et graveurs dans un cas, communautés monastiques, scribe ou pèlerin dans l’autre. Le mot dhamma ne permet pas d’identifier la même fonction que le Vinaya. La traduction et le support ne sont pas de simples enveloppes : ils orientent les publics et les usages possibles. [1, 2]'],
      ['Décrire un transfert','Suivre un texte revient à distinguer acquisition, copie, langue, circulation physique et usage à destination. Un témoin conservé peut s’écarter de la copie du voyageur. Une traduction crée une étape où des choix se font. Pour établir une influence durable, il faut suivre des copies, des citations, des usages attestés et leurs dates, avec les lacunes de chaque corpus. [1, 2]'],
      ['Bilan','La circulation religieuse engage des personnes, des textes et des pratiques qui peuvent suivre des voies différentes. Le témoignage de Faxian donne un regard situé sur une recherche documentaire.']
    ],
    timeline:[['IIIe siècle av. n. è.','Édits d’Ashoka','Communication royale et adaptations publiques'],['Début du Ve siècle de n. è.','Récit de Faxian','Réseau monastique, recherche de textes'],['Édition imprimée de Legge','Traduction consultée','Étape moderne distincte du récit ancien']],
    documents:[
      ['A · Faxian, chapitre XXVII','Le voyageur décrit ses recherches de règles et des occasions de copie à Pataliputra.',1,'Que permet de dire le contraste entre oral et écrit ?','Il éclaire l’accès rapporté par Faxian dans son parcours. Il ne recense pas toutes les pratiques de transmission.'],
      ['B · Édits d’Ashoka','Des textes moraux sont gravés pour des publics et adaptés à plusieurs langues.',2,'Sur quel point peut-on les comparer au récit de Faxian ?','La transmission et l’adaptation à un public. Les fonctions de l’écrit et les périodes sont distinctes.']
    ],
    quiz:['Quel indice montrerait une réception après le voyage ?',['Un document ultérieur attribuant une copie ou un usage précis au texte transmis','La mention initiale du projet du voyageur','La seule ressemblance de deux mots dans deux langues'],0,'Une preuve de réception relie explicitement le document à de nouveaux lecteurs ou à de nouveaux usages.'],
    exercise:['Un voyageur ne trouve pas de livre dans trois monastères. Proposez trois raisons différentes.','Transmission orale locale, accès restreint à des manuscrits, ou échantillon de visite incomplet. Seule une enquête plus large distinguerait ces possibilités.'],
    seminar:['Expliquez comment l’oral et l’écrit peuvent coexister dans un transfert religieux. Comparez les conditions de diffusion de A et B.','Le récit sélectionne des possibilités d’apprentissage et de copie ; les édits fixent des messages publics dans un autre contexte. Les deux appellent une enquête sur la médiation et la réception, avec des traditions qui peuvent mêler lecture et parole.'],
    research:'Comparez une note de Legge et le passage traduit. Identifiez une intervention de l’éditeur qui pourrait être confondue avec la parole du voyageur.',
    work:['TD · Reconstituer la chaîne d’une transmission','Distinguez le texte recherché, les activités observées et un usage ultérieur supposé. Faites une chaîne du transfert avec les étapes documentées, et comparez un choix de support à celui d’Ashoka.',
      ['A rapporte une recherche de règles, un apprentissage et une copie. B relève d’une publication officielle plus ancienne.',
       'Distinguer pratique orale, copie, transport et réception. Les sources ne documentent pas de la même façon les communautés et le pouvoir.',
       'Pour établir une réception, chercher manuscrit, référence ou usage dont la date et la chaîne de transmission sont documentées.'],
      'Généraliser un itinéraire à toute l’Inde ou confondre une règle monastique et une norme royale.',
      'Un manuscrit retrouvé ailleurs transmet une règle proche, mais son colophon est tardif. Que faudrait-il pour l’associer au voyage ?'],
    glossary:[['Vinaya','Corpus de règles et de pratiques disciplinaires des communautés bouddhiques, transmis dans plusieurs traditions.'],['Témoin','Exemplaire ou version à partir duquel une tradition textuelle peut être étudiée.']],
    sources:[
      ['Faxian, traduction James Legge · University of Warwick','A Record of Buddhistic Kingdoms · chapitre XXVII','1886 pour la traduction','https://warwick.ac.uk/fac/arts/classics/intranets/students/modules/ancientglobalhistory/syllabus/recordofbuddhist00fahsuoft_bw.pdf#page=140','Départ de Vārāṇasī, recherche et copie à Pataliputra, passage et notes.','anglais','03/12/2026'],
      ['J. G. de Casparis et al.','Aśoka · Encyclopaedia Iranica','1987, mise à jour 2018','https://www.iranicaonline.org/articles/asoka-mauryan-emperor/?generate_pdf=1#page=2','Sections I et II, fonctions et langues des édits.','anglais','03/12/2026']
    ]
  }),
  historyDocumentLesson({
    id:'techniques-matieres',cycle:6,title:'Techniques et matières : deux enquêtes sur la fabrication',
    goal:'Comparer une chaîne opératoire céramique et un dossier de verre en séparant composition, procédé et diffusion.',
    prerequisite:'Revoir les tessons lapita et les limites d’une attribution par le style dans le dossier Nok.',
    question:'Une matière semblable, un objet semblable et une technique transmise laissent-ils les mêmes traces ?',
    sections:[
      ['De la matière à l’objet','Une chaîne opératoire relie approvisionnement, préparation des matières, fabrication, usage et dépôt. Chaque étape laisse des traces différentes. Une composition mesurée peut aider à distinguer familles de matière et recettes. Les contextes archéologiques et les stigmates de fabrication couvrent d’autres étapes. On compare ici deux exemples sans postuler une relation historique entre eux : des verres anciens étudiés en Chine et des céramiques de Tonga. [1, 2]'],
      ['A · Composition des verres','Dong, Li et Liu mesurent par fluorescence X portable 41 objets sélectionnés de verre au plomb et au baryum, datés entre les Royaumes combattants et les Han. L’article étudie notamment les effets de l’altération de surface sur les résultats. L’instrument donne une analyse élémentaire de la zone mesurée. La sélection des objets et l’état de leurs surfaces doivent être pris en compte avant d’interpréter une différence comme choix technique. Cette série ne représente pas tous les verres de ces périodes. [1]'],
      ['B · La pâte des tessons de Tonga','Burley et Dickinson confrontent des décors et des inclusions de pâte dans les tessons anciens de Nukuleka. Leur étude emploie la pétrographie pour comparer les constituants minéraux. Un décor peut être reproduit en changeant de matières premières. Une pâte caractéristique peut aussi circuler sous forme préparée ou dans un objet fini. Le passage de la matière au trajet nécessite d’autres indices. [2]'],
      ['Séparer forme, recette et lieu','Une recette rassemble matières et procédés. Une composition observée peut être partagée par plusieurs ateliers. Pour attribuer une fabrication locale, chercher des résidus ou outils de production, comparer les objets en contexte, contrôler l’altération et les matières disponibles. Pour suivre un transfert de savoir-faire, chercher des chaînes opératoires comparables suffisamment précises et datées, en examinant les convergences indépendantes. [1, 2]'],
      ['Bilan','Comparer les matériaux et les techniques exige de garder visible l’étape de fabrication visée ainsi que le biais de conservation ou de mesure de chaque méthode.']
    ],
    timeline:[['Chine, Royaumes combattants–Han','Verres sélectionnés au plomb et au baryum','Mesure de surface, altération à contrôler'],['Tonga, niveau ancien','Décors et minéraux de tessons lapita','Deux critères de comparaison'],['Atelier éventuel','Déchets, matières et outils','Vérification d’une fabrication locale']],
    documents:[
      ['A · Verres mesurés par pXRF','Les auteurs examinent 41 objets sélectionnés et discutent l’altération de surface.',1,'Pourquoi 41 ne représente-t-il pas le nombre de verres existant dans la période ?','Le nombre décrit l’échantillon sélectionné pour l’étude. Il ne recense ni la production totale ni les objets disparus.'],
      ['B · Tessons de Nukuleka','L’étude compare inclusions minérales et décors dans les contextes anciens.',2,'Que conclure si forme et matière donnent des rapprochements différents ?','Les deux caractères peuvent avoir des histoires distinctes. Chercher plusieurs sites et étapes de fabrication.']
    ],
    quiz:['Quel contrôle répond directement à l’hypothèse d’une fabrication locale ?',['Une ressemblance de style entre deux pièces','Un contexte d’atelier daté avec déchets et matières comparables','Le nombre total de musées qui exposent des verres'],1,'Un atelier documenté rapproche matériaux et opérations, sous réserve de la comparaison des analyses.'],
    exercise:['Deux objets à motifs proches ont des compositions différentes. Donnez une hypothèse de transmission et une hypothèse concurrente.','Le motif a pu être transmis et réalisé avec des matières locales. Une ressemblance indépendante reste possible. Des outils, séquences de fabrication et contextes datés aideraient à trancher.'],
    seminar:['Comparez le type d’information donné par pXRF et pétrographie. Formulez un protocole pour évaluer un transfert technique sans supposer de circulation entre les deux terrains.','La pXRF renseigne la composition élémentaire d’une zone mesurée ; la pétrographie compare les inclusions et textures. Croiser analyses, traces de fabrication et chronologies dans chaque terrain.'],
    research:'Dans une étude accessible, décrivez la population de référence, l’échantillon et la manière dont la surface ou la conservation pourrait changer le résultat.',
    work:['TD · Quelle étape de fabrication votre indice décrit-il ?','Placez chaque indice sur une chaîne opératoire pour A et B. Décrivez un biais de mesure et un biais de dépôt. Proposez un résultat qui fragiliserait une transmission artisanale.',
      ['Situer les deux séries, leurs méthodes et la sélection. Assigner les inclusions et éléments à des observations de matière.',
       'L’altération de surface modifie la mesure. La sélection des pièces et la formation des dépôts modifient la représentativité. Un décor commun peut avoir plusieurs causes.',
       'Une chaîne de fabrication locale distincte sur des objets comparables affaiblirait l’hypothèse précise d’un procédé partagé. Donner des contrôles de contexte et de chronologie.'],
      'Assimiler composition, provenance et technique, ou projeter un transfert sur une simple ressemblance.',
      'Un atelier de datation plus ancienne livre des traces compatibles avec une fabrication locale. Révisez le sens possible du transfert en précisant l’incertitude.'],
    glossary:[['Chaîne opératoire','Succession reconstruite des opérations qui lient matière première, fabrication, usage et abandon.'],['Fluorescence X','Méthode d’analyse élémentaire fondée sur les rayonnements caractéristiques des éléments excités.']],
    sources:[
      ['J. Q. Dong, Q. H. Li et S. Liu','The native development of ancient Chinese glassmaking · X-Ray Spectrometry 44','2015','https://doi.org/10.1002/xrs.2651','Résumé éditorial consulté, p. 458–467 pour l’article. Taille de l’échantillon et effets de surface.','anglais','03/12/2026'],
      ['David V. Burley et William R. Dickinson','Origin and significance of a founding settlement in Polynesia','2001','https://doi.org/10.1073/pnas.181335398','Résumé, introduction, comparaison de la pâte et du décor.','anglais','03/12/2026']
    ]
  }),
  historyDocumentLesson({
    id:'transformations-imperiales',cycle:6,title:'Transformations impériales : que change une fin de règne ?',
    goal:'Comparer des ruptures politiques et des continuités documentaires en séparant le changement de pouvoir et celui des pratiques.',
    prerequisite:'Revoir Auguste et Qin–Han. Définir la durée et l’espace d’une institution avant de comparer sa continuité.',
    question:'Que s’arrête-t-il exactement quand on choisit une date pour la « fin d’un empire » ?',
    sections:[
      ['Définir l’événement','La date de 476 de notre ère sert souvent à situer la déposition de Romulus Augustule en Occident. À Constantinople, l’autorité impériale se poursuit et, au VIe siècle, Justinien engage des politiques juridiques, militaires et monumentales. Dans l’est de l’Asie, les Han orientaux se terminent en 220 de notre ère dans la chronologie de référence. Ces dates ne sont pas simultanées et n’imposent pas le même mécanisme. Elles servent à distinguer chronologie dynastique, rupture institutionnelle et transformation des archives. [1, 2, 3]'],
      ['A · Les listes de fonctions romaines','La Notitia Dignitatum énumère des charges et bureaux, en distinguant dans sa transmission des ensembles d’Orient et d’Occident. La compilation et ses révisions couvrent plusieurs moments ; les manuscrits conservés sont plus tardifs. Un registre renseigne une représentation administrative, avec des états d’actualisation différents. La présence d’un titre documente une liste et exige d’autres traces pour décrire les pratiques ou le personnel après un changement de pouvoir. [1]'],
      ['B · Les politiques de Justinien','La synthèse du Metropolitan Museum situe le règne de Justinien entre 527 et 565. Elle présente notamment Constantinople, des programmes de reconstruction et des campagnes vers d’anciens territoires occidentaux. Ces actes documentent une autorité impériale après la date utilisée pour la déposition en Occident. Ils ne restaurent pas automatiquement la carte ni le fonctionnement décrit dans les listes antérieures. Le caractère sélectif d’un dossier de monuments impose ici aussi un contrôle. [2]'],
      ['Comparer les ruptures à l’échelle pertinente','Comparer le dossier romain et la périodisation Han permet de poser une question commune : quelle continuité précise est recherchée ? Une fonction peut garder son nom et changer d’étendue. Un service peut survivre sans laisser le même genre de dossier. Pour établir une continuité, rechercher plusieurs documents avant et après le repère, avec champ d’action, lieu et responsables identifiables. Pour établir une rupture documentaire, vérifier la conservation et le changement de support. [1, 2, 3]'],
      ['Bilan','Une fin dynastique qualifie un changement à une date et une échelle. Les changements de pratique se testent avec leurs propres preuves.']
    ],
    timeline:[['Vers 400 de n. è.','États textuels de la Notitia','Registre administratif transmis'],['476 de n. è.','Repère de succession occidentale','Ne date pas toutes les institutions locales'],['527–565 de n. è.','Justinien, Constantinople','Poursuite et transformation du pouvoir impérial']],
    documents:[
      ['A · Notitia Dignitatum','Compilation des charges administratives, avec ensembles d’Orient et d’Occident transmis par des copies tardives.',1,'Un titre suffit-il à prouver l’activité d’un office ?','Le titre atteste la liste. Une décision, un registre d’actes ou une série de nominations contrôlerait les pratiques.'],
      ['B · Règne de Justinien','La synthèse du Met documente la construction et des politiques d’un pouvoir impérial au VIe siècle.',2,'Quel énoncé la date de 476 ne permet-elle pas ?','Elle ne permet pas de dater la disparition de toute autorité impériale romaine, notamment à Constantinople.']
    ],
    quiz:['Quelle observation soutiendrait une continuité de fonction après une rupture politique ?',['Deux documents datés avant et après, montrant des actes et compétences comparables','Le même mot dans deux titres sans contexte','Une date seule dans une chronologie'],0,'Une continuité institutionnelle se teste à l’échelle du service et de ses opérations.'],
    exercise:['Un même intitulé figure de part et d’autre d’une date de rupture. Donnez deux hypothèses et le relevé à faire.','Les compétences peuvent être conservées ou le titre réemployé pour une autre fonction. Vérifier agents, actes, lieu, champ d’action, date et genre des deux témoins.'],
    seminar:['Discutez deux usages possibles de la notion de fin impériale. Comparez rupture de pouvoir et changement des traces, avec une borne pour chaque proposition.','Une date de déposition situe une rupture politique en Occident. Les listes et les actes postérieurs permettent des enquêtes distinctes sur des fonctions ou des pouvoirs à des échelles différentes. La périodisation Han sert à préciser la méthode comparative, sans transférer un scénario d’une région à l’autre.'],
    research:'Choisissez une charge orientale ou occidentale dans l’édition de la Notitia et cherchez une trace postérieure qui documente la même activité ou une activité distincte.',
    work:['TD · Une date, plusieurs chronologies','À partir de A et B, comparez date du texte, date de copie et dates des actes. Définissez une compétence institutionnelle et deux preuves permettant d’en suivre le devenir.',
      ['Présenter la Notitia comme liste transmise et le règne de Justinien comme ensemble d’actes et de repères postérieurs.',
       'Les archives documentent des échelles distinctes. Le nom d’un poste ou une date politique ne permet pas de juger du fonctionnement local sans actes supplémentaires.',
       'Comparer des pièces de même genre ou justifier le recours à deux genres qui convergent. Distinguer survivance du nom, continuité d’actes et lacune d’archives.'],
      'Assimiler une date de règne, une date de document et la durée d’une pratique.',
      'Deux années sont vides dans une série fiscale et un bâtiment reste en usage. Proposez deux causes pour le silence des textes et une preuve discriminante.'],
    glossary:[['Périodisation','Découpage analytique selon des critères explicites, par exemple succession du pouvoir ou changement des archives.'],['Compilation','Ensemble de pièces ou états réunis, dont les parties peuvent relever de moments distincts.']],
    sources:[
      ['William Fairley, éd. et trad. · Fordham University','Notitia Dignitatum','1899 pour l’édition','https://sourcebooks.fordham.edu/source/notitiadignitatum.asp','Introduction sur la transmission, rubriques d’Orient et d’Occident et tableau chronologique.','anglais','03/12/2026'],
      ['Sarah Brooks · Metropolitan Museum of Art','The Byzantine State under Justinian I','2001, révision 2009','https://www.metmuseum.org/de/essays/the-byzantine-state-under-justinian-i-justinian-the-great','Contexte politique, campagnes et construction.','anglais','03/12/2026'],
      ['The Metropolitan Museum of Art','Cultural Convergence in the Northern Qi Period · tableau chronologique','2013','https://resources.metmuseum.org/resources/metpublications/pdf/Cultural_Convergence_in_the_Northern_Qi_Period_A_Flamboyant_Chinese_Ceramic_Container_a_research.pdf#page=11','Tableau chronologique p. 10 imprimée pour les bornes Han.','anglais','03/12/2026']
    ]
  })
];
