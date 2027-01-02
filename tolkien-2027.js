// Parcours facultatif indépendant du cursus A1. Les œuvres protégées restent à consulter dans les éditions autorisées.
const tolkien2027={
 seasons:[
  {id:'arthur',period:'Janvier–février',title:'Arthur : la chute d’un royaume',reading:'La Chute d’Arthur',available:true},
  {id:'nord',period:'Avril–mai',title:'Les légendes du Nord',reading:'La Légende de Sigurd et Gudrún',available:false},
  {id:'anglosaxon',period:'Juillet–août',title:'Le monde anglo-saxon',reading:'Beowulf et Le Retour de Beorhtnoth ; La Bataille de Maldon en complément',available:false},
  {id:'faerie',period:'Octobre–novembre',title:'Faërie et la chevalerie',reading:'Sire Gauvain et le Chevalier Vert ; Sir Orfeo',available:false}
 ],
 pauses:[
  ['Mars','L’Histoire de Kullervo — lecture essentielle','Séminaire du Kalevala à Túrin : lire le récit et explorer les choix de réécriture.'],
  ['Juin','Les Enfants de Húrin','Comparer un choix tragique à celui d’un héros nordique après le séminaire du printemps.'],
  ['Septembre','Le Silmarillion','Commencer librement ; établir une chronologie personnelle des Âges plutôt que mémoriser tous les noms.'],
  ['Décembre','Bilan et La Formation de la Terre du Milieu','Bilan de lecture ; approfondissement Recherche facultatif : atelier de création d’univers.']
 ],
 sources:[
  {id:'s1',author:'Christopher Tolkien',title:'La Chute d’Arthur : présentation de l’éditeur',year:'2013',url:'https://www.tolkienestate.com/fr/ecriture/christopher-tolkien-la-chute-darthur/',checked:'2027-01-01',language:'français',access:'Article librement consultable en ligne',rights:'Protégé, lien uniquement',role:'Projet inachevé, sources anglaises et méthode éditoriale ; relation proposée avec le Silmarillion.'},
  {id:'s2',author:'Christian Bourgois éditeur',title:'La Chute d’Arthur — nouvelle édition',year:'2026',url:'https://bourgoisediteur.fr/catalogue/la-chute-d-arthur-2/',checked:'2027-01-01',language:'français',access:'Notice libre ; livre à emprunter ou acquérir',rights:'Protégé, aucune reproduction',role:'Identification de l’œuvre, édition française par Christine Laferrière et personnages.'},
  {id:'s3',author:'Lincoln Cathedral Library',title:'Showcase — Thornton Manuscript',year:'s. d.',url:'https://archive.lincolncathedral.com/showcase.aspx',checked:'2027-01-01',language:'anglais',access:'Notice institutionnelle libre en ligne',rights:'Notice et images : lien seul, droits non établis',role:'Manuscrit Thornton copié vers 1430–1450, témoin du Morte Arthure allitératif.'},
  {id:'s4',author:'The Tolkien Estate',title:'Chronologie (1950–2018)',year:'s. d.',url:'https://www.tolkienestate.com/fr/la-vie/chronologie-1950-2018/',checked:'2027-01-01',language:'français',access:'Article libre en ligne',rights:'Protégé, lien uniquement',role:'Dates de publication posthume : Arthur (2013), Sigurd (2009), Beowulf (2014).'},
  {id:'s5',author:'Christine Laferrière, entretien avec Tolkiendil',title:'Entretien à propos de La Chute d’Arthur',year:'2013',url:'https://www.tolkiendil.com/tolkien/portraits/interviews/christine_laferriere_2013',checked:'2027-01-01',language:'français',access:'Entretien librement consultable',rights:'Protégé, lien uniquement',role:'Témoignage direct de la traductrice sur les accents, la césure et la transposition française.'},
  {id:'s6',author:'The Tolkien Estate',title:'Textes médiévaux et références',year:'s. d.',url:'https://www.tolkienestate.com/fr/savoir/textes-medievaux-et-references/',checked:'2027-01-01',language:'français (ressources parfois en anglais)',access:'Bibliographie libre',rights:'Liens uniquement ; droits propres à chaque texte',role:'Repères complémentaires de littérature médiévale.'},
  {id:'s7',author:'Kelly et Zachary Hyde, The Middle Page',title:'A Year of Medieval Tolkien — programme public',year:'2026',url:'https://themiddlepage.substack.com/p/a-year-of-medieval-tolkien-a-2027',checked:'2027-01-01',language:'anglais',access:'Annonce publique ; club approfondi payant, non nécessaire',rights:'Protégé, lien uniquement',role:'Inspiration du calendrier saisonnier, pas source du contenu pédagogique ni affiliation.'},
  {id:'s8',author:'Christian Bourgois éditeur',title:'La Légende de Sigurd et Gudrún',year:'2010 (traduction française)',url:'https://bourgoisediteur.fr/catalogue/legende-sigurd-gudrun/',checked:'2027-01-01',language:'français',access:'Notice libre, livre à emprunter ou acquérir',rights:'Protégé, lien uniquement',role:'Lecture de printemps.'},
  {id:'s9',author:'Christian Bourgois éditeur',title:'Beowulf',year:'2026 (nouvelle édition)',url:'https://bourgoisediteur.fr/catalogue/beowulf/',checked:'2027-01-01',language:'français',access:'Notice libre, livre à emprunter ou acquérir',rights:'Protégé, lien uniquement',role:'Lecture d’été.'},
  {id:'s10',author:'Christian Bourgois éditeur',title:'Faërie et autres textes',year:'2003',url:'https://bourgoisediteur.fr/catalogue/faerie-et-autres-textes/',checked:'2027-01-01',language:'français',access:'Notice libre, livre à emprunter ou acquérir',rights:'Protégé, lien uniquement',role:'Le Retour de Beorhtnoth et les lectures libres de mars.'},
  {id:'s11',author:'Olivier Simonin (trad.)',title:'Sire Gauvain et le Chevalier Vert',year:'2024',url:'https://www.livredepoche.com/livre/sire-gauvain-et-le-chevalier-vert-9782253104377/',checked:'2027-01-01',language:'français et moyen anglais',access:'Notice libre, livre à emprunter ou acquérir',rights:'Traduction moderne protégée, lien uniquement',role:'Alternative française à la traduction anglaise de Tolkien, non équivalente à celle-ci.'},
  {"id":"s12","author":"J.R.R. Tolkien ; édition Verlyn Flieger","title":"L’Histoire de Kullervo — édition française","year":"2026","url":"https://bourgoisediteur.fr/catalogue/lhistoire-de-kullervo-inedit/","checked":"2027-01-02","language":"français","access":"Notice libre ; livre à emprunter ou acquérir","rights":"Protégé, lien uniquement","role":"Lecture essentielle. Trad. Aurélien Blanchard, 17 septembre 2026, 280 p., ISBN 9782267058482 ; prix éditeur 27 €. L’édition contient également les notes et essais sur le Kalevala."},
  {"id":"s13","author":"Société de littérature finlandaise (SKS)","title":"Kalevala et SKS","year":"s. d.","url":"https://www.finlit.fi/en/about-us/kalevala-european-heritage-label/","checked":"2027-01-02","language":"anglais","access":"Présentation institutionnelle libre en ligne","rights":"Lien uniquement","role":"Contexte de la collecte d’Elias Lönnrot et des éditions de 1835 et 1849 ; accès à des ressources scientifiques."},
  {"id":"s14","author":"J.R.R. Tolkien ; Histoire de la Terre du Milieu IV","title":"La Formation de la Terre du Milieu","year":"2007 (édition française)","url":"https://bourgoisediteur.fr/catalogue/la-formation-de-la-terre-du-milieu/","checked":"2027-01-02","language":"français","access":"Notice libre ; livre à emprunter ou acquérir","rights":"Textes et cartes protégés, lien uniquement","role":"Approfondissement Recherche. Trad. Daniel Lauzon, 416 p., ISBN 9782267019216 ; prix éditeur 27 €. Esquisse, Quenta, Ambarkanta, cartes et annales."},
  {"id":"s15","author":"Bibliothèque nationale de France","title":"L’Histoire de Kullervo — dépôt légal","year":"2026","url":"https://nouveautes-editeurs.bnf.fr/accueil?id_declaration=10000001396795&titre_livre=L%27histoire_de_Kullervo","checked":"2027-01-02","language":"français","access":"Notice libre","rights":"Lien uniquement","role":"Confirmation indépendante des données bibliographiques de l’édition française."}
 ],
 kullervo:{
  "question": "Comment passe-t-on d’une tradition orale collectée et recomposée à un héros tragique dans un univers original ?",
  "weeks": [
    [
      "1–7 mars",
      "Découvrir la collecte du Kalevala et le travail éditorial de Lönnrot ; distinguer tradition orale, compilation et réécriture."
    ],
    [
      "8–14 mars",
      "Lire le récit de Kullervo dans l’édition française. Tenir un carnet des tensions entre contrainte, choix et conséquences."
    ],
    [
      "15–21 mars",
      "Consulter les notes et essais de Tolkien selon tes disponibilités ; identifier ce que l’auteur transforme et ce que l’éditeur explique."
    ],
    [
      "22–31 mars",
      "Comparer la figure de Kullervo au futur Túrin sans anticiper les détails du récit de juin ; quiz et séminaire."
    ]
  ],
  "sections": [
    {
      "title": "Le Kalevala : une tradition transmise et recomposée",
      "text": "Le Kalevala est une épopée constituée à partir de poèmes de tradition orale recueillis notamment par Elias Lönnrot. La Société de littérature finlandaise publie deux éditions marquantes en 1835 et 1849. Il faut distinguer les poèmes transmis, les choix du collecteur et le texte composé. Ce travail montre comment une tradition plurielle devient une œuvre dotée d’une organisation narrative. Il ne faut donc pas traiter chaque élément du Kalevala comme un témoignage historique direct.",
      "refs": [
        "s13"
      ]
    },
    {
      "title": "Kullervo : contrainte, responsabilité et tragédie",
      "text": "Dans la réécriture de Tolkien, Kullervo grandit sous la domination de son ennemi et cherche à se venger. Le tragique ne se réduit pas à une succession de malheurs : il naît aussi des limites imposées au personnage et des conséquences de ses décisions. Distingue dans ton carnet trois éléments : ce que le héros subit, ce qu’il choisit et ce qu’il n’avait pas prévu. Le récit est une création littéraire, non une traduction complète du Kalevala.",
      "refs": [
        "s12",
        "s13"
      ]
    },
    {
      "title": "Du mythe au légendaire : préparer la lecture de Túrin",
      "text": "L’éditeur identifie Kullervo comme un antécédent de Túrin Turambar. Cette filiation ne signifie pas que les deux récits sont identiques. Une comparaison solide examine les motifs, les transformations du contexte et le rôle du destin, puis revient aux textes. Les notes et essais de Tolkien réunis dans l’édition éclairent l’intérêt de l’auteur pour le Kalevala ; ils ne sont pas la voix narrative du récit. En juin, la lecture des Enfants de Húrin permettra de vérifier et nuancer les rapprochements.",
      "refs": [
        "s12"
      ]
    }
  ],
  "quiz": [
    {
      "q": "Quelles étapes faut-il distinguer dans l’histoire du Kalevala ?",
      "options": [
        "Tradition orale, collecte et recomposition",
        "Traduction unique et définitive",
        "Récit historique contemporain des événements"
      ],
      "answer": 0,
      "why": "La collecte et les choix éditoriaux transforment des matériaux oraux ; l’épopée publiée n’est ni un enregistrement brut ni une chronique."
    },
    {
      "q": "La version de Tolkien de Kullervo est-elle une traduction intégrale du Kalevala ?",
      "options": [
        "Oui",
        "Non, une réécriture littéraire",
        "Oui, du texte de 1835 seulement"
      ],
      "answer": 1,
      "why": "Tolkien reprend un matériau mythique pour une création personnelle ; cela se distingue du projet de traduction de l’ensemble de l’épopée."
    },
    {
      "q": "Comment analyser une décision tragique ?",
      "options": [
        "En relevant uniquement son résultat",
        "En supposant que le destin explique tout",
        "En distinguant contrainte, décision et conséquence"
      ],
      "answer": 2,
      "why": "Cette démarche permet d’évaluer la part de responsabilité et la tension narrative sans réduire le personnage à son destin."
    },
    {
      "q": "Le lien entre Kullervo et Túrin signifie-t-il que les deux récits sont identiques ?",
      "options": [
        "Non, il faut comparer transformations et contextes",
        "Oui, par définition",
        "Oui, sauf les noms"
      ],
      "answer": 0,
      "why": "Une filiation littéraire n’est pas une identité ; il faut documenter les transformations plutôt que déduire une équivalence."
    },
    {
      "q": "À quoi servent les notes et essais réunis avec le récit ?",
      "options": [
        "À compléter automatiquement son intrigue",
        "À éclairer son élaboration et son contexte",
        "À prouver que le récit rapporte des faits historiques"
      ],
      "answer": 1,
      "why": "Le dossier éditorial contextualise la création et aide à distinguer le récit de ses commentaires."
    }
  ],
  "rubric": [
    {
      "label": "Distinction tradition orale, compilation et réécriture",
      "points": 5
    },
    {
      "label": "Analyse du tragique et des choix",
      "points": 6
    },
    {
      "label": "Comparaison prudente avec le légendaire",
      "points": 5
    },
    {
      "label": "Argumentation, clarté et références",
      "points": 4
    }
  ],
  "seminar": "Rédige 250 à 400 mots : en quoi la réécriture de Kullervo montre-t-elle qu’un auteur peut transformer un récit traditionnel en une mythologie personnelle ? Appuie-toi sur les notices et, si tu possèdes le livre, sur un passage précisément identifié. Distingue source, transformation, choix et destin. Ne révèle pas l’intrigue de Túrin avant la lecture de juin.",
  "correction": "Une réponse structurée présente d’abord la tradition orale et le rôle de Lönnrot ; elle explique ensuite comment une réécriture sélectionne et transforme des motifs. Elle analyse une contrainte et une décision du héros, puis indique le lien documenté avec Túrin sans confondre les récits. Le rapprochement précis doit rester une hypothèse tant qu’il n’a pas été vérifié dans les textes."
},
 formation:{
  "title": "Atelier Recherche — La Formation de la Terre du Milieu",
  "question": "Comment donner profondeur historique et cohérence à un univers fictif ?",
  "steps": [
    [
      "Cosmologie",
      "Consulter l’Ambarkanta dans son exemplaire. Inventer une cosmologie propre à un univers de JDR et définir ses règles, sans copier les cartes ou peuples de Tolkien."
    ],
    [
      "Géographie",
      "Dessiner une carte originale ; relier montagnes, fleuves, frontières, itinéraires et ressources aux contraintes des habitants."
    ],
    [
      "Annales",
      "Construire une chronologie d’au moins cinq événements et indiquer pour chacun une conséquence sur le présent du monde."
    ],
    [
      "Variantes",
      "Rédiger deux versions contradictoires d’un événement légendaire et expliquer le point de vue de leurs narrateurs."
    ]
  ],
  "deliverable": "Dossier de monde original : carte, règles cosmologiques, chronologie et deux traditions concurrentes. Vérifier la cohérence interne ; identifier une question laissée ouverte à l’exploration des joueurs.",
  "check": "Les lieux influencent-ils les événements ? Les événements laissent-ils des traces ? Les deux traditions ont-elles une raison de diverger ? Les règles sont-elles cohérentes sans emprunt reconnaissable à un univers existant ?"
},
 arthur:{
  question:'Comment Tolkien transforme-t-il une légende de chevalerie en récit de la fragilité du pouvoir, et que change le fait que son poème soit demeuré inachevé ?',
  objectives:['Distinguer le personnage légendaire, ses traditions médiévales et la réécriture du XXe siècle.','Reconnaître le principe du vers allitératif et expliquer un effet produit par le son et la césure.','Analyser un conflit entre loyauté, désir personnel et pouvoir à partir d’indices.','Distinguer le poème rédigé, les brouillons et les hypothèses éditoriales, puis proposer une interprétation argumentée.'],
  weeks:[
   ['S1 · 4–10 janvier','Découvrir le projet et les repères historiques ; lire la présentation officielle de Christopher Tolkien.'],
   ['S2 · 11–17 janvier','Commencer le poème dans l’édition française ; situer Arthur, Mordret, Gauvain, Lancelot et Guenièvre.'],
   ['S3 · 18–24 janvier','Lire la suite du poème à ton rythme ; noter un dilemme de fidélité et son contexte.'],
   ['S4 · 25–31 janvier','Atelier du vers allitératif : comparer le rythme d’un vers inventé et de sa reformulation en prose.'],
   ['S5 · 1–7 février','Achever le poème si possible, sans chercher une fin qui n’a pas été écrite.'],
   ['S6 · 8–14 février','Lire le commentaire sur la tradition arthurienne ; observer le manuscrit Thornton par sa notice.'],
   ['S7 · 15–21 février','Approfondir le rapport avec le Silmarillion et identifier ce qui demeure une hypothèse.'],
   ['S8 · 22–28 février','Rappel actif, quiz et séminaire ; rédiger une synthèse dans le carnet.']
  ],
  sections:[
   {id:'tradition',title:'1. D’un souvenir historique à une tradition littéraire',refs:['s1','s3'],paragraphs:[
    'Il ne faut pas commencer par demander si Arthur a réellement existé comme un roi de roman. Le retrait du pouvoir romain de Bretagne au début du Ve siècle ouvre une période de transformations politiques et de conflits dont les traces sont fragmentaires. L’arrière-plan historique n’établit ni l’identité d’un Arthur historique ni la véracité des aventures de la Table ronde. La tradition transforme ces souvenirs en récits qui changent au fil des siècles.',
    'Un récit de chevalerie n’est donc pas un document historique transparent. Au Moyen Âge, plusieurs auteurs et traditions littéraires déplacent l’intérêt : prouesses, guerre, loyauté, aventure, amour, faute et fin du royaume. On appelle matière de Bretagne cet ensemble de récits associés à Arthur et à son monde, et non une œuvre unique. Christopher Tolkien rapproche particulièrement le poème de son père du Morte Arthure allitératif et de la compilation de Thomas Malory. Le premier nous est notamment connu par le manuscrit Thornton, conservé à Lincoln.',
    'Méthode : sépare trois dates quand tu rencontres une légende. La période évoquée, celle à laquelle un texte a été composé ou transmis et celle de sa réécriture. Par exemple, un copiste du XVe siècle peut conserver une histoire inspirée d’un passé bien antérieur ; Tolkien, écrivain du XXe siècle, peut à son tour transformer cette histoire. La date d’un manuscrit n’est pas celle des événements racontés.'
   ]},
   {id:'poeme',title:'2. Tolkien, philologue et poète',refs:['s1','s2','s4'],paragraphs:[
    'Tolkien n’écrit pas une traduction de Malory ni un nouveau roman de la Terre du Milieu. Il propose sa propre version poétique de la crise arthurienne. En universitaire spécialiste des langues et littératures médiévales, il étudie les formes qui avaient porté ces récits, puis les remet au travail dans une composition nouvelle. C’est une différence essentielle entre traduire, adapter et créer.',
    'Le poème est entrepris dans les années 1930, bien avant sa publication posthume en 2013 sous la direction de Christopher Tolkien. Son auteur espérait encore l’achever en 1955, comme l’atteste une lettre évoquée dans la présentation officielle. L’absence de fin n’autorise pas à considérer que nous connaissons son dénouement : les textes médiévaux auxquels il emprunte ne sont pas un mode d’emploi permettant de reconstituer ce qu’il aurait écrit.',
    'En lisant, repère le statut de chaque passage de l’édition : le poème rédigé par J.R.R. Tolkien, les notes et états de travail éventuellement cités, puis les explications de Christopher Tolkien. Ce dernier permet de comprendre les choix de son père mais ne se substitue pas à lui. La distinction vaut pour d’autres publications posthumes : une édition critique rend visibles des traces et des décisions, plutôt qu’elle ne transforme une ébauche en œuvre achevée.'
   ]},
   {id:'vers',title:'3. Entendre le vers allitératif',refs:['s1','s5'],paragraphs:[
    'Dans la tradition du vers allitératif, le retour de sons initiaux sur des accents importants organise l’écoute. Une césure partage généralement le vers en deux hémistiches. Le mètre n’est pas une simple suite de rimes finales et ne dépend pas mécaniquement d’un nombre fixe de syllabes. La répétition du son rappelle un mot à l’autre, tandis que les accents et la coupure structurent le mouvement. La traductrice Christine Laferrière décrit les quatre accents du vers utilisé par Tolkien et son principe d’allitération.',
    'Exemple original créé pour ce cours, et non un vers de Tolkien : « Les braves bâtissent | bien loin des brumes. » La barre indique la césure. Le son initial /b/ rapproche braves, bâtissent, bien et brumes. Ce schéma pédagogique illustre la perception d’une répétition sonore ; il ne prétend pas reproduire rigoureusement toutes les règles métriques du vieil anglais. Si on reformule en prose « Les courageux construisent à distance du brouillard », le sens reste voisin, mais les rapprochements sonores et la cadence se modifient.',
    'La traduction française n’est pas une version inférieure ; elle rencontre un problème différent, celui de restituer un effet de rythme et de force dans une langue dont les accents et les ressources lexicales diffèrent. On peut lire d’abord le français, puis écouter quelques mots dans l’anglais de son exemplaire, sans chercher à traduire chaque vers. Ce travail permet de distinguer le sens littéral d’un effet esthétique.'
   ]},
   {id:'tragedie',title:'4. Loyauté, pouvoir et tragédie',refs:['s1','s2'],paragraphs:[
    'L’intrigue se structure autour de liens personnels qui sont aussi politiques. Arthur porte la responsabilité d’un royaume ; la fidélité de Gauvain manifeste un idéal chevaleresque ; Mordret incarne la rupture du lien de confiance dont dépend le pouvoir. Le rapport de Lancelot et Guenièvre met en jeu la tension entre affection, devoir et cohésion collective. Les rôles ne sont pas des verdicts moraux définitifs : une lecture doit se demander ce que le texte fait voir, plutôt que plaquer un jugement avant de l’observer.',
    'Pour analyser un conflit tragique, on distingue le but du personnage, les obligations qui le limitent, son choix et ses conséquences pour autrui. Une trahison politique peut déstabiliser tout un réseau de dépendances ; un désir intime peut s’opposer à ce que d’autres attendent d’une figure publique. La question n’est pas seulement « qui a tort ? », mais « comment les obligations incompatibles produisent-elles une crise ? ».',
    'Sur une situation inventée, un chevalier doit défendre un passage pour protéger la population, mais son amie lui demande de quitter son poste pour l’accompagner. Les deux valeurs sont intelligibles, toutefois la décision entraîne des coûts différents. Pour en faire une analyse et non un résumé, formule une thèse, situe un indice dans la situation, puis explique le mécanisme reliant choix et conséquence. Transpose ensuite cette méthode à une scène de ton édition de La Chute d’Arthur.'
   ]},
   {id:'editeur',title:'5. Le récit non écrit et les limites de l’interprétation',refs:['s1','s4'],paragraphs:[
    'Christopher Tolkien examine les traces de la suite envisagée et les proximités entre le monde arthurien et le légendaire, notamment les motifs de l’éloignement vers l’Ouest, de la mer et d’un lieu situé au-delà du monde quotidien. Une ressemblance de motif peut éclairer le laboratoire d’un écrivain, mais n’établit pas à elle seule une filiation certaine : il faut une trace écrite et la confronter à la chronologie des projets.',
    'La Terre du Milieu n’est pas un simple décalque de Camelot. On peut mettre en relation le départ d’un personnage, l’effacement d’un ordre ou la mémoire des jours anciens avec les légendes de Tolkien, à condition d’identifier la nature du rapprochement. Par exemple, départ et perte sont des motifs que plusieurs traditions partagent ; la comparaison devient intéressante lorsqu’elle décrit comment chaque récit les transforme.',
    'Bilan : identifier la tradition et la forme poétique, suivre les relations entre personnages, interpréter les choix, et qualifier le degré de certitude. Il est parfaitement légitime de lire l’œuvre de Tolkien en français, puis de consulter des ressources originales en anglais seulement lorsque cela aide à répondre à une question précise.'
   ]}
  ],
  glossary:[['Matière de Bretagne','Ensemble de traditions narratives médiévales liées notamment à Arthur et à ses chevaliers.'],['Philologie','Étude des textes et des langues par leur histoire, leurs témoins et leur transmission.'],['Allitération','Répétition de sons consonantiques, ici souvent en position initiale sur des mots accentués.'],['Césure','Pause structurante qui sépare deux parties d’un vers.'],['Hémistiche','Partie d’un vers délimitée par la césure.'],['Réécriture','Transformation d’un matériau littéraire antérieur dans une œuvre nouvelle.'],['Édition posthume','Publication après la mort de l’auteur, parfois accompagnée de choix et de commentaires éditoriaux.'],['Motif','Élément narratif ou imaginaire récurrent, dont la répétition ne prouve pas automatiquement un emprunt.']],
  quiz:[
   {section:'tradition',question:'Un manuscrit copié vers 1430–1450 transmet une légende qui évoque une époque post-romaine. Quelle conclusion est justifiée ?',options:['Le manuscrit prouve qu’Arthur a vécu au XVe siècle.','Le manuscrit atteste une transmission au XVe siècle, pas les événements racontés.','Le récit est un témoignage oculaire de la fin de Rome.'],answer:1,explanation:'Le support est datable ; son contenu peut reprendre un récit bien plus ancien. On ne peut pas inférer l’historicité des événements de la date de copie.'},
   {section:'poeme',question:'Quelle proposition distingue correctement La Chute d’Arthur des récits médiévaux ?',options:['C’est une composition moderne inachevée inspirée de traditions médiévales.','C’est le texte authentique du XVe siècle copié par Thornton.','C’est une traduction intégrale de Malory.'],answer:0,explanation:'Tolkien reprend un matériau préexistant et compose un poème original au XXe siècle, publié à titre posthume en 2013.'},
   {section:'vers',question:'Dans le vers inventé « Les braves bâtissent | bien loin des brumes », que représentent la barre et le retour du son /b/ ?',options:['Une rime finale et une strophe.','Un hiatus et une répétition de voyelles.','Une césure et une allitération.'],answer:2,explanation:'La barre signale la séparation rythmique ; le retour de la consonne initiale /b/ rapproche plusieurs mots accentués.'},
   {section:'tragedie',question:'Un chevalier abandonne la garde du passage pour honorer une promesse intime. Quelle observation constitue une analyse du conflit ?',options:['Il part simplement parce qu’il marche.','Deux devoirs s’opposent ; son choix peut exposer la population à un risque.','Il est forcément bon puisque sa promesse est ancienne.'],answer:1,explanation:'L’analyse relie les obligations, le choix et ses conséquences. Elle dépasse le résumé et ne présuppose pas de jugement moral.'},
   {section:'editeur',question:'Une note de travail et un récit achevé contiennent tous deux l’image d’un voyage vers l’Ouest. Que peux-tu affirmer ?',options:['Ils se ressemblent ; une filiation précise reste à étayer.','La note prouve à elle seule que la fin du poème a été écrite.','La ressemblance oblige à identifier les deux mondes.'],answer:0,explanation:'Un motif commun justifie la comparaison. L’hypothèse d’une influence directe demande des indices supplémentaires, datés et contextualisés.'}
  ],
  exercise:{prompt:'Dans l’exemple inventé de la section 3, remplace « braves » et « bâtissent » par deux mots de sens proche. Dis ce qui se conserve et ce qui se perd en termes de rythme, puis invente un autre groupe de mots allitératifs.',correction:'Par exemple « les courageux construisent » conserve presque le sens, sans le même réseau de /b/. « La lande lointaine | luit sous la lune » est un nouvel exemple de répétition initiale /l/. L’exercice ne vise pas à imiter exactement le mètre médiéval mais à observer le lien entre son, découpage et effet de perception.'},
  seminar:{prompt:'À partir du dossier ci-dessus et de la situation inventée de la section 4, rédige 250 à 400 mots : en quoi la tension entre loyauté personnelle et ordre collectif rend-elle un récit de chevalerie tragique ? Distingue la tradition médiévale et la réécriture, explique un effet formel (avec le vers inventé) et formule une limite à ton interprétation. Tu peux illustrer par une scène de ton exemplaire en indiquant édition et page, mais ce n’est pas obligatoire.',correction:'Plan indicatif : (1) expliquer qu’il existe des traditions successives et qu’un poème moderne les réélabore ; ne pas confondre récit et preuve historique. (2) Définir les obligations du chevalier fictif : son choix satisfait éventuellement une promesse intime mais crée un risque pour les personnes qu’il protégeait. Le tragique naît de cette incompatibilité, non d’une simple mauvaise intention. Relier cette analyse aux tensions du dossier Arthur. (3) Repérer le son /b/ et la césure ; expliquer que le rythme peut rendre une scène plus solennelle ou plus mémorable sans prouver une interprétation unique. (4) Reconnaître que le poème est inachevé et que les commentaires éclairent des possibilités, non une fin certaine. Une autre thèse est recevable si elle est argumentée et documentée.'},
  rubric:[{points:4,label:'Repères historiques et distinction des sources'},{points:6,label:'Analyse du conflit, choix et conséquences'},{points:4,label:'Explication de l’effet formel avec exemple'},{points:4,label:'Thèse argumentée, objection ou limite'},{points:2,label:'Clarté et références'}]
 }
};

