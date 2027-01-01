/* Année 1 · cycle II. Les dossiers intégrés sont des reformulations, jamais des traductions. */
const literatureCycleTwoSources = {
  flood:['British Museum','Tablette du Déluge, K.3375','VIIᵉ s. av. n. è.','https://artsandculture.google.com/asset/the-flood-tablet-relating-part-of-the-epic-of-gilgamesh/wQGL1dmyVmXRYA?hl=en','Notice de l’objet et place du récit du déluge dans la tablette XI.','anglais','03/12/2026'],
  inana:['ETCSL · Université d’Oxford','The exaltation of Inana (Inana B), 4.07.2, v. 60–90','s. d.','https://etcsl.orinst.ox.ac.uk/section4/tr4072.htm','Texte sumérien et traduction savante avec variantes de manuscrits.','anglais / sumérien','03/12/2026'],
  rama:['IIT Kanpur · Sanskrit e-texts','Vālmīki Rāmāyaṇa, Ayodhyākāṇḍa 2.19','s. d.','https://heritage.iitk.ac.in/VRAM/section/868/read','Discours de Rāma et de Kaikeyī sur le serment et le départ ; texte et traduction.','sanskrit / anglais','03/12/2026'],
  yaksha:['Mahābhārata · trad. Kisari Mohan Ganguli','Vana Parva, section CCCXI','1883–1896','https://sacred-texts.com/hin/m03/m03311.htm','Le dialogue au lac et le choix de Nakula, dans cette traduction ancienne.','anglais','03/12/2026'],
  ovid:['Ovide · éd. Désiré Nisard','Métamorphoses IV, Pyrame et Thisbé','1850','https://fr.wikisource.org/wiki/M%C3%A9tamorphoses/Livre_4','Édition transcrite et reliée au fac-similé, épisode des mûres et du voile.','français','03/12/2026'],
  marie:['Marie de France · éd. B. de Roquefort','Poésies I · Lai du Bisclavaret','1820','https://fr.wikisource.org/wiki/Po%C3%A9sies_de_Marie_de_France_%28Roquefort%29/Lai_du_Bisclavaret','Texte ancien : le roi accueille le loup et la restitution des habits prépare le retour humain.','ancien français','03/12/2026'],
  nights:['Les Mille et Une Nuits · trad. Antoine Galland','Tome premier · Le marchand et le génie','1806','https://fr.wikisource.org/wiki/Les_Mille_et_Une_Nuits/Le_Marchand_et_le_g%C3%A9nie','Texte français de Galland : demande de Dinarzade, interruption et reprise du récit du marchand.','français','03/12/2026'],
  levels:['John Pier · Université de Hambourg','Narrative Levels','2014 (version révisée)','https://www-archiv.fdm.uni-hamburg.de/lhn/node/32.html','Distinguer cadre, enchâssement et écarts de niveau narratif.','anglais','03/12/2026'],
  sosso:['UNESCO · dossier d’inscription de la Guinée','L’espace culturel du Sosso-Bala','2008 (inscription)','https://ich.unesco.org/fr/RL/l-espace-culturel-du-sosso-bala-00009?RL=00009','Décrit l’instrument, ses dépositaires et les conditions de jeu ; source sur une pratique, non transcription de l’épopée.','français','03/12/2026'],
  sunjata:['Bibliothèque nationale de France','Soundiata · notice de titre textuel','s. d.','https://catalogue.bnf.fr/ark:/12148/cb120826963','Identifie la tradition et donne accès à des notices de versions publiées ; catalogue, non texte intégral.','français','03/12/2026'],
  niane:['Institut français du Sénégal','Soundjata ou l’Épopée mandingue · notice de l’édition de D. T. Niane','s. d.','https://mediatheque.ifs.sn/index.php?id=2472&lvl=notice_display','Identifie la version publiée et sa médiation ; la notice est accessible gratuitement.','français','07/12/2026'],
  popol:['Newberry Library','Popol Vuh · guide et accès au fac-similé Ayer MS 1515','s. d.','https://www.newberry.org/collection/research-guide/popol-vuh','Témoin transcrit par Francisco Ximénez et traduction espagnole en regard.','anglais (guide), k’iche’ / espagnol (manuscrit)','03/12/2026'],
  maori:['Te Ahukaramū Charles Royal · Te Ara','Māori creation traditions','2005','https://teara.govt.nz/en/maori-creation-traditions/print','Présente des récits publics de création et la diversité des traditions tribales.','anglais','03/12/2026'],
  popolTexte:['Allen J. Christenson','Popol Vuh, traduction et commentaire','2007','https://www.mesoweb.org/publications/Christenson/PopolVuh.pdf','Ouverture du récit de création, apparition de la terre, p. 60 de la pagination du texte. Lecture facultative de la traduction savante.','anglais','07/12/2026']
};

