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
   ['S1 · 4–10 janvier','Repérer les cinq chants et distinguer le poème des commentaires. Ouvrir la fiche des personnages.'],
   ['S2 · 11–17 janvier','Chant I · Dessiner le départ du roi et les incursions qu’il cherche à prévenir.'],
   ['S3 · 18–24 janvier','Chant II · Observer comment Mordret présente ses offres à Guenièvre.'],
   ['S4 · 25–31 janvier','Chant III · Distinguer le portrait de Lancelot du jugement porté sur lui.'],
   ['S5 · 1–7 février','Chant IV · Suivre le regard de Mordret devant les voiles.'],
   ['S6 · 8–14 février','Chant V · Relier les sensations du retour au départ du roi.'],
   ['S7 · 15–21 février','Lire les commentaires et distinguer les vers conservés des projets de continuation.'],
   ['S8 · 22–28 février','Rapprocher deux chants dans le carnet, puis faire le quiz et le séminaire.']
  ],
  sections:[
   {id:'tradition',title:'1. D’un souvenir historique à une tradition littéraire',refs:['s1','s3'],paragraphs:[
    'Il ne faut pas commencer par demander si Arthur a réellement existé comme un roi de roman. Le retrait du pouvoir romain de Bretagne au début du Ve siècle ouvre une période de transformations politiques et de conflits dont les traces sont fragmentaires. L’arrière-plan historique n’établit ni l’identité d’un Arthur historique ni la véracité des aventures de la Table ronde. La tradition transforme ces souvenirs en récits qui changent au fil des siècles.',
    'Un récit de chevalerie n’est donc pas un document historique transparent. Au Moyen Âge, plusieurs auteurs et traditions littéraires déplacent l’intérêt : prouesses, guerre, loyauté, aventure, amour, faute et fin du royaume. On appelle matière de Bretagne cet ensemble de récits associés à Arthur et à son monde, et non une œuvre unique. Christopher Tolkien rapproche particulièrement le poème de son père du Morte Arthure allitératif et de la compilation de Thomas Malory. Le premier nous est notamment connu par le manuscrit Thornton, conservé à Lincoln.',
    'Méthode : sépare trois dates quand tu rencontres une légende. La période évoquée, celle à laquelle un texte a été composé ou transmis et celle de sa réécriture. Par exemple, un copiste du XVe siècle peut conserver une histoire inspirée d’un passé bien antérieur ; Tolkien, écrivain du XXe siècle, peut à son tour transformer cette histoire. La date d’un manuscrit n’est pas celle des événements racontés.'
   ]},
   {id:'poeme',title:'2. Tolkien, philologue et poète',refs:['s1','s2','s4'],paragraphs:[
    'Tolkien n’écrit pas une traduction de Malory ni un nouveau roman de la Terre du Milieu. Il propose sa propre version poétique de la crise arthurienne. En universitaire spécialiste des langues et littératures médiévales, il étudie les formes qui avaient porté ces récits, puis les remet au travail dans une composition nouvelle. C’est une différence essentielle entre traduire, adapter et créer.',
    'Le poème est attesté dès décembre 1934 (le début exact de la rédaction reste incertain), bien avant sa publication posthume en 2013 sous la direction de Christopher Tolkien. Son auteur espérait encore l’achever en 1955, comme l’atteste une lettre évoquée dans la présentation officielle. L’absence de fin n’autorise pas à considérer que nous connaissons son dénouement : les textes médiévaux auxquels il emprunte ne sont pas un mode d’emploi permettant de reconstituer ce qu’il aurait écrit.',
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
   {section:'vers',question:'Dans l’épigraphe de la préface officielle, les sons sifflants rapprochent plusieurs mots accentués ; le vers comporte une coupure interne. Quels sont les deux procédés ?',options:['Une rime finale et une strophe.','Un hiatus et une répétition de voyelles.','Une césure et une allitération.'],answer:2,explanation:'La coupure est une césure et la répétition consonantique sur les accents est une allitération. Compare l’épigraphe [S16] au schéma inventé de la section 3.'},
   {section:'tragedie',question:'Dans le résumé universitaire de Morte Arthure, l’annonce de l’usurpation arrive après le rêve de Fortune. Quelle proposition analyse le conflit politique ?',options:['Le rêve est une preuve historique de l’usurpation.','Le contraste entre conquête et crise intérieure révèle la fragilité du pouvoir.','La version de Tolkien reprend nécessairement la scène à l’identique.'],answer:1,explanation:'L’annonce change le sens du succès extérieur : la confiance intérieure importe à la souveraineté. Le résumé de Rochester [S17] documente le texte médiéval, non une identité avec Tolkien.'},
   {section:'editeur',question:'Une note de travail et un récit achevé contiennent tous deux l’image d’un voyage vers l’Ouest. Que peux-tu affirmer ?',options:['Ils se ressemblent ; une filiation précise reste à étayer.','La note prouve à elle seule que la fin du poème a été écrite.','La ressemblance oblige à identifier les deux mondes.'],answer:0,explanation:'Un motif commun justifie la comparaison. L’hypothèse d’une influence directe demande des indices supplémentaires, datés et contextualisés.'}
  ],
  exercise:{prompt:'Dans l’exemple inventé de la section 3, remplace « braves » et « bâtissent » par deux mots de sens proche. Dis ce qui se conserve et ce qui se perd en termes de rythme, puis invente un autre groupe de mots allitératifs.',correction:'Par exemple « les courageux construisent » conserve presque le sens, sans le même réseau de /b/. « La lande lointaine | luit sous la lune » est un nouvel exemple de répétition initiale /l/. L’exercice ne vise pas à imiter exactement le mètre médiéval mais à observer le lien entre son, découpage et effet de perception.'},
  seminar:{prompt:'À partir du dossier ci-dessus et de la situation inventée de la section 4, rédige 250 à 400 mots : en quoi la tension entre loyauté personnelle et ordre collectif rend-elle un récit de chevalerie tragique ? Distingue la tradition médiévale et la réécriture, explique un effet formel (avec le vers inventé) et formule une limite à ton interprétation. Tu peux illustrer par une scène de ton exemplaire en indiquant édition et page, mais ce n’est pas obligatoire.',correction:'Plan indicatif : (1) expliquer qu’il existe des traditions successives et qu’un poème moderne les réélabore ; ne pas confondre récit et preuve historique. (2) Définir les obligations du chevalier fictif : son choix satisfait éventuellement une promesse intime mais crée un risque pour les personnes qu’il protégeait. Le tragique naît de cette incompatibilité, non d’une simple mauvaise intention. Relier cette analyse aux tensions du dossier Arthur. (3) Repérer le son /b/ et la césure ; expliquer que le rythme peut rendre une scène plus solennelle ou plus mémorable sans prouver une interprétation unique. (4) Reconnaître que le poème est inachevé et que les commentaires éclairent des possibilités, non une fin certaine. Une autre thèse est recevable si elle est argumentée et documentée.'},
  rubric:[{points:4,label:'Repères historiques et distinction des sources'},{points:6,label:'Analyse du conflit, choix et conséquences'},{points:4,label:'Explication de l’effet formel avec exemple'},{points:4,label:'Thèse argumentée, objection ou limite'},{points:2,label:'Clarté et références'}]
 }
};

