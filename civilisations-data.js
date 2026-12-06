const civilisations = [
{
  "id": "evolution-humaine",
  "revision": 3,
  "questionMetadata": [
    {
      "kind": "quiz",
      "prompt": "Quel modèle décrit le mieux l’évolution humaine ?",
      "notionIds": [
        "Divergence des lignées",
        "Coexistence des lignées"
      ],
      "difficulty": "understanding",
      "remediation": "Relire Parentés et Chronologie indicative."
    }
  ],
  "revisionQuestions": [
    {
      "kind": "recall",
      "prompt": "Pourquoi la morphologie de Jebel Irhoud illustre-t-elle une évolution en mosaïque ?",
      "answer": "Une face relativement moderne coexiste avec une boîte crânienne plus allongée : les caractères évoluent à des rythmes différents.",
      "notionIds": [
        "Évolution en mosaïque"
      ],
      "difficulty": "understanding",
      "remediation": "Relire Jebel Irhoud : anatomie (Hublin et al., 2017)."
    },
    {
      "kind": "recall",
      "prompt": "Calculez le recouvrement des intervalles 315 000 ± 34 000 et 286 000 ± 32 000 ans. Que permet-il de conclure ?",
      "answer": "1. Thermoluminescence : 315 000 − 34 000 = 281 000 ; 315 000 + 34 000 = 349 000 ans. Intervalle : 281 000–349 000 ans.\n2. Dent (ESR/U) : 286 000 − 32 000 = 254 000 ; 286 000 + 32 000 = 318 000 ans. Intervalle : 254 000–318 000 ans.\n3. Recouvrement : prendre la plus grande borne inférieure (281 000) et la plus petite borne supérieure (318 000). La première est inférieure à la seconde : les intervalles se recouvrent sur 281 000–318 000 ans, soit 37 000 ans de largeur (318 000 − 281 000).\n4. Interprétation : ce recouvrement descriptif ne prouve ni une identité d’âge ni un accord statistique. La thermoluminescence date la dernière chauffe des silex ; l’autre estimation repose sur une dent. Le contexte stratigraphique relie les matériaux. Source : Richter et al. (2017), DOI 10.1038/nature22335.",
      "notionIds": [
        "Interprétation des datations"
      ],
      "difficulty": "application",
      "remediation": "Relire Jebel Irhoud : datation (Richter et al., 2017)."
    },
    {
      "kind": "recall",
      "prompt": "Pourquoi un chevauchement chronologique de deux lignées ne suffit-il pas à démontrer leur rencontre ?",
      "answer": "Il faut aussi établir une proximité géographique et, si possible, une preuve indépendante.",
      "notionIds": [
        "Coexistence des lignées",
        "Limites des preuves"
      ],
      "difficulty": "analysis",
      "remediation": "Relire Chronologie indicative."
    },
    {
      "kind": "recall",
      "prompt": "Que montrent les génomes anciens sur les relations entre Sapiens et Néandertal ?",
      "answer": "Ils documentent des échanges génétiques entre populations déjà différenciées.",
      "notionIds": [
        "Introgression"
      ],
      "difficulty": "understanding",
      "remediation": "Relire Populations et échanges (Green et al., 2010)."
    }
  ],
  "title": "L’évolution humaine : un arbre, non une échelle",
  "goal": "Expliquer divergence, coexistence et évolution en mosaïque ; interpréter deux datations.",
  "prerequisite": "Ce chapitre ouvre le cycle. Il suffit de savoir lire une frise et additionner ou soustraire des nombres. Les dates sont données en années avant le présent, en milliers d’années (ka) ou en millions d’années (Ma). Compter environ deux heures pour le cours et ses exemples, avant le TD et le séminaire.",
  "sections": [
    [
      "Parentés",
      "Un arbre de parenté se lit d’abord à ses bifurcations. Chacune représente une population ancestrale dont descendent plusieurs lignées. Une population est un ensemble d’individus appartenant à une même espèce à une époque donnée et liés par des relations de reproduction. Une lignée désigne ici une suite de populations reliées par la descendance. Lorsque deux branches se différencient au fil des générations, on parle de divergence. Le dessin résume une histoire de populations, souvent graduelle, par une bifurcation commode.\n\nDans le schéma Humains, chimpanzés et bonobos proposé dans le chapitre, pars des deux extrémités « chimpanzés » et « bonobos », puis remonte jusqu’à leur première jonction. Remonte ensuite depuis cette jonction vers celle qui relie aussi les humains. La première jonction est plus récente que la seconde. Voilà ce que signifie ici « plus proches parents » : un ancêtre commun plus récent. Si on fait pivoter un embranchement et que les noms changent de place sur la page, les jonctions restent les mêmes. Une espèce de chimpanzé actuelle représente donc une branche cousine de la nôtre. [9]\n\nComparer les branches demande de comparer des caractères, c’est-à-dire des traits observables comme la forme d’une dent ou la courbure d’un os, et de chercher ensemble ceux qu’explique une descendance commune. L’ancienneté d’un fossile en fait un témoin précieux, mais sa place parmi les branches demande une étude à part. Le crâne de Toumaï, décrit au Tchad par Brunet et ses collègues, situe ainsi un débat sur les premiers hominines, le groupe qui rassemble les humains et les formes fossiles plus proches de nous que des chimpanzés actuels. À lui seul, ce spécimen ne permet pas de désigner un ancêtre direct. [1, 7]"
    ],
    [
      "Les preuves",
      "Une mandibule est l’os de la mâchoire inférieure. En étudier les dents permet de comparer des formes et des dimensions entre spécimens. Un silex taillé renseigne d’abord sur des gestes techniques. Quant à l’ADN ancien, quand il est suffisamment conservé, il permet de comparer des fragments hérités et d’éprouver des hypothèses de parenté. Chacun de ces indices répond ainsi à une question différente. La difficulté consiste à savoir quand on peut les rapporter à la même population.\n\nPrenons l’exemple de deux objets trouvés dans une même couche, des fragments d’os et un outil. Avant de conclure que l’individu dont viennent les os a utilisé cet outil, demandons-nous comment les objets se sont retrouvés là. Un seul dépôt peu remanié peut rendre plausible une association. Un dépôt où l’eau a déplacé des fragments de plusieurs épisodes affaiblit ce rapprochement. L’examen des couches et de leurs relations s’appelle la stratigraphie. L’étude de ce qui arrive aux restes entre la mort et leur découverte s’appelle la taphonomie. Ces deux enquêtes changent la conclusion que l’on peut tirer des mêmes objets. [4]\n\nMême une fouille bien conduite travaille sur une archive incomplète. Certaines matières, certains milieux et certains sites laissent plus de traces que d’autres. Si l’ADN manque dans un échantillon, une première question est de savoir s’il aurait pu se conserver et être récupéré. Cette étape permet de distinguer absence de preuve et preuve d’absence."
    ],
    [
      "Chronologie indicative",
      "Une frise répond à la question « quand ces formes sont-elles attestées ? ». Une barre va ici de l’âge fossile ancien à l’âge fossile récent retenu. Elle ne contient pas les dates de tous les individus ayant vécu entre les deux. Dans la frise du cours, 1 Ma représente un million d’années, soit 1 000 ka. L’extrémité 0 désigne le présent. Les bornes arrondies dépendent des découvertes et des classifications qui les rattachent à un groupe. [7]\n\nUtilisons le zoom sur le dernier million d’années. La barre de Néandertal couvre approximativement 400 à 40 ka, celle des fossiles attribués à Sapiens atteint environ 300 ka vers le passé. Pour trouver la partie commune, on peut avancer depuis l’âge le plus ancien jusqu’à ce que les deux barres soient présentes, à environ 300 ka. On cesse de les voir ensemble vers 40 ka. Les deux ensembles sont donc attestés pendant une partie des mêmes périodes. Le scénario où chaque lignée disparaît avant que la suivante apparaisse est incompatible avec cette lecture.\n\nReste à savoir ce que « coexister » signifie. Au sens de la frise, les groupes peuvent vivre aux mêmes époques tout en étant éloignés. Établir une rencontre demanderait des traces à des dates et dans des lieux compatibles, puis un indice d’interaction. De même, la position d’une barre au-dessus d’une autre ne donne aucune filiation. La sélection des taxons sur la frise permet d’éprouver cette distinction en changeant de paire."
    ],
    [
      "Jebel Irhoud : anatomie",
      "Si tous les caractères associés à notre anatomie avaient pris leur forme actuelle au même moment, des fossiles anciens devraient présenter les traits attendus ensemble. Les spécimens de Jebel Irhoud déplacent le problème. Au Maroc, Hublin et ses collègues ont comparé séparément la géométrie de la face et celle de la boîte crânienne, la partie osseuse qui entoure le cerveau. La face de ces fossiles ressemble, sur plusieurs aspects, à celle de Sapiens récents. La boîte crânienne reste plus allongée que la forme généralement globulaire, c’est-à-dire plus arrondie, des humains actuels. [3]\n\nReprenons le cartel du début du chapitre. Son hypothèse prédit que les deux régions présentent ensemble les mêmes affinités avec les humains actuels. La comparaison donne deux résultats différents. Cette combinaison permet de comprendre l’évolution en mosaïque : des régions anatomiques ou des caractères peuvent se transformer à des rythmes et à des moments différents. Ce raisonnement ne mesure pas à quelle vitesse chaque région a changé. Il faudrait pour cela davantage de populations échantillonnées à des dates différentes. Le schéma du cours aide à repérer les formes, puis la publication précise comment elles ont été comparées. [3]\n\nL’attribution des fossiles à une phase ancienne de Sapiens est une interprétation construite à partir de ces comparaisons. Elle peut être discutée à la lumière du nombre de spécimens et du choix des groupes comparés. En 2018, un correctif a notamment rectifié des pourcentages portés sur les axes de la figure 3a et la numérotation de spécimens de Qafzeh. Il porte sur la comparaison anatomique. Pour examiner l’âge des restes, il faut ouvrir un autre dossier. [3, 4, 8]"
    ],
    [
      "Jebel Irhoud : datation",
      "Dater un objet revient à identifier un événement qui a laissé un signal mesurable. Dans les silex, une chauffe suffisante remet à zéro le signal que la thermoluminescence permet d’estimer. La mesure donne donc le temps écoulé depuis cette chauffe. Pour les silex de la couche 7 de Jebel Irhoud, Richter et ses collègues obtiennent une moyenne pondérée de 315 ± 34 ka. Le poids donne davantage d’influence à une mesure plus précise dans le calcul de la moyenne. L’étude exprime l’incertitude totale à un écart-type, une mesure de dispersion. Le lien avec les nouveaux fossiles repose sur le contexte de la couche. [4]\n\nLa seconde estimation, 286 ± 32 ka, provient d’une dent de la mandibule Irhoud 3, découverte lors de fouilles anciennes. La résonance de spin électronique (ESR) permet d’évaluer la dose de rayonnement accumulée par l’émail. Pour relier cette dose à un âge, il faut estimer son rythme d’accumulation. Les mesures sur les séries de l’uranium aident à examiner quand la dent a absorbé de l’uranium, qui contribue à la dose. Le résultat cité suppose une absorption rapide, puis un système fermé. Les auteurs comparent aussi une absorption continue. La position exacte de cette mandibule dans la stratigraphie n’est pas connue. [4]\n\nPour voir comment comparer deux résultats écrits sous la forme « âge ± incertitude », prenons deux dates fictives, 100 ± 10 ka et 108 ± 6 ka. En soustrayant puis en ajoutant l’incertitude de la première, on obtient 90 et 110 ka. La seconde donne 102 et 114 ka. À 101 ka, seule la première fourchette est présente. De 102 à 110 ka, les deux y sont. Au-delà de 110 ka, seule la seconde demeure. Le recouvrement est donc 102–110 ka. Le tableau d’Irhoud applique la même opération à des données publiées.\n\nCette intersection est descriptive. Elle ne constitue pas un test statistique et elle ne date ni une naissance ni l’apparition d’une espèce. Pour discuter ensemble ces âges, il faut encore vérifier ce que chaque mesure date, comment l’incertitude est construite et ce qui relie les objets à la fouille. Un âge peut également jouer le rôle d’une borne. À Omo Kibish, en Éthiopie, Vidal et ses collègues ont associé les cendres déposées au-dessus du fossile Omo I à une éruption estimée à 233 ± 22 ka. Puisque le niveau fossilifère précède ce dépôt, l’âge de l’éruption contraint l’âge minimal du fossile. [6]"
    ],
    [
      "Populations et échanges",
      "Jusqu’ici, les comparaisons ont servi à distinguer des branches et à les placer dans le temps. Les génomes anciens permettent aussi de demander si certaines de ces branches se sont rencontrées. Un génome est l’ensemble de l’information portée par l’ADN d’un individu. Pour rechercher un lien, on peut comparer des variantes, c’est-à-dire les différentes versions d’un même segment, dans plusieurs génomes.\n\nGreen et ses collègues ont constaté que le génome néandertalien étudié partageait davantage de variantes avec les humains actuels d’Eurasie de leur échantillon qu’avec les humains actuels d’Afrique subsaharienne de leur échantillon. Ils ont interprété ce déséquilibre comme un indice de transmission génétique entre Néandertaliens et ancêtres de populations non africaines. Un génome est plus informatif ici qu’une simple paire de barres qui se chevauchent sur la frise. Dans un autre dossier, l’ADN de l’individu de Denisova 11 permet à Slon et ses collègues de conclure que sa mère était néandertalienne et son père denisovien. Un tel individu atteste une rencontre et une descendance. La part de ces échanges dans les générations ultérieures demande d’autres données. [2, 5]\n\nLorsque des variantes passent d’un groupe à l’autre par croisement puis restent dans la descendance, on parle d’introgression. L’arbre rappelle la divergence des populations, et des liens entre certaines branches représentent les échanges. Cette image à deux traits évite d’imaginer des lignées isolées en permanence. Elle prépare aussi une question de recherche : comment répartir l’origine de Sapiens entre plusieurs populations africaines ? Irhoud et Omo situent des témoins dans des régions distinctes. Les comparer renseigne les variations anciennes et les lacunes du registre fossile. Les deux sites ne suffisent pas à établir la part de chaque région ni une localité unique d’origine. [2, 3, 5, 6]"
    ],
    [
      "Glossaire",
      "La phylogénie étudie les relations évolutives entre lignées. La divergence décrit leur différenciation depuis une population ancestrale. La coexistence indique que des groupes sont attestés pendant une partie de la même période. Ces notions répondent à trois questions différentes : qui est apparenté, comment les lignées se sont différenciées et quand elles ont vécu.\n\nEn fouille, la stratigraphie examine les couches et la taphonomie l’histoire des restes. L’évolution en mosaïque décrit des caractères qui ne changent pas au même rythme ou au même moment. L’introgression décrit un transfert génétique transmis au-delà du croisement initial. Reviens à la section correspondante si tu hésites entre le signal observé et ce qu’il permet d’inférer."
    ],
    [
      "Synthèse",
      "Retrouvons les trois questions qui ont guidé l’enquête. Pour la parenté, remonter jusqu’à une bifurcation permet de comparer des ancêtres communs. Pour la coexistence, lire une frise permet d’établir un recouvrement chronologique. Pour les échanges, certaines données génétiques permettent de relier des groupes déjà différenciés. Chacune de ces conclusions repose sur un type de preuve et a sa propre portée.\n\nÀ Jebel Irhoud, j’examinerais d’abord ce qui a été comparé pour attribuer les fossiles. J’identifierais ensuite ce que datent le silex et la dent avant de rapprocher les deux valeurs. Cette séparation explique à la fois la force du dossier et ses limites. Elle donne une méthode réutilisable dès qu’un cartel ou un article présente un nouvel âge comme une histoire entière."
    ]
  ],
  "diagram": [
    "Jebel Irhoud · Deux matériaux, deux estimations. Calcul à partir de Richter et al. (2017), tableau 1 et méthodes [4]",
    [
      "Méthode",
      "Estimation (ans)",
      "Intervalle (ans)"
    ],
    [
      [
        "Thermoluminescence",
        "315 000 ± 34 000",
        "281 000–349 000"
      ],
      [
        "Dent : ESR/U",
        "286 000 ± 32 000",
        "254 000–318 000"
      ]
    ]
  ],
  "dossier": "Deux notices intégrées : Hublin et ses collègues décrivent une face relativement moderne associée à une boîte crânienne allongée [3]. Richter et ses collègues datent les silex chauffés associés aux fossiles, avec une estimation de 315 000 ± 34 000 ans [4]. Classez les observations selon qu’elles éclairent l’attribution anatomique ou la datation. Les articles originaux prolongent l’exercice.",
  "activity": "Compare les estimations de Richter et ses collègues. Les silex chauffés de la couche 7 donnent 315 000 ± 34 000 ans et la dent d’Irhoud 3 donne 286 000 ± 32 000 ans. Calcule les deux intervalles, leurs bornes communes et la largeur du recouvrement. Indique ensuite ce que date le silex, ce que suppose le calcul de l’âge de la dent et pourquoi ces éléments ne suffisent pas à fixer un lieu unique d’origine de Sapiens. Atelier complémentaire : résume dans un tableau le matériau, l’événement ou le signal mesuré, l’intervalle et la limite de chaque méthode. Termine par une phrase qui distingue compatibilité descriptive et identité d’âge.",
  "correction": "Pour les silex, on calcule 315 000 − 34 000 = 281 000 et 315 000 + 34 000 = 349 000 ans. Pour la dent, 286 000 − 32 000 = 254 000 et 286 000 + 32 000 = 318 000 ans. Le premier âge commun est 281 000, le plus grand des deux débuts numériques. Le dernier est 318 000, le plus petit des deux fins. L’intervalle commun mesure 318 000 − 281 000 = 37 000 ans. L’intervalle formé par les bornes les plus éloignées mélangerait des âges qui ne sont jamais communs aux deux estimations.\n\nLes silex donnent l’âge de la dernière chauffe suffisante. Ils éclairent l’âge des nouveaux restes par leur association dans la couche. La dent renseigne un autre signal et le calcul dépend de l’absorption de l’uranium. Les deux estimations situent des témoins du registre fossile. L’identité de leur âge, l’accord statistique des mesures et l’origine géographique unique d’une espèce demanderaient d’autres démonstrations.\n\nTableau attendu : silex, thermoluminescence et dernière chauffe, 281–349 ka, lien stratigraphique à établir ; dent, dose accumulée et modèle de captation rapide de l’uranium, 254–318 ka, position stratigraphique exacte inconnue pour Irhoud 3. Reprends la partie « Jebel Irhoud : datation » si tu as interprété le recouvrement comme une date commune démontrée.",
  "quiz": [
    "Quel modèle décrit le mieux l’évolution humaine ?",
    [
      "Une échelle de perfection",
      "Un arbre ramifié",
      "Une succession obligatoire"
    ],
    1,
    "Plusieurs lignées ont coexisté et parfois échangé des gènes."
  ],
  "seminar": "400 à 600 mots : Pourquoi l’évolution humaine ressemble-t-elle davantage à un arbre avec plusieurs branches qu’à une échelle dont les étapes se succèdent jusqu’à Homo sapiens ? Appuyez votre réponse sur un exemple du cours. Barème sur 20 : exactitude 6, parentés 5, preuves 5, argumentation 4. Corpus : Jebel Irhoud et génomes anciens du cours.",
  "review": "J+2 : définir divergence et mosaïque. J+7 : expliquer les deux datations et leurs limites. J+30 : reconstruire une chronologie et expliquer les échanges génétiques.",
  "sources": [
    [
      "Brunet et al.",
      "A new hominid from the Upper Miocene of Chad, Central Africa",
      "2002",
      "https://doi.org/10.1038/nature00879",
      "Comparer la description du crâne de Toumaï à la question distincte de sa place parmi les hominines.",
      "anglais",
      "06/12/2026"
    ],
    [
      "Green et al.",
      "A Draft Sequence of the Neandertal Genome",
      "2010",
      "https://doi.org/10.1126/science.1188021",
      "Lire le raisonnement qui relie un partage asymétrique de variantes à l’hypothèse d’un flux génétique.",
      "anglais",
      "06/12/2026"
    ],
    [
      "Hublin et al.",
      "New fossils from Jebel Irhoud, Morocco and the pan-African origin of Homo sapiens",
      "2017",
      "https://doi.org/10.1038/nature22336",
      "Examiner les comparaisons de la face et de la boîte crânienne et la portée de l’attribution des fossiles.",
      "anglais",
      "06/12/2026"
    ],
    [
      "Richter et al.",
      "The age of the hominin fossils from Jebel Irhoud, Morocco, and the origins of the Middle Stone Age",
      "2017",
      "https://doi.org/10.1038/nature22335",
      "Lire le tableau 1 et les méthodes pour distinguer l’âge de chauffe et les deux hypothèses d’absorption de l’uranium.",
      "anglais",
      "06/12/2026"
    ],
    [
      "Slon et al.",
      "The genome of the offspring of a Neanderthal mother and a Denisovan father",
      "2018",
      "https://doi.org/10.1038/s41586-018-0455-x",
      "Voir comment le génome de Denisova 11 renseigne les ascendances maternelle et paternelle.",
      "anglais",
      "06/12/2026"
    ],
    [
      "Vidal et al.",
      "Age of the oldest known Homo sapiens from eastern Africa",
      "2022",
      "https://doi.org/10.1038/s41586-021-04275-8",
      "Vérifier dans la figure stratigraphique pourquoi une cendre au-dessus du fossile contraint son âge minimal.",
      "anglais",
      "06/12/2026"
    ],
    [
      "Smithsonian Institution",
      "Human Family Tree",
      "s.d.",
      "https://humanorigins.si.edu/evidence/human-family-tree",
      "Lire les barres chronologiques et leurs limites comme outil de repérage des fossiles.",
      "anglais",
      "06/12/2026"
    ],
    [
      "Hublin et al.",
      "Author Correction · New fossils from Jebel Irhoud",
      "2018",
      "https://doi.org/10.1038/s41586-018-0166-3",
      "Vérifier la rectification des axes de la figure 3a et des numéros des fossiles de Qafzeh.",
      "anglais",
      "06/12/2026"
    ],
    [
      "Prüfer et al.",
      "The bonobo genome compared with the chimpanzee and human genomes",
      "2012",
      "https://doi.org/10.1038/nature11128",
      "Lire la comparaison des génomes pour situer les bifurcations entre humains, chimpanzés et bonobos.",
      "anglais",
      "06/12/2026"
    ]
  ],
  "overview": "<p>Une face et une boîte crânienne donnent-elles toujours la même réponse quand on interroge un fossile sur ses origines ? À Jebel Irhoud, les chercheurs ont dû examiner séparément la forme des os, le contexte de fouille et le signal laissé dans les matériaux. Ce chapitre reprend le chemin de leur enquête. Une même méthode aidera à lire une frise, comparer deux datations et comprendre où les génomes ajoutent une preuve de rencontre.</p>",
  "glossary": [
    [
      "Phylogénie",
      "Relations évolutives entre lignées et étude de ces relations."
    ],
    [
      "Divergence",
      "Différenciation de lignées issues d’une population ancestrale."
    ],
    [
      "Coexistence",
      "Attestation de plusieurs groupes durant une partie des mêmes périodes."
    ],
    [
      "Stratigraphie",
      "Étude des couches, de leur disposition et de leurs relations."
    ],
    [
      "Taphonomie",
      "Étude de l’histoire des restes entre la mort et leur découverte."
    ],
    [
      "Évolution en mosaïque",
      "Transformation de caractères à des rythmes ou à des moments différents."
    ],
    [
      "Introgression",
      "Transmission durable de variantes entre populations par croisement et descendance."
    ]
  ],
  "correctionAfterAttempt": true
},
{
  "id": "migrations-humaines",
  "revision": 3,
  "quizComplement": [
    [
      "Combien valent 1,78 Ma en ka, sachant que 1 Ma = 1 000 ka ?",
      [
        "178 ka",
        "1 780 ka",
        "17 800 ka"
      ],
      1,
      "On multiplie 1,78 par 1 000. On change d’unité en conservant le même âge.",
      1
    ],
    [
      "À Dmanisi, les outils des niveaux anciens précèdent les couches à fossiles. Quelle preuve soutient la présence la plus ancienne décrite ici ?",
      [
        "Les outils en contexte",
        "Le seul volume du crâne D4500",
        "La datation de White Sands"
      ],
      0,
      "L’occupation ancienne est inférée à partir des outils et de leur place dans les couches datées. Les fossiles renseignent des niveaux ultérieurs.",
      1
    ],
    [
      "À Madjedbebe, l’OSL porte sur des grains du dépôt. Quelle vérification relie l’âge mesuré à une occupation ?",
      [
        "Identifier l’embarcation",
        "Compter les sites du continent",
        "Établir l’association des objets avec le sable daté"
      ],
      2,
      "L’OSL renseigne les grains. Stratigraphie et remontages permettent d’évaluer si les objets se trouvent dans leur contexte de dépôt.",
      4
    ],
    [
      "Les premières dates de White Sands reposent sur des graines aquatiques susceptibles d’incorporer du carbone ancien. Quel contrôle teste directement cette difficulté ?",
      [
        "Dater une autre graine du même ensemble uniquement",
        "Comparer avec du pollen terrestre et la luminescence des sédiments",
        "Tracer deux itinéraires possibles"
      ],
      1,
      "Les deux contrôles portent sur d’autres matériaux et dépendent de biais différents. Ils éprouvent l’hypothèse d’un âge artificiellement augmenté par le carbone des graines.",
      5
    ]
  ],
    "revisionQuestions": [{"kind":"recall","prompt":"Convertissez 1,85–1,78 Ma en ka et expliquez ce que cette datation établit.","answer":"1. 1 Ma=1000 ka.\n2. 1,85×1000=1850 ka ; 1,78×1000=1780 ka.\n3. La borne 1850 ka est la plus ancienne.\n4. Les outils attestent une occupation locale dans les couches concernées, non la date du premier départ d’Afrique ni un itinéraire précis.","notionIds":["Datation et dispersion"],"difficulty":"application","remediation":"Dmanisi : premiers Homo en Eurasie"}],
  "title": "Les premières migrations humaines",
  "goal": "Distinguer dispersions du genre Homo et de Sapiens ; comparer quatre dossiers datés ; argumenter sur les limites des preuves.",
  "prerequisite": "Repères facultatifs, sans obligation de suivre les cours précédents : Leçon 1. Rappel : une trace date un lieu et un événement précis. 1 Ma = 1 000 ka. Pour comparer des âges, convertissez d’abord les unités.",
  "sections": [
    [
      "Une histoire de populations",
      "Sur une carte de la préhistoire, quelques points séparés par des océans invitent à tracer des flèches. Pourtant, que sait-on entre deux points ? À Dmanisi, en Géorgie, les fouilles placent des occupations beaucoup plus anciennes que les populations dont on parle à Misliya, au Levant. La distance entre les deux sites est mesurable. Les relier par le même voyage confondrait des groupes et des événements séparés par plus d’un million d’années.\n\nUne dispersion est l’extension géographique de populations au fil des générations. Une occupation indique que des humains ont laissé une trace en un lieu. Pour passer de ce constat à un trajet, il faut relier des indices répartis dans l’espace et le temps. Pour démontrer une filiation, il faut encore des données de parenté. Nous allons interroger quatre points avec la même question : quel événement a laissé la trace, et jusqu’où cette trace autorise-t-elle à remonter ?"
    ],
    [
      "Dmanisi : premiers Homo en Eurasie",
      "Dans les niveaux anciens de Dmanisi, l’étude de Ferring et ses collègues place des occupations entre 1,85 et 1,78 Ma. La chronologie fait notamment appel au paléomagnétisme, qui rapproche la polarité magnétique de dépôts de la succession connue des inversions du champ terrestre. Les outils de ces niveaux témoignent d’occupations antérieures aux couches à fossiles humains, situées vers 1,77 Ma. Il faut donc distinguer présence attestée par des objets et découverte de restes humains. [1, 2]\n\nMa signifie million d’années, ka millier d’années. Pour exprimer 1,78 Ma en ka, on multiplie le nombre de millions par mille, soit 1 780 ka. La valeur de 1,85 Ma devient de même 1 850 ka. Ces bornes situent les occupations étudiées. Pour rechercher une première sortie d’Afrique, il faudrait des indices antérieurs et une comparaison régionale, puisque l’existence du site suppose déjà des déplacements."
    ],
    [
      "Le crâne D4500",
      "Un crâne et une mandibule peuvent renseigner la diversité de la population locale. Le crâne D4500, associé à la mandibule D2600, a une capacité endocrânienne d’environ 546 cm³, qui estime le volume de la cavité occupée par le cerveau. Avec les autres crânes du gisement, il pose une question de classification. Les différences observées pourraient-elles relever de la variabilité au sein d’une même population ? Les auteurs envisagent, plus largement, une seule lignée pour plusieurs fossiles attribués aux premiers Homo. Leurs mesures sont une observation. L’étendue de la lignée proposée est une interprétation qu’il faut encore confronter à d’autres séries. [3]\n\nLa présence de fossiles de petit volume endocrânien hors d’Afrique fragilise l’idée qu’un volume élevé était indispensable à la dispersion. Elle laisse ouvertes les réponses sur les itinéraires et les comportements qui l’ont rendue possible."
    ],
    [
      "Sapiens au Levant",
      "À Misliya, le maxillaire est attribué à Homo sapiens. L’équipe de Hershkovitz a proposé 177–194 ka en 2018. Sharp et Paces ont réexaminé les mesures uranium-thorium de croûtes calcitiques. Leur estimation de 60–70 ka est une proposition d’âge minimal tirée de ces croûtes. Ce nombre et l’intervalle publié pour le fossile ne datent donc pas exactement le même événement. Dans leur réponse, les premiers auteurs maintiennent une estimation proche de 185 ka en s’appuyant aussi sur d’autres indices, dont les silex chauffés. [4, 5, 9]\n\nPour lire le désaccord, relève d’abord la nature de chaque matériau. Demande ensuite s’il est plus ancien, contemporain ou plus récent que l’événement recherché. Une plage numérique étroite renseigne peu sur la présence humaine si le rapport entre le matériau et le fossile reste discuté."
    ],
    [
      "Sahul",
      "Lorsque le niveau marin était plus bas, l’Australie et la Nouvelle-Guinée formaient le Sahul. Plusieurs passages maritimes restaient à franchir depuis l’Asie du Sud-Est. Ce contexte explique pourquoi une occupation ancienne du Sahul soulève une question sur les traversées. Il laisse une marge importante entre les passages physiquement possibles et une route démontrée.\n\nÀ Madjedbebe, Clarkson et ses collègues proposent une occupation remontant à environ 65 ka. La luminescence stimulée optiquement, ou OSL, estime le temps écoulé depuis la dernière exposition à la lumière qui a suffisamment remis à zéro le signal de grains minéraux. Ici, le matériau daté est le dépôt sableux. Pour associer cet âge aux objets, les auteurs discutent les couches et les remontages de fragments. D’autres travaux interrogent le déplacement possible des objets. Ce débat change la force du lien entre un âge du sédiment et une occupation. [6, 10]"
    ],
    [
      "Amériques",
      "À White Sands, des empreintes humaines sont associées à des niveaux situés vers 23–21 ka. Une première chronologie utilisait des graines de plantes aquatiques. Certaines plantes incorporent du carbone provenant de réservoirs plus anciens. Leur âge radiocarbone peut donc paraître trop élevé pour le moment où elles ont poussé.\n\nLes chercheurs ont soumis l’estimation à des contrôles sur du pollen terrestre et par luminescence des sédiments. La convergence renforce l’âge proposé parce que les mesures dépendent de matériaux et de biais différents. On peut ainsi défendre une présence près de White Sands au cours de cette période. La région d’origine des marcheurs et leur itinéraire relèvent d’autres preuves. [7, 8]"
    ],
    [
      "Méthodes et limites",
      "Compare Dmanisi et White Sands. Dans le premier dossier, les outils attestent une activité humaine et la chronologie porte sur les couches anciennes. Dans le second, les empreintes attestent le passage de personnes et plusieurs mesures situent les dépôts auxquels elles sont associées. Pour chaque dossier, la preuve de présence et la mesure d’âge sont deux étapes à raccorder.\n\nSur la carte du cours, associe à chaque point un âge, une trace et un événement daté. Un intervalle comme 177–194 ka se lit avec 194 ka du côté le plus ancien. Les distances et les âges donnent une chronologie des preuves disponibles. Une flèche d’itinéraire demanderait des données entre les points et une raison de retenir ce passage plutôt qu’un autre."
    ],
    [
      "Glossaire",
      "Dispersion : extension géographique d'une population. Sahul : continent réunissant Australie et Nouvelle-Guinée en période de bas niveau marin. Taphonomie : transformations des vestiges. Effet réservoir : biais lié à du carbone ancien. OSL : luminescence stimulée optiquement. Ma : million d'années ; ka : millier d'années."
    ],
    [
      "Synthèse",
      "Le raisonnement part d’un objet, d’un fossile ou d’une empreinte. Il situe son contexte, explique la mesure et établit le lien avec une présence locale. Fixer un trajet, une continuité ou une parenté demande ensuite un autre dossier. Le prochain chapitre utilise la même démarche à une autre échelle : celle des déplacements autour de lieux de séjour."
    ]
  ],
  "diagram": [
    "Chronologie comparée : dates proposées, non dates des premières arrivées absolues",
    [
      "Site",
      "Âge",
      "Nature de la preuve"
    ],
    [
      [
        "Dmanisi",
        "1,80–1,76 Ma",
        "Outils, fossiles, stratigraphie"
      ],
      [
        "Misliya",
        "194–177 ka (discuté)",
        "Maxillaire"
      ],
      [
        "Madjedbebe",
        "65 ka (discuté)",
        "Outils, sédiments"
      ],
      [
        "White Sands",
        "23–21 ka",
        "Empreintes, pollen, sédiments"
      ]
    ]
  ],
  "dossier": "Atlas documentaire : figure 1 et coupes de Ferring [1], crâne D4500/D2600 décrit dans [3], figures de fouille de Madjedbebe [6], données originales White Sands [8, CC0]. Suivre les liens bibliographiques ; aucune reproduction photographique locale. Comparer objet, contexte, méthode et incertitude. Les résumés sont accessibles ; certains articles complets peuvent être restreints.",
  "activity": "1. Convertir 1,80 Ma en ka. 2. Comparer l'intervalle de Misliya et celui de White Sands. 3. Expliquer pourquoi dater des graines aquatiques peut biaiser l'âge. 4. Concevoir une carte avec quatre sites ponctuels, sans transformer les sites en étapes obligatoires d'un itinéraire.\n\nAtelier complémentaire : Construire une fiche pour chacun des quatre sites : preuve, méthode, âge et conclusion minimale. Indiquer une affirmation non démontrée.",
  "correction": "1. Convertir : 1 Ma = 1000 ka ; 1,80 × 1000 = 1800 ka.\n2. Misliya : 177–194 ka ; White Sands : 21–23 ka. Même la borne la plus récente de Misliya (177 ka) dépasse la borne ancienne de White Sands (23 ka). Cela compare des estimations de présence, non une filiation.\n3. Le carbone ancien incorporé par des plantes aquatiques peut donner un âge radiocarbone apparent trop élevé. Les datations de pollen terrestre et par luminescence apportent des contrôles distincts.\n4. Placer Dmanisi, Misliya, Madjedbebe et White Sands ; préciser pour chacun date, matériau et incertitude. Ne pas tracer une route démontrée entre eux.\n\nAtelier complémentaire : Dmanisi : occupation ancienne ; Misliya : présence attestée par un maxillaire attribué à Sapiens ; Madjedbebe : occupation proposée à 65 ka ; White Sands : empreintes et contrôles chronologiques. Aucun de ces dossiers ne suffit à reconstruire une route complète.",
  "quiz": [
    "Que démontre une occupation datée ?",
    [
      "La route exacte suivie",
      "Une présence humaine locale à cette époque",
      "La filiation directe avec les habitants actuels"
    ],
    1,
    "Une occupation est une preuve locale, non une généalogie ni un itinéraire."
  ],
  "seminar": "500–700 mots : les dispersions humaines exigeaient-elles des innovations anatomiques ou techniques particulières ? Mobiliser Dmanisi et deux autres sites. Barème /20 : données 6, méthodes 5, critique 5, argumentation 4.",
  "review": "J+2 : distinguer Homo et Sapiens, Ma et ka. J+7 : restituer les quatre sites et leurs preuves. J+30 : expliquer le débat de Misliya et l'effet réservoir. Flashcards : D4500 → 546 cm³ ; Sahul → Australie et Nouvelle-Guinée ; OSL → dernière remise à zéro suffisante du signal par la lumière ; présence → pas filiation ; White Sands → empreintes ; Misliya → âge discuté.",
  "sources": [
    [
      "Ferring et al.",
      "Earliest human occupations at Dmanisi (Georgian Caucasus) dated to 1.85–1.78 Ma",
      "2011",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC3127884/",
      "Article intégral, stratigraphie et figures ; droits de reproduction non vérifiés",
      "anglais"
    ],
    [
      "Tappen et al.",
      "Life and death at Dmanisi, Georgia: Taphonomic signals from the fossil mammals",
      "2022",
      "https://www.sciencedirect.com/science/article/pii/S0047248422001099",
      "Chronologie et taphonomie ; accès variable",
      "anglais"
    ],
    [
      "Lordkipanidze et al.",
      "A complete skull from Dmanisi, Georgia, and the evolutionary biology of early Homo",
      "2013",
      "https://pubmed.ncbi.nlm.nih.gov/24136960/",
      "Résumé, crâne D4500",
      "anglais"
    ],
    [
      "Hershkovitz et al.",
      "The earliest modern humans outside Africa",
      "2018",
      "https://pubmed.ncbi.nlm.nih.gov/29371468/",
      "Datation proposée de Misliya",
      "anglais"
    ],
    [
      "Sharp et Paces",
      "Comment on The earliest modern humans outside Africa",
      "2018",
      "https://www.usgs.gov/publications/comment-earliest-modern-humans-outside-africa",
      "Critique de la datation",
      "anglais"
    ],
    [
      "Clarkson et al.",
      "Human occupation of northern Australia by 65,000 years ago",
      "2017",
      "https://www.nature.com/articles/nature22968",
      "Madjedbebe, figures et datations",
      "anglais"
    ],
    [
      "Pigati et al.",
      "Independent age estimates resolve the controversy of ancient human footprints at White Sands",
      "2023",
      "https://www.usgs.gov/publications/independent-age-estimates-resolve-controversy-ancient-human-footprints-white-sands",
      "Datations indépendantes",
      "anglais"
    ],
    [
      "Pigati et al., USGS",
      "Data release for Independent age estimates resolve the controversy of ancient human footprints at White Sands",
      "2023",
      "https://doi.org/10.5066/P9E36U4B",
      "Données CC0 ; consultation 27/11/2026",
      "anglais"
    ],
    ["Hershkovitz et al.", "Response to Comment on The earliest modern humans outside Africa", "2018", "https://openresearch-repository.anu.edu.au/items/268d20bb-998e-45e7-8e46-16661e113ddd", "Réponse scientifique ; résumé ANU consulté le 02/12/2026, texte intégral restreint dans ce dépôt", "anglais"],
    ["O’Connell et al.", "When did Homo sapiens first reach Southeast Asia and Sahul?", "2018", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6112744/", "Discussion du contexte et de l’association des artefacts à Madjedbebe", "anglais"]
  ],
  "overview": "<p><strong>Introduction.</strong> Des outils en Géorgie, une mâchoire au Levant, des sédiments dans le Sahul et des empreintes au Nouveau-Mexique offrent quatre façons d’attester une présence. Comment comparer des traces aussi différentes pour discuter d’une dispersion ? Pour chaque site, relevez le matériau daté, l’événement auquel il est relié et la portée de la conclusion.</p><p><strong>Passerelle facultative et approfondissement :</strong> Géographie : comparer les preuves de présence et les itinéraires hypothétiques.</p>"
},
  {
  "id": "mobilites",
  "revision": 3,
  "quizComplement": [
    [
      "Des foyers quittent la vallée pour vivre en altitude. Deux personnes vont ensuite chercher de la pierre et reviennent au camp. Quel déplacement est logistique ?",
      [
        "La sortie de collecte avec retour",
        "Le déplacement initial de la résidence",
        "Les deux au même sens"
      ],
      0,
      "La sortie se fait depuis un lieu de vie que les personnes rejoignent. Le premier trajet déplace le lieu de résidence.",
      1
    ],
    [
      "Des glands récoltés en automne peuvent être stockés puis grillés en hiver. Que renseigne un foyer où ils ont été grillés ?",
      [
        "La saison de la récolte à elle seule",
        "L’activité de grillage",
        "Le déplacement de tout le groupe"
      ],
      1,
      "Le foyer documente la transformation. Le stockage peut séparer dans le temps la récolte et la cuisson.",
      2
    ],
    [
      "Quatre dents sur dix sont attribuées à l’automne, et plusieurs dents peuvent provenir du même animal. Que vaut la proportion directement calculable ?",
      [
        "40 % des animaux",
        "60 % des animaux",
        "40 % des dents étudiées"
      ],
      2,
      "Le numérateur et le dénominateur comptent les dents. Pour calculer une proportion d’animaux, il faudrait identifier les individus distincts.",
      5
    ],
    [
      "Deux saisons de chasse sont attestées dans des couches mélangées. Quelle observation aiderait à tester une occupation continue ?",
      [
        "Des indices saisonniers indépendants dans une séquence de dépôts bien reliés",
        "La taille d’une pierre isolée",
        "Un foyer sans contexte"
      ],
      0,
      "Une séquence lisible permet de vérifier si les indices appartiennent au même épisode ou à plusieurs visites.",
      5
    ]
  ],
  "revisionQuestions": [{"kind":"recall","prompt":"Dix dents sont étudiées, quatre attribuées à l’automne. Calculez la proportion et discutez la résidence.","answer":"1. Diviser 4 par 10 : 0,4.\n2. Multiplier par 100 : 40 % des dents.\n3. Plusieurs dents peuvent appartenir au même animal ; ce n’est pas nécessairement 40 % des animaux.\n4. Des visites automnales répétées peuvent produire le même dépôt. Examiner les unités stratigraphiques et des indices saisonniers indépendants.","notionIds":["Mobilité saisonnière"],"difficulty":"analysis","remediation":"Comparer les preuves"}],
  "title": "Chasseurs-cueilleurs et mobilités",
  "goal": "Distinguer mobilité résidentielle et logistique, interpréter trois indices archéologiques et défendre une hypothèse réfutable.",
  "prerequisite": "Repères facultatifs, sans obligation de suivre les cours précédents : Les premières migrations humaines. Rappel : observer une réfection de mur et inférer la durée de résidence sont deux opérations distinctes.",
  "overview": "<p><strong>Introduction.</strong> Des foyers, des outils et des dents d’animaux révèlent des activités accomplies en des lieux et à des moments différents. Comment reconstituer la durée d’un séjour et distinguer un camp occupé longtemps d’un site revisité ? La leçon combine les échelles de mobilité de Binford et une étude archéologique de la saison de chasse à Hayonim.</p><p>Pourquoi se déplacer, pourquoi revenir, pourquoi rester ? Étude essentielle : 40 min ; parcours universitaire : 2 h ; recherche : 4 h.</p><p><strong>Passerelle facultative et approfondissement :</strong> Anthropologie et écologie : tester les hypothèses de mobilité saisonnière.</p>",
  "sections": [
    [
      "Habiter un territoire",
      "Un foyer et quelques os indiquent qu’une activité s’est déroulée à cet endroit. Ils permettent plus difficilement de dire qui y a dormi, à quelle saison et pendant combien de temps. Pour répondre, il faut quitter l’échelle de l’objet et envisager un territoire, avec des lieux de séjour, de prélèvement, de rencontre et de circulation.\n\nDes chasseurs-cueilleurs peuvent déplacer leur résidence ou effectuer des sorties depuis un point stable. Le régime alimentaire renseigne les ressources exploitées. Pour reconstruire la mobilité, on cherche où elles ont été prélevées, transportées et consommées. Des restes de gibier près d’un foyer pourraient provenir d’une chasse à distance."
    ],
    [
      "Deux échelles de mobilité",
      "Binford distingue deux échelles qui peuvent se combiner dans un même groupe. Lors d’un déplacement résidentiel, le lieu où vivent les personnes change. Une sortie logistique part d’un lieu de vie et le rejoint pour y rapporter une ressource ou y accomplir une tâche. [1]\n\nImagine des foyers quittant une vallée pour gagner un camp d’altitude. Ils changent de lieu de vie. Deux personnes vont ensuite chercher de la pierre et reviennent au camp. La seconde sortie ne crée pas une nouvelle résidence pour l’ensemble du groupe. L’archéologue peut retrouver beaucoup de déchets de taille sur le lieu du prélèvement et des objets finis au camp. Pour relier ces dépôts, il faudrait établir la provenance de la pierre et vérifier que les deux activités sont compatibles dans le temps."
    ],
    [
      "Calendriers et stockage",
      "Le calendrier des ressources est une première contrainte. Un groupe peut se rendre sur place quand une ressource est disponible, déplacer celle-ci vers un autre lieu, ou la stocker. Le stockage sépare la récolte de la consommation. Un reste trouvé dans un foyer d’hiver peut provenir d’un prélèvement automnal.\n\nAvant d’interpréter une couche, écris les moments possibles de prélèvement, d’apport et de dépôt. S’ils peuvent tomber à des saisons différentes, il faut préciser lequel est éclairé par chaque reste. Cette distinction permet de comparer un retour saisonnier et une occupation plus longue avec des provisions."
    ],
    [
      "Le Levant à la fin du Pléistocène",
      "Le Natoufien précède les premières sociétés agricoles du Levant. Des constructions durables et une économie qui exploite surtout des ressources sauvages peuvent coexister. La durée d’une occupation se discute par site et par phase. Un mur réparé atteste un entretien, mais une réparation pourrait avoir lieu au retour d’un groupe qui avait quitté le site.\n\nPour parler de séjours prolongés, rapproche les indices de plusieurs saisons de leur contexte de dépôt. La continuité des couches et de leurs surfaces aide à déterminer si ces indices appartiennent au même épisode. On peut alors examiner le cas de Hayonim, où l’indice saisonnier provient de la chasse."
    ],
    [
      "Étude originale : Hayonim",
      "À Hayonim, Lieberman étudie les couches du cément, le tissu qui recouvre la racine des dents de gazelles. Leur croissance varie au cours de l’année. L’état observé dans la dent peut servir à estimer la saison de mort. L’étude mobilise les saisons ainsi identifiées pour discuter une occupation étendue dans l’année. L’auteur précise dès l’introduction qu’il emploie la sédentarité au sens d’une occupation relativement longue sur plusieurs saisons avec modification du milieu. [2]\n\nPour passer de la gazelle au séjour humain, il faut un lien entre la mort, l’apport de l’animal et le dépôt des restes. Un ensemble plurisaisonnier peut provenir d’un séjour long ou de plusieurs visites réparties sur les saisons. Une couche issue de dépôts remaniés mélange parfois de tels épisodes. Le dossier invite donc à regarder comment les dents ont rejoint la couche étudiée."
    ],
    [
      "Comparer les preuves",
      "Prenons dix dents fictives dont quatre sont attribuées à l’automne. Le calcul 4 ÷ 10 donne 40 % des dents étudiées. Plusieurs dents pourraient provenir d’une seule gazelle. Le dénominateur changerait si l’on comptait des animaux distincts. Pour contrôler le calcul, identifie l’unité de comptage avant d’interpréter le pourcentage.\n\nUne trace de foyer confirme une activité dans une couche. Un mur indique un investissement. Une pierre provenant de loin indique une circulation du matériau. Cherche les observations qui réunissent ces indices de durée et de saison dans le même contexte. Une surface scellée, des remontages ou un autre indice saisonnier pourraient aider à départager les deux scénarios."
    ],
    [
      "Réseaux sociaux et ethnographie",
      "Une étude des contacts chez des Agta et BaYaka contemporains examine comment les relations de proximité peuvent faciliter la transmission de connaissances. Elle montre l’intérêt d’observer des réseaux au-delà des seuls foyers. Ce terrain contemporain sert à formuler des hypothèses pour la préhistoire. Pour tester ces hypothèses, on chercherait des circulations de matières et des contextes compatibles avec des transferts directs, indirects ou des déplacements de personnes. [3]"
    ],
    [
      "Climat : tester plutôt que supposer",
      "Supposons que des changements d’occupation résultent d’un manque d’eau. L’idée entraîne une prédiction : on devrait trouver un indice local de moindre disponibilité de l’eau, à la période des changements. Un refroidissement global permet de poser cette question sans fournir à lui seul la réponse locale.\n\nÀ partir de dents de gazelles, une étude en Galilée conclut à un refroidissement au Dryas récent sans trouver le signal attendu d’un assèchement local. Le dossier incite à distinguer température et eau disponible, puis à vérifier la chronologie avant de relier le climat à une pratique de mobilité. [4]"
    ],
    [
      "Glossaire",
      "Mobilité résidentielle : déplacement du lieu de vie. Mobilité logistique : sortie spécialisée. Saisonnalité : distribution annuelle d’un phénomène. Cément : tissu recouvrant la racine dentaire. Taphonomie : transformations entre dépôt et observation. Palimpseste : superposition d’événements difficiles à séparer. Analogie ethnographique : comparaison contrôlée avec des pratiques documentées. BP : avant 1950."
    ],
    [
      "Synthèse",
      "Une dent, un foyer et une construction éclairent chacun un événement différent. Pour les utiliser ensemble, identifie les unités de comptage, la saison des événements et la relation entre les couches. Le chapitre suivant applique cette prudence à un autre changement : la culture de plantes et les transformations des populations végétales."
    ]
  ],
  "diagram": [
    "Comparer deux organisations (schéma conceptuel, non reconstitution)",
    [
      "Variable",
      "Résidence mobile",
      "Sorties logistiques"
    ],
    [
      [
        "Déplacement",
        "Lieu de vie déplacé",
        "Base et sorties"
      ],
      [
        "Transport",
        "Équipement et personnes",
        "Ressources rapportées"
      ],
      [
        "Traces possibles",
        "Multiples lieux de séjour",
        "Base et sites spécialisés"
      ],
      [
        "Limite",
        "Retours possibles",
        "Base pas nécessairement permanente"
      ]
    ]
  ],
  "dossier": "Document authentique : Lieberman [2], figure 1 (carte des sites) et illustrations de la méthode dentaire dans l’article original, accessible sur Persée. Observer les documents dans leur contexte ; aucune reproduction locale sans licence vérifiée. Question : que mesure la dent directement ? Corrigé : un signal biologique servant à estimer une saison, non la durée de présence humaine. Comparer ensuite le résumé et les figures de Migliano [3], accessibles selon les droits de l’éditeur. Pour l’activité obligatoire, retenez la chaîne expliquée dans le cours : dépôt de cément → indice de saison de mort → hypothèse de chasse → scénario d’occupation à vérifier. Les mesures du laboratoire sont fictives.",
  "activity": "Laboratoire sur données fictives : une couche A contient 8 dents attribuées à l’automne ; une couche B, indépendante, contient 6 dents attribuées au printemps. Les deux couches comportent des traces de foyer. 1. Calculer la proportion automnale de l’ensemble. 2. Proposer deux scénarios. 3. Identifier une preuve complémentaire et un biais. 4. Expliquer pourquoi le regroupement des couches est risqué.\n\nAtelier complémentaire : Données fictives : sur les huit dents automnales, trois proviennent du même animal ; les cinq autres et les six printanières sont supposées provenir d’individus distincts. Recalculer la proportion automnale par individu.",
  "correction": "1. Additionner les dents : 8 + 6 = 14. Diviser les dents automnales par le total : 8 ÷ 14 ≈ 0,5714. Multiplier par 100 : 57,1 %.\n2. Une résidence prolongée ou des visites saisonnières séparées sont compatibles avec ces données.\n3. Rechercher des indices indépendants et des couches finement documentées ; contrôler le remaniement et la conservation.\n4. Regrouper les couches efface leur séparation chronologique. Le résultat concerne les dents échantillonnées, pas nécessairement les animaux ni la durée de résidence. Données fictives.\n\nAtelier complémentaire : Automne : 1 + 5 = 6 individus. Total : 6 + 6 = 12. Proportion : 6 ÷ 12 × 100 = 50 %. Ce résultat dépend des hypothèses d’attribution et ne mesure pas la durée de résidence.",
  "quiz": [
    "Quel résultat permet le mieux de discuter la saison de chasse ?",
    [
      "Une dent dont la croissance saisonnière est interprétable dans un contexte daté",
      "Un mur épais",
      "Une pierre exotique"
    ],
    0,
    "La dent peut situer un événement biologique ; elle ne démontre pas à elle seule une résidence continue."
  ],
  "seminar": "500 à 700 mots : discuter la proposition « un village implique une population sédentaire ». Comparer Binford [1] et Hayonim [2], formuler une hypothèse alternative et son test. Barème /20 : concepts 5, sources et méthode 6, alternatives 5, argumentation 4.",
  "review": "Rappel actif : cartes individuelles, puis comparaison des deux stratégies sans notes. Refaire le laboratoire à J+7 et le séminaire à J+30.",
  "flashcards": [
    [
      "Qu’est-ce que la mobilité résidentielle ?",
      "Déplacement du lieu de vie."
    ],
    [
      "Mobilité logistique ?",
      "Sorties spécialisées à partir d’une base."
    ],
    [
      "Les deux stratégies sont-elles exclusives ?",
      "Non, elles peuvent se combiner."
    ],
    [
      "Que change le stockage ?",
      "Il décale la consommation et peut favoriser les retours."
    ],
    [
      "Un mur prouve-t-il une résidence annuelle ?",
      "Non, il indique un investissement dans un lieu."
    ],
    [
      "Que démontre une pierre d’origine distante ?",
      "La circulation de matière, pas nécessairement le déplacement direct du groupe."
    ],
    [
      "Où se trouve Hayonim ?",
      "En Galilée, dans le Levant."
    ],
    [
      "Quel tissu dentaire étudie Lieberman ?",
      "Le cément des dents de gazelles."
    ],
    [
      "Que permet d’estimer cette méthode ?",
      "La saison de mort de l’animal."
    ],
    [
      "Pourquoi séparer les couches ?",
      "Pour ne pas confondre des événements distincts."
    ],
    [
      "Qu’est-ce qu’un palimpseste ?",
      "Une superposition d’événements difficiles à distinguer."
    ],
    [
      "Qu’est-ce que la taphonomie ?",
      "L’étude des transformations entre dépôt et observation."
    ],
    [
      "Pourquoi utiliser plusieurs indices ?",
      "Pour confronter les interprétations concurrentes."
    ],
    [
      "Quel est le problème d’une analogie ethnographique directe ?",
      "Une société actuelle ne constitue pas un modèle figé du passé."
    ],
    [
      "Que suggère l’étude des réseaux Agta et BaYaka ?",
      "Des liens non familiaux favorisent les possibilités d’échange de connaissances."
    ],
    [
      "Le Dryas récent fut-il nécessairement plus sec en Galilée ?",
      "Non, les données isotopiques citées indiquent un refroidissement sans assèchement local démontré."
    ],
    [
      "Que signifie BP ?",
      "Avant 1950."
    ],
    [
      "8 dents sur 14 représentent quelle proportion ?",
      "Environ 57,1 %."
    ],
    [
      "Deux saisons attestées prouvent-elles une occupation continue ?",
      "Non, des visites séparées peuvent expliquer les données."
    ],
    [
      "Comment tester une hypothèse de résidence ?",
      "Comparer des indices indépendants dans des contextes stratigraphiques bien établis."
    ]
  ],
  "sources": [
    [
      "L. R. Binford",
      "Willow Smoke and Dogs’ Tails: Hunter-Gatherer Settlement Systems and Archaeological Site Formation",
      "1980",
      "https://doi.org/10.2307/279653",
      "Modèle de mobilité et conséquences archéologiques ; résumé consulté",
      "EN"
    ],
    [
      "D. E. Lieberman",
      "Seasonality and gazelle hunting at Hayonim Cave: new evidence for sedentism during the Natufian",
      "1991",
      "https://www.persee.fr/doc/paleo_0153-9345_1991_num_17_1_4538",
      "Méthode dentaire et saisonnalité ; article accessible",
      "EN"
    ],
    [
      "A. B. Migliano et al.",
      "Characterization of hunter-gatherer networks and implications for cumulative culture",
      "2017",
      "https://www.nature.com/articles/s41562-016-0043",
      "Réseaux contemporains ; résumé consulté",
      "EN"
    ],
    [
      "G. Hartman et al.",
      "Hunted gazelles evidence cooling, but not drying, during the Younger Dryas in the southern Levant",
      "2016",
      "https://pubmed.ncbi.nlm.nih.gov/27035951/",
      "Climat local ; résumé consulté",
      "EN"
    ]
  ]
},
  {
  "id": "neolithiques",
  "revision": 3,
  "quizComplement": [
    [
      "Des personnes sèment chaque année une plante encore de type sauvage. Quel processus est directement décrit ?",
      [
        "Une domestication héréditaire établie",
        "Une culture",
        "Une dépendance alimentaire totale"
      ],
      1,
      "Le semis est une intervention sur la croissance ou la reproduction. Une évolution héréditaire de la population demande une preuve supplémentaire.",
      1
    ],
    [
      "À Tianluoshan, les bases de type domestique passent de 27 % à 39 %. Quel est l’écart en points de pourcentage ?",
      [
        "12 points",
        "44 points",
        "39 points"
      ],
      0,
      "On soustrait 27 de 39. Le résultat proche de 44 % est la variation relative quand on rapporte ces 12 points à 27 %.",
      4
    ],
    [
      "Le riz représente 24 % des restes végétaux comptés. Quelle affirmation les données soutiennent-elles directement ?",
      [
        "24 % des calories venaient du riz",
        "24 % des habitants cultivaient du riz",
        "24 % des restes végétaux du corpus sont du riz"
      ],
      2,
      "Le dénominateur est un nombre de restes étudiés. Les différences de conservation et de comptage empêchent de le convertir directement en apport calorique.",
      4
    ],
    [
      "Des fossés sont documentés autour de parcelles humides. Que permettent-ils d’étudier en premier ?",
      [
        "L’aménagement du milieu",
        "La fréquence d’un gène de la plante",
        "La ration d’un habitant"
      ],
      0,
      "Les fossés renseignent l’organisation du sol et de l’eau. Les caractères de la plante et les pratiques de consommation demandent d’autres indices.",
      6
    ]
  ],
  "revisionQuestions": [{"kind":"recall","prompt":"À Tianluoshan, un caractère passe de 27 % à 39 %. Calculez l’écart en points et la hausse relative.","answer":"1. Soustraire : 39−27=12 points de pourcentage.\n2. Rapporter l’écart à la valeur initiale : 12÷27≈0,4444.\n3. Multiplier par 100 : hausse relative d’environ 44,4 %.\n4. Il s’agit de la fréquence du caractère dans les restes étudiés, pas de la part calorique du riz ni de la date initiale de domestication.","notionIds":["Indicateurs de domestication"],"difficulty":"analysis","remediation":"Chine : Tianluoshan"}],
  "title": "Néolithiques et domestications",
  "goal": "Distinguer collecte, culture, domestication et agriculture ; comparer quatre régions ; interpréter une série archéobotanique quantitative.",
  "prerequisite": "Repères facultatifs, sans obligation de suivre les cours précédents : Chasseurs-cueilleurs et mobilités. Pour calculer une proportion, divisez l’effectif considéré par le total de son groupe, puis multipliez par 100.",
  "overview": "<p><strong>Introduction.</strong> En passant du Proche-Orient au bas Yangzi, au Mexique et à la Nouvelle-Guinée, on change de plantes, de paysages et d’archives. Comment reconnaître une transformation des pratiques et une domestication lorsque les témoins diffèrent d’un site à l’autre ? La leçon établit des critères comparables et montre leurs limites.</p><p>Comment les pratiques humaines modifient-elles les populations vivantes ? Essentiel : 40 min ; universitaire : 2 h ; recherche : 4 h.</p><p><strong>Passerelle facultative et approfondissement :</strong> Biologie évolutive et statistiques : comparer les indicateurs de domestication.</p>",
  "sections": [
    [
      "Des néolithisations au pluriel",
      "Au bord d’un marais, des personnes aménagent un sol où poussent des plantes utiles. Dans un autre site, des restes végétaux témoignent de changements de la population cultivée. Ces traces racontent deux étapes possibles d’une histoire de la production. Selon la région, elles peuvent être séparées par une longue période ou apparaître dans un ordre différent.\n\nLe Néolithique désigne des configurations historiques variables. La résidence durable, la céramique, les outils polis et l’agriculture n’apparaissent pas partout ensemble. Pour comparer des néolithisations, précise le phénomène étudié et demande quel indice permet de le situer. [1]"
    ],
    [
      "Quatre concepts",
      "Collecter revient à prélever une ressource. Cultiver, c’est intervenir pour favoriser la croissance ou la reproduction de plantes, par exemple en semant ou en aménageant un sol. La domestication implique une transformation héréditaire de la population sous l’effet de relations durables avec les humains. L’agriculture renvoie ici à une organisation de la production alimentaire, dont l’importance pour la subsistance demande une enquête propre.\n\nSuppose qu’un groupe ressème des graines d’une plante encore morphologiquement sauvage. Cette action soutient une interprétation en termes de culture. Pour conclure à une domestication, il faut par exemple documenter un changement transmissible dans plusieurs échantillons successifs. Une meule peut documenter une transformation alimentaire sans distinguer une plante sauvage et une plante domestiquée. [1, 5]"
    ],
    [
      "Sélection et transmission",
      "Chez certaines céréales sauvages, les graines se dispersent facilement à maturité. Si des personnes récoltent et ressèment surtout des épis dont les graines restent attachées, ces plantes peuvent contribuer davantage à la génération suivante. Il suffit que la méthode de récolte crée régulièrement cette différence de reproduction. Un choix explicite de caractères par les cultivateurs est une autre possibilité.\n\nPour mesurer une telle transformation, l’archéobotaniste compare des restes végétaux bien identifiés, situés dans les couches et rapportés à un ensemble de comparaison. Un changement de conservation ou un tri des échantillons peut modifier la proportion observée. La trajectoire est plus convaincante si plusieurs traces indépendantes indiquent des changements compatibles. [1, 2]"
    ],
    [
      "Proche-Orient : plantes et animaux",
      "Au Proche-Orient, les données sur les céréales, les légumineuses et les animaux montrent l’intérêt de raisonner par espèce et par région. Dans l’argumentation de Zeder, la gestion des animaux peut être visible dans des profils d’âge et de sexe avant que certains changements morphologiques soient nettement documentés. Les rythmes diffèrent selon les matériaux étudiés. [5]\n\nCompare un troupeau où l’on conserve des femelles reproductrices à un assemblage de chasse. Une différence de mortalité peut orienter l’interprétation vers une gestion, si l’on maîtrise les autres causes possibles de sélection et la formation de l’assemblage. Il faut donc préciser l’indicateur et le processus attendu, avant d’utiliser un même seuil pour l’ensemble du Proche-Orient."
    ],
    [
      "Chine : Tianluoshan",
      "À Tianluoshan, dans le bas Yangzi, la base d’un épillet de riz peut renseigner la manière dont le grain s’est détaché. Fuller et ses collègues observent entre environ 6 900 et 6 600 ans une hausse de 27 % à 39 % des bases de type domestique. Ils relèvent aussi la hausse de 8 % à 24 % du riz parmi les restes de plantes et examinent les herbes qui accompagnent les cultures. [2]\n\nLe premier écart vaut 39 − 27 = 12 points de pourcentage. Rapporté à la valeur de départ, il vaut 12 ÷ 27, soit environ 44 %. Le second écart vaut 16 points, soit 200 % d’augmentation relative. Le premier calcul porte sur les bases de riz examinées. Le second compare le riz aux autres restes végétaux. Aucun des deux ne mesure directement la part des calories consommées : les plantes et leurs restes ne se conservent et ne se comptent pas de façon identique."
    ],
    [
      "Mexique : Xihuatoxtla",
      "Dans l’abri de Xihuatoxtla, au Mexique, les chercheurs identifient de l’amidon et des phytolithes associés à des outils et à leurs contextes. Les phytolithes sont de petites structures minérales produites par des plantes. Leur forme et la comparaison avec des séries de référence aident à reconnaître certains groupes végétaux. Ce dossier illustre l’intérêt de microvestiges quand les restes visibles à l’œil nu sont rares. [3, 4]\n\nLa chronologie du contexte et l’identification du microvestige restent deux arguments distincts. Pour dater l’usage d’une plante, précise comment le reste a rejoint l’outil ou la couche et comment cet ensemble est daté. Les preuves peuvent appuyer une présence dans ce contexte avec une portée différente de celle d’une série de caractères héréditaires bien conservés."
    ],
    [
      "Afrique occidentale et Nouvelle-Guinée",
      "Au Mali, le dossier de la vallée du Tilemsi documente le mil perlé domestiqué avec des restes végétaux étudiés au regard de la chronologie du site. En Nouvelle-Guinée, Kuk Swamp offre une autre sorte de preuve. Des aménagements du marais, des buttes et plus tard des fossés permettent de discuter la gestion du milieu. [6, 7, 8]\n\nLes auteurs ont discuté du seuil à retenir pour parler d’agriculture à Kuk. On peut privilégier les premiers indices de pratiques culturales ou exiger un aménagement cultivé plus nettement documenté. Ces seuils répondent à des questions voisines. Pour comparer les deux dossiers, distingue ce que soutient un caractère observé sur un reste végétal et ce que soutient une transformation du sol."
    ],
    [
      "Domestication animale",
      "Pour les animaux, un profil d’abattage est une répartition des individus selon l’âge ou le sexe estimés à leur mort. Il peut éclairer le choix des sujets conservés ou tués. Des modifications de la taille ou de la morphologie, des indices d’alimentation et le contexte des os complètent le profil. [5]\n\nImagine un petit lot où les jeunes mâles dominent. Une gestion de troupeau est plausible si les femelles sont gardées plus longtemps. Une chasse saisonnière ciblée ou une conservation différentielle pourraient aussi produire un lot déséquilibré. Comparer plusieurs dépôts et plusieurs indicateurs est plus informatif que chercher un critère unique."
    ],
    [
      "Conséquences et causalité",
      "Les systèmes de production transforment le travail, le stockage et le rapport aux sols. Leurs conséquences dépendent des lieux et des périodes. Pour tester par exemple l’idée que le stockage a favorisé une résidence plus longue, il faut placer les deux changements dans la chronologie, puis rechercher des traces compatibles avec le mécanisme proposé. Le cas natoufien rappelle que des séjours prolongés peuvent aussi prendre appui sur des ressources sauvages. [1, 5]"
    ],
    [
      "Glossaire",
      "Archéobotanique : étude des vestiges végétaux. Phytolithe : structure minérale formée dans une plante. Amidon : réserve glucidique végétale. Épillet : unité florale des graminées. Rachis : axe portant les épillets. Sélection : variation du succès reproductif de caractères héréditaires. Multiplication végétative : reproduction à partir de parties de plante. Cal BP : années calendaires avant 1950."
    ],
    [
      "Synthèse",
      "Pour comparer deux néolithisations, écris une question commune, puis indique la trace et le processus qu’elle éclaire pour chaque site. Un fossé peut documenter l’aménagement, une série d’épillets une transformation végétale. Pour conclure sur l’organisation de la production, articule ces indices avec la chronologie et les pratiques de subsistance."
    ]
  ],
  "diagram": [
    "Tableau comparatif des preuves (dates indicatives, pas dates de naissance des espèces domestiques)",
    [
      "Région",
      "Repère",
      "Indice"
    ],
    [
      [
        "Proche-Orient",
        "vers 11 500 cal BP",
        "Gestion de populations [5]"
      ],
      [
        "Mexique, Balsas",
        "8 700 cal BP",
        "Amidon et phytolithes [3, 4]"
      ],
      [
        "Chine, Tianluoshan",
        "6 900–6 600 ans",
        "Bases d'épillets [2]"
      ],
      [
        "Afrique occidentale",
        "Synthèse comparative",
        "Mil perlé [1]"
      ],
      [
        "Nouvelle-Guinée",
        "6 950–6 440 cal BP",
        "Culture sur buttes à Kuk [6, 7]"
      ]
    ]
  ],
  "dossier": "Atlas documentaire : carte mondiale de Fuller et al. [1], figure 1 ; photographie de l'abri Xihuatoxtla et coupe stratigraphique de Ranere et al. [4], figures 2 et 3 ; résultats de Tianluoshan [2]. Consulter les originaux via les références. Questions : que montre la coupe ? Corrigé : la succession des unités et leur contexte, non une datation directe de chaque résidu. La carte de synthèse n'est pas une carte des frontières politiques. Documents externes en anglais ; aucune reproduction sans vérification de licence.",
  "activity": "Laboratoire sur données publiées [2] : bases d'épillets de type domestique 27 % puis 39 % ; part du riz parmi les restes végétaux 8 % puis 24 %. 1. Calculer les variations en points et en pourcentage relatif. 2. Interpréter séparément les indicateurs. 3. Proposer deux biais. 4. Peut-on déduire la part calorique du riz ?\n\nAtelier complémentaire : Données fictives : 27 bases domestiques sur 100 au début, 78 sur 200 à la fin. Comparer les effectifs et les proportions.",
  "correction": "1. Bases d’épillets : 39 − 27 = 12 points ; (12 ÷ 27) × 100 ≈ 44,4 % de hausse relative.\n2. Restes de riz : 24 − 8 = 16 points ; (16 ÷ 8) × 100 = 200 % de hausse relative, soit une proportion triplée.\n3. Le premier indicateur décrit un caractère morphologique ; le second la composition des restes végétaux. Les dénominateurs diffèrent.\n4. Conservation, échantillonnage et traitement des plantes peuvent modifier les proportions. Le nombre de restes ne donne pas directement l’apport calorique. Les données proviennent de Fuller et al. [2], les calculs sont pédagogiques.\n\nAtelier complémentaire : 27 ÷ 100 = 27 % ; 78 ÷ 200 = 39 %. Effectif : +51 ; proportion : +12 points. Les tailles d’échantillon diffèrent ; comparer les effectifs seuls serait trompeur.",
  "quiz": [
    "Quel résultat soutient spécifiquement une domestication végétale ?",
    [
      "Une meule isolée",
      "Une évolution de caractères héréditaires dans une population documentée",
      "Un foyer"
    ],
    1,
    "Une série de caractères biologiques contextualisés appuie l'hypothèse ; les outils seuls documentent surtout des activités."
  ],
  "seminar": "500–700 mots : comparer Tianluoshan et Xihuatoxtla. Pourquoi ne peut-on pas fixer une date mondiale de l'invention agricole ? Barème /20 : concepts 5, comparaison des preuves 6, limites 5, argumentation 4.",
  "review": "Réviser les cartes individuelles ; à J+7 refaire les calculs sans notes ; à J+30 comparer trois dossiers sans confondre leurs indicateurs.",
  "flashcards": [
    [
      "Collecte ?",
      "Prélèvement de ressources."
    ],
    [
      "Culture ?",
      "Pratiques favorisant la croissance des plantes."
    ],
    [
      "Domestication ?",
      "Transformation héréditaire de populations sous influence humaine."
    ],
    [
      "Agriculture ?",
      "Système économique où la production végétale cultivée et/ou animale élevée domine."
    ],
    [
      "Le Néolithique débute-t-il partout simultanément ?",
      "Non."
    ],
    [
      "Une plante cultivée est-elle forcément domestiquée ?",
      "Non."
    ],
    [
      "La sélection doit-elle être intentionnelle ?",
      "Non."
    ],
    [
      "Pourquoi la rétention des graines peut-elle être sélectionnée ?",
      "Elle facilite la récolte et peut favoriser leur transmission."
    ],
    [
      "Où se trouve Tianluoshan ?",
      "Zhejiang, bas Yangzi, Chine."
    ],
    [
      "Période étudiée à Tianluoshan ?",
      "Environ 6 900–6 600 ans avant le présent."
    ],
    [
      "Indicateur morphologique du riz ?",
      "Bases d'épillets de type domestique."
    ],
    [
      "Évolution de cet indicateur ?",
      "27 % à 39 %."
    ],
    [
      "Variation en points ?",
      "12 points."
    ],
    [
      "Variation relative ?",
      "Environ 44,4 %."
    ],
    [
      "Part du riz parmi les restes ?",
      "8 % à 24 %."
    ],
    [
      "Variation relative de cette part ?",
      "200 %, soit un triplement."
    ],
    [
      "Part des restes égale part calorique ?",
      "Non."
    ],
    [
      "Où se trouve Xihuatoxtla ?",
      "Bassin du Balsas, Mexique."
    ],
    [
      "Repère du maïs à Xihuatoxtla ?",
      "Au moins 8 700 cal BP."
    ],
    [
      "Deux indices microscopiques du maïs ?",
      "Amidon et phytolithes."
    ],
    [
      "Phytolithe ?",
      "Structure minérale produite dans une plante."
    ],
    [
      "Cal BP ?",
      "Années calendaires avant 1950."
    ],
    [
      "Pourquoi les tubercules exigent-ils d'autres critères ?",
      "La multiplication végétative ne repose pas sur la dispersion des graines."
    ],
    [
      "Apprivoisement égale domestication ?",
      "Non, la domestication concerne les populations."
    ],
    [
      "Deux indices de gestion animale ?",
      "Profils de mortalité et morphologie, complétés par la génétique."
    ],
    [
      "Pourquoi contrôler la stratigraphie ?",
      "Pour relier les restes à des événements et contextes datés."
    ],
    [
      "Comment tester une hypothèse causale ?",
      "Formuler une prédiction réfutable et rechercher des preuves indépendantes."
    ],
    [
      "La première trace datée est-elle la date d'origine ?",
      "Non, elle atteste une présence au moment documenté."
    ]
  ],
  "sources": [
    [
      "D. Q. Fuller et al.",
      "Convergent evolution and parallelism in plant domestication revealed by an expanding archaeological record",
      "2014",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC4035951/",
      "Synthèse comparative ; texte intégral consulté ; figure 1 ; EN",
      "EN"
    ],
    [
      "D. Q. Fuller et al.",
      "The domestication process and domestication rate in rice: spikelet bases from the Lower Yangtze",
      "2009",
      "https://pubmed.ncbi.nlm.nih.gov/19299619/",
      "Science 323, 1607–1610 ; DOI 10.1126/science.1166605 ; résumé et manuscrit UCL (figure 4) vérifiés le 1 décembre 2026 ; manuscrit accessible pour usage personnel : https://discovery.ucl.ac.uk/id/eprint/108026/ ; ne pas redistribuer.",
      "EN"
    ],
    [
      "D. R. Piperno et al.",
      "Starch grain and phytolith evidence for early ninth millennium B.P. maize from the Central Balsas River Valley, Mexico",
      "2009",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC2664021/",
      "DOI 10.1073/pnas.0812525106 ; résumé consulté",
      "EN"
    ],
    [
      "A. J. Ranere et al.",
      "The cultural and chronological context of early Holocene maize and squash domestication in the Central Balsas River Valley, Mexico",
      "2009",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC2664064/",
      "DOI 10.1073/pnas.0812590106 ; contexte, figures 2–3",
      "EN"
    ],
    [
      "M. A. Zeder",
      "The Origins of Agriculture in the Near East",
      "2011",
      "https://www.journals.uchicago.edu/doi/full/10.1086/659307",
      "Synthèse ; résumé consulté",
      "EN"
    ],
    [
      "Denham et al.",
      "Origins of agriculture at Kuk Swamp in the Highlands of New Guinea",
      "2003",
      "https://researchportalplus.anu.edu.au/en/publications/origins-of-agriculture-at-kuk-swamp-in-the-highlands-of-new-guine/",
      "Résumé ANU et PubMed, extraits du texte et tableau 1 consultés le 02/12/2026 ; DOI 10.1126/science.1085255.",
      "anglais"
    ],
    ["Denham, Golson et Hughes", "Reading Early Agriculture at Kuk Swamp, Wahgi Valley, Papua New Guinea: the Archaeological Features (Phases 1–3)", "2004", "https://doi.org/10.1017/S0079497X00001195", "Résumé Cambridge consulté le 02/12/2026 ; divergence des interprétations.", "anglais"],
    ["Manning et al.", "4500-Year old domesticated pearl millet from the Tilemsi Valley, Mali", "2011", "https://www.sciencedirect.com/science/article/pii/S0305440310003171", "Dossier archéobotanique du mil perlé, complété par la synthèse de Winchell et al.", "anglais"]
  ]
},
  {
  "id": "villages-neolithiques",
  "revisionQuestions": [{"kind":"recall","prompt":"Pourquoi 13 hectares de tell ne suffisent-ils pas à estimer la population simultanée de Çatalhöyük ?","answer":"1. La surface totale cumule des occupations successives.\n2. Isoler les maisons contemporaines d’une phase.\n3. Multiplier leur nombre par une hypothèse explicite d’occupants par maison, en proposant une plage plausible.\n4. Discuter les bâtiments non résidentiels, les lacunes de fouille et les reconstructions. Sans ces données, aucun effectif précis n’est justifié.","notionIds":["Démographie archéologique"],"difficulty":"analysis","remediation":"Çatalhöyük"}],
  "title": "Villages et premières sociétés agricoles",
  "revision": 3,
  "quizComplement": [
    [
      "Une maison reconstruite est retrouvée juste au-dessus d’une maison plus ancienne. Qu’est-ce que ces deux niveaux attestent ?",
      [
        "Deux bâtiments occupés simultanément",
        "Deux épisodes de construction successifs",
        "Deux familles apparentées"
      ],
      1,
      "Les couches superposées documentent une succession. Il faudrait une autre preuve pour attribuer les maisons à des groupes particuliers.",
      2
    ],
    [
      "Dans un modèle fictif, 40 maisons contemporaines logent chacune trois à six personnes. Quelle plage obtient-on ?",
      [
        "40 à 60 personnes",
        "43 à 46 personnes",
        "120 à 240 personnes"
      ],
      2,
      "On multiplie les 40 maisons par les bornes du nombre d’occupants, soit 40 × 3 et 40 × 6, sous les hypothèses du modèle.",
      2
    ],
    [
      "Deux personnes sont inhumées sous la même maison. Quelle conclusion directe permet ce seul constat ?",
      [
        "Elles partagent un lieu de dépôt",
        "Elles vivaient ensemble",
        "Elles sont de la même famille biologique"
      ],
      0,
      "La proximité est funéraire. Résidence commune et parenté biologique demandent des indices séparés.",
      3
    ],
    [
      "Combien d’années séparent 6700 et 6500 avant notre ère ?",
      [
        "20 ans",
        "200 ans",
        "1 200 ans"
      ],
      1,
      "On calcule 6700 − 6500 = 200. Les nombres décroissent quand le temps avance vers notre ère.",
      4
    ]
  ],
  "goal": "Comparer deux habitats, interpréter les indices de santé et discuter les modèles d'organisation sociale.",
  "prerequisite": "Repères facultatifs, sans obligation de suivre les cours précédents : Néolithiques et domestications.",
  "overview": "<p><strong>Introduction.</strong> Jéricho conserve des ouvrages collectifs et Çatalhöyük une longue succession de maisons et de sépultures. Que permettent ces vestiges de comprendre de l’habitat, de la santé et de l’organisation sociale ? On partira des traces de résidence, avant d’examiner les interprétations politiques et démographiques qu’elles peuvent soutenir.</p><p>Problématique : vivre ensemble transforme-t-il nécessairement la société ? 40 minutes / 2 heures / 4 heures.</p><p><strong>Passerelle facultative et approfondissement :</strong> Bioarchéologie et démographie : examiner les limites des estimations de population.</p>",
  "sections": [
    [
      "Habiter durablement",
      "Un archéologue retrouve une maison sous une autre. S’agit-il d’un village deux fois plus peuplé, ou de deux générations qui ont construit au même endroit ? La question oblige à distinguer la durée d’un habitat et le nombre de maisons contemporaines. Elle change aussi notre façon d’interpréter des sépultures sous un sol ou une construction monumentale.\n\nLa sédentarité désigne ici une résidence durable. Les habitants peuvent continuer à se déplacer pour travailler, échanger ou faire paître leurs animaux. Des sols entretenus et des reconstructions renseignent l’investissement dans un lieu. Pour mesurer la continuité d’occupation, il faut établir l’ordre des épisodes et examiner les éventuels abandons."
    ],
    [
      "Jéricho",
      "Tell es-Sultan, près d’une source de la vallée du Jourdain, conserve des dépôts remontant vers 10 500 avant notre ère. Au IXe–VIIIe millénaire, mur, fossé et tour témoignent d’un travail de construction important. Leur présence offre un point d’appui pour discuter la coordination des personnes qui ont réalisé et entretenu ces ouvrages. [1]\n\nPour comparer des fonctions possibles, demande comment les éléments s’insèrent dans le relief, où se trouvent les accès et quels dépôts se trouvent autour. Une tour visible peut jouer plusieurs rôles. La mobilisation de travail documente une forme d’organisation collective avant que l’on puisse préciser une autorité politique ou une institution."
    ],
    [
      "Çatalhöyük",
      "À Çatalhöyük, sur le plateau anatolien, les dépôts du tell oriental atteignent près de 21 mètres et le site couvre environ 13 hectares. Les phases étudiées s’étendent de 7100 à 5950 avant notre ère. La surface et l’épaisseur résultent d’une accumulation, avec des bâtiments et des couches qui se succèdent. Un bâtiment reconstruit accroît l’épaisseur sans augmenter le nombre de bâtiments utilisés au même moment. [2]\n\nPour une phase intermédiaire, la synthèse de Larsen et ses collègues mentionne une estimation de 3 500 à 8 000 habitants au maximum. Il s’agit d’une reconstruction à partir de l’habitat et de sa densité. Pour comprendre la largeur de la plage, suppose qu’un secteur fictif compte 40 maisons occupées simultanément, à raison de trois à six occupants chacune. Le modèle donne 120 à 240 personnes. Si des maisons étaient en réalité abandonnées ou utilisées autrement, le produit changerait. [2]"
    ],
    [
      "Maison et société",
      "Les sépultures sous les maisons rapprochent spatialement des individus. Pour y voir un groupe domestique, il faut établir le contexte et la continuité des usages. Pour y voir une famille biologique, il faut aussi des indices de parenté. Cohabiter, être enterré au même endroit et être apparenté sont trois relations que l’on peut étudier séparément.\n\nYüncü et ses collègues combinent 131 paléogénomes avec des données bioarchéologiques et archéologiques. Ils observent davantage de liens génétiques proches à l’intérieur des bâtiments aux premières phases, puis des inhumations associant plus souvent des personnes sans parenté proche aux phases tardives. Les connexions reconstruites passent plus souvent par les lignées maternelles. Ce résultat porte sur les personnes étudiées et sur leurs relations funéraires. Une règle de résidence ou la répartition du pouvoir exigerait des traces documentant la vie des groupes. [3]"
    ],
    [
      "Santé et démographie",
      "Pour comparer trois phases, il faut d’abord lire les dates dans le bon sens. De 7100 à 6700 avant notre ère, les nombres diminuent tandis que le temps avance. L’écart entre les bornes est donc de 400 ans. Une phase de 6700 à 6500 dure environ 200 ans et une phase de 6500 à 5950 environ 550 ans. Ce sont des durées dérivées des bornes utilisées dans l’étude. [2]\n\nLarsen et ses collègues examinent la santé, la charge de travail et des indices démographiques au cours de l’occupation. La part de jeunes dans un ensemble de restes humains peut renseigner la démographie. La mortalité, les pratiques funéraires et la conservation influencent aussi cette part. Il faut donc expliquer comment le corpus se forme avant de rapprocher un indice de juvénilité d’une variation de natalité. [2]"
    ],
    [
      "Mesurer les mobilités",
      "Des habitants qui se déplacent plus loin pour faire paître leurs troupeaux peuvent toujours rejoindre les mêmes maisons. Les os longs renseignent indirectement les contraintes mécaniques des activités répétées. Des signatures isotopiques ou l’usure des dents animales contribuent à discuter les pratiques pastorales. Chaque indicateur demande une mise en contexte. [2]\n\nPour distinguer une modification du travail et une modification de la résidence, cherche une relation entre l’évolution de ces indices et les changements de l’habitat. Déduire un déplacement collectif de l’augmentation possible de l’effort confondrait ces deux échelles."
    ],
    [
      "Comparer sans hiérarchiser",
      "Sur un même axe de comparaison, Jéricho peut informer la coordination d’un chantier et Çatalhöyük la reconstruction répétée d’unités domestiques. Les ouvrages et les maisons ne mesurent pas la même chose. La comparaison devient instructive si l’on indique ce que chaque site permet de dire sur une forme précise de travail collectif, puis quelle observation pourrait faire changer l’interprétation."
    ],
    [
      "Glossaire",
      "Tell : accumulation de dépôts d'occupation. Bioarchéologie : étude contextualisée des restes humains. Groupe domestique : unité de vie et de coopération. Isotope : variante d'un élément chimique. Monumentalité : construction de dimensions ou d'investissement remarquables."
    ],
    [
      "Synthèse",
      "Un village est une succession de lieux construits, utilisés et transformés. Les traces d’architecture, les sépultures et les restes animaux en donnent des lectures différentes. Pour comparer deux villages, délimite les phases, choisis un critère commun et associe chaque conclusion à son propre corpus."
    ]
  ],
  "diagram": [
    "Comparaison raisonnée",
    [
      "Site",
      "Indice",
      "Limite"
    ],
    [
      [
        "Jéricho",
        "Tour et mur [1]",
        "Fonction non certaine"
      ],
      [
        "Çatalhöyük",
        "Dépôts et restes humains [2]",
        "Population simultanée non déduite de la surface"
      ]
    ]
  ],
  "dossier": "Consulter les photographies patrimoniales de Tell es-Sultan [1] et le tableau 1 de Larsen et al. [2]. Identifier les observations et les interprétations. Documents originaux externes, non reproduits ; droits de reproduction non contrôlés.",
  "activity": "À partir des bornes de Çatalhöyük [2], calculer la durée des phases 7100–6700, 6700–6500 et 6500–5950 cal BCE. Le tableau 1 indique une hausse puis une baisse de l'indice de juvénilité interprété en termes de natalité. Pourquoi ne s'agit-il pas d'un recensement ?\n\nAtelier complémentaire : Modèle fictif : 40 maisons contemporaines, 3 à 6 occupants chacune. Estimer une plage et préciser deux hypothèses.",
  "correction": "1. En dates avant notre ère, soustraire la borne récente de la borne ancienne : 7100 − 6700 = 400 ans ; 6700 − 6500 = 200 ans ; 6500 − 5950 = 550 ans.\n2. Additionner : 400 + 200 + 550 = 1150 ans. Vérifier : 7100 − 5950 = 1150 ans.\n3. L’indice de juvénilité est fondé sur les restes funéraires étudiés, pas sur un dénombrement des vivants. Mortalité, pratiques funéraires et conservation influencent sa valeur. L’interprétation démographique exige un modèle et des contrôles.\n\nAtelier complémentaire : 40 × 3 = 120 ; 40 × 6 = 240 occupants. Il faut supposer les maisons résidentielles, occupées simultanément, et les tailles de ménages plausibles. Ce n’est pas une estimation réelle de Çatalhöyük.",
  "quiz": [
    "Une tour monumentale démontre-t-elle un État ?",
    [
      "Oui nécessairement",
      "Non, elle documente au minimum une capacité de construction collective",
      "Elle prouve une armée professionnelle"
    ],
    1,
    "La forme matérielle seule ne définit pas l'institution politique."
  ],
  "seminar": "Comparer les deux sites en 500 mots. Barème : contexte 5, preuves 6, limites 5, argumentation 4. Problématique : les villages durables impliquent-ils une autorité politique centralisée ? Corpus : Jéricho [1] et Çatalhöyük [2].",
  "review": "J+2 définir les concepts ; J+7 refaire les calculs ; J+30 comparer les deux sites.",
  "flashcards": [
    [
      "Sédentarité ?",
      "Résidence durable, compatible avec des déplacements."
    ],
    [
      "Tell ?",
      "Accumulation de dépôts d'occupation."
    ],
    [
      "Jéricho se trouve où ?",
      "Vallée du Jourdain, Palestine."
    ],
    [
      "Ressource locale majeure ?",
      "Source permanente."
    ],
    [
      "Premiers dépôts de Jéricho ?",
      "Vers 10 500 avant notre ère."
    ],
    [
      "Monuments néolithiques de Jéricho ?",
      "Tour, mur et fossé."
    ],
    [
      "Monument implique État ?",
      "Non."
    ],
    [
      "Çatalhöyük se trouve où ?",
      "Anatolie centrale, Turquie."
    ],
    [
      "Occupation étudiée ?",
      "7100–5950 cal BCE."
    ],
    [
      "Durée ?",
      "1150 ans."
    ],
    [
      "Surface du tell ?",
      "Environ 13 hectares."
    ],
    [
      "Épaisseur maximale des dépôts ?",
      "Près de 21 mètres."
    ],
    [
      "Surface égale population simultanée ?",
      "Non."
    ],
    [
      "Bioarchéologie ?",
      "Étude contextualisée des restes humains."
    ],
    [
      "Indice de juvénilité égale recensement ?",
      "Non, il dépend notamment des pratiques funéraires."
    ],
    [
      "Durée des trois phases ?",
      "400, 200, 550 ans."
    ],
    [
      "Parenté déduite de la proximité funéraire ?",
      "Non."
    ],
    [
      "Que peut indiquer la géométrie osseuse ?",
      "Des contraintes mécaniques."
    ],
    [
      "Les difficultés sanitaires sont-elles universelles ?",
      "Non, les trajectoires varient."
    ],
    [
      "Comparer sans hiérarchiser ?",
      "Comparer indices et contextes sans supposer un progrès unique."
    ]
  ],
  "sources": [
    [
      "UNESCO",
      "Ancient Jericho/Tell es-Sultan",
      "2023",
      "https://whc.unesco.org/en/list/1687",
      "Notice patrimoniale, contexte et monuments.",
      "anglais"
    ],
    [
      "C. S. Larsen et al.",
      "Bioarchaeology of Neolithic Çatalhöyük reveals fundamental transitions in health, mobility, and lifestyle in early farmers",
      "2019",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC6601267/",
      "PNAS, données et tableau 1.",
      "anglais"
    ],
    ["E. Yüncü et al.", "Female lineages and changing kinship patterns in Neolithic Çatalhöyük", "2025", "https://pubmed.ncbi.nlm.nih.gov/40570118/", "Science 388, eadr2915 ; DOI 10.1126/science.adr2915 ; résumé consulté le 02/12/2026, extraits du PDF corrigé signalés par les dépôts universitaires ; lecture intégrale à poursuivre.", "anglais"]
  ]
},
{
  "id": "methodes-archeologiques",
  "revision": 3,
  "quizComplement": [
    [
      "B repose sur A, la fosse C coupe B et D remplit C. Quel ordre va du plus ancien au plus récent ?",
      [
        "A, B, C, D",
        "B, A, D, C",
        "C, D, B, A"
      ],
      0,
      "A précède le dépôt de B. C recoupe B et doit donc être plus récente. D remplit une fosse déjà creusée.",
      1
    ],
    [
      "Un charbon ancien a été redéposé lors du comblement d’une fosse. Que peut dater la mesure du charbon ?",
      [
        "Exactement le creusement",
        "Le carbone du bois, qui donne une borne antérieure au redépôt si l’association est sûre",
        "L’entrée ultérieure d’une racine"
      ],
      1,
      "Le carbone s’est formé avant le redépôt. L’écart entre la croissance du bois et le comblement reste inconnu.",
      3
    ],
    [
      "Trois plages calibrées disjointes représentent 11 %, 5 % et 79 % de probabilité. Quel compte rendu est justifié ?",
      [
        "Un âge unique au milieu de la première plage",
        "Une seule plage obtenue en supprimant les creux",
        "Les trois plages et leurs poids, qui totalisent 95 %"
      ],
      2,
      "Les poids s’additionnent mais les intervalles sont disjoints. Donner une moyenne efface les zones où le résultat est moins plausible.",
      7
    ],
    [
      "La datation d’un reste en eau douce semble trop ancienne parce que son carbone pourrait venir d’un réservoir ancien. Quelle démarche aide à vérifier ce biais ?",
      [
        "Comparer avec un échantillon terrestre bien associé et analyser la provenance du carbone",
        "Passer la date de BP à Ma seulement",
        "Déduire l’âge de la profondeur seule"
      ],
      0,
      "Le contrôle compare deux matériaux dont les sources de carbone diffèrent. Il faut établir le rapport de chacun avec l’événement recherché.",
      5
    ]
  ],
  "revisionQuestions": [{"kind":"recall","prompt":"Une fosse coupe deux sols superposés et contient un charbon ancien. Reconstituez l’ordre des événements.","answer":"1. Le sol inférieur précède le supérieur si la succession est intacte.\n2. Le creusement de la fosse est postérieur aux deux sols qu’il coupe.\n3. Le comblement est postérieur au creusement.\n4. Le charbon peut être résiduel : sa date renseigne le matériau, pas automatiquement le creusement. Contrôler son association et rechercher un échantillon pertinent.","notionIds":["Stratigraphie et résidualité"],"difficulty":"analysis","remediation":"Stratigraphie et Taphonomie"}],
  "title": "Méthodes archéologiques : de la trace à la preuve",
  "goal": "Construire une chronologie relative, interpréter une datation et distinguer observation, hypothèse et conclusion.",
  "prerequisite": "Repères facultatifs, sans obligation de suivre les cours précédents : Leçons 1 à 5.",
  "overview": "<p><strong>Introduction.</strong> Un charbon découvert dans une fosse fournit une mesure, mais la question de recherche peut concerner le moment où la fosse a été creusée. Comment relier l’âge d’un matériau à un événement archéologique ? On construira une chronologie relative, puis on examinera les datations et leurs limites.</p><p>Comment produire une preuve à partir d'un contexte incomplet ? 40 minutes / 2 heures / 4 heures.</p><p><strong>Passerelle facultative et approfondissement :</strong> Physique et probabilités : approfondir la calibration radiocarbone.</p>",
  "sections": [
    [
      "Enquête et contexte",
      "Au fond d’une fosse, un charbon est découvert dans la terre qui la remplit. Le laboratoire peut dater le carbone du fragment. La question de l’archéologue, elle, est de savoir quand la fosse a été creusée. Entre les deux, il faut reconstruire une suite d’événements : croissance du bois, éventuelle combustion, déplacement et enfouissement.\n\nLe contexte rassemble la position, le dépôt et les relations observées au moment de la fouille. Avant le prélèvement, on formule la question à laquelle la mesure doit répondre. Sans ce travail, une date précise peut être attribuée à un événement qui n’est pas celui qu’on cherche à situer."
    ],
    [
      "Stratigraphie",
      "Dans une succession non perturbée, une couche supérieure s’est déposée après celle sur laquelle elle repose. Quand une fosse coupe un sol, le recoupement indique que le sol existait déjà. Le comblement est encore plus récent que le creusement. Cette lecture repose sur les contacts observés autant que sur la profondeur. [3]\n\nDans la coupe fictive du chapitre, A est le dépôt du bas, B repose sur A, C est une fosse qui coupe B, et D remplit C. On obtient A, B, C puis D, du plus ancien au plus récent. La matrice de Harris représente des relations directes entre unités, avec les plus récentes en haut. A et D sont déjà reliés par la chaîne, donc on n’ajoute pas un lien direct. Des branches séparées peuvent rester impossibles à ordonner entre elles. Une chronologie relative ne mesure ni les durées ni les années civiles."
    ],
    [
      "Fouille et documentation",
      "Fouiller fait disparaître la disposition initiale du dépôt. Une coupe, des photographies à l’échelle, des fiches et des coordonnées permettent d’en conserver une description vérifiable. Par exemple, on peut consigner qu’une limite sombre coupe le sol et que le remplissage est différent de la terre voisine. L’attribution à une fosse est ensuite confrontée à la forme, au profil et aux autres observations. [3]\n\nQuand on prélève un échantillon, son code reste lié à l’unité, à la position et au motif du prélèvement. Un autre chercheur doit pouvoir examiner le même enchaînement, depuis la description de la coupe jusqu’à l’interprétation d’une date."
    ],
    [
      "Taphonomie",
      "La taphonomie étudie les transformations entre la formation des traces et leur découverte. Un objet ancien redéposé dans une couche plus récente est résiduel. Un objet introduit après la formation de la couche, par exemple par un terrier, est intrusif. Dans les deux cas, la relation entre l’objet et le dépôt doit être vérifiée.\n\nSi un charbon résiduel est bien entré dans D au moment de son comblement, la formation du carbone qu’il contient précède le dépôt. La mesure peut fournir une borne après laquelle celui-ci s’est produit, un terminus post quem, avec ses incertitudes. Un fragment de bois ancien peut laisser une longue durée entre la croissance du bois et le comblement. Une racine récente ayant pénétré dans D ne fournit pas cette borne pour la formation initiale de D. [4]"
    ],
    [
      "Radiocarbone",
      "Le carbone 14 est radioactif. Sa quantité diminue après l’arrêt des échanges de carbone de la matière organique. Le laboratoire mesure un signal qui, dans les conditions appropriées, permet de calculer un âge radiocarbone conventionnel. La teneur passée de l’atmosphère a varié : la conversion vers des âges calendaires utilise une courbe de calibration construite avec des échantillons indépendamment datés. [1, 2]\n\nÉcris les trois résultats à ne pas confondre : âge radiocarbone de l’échantillon, plages calendaires compatibles avec la mesure et événement archéologique interprété. L’association entre ces plages et une construction ou un comblement dépend toujours du contexte."
    ],
    [
      "Choisir la courbe",
      "IntCal20 sert pour les échantillons terrestres pertinents de l’hémisphère Nord et couvre jusqu’à 55 000 ans calendaires BP. SHCal20 répond à d’autres conditions atmosphériques dans l’hémisphère Sud. Pour un échantillon marin, la courbe et la correction éventuelle de réservoir local dépendent de la provenance du carbone. En eau douce, du carbone ancien peut aussi modifier l’âge apparent, comme dans le dossier de White Sands. [1, 2]\n\nCommence par le matériau et ses échanges de carbone. La position géographique du gisement ne suffit pas si l’organisme mesuré a tiré une partie de son carbone d’une autre source."
    ],
    [
      "Conventions chronologiques",
      "Les unités ka et Ma représentent respectivement mille et un million d’années. Pour le radiocarbone, la convention BP fixe l’origine à 1950. Un âge BP non calibré reste dans l’échelle conventionnelle du radiocarbone. Le qualifier de cal BP suppose qu’une calibration a déjà eu lieu. Pour rapprocher deux valeurs, vérifie d’abord leur unité, leur origine temporelle et la méthode utilisée."
    ],
    [
      "Lire une date",
      "La calibration peut donner plusieurs plages disjointes. Historic England présente pour GrA-24663 les plages 749–685, 666–638 et 567–385 cal BC, avec des masses de probabilité de 11 %, 5 % et 79 %. Elles totalisent 95 %. L’exercice utilise les bornes arrondies vers l’extérieur à la décennie, soit 750–680, 670–630 et 570–380. Les masses rapportées restent celles des plages calculées. [2]\n\nSi tu remplaces ces trois plages par une moyenne, le chiffre peut être dans un creux de probabilité. Il masque aussi la différence entre les trois masses. Rapporte le code de l’échantillon, la mesure et son incertitude, la courbe, les plages et le contexte. Ainsi, on peut examiner séparément la mesure et l’hypothèse historique qui lui donne un sens."
    ],
    [
      "Datations complémentaires",
      "La dendrochronologie compare des séries de cernes et situe la croissance dans un calendrier si une série de référence convient. La luminescence d’un sédiment peut estimer le temps écoulé depuis la dernière exposition suffisante des grains à la lumière. Une exposition incomplète peut laisser un signal antérieur dans le sédiment.\n\nDans le cas d’un bois utilisé pour une construction, le dernier cerne conservé, l’abattage, la construction et le remploi peuvent être des événements distincts. Une seconde méthode devient informative quand elle aide à tester leur association. Précise ce qu’elle mesure et quels biais elle partage ou non avec la première."
    ],
    [
      "Argumentation et éthique",
      "Avant de défendre une conclusion, donne le contexte, la méthode, les résultats et leurs incertitudes. Formule ensuite une explication concurrente et la donnée qui la départagerait de la première. À Irhoud, on compare les événements renseignés par un silex chauffé et une dent. À White Sands, on éprouve une chronologie obtenue sur des graines par des mesures qui répondent à d’autres biais.\n\nLes autorisations, la conservation et le traitement digne des restes humains font partie du travail. La documentation permet de justifier les prélèvements et de conserver les informations nécessaires aux comparaisons futures."
    ],
    [
      "Glossaire",
      "Unité stratigraphique : événement ou dépôt individualisé. Intrusion : élément introduit après formation du contexte. Résidualité : matériau ancien redéposé. Calibration : conversion probabiliste vers le calendrier. Terminus post quem : date après laquelle un événement peut avoir eu lieu."
    ],
    [
      "Synthèse",
      "Ordonne les unités avec leurs relations directes. Demande ensuite quel événement a formé le matériau daté. Garde les plages et les incertitudes, puis justifie le passage entre la mesure et l’histoire du site. Cette méthode permet de rouvrir les cinq dossiers précédents avec une même grille d’enquête."
    ]
  ],
  "diagram": [
    "Coupe fictive : ordre des événements",
    [
      "Unité",
      "Observation",
      "Relation"
    ],
    [
      [
        "A",
        "Sol intact",
        "Antérieur à B"
      ],
      [
        "B",
        "Remblai sur A",
        "Antérieur à la fosse C"
      ],
      [
        "C",
        "Fosse coupant A et B",
        "Postérieure à A et B"
      ],
      [
        "D",
        "Remplissage de C",
        "Postérieur au creusement"
      ]
    ]
  ],
  "dossier": "Lire le graphique de calibration et l'exemple GrA-24663 dans Historic England [2], puis le résumé de Reimer et al. [1]. Pourquoi plusieurs plages ? Corrigé : les irrégularités de la courbe rendent plusieurs dates calendaires compatibles avec une mesure. Liens originaux externes ; article [1] CC BY 4.0, aucune figure reproduite.",
  "activity": "Laboratoire : dans la coupe fictive, ordonner A, B, C, D. Un charbon ancien est redéposé dans D : date-t-il exactement la fosse ? Dans l'exemple réel GrA-24663 [2], les plages sont 750–680, 670–630 et 570–380 cal BC, avec 11 %, 5 % et 79 %. Calculer la somme et expliquer pourquoi une date moyenne est trompeuse.\n\nAtelier complémentaire : Dans une coupe fictive, un objet récent pénètre dans une couche ancienne par un terrier. Distinguer intrusion et résidualité et proposer un contrôle.",
  "correction": "1. A précède B par superposition ; C recoupe A et B ; D remplit C. Ordre : A, B, C, D.\n2. Le charbon résiduel a pu être produit bien avant son redépôt. Sa mesure ne date donc pas exactement le creusement.\n3. Additionner les probabilités des plages disjointes : 11 + 5 + 79 = 95 %.\n4. Les années entre les plages ne sont pas incluses dans cet ensemble d’intervalles. Une moyenne peut tomber dans un creux de probabilité ; conserver les plages, leurs poids et le protocole de calibration.\n\nAtelier complémentaire : Intrusion : objet plus récent introduit dans un dépôt ancien. Résidualité : matériau ancien redéposé dans un dépôt récent. Documenter les limites du terrier et les relations stratigraphiques avant de dater le dépôt.",
  "quiz": [
    "Une fosse coupe deux couches. Quand a-t-elle été creusée ?",
    [
      "Avant les deux couches",
      "Après leur formation",
      "À une date déterminée uniquement par sa profondeur"
    ],
    1,
    "Une relation de recoupement établit une chronologie relative."
  ],
  "seminar": "Dossier de synthèse du cycle : 600 mots comparant deux études des leçons 1 à 5. Identifier contexte, méthode, résultat, incertitude et hypothèse alternative. Barème /20 : contexte 4, méthodes 6, critique 6, références 4.",
  "review": "J+2 reconstruire la coupe ; J+7 interpréter les intervalles ; J+30 refaire le dossier comparatif.",
  "flashcards": [
    [
      "Contexte archéologique ?",
      "Position, relations et circonstances de découverte."
    ],
    [
      "Stratigraphie ?",
      "Étude des dépôts et de leurs relations."
    ],
    [
      "Superposition non perturbée ?",
      "Le dépôt supérieur est plus récent."
    ],
    [
      "Une fosse coupe une couche : ordre ?",
      "La couche précède le creusement."
    ],
    [
      "Remplissage avant creusement ?",
      "Non."
    ],
    [
      "Ordre A B C D du laboratoire ?",
      "A, B, creusement C, remplissage D."
    ],
    [
      "Pourquoi documenter chaque unité ?",
      "La fouille modifie irréversiblement le contexte."
    ],
    [
      "Taphonomie ?",
      "Processus modifiant les restes avant découverte."
    ],
    [
      "Absence de vestige égale absence passée ?",
      "Non."
    ],
    [
      "Intrusion ?",
      "Élément introduit après formation du contexte."
    ],
    [
      "Résidualité ?",
      "Matériau ancien redéposé."
    ],
    [
      "Charbon résiduel date-t-il exactement le dépôt ?",
      "Non."
    ],
    [
      "Carbone 14 : principe ?",
      "Décroissance radioactive après cessation des échanges."
    ],
    [
      "Pourquoi calibrer ?",
      "Variations du carbone 14 atmosphérique."
    ],
    [
      "IntCal20 : domaine ?",
      "Échantillons terrestres de l'hémisphère Nord."
    ],
    [
      "Étendue IntCal20 ?",
      "Jusqu'à 55 000 cal BP."
    ],
    [
      "BP cal : origine ?",
      "1950."
    ],
    [
      "Échantillon marin : même courbe ?",
      "Non, Marine20 et correction pertinente."
    ],
    [
      "Probabilités de l'exemple ?",
      "11 %, 5 %, 79 %."
    ],
    [
      "Somme ?",
      "95 %."
    ],
    [
      "Pourquoi éviter la moyenne unique ?",
      "Elle peut masquer des intervalles disjoints."
    ],
    [
      "Métadonnées d'une datation ?",
      "Code laboratoire, mesure, incertitude, courbe et intervalles."
    ],
    [
      "Dendrochronologie ?",
      "Comparaison des séries de cernes."
    ],
    [
      "Luminescence : événement possible ?",
      "Dernière exposition à la lumière de grains minéraux."
    ],
    [
      "Terminus post quem ?",
      "Limite après laquelle un événement peut avoir eu lieu."
    ],
    [
      "Tester une hypothèse ?",
      "Prédictions et preuves indépendantes."
    ],
    [
      "Pourquoi conserver les données brutes ?",
      "Permettre réanalyse et vérification."
    ],
    [
      "Règle éthique ?",
      "Autorisations, conservation et traitement digne des restes."
    ]
  ],
  "sources": [
    [
      "P. J. Reimer et al.",
      "The IntCal20 Northern Hemisphere Radiocarbon Age Calibration Curve (0–55 cal kBP)",
      "2020",
      "https://doi.org/10.1017/RDC.2020.41",
      "Radiocarbon 62, 725–757 ; CC BY 4.0 ; domaine de calibration.",
      "anglais"
    ],
    [
      "Historic England",
      "Radiocarbon Dating and Chronological Modelling: Radiocarbon Dating",
      "2022",
      "https://historicengland.org.uk/images-books/publications/radiocarbon-dating-chronological-modelling/radiocarbon-dating/",
      "Section 1.5, calibration et exemple GrA-24663.",
      "anglais"
    ],
    ["Historic England", "Excavation Recording Manual, module 2", "2018", "https://historicengland.org.uk/content/docs/research/historic-england-archaeological-recording-manual-2018/#page=29", "Section 2.3 consultée le 02/12/2026 : relations directes et matrice.", "anglais"],
    ["CIfA", "Dating & Periodisation", "s. d.", "https://www.archaeologists.net/work/toolkits/ag2gp/dating-overview", "Consulté le 02/12/2026 : datations, provenance et résidualité.", "anglais"]
  ]
},
  {
    id: 'uruk', revision: 2, campusSpaces: ['Musée'], title: 'Mésopotamie : Uruk et les premiers comptes',
    goal: 'Relier trois catégories de vestiges à des fonctions urbaines et évaluer ce que les tablettes révèlent de la société.',
    prerequisite: 'Repères facultatifs, sans obligation de suivre les cours précédents : Néolithiques et domestications.',
    overview: "<p><strong>Introduction.</strong> À la fin du IVe millénaire avant notre ère, Uruk concentre des habitants, des bâtiments et des activités spécialisées au sud de la Mésopotamie. Quelles traces permettent d’expliquer comment une telle ville fonctionne ? Nous partirons de l’approvisionnement et des ateliers, puis nous lirons une tablette comme le produit d’une institution.</p><p><strong>Passerelle facultative et approfondissement :</strong> Économie : comparer les circuits de redistribution.</p>",
    sections: [
      ["Reconnaître une ville","Uruk est un centre majeur du sud mésopotamien à la fin du IVe millénaire avant notre ère. Son étendue, ses ensembles monumentaux et les traces de production spécialisée invitent à penser ensemble population, organisation du travail et relations avec un arrière-pays. La combinaison des indices compte davantage qu’un seuil universel de superficie. [1] Un bâtiment monumental signale un investissement, tandis que des déchets regroupés près de fours peuvent renseigner sur la production. Pour parler d’un système urbain, posez une troisième question : comment les habitants et les activités sont-ils reliés aux autres établissements ? Enquêter sur les lieux de production ou de stockage aide à passer de la description d’un grand site à celle de son rôle régional. [1] Lecture de plan [5] : le plan 2.2 localise des sondages ; le 2.3 distingue des états successifs d’architecture. La description d’Eanna signale que certains vestiges ne subsistent qu’en fragments et en quelques rangées de briques crues. Un relevé de fragments et leur restitution répondent à deux questions différentes. Ne confondez pas l’étendue des secteurs fouillés, la surface occupée et le nombre de bâtiments contemporains."],
      ["Approvisionner et coordonner","Des habitants qui travaillent régulièrement dans des ateliers ont besoin d’un approvisionnement en denrées et matériaux. On peut formuler des hypothèses sur leur circulation par les échanges, les institutions ou des réseaux domestiques. Des empreintes de sceaux, des contenants standardisés et des tablettes signalent des pratiques de contrôle et de mesure. Leur présence seule livre peu sur les proportions respectives de ces différents circuits. [1, 2] Suivez une denrée jusqu’à son lieu de consommation. Elle peut passer par un entrepôt administré, être échangée entre producteurs et ateliers ou être acheminée par des ménages. Ces circuits peuvent coexister. Exemple fictif : deux ateliers utilisent des jarres identiques, mais les analyses d’argile indiquent deux productions locales. Cela appuie la diffusion d’une forme commune et invite à vérifier séparément qui organisait la distribution. Des scellés identiques attachés à des livraisons datées constitueraient un autre indice."],
      ["Écrire pour compter","Une partie importante des premiers documents d’Uruk relève de l’administration. Les signes et les nombres permettent de comparer des quantités, de nommer des catégories et de garder une trace au-delà de la mémoire individuelle. Une tablette qui classe une denrée éclaire la façon dont une institution la comptait. D’autres activités, peu consignées ou effectuées sur des supports périssables, restent moins visibles. [2] Notice intégrée : la tablette du Metropolitan Museum (inventaire 1988.433.3), en argile, mesure 4,5 × 6,85 × 1,6 cm et est datée vers 3100–2900 avant notre ère (période de Jemdet Nasr). Elle consigne du malt et de l’orge concassée. Elle est donc postérieure aux premières tablettes que la notice situe vers 3300 avant notre ère ; elle ne doit pas servir à dater à elle seule l’invention de l’écriture. La provenance d’Uruk est probable et le musée propose un lien avec la distribution de grain par une grande institution. Séparez les entrées identifiées, l’attribution de provenance et l’hypothèse sur le circuit de distribution. La possibilité de lire certaines catégories ne permet pas de mesurer la part des livraisons qui échappaient à cette comptabilité. [3]"],
      ["Comparer à bonne échelle","Le mot « première » dépend des critères retenus et de l’état des fouilles. Urbanisation, formation de l’État et apparition de l’écriture sont des phénomènes distincts : aucun ne constitue à lui seul un critère universel de civilisation. À l’échelle régionale, une forme céramique commune peut circuler par migration, commerce ou imitation. Pour défendre une domination politique, il faut montrer des indices supplémentaires de décisions ou d’administration partagées. [1] Pour comparer deux sites, vérifiez d’abord la contemporanéité des couches et l’étendue des surfaces fouillées. Une seule archive abondante peut refléter un lieu de dépôt favorable autant qu’une administration importante. Confrontez ensuite la concentration de ces documents à la répartition d’indicateurs indépendants comme les installations de stockage."],
      ["Synthèse","La taille et les monuments d’Uruk éclairent l’ampleur de la coordination. Les ateliers, les contenants et les scellés permettent de comparer des circuits d’approvisionnement. Les tablettes documentent les opérations que leurs auteurs ont choisi d’enregistrer. Une conclusion sur l’ensemble de la ville exige de confronter ces trois types de traces."]
    ],
    diagram: ['Relier trois archives matérielles à des fonctions urbaines', ['Archive', 'Question de recherche'], [['Bâtiments monumentaux', 'Qui organise la construction et l’entretien ?'], ['Scellés et contenants', 'Qui contrôle l’accès et mesure les quantités ?'], ['Tablettes de comptes', 'Que choisit-on de consigner et pour qui ?']]],
    dossier: "À partir de la notice de la tablette d’orge intégrée au cours [3], relevez une information directement documentée et une interprétation du musée. Expliquez ce qu’il faudrait observer ailleurs pour vérifier la portée du système de distribution. L’article de synthèse [2] prolonge cette lecture. Comparez ensuite le plan des sondages et la planche des états successifs d’Eanna [5], ou leur description intégrée. Expliquez pourquoi une zone non sondée et une construction absente de la planche ne fournissent pas la même information.",
    activity: 'Cas fictif. Trois quartiers livrent les mêmes bols, mais les tablettes proviennent d’un seul ensemble. Proposez deux modèles de distribution et une observation discriminante.',
    correction: 'Les bols peuvent avoir circulé par une redistribution institutionnelle ou par des réseaux indépendants imitant une forme commune. Une carte des lieux de fabrication, associée à des analyses de pâte et à la répartition des scellés, permettrait de préciser le premier modèle. Le nombre de tablettes dépend aussi des lieux fouillés et de leur conservation.',
    quiz: ['Une tablette administrative renseigne d’abord sur…', ['Le revenu de toutes les familles', 'Les catégories et quantités suivies par ses auteurs', 'Les frontières de la ville'], 1, 'La tablette conserve une opération de classement ou de compte. L’étendue de ce système doit être établie par d’autres documents.'],
    seminar: 'Quels raisonnements différents mènent de la standardisation matérielle à l’hypothèse de coordination ?',
    review: 'À J+2, définissez deux critères de ville. À J+7, expliquez un biais de conservation des archives.',
    sources: [
      ['Metropolitan Museum of Art', 'Uruk: The First City', '2003', 'https://www.metmuseum.org/essays/uruk-the-first-city', 'Synthèse du 1er octobre 2003, paragraphes sur la ville vers 3200 av. J.-C. et la période dynastique archaïque, relus le 03/12/2026.'],
      ['Ira Spar', 'The Origins of Writing', '2004', 'https://www.metmuseum.org/essays/the-origins-of-writing', 'Synthèse du 1er octobre 2004, paragraphes sur les archives et leurs limites linguistiques, relus le 03/12/2026.'],
      ["Metropolitan Museum of Art","Administrative account with entries concerning malt and barley groats","s. d.","https://www.metmuseum.org/art/collection/search/327385","Notice d’objet 1988.433.3, rubriques Overview et Artwork Details consultées le 03/12/2026 ; photographie indiquée domaine public ; provenance probable, distribution par un grand temple interprétée.","anglais"],
      ["Centre du patrimoine mondial de l’UNESCO","Les Ahwar du sud de l’Iraq : fiche du bien inscrit","2016","https://whc.unesco.org/en/list/1481/","Partie sur les villes mésopotamiennes et leur milieu. Pour les plans d’Eanna, utiliser la source [5].","anglais","03/12/2026"],
      ["UNESCO, dossier de candidature ; description de Margarete van Ess","Section III, Main Archaeological Features","2016","https://whc.unesco.org/document/169033#page=85","Pages imprimées 57–59 : description d’Eanna, plans 2.2 et 2.3. Niveaux superposés et conservation fragmentaire. Pas de reproduction de figure.","anglais"]
    ]
  },
  {
    id: 'nil', revision: 2, title: 'Égypte ancienne : le Nil, la royauté et la Nubie',
    goal: 'Expliquer la formation de la royauté égyptienne en associant milieux, institutions et circulation, puis critiquer une image officielle.',
    prerequisite: 'Repères facultatifs, sans obligation de suivre les cours précédents : Mésopotamie : Uruk et les premiers comptes.',
    overview: "<p><strong>Introduction.</strong> La vallée du Nil relie des sites éloignés, de la Nubie au delta. Comment les milieux, les échanges et les institutions éclairent-ils l’émergence des royautés ? Deux objets, la palette de Narmer et le brûle-parfum de Qustul, permettent de comparer des images d’autorité produites dans des contextes différents.</p><p><strong>Passerelle facultative et approfondissement :</strong> Histoire de l’art : comparer les représentations royales.</p>",
    sections: [
      ["Un milieu aménagé","La vallée et le delta du Nil offrent des terres cultivables et un axe de déplacement. Les crues renouvelaient l’accès à l’eau et aux sédiments, avec des conséquences variables selon leur hauteur et les lieux. Les institutions déterminent une partie de la manière dont l’eau, le travail et les récoltes sont organisés. La Haute-Égypte est au sud, en amont. La Basse-Égypte s’ouvre sur le delta au nord. Les cataractes sont des secteurs du fleuve où les rapides et les rochers gênent la navigation ; leurs effets varient selon les chenaux, la saison et les moyens de transport. [1] À l’échelle d’une parcelle, l’accès à l’eau concerne le calendrier et les possibilités de culture. À l’échelle de la vallée, le fleuve facilite le déplacement de ressources et de personnes. Pour expliquer la formation d’un royaume, il faut encore montrer quelles communautés coordonnent ces flux et quelles preuves attestent la portée de leur pouvoir. [1]"],
      ["Former un royaume","La chronologie du Met [2] situe le prédynastique vers 4500–3100, la période dynastique ancienne vers 3100–2649 et l’Ancien Empire vers 2649–2150 avant notre ère. Ce sont des repères historiographiques approchés. Le passage aux premières dynasties correspond à des changements dans les institutions et la portée du pouvoir, dont l’image royale n’est qu’une trace. Une image de victoire royale témoigne de ce qu’un commanditaire choisit de rendre visible. Pour discuter la durée ou la géographie du processus, confrontez-la aux sépultures, aux pratiques administratives et à la distribution des objets entre sites. [1, 2] Notice intégrée : sur une face de la palette cérémonielle conservée au Caire, Narmer porte la couronne blanche et lève une massue au-dessus d’un captif. Identifiez d’abord le geste, les attributs et la relation entre les figures. L’interprétation minimale porte sur la représentation d’une victoire royale. Identifier une bataille décisive et la localiser réclamerait un autre témoignage ou des indices archéologiques indépendants. [4] La figure 3.18 du manuel OpenStax [1] présente les deux faces : couronne blanche sur la scène de domination, couronne rouge dans le registre de procession de l’autre face. Le manuel situe la palette vers 3150–3000 av. J.-C. Ces attributs permettent de discuter la représentation d’une autorité sur les deux régions, sans fixer la date exacte ni les étapes de leur unification. Le serekh est un encadrement du nom royal associé à la façade de palais. Identifier un nom inscrit permet une attribution ; cela ne fixe pas à lui seul l’événement figuré. La Haute-Égypte se situe au sud, en amont du delta ; la Basse-Égypte au nord. [1]"],
      ["Travailler sur les frontières","La Nubie, en amont sur le Nil, possède ses propres trajectoires politiques et économiques. Les relations entre groupes de la vallée incluent échanges, changements d’alliances, rivalités et conquêtes à des moments différents. Une histoire construite seulement à partir des monuments royaux égyptiens donne une place disproportionnée à la vision de leurs commanditaires. [1, 3] Le brûle-parfum E24069 provient de la tombe L24 de Qustul en Basse-Nubie. La notice de Chicago situe la pièce vers 3100 avant notre ère. L’objet est fragmentaire et son décor a été restitué en partie. Dans la restitution publiée figurent des embarcations, un faucon et un motif interprété comme une couronne blanche. [5] La palette de Nekhen et le brûle-parfum appartiennent à deux contextes différents, un dépôt associé à un sanctuaire et une sépulture. La ressemblance suggère un répertoire partagé ou circulant. La chronologie, les ateliers et les contextes de dépôts sont nécessaires pour discuter le sens des emprunts. Le cours suivant étudie les traditions matérielles nubiennes et plusieurs formes d’organisation à partir de Qustul et de Kerma."],
      ["Royauté et travail","Organiser la construction d’un monument suppose de rassembler des matériaux, de coordonner des équipes et d’assurer leur subsistance. Ces inférences sont compatibles avec plusieurs régimes de mobilisation du travail. Identifier la condition des personnes exige de croiser des indices sur l’habitat, la vie quotidienne et les documents administratifs. [1] Pour exploiter une image officielle, séparez commanditaire, public et finalité. Une scène de victoire insiste sur une capacité à dominer. Pour étudier les personnes mobilisées sur un chantier, recherchez d’autres séries : lieux d’habitation, inscriptions quand elles existent, restes alimentaires et traces d’approvisionnement. Chaque série renseigne une dimension différente du travail."],
      ["Synthèse","Le Nil offre des ressources et un axe de circulation. Les institutions et les relations entre groupes expliquent comment ces possibilités prennent des formes historiques différentes. Les objets de Nekhen et de Qustul éclairent les représentations du pouvoir et la circulation de motifs. La reconstruction des événements et des frontières demande des indices supplémentaires."]
    ],
    diagram: ['Quatre échelles pour lire la vallée du Nil', ['Échelle', 'Indice', 'Question'], [['Parcelle', 'Sédiments et relief', 'Quelles conditions de culture ?'], ['Site', 'Sépultures et objets', 'Quels écarts de statut ?'], ['Vallée', 'Transport fluvial', 'Comment circulent les ressources ?'], ['Royaume', 'Image royale', 'Quelle autorité est mise en scène ?']]],
    dossier: "Comparez la palette découverte à Nekhen [4] et le brûle-parfum de la tombe L24 de Qustul [5]. Formulez une observation et une interprétation pour chaque objet. Puis précisez ce que l’écart entre un contexte cérémoniel et un contexte funéraire change à votre comparaison.",
    activity: 'En 150 mots, utilisez une même scène pour défendre deux affirmations de force différente. Proposez la preuve supplémentaire nécessaire à la plus ambitieuse.',
    correction: 'Affirmation solide. La scène met en avant un roi victorieux et donne un langage visuel à son autorité. Affirmation plus ambitieuse. Elle représenterait une bataille déterminante et localisable. Cherchez une datation de la scène et une convergence de preuves archéologiques ou textuelles indépendantes.',
    quiz: ['Quelle question est la plus directement accessible par l’étude d’une image royale ?', ['Le nombre de combattants', 'La forme d’autorité que l’image met en scène', 'La date exacte d’une bataille'], 1, 'Une image de prestige témoigne de choix de représentation. Une reconstruction événementielle exige d’autres indices.'],
    seminar: 'Que change une histoire du Nil racontée à partir de plusieurs centres, dont des sites nubiens ?',
    review: 'À J+2, séparez trois types de preuves. À J+7, comparez une source royale à une tablette administrative d’Uruk.',
    sources: [
      ['OpenStax', 'Ancient Egypt', '2023', 'https://openstax.org/books/world-history-volume-1/pages/3-3-ancient-egypt', 'Section 3.3, figures 3.17–3.18 et tableau 3.1, consultés le 03/12/2026. Photographie de la palette créditée Jean88/Wikimedia Commons, CC0 1.0.'],
      ['Metropolitan Museum of Art', 'Egypt, 8000–2000 B.C.', '2000', 'https://www.metmuseum.org/de/toah/ht/02/afe', 'Frise, rubriques ANCIENT EGYPT et ANCIENT NUBIA, consultée le 03/12/2026.'],
      ['University of Cape Town', 'Africa in Question: Ancient & Pre-colonial Africa between the Past & Present', 's. d.', 'https://humanities.uct.ac.za/department-historical-studies/our-degrees-undergraduate-studies/africa-question-ancient-pre-colonial-africa-between-past-present', 'Cadre comparatif pour l’Égypte, la Nubie et les historiographies africaines.'],
      ["Egyptian Museum Cairo","Narmer Palette","s. d.","https://egyptianmuseumcairo.eg/artefacts/narmer-palette-collection/","Détails, découverte à Nekhen et description des scènes consultés le 03/12/2026. La lecture en termes de conquête est interprétative.","anglais"],
      ["Institute for the Study of Ancient Cultures, University of Chicago","Qustul Incense Burner, catalogue des objets n° 10","2011","https://isac-idb-static.uchicago.edu/multimedia/88/oimp33.pdf#page=162","Objet 10 et figure C2. Contexte L24, état fragmentaire et restitution du décor.","anglais"]
    ]
  },
  {
    id: 'nubie-kerma', revision: 2, title: 'Nubie et premiers États du Nil : de Qustul à Kerma',
    plan:[[0,'Identifier un dossier funéraire'],[2,'Comparer les habitats et les réserves'],[4,'Tester les hypothèses de continuité et d’échanges']],
    assessmentGuide:{
      quiz:2, exercise:[2,3], seminar:[1,3,6],
      rubric:['Identifier et dater les deux contextes · 6 points','Construire un indicateur comparable · 6 points','Distinguer ce que les traces appuient de ce qu’elles ne prouvent pas · 6 points','Citer les dossiers · 2 points'],
      answer:'Comparer l’investissement et les accès par phase. Le brûle-parfum E24069 de la tombe L24, fragmentaire et restitué pour une partie du décor, éclaire la représentation funéraire d’élites. La Deffufa occidentale documente un chantier urbain transformé, non la même activité ou période. Ne pas traiter ces deux pièces comme des signes équivalents de centralisation. Pour tester une continuité, rechercher des séquences intermédiaires datées et des traces comparables de transmission.'
    },
    criticalDocuments:[
      [5,'Qustul · Identifier l’objet et la restitution','Dans le résumé intégré, distinguez ce qui est assurément conservé de ce qui relève de la restitution du décor.','La notice E24069 identifie le brûle-parfum fragmentaire de la tombe L24. La couronne blanche relève d’une lecture du décor reconstitué ; le dépôt funéraire est enregistré, mais ne fixe ni la priorité d’une royauté ni la limite de son territoire.'],
      [2,'Pré-Kerma · Lire la relation entre habitat et nécropole','Les fosses sous les tombes et les céramiques apparentées à d’autres sites établissent-elles une continuité avec Kerma ?','La relation physique établit un ordre local entre occupations et tombes. La comparaison de céramiques aide à situer des horizons ; la continuité d’occupation exigerait des séquences intermédiaires et des usages reliés.']
    ],
    goal: 'Comparer les preuves funéraires, domestiques et urbaines, puis tester deux modèles d’organisation politique en Nubie.',
    prerequisite: 'Repères facultatifs : Nil et royauté ; méthodes archéologiques. Une sépulture, un habitat et une inscription renseignent des pratiques et des échelles différentes. Les dates av. n. è. décroissent vers le présent.',
    overview: "<p><strong>Question directrice.</strong> Comment reconstruire des pouvoirs nubiens sans faire de la documentation égyptienne le cadre de toute l’enquête ? Nous partirons des objets et habitats de la vallée, puis suivrons les transformations de Kerma et les échanges entre plusieurs régions.</p><p><strong>Repères.</strong> Basse-Nubie désigne ici les régions d’aval proches des deux premières cataractes. La région de Kerma est en Haute-Nubie, au sud de la troisième. Ce sont des repères géographiques souples, distincts des frontières politiques. [2, 4]</p>",
    sections: [
      ["Le groupe A, une catégorie archéologique","Les archéologues regroupent sous l’appellation groupe A des assemblages de Basse-Nubie de la fin des IVe et du début du IIIe millénaires avant notre ère. Les ressemblances entre céramiques, formes de tombes et pratiques permettent d’ordonner des séries. Elles ne donnent pas le nom d’un peuple, sa langue ou les frontières d’un royaume. À Qustul, la fouille du cimetière L a révélé des tombes très différentes en dimensions et en équipement. Beaucoup étaient pillées. Williams décrit à la fois des importations, des objets de fabrication locale et des objets difficiles à attribuer, notamment certaines perles. [1] Comparez le matériau, le lieu de production, la circulation et le dépôt. Ces quatre questions donnent des réponses différentes même lorsque l’objet a été retrouvé dans une tombe bien localisée."],
      ["Qustul et les élites du fleuve","L’objet E24069 est un brûle-parfum fragmentaire de la tombe L24. Sa restitution rapproche des embarcations, un faucon et un motif interprété comme une couronne blanche. Le dépôt funéraire et la différenciation des tombes étayent l’existence d’élites locales. Le décor permet d’interroger les échanges de conventions visuelles entre plusieurs centres de la vallée. On peut aussi se demander si des élites locales s’approprient ou réélaborent ces conventions. La comparaison avec Nekhen ne suffit pas à classer les deux objets dans un ordre précis au sein d’une fourchette chronologique, ni à prouver la priorité ou la domination d’une royauté. Pour départager les hypothèses, rechercher des motifs comparables dans des ensembles indépendamment datés et des traces d’ateliers. [1, 5]"],
      ["Pré-Kerma, habiter et stocker","Des traces d’habitat ont été retrouvées sous des tombes plus récentes de la nécropole orientale de Kerma. Le rapport de Honegger identifie des fosses de stockage et compare les céramiques à celles d’autres sites, dont Saï et Arduan. [2] Une fosse peut renseigner la production, la mise en réserve ou la consommation. Pour remonter vers l’organisation collective, examinez les groupements de fosses, les accès et leur contemporanéité. Une concentration peut correspondre à un stock commun ou à une succession d’unités domestiques. La proximité des sites de Pré-Kerma et de l’agglomération plus tardive fournit une hypothèse de continuité. La mission distingue cette hypothèse de sa démonstration. [3]"],
      ["Kerma, habitat urbain et pouvoir","Le dossier soudanais situe l’essor de Kerma vers 2500 avant notre ère. La ville réunit fortifications partielles, espaces d’habitat, réserves, ateliers et constructions monumentales. Le secteur de la Deffufa occidentale, massif de briques crues transformé au fil du temps, concentre plusieurs fonctions. [3, 4] Ces indices suggèrent une coordination durable. Pour en estimer l’échelle, séparez l’espace aménagé à une date donnée, les transformations accumulées et les biens dont on connaît l’origine. La nécropole oriente l’enquête vers les distinctions sociales ; le plan des habitats et des réserves pose d’autres questions. La concentration ou la distribution géographique de leurs accès peut aider à discuter le pouvoir et ses relais."],
      ["Relations avec l’Égypte et autres réseaux","Les assemblages et scellés témoignent de circulations engageant l’Égypte, les régions africaines de l’intérieur et la mer Rouge. [4] Un bien peut être obtenu par échange, don, déplacement d’artisans ou prise, selon le contexte. Dans le dossier de Dokki Geil, la mission décrit plusieurs états et des architectures variées. L’expansion égyptienne du début de la XVIIIe dynastie se situe vers la fin du royaume de Kerma, autour du milieu du IIe millénaire dans la chronologie de travail. [3, 4] Les textes égyptiens apportent des indications sur certains conflits et sur le nom de Koush. Leur point de vue doit être comparé aux plans, aux productions locales et aux archives funéraires nubiennes. Les périodes postérieures de Napata constituent un autre dossier."],
      ["Glossaire","Groupe A : catégorie d’assemblages, à délimiter dans l’espace et le temps. Pré-Kerma : appellation archéologique de contextes antérieurs au royaume de Kerma en Haute-Nubie. Deffufa : édifice massif de briques crues dans l’usage local décrit par le dossier soudanais. Scellé : empreinte ou dispositif utilisé pour fermer, marquer ou contrôler un accès. Un lien de provenance entre objet et contexte exige un enregistrement de fouille."],
      ["Synthèse","Qustul éclaire les distinctions funéraires et le langage visuel des élites. Les habitats pré-Kerma invitent à étudier les réserves et les activités locales. Kerma fait apparaître une autre échelle de coordination avec des quartiers, des ateliers et des monuments plusieurs siècles plus tard. Étudiez la continuité comme une hypothèse vérifiable à partir de séquences datées et de critères explicites."]
    ],
    diagram: ['Trois archives nubiennes', ['Contexte', 'Trace', 'Question ouverte'],
      [['Qustul', 'Cimetière L, E24069', 'Quels réseaux diffusent les codes visuels ?'],
       ['Pré-Kerma', 'Fosses et céramiques sous une nécropole', 'Quelles unités stockent et à quelle date ?'],
       ['Kerma', 'Habitats, réserves, Deffufa', 'Qui finance, décide et accède ?']]],
    dossier: 'Utilisez les résumés intégrés (tombes pillées, céramiques associées aux fosses et secteurs de Kerma). Pour chaque trace, écrivez ce qui est observé, quelle hypothèse peut être mise à l’épreuve et ce qui manque encore. Les publications liées servent à vérifier les descriptions ou approfondir ; elles ne sont pas nécessaires pour répondre.',
    activity: 'Dossier fictif. Une parcelle livre douze fosses. Sept sont comblées avant la construction du mur qui borde les cinq autres. Comparez deux hypothèses sur la gestion du stockage et le rôle du contexte.',
    correction: 'Il faut distinguer au minimum deux états. Le total de douze n’est pas le nombre de stocks simultanés. Des unités domestiques successives et un stockage partagé restent plausibles ; comparer la distribution des volumes, les accès et des datations de dépôts primaires.',
    quiz: ['Quelle preuve renforcerait le mieux l’hypothèse de continuité entre deux habitats ?', ['Un nom donné tardivement', 'Des occupations rapprochées, des contextes datés et des continuités techniques contrôlées', 'Deux objets de forme vaguement semblable'], 1, 'Une suite de contextes rapproche les occupations dans le temps et permet de tester les ressemblances et les ruptures.'],
    seminar: 'Les sépultures de Qustul et la Deffufa permettent-elles de poser la même question sur l’autorité ? Formulez un indicateur comparable et une limite chronologique.',
    review: 'À J+2, distinguez trois archives nubiennes. À J+7, reformulez l’hypothèse de continuité et la preuve qui lui manque.',
    sources: [
      ['Bruce B. Williams · University of Chicago', 'Excavations Between Abu Simbel and the Sudan Frontier, Part 1: The A-Group Royal Cemetery at Qustul: Cemetery L', '1986', 'https://isac-idb-static.uchicago.edu/multimedia/708/oine3.pdf#page=146', 'Rapport, chap. 3, objets locaux/importés et pillage des tombes.'],
      ['Matthieu Honegger · Sudan & Nubia', 'The Pre-Kerma: a cultural group from Upper Nubia prior to the Kerma civilisation', '2004', 'https://www.kerma.ch/documents/Publications_PDF/Honegger_Sudan%26Nubia_PreKerma.pdf#page=2', 'Introduction, stockage et comparaisons entre sites.'],
      ['Mission archéologique suisse au Soudan', 'Site de Kerma', 's. d.', 'https://kerma.ch/en/site/', 'Sections City of Kerma et Doukki Gel.'],
      ['Sudanese National Commission for Education, Science and Culture', 'The Monuments of the Kingdom of Kerma and Dokki Geil', '2022', 'https://whc.unesco.org/en/tentativelists/6594', 'Dossier sur la liste indicative : Deffufa, production et échanges.'],
      ['ISAC · University of Chicago', 'Qustul Incense Burner, catalogue objet 10', '2011', 'https://isac-idb-static.uchicago.edu/multimedia/88/oimp33.pdf#page=162', 'Notice E24069 et figure C2.']
    ]
  },
  {
    id: 'indus', revision: 3, title: 'Indus : villes et pouvoirs sans textes déchiffrés',
    goal: 'Défendre deux modèles d’organisation urbaine compatibles avec les vestiges et préciser leurs limites.',
    prerequisite: 'Repères facultatifs, sans obligation de suivre les cours précédents : Mésopotamie et Égypte ancienne.',
    overview: "<p><strong>Introduction.</strong> Harappa et Mohenjo-Daro appartiennent à un réseau urbain étendu. Les briques, drains et sceaux y renseignent des pratiques communes, alors que les signes restent sans lecture consensuelle. Comment tester différents modèles de coordination à partir de ces traces ?</p><p><strong>Passerelle facultative et approfondissement :</strong> Urbanisme : étudier les réseaux et les limites des archives.</p>",
    sections: [
      ["Une urbanisation distribuée","La phase urbaine harappéenne, approximativement de 2600 à 1900 avant notre ère, associe des centres de tailles différentes dans une région couvrant des parties du Pakistan et de l’Inde actuels. Harappa et Mohenjo-Daro fournissent deux exemples. Les plans et infrastructures observés à un endroit demandent une comparaison avant d’être généralisés. [1, 2] La phase urbaine sert de repère chronologique pour comparer des ensembles contemporains. Elle n’implique pas que chaque ville se développe de la même façon. Un quartier fouillé documente des activités locales. Pour caractériser la ville ou un réseau plus large, comparez plusieurs ensembles datés, ainsi que la distribution des infrastructures. Les villes s’inscrivent dans des paysages distincts, Harappa au Pendjab autour du Ravi et Mohenjo-Daro dans le Sindh sur l’Indus. À Mohenjo-Daro, le plan d’ensemble distingue les reliefs occidentaux, où se situe le Grand Bain, et plusieurs secteurs de la ville basse vers l’est. Dans un secteur résidentiel, rues principales et voies plus étroites n’ont pas la même fonction à supposer. Lisez la légende et l’emprise des secteurs avant d’extrapoler un quadrillage à toute la ville. Le stupa du secteur occidental correspond à une occupation bien plus tardive. [3, 9]"],
      ["Construire et entretenir","Dans plusieurs ensembles urbains, des briques de dimensions récurrentes et des dispositifs de drainage rendent visibles des conventions de construction et un effort d’entretien. Une mesure commune peut se diffuser par apprentissage professionnel, normes civiques, circulation des artisans ou décision d’une autorité plus large. Il faut donc chercher où la convention varie et quel organisme a pu la faire respecter. [1] Exemple fictif : des drains suivent une pente cohérente sur plusieurs rues. Cela montre une coordination à l’échelle du tronçon. Une agence commune pourrait avoir conçu le réseau, ou des quartiers avoir raccordé progressivement leurs installations. Des joints de reprise et des dates de construction décalées appuieraient le second scénario. Des travaux synchrones et des modules identiques appuieraient le premier, en laissant ouverte la question de l’autorité qui les finance. Le rapport de Harappa décrit au tertre E des constructions de plusieurs niveaux en brique crue et cuite, le long d’une rue équipée de drains et de puisards. Une évacuation raccordée indique une relation entre aménagements, qui doit être datée par les reprises. À Mohenjo-Daro, puits, bassins et évacuations posent des questions distinctes d’approvisionnement, d’accès et de rejet. Les termes traditionnels « citadelle » ou « grenier » identifient un secteur ou une hypothèse historique, sans établir la fonction d’un bâtiment par le seul nom. [3, 4] Cas résolu : 10 × 20 × 40 cm correspond à la proportion 1:2:4. Des briques plus petites peuvent suivre la même règle. Kenoyer relève aussi des dimensions qui s’en écartent. Une convention partagée et l’uniformité de tous les bâtiments sont des propositions différentes. [5]"],
      ["Sceaux et signes","Les signes brefs de l’Indus demeurent sans déchiffrement consensuel. Le contexte d’un sceau aide à discuter son usage, par exemple dans des opérations d’identification ou de circulation. Il ne permet guère de lire le titre politique de son propriétaire. La rareté de sépultures royales identifiables laisse ouvertes plusieurs structures de pouvoir. [1] Avant d’interpréter un sceau, distinguez son support, les figures, les signes et le contexte de découverte. Un ensemble de sceaux près d’un espace de stockage renforce une hypothèse de gestion des biens. Il reste nécessaire de tester cette association avec la distribution des objets et d’éventuelles empreintes. On peut ainsi discuter des usages sans attribuer aux signes un sens que les données ne permettent pas de vérifier. Le fragment 49.40.3 du Met est en stéatite chauffée et daté de la phase mature. Le musée identifie le motif dit de licorne, une inscription et un objet dont la fonction est incertaine. Pour le commerce, les sceaux, empreintes et perles de pierre se comparent avec des vestiges du Golfe et de Mésopotamie. Une technique commune peut circuler avec les personnes, les matières ou les objets finis. Attribuer une provenance exige un contexte et, si possible, des analyses. [6, 8] Green propose d’examiner l’action collective et l’hétérarchie à partir de petites structures publiques de Mohenjo-Daro. Ce modèle est une hypothèse à mettre à l’épreuve, à côté d’une coordination plus centralisée. [7]"],
      ["Transformer l’habitat","L’étude des paysages fluviaux suggère des liens entre l’affaiblissement des moussons, les conditions agricoles et le déplacement de certains peuplements. Il faut distinguer changements de réseau urbain et continuité des communautés à d’autres échelles. L’hypothèse environnementale reste à articuler aux adaptations locales et aux changements socio-économiques. [2] Fiche intégrée : Giosan et ses collègues comparent l’histoire des paysages fluviaux à la géographie des occupations. Après la phase urbaine, leur synthèse relève un recul de nombreux grands établissements et un déplacement de la densité des sites vers l’est. Testez deux mécanismes : une baisse des ressources agricoles locales ou une réorganisation des réseaux de circulation. Les chronologies régionales, les restes de cultures et les provenances des matériaux peuvent faire évoluer l’une ou l’autre hypothèse. [2]"],
      ["Synthèse","Un standard architectural atteste une convention. Pour départager coordination locale et décision centralisée, comparez les variations, les lieux de production et les phases de construction. À l’échelle régionale, une diminution de la taille des villes peut coexister avec une continuité de peuplement dans d’autres formes d’habitat."]
    ],
    diagram: ['Un même constat, deux modèles', ['Observation', 'Modèle centralisé', 'Modèle de coordination locale'], [['Standard de brique', 'Norme imposée par une autorité', 'Conventions d’artisans diffusées'], ['Drainage', 'Entretien par une institution commune', 'Accords entre quartiers'], ['Sceaux', 'Contrôle institutionnel', 'Identification entre partenaires']]],
    dossier: "Dans la fiche sur Giosan intégrée au cours [2], distinguez ce qui relève des paysages fluviaux et ce qui relève de la distribution des sites. Formulez une prédiction si l’évolution des ressources agricoles est déterminante, puis une autre si les échanges se réorganisent. Comparez ensuite le plan du tertre E [4] au plan d’ensemble [9]. Sans connexion, reprenez les échelles et les repères donnés dans les deux premières sections, puis nommez le type d’information propre à chacun.",
    activity: 'Cas fictif. Deux villes ont le même rapport de dimensions des briques, mais l’une montre des variantes entre quartiers. Quel modèle cela renforce-t-il ? Quelle collecte pourrait départager les hypothèses ?',
    correction: 'Les variantes par quartier rendent plausible une transmission locale de conventions. Un centre peut aussi imposer une norme générale avec des tolérances. Datez les lots, comparez leurs lieux de fabrication et recherchez l’association avec des marques d’atelier. La chronologie est essentielle si les variantes correspondent à des phases de construction différentes.',
    quiz: ['Que permettent de conclure des briques standardisées à elles seules ?', ['Un souverain unique existait', 'Une convention technique était partagée', 'Il n’y avait aucune hiérarchie'], 1, 'La répétition des proportions documente une norme technique. Son mode de transmission reste à établir.'],
    seminar: 'Quelle part de l’idée de pouvoir centralisé vient des archives écrites que nous possédons pour certaines sociétés ?',
    review: 'À J+2, réexpliquez la distinction entre norme et autorité. À J+7, comparez l’accès au pouvoir à Uruk et à Harappa.',
    sources: [
      ['OpenStax', 'Vedic India to the Fall of the Maurya Empire', '2023', 'https://openstax.org/books/world-history-volume-1/pages/5-4-vedic-india-to-the-fall-of-the-maurya-empire', 'Section introductive sur la civilisation de l’Indus.'],
      ["L. Giosan et al.","Fluvial landscapes of the Harappan civilization","2012","https://pmc.ncbi.nlm.nih.gov/articles/PMC3387054/","Texte intégral : Settlement Dynamics in the Harappan Domain et figure 3. La redistribution régionale des sites n’implique pas un départ simultané de toutes les villes.","anglais","03/12/2026"],
      ['UNESCO et État pakistanais','Archaeological Ruins at Moenjodaro','s. d.','https://whc.unesco.org/en/list/138','Synthèse patrimoniale, secteurs urbains, drainage et occupations ultérieures. Les notices synthétiques divergent sur la formulation du matériau.'],
      ['Projet archéologique de Harappa · Pakistan Archaeology','Excavation at Harappa, 1988','1989','https://www.harappa.com/sites/default/files/pdf/Kenoyer1989_Excavation%20at%20Harappa-1988.pdf#page=53','Rapport et plan du tertre E, rue, drains, puisards et zones non fouillées.'],
      ['J. Mark Kenoyer','Measuring the Harappan World','2010','https://www.harappa.com/sites/default/files/pdf/Kenoyer%202010%20Measuring%20the%20Harappan%20World.pdf#page=10','Pages 113–114, dimensions des briques de différents contextes, variations et standard.'],
      ['Metropolitan Museum of Art','Fragment de sceau 49.40.3','s. d.','https://www.metmuseum.org/art/collection/search/324064','Notice, période, matériau et attribution géographique. Photographie indiquée domaine public.'],
      ['Adam S. Green','Mohenjo-Daro’s Small Public Structures','2017','https://www.cambridge.org/core/journals/cambridge-archaeological-journal/article/abs/mohenjodaros-small-public-structures-heterarchy-collective-action-and-a-revisitation-of-old-interpretations-with-gis-and-3d-modelling/116AF42E0BD599B308A173C39BB12AC2','Résumé, hypothèse sur l’action collective et l’hétérarchie.'],
      ['Asko Parpola · Université d’Helsinki','Indus Civilization','2012','https://tuhat.helsinki.fi/ws/portalfiles/portal/127256327/Parpola_A_2012._Indus_Civilization_1750_BCE_._Proofs_of_pp._3_18_in_Brill_s_Encyclopedia_of_Hinduism_vol._4.pdf#page=4','Extrait de synthèse sur les liens avec le Golfe et la Mésopotamie.'],
      ['IGNCA · archives ASI','Plan d’ensemble et quartier HR, figures 14–16','s. d.','https://ignca.gov.in/Asi_data/44290.pdf#page=24','Extrait de planche : secteur occidental, Grand Bain, quartier HR et ruelle DK. Droits non établis, lien uniquement.']
    ]
  },
  {
    id: 'chine', revision: 2, title: 'Chine ancienne : du riz aux archives des Shang',
    goal: 'Comparer les trajectoires régionales d’urbanisation, puis associer ateliers et archives divinatoires des Shang à leurs contextes et limites.',
    prerequisite: 'Repères facultatifs, sans obligation de suivre les cours précédents : Néolithiques et domestications, Mésopotamie.',
    overview: "<p><strong>Introduction.</strong> Les restes végétaux du bas Yangzi et les archives divinatoires d’Anyang se rapportent à des lieux, des périodes et des milieux sociaux différents. Comment comparer ce que ces deux dossiers permettent de savoir sur des pratiques agricoles et sur les décisions d’une cour ?</p><p><strong>Passerelle facultative et approfondissement :</strong> Histoire des techniques : comparer les indices de coordination politique.</p>",
    sections: [
      ["Des mondes régionaux","Le bas Yangzi et le bassin du fleuve Jaune correspondent à des zones écologiques différentes. Les trajectoires agricoles y incluent, selon les sites et les périodes, riz et millets. Parler de plusieurs trajectoires aide à éviter de transformer les résultats obtenus sur un site en histoire uniforme de la Chine ancienne. [1, 2] Une plante attestée sur un site donne un point de départ pour l’histoire de son usage. Les comparaisons deviennent plus robustes lorsque les sites sont datés et que les méthodes de prélèvement sont connues. Pour discuter riz et millets, examinez la variation des assemblages plutôt que de tracer une frontière agricole immuable. [1, 2] À Liangzhu, dans le bas Yangzi, la notice du site inscrit au patrimoine donne une fenêtre d’environ 3300–2300 avant notre ère. Elle associe aménagements hydrauliques, terrasses, enceinte et différenciation des sépultures. [5] L’ensemble indique une coordination régionale bien antérieure aux archives Shang. Pour comparer à Zhengzhou, choisir un indicateur (emprise et entretien d’un ouvrage, accès à un espace, répartition de productions), puis vérifier les dates et la part du site fouillée. Les ressemblances entre ouvrages ne prouvent pas une origine ou des institutions communes."],
      ["Deux échelles chronologiques","Les phytolithes du bas Yangzi nourrissent une discussion sur des pratiques de culture au début de l’Holocène. Les archives d’Anyang appartiennent aux derniers siècles des Shang, au IIe millénaire avant notre ère. Les millénaires qui séparent les deux dossiers imposent des étapes intermédiaires si l’on veut défendre un lien causal. [1, 3] Notice intégrée : un phytolithe est un microreste minéral produit dans un tissu végétal. À Shangshan et Hehuashan, Zuo et ses collègues associent l’étude de phytolithes attribués au riz à des datations du début de l’Holocène. L’âge du dépôt, l’attribution au riz et l’interprétation en termes de domestication sont trois étapes qui demandent chacune une justification. [1] Le dossier de la National Gallery [6] situe Zhengzhou, site de référence pour l’Erligang, vers 1500–1300 avant notre ère : enceintes, grands bâtiments, fonderies et activités sur l’os y sont attestés. À Anyang, les secteurs de Yin Xu comprennent les complexes palatiaux et ancestraux, les tombes royales et des zones de travail. La notice patrimoniale utilise 1300–1046 comme repère large. [9] Le noyau des exemples épigraphiques sélectionnés dans le dossier de la National Gallery correspond à la phase plus tardive qu’il situe vers 1200–1050. Ces fourchettes suivent des objets et conventions différentes. Les traditions dynastiques donnent des noms et des successions. L’identification d’un centre archéologique demande d’autres critères, notamment la stratigraphie et, lorsqu’on en dispose, des inscriptions datées."],
      ["Une archive divinatoire","Des spécialistes soumettaient notamment des omoplates ou des plastrons de tortue à la chaleur et interprétaient les fissures. Certaines pièces portent des inscriptions liées à la divination de cour. L’archive renseigne sur des sujets que l’entourage royal jugeait dignes de consultation. Pour connaître les usages quotidiens de communautés éloignées, il faut lui associer d’autres corpus. [3] La disposition des inscriptions donne des indices sur la préparation et l’enregistrement de la consultation. Pour établir une pratique au-delà de la cour, il faudrait des provenances différentes ou des données issues d’habitats. [6, 7] Le corpus de l’Academia Sinica distingue le plastron I-pien 0867, qui contient des formulations appariées à propos d’une bonne récolte, et I-pien 5867+8202, lié à une demande de pluie et à un devin nommé. [7] Une demande, l’interprétation du présage et l’observation du résultat sont trois informations différentes. Sur certains supports, une date ou une observation peut être inscrite ; leur présence doit être établie objet par objet. L’existence d’une procédure de divination ne mesure pas combien de personnes y prenaient part, ni le volume des récoltes."],
      ["Articuler les documents","Comparez l’inscription à son support et à son lieu de découverte. La transcription seule efface l’ordre des opérations et la matérialité du geste. À l’inverse, un os brûlé hors contexte ne permet pas toujours de restituer une question rituelle. Le degré de précision change avec la qualité de l’association entre objet, texte et site. [3] Exemple résolu avec un sujet différent : une demande rituelle sur le temps qu’il fera documente un intérêt de la cour pour les conditions météorologiques. Même si le support donne une date, la seule demande ne suffit pas à reconstituer la météo effective. Pour l’exercice sur la récolte, distinguez de la même manière le sujet de la question, l’issue de l’événement et les personnes représentées. À Anyang, Yu Liu relie les vestiges de fonderie à l’étude des bronzes rituels. [8] Pour fabriquer un récipient dans un moule en pièces, on prend des empreintes d’un modèle et on recompose le moule autour d’un noyau ; l’espace entre les deux reçoit le métal. Les fragments conservés éclairent certaines étapes du travail. Le récipient déposé en tombe renseigne un contexte d’usage ou de sélection. La tombe de Fu Hao donne un ensemble particulièrement riche, dont la représentativité reste limitée par le rang et les pratiques funéraires. [9] Pour démontrer une organisation des ateliers, croiser lieux de production, techniques, phases et distribution des objets. Un style commun peut traverser des réseaux de production différents."],
      ["Synthèse","Les phytolithes documentent des plantes dans un contexte archéologique et demandent une interprétation de leur usage. Les os inscrits éclairent les préoccupations et les pratiques de la divination de cour. Situer le producteur de la trace, sa date et son échelle permet de comparer les preuves sans construire une histoire continue à partir de deux observations éloignées."]
    ],
    diagram: ['Du reste végétal à l’archive de cour', ['Dossier', 'Échelle', 'Proposition testable'], [['Phytolithes du bas Yangzi', 'Site et séquence longue', 'Évolution de l’usage des plantes'], ['Os et plastrons inscrits d’Anyang', 'Atelier et entourage royal', 'Questions traitées par la divination']]],
    dossier: "Comparez les notices intégrées sur les phytolithes [1] et le plastron I-pien 0867 [7]. Relevez, dans chaque cas, le matériau, la méthode d’identification, la période et une conclusion à l’échelle du corpus. Les photographies de l’Academia Sinica [7] permettent de prolonger la lecture lorsque la consultation est possible. Lisez ensuite les deux descriptions de plastrons [7]. Repérez la question, le support, le contexte et l’information absente. La passerelle vers Qin dans le parcours de chinois porte sur une autre époque et permet de comparer archives rituelles et traces administratives, sans reprendre les exercices de langue.",
    activity: 'Formulez deux conclusions sur la société des Shang à partir d’une archive sur une récolte attendue, puis classez-les par solidité.',
    correction: 'La récolte faisait partie des préoccupations que des membres de l’entourage royal soumettaient à divination. La population aurait eu les mêmes préoccupations rituelles et pratiques dans toutes les régions est une généralisation invérifiable à partir du seul objet. Pour l’étudier, consultez des contextes domestiques et régionaux.',
    quiz: ['Quelle comparaison rend le mieux compte des deux corpus ?', ['Phytolithes et os inscrits ont le même biais de cour', 'Ils documentent des pratiques différentes à des échelles très éloignées', 'Ils suffisent à suivre la formation de l’État sans interruption'], 1, 'La période, les producteurs de la trace et les conditions de conservation diffèrent.'],
    seminar: 'Les premières archives d’un pouvoir nous renseignent-elles autant sur le territoire gouverné que sur ceux qui écrivent ?',
    review: 'À J+2, expliquez ce qu’est un phytolithe. À J+7, comparez les usages des premiers textes à Anyang et à Uruk.',
    sources: [
      ['X. Zuo et al.', 'Dating rice remains through phytolith carbon-14 study reveals domestication at the beginning of the Holocene', '2017', 'https://doi.org/10.1073/pnas.1704304114', 'Riz et chronologie dans le bas Yangzi.'],
      ['D. Q. Fuller et al.', 'Convergent evolution and parallelism in plant domestication revealed by an expanding archaeological record', '2014', 'https://doi.org/10.1073/pnas.1308937110', 'Diversité des trajectoires agricoles.'],
      ["Andrew Robinson · British Museum","The origins of writing","2020","https://www.britishmuseum.org/sites/default/files/2020-11/British_Museum_Magazine_Autumn2020_reducedsize.pdf#page=24","Page imprimée 42 : exemple illustré d’un os oraculaire Shang. Notice distincte des deux pièces IHP ; image non reproduite.","anglais","03/12/2026"],
      ["Smithsonian · National Museum of Asian Art","Anyang: China’s Ancient City of Kings","2023","https://asia.si.edu/whats-on/exhibitions/anyang-chinas-ancient-city-of-kings/","Présentation du site et ressources sur les os oraculaires et les moules. Le dossier autonome s’appuie sur les pièces IHP [7].","anglais","03/12/2026"],
      ['UNESCO','Archaeological Ruins of Liangzhu City','s. d.','https://whc.unesco.org/en/list/1592/','Synthèse patrimoniale, occupation, ouvrages hydrauliques et différenciation sociale.'],
      ['National Gallery of Art','The Golden Age of Chinese Archaeology','s. d.','https://www.nga.gov/sites/default/files/migrate_images/content/dam/ngaweb/education/learning-resources/teaching-packets/pdfs/chinese-archaeology-tp.pdf#page=13','Section Erligang et Anyang, carte et exemple de support de l’Institut archéologique de la CASS.'],
      ['Institute of History and Philology · Academia Sinica','Our Superstars: Special Exhibition of Oracle Bones','s. d.','https://museum.sinica.edu.tw/en/exhibitions/21/','Objets I-pien 0867 et I-pien 5867+8202, notice et présentation.'],
      ['Yu Liu · Institut d’archéologie de la CASS','Inheritance and Innovation: Casting Technology and Craft Production of Bronzes in the Shang Dynasty','s. d.','https://www.mpiwg-berlin.mpg.de/sites/default/files/P515.pdf#page=32','Résumé, introduction, vestiges d’ateliers et moules segmentés.'],
      ['UNESCO','Yin Xu','s. d.','https://whc.unesco.org/en/list/1114','Secteurs palatial et funéraire, localisation et repères du dossier patrimonial.']
    ]
  },
  {
    id: 'ameriques', revision: 3, title: 'Amériques : Caral et Teotihuacan',
    goal: 'Comparer deux formes d’urbanisation en respectant la séparation des périodes et des régions.',
    prerequisite: 'Repères facultatifs, sans obligation de suivre les cours précédents : Uruk et Indus.',
    overview: "<p><strong>Introduction.</strong> Entre la côte du Pérou et le bassin de Mexico, le rapprochement entre Caral et Teotihuacan doit traverser une grande distance et plusieurs millénaires. Comment comparer l’organisation de chantiers et d’habitats sans effacer les contextes qui donnent un sens à chaque indice ?</p><p><strong>Passerelle facultative et approfondissement :</strong> Anthropologie : comparer les trajectoires régionales.</p>",
    sections: [
      ["Deux contextes éloignés","Caral se situe dans la vallée de Supe, sur la côte centrale du Pérou. Teotihuacan est implantée dans le bassin de Mexico. Plus de deux millénaires séparent les principales dates anciennes publiées pour Caral et le développement urbain de Teotihuacan. La comparaison porte sur les mécanismes de coordination et sur les traces disponibles. Elle ne demande pas de supposer un contact entre les deux sociétés. [1, 2, 3] Situez d’abord les deux cas sur deux axes. Dans l’espace, Caral appartient à la vallée côtière de Supe et Teotihuacan au bassin de Mexico. Dans le temps, les datations de Caral étudiées ici se rapportent aux IIIe et début du IIe millénaires avant notre ère, tandis que l’étude résidentielle de Clayton porte sur la Teotihuacan de l’époque classique. On compare donc des mécanismes documentés localement et à des moments distincts. [1, 3]"],
      ["Caral : dater le monumental","Les datations publiées par Shady Solís et ses collègues placent des occupations et constructions dans une fourchette qui couvre une grande partie du IIIe millénaire avant notre ère et atteint le début du IIe. Le contexte archéologique relie les échantillons datés à des activités précises. Une datation d’un matériau organique inclus dans une construction reste indirecte si sa fabrication ou sa réutilisation est antérieure. [1] Fiche intégrée : Shady Solís et ses collègues datent par radiocarbone du matériau végétal associé aux constructions. L’interprétation repose sur le lien entre les fibres, leur dépôt et le chantier. Si les fibres proviennent d’un matériau plus ancien réemployé, leur âge précède le dépôt. L’exemple réutilise la distinction entre matériau daté et événement historique du cours de méthodes. [1] La notice UNESCO situe le développement du site sur une fenêtre d’environ 3000–1800 avant notre ère. [4] Le résumé de l’étude de 2001 indique des repères calibrés de 2627 et 1977 avant notre ère, tandis que le texte et le tableau donnent 2627 et 2020 pour les points centraux des échantillons extrêmes. On ne traite ni ces valeurs comme deux dates exactes de chantier ni l’une des paires comme une chronologie de toute la vallée. [1] Les enceintes de retenue des plateformes contiennent des remblais de pierres, notamment transportées dans des sacs en fibres végétales, les shicras. Places circulaires en contrebas et plateformes monumentales organisent des accès et des rassemblements. Les modifications de volumes et d’accès peuvent être comparées par phase. Pour les réseaux économiques, Shady juxtapose le poisson retrouvé à Caral et des plantes cultivées, dont le coton, documentées dans les assemblages de sites de vallée et du littoral. Elle propose une articulation entre agriculture et pêche. Les restes attestent une présence et peuvent étayer des échanges. Ils ne donnent pas la fréquence des livraisons ni les modalités politiques de leur coordination. [1, 4, 6]"],
      ["Teotihuacan : habiter la ville","Monuments et grandes voies donnent une première image de la ville. Les ensembles d’habitation à plusieurs pièces livrent un autre niveau d’observation. Les sépultures, objets et distributions d’activités révèlent de la variation entre groupes au sein d’un tissu urbain qui partage des conventions architecturales. [2, 3] Fiche intégrée : Clayton compare les pratiques funéraires de plusieurs ensembles, dont La Ventilla 3 et Tlajinga 33, avec un site de l’arrière-pays. Son unité d’analyse est le groupe résidentiel ou le contexte des sépultures. Des variations entre contextes invitent à tester des pratiques locales avant de généraliser à toute la ville. Les données funéraires ne décrivent qu’une partie des comportements des vivants. [3] Le dossier UNESCO place le développement urbain entre les Ier et VIIe siècles de notre ère, avec occupations du bassin antérieures. [7] Les constructions monumentales ponctuent l’axe de la chaussée des Morts. L’INAH souligne l’articulation de celle-ci avec un axe est-ouest et situe les quartiers autour du noyau cérémoniel. À La Ventilla, des unités résidentielles, des ateliers et des espaces aux fonctions différentes se groupent entre des voies. [5] Comparez un espace collectif avec une unité de résidence. Les dimensions, les accès et les objets abandonnés renseignent les usages possibles. Aucun indicateur unique n’identifie une administration qui aurait décidé de tout. Clayton met en évidence des variations dans les pratiques funéraires à l’échelle résidentielle. [3] Les modèles politiques centralisés, distribués ou mixtes s’évaluent avec des séries indépendantes et datées. À Teopancazco, Manzanilla relie des indices d’activités spécialisées, d’origine de personnes et d’approvisionnement à un modèle de quartier. L’extrapolation de ce modèle à la ville relève de l’interprétation et demande des comparaisons avec d’autres secteurs. [2]"],
      ["Comparer le travail collectif","Une grande construction renseigne sur la coordination d’un chantier. Pour caractériser cette coordination, il faut distinguer l’effort initial, sa durée, l’entretien, les approvisionnements et la manière de mobiliser les équipes. Les quartiers d’habitation et leurs différences rendent visible une partie de cette organisation que l’échelle monumentale seule écrase. [1, 3] Exemple de comparaison : pour les deux terrains, demandez comment le travail est regroupé. À Caral, la taille des ouvrages et l’association des échantillons aux constructions permettent de poser la question de la succession des chantiers. À Teotihuacan, les ensembles résidentiels ouvrent une question différente sur la coordination du voisinage. Formulez une phrase commune, puis indiquez les indices et les limites propres à chaque cas. [1, 3] Pour un tableau comparatif, donnez à chaque ligne une unité et un indicateur mesurable. Par exemple, comparez les accès à une place ou à une voie en les rapportant à leur période, plutôt que d’additionner les bâtiments de deux millénaires. Les surfaces patrimoniales incluent des périmètres réglementaires et ne mesurent pas directement la surface habitée. Les estimations de population publiées varient avec les limites attribuées au site et les hypothèses sur les logements simultanés. [4, 5, 7] Une ressemblance architecturale entre Supe et le bassin de Mexico ne remplace ni une chronologie compatible ni des preuves de transmission."],
      ["Synthèse","Caral et Teotihuacan permettent d’étudier le travail collectif à des échelles différentes. Reliez la chronologie de Caral aux contextes de construction et les observations de Teotihuacan aux groupes résidentiels. La comparaison est utile lorsqu’elle repose sur une question commune et conserve les différences de période, d’espace et de preuve."]
    ],
    diagram: ['Comparer des sites sans effacer le contexte', ['Site', 'Localisation', 'Archive étudiée'], [['Caral', 'Vallée de Supe, Andes centrales', 'Architecture monumentale et datations'], ['Teotihuacan', 'Bassin de Mexico, Mésoamérique', 'Ensembles résidentiels et sépultures']]],
    dossier: "Relisez les deux fiches intégrées. Pour Caral, reliez le matériau daté à l’événement étudié [1]. Pour Teotihuacan, identifiez l’unité choisie pour comparer les pratiques funéraires [3]. Comparez ensuite l’argument de l’archéologue péruvienne Ruth Shady sur les échanges [6] et la description de La Ventilla par l’INAH [5]. Le programme historique de l’UNAM [2] reste une piste facultative lorsque le document est accessible.",
    activity: 'Un article décrit Caral comme une « ville à pyramides comme Teotihuacan ». En 120 mots, conservez un axe de comparaison et corrigez la généralisation.',
    correction: 'Les deux cas éclairent la capacité d’organiser des constructions collectives. Leur séparation chronologique et géographique empêche d’utiliser la seule forme des monuments comme preuve de filiation. Comparez les contextes de chantier et les quartiers, puis explicitez les types de vestiges disponibles pour chaque site.',
    quiz: ['Quel axe de comparaison résiste le mieux à l’écart entre les deux sites ?', ['Le nom des souverains', 'Les formes de coordination des constructions', 'La preuve d’une origine commune'], 1, 'La coordination est une question commune. Les réponses dépendent des matériaux, chronologies et données propres à chaque site.'],
    seminar: 'Que gagne-t-on à étudier une ville par ses quartiers avant de l’interpréter à partir de ses monuments ?',
    review: 'À J+2, localisez les deux sites. À J+7, formulez ce que date un échantillon organique associé à un mur.',
    sources: [
      ['R. Shady Solís, J. Haas et W. Creamer', 'Dating Caral, a preceramic site in the Supe Valley on the central coast of Peru', '2001', 'https://citeseerx.ist.psu.edu/document?doi=243f13b865449cd85b67d60a49f6c30d76b7e3bb&repid=rep1&type=pdf#page=1', 'Science 292, p. 723–726 : distinguer le résumé, le passage sur la série, le tableau 1 et la figure 5. DOI 10.1126/science.1059519.', 'anglais', '03/12/2026'],
      ["Linda R. Manzanilla · UNAM","Cooperation and tensions in multiethnic corporate societies using Teotihuacan, Central Mexico, as a case study","2015","https://pmc.ncbi.nlm.nih.gov/articles/PMC4522775/","Texte intégral : The Teopancazco Neighborhood Center et Conclusions, à distinguer du corpus funéraire de Clayton [3].","anglais","03/12/2026"],
      ['S. C. Clayton', 'Gender and Mortuary Ritual at Ancient Teotihuacan, Mexico: A Study of Intrasocietal Diversity', '2011', 'https://doi.org/10.1017/S0959774311000023', 'Ensembles résidentiels, sépultures et diversité sociale.'],
      ['UNESCO','Sacred City of Caral-Supe','s. d.','https://whc.unesco.org/en/list/1269/','Critères et section Integrity and Authenticity, plateformes, places et repères chronologiques.'],
      ['Instituto Nacional de Antropología e Historia · México','La Ventilla, un barrio de la antigua urbe teotihuacana','s. d.','https://lugares.inah.gob.mx/es/node/5854','Description des axes, quartier, ensembles, ateliers et usages.'],
      ['Ruth Shady Solís · Proyecto Caral','El sistema social de la civilización Caral y su trascendencia','2008','https://zonacaral.gob.pe/wp-content/uploads/2025/12/Nayra_kunan_pacha.pdf#page=52','Nayra Kunan Pacha 1(1), passages sur les sites du littoral et de la vallée et les assemblages.'],
      ['UNESCO','Pre-Hispanic City of Teotihuacan','s. d.','https://whc.unesco.org/en/list/414','Brief synthesis : développement et espaces urbains au-delà des monuments.']
    ]
  },
  {
    id: 'comparaison', title: 'Comparer les civilisations et débattre du progrès',
    goal: 'Soutenir une thèse comparative avec trois terrains, un contre-exemple et deux limites documentaires.',
    prerequisite: 'Repères facultatifs, sans obligation de suivre les cours précédents : Revoir Uruk, l’Indus et Djenné-Djeno dans la matrice ci-dessous, puis distinguer type de trace et indicateur.',
    overview: "<p><strong>Introduction.</strong> Uruk, l’Indus, Caral et Djenné-Djeno réunissent des indices de coordination, mais ceux-ci ne décrivent ni les mêmes institutions ni les mêmes conséquences sociales. Comment vérifier une affirmation sur les effets de l’urbanisation sans convertir la diversité des trajectoires en classement général ?</p><p><strong>Passerelle facultative et approfondissement :</strong> Philosophie des sciences : tester les critères de comparaison.</p>",
    sections: [
      ["Définir les propriétés comparées","« Civilisation » peut désigner un ensemble historique ou agréger des traits très différents. Pour argumenter, choisissez des propriétés observables, par exemple la densité de l’habitat, la spécialisation du travail et la manière de conserver des informations. Les trois peuvent évoluer selon des rythmes différents. L’unité de comparaison doit être précisée. Un quartier, une ville et un État n’ont pas les mêmes frontières. [1] Formulez une question comparable avant de choisir vos cas. Pour étudier l’entretien, par exemple, choisissez une installation identifiable, une durée et l’échelle à laquelle des réparations sont visibles. Pour étudier l’accès, précisez à quelles personnes et à quels biens vous faites référence. La construction d’un bâtiment et l’accès de plusieurs groupes à ses services sont deux indicateurs différents."],
      ["Djenné-Djeno : une autre forme urbaine","Le cas de Djenné-Djeno, dans le delta intérieur du Niger, élargit la comparaison. Roderick McIntosh souligne l’intérêt des groupes de sites voisins dans l’étude de cet urbanisme. À l’échelle du réseau, la coopération et la distribution des activités peuvent produire de la complexité. Une lecture focalisée sur la recherche d’un centre monumental risque alors de manquer une partie de l’organisation. [2] Fiche intégrée : McIntosh situe Djenné-Djeno parmi les sites du delta intérieur du Niger qui invitent à interroger les modèles urbains centrés sur un seul noyau dominant. Une concentration de vestiges observée à l’échelle d’un seul tell ne permet pas de caractériser le réseau entier. L’archéologue doit aussi cartographier les sites voisins et comparer leurs activités et leurs phases d’occupation. [2]"],
      ["Évaluer des conséquences","Les gains de coordination peuvent faciliter des travaux collectifs et certains échanges. L’accès aux ressources, la charge de travail et le pouvoir de décision peuvent évoluer différemment selon la position sociale. Pour employer « progrès », précisez l’indicateur, la population concernée, la durée retenue et les effets qui pourraient aller dans un autre sens. Un résultat moyen peut masquer des écarts entre groupes. Exemple fictif : un réseau de drainage est entretenu plus régulièrement après des travaux. C’est un gain si l’indicateur choisi est la continuité de l’entretien. Pour en faire aussi un gain d’accès, il faudrait vérifier la desserte de chaque quartier. Il faudrait encore des données sur le financement ou la mobilisation du travail pour savoir quels groupes ont supporté le coût."],
      ["Traiter les lacunes","Les observations varient selon les traditions de fouille, les matériaux conservés et la taille des échantillons. Définissez deux indices pour chaque proposition forte. Traitez explicitement le cas qui résiste le mieux à votre modèle. Une bonne synthèse peut conclure sur les limites actuelles des mesures et proposer de nouvelles observations. [1, 2] Méthode pour le séminaire : choisissez deux indicateurs, puis indiquez pour chacun trois couples preuve–limite. Uruk renseigne les opérations enregistrées, l’Indus les pratiques de construction et Djenné-Djeno la distribution spatiale des activités. Ces archives sont asymétriques. Si la thèse suppose que toute coordination urbaine passe par un centre unique, le cas du delta intérieur du Niger doit conduire à réexaminer la portée de la proposition. Terminez en nommant une observation qui permettrait de pousser le test plus loin. [2]"],
      ["Synthèse","Une comparaison historique associe une question précise à des terrains explicitement délimités. Pour discuter un progrès, nommez une population, un indicateur et une durée, puis examinez la distribution des avantages et des coûts. Un contre-exemple aide à reformuler la thèse sans effacer les différences entre sociétés."]
    ],
    diagram: ['Matrice pour construire un argument comparatif', ['Terrain', 'Indice documenté', 'Limite'], [['Uruk', 'Comptabilité écrite', 'Point de vue institutionnel'], ['Indus', 'Conventions architecturales', 'Mode de décision incertain'], ['Djenné-Djeno', 'Organisation de sites voisins', 'Nécessité d’étudier le réseau'], ['Caral', 'Chantiers monumentaux', 'Distribution des coûts à établir']]],
    dossier: "Utilisez la fiche sur Djenné-Djeno, la matrice du cours et les dossiers sur Uruk et l’Indus. Pour trois cas, transformez un indice en proposition testable et donnez une limite. Le chapitre de McIntosh [2] prolonge la comparaison à l’échelle de plusieurs trajectoires africaines.",
    activity: 'Séminaire final. L’apparition des civilisations constitue-t-elle nécessairement un progrès ? Rédigez 600 à 900 mots. Définissez deux indicateurs, mobilisez au moins trois terrains, discutez un contre-exemple et mentionnez deux limites. Barème sur 20. Définition et indicateurs 4 points, preuves 6, comparaison 4, objection 4, limites 2.',
    correction: 'Exemple de thèse. Les institutions urbaines peuvent accroître la coordination de certains travaux, avec des effets sociaux à évaluer séparément. Les comptes d’Uruk éclairent la coordination institutionnelle, les aménagements de l’Indus les formes locales de construction et les sites voisins de Djenné-Djeno l’importance du réseau. Djenné-Djeno met en difficulté une thèse qui ferait de la centralisation un critère unique. Les preuves retenues mesurent mal la distribution de l’effort et restent biaisées par la conservation. Une autre réponse peut réussir avec des indicateurs précis et des preuves proportionnées.',
    quiz: ['Quelle affirmation formule un progrès mesurable ?', ['Toute société urbaine est supérieure', 'Pour un groupe défini, l’accès à certains biens augmente sur la durée observée', 'Un monument prouve un progrès général'], 1, 'La deuxième proposition identifie un groupe, une durée et un résultat sur lequel on peut rassembler des preuves.'],
    seminar: 'Présentez votre meilleure objection à votre propre thèse en deux minutes, puis reformulez la thèse pour y répondre.',
    review: 'À J+2, reconstruisez la matrice sans regarder. À J+7, rédigez un paragraphe qui distingue observations, interprétation et jugement de valeur. À J+30, reprenez le séminaire en changeant un terrain.',
    glossary:[['Indicateur','Propriété observable qui opérationnalise une question de comparaison.'],['Contre-exemple','Cas qui met en défaut une proposition dans le périmètre où elle prétend s’appliquer.'],['Asymétrie documentaire','Différence de nature ou de couverture des traces disponibles d’un terrain à l’autre.']],
    research:'Lisez l’extrait disponible du chapitre de McIntosh. Définissez l’échelle de son argument et proposez une donnée de terrain qui permettrait de discuter la distribution des activités.',
    assessmentGuide:{
      quiz:2,exercise:[0,1,2,3],seminar:[0,1,2,3],
      rubric:['Thèse vérifiable et preuves · 6 points','Contre-exemple correctement situé · 6 points','Révision de la thèse et portée · 6 points','Clarté · 2 points'],
      answer:'Opposer à une thèse de centralisation universelle l’organisation de plusieurs sites du delta intérieur du Niger. Reformuler l’indicateur de coordination pour tenir compte de configurations distribuées et préciser quelles dates et activités permettent la comparaison.'
    },
    historyRecall:[
      ['indicateur','understanding','Compréhension','Quels éléments rendent un progrès mesurable ?','Un résultat, un groupe, une durée et la comparaison de la répartition des bénéfices et coûts.','Évaluer des conséquences'],
      ['echelle','analysis','Analyse documentaire','Que perd-on en comparant Djenné-Djeno à Uruk sans indiquer l’échelle ?','Les preuves d’opérations locales et la distribution d’activités entre sites portent sur des unités distinctes.','Djenné-Djeno : une autre forme urbaine'],
      ['contre-exemple','transfer','Transfert','Une troisième ville semble contredire votre règle. Que faire ?','Vérifier l’indicateur et l’échelle ; si le désaccord tient, reformuler la thèse avec un domaine de validité explicite.','Traiter les lacunes']
    ],
    historyWork:{
      title:'TD · Mettre un indicateur à l’épreuve',minutes:55,
      corpusLabel:'A à C résument les dossiers du cours. Les documents permettent une comparaison limitée aux traces décrites.',
      documents:[
        ['A · Uruk','Des comptes documentent des opérations enregistrées sur supports durables.'],
        ['B · Indus','Plans et aménagements permettent d’étudier des conventions de construction et leur distribution.'],
        ['C · Djenné-Djeno','Les regroupements de sites dans le delta intérieur du Niger invitent à étudier les activités à l’échelle de réseaux de sites.']
      ],
      task:'Proposez une définition opérationnelle de la coordination. Comparez au moins deux cas avec la même question. Discutez un contre-exemple et indiquez une mesure indépendante susceptible de modifier votre réponse.',
      rubric:[['Identification des traces et choix de l’indicateur',8],['Analyse comparative',6],['Objection et contrôle',4],['Références et clarté',2]],
      correction:[
        'Pour suivre l’entretien partagé, préciser installation, phase, groupes consommateurs et indices de réparation. La comptabilité est un autre indicateur qu’un plan ou une distribution de sites.',
        'B décrit une distribution des installations, A une opération enregistrée et C une échelle d’organisation possible. Une lecture unique par centre monumental est fragilisée par C.',
        'Chercher des contextes contemporains et des traces d’accès ou d’entretien. Distinguer bénéfice mesurable et jugement général de progrès.'
      ],
      errors:'Employer un indicateur différent dans chaque terrain sans justifier l’équivalence, ou lire une absence documentaire comme une absence d’activité.',
      revised:'Un réseau s’avère plus cohérent dans une phase tardive que dans la phase comparée initialement. Révisez le choix de phase et la portée de l’argument.'
    },
    sources: [
      ['University of Cambridge', 'A1: World Archaeology', 's. d.', 'https://www.hsps.cam.ac.uk/part-i', 'Comparaison transrégionale et prise en compte de plusieurs modèles explicatifs.'],
      ['R. J. McIntosh', 'Different cities: Jenne-jeno and African urbanism', '2015', 'https://www.cambridge.org/core/books/abs/cambridge-world-history/different-cities-jennejeno-and-african-urbanism/4CDCE74CCE3A6D89C52A283B518F579F', 'Urbanisme de Djenné-Djeno et lecture à l’échelle des groupes de sites.']
    ]
  },
  {
    id:'perse-achemenide', historyCycle:3, title:'Perse achéménide : gouverner par les mots et par les comptes',
    goal:'Confronter une inscription royale et une tablette de rations pour expliquer un mécanisme de gouvernement, puis délimiter ce que les deux sources prouvent.',
    prerequisite:'Rappel facultatif : à Uruk, une tablette de compte renseigne des flux sélectionnés ; dans la vallée du Nil, une image royale met en scène l’autorité. Ici, notez pour chaque source le lieu, la date, le producteur et le but avant toute comparaison.',
    overview:'<p><strong>Question du cours.</strong> Le roi Darius affirme régner sur de nombreux pays. Quelques décennies plus tard, une tablette enregistre de la farine fournie à des messagers. Pourquoi faut-il lire ensemble ces deux documents sans leur demander la même chose ?</p><p><strong>Temps indicatif :</strong> 35 minutes pour le socle, 1 h 35 avec le TD, puis environ 2 h 15 en ajoutant le séminaire et la recherche.</p>',
    plan:[[0,'Se repérer'],[1,'Faire parler deux documents'],[4,'Comparer et contrôler']],
    sections:[
      ['Repères chronologiques','Le règne perse achéménide s’étend conventionnellement d’environ 550 à 330 av. n. è. Cyrus II prend Babylone en 539 ; son successeur Cambyse II conquiert l’Égypte en 525. Darius Ier accède au pouvoir en 522 et règne jusqu’en 486. La conquête macédonienne met fin à la dynastie en tant que pouvoir impérial, autour de 330. Ces repères concernent le pouvoir dynastique : ils ne fixent pas la même date de changement pour chaque société. [4]'],
      ['A · Bisotun : une autorité revendiquée','Sur une falaise de l’ouest de l’Iran actuel, un relief et des textes commandés par Darius mettent en scène son pouvoir. Le monument transmet des versions cunéiformes en vieux perse, élamite et babylonien. Le document A correspond seulement à un passage de la version en vieux perse : colonne I, lignes 12–17, §6. Darius y attribue sa royauté à la faveur d’Ahuramazda et énumère 23 pays qu’il présente comme soumis. La liste inclut la Lydie, où se situe Sardes. C’est une mise en ordre royale, pas un recensement. Elle ne permet pas de dresser 23 frontières certaines, ni de compter 23 satrapies. Les versions d’un même monument demandent à être comparées plutôt que traitées comme identiques. [1, 2, 5]'],
      ['B · Persépolis : une opération de ravitaillement','La tablette PF 1321, en élamite, appartient aux archives dites des Fortifications de Persépolis. Dans l’édition de Richard T. Hallock, Haturdada fournit 6 QA de farine à un messager dont le nom est lu Hamaratsa avec hésitation, et à trois compagnons. Cela donne 1,5 QA par personne ; ici on conserve l’unité de l’édition. Le texte mentionne un document scellé du roi, Sardes comme destination, le deuxième mois et la 28e année de règne. Les empreintes relevées sur la tablette et le document scellé qu’elle mentionne sont deux objets à distinguer : le second ne se trouve pas reproduit dans l’édition de PF 1321. [3]'],
      ['Ce que l’édition ajoute','L’inscription et la tablette sont antiques ; leur transcription et leur traduction sont modernes. Les parenthèses et points d’interrogation de Hallock signalent des compléments ou des lectures discutées, notamment dans le nom du messager. Le passage de Bisotun est présenté avec des choix différents : chez Kent, repris dans le recueil de Sardes, la liste se termine par un terme traduit par « provinces » ; l’adaptation publiée par Livius parle de « pays ». Sans examen lexical ni confrontation d’autres documents, n’en déduisez pas un organigramme. Les trois versions antiques et les traductions modernes constituent deux niveaux différents de variation. [2, 3, 5]'],
      ['Relier les échelles','À Bisotun, Darius explique pourquoi il se dit habilité à commander ; à Persépolis, ce document met en relation une distribution mesurée et une autorisation royale pour des voyageurs. On peut soutenir que certains déplacements liés au pouvoir mobilisaient des ressources enregistrées. On ne peut pas identifier à partir de cette seule pièce le trajet précis des messagers, leur arrivée ni une ration identique partout. La proximité de Sardes et de la Lydie dans les deux dossiers est un rapprochement géographique, pas la preuve que ces messagers exécutent un ordre donné dans l’inscription. [2, 3, 5]'],
      ['Tester une généralisation','Pour tester si le montant est propre à certains voyageurs, prenez un document de même genre. Dans PF 1322, sur la même page de l’édition, deux personnes reçoivent chacune 2 QA de farine, sous un document scellé du roi, avec un autre déplacement indiqué. Cet exemple réfute une ration universelle de 1,5 QA dans les pièces comparées. Il ne révèle pas à lui seul la cause de l’écart. Une série rigoureuse contrôlerait la date, l’unité, le fournisseur, le statut des voyageurs et le type de transfert. La conservation et la publication des archives introduisent aussi des biais de sélection. [3]'],
      ['Synthèse','Commencez par un fait contrôlable dans chaque document. Formulez ensuite une proposition à la mesure des preuves : une prétention de souveraineté d’un côté, une opération administrative enregistrée de l’autre. Terminez par un indice qui pourrait élargir ou réduire votre conclusion. La méthode se transfère à d’autres empires ; les institutions ne se transfèrent pas automatiquement.']
    ],
    glossary:[['Satrapie','Circonscription administrée par un satrape ; ne pas assimiler chaque pays d’une liste royale à une satrapie.'],['Élamite','Langue distincte du vieux perse, utilisée notamment dans les archives de Persépolis.'],['Année de règne','Repère compté depuis un avènement selon un calendrier et une convention ; ce n’est pas à lui seul une date moderne complète.'],['QA','Notation de l’unité retenue par l’éditeur pour le compte ; on la garde dans les calculs du dossier.']],
    historyEvidence:`<figure class="history-overview" id="history-perse-map"><svg viewBox="0 0 360 200" width="100%" role="img" aria-labelledby="perse-map-title perse-map-desc">
      <title id="perse-map-title">Carte de repérage de Sardes à Persépolis</title><desc id="perse-map-desc">Sardes est à l’ouest, en Anatolie. Babylone est au sud-ouest de Bisotun. Suse est au sud de Bisotun et Persépolis est plus au sud-est.</desc>
      <rect x="4" y="6" width="352" height="184" rx="8" fill="none" stroke="currentColor" opacity=".55"/>
      <g fill="currentColor" font-size="12"><text x="14" y="28">Anatolie</text><text x="105" y="171">Mésopotamie</text><text x="226" y="41">Plateau iranien</text><text x="315" y="25">N ↑</text></g>
      <g fill="none" stroke="currentColor" opacity=".8"><path d="M37 53 L49 45 M199 112 L185 128 M239 85 L248 70 M248 111 L261 118 M298 141 L299 157"/></g>
      <g fill="#b46b24" stroke="currentColor" stroke-width="1"><circle cx="37" cy="53" r="4"/><circle cx="199" cy="112" r="4"/><circle cx="239" cy="85" r="4"/><circle cx="248" cy="111" r="4"/><circle cx="298" cy="141" r="4"/></g>
      <g fill="currentColor" font-size="12"><text x="50" y="46">Sardes</text><text x="131" y="139">Babylone</text><text x="249" y="70">Bisotun</text><text x="263" y="121">Suse</text><text x="244" y="169">Persépolis</text></g>
    </svg><figcaption>Carte de repérage originale Academia. Positions relatives simplifiées, sans tracé de route, frontière politique ni échelle. Sardes est la destination lue dans PF 1321, pas la preuve d’une arrivée.</figcaption></figure>`,
    diagram:['Deux documents, deux questions',['Document','Ce qu’il permet d’étudier','Ce qui reste ouvert'],[
      ['A · DB I, §6','Comment Darius présente sa royauté et les pays soumis','Les frontières et le contrôle effectif'],
      ['B · PF 1321','Une distribution et la mention d’une autorisation royale','Le trajet et la représentativité de l’opération']]],
    dossier:'Les sections A et B et la carte ci-dessus forment le dossier consultable hors connexion. Ce sont des résumés originaux, non des citations ni des photographies. Les éditions liées servent à vérifier les choix de lecture. Dans PF 1321, comparez le lieu de conservation du dossier et la destination nommée ; à Bisotun, comparez les mots « pays » et « provinces » dans les éditions [2] et [5].',
    criticalDocuments:[
      [2,'Source A · De la liste au territoire','La liste de Darius permet-elle de tracer les limites de chaque province ?','Non. Identifier ce que revendique le locuteur, puis rechercher des traces datées du contrôle à l’échelle régionale.'],
      [3,'Source B · Ce que dit PF 1321','Comparez le total et la ration par personne. Quel élément de la traduction est incertain ?','6 QA divisés par quatre donnent 1,5 QA par personne. La lecture du nom du messager est signalée comme incertaine par Hallock.']
    ],
    activity:'Un cartel propose : « PF 1321 montre que tous les messagers royaux de l’empire recevaient 1,5 QA de farine. » Corrigez la phrase avec une preuve et un contre-exemple du cours.',
    correction:'PF 1321 décrit quatre messagers recevant chacun 1,5 QA de farine dans cette opération. PF 1322 décrit deux personnes recevant chacune 2 QA. Ces cas suffisent à rejeter la généralisation, sans identifier à eux seuls la règle des rations.',
    quiz:['Quel énoncé est directement soutenu par PF 1321 ?',['Une ration identique dans tout l’empire','Une distribution de farine à quatre messagers, avec mention d’une autorisation scellée','Un trajet complet de Persépolis à Sardes'],1,'PF 1321 donne une opération, une destination annoncée et une autorisation mentionnée. Elle ne décrit ni la route complète ni un règlement général.'],
    seminar:'En 150 à 220 mots, comparez ce que Darius revendique à Bisotun et ce que PF 1321 documente. Citez une donnée de chaque source, puis proposez une pièce qui permettrait de tester une généralisation sur les rations.',
    assessmentGuide:{quiz:2,exercise:[2,5],seminar:[1,2,4,5],rubric:['Contextualisation des deux documents · 6 points','Deux preuves correctement attribuées · 6 points','Limite et moyen de la vérifier · 6 points','Conclusion claire et proportionnée · 2 points'],answer:'A : Darius attribue sa royauté à Ahuramazda et présente 23 pays comme soumis. B : une tablette enregistre 6 QA de farine pour quatre messagers et mentionne un document scellé du roi. Cela atteste une distribution administrative particulière, pas l’uniformité de l’empire. Comparer plusieurs pièces datées de même catégorie et examiner les écarts ; PF 1322 fournit déjà un contre-exemple à une ration de 1,5 QA universelle.'},
    research:'Choisissez un second enregistrement chez Hallock, par exemple PF 1322. Décrivez le passage lu, l’unité originale, une convention de traduction et une variable demeurant inconnue. Proposez un résultat qui vous ferait réviser votre interprétation.',
    review:'À J+2, refaites les deux fiches sans regarder. À J+7, expliquez pourquoi la même date de règne ne fixe pas une ration unique. À J+30, appliquez la grille à une autre inscription royale.',
    historyRecall:[
      ['genres','understanding','Compréhension','Quelle différence de fonction sépare DB I, §6 et PF 1321 ?','Le premier construit une revendication royale ; le second enregistre une distribution particulière.','Relier les échelles'],
      ['ration','argumentation','Argumentation','Avec 6 QA pour quatre messagers, quelle ration est enregistrée ? Que n’établit pas ce calcul ?','1,5 QA par messager dans cette opération. La ration habituelle pour tous les voyageurs ne s’en déduit pas.','B · Persépolis : une opération de ravitaillement'],
      ['replication','transfer','Transfert','Une seconde tablette donne 2 QA par personne. Que faudrait-il relever avant d’expliquer cet écart ?','Contrôler au moins le produit, l’unité, la date, le type d’opération et le statut des voyageurs.','Tester une généralisation']
    ],
    historyWork:{
      title:'TD · Une carte du pouvoir ou un compte de farine ?',minutes:55,
      corpusLabel:'A et B sont des résumés de documents antiques publiés ; C est une proposition de musée fictive à évaluer. Les pièces utiles sont intégrées et les éditions sont indiquées dans la bibliographie.',
      documents:[
        ['A · Bisotun, DB I, lignes 12–17','Dans la version en vieux perse, Darius rattache sa royauté à Ahuramazda et revendique 23 pays. La Lydie figure dans cette liste.'],
        ['B · Persépolis, PF 1321','La tablette élamite enregistre 6 QA de farine pour quatre messagers, indique un document scellé du roi et nomme Sardes comme destination. Second mois, 28e année de règne.'],
        ['C · Cartel fictif','Puisque la Lydie apparaît dans la liste royale, ces quatre messagers prouvent que tout l’empire partageait une ration unique. Le registre trace leur route jusqu’à Sardes.']
      ],
      task:'En 55 min : (10 min) présentez A et B, leurs auteurs ou producteurs, leurs supports et leur fonction. (10 min) calculez le montant par messager sans convertir le QA. (20 min) réécrivez C en distinguant deux faits, deux limites et une hypothèse. (10 min) proposez une série documentaire qui permettrait de tester l’hypothèse ; gardez 5 min pour vérifier vos références.',
      rubric:[['Contextualisation de A et B et calcul documenté',8],['Critique du cartel et limites des sources',6],['Hypothèse et critères de vérification',4],['Traçabilité des références et clarté',2]],
      correction:[
        'Connaissances (8). A : inscription monumentale commandée par Darius, revendication royale en contexte d’avènement, ici en vieux perse. B : tablette d’argile en élamite, enregistrement administratif du second mois de la 28e année. 6 ÷ 4 = 1,5 QA par messager ; distinguer montant total et montant individuel.',
        'Analyse (6). A présente la Lydie comme soumise ; B indique Sardes comme destination et une distribution liée à une autorisation. Ni le parcours effectif ni le régime de rations ailleurs ne sont établis. La rencontre des deux dossiers ne rapproche que deux échelles de documentation.',
        'Enquête (4). On peut tester si les rations varient avec les catégories de voyageurs. Comparer plusieurs tablettes de même genre en contrôlant quantité, unité, produit, date, trajet indiqué et statut. Définir un cas qui fragiliserait cette hypothèse, par exemple des montants divergents dans une même catégorie après contrôle des autres variables.',
        'Traçabilité (2). Donner DB I, lignes 12–17, et PF 1321 ; conserver QA et qualifier l’explication d’hypothèse.'
      ],
      errors:'Prendre la liste de Darius pour une carte administrative, confondre destination et arrivée, ou extrapoler une ration individuelle à tout l’empire.',
      revised:'Ajoutez PF 1322 : deux voyageurs, 4 QA de farine au total et 2 QA chacun, avec un document scellé du roi. Révisez le cartel en 120 mots. Indiquez laquelle de vos hypothèses tombe, laquelle reste possible et quel contrôle vous manque.'
    },
    sources:[
      ['Centre du patrimoine mondial de l’UNESCO','Bisotun','2006','https://whc.unesco.org/en/list/1222/','Notice du monument, situation et trois versions linguistiques. Aucun visuel repris.','anglais','03/12/2026'],
      ['Darius Ier · édition Livius','Behistun T 02','s. d.','https://www.livius.org/sources/content/behistun-persian-text/behistun-t-02/','Col. I, l. 9–17, §6 : translittération et adaptation de la traduction King–Thompson.','vieux perse et anglais','03/12/2026'],
      ['Richard T. Hallock · University of Chicago','Persepolis Fortification Tablets, OIP 92','1969','https://isac-assets.s3.amazonaws.com/isac-publications/oip92.pdf?VersionId=HIV2PmEg6wUdJiezNm14oYKRp4wjAUJ0#page=384','P. 374, PF 1321 et 1322 : texte, traduction, quantité et notes éditoriales. Pas de reproduction.','élamite et anglais','03/12/2026'],
      ['Department of Ancient Near Eastern Art · The Met','The Achaemenid Persian Empire (550–330 B.C.)','2004','https://www.metmuseum.org/essays/the-achaemenid-persian-empire-550-330-b-c','Contextualisation des règnes et borne conventionnelle.','anglais','03/12/2026'],
      ['Archaeological Exploration of Sardis · recueil de sources','Appendix: Near Eastern Sources, documents 298 et 301','2011','https://omphale.arthistory.wisc.edu/pdf/Sardis_M2.pdf#page=47','Reproduction des lectures de Hallock (PF 1321) et de Kent (DB I, l. 12–17), pour comparer le vocabulaire.','anglais','03/12/2026']
    ]
  },
  {
    id:'inde-vedique', historyCycle:3, title:'Inde védique : dater une tradition orale',
    goal:'Distinguer preuve linguistique, témoin manuscrit et contexte archéologique, puis évaluer un rapprochement entre deux archives.',
    prerequisite:'Revoir l’Indus et la stratigraphie. Pour chaque indice, demander quel phénomène est effectivement daté : fabrication, dépôt, copie ou composition.',
    overview:'<p>Comment écrire l’histoire d’un texte transmis oralement quand la copie conservée est bien plus récente ? Le dossier rapproche le Ṛgveda d’une fouille du nord de l’Inde pour exercer la critique des chronologies.</p><p>Socle : 35 min. Parcours universitaire avec TD : 1 h 40. Recherche facultative : prolonger par la comparaison des éditions et des hypothèses archéologiques.</p>',
    plan:[[0,'Situer les archives'],[1,'Lire les preuves'],[3,'Évaluer leur rapprochement']],
    sections:[
      ['Trois chronologies','L’Indus urbain et les traditions védiques concernent en partie des régions voisines d’Asie du Sud, mais leurs archives diffèrent. On étudie ici le nord-ouest du sous-continent au deuxième millénaire av. n. è., puis les témoins beaucoup plus tardifs d’une transmission. La chronologie du Ṛgveda s’établit par indices et comparaisons entre couches de langue et de poésie. La date d’une copie vaut pour le témoin recopié. Celle d’une strate circonscrit des dépôts. Même si des fourchettes se recouvrent, le recouvrement ne démontre ni une identité de population ni une relation de cause à effet. [1, 2, 4]'],
      ['A · Un hymne et sa transmission','Le Ṛgveda rassemble des hymnes en sanskrit védique. L’hymne 10.129, strophes 6 et 7, interroge la connaissance de l’origine du monde. Dans la strophe 6, les dieux viennent après la formation du monde dans la lecture de Griffith. La dernière strophe laisse en suspens le savoir de celui qui observe depuis le ciel. Ce passage documente une forme d’interrogation poétique. Il ne date pas la composition, ne décrit pas les institutions de tous les groupes et ne se lit pas comme une chronique. La comparaison linguistique peut repérer des états relatifs de la langue, avec des formules anciennes susceptibles d’être réemployées. [1, 2, 3]'],
      ['B · Une séquence de fouille','À Bhagwanpura, dans l’Haryana actuel, le rapport de Jagat Pati Joshi discute des assemblages harappéens tardifs et de la céramique grise peinte. Il propose même de distinguer différents états de la céramique grise, dont des formes non peintes. Les termes renvoient à des catégories de vestiges et à leurs contextes. Ils n’identifient pas une langue. L’auteur propose par rapprochement géographique et chronologique une interprétation linguistique. Pour l’évaluer, il faut séparer les observations de terrain, leur mise en phases et l’attribution historique discutée dans la conclusion. [4]'],
      ['Faire correspondre des indices','Le manuscrit Penn 390, item 48, daté de 1711 d’après son colophon, contient une copie de l’hymne. L’édition d’Aufrecht et la traduction de Griffith constituent d’autres objets de travail. Comparer les lectures permet de mieux circonscrire le sens des strophes. Pour attribuer une langue aux habitants de Bhagwanpura, il faudrait des indices indépendants associés au même lieu et à la même phase, par exemple un texte lisible de provenance sûre. Même ce texte documenterait d’abord son producteur ou son usage. Sa langue ne représenterait pas nécessairement tous les habitants. [1, 2, 4]'],
      ['Synthèse','Une comparaison solide précise ce que chaque archive permet de dater. La poésie nous renseigne sur une tradition et ses modes d’expression. Les couches et objets renseignent des occupations matérielles. Leur rapprochement permet de formuler une question historique, dont la réponse dépend d’indices supplémentaires.']
    ],
    glossary:[['Colophon','Mention de fin de manuscrit qui peut renseigner la copie, son scribe ou sa date.'],['Stratigraphie','Étude des unités de dépôt et de leurs relations chronologiques.'],['Sanskrit védique','Formes anciennes de la langue des textes védiques, étudiées entre autres par comparaison linguistique.']],
    diagram:['Repères documentaires, sans échelle',['Trace','Repère','Ce que le repère date'],[
      ['Bhagwanpura','Deuxième millénaire av. n. è. dans le cadre discuté','Assemblages et phases proposés par le rapport'],
      ['Ṛgveda 10.129','Composition antique, date précise ouverte','Tradition poétique et indices de langue'],
      ['Penn 390, item 48','1711, d’après le colophon','Copie manuscrite conservée']
    ]],
    dossier:'Les sections A et B résument les deux dossiers. Pour vérifier ce que l’éditeur ajoute, comparer les strophes 6–7 dans la transcription et dans la traduction [1]. Dans la conclusion de Bhagwanpura [4], relever une observation et une phrase où l’auteur propose une attribution.',
    criticalDocuments:[
      [1,'L’hymne et son témoin','Que peut-on dater avec 1711 ?','Le témoin manuscrit décrit et son travail de copie. La composition de l’hymne demande des indices distincts.'],
      [4,'Fouille, catégories et hypothèse','Que prouve la présence de céramique grise peinte ?','Elle renseigne sur un assemblage dans un contexte de fouille. L’identification de la langue des occupants demande une preuve indépendante.']
    ],
    activity:'Un musée légende une jarre de Bhagwanpura « Objet des auteurs du Ṛgveda, daté du même millénaire que les hymnes ». Réécrivez la notice en deux phrases et signalez un contrôle nécessaire.',
    correction:'Attribuer la jarre à un assemblage et à une phase décrits par le rapport. Dire que le rapprochement avec une tradition védique est une hypothèse historique, sans preuve de langue pour le producteur de la jarre. Vérifier la provenance stratigraphique et chercher un témoignage linguistique indépendant.',
    quiz:['Quelle conclusion est soutenue par la date inscrite dans le manuscrit Penn ?',['Elle renseigne sur ce témoin de la transmission','Elle fixe la première récitation','Elle date une couche de Bhagwanpura'],0,'Le colophon renseigne la copie. La date de composition et la datation archéologique sont des questions indépendantes.'],
    seminar:'En 150 à 220 mots, discutez ce que gagnerait et ce que risquerait une histoire de l’Inde védique écrite seulement avec des textes. Utilisez A et B et formulez une hypothèse dont vous préciseriez le contrôle.',
    assessmentGuide:{quiz:3,exercise:[2,3],seminar:[0,1,2,3],rubric:['Fonction et chronologie de chaque dossier · 6 points','Preuve et limite correctement attribuées · 6 points','Hypothèse et contrôle indépendant · 6 points','Conclusion proportionnée · 2 points'],answer:'L’hymne transmet une mise en question poétique de l’origine, et son témoin révèle une transmission bien postérieure. La fouille introduit des catégories matérielles et des occupations qui resteraient invisibles avec le texte seul. Le chevauchement présumé de périodes permet de poser une question et demande un indice linguistique lié à un contexte de fouille pour étayer une attribution.'},
    research:'Comparez la lecture de la dernière strophe dans deux éditions identifiées. Relevez une différence de traduction et expliquez quelle question historique elle modifie effectivement.',
    review:'À J+2, retrouver les trois chronologies. À J+7, reformuler la notice de la jarre. À J+30, appliquer la méthode à un autre texte transmis tardivement.',
    historyRecall:[
      ['copie','understanding','Compréhension','Quel événement le colophon de 1711 peut-il documenter ?','La copie conservée et sa transmission.','Faire correspondre des indices'],
      ['chronologies','analysis','Analyse','Deux fourchettes se chevauchent. Quelle conclusion devient possible ?','Une contemporanéité est possible. L’identité de population ne se déduit pas de ce seul recouvrement.','Trois chronologies'],
      ['jarre','transfer','Transfert','Une jarre grise provient d’un ramassage de surface. Quel contrôle manque ?','Le contexte stratigraphique et l’association avec des éléments datables.','B · Une séquence de fouille']
    ],
    historyWork:{
      title:'TD · Un hymne, une copie et une couche',minutes:55,
      corpusLabel:'A et B résument les sources effectivement consultées. C est une proposition pédagogique à examiner.',
      documents:[
        ['A · Ṛgveda 10.129, strophes 6–7','L’hymne interroge l’origine du monde et celui qui pourrait la connaître. Le témoin Penn 390, item 48, porte une date de copie de 1711. Voir [1].'],
        ['B · Bhagwanpura, rapport et conclusion','Le rapport décrit des assemblages harappéens tardifs et de céramique grise et propose une attribution historique à discuter. Voir [4].'],
        ['C · Commentaire fictif','La céramique grise peinte date la composition de cet hymne et révèle la langue parlée dans les maisons.']
      ],
      task:'Faites deux fiches documentaires, indiquez trois événements à dater séparément, puis critiquez C. Décrivez un résultat qui renforcerait le lien entre un texte et une occupation locale et un autre qui l’affaiblirait.',
      rubric:[['Identification des traces et chronologies',8],['Critique du rapprochement',6],['Hypothèse et contrôle indépendant',4],['Références et clarté',2]],
      correction:[
        'A est un hymne transmis oralement et un témoin écrit tardif. B est une publication archéologique moderne de dépôts anciens. Distinguer composition, copie et dépôt.',
        'Les catégories céramiques sont définies par des caractères matériels et leur assemblage. Les dater ou les classer ne suffit pas à reconnaître une langue. La fourchette chronologique est un contrôle préalable.',
        'Une inscription lisible associée à un dépôt comparable renforcerait une proposition locale, à condition d’étudier sa provenance et son usage. Un décalage d’époque ou un contexte remanié affaiblirait le lien. Citer l’hymne et la page du rapport.'
      ],
      errors:'Attribuer une date de copie à la composition ou un groupe linguistique à une catégorie de poterie.',
      revised:'Une inscription lisible est maintenant trouvée en remblai près du site, sans association certaine avec le niveau des jarres. Reformulez votre verdict et indiquez ce que le remblai change.'
    },
    sources:[
      ['Ṛgveda · Aufrecht, Griffith et Penn Libraries','RV 10.129, strophes 6–7 et témoin Penn 390, item 48','1877–1897 pour les éditions','https://theosislibrary.com/library/verified-rigveda-10-129','Transcription et traduction consultées avec renvoi au manuscrit Penn, fol. 119r–v. Résumé original.','sanskrit védique, anglais','03/12/2026'],
      ['Stephanie W. Jamison et Joel P. Brereton','The Rigveda: Dating and Authorship','2020','https://academic.oup.com/book/33632/chapter-abstract/288152909','Résumé consulté : difficultés de datation dans une tradition orale.','anglais','03/12/2026'],
      ['UNESCO, Patrimoine culturel immatériel','Tradition of Vedic chanting','2008','https://ich.unesco.org/en/RL/tradition-of-vedic-chanting-00062','Notice sur la transmission et les techniques de récitation. Aucun média repris.','anglais','03/12/2026'],
      ['Jagat Pati Joshi, Archaeological Survey of India','Excavations at Bhagwanpura, 1975–76','1993','https://ignca.gov.in/Asi_data/80282.pdf#page=49','Conclusion p. 26, observations et rapprochements proposés par l’auteur.','anglais','03/12/2026']
    ]
  },
  {
    id:'maurya-ashoka', historyCycle:3, title:'Maurya : Ashoka et les publics de l’édit',
    goal:'Comparer deux inscriptions en distinguant langue, support et argument, puis formuler une hypothèse vérifiable sur la diffusion du message.',
    prerequisite:'Revoir Bisotun : un même pouvoir peut inscrire des messages sous plusieurs formes. Distinguer langue, système d’écriture et traduction moderne.',
    overview:'<p>Pourquoi graver un message royal en plusieurs langues ? À partir du récit de Kalinga et des inscriptions de Kandahar, étudiez ce que le support et le vocabulaire révèlent des publics visés.</p><p>Socle : 35 min. Parcours universitaire avec TD : 1 h 40. Recherche facultative : comparer deux éditions d’un passage.</p>',
    plan:[[0,'Situer le pouvoir maurya'],[1,'Confronter les inscriptions'],[3,'Évaluer la diffusion']],
    sections:[
      ['Un pouvoir et plusieurs sites','Les Maurya gouvernent une grande partie de l’Asie du Sud à partir de la fin du IVe siècle av. n. è. Ashoka relève du IIIe siècle. Les dossiers s’étendent de Girnar, à l’ouest de l’Inde actuelle, à Kandahar, au sud de l’Afghanistan. Kalinga renvoie à une région de l’est de l’Inde, autour de l’actuel Odisha. Ces positions situent des lieux d’inscription et une région évoquée. Une carte qui relie ces points reste une carte de sources : elle ne trace pas à elle seule une frontière impériale ou un itinéraire complet. [1, 2, 3]'],
      ['A · Le grand édit rupestre XIII','Le texte royal associe la conquête de Kalinga aux souffrances causées par la guerre et valorise ensuite une conquête par le dhamma. Il construit un argument politique à partir des conséquences de la violence. La parole est celle du souverain inscrite en public. On peut en tirer une comparaison entre deux formes de victoire revendiquées. On ne peut pas mesurer le nombre réel de victimes, les décisions effectivement prises partout ni l’adhésion des populations avec cette seule proclamation. Les versions et traductions donnent aussi des conventions différentes pour compter les années du règne. [1, 3]'],
      ['B · Le bilingue de Kandahar','À Shar-i-Kuna, près de Kandahar, une autre inscription adapte un message royal en grec et en araméen. La version grecque emploie eusebeia pour exprimer le thème moral, un terme généralement rendu par piété. Ce choix ouvre une question de traduction et de réception. Cette inscription bilingue constitue une pièce distincte des fragments grecs des grands édits XII et XIII également découverts à Kandahar. Confondre ces pièces fabriquerait une version araméenne de XIII à partir d’un objet qui transmet un autre texte. [1, 2]'],
      ['Public visé et réception','Une inscription dont le contenu est adapté près d’un carrefour fournit un indice de prise en compte de lecteurs ou de médiateurs différents. Le choix du support compte également : une roche gravée sur place et un moulage moderne en musée n’ont ni la même audience ni la même provenance immédiate. Pour discuter la réception antique, rechercher emplacement, accessibilité, traces de réemploi et autres inscriptions contemporaines. La traduction anglaise et notre résumé français sont deux étapes modernes qu’il faut distinguer du message antique. [1, 2, 3]'],
      ['Synthèse','Relevez d’abord le lieu, la langue et le genre de chacune des pièces. Puis distinguez le contenu publié par le roi, l’adaptation à un contexte linguistique et les traces qui permettraient d’observer sa réception.']
    ],
    glossary:[['Édit rupestre','Inscription royale gravée sur une paroi rocheuse.'],['Dhamma','Terme des inscriptions dont le sens dépend du contexte, ici programme de conduite et de devoirs formulé par le pouvoir.'],['Moulage','Reproduction physique d’un objet ou d’une surface. Sa date diffère de celle de l’inscription moulée.']],
    diagram:['Repères des inscriptions et lieux mentionnés',['Lieu','Rôle dans le dossier','Limite'],[
      ['Girnar · ouest','Site d’une série d’édits rupestres','Le moulage représenté au musée est une reproduction'],
      ['Kalinga · est','Région conquise évoquée dans XIII','Le texte donne le récit royal des conséquences'],
      ['Kandahar · nord-ouest','Bilingue et pièces grecques distinctes','Une proximité géographique ne fusionne pas les textes']
    ]],
    dossier:'A et B sont résumés dans le cours. Comparez les versions et types d’écrits dans la notice Iranica [1] et le commentaire de Sircar [2]. La notice du National Museum identifie le moulage de Girnar [3].',
    criticalDocuments:[
      [1,'Kalinga et la parole royale','Quelle différence y a-t-il entre un regret proclamé et la fin effective des guerres ?','Le premier est attesté comme parole royale. La seconde demande une série d’indices sur les pratiques politiques et militaires.'],
      [2,'Deux langues sur une même pierre','Pourquoi séparer le bilingue des fragments grecs de XIII ?','Le bilingue transmet un autre texte. Il n’autorise pas à attribuer au fragment XIII une version araméenne.']
    ],
    activity:'Comparez deux cartels : « XIII est un édit grec-araméen de Kandahar » et « À Kandahar, on a retrouvé un bilingue grec-araméen et des fragments grecs d’autres édits ». Corrigez le premier avec une référence.',
    correction:'Distinguer le bilingue de Shar-i-Kuna du fragment grec de XIII à Kandahar. Les deux pièces témoignent d’emplois différents du grec dans une même région. L’araméen du premier document ne doit pas être transféré au second.',
    quiz:['Quelle proposition est soutenue par le corpus de Kandahar ?',['Chaque site transmet exactement la même série','Deux types d’inscriptions y emploient le grec','Les lecteurs antiques ont tous appris le grec'],1,'Le grec apparaît dans le bilingue et dans des fragments séparés. Le corpus ne donne ni l’ensemble des versions locales ni les compétences des lecteurs.'],
    seminar:'En 150 à 220 mots, proposez une explication au choix de plusieurs langues en comparant A et B. Donnez une limite concernant les publics et un indice susceptible de la réduire.',
    assessmentGuide:{quiz:2,exercise:[1,2],seminar:[0,1,2,3],rubric:['Identification des deux pièces · 6 points','Interprétation des choix politiques et linguistiques · 6 points','Limite, alternative et contrôle · 6 points','Références et conclusion · 2 points'],answer:'XIII met en récit la conquête et reformule la victoire. Le bilingue témoigne d’une adaptation à des usages linguistiques locaux. Une diffusion à des publics distincts est une hypothèse plausible. La visibilité des emplacements, les supports associés et d’autres inscriptions aideraient à préciser les usages sans permettre de compter directement les personnes convaincues.'},
    research:'Comparez un terme dans la version grecque et son correspondant discuté dans la version araméenne. Indiquez la traduction utilisée et une ambiguïté qui demeure.',
    review:'À J+2, distinguer XIII et le bilingue. À J+7, expliquer public visé et réception. À J+30, appliquer le contrôle à Bisotun.',
    historyRecall:[
      ['deux-pieces','understanding','Compréhension','Quelles pièces distinctes trouve-t-on à Kandahar ?','Le bilingue grec-araméen de Shar-i-Kuna et des fragments grecs de grands édits, dont XIII.','B · Le bilingue de Kandahar'],
      ['victoire','analysis','Analyse','Que permet de relever XIII au sujet de Kalinga ?','Le discours royal sur la conquête et sa réévaluation morale. La réception et la portée pratique demandent d’autres preuves.','A · Le grand édit rupestre XIII'],
      ['reception','transfer','Transfert','Un édit est gravé près d’un passage fréquenté. Quel indice manque pour discuter sa réception ?','Rechercher des traces d’accès, de lecture, de copie ou de réemploi, avec leur chronologie.','Public visé et réception']
    ],
    historyWork:{
      title:'TD · Une histoire de la diffusion, deux pièces',minutes:55,
      corpusLabel:'A et B résument des inscriptions antiques référencées. C sert à tester une attribution.',
      documents:[
        ['A · Grand édit rupestre XIII','Ashoka évoque la conquête de Kalinga, les souffrances qui l’accompagnent et la prééminence d’une victoire par le dhamma. Voir [1, 3].'],
        ['B · Shar-i-Kuna, près de Kandahar','Une inscription bilingue en grec et en araméen transmet une adaptation du message royal. Les fragments grecs XII–XIII sont d’autres pièces. Voir [1, 2].'],
        ['C · Cartel fictif','Voici le même édit XIII, affiché partout dans la même traduction grecque et araméenne. Tous les sujets y ont répondu de la même façon.']
      ],
      task:'Situez les trois lieux du dossier. Pour chaque pièce, donnez son support, son message et sa limite. Corrigez C et proposez deux recherches capables de distinguer une diffusion délibérée d’une réception effectivement observée.',
      rubric:[['Repères et identification des sources',8],['Critique du cartel et du vocabulaire',6],['Hypothèse sur les publics et contrôles',4],['Références et clarté',2]],
      correction:[
        'Kalinga est le lieu de la conquête évoquée, Girnar est un lieu de conservation d’une série d’édits, Kandahar est un emplacement de pièces grecques et bilingues. B est une inscription à part.',
        'XIII construit un récit de la violence et une norme royale. B documente une adaptation linguistique. Le choix des langues peut élargir les publics visés, mais il ne mesure pas leur adhésion.',
        'Comparer la localisation et les langues de plusieurs témoins pour tester la diffusion. Chercher des copies, réemplois ou réponses datés pour discuter l’appropriation. Attribuer précisément chaque indice.'
      ],
      errors:'Confondre lieu évoqué et lieu d’inscription, puis confondre deux objets de Kandahar.',
      revised:'Une nouvelle pièce grecque, très fragmentaire, est signalée sans contexte précis. Indiquez quels caractères permettraient de l’attribuer à XIII et ce que sa seule présence permettrait de conclure.'
    },
    sources:[
      ['J. G. de Casparis, Gérard Fussman et Prods Oktor Skjærvø','Aśoka · Encyclopaedia Iranica','1987, mise à jour 2018','https://www.iranicaonline.org/articles/asoka-mauryan-emperor/?generate_pdf=1#page=2','Sections I et II, contenu de XIII, langues et distinction des pièces de Kandahar.','anglais','03/12/2026'],
      ['D. C. Sircar','Inscriptions of Aśoka · chapitre VIII','1967','https://ignca.gov.in/Asi_data/67068.pdf#page=126','P. 113 imprimée et suivantes, commentaire du bilingue, différences et lectures discutées.','anglais, grec et araméen','03/12/2026'],
      ['National Museum, New Delhi','Edict of Ashoka · Archaeology','s. d.','https://nationalmuseumindia.gov.in/en/collections/index/21','Notice du moulage de Girnar, série des quatorze édits. Aucune image reprise.','anglais','03/12/2026']
    ]
  },
  {
    id:'zhou-bronzes', historyCycle:3, title:'Les Zhou : le pouvoir et la mémoire dans le bronze',
    goal:'Comparer la fonction d’un document divinatoire Shang et celle d’un bronze Zhou, puis expliquer ce que le second renseigne sur un lien d’autorité.',
    prerequisite:'Dans le cours Shang, relire la fonction des os divinatoires. Reprendre la différence entre le texte porté par un objet, son usage et son histoire de collection.',
    overview:'<p>Que fait un roi Zhou lorsqu’il charge Yu d’une responsabilité ? Le grand ding de Yu permet de distinguer l’acte d’autorité conservé, les dons énumérés et un récit politique sur la chute des Shang.</p><p>Socle : 35 min. Parcours universitaire avec TD : 1 h 35. Recherche facultative : comparer deux bronzes de périodes différentes.</p>',
    plan:[[0,'Construire les repères'],[1,'Lire le bronze'],[3,'Comparer les usages de l’écrit']],
    sections:[
      ['Deux périodes Zhou','La chronologie du Met place les Zhou occidentaux vers 1046–771 av. n. è., puis les Zhou orientaux à partir de 770, avec le déplacement du centre royal vers Luoyang, dans le Henan actuel. La dynastie Zhou s’achève avant l’unification par Qin en 221. Le découpage Printemps et Automnes puis Royaumes combattants sert à situer des changements de rapports entre pouvoirs régionaux. Il n’impose pas une date commune à toutes les pratiques. Le grand ding de Yu se place dans le premier dossier, celui des Zhou occidentaux. [1, 2, 3]'],
      ['A · Le grand ding de Yu','Ce grand récipient tripode en bronze conserve une inscription intérieure de 291 caractères selon le National Museum of China. Le texte présente un discours du roi et des charges données à Yu, qui reçoit aussi des dons énumérés. Yu fait réaliser le bronze en relation avec la mémoire de son ancêtre. Une pièce noue donc plusieurs actes : attribution de responsabilités, distribution de ressources ou de personnes, puis inscription de leur souvenir dans un support durable. L’objet renseigne un cas de relation entre une cour et un bénéficiaire, sans livrer la liste de toutes les charges du royaume. [1, 2]'],
      ['Des chronologies et des récits','Le musée attribue l’objet au roi Kang. Leung situe le débat entre les règnes de Cheng et de Kang. La mention de la 23e année dans la lecture du musée est un repère propre au règne retenu, pas une conversion calendaire automatique. Le discours royal explique la perte de pouvoir des Shang par un défaut moral, dont l’excès de boisson des responsables. Il permet d’observer comment la cour se donne un précédent. Évaluer une cause historique réclamerait des traces indépendantes sur la transition, au-delà de cette mise en scène. [1, 2]'],
      ['B · Revenir aux archives Shang','À Anyang, des inscriptions sur os ou carapaces documentent la pratique divinatoire. On peut comparer des producteurs liés à la cour et des écrits sur supports durables. Le dossier Shang pose une question à travers la divination, tandis que le bronze de Yu sélectionne une décision à commémorer et un récit du passé. Les deux archives montrent des usages différents de l’écrit. Elles ne suffisent pas à établir que toute charge Zhou prolonge une charge Shang, ni que les pratiques divinatoires disparaissent à la transition. [1, 4]'],
      ['Synthèse','Le grand ding renseigne un acte de commandement, une mémoire familiale et un discours de légitimation. Distinguer ces fonctions aide à comparer les documents de cour entre deux dynasties en gardant visibles les incertitudes de date et de représentativité.']
    ],
    glossary:[['Ding','Récipient tripode, souvent en bronze dans ce dossier, employé dans des contextes rituels.'],['Inscription commémorative','Texte destiné à préserver la mémoire d’un fait ou d’une relation sélectionnée par son commanditaire.'],['Archive divinatoire','Ensemble de traces produites et conservées dans le cadre d’une interrogation rituelle.']],
    diagram:['Repères, lieux et genres',['Dossier','Lieu et repère','Usage documenté'],[
      ['Shang tardifs','Anyang, Henan actuel','Questions et traces de divination'],
      ['Zhou occidentaux','Grand ding signalé à Meixian, Shaanxi actuel','Charge et dons commémorés'],
      ['Zhou orientaux','Centre royal déplacé vers Luoyang','Nouveau repère de la chronologie politique']
    ]],
    dossier:'Comparer la notice de l’objet et la lecture de Leung pour A [1, 2]. Pour B, reprendre le dossier Shang ou la synthèse Smithsonian [4]. Les deux traces sont décrites dans le cours.',
    criticalDocuments:[
      [1,'Un objet, plusieurs actes','À qui attribuer la décision et la commande du bronze ?','Le texte attribue la décision au roi. Yu fait fabriquer le récipient pour en conserver la mémoire.'],
      [2,'Une date discutée','La date de règne est-elle identique dans la notice et le chapitre ?','Le musée retient Kang. Leung laisse ouverte une attribution à Cheng ou Kang. Présenter l’attribution avec sa provenance.']
    ],
    activity:'Présentez deux affirmations de portée différente : l’une sur la relation roi–Yu et l’autre sur les causes de la fin des Shang. Indiquez laquelle le bronze étaye directement.',
    correction:'Le bronze atteste l’inscription d’une relation, de charges et de dons dans ce dossier. Le passage sur la chute des Shang renseigne d’abord une explication attribuée au roi, dont la causalité demande une confrontation indépendante.',
    quiz:['Quelle proposition est directement étayée par le grand ding de Yu ?',['La cause unique de la chute des Shang','L’organigramme complet des Zhou','La commémoration d’une charge et de dons'],2,'Le bronze énumère charges et dons dans une relation donnée. Une explication historique générale exige d’autres corpus.'],
    seminar:'En 150 à 220 mots, comparez le type d’information produit par A et B. Délimitez ce que les deux pièces enseignent sur la continuité d’une institution et indiquez une recherche complémentaire.',
    assessmentGuide:{quiz:1,exercise:[1,2],seminar:[1,2,3],rubric:['Contexte des deux dossiers · 6 points','Comparaison des genres et des fonctions · 6 points','Limite et contrôle proposé · 6 points','Références · 2 points'],answer:'Les deux sources concernent des milieux proches de cours mais sélectionnent des actes différents : une interrogation rituelle d’un côté et la mémoire d’une charge de l’autre. On peut comparer les formes de production écrite. Une continuité institutionnelle spécifique demande des textes ou des ensembles datés où le même acte et les mêmes responsabilités sont identifiables.'},
    research:'Relevez dans une autre notice de bronze la provenance de l’objet et celle du texte. Comparez la structure de son inscription avec celle du ding de Yu.',
    review:'À J+2, restituer trois fonctions du bronze. À J+7, expliquer la limite d’une 23e année de règne. À J+30, comparer inscriptions royales et comptes.',
    historyRecall:[
      ['charge','understanding','Compréhension','Qui charge Yu et qui fait réaliser le bronze ?','Le roi lui confie une charge. Yu fait réaliser le bronze qui la commémore.','A · Le grand ding de Yu'],
      ['attribution','analysis','Analyse','Pourquoi garder une attribution de règne explicite ?','Le musée retient Kang, et Leung signale une autre attribution proposée. Un repère de règne dépend de ce choix.','Des chronologies et des récits'],
      ['fonction','transfer','Transfert','Comment comparer un bronze de nomination et un os divinatoire ?','Comparer producteurs, genre, support et acte documenté avant d’inférer une continuité.','B · Revenir aux archives Shang']
    ],
    historyWork:{
      title:'TD · Qui décide, qui commémore ?',minutes:55,
      corpusLabel:'A et B résument les archives présentées. C est une affirmation conçue pour la critique.',
      documents:[
        ['A · Grand ding de Yu','Inscription intérieure avec discours royal, charge confiée à Yu et dons. Le musée attribue le bronze au roi Kang. Voir [1, 2].'],
        ['B · Anyang sous les Shang','Des inscriptions sur os et carapaces témoignent de consultations divinatoires. Le support et les questions répondent à un usage de cour. Voir [4].'],
        ['C · Commentaire fictif','Les deux archives attestent le même mode de nomination et le ding prouve que les abus de boisson ont causé la chute des Shang.']
      ],
      task:'Rédigez deux fiches de source. Expliquez comment le bronze construit une mémoire de la charge. Discutez les deux propositions de C et proposez deux indices pour étudier une continuité institutionnelle.',
      rubric:[['Contextualisation et fonctions des archives',8],['Réfutation argumentée de C',6],['Hypothèses et contrôle',4],['Traçabilité et prudence sur les dates',2]],
      correction:[
        'A est une inscription dans un bronze commémoratif Zhou occidental. B est un ensemble lié à la divination Shang. La sélection des actes conservés est différente.',
        'Le discours rapporte un acte de nomination et relit le passé à des fins d’autorité. Il constitue une preuve de ce récit, indépendamment de la validité de l’explication morale.',
        'Comparer des pièces nommant des fonctions analogues et des objets contemporains bien contextualisés. Contrôler l’équivalence d’un titre et d’une responsabilité avant d’inférer leur continuité. Signaler l’attribution discutée du règne.'
      ],
      errors:'Transférer automatiquement un usage de l’écrit d’un support à l’autre ou prendre un jugement royal pour une preuve de causalité.',
      revised:'Une autre inscription attribue à un bénéficiaire des dons comparables, mais aucune charge n’y figure. Précisez ce que cette comparaison change dans votre explication.'
    },
    sources:[
      ['National Museum of China','Yu Bronze Ding','s. d.','https://en.chnmuseum.cn/collections_577/collection_highlights_608/artifacts_handed___down_from_ancient_times_612/201911/t20191121_172610.html','Notice et description de l’inscription, attribution au règne de Kang. Aucun média repris.','anglais','03/12/2026'],
      ['Vincent S. Leung','Time out of Joint · The Politics of the Past in Early China','2019','https://www.cambridge.org/core/books/politics-of-the-past-in-early-china/time-out-of-joint/64EA64CE425951C77D90340A7F5AE534','Section « Western Zhou », datation discutée et structure du discours.','anglais','03/12/2026'],
      ['The Metropolitan Museum of Art','China, 1000 B.C.–1 A.D.','2000','https://82nd-and-fifth.metmuseum.org/toah/ht/04/eac.html','En-têtes de chronologie et passage sur le déplacement vers Luoyang.','anglais','03/12/2026'],
      ['Smithsonian, National Museum of Asian Art','Anyang: China’s Ancient City of Kings','2023','https://asia.si.edu/whats-on/exhibitions/anyang-chinas-ancient-city-of-kings/','Présentation des archives divinatoires et usages de l’écrit sous les Shang.','anglais','03/12/2026']
    ]
  },
  {
    id:'qin-administration', historyCycle:3, title:'Qin : écrire et faire circuler une décision',
    goal:'Reconstituer la circulation attestée d’un dossier Qin et distinguer prescription générale, décision locale et preuve d’exécution.',
    prerequisite:'Revoir ce qui est indiqué sur la tablette de Persépolis. Le cours de chinois sur Qin fournit des repères facultatifs sur le vocabulaire impérial.',
    overview:'<p>Que se passe-t-il entre une demande de nomination et sa transmission ? Une tablette de Liye permet de suivre le travail de deux bureaux sous les Qin.</p><p>Socle : 35 min. Parcours universitaire avec TD : 1 h 35. Recherche facultative : comparer procédures et formats sur une autre série.</p>',
    plan:[[0,'Situer les bureaux'],[1,'Lire la tablette'],[3,'Contrôler la généralisation']],
    sections:[
      ['De l’État de Qin à l’empire','En 221 av. n. è., le roi de Qin achève la conquête de ses derniers rivaux et prend le titre de premier empereur. Les archives dont nous disposons ici éclairent un autre aspect du changement d’échelle : les échanges entre bureaux locaux. Les tablettes de Liye, mises au jour dans le Hunan actuel, comprennent des pièces administratives déposées dans un puits. Le site se rattache à l’administration de Qianling. Le lieu de découverte, le bureau d’origine et la destination d’un message peuvent être différents. [1, 2, 3]'],
      ['A · La tablette 8-157','Dans l’édition étudiée par Maxim Korolkov, la tablette 8-157 porte deux documents liés : une demande émanant de Qiling, subdivision locale de Qianling, et la réponse du magistrat adjoint de Qianling. La demande concerne des fonctions locales à pourvoir. La réponse questionne une nomination au regard des règles, tout en traitant la désignation des agents du relais de Qiling. Des mentions de livraison et d’expédition accompagnent les textes. La tablette renseigne les actes écrits et leur suivi. Elle ne contient pas une observation de la prise de fonctions. [1]'],
      ['L’écrit comme action contrôlable','Un dossier administratif peut insérer plusieurs étapes : rédaction, copie, transmission, réception et classement. Dans 8-157, les indications de main et d’envoi aident l’historien à distinguer des interventions. La date de rédaction d’une partie du dossier doit être séparée du moment où le message a circulé. Si la destination est un bureau, le support ne garantit pas la réception finale d’une réponse sans une marque correspondante. Ces différences sont les mêmes que dans le dossier PF 1321, où destination et arrivée effective étaient distinctes. [1]'],
      ['B · Une norme et ses usages','Thies Staack confronte des prescriptions sur les documents administratifs à des pièces excavées à Liye. L’existence d’une règle, des modèles matériels fréquents et la conformité de documents particuliers sont trois propositions à vérifier séparément. Certaines formes peuvent être suivies plus étroitement que d’autres. Pour comparer des longueurs proposées comme standards ou des marques d’envoi, prendre des séries de même genre, expliquer le traitement des fragments et se demander si la variation traduit une tolérance, une erreur ou une autre catégorie de document. [2]'],
      ['Synthèse','La tablette atteste une demande, une réponse et des traces de leur transmission. Elle donne un exemple de gouvernement par dossiers. La comparaison de plusieurs séries est nécessaire pour mesurer la portée d’une procédure ou en démontrer l’exécution régulière.']
    ],
    glossary:[['Tablette administrative','Support inscrit qui conserve une ou plusieurs opérations de bureau.'],['Norme documentaire','Prescription portant sur la forme ou le traitement d’un document.'],['Traçabilité','Possibilité de relier une opération à un document, un agent, un lieu ou une étape vérifiables.']],
    diagram:['Trajet documentaire de 8-157, sans itinéraire reconstitué',['Étape','Indice donné','Portée'],[
      ['Qiling vers Qianling','Demande du bureau de Qiling et mention de livraison','Transmission d’un dossier'],
      ['Qianling vers Qiling','Réponse du magistrat adjoint et mention d’expédition','Une procédure, dont le résultat local reste à contrôler'],
      ['Découverte à Liye','Contexte archéologique du corpus','Le lieu de dépôt ne résume pas le circuit']
    ]],
    dossier:'A résume la tablette 8-157 décrite et transcrite par Korolkov [1]. B présente la méthode de comparaison entre normes et documents de terrain [2]. Lisez d’abord les mentions liées à la circulation, puis distinguez les opérations qu’elles ne suffisent pas à documenter.',
    criticalDocuments:[
      [1,'Chronologie interne de 8-157','Que gagne-t-on à lire les annotations et la réponse séparément ?','Les annotations renseignent des opérations de transmission. La réponse traite la demande. Ces inscriptions documentent des étapes différentes.'],
      [2,'Norme et échantillon','Pourquoi comparer des pièces du même genre et contrôler les fragments ?','Une longueur ou une marque peut varier par fonction, et une pièce incomplète peut fausser le relevé.']
    ],
    activity:'Replacez trois étiquettes : « demande locale », « réponse du magistrat adjoint » et « preuve de prise de poste ». Indiquez lesquelles figurent dans A et proposez une pièce qui fournirait la troisième.',
    correction:'8-157 documente les deux premiers actes et des mentions de circulation. Un registre daté de prise de fonctions ou un autre acte attribuable à l’agent en poste appuierait la troisième proposition.',
    quiz:['Quelle trace permet d’étudier le traitement du dossier 8-157 ?',['La preuve que tous les personnels ont pris leur poste','La demande, la réponse et les marques de circulation','L’itinéraire géographique précis de chaque porteur'],1,'Les notes de transmission et les deux actes permettent de suivre une procédure, avec des étapes ultérieures qui restent ouvertes.'],
    seminar:'En 150 à 220 mots, expliquez ce que A nous apprend sur l’application d’une procédure. À l’aide de B, précisez un échantillon avec lequel vous pourriez vérifier sa fréquence.',
    assessmentGuide:{quiz:1,exercise:[1,2],seminar:[0,1,2,3],rubric:['Reconstitution de la procédure · 6 points','Preuves correctement identifiées · 6 points','Échantillon et limites · 6 points','Références et clarté · 2 points'],answer:'La tablette associe une demande à une réponse qui interroge la conformité d’une nomination, avec des mentions de transmission. On peut comparer des dossiers de nominations de même période et de bureaux différents en relevant les étapes présentes, le genre et l’état de conservation. Une notification isolée ne mesure pas la fréquence de l’exécution.'},
    research:'Dans l’étude de Staack, choisissez un exemple de norme d’écriture administrative. Notez le support, le problème de mesure et deux causes possibles d’une variation.',
    review:'À J+2, retrouver les bureaux et leur rôle. À J+7, distinguer trois étapes de circulation. À J+30, confronter le dossier à Persépolis ou à Xuanquan.',
    historyRecall:[
      ['bureaux','understanding','Compréhension','Qui écrit la demande et qui répond ?','Le bureau de Qiling adresse la demande. Le magistrat adjoint de Qianling fournit la réponse.','A · La tablette 8-157'],
      ['execution','analysis','Analyse','Une mention d’expédition vaut-elle preuve de prise de poste ?','Elle documente une étape de circulation. La prise de fonctions exige une trace supplémentaire.','L’écrit comme action contrôlable'],
      ['fragment','transfer','Transfert','Une tablette brisée paraît plus courte que le modèle prescrit. Que tester ?','Reconstituer sa longueur initiale ou l’exclure des mesures complètes et vérifier le genre documentaire.','B · Une norme et ses usages']
    ],
    historyWork:{
      title:'TD · Reconstituer le trajet d’une demande',minutes:55,
      corpusLabel:'A résume la tablette et B la comparaison d’une règle aux pratiques. C offre un cas fictif.',
      documents:[
        ['A · Liye 8-157','Qiling formule une demande sur des postes locaux. Qianling lui répond. Des notes mentionnent livraison et expédition. Voir [1].'],
        ['B · La comparaison des formats','L’étude de Staack compare des prescriptions sur les documents aux pièces de Liye. La mesure d’une pièce complète n’a pas le même statut que celle d’un fragment. Voir [2].'],
        ['C · Cas fictif','Un fragment porte une mention d’expédition et une signature. Un inventaire lui attribue une réponse reçue puis une prise de fonctions.']
      ],
      task:'Tracez la circulation attestée de A. Comparez les indices de C avec A. Distinguez une prescription, un acte inscrit et une exécution réelle. Proposez un moyen de rechercher la réponse et un moyen de vérifier la prise de fonctions.',
      rubric:[['Identification des traces et étapes',8],['Critique du cas C',6],['Contrôles proposés et faisabilité',4],['Références et clarté',2]],
      correction:[
        'A conserve demande, réponse et marques administratives. Identifier Qiling et Qianling et distinguer la mise par écrit du transport.',
        'Les éléments de C étayent la préparation ou l’envoi selon leur lecture. Ils sont compatibles avec une réponse perdue ou avec une absence de réponse. Ils n’établissent pas l’exécution.',
        'Chercher un registre de réception ou une réponse qui cite le dossier. Pour les fonctions, chercher un acte daté associé au titulaire. Relever les lacunes du support avant de juger sa conformité.'
      ],
      errors:'Confondre réponse conservée, réponse effectivement reçue et résultat local. Compter une pièce incomplète comme une longueur initiale.',
      revised:'Une réponse a été retrouvée dans un autre dépôt avec le même nom et une date postérieure, mais sans référence explicite au dossier. Indiquez deux critères pour tester le rapprochement.'
    },
    sources:[
      ['Maxim Korolkov','Handwriting in the Official Documents from Liye and Bureaucratic Politics in the Qin Empire','2024','https://www.degruyterbrill.com/document/doi/10.1515/9783111323664-005/pdf?licenseType=open-access#page=13','P. 108–109, tablette 8-157, marques administratives et transcription. Édition CC BY-NC-ND, aucune traduction reproduite.','anglais et chinois','03/12/2026'],
      ['Thies Staack','The pragmatics of standardization: document standards and their implementation in Qin administration','2023','https://doi.org/10.1017/S0041977X23000228','Introduction et description de Liye, distinction norme et application. Article CC BY 4.0.','anglais','03/12/2026'],
      ['The Metropolitan Museum of Art','Qin Dynasty (221–206 B.C.)','2000','https://www.metmuseum.org/de/essays/qin-dynasty-221-206-b-c','Notice chronologique sur l’unification et l’administration impériale.','anglais','03/12/2026']
    ]
  },
  {
    id:'han-xuanquan', historyCycle:3, title:'Han : les archives d’un relais à Xuanquan',
    goal:'Comparer deux lamelles administratives Han, distinguer opération et convention documentaire, puis proposer un contrôle de représentativité.',
    prerequisite:'Revoir la tablette Qin de Liye. Le cours de chinois sur la transition Qin–Han est un complément facultatif.',
    overview:'<p>Que peut raconter le nom d’un cheval dans une archive impériale ? Deux pièces de Xuanquan montrent le travail d’un relais et les difficultés de lecture d’une liste.</p><p>Socle : 35 min. Parcours universitaire avec TD : 1 h 40. Recherche facultative : comparer d’autres genres d’écrits du relais.</p>',
    plan:[[0,'Situer un relais'],[1,'Comparer deux pièces'],[3,'Passer du relais au réseau']],
    sections:[
      ['Les Han et le corridor du Hexi','La chronologie distingue les Han occidentaux, à partir de la fin du IIIe siècle av. n. è., l’interruption liée à Wang Mang, puis les Han orientaux jusqu’en 220 de n. è. Le dossier appartient aux Han occidentaux, au Ier siècle av. n. è. Xuanquan, près de Dunhuang dans le Gansu actuel, se situe dans le corridor du Hexi. Ses documents donnent des informations sur un relais et ses écuries, un maillon local des circulations officielles. Il faut distinguer cette échelle de celle de l’ensemble des échanges à travers l’Asie. [1, 2]'],
      ['A · Un rapport de maladie','Dans une lamelle éditée par Kelsey Granger, un responsable adjoint de l’écurie fait rapport sur un cheval postal de dix-huit ans dont l’état s’est dégradé. La description donne notamment âge, robe et taille. Plusieurs personnes participent au constat. L’identification précise d’un animal et le signalement à des responsables éclairent une procédure de suivi. Le passage comporte une difficulté chronologique : Granger signale une correction du chiffre de l’année dans sa conversion vers le calendrier moderne. Distinguer ce que la lamelle porte de ce que l’édition reconstitue. [1]'],
      ['B · Une liste pour Zeshang','Un autre document donne une liste de chevaux liés à un déplacement vers Zeshang. Le total indiqué est seize. L’édition présente deux groupes annoncés comme huit et huit, alors que la répartition des noms dans la transcription donne dix et six. Granger discute une difficulté de mise en page et une possible erreur de lecture. Les deux sommes donnent seize, mais ce total commun ne valide pas la répartition. Un agrandissement du support, si accessible, ou une nouvelle édition pourrait aider à vérifier la segmentation des noms. [1]'],
      ['Comparer les genres avant les chiffres','A décrit un individu et une maladie dans un cadre de responsabilité. B coordonne un groupe et permet de relever des noms, qui facilitent l’identification. Des comptes de rations cités par Granger traitent d’animaux en groupe et peuvent omettre les noms. Son corpus comprend 115 noms distincts après exclusion de doublons et de lectures ambiguës. Nombre de noms, nombre d’individus et taille d’un effectif à une date donnée sont des mesures différentes. L’absence de nom dans certains documents ne suffit pas à conclure que les bêtes n’étaient jamais nommées. [1]'],
      ['Synthèse','Le relais apparaît à travers des décisions matérielles, des agents et des opérations traçables. Un rapport et une liste exposent deux conventions de bureau. Étendre l’observation suppose de comparer plusieurs relais, plusieurs genres d’écrits et des conditions de conservation analogues.']
    ],
    glossary:[['Relais postal','Point de service où agents et ressources soutiennent des déplacements officiels.'],['Lamelle','Support d’écriture étroit ; plusieurs pièces peuvent appartenir à un même dossier.'],['Segmentation','Découpage des signes ou des noms en unités, qui dépend parfois de l’état du support et de la mise en page.']],
    diagram:['Xuanquan, dossier du Ier siècle av. n. è.',['Pièce','Échelle','Contrôle'],[
      ['A · Rapport de maladie','Un cheval suivi par des agents','Identifier date, scribe et lecture éditoriale'],
      ['B · Liste pour Zeshang','Seize au total dans le texte','Vérifier la répartition des deux groupes'],
      ['Série de Granger','115 noms distincts retenus','Distinguer noms, individus et capacité du relais']
    ]],
    dossier:'Les documents A et B sont résumés à partir des passages et des notes de l’article [1]. Dans B, contrôlez séparément la somme et le découpage. Dans A, notez la différence entre le repère ancien rapporté et la date corrigée par l’édition.',
    criticalDocuments:[
      [1,'Un rapport et une liste','Quel détail aide à suivre un individu dans A et qu’est-ce qui diffère dans B ?','A décrit un animal et son état. B énumère des noms pour une opération impliquant plusieurs animaux. Les deux répondent à des besoins différents.'],
      [1,'Une somme exacte peut masquer un découpage incertain','Que vérifie le total de seize ?','Les deux additions donnent seize. La répartition et la lecture de la mise en page demeurent à contrôler.']
    ],
    activity:'Une exposition multiplie 115 noms par une ration quotidienne pour estimer les besoins du relais. Corrigez la démarche. Indiquez la donnée qui manque au calcul.',
    correction:'Les 115 noms distincts sont tirés d’un corpus couvrant plusieurs documents. Il faut un effectif contemporain associé à la date et à l’unité de ration, en contrôlant les doublons, les départs et les retours.',
    quiz:['Quel résultat peut-on retenir de la liste de Zeshang telle qu’elle est éditée ?',['La répartition huit et huit est démontrée','Cent quinze chevaux sont présents au relais à cette date','Le texte indique seize au total, avec une répartition discutée'],2,'Le total concorde avec les deux additions. Il ne valide pas le découpage des noms ni les groupes reconstitués.'],
    seminar:'En 150 à 220 mots, comparez A et B et expliquez comment l’archive permet d’étudier un relais. Définissez une preuve qui aiderait à étendre ce constat à d’autres relais.',
    assessmentGuide:{quiz:2,exercise:[2,3],seminar:[0,1,2,3],rubric:['Identification des deux pièces · 6 points','Analyse des quantités et des fonctions · 6 points','Contrôle de représentativité · 6 points','Références · 2 points'],answer:'A permet d’étudier un suivi individuel et une chaîne de responsabilité. B montre une coordination de groupe, avec des difficultés de lecture des noms. Pour comparer des relais, construire un échantillon de documents de même fonction, situés et datés, puis tenir compte des différences de conservation et de transcription.'},
    research:'À partir de l’article, choisissez une autre convention de nomination ou de description. Expliquez comment l’autrice définit son corpus et testez une lecture concurrente.',
    review:'À J+2, retrouver les fonctions de A et B. À J+7, expliquer pourquoi un total juste ne valide pas sa décomposition. À J+30, comparer la responsabilité écrite à Liye et Xuanquan.',
    historyRecall:[
      ['agent','understanding','Compréhension','Qu’est-ce qui rend A utile pour l’histoire du relais ?','Il décrit un animal et un constat réalisé par plusieurs agents, donc une opération de suivi identifiable.','A · Un rapport de maladie'],
      ['total','analysis','Analyse','Que changent les répartitions 10+6 et 8+8 au total ?','Aucune différence pour le total. La composition des deux groupes reste incertaine.','B · Une liste pour Zeshang'],
      ['serie','transfer','Transfert','Dans un relais, aucun compte de rations ne livre de nom. Que conclure ?','Le genre peut omettre les noms. Examiner des rapports individuels avant de comparer les pratiques de nomination.','Comparer les genres avant les chiffres']
    ],
    historyWork:{
      title:'TD · Lire deux pièces sans fabriquer un effectif',minutes:55,
      corpusLabel:'A et B sont des résumés d’archives publiées. C est une conclusion fictive.',
      documents:[
        ['A · Rapport de maladie, Xuanquan','Un cheval postal de dix-huit ans est signalé malade. La pièce décrit l’animal et mentionne un constat par plusieurs agents. Granger signale une correction de l’année. Voir [1], notes 18–20.'],
        ['B · Liste pour Zeshang','Le texte indique seize chevaux. La transcription discutée donne dix et six noms, là où le texte annonce deux groupes de huit. Voir [1], notes 30–32.'],
        ['C · Proposition fictive','Le total confirme les groupes de huit. Les 115 noms étudiés démontrent que 115 chevaux étaient présents le même jour.']
      ],
      task:'Présentez les deux fonctions documentaires. Calculez la somme dans les deux lectures de B, puis corrigez C. Décrivez le registre que vous chercheriez pour calculer un effectif à une date et le contrôle que vous feriez sur les doubles mentions.',
      rubric:[['Contextualisation et fonctions des deux pièces',8],['Calculs et critique du dénombrement',6],['Contrôle d’échantillon et de lecture',4],['Références et clarté',2]],
      correction:[
        'A relève du signalement individuel et de la responsabilité. B relève d’une opération affectant un groupe. Les documents ne sont pas des inventaires globaux.',
        '10 + 6 = 16 et 8 + 8 = 16. Le total ne sélectionne pas une segmentation. Les 115 entrées sont des noms distincts retenus par la chercheuse, avec un risque d’homonymie entre individus.',
        'Chercher une liste datée des animaux présents ou des mouvements complets sur une journée. Contrôler le nom, l’âge, la robe, le statut et les entrées/sorties. Réserver la vérification des groupes à une lecture du support ou à une meilleure édition.'
      ],
      errors:'Assimiler noms distincts à animaux présents et inférer le découpage des groupes à partir du total.',
      revised:'Deux pièces datées de jours successifs nomment un cheval de même robe et de même nom, mais avec des âges différents. Proposez deux explications et un contrôle pour éviter de compter deux fois le même individu.'
    },
    sources:[
      ['Kelsey Granger','Calm at the Carriage, Kills Bandits, Protects the Stables · Early China 47, p. 181–201','2024, en ligne 2025','https://doi.org/10.1017/eac.2024.7','Sections sur les pièces de Xuanquan et corpus des noms. Notes 18–20 et 30–32. Article CC BY 4.0.','anglais et chinois','03/12/2026'],
      ['The Metropolitan Museum of Art','Cultural Convergence in the Northern Qi Period · tableau chronologique','2013','https://resources.metmuseum.org/resources/metpublications/pdf/Cultural_Convergence_in_the_Northern_Qi_Period_A_Flamboyant_Chinese_Ceramic_Container_a_research.pdf#page=11','Tableau chronologique p. 10 imprimée pour les subdivisions Han.','anglais','03/12/2026']
    ]
  }
];