const literatureCycleTwo = [
 {
  id:'gilgamesh-enheduanna',title:'Gilgamesh et Enheduanna : premières écritures littéraires',refs:['flood','inana'],
  goal:'Distinguer le support conservé, la voix du texte et l’attribution d’une œuvre.',
  overview:'Une parole à la première personne suffit-elle à identifier qui a composé le texte ?',
  sections:[
   ['Trois dates, trois questions','Dater l’objet conservé, dater la composition supposée et situer la scène racontée sont trois opérations distinctes. Une tablette copiée tardivement peut transmettre un récit antérieur. Inversement, l’ancienneté d’un personnage ne prouve pas l’ancienneté de chaque ligne conservée. [1]'],
   ['Gilgamesh écoute un autre héros','Sur la tablette XI, Uta-napishti raconte le déluge à Gilgamesh. Il est donc personnage de la rencontre et narrateur du récit qu’il y insère. L’intérêt de cet enchâssement est de faire entendre une expérience exceptionnelle dans une quête où Gilgamesh se heurte à la mortalité. Éviter de traiter le document comme un relevé géologique. [1]'],
   ['Une voix qui plaide','Dans L’Exaltation d’Inana, la louange laisse place à une parole de prêtresse : elle se nomme, évoque le service rituel puis présente sa détresse et s’adresse aux divinités. Relever ce changement d’adresse permet d’analyser le passage de la célébration à la demande sans convertir le poème en journal intime. [2]'],
   ['Une attribution à argumenter','Le nom d’Enheduanna dans le texte est un indice d’attribution et un fait de mise en scène de la voix. Vanter une auteure nommée n’autorise pas à affirmer que le manuscrit est de sa main. Les variantes signalées dans l’édition d’Oxford rendent visible le travail de comparaison des témoins. [2]']
  ],
  docs:'Document A : le British Museum identifie K.3375 comme un témoin de la tablette XI et y situe le récit du survivant du déluge. Document B : dans l’édition d’Oxford, les v. 66–73 introduisent la prêtresse qui se nomme et parle à la première personne ; les v. 74–90 déplacent l’attention vers sa demande. [1, 2]',
  table:['Identifier l’autorité d’une parole',['Situation','Indice','Ce que cela ne prouve pas'],[['Déluge','Un survivant raconte à Gilgamesh','La datation de l’événement'],['Hymne','La voix dit son nom dans le poème','La présence d’un autographe']]],
  terms:[['Témoin','Objet ou copie qui transmet un état du texte.'],['Attribution','Proposition reliant une œuvre à un auteur ou une autrice.'],['Voix énonciative','Instance qui assume la parole dans le texte.']],
  task:'Rédige trois lignes pour chaque document : qui parle, à qui, et de quoi le support conservé est réellement la preuve.',
  correction:'Sépare les colonnes « texte » et « objet ». Le témoignage d’Uta-napishti est un récit à l’intérieur de l’épopée ; il ne rend pas le déluge historiquement établi. Dans l’hymne, la voix nommée se plaint devant une divinité. Ce nom éclaire la stratégie d’autorité et d’attribution, mais ne permet pas de reconnaître une main sur une tablette. Reprendre « Trois dates, trois questions » si tu confonds support et origine.',
  question:'La mention du nom Enheduanna prouve-t-elle qu’une tablette est de sa main ?',opts:['Oui, tout emploi de je est une signature matérielle.','Non, c’est un indice textuel distinct des preuves matérielles.','Non, le nom n’a aucune valeur pour l’étude de la voix.'],correct:1,
  why:'Le nom aide à identifier la voix que le poème construit ; reconnaître un autographe exigerait d’autres indices. L’erreur inverse serait de déclarer ce nom sans intérêt.',
  transfer:['La notice date la tablette du VIIᵉ siècle. Que peut-on reprendre sans extrapoler ?',['La date d’un témoin.','La date de tous les récits du cycle.','La date de la scène du déluge.'],0,'La notice concerne l’objet inventorié. L’histoire de la composition exige la comparaison d’autres témoins ; la date de la scène est une autre question.'],
  lab:[ 'Quelle annotation attribuer au « je » de la prêtresse ?', [['Indice d’une voix nommée','Oui : situe d’abord son changement de registre et sa demande, puis indique la limite documentaire.'],['Nom qui identifie nécessairement le copiste','Le texte ne donne pas cette information. Compare l’emplacement du nom et les variantes signalées.']]],
  seminar:'Compare, sur 250 à 350 mots, la façon dont les deux textes donnent du poids à une voix. Analyse un détail par document et nuance la question de l’attribution.',
  seminarKey:'Une lecture peut opposer autorité d’expérience (le survivant raconte à Gilgamesh) et autorité rituelle de la voix nommée dans l’hymne. Une autre peut comparer leur fragilité : l’expérience est inaccessible à l’auditeur et la prêtresse doit encore persuader. Appuyer chaque thèse sur un passage, puis distinguer voix construite et preuve de datation ou d’authentification.',
  research:'Choisis une variante indiquée aux vers 60–90 dans ETCSL. Explique ce qui varie dans la traduction et ce qui reste commun. Ne tranche pas entre les témoins sans examiner le dossier éditorial.'
 },
 {
  id:'mahabharata-ramayana',title:'Le Mahābhārata et le Rāmāyaṇa : deux épreuves épiques',refs:['rama','yaksha'],
  goal:'Comparer deux décisions héroïques sans assimiler leurs obligations ni leurs traditions textuelles.',
  overview:'Dans une épopée, refuser une récompense ou un avantage peut-il être un acte héroïque ?',
  sections:[
   ['Deux épopées, de nombreuses versions','Les titres désignent des traditions textuelles et performatives vastes, non deux manuscrits uniformes. Le dossier retient deux scènes dans des éditions identifiées. Les conclusions doivent rester à leur échelle. [1, 2]'],
   ['Rāma et la parole donnée','Dans l’Ayodhyākāṇḍa, Kaikeyī rappelle les promesses du roi : l’héritage doit revenir à Bharata et Rāma doit partir en forêt. Rāma accepte de partir. Pour analyser la scène, distinguer la personne qui a promis, celle qui en exige l’exécution et celle qui en assume le coût. [1]'],
   ['Yudhiṣṭhira au bord du lac','Dans la scène du lac du Mahābhārata, la réponse aux questions précède le choix du frère à ranimer. Yudhiṣṭhira désigne Nakula, fils de Mādrī : si lui-même survit, il reste alors un fils à chacune des deux mères. La scène donne une raison au choix plutôt que de le présenter comme pur instinct. [2]'],
   ['Comparer les critères, pas les cultures','Rāma supporte une obligation formulée par d’autres ; Yudhiṣṭhira justifie un choix disponible entre plusieurs frères. On peut comparer ce qu’ils ne privilégient pas : l’avantage immédiat du pouvoir ou de la force. Le terme dharma a des usages variables et ne se réduit ni à une règle universelle ni à un simple mot pour l’obéissance. [1, 2]']
  ],
  docs:'Document A : Kaikeyī expose la conséquence de promesses anciennes ; Rāma s’engage à partir. Document B : dans la traduction de Ganguli, le choix de Nakula est expliqué par l’équilibre entre les deux mères plutôt que par l’utilité militaire d’un frère. Ce sont deux paraphrases de scènes délimitées, pas des citations. [1, 2]',
  table:['Comparer les décisions',['Scène','Avantage écarté','Motif à vérifier'],[['Ayodhyā','Conserver la place d’héritier','Tenir la parole du roi'],['Lac','Privilégier la force d’un frère','Ne pas priver une mère de ses fils']]],
  terms:[['Épreuve','Situation narrative où un choix fait apparaître des valeurs.'],['Dharma','Notion dont les sens dépendent du contexte, dont devoir et conduite juste.'],['Version','État identifié d’une tradition, dans une édition, une traduction ou une performance.']],
  task:'Présente pour chacune des deux scènes l’avantage immédiat, la décision et la justification. Explique pourquoi les deux raisons ne sont pas interchangeables.',
  correction:'Construire d’abord deux chaînes distinctes. Côté Rāma : avantage du trône, départ, respect de la parole donnée par le père. Côté Yudhiṣṭhira : force ou aide d’un frère, choix de Nakula, égard pour Mādrī autant que pour Kuntī. La différence tient au type d’obligation : une promesse antérieure n’est pas une décision d’équité. Vérifier les paroles et éviter de transformer deux scènes en définition globale du dharma.',
  question:'Qu’est-ce qui justifie le choix de Nakula dans cette lecture ?',opts:['L’équilibre entre les deux mères.','La recherche du meilleur combattant.','La promesse du roi à Kaikeyī.'],correct:0,
  why:'Yudhiṣṭhira présente son choix par rapport à Kuntī et Mādrī. Le motif militaire détourne l’attention des paroles et la promesse appartient à l’autre récit.',
  transfer:['Quel rapprochement est défendable ?',['Ces scènes instaurent exactement la même règle.','Les personnages n’ont aucun choix à faire.','Les deux décisions écartent un avantage immédiat pour des raisons différentes.'],2,'C’est un axe commun vérifiable, à condition de nommer la promesse dans une scène et la justification d’équité dans l’autre.'],
  lab:['Si Yudhiṣṭhira avait choisi le combattant le plus fort, que changerait la scène ?', [['Elle valoriserait alors un autre critère','Oui, la décision pourrait devenir utilitaire. Cette variation inventée éclaire le critère choisi, sans réécrire la source.'],['Elle dirait encore exactement la même chose','Non : la justification d’équité entre les mères n’a plus la même fonction.']]],
  seminar:'Compare les deux scènes en 250 à 350 mots. Propose un critère d’héroïsme transposable, puis une objection fondée sur une différence de situation.',
  seminarKey:'On peut lire la retenue comme une force : Rāma ne revendique pas l’avantage du trône, Yudhiṣṭhira ne choisit pas par calcul militaire. Mais les structures divergent : respecter un engagement préexistant et arbitrer entre des proches ne sont pas un même geste. Une réponse peut préférer le critère de responsabilité, à condition d’expliquer qui supporte le coût dans chaque scène.',
  research:'Compare dans une édition accessible deux traductions d’un terme de devoir ou de conduite. Identifie les deux versions et montre un effet de traduction sans en déduire une définition unique.'
 },
 {
  id:'ovide-marie-france',title:'Ovide et Marie de France : métamorphoses et merveilleux',refs:['ovid','marie'],
  goal:'Expliquer deux fonctions de la transformation en analysant objets, indices et reconnaissance.',
  overview:'Que rend visible la transformation que les personnages ne pouvaient pas voir avant ?',
  sections:[
   ['Une transformation qui laisse une trace','Dans Pyrame et Thisbé, une lionne déchire un voile. Pyrame confond un indice avec une preuve de mort. Le changement de couleur des mûres inscrit ensuite la mémoire de l’histoire dans un élément du paysage. L’objet trompe à un moment ; la trace végétale donne un autre sens au dénouement. [1]'],
   ['L’homme sous l’apparence animale','Dans Bisclavret, la transformation ne se résume pas à un effet fantastique. L’apparence du loup et sa conduite devant le roi ne concordent pas avec ce qu’on attend d’une bête sauvage. La relation entre comportement et apparence devient une question que le récit fait traiter à ses personnages. [2]'],
   ['Ce que les objets permettent ou empêchent','Le voile entraîne une mauvaise déduction ; les vêtements cachés empêchent un retour à l’état humain. Les restituer ne fournit pas une morale toute faite : cela rend possible un autre état de la situation. Comparer les objets selon leur fonction, pas en affirmant qu’ils auraient le même pouvoir magique. [1, 2]'],
   ['Merveilleux et interprétation','Le merveilleux désigne ici ce que l’univers du récit admet sans explication ordinaire. Il n’annule pas la logique des indices. Ce couple oppose une trace durable dans le monde raconté et une identité humaine retrouvée. Ces fonctions ne résument ni Ovide ni les lais dans leur ensemble. [1, 2]']
  ],
  docs:'Document A : le voile abîmé précède la conclusion hâtive de Pyrame ; la couleur des fruits demeure après l’événement. Document B : le roi accueille le loup à partir de sa conduite ; la restitution de vêtements et un retrait à l’abri des regards préparent le retour du chevalier. [1, 2]',
  table:['Un objet, deux usages possibles',['Objet','Opération','Effet'],[['Voile','Déduire à partir d’un signe incomplet','Erreur tragique'],['Habits','Rétablir une condition du retour','Reconnaissance du chevalier']]],
  terms:[['Métamorphose','Changement de forme dans le monde raconté.'],['Récit étiologique','Récit donnant une origine à un trait observé ou nommé.'],['Reconnaissance','Passage narratif de l’ignorance à l’identification.']],
  task:'Repère une information que le public possède avant le personnage. Explique son effet chez Ovide et confronte-le au changement de regard du roi chez Marie.',
  correction:'Le public a vu la lionne et le voile et sait que leur rencontre ne prouve pas la mort de Thisbé. Il comprend l’erreur avant Pyrame. Chez Marie, le roi change de jugement à partir d’une conduite observée ; il ne dispose pas d’emblée du récit du secret et des habits. Ne pas déduire que les deux personnages ont la même ignorance. Revenir aux deux séquences d’indices.',
  question:'Pourquoi le voile ne constitue-t-il pas une preuve suffisante ?',opts:['Parce que le narrateur ne le décrit pas.','Parce qu’un signe de violence sur un objet ne prouve pas la mort de sa propriétaire.','Parce que le voile se transforme en fruit.'],correct:1,
  why:'Le public connaît une cause alternative du voile déchiré : le passage de la lionne. L’inférence de Pyrame excède donc l’information qu’il possède.',
  transfer:['Quel usage du merveilleux rapproche le mieux les deux récits ?',['Il supprime toute nécessité d’interpréter.','Il transforme les objets en symboles identiques.','Il rend sensible un écart entre les apparences et ce que les personnages savent.'],2,'La comparaison porte sur les effets du récit : indice mal lu chez Ovide et conduite du loup progressivement réévaluée chez Marie.'],
  lab:['Si Pyrame avait attendu de voir Thisbé, que perdrait le dénouement ?', [['Le rôle fatal de l’inférence à partir du voile','Oui. Cette variante hypothétique montre le lien entre le signe et la décision précipitée.'],['La présence du voile dans le récit','Pas nécessairement : il pourrait rester un indice, mais sa fonction dans la décision changerait.']]],
  seminar:'Interprète les transformations en 250 à 350 mots. Analyse un détail matériel par œuvre, puis discute si la transformation répare quelque chose ou ne fait qu’en garder la trace.',
  seminarKey:'Chez Ovide, la couleur persistante peut être lue comme une mémoire plutôt qu’une réparation. Chez Marie, le retour du chevalier rétablit une identité sociale, mais ne rend pas la trahison inexistante. Une autre lecture peut mettre l’accent sur le rôle du regard d’autrui, à condition de distinguer cause de la métamorphose, signe et conséquence.',
  research:'Comparer le volet du lai consacré à la conduite du loup et sa restitution en français moderne dans une édition autorisée. Justifier un choix de traduction portant sur le comportement ou le statut.'
 },
 {
  id:'nuits-recit-cadre',title:'Les Mille et Une Nuits : raconter pour vivre',refs:['nights','levels'],
  goal:'Cartographier deux niveaux d’un récit et expliquer comment une interruption agit sur le cadre.',
  overview:'Pourquoi le moment où Schéhérazade arrête de parler compte-t-il autant que l’histoire racontée ?',
  sections:[
   ['Qui parle à qui ?','Dans le cadre de la version de Galland, Dinarzade sollicite un récit, Schéhérazade le raconte et le sultan l’écoute. Le récit du marchand et du génie appartient au niveau enchâssé. Le marchand n’est pas le destinataire de Schéhérazade : leurs positions ne sont pas au même niveau. [1, 2]'],
   ['La coupure a des conséquences','Quand l’aube interrompt le récit commencé, les personnages du conte n’ont pas résolu leur conflit. Dans le cadre, l’auditeur attend la suite. Cette attente a un enjeu pour Schéhérazade : la possibilité de reprendre sa parole. Distinguer une menace dans le conte et une décision dans le cadre. [1]'],
   ['Un personnage peut devenir narrateur','Si un vieillard raconte son histoire à l’intérieur du conte du marchand, une nouvelle parole s’enchâsse dans un niveau déjà enchâssé. Pour le voir, écrire à chaque seuil le nom de celui qui parle et celui qui l’écoute. Le nombre de niveaux ne correspond pas au nombre de personnages. [1, 2]'],
   ['Éditer n’est pas simplement transmettre','Le recueil ne se résume pas à un texte identique dans toutes les versions. En comparant des éditions, il faut identifier celle qui conserve ou déplace une coupe. Ici, les observations portent sur le tome premier traduit par Galland, non sur toutes les versions arabes ou sur leur réception. [1]']
  ],
  docs:'Document A : à la demande de Dinarzade, Schéhérazade ouvre le conte du marchand ; son récit s’arrête à l’aube avant que le conflit soit résolu. Document B : chez John Pier, la distinction des niveaux aide à localiser la parole qui englobe un autre récit. [1, 2]',
  table:['De la chambre au conte',['Niveau','Parole','Attente'],[['Cadre','Dinarzade demande, Schéhérazade raconte','Le sultan veut connaître la suite'],['Conte','Le marchand fait face au génie','Le conflit reste ouvert']]],
  terms:[['Cadre','Récit qui met en scène la situation où un autre récit est raconté.'],['Enchâssement','Insertion d’un récit dans un autre récit.'],['Suspense','Attente construite autour d’une issue encore inconnue.']],
  task:'Réalise un schéma à deux niveaux, puis déplace mentalement la coupure après le dénouement. Décris ce qui changerait pour l’auditeur du cadre.',
  correction:'Inscris d’abord les interlocuteurs du cadre, puis les personnages du conte. Dans la coupe originale, le danger du marchand reste sans issue et le sultan attend la suite ; déplacer la coupure après le dénouement retire ce ressort précis, sans rendre impossible toute autre curiosité. Reprends « La coupure a des conséquences » si ton schéma place le sultan dans l’histoire du marchand.',
  question:'La décision d’écouter la suite appartient-elle au conte du marchand ?',opts:['Oui, elle est prise par le génie.','Oui, la coupure supprime la distinction entre niveaux.','Non, c’est une réaction du sultan dans le cadre.'],correct:2,
  why:'Le conflit du marchand fournit ce qui reste en suspens, mais la volonté d’en entendre la suite est celle d’un auditeur du cadre.',
  transfer:['Un vieillard raconte sa vie à des personnages du conte. Qu’est-ce qui aide à le situer ?',['Nommer qui raconte, qui écoute et quel récit contient cette scène.','Compter uniquement les personnages.','Traiter toute parole comme une narration au même niveau.'],0,'Un nouveau niveau dépend de l’acte de raconter un récit, pas du nombre de voix ou de personnages présents.'],
  lab:['Quelle coupure laisse ouverte la question principale du conte ?', [['Juste avant l’issue du conflit','Oui : l’effet s’explique par ce que l’auditeur ignore au moment où le récit s’interrompt.'],['Après que le conflit a déjà été résolu','Cette coupe peut ouvrir une autre attente, mais elle ne maintient pas la même incertitude sur le conflit.']]],
  seminar:'Compare, sur 250 à 350 mots, la coupure du récit du marchand et la prise de parole d’Ulysse chez les Phéaciens. Observe qui écoute et ce que chaque narrateur cherche à obtenir.',
  seminarKey:'Les deux cadres donnent un enjeu à la parole, mais différemment : Schéhérazade maintient une attente en s’arrêtant ; Ulysse reconstruit son passé devant des hôtes. Une autre comparaison peut porter sur le rôle du public, si elle n’identifie pas la curiosité du sultan à l’hospitalité des Phéaciens sans argument.',
  research:'Choisis deux éditions identifiées du premier tome. Compare le titre et la délimitation d’une nuit ou d’un seuil de récit. Décrire ce que les éditions montrent, sans généraliser à toutes les versions.'
 },
 {
  id:'soundiata-oralite',title:'Soundiata : épopée, performance et transmission',refs:['sosso','sunjata','niane'],
  goal:'Distinguer ce que prouvent une notice patrimoniale, un enregistrement et une version transcrite.',
  overview:'Que perd-on si l’on traite une épopée performée comme un texte qui n’aurait qu’une seule forme ?',
  sections:[
   ['Une tradition n’est pas une édition','Soundiata peut désigner une figure, un ensemble de récits transmis ou le titre d’une publication. La BnF relie différentes éditions au même titre textuel : ce classement est utile pour les identifier, mais ne transforme pas leur contenu en un texte unique. [2]'],
   ['Le rôle du Sosso-Bala','L’UNESCO documente une pratique située en Guinée et la garde d’un balafon par une communauté de dépositaires. La notice lie l’instrument à la transmission de récits et de chants, dont ceux associés à Soundiata. Elle renseigne sur des conditions d’usage ; ce n’est ni le relevé de toutes les performances mandingues ni l’enregistrement de chacune. [1]'],
   ['Comparer des traces sans combler les blancs','Une transcription peut rendre les mots comparables, mais ne restitue pas d’elle-même rythme, gestes et interaction. Un enregistrement permet d’écouter une performance précise, tout en dépendant d’un cadrage et d’une date. Une notice permet d’identifier un témoin ou une pratique, mais ne permet pas de citer un passage non consulté. [1, 2]'],
   ['Un cadre historique n’est pas une preuve de tout','Les récits sont associés à la mémoire de l’empire du Mali. Cela n’autorise pas à traiter toute scène épique comme l’équivalent d’une archive contemporaine de l’événement. Pour tester une affirmation historique, préciser la version et chercher une attestation indépendante de la scène. [1, 2]']
  ],
  docs:'Document A : dans sa notice, l’UNESCO présente le Sosso-Bala comme un instrument dont la garde et le jeu obéissent à des règles. Document B : la fiche de la BnF regroupe des références publiées autour du titre Soundiata. Ni A ni B ne donne à lui seul un passage complet d’une performance. [1, 2]',
  table:['Quel support pour quelle question ?',['Support','Question possible','Limite'],[['Notice patrimoniale','Qui garde ou joue l’instrument ?','Ne reproduit pas l’épopée entière'],['Notice de catalogue','Quelle édition cherche-t-on ?','Ne remplace pas le texte'],['Enregistrement autorisé','Comment se déroule cette performance ?','Ne représente pas toutes les versions']]],
  terms:[['Performance','Réalisation située d’une parole avec ses conditions d’écoute.'],['Transcription','Fixation par écrit d’une parole ou d’un texte oral.'],['Dépositaire','Personne ou communauté investie d’une responsabilité de garde et de transmission.']],
  task:'Associe les trois questions suivantes à un support adapté : qui est habilité à jouer, quelle édition consulter et quelle pause est audible. Signale la preuve qui manque pour la troisième.',
  correction:'La notice UNESCO informe sur les dépositaires ; la BnF aide à identifier une édition ; une pause n’est vérifiable qu’avec un enregistrement autorisé de la performance considérée, absent du dossier. Écrire « je ne peux pas établir ce point » plutôt que d’inventer une observation. Reprendre le tableau des supports.',
  question:'Que permet d’établir directement une notice de la BnF ?',opts:['Les pauses exactes d’une performance du XIIIᵉ siècle.','L’existence et l’identification de notices d’éditions associées.','Les mots prononcés dans toutes les performances.'],correct:1,
  why:'Le catalogue décrit des documents. Il n’a pas pour fonction de reconstituer la prosodie ou de rendre identiques les versions.',
  transfer:['Tu disposes d’un enregistrement public autorisé. Quelle affirmation reste proportionnée ?', ['Cette archive permet d’étudier toutes les formes de l’épopée.','Les pauses entendues prouvent les intentions de tout le public.','On peut décrire les pauses de cette performance et préciser le cadrage de l’enregistrement.'],2,'L’enregistrement donne une trace datée et sélectionnée. L’analyse peut préciser cette trace sans l’étendre à toute la tradition.'],
  lab:['Quelle source utiliser pour étudier un silence durant une prestation ?', [['Un enregistrement autorisé de cette prestation','Oui, c’est le support adapté ; noter tout montage ou coupe possible.'],['La notice d’une édition écrite','Non, elle identifie le livre mais ne rend pas le silence audible.']]],
  seminar:'Compare les deux notices en 250 à 350 mots. Propose un protocole pour analyser une version autorisée : accès, attribution aux personnes concernées, deux indices, une limite.',
  seminarKey:'Le protocole peut partir d’une question sur le rythme, identifier une performance datée, préciser consentement, langue ou traduction, puis relever deux pauses sans en faire la règle de toute la tradition. Une lecture écrite peut aussi être proposée si elle ne prétend pas entendre des pauses absentes du support.',
  research:'Repère une édition ou un enregistrement public autorisé. Identifie le narrateur ou la narratrice si la source le permet, sa date et ses conditions d’usage. Ne copie pas un extrait si l’autorisation n’est pas établie.'
 },
 {
  id:'popol-vuh-oceanie',title:'Popol Vuh et traditions narratives océaniennes',refs:['popol','maori','popolTexte'],
  goal:'Comparer le rôle narratif du commencement et les conditions de transmission sans effacer les différences.',
  overview:'Comment mettre deux récits de commencement en regard sans inventer une origine commune ?',
  sections:[
   ['Un témoin k’iche’ en contexte','Le Popol Vuh relève de traditions k’iche’. Le témoin conservé à la Newberry porte le texte transcrit en caractères latins et une traduction espagnole en regard. Cette matérialité rend visible une opération éditoriale ; elle ne permet pas de retrouver directement une première performance, ni d’effacer le contexte colonial. [1]'],
   ['Plusieurs traditions māori','La synthèse publique de Te Ara présente plusieurs traditions de création. Dans la séquence qu’on compare ici, la séparation de Ranginui et de Papatūānuku rend possible l’entrée de la lumière. Ce récit localisé ne représente pas seul toutes les traditions māori, encore moins l’ensemble de l’Océanie. [2]'],
   ['Un rapprochement de forme','On peut comparer la façon dont les récits font passer d’une situation initiale à un monde ordonné ou éclairé. Noter les agents, les opérations et les résultats plutôt que juxtaposer des thèmes vagues. La comparaison d’une fonction narrative ne suffit pas à démontrer une parenté historique. [1, 2]'],
   ['Consulter n’est pas disposer','Un fac-similé consultable ou un récit résumé sur un site public n’autorise pas toute réutilisation. Identifier qui transmet, dans quel contexte et avec quelles conditions. Ne pas généraliser un protocole culturel à une autre communauté ni transformer en « source manquante » ce qui n’est pas destiné à être public. [1, 2]']
  ],
  docs:'Document A : dans le témoin présenté par la Newberry, k’iche’ et espagnol se lisent en regard ; la création est au centre du guide de lecture. Document B : dans la notice Te Ara retenue, des enfants envisagent de séparer leurs parents primordiaux, ce qui donne place à la lumière dans cette séquence. [1, 2]',
  table:['Deux axes à ne pas confondre',['Axe','Repère A','Repère B'],[['Support proche du lecteur','Fac-similé d’un manuscrit bilingue','Synthèse publique à plusieurs versions'],['Question narrative','Organisation d’un commencement','Séparation qui laisse entrer la lumière']]],
  terms:[['Cosmogonie','Récit ou ensemble de récits sur la formation du monde.'],['Médiation','Opération de transmission : transcription, traduction, édition ou présentation.'],['Analogie','Ressemblance définie sur un axe, sans preuve nécessaire de filiation.']],
  task:'Fais deux colonnes distinguant la structure du récit et la transmission du document. Propose une ressemblance soutenable et une différence que ton tableau conserve.',
  correction:'Le rapprochement porte sur le passage narratif d’un état initial à un monde différencié. La différence porte à la fois sur les opérations racontées et sur la documentation : texte k’iche’ transcrit avec traduction espagnole d’un côté, présentation de versions māori de l’autre. Ne pas déduire une origine commune. Reprendre « Un rapprochement de forme » si la ressemblance dépasse les indices.',
  question:'Que démontre le fait que deux récits mettent en scène une transformation initiale ?',opts:['Une parenté directe entre les communautés.','Un rapprochement narratif possible, pas une filiation historique.','Un droit de republier les récits.'],correct:1,
  why:'Comparer un motif ne démontre ni circulations ni généalogie. Une hypothèse de transmission exigerait d’autres indices datés et contextualisés.',
  transfer:['Tu as trouvé un fac-similé public. Quel geste est rigoureux ?',['Le recopier sans vérifier les conditions.','L’étudier en indiquant son témoin, sa langue et sa médiation, puis vérifier les conditions avant toute diffusion.','Attribuer l’ensemble de la tradition au transcripteur.'],1,'Le fac-similé rend un objet consultable. La provenance et les conditions de réutilisation forment des questions distinctes.'],
  lab:['Qu’autorise la ressemblance d’un motif ?', [['Une comparaison limitée au motif observé','Oui, si tu précises la médiation et au moins un contrepoint.'],['Une origine commune et une réutilisation libre','Non : l’une exige des preuves historiques, l’autre des autorisations ou conditions propres.']]],
  seminar:'Compare les deux documents sur 250 à 350 mots. Appuie-toi sur une organisation narrative et sur une différence de transmission. Explique ce que tu choisis de ne pas reproduire.',
  seminarKey:'Un bon argument distingue le récit de commencement et les supports actuels. Il présente le témoin bilingue d’un côté et le dossier public situé de l’autre. Il restreint la comparaison à un mécanisme explicite et ne présume pas d’un protocole unique ni du libre usage. Un autre axe est recevable si ses indices permettent de le vérifier.',
  research:'Compare deux notices publiques sur une même version. Identifie la communauté concernée et les conditions d’usage indiquées. Si les conditions sont absentes ou ambiguës, cite les notices sans reproduire les contenus.'
 }
];