// Sous-cursus de littérature, données éditoriales et ressources documentaires. Les futurs cycles sont des programmes, pas des leçons.
const tolkienCurriculum={
  "years": [
    {
      "year": 2027,
      "title": "Aux sources du légendaire",
      "cycles": [
        [
          "I",
          "Les traditions arthuriennes et finlandaises",
          "La Chute d’Arthur ; L’Histoire de Kullervo",
          "Arthur et Kullervo : dossiers rédigés, audit d’excellence en cours."
        ],
        [
          "II",
          "Les mythologies nordiques",
          "La Légende de Sigurd et Gudrún ; Les Enfants de Húrin",
          "Séminaire à rédiger ; lecture de juin."
        ],
        [
          "III",
          "Le monde anglo-saxon",
          "Beowulf ; Le Retour de Beorhtnoth ; Le Silmarillion",
          "Séminaire à rédiger ; lecture de septembre."
        ],
        [
          "IV",
          "Faërie, chevalerie et merveilleux",
          "Sir Gawain and the Green Knight ; Sir Orfeo ; The Lay of Aotrou and Itroun ; Faërie et autres textes",
          "Séminaire à rédiger ; bilan et atelier Recherche Formation en décembre."
        ]
      ]
    },
    {
      "year": 2028,
      "title": "Explorer la Terre du Milieu",
      "cycles": [
        [
          "I",
          "Premier Âge : les grandes légendes",
          "Le Silmarillion ; Beren et Lúthien ; La Chute de Gondolin",
          "À développer"
        ],
        [
          "II",
          "Deuxième Âge : mythes et royaumes",
          "Contes et légendes inachevés ; Akallabêth (Le Silmarillion) ; La Route perdue (complément)",
          "À développer"
        ],
        [
          "III",
          "Troisième Âge : peuples, histoire, géographie",
          "Le Hobbit ; Le Seigneur des Anneaux et ses appendices ; Atlas de la Terre du Milieu",
          "À développer"
        ],
        [
          "IV",
          "Cultures, langues et préparation de campagne",
          "Contes et légendes inachevés ; Lettres ; L’Anneau Unique (ouvrages personnels, facultatif)",
          "À développer"
        ]
      ]
    },
    {
      "year": 2029,
      "title": "Dans l’atelier de Tolkien",
      "cycles": [
        [
          "I",
          "Naissance du légendaire",
          "Le Livre des contes perdus I et II",
          "À développer"
        ],
        [
          "II",
          "Poésie, versions et réécriture",
          "Les Lais du Beleriand ; Beren et Lúthien",
          "À développer"
        ],
        [
          "III",
          "Cosmologie et chronologies",
          "La Formation de la Terre du Milieu ; La Route perdue",
          "À développer"
        ],
        [
          "IV",
          "Philologie, philosophie et création",
          "Les Monstres et les critiques ; Lettres ; Du conte de fées (dans Faërie) ; History of Middle-earth VI–XII (anglais, bibliographie Recherche à vérifier)",
          "À développer"
        ]
      ]
    }
  ],
  "catalog": [
    {
      "id": "tolkien-arthur",
      "year": 2027,
      "level": "Essentiel",
      "role": "Janvier–février : littérature arthurienne et vers allitératif."
    },
    {
      "id": "tolkien-kullervo",
      "year": 2027,
      "level": "Essentiel",
      "role": "Mars : Kalevala et réécriture."
    },
    {
      "id": "tolkien-sigurd",
      "year": 2027,
      "level": "Essentiel",
      "role": "Avril–mai : légendes du Nord."
    },
    {
      "id": "tolkien-beowulf",
      "year": 2027,
      "level": "Essentiel",
      "role": "Juillet–août : poésie anglo-saxonne."
    },
    {
      "id": "tolkien-faerie",
      "year": 2027,
      "level": "Universitaire",
      "role": "Le Retour de Beorhtnoth, Du conte de fées, Mythopoeia, Tom Bombadil et autres textes ; éviter les achats en doublon."
    },
    {
      "id": "tolkien-gauvain",
      "year": 2027,
      "level": "Essentiel",
      "role": "Octobre–novembre : traduction française de Simonin ou texte/traduction de Tolkien en anglais ; les éditions diffèrent."
    },
    {
      "id": "tolkien-formation",
      "year": 2029,
      "level": "Recherche",
      "role": "Tome IV de HoMe ; atelier introductif facultatif dès décembre 2027."
    },
    {
      "id": "tolkien-hurin",
      "year": 2027,
      "level": "Essentiel",
      "role": "Tragédie, responsabilité et comparaison avec Kullervo."
    },
    {
      "id": "tolkien-silmarillion",
      "year": 2027,
      "level": "Essentiel",
      "role": "Mythologie du légendaire ; lecture progressive en septembre."
    },
    {
      "id": "tolkien-aotrou",
      "year": 2027,
      "level": "Universitaire",
      "role": "Lecture en anglais : lai et traditions bretonnes."
    },
    {
      "id": "tolkien-monstres",
      "year": 2027,
      "level": "Universitaire",
      "role": "Tolkien philologue ; Beowulf et théorie de la fantasy. Du conte de fées existe aussi dans Faërie."
    },
    {
      "id": "tolkien-lettres",
      "year": 2027,
      "level": "Recherche",
      "role": "Consultation transversale ; les références de lettres seront précisées dans les cours."
    },
    {
      "id": "tolkien-hobbit",
      "year": 2028,
      "level": "Essentiel",
      "role": "Relecture sélective : voyage, narration, hospitalité et découverte."
    },
    {
      "id": "tolkien-seigneur",
      "year": 2028,
      "level": "Essentiel",
      "role": "Chronologies, peuples, royaumes et langues ; intégrer les appendices de l’édition choisie."
    },
    {
      "id": "tolkien-inacheves",
      "year": 2028,
      "level": "Essentiel",
      "role": "Documentation des trois Âges et variantes ; ne pas confondre états de texte."
    },
    {
      "id": "tolkien-beren",
      "year": 2028,
      "level": "Essentiel",
      "role": "Quête héroïque et versions du récit."
    },
    {
      "id": "tolkien-gondolin",
      "year": 2028,
      "level": "Essentiel",
      "role": "La cité, son histoire et les versions successives du récit."
    },
    {
      "id": "tolkien-atlas",
      "year": 2028,
      "level": "Universitaire",
      "role": "Ouvrage secondaire de cartographie, utile au JDR ; vérifier les cartes par rapport aux textes."
    },
    {
      "id": "tolkien-contes1",
      "year": 2029,
      "level": "Recherche",
      "role": "Premiers textes du légendaire."
    },
    {
      "id": "tolkien-contes2",
      "year": 2029,
      "level": "Recherche",
      "role": "Suite des premiers récits et commentaires."
    },
    {
      "id": "tolkien-lais",
      "year": 2029,
      "level": "Recherche",
      "role": "Genèse poétique des légendes de Túrin et Lúthien."
    },
    {
      "id": "tolkien-route",
      "year": 2029,
      "level": "Recherche",
      "role": "Númenor, chronologies et étymologies ; tome V de HoMe."
    }
  ],
  "resources": [
    {
      "year": 2027,
      "cycle": "I",
      "type": "Conférence (série)",
      "author": "Université d’Oxford",
      "title": "J.R.R. Tolkien: Medievalist and Mythmaker",
      "url": "https://www.podcasts.ox.ac.uk/j-r-r-tolkien-medievalist-and-mythmaker",
      "language": "anglais",
      "date": "s. d.",
      "duration": "plusieurs épisodes",
      "access": "notice et podcasts publics ; sous-titres/durée à vérifier par épisode",
      "license": "lien uniquement",
      "level": "Universitaire",
      "task": "Identifier une influence médiévale et distinguer source ancienne et réécriture.",
      "response": "Le texte médiéval fournit un matériau ; le texte moderne le transforme selon ses propres choix."
    },
    {
      "year": 2027,
      "cycle": "I",
      "type": "Article éditorial (source primaire de réception)",
      "author": "Christopher Tolkien",
      "title": "The Fall of Arthur",
      "url": "https://www.tolkienestate.com/writing/christopher-tolkien-the-fall-of-arthur/",
      "language": "anglais",
      "date": "2013 (préface adaptée)",
      "access": "texte public",
      "license": "lien uniquement",
      "level": "Universitaire",
      "task": "Repérer les indices sur la forme poétique et l’inachèvement.",
      "response": "L’éditeur documente l’intérêt pour le vers allitératif ; les projets de suite ne sont pas un poème achevé."
    },
    {
      "year": 2027,
      "cycle": "I / II",
      "type": "Article de recherche",
      "author": "Deidre Dawson",
      "title": "Tolkien’s Orphaned Heroes: Kullervo, Húrin and the Limits of Fostering",
      "url": "https://scholar.valpo.edu/journaloftolkienresearch/vol19/iss1/11/",
      "language": "anglais",
      "date": "2024, JTR 19(1), art. 11",
      "access": "résumé et PDF annoncés ; résumé consulté, lecture intégrale à prévoir ; après juin (révélations d’intrigue)",
      "license": "lien uniquement",
      "level": "Recherche",
      "task": "Formuler la question de comparaison des deux figures et séparer hypothèse psychologique et preuve textuelle.",
      "response": "Le résumé compare des contextes d’accueil différents ; la portée de son interprétation doit être examinée dans le texte intégral."
    },
    {
      "year": 2027,
      "cycle": "II",
      "type": "Conférence",
      "author": "Eleanor Parker · Bodleian Libraries",
      "title": "Old Norse",
      "url": "https://edmed-prod.podcasts.it.ox.ac.uk/old-norse?video=1",
      "language": "anglais",
      "date": "2018",
      "duration": "durée non indiquée sur la notice consultée",
      "access": "vidéo et transcription annoncées",
      "license": "lien uniquement",
      "level": "Universitaire",
      "task": "Relever un genre médiéval et expliquer ce qu’un réécrivain peut en faire.",
      "response": "Saga et poésie ne sont pas équivalentes ; leur forme influe sur la narration."
    },
    {
      "year": 2027,
      "cycle": "III",
      "type": "Conférence",
      "author": "Mark Atherton · Bodleian Libraries",
      "title": "Old English",
      "url": "https://www.podcasts.ox.ac.uk/old-english",
      "language": "anglais",
      "date": "2018",
      "duration": "43 min 09 s",
      "access": "vidéo et transcription disponibles selon la notice",
      "license": "lien uniquement",
      "level": "Universitaire",
      "task": "Identifier le rapport entre le vieil anglais et le Rohan.",
      "response": "L’inspiration linguistique est un choix de représentation littéraire, non une identité historique."
    },
    {
      "year": 2027,
      "cycle": "III",
      "type": "Article de recherche",
      "author": "Ali Mirzabayati",
      "title": "Beowulf and Théoden: Differing Teaching Methods of Hrothgar and Gandalf",
      "url": "https://scholar.valpo.edu/journaloftolkienresearch/vol22/iss1/7/",
      "language": "anglais",
      "date": "2025, JTR 22(1), art. 7",
      "access": "résumé consulté ; texte intégral à lire",
      "license": "lien uniquement",
      "level": "Recherche",
      "task": "Comparer la question posée par l’auteur aux motifs héroïques étudiés.",
      "response": "Le rapprochement doit porter sur des situations narratives précisément situées et non sur une identité des héros."
    },
    {
      "year": 2027,
      "cycle": "IV",
      "type": "Article de spécialiste",
      "author": "Verlyn Flieger",
      "title": "On Fairy Stories",
      "url": "https://www.tolkienestate.com/scholarship/verlyn-flieger-on-fairy-stories/",
      "language": "anglais",
      "date": "s. d.",
      "access": "article public",
      "license": "lien uniquement",
      "level": "Universitaire",
      "task": "Définir la subcréation et distinguer monde imaginaire et argument critique.",
      "response": "La cohérence du monde secondaire permet au lecteur d’y croire pendant la lecture."
    },
    {
      "year": 2027,
      "cycle": "IV",
      "type": "Article de recherche",
      "author": "Jane Beal",
      "title": "Tolkien, Eucatastrophe, and the Re-Creation of Medieval Legend",
      "url": "https://scholar.valpo.edu/journaloftolkienresearch/vol4/iss1/8/",
      "language": "anglais",
      "date": "2017, JTR 4(1), art. 8",
      "access": "résumé consulté ; texte intégral à lire",
      "license": "lien uniquement",
      "level": "Recherche",
      "task": "Identifier les trois cas comparés dans le résumé ; examiner ensuite la notion d’eucatastrophe.",
      "response": "Le rapprochement porte sur le changement de dénouement et sa portée ; ce n’est pas toute fin heureuse."
    },
    {
      "year": 2029,
      "cycle": "IV",
      "type": "Conférence",
      "author": "Tom Shippey · Oxford",
      "title": "Tolkien’s turning point: Tolkien and the history of tongues",
      "url": "https://writersinspire.podcasts.ox.ac.uk/content/tolkiens-turning-point-tolkien-history-tongues",
      "language": "anglais",
      "date": "mise en ligne 2021 ; enregistrement 2018 indiqué",
      "duration": "durée non indiquée",
      "access": "vidéo téléchargeable ; sous-titres non vérifiés",
      "license": "CC BY-NC-SA 2.0 UK selon notice ; lien uniquement",
      "level": "Recherche",
      "task": "Expliquer pourquoi une histoire des langues implique une histoire des peuples.",
      "response": "Les parentés et divergences linguistiques posent des questions de migrations, contacts et évolution historique."
    }
  ],
  "portals": [
    [
      "Journal of Tolkien Research",
      "Revue scientifique en libre accès, évaluée par les pairs ; vérifier le statut de chaque contribution.",
      "https://scholar.valpo.edu/journaloftolkienresearch/"
    ],
    [
      "Mythlore",
      "Revue scientifique en libre accès sur Tolkien et la littérature mythopoétique.",
      "https://dc.swosu.edu/mythlore/"
    ],
    [
      "The Tolkien Estate",
      "Documents et articles de spécialistes ; distinguer témoignages et études critiques.",
      "https://www.tolkienestate.com/"
    ],
    [
      "The Tolkien Society",
      "Conférences et colloques, contributions de niveaux variés ; sélectionner avant usage.",
      "https://www.youtube.com/@TolkienSociety"
    ],
    [
      "Tolkien Lecture on Fantasy Literature",
      "Conférences publiques de Pembroke College sur la fantasy ; pertinence à vérifier pour chaque chapitre.",
      "https://tolkienlecture.org/"
    ]
  ],
  "checked": "2027-01-02",
  "charter": "Charte consolidée du 19 décembre 2026",
  "editorial": "Arthur enrichi (réception technique et éditoriale en cours) ; Kullervo à approfondir. Dossiers non réceptionnés. Les activités et lectures futures ne sont pas des cours disponibles."
};