function tolkien2027CourseCard(){
 return '<section class="card" aria-labelledby="tolkien-2027-card"><h3 id="tolkien-2027-card">Parcours complémentaire · 2027</h3><p>Quatre saisons de littérature et de mythologie, à ton rythme. Hors programme obligatoire de première année.</p><button type="button" class="title-action" data-campus-click="showTolkien2027">Une année avec Tolkien</button></section>';
}
function showTolkien2027(){
 rememberCampusRoute('tolkien-2027');
 const book='tolkien-arthur',a=tolkien2027.arthur,source=tolkien2027.sources;
 const esc=e;
 const links=ids=>ids.map(id=>'<a href="#tolkien-source-'+esc(id)+'">['+esc(id.toUpperCase())+']</a>').join(' ');
 const state=literaryState(),entry=literaryEntry(state,book);
 v.innerHTML='<button type="button" data-tolkien-return>Retour à Littérature</button><h2>Une année avec Tolkien · 2027</h2>'+
 '<p>Parcours facultatif en français, hors des 36 cours de littérature A1. Étude originale dans Academia, librement inspirée du calendrier public de The Middle Page ; aucune affiliation, aucun abonnement nécessaire. '+links(['s7'])+'</p>'+
 '<section class="card"><h3>Le programme au fil des saisons</h3>'+tolkien2027.seasons.map(s=>'<article data-tolkien-season="'+esc(s.id)+'"><h4>'+esc(s.period)+' · '+esc(s.title)+'</h4><p>'+esc(s.reading)+' · '+(s.available?'Disponible':'À préparer')+'</p></article>').join('')+
 '<p><a href="#tolkien-kullervo">Séminaire de mars · Kullervo</a> · <a href="#tolkien-formation">Atelier Recherche · Formation</a></p><details><summary>Lectures et approfondissements hors saisons</summary>'+tolkien2027.pauses.map(([m,t,q])=>'<p><strong>'+esc(m)+' · '+esc(t)+'</strong><br>'+esc(q)+'</p>').join('')+'</details><p>En automne, la traduction française de Gauvain par Olivier Simonin est une alternative, non la traduction anglaise de Tolkien. Pour Maldon et Sir Orfeo, les traductions et ressources disponibles seront vérifiées à leur saison.</p></section>'+
 '<article class="card"><h3>Hiver · La Chute d’Arthur</h3><p><strong>Problématique :</strong> '+esc(a.question)+'</p><p>Prérequis : aucun, connaître Le Hobbit ou Le Seigneur des Anneaux peut aider mais n’est pas nécessaire. Durée : 30–45 min par séance de base ; huit semaines de lecture souple. Le niveau universitaire ajoute l’exercice et le séminaire ; le niveau recherche compare les éditions et les sources. Les activités obligatoires du dossier sont autonomes ; la lecture intégrale de l’œuvre, protégée, est facultative et conseillée en bibliothèque ou dans ton exemplaire.</p>'+
 '<p><a href="'+esc(source.find(s=>s.id==='s2').url)+'" target="_blank" rel="noopener noreferrer">Notice de l’édition française (connexion nécessaire)</a></p>'+
 '<label for="tolkien-reading-status">Lecture de La Chute d’Arthur</label><select id="tolkien-reading-status">'+[['todo','À lire'],['reading','En cours'],['read','Terminé']].map(([value,label])=>'<option value="'+value+'"'+(entry.status===value?' selected':'')+'>'+label+'</option>').join('')+'</select><p role="status" id="tolkien-save-status"></p><button type="button" data-tolkien-notebook>Ouvrir mon carnet Arthur</button>'+
 '<h4>Objectifs</h4><ul>'+a.objectives.map(o=>'<li>'+esc(o)+'</li>').join('')+'</ul>'+
 '<details><summary>Calendrier indicatif en huit semaines</summary><ol>'+a.weeks.map(([d,q])=>'<li><strong>'+esc(d)+'</strong> — '+esc(q)+'</li>').join('')+'</ol></details>'+
 '<nav aria-label="Plan du séminaire"><h4>Plan cliquable</h4><ol>'+a.sections.map(s=>'<li><a href="#tolkien-'+s.id+'">'+esc(s.title)+'</a></li>').join('')+'</ol><p><a href="#tolkien-evaluation">Évaluations et séminaire</a> · <a href="#tolkien-bibliographie">Bibliographie</a></p></nav></article>'+
 '<section class="card"><h3>Avant la théorie</h3><p>Une chronique raconte les exploits d’un roi ancien ; le plus ancien exemplaire que tu as en main a été copié des siècles plus tard. Que sais-tu avec certitude, et que faut-il encore vérifier ? Écris une hypothèse avant la lecture.</p><details><summary>Exemple de réponse à comparer après ta tentative</summary><p>La date de copie atteste la transmission du texte. Il faut d’autres témoignages et des preuves indépendantes pour établir les événements historiques.</p></details></section>'+
 '<figure class="card"><figcaption><strong>Repères chronologiques</strong> · schéma pédagogique conceptuel, pas à l’échelle.</figcaption><ol><li>Début du Ve siècle : fin de la domination romaine en Bretagne ; arrière-plan historique, pas preuve d’un roi Arthur.</li><li>Moyen Âge : traditions arthuriennes multiples ; manuscrit Thornton copié vers 1430–1450.</li><li>Années 1930 : composition par Tolkien.</li><li>1955 : espoir d’achever le poème.</li><li>2013 : édition posthume de Christopher Tolkien.</li></ol><p>'+links(['s1','s3','s4'])+'</p></figure>'+
 a.sections.map(s=>'<section class="card" id="tolkien-'+s.id+'"><h3>'+esc(s.title)+'</h3>'+s.paragraphs.map(p=>'<p>'+esc(p)+'</p>').join('')+'<p>Sources : '+links(s.refs)+'</p></section>').join('')+
 '<section class="card"><h3>Observation documentaire</h3><p>Consulte si tu le souhaites la notice du manuscrit Thornton à Lincoln. La notice institutionnelle date la compilation de 1430 à 1450 et identifie le Morte Arthure allitératif. Sans ouvrir la page, ces informations permettent déjà de répondre : s’agit-il d’un témoignage direct sur les événements du Ve siècle, ou sur la transmission du texte ?</p><details><summary>Corrigé</summary><p>Sur la transmission ; le manuscrit est bien plus tardif que l’époque évoquée. Il renseigne sur les lectures médiévales, pas directement sur l’existence d’Arthur.</p></details><a href="'+esc(source.find(s=>s.id==='s3').url)+'" target="_blank" rel="noopener noreferrer">Notice officielle de Lincoln (anglais, connexion requise)</a></section>'+
 '<section class="card"><h3>Glossaire</h3><dl>'+a.glossary.map(([t,d])=>'<dt><strong>'+esc(t)+'</strong></dt><dd>'+esc(d)+'</dd>').join('')+'</dl></section>'+
 '<section class="card" id="tolkien-evaluation"><h3>Assimiler et réutiliser</h3><p><strong>Rappel actif :</strong> sans relire, définis la césure et explique la différence entre un manuscrit daté et un événement historique. À J+7, reformule le même raisonnement sur un autre récit ou une autre légende.</p><h4>Atelier corrigé</h4><p>'+esc(a.exercise.prompt)+'</p><details><summary>Corrigé après tentative</summary><p>'+esc(a.exercise.correction)+'</p></details><h4>Quiz de compréhension</h4>'+
 a.quiz.map((q,i)=>'<fieldset data-tolkien-quiz="'+i+'"><legend>'+esc(q.question)+'</legend>'+q.options.map((o,j)=>'<label class="quiz-option"><input type="radio" name="tolkien-q-'+i+'" value="'+j+'"> '+esc(o)+'</label>').join('')+'<button type="button" data-tolkien-check="'+i+'">Vérifier</button><p role="status" aria-live="polite"></p></fieldset>').join('')+
 '<h4>Séminaire · 20 points</h4><p>'+esc(a.seminar.prompt)+'</p><p>Rédige dans « Analyse et questions » de ton carnet Arthur.</p><button type="button" data-tolkien-notebook>Rédiger dans mon carnet</button><ul>'+a.rubric.map(r=>'<li>'+esc(r.label)+' : '+r.points+' points</li>').join('')+'</ul><details><summary>Corrigé indicatif à consulter après rédaction</summary><p>'+esc(a.seminar.correction)+'</p></details><p>Autoévaluation facultative ; aucune note ne modifie les résultats A1.</p></section>'+
 '<section class="card" id="tolkien-kullervo"><h3>Mars · L’Histoire de Kullervo — lecture essentielle</h3><p><strong>Problématique :</strong> '+esc(tolkien2027.kullervo.question)+'</p><p>Quatre semaines ; lecture en français, à ton rythme. Sources : '+links(['s12','s13','s15'])+'</p><button type="button" data-tolkien-reading-notebook="tolkien-kullervo">Ouvrir mon carnet Kullervo</button><details><summary>Calendrier de mars</summary><ol>'+tolkien2027.kullervo.weeks.map(([d,q])=>'<li><strong>'+esc(d)+'</strong> — '+esc(q)+'</li>').join('')+'</ol></details>'+tolkien2027.kullervo.sections.map(section=>'<h4>'+esc(section.title)+'</h4><p>'+esc(section.text)+'</p><p>Sources : '+links(section.refs)+'</p>').join('')+'<h4>Quiz de compréhension</h4>'+tolkien2027.kullervo.quiz.map((q,i)=>'<fieldset data-kullervo-quiz="'+i+'"><legend>'+esc(q.q)+'</legend>'+q.options.map((o,j)=>'<label class="quiz-option"><input type="radio" name="kullervo-q-'+i+'" value="'+j+'"> '+esc(o)+'</label>').join('')+'<button type="button" data-kullervo-check="'+i+'">Vérifier</button><p role="status" aria-live="polite"></p></fieldset>').join('')+'<h4>Séminaire · 20 points</h4><p>'+esc(tolkien2027.kullervo.seminar)+'</p><ul>'+tolkien2027.kullervo.rubric.map(r=>'<li>'+esc(r.label)+' : '+r.points+' points</li>').join('')+'</ul><button type="button" data-tolkien-reading-notebook="tolkien-kullervo">Rédiger dans mon carnet Kullervo</button><details><summary>Corrigé indicatif</summary><p>'+esc(tolkien2027.kullervo.correction)+'</p></details></section>'+
 '<section class="card" id="tolkien-formation"><h3>Décembre · '+esc(tolkien2027.formation.title)+'</h3><p>Approfondissement facultatif, notamment pour la création d’univers de jeu de rôle. '+links(['s14'])+'</p><p>'+esc(tolkien2027.formation.question)+'</p><ol>'+tolkien2027.formation.steps.map(([t,d])=>'<li><strong>'+esc(t)+'</strong> — '+esc(d)+'</li>').join('')+'</ol><p><strong>Production :</strong> '+esc(tolkien2027.formation.deliverable)+'</p><p><strong>Autoévaluation :</strong> '+esc(tolkien2027.formation.check)+'</p><button type="button" data-tolkien-reading-notebook="tolkien-formation">Ouvrir mon carnet Formation</button></section>'+
 '<section class="card" id="tolkien-bibliographie"><h3>Bibliographie vérifiée et accès</h3><p>Des liens externes documentent les points essentiels. Les textes modernes et traductions protégés ne sont pas reproduits. Pour les ouvrages, privilégie l’emprunt ou une édition autorisée.</p><ol>'+source.map(s=>'<li id="tolkien-source-'+esc(s.id)+'"><strong>'+esc(s.id.toUpperCase())+' · '+esc(s.author)+'</strong> — <a href="'+esc(s.url)+'" target="_blank" rel="noopener noreferrer">'+esc(s.title)+'</a> ('+esc(s.year)+'). '+esc(s.role)+'<br><small>'+esc(s.language)+' · '+esc(s.access)+' · '+esc(s.rights)+' · consulté le '+esc(s.checked)+'</small></li>').join('')+'</ol><p>Contrôle éditorial : notices et présentation officielles consultées ; les citations textuelles et numéros de page ne sont pas inventés. Le contenu est nouveau et ne constitue pas un enseignement universitaire accrédité. Les trois autres séminaires saisonniers restent à rédiger.</p></section>';
 for(const link of v.querySelectorAll('a[href^="#tolkien-"]'))link.addEventListener('click',event=>{
   const target=document.getElementById(link.getAttribute('href').slice(1));
   if(target){event.preventDefault();target.scrollIntoView({block:'start'});}
 });
 v.querySelector('[data-tolkien-return]').onclick=()=>showCourse(allStudyCourses().find(course=>course.key==='litterature'));
 const select=v.querySelector('#tolkien-reading-status'),msg=v.querySelector('#tolkien-save-status');
 select.onchange=()=>{
   const fresh=literaryState(),previous=literaryEntry(fresh,book);
   const next={...fresh,entries:{...fresh.entries,[book]:{...previous,status:select.value}}};
   if(persistLiterary(next))msg.textContent='État de lecture enregistré.';
   else{select.value=previous.status;msg.textContent='Enregistrement impossible, état précédent conservé.';}
 };
 for(const b of v.querySelectorAll('[data-tolkien-notebook]'))b.onclick=()=>openSubjectNotebook('Littérature',book);
 for(const b of v.querySelectorAll('[data-tolkien-reading-notebook]'))b.onclick=()=>openSubjectNotebook('Littérature',b.dataset.tolkienReadingNotebook);
 for(const b of v.querySelectorAll('[data-kullervo-check]'))b.onclick=()=>{
   const q=tolkien2027.kullervo.quiz[Number(b.dataset.kullervoCheck)],f=b.closest('fieldset'),choice=f.querySelector('input:checked'),feedback=f.querySelector('[role=status]');
   if(!choice){feedback.textContent='Choisis une réponse avant de vérifier.';return;}
   feedback.textContent=(Number(choice.value)===q.answer?'Bonne réponse. ':'À revoir. ')+q.why;
 };
 for(const b of v.querySelectorAll('[data-tolkien-check]'))b.onclick=()=>{
   const index=Number(b.dataset.tolkienCheck),q=a.quiz[index],f=b.closest('fieldset'),choice=f.querySelector('input:checked'),feedback=f.querySelector('[role=status]');
   if(!choice){feedback.textContent='Choisis une réponse avant de vérifier.';return;}
   feedback.textContent=(Number(choice.value)===q.answer?'Bonne réponse. ':'À revoir. ')+q.explanation;
 };
}