// Les applications des cycles II à VI renvoient à un passage précis.
// Ne pas ajouter cet index à practiceQuiz : sa signature conserve les réponses historiques.
const literaturePracticeReadingSections=Object.freeze({
  'gilgamesh-enheduanna':0,
  'mahabharata-ramayana':3,
  'ovide-marie-france':3,
  'nuits-recit-cadre':2,
  'soundiata-oralite':2,
  'popol-vuh-oceanie':3,
  'langage-poetique':1,
  'sappho-sor-juana':2,
  'li-bai-du-fu':2,
  'rumi-hafez-darwich':2,
  'basho-hwang-jini':0,
  'baudelaire-harjo-bacon':1,
  'antigone-conflit':3,
  'hamlet-monologue':2,
  'tartuffe-table':2,
  'zeami-no-atsumori':2,
  'kalidasa-pansori':3,
  'soyinka-dramaturgies':3,
  'cervantes-quichotte':0,
  'austen-sand':1,
  'cao-xueqin-pavillon':2,
  'mahfouz-el-saadawi':2,
  'dostoievski-woolf':1,
  'grace-wendt':3,
  'han-kang-memoire':0,
  'luxun-cho':2,
  'achebe-salih':2,
  'borges-marquez-morrison':2,
  'shelley-tolkien':3,
  'leguin-wright':2
});