// Compléments documentaires : analyses originales, références localisables, sans reproduction de textes protégés.
tolkien2027.sources.push(...[{"id":"s16","author":"Christopher Tolkien","title":"The Fall of Arthur — foreword (abridged)","year":"2013","url":"https://www.tolkienestate.com/writing/christopher-tolkien-the-fall-of-arthur/","checked":"2027-01-02","language":"anglais","access":"Présentation officielle en ligne","rights":"Protégé, lien uniquement","role":"Épigraphe poétique, lettre de Chambers du 9 décembre 1934 et traces de la rédaction."},{"id":"s17","author":"University of Rochester, Digital Library","title":"The Alliterative Morte Arthure","year":"s. d.","url":"https://d.lib.rochester.edu/crusades/text/the-alliterative-morte-arthur.html","checked":"2027-01-02","language":"anglais","access":"Notice universitaire, résumé et analyse en ligne","rights":"Notice protégée, lien uniquement","role":"Résumé de l’épisode de Fortune et de la crise de souveraineté ; notice du témoin Thornton. Ne remplace pas une édition du poème médiéval."},{"id":"s18","author":"Carolyne Larrington, Bodleian Libraries (University of Oxford)","title":"Middle English","year":"2018","url":"https://www.podcasts.ox.ac.uk/middle-english","checked":"2027-01-02","language":"anglais","access":"Conférence en ligne de 34 min ; transcription non confirmée","rights":"Lien uniquement","role":"Contexte philologique ; notice et métadonnées consultées, conférence non visionnée intégralement."}]);
const tolkienArthurExcellence={
  "tradition": {
    "locator": "Notice de Rochester, Summary : épisode du rêve de la roue de Fortune ; Manuscripts : Lincoln Cathedral 91, folios 53a–98b.",
    "refs": [
      "s17",
      "s3"
    ],
    "university": "Dans le récit médiéval, Arthur voit en rêve l’instabilité de la fortune après ses succès. L’épisode fait passer le récit des conquêtes à la fragilité de la puissance. Le manuscrit qui transmet ce récit est une preuve matérielle de sa circulation médiévale ; il ne garantit pas la réalité des conquêtes. Dans ton carnet, établis une colonne « fait documentaire » et une colonne « interprétation littéraire » : la cote du manuscrit appartient à la première, le sens de la roue à la seconde.",
    "research": "La notice de Rochester propose plusieurs pistes d’interprétation du roi et du discours de croisade. Compare-les au lieu de choisir d’emblée la lecture héroïque : en quoi la critique de la conquête est-elle une hypothèse interprétative ? Identifie, dans une édition autorisée, une scène qui pourrait contredire ton hypothèse. La notice n’est pas le texte médiéval lui-même."
  },
  "poeme": {
    "locator": "Christopher Tolkien, préface abrégée, paragraphe consacré à la lettre de R. W. Chambers du 9 décembre 1934.",
    "refs": [
      "s16"
    ],
    "university": "La lettre atteste qu’un lecteur connaissait déjà le poème à cette date et appréciait le transfert du mètre de Beowulf vers l’anglais moderne. Elle établit donc un jalon de circulation, non la date du premier vers. Le témoignage est d’autant plus précieux que Christopher indique que les papiers ne donnent pas la date de début ni celle d’abandon.",
    "research": "Construis une fiche de critique documentaire : auteur de la lettre, destinataire, date, médiation éditoriale en 2013. Distingue ce qui est directement rapporté par Chambers de ce que l’éditeur infère. Pour démontrer une chronologie de rédaction plus précise, il faudrait des états manuscrits datables ou d’autres correspondances."
  },
  "vers": {
    "locator": "Préface abrégée de Christopher Tolkien, épigraphe anglaise placée avant le premier paragraphe.",
    "refs": [
      "s16",
      "s5"
    ],
    "university": "Observe dans ton exemplaire ou sur la page officielle le premier vers de l’épigraphe : plusieurs mots liés à la lumière et à l’armement commencent par un son sifflant. L’effet ne relève pas d’une rime terminale ; le réseau sonore unit la perception lumineuse et le matériel guerrier. Lis le vers à voix haute, puis marque les accents qui te semblent porter le motif.",
    "research": "Compare les sons, non les lettres : une même lettre peut correspondre à des sons différents. Relève les attaques consonantiques de l’épigraphe, puis compare une traduction française autorisée. Propose deux effets possibles du retour sonore ; distingue ce que la scansion permet d’établir (forme) de ce que tu interprètes (effet)."
  },
  "tragedie": {
    "locator": "Notice de Rochester, Summary : annonce de Craddock immédiatement après le rêve de Fortune.",
    "refs": [
      "s17",
      "s2"
    ],
    "university": "Dans le récit médiéval résumé par Rochester, l’annonce de l’usurpation de Mordred intervient après un avertissement symbolique. L’autorité d’Arthur dépend alors moins de la victoire extérieure que de la fidélité des personnes à qui le royaume a été confié. Ce renversement aide à lire la dimension politique du tragique. Dans Tolkien, cherche ensuite une scène où la loyauté personnelle devient un enjeu public : ne suppose pas que les deux versions sont identiques.",
    "research": "Formule deux hypothèses concurrentes : l’effondrement vient-il principalement de l’usurpation ou des limites du projet de conquête ? La notice universitaire présente cette tension. Évalue les deux à partir d’indices localisés ; ne transforme pas le résumé médiéval en preuve de ce que raconte Tolkien."
  },
  "editeur": {
    "locator": "Préface abrégée de Christopher Tolkien, paragraphes autour de la lettre de 1934 et du projet inachevé.",
    "refs": [
      "s16",
      "s1"
    ],
    "university": "L’éditeur signale une lacune de datation dans les papiers et apporte une lettre qui réduit partiellement l’incertitude. C’est un exemple concret de prudence éditoriale : un document peut circonscrire une question sans la résoudre. Dans une fiche de lecture, étiquette séparément les faits attestés, les rapprochements interprétatifs et les possibilités non démontrées.",
    "research": "Rédige une note de méthode sur la différence entre genèse et réception : la lettre documente une lecture ancienne, la préface moderne organise la connaissance du projet, et ta lecture produit une nouvelle interprétation. Pour un rapprochement avec le légendaire, confronte les motifs, les versions datées et les documents de travail sans écrire une fin apocryphe."
  }
};
const tolkienArthurExamples={tradition:'La roue de Fortune annonce une perte de puissance dans le récit médiéval ; la cote du manuscrit, elle, atteste seulement la transmission du récit.',poeme:'La lettre de Chambers prouve que le poème existait en décembre 1934, sans dater le commencement de sa rédaction.',vers:'Le premier vers de l’épigraphe associe des sons sifflants à la lumière et à l’armement : le rapprochement sonore ne se trouve pas en fin de vers.',tragedie:'L’annonce de l’usurpation suit le rêve de Fortune : le succès militaire ne garantit plus la sécurité du royaume.',editeur:'Le témoignage de 1934 documente une lecture du poème, tandis que la préface moderne explique la lacune des archives. Ce sont deux niveaux documentaires distincts.'};
const tolkienLevels=[['essential','Essentiel'],['university','Universitaire'],['research','Recherche']];
function tolkienArthurStudy(entry){return entry.tolkienStudy||{level:'essential',quiz:{},notes:{}};}
function saveTolkienArthurStudy(change){
 const state=literaryState(),entry=literaryEntry(state,'tolkien-arthur'),study=tolkienArthurStudy(entry);
 const next=change(study);
 return persistLiterary({...state,entries:{...state.entries,'tolkien-arthur':{...entry,tolkienStudy:next}}});
}
function tolkienArthurParagraph(id,p,study){
 return '<p>'+e(p)+'</p><details class="tolkien-annotation"><summary>Annoter ce paragraphe</summary><label for="tolkien-note-'+e(id)+'">Note personnelle</label><textarea rows="3" maxlength="4000" id="tolkien-note-'+e(id)+'" data-tolkien-note="'+e(id)+'">'+e(study.notes[id]||'')+'</textarea><button type="button" data-tolkien-note-save="'+e(id)+'">Enregistrer la note</button><p role="status"></p></details>';
}
function tolkienArthurSection(s,study,links){
 const ex=tolkienArthurExcellence[s.id];
 return '<section class="card" id="tolkien-'+e(s.id)+'"><h3>'+e(s.title)+'</h3>'+s.paragraphs.map((p,i)=>tolkienArthurParagraph(s.id+'-'+i,p,study)).join('')+'<p>Sources : '+links(s.refs)+'</p><p><strong>Document repère :</strong> '+e(ex.locator)+' '+links(ex.refs)+'</p>'+tolkienArthurParagraph(s.id+'-example',tolkienArthurExamples[s.id],study)+'<p><a href="#tolkien-level">Changer de niveau</a></p><div data-tolkien-level-block="university"'+(study.level==='essential'?' hidden':'')+'><h4>Analyse guidée sur document authentique</h4><p><strong>Repère :</strong> '+e(ex.locator)+' '+links(ex.refs)+'</p>'+tolkienArthurParagraph(s.id+'-university',ex.university,study)+'</div><div data-tolkien-level-block="research"'+(study.level!=='research'?' hidden':'')+'><h4>Approfondissement Recherche</h4>'+tolkienArthurParagraph(s.id+'-research',ex.research,study)+'</div></section>';
}
function tolkienArthurFeedback(q,answer){
 return (answer===q.answer?'Bonne réponse. ':'À revoir. ')+q.explanation;
}
function bindTolkienArthurStudy(a){
 const level=v.querySelector('#tolkien-level'),status=v.querySelector('#tolkien-study-status');
 level.onchange=()=>{
   const old=tolkienArthurStudy(literaryEntry(literaryState(),'tolkien-arthur')).level;
   if(!saveTolkienArthurStudy(study=>({...study,level:level.value}))){level.value=old;status.textContent='Enregistrement impossible.';return;}
   for(const block of v.querySelectorAll('[data-tolkien-level-block]'))block.hidden=block.dataset.tolkienLevelBlock==='research'?level.value!=='research':level.value==='essential';
   status.textContent='Niveau enregistré.';
 };
 for(const b of v.querySelectorAll('[data-tolkien-note-save]'))b.onclick=()=>{
   const id=b.dataset.tolkienNoteSave,field=b.parentElement.querySelector('textarea'),msg=b.parentElement.querySelector('[role=status]');
   msg.textContent=saveTolkienArthurStudy(study=>({...study,notes:{...study.notes,[id]:field.value}}))?'Note enregistrée.':'Enregistrement impossible ; la note précédente est conservée.';
 };
 for(const f of v.querySelectorAll('[data-tolkien-quiz]')){
   const index=Number(f.dataset.tolkienQuiz),q=a.quiz[index],feedback=f.querySelector('[role=status]'),report=f.querySelector('[data-tolkien-review]');
   const render=()=>{
     const prev=tolkienArthurStudy(literaryEntry(literaryState(),'tolkien-arthur')).quiz[index];
     for(const radio of f.querySelectorAll('input'))radio.checked=!!prev&&Number(radio.value)===prev.choice;
     feedback.textContent=prev&&prev.checked?tolkienArthurFeedback(q,prev.choice):'';
     report.hidden=!(prev&&prev.checked);
   };
   for(const radio of f.querySelectorAll('input'))radio.onchange=()=>{
     if(!saveTolkienArthurStudy(study=>({...study,quiz:{...study.quiz,[index]:{choice:Number(radio.value),checked:false}}}))){render();feedback.textContent='Enregistrement impossible.';return;}
     render();
   };
   f.querySelector('[data-tolkien-check]').onclick=()=>{
     const choice=f.querySelector('input:checked');
     if(!choice){feedback.textContent='Choisis une réponse avant de vérifier.';return;}
     if(!saveTolkienArthurStudy(study=>({...study,quiz:{...study.quiz,[index]:{choice:Number(choice.value),checked:true}}}))){render();feedback.textContent='Enregistrement impossible.';return;}
     render();
   };
   render();
 }
}
function tolkienCurriculumOverview(){
 const esc=e;
 const rows=tolkienCurriculum.years.map(y=>'<details class="card" data-tolkien-year="'+y.year+'"><summary><strong>'+y.year+' · '+esc(y.title)+'</strong></summary>'+y.cycles.map(([n,t,reading,status])=>'<article data-tolkien-cycle="'+y.year+'-'+n+'"><h4>Cycle '+n+' · '+esc(t)+'</h4><p>'+esc(reading)+'</p><p><small>'+esc(status)+'</small></p></article>').join('')+(y.year===2027?'<p><a href="#tolkien-year-one">Calendrier détaillé 2027</a></p>':'')+'</details>').join('');
 return '<section aria-labelledby="tolkien-plan"><h3 id="tolkien-plan">Programme de spécialisation</h3><p>Trois années, quatre cycles par an. Les cours et corrigés restent en français ; les sources originales et la recherche en anglais sont encouragées. Aucun abonnement ni achat indispensable aux évaluations.</p>'+rows+'</section>';
}
function tolkienLibraryOverview(){
 const esc=e,state=literaryState();
 const options=(values,current)=>values.map(([value,label])=>'<option value="'+esc(value)+'"'+(current===value?' selected':'')+'>'+esc(label)+'</option>').join('');
 return '<details class="card" id="tolkien-library"><summary><strong>Ma bibliothèque Tolkien · '+tolkienCurriculum.catalog.length+' ouvrages</strong></summary><p>Suivi personnel enregistré sur cet appareil dans le carnet de littérature. L’accès aux livres protégés se fait dans tes exemplaires ou en bibliothèque ; les notices sont externes.</p><p role="status" id="tolkien-library-status"></p>'+tolkienCurriculum.years.map(y=>'<h4>'+y.year+'</h4>'+tolkienCurriculum.catalog.filter(item=>item.year===y.year).map(item=>{
   const b=literaryBooks.find(book=>book.id===item.id),entry=literaryEntry(state,item.id);
   if(!b)return '';
   return '<article data-tolkien-book="'+esc(item.id)+'"><h5>'+esc(b.title)+'</h5><p>'+esc(b.author)+' · '+esc(item.level)+'<br>'+esc(item.role)+'</p>'+(b.url?'<a href="'+esc(b.url)+'" target="_blank" rel="noopener noreferrer">Notice ou référence (Internet)</a> ':'')+'<label for="tolkien-own-'+esc(item.id)+'">Exemplaire</label> <select id="tolkien-own-'+esc(item.id)+'" data-tolkien-own="'+esc(item.id)+'">'+options([['unknown','Non renseigné'],['owned','Possédé'],['wanted','À acquérir'],['borrowed','Emprunté']],entry.ownership||'unknown')+'</select><label for="tolkien-read-'+esc(item.id)+'">Lecture</label> <select id="tolkien-read-'+esc(item.id)+'" data-tolkien-read="'+esc(item.id)+'">'+options([['todo','À lire'],['reading','En cours'],['read','Terminé']],entry.status)+'</select><button type="button" data-tolkien-reading-notebook="'+esc(item.id)+'">Carnet · '+esc(b.title)+'</button></article>';
 }).join('')).join('')+'</details>';
}
function tolkienResourcesOverview(){
 const esc=e;
 return '<details class="card" id="tolkien-amphi"><summary><strong>Amphithéâtre et articles de recherche</strong></summary><p>Ressources externes facultatives, notices et résumés vérifiés le '+esc(tolkienCurriculum.checked)+'. Sélection documentaire ; ne vaut pas visionnage intégral ni lecture critique complète. Les supports et leurs droits sont à revérifier lors de la rédaction des chapitres. Les transcriptions, lorsqu’annoncées, sont à consulter sur le site d’origine.</p>'+tolkienCurriculum.resources.map(r=>'<article data-tolkien-resource="'+esc(r.year+'-'+r.cycle)+'"><h4>'+esc(r.title)+'</h4><p>'+esc(r.author)+' · '+esc(r.date)+' · '+esc(r.language)+' · '+esc(r.level)+' · '+esc(r.type)+' · '+esc(r.year+' / cycle '+r.cycle)+'</p><p>'+esc(r.access)+(r.duration?' · '+esc(r.duration):'')+' · '+esc(r.license)+'</p><a href="'+esc(r.url)+'" target="_blank" rel="noopener noreferrer">Consulter (Internet)</a><p><strong>Consigne :</strong> '+esc(r.task)+'</p><details><summary>Piste de réponse après consultation</summary><p>'+esc(r.response)+'</p></details></article>').join('')+'<h4>Revues et institutions</h4><ul>'+tolkienCurriculum.portals.map(([title,desc,url])=>'<li><a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(title)+'</a> — '+esc(desc)+'</li>').join('')+'</ul></details>';
}
function bindTolkienLibrary(){
 const msg=v.querySelector('#tolkien-library-status');
 for(const el of v.querySelectorAll('[data-tolkien-own],[data-tolkien-read]'))el.onchange=()=>{
   const owns=el.hasAttribute('data-tolkien-own'),id=owns?el.dataset.tolkienOwn:el.dataset.tolkienRead,key=owns?'ownership':'status';
   const current=literaryState(),entry=literaryEntry(current,id),old=entry[key]||(owns?'unknown':'todo');
   if(!tolkienCurriculum.catalog.some(item=>item.id===id)||!(owns?['unknown','owned','wanted','borrowed']:['todo','reading','read']).includes(el.value)){el.value=old;return;}
   if(persistLiterary({...current,entries:{...current.entries,[id]:{...entry,[key]:el.value}}})){
     msg.textContent='Enregistré sur cet appareil.';
     if(!owns&&id==='tolkien-arthur')v.querySelector('#tolkien-reading-status').value=el.value;
   }else{el.value=old;msg.textContent='Enregistrement impossible, état précédent conservé.';}
 };
}


/* Arthur possède un chapitre de spécialisation utilisant le lecteur littéraire commun.
   Il est résolu séparément du catalogue A1 : les 36 cours obligatoires restent intacts. */
function tolkienArthurCourse(){
 const a=tolkien2027.arthur, ids=['s1','s2','s3','s4','s5','s16','s17','s18'];
 const sources=ids.map(id=>tolkien2027.sources.find(s=>s.id===id));
 const cite=refs=>' ['+refs.map(id=>ids.indexOf(id)+1).join(', ')+']';
 const guided={
  tradition:'Dans la notice de Leila K. Norako sur le Morte Arthure allitératif, le rêve de Fortune intervient après les succès militaires. La roue figure le renversement possible de la puissance. Le lecteur voit donc ce que le conquérant ne contrôle pas : le temps et la succession des événements. Cette analyse concerne l’organisation du récit médiéval ; la date du témoin Thornton n’établit pas l’existence du roi. Reviens à la question initiale : identifier le support et interpréter une scène sont deux gestes distincts.',
  poeme:'La préface de Christopher Tolkien reproduit le témoignage de R. W. Chambers du 9 décembre 1934. Ce lecteur loue l’emploi du rythme de Beowulf en anglais moderne. Le fait attesté est la circulation d’un état du texte ; le jugement de valeur lui appartient. Une date de lecture fournit un terminus ante quem, c’est-à-dire une limite avant laquelle un état du poème avait nécessairement été écrit, sans dater la première rédaction. En 1955 Tolkien envisage toujours de terminer son poème : le projet demeure distinct de sa réalisation.',
  vers:'Dans les quatre vers placés en épigraphe de la préface anglaise de 2013, les attaques sifflantes puis les attaques dures rapprochent successivement des perceptions du champ guerrier. Dans le premier vers, les sifflements relient la lumière et les armes ; dans le dernier, le retour de consonnes dures accompagne le cri des oiseaux. Ce relevé est une paraphrase analytique, non une traduction. En lisant les deux passages, compare le rôle des sons à celui des images : leur présence est observable, leur effet sur un lecteur reste interprétable.',
  tragedie:'Dans le résumé de Norako, la vision de Fortune ne suffit pas à provoquer la chute du royaume. Le messager Craddock apporte ensuite une information politique décisive : Mordret a usurpé l’autorité. Ce passage fait basculer le lecteur de l’avertissement symbolique vers une crise concrète. Pour une lecture du poème moderne, distingue cette version médiévale de la présentation de l’édition française, qui met en jeu plusieurs fidélités. Ne transpose pas à Tolkien une scène particulière sans la retrouver dans son propre texte.',
  editeur:'Dans la dernière partie de la préface française, Christopher Tolkien propose que les nouveaux développements du légendaire aient détourné son père du projet arthurien. Il qualifie explicitement cette explication comme une possibilité et reconnaît une incertitude sur les causes. C’est une hypothèse de genèse, non une conclusion de l’intrigue. Pour la mettre à l’épreuve, il faudrait dater les brouillons, les lettres et les transformations des autres projets, puis vérifier si les périodes et les difficultés d’écriture coïncident.'
 };
 const sections=a.sections.map(s=>{
  const ex=tolkienArthurExcellence[s.id];
  return [s.title.replace(/^\d+\. /,''),[
    ...s.paragraphs.map(p=>p+cite(s.refs)),
    'Exemple guidé — '+ex.locator+' Paraphrase : '+tolkienArthurExamples[s.id]+cite(ex.refs),
    guided[s.id]+cite(ex.refs),
    'Approfondissement universitaire — '+ex.university+cite(ex.refs),
    'Enquête Recherche — '+ex.research+cite(ex.refs)
  ].join('\n\n')];
 });
 const q=a.quiz.map(q=>[q.question,q.options,q.answer,q.explanation.replace('[S16]','(préface anglaise)').replace('[S17]','(notice Rochester)'),a.sections.findIndex(s=>s.id===q.section)]);
 q[3]=['Au chant II, Mordret présente Guenièvre comme isolée avant de proposer ses services. Quel effet cette succession peut-elle produire ?',['Elle prouve que le récit confirme les paroles de Mordret.','Elle peut faire paraître son offre indispensable à la reine.','Elle montre que Guenièvre a accepté sa proposition.'],1,'En présentant les autres secours comme impossibles, Mordret rend son offre plus pressante. Sa parole seule ne prouve ni la solitude de la reine ni son consentement. Relis le chant II, vers 124–134.',3];
 const seminar='En 250 à 400 mots, explique comment le poème transforme notre idée de ce qu’Arthur cherche à défendre. Rapproche les chants I et V, puis introduis une objection tirée des chants II, III ou IV. Analyse un procédé d’écriture. Situe le poème par rapport à la tradition médiévale et distingue le souhait du roi du dénouement. Tu peux utiliser les observations et les repères du guide.';
 const model='Au chant I, vers 1–9, l’île est un espace à protéger par une expédition. Le geste est paradoxal puisque le défenseur doit s’éloigner. La scène de Mordret au chant II, vers 124–134, en révèle un risque. En présentant la reine comme privée de secours, il tente de mettre cette absence à profit. On pourrait donc lire le poème comme une critique de la stratégie du roi. Pourtant le chant V, vers 1–11, déplace encore la question. Aux mouvements des armées succèdent les sensations que le roi voudrait retrouver, le parfum du trèfle et le son des cloches. Le changement d’échelle donne une présence sensible à la paix désirée, tout en la laissant incertaine. Tolkien réécrit au XXe siècle une tradition médiévale. Ni une autre version de la légende ni un projet évoqué par son éditeur ne transforme ce désir en scène accomplie.';
 const lesson={
  id:'tolkien-arthur',title:'La Chute d’Arthur · J.R.R. Tolkien',revision:1,
  goal:'Suivre le départ et le retour d’Arthur, comprendre les choix des personnages et justifier une interprétation par un détail de chaque chant. '+a.objectives.join(' '),prerequisite:'Aucun prérequis obligatoire. La lecture de La Chute d’Arthur en français est conseillée, mais le chapitre et ses évaluations sont autonomes. Le calendrier du parcours propose huit semaines de lecture facultative.',
  overview:'<h3>Introduction et problématique</h3><p>'+a.question+' Ce chapitre distingue la transmission médiévale, la réécriture poétique, les conflits de fidélité et le travail éditorial. Après chaque chant, reprends la question du départ du roi. Qu’est-ce qui menace son royaume, et que peut-il encore protéger ?</p>',
  sections,plan:[[0,'Tradition et réécriture'],[2,'Poétique et tragédie'],[4,'Éditer et interpréter']],
  learningSummary:'Le récit arthurien est une tradition plurielle, pas une preuve historique directe. Le poème moderne transpose le vers allitératif et fait de la fragilité du pouvoir une question de forme et de récit. Une interprétation solide part d’indices localisés, distingue les textes et ne transforme pas les hypothèses éditoriales en certitudes. Reprends maintenant ta première réponse et précise ce que le document permet d’établir.',
  glossary:a.glossary, sources:sources.map(s=>[s.author,s.title,s.year,s.url,s.role+' · '+s.access,s.language,s.checked,s.rights]),
  diagram:['Trois niveaux de preuve à ne pas confondre',['Objet','Ce qu’il établit','Ce qu’il ne démontre pas'],[['Manuscrit Thornton','Transmission médiévale','Historicité du roi'],['Lettre de 1934','Circulation d’un état du poème','Début exact de rédaction'],['Préface de 2013','Démarche et hypothèses de l’éditeur','Fin écrite par Tolkien']]],
  literatureStudyFigure:{index:3,caption:'De la conquête à la fragilité du pouvoir — comment change la lecture ?',rows:[['Récit médiéval',['Succès extérieur','Rêve de Fortune','Annonce de l’usurpation','Crise du royaume']],['Démarche critique',['Repérer l’ordre','Interpréter le contraste','Qualifier la limite']]],note:'Schéma conceptuel original ; source du premier enchaînement : Leila K. Norako, résumé du Morte Arthure allitératif (Rochester). Il ne représente pas la succession des chants du poème moderne.'},
  dossier:'Document A — Notice de Rochester : après la prospérité militaire, le rêve de Fortune puis l’annonce de l’usurpation font apparaître la vulnérabilité du pouvoir. Paraphrase du résumé de Morte Arthure, non du poème de Tolkien. [7]\n\nDocument B — Préface abrégée de Christopher Tolkien : un témoignage daté atteste une lecture du poème en décembre 1934 ; l’éditeur ne connaît pas les dates précises du début et de l’abandon. [1, 6]\n\nDocument C — Exemple original d’allitération : Les braves bâtissent | bien loin des brumes. La barre représente une césure et la répétition de /b/ sert à observer le réseau sonore. Cet exemple ne reproduit pas toutes les règles du mètre vieil-anglais. La préface anglaise met à disposition une épigraphe authentique en quatre vers, à consulter facultativement. [6]\n\nConférence facultative, en anglais : Carolyne Larrington, Middle English, Bodleian Libraries, 2018, 34 min. Notice consultée, transcription et sous-titres non confirmés. Repère un exemple d’intérêt pour les langues médiévales, note le minutage et explique son lien avec la poétique. [8]',
  activity:a.exercise.prompt,correction:a.exercise.correction,correctionAfterAttempt:true,exerciseTitle:'Son, sens et césure',exerciseDifficulty:'Application',
  quiz:q[0],quizComplement:q.slice(1),
  seminar,seminarCorrection:model,
  assessmentGuide:{quiz:0,exercise:[2],seminar:[0,2,3,4],rubric:a.rubric.map(r=>r.points+' points — '+r.label),answer:model},
  review:'À J+7, redessine le départ d’Arthur et retrouve de mémoire deux sensations du chant V. Explique à quoi tient le contraste.',
  flashcards:[...a.glossary,['Que prouve la lettre de Chambers ?','La circulation d’un état du poème en décembre 1934, pas la date de commencement.'],['Que change le rêve de Fortune ?','Il introduit l’instabilité du pouvoir après les succès militaires, dans le récit médiéval.'],['Comment comparer des motifs ?','Décrire les ressemblances et différences, chercher des traces datées, distinguer analogie et filiation.'],['Pourquoi ne pas inventer le dénouement ?','Le poème est inachevé, les notes et les hypothèses ne constituent pas une fin rédigée.']],
  research:'Comparer la préface de 2013 et la notice universitaire de Norako. Choisir une hypothèse (la fragilité du pouvoir tient-elle aux obligations incompatibles ou à l’ambition du conquérant ?), identifier deux indices, proposer une contre-lecture et préciser ce qu’une lecture de l’édition intégrale permettrait de contrôler. En français ; les sources originales sont facultatives. [1, 7]',
  labChoice:['La lettre de Chambers date de 1934 ; la préface indique que la date du début demeure inconnue. Quelle lecture du document est défendable ?',[['Le poème a été commencé en 1934.','La date indique que le texte était déjà en circulation, pas le premier moment de rédaction.'],['Un état du poème existait en 1934.','Le témoignage daté établit une borne de circulation. Il ne date ni le début ni l’abandon.']]]
 };
 return {key:'litterature',title:'Études tolkieniennes · Arthur',introduction:'Spécialisation facultative hors A1.',lessons:[lesson],links:[]};
}
// Le repère renvoie à un passage court. La suite du chant se lit dans le livre.
const tolkienArthurGuide=[
 {
  chant:'I',title:'Pourquoi Arthur part-il ?',vers:'1–9',excerpt:'cht1v1',
  start:'Arthur est le roi. Gauvain, son neveu, compte parmi ses plus proches compagnons. Ouvre le poème au premier vers. Sur une feuille, dessine la côte du royaume et la mer.',
  observe:'Trace une flèche pour le voyage envisagé par Arthur, puis une autre pour les incursions qu’il veut empêcher. Lis le début à voix haute. Où entends-tu le mouvement de la mer ?',
  ask:'Si le roi veut protéger son pays, pourquoi s’en éloigne-t-il ?',
  hint:'Sépare les deux questions « Où va-t-il ? » et « Pour qui agit-il ? ». Un projet raconté au début du poème peut encore échouer.',
  answer:'Le roi regarde vers l’est, vers les terres saxonnes. Il espère couper la route aux pillards avant qu’ils ne traversent la mer. La première flèche figure donc une offensive dont le but est défensif. Mais regarde l’espace resté derrière ta flèche. Qui pourra défendre le royaume en l’absence du roi ? Le titre donne une inquiétude particulière à ce départ.',
  follow:'Poursuis jusqu’à la fin du chant I. Arrête-toi à la nouvelle apportée au roi. En une phrase, dis ce qu’elle change à la direction de ton dessin.',
  university:'Relis les vers français consacrés aux vagues en accentuant les mots qui commencent par le son [v]. Reprends la phrase en prose. Le retour du son fait-il entendre la poussée répétée de l’eau ? Vérifie ton impression en changeant le débit.',
  research:'Dans l’anglais, relève deux mots accentués qui partagent une attaque sonore. Cherche comment le français relie ses propres mots. Une traduction peut conserver l’effet de liaison en déplaçant le son. Quel exemple résiste à cette hypothèse ?'
 },
 {
  chant:'II',title:'Qui parle au nom de la reine ?',vers:'124–134',excerpt:'cht2v124',
  start:'Mordret détient du pouvoir en l’absence d’Arthur. Guenièvre est la reine. Lis le début du chant II jusqu’à la scène où Mordret lui parle en souriant.',
  observe:'Au crayon, encadre ce que dit Mordret sur la situation de Guenièvre. Souligne ce qu’il lui offre. Imagine ensuite la même conversation racontée par la reine.',
  ask:'Pourquoi une promesse de servir la reine peut-elle ressembler à une menace ?',
  hint:'Demande-toi qui insiste sur la solitude de Guenièvre et à qui profiterait le fait qu’elle s’en persuade.',
  answer:'Mordret commence par réduire en paroles les possibilités de la reine. Il la présente comme isolée, puis s’offre lui-même comme recours et fait miroiter la couronne. Si elle accepte sa description, refuser sa proposition devient plus difficile. Le sourire peut donc inquiéter. L’isolement absolu de la reine reste une affirmation intéressée de Mordret.',
  follow:'Termine le chant II. Retrouve une initiative de Guenièvre. En quoi oblige-t-elle à nuancer le portrait que Mordret vient de faire d’elle ?',
  university:'Réécris la scène en trois phrases en commençant par « Mordret prétend que… ». Remplace ensuite ce début par « La reine est… ». Quelle certitude as-tu ajoutée en supprimant le nom du locuteur ?',
  research:'Confronte les formes d’adresse dans les deux langues. Choisis un signe de déférence et un signe de contrainte. Une lecture sincère de la proposition expliquerait-elle les deux aussi bien que l’hypothèse de la manipulation ?'
 },
 {
  chant:'III',title:'Comment lire un portrait de chevalier ?',vers:'19–28',excerpt:'cht3v19',
  start:'Le récit se tourne vers Lancelot, seigneur de Benwick. Ses liens avec Arthur et avec Guenièvre compliquent sa fidélité. Commence le chant III et arrête-toi au portrait de Lancelot.',
  observe:'Fais deux colonnes. À gauche, note ce qu’un témoin pourrait voir, par exemple la couleur du visage. À droite, inscris ce qui relève d’un jugement sur le chevalier ou sur son passé.',
  ask:'Le portrait invite-t-il à admirer Lancelot sans réserve ?',
  hint:'Écoute les éloges successifs. Repère ensuite ce qui évoque une insatisfaction. Cherche aussi à quel moment de sa vie renvoient les éloges.',
  answer:'Les éloges semblent d’abord classer Lancelot au-dessus des autres. Mais le récit regarde déjà vers le passé. Dans la traduction française, le mot « insatiable » suggère un désir que rien ne comble. Un même élan pourrait expliquer ses prouesses et son tourment. Sa pâleur, à elle seule, ne permettrait de conclure ni à sa culpabilité ni à son innocence.',
  follow:'Lis le reste du chant III. Repère un souvenir qui ralentit le récit. Qu’apprends-tu alors sur une décision que Lancelot doit prendre ?',
  university:'Essaie deux titres pour le portrait, « Le meilleur chevalier » et « Un homme insatisfait ». Pour chaque titre, relève un détail qu’il éclaire et un autre qu’il laisse de côté.',
  research:'Au vers 23, rapproche « eagerhearted » et « insatiable ». Essaie une traduction qui dise surtout l’ardeur. L’impression de manque vient-elle autant de l’anglais que du choix français ? Cite un autre indice pour défendre ou nuancer ta lecture.'
 },
 {
  chant:'IV',title:'Que cherche Mordret à l’horizon ?',vers:'124–136',excerpt:'cht4v124',
  start:'Les voiles portent des emblèmes, des signes qui permettent de reconnaître un chef à distance. Lis le chant IV jusqu’à l’apparition des navires dans la lumière du matin.',
  observe:'Place-toi mentalement sur la côte, auprès de Mordret. Dessine deux cases, « signe reconnu » et « signe recherché ». À chaque changement du regard, remplis la bonne case.',
  ask:'Pourquoi la tension augmente-t-elle alors que les navires deviennent plus faciles à distinguer ?',
  hint:'Une fois l’emblème d’Arthur reconnu, suis encore le regard de Mordret. Quel autre signe espère-t-il distinguer ?',
  answer:'Reconnaître le signe d’Arthur apporte une réponse. Pourtant le regard continue de parcourir les voiles à la recherche de la bannière de Benwick, le domaine de Lancelot. La fleur de lis évoquée ensuite associe cette attente à une image de flétrissement. L’identité du roi ne suffit donc pas à résoudre la question de ses appuis. Nous attendons avec Mordret. Ne pas distinguer un emblème depuis le rivage ne prouve pas à soi seul qu’un chevalier a trahi.',
  follow:'Achève le chant IV. Compare tes deux cases avec ce que tu sais de Lancelot depuis le chant III. Quelle information le lecteur possède-t-il que Mordret ne peut pas lire sur une voile ?',
  university:'Décris d’abord les navires comme le ferait un inventaire de port. Puis raconte leur arrivée dans l’ordre où Mordret les distingue. Cette restriction aux perceptions du personnage s’appelle la focalisation interne. Où l’attente se forme-t-elle ?',
  research:'Teste une autre lecture. Le passage pourrait-il surtout célébrer le spectacle de la flotte ? Appuie cette hypothèse sur un détail de lumière, puis confronte-la aux verbes du regard. Explique si les deux effets peuvent coexister.'
 },
 {
  chant:'V',title:'Que souhaite encore le roi ?',vers:'1–11',excerpt:'cht5v1',
  start:'Reprends ton dessin du premier chant. Depuis la mer, Arthur contemple son pays. Lis lentement les onze premiers vers du chant V.',
  observe:'Ferme les yeux après une première lecture. De quels sons et de quelles odeurs te souviens-tu ? Rouvre le livre et retrouve le verbe qui exprime le désir. Jusqu’où se prolonge la liste des choses qu’Arthur voudrait faire ?',
  ask:'Pourquoi le bruit des cloches et l’odeur du trèfle changent-ils notre perception du guerrier ?',
  hint:'Compare la distance que le roi envisageait de franchir au chant I avec le geste très simple dont il rêve ici.',
  answer:'Le pays à défendre avait d’abord les dimensions d’un territoire. Arthur voit la terre, puis il imagine y marcher, respirer le parfum du trèfle et entendre les cloches. Ces sensations dépendent du verbe de désir. Elles rendent le pays presque présent alors que le roi reste en mer. Le roi aimerait pouvoir retrouver cette terre en paix. Le désir est assez précis pour nous faire imaginer la scène. Il ne garantit pourtant pas qu’elle ait lieu.',
  follow:'Lis jusqu’au dernier vers conservé. Marque cet endroit avant de passer aux commentaires. Écris séparément ce que le poème raconte, ce que le roi espère et ce que tu imagines pour la suite.',
  university:'Reprends les deux scènes maritimes des chants I et V. Formule une phrase qui relie le changement d’échelle, du territoire à la sensation, au coût humain de la guerre. Quel détail choisirais-tu pour la défendre ?',
  research:'Dans le commentaire de Christopher Tolkien, repère une indication concernant la suite envisagée. Note son statut exact, projet de l’auteur ou déduction de l’éditeur. Compare son degré de certitude à celui d’un vers du chant V.'
 }
];
function tolkienArthurGuideMarkup(){
 const current=tolkienArthurStudy(literaryEntry(literaryState(),'tolkien-arthur')).chant??0;
 const cards=tolkienArthurGuide.map((g,i)=>
  '<section data-arthur-chant="'+i+'"'+(i===current?'':' hidden')+'>'+
  '<h4>Chant '+g.chant+' · '+e(g.title)+'</h4>'+
  '<p><strong>Avant de lire</strong> · '+e(g.start)+'</p>'+
  '<p><strong>Arrêt aux vers '+g.vers+'</strong> · '+e(g.observe)+'</p>'+
  '<p><a href="https://www.tolkiendil.com/tolkien/extraits/arthur/'+g.excerpt+'" target="_blank" rel="noopener noreferrer">Extrait bilingue du chant '+g.chant+' sur Tolkiendil</a> (en ligne)</p>'+
  '<p><strong>'+e(g.ask)+'</strong> Essaie de répondre avec un détail du passage.</p>'+
  '<details><summary>Un indice</summary><p>'+e(g.hint)+'</p></details>'+
  '<details><summary>Comparer avec une lecture possible</summary><p>'+e(g.answer)+'</p></details>'+
  '<p><strong>Jusqu’à la fin du chant</strong> · '+e(g.follow)+'</p>'+
  '<details data-arthur-depth="1" hidden><summary>Universitaire · Analyser l’écriture</summary><p>'+e(g.university)+'</p></details>'+
  '<details data-arthur-depth="2" hidden><summary>Recherche · Vérifier une hypothèse</summary><p>'+e(g.research)+'</p></details></section>'
 ).join('');
 return '<section class="card" id="arthur-guide" aria-labelledby="arthur-guide-title">'+
  '<h3 id="arthur-guide-title">Lire La Chute d’Arthur, livre en main</h3>'+
  '<details><summary>Avant le premier chant · Qui est qui ?</summary><p>Un chant est une partie du poème. Commence par les cinq chants de J.R.R. Tolkien. Tu pourras revenir ensuite aux commentaires de son fils Christopher. Les numéros de vers repartent de un à chaque chant.</p>'+
  '<p>Arthur règne avec Guenièvre. Gauvain, son neveu, accompagne le roi. Mordret exerce le pouvoir pendant son absence. Lancelot est un chevalier dont l’attachement à la reine complique la loyauté envers le roi. Garde cette question en tête. Que se passe-t-il quand servir une personne risque d’en blesser une autre ?</p>'+
  '<p>Une première lecture en français suffit. Si tu lis aussi l’anglais, compare un passage à la fois. Les extraits de J.R.R. Tolkien, traduits par Christine Laferrière, sont accessibles séparément sur Tolkiendil.</p></details>'+
  '<label for="arthur-chant">Mon chant</label><select id="arthur-chant">'+tolkienArthurGuide.map((g,i)=>'<option value="'+i+'"'+(i===current?' selected':'')+'>Chant '+g.chant+'</option>').join('')+'</select>'+
  '<small role="status" id="arthur-bookmark"></small>'+cards+
  '<button type="button" data-jump="history-notes">Noter ma réponse</button>'+
  '<details id="arthur-after"><summary>Après le chant V · Relire le chemin parcouru</summary>'+
  '<p>Reprends tes notes dans l’ordre inverse. Quel pays Arthur voudrait-il retrouver ? Sur quels alliés peut-il compter ? Qui essaie de décider à la place de la reine ? Reviens à la flèche du chant I. Quelle question poserais-tu maintenant au roi avant son départ ?</p>'+
  '<p>Pour ta synthèse, rapproche deux passages en donnant le chant et les vers. Pars d’une observation, propose une interprétation, puis cherche ce qui pourrait la nuancer. Lis ensuite les commentaires de Christopher Tolkien. Distingue la scène écrite du projet de continuation.</p></details></section>';
}
function bindTolkienArthurGuide(view){
 const select=view.querySelector('#arthur-chant');
 select.onchange=()=>{
  const chant=Number(select.value);
  for(const card of view.querySelectorAll('[data-arthur-chant]')){
   card.hidden=Number(card.dataset.arthurChant)!==chant;
   if(card.hidden)for(const d of card.querySelectorAll('details'))d.open=false;
  }
  view.querySelector('#arthur-after').open=false;
  const saved=saveTolkienArthurStudy(study=>({...study,chant}));
  view.querySelector('#arthur-bookmark').textContent=saved?'Chant '+tolkienArthurGuide[chant].chant+' mémorisé.':'Enregistrement impossible. Le chant reste accessible ici.';
 };
}

// Le sous-cursus utilise les activités du lecteur sans étendre le registre obligatoire A1.
const tolkienArthurInquiry=Object.freeze([
 'Un roi veut défendre son île et commence par la quitter. Pourquoi partir peut-il à la fois protéger et fragiliser son royaume ?',
 'Dessine les deux trajets évoqués au chant I. Distingue ce qu’Arthur espère obtenir de ce que son départ change immédiatement.',
 'Arthur veut empêcher les incursions en allant au-devant du danger. Pendant ce temps, le pouvoir s’exerce en son absence.',
 'Le même geste répond à une menace extérieure et ouvre une incertitude intérieure. Un but n’est jamais la garantie d’un résultat.',
 'Une capitaine quitte un port pour intercepter une flotte. Resté à quai, son second annonce que le port est sauvé et réclame le commandement. Que peux-tu affirmer et que dois-tu vérifier ?',
 'Le départ et la revendication sont établis. La victoire reste à vérifier auprès d’une autre source. Comme Mordret devant la reine, le second a intérêt à faire accepter sa description des faits.',
 'De mémoire, rapproche un détail du départ au chant I et une sensation du chant V. Que signifie désormais pour Arthur le fait de protéger son pays ?',
 'Le trajet militaire du début devient un désir de proximité quand le roi imagine le parfum du trèfle ou le son des cloches. Le territoire est aussi un lieu où vivre en paix. Le souhait du roi laisse le dénouement ouvert.'
]);
function tolkienNativeLevel(view,level){
 for(const d of view.querySelectorAll('[data-arthur-depth]'))d.hidden=Number(d.dataset.arthurDepth)>level;
 for(const heading of view.querySelectorAll('#lesson-reading h3[id^="lesson-section-"]')){
  // Les commandes de passage ont déjà été intercalées par le lecteur commun.
  const blocks=[];for(let p=heading.nextElementSibling;p&&p.tagName==='P'&&p.hasAttribute('data-lesson-paragraph');){
   blocks.push(p);const tools=p.nextElementSibling;
   p=tools?.classList.contains('passage-tools')?tools.nextElementSibling:tools;
  }
  for(const p of blocks){
   const required=Number(p.dataset.lessonParagraph)===5?1:Number(p.dataset.lessonParagraph)===6?2:0;
   p.hidden=required>level;
   if(p.nextElementSibling?.classList.contains('passage-tools'))p.nextElementSibling.hidden=p.hidden;
  }
 }
}
function migrateTolkienArthurNotes(){
 const key='litterature:tolkien-arthur';
 if(S.lessonPaths?.[key])return;
 const old=tolkienArthurStudy(literaryEntry(literaryState(),'tolkien-arthur'));
 const prefs=S.readingTools||{theme:'light',size:100,marks:{}},marks={...prefs.marks};
 const slots=['0','1','2','example',null,'university','research'];
 for(const [i,s] of tolkien2027.arthur.sections.entries())for(const [n,slot] of slots.entries()){
  if(slot===null)continue;const note=old.notes[s.id+'-'+slot],target=readingPassageKey('litterature','tolkien-arthur',i,n);
  if(note&&!Object.hasOwn(marks,target))marks[target]={highlight:false,note};
 }
 // L’ancien quiz et ses tentatives ne sont ni effacés ni convertis en validation.
 auditSave({readingTools:{...prefs,marks},lessonPaths:{...S.lessonPaths,[key]:{selected:Math.max(0,tolkienLevels.findIndex(([id])=>id===old.level))}}});
}

function tolkien2027CourseCard(){
 return '<section class="card" aria-labelledby="tolkien-2027-card"><h3 id="tolkien-2027-card">Sous-cursus de spécialisation · 2027–2029</h3><p>Littérature, mythologies, philologie et création d’univers. Hors programme obligatoire de première année.</p><button type="button" class="title-action" data-campus-click="showTolkien2027">Études tolkieniennes</button></section>';
}
function showTolkien2027(){
 rememberCampusRoute('tolkien-2027');
 const book='tolkien-arthur',a=tolkien2027.arthur,source=tolkien2027.sources;
 const esc=e;
 const links=ids=>ids.map(id=>'<a href="#tolkien-source-'+esc(id)+'">['+esc(id.toUpperCase())+']</a>').join(' ');
 const state=literaryState(),entry=literaryEntry(state,book),study=tolkienArthurStudy(entry);
 v.innerHTML='<button type="button" data-tolkien-return>Retour à Littérature</button><h2>Études tolkieniennes · 2027–2029</h2>'+
 '<details class="card" id="tolkien-year-one"><summary><strong>Calendrier 2027</strong></summary>'+tolkien2027.seasons.map(s=>'<article data-tolkien-season="'+esc(s.id)+'"><h4>'+esc(s.period)+' · '+esc(s.title)+'</h4><p>'+esc(s.reading)+' · '+(s.available?'Dossier rédigé — audit d’excellence en cours':'À préparer')+'</p></article>').join('')+
 '<details><summary>Calendrier indicatif en huit semaines</summary><ol>'+a.weeks.map(([d,q])=>'<li><strong>'+esc(d)+'</strong> — '+esc(q)+'</li>').join('')+'</ol></details>'+
 '<p><a href="#tolkien-kullervo">Séminaire de mars · Kullervo</a> · <a href="#tolkien-formation">Atelier Recherche · Formation</a></p><details><summary>Lectures et approfondissements hors saisons</summary>'+tolkien2027.pauses.map(([m,t,q])=>'<p><strong>'+esc(m)+' · '+esc(t)+'</strong><br>'+esc(q)+'</p>').join('')+'</details><p>En automne, la traduction française de Gauvain par Olivier Simonin est une alternative, non la traduction anglaise de Tolkien. Pour Maldon et Sir Orfeo, les traductions et ressources disponibles seront vérifiées à leur saison.</p></details>'+
 '<section class="card" id="arthur-entry"><h3><button class="title-action" type="button" data-tolkien-native>Hiver · La Chute d’Arthur</button></h3><p>Ouvre le cours avec ton livre. Cinq étapes te guident du départ du roi au dernier vers conservé.</p><button type="button" data-tolkien-reading-notebook="tolkien-arthur">Carnet de lecture Arthur</button></section>'+
 '<details class="card"><summary>Programme et charte du sous-cursus</summary>'+
 '<p>Sous-cursus facultatif de Littérature, hors des 36 cours A1. Les cours sont en français et les ressources peuvent être en anglais. Étude originale dans Academia, librement inspirée du calendrier public de The Middle Page ; aucune affiliation, aucun abonnement nécessaire. '+links(['s7'])+'</p>'+
 '<p><strong>Charte d’excellence :</strong> '+esc(tolkienCurriculum.charter)+'. '+esc(tolkienCurriculum.editorial)+'</p>'+tolkienCurriculumOverview()+'</details>'+tolkienLibraryOverview()+tolkienResourcesOverview()+
 '<details class="card" id="tolkien-legacy"><summary>Ancien dossier Arthur · carnet et résultats conservés</summary><article class="card"><h3>Hiver · La Chute d’Arthur</h3><p><strong>Problématique :</strong> '+esc(a.question)+'</p><p>Prérequis : aucun, connaître Le Hobbit ou Le Seigneur des Anneaux peut aider mais n’est pas nécessaire. Durée : 30–45 min par séance de base ; huit semaines de lecture souple. Le niveau universitaire ajoute l’exercice et le séminaire ; le niveau recherche compare les éditions et les sources. Les activités obligatoires du dossier sont autonomes ; la lecture intégrale de l’œuvre, protégée, est facultative et conseillée en bibliothèque ou dans ton exemplaire.</p>'+
 '<p><a href="'+esc(source.find(s=>s.id==='s2').url)+'" target="_blank" rel="noopener noreferrer">Notice de l’édition française (connexion nécessaire)</a></p>'+
 '<label for="tolkien-reading-status">Lecture de La Chute d’Arthur</label><select id="tolkien-reading-status">'+[['todo','À lire'],['reading','En cours'],['read','Terminé']].map(([value,label])=>'<option value="'+value+'"'+(entry.status===value?' selected':'')+'>'+label+'</option>').join('')+'</select><p role="status" id="tolkien-save-status"></p><button type="button" data-tolkien-notebook>Ouvrir mon carnet Arthur</button>'+
 '<label for="tolkien-level">Niveau du dossier Arthur</label><select id="tolkien-level">'+tolkienLevels.map(([id,label])=>'<option value="'+id+'"'+(study.level===id?' selected':'')+'>'+label+'</option>').join('')+'</select><p role="status" id="tolkien-study-status"></p><h4>Objectifs</h4><ul>'+a.objectives.map(o=>'<li>'+esc(o)+'</li>').join('')+'</ul>'+
 '<details><summary>Calendrier indicatif en huit semaines</summary><ol>'+a.weeks.map(([d,q])=>'<li><strong>'+esc(d)+'</strong> — '+esc(q)+'</li>').join('')+'</ol></details>'+
 '<nav aria-label="Plan du séminaire"><h4>Plan cliquable</h4><ol>'+a.sections.map(s=>'<li><a href="#tolkien-'+s.id+'">'+esc(s.title)+'</a></li>').join('')+'</ol><p><a href="#tolkien-evaluation">Évaluations et séminaire</a> · <a href="#tolkien-bibliographie">Bibliographie</a></p></nav></article>'+
 '<section class="card"><h3>Avant la théorie</h3><p>Une chronique raconte les exploits d’un roi ancien ; le plus ancien exemplaire que tu as en main a été copié des siècles plus tard. Que sais-tu avec certitude, et que faut-il encore vérifier ? Écris une hypothèse avant la lecture.</p><details><summary>Exemple de réponse à comparer après ta tentative</summary><p>La date de copie atteste la transmission du texte. Il faut d’autres témoignages et des preuves indépendantes pour établir les événements historiques.</p></details></section>'+
 '<figure class="card"><figcaption><strong>Repères chronologiques</strong> · schéma pédagogique conceptuel, pas à l’échelle.</figcaption><ol><li>Début du Ve siècle : fin de la domination romaine en Bretagne ; arrière-plan historique, pas preuve d’un roi Arthur.</li><li>Moyen Âge : traditions arthuriennes multiples ; manuscrit Thornton copié vers 1430–1450.</li><li>Années 1930 : composition par Tolkien.</li><li>1955 : espoir d’achever le poème.</li><li>2013 : édition posthume de Christopher Tolkien.</li></ol><p>'+links(['s1','s3','s4'])+'</p></figure>'+
 a.sections.map(s=>tolkienArthurSection(s,study,links)).join('')+
 '<section class="card"><h3>Amphithéâtre · Middle English</h3><p>Carolyne Larrington, Bodleian Libraries, University of Oxford (31 octobre 2018, 34 min, anglais). Universitaire / Recherche ; facultatif. Notice vérifiée, conférence non visionnée intégralement ; transcription non confirmée. '+links(['s18'])+'</p><p><a href="'+esc(source.find(s=>s.id==='s18').url)+'" target="_blank" rel="noopener noreferrer">Écouter ou regarder la conférence</a></p><p>Après consultation : relève un exemple d’intérêt de Tolkien pour la langue médiévale, indique le minutage et explique en quoi cette observation éclaire son travail poétique. Ne déduis pas un fait de la conférence sans l’avoir entendu.</p></section>'+
 '<section class="card"><h3>Observation documentaire</h3><p>Consulte si tu le souhaites la notice du manuscrit Thornton à Lincoln. La notice institutionnelle date la compilation de 1430 à 1450 et identifie le Morte Arthure allitératif. Sans ouvrir la page, ces informations permettent déjà de répondre : s’agit-il d’un témoignage direct sur les événements du Ve siècle, ou sur la transmission du texte ?</p><details><summary>Corrigé</summary><p>Sur la transmission ; le manuscrit est bien plus tardif que l’époque évoquée. Il renseigne sur les lectures médiévales, pas directement sur l’existence d’Arthur.</p></details><a href="'+esc(source.find(s=>s.id==='s3').url)+'" target="_blank" rel="noopener noreferrer">Notice officielle de Lincoln (anglais, connexion requise)</a></section>'+
 '<section class="card"><h3>Glossaire</h3><dl>'+a.glossary.map(([t,d])=>'<dt><strong>'+esc(t)+'</strong></dt><dd>'+esc(d)+'</dd>').join('')+'</dl></section>'+
 '<section class="card" id="tolkien-evaluation"><h3>Assimiler et réutiliser</h3><p><strong>Rappel actif :</strong> sans relire, définis la césure et explique la différence entre un manuscrit daté et un événement historique. À J+7, reformule le même raisonnement sur un autre récit ou une autre légende.</p><h4>Atelier corrigé</h4><p>'+esc(a.exercise.prompt)+'</p><details><summary>Corrigé après tentative</summary><p>'+esc(a.exercise.correction)+'</p></details><h4>Quiz de compréhension</h4>'+
 a.quiz.map((q,i)=>'<fieldset data-tolkien-quiz="'+i+'"><legend>'+esc(q.question)+'</legend>'+q.options.map((o,j)=>'<label class="quiz-option"><input type="radio" name="tolkien-q-'+i+'" value="'+j+'"> '+esc(o)+'</label>').join('')+'<button type="button" data-tolkien-check="'+i+'">Vérifier</button><p role="status" aria-live="polite"></p><p data-tolkien-review hidden><a href="#tolkien-'+esc(q.section)+'">Revoir la section correspondante</a></p></fieldset>').join('')+
 '<h4>Séminaire · 20 points</h4><p>'+esc(a.seminar.prompt)+'</p><p>Rédige dans « Analyse et questions » de ton carnet Arthur.</p><button type="button" data-tolkien-notebook>Rédiger dans mon carnet</button><ul>'+a.rubric.map(r=>'<li>'+esc(r.label)+' : '+r.points+' points</li>').join('')+'</ul><details><summary>Corrigé indicatif à consulter après rédaction</summary><p>'+esc(a.seminar.correction)+'</p></details><p>Autoévaluation facultative ; aucune note ne modifie les résultats A1.</p></section>'+
 '</details><section class="card" id="tolkien-kullervo"><h3>Mars · L’Histoire de Kullervo — lecture essentielle</h3><p><strong>Dossier provisoire :</strong> lectures et activités préparatoires ; réception selon la charte à venir. Le dossier Arthur est prioritaire pour janvier.</p><p><strong>Problématique :</strong> '+esc(tolkien2027.kullervo.question)+'</p><p>Quatre semaines ; lecture en français, à ton rythme. Sources : '+links(['s12','s13','s15'])+'</p><button type="button" data-tolkien-reading-notebook="tolkien-kullervo">Ouvrir mon carnet Kullervo</button><details><summary>Calendrier de mars</summary><ol>'+tolkien2027.kullervo.weeks.map(([d,q])=>'<li><strong>'+esc(d)+'</strong> — '+esc(q)+'</li>').join('')+'</ol></details>'+tolkien2027.kullervo.sections.map(section=>'<h4>'+esc(section.title)+'</h4><p>'+esc(section.text)+'</p><p>Sources : '+links(section.refs)+'</p>').join('')+'<h4>Quiz de compréhension</h4>'+tolkien2027.kullervo.quiz.map((q,i)=>'<fieldset data-kullervo-quiz="'+i+'"><legend>'+esc(q.q)+'</legend>'+q.options.map((o,j)=>'<label class="quiz-option"><input type="radio" name="kullervo-q-'+i+'" value="'+j+'"> '+esc(o)+'</label>').join('')+'<button type="button" data-kullervo-check="'+i+'">Vérifier</button><p role="status" aria-live="polite"></p></fieldset>').join('')+'<h4>Séminaire · 20 points</h4><p>'+esc(tolkien2027.kullervo.seminar)+'</p><ul>'+tolkien2027.kullervo.rubric.map(r=>'<li>'+esc(r.label)+' : '+r.points+' points</li>').join('')+'</ul><button type="button" data-tolkien-reading-notebook="tolkien-kullervo">Rédiger dans mon carnet Kullervo</button><details><summary>Corrigé indicatif</summary><p>'+esc(tolkien2027.kullervo.correction)+'</p></details></section>'+
 '<section class="card" id="tolkien-formation"><h3>Décembre · '+esc(tolkien2027.formation.title)+'</h3><p>Approfondissement facultatif, notamment pour la création d’univers de jeu de rôle. '+links(['s14'])+'</p><p>'+esc(tolkien2027.formation.question)+'</p><ol>'+tolkien2027.formation.steps.map(([t,d])=>'<li><strong>'+esc(t)+'</strong> — '+esc(d)+'</li>').join('')+'</ol><p><strong>Production :</strong> '+esc(tolkien2027.formation.deliverable)+'</p><p><strong>Autoévaluation :</strong> '+esc(tolkien2027.formation.check)+'</p><button type="button" data-tolkien-reading-notebook="tolkien-formation">Ouvrir mon carnet Formation</button></section>'+
 '<section class="card" id="tolkien-bibliographie"><h3>Bibliographie vérifiée et accès</h3><p>Des liens externes documentent les points essentiels. Les textes modernes et traductions protégés ne sont pas reproduits. Pour les ouvrages, privilégie l’emprunt ou une édition autorisée.</p><ol>'+source.map(s=>'<li id="tolkien-source-'+esc(s.id)+'"><strong>'+esc(s.id.toUpperCase())+' · '+esc(s.author)+'</strong> — <a href="'+esc(s.url)+'" target="_blank" rel="noopener noreferrer">'+esc(s.title)+'</a> ('+esc(s.year)+'). '+esc(s.role)+'<br><small>'+esc(s.language)+' · '+esc(s.access)+' · '+esc(s.rights)+' · consulté le '+esc(s.checked)+'</small></li>').join('')+'</ol><p>Contrôle éditorial : notices et présentation officielles consultées ; les citations textuelles et numéros de page ne sont pas inventés. Le contenu ne constitue pas un enseignement universitaire accrédité. Les dossiers existants restent en audit d’excellence ; les trois autres séminaires saisonniers de 2027 restent à rédiger.</p></section>';
 for(const link of v.querySelectorAll('a[href^="#tolkien-"]'))link.addEventListener('click',event=>{
   const target=document.getElementById(link.getAttribute('href').slice(1));
   if(target){event.preventDefault();jumpToStudySection(target.id);}
 });
 v.querySelector('[data-tolkien-return]').onclick=()=>showCourse(allStudyCourses().find(course=>course.key==='litterature'));
 const select=v.querySelector('#tolkien-reading-status'),msg=v.querySelector('#tolkien-save-status');
 select.onchange=()=>{
   const fresh=literaryState(),previous=literaryEntry(fresh,book);
   const next={...fresh,entries:{...fresh.entries,[book]:{...previous,status:select.value}}};
   if(persistLiterary(next)){msg.textContent='État de lecture enregistré.';const library=v.querySelector('[data-tolkien-read="tolkien-arthur"]');if(library)library.value=select.value;}
   else{select.value=previous.status;msg.textContent='Enregistrement impossible, état précédent conservé.';}
 };
 bindTolkienLibrary();
 v.querySelector('[data-tolkien-native]').onclick=()=>showLesson(tolkienArthurCourse(),0);
 for(const b of v.querySelectorAll('[data-tolkien-notebook]'))b.onclick=()=>openSubjectNotebook('Littérature',book);
 for(const b of v.querySelectorAll('[data-tolkien-reading-notebook]'))b.onclick=()=>openSubjectNotebook('Littérature',b.dataset.tolkienReadingNotebook);
 for(const b of v.querySelectorAll('[data-kullervo-check]'))b.onclick=()=>{
   const q=tolkien2027.kullervo.quiz[Number(b.dataset.kullervoCheck)],f=b.closest('fieldset'),choice=f.querySelector('input:checked'),feedback=f.querySelector('[role=status]');
   if(!choice){feedback.textContent='Choisis une réponse avant de vérifier.';return;}
   feedback.textContent=(Number(choice.value)===q.answer?'Bonne réponse. ':'À revoir. ')+q.why;
 };
 bindTolkienArthurStudy(a);
}