function installLiteratureCycle(definitions,sources,cycle,prerequisite){
  for(const d of definitions){
    const sections=[...d.sections,
      ['Atelier de lecture',d.task],
      ['Synthèse et glossaire',d.terms.map(([term,meaning])=>term+' : '+meaning).join(' ')]];
    const remontée=d.sections[0][0];
    const quiz=[d.question,d.opts,d.correct,d.why];
    litterature.push({
      id:d.id,title:d.title,literatureCycle:cycle,revision:1,goal:d.goal,overview:d.overview,
      prerequisite,
      sections,plan:[[0,'Lire et situer les documents'],[2,'Comparer les procédés et leurs limites'],[4,'Atelier, synthèse et glossaire']],
      sources:d.refs.map(id=>[...sources[id],'Consultation par lien externe ; aucun texte, fac-similé ou enregistrement repris.']),
      dossier:d.docs,diagram:d.table,glossary:d.terms,activity:d.task,correction:d.correction,
      quiz,practiceQuiz:d.transfer,practiceQuizSection:literaturePracticeReadingSections[d.id],
      ...(d.id==='leguin-wright'?{practiceQuizDossier:true}:{}),labChoice:d.lab,seminar:d.seminar,research:d.research,
      review:'De mémoire, identifie les deux supports, puis explique l’effet d’un détail et la limite de ton interprétation. Compare ensuite avec le dossier et corrige ton exemple.',
      assessmentGuide:{quiz:0,exercise:[1,2,4],seminar:[0,2,3],rubric:[
        '6 points · Identifier les documents et analyser deux indices précis.',
        '6 points · Expliquer l’effet de leur organisation ou de leur médiation.',
        '5 points · Justifier le rapprochement et expliciter une différence ou une limite.',
        '3 points · Organiser l’argument, attribuer les supports et respecter les conditions d’usage.'
      ],answer:d.seminarKey},
      flashcards:[...d.terms.map(([word,meaning])=>['Qu’est-ce que : '+word+' ?',meaning]),
        [d.question,d.why],[d.transfer[0],d.transfer[3]],['Quel est l’enjeu ? '+d.overview,d.seminarKey]],
      revisionQuestions:[
        {kind:'recall',prompt:d.question,answer:d.why,notionIds:[d.terms[0][0]],difficulty:'recall',remediation:remontée},
        {kind:'recall',prompt:d.transfer[0],answer:d.transfer[3],notionIds:[d.terms[1][0]],difficulty:'application',remediation:d.sections[2][0]},
        {kind:'recall',prompt:d.task,answer:d.correction,notionIds:[d.terms[2][0]],difficulty:'analysis',remediation:'Atelier de lecture'}
      ]
    });
  }
}
installLiteratureCycle(literatureCycleTwo,literatureCycleTwoSources,2,
  'Aucun achat nécessaire. Facultatif : revoir l’oralité et le commentaire dans le cycle I. Le dossier inclus suffit pour travailler hors connexion.');
