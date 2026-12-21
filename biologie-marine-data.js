// Première édition de reprise ; voir docs/biologie-marine-cycle1-reprise.md.
const marineCycleOneIds = ["ocean-monde-vivant","cellule-marine","origine-evolution","plancton","algues-plantes","invertebres","poissons-vertebres","reseaux-trophiques"];
const marineBiologyCourse = {
  "key": "biologie-marine",
  "subject": "Biologie marine",
  "title": "Biologie marine · Les fondements",
  "year": 1,
  "introduction": "Comprendre la vie dans les océans, du milieu physique aux réseaux trophiques. Cycle I : huit leçons disponibles ; examen transversal sur 20 disponible. Les cycles II à IV restent à rédiger.",
  "lessons": [
    {
      "id": "ocean-monde-vivant",
      "title": "L’océan, un monde vivant",
      "goal": "Expliquer les contraintes du milieu marin, distinguer plancton, necton et benthos, construire un réseau alimentaire et comparer photosynthèse et chimiosynthèse.",
      "prerequisite": "Aucun prérequis obligatoire. Rappel : un organisme vivant échange matière et énergie avec son environnement.",
      "campusSpaces": [
        "Laboratoire",
        "Atelier",
        "Cabinet de recherche"
      ],
      "sections": [
        [
          "1. Introduction et objectifs",
          "Imagine une plongée au-dessus d’un herbier méditerranéen puis au voisinage d’une source hydrothermale à plusieurs milliers de mètres. Dans les deux cas, des organismes vivent, se nourrissent et se reproduisent. Pourtant, la lumière, la pression et les ressources disponibles diffèrent profondément. Comment expliquer cette diversité ?\n\nParcours Essentiel (30–45 min) : sections 2 à 7, synthèse et quiz. Universitaire (1 h 30–2 h) : ajouter l’étude documentaire, les calculs et le séminaire. Recherche (3–5 h) : lire la publication originale, examiner ses limites, confronter les documents et rédiger un compte rendu.\n\nO1 : décrire quatre propriétés physiques ou chimiques de l’eau de mer. O2 : estimer la pression et expliquer l’effet de la lumière. O3 : classer des organismes en plancton, necton et benthos. O4 : représenter les transferts alimentaires. O5 : comparer photosynthèse et chimiosynthèse. O6 : distinguer une observation, une hypothèse et une conclusion étayée."
        ],
        [
          "2. Un milieu physique particulier",
          "La biologie marine étudie les organismes vivant dans les mers et leurs relations avec le milieu. Un écosystème associe une communauté biologique et les conditions physiques et chimiques dans lesquelles elle vit. L’océan recouvre environ sept dixièmes de la surface terrestre. La quantité d’eau ne suffit toutefois pas à décrire la diversité des habitats : la lumière, la température, la salinité, le relief, les courants et la disponibilité des ressources organisent les communautés. [1]\n\nL’eau de mer est une solution contenant de nombreux ions. Sa salinité moyenne est de l’ordre de 35 g de sels dissous par kilogramme d’eau de mer, avec des variations locales liées notamment aux précipitations, à l’évaporation et aux apports d’eau douce. Dans une lagune alimentée par une rivière, les organismes peuvent rencontrer des changements rapides de salinité. Une adaptation à l’eau de mer ne garantit donc pas la survie à toutes les salinités. [4]\n\nLa température influence la vitesse de nombreux processus biologiques. Une eau chaude peut contenir moins de dioxygène à saturation qu’une eau froide, toutes choses égales par ailleurs. Pourtant, l’oxygène mesuré dépend aussi de la photosynthèse, de la respiration et du renouvellement de l’eau. Les nutriments, comme les composés assimilables de l’azote et du phosphore, peuvent limiter la croissance des producteurs même si la lumière est abondante."
        ],
        [
          "3. Lumière et pression",
          "La lumière diminue en profondeur, et ses différentes longueurs d’onde ne sont pas absorbées de la même façon. Dans une eau claire, le bleu pénètre généralement plus loin que le rouge. On distingue conventionnellement une zone superficielle éclairée (environ 0–200 m), une zone crépusculaire (environ 200–1 000 m) et une zone obscure au-delà. La profondeur réellement favorable à la photosynthèse dépend de la transparence de l’eau et des organismes ; les frontières ne sont pas des limites universelles. [2]\n\nLa pression absolue augmente approximativement d’un bar tous les dix mètres, en plus du bar atmosphérique à la surface. Pour une profondeur z en mètres, on utilise P ≈ 1 + z/10, en bars. À 100 m, P ≈ 11 bars ; à 1 000 m, 101 bars. Cette relation est une approximation : la masse volumique de l’eau et la gravité varient. Elle explique pourquoi les structures remplies de gaz et les protéines des organismes doivent être adaptées aux contraintes de profondeur. [3]\n\nLa pression ne signifie pas que tous les tissus sont écrasés : un organisme riche en eau, sans cavité gazeuse importante, ne réagit pas de la même façon qu’un récipient rempli d’air. Les adaptations moléculaires et physiologiques des espèces profondes seront approfondies plus tard."
        ],
        [
          "4. Plancton, necton et benthos",
          "Le plancton désigne des organismes dont le déplacement horizontal dépend surtout des mouvements de l’eau. Une diatomée microscopique ou certaines méduses peuvent être planctoniques. Le phytoplancton réalise la photosynthèse ; le zooplancton réunit notamment des animaux et des protistes consommateurs. La taille n’est pas le critère déterminant. Une larve peut appartenir au plancton puis devenir benthique au stade adulte.\n\nLe necton rassemble des animaux capables de nager activement contre les courants à leur échelle, par exemple un thon ou un dauphin. Le benthos comprend les organismes vivant sur ou dans les fonds : posidonies, éponges, vers fouisseurs, étoiles de mer. Ces catégories écologiques ne sont pas des familles évolutives. Un crabe adulte vivant au fond et sa larve planctonique appartiennent à la même espèce, à des phases différentes de sa vie. [1]"
        ],
        [
          "5. La production de matière organique et les réseaux alimentaires",
          "La photosynthèse permet à de nombreux organismes d’utiliser l’énergie lumineuse pour fabriquer de la matière organique à partir du carbone inorganique. Dans la photosynthèse oxygénique, de l’oxygène est libéré à partir de l’eau. Les producteurs primaires comprennent des microalgues, des cyanobactéries, des macroalgues et des plantes marines. Ils ont eux aussi besoin de nutriments et respirent.\n\nUne chaîne alimentaire simplifiée peut relier phytoplancton → copépode → sardine → thon. La flèche va de la ressource au consommateur. Un organisme peut avoir plusieurs proies et plusieurs prédateurs : on parle de réseau trophique. Les bactéries et autres décomposeurs utilisent notamment les déchets et les restes organiques, participant au recyclage de la matière. Une partie des particules descend en profondeur et nourrit les écosystèmes profonds. [1,5]\n\nL’énergie utilisable n’est pas recyclée de la même manière que les éléments chimiques. À chaque transfert, une partie de l’énergie est dissipée. Cette distinction sera développée au cours 8."
        ],
        [
          "6. Des habitats très différents",
          "En Méditerranée, la posidonie est une plante à fleurs qui forme des herbiers dans les fonds éclairés. Ses feuilles et rhizomes créent des refuges et des supports pour de nombreux organismes. Ne la confonds pas avec une algue. [6]\n\nLes récifs coralliens sont construits notamment par des animaux cnidaires dont certaines espèces hébergent des symbiotes photosynthétiques. Les forêts de kelp sont formées de grandes algues brunes, surtout dans des eaux tempérées et froides favorables. Les mangroves, formations végétales tropicales ou subtropicales soumises aux marées, relient les milieux terrestres et marins. Les plaines abyssales, elles, reçoivent généralement une partie de leur matière organique depuis les eaux de surface. Ces exemples montrent que la diversité des paysages marins tient autant aux organismes bâtisseurs d’habitats qu’aux conditions physiques. [1]"
        ],
        [
          "7. Vivre sans lumière : les sources hydrothermales",
          "Au voisinage des sources hydrothermales, l’eau qui circule dans les roches échange de la chaleur et des composés chimiques avec le sous-sol. Lorsqu’elle rejoint l’eau de mer, des gradients de température et de composition apparaissent. Certaines bactéries et archées utilisent l’énergie de réactions chimiques pour produire de la matière organique à partir de carbone inorganique : c’est la chimiosynthèse. [7]\n\nLe ver tubicole Riftia pachyptila héberge des bactéries symbiotiques capables d’exploiter notamment des composés soufrés. L’animal reçoit de la matière organique de ces microorganismes et leur fournit des ressources. La production primaire locale ne dépend pas directement de la lumière. Cependant, certains réactifs, dont l’oxygène utilisé dans de telles associations, peuvent être liés aux processus de surface. Il serait donc imprudent d’affirmer que toutes les communautés profondes sont entièrement indépendantes du Soleil.\n\nCette découverte nourrit les hypothèses astrobiologiques sur l’habitabilité de mondes possédant de l’eau et des sources d’énergie chimique. Elle ne constitue pas une preuve de vie extraterrestre."
        ],
        [
          "8. Cabinet de recherche : Tara Oceans",
          "Dans Science (2015), Colomban de Vargas et ses collègues ont étudié la diversité du plancton eucaryote à partir de 334 communautés échantillonnées dans les eaux éclairées tropicales et tempérées. Les échantillons étaient séparés en classes de taille ; l’équipe a comparé des séquences d’ADN ribosomique 18S pour regrouper des signatures génétiques en unités taxonomiques opérationnelles (OTU). [8]\n\nLa diversité extrapolée atteignait environ 150 000 OTU, dont près d’un tiers ne pouvait être rattaché aux groupes eucaryotes connus. Un OTU est une unité définie par une méthode de regroupement de séquences, et non une espèce automatiquement identifiée. L’étude révèle une diversité peu documentée ; elle ne recense pas tous les organismes marins, notamment ceux des régions profondes ou polaires. Elle ne permet pas non plus de déduire directement l’abondance des espèces à partir du seul nombre de séquences.\n\nQuestion de recherche : pourquoi une méthode fondée sur l’ADN peut-elle révéler des organismes difficiles à distinguer au microscope ? Réponse : les signatures génétiques peuvent différer même lorsque les formes sont proches ; toutefois, les résultats dépendent du marqueur, de l’échantillonnage et des références taxonomiques."
        ],
        [
          "9. Document authentique : le golfe de Gascogne",
          "Le 16 mai 2004, l’instrument MODIS du satellite Aqua a enregistré une image du golfe de Gascogne montrant des structures colorées bleues et turquoise. Le document NASA Earth Observatory, Bay of Biscay in Bloom, a été publié le 18 mai 2004. [9]\n\nObserve le document via le lien de la bibliographie. Décris d’abord les motifs visibles et leur localisation sans leur attribuer une cause. Propose ensuite une interprétation biologique. La couleur de l’eau peut être compatible avec une efflorescence de phytoplancton ; elle dépend aussi des propriétés optiques de l’eau et des particules. Une image de couleur ne permet pas à elle seule d’identifier une espèce. Pour confirmer l’interprétation, on peut comparer des données spectrales et des prélèvements en mer. L’image n’est pas copiée dans le cours : la notice originale conserve son crédit, son échelle et son contexte."
        ],
        [
          "10. Synthèse",
          "Les habitats marins sont organisés par les propriétés de l’eau et les ressources disponibles. Les organismes se distinguent par leurs modes de vie et non par leur taille seule. La majorité des réseaux alimentaires dépendent directement ou indirectement de la photosynthèse, tandis que certaines communautés disposent d’une production primaire locale fondée sur des réactions chimiques. La connaissance scientifique progresse par des observations, des expériences et des modèles dont les limites doivent être explicitées."
        ],
        [
          "11. Glossaire",
          "Écosystème : communauté et milieu en interaction. ; Salinité : teneur en sels dissous. ; Zone éclairée : région où la lumière est disponible, à distinguer de la profondeur réellement productive. ; Plancton : organismes surtout transportés horizontalement par les courants. ; Necton : animaux nageant activement. ; Benthos : organismes liés au fond. ; Producteur primaire : organisme fabriquant de la matière organique à partir de carbone inorganique. ; Chimiosynthèse : production fondée sur l’énergie de réactions chimiques. ; Symbiose : association étroite entre organismes. ; OTU : unité taxonomique opérationnelle. ; Efflorescence : augmentation importante de l’abondance planctonique."
        ],
        [
          "12. Contrôle éditorial",
          "Texte original français rédigé à partir du plan retrouvé du premier cours de la conversation ; il s’agit d’une édition développée de reprise, non d’une transcription mot à mot. Sources principales et documents institutionnels consultés le 17/12/2026. Illustrations conceptuelles et données simulées distinguées des documents authentiques. Relecture indépendante et droits de reproduction des documents non validés. Les ressources externes requièrent une connexion ; le texte et les exercices restent autonomes."
        ]
      ],
      "diagram": [
        "Coupe verticale conceptuelle, repères indicatifs non à l’échelle",
        [
          "Profondeur",
          "Lumière",
          "Pression absolue approx."
        ],
        [
          [
            "0 m",
            "Éclairée",
            "1 bar"
          ],
          [
            "200 m",
            "Transition variable",
            "21 bars"
          ],
          [
            "1 000 m",
            "Très faible ou absente",
            "101 bars"
          ],
          [
            "4 000 m",
            "Absente (hors sources biologiques)",
            "401 bars"
          ]
        ]
      ],
      "dossier": "Lecture introductive : OpenStax, Aquatic Biomes [1]. Étude scientifique : de Vargas et al. [8]. Observer le document satellite NASA du 16 mai 2004 [9]. Relever pour chaque source ce qu’elle mesure réellement, une limite et une question de suivi. Aucun achat requis.",
      "activity": "Les indices de lumière L et de nutriments N vont de 0 à 100. La production vaut min(L, N). Pour A (L = 80, N = 20), B (L = 30, N = 70) et C (L = 80, N = 70), indique la production et le facteur limitant. Double ensuite L sans dépasser 100, garde N fixe et recalcule la production dans chaque cas.\nCalcule séparément la pression absolue P à 10, 100 et 1 000 m. Donne une limite de chacun des deux modèles.",
      "correction": "A. On retient 20, la valeur des nutriments. La lumière passe de 80 à 100 après plafonnement, mais min(100, 20) vaut toujours 20.\n\nB. La lumière limite la production à 30. Elle passe à 60 et reste sous 70. La production double donc, de 30 à 60.\n\nC. Les nutriments limitent la production à 70. Même avec 100 de lumière, elle reste à 70.\n\nPression absolue. On ajoute le bar atmosphérique à la contribution de l’eau. À 10 m, 1 + 10/10 = 2 bars. À 100 m, 1 + 100/10 = 11 bars. À 1 000 m, 1 + 1 000/10 = 101 bars environ.\n\nLe minimum ignore notamment l’effet de la température et les interactions entre ressources. La pression est approximative car la masse volumique de l’eau peut varier.",
      "quiz": [
        "O1–O2 · § 2–3. Quelle est la pression absolue approximative à 100 m ?",
        [
          "1 bar",
          "11 bars",
          "100 bars",
          "0 bar"
        ],
        1,
        "On ajoute environ 10 bars hydrostatiques au bar atmosphérique."
      ],
      "seminar": "Le Soleil est-il indispensable à la vie marine ? Rédiger 250 à 400 mots. Comparer les réseaux alimentaires des eaux éclairées et ceux des sources hydrothermales, préciser la place des microorganismes et distinguer indépendance directe et indirecte à la lumière. Barème /20 : exactitude 6, photosynthèse 4, chimiosynthèse 4, argumentation et exemples 4, distinction fait/hypothèse 2.",
      "seminarCorrection": "Les producteurs photosynthétiques convertissent l’énergie solaire en matière organique ; cette production soutient la majorité des réseaux océaniques, jusque dans les profondeurs via les particules. Cependant, les microorganismes chimiosynthétiques des sources hydrothermales exploitent des réactions chimiques. Riftia illustre la symbiose entre un animal et des bactéries productrices. L’absence de lumière locale ne démontre pas une indépendance totale vis-à-vis du Soleil, car certains réactifs utilisés peuvent provenir des processus de surface. L’existence de ces communautés est établie ; l’existence d’écosystèmes analogues ailleurs dans le système solaire reste une hypothèse.",
      "review": "J+1 : définir plancton, necton, benthos. J+3 : retrouver les pressions à 10 et 100 m. J+7 : reconstruire un réseau alimentaire sans le cours. J+14 : comparer photosynthèse et chimiosynthèse. J+30 : reprendre le séminaire et comparer les notes.",
      "flashcards": [
        [
          "Que désigne le plancton ?",
          "Des organismes principalement transportés horizontalement par les courants."
        ],
        [
          "Necton ?",
          "Animaux nageant activement contre les courants à leur échelle."
        ],
        [
          "Benthos ?",
          "Organismes vivant sur ou dans le fond."
        ],
        [
          "Pression absolue à 100 m ?",
          "Environ 11 bars."
        ],
        [
          "Salinité moyenne ?",
          "Environ 35 g de sels dissous par kg d’eau de mer."
        ],
        [
          "Chimiosynthèse ?",
          "Production de matière organique grâce à l’énergie de réactions chimiques."
        ],
        [
          "OTU = espèce ?",
          "Non ; unité de regroupement définie par la méthode utilisée."
        ]
      ],
      "sources": [
        [
          "OpenStax",
          "Biology 2e, 44.4 Aquatic Biomes",
          "2018",
          "https://openstax.org/books/biology-2e/pages/44-4-aquatic-biomes",
          "Manuel libre ; habitats et facteurs abiotiques.",
          "anglais",
          "17/12/2026"
        ],
        [
          "NOAA",
          "How far does light travel in the ocean?",
          "s. d.",
          "https://oceanservice.noaa.gov/facts/light_travel.html",
          "Page publique ; zones lumineuses indicatives.",
          "anglais",
          "17/12/2026"
        ],
        [
          "NOAA",
          "How does pressure change with ocean depth?",
          "s. d.",
          "https://oceanservice.noaa.gov/facts/pressure.html",
          "Page publique ; pression en fonction de la profondeur.",
          "anglais",
          "17/12/2026"
        ],
        [
          "NOAA",
          "Please Pass the Salt",
          "s. d.",
          "https://oceanservice.noaa.gov/education/dyw-pass-salt.html",
          "Page publique ; salinité moyenne.",
          "anglais",
          "17/12/2026"
        ],
        [
          "NASA Earth Observatory",
          "What are Phytoplankton?",
          "2010",
          "https://science.nasa.gov/earth/earth-observatory/what-are-phytoplankton/",
          "Page publique ; production et facteurs limitants.",
          "anglais",
          "17/12/2026"
        ],
        [
          "Office français de la biodiversité",
          "Posidonie (Posidonia oceanica)",
          "s. d.",
          "https://ofb.gouv.fr/especes/posidonie-posidonia-oceanica",
          "Fiche institutionnelle publique ; habitat et fonctions.",
          "français",
          "17/12/2026"
        ],
        [
          "NOAA Ocean Exploration",
          "What is the difference between photosynthesis and chemosynthesis?",
          "s. d.",
          "https://origin.oceanexplorer.noaa.gov/ocean-fact/photochemo/",
          "Page publique ; production chimiosynthétique.",
          "anglais",
          "17/12/2026"
        ],
        [
          "de Vargas et al.",
          "Eukaryotic plankton diversity in the sunlit ocean. Science 348, 1261605 ; DOI 10.1126/science.1261605",
          "2015",
          "https://pubmed.ncbi.nlm.nih.gov/25999516/",
          "Résumé public ; échantillonnage, résultats, limites.",
          "anglais",
          "17/12/2026"
        ],
        [
          "NASA Earth Observatory",
          "Bay of Biscay in Bloom, Aqua/MODIS, image du 16 mai",
          "2004",
          "https://science.nasa.gov/earth/earth-observatory/bay-of-biscay-in-bloom-4491/",
          "Document authentique public ; lien seul, droits de reproduction non évalués.",
          "anglais",
          "17/12/2026"
        ]
      ],
      "revisionQuestions": [
        {
          "kind": "recall",
          "prompt": "À 300 m, calcule la pression absolue et explique pourquoi elle ne suffit pas à prédire la production primaire.",
          "answer": "Environ 31 bars. La production dépend notamment de la lumière ou de ressources chimiques, de la température et des nutriments ; la pression seule ne la détermine pas.",
          "notionIds": [
            "Pression",
            "Production primaire"
          ],
          "difficulty": "application",
          "remediation": "Relire les sections 2, 3 et 7."
        }
      ],
      "plan": [
        [
          0,
          "Découvrir le milieu marin"
        ],
        [
          3,
          "Organismes et fonctionnement des écosystèmes"
        ],
        [
          7,
          "Études scientifiques et bilan"
        ]
      ],
      "quizItems": [
        [
          "O1–O2 · § 2–3. Quelle est la pression absolue approximative à 100 m ?",
          [
            "1 bar",
            "11 bars",
            "100 bars",
            "0 bar"
          ],
          1,
          "On ajoute environ 10 bars hydrostatiques au bar atmosphérique."
        ],
        [
          "O3 · § 4. Une larve d’oursin dérive avec les courants : à quelle catégorie appartient-elle à ce stade ?",
          [
            "Benthos",
            "Necton",
            "Plancton"
          ],
          2,
          "Le mode de déplacement à ce stade est le critère."
        ],
        [
          "O4 · § 5. Dans phytoplancton → copépode, que signifie la flèche ?",
          [
            "Transfert alimentaire vers le copépode",
            "Transformation du copépode en algue",
            "Parenté génétique"
          ],
          0,
          "La flèche va de la ressource au consommateur."
        ],
        [
          "O5 · § 7. Quelle source d’énergie permet la production primaire chimiosynthétique ?",
          [
            "Uniquement la lumière",
            "La pression seule",
            "Des réactions chimiques"
          ],
          2,
          "Certains microorganismes tirent de l’énergie de réactions chimiques."
        ],
        [
          "O6 · § 8–9. Une image satellite colorée suffit-elle à identifier une espèce de phytoplancton ?",
          [
            "Oui, toujours",
            "Non, des analyses complémentaires sont nécessaires",
            "Oui, si l’eau est bleue"
          ],
          1,
          "La couleur renseigne sur les propriétés optiques ; elle n’établit pas à elle seule l’identité d’une espèce."
        ]
      ],
      "quizSections": [
        [
          1,
          2
        ],
        [
          3
        ],
        [
          4
        ],
        [
          6
        ],
        [
          7,
          8
        ]
      ],
      "glossary": [
        [
          "Écosystème",
          "communauté et milieu en interaction."
        ],
        [
          "Salinité",
          "teneur en sels dissous."
        ],
        [
          "Zone éclairée",
          "région où la lumière est disponible, à distinguer de la profondeur réellement productive."
        ],
        [
          "Plancton",
          "organismes surtout transportés horizontalement par les courants."
        ],
        [
          "Necton",
          "animaux nageant activement."
        ],
        [
          "Benthos",
          "organismes liés au fond."
        ],
        [
          "Producteur primaire",
          "organisme fabriquant de la matière organique à partir de carbone inorganique."
        ],
        [
          "Chimiosynthèse",
          "production fondée sur l’énergie de réactions chimiques."
        ],
        [
          "Symbiose",
          "association étroite entre organismes."
        ],
        [
          "OTU",
          "unité taxonomique opérationnelle."
        ],
        [
          "Efflorescence",
          "augmentation importante de l’abondance planctonique."
        ]
      ],
      "assessmentGuide": {
        "quiz": 2,
        "exercise": [
          2,
          4
        ],
        "seminar": [
          4,
          6,
          7
        ],
        "rubric": [
          "Exactitude scientifique : 6 points",
          "Photosynthèse : 4 points",
          "Chimiosynthèse : 4 points",
          "Argumentation et exemples : 4 points",
          "Distinction faits et hypothèses : 2 points"
        ],
        "answer": "Les producteurs photosynthétiques convertissent l’énergie solaire en matière organique ; cette production soutient la majorité des réseaux océaniques, jusque dans les profondeurs via les particules. Cependant, les microorganismes chimiosynthétiques des sources hydrothermales exploitent des réactions chimiques. Riftia illustre la symbiose entre un animal et des bactéries productrices. L’absence de lumière locale ne démontre pas une indépendance totale vis-à-vis du Soleil, car certains réactifs utilisés peuvent provenir des processus de surface. L’existence de ces communautés est établie ; l’existence d’écosystèmes analogues ailleurs dans le système solaire reste une hypothèse."
      },
      "correctionAfterAttempt": true,
      "research": "À partir des références [8] et [9], compare une étude génétique et une observation satellitaire. Pour chacune, indique ce qui est mesuré, l’échelle de l’observation, une limite et une méthode complémentaire. Écris une hypothèse testable et un protocole permettant de la confronter à des données. Distingue clairement la production de nouvelles données et la lecture d’une publication. Ne prétends pas avoir effectué les prélèvements."
    },
    {
      "id": "cellule-marine",
      "title": "La cellule marine : de la bactérie à la baleine",
      "goal": "Distinguer procaryotes et eucaryotes, expliquer les organites et les échanges membranaires, calculer un rapport surface/volume et interpréter des mesures de picoplancton.",
      "prerequisite": "Cours 1 : salinité, production primaire et contraintes du milieu. Calculer le volume d’un cube.",
      "campusSpaces": [
        "Laboratoire",
        "Atelier",
        "Cabinet de recherche"
      ],
      "sections": [
        [
          "Introduction et objectifs",
          "Une baleine et une cyanobactérie semblent n’avoir presque rien en commun. Pourtant, toutes deux dépendent d’unités vivantes délimitées par une membrane. La cellule transforme des ressources, utilise de l’énergie et transmet des informations. Comment cette organisation commune rend-elle possibles des modes de vie aussi différents ?\n\nO1 identifier les constituants communs ; O2 distinguer procaryotes et eucaryotes ; O3 relier organites et fonctions ; O4 expliquer diffusion, osmose et régulation ; O5 calculer le rapport surface/volume ; O6 interpréter des données de microorganismes marins. Essentiel : sections 2–7 et synthèse ; universitaire : documents, laboratoire et séminaire ; recherche : analyser les méthodes de cytométrie et les limites des modèles."
        ],
        [
          "Une unité fondamentale du vivant",
          "La théorie cellulaire établit que les organismes sont formés d’une ou plusieurs cellules et que les cellules proviennent de cellules préexistantes. Une cellule typique possède une membrane, un cytoplasme, de l’ADN et des ribosomes. L’ADN porte une information héréditaire ; les ribosomes fabriquent les protéines à partir d’informations transcrites. Certaines cellules spécialisées perdent des constituants au cours de leur maturation, comme les globules rouges matures des mammifères. [1,2]\n\nLes virus ne sont pas des cellules : ils utilisent les mécanismes de leurs hôtes pour se multiplier. Ils sont néanmoins des acteurs importants des réseaux microbiens. La question de leur statut de vivant dépend des critères employés ; la distinction entre virus et cellule est, elle, structurale."
        ],
        [
          "Procaryotes : bactéries et archées",
          "Une bactérie ne possède pas de noyau entouré d’une membrane. Son ADN est principalement organisé dans une région appelée nucléoïde. Une membrane plasmique, des ribosomes et souvent une paroi assurent différentes fonctions. Les archées sont une autre grande lignée procaryote, avec des particularités moléculaires distinctes des bactéries. Toutes ne vivent pas dans des milieux extrêmes. [1]\n\nProchlorococcus est une cyanobactérie photosynthétique très petite, abondante dans certaines eaux éclairées oligotrophes. Sa taille et ses pigments permettent d’exploiter des conditions particulières. Elle n’a pas de chloroplaste : la photosynthèse se déroule dans ses propres systèmes membranaires. Synechococcus est un autre genre de cyanobactéries marines ; les tailles et niches varient selon les populations."
        ],
        [
          "Eucaryotes : compartimenter les fonctions",
          "Chez une cellule eucaryote typique, le noyau entoure l’essentiel du génome. Les mitochondries participent notamment à la respiration et à la synthèse d’ATP ; le réticulum endoplasmique et l’appareil de Golgi contribuent à fabriquer, modifier et acheminer des molécules. Les chloroplastes des organismes photosynthétiques eucaryotes convertissent l’énergie lumineuse en énergie chimique. Les vacuoles et vésicules assurent des fonctions de stockage ou de transport. Les structures du cytosquelette interviennent dans la forme et les mouvements. [2]\n\nUne diatomée est une cellule eucaryote photosynthétique ; un copépode est un animal multicellulaire composé de cellules eucaryotes. Une baleine ne possède pas des cellules proportionnellement aussi grandes que son corps : elle en possède un nombre considérable, organisées en tissus."
        ],
        [
          "Énergie, ATP et endosymbiose",
          "L’ATP permet de coupler des réactions productrices d’énergie à des activités cellulaires qui en nécessitent. La respiration aérobie utilise notamment le dioxygène pour extraire de l’énergie de molécules organiques. La photosynthèse fournit de la matière organique à partir de carbone inorganique ; ces deux mécanismes ne s’excluent pas chez les organismes photosynthétiques.\n\nLes mitochondries et les plastes dérivent d’anciennes associations entre organismes. Leurs génomes, membranes et parentés moléculaires appuient la théorie endosymbiotique. Un ancêtre bactérien est à l’origine des mitochondries ; des cyanobactéries ancestrales sont à l’origine des plastes primaires. Des endosymbioses secondaires ont ensuite contribué à la diversité de certaines algues. Les détails de l’origine de la cellule eucaryote restent étudiés. [3]"
        ],
        [
          "La membrane : une frontière sélective",
          "Une bicouche lipidique contenant des protéines sépare l’intérieur de la cellule du milieu. Certaines molécules traversent selon leur gradient ; d’autres nécessitent des canaux, transporteurs ou pompes. La diffusion résulte de l’agitation moléculaire et produit un flux net suivant le gradient approprié. Le transport actif peut maintenir une répartition éloignée de l’équilibre en utilisant une source d’énergie. [4]\n\nL’osmose est le déplacement net de l’eau à travers une membrane sélective sous l’effet d’une différence de potentiel chimique. Dans un modèle simple, si un soluté ne traverse pas, l’eau tend à rejoindre le côté où ce soluté est le plus concentré. Une cellule animale exposée à un milieu hypotonique peut gonfler ; en milieu hypertonique elle peut perdre de l’eau. Les parois des cellules végétales limitent leur expansion."
        ],
        [
          "Vivre dans l’eau salée",
          "La membrane ne suffit pas à garantir l’équilibre des organismes. Chez beaucoup de poissons osseux marins, les fluides corporels sont moins concentrés en solutés que l’eau de mer ; ils tendent à perdre de l’eau et à gagner des ions. Ils compensent notamment en buvant, en absorbant l’eau et en excrétant des sels via les branchies. [5]\n\nCe modèle ne décrit pas tous les animaux marins : de nombreux invertébrés et poissons cartilagineux utilisent d’autres stratégies. Il faut distinguer la concentration totale en particules osmotiques de la salinité seule, et les effets immédiats sur une cellule isolée de la régulation d’un organisme entier."
        ],
        [
          "Pourquoi les cellules restent-elles petites ?",
          "Pour un cube de côté a, sa surface vaut 6a² et son volume a³. Le rapport S/V vaut 6/a. Si a double, le volume est multiplié par huit, la surface par quatre et le rapport surface/volume divisé par deux. Dans une cellule, les échanges avec l’extérieur dépendent entre autres de la surface membranaire alors que les besoins dépendent en partie du volume. Ce modèle aide à expliquer l’intérêt de petites dimensions, mais n’impose aucune taille universelle.\n\nDes cellules augmentent leur surface par des replis, adoptent une forme allongée ou utilisent des transports internes. Les organismes pluricellulaires répartissent les fonctions entre cellules, tissus et organes. Un neurone de poulpe transmet des signaux, une cellule musculaire produit des forces, et les organes chromatophores contribuent à modifier la coloration du corps."
        ],
        [
          "Cabinet de recherche : mesurer le picoplancton",
          "Smyth, Tarran et Sathyendranath (2019) ont étudié des microorganismes de l’Atlantique à l’aide de la cytométrie en flux. Les cellules passent individuellement dans une zone d’analyse optique ; la lumière diffusée et la fluorescence apportent des informations permettant de distinguer des groupes et d’estimer certaines propriétés. [6]\n\nLes auteurs rapportent notamment deux pics de taille de Prochlorococcus, autour de 0,75 ± 0,25 et 1,75 ± 0,25 µm. Pour Synechococcus, les tailles rapportées varient selon les régions, approximativement de 1,5 à 2,25–2,50 µm. Il ne faut pas transformer ces résultats en tailles fixes de chaque genre. La forme, l’indice de réfraction, l’étalonnage et les limites de détection influencent les estimations. Les incertitudes publiées doivent être conservées.\n\nQuestion : que gagne-t-on par rapport à une simple photographie ? On mesure de nombreuses cellules et des signaux comparables. Mais le signal optique n’est pas à lui seul une identification génétique, et les échantillons ne représentent pas toutes les eaux du globe."
        ],
        [
          "Atelier : observer l’osmose sans matériel spécialisé",
          "Découper deux bâtonnets comparables de pomme de terre, mesurer leur masse initiale puis placer l’un dans de l’eau et l’autre dans une solution salée, à durée et température identiques. Égoutter et éponger de manière comparable avant la pesée finale. Calculer 100 × (masse finale − masse initiale)/masse initiale. Ne pas consommer les échantillons. Répéter si possible avec plusieurs morceaux et concentrations. Sans matériel, utiliser les valeurs fictives 10,0 g → 10,5 g (eau) et 10,0 g → 9,0 g (solution salée). Les variations sont +5 % et −10 %. La perte ou le gain dépend du potentiel hydrique et de la structure du tissu ; la pomme de terre est un modèle végétal et non une cellule marine."
        ],
        [
          "Synthèse",
          "Une organisation cellulaire commune n’empêche pas une très grande diversité des structures, du métabolisme et des adaptations. La membrane règle des échanges, les organites spécialisés compartimentent les fonctions et la géométrie contraint les transferts. Les microorganismes marins sont de véritables acteurs écologiques, non des versions inachevées des grands animaux. Leur étude exige des méthodes adaptées à leurs dimensions."
        ],
        [
          "Contrôle éditorial",
          "Édition développée de reprise du cours initial, dont le texte mot à mot n’a pas été retrouvé. Étude originale et chapitres universitaires reliés aux propositions soutenues ; données de laboratoire fictives identifiées. Les ressources externes restent liées à leur notice d’origine. Relecture indépendante et droits d’images non validés."
        ]
      ],
      "plan": [
        [
          0,
          "Organisation cellulaire"
        ],
        [
          4,
          "Fonctions et contraintes"
        ],
        [
          8,
          "Enquête et synthèse"
        ]
      ],
      "diagram": [
        "Comparaison conceptuelle (non à l’échelle)",
        [
          "Constituant",
          "Procaryote typique",
          "Eucaryote typique"
        ],
        [
          [
            "ADN",
            "Nucléoïde",
            "Noyau"
          ],
          [
            "Ribosomes",
            "Présents",
            "Présents"
          ],
          [
            "Mitochondries",
            "Absentes",
            "Généralement présentes"
          ],
          [
            "Plastes",
            "Absents",
            "Chez les lignées photosynthétiques concernées"
          ]
        ]
      ],
      "dossier": "Lire [1] et [2] et comparer les schémas scientifiques des cellules. Puis relever dans [6] le principe de la cytométrie, les unités et les limites. Images consultables dans leurs notices ; aucune reproduction locale.",
      "activity": "Pour des cubes de côté 1, 2 et 4 µm, calcule la surface, le volume et leur rapport avec les unités.\nÀ pression égale, une cellule contient un soluté qui ne franchit pas la membrane. Sa concentration intérieure vaut 300 unités. Prévois le flux net initial d’eau pour des concentrations extérieures de 100, 300 puis 500 unités.\nDeux bâtonnets végétaux passent respectivement de 10,0 à 10,5 g dans l’eau et de 10,0 à 9,0 g en solution salée. Calcule les deux variations en pourcentage et donne une limite du modèle.",
      "correction": "Pour 1 µm, les six faces totalisent 6 µm², le volume vaut 1 µm³ et S/V vaut 6 µm⁻¹. Pour 2 µm, 6 × 4 = 24 µm², 2³ = 8 µm³ et 24/8 = 3 µm⁻¹. Pour 4 µm, 96 µm², 64 µm³ et 96/64 = 1,5 µm⁻¹.\n\nÀ 100, l’intérieur est plus concentré, donc l’eau entre. À 300, les passages se compensent. À 500, l’extérieur est plus concentré, donc l’eau sort.\n\nDans l’eau, 100 × 0,5/10 = +5 %. Dans la solution salée, 100 × (−1)/10 = −10 %. La paroi des cellules végétales et la pression qu’elle permet de développer limitent la transposition à une cellule animale.",
      "quiz": [
        "O1–O2. Quel caractère distingue une cellule eucaryote typique ?",
        [
          "Un noyau délimité",
          "Des ribosomes",
          "Une membrane"
        ],
        0,
        "Les procaryotes ont aussi membrane et ribosomes."
      ],
      "quizItems": [
        [
          "O1–O2. Quel caractère distingue une cellule eucaryote typique ?",
          [
            "Un noyau délimité",
            "Des ribosomes",
            "Une membrane"
          ],
          0,
          "Les procaryotes ont aussi membrane et ribosomes."
        ],
        [
          "O3. Quel organite participe à la respiration aérobie ?",
          [
            "Golgi",
            "Mitochondrie",
            "Vacuole"
          ],
          1,
          "La mitochondrie est un site majeur de synthèse d’ATP."
        ],
        [
          "O4. Dans un milieu hypertonique simple, une cellule animale tend à…",
          [
            "Gagner de l’eau",
            "Produire du sel",
            "Perdre de l’eau"
          ],
          2,
          "Le gradient favorise une sortie nette d’eau."
        ],
        [
          "O5. Si le côté d’un cube double, son rapport S/V…",
          [
            "Est divisé par deux",
            "Double",
            "Ne change pas"
          ],
          0,
          "S/V = 6/a."
        ],
        [
          "O6. Les deux pics de Prochlorococcus constituent-ils deux espèces démontrées ?",
          [
            "Oui nécessairement",
            "Non, ce sont des estimations de taille",
            "Oui, si la fluorescence est forte"
          ],
          1,
          "La taille n’est pas à elle seule une preuve taxonomique."
        ]
      ],
      "quizSections": [
        [
          1,
          2,
          3
        ],
        [
          3,
          4
        ],
        [
          5,
          6
        ],
        [
          7
        ],
        [
          8
        ]
      ],
      "seminar": "Une bactérie est-elle moins évoluée qu’une baleine ? Rédiger 300–450 mots, comparer organisation, métabolisme, adaptation et parenté sans échelle de valeur. Barème /20 : Exactitude cellulaire : 6 points ; Comparaison : 4 points ; Raisonnement évolutif : 4 points ; Exemples marins : 3 points ; Argumentation : 3 points.",
      "seminarCorrection": "Les deux lignées ont une longue histoire évolutive. Une cellule procaryote possède une organisation différente, sans noyau, mais peut assurer toutes les fonctions nécessaires à son autonomie. Prochlorococcus illustre une spécialisation photosynthétique ; la baleine possède des cellules différenciées et des organes assurant des fonctions coordonnées. Complexité et adaptation ne sont pas synonymes. La sélection agit sur des caractères dans un environnement donné, sans finalité ni hiérarchie universelle.",
      "assessmentGuide": {
        "quiz": 1,
        "exercise": [
          5,
          6,
          7,
          9
        ],
        "seminar": [
          2,
          3,
          4,
          8
        ],
        "rubric": [
          "Exactitude cellulaire : 6 points",
          "Comparaison : 4 points",
          "Raisonnement évolutif : 4 points",
          "Exemples marins : 3 points",
          "Argumentation : 3 points"
        ],
        "answer": "Les deux lignées ont une longue histoire évolutive. Une cellule procaryote possède une organisation différente, sans noyau, mais peut assurer toutes les fonctions nécessaires à son autonomie. Prochlorococcus illustre une spécialisation photosynthétique ; la baleine possède des cellules différenciées et des organes assurant des fonctions coordonnées. Complexité et adaptation ne sont pas synonymes. La sélection agit sur des caractères dans un environnement donné, sans finalité ni hiérarchie universelle."
      },
      "correctionAfterAttempt": true,
      "review": "J+1 : dessiner une cellule ; J+3 : organites ; J+7 : osmose et géométrie ; J+14 : relire l’étude ; J+30 : reprendre le séminaire.",
      "flashcards": [
        [
          "Noyau chez une bactérie ?",
          "Non."
        ],
        [
          "Ribosomes ?",
          "Synthèse des protéines."
        ],
        [
          "Mitochondrie ?",
          "Respiration et production d’ATP."
        ],
        [
          "Chloroplaste ?",
          "Photosynthèse eucaryote."
        ],
        [
          "Origine des plastes primaires ?",
          "Endosymbiose cyanobactérienne."
        ],
        [
          "Osmose en milieu hypertonique ?",
          "Sortie nette d’eau dans le modèle."
        ],
        [
          "S/V du cube ?",
          "6/a."
        ],
        [
          "Pourquoi boire chez un poisson marin osseux ?",
          "Compenser des pertes d’eau."
        ],
        [
          "Cytométrie ?",
          "Mesure de signaux individuels en flux."
        ],
        [
          "Complexité = adaptation supérieure ?",
          "Non."
        ]
      ],
      "glossary": [
        [
          "Membrane plasmique",
          "Frontière sélective de la cellule."
        ],
        [
          "Nucléoïde",
          "Région contenant l’ADN chromosomique procaryote."
        ],
        [
          "Ribosome",
          "Structure qui synthétise des protéines."
        ],
        [
          "Organite",
          "Compartiment spécialisé d’une cellule."
        ],
        [
          "ATP",
          "Molécule impliquée dans les transferts d’énergie cellulaire."
        ],
        [
          "Endosymbiose",
          "Association où un organisme réside dans un autre."
        ],
        [
          "Diffusion",
          "Transport net lié à un gradient."
        ],
        [
          "Osmose",
          "Déplacement net d’eau à travers une membrane sélective."
        ],
        [
          "Osmorégulation",
          "Régulation de l’équilibre hydrique et osmotique."
        ],
        [
          "Cytométrie en flux",
          "Analyse de particules ou cellules défilant devant des détecteurs."
        ]
      ],
      "sources": [
        [
          "OpenStax · Rice University",
          "Biology 2e · Prokaryotic Cells",
          "2018",
          "https://openstax.org/books/biology-2e/pages/4-2-prokaryotic-cells",
          "Constituants cellulaires ; manuel libre.",
          "anglais",
          "17/12/2026"
        ],
        [
          "OpenStax · Rice University",
          "Biology 2e · Eukaryotic Cells",
          "2018",
          "https://openstax.org/books/biology-2e/pages/4-3-eukaryotic-cells",
          "Organites ; manuel libre.",
          "anglais",
          "17/12/2026"
        ],
        [
          "OpenStax · Rice University",
          "Biology 2e · Eukaryotic Origins",
          "2018",
          "https://openstax.org/books/biology-2e/pages/23-1-eukaryotic-origins",
          "Endosymbiose ; manuel libre.",
          "anglais",
          "17/12/2026"
        ],
        [
          "OpenStax · Rice University",
          "Biology 2e · Passive Transport",
          "2018",
          "https://openstax.org/books/biology-2e/pages/5-2-passive-transport",
          "Diffusion et osmose ; manuel libre.",
          "anglais",
          "17/12/2026"
        ],
        [
          "OpenStax · Rice University",
          "Biology 2e · Osmoregulation and Osmotic Balance",
          "2018",
          "https://openstax.org/books/biology-2e/pages/41-1-osmoregulation-and-osmotic-balance",
          "Régulation osmotique ; manuel libre.",
          "anglais",
          "17/12/2026"
        ],
        [
          "Smyth, Tarran, Sathyendranath",
          "Marine picoplankton size distribution and optical property contrasts throughout the Atlantic Ocean revealed using flow cytometry · DOI 10.1364/AO.58.008802",
          "2019",
          "https://pubmed.ncbi.nlm.nih.gov/31873658/",
          "Résumé public ; résultats, méthode et incertitudes.",
          "anglais",
          "17/12/2026"
        ],
        [
          "Shyamala Iyer · Arizona State University",
          "Cells – The Building Blocks of Life",
          "2009",
          "https://askabiologist.asu.edu/explore/building-blocks-life",
          "Observer le dessin de la membrane plasmique et repérer ce qui peut la traverser.",
          "anglais",
          "19/12/2026"
        ]
      ],
      "research": "Comparer le modèle cubique aux estimations de taille de [6]. Choisir deux tailles, calculer les rapports S/V et discuter les limites d’assimiler une cellule à un cube. Distinguer mesures publiées et résultats calculés.",
      "revisionQuestions": [
        {
          "kind": "recall",
          "prompt": "Pourquoi doubler le côté d’une cellule cubique réduit-il le rapport S/V ?",
          "answer": "La surface quadruple et le volume est multiplié par huit ; S/V est divisé par deux.",
          "notionIds": [
            "Surface/volume",
            "Échanges"
          ],
          "difficulty": "application",
          "remediation": "Relire les sections correspondantes puis refaire le laboratoire."
        }
      ]
    },
    {
      "id": "origine-evolution",
      "title": "L’origine et l’évolution de la vie marine",
      "goal": "Situer les grandes étapes de l’histoire du vivant, expliquer les mécanismes évolutifs, distinguer hypothèses d’origine et preuves fossiles, interpréter les biomarqueurs de Dickinsonia.",
      "prerequisite": "Cours 1 et 2 : milieu marin, cellules, ADN, photosynthèse et endosymbiose.",
      "campusSpaces": [
        "Laboratoire",
        "Atelier",
        "Cabinet de recherche"
      ],
      "sections": [
        [
          "Introduction et objectifs",
          "Si l’histoire de la Terre occupait une année, la vie animale macroscopique ne serait visible que vers les dernières semaines. Pendant une durée immense, les microorganismes ont transformé leur milieu. O1 situer les événements ; O2 distinguer hypothèses et preuves de l’origine de la vie ; O3 expliquer mutation, sélection, dérive et flux de gènes ; O4 relier photosynthèse et oxygénation ; O5 comparer les fossiles édiacariens et cambriens ; O6 interpréter une étude de biomarqueurs. Essentiel : sections 2 à 8 ; universitaire : chronologie, documents et modèle ; recherche : lecture critique de [5]."
        ],
        [
          "Une histoire de milliards d’années",
          "La Terre s’est formée il y a environ 4,54 milliards d’années (Ga). Des traces largement reconnues de vie remontent à environ 3,5 Ga ; des indices plus anciens sont débattus. La Grande Oxydation débute vers 2,4 Ga ; des preuves eucaryotes apparaissent bien avant les animaux, avec des dates et interprétations discutées. L’Édiacarien commence vers 635 millions d’années (Ma) et le Cambrien vers 538,8 Ma, selon la charte ICS actuelle [1]. Ces repères datent des archives et événements, non des instants certains d’apparition de chaque lignée.\n\nDans une année fictive de 365 jours, la date d’un événement âgé de t Ga correspond à 365 × (4,54−t)/4,54 jours après le 1er janvier. Les repères 3,5 ; 2,4 ; 0,558 et 0,539 Ga se situent approximativement les 25 mars, 22 juin, 17 novembre et 18 novembre. L’échelle aide à percevoir les durées, mais masque les incertitudes géologiques."
        ],
        [
          "L’origine du vivant : des hypothèses à éprouver",
          "L’abiogenèse désigne les processus par lesquels des systèmes chimiques auraient acquis les propriétés permettant l’apparition du vivant. On étudie notamment les sources hydrothermales, les environnements superficiels soumis à des cycles humides-secs, les réactions catalysées par des minéraux et les molécules capables de stocker une information et de catalyser des réactions. L’hypothèse du monde à ARN explore ce dernier aspect. Aucun milieu ni scénario complet n’est démontré comme lieu et mécanisme unique de l’origine terrestre.\n\nLes stromatolites sont des structures laminées souvent associées à des communautés microbiennes ; leur seule forme n’est pas toujours une preuve biologique suffisante. On combine morphologie, contexte sédimentaire et signatures chimiques. LUCA, dernier ancêtre commun universel des lignées actuelles, ne désigne pas nécessairement la première cellule ni un individu unique."
        ],
        [
          "Évoluer sans objectif prédéfini",
          "Les mutations introduisent de nouvelles variantes génétiques ; la recombinaison peut les réassocier. La sélection naturelle modifie leur représentation lorsque les caractères héréditaires influencent la reproduction dans un milieu donné. La dérive génétique désigne des variations dues au hasard, particulièrement importantes dans les petites populations. Le flux de gènes correspond aux échanges de variantes entre populations. [2]\n\nUne mutation ne survient pas parce qu’un animal en a besoin. L’adaptation désigne le résultat de processus évolutifs, non une volonté de l’organisme. Une phylogénie représente des parentés ramifiées : les bactéries actuelles ne sont pas les ancêtres inchangés des baleines. Toutes les lignées actuelles ont continué d’évoluer."
        ],
        [
          "Photosynthèse et Grande Oxydation",
          "Des microorganismes capables de photosynthèse oxygénique ont libéré du dioxygène. Au début, une partie de cet oxygène a réagi avec des substances réduites, notamment dans les océans et les roches. Son accumulation atmosphérique résulte d’un bilan complexe entre sources et puits. Le début de la Grande Oxydation se situe vers 2,4 Ga ; l’évolution ultérieure des concentrations reste débattue. Une synthèse de 2026 rappelle que les frontières chronologiques de cette transition sont conventionnelles et que son amplitude reste difficile à reconstruire. [6]\n\nL’oxygène peut être toxique pour des organismes non adaptés, mais il ouvre aussi des possibilités métaboliques. La respiration aérobie exploite des réactions énergétiquement favorables. L’évolution des animaux complexes ne se réduit pas à une cause unique : oxygénation, innovations biologiques, interactions écologiques et environnement ont probablement joué des rôles combinés. [3]"
        ],
        [
          "Endosymbiose et multicellularité",
          "Les cellules eucaryotes se distinguent par une organisation compartimentée ; l’endosymbiose a contribué à l’origine des mitochondries et plastes. Des organismes pluricellulaires sont apparus indépendamment dans plusieurs lignées. Le passage à la multicellularité implique notamment adhésion, communication et parfois différenciation des cellules. [3]\n\nCette transition permet certaines formes de coopération, mais présente aussi des contraintes : partage des ressources, reproduction, régulation de la croissance. Les microbes unicellulaires conservent une diversité et une importance écologique considérables."
        ],
        [
          "Le monde de l’Édiacarien",
          "Entre environ 635 et 538,8 Ma, l’Édiacarien comprend des organismes macroscopiques dont plusieurs plans corporels sont difficiles à rapprocher des groupes actuels. Dickinsonia présente une organisation aplatie et répétitive ; Kimberella est discuté en relation avec les bilatériens ; des rangeomorphes possèdent des formes ramifiées. Il faut distinguer l’aspect du fossile des reconstitutions proposées et ne pas assimiler toute forme ancienne à un animal moderne. [1,5]\n\nLes fossiles mous sont rarement préservés ; l’archive dépend des conditions d’enfouissement et de minéralisation. L’absence de fossile ne démontre pas automatiquement l’absence d’un organisme."
        ],
        [
          "Le Cambrien : diversification et archives",
          "Au Cambrien, de nombreux plans anatomiques animaux sont documentés dans des archives fossiles remarquables. Les trilobites illustrent des arthropodes à exosquelette ; Anomalocaris, Hallucigenia, Opabinia et Pikaia témoignent de formes et de parentés variées, parfois éloignées de nos catégories intuitives. Le terme explosion cambrienne décrit une diversification et une visibilité accrue dans les archives sur des millions d’années, pas une apparition instantanée de la vie. [1,4]\n\nDans le schiste de Burgess, des structures molles sont conservées de manière exceptionnelle. Examiner la notice et distinguer l’empreinte originale, le dessin interprétatif et la reconstruction. Une forme étrange ne suffit pas à établir une parenté : les caractères doivent être comparés dans un cadre phylogénétique."
        ],
        [
          "Cabinet de recherche : Dickinsonia et les stéroïdes fossiles",
          "Bobrovskiy et ses collègues ont analysé en 2018 des biomarqueurs lipidiques extraits de fossiles édiacariens conservant de la matière organique. Leur travail compare des signatures chimiques associées aux fossiles et au contexte environnant. L’abondance de dérivés du cholestérol dans Dickinsonia étaye son affinité animale. [5]\n\nLe résultat est important parce qu’une morphologie seule pouvait conduire à des classifications différentes. Mais les biomarqueurs doivent être interprétés en tenant compte de la conservation, des contaminations possibles et de la comparaison avec le milieu. La publication ne date pas la première apparition de tous les animaux et ne démontre pas que Dickinsonia est l’ancêtre direct d’un groupe actuel.\n\nTravail : expliquer pourquoi combiner une preuve chimique et une preuve morphologique est plus informatif que l’une seule. Correction : elles apportent des indices complémentaires, soumis à des biais différents ; leur concordance renforce une interprétation sans supprimer toute incertitude."
        ],
        [
          "Atelier : la fossilisation sélective",
          "Presser délicatement une coquille vide et une feuille dans de l’argile ou une pâte réutilisable, puis les retirer. Décrire les détails visibles et les structures perdues. Comparer les empreintes avec les objets avant de les interpréter. Le modèle illustre la perte d’information et le rôle de la surface, mais ne reproduit ni l’enfouissement géologique ni les transformations minérales. Sans matériel, comparer une photographie d’empreinte et une reconstitution via [4]."
        ],
        [
          "Synthèse",
          "Le vivant évolue par divergence, variation et héritage, pas par progression vers une forme parfaite. Les microorganismes ont profondément modifié la chimie de la planète. Les archives édiacariennes et cambriennes éclairent la diversification animale, avec des limites de conservation et de datation. Les méthodes moléculaires, chimiques, géologiques et anatomiques se complètent."
        ],
        [
          "Contrôle éditorial",
          "Édition de reprise développée à partir du plan initial. Chronologie ICS utilisée avec sa précision actuelle ; hypothèses d’abiogenèse et mécanismes de diversification distingués des observations. Modèles fictifs et documents authentiques explicitement séparés. Pas de relecture indépendante."
        ]
      ],
      "plan": [
        [
          0,
          "Temps profond et origine"
        ],
        [
          3,
          "Mécanismes et transformations"
        ],
        [
          6,
          "Fossiles et enquête"
        ]
      ],
      "diagram": [
        "Chronologie indicative, non à l’échelle",
        [
          "Repère",
          "Âge approximatif"
        ],
        [
          [
            "Terre",
            "4,54 Ga"
          ],
          [
            "Traces de vie",
            "3,5 Ga"
          ],
          [
            "Grande Oxydation",
            "2,4 Ga"
          ],
          [
            "Édiacarien",
            "635 Ma"
          ],
          [
            "Dickinsonia",
            "558 Ma"
          ],
          [
            "Base du Cambrien",
            "538,8 ± 0,6 Ma"
          ]
        ]
      ],
      "dossier": "Lire la charte chronostratigraphique ICS [1], puis la galerie du schiste de Burgess [4] et le résumé de l’article Dickinsonia [5]. Identifier séparément âge géologique, spécimen observé et interprétation scientifique. Liens vers originaux, droits de reproduction non établis.",
      "activity": "Au départ, 50 individus résistants R et 50 sensibles S. Chaque R laisse deux R et chaque S laisse un S à la génération suivante. Les descendants remplacent les parents. Sans mutation ni migration, quelle proportion de R obtiens-tu après 1, 3 et 5 générations ? Compare avec un descendant par individu dans les deux groupes.\nSur une année de 365 jours représentant les 4,54 Ga de la Terre, combien de jours après le début du 1er janvier se situe un événement datant de 558 Ma ?",
      "correction": "À chaque génération, R double et S reste à 50. Après une génération, 100/(100 + 50) ≈ 66,7 %. Après trois, 400/450 ≈ 88,9 %. Après cinq, 1 600/1 650 ≈ 97,0 %. Le dénominateur change à chaque étape.\n\nAvec un descendant par individu, les deux effectifs restent à 50. La proportion reste donc de 50 %. Le modèle ignore la compétition et le hasard.\n\n558 Ma = 0,558 Ga. Il s’est écoulé 4,54 − 0,558 = 3,982 Ga depuis la formation de la Terre. Le calcul 365 × 3,982/4,54 donne environ 320,1 jours écoulés, soit le 17 novembre.",
      "quiz": [
        "O1–O2. LUCA désigne-t-il la première cellule démontrée ?",
        [
          "Oui",
          "Non, un dernier ancêtre commun",
          "Un fossile cambrien"
        ],
        1,
        "L’ancêtre commun des lignées actuelles n’est pas nécessairement la première vie."
      ],
      "quizItems": [
        [
          "O1–O2. LUCA désigne-t-il la première cellule démontrée ?",
          [
            "Oui",
            "Non, un dernier ancêtre commun",
            "Un fossile cambrien"
          ],
          1,
          "L’ancêtre commun des lignées actuelles n’est pas nécessairement la première vie."
        ],
        [
          "O3. La sélection agit par…",
          [
            "Reproduction différentielle de variantes héréditaires",
            "Mutation volontaire",
            "Disparition de toute variation"
          ],
          0,
          "Les différences de succès reproducteur modifient les fréquences."
        ],
        [
          "O4. Quel processus a contribué à l’oxygénation ?",
          [
            "La mue",
            "La fossilisation",
            "La photosynthèse oxygénique"
          ],
          2,
          "Elle libère du dioxygène."
        ],
        [
          "O5. L’explosion cambrienne est-elle instantanée ?",
          [
            "Oui",
            "Non, diversification sur des millions d’années",
            "Elle précède toute cellule"
          ],
          1,
          "Le terme désigne un intervalle géologique."
        ],
        [
          "O6. Quel type d’indice a soutenu l’affinité animale de Dickinsonia ?",
          [
            "Des dérivés lipidiques du cholestérol",
            "Un génome intégral",
            "La mesure de son intelligence"
          ],
          0,
          "Les stéroïdes fossiles constituent un indice chimique complémentaire."
        ]
      ],
      "quizSections": [
        [
          1,
          2
        ],
        [
          3
        ],
        [
          4
        ],
        [
          6,
          7
        ],
        [
          8
        ]
      ],
      "seminar": "Les microorganismes ont-ils façonné notre planète ? Rédiger 300–450 mots : origine, photosynthèse, oxygénation, endosymbiose, diversité des preuves et incertitudes. Barème /20 : Exactitude : 5 points ; Oxygénation et métabolisme : 5 points ; Évolution : 4 points ; Preuves et limites : 3 points ; Argumentation : 3 points.",
      "seminarCorrection": "Les traces anciennes témoignent d’une longue histoire microbienne. La photosynthèse oxygénique a contribué à transformer les réservoirs d’oxygène ; l’accumulation dépend aussi de puits géochimiques. Les symbioses anciennes ont participé à l’origine des organites eucaryotes. Ces changements ont modifié les conditions d’évolution ultérieures, sans expliquer à eux seuls toute diversification animale. Les fossiles et biomarqueurs étayent des étapes particulières mais ne démontrent pas un scénario unique d’abiogenèse.",
      "assessmentGuide": {
        "quiz": 1,
        "exercise": [
          1,
          3
        ],
        "seminar": [
          2,
          4,
          5,
          8
        ],
        "rubric": [
          "Exactitude : 5 points",
          "Oxygénation et métabolisme : 5 points",
          "Évolution : 4 points",
          "Preuves et limites : 3 points",
          "Argumentation : 3 points"
        ],
        "answer": "Les traces anciennes témoignent d’une longue histoire microbienne. La photosynthèse oxygénique a contribué à transformer les réservoirs d’oxygène ; l’accumulation dépend aussi de puits géochimiques. Les symbioses anciennes ont participé à l’origine des organites eucaryotes. Ces changements ont modifié les conditions d’évolution ultérieures, sans expliquer à eux seuls toute diversification animale. Les fossiles et biomarqueurs étayent des étapes particulières mais ne démontrent pas un scénario unique d’abiogenèse."
      },
      "correctionAfterAttempt": true,
      "review": "J+1 : frise ; J+3 : mécanismes évolutifs ; J+7 : refaire les calculs ; J+14 : comparer preuves fossiles ; J+30 : refaire le séminaire.",
      "flashcards": [
        [
          "Âge de la Terre ?",
          "Environ 4,54 Ga."
        ],
        [
          "Traces de vie anciennes ?",
          "Environ 3,5 Ga, indices plus anciens débattus."
        ],
        [
          "LUCA ?",
          "Dernier ancêtre commun universel."
        ],
        [
          "Sélection ?",
          "Reproduction différentielle."
        ],
        [
          "Dérive ?",
          "Variations liées au hasard."
        ],
        [
          "Grande Oxydation ?",
          "Début vers 2,4 Ga."
        ],
        [
          "Origine des mitochondries ?",
          "Endosymbiose bactérienne."
        ],
        [
          "Cambrien ?",
          "Base vers 538,8 Ma."
        ],
        [
          "Dickinsonia : preuve ?",
          "Biomarqueurs lipidiques."
        ],
        [
          "Évolution vers un but ?",
          "Non."
        ]
      ],
      "glossary": [
        [
          "Abiogenèse",
          "Origine du vivant à partir de processus non biologiques."
        ],
        [
          "LUCA",
          "Dernier ancêtre commun universel."
        ],
        [
          "Stromatolite",
          "Structure laminée souvent liée à des communautés microbiennes."
        ],
        [
          "Mutation",
          "Modification de séquence génétique."
        ],
        [
          "Sélection naturelle",
          "Reproduction différentielle de variantes héréditaires."
        ],
        [
          "Dérive génétique",
          "Variation aléatoire des fréquences génétiques."
        ],
        [
          "Flux de gènes",
          "Transfert de variantes entre populations."
        ],
        [
          "Phylogénie",
          "Relations de parenté évolutive."
        ],
        [
          "Grande Oxydation",
          "Transition majeure de l’oxygénation atmosphérique."
        ],
        [
          "Biomarqueur",
          "Signature mesurable informant sur un processus biologique."
        ],
        [
          "Taphonomie",
          "Étude des processus de conservation des restes biologiques."
        ]
      ],
      "sources": [
        [
          "International Commission on Stratigraphy",
          "Charte chronostratigraphique internationale",
          "version en ligne",
          "https://stratigraphy.org/chart/?language=fr",
          "Charte publique ; repères géologiques.",
          "français",
          "17/12/2026"
        ],
        [
          "OpenStax · Rice University",
          "Biology 2e · Population Genetics",
          "2018",
          "https://openstax.org/books/biology-2e/pages/19-2-population-genetics",
          "Mécanismes évolutifs ; manuel libre.",
          "anglais",
          "17/12/2026"
        ],
        [
          "OpenStax · Rice University",
          "Biology 2e · Eukaryotic Origins",
          "2018",
          "https://openstax.org/books/biology-2e/pages/23-1-eukaryotic-origins",
          "Oxygénation et endosymbiose ; manuel libre.",
          "anglais",
          "17/12/2026"
        ],
        [
          "Royal Ontario Museum",
          "The Burgess Shale",
          "s. d.",
          "https://burgess-shale.rom.on.ca/",
          "Collection et notices scientifiques ; consulter les crédits de chaque document.",
          "anglais",
          "17/12/2026"
        ],
        [
          "Bobrovskiy et al.",
          "Ancient steroids establish the Ediacaran fossil Dickinsonia as one of the earliest animals · Science 361, 1246–1249 · DOI 10.1126/science.aat7228",
          "2018",
          "https://pubmed.ncbi.nlm.nih.gov/30237355/",
          "Résumé public ; biomarqueurs et interprétation.",
          "anglais",
          "17/12/2026"
        ],
        [
          "Crockford et al.",
          "Revisiting the greatness of Earth’s great oxidation · DOI 10.1038/s43247-026-03518-8",
          "2026",
          "https://www.nature.com/articles/s43247-026-03518-8",
          "Revue scientifique ouverte ; chronologie et ampleur incertaines de la Grande Oxydation.",
          "anglais",
          "17/12/2026"
        ]
      ],
      "research": "Comparer la preuve chimique de [5] à un document fossile de [4]. Décrire trois caractères observables, identifier une incertitude, proposer une méthode complémentaire. Distinguer âge du fossile et âge de divergence de la lignée.",
      "revisionQuestions": [
        {
          "kind": "recall",
          "prompt": "Une population R=50, S=50 double R à chaque génération, S reste stable : fraction R après 3 générations ?",
          "answer": "400/(400+50) = 88,9 %. La différence de reproduction favorise R dans ce modèle.",
          "notionIds": [
            "Sélection",
            "Fréquence"
          ],
          "difficulty": "application",
          "remediation": "Relire les sections correspondantes puis refaire le laboratoire."
        }
      ]
    },
    {
      "id": "plancton",
      "title": "Le plancton : l’univers invisible qui nourrit les océans",
      "goal": "Classer les organismes planctoniques, expliquer les efflorescences et migrations verticales, quantifier un transfert de carbone et analyser les documents scientifiques.",
      "prerequisite": "Cours 1 à 3 : plancton, photosynthèse, cellule, évolution et contraintes de profondeur.",
      "campusSpaces": [
        "Laboratoire",
        "Atelier",
        "Cabinet de recherche"
      ],
      "sections": [
        [
          "Introduction et objectifs",
          "Une mer qui paraît vide à l’œil nu contient des organismes extrêmement divers. Certains fixent le carbone, d’autres broutent ces producteurs, d’autres encore recyclent leurs déchets. O1 définir le plancton ; O2 distinguer ses principaux groupes ; O3 expliquer les variations saisonnières ; O4 interpréter une migration verticale ; O5 distinguer export et séquestration de carbone ; O6 analyser des données et des documents authentiques. Essentiel : sections 2 à 8 ; universitaire : documents, laboratoires, séminaire ; recherche : évaluer la mesure du transport vertical."
        ],
        [
          "Un mode de vie et non une parenté",
          "Le plancton regroupe les organismes dont le déplacement horizontal dépend surtout des masses d’eau. Il existe des organismes planctoniques microscopiques et des méduses visibles à l’œil nu. L’holoplancton reste planctonique pendant tout son cycle de vie, tandis que le méroplancton comprend notamment des stades larvaires temporaires. [1]\n\nPhytoplancton et zooplancton désignent des fonctions trophiques : production photosynthétique ou consommation. Les frontières sont parfois moins nettes chez les mixotrophes, qui combinent plusieurs modes de nutrition. Bactéries, archées et virus constituent aussi des composantes du milieu planctonique, sans que les virus soient des cellules."
        ],
        [
          "Le phytoplancton",
          "Les diatomées possèdent une enveloppe siliceuse, le frustule, souvent ornée de motifs microscopiques. Les dinoflagellés présentent une grande diversité : certaines espèces sont photosynthétiques ou mixotrophes, d’autres hétérotrophes ; certaines produisent des toxines ou de la lumière. Les coccolithophores portent des plaques de carbonate de calcium. Des cyanobactéries comme Prochlorococcus et Synechococcus sont également des producteurs photosynthétiques. [2]\n\nCes groupes ne forment pas une lignée unique. Leurs pigments, morphologies et besoins physiologiques permettent d’exploiter des niches différentes. Une identification fiable peut demander une observation microscopique, une analyse de pigments ou des données moléculaires."
        ],
        [
          "Le zooplancton",
          "Les copépodes sont de petits crustacés très fréquents ; le krill réunit des crustacés pélagiques importants dans divers réseaux alimentaires. Les larves de nombreux échinodermes, mollusques et poissons séjournent temporairement dans le plancton. Les radiolaires et foraminifères comprennent des protistes consommateurs, parfois associés à des symbiotes photosynthétiques. Des formes planctoniques possèdent des structures minérales dont les restes participent aux archives sédimentaires.\n\nCes organismes filtrent, capturent ou collectent des ressources de tailles différentes. Un copépode peut consommer des cellules ou des protistes ; ses propres prédateurs comprennent des poissons. L’étude du plancton doit prendre en compte la diversité des tailles et des comportements, plutôt que de traiter tous les organismes comme identiques."
        ],
        [
          "Réseaux alimentaires et boucle microbienne",
          "La matière organique produite par le phytoplancton ne passe pas exclusivement dans une chaîne phytoplancton → crustacé → poisson. Une partie est libérée sous forme dissoute ; les microorganismes l’utilisent et sont eux-mêmes consommés par d’autres organismes. La boucle microbienne contribue à réintroduire certaines ressources dans le réseau et à recycler les éléments nutritifs.\n\nLa lyse de cellules, les excrétions et les particules fécales modifient la répartition des ressources. La production primaire, la respiration, la consommation et la décomposition se déroulent simultanément. Il faut distinguer la production brute d’oxygène par photosynthèse du bilan net de l’écosystème ; une forte production brute ne signifie pas un apport équivalent durable dans l’atmosphère."
        ],
        [
          "Les saisons et les efflorescences",
          "Une efflorescence ou bloom correspond à une augmentation importante de l’abondance ou de la biomasse d’un groupe. Dans de nombreuses régions tempérées, le mélange hivernal peut renouveler les nutriments de surface, puis le retour de la lumière et la stratification printanière favorisent la croissance. Lorsque les nutriments s’épuisent, d’autres groupes peuvent devenir dominants. Le scénario dépend de la région, des apports, du broutage et de la météo. [2,3]\n\nCertaines efflorescences sont nuisibles, notamment par production de toxines ou consommation d’oxygène lors de la décomposition. Toutes ne sont pas toxiques, et une eau colorée n’indique pas automatiquement un danger. Seuls les contrôles appropriés permettent d’évaluer la présence d’organismes ou substances nocives."
        ],
        [
          "Les migrations verticales quotidiennes",
          "De nombreux animaux du plancton remontent vers les eaux superficielles la nuit pour s’alimenter et redescendent pendant la journée, notamment en relation avec le risque de prédation visuelle. D’autres stratégies existent, selon les espèces, les ressources et les conditions lumineuses. L’acoustique permet d’observer des couches diffusantes dont la profondeur change ; ce signal nécessite des observations complémentaires pour attribuer les déplacements à des organismes précis. [4,5]\n\nDans un exemple fictif, une population passe de 50 m la nuit à 450 m le jour. L’amplitude est 400 m et la distance verticale minimale aller-retour est 800 m. La trajectoire réelle peut être plus longue, et tous les individus ne se déplacent pas simultanément."
        ],
        [
          "La pompe biologique du carbone",
          "La photosynthèse incorpore du carbone inorganique à la matière organique. Des cellules mortes, agrégats et pelotes fécales descendent : c’est une composante de la neige marine. En cours de chute, les particules sont transformées, consommées ou reminéralisées. Une fraction atteint les eaux profondes ou les sédiments. Les migrations verticales transportent aussi activement du carbone : des animaux s’alimentent près de la surface puis respirent ou excrètent en profondeur. [4,5]\n\nL’export à une profondeur donnée n’est pas synonyme de séquestration durable. La durée d’isolement dépend de la profondeur, de la circulation océanique, de la forme du carbone et de sa transformation. Un flux mesuré ou calculé à 200 m ne correspond pas automatiquement à du carbone stocké pendant des siècles."
        ],
        [
          "Atlas et document authentique",
          "Observer les photographies et dessins scientifiques de [2] : diatomées, dinoflagellés et coccolithophores. Relever les formes et la présence éventuelle d’enveloppes ; ne comparer les tailles que lorsque des échelles sont fournies. Sur une image non calibrée, on ne peut pas mesurer le diamètre réel. \n\nLe document NASA Dueling Blooms (2014) illustre la succession de groupes planctoniques en mer de Barents [3]. Décrire les couleurs, zones et différences temporelles avant de lire l’interprétation. Les couleurs sont compatibles avec une évolution de la communauté ; des mesures optiques, des pigments et des prélèvements améliorent l’identification. Ni la couleur ni la seule surface apparente ne donnent une biomasse précise. Les illustrations ne sont pas copiées ; les liens conservent les notices originales."
        ],
        [
          "Cabinet de recherche : mesurer l’export actif",
          "Clements et ses collègues ont publié en 2026 une synthèse dans Annual Review of Marine Science sur le transport actif de carbone par les migrations quotidiennes [5]. Ils examinent des approches qui combinent notamment données de biomasse, taux métaboliques, profondeur et durée des migrations, ainsi que des modèles. Leur titre souligne la difficulté de mesurer directement le flux actif total à l’échelle appropriée.\n\nIl ne s’agit pas d’une expérience originale unique. Les variables de certains composants peuvent être mesurées, tandis que le flux global est généralement reconstruit. Les estimations dépendent des hypothèses sur les organismes, leurs comportements et les transformations du carbone. Compléter cette lecture par l’étude primaire de de Vargas et al. (2015) [6] : cette dernière porte sur la diversité génétique du plancton et non sur la mesure d’un flux de carbone. Les deux études répondent à des questions distinctes.\n\nQuestion : quelle donnée supplémentaire réduirait l’incertitude ? Une mesure indépendante de biomasse migrante, de respiration ou de profondeur occupée, adaptée aux organismes et associée à un protocole explicite. Aucune valeur universelle d’export n’est déduite de ces documents."
        ],
        [
          "Atelier naturaliste et laboratoire de calcul",
          "Sans achat nécessaire, observer des images de plancton à partir des ressources institutionnelles. Si un microscope est déjà disponible, une petite observation d’eau de mer est possible dans un cadre autorisé, sans culture, ingestion ni contact avec les yeux ; ne pas conserver d’échantillons et nettoyer le matériel. L’absence de microorganisme visible ne prouve pas l’absence de plancton : la méthode et le grossissement limitent la détection.\n\nModèle d’export fictif : départ 1 000 unités de carbone ; 200 unités atteignent 200 m. À chaque niveau successif (1 000, 2 000, 4 000 m), 40 % des unités du niveau précédent sont conservées. On obtient 80, 32 et 12,8 unités, soit 1,28 % du départ. Le modèle représente des fractions de transfert imposées, non une mesure réelle ou une loi universelle."
        ],
        [
          "Synthèse",
          "Le plancton rassemble des organismes variés, reliés par des interactions trophiques et des contraintes physiques. Les efflorescences et migrations traduisent des réponses aux ressources, à la lumière et aux prédateurs. La pompe biologique transfère une partie du carbone en profondeur ; son efficacité et son stockage durable sont des questions de recherche. Les méthodes scientifiques permettent d’étudier ces processus, à condition de distinguer mesures, modèles et interprétations."
        ],
        [
          "Contrôle éditorial",
          "Édition développée à partir du plan de la conversation. La synthèse Clements 2026 est identifiée comme revue ; l’étude originale Tara Oceans est distincte. Modèles numériques fictifs, document satellite authentique lié sans copie, droits iconographiques et relecture indépendante à compléter."
        ]
      ],
      "plan": [
        [
          0,
          "Diversité du plancton"
        ],
        [
          4,
          "Dynamique et cycles"
        ],
        [
          8,
          "Documents, enquête et synthèse"
        ]
      ],
      "diagram": [
        "Repères morphologiques (non à l’échelle)",
        [
          "Groupe",
          "Caractère",
          "Fonction fréquente"
        ],
        [
          [
            "Diatomées",
            "Frustule siliceux",
            "Photosynthèse"
          ],
          [
            "Coccolithophores",
            "Plaques calcaires",
            "Photosynthèse"
          ],
          [
            "Dinoflagellés",
            "Diversité des modes de nutrition",
            "Photo-, mixo- ou hétérotrophie"
          ],
          [
            "Copépodes",
            "Crustacés segmentés",
            "Consommation"
          ]
        ]
      ],
      "dossier": "Lire NOAA [1], observer les documents NASA [2,3], puis comparer la synthèse Clements [5] à l’étude Tara [6]. Distinguer acquisition d’image, mesure individuelle, estimation de flux et hypothèse écologique.",
      "activity": "Un organisme passe de 50 m la nuit à 450 m le jour puis revient. Calcule l’amplitude verticale et la distance verticale minimale aller-retour.\nSur 1 000 unités de carbone initiales, 20 % atteignent 200 m. À 1 000, 2 000 puis 4 000 m, il reste à chaque étape 40 % du niveau précédent. Donne les quatre quantités et le pourcentage final du départ.\nDans Dueling Blooms (NASA, source 3), le 10 juillet 2014, des zones vertes côtoient des volutes bleu laiteux en mer de Barents. Le 3 août, le bleu laiteux domine. À partir de ces observations ou des images, propose une hypothèse, une mesure et un résultat qui la contredirait.",
      "correction": "La différence de profondeur vaut 450 − 50 = 400 m. Le retour ajoute 400 m, soit 800 m au minimum.\n\n200 m → 1 000 × 0,20 = 200. Puis 200 × 0,40 = 80, 80 × 0,40 = 32 et 32 × 0,40 = 12,8 unités. Le pourcentage restant vaut 100 × 12,8/1 000 = 1,28 %. Ces valeurs sont simulées.\n\nHypothèse possible : la part des coccolithophores a augmenté au détriment des diatomées. Comparer les proportions des deux groupes au microscope sur des échantillons représentatifs des mêmes zones aux deux dates. Une proportion stable ou moindre de coccolithophores malgré le changement de couleur contredirait cette hypothèse.",
      "quiz": [
        "O1. Quel caractère définit un organisme planctonique ?",
        [
          "Sa petite taille",
          "Sa couleur",
          "Sa dépendance aux courants horizontaux"
        ],
        2,
        "La taille n’est pas déterminante."
      ],
      "quizItems": [
        [
          "O1. Quel caractère définit un organisme planctonique ?",
          [
            "Sa petite taille",
            "Sa couleur",
            "Sa dépendance aux courants horizontaux"
          ],
          2,
          "La taille n’est pas déterminante."
        ],
        [
          "O2. Quel groupe possède un frustule siliceux ?",
          [
            "Diatomées",
            "Copépodes",
            "Coccolithophores"
          ],
          0,
          "La silice constitue l’enveloppe caractéristique des diatomées."
        ],
        [
          "O3. Un bloom est-il toujours toxique ?",
          [
            "Oui",
            "Uniquement en hiver",
            "Il n’existe pas de blooms",
            "Non, cela dépend des organismes et des conditions"
          ],
          3,
          "Une prolifération n’est pas nécessairement nuisible."
        ],
        [
          "O4. De 50 à 450 m puis retour, quelle distance verticale minimale ?",
          [
            "400 m",
            "800 m",
            "500 m"
          ],
          1,
          "Deux déplacements de 400 m."
        ],
        [
          "O5–O6. Export à 200 m signifie-t-il séquestration durable certaine ?",
          [
            "Oui",
            "Uniquement la nuit",
            "Non, le devenir du carbone doit être étudié"
          ],
          2,
          "Le stockage dépend des transformations et de la circulation."
        ]
      ],
      "quizSections": [
        [
          1
        ],
        [
          2
        ],
        [
          5
        ],
        [
          6
        ],
        [
          7,
          9
        ]
      ],
      "seminar": "Que deviendraient les océans sans phytoplancton ? Rédiger 300–450 mots. Distinguer effets sur les réseaux alimentaires, le carbone et l’oxygène, et discuter les limites de ce scénario fictif. Barème /20 : Exactitude : 4 points ; Réseaux alimentaires : 5 points ; Cycles biogéochimiques : 4 points ; Nuances et limites : 3 points ; Argumentation : 4 points.",
      "seminarCorrection": "Une disparition du phytoplancton supprimerait une grande part de la production primaire océanique, affectant les consommateurs et les réseaux détritiques. Le transfert biologique de carbone et les bilans d’oxygène seraient modifiés. Les effets ne seraient ni instantanés ni identiques partout, et la chimiosynthèse ou les producteurs benthiques resteraient possibles dans certains habitats. Le scénario n’autorise pas à chiffrer une diminution de l’oxygène atmosphérique sans bilan global, échelles de temps et hypothèses supplémentaires.",
      "assessmentGuide": {
        "quiz": 1,
        "exercise": [
          5,
          6,
          7,
          8,
          10
        ],
        "seminar": [
          4,
          7,
          9
        ],
        "rubric": [
          "Exactitude : 4 points",
          "Réseaux alimentaires : 5 points",
          "Cycles biogéochimiques : 4 points",
          "Nuances et limites : 3 points",
          "Argumentation : 4 points"
        ],
        "answer": "Une disparition du phytoplancton supprimerait une grande part de la production primaire océanique, affectant les consommateurs et les réseaux détritiques. Le transfert biologique de carbone et les bilans d’oxygène seraient modifiés. Les effets ne seraient ni instantanés ni identiques partout, et la chimiosynthèse ou les producteurs benthiques resteraient possibles dans certains habitats. Le scénario n’autorise pas à chiffrer une diminution de l’oxygène atmosphérique sans bilan global, échelles de temps et hypothèses supplémentaires."
      },
      "correctionAfterAttempt": true,
      "review": "J+1 : groupes ; J+3 : bloom et stratification ; J+7 : calculs de migration ; J+14 : export et séquestration ; J+30 : refaire le séminaire.",
      "flashcards": [
        [
          "Plancton : critère ?",
          "Transport surtout par les courants."
        ],
        [
          "Holoplancton ?",
          "Planctonique toute la vie."
        ],
        [
          "Frustule ?",
          "Enveloppe siliceuse."
        ],
        [
          "Coccolithes ?",
          "Plaques calcaires."
        ],
        [
          "Mixotrophie ?",
          "Modes de nutrition combinés."
        ],
        [
          "Pourquoi migrer la nuit ?",
          "Souvent se nourrir avec un risque visuel de prédation réduit."
        ],
        [
          "Neige marine ?",
          "Particules et agrégats descendants."
        ],
        [
          "Export = séquestration ?",
          "Non."
        ],
        [
          "Bloom toujours toxique ?",
          "Non."
        ],
        [
          "Couleur satellite = espèce certaine ?",
          "Non."
        ]
      ],
      "glossary": [
        [
          "Holoplancton",
          "Organismes planctoniques tout au long de leur vie."
        ],
        [
          "Méroplancton",
          "Organismes planctoniques durant une partie de leur vie."
        ],
        [
          "Mixotrophie",
          "Combinaison de modes nutritionnels."
        ],
        [
          "Frustule",
          "Enveloppe siliceuse des diatomées."
        ],
        [
          "Coccolithe",
          "Plaque calcaire d’un coccolithophore."
        ],
        [
          "Efflorescence",
          "Augmentation importante de biomasse ou d’abondance."
        ],
        [
          "Stratification",
          "Organisation de la colonne d’eau en couches de densités différentes."
        ],
        [
          "Boucle microbienne",
          "Transferts de matière organique via les microorganismes."
        ],
        [
          "Migration verticale",
          "Déplacement entre profondeurs."
        ],
        [
          "Neige marine",
          "Particules organiques et agrégats en chute."
        ],
        [
          "Reminéralisation",
          "Conversion de matière organique en formes inorganiques."
        ],
        [
          "Séquestration",
          "Isolement du carbone sur une durée spécifiée."
        ]
      ],
      "sources": [
        [
          "NOAA",
          "What are plankton?",
          "s. d.",
          "https://oceanservice.noaa.gov/facts/plankton.html",
          "Page publique ; définition et diversité.",
          "anglais",
          "17/12/2026"
        ],
        [
          "NASA Earth Observatory",
          "What are Phytoplankton?",
          "2010",
          "https://science.nasa.gov/earth/earth-observatory/what-are-phytoplankton/",
          "Page publique ; groupes, pigments, efflorescences.",
          "anglais",
          "17/12/2026"
        ],
        [
          "NASA Earth Observatory",
          "Dueling Blooms",
          "2014",
          "https://science.nasa.gov/earth/earth-observatory/dueling-blooms-84135/",
          "Document satellitaire mer de Barents ; lien seul.",
          "anglais",
          "17/12/2026"
        ],
        [
          "Woods Hole Oceanographic Institution",
          "Biological Carbon Pump",
          "s. d.",
          "https://www.whoi.edu/ocean-learning-hub/ocean-topics/how-the-ocean-works/cycles/biological-carbon-pump/",
          "Synthèse publique ; neige marine et migration.",
          "anglais",
          "17/12/2026"
        ],
        [
          "Clements et al.",
          "Active Carbon Transport by Diel Vertical Migrating Zooplankton: Calculated and Modeled, but Never Measured · Annual Review of Marine Science 18, 301–326 · DOI 10.1146/annurev-marine-121422-015330",
          "2026",
          "https://pubmed.ncbi.nlm.nih.gov/40721213/",
          "Résumé public ; revue des méthodes, limites des estimations.",
          "anglais",
          "17/12/2026"
        ],
        [
          "de Vargas et al.",
          "Eukaryotic plankton diversity in the sunlit ocean · Science 348, 1261605",
          "2015",
          "https://pubmed.ncbi.nlm.nih.gov/25999516/",
          "Étude primaire, diversité génétique ; résumé public.",
          "anglais",
          "17/12/2026"
        ],
        [
          "Flora Vincent · Planet-Vie",
          "Plancton, la nouvelle frontière",
          "2019",
          "https://planet-vie.ens.fr/thematiques/ecologie/biodiversite/plancton-la-nouvelle-frontiere",
          "Suivre l’expédition Tara Océans du prélèvement à la description de la diversité génétique.",
          "français",
          "19/12/2026"
        ]
      ],
      "research": "Comparer [5] et [6] : question, type de publication, méthode, ce qui est mesuré et ce qui est estimé. Proposer un protocole de suivi vertical avec observations répétées à plusieurs profondeurs, témoins et limites.",
      "revisionQuestions": [
        {
          "kind": "recall",
          "prompt": "Sur 1 000 unités initiales, 200 atteignent 200 m puis trois transferts de 40 % : fraction finale ?",
          "answer": "200×0,4³=12,8 unités, soit 1,28 % du départ. Valeur fictive.",
          "notionIds": [
            "Pompe biologique",
            "Export"
          ],
          "difficulty": "application",
          "remediation": "Relire les sections correspondantes puis refaire le laboratoire."
        }
      ]
    },
    {
      "id": "algues-plantes",
      "title": "Les algues et les plantes marines",
      "goal": "Distinguer les lignées photosynthétiques, expliquer la structure des herbiers et des forêts de kelp, modéliser la lumière et analyser les effets thermiques sur la posidonie.",
      "prerequisite": "Cours 1 à 4 : photosynthèse, cellule eucaryote, évolution, production primaire et lumière.",
      "campusSpaces": [
        "Laboratoire",
        "Atelier",
        "Cabinet de recherche"
      ],
      "sections": [
        [
          "Introduction et objectifs",
          "Sous la surface, deux organismes aux longues lames peuvent se ressembler sans appartenir à la même lignée. Une posidonie fleurit comme un végétal terrestre ; un kelp est une grande algue brune. O1 distinguer algues et plantes ; O2 relier pigments et absorption ; O3 expliquer les contraintes de lumière ; O4 comparer les habitats structurés ; O5 analyser une expérience de floraison ; O6 proposer une étude de terrain. Essentiel : sections 2–8 ; universitaire : documents et laboratoire ; recherche : séminaire et protocole."
        ],
        [
          "Des producteurs aux histoires évolutives différentes",
          "Le mot algue est un terme fonctionnel et morphologique, non le nom d’un clade unique. Il couvre des organismes eucaryotes photosynthétiques très éloignés, des cellules du phytoplancton aux macroalgues fixées sur le fond. Les cyanobactéries sont des bactéries photosynthétiques, pas des algues eucaryotes. Les plantes à fleurs marines appartiennent au groupe des angiospermes : leurs ancêtres terrestres se sont adaptés à l’immersion. [1,2]\n\nLes algues vertes et rouges partagent une histoire des plastes avec les plantes ; les algues brunes appartiennent aux straménopiles. La présence de chlorophylle ne suffit donc pas à établir une parenté proche. Une ressemblance de forme peut résulter de contraintes communes, par exemple la nécessité d’exposer une grande surface à la lumière."
        ],
        [
          "Algues vertes, rouges et brunes",
          "Les ulves, souvent vertes et en feuillets, illustrent les chlorophytes. Les algues rouges comprennent des formes filamenteuses, des lames et des algues calcaires ; leurs phycobiliprotéines contribuent à capter la lumière. Les algues brunes, dont les laminaires, possèdent notamment la fucoxanthine, qui contribue à leur teinte. Dans chacun de ces groupes, les pigments accessoires transmettent une partie de l’énergie captée aux systèmes photosynthétiques. [1]\n\nUn thalle est un appareil végétatif non différencié en véritables racines, tiges et feuilles comme chez une plante vasculaire. Le crampon d’une laminaire fixe le thalle ; le stipe soutient les lames, qui captent la lumière. Certaines espèces ont des flotteurs. Les substances dissoutes peuvent être acquises sur les surfaces du thalle ; un crampon ne fonctionne pas comme une racine d’angiosperme."
        ],
        [
          "La posidonie : une plante à fleurs",
          "Posidonia oceanica est endémique de Méditerranée. Ses feuilles rubanées émergent de rhizomes, tiges modifiées dont partent des racines. Les rhizomes horizontaux colonisent le sédiment ; les rhizomes verticaux peuvent contribuer à suivre l’accumulation sédimentaire. Les fleurs et fruits témoignent de la reproduction sexuée, tandis que la croissance clonale étend certains individus. [2]\n\nUn herbier rassemble des pousses ; le nombre de pousses ne correspond pas nécessairement au nombre d’individus génétiques. La reproduction sexuée peut recombiner les caractères, mais produire des fleurs n’implique ni production effective de graines viables, ni recrutement de jeunes plantes. Ces étapes doivent être étudiées séparément."
        ],
        [
          "Lumière, profondeur et matières dissoutes",
          "La photosynthèse nécessite de la lumière et des ressources chimiques ; la respiration consomme une partie de la matière organique produite. La transparence de l’eau, les particules, les épiphytes et la profondeur modifient la lumière reçue. Le spectre se transforme avec la profondeur, et les effets varient entre eaux côtières et océaniques. Les pigments ne déterminent donc pas à eux seuls la limite de distribution.\n\nDans un modèle simple, l’éclairement I(z)=I₀ exp(−kz), avec z en mètres et k en m⁻¹. Si k=0,1 m⁻¹, à 10 m il reste environ 37 % de l’éclairement de surface ; à 20 m, 14 %. Ce modèle suppose un coefficient constant et ne prévoit pas directement la survie. Une eau plus trouble correspond ici à un k plus grand."
        ],
        [
          "Les forêts de kelp",
          "Des algues brunes de grande taille forment des habitats tridimensionnels. Les lames modifient localement la lumière et les mouvements de l’eau ; les crampons et surfaces offrent des lieux de vie à de nombreux organismes. Les brouteurs, les tempêtes, les variations thermiques et la disponibilité des nutriments influencent le développement du kelp. [3]\n\nLa forêt n’est pas un simple stock végétal. Elle fournit des ressources aux organismes qui consomment les lames, mais aussi aux consommateurs de particules et de débris transportés vers d’autres habitats. Une diminution de la couverture modifie l’architecture et les relations trophiques. Les causes doivent être distinguées par observation et expérience."
        ],
        [
          "Les services écologiques des herbiers",
          "Les feuilles et rhizomes ralentissent l’eau, retiennent des sédiments et offrent refuge ou alimentation à de nombreuses espèces. Les matières organiques issues de la production locale ou apportées de l’extérieur peuvent s’accumuler dans les sédiments : une composante du carbone bleu. [4]\n\nIl faut distinguer production de biomasse, stock présent et flux net de carbone. Un herbier à forte croissance ne stocke pas nécessairement durablement tout son carbone ; la respiration, la décomposition, les exportations et les perturbations interviennent. Les ancrages, la turbidité et certaines modifications côtières peuvent endommager ces habitats. La restauration ne remplace pas automatiquement la protection du milieu existant."
        ],
        [
          "Reproduction et perturbation thermique",
          "Une algue peut alterner plusieurs phases reproductrices ; une plante à fleurs combine reproduction sexuée et multiplication clonale. L’investissement en croissance et reproduction dépend de l’état physiologique et des conditions environnementales. Chez la posidonie, un épisode chaud peut coïncider avec une floraison, mais aussi avec un affaiblissement de la croissance des feuilles. Une réponse reproductive n’est donc pas un indicateur simple du bon état de santé. [5,6]\n\nPour évaluer un changement, on suit aussi densité des pousses, croissance, mortalité, recrutement et température. On distingue effet immédiat, récupération ultérieure et conséquences à long terme."
        ],
        [
          "Atlas documentaire",
          "Observer la notice morphologique de l’OFB [2] : comparer feuille, rhizome, racine, fruit, puis les photographies de kelp de la NOAA [3]. Reconstituer deux dessins légendés sur papier, sans confondre lames et feuilles véritables. En l’absence d’échelle, ne pas déduire une longueur à partir d’une photographie. Comparer les structures par fonction (fixation, exposition à la lumière) et par origine anatomique (thalle ou organe végétal). Aucun visuel externe n’est reproduit."
        ],
        [
          "Cabinet de recherche : floraison et réchauffement",
          "Ruiz et ses collègues ont soumis des posidonies à un épisode chaud artificiel de six semaines en mésocosme. La floraison a concerné la plupart des plants chauffés mais aucun témoin, alors que le développement foliaire était diminué. [5] C’est un argument expérimental en faveur de l’effet déclencheur du réchauffement dans ces conditions.\n\nUne étude publiée en 2026 a examiné 442 sites méditerranéens après les épisodes chauds de 2022 ; 76 % présentaient une floraison. [6] L’étendue géographique renforce l’intérêt écologique, mais des variables environnementales et les différences de populations peuvent moduler l’association. Ni l’expérience ni le relevé ne suffisent à démontrer un bénéfice durable pour l’herbier. Comparer les deux plans d’étude : manipulation contrôlée d’un facteur d’un côté, observation distribuée dans l’espace de l’autre."
        ],
        [
          "Laboratoire et enquête",
          "Comparer deux eaux fictives, k=0,1 et 0,2 m⁻¹, à 10 m. Le modèle donne 36,8 % et 13,5 % de lumière restante. Calculer à quelle profondeur il ne reste que 10 % (résoudre z=ln(10)/k). Ne pas assimiler ce seuil arbitraire à la limite biologique d’une espèce.\n\nConcevoir un suivi non destructif sur des photographies de quadrats : même surface, localisation, saison, méthode de comptage ; plusieurs stations ; noter la densité de pousses et la couverture. Pour tester une association avec la température, recueillir des mesures répétées et prendre en compte profondeur et transparence. Ne pas prélever de posidonie protégée."
        ],
        [
          "Synthèse",
          "Les algues ne forment pas un groupe évolutif unique ; les phanérogames marines sont des plantes à fleurs. Lumière et autres facteurs limitent leur production. Forêts de kelp et herbiers structurent les habitats, mais leurs mécanismes de croissance et de reproduction diffèrent. Croiser expérience, observations et suivi pluriannuel permet de comprendre leur réponse aux perturbations sans confondre floraison et résilience."
        ]
      ],
      "diagram": [
        "Comparer deux organismes fixés",
        [
          "Critère",
          "Laminaire",
          "Posidonie"
        ],
        [
          [
            "Groupe",
            "Algue brune",
            "Angiosperme"
          ],
          [
            "Fixation",
            "Crampon",
            "Racines et rhizome"
          ],
          [
            "Surface éclairée",
            "Lame",
            "Feuille"
          ],
          [
            "Reproduction sexuée",
            "Cycles algaux",
            "Fleurs et graines"
          ]
        ]
      ],
      "dossier": "Examiner les notices OFB [2,4] et NOAA [3], puis comparer l’expérience Ruiz [5] au suivi méditerranéen [6]. Distinguer preuves expérimentales et association.",
      "activity": "À 10 m, calcule la fraction I/I₀ et le pourcentage de lumière restante pour k = 0,1 puis 0,2 m⁻¹. À quelle profondeur reste-t-il 10 % dans chaque eau ? Arrondis les pourcentages et les profondeurs au dixième.\nDans l’expérience de Ruiz et ses collègues (source 5), la plupart des plants chauffés ont fleuri, aucun témoin n’a fleuri et la croissance des feuilles a ralenti sous l’effet de la chaleur. Pourquoi la floraison ne suffit-elle pas à juger de la santé de l’herbier ? Propose deux mesures complémentaires.",
      "correction": "À 10 m, −0,1 × 10 = −1 et exp(−1) ≈ 0,368, soit 36,8 %. Avec k = 0,2, exp(−2) ≈ 0,135, soit 13,5 %.\n\nPour 10 %, −ln(0,10) ≈ 2,302585. On divise par 0,1 puis par 0,2, soit 23,0 m et 11,5 m. Le seuil est atteint moins profond quand k augmente.\n\nLa floraison et la croissance des feuilles évoluent en sens opposés. Une fleur ne garantit pas l’installation d’un nouveau plant. Suivre, par exemple, le nombre de pousses par m² et la proportion de jeunes plants survivant après une saison, en comparant avec des témoins.",
      "quizItems": [
        [
          "O1. La posidonie est-elle une algue ?",
          [
            "Oui, une algue brune",
            "Non, une plante à fleurs",
            "Oui, une cyanobactérie"
          ],
          1,
          "Elle possède racines, rhizomes, feuilles et fleurs."
        ],
        [
          "O2. Le crampon d’un kelp est-il une racine ?",
          [
            "Non, c’est un organe de fixation du thalle",
            "Oui, il produit des graines",
            "Oui, il transporte la sève comme une racine"
          ],
          0,
          "Les structures de fixation ne sont pas homologues."
        ],
        [
          "O3. Si k augmente à profondeur constante ?",
          [
            "Plus de lumière",
            "Même lumière",
            "Moins de lumière"
          ],
          2,
          "L’exponentielle décroît lorsque k augmente."
        ],
        [
          "O4. Qu'est-ce qu'un herbier peut fournir ?",
          [
            "Uniquement de l’oxygène",
            "Des refuges et une stabilisation des sédiments",
            "Aucune ressource alimentaire"
          ],
          1,
          "Son architecture et sa production affectent l’habitat."
        ],
        [
          "O5–O6. Une floraison après chaleur démontre-t-elle une résilience durable ?",
          [
            "Oui, toujours",
            "Non, il faut mesurer croissance, survie et recrutement",
            "Oui, si elle touche la majorité des sites"
          ],
          1,
          "La réponse reproductive n’est pas une preuve de bonne santé à long terme."
        ]
      ],
      "quizSections": [
        [
          1,
          3
        ],
        [
          2
        ],
        [
          4
        ],
        [
          6
        ],
        [
          7,
          9
        ]
      ],
      "seminar": "Les herbiers peuvent-ils s’adapter au réchauffement ? Rédiger 300–450 mots à partir de [5,6]. Distinguer plasticité, adaptation évolutive, succès reproducteur et santé à long terme. Barème /20 : Exactitude scientifique : 5 points ; Mécanismes : 5 points ; Analyse des preuves : 4 points ; Limites : 3 points ; Argumentation : 3 points.",
      "seminarCorrection": "La floraison peut être une réponse plastique à la température ; une adaptation génétique suppose des changements héréditaires entre générations. L’expérience établit un déclenchement dans ses conditions, l’étude régionale documente l’étendue de la réponse. La croissance réduite empêche de conclure à un bénéfice sans mesures de recrutement, mortalité et persistance. Proposer un suivi répété avec témoins et facteurs environnementaux.",
      "flashcards": [
        [
          "Thalle ?",
          "Appareil végétatif sans différenciation en vrais organes vasculaires."
        ],
        [
          "Kelp ?",
          "Grande algue brune."
        ],
        [
          "Posidonie ?",
          "Angiosperme marine."
        ],
        [
          "Rhizome ?",
          "Tige modifiée."
        ],
        [
          "Crampon ?",
          "Fixation du thalle."
        ],
        [
          "k plus grand ?",
          "Atténuation lumineuse plus forte."
        ],
        [
          "Reproduction clonale ?",
          "Multiplication sans fusion de gamètes."
        ],
        [
          "Carbone bleu ?",
          "Carbone des systèmes côtiers marins, notamment sédimentaire."
        ],
        [
          "Floraison = résilience ?",
          "Non."
        ],
        [
          "Mésocosme ?",
          "Système expérimental contrôlé représentant une partie d’un écosystème."
        ]
      ],
      "glossary": [
        [
          "Thalle",
          "Appareil végétatif des algues."
        ],
        [
          "Crampon",
          "Structure de fixation."
        ],
        [
          "Fucoxanthine",
          "Pigment accessoire caractéristique notamment des algues brunes."
        ],
        [
          "Rhizome",
          "Tige modifiée portant pousses et racines."
        ],
        [
          "Angiosperme",
          "Plante à fleurs."
        ],
        [
          "Herbier marin",
          "Habitat dominé par des plantes marines à fleurs."
        ],
        [
          "Kelp",
          "Grandes algues brunes des laminariales."
        ],
        [
          "Atténuation",
          "Diminution de l’éclairement dans l’eau."
        ],
        [
          "Plasticité",
          "Variation de phénotype en réponse au milieu."
        ],
        [
          "Mésocosme",
          "Dispositif expérimental à échelle intermédiaire."
        ],
        [
          "Recrutement",
          "Arrivée de nouveaux individus dans une population."
        ]
      ],
      "sources": [
        [
          "OpenStax",
          "Biology 2e · Groups of Protists",
          "2018",
          "https://openstax.org/books/biology-2e/pages/23-3-groups-of-protists",
          "Manuel, diversité algale.",
          "anglais",
          "18/12/2026"
        ],
        [
          "OFB",
          "Posidonie (Posidonia oceanica)",
          "s. d.",
          "https://ofb.gouv.fr/especes/posidonie-posidonia-oceanica",
          "Notice et anatomie, lien original.",
          "français",
          "18/12/2026"
        ],
        [
          "NOAA",
          "What is a kelp forest?",
          "s. d.",
          "https://oceanservice.noaa.gov/facts/kelp.html",
          "Habitat de kelp.",
          "anglais",
          "18/12/2026"
        ],
        [
          "OFB",
          "Les herbiers de posidonies",
          "s. d.",
          "https://ofb.gouv.fr/les-herbiers-de-posidonies",
          "Services écologiques.",
          "français",
          "18/12/2026"
        ],
        [
          "Ruiz et al.",
          "Experimental evidence of warming-induced flowering in the Mediterranean seagrass Posidonia oceanica · DOI 10.1016/j.marpolbul.2017.10.037",
          "2018",
          "https://pubmed.ncbi.nlm.nih.gov/29102072/",
          "Étude contrôlée, résumé public.",
          "anglais",
          "18/12/2026"
        ],
        [
          "Communications Earth & Environment",
          "Mass flowering of the seagrass Posidonia oceanica after 2022 record-breaking marine heatwaves, a Pan-Mediterranean study · DOI 10.1038/s43247-026-03631-8",
          "2026",
          "https://www.nature.com/articles/s43247-026-03631-8",
          "Étude régionale ouverte.",
          "anglais",
          "18/12/2026"
        ]
      ],
      "research": "Construire un tableau comparant expérience et enquête régionale : unité d’étude, variable explicative, mesure de réponse, témoins, biais. Proposer un suivi sur trois saisons sans prélèvement.",
      "plan": [
        [
          0,
          "Notions et mécanismes"
        ],
        [
          5,
          "Écologie et applications"
        ],
        [
          8,
          "Documents, enquête et synthèse"
        ]
      ],
      "quiz": [
        "O1. La posidonie est-elle une algue ?",
        [
          "Oui, une algue brune",
          "Non, une plante à fleurs",
          "Oui, une cyanobactérie"
        ],
        1,
        "Elle possède racines, rhizomes, feuilles et fleurs."
      ],
      "assessmentGuide": {
        "quiz": 1,
        "exercise": [
          4,
          7,
          9,
          10
        ],
        "seminar": [
          6,
          8,
          9
        ],
        "rubric": [
          "Exactitude scientifique : 5 points",
          "Mécanismes : 5 points",
          "Analyse des preuves : 4 points",
          "Limites : 3 points",
          "Argumentation : 3 points"
        ],
        "answer": "La floraison peut être une réponse plastique à la température ; une adaptation génétique suppose des changements héréditaires entre générations. L’expérience établit un déclenchement dans ses conditions, l’étude régionale documente l’étendue de la réponse. La croissance réduite empêche de conclure à un bénéfice sans mesures de recrutement, mortalité et persistance. Proposer un suivi répété avec témoins et facteurs environnementaux."
      },
      "correctionAfterAttempt": true,
      "review": "J+1 : définitions ; J+3 : mécanismes ; J+7 : refaire le laboratoire ; J+14 : interpréter les documents ; J+30 : reprendre le séminaire.",
      "revisionQuestions": [
        {
          "kind": "recall",
          "prompt": "O5–O6. Une floraison après chaleur démontre-t-elle une résilience durable ?",
          "answer": "La réponse reproductive n’est pas une preuve de bonne santé à long terme.",
          "notionIds": [],
          "difficulty": "application",
          "remediation": "Relire les sections associées, puis refaire l’exercice."
        }
      ]
    },
    {
      "id": "invertebres",
      "title": "Les invertébrés marins",
      "goal": "Reconnaître les grands embranchements, comparer leurs plans d’organisation et fonctions, expliquer leurs rôles écologiques et interpréter un résultat génomique.",
      "prerequisite": "Cours 2–5 : cellules, parenté évolutive, plancton et producteurs.",
      "campusSpaces": [
        "Laboratoire",
        "Atelier",
        "Cabinet de recherche"
      ],
      "sections": [
        [
          "Introduction et objectifs",
          "Une étoile de mer, une éponge et un poulpe appartiennent au règne animal, mais leurs structures, sens et modes d’alimentation diffèrent profondément. O1 comprendre le caractère pratique du terme invertébrés ; O2 reconnaître les principaux plans d’organisation ; O3 relier structure et fonction ; O4 expliquer leur place dans les habitats ; O5 interpréter une étude génomique ; O6 construire une observation quantifiée. Essentiel : sections 2–8 ; universitaire : documents et atelier ; recherche : séminaire."
        ],
        [
          "Parentés : raisonner en arbre",
          "Les invertébrés sont les animaux dépourvus de colonne vertébrale. Le terme exclut une branche des chordés et ne correspond pas à un groupe monophylétique. Les échinodermes partagent une histoire évolutive plus récente avec les chordés qu’avec les mollusques. [1,2]\n\nLes caractères observables — symétrie, segmentation, enveloppe, cavités, développement des larves — permettent de proposer des identifications. Un arbre de parenté s’appuie aussi sur les caractères moléculaires. Il n’ordonne pas les espèces modernes par degré de perfection : une éponge contemporaine possède une histoire évolutive aussi longue que celle d’un poulpe moderne depuis leur ancêtre commun."
        ],
        [
          "Porifères : filtrer un volume d’eau",
          "Les éponges possèdent des canaux et chambres par lesquels circule l’eau. Les choanocytes, cellules flagellées munies d’une collerette, participent à ce courant et à la capture de particules. Des cellules mobiles assurent notamment la distribution de ressources. Des spicules minéraux ou des fibres de spongine peuvent contribuer au soutien. [1]\n\nL’alimentation dépend du volume d’eau et de la concentration des particules, ainsi que de la taille retenue. La filtration ne se traduit pas par une élimination totale de toutes les substances. À l’échelle de l’habitat, une éponge peut modifier la disponibilité de ressources dissoutes et particulaires."
        ],
        [
          "Cnidaires : polypes et méduses",
          "Les anémones, coraux et méduses possèdent des cnidocytes, cellules spécialisées dans la capture et la défense. Leur organisation est souvent radiaire ; des formes polypes sont fixées, des formes méduses nagent. Certaines lignées alternent ces formes, d’autres non. Les coraux constructeurs de récifs déposent un squelette calcaire ; de nombreux coraux tropicaux vivent avec des symbiotes photosynthétiques. [1]\n\nLe blanchissement peut être associé à la perte de symbiotes ou de pigments lors d’un stress. Un corail blanchi n’est pas nécessairement mort, mais son fonctionnement peut être compromis. Toutes les espèces de coraux ne sont pas tropicales ni dépendantes d’une symbiose photosynthétique."
        ],
        [
          "Mollusques : un plan commun, des fonctions multiples",
          "Un manteau, une masse viscérale et un pied musculaire constituent des repères importants du plan mollusque, modifié selon les lignées. Les bivalves, comme les moules, filtrent des particules ; leur coquille comporte deux valves. Les gastéropodes exploitent des ressources variées, avec ou sans coquille visible. Les céphalopodes possèdent des bras issus de la transformation du pied, un système sensoriel élaboré et, chez beaucoup, des chromatophores contribuant à changer rapidement leur apparence. [1]\n\nLa radula est présente chez de nombreux mollusques, mais absente chez les bivalves. Certains céphalopodes ont une coquille interne ou réduite ; l’absence de coquille externe ne suffit pas à les exclure du groupe. Les adaptations fonctionnelles se comprennent en comparant plusieurs espèces plutôt qu’un seul exemple."
        ],
        [
          "Annélides et arthropodes",
          "Les annélides comprennent de nombreux vers marins segmentés ; certaines espèces fouissent les sédiments, les irriguent ou construisent des tubes. Ces activités peuvent modifier l’oxygénation et les échanges chimiques du sédiment : c’est la bioturbation. Les arthropodes possèdent des appendices articulés et une cuticule nécessitant des mues lors de la croissance. Les crustacés marins incluent copépodes, krill, crevettes, crabes et balanes. [1]\n\nUne balane adulte fixée semble très différente d’une crevette, mais son développement larvaire et ses caractères anatomiques éclairent sa parenté. Les fonctions de locomotion et d’alimentation des appendices varient selon le mode de vie."
        ],
        [
          "Échinodermes et autres formes",
          "Les étoiles de mer, oursins et holothuries sont des échinodermes. Beaucoup possèdent une symétrie pentaradiaire adulte, alors que leurs larves présentent une symétrie bilatérale. Le système aquifère intervient notamment dans la locomotion et l’alimentation via des pieds ambulacraires. Le squelette interne est constitué d’éléments calcaires. [1,2]\n\nLes cténophores, malgré leur apparence gélatineuse, se distinguent des cnidaires notamment par leurs rangées de palettes ciliées. Les tuniciers, souvent filtrants à l’état adulte, sont des chordés non vertébrés. Un inventaire des animaux marins dépasse donc largement les catégories courantes du rivage."
        ],
        [
          "Fonctions écologiques et cycles de vie",
          "Filtration, broutage, prédation, décomposition et bioturbation connectent les organismes aux cycles de matière. Des larves planctoniques peuvent relier des habitats éloignés ; la dispersion dépend des courants, de la durée larvaire et des conditions d’installation. Un adulte sessile peut ainsi avoir un stade mobile.\n\nLa diversité fonctionnelle ne se résume pas au nombre d’espèces. Deux animaux filtrants peuvent retenir des tailles de particules différentes ou vivre dans des zones distinctes. Les changements de communautés peuvent donc modifier les processus même lorsque la richesse spécifique semble stable."
        ],
        [
          "Atlas et identification",
          "Consulter les figures du chapitre 28 d’OpenStax [1] et le registre taxonomique WoRMS [3]. Pour une éponge, une anémone, une moule, un crabe et une étoile de mer, relever trois caractères positifs et un critère d’incertitude. Chercher le nom scientifique accepté et la classification. Un nom commercial ou vernaculaire peut désigner plusieurs espèces ; une photographie de loin ne révèle pas toujours les critères diagnostiques. Les images restent liées à leurs notices originales."
        ],
        [
          "Cabinet de recherche : le génome du poulpe",
          "Albertin et ses collègues ont séquencé et annoté le génome d’Octopus bimaculoides en 2015. L’étude a proposé 33 638 gènes codant des protéines. [4] Ce nombre dépend de la méthode d’assemblage et d’annotation ; il n’est pas une mesure de l’intelligence. Comparer les gènes homologues, leur régulation, leur expression dans les tissus et les caractères anatomo-fonctionnels permet de formuler des hypothèses plus spécifiques.\n\nUn génome ne suffit pas à établir la performance d’un comportement. Pour étudier l’apprentissage, il faudrait des tests reproductibles contrôlant l’expérience antérieure, la motivation et les conditions sensorielles. Lire l’article en distinguant données de séquence, prédictions de gènes et interprétations évolutives."
        ],
        [
          "Laboratoire : filtration simplifiée",
          "Un filtre fictif traverse 2 L d’eau par heure, contenant 100 particules par litre. Si 60 % des particules traversant le filtre sont retenues, on obtient 120 particules par heure, et 480 en quatre heures. Le modèle suppose un apport renouvelé de même concentration, une efficacité constante et aucun rejet. Un animal réel peut ajuster son débit, sélectionner les particules ou interrompre la filtration.\n\nAvec des images, construire une clé de détermination en utilisant des caractères visibles : appendices articulés, deux valves, organisation radiaire et pores. Prévoir une catégorie indéterminée. Ne pas manipuler d’animaux vivants, notamment les organismes urticants, pour compléter l’exercice."
        ],
        [
          "Synthèse",
          "Les invertébrés marins regroupent de nombreuses lignées et fonctions. Leur anatomie, développement et génomes fournissent des indices de parenté et d’adaptation. Ils assurent des transferts de matière, modifient les habitats et participent aux réseaux trophiques. L’identification et la quantification exigent des critères explicites, des échelles et une reconnaissance des limites."
        ]
      ],
      "diagram": [
        "Repères de détermination",
        [
          "Embranchement",
          "Caractère illustratif",
          "Exemple"
        ],
        [
          [
            "Porifères",
            "Canaux et choanocytes",
            "Éponge"
          ],
          [
            "Cnidaires",
            "Cnidocytes",
            "Anémone"
          ],
          [
            "Mollusques",
            "Manteau",
            "Moule"
          ],
          [
            "Annélides",
            "Segmentation",
            "Arénicole"
          ],
          [
            "Arthropodes",
            "Appendices articulés",
            "Crabe"
          ],
          [
            "Échinodermes",
            "Système aquifère",
            "Oursin"
          ]
        ]
      ],
      "dossier": "Examiner les figures du chapitre 28 [1] et les noms acceptés sur WoRMS [3]. Comparer avec le travail génomique d’Albertin [4].",
      "activity": "Un animal filtre 2 L/h dans une eau à 100 particules/L et retient 60 % des particules qui passent. Calcule le nombre retenu en une heure puis en quatre heures. Recommence avec un débit doublé, à concentration et efficacité constantes.\nPourquoi les invertébrés ne constituent-ils pas un clade ? Pourquoi compter les gènes du poulpe ne suffit-il pas pour mesurer son intelligence ?",
      "correction": "En une heure, 2 × 100 = 200 particules passent. Il en reste 200 × 0,60 = 120 capturées. En quatre heures, 120 × 4 = 480.\n\nÀ 4 L/h, 4 × 100 × 0,60 = 240 particules par heure, soit 960 en quatre heures. Le calcul suppose une eau renouvelée et une filtration continue.\n\nLes descendants de l’ancêtre commun des invertébrés incluent aussi les vertébrés. Les exclure rompt la définition du clade. Le décompte des gènes ignore leur expression et l’organisation des réseaux nerveux. Pour étudier l’apprentissage, on pourrait mesurer les progrès à une tâche répétée.",
      "quizItems": [
        [
          "O1. Les invertébrés forment-ils un clade unique ?",
          [
            "Oui",
            "Non, le terme exclut les vertébrés",
            "Oui, uniquement en mer"
          ],
          1,
          "Il s’agit d’un regroupement informel."
        ],
        [
          "O2. Quelles cellules caractérisent les cnidaires ?",
          [
            "Choanocytes",
            "Ostéocytes",
            "Cnidocytes"
          ],
          2,
          "Elles servent notamment à la capture et à la défense."
        ],
        [
          "O3. Quel animal possède des appendices articulés ?",
          [
            "Crabe",
            "Moule",
            "Éponge"
          ],
          0,
          "Les crabes sont des arthropodes."
        ],
        [
          "O4. Quel processus modifie physiquement le sédiment ?",
          [
            "La photosynthèse seule",
            "La bioturbation",
            "L’endothermie"
          ],
          1,
          "Les organismes fouisseurs remanient le fond."
        ],
        [
          "O5–O6. Les 33 638 gènes prédits mesurent-ils directement l’intelligence ?",
          [
            "Oui",
            "Non, l’annotation et les comportements sont distincts",
            "Oui si on compare à un humain"
          ],
          1,
          "Le nombre de gènes ne donne pas une mesure de cognition."
        ]
      ],
      "quizSections": [
        [
          1
        ],
        [
          3
        ],
        [
          5
        ],
        [
          5,
          7
        ],
        [
          9
        ]
      ],
      "seminar": "Pourquoi les invertébrés sont-ils indispensables à l’étude d’un écosystème marin ? Comparer trois embranchements et leurs fonctions, puis discuter le lien entre génome et phénotype avec [4]. 300–450 mots. Barème /20 : Exactitude scientifique : 5 points ; Mécanismes : 5 points ; Analyse des preuves : 4 points ; Limites : 3 points ; Argumentation : 3 points.",
      "seminarCorrection": "Comparer par exemple filtration des éponges, remaniement du sédiment par les annélides et prédation des étoiles. Relier formes, ressources et habitat ; les fonctions diffèrent à l’intérieur des groupes. L’annotation du poulpe renseigne sur son génome, mais pas directement sur ses aptitudes. Les observations et expériences fonctionnelles sont complémentaires.",
      "flashcards": [
        [
          "Porifère ?",
          "Éponge."
        ],
        [
          "Choanocyte ?",
          "Cellule contribuant au courant et à la capture de particules."
        ],
        [
          "Cnidocyte ?",
          "Cellule spécialisée des cnidaires."
        ],
        [
          "Radula ?",
          "Structure de traitement de nourriture chez de nombreux mollusques."
        ],
        [
          "Manteau ?",
          "Tissu caractéristique des mollusques."
        ],
        [
          "Mue ?",
          "Renouvellement de l’enveloppe externe."
        ],
        [
          "Bioturbation ?",
          "Remaniement du sédiment par des organismes."
        ],
        [
          "Pieds ambulacraires ?",
          "Structures du système aquifère des échinodermes."
        ],
        [
          "Sessile ?",
          "Fixé à un substrat."
        ],
        [
          "Annotation génomique ?",
          "Identification et prédiction d’éléments fonctionnels d’un génome."
        ]
      ],
      "glossary": [
        [
          "Embranchement",
          "Rang taxonomique regroupant des classes."
        ],
        [
          "Monophylétique",
          "Comprend un ancêtre commun et tous ses descendants."
        ],
        [
          "Choanocyte",
          "Cellule flagellée à collerette des éponges."
        ],
        [
          "Cnidocyte",
          "Cellule spécialisée des cnidaires."
        ],
        [
          "Polype",
          "Forme corporelle typique de nombreux cnidaires."
        ],
        [
          "Radula",
          "Structure buccale râpeuse de nombreux mollusques."
        ],
        [
          "Manteau",
          "Tissu recouvrant la masse viscérale des mollusques."
        ],
        [
          "Bioturbation",
          "Remaniement biologique des sédiments."
        ],
        [
          "Exosquelette",
          "Structure de soutien externe."
        ],
        [
          "Système aquifère",
          "Système de canaux et pieds ambulacraires des échinodermes."
        ],
        [
          "Annotation",
          "Attribution de caractéristiques à une séquence génomique."
        ]
      ],
      "sources": [
        [
          "OpenStax",
          "Biology 2e · Chapter 28 Summary",
          "2018",
          "https://openstax.org/books/biology-2e/pages/28-chapter-summary",
          "Synthèse des embranchements.",
          "anglais",
          "18/12/2026"
        ],
        [
          "OpenStax",
          "Biology 2e · Chordates",
          "2018",
          "https://openstax.org/books/biology-2e/pages/29-1-chordates",
          "Parentés des deutérostomiens.",
          "anglais",
          "18/12/2026"
        ],
        [
          "WoRMS",
          "World Register of Marine Species",
          "s. d.",
          "https://marinespecies.org/about.php",
          "Registre taxonomique expert.",
          "anglais",
          "18/12/2026"
        ],
        [
          "Albertin et al.",
          "The octopus genome and the evolution of cephalopod neural and morphological novelties · Nature 524, 220–224 · DOI 10.1038/nature14668",
          "2015",
          "https://www.nature.com/articles/nature14668",
          "Étude primaire, annotation génomique.",
          "anglais",
          "18/12/2026"
        ],
        [
          "BCcampus · BC Introductory Biology Majors",
          "Chapter 28 – Invertebrates, section 28.3",
          "s. d.",
          "https://pressbooks.bccampus.ca/bcbiomajors1e/chapter/chapter-28-invertebrates/",
          "Manuel en cours d’édition. Comparer les structures des mollusques, en particulier la cavité du manteau et les branchies des bivalves.",
          "anglais",
          "19/12/2026"
        ]
      ],
      "research": "Choisir trois espèces sur WoRMS et justifier leur classification à partir de documents. Pour le poulpe, formuler une hypothèse reliant expression d’un gène et tissu, puis indiquer une autre expérience nécessaire.",
      "plan": [
        [
          0,
          "Notions et mécanismes"
        ],
        [
          5,
          "Écologie et applications"
        ],
        [
          8,
          "Documents, enquête et synthèse"
        ]
      ],
      "quiz": [
        "O1. Les invertébrés forment-ils un clade unique ?",
        [
          "Oui",
          "Non, le terme exclut les vertébrés",
          "Oui, uniquement en mer"
        ],
        1,
        "Il s’agit d’un regroupement informel."
      ],
      "assessmentGuide": {
        "quiz": 1,
        "exercise": [
          1,
          2,
          9,
          10
        ],
        "seminar": [
          6,
          8,
          9
        ],
        "rubric": [
          "Exactitude scientifique : 5 points",
          "Mécanismes : 5 points",
          "Analyse des preuves : 4 points",
          "Limites : 3 points",
          "Argumentation : 3 points"
        ],
        "answer": "Comparer par exemple filtration des éponges, remaniement du sédiment par les annélides et prédation des étoiles. Relier formes, ressources et habitat ; les fonctions diffèrent à l’intérieur des groupes. L’annotation du poulpe renseigne sur son génome, mais pas directement sur ses aptitudes. Les observations et expériences fonctionnelles sont complémentaires."
      },
      "correctionAfterAttempt": true,
      "review": "J+1 : définitions ; J+3 : mécanismes ; J+7 : refaire le laboratoire ; J+14 : interpréter les documents ; J+30 : reprendre le séminaire.",
      "revisionQuestions": [
        {
          "kind": "recall",
          "prompt": "O5–O6. Les 33 638 gènes prédits mesurent-ils directement l’intelligence ?",
          "answer": "Le nombre de gènes ne donne pas une mesure de cognition.",
          "notionIds": [],
          "difficulty": "application",
          "remediation": "Relire les sections associées, puis refaire l’exercice."
        }
      ]
    },
    {
      "id": "poissons-vertebres",
      "title": "Les poissons et les vertébrés marins",
      "goal": "Comparer les grands groupes de vertébrés, expliquer respiration, flottabilité et osmorégulation, analyser les adaptations et les méthodes de suivi.",
      "prerequisite": "Cours 1–6 : milieu physique, évolution, cellule, plancton et plans d’organisation animaux.",
      "campusSpaces": [
        "Laboratoire",
        "Atelier",
        "Cabinet de recherche"
      ],
      "sections": [
        [
          "Introduction et objectifs",
          "Un hippocampe, un requin et un dauphin traversent l’eau de façons différentes. Leurs ressemblances fonctionnelles peuvent masquer des parentés éloignées. O1 distinguer les groupes de vertébrés marins ; O2 expliquer les échanges gazeux et hydrominéraux ; O3 relier locomotion et flottabilité ; O4 comparer les stratégies thermiques ; O5 interpréter des études de suivi ; O6 réaliser une estimation quantitative avec ses limites. Essentiel : sections 2–8 ; universitaire : documents et laboratoire ; recherche : séminaire."
        ],
        [
          "Poissons et parentés évolutives",
          "Les poissons comprennent des vertébrés sans mâchoires (lamproies, myxines), des chondrichthyens (requins, raies, chimères) et diverses lignées de poissons osseux. Le mot poisson au sens usuel exclut les tétrapodes, qui descendent pourtant d’une lignée de vertébrés à nageoires charnues. Il ne faut donc pas le considérer comme un clade excluant naturellement les tétrapodes. [1,2]\n\nLes poissons osseux comprennent les actinoptérygiens, dont la plupart des espèces familières, et les sarcoptérygiens. La plupart des requins ont un squelette cartilagineux, souvent minéralisé. La présence d’un squelette cartilagineux ne signifie pas que l’espèce a évolué moins longtemps."
        ],
        [
          "Respirer dans l’eau ou à l’air",
          "Chez la plupart des poissons, les branchies réalisent les échanges entre l’eau et le sang à travers de fines surfaces. Des gradients de concentration favorisent la diffusion de l’oxygène, et les flux opposés de l’eau et du sang permettent souvent de maintenir ce gradient sur une grande partie de la surface. La température, le débit d’eau et la disponibilité en oxygène influencent les échanges. [1]\n\nLes mammifères marins, les tortues et les oiseaux respirent de l’air grâce à des poumons ; ils doivent revenir à la surface. Les capacités de plongée dépendent de réserves d’oxygène, du métabolisme et d’une régulation physiologique. Une nage efficace n’implique pas une respiration branchiale."
        ],
        [
          "Équilibre hydrominéral",
          "Dans la mer, les fluides internes de nombreux poissons osseux sont moins concentrés en solutés que l’eau ambiante : ils tendent à perdre de l’eau et à gagner des ions. Ils compensent notamment en buvant, en absorbant l’eau dans l’intestin et en éliminant une partie des sels par les branchies ; les reins participent à la régulation. Les chondrichthyens marins utilisent notamment l’urée et d’autres osmolytes pour maintenir une osmolarité relativement proche de celle du milieu. Les mécanismes ne sont pas identiques chez toutes les espèces.\n\nLes poissons euryhalins peuvent tolérer une plage de salinité grâce à des ajustements. Un saumon migrateur change progressivement les mécanismes de transport des ions ; la transition exige une régulation, pas une simple égalisation passive."
        ],
        [
          "Flottabilité, locomotion et perception",
          "La poussée d’Archimède dépend du volume d’eau déplacé et de sa masse volumique. De nombreux poissons osseux ajustent leur flottabilité grâce à une vessie gazeuse ; d’autres en sont dépourvus. Les requins n’ont pas de vessie natatoire, mais utilisent notamment leur foie riche en lipides, la forme du corps et des forces hydrodynamiques. [1]\n\nLes muscles et nageoires assurent propulsion et stabilisation. La ligne latérale détecte les mouvements locaux de l’eau ; la vision et l’olfaction varient selon le mode de vie. Certains poissons cartilagineux détectent de faibles champs électriques. Ces capacités correspondent à des contraintes sensorielles et écologiques, non à une hiérarchie universelle."
        ],
        [
          "Reproduction et stratégies de vie",
          "Certains poissons pondent des œufs en grand nombre dont une faible proportion atteint l’âge adulte ; d’autres protègent une ponte, portent des embryons ou mettent bas. L’hippocampe mâle incube les œufs dans une poche spécialisée. Les stratégies illustrent des compromis entre investissement parental et production de descendants, sans règle simple indépendante du contexte.\n\nLa croissance, l’âge à maturité et la survie déterminent la dynamique d’une population. Une diminution des adultes reproducteurs ou la dégradation des habitats de juvéniles peut réduire le renouvellement. Il faut donc étudier les classes d’âge et non seulement l’abondance totale."
        ],
        [
          "Autres vertébrés marins",
          "Les cétacés sont des mammifères, dont certains filtrent des proies grâce à des fanons et d’autres capturent des animaux à l’aide de dents. Les pinnipèdes se nourrissent en mer et utilisent souvent la terre ou la glace pour certaines étapes de vie. Les tortues marines respirent à l’air et déposent leurs œufs à terre. Les oiseaux marins combinent diverses techniques de déplacement et de capture. [2]\n\nL’évolution convergente explique des silhouettes hydrodynamiques semblables chez requins, thons et dauphins, malgré leurs parentés distinctes. Les membres antérieurs du dauphin dérivent du plan des tétrapodes ; les nageoires des requins ont une autre histoire."
        ],
        [
          "Thermorégulation et déplacements",
          "La plupart des poissons dépendent fortement de la température du milieu. Certains thons et requins possèdent des échangeurs vasculaires à contre-courant qui réduisent les pertes de chaleur métabolique et maintiennent certains muscles plus chauds que l’eau. Il s’agit d’une endothermie régionale, non d’une température uniforme de tout l’animal. [4]\n\nDans une comparaison de données de suivi publiée en 2015, les poissons capables de réchauffer le muscle rouge présentaient des vitesses de croisière et des distances migratoires annuelles maximales deux à trois fois plus grandes d’après des modèles tenant compte des parentés. Ce résultat comparatif ne démontre pas qu’un changement de température musculaire chez un individu provoquerait ce même facteur. Les coûts énergétiques et la taille doivent aussi être envisagés."
        ],
        [
          "Atlas et documents",
          "Comparer les figures anatomiques d’OpenStax [1,2] : branchies, nageoires, squelette et silhouette. Décrire ce que montre l’image et ce qui exige une information physiologique. Dans les documents de suivi [3,4], distinguer image de reconnaissance d’un individu, trajectoire de suivi et estimation statistique. Ne pas déduire une vitesse réelle d’une illustration sans échelle et durée."
        ],
        [
          "Cabinet de recherche : photo-identification",
          "Correia et ses collègues ont testé un outil de reconnaissance des motifs de Hippocampus guttulatus. Le test contrôlé concernait 51 adultes et 55 juvéniles ; les correspondances positives atteignaient respectivement 86,3 % et 83,6 %. Un suivi de terrain dans la lagune de Ria Formosa a analysé 980 photographies. [3] L’étude établit l’intérêt de cette méthode pour suivre d’une année à l’autre des animaux âgés d’au moins six mois.\n\nLes pourcentages ne sont pas des taux de survie. Une non-reconnaissance peut provenir d’un motif changeant ou d’une photo insuffisante. Le suivi non invasif réduit certaines perturbations liées au marquage, mais la probabilité de détection et d’identification demeure imparfaite. Le modèle proposé ci-dessous n’est pas une estimation publiée par cette équipe."
        ],
        [
          "Laboratoire : population fictive",
          "Lors d'une première observation, on reconnaît 40 individus. Lors d’une deuxième, 50 sont observés, dont 10 déjà reconnus. Sous les hypothèses fortes d’une population fermée, de détections équiprobables, de mélange des individus et d’identifications correctes, l’estimateur simple de Lincoln-Petersen donne N≈40×50/10=200 individus. Si 20 sont retrouvés, N≈100. Pour zéro recapture l’estimateur n’est pas défini.\n\nLa comparaison montre la sensibilité de l’estimation aux recaptures. De faibles effectifs sont également associés à une grande incertitude ; des méthodes corrigées et des suivis répétés sont préférables en recherche. Aucun animal ne doit être capturé ou manipulé pour réaliser ce calcul."
        ],
        [
          "Synthèse",
          "Les vertébrés marins présentent des origines et des stratégies physiologiques diverses. Respirer, maintenir un équilibre interne et se déplacer dans l’eau imposent des compromis. La photo-identification et la télémétrie permettent d’étudier ces organismes mais requièrent des méthodes et hypothèses explicites ; ne pas confondre association, mesure et causalité."
        ]
      ],
      "diagram": [
        "Diversité des vertébrés",
        [
          "Groupe",
          "Exemple",
          "Respiration principale"
        ],
        [
          [
            "Chondrichthyens",
            "Requin",
            "Branchies"
          ],
          [
            "Actinoptérygiens",
            "Hippocampe",
            "Branchies"
          ],
          [
            "Mammifères",
            "Dauphin",
            "Poumons"
          ],
          [
            "Reptiles",
            "Tortue marine",
            "Poumons"
          ],
          [
            "Oiseaux",
            "Manchot",
            "Poumons"
          ]
        ]
      ],
      "dossier": "Examiner les figures anatomiques [1,2], le résumé de l’étude de reconnaissance photographique [3] et les résultats comparatifs de suivi [4].",
      "activity": "On distingue 40 animaux sur une première série de photos et 50 sur une seconde. Dix sont communs aux deux séries. Estime l’effectif total N, puis refais le calcul avec 20 et avec zéro individu commun. Indique deux sources de biais.\nDans l’étude de Watanabe et ses collègues (source 4), les espèces qui réchauffent leurs muscles rouges ont des vitesses de croisière et des distances maximales de migration annuelle deux à trois fois plus grandes que les autres. Pourquoi ce facteur ne prédit-il pas l’effet d’un réchauffement musculaire chez un seul poisson ?",
      "correction": "10/50 = 0,20. Si les 40 premiers représentent environ 20 % de la population, N ≈ 40/0,20 = 200. Avec 20 retrouvailles, 20/50 = 0,40 et N ≈ 40/0,40 = 100.\n\nAvec zéro retrouvaille, la division par zéro est impossible. Cet estimateur ne donne aucune valeur finie. Un motif mal reconnu peut faire manquer des retrouvailles et gonfler N. Des animaux faciles à voir aux deux visites peuvent au contraire accroître le chevauchement et diminuer N.\n\nL’étude compare des espèces différentes, même après prise en compte de leur parenté. Taille et physiologie peuvent aussi différer. On n’a pas manipulé la seule température musculaire chez le même poisson.",
      "quizItems": [
        [
          "O1. Quel animal est un mammifère ?",
          [
            "Thon",
            "Dauphin",
            "Requin"
          ],
          1,
          "Il possède notamment poumons et lactation."
        ],
        [
          "O2. Les branchies réalisent principalement ?",
          [
            "La formation des os",
            "La production de graines",
            "Des échanges gazeux et des fonctions ioniques"
          ],
          2,
          "Leurs surfaces assurent des échanges avec l’eau."
        ],
        [
          "O3. Tous les poissons ont-ils une vessie natatoire ?",
          [
            "Non",
            "Oui",
            "Uniquement les requins"
          ],
          0,
          "Les requins n’en ont pas et certains poissons osseux non plus."
        ],
        [
          "O4. Qu’est-ce que l’endothermie régionale ?",
          [
            "Une température identique dans tous les tissus",
            "Le maintien de certaines régions plus chaudes que l’eau",
            "Une absence de métabolisme"
          ],
          1,
          "Les échangeurs permettent une rétention locale de chaleur."
        ],
        [
          "O5–O6. 40×50 avec 10 recaptures donne ?",
          [
            "20",
            "500",
            "200 individus estimés sous hypothèses"
          ],
          2,
          "N=40×50/10 ; il s’agit d’une estimation, pas d’un comptage exhaustif."
        ]
      ],
      "quizSections": [
        [
          1,
          6
        ],
        [
          2,
          3
        ],
        [
          4
        ],
        [
          7
        ],
        [
          9,
          10
        ]
      ],
      "seminar": "Comment suivre une population de poissons sans prélèvements destructifs ? Comparer photo-identification et données de suivi ; préciser les objectifs, hypothèses, incertitudes et intérêt écologique. 300–450 mots. Barème /20 : Exactitude scientifique : 5 points ; Mécanismes : 5 points ; Analyse des preuves : 4 points ; Limites : 3 points ; Argumentation : 3 points.",
      "seminarCorrection": "La reconnaissance de motifs renseigne sur les réobservations et parfois l’abondance sous hypothèses ; la télémétrie renseigne notamment sur les déplacements, avec contraintes propres aux dispositifs. L’expérience Correia quantifie la reconnaissance, pas la survie. Les probabilités de détection, les animaux non observés et la durée du suivi doivent être discutés. Adapter la méthode à la question et éviter les interventions inutiles.",
      "flashcards": [
        [
          "Chondrichthyens ?",
          "Requins, raies et chimères."
        ],
        [
          "Actinoptérygiens ?",
          "Poissons à nageoires rayonnées."
        ],
        [
          "Branchies ?",
          "Surface d’échanges avec l’eau."
        ],
        [
          "Contre-courant ?",
          "Flux en sens opposés."
        ],
        [
          "Osmorégulation ?",
          "Maintien de l’équilibre eau-solutés."
        ],
        [
          "Vessie natatoire ?",
          "Organe gazeux contribuant à la flottabilité."
        ],
        [
          "Ligne latérale ?",
          "Perception des mouvements locaux de l’eau."
        ],
        [
          "Endothermie régionale ?",
          "Maintien local de chaleur métabolique."
        ],
        [
          "Photo-identification ?",
          "Reconnaissance d’individus par leurs caractères visibles."
        ],
        [
          "Zéro recapture ?",
          "Estimateur simple non défini."
        ]
      ],
      "glossary": [
        [
          "Chondrichthyen",
          "Vertébré à squelette principalement cartilagineux."
        ],
        [
          "Actinoptérygien",
          "Vertébré à nageoires rayonnées."
        ],
        [
          "Branchie",
          "Organe d’échanges avec le milieu aquatique."
        ],
        [
          "Osmorégulation",
          "Régulation des concentrations en eau et solutés."
        ],
        [
          "Euryhalin",
          "Tolérant des salinités variées."
        ],
        [
          "Flottabilité",
          "Équilibre entre poids et poussée du fluide."
        ],
        [
          "Ligne latérale",
          "Système sensoriel des poissons et de certaines larves aquatiques."
        ],
        [
          "Endothermie régionale",
          "Chaleur métabolique conservée dans certaines régions corporelles."
        ],
        [
          "Télémétrie",
          "Collecte à distance de mesures."
        ],
        [
          "Capture-recapture",
          "Méthode d’estimation fondée sur observations répétées."
        ],
        [
          "Détection",
          "Probabilité d’observer un individu présent."
        ]
      ],
      "sources": [
        [
          "OpenStax",
          "Biology · Fishes",
          "2016",
          "https://openstax.org/books/biology/pages/29-2-fishes",
          "Anatomie et classification.",
          "anglais",
          "18/12/2026"
        ],
        [
          "OpenStax",
          "Concepts of Biology · Vertebrates",
          "2013",
          "https://openstax.org/books/concepts-biology/pages/15-6-vertebrates",
          "Diversité des vertébrés.",
          "anglais",
          "18/12/2026"
        ],
        [
          "Correia et al.",
          "The use of a non-invasive tool for capture-recapture studies on a seahorse Hippocampus guttulatus population · DOI 10.1111/jfb.12304",
          "2014",
          "https://pubmed.ncbi.nlm.nih.gov/24502668/",
          "Étude primaire, résumé public.",
          "anglais",
          "18/12/2026"
        ],
        [
          "Watanabe et al.",
          "Comparative analyses of animal-tracking data reveal ecological significance of endothermy in fishes · DOI 10.1073/pnas.1500316112",
          "2015",
          "https://pmc.ncbi.nlm.nih.gov/articles/PMC4434765/",
          "Comparaison phylogénétique, texte ouvert.",
          "anglais",
          "18/12/2026"
        ]
      ],
      "research": "Proposer une enquête photographique répétée sur un habitat : unités, saison, reconnaissance à l’aveugle, taux de faux positifs et limites. Comparer à un suivi de déplacements et justifier le choix.",
      "plan": [
        [
          0,
          "Notions et mécanismes"
        ],
        [
          5,
          "Écologie et applications"
        ],
        [
          8,
          "Documents, enquête et synthèse"
        ]
      ],
      "quiz": [
        "O1. Quel animal est un mammifère ?",
        [
          "Thon",
          "Dauphin",
          "Requin"
        ],
        1,
        "Il possède notamment poumons et lactation."
      ],
      "assessmentGuide": {
        "quiz": 1,
        "exercise": [
          7,
          9,
          10
        ],
        "seminar": [
          6,
          8,
          9
        ],
        "rubric": [
          "Exactitude scientifique : 5 points",
          "Mécanismes : 5 points",
          "Analyse des preuves : 4 points",
          "Limites : 3 points",
          "Argumentation : 3 points"
        ],
        "answer": "La reconnaissance de motifs renseigne sur les réobservations et parfois l’abondance sous hypothèses ; la télémétrie renseigne notamment sur les déplacements, avec contraintes propres aux dispositifs. L’expérience Correia quantifie la reconnaissance, pas la survie. Les probabilités de détection, les animaux non observés et la durée du suivi doivent être discutés. Adapter la méthode à la question et éviter les interventions inutiles."
      },
      "correctionAfterAttempt": true,
      "review": "J+1 : définitions ; J+3 : mécanismes ; J+7 : refaire le laboratoire ; J+14 : interpréter les documents ; J+30 : reprendre le séminaire.",
      "revisionQuestions": [
        {
          "kind": "recall",
          "prompt": "O5–O6. 40×50 avec 10 recaptures donne ?",
          "answer": "N=40×50/10 ; il s’agit d’une estimation, pas d’un comptage exhaustif.",
          "notionIds": [],
          "difficulty": "application",
          "remediation": "Relire les sections associées, puis refaire l’exercice."
        }
      ]
    },
    {
      "id": "reseaux-trophiques",
      "title": "Les réseaux trophiques marins",
      "goal": "Construire un réseau alimentaire, analyser la circulation de matière et d’énergie, calculer une position trophique et interpréter des cascades et données isotopiques.",
      "prerequisite": "Cours 1–7 : production primaire, plancton, herbiers, invertébrés et vertébrés.",
      "campusSpaces": [
        "Laboratoire",
        "Atelier",
        "Cabinet de recherche"
      ],
      "sections": [
        [
          "Introduction et objectifs",
          "Un poisson peut consommer plusieurs proies et subir plusieurs prédateurs ; le même animal peut changer de régime au cours de sa vie. Un réseau trophique est donc plus informatif qu’une chaîne linéaire isolée. O1 tracer des relations alimentaires ; O2 distinguer flux d’énergie et cycle de matière ; O3 calculer un transfert et une position trophique ; O4 expliquer une cascade ; O5 interpréter des estimations isotopiques ; O6 évaluer la solidité d’une hypothèse. Essentiel : sections 2–8 ; universitaire : calculs et documents ; recherche : séminaire."
        ],
        [
          "Producteurs, consommateurs, décomposeurs",
          "La plupart des réseaux marins utilisent l’énergie issue de la photosynthèse du phytoplancton ou des producteurs benthiques. Dans certains milieux, des microorganismes utilisent des réactions chimiques comme source d’énergie pour fixer le carbone : la chimiosynthèse. Les consommateurs obtiennent matière et énergie en exploitant d’autres organismes ou leurs produits. Les décomposeurs transforment la matière organique morte et contribuent au recyclage des éléments. [1]\n\nLes termes décrivent des fonctions, pas des groupes de parenté. Les producteurs, consommateurs et microorganismes sont eux-mêmes des êtres vivants qui respirent ou utilisent des voies métaboliques. Les nutriments minéraux recyclés peuvent être de nouveau assimilés."
        ],
        [
          "Lire et construire un réseau",
          "Adoptons une convention : une flèche va de la ressource vers son consommateur, dans le sens du transfert de matière et d’énergie. Chaîne fictive : phytoplancton → copépode → hareng → prédateur piscivore. Ajouter des flèches depuis le microphytobenthos vers un mollusque brouteur, les particules vers des filtreurs, le détritus vers des détritivores. Les consommateurs ne sont pas attachés à une seule chaîne.\n\nLa fréquence de consommation et la contribution énergétique des proies ne sont pas équivalentes. Une proie rare mais riche peut fournir une part importante des ressources. Dans un réseau empirique, il faut préciser la saison, la classe de taille et les habitats étudiés."
        ],
        [
          "Les positions trophiques",
          "Par convention, les producteurs sont au niveau trophique 1 ; un consommateur se nourrissant exclusivement de producteurs est au niveau 2, et un consommateur qui mange exclusivement celui-ci au niveau 3. Pour un régime mixte, la position trophique d’un consommateur est 1 + la moyenne pondérée des positions de ses ressources. Supposons un régime fictif constitué par contribution assimilée de 70 % de ressources de niveau 2 et 30 % de niveau 3 : PT=1+0,7×2+0,3×3=3,3.\n\nLa position peut évoluer au cours de la vie ou entre saisons. Une valeur décimale ne représente pas un rang fixe ou une efficacité supérieure. Les mesures reposent sur des hypothèses et des méthodes d’estimation."
        ],
        [
          "Énergie et biomasse",
          "La production primaire brute mesure l’énergie ou le carbone fixé avant déduction de la respiration des producteurs. La production primaire nette est la part restante après leur respiration. Une fraction seulement de cette production est incorporée dans la production des consommateurs ; une autre sert au métabolisme ou alimente les déchets et détritus. [1]\n\nDans un modèle fictif de transfert à 10 % par niveau, 10 000 kJ de production primaire nette par m² et par an donnent 1 000, 100 puis 10 kJ aux trois niveaux de consommateurs. Dix pour cent est une hypothèse pédagogique, non une constante écologique. Les pyramides de flux énergétique sur une période et de biomasse instantanée sont différentes : une biomasse de phytoplancton faible mais renouvelée rapidement peut soutenir une biomasse de consommateurs plus élevée à un instant donné."
        ],
        [
          "Boucle microbienne et réseaux détritiques",
          "La matière organique ne circule pas seulement par prédation directe. Les sécrétions, particules, cadavres et pelotes fécales alimentent des réseaux microbiens et détritiques. Les bactéries peuvent incorporer du carbone dissous puis être consommées, tandis que certains organismes décomposent et reminéralisent la matière.\n\nLes réseaux benthiques utilisent aussi des apports du milieu pélagique. Une diminution des producteurs d’un habitat peut toucher un autre habitat par l’intermédiaire du transport de particules. La matière se recycle partiellement, alors que le maintien des processus exige un apport continu d’énergie."
        ],
        [
          "Contrôles ascendants et descendants",
          "Un contrôle ascendant (bottom-up) désigne des effets liés aux ressources disponibles : nutriments, lumière ou production des organismes de base. Un contrôle descendant (top-down) décrit les effets de consommateurs sur les organismes qu’ils exploitent et parfois indirectement sur d’autres niveaux. Une cascade trophique suppose la propagation d’effets à plusieurs niveaux.\n\nUne loutre de mer peut réduire l’abondance d’oursins, limitant leur broutage des kelps. Le signe indirect de l’effet sur le kelp est alors positif. Ce modèle ne signifie pas que les oursins disparaissent ni que les kelps répondent indépendamment de la température, des tempêtes ou du recrutement."
        ],
        [
          "Mesurer les régimes alimentaires",
          "L’analyse des contenus digestifs donne une indication des proies récemment consommées, mais certains tissus sont digérés plus rapidement ou difficiles à identifier. Les rapports isotopiques stables, notamment de l’azote, permettent d’estimer certaines composantes de l’alimentation intégrées sur une durée liée au tissu. Les valeurs d’isotopes du carbone contribuent souvent à étudier les sources de matière organique. [2]\n\nL’enrichissement isotopique dépend du tissu, du métabolisme, de la ligne de base et des hypothèses de calcul. Des analyses ciblant les acides aminés peuvent comparer des molécules dont le signal répond différemment aux transferts trophiques. Il ne faut pas convertir une valeur isotopique brute en position exacte sans modèle et sans références."
        ],
        [
          "Document authentique : la mer des Wadden",
          "Le tableau 1 de l’article de Frontiers in Ecology and Evolution (2022) [2] fournit des positions trophiques estimées à partir de l’azote des acides aminés, distinctes des positions dérivées des contenus digestifs. L’extrait pédagogique ci-dessous reprend six moyennes, leurs erreurs standards (ES) et les effectifs. Les noms scientifiques facilitent la vérification. Arenicola marina : 2,1 (ES 0,1 ; n=14) ; Cerastoderma edule : 2,2 (0,1 ; 21) ; Balanus crenatus : 2,4 (0,2 ; 13) ; Carcinus maenas : 3,2 (0,1 ; 18) ; Clupea harengus : 3,4 (0,0 ; 10) ; Chrysaora hysoscella : 3,5 (0,1 ; 8).\n\nL’ES de 0,0 du hareng est arrondie dans le tableau publié et ne signifie pas absence de variation. La différence de moyenne entre méduse et hareng est 0,1 ; ces données seules ne démontrent pas une différence statistiquement significative. L’effectif est un nombre d’observations de l’étude, non l’abondance de l’espèce en mer."
        ],
        [
          "Cabinet de recherche : les loutres et les kelps",
          "Estes et Duggins (1995) ont comparé la structure des communautés de kelps en Alaska en relation avec la présence de loutres. L’ensemble des observations soutient le mécanisme de cascade par prédation sur les brouteurs, mais les modalités de récupération varient selon les régions et les dynamiques de recrutement des oursins. [3]\n\nUn suivi temporel avant et après le retour de loutres, associé à des sites comparables ne connaissant pas encore ce changement, permettrait de mieux séparer les effets de la prédation des conditions physiques. L’ampleur exacte d’une cascade dans un autre océan ne se déduit pas de cette étude. Des modèles peuvent aider à formuler une prédiction réfutable, mais doivent être calibrés sur des données locales."
        ],
        [
          "Laboratoire : flux et régimes",
          "Avec une production initiale de 10 000 kJ/m²/an, comparer des efficacités fictives constantes de 10 %, 15 % et 20 %. Au troisième transfert, le modèle donne respectivement 10, 33,75 et 80 kJ/m²/an. Expliquer pourquoi la variation d’efficacité est amplifiée par les transferts successifs. Les résultats représentent des productions modélisées, non des biomasses ni des quantités de poissons à pêcher.\n\nFaire ensuite varier la part de proies de niveau 3 dans un régime composé uniquement de proies de niveau 2 ou 3 : de 0 à 100 %, la position trophique estimée du consommateur varie de 3 à 4. Comparer les résultats au tableau de Wadden sans chercher à déduire le régime exact de chaque organisme à partir d’une seule moyenne."
        ],
        [
          "Synthèse",
          "Les réseaux trophiques relient les habitats et les cycles biogéochimiques. Les flux d’énergie se réduisent au fil des transferts et les matériaux circulent ou sont exportés. Les positions trophiques et cascades sont des outils explicatifs soumis à des hypothèses et à la variabilité. Isotopes, observations alimentaires et suivis écologiques fournissent des preuves complémentaires."
        ]
      ],
      "diagram": [
        "Mer des Wadden · position trophique estimée par acides aminés (tableau 1 de [2])",
        [
          "Espèce",
          "Moyenne",
          "ES",
          "n"
        ],
        [
          [
            "Arenicola marina",
            "2,1",
            "0,1",
            "14"
          ],
          [
            "Cerastoderma edule",
            "2,2",
            "0,1",
            "21"
          ],
          [
            "Balanus crenatus",
            "2,4",
            "0,2",
            "13"
          ],
          [
            "Carcinus maenas",
            "3,2",
            "0,1",
            "18"
          ],
          [
            "Clupea harengus",
            "3,4",
            "0,0 (arrondi)",
            "10"
          ],
          [
            "Chrysaora hysoscella",
            "3,5",
            "0,1",
            "8"
          ]
        ]
      ],
      "dossier": "Lire le tableau 1 de [2] en distinguant estimations isotopiques et contenus digestifs. Examiner les observations de cascade de [3]. Tracer le réseau avec une convention de flèche explicite.",
      "activity": "Une production initiale de 10 000 kJ/m²/an est transférée à 10 % par étape. Calcule la production après chacun des trois transferts. Un consommateur assimile 70 % de ressources de niveau 2 et 30 % de niveau 3. Calcule sa position trophique PT.\nMer des Wadden, tableau 1 de la source 2. Hareng (Clupea harengus) : moyenne 3,4, ES 0,0, n = 10. Méduse (Chrysaora hysoscella) : moyenne 3,5, ES 0,1, n = 8. Soustrais la moyenne du hareng à celle de la méduse et interprète les erreurs standards.\nLa loutre mange les oursins qui broutent les kelps. Trace les effets de la loutre sur les oursins, puis des oursins sur les kelps, avec leur signe. Déduis l’effet indirect attendu de la loutre sur les kelps.",
      "correction": "Après chaque transfert, multiplie par 0,10. On passe de 10 000 à 1 000, puis à 100 et enfin à 10 kJ/m²/an.\n\nLes ressources ont pour moyenne 0,70 × 2 + 0,30 × 3 = 2,3. Le consommateur occupe une position de plus, soit 3,3.\n\nMéduse moins hareng : 3,5 − 3,4 = 0,1. Les ES renseignent sur la précision des moyennes. La valeur 0,0 est arrondie. Ce seul écart ne démontre pas une différence statistiquement significative.\n\nDavantage de loutres peut réduire les oursins (−). Davantage d’oursins réduit les kelps (−). En diminuant le broutage, la loutre favorise donc indirectement les kelps (+), toutes choses égales par ailleurs.",
      "quizItems": [
        [
          "O1. Dans la convention du cours, une flèche alimentaire va ?",
          [
            "Du prédateur vers sa proie",
            "De la ressource vers le consommateur",
            "Du plus grand au plus petit"
          ],
          1,
          "Elle suit le transfert d’énergie et de matière."
        ],
        [
          "O2–O3. 10 000 kJ avec 10 % à chaque transfert : après trois transferts ?",
          [
            "100",
            "1 000",
            "10"
          ],
          2,
          "10 000×0,1³=10."
        ],
        [
          "O3. 70 % de proies PT 2, 30 % PT 3 : PT du prédateur ?",
          [
            "3,3",
            "2,3",
            "4"
          ],
          0,
          "1 + 0,7×2 + 0,3×3."
        ],
        [
          "O4. Si les loutres réduisent le broutage des oursins ?",
          [
            "Les kelps doivent tous disparaître",
            "Les kelps peuvent se développer davantage",
            "Il n’existe aucun effet indirect"
          ],
          1,
          "Le mécanisme de cascade peut favoriser les kelps."
        ],
        [
          "O5–O6. Une ES publiée 0,0 prouve-t-elle une absence de variation ?",
          [
            "Oui",
            "Non, elle peut résulter de l’arrondi",
            "Oui si n=10"
          ],
          1,
          "La précision de publication ne signifie pas certitude absolue."
        ]
      ],
      "quizSections": [
        [
          2
        ],
        [
          4,
          10
        ],
        [
          3
        ],
        [
          6,
          9
        ],
        [
          7,
          8
        ]
      ],
      "seminar": "À partir de [2,3], discuter si la disparition d’un prédateur suffit à prédire la transformation d’un réseau trophique marin. Mobiliser flux, contrôle ascendant et descendant, données quantitatives et limites. 300–450 mots. Barème /20 : Exactitude scientifique : 5 points ; Mécanismes : 5 points ; Analyse des preuves : 4 points ; Limites : 3 points ; Argumentation : 3 points.",
      "seminarCorrection": "Le retrait d’un prédateur peut provoquer une cascade via ses proies, comme le mécanisme étudié en Alaska. L’intensité varie avec le contexte et les ressources. Les positions trophiques de Wadden renseignent sur l’intégration des régimes, non les signes et amplitudes de toutes les interactions. Des données temporelles, des mesures de ressources et des comparaisons de sites permettent de tester la prédiction.",
      "flashcards": [
        [
          "Producteur primaire ?",
          "Organisme fixant du carbone inorganique grâce à une source d’énergie."
        ],
        [
          "Flèche du cours ?",
          "Ressource vers consommateur."
        ],
        [
          "Position d’un producteur ?",
          "1."
        ],
        [
          "Régime mixte ?",
          "Position 1 + moyenne pondérée des ressources."
        ],
        [
          "10 % universel ?",
          "Non."
        ],
        [
          "Biomasse instantanée ?",
          "Stock à un moment donné."
        ],
        [
          "Contrôle ascendant ?",
          "Influence des ressources."
        ],
        [
          "Contrôle descendant ?",
          "Influence des consommateurs."
        ],
        [
          "Cascade ?",
          "Propagation d’effets entre niveaux."
        ],
        [
          "ES 0,0 ?",
          "Peut résulter de l’arrondi."
        ]
      ],
      "glossary": [
        [
          "Réseau trophique",
          "Ensemble de relations alimentaires."
        ],
        [
          "Production primaire nette",
          "Production brute moins respiration des producteurs."
        ],
        [
          "Détritus",
          "Matière organique morte ou rejetée."
        ],
        [
          "Position trophique",
          "Niveau de consommation calculé dans un réseau."
        ],
        [
          "Efficacité de transfert",
          "Rapport entre productions successives."
        ],
        [
          "Cascade trophique",
          "Effet indirect traversant plusieurs niveaux."
        ],
        [
          "Contrôle ascendant",
          "Limitation par les ressources."
        ],
        [
          "Contrôle descendant",
          "Influence des consommateurs."
        ],
        [
          "Isotope stable",
          "Variante non radioactive d’un élément."
        ],
        [
          "Ligne de base isotopique",
          "Référence servant à interpréter les signatures."
        ],
        [
          "Erreur standard",
          "Estimation de l’incertitude d’une moyenne."
        ]
      ],
      "sources": [
        [
          "OpenStax",
          "Biology 2e · Energy Flow through Ecosystems",
          "2018",
          "https://openstax.org/books/biology-2e/pages/46-2-energy-flow-through-ecosystems",
          "Transferts et pyramides.",
          "anglais",
          "18/12/2026"
        ],
        [
          "Frontiers in Ecology and Evolution",
          "Compound-specific stable isotope analysis of amino acid nitrogen reveals detrital support of microphytobenthos in the Dutch Wadden Sea benthic food web · DOI 10.3389/fevo.2022.951047",
          "2022",
          "https://www.frontiersin.org/journals/ecology-and-evolution/articles/10.3389/fevo.2022.951047/full",
          "Tableau 1, moyennes et ES estimées par acides aminés, texte ouvert.",
          "anglais",
          "18/12/2026"
        ],
        [
          "Estes et Duggins",
          "Sea otters and kelp forests in Alaska: Generality and variation in a community ecological paradigm · DOI 10.2307/2937159",
          "1995",
          "https://pubs.usgs.gov/publication/1007935",
          "Étude primaire, résumé public.",
          "anglais",
          "18/12/2026"
        ],
        [
          "NOAA",
          "Aquatic food webs",
          "s. d.",
          "https://www.noaa.gov/education/resource-collections/marine-life/aquatic-food-webs",
          "Reconstituer les liens entre kelp, oursins et loutres. Comparer cette présentation simplifiée aux observations régionales de la référence 3.",
          "anglais",
          "19/12/2026"
        ]
      ],
      "research": "Construire un réseau de cinq à huit espèces, préciser les interactions observées ou hypothétiques, puis prédire l’effet d’un changement de ressources ou de prédation. Proposer des observations susceptibles d’infirmer la prédiction.",
      "plan": [
        [
          0,
          "Notions et mécanismes"
        ],
        [
          5,
          "Écologie et applications"
        ],
        [
          8,
          "Documents, enquête et synthèse"
        ]
      ],
      "quiz": [
        "O1. Dans la convention du cours, une flèche alimentaire va ?",
        [
          "Du prédateur vers sa proie",
          "De la ressource vers le consommateur",
          "Du plus grand au plus petit"
        ],
        1,
        "Elle suit le transfert d’énergie et de matière."
      ],
      "assessmentGuide": {
        "quiz": 1,
        "exercise": [
          3,
          4,
          6,
          8,
          9,
          10
        ],
        "seminar": [
          6,
          8,
          9
        ],
        "rubric": [
          "Exactitude scientifique : 5 points",
          "Mécanismes : 5 points",
          "Analyse des preuves : 4 points",
          "Limites : 3 points",
          "Argumentation : 3 points"
        ],
        "answer": "Le retrait d’un prédateur peut provoquer une cascade via ses proies, comme le mécanisme étudié en Alaska. L’intensité varie avec le contexte et les ressources. Les positions trophiques de Wadden renseignent sur l’intégration des régimes, non les signes et amplitudes de toutes les interactions. Des données temporelles, des mesures de ressources et des comparaisons de sites permettent de tester la prédiction."
      },
      "correctionAfterAttempt": true,
      "review": "J+1 : définitions ; J+3 : mécanismes ; J+7 : refaire le laboratoire ; J+14 : interpréter les documents ; J+30 : reprendre le séminaire.",
      "revisionQuestions": [
        {
          "kind": "recall",
          "prompt": "O5–O6. Une ES publiée 0,0 prouve-t-elle une absence de variation ?",
          "answer": "La précision de publication ne signifie pas certitude absolue.",
          "notionIds": [],
          "difficulty": "application",
          "remediation": "Relire les sections associées, puis refaire l’exercice."
        }
      ]
    }
  ]
};

// Modèles pédagogiques, non prédictions biologiques ou instruments de plongée.
function marineDepthPressure(depth) {
  return 1+depth/10;
}
function marineProduction(light,nutrients) {
  return Math.min(light,nutrients);
}
function mountMarineLabs(root, lesson) {
  if(lesson.id!=='ocean-monde-vivant'){mountMarineAdditionalLabs(root,lesson);return;}
  const panel=document.createElement('section');
  panel.className='card';
  panel.innerHTML=`<h3 class="au-lab-heading" id="marine-lab">Laboratoire · Explorer la colonne d’eau</h3>
    <p>Pression absolue approximative, en bars. Le modèle suppose une masse volumique constante. Ce n’est pas un instrument de plongée.</p>
    <label for="marine-depth">Profondeur (m)</label><input id="marine-depth" type="range" min="0" max="4000" step="10" value="100">
    <p role="status" id="marine-pressure-result"></p>
    <h4>Deux facteurs limitants</h4><p>Indices fictifs de 0 à 100. Production = minimum de la lumière et des nutriments.</p>
    <label for="marine-light">Lumière</label><input id="marine-light" type="range" min="0" max="100" step="5" value="80">
    <label for="marine-nutrients">Nutriments</label><input id="marine-nutrients" type="range" min="0" max="100" step="5" value="20">
    <p role="status" id="marine-production-result"></p>
    <button type="button" id="marine-reset">Réinitialiser les modèles</button>
    <button type="button" data-campus-click="showSpace|Plongée virtuelle">Plongée virtuelle</button>
    <p>Comparer A (80,20), B (30,70), C (80,70). Le modèle ne représente ni les interactions physiologiques, ni la température, ni les seuils propres aux espèces.</p>
    <details><summary>Correction et limites</summary><p>A : 20, B : 30, C : 70. À 10 m, 100 m et 1 000 m : environ 2, 11 et 101 bars. Relire l’exercice pour interpréter les résultats.</p></details>`;
  const depth=panel.querySelector('#marine-depth'), light=panel.querySelector('#marine-light'), nutrients=panel.querySelector('#marine-nutrients');
  const fmt=n=>n.toLocaleString('fr-FR',{maximumFractionDigits:2});
  const update=()=>{
    const z=Number(depth.value), l=Number(light.value), n=Number(nutrients.value);
    panel.querySelector('#marine-pressure-result').textContent=fmt(z)+' m · '+fmt(marineDepthPressure(z))+' bars (approx.)';
    panel.querySelector('#marine-production-result').textContent='Lumière '+l+' · Nutriments '+n+' · Production '+marineProduction(l,n)+' · Facteur limitant : '+(l===n?'les deux':l<n?'lumière':'nutriments');
  };
  [depth,light,nutrients].forEach(input=>input.addEventListener('input',update));
  panel.querySelector('#marine-reset').addEventListener('click',()=>{depth.value=100;light.value=80;nutrients.value=20;update();});
  update();root.append(panel);
}

// Modèles déterministes fictifs pour les leçons 2 à 8.
function marineCube(a){return {surface:6*a*a,volume:a*a*a,ratio:6/a};}
function marineOsmosis(inside,outside){return outside===inside?'pas de flux net':outside>inside?'sortie nette d’eau':'entrée nette d’eau';}
function marineSelection(g,advantage){const r=Math.pow(advantage,g);return 100*r/(1+r);}
function marineMigration(night,day){const amplitude=Math.abs(day-night);return {amplitude,distance:2*amplitude};}
function marineExport(initial,first,retention){return [initial*first,initial*first*retention,initial*first*retention**2,initial*first*retention**3];}
function marineLight(depth,k){return 100*Math.exp(-k*depth);}
function marineFilter(rate,concentration,efficiency){return rate*concentration*efficiency;}
function marineRecapture(first,second,matched){return matched>0&&matched<=Math.min(first,second)?first*second/matched:null;}
function marineTrophicEnergy(initial,efficiency){return [1,2,3].map(n=>initial*efficiency**n);}
function marineTrophicPosition(fraction){return 3+fraction;}
function mountMarineAdditionalLabs(root,lesson){
 const specs={
  'cellule-marine':{title:'Géométrie et osmose',intro:'Cube fictif et membrane idéale : aucune prédiction de survie réelle.',inputs:[['side','Côté du cube (µm)',1,10,1,2],['outside','Soluté extérieur (unités fictives)',100,500,50,500]],calc:([a,out])=>{const c=marineCube(a);return 'Surface '+fmt(c.surface)+' µm² · volume '+fmt(c.volume)+' µm³ · S/V '+fmt(c.ratio)+' µm⁻¹. Intérieur 300 unités : '+marineOsmosis(300,out);},correction:'À 1, 2 et 4 µm : S/V = 6, 3 et 1,5 µm⁻¹. À 100, 300 et 500 unités : entrée, pas de flux net, sortie.'},
  'origine-evolution':{title:'Sélection naturelle',intro:'Population fictive initiale 50 R / 50 S. Reproduction différentielle, sans hasard, mutation ni compétition.',inputs:[['generations','Générations',0,10,1,5],['advantage','Descendants R pour un descendant S',1,3,0.25,2]],calc:([g,a])=>'Fraction R : '+fmt(marineSelection(g,a))+' %',correction:'Avec avantage 2, après 1, 3 et 5 générations : 66,7 %, 88,9 % et 97,0 %. Sans avantage : 50 %.'},
  'plancton':{title:'Migration et export de carbone',intro:'Profondeurs et unités de carbone fictives. Aucun flux océanique mesuré.',inputs:[['night','Profondeur nocturne (m)',0,200,10,50],['day','Profondeur diurne (m)',200,1000,10,450],['retention','Transfert à chaque niveau profond (%)',0,100,5,40]],calc:([n,d,r])=>{const m=marineMigration(n,d),c=marineExport(1000,.2,r/100);return 'Amplitude '+m.amplitude+' m · aller-retour '+m.distance+' m. Export aux profondeurs 200, 1000, 2000, 4000 m : '+c.map(fmt).join(' ; ')+' unités. Fraction finale '+fmt(c[3]/10)+' %.';},correction:'À 50 et 450 m : amplitude 400 m, trajet minimal 800 m. Avec transfert 40 % : 200, 80, 32, 12,8 unités, soit 1,28 %.'},
  'algues-plantes':{title:'La lumière dans l’eau',intro:'Atténuation exponentielle idéale avec coefficient constant, sans prédiction de survie.',inputs:[['depth','Profondeur (m)',0,40,1,10],['attenuation','Atténuation k (m⁻¹)',0.05,0.4,0.05,0.1]],calc:([z,k])=>'Lumière restante : '+fmt(marineLight(z,k))+' % · profondeur à 10 % : '+fmt(Math.log(10)/k)+' m.',correction:'À 10 m et k = 0,1 m⁻¹ : 36,79 % ; k = 0,2 m⁻¹ : 13,53 %. Profondeurs à 10 % : 23,03 et 11,51 m.'},
  'invertebres':{title:'Quantifier la filtration',intro:'Apport renouvelé de particules et efficacité constante. Le modèle ne décrit aucune espèce réelle.',inputs:[['rate','Débit (L/h)',0,10,1,2],['concentration','Concentration (particules/L)',0,200,10,100],['efficiency','Part retenue (%)',0,100,10,60]],calc:([q,c,e])=>{const f=marineFilter(q,c,e/100);return fmt(f)+' particules/h · '+fmt(4*f)+' particules en 4 h.';},correction:'2 × 100 × 0,6 = 120 particules/h ; 480 en 4 h. Le double du débit donne 240/h si les autres variables restent constantes.'},
  'poissons-vertebres':{title:'Estimer une population par réobservation',intro:'Modèle Lincoln-Petersen fictif : population fermée, mélange, détection et identification idéales. Ce n’est pas une estimation de l’étude Correia.',inputs:[['first','Individus de la première visite',5,100,5,40],['second','Individus de la deuxième visite',5,100,5,50],['matched','Individus déjà reconnus',0,100,5,10]],calc:([a,b,m])=>{const n=marineRecapture(a,b,m);return n===null?(m===0?'Non calculable : aucune recapture.':'Combinaison impossible : recaptures supérieures à une visite.'):'Population estimée : '+fmt(n)+' individus (modèle simplifié).';},correction:'40 × 50 / 10 = 200 ; avec 20, estimation 100 ; avec zéro ou un nombre de recaptures supérieur à un des comptages, aucun résultat valide.'},
  'reseaux-trophiques':{title:'Transferts et position trophique',intro:'Flux et fractions fictifs ; efficacité constante par transfert ; régime composé de deux types de ressources assimilées.',inputs:[['transfer','Efficacité de transfert (%)',0,40,5,10],['prey','Ressources de position 3 (%)',0,100,5,30]],calc:([e,p])=>'Productions successives : '+marineTrophicEnergy(10000,e/100).map(fmt).join(' ; ')+' kJ/m²/an · position trophique : '+fmt(marineTrophicPosition(p/100))+'.',correction:'À 10 % : 1 000, 100, 10 kJ/m²/an. À 15 % : 1 500, 225, 33,75. Avec 30 % de ressources de position 3 : PT 3,3.'}
 };
 const fmt=n=>n.toLocaleString('fr-FR',{maximumFractionDigits:2});
 const spec=specs[lesson.id]||lesson.ecosystemLab;if(!spec)return;
 const panel=document.createElement('section');panel.className='card';
 const h=document.createElement('h3');h.className='au-lab-heading';h.id='marine-lab';h.textContent='Laboratoire · '+spec.title;panel.append(h);
 const p=document.createElement('p');p.textContent=spec.intro;panel.append(p);
 const fields=spec.inputs.map(([key,label,min,max,step,value])=>{
  const wrap=document.createElement('p'),l=document.createElement('label'),i=document.createElement('input'),o=document.createElement('output');
  i.type='range';i.id='marine-'+key;i.min=min;i.max=max;i.step=step;i.value=value;
  l.htmlFor=i.id;l.textContent=label+' ';o.htmlFor=i.id;o.textContent=fmt(Number(i.value));wrap.append(l,i,o);panel.append(wrap);return {i,o,value};
 });
 const result=document.createElement('p');result.id='marine-model-result';result.setAttribute('role','status');panel.append(result);
 const update=()=>{fields.forEach(({i,o})=>o.textContent=fmt(Number(i.value)));result.textContent=spec.calc(fields.map(({i})=>Number(i.value)));};
 fields.forEach(({i})=>i.addEventListener('input',update));
 const reset=document.createElement('button');reset.type='button';reset.textContent='Réinitialiser le modèle';reset.onclick=()=>{fields.forEach(({i,value})=>i.value=value);update();};panel.append(reset);
 const correction=document.createElement('details'),summary=document.createElement('summary'),answer=document.createElement('p');summary.textContent='Correction et limites';answer.textContent=spec.correction;correction.append(summary,answer);panel.append(correction);update();root.append(panel);
 if(lesson.id==='reseaux-trophiques')panel.insertAdjacentHTML('beforeend','<button type="button" data-campus-click="showSpace|Réseaux trophiques marins">Réseaux trophiques marins</button>');
 const plates=lesson.cycle===4?oceanPlates:lesson.cycle===3?(typeof strategyPlates==='undefined'?{}:strategyPlates):typeof ecosystemPlates==='undefined'?{}:ecosystemPlates;
 if(lesson.ecosystemLab && Object.hasOwn(plates,lesson.id)){
  const trip=document.createElement('button');trip.type='button';trip.dataset.survey=lesson.id;
  trip.textContent='Plongée virtuelle · Mission du cycle '+(lesson.cycle===4?'IV':lesson.cycle===3?'III':'II');
  trip.onclick=()=>showSpace('Plongée virtuelle',lesson.id);
  panel.append(trip);
  const plate=document.createElement('button');plate.type='button';
  plate.dataset.campusClick='marineAtlas|'+(lesson.cycle===4?'avenir-':lesson.cycle===3?'strategie-':'milieu-')+lesson.id;
  plate.textContent='Atlas · '+plates[lesson.id].title;
  panel.append(plate);
 }
 if(lesson.ecosystemLab && typeof scopeSlides!=='undefined'){
  const idx=scopeSlides.findIndex(s=>s.lesson===lesson.id);
  if(idx>=0){
   const button=document.createElement('button');button.type='button';button.dataset.scopeLesson=lesson.id;
   button.textContent='Microscope virtuel · '+scopeSlides[idx].habitat;
   button.onclick=()=>{scopeSession.index=idx;showSpace('Microscope virtuel');v.querySelector('.au-scope h2').focus();};
   panel.append(button);
  }
 }
 if(['plancton','cellule-marine'].includes(lesson.id)){
  const button=document.createElement('button');button.type='button';
  button.textContent='Microscope virtuel';button.dataset.campusClick='showSpace|Microscope virtuel';
  button.onclick=()=>{
   if(scopeSlides[scopeSession.index].lesson!==lesson.id)scopeSession.index=scopeSlides.findIndex(s=>s.lesson===lesson.id);
  };
  panel.append(button);
 }
}

/* Épreuve terminale du cycle I. Le Carnet et la progression lisent les mêmes notes
   synthese: que les autres évaluations A1 ; aucune nouvelle structure de stockage. */
const marineCycleOneExam = {
  "id": "biologie-marine-cycle1-examen",
  "title": "Biologie marine · Examen universitaire du cycle I (90 min)",
  "course": "biologie-marine",
  "a1Graded": true,
  "minutes": 90,
  "question": "8 QCM (8 points), analyse d’un document scientifique (6 points), synthèse (6 points). Une seule réponse par QCM. Traiter les réponses écrites sans le corrigé, puis comparer après enregistrement.",
  "rubric": [
    "QCM : 1 point par bonne réponse · 8 points",
    "Analyse du document : lecture du tableau 2, comparaison quantitative 2, interprétation et limites 2 · 6 points",
    "Synthèse : mécanismes 2, argumentation croisée 2, limites et protocole 2 · 6 points"
  ],
  "correction": "Le corrigé explique les huit QCM, donne les valeurs et le calcul du document scientifique, puis développe les mécanismes écologiques, les limites et un protocole de suivi. Il se débloque après enregistrement de la copie initiale.",
  "assessmentQuiz": [
    [
      "ocean-monde-vivant",
      "À environ 100 m de profondeur, dans le modèle de pression du cours, quelle est la pression absolue ?",
      [
        "1 bar",
        "11 bars",
        "100 bars",
        "101 bars"
      ],
      1,
      "Pression approximative : 1 + 100/10 = 11 bars. Le modèle suppose une masse volumique constante."
    ],
    [
      "cellule-marine",
      "Deux cubes de 2 et 4 µm de côté modélisent des cellules. Quel cube a le plus grand rapport surface/volume ?",
      [
        "Celui de 2 µm",
        "Celui de 4 µm",
        "Les rapports sont identiques",
        "Il faut connaître le nombre de gènes"
      ],
      0,
      "S/V = 6/a : 3 contre 1,5 µm⁻¹. Un rapport élevé favorise les échanges par unité de volume dans ce modèle."
    ],
    [
      "origine-evolution",
      "Que permet de conclure la découverte de biomarqueurs stéroïdiens associés à Dickinsonia ?",
      [
        "Que tous les animaux sont apparus le même jour",
        "Que la Grande Oxydation n’a jamais eu lieu",
        "Qu’il existe un argument en faveur de son appartenance aux animaux, à discuter avec les autres indices",
        "Que toute évolution est linéaire"
      ],
      2,
      "Ces indices renseignent sur la nature de Dickinsonia ; ils ne datent pas à eux seuls l’origine exacte de tous les animaux."
    ],
    [
      "plancton",
      "Dans le modèle du cours, des animaux migrent de 50 m à 450 m puis retournent à 50 m. Quel trajet vertical minimal parcourent-ils ?",
      [
        "50 m",
        "400 m",
        "500 m",
        "800 m"
      ],
      3,
      "Deux déplacements de 400 m constituent un trajet de 800 m ; la distance réelle peut être supérieure."
    ],
    [
      "algues-plantes",
      "Quelle structure distingue la posidonie d’une laminaire ?",
      [
        "Un système de racines, rhizomes et fleurs",
        "Le seul pigment chlorophylle",
        "Un thalle muni d’un crampon",
        "Une absence de reproduction sexuée"
      ],
      0,
      "La posidonie est une angiosperme ; une laminaire est une algue brune."
    ],
    [
      "invertebres",
      "Quel caractère permet de reconnaître un cnidaire ?",
      [
        "La présence obligatoire d’une coquille",
        "Les cellules urticantes spécialisées (cnidocytes)",
        "Des appendices articulés",
        "Un squelette vertébral"
      ],
      1,
      "Les cnidocytes sont caractéristiques des cnidaires. Les invertébrés, eux, ne forment pas un clade unique."
    ],
    [
      "poissons-vertebres",
      "Pour 40 individus reconnus à la première visite, 50 à la seconde dont 20 déjà vus, quelle estimation simple obtient-on ?",
      [
        "20",
        "40",
        "100",
        "200"
      ],
      2,
      "40 × 50 / 20 = 100 sous hypothèses de fermeture, mélange, détection et identification correctes ; il ne s’agit pas d’un comptage exhaustif."
    ],
    [
      "reseaux-trophiques",
      "Un consommateur assimile 50 % de ressources de position 2 et 50 % de ressources de position 3. Quelle position trophique calcule-t-on ?",
      [
        "2,5",
        "5",
        "3",
        "3,5"
      ],
      3,
      "1 + 0,5 × 2 + 0,5 × 3 = 3,5 ; les fractions se rapportent aux contributions assimilées."
    ]
  ],
  "analysisPrompt": "À partir du tableau de l’étude de la mer des Wadden : 1) identifier les deux espèces aux positions trophiques moyennes les plus élevées et donner leurs valeurs ; 2) calculer l’écart entre les moyennes du crabe Carcinus maenas et de l’arénicole Arenicola marina ; 3) interpréter les erreurs standards et l’effectif du hareng, puis expliquer pourquoi ces résultats ne suffisent pas à démontrer toutes les relations alimentaires ni une différence statistiquement significative entre méduse et hareng. Répondre en 150–250 mots environ ; montrer le calcul.",
  "analysisCorrection": [
    [
      "Lecture du tableau · 2 points",
      "Chrysaora hysoscella : 3,5 (ES 0,1 ; n=8) ; Clupea harengus : 3,4 (ES 0,0 arrondie ; n=10). 1 point par espèce avec sa moyenne correctement identifiée."
    ],
    [
      "Comparaison · 2 points",
      "3,2 − 2,1 = 1,1 unité de position trophique. 1 point pour les données correctement lues, 1 pour l’écart."
    ],
    [
      "Interprétation et limites · 2 points",
      "L’ES renseigne sur l’incertitude de la moyenne et 0,0 est un arrondi (1 point). Les effectifs ne sont pas des abondances et l’écart 0,1 ou les positions seules ne démontrent ni différence significative ni relations alimentaires exactes (1 point)."
    ]
  ],
  "synthesisPrompt": "Un écosystème côtier subit une augmentation de la turbidité et une modification de ses populations de brouteurs et de prédateurs. Proposer une évolution plausible des herbiers ou des forêts de kelp et du réseau trophique. En 300–450 mots, expliquer les mécanismes physiques, physiologiques et écologiques, mobiliser au moins trois cours distincts et les études vues en cours, puis proposer un suivi permettant de réfuter l’hypothèse.",
  "synthesisCorrection": [
    [
      "Mécanismes · 2 points",
      "La turbidité réduit la lumière à profondeur donnée ; si celle-ci devient limitante, photosynthèse et production nette peuvent diminuer. Le changement de prédateurs peut modifier le broutage indirectement ; le signe dépend du changement et des interactions. 1 point par mécanisme explicité."
    ],
    [
      "Argumentation croisée · 2 points",
      "Relier au moins trois cours, par exemple atténuation lumineuse, producteurs benthiques, invertébrés brouteurs et réseau trophique (1 point). Appuyer le raisonnement par une étude identifiable, p. ex. Estes et Duggins 1995 ou Ruiz et al. 2018, sans les généraliser : la première documente des cascades en Alaska, la seconde des réponses reproductives et foliaires à un épisode chaud expérimental (1 point)."
    ],
    [
      "Limites et protocole · 2 points",
      "Préciser que lumière, nutriments, température, espèces et recrutement peuvent moduler l’effet ; la causalité n’est pas donnée (1 point). Proposer des observations répétées à profondeur et saison comparables, avec stations de référence : lumière/turbidité, couverture ou densité, abondance de brouteurs/prédateurs, et un résultat qui contredirait la prédiction (1 point)."
    ]
  ]
};
const marineExamKey=(stage,grade=false,exam=marineCycleOneExam)=>'synthese:'+exam.id+(grade?stage==='revised'?'-note-revisee':'-note-initiale':stage==='revised'?'-revision':'');
function marineExamOwnsNote(key){return [marineCycleOneExam,...(typeof marineCycleTwoExam==='undefined'?[]:[marineCycleTwoExam]),...(typeof marineCycleThreeExam==="undefined"?[]:[marineCycleThreeExam]),...(typeof marineCycleFourExam==="undefined"?[]:[marineCycleFourExam])].some(exam=>['first','revised'].some(stage=>[false,true].some(grade=>key===marineExamKey(stage,grade,exam))));}
function marineExamQcmScore(choices,exam=marineCycleOneExam){
 if(!Array.isArray(choices)||choices.length!==exam.assessmentQuiz.length||choices.some((choice,i)=>!Number.isInteger(choice)||!Object.hasOwn(exam.assessmentQuiz[i][2],choice)))return null;
 return choices.reduce((sum,choice,i)=>sum+Number(choice===exam.assessmentQuiz[i][3]),0);
}
function marineExamSubmission(choices,analysis,synthesis,exam=marineCycleOneExam){
 const score=marineExamQcmScore(choices,exam);
 if(score===null||typeof analysis!=='string'||typeof synthesis!=='string'||!analysis.trim()||!synthesis.trim()||analysis.length>12000||synthesis.length>18000)return null;
 return ['QCM : '+score+'/8',...choices.map((choice,i)=>(i+1)+'. '+exam.assessmentQuiz[i][1]+'\nRéponse : '+String.fromCharCode(65+choice)+' — '+exam.assessmentQuiz[i][2][choice]),'Analyse du document\n'+analysis.trim(),'Synthèse\n'+synthesis.trim()].join('\n\n');
}
function marineExamScoreFromCopy(copy){
 const match=/^QCM : ([0-8])\/8(?:\r?\n|$)/.exec(copy||'');
 return match?Number(match[1]):null;
}
function marineExamSum(qcm,written){
 if(!Number.isInteger(qcm)||qcm<0||qcm>8||typeof written!=='number'||!Number.isFinite(written)||written<0||written>12||!Number.isInteger(written*2))return null;
 return qcm+written;
}
function marineExamGradeSummary(notes,exam=marineCycleOneExam){
 const grade=stage=>{
  const qcm=marineExamScoreFromCopy(notes?.[marineExamKey(stage,false,exam)]);
  const raw=notes?.[marineExamKey(stage,true,exam)];
  const total=typeof raw==='string'&&raw.trim()?Number(raw.replace(',','.')):NaN;
  return Number.isFinite(total)&&marineExamSum(qcm,total-qcm)===total?total:undefined;
 };
 return {first:grade('first'),revised:grade('revised')};
}
function marineExamProjectMarkup(exam=marineCycleOneExam){
 return '<article class="card"><details><summary>'+e(exam.title)+'</summary><section data-marine-exam="'+exam.id+'"><h3 id="project-'+exam.id+'" tabindex="-1">'+e(exam.title)+'</h3><div data-marine-exam-body></div></section></details></article>';
}
function marineExamSave(key,value){
 return auditSave({notes:{...S.notes,[key]:value},noteDates:updatedNoteDates(key)});
}
function mountMarineCycleExam(container,exam=marineCycleOneExam){
 const root=container.querySelector('[data-marine-exam="'+exam.id+'"] [data-marine-exam-body]');if(!root)return;
 const second=!!exam.document;
 const third=exam.cycle===3;
 const fourth=exam.cycle===4;
 const prefix=fourth?'ocean-':third?'strategy-':second?'eco-':'';
 const doc=marineBiologyCourse.lessons.find(l=>l.id==='reseaux-trophiques');
 const [caption,columns,rows]=exam.document||doc.diagram;
 const link=(id,label)=>'<button type="button" class="title-action" data-campus-click="spaceLesson|biologie-marine|'+id+'">'+e(label)+'</button>';
 const documentMarkup=()=>'<div class="lesson-table" role="region" aria-label="Document à analyser" tabindex="0"><table><caption>'+e(caption)+'</caption><thead><tr>'+columns.map(c=>'<th scope="col">'+e(c)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map((x,i)=>i===0?'<th scope="row">'+e(x)+'</th>':'<td>'+e(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'+(second?'<p>Données simulées pour cette épreuve.</p>':'<p>ES = erreur standard ; n = effectif. Source : <a href="'+e(doc.sources[1][3])+'" target="_blank" rel="noopener">article de 2022, tableau 1 (connexion nécessaire pour l’original)</a>. Les données du document sont disponibles hors ligne.</p>');
 const formatStage=stage=>stage==='first'?'Premier rendu':'Rendu après révision';
 const renderStage=stage=>{
  const copy=S.notes?.[marineExamKey(stage,false,exam)],qcm=marineExamScoreFromCopy(copy),suffix=stage==='first'?'first':'second';
  const headingId=stage==='first'?prefix+'marine-exam-first':'exam-revised-'+exam.id;
  const total=marineExamGradeSummary(S.notes,exam)[stage];
  if(copy&&qcm===null)return '<section><h4 id="'+headingId+'">'+formatStage(stage)+'</h4><p>Copie importée non reconnue : elle est conservée dans le Carnet. La note automatique ne peut pas être recalculée.</p><pre style="white-space:pre-wrap;overflow-wrap:anywhere">'+e(copy)+'</pre></section>';
  if(copy)return '<section><h4 id="'+headingId+'" tabindex="-1">'+formatStage(stage)+'</h4><p data-marine-qcm="'+stage+'"><strong>QCM : '+qcm+'/8</strong> · '+(total===undefined?'Note écrite à renseigner':'Note totale : '+total.toLocaleString('fr-FR')+'/20')+'</p><details><summary>Relire ma copie enregistrée</summary><p style="white-space:pre-wrap;overflow-wrap:anywhere">'+e(copy)+'</p></details><form data-marine-grade="'+stage+'"><h5 id="exam-'+suffix+'-'+exam.id+'" tabindex="-1">Noter les réponses écrites</h5><p>Utiliser le barème : document /6 et synthèse /6. Reporter la somme, en demi-points. Academia additionne automatiquement le QCM ; les écrits sont évalués par toi ou un correcteur, pas par un algorithme.</p><label for="'+prefix+'marine-written-'+stage+'">Total écrit sur 12</label><input id="'+prefix+'marine-written-'+stage+'" name="written" type="number" min="0" max="12" step="0.5" required value="'+(total===undefined?'':total-qcm)+'"><button type="submit">Enregistrer la note sur 20</button><p role="status"></p></form></section>';
  return '<section><h4 id="'+headingId+'" tabindex="-1">'+formatStage(stage)+'</h4><p>La copie est enregistrée lorsque tu la rends. Remplis les huit QCM et les deux réponses avant de valider.</p><form data-marine-submission="'+stage+'"><h5>A. QCM · 8 points (20 min)</h5>'+exam.assessmentQuiz.map(([,question,choices],i)=>'<fieldset><legend>'+ (i+1)+'. '+e(question)+'</legend>'+choices.map((choice,value)=>'<label class="quiz-option"><input type="radio" name="marine-exam-'+stage+'-'+i+'" value="'+value+'" required> '+e(choice)+'</label>').join('')+'</fieldset>').join('')+'<h5>B. Analyse scientifique · 6 points (30 min)</h5>'+documentMarkup()+'<p>'+e(exam.analysisPrompt)+'</p><label for="'+prefix+'marine-analysis-'+stage+'">Mon analyse</label><textarea id="'+prefix+'marine-analysis-'+stage+'" name="analysis" rows="7" required maxlength="12000"></textarea><h5>C. Synthèse · 6 points (40 min)</h5><p>'+e(exam.synthesisPrompt)+'</p><label for="'+prefix+'marine-synthesis-'+stage+'">Ma synthèse</label><textarea id="'+prefix+'marine-synthesis-'+stage+'" name="synthesis" rows="9" required maxlength="18000"></textarea><button type="submit">Rendre la copie '+(stage==='first'?'initiale':'révisée')+'</button><p role="status"></p></form></section>';
 };
 const feedback=()=>'<details class="card" data-marine-correction><summary>Corrigé détaillé et pistes de révision</summary><h4>A. QCM · 8 points</h4><ol>'+exam.assessmentQuiz.map(([id,q,choices,correct,explanation])=>'<li><strong>'+e(choices[correct])+'</strong> — '+e(explanation)+' '+link(id,'Relire : '+marineBiologyCourse.lessons.find(l=>l.id===id).title)+'</li>').join('')+'</ol><h4>B. Analyse · 6 points</h4><ul>'+exam.analysisCorrection.map(([label,answer])=>'<li><strong>'+e(label)+'</strong> : '+e(answer)+'</li>').join('')+'</ul><p>'+(fourth?link('protection-marine','Revoir la réserve'):third?link('seiche-motifs','Revoir la détection'):second?link('herbier-mediterraneen','Revoir la grille de suivi'):link('reseaux-trophiques','Relire le cours sur les réseaux trophiques'))+'</p><h4>C. Synthèse · 6 points</h4><ul>'+exam.synthesisCorrection.map(([label,answer])=>'<li><strong>'+e(label)+'</strong> : '+e(answer)+'</li>').join('')+'</ul><p>'+(fourth?link('vagues-chaleur','Revoir les seuils'):third?link('tortue-cap','Revoir les caps'):second?link('haute-mer','Revoir les producteurs du large'):link('algues-plantes','Relire les habitats et les producteurs'))+' · '+(fourth?link('suivi-littoral','Revoir le carnet'):third?link('dauphin-signature','Revoir les signaux'):second?link('plaines-abyssales','Revoir la neige marine'):link('invertebres','Relire les invertébrés'))+' · '+ (fourth?link('fonds-sonar','Revoir la surface'):third?link('seiche-attente','Revoir les témoins'):link('reseaux-trophiques','Relire les cascades trophiques'))+'</p></details>';
 function render(){
  const initial=marineExamScoreFromCopy(S.notes?.[marineExamKey('first',false,exam)])!==null;
  root.innerHTML='<p>Épreuve de fin de cycle '+(fourth?'IV':third?'III':second?'II':'I')+' · 90 min · sur 20. Une réponse par QCM, sans pénalité. Aucun service externe requis.</p><ul>'+exam.rubric.map(r=>'<li>'+e(r)+'</li>').join('')+'</ul>'+renderStage('first')+(initial?feedback()+'<p>Le second rendu est un entraînement après lecture du corrigé : il mesure la révision, pas une nouvelle épreuve à l’aveugle. Le premier rendu est conservé.</p>'+renderStage('revised'):'<p>Le corrigé et le second rendu se débloquent après enregistrement de la première copie.</p>');
  root.querySelectorAll('[data-marine-submission]').forEach(form=>form.onsubmit=event=>{
   event.preventDefault();const stage=form.dataset.marineSubmission,status=form.querySelector('[role="status"]');
   if(S.notes?.[marineExamKey(stage,false,exam)]){status.textContent='Une copie est déjà enregistrée.';return;}
   if(stage==='revised'&&marineExamScoreFromCopy(S.notes?.[marineExamKey('first',false,exam)])===null)return;
   const data=new FormData(form),choices=exam.assessmentQuiz.map((_,i)=>{const v=data.get('marine-exam-'+stage+'-'+i);return v===null?null:Number(v)});
   const copy=marineExamSubmission(choices,data.get('analysis'),data.get('synthesis'),exam);
   if(!copy){status.textContent='Compléter les huit QCM et les deux réponses écrites.';return;}
   if(!marineExamSave(marineExamKey(stage,false,exam),copy)){status.textContent='Échec de sauvegarde : ta copie reste dans les champs.';return;}
   render();root.querySelector('[data-marine-qcm="'+stage+'"]')?.scrollIntoView({block:'center'});
  });
  root.querySelectorAll('[data-marine-grade]').forEach(form=>form.onsubmit=event=>{
   event.preventDefault();const stage=form.dataset.marineGrade,input=form.elements.written,status=form.querySelector('[role="status"]');
   const total=marineExamSum(marineExamScoreFromCopy(S.notes?.[marineExamKey(stage,false,exam)]),input.valueAsNumber);
   if(total===null){status.textContent='Saisir une note écrite de 0 à 12, en demi-points.';return;}
   if(!marineExamSave(marineExamKey(stage,true,exam),String(total))){status.textContent='Échec de sauvegarde.';return;}
   root.querySelector('[data-marine-qcm="'+stage+'"]').textContent='QCM : '+marineExamScoreFromCopy(S.notes[marineExamKey(stage,false,exam)])+'/8 · Note totale : '+total.toLocaleString('fr-FR')+'/20';
   status.textContent='Note enregistrée dans le Carnet et la progression.';
  });
 }
 render();
}

// Début de section, question, explication, repère, enquête. Indices de la V0.99 conservés.
const marineReading = {
  "ocean-monde-vivant": [
    [
      0,
      "Que change la profondeur ?",
      "En descendant sous la surface, on perd de la lumière tandis que la pression augmente. L’eau absorbe et diffuse une partie du rayonnement. La pression, elle, augmente avec le poids de la colonne d’eau située au-dessus de nous. Deux sites à 30 m peuvent donc offrir des conditions lumineuses très différentes sous une pression presque identique. [2, 3]",
      "À 30 m, compte environ 4 bars au total, dont un bar atmosphérique.",
      "Pourquoi une observation à profondeur égale ne suffit-elle pas à comparer deux herbiers ?"
    ],
    [
      3,
      "Qui dérive, qui nage, qui vit au fond ?",
      "Un organisme planctonique suit largement les courants, même s’il peut nager sur de courtes distances. Un thon peut progresser contre le courant et appartient au necton. Un oursin se déplace sur le fond et fait partie du benthos. Observe ce qui se passerait si le courant changeait de sens. Cette question aide davantage que la taille pour distinguer les modes de vie. [1]",
      "La larve planctonique et l’adulte benthique peuvent appartenir à la même espèce.",
      "Quelles données manquent pour classer un animal à partir d’une seule photographie ?"
    ],
    [
      5,
      "D’où vient l’énergie dans le noir ?",
      "Dans un herbier, la lumière permet aux plantes de fabriquer de la matière organique à partir du carbone minéral. Près de certaines sources hydrothermales, des microorganismes tirent de l’énergie de réactions chimiques et fixent eux aussi du carbone. D’autres organismes les consomment ou les hébergent. Il faut donc distinguer la source d’énergie de la source de carbone. [6, 7]",
      "Dans les profondeurs, les apports venus de la surface et la production locale peuvent coexister.",
      "Quel indice permettrait de distinguer de la matière fabriquée sur place et des débris descendus de la surface ?"
    ],
    [
      7,
      "Que voit réellement un satellite ?",
      "Une nappe colorée sur une image du golfe de Gascogne attire le regard. Le satellite enregistre de la lumière renvoyée vers son capteur. Pour passer de cette couleur à une affirmation sur les êtres vivants présents, il faut confronter plusieurs indices. Une carte montre l’étendue d’un phénomène. Une observation locale peut renseigner sur sa composition. [8, 9]",
      "Une couleur inhabituelle ne permet pas à elle seule de nommer une espèce.",
      "Dans l’étude Tara Oceans, quelles régions manquent si l’on veut généraliser aux eaux profondes de tous les océans ?"
    ]
  ],
  "cellule-marine": [
    [
      0,
      "Que partagent les cellules ?",
      "Une bactérie marine et une cellule d’algue possèdent une membrane, du matériel génétique et des ribosomes qui participent à la fabrication des protéines. Dans la bactérie, l’ADN n’est pas enfermé dans un noyau. Chez les eucaryotes, une enveloppe délimite ce noyau. Cette différence concerne l’organisation interne de la cellule. [1, 2]",
      "Un organisme unicellulaire peut être eucaryote.",
      "Quels caractères seraient invisibles sur une image qui montrerait seulement le contour ?"
    ],
    [
      3,
      "Pourquoi des compartiments ?",
      "Dans une cellule d’algue photosynthétique, les chloroplastes permettent de capter l’énergie lumineuse. Les mitochondries participent à la respiration cellulaire. Une même cellule peut donc réaliser la photosynthèse et respirer. Les membranes internes séparent des réactions et permettent de maintenir des conditions différentes dans des espaces voisins. [2, 3]",
      "La respiration peut se poursuivre quand la lumière disparaît.",
      "Quelles observations appuient une origine endosymbiotique plutôt qu’une simple ressemblance de forme ?"
    ],
    [
      5,
      "Dans quel sens l’eau se déplace-t-elle ?",
      "Imagine deux compartiments séparés par une membrane laissant passer l’eau mais retenant le soluté. À pression initiale égale, le flux net d’eau va vers le compartiment le plus concentré en particules retenues. C’est l’osmose. L’eau circule dans les deux sens, mais les quantités qui traversent ne se compensent pas encore. [4, 5]",
      "À l’équilibre, des échanges individuels persistent même si le flux net est nul.",
      "Que faudrait-il connaître de la membrane pour transposer cette prédiction à une vraie cellule ?"
    ],
    [
      7,
      "Pourquoi la taille compte-t-elle ?",
      "Imagine une cellule cubique. En doublant son côté, on multiplie par quatre la surface disponible pour les échanges et par huit le volume intérieur. Chaque unité de volume dispose alors de deux fois moins de surface. Une cellule réelle peut s’écarter de cette géométrie, notamment en présentant une forme allongée. [1, 6]",
      "Pour un cube de côté a, le rapport surface sur volume vaut 6/a.",
      "Chez Smyth et ses collègues, quelles hypothèses séparent un signal optique d’une estimation du diamètre ?"
    ]
  ],
  "origine-evolution": [
    [
      0,
      "Comment lire le temps profond ?",
      "Un fossile daté atteste la présence d’un organisme à une époque donnée. Sa lignée pouvait déjà exister longtemps avant le plus ancien fossile retrouvé. Pour reconstituer cette histoire, on compare les âges des roches et les traces qu’elles ont conservées. Les périodes géologiques servent de repères communs entre régions. [1, 4]",
      "Une première occurrence connue fixe un âge minimal pour la présence d’une lignée.",
      "Comment une nouvelle découverte plus ancienne modifierait-elle cette borne ?"
    ],
    [
      3,
      "Comment une population change-t-elle ?",
      "Dans une population, les individus diffèrent. Si certaines différences sont héréditaires et que leurs porteurs laissent en moyenne davantage de descendants, leur fréquence peut augmenter au fil des générations. Le résultat dépend du milieu. Le hasard, notamment dans un petit groupe, peut lui aussi modifier les fréquences. [2]",
      "L’évolution se mesure sur plusieurs générations dans la population.",
      "Pourquoi une hausse de fréquence dans un seul groupe ne permet-elle pas d’écarter la dérive génétique ?"
    ],
    [
      5,
      "Comment lire une parenté ?",
      "Sur un arbre, suis deux branches vers leur point de rencontre. Ce nœud représente leur dernier ancêtre commun. Deux espèces actuelles sont les extrémités de deux histoires. L’endosymbiose ajoute un autre mécanisme à cette histoire, lorsqu’un organisme intégré durablement à un autre donne naissance à un compartiment cellulaire hérité. [3]",
      "Tourner deux branches autour d’un nœud conserve leurs liens de parenté.",
      "Comment représenter l’histoire d’une mitochondrie et celle de sa cellule hôte sur le même dessin ?"
    ],
    [
      7,
      "Qu’apporte une signature chimique ?",
      "Une empreinte fossile permet de décrire un contour. Elle renseigne moins directement sur les molécules que contenait l’organisme. Pour Dickinsonia, les chercheurs ont comparé les traces chimiques associées au fossile à celles du matériau qui l’entoure. La différence observée appuie une affinité animale. Elle ne restitue pas tous les détails de l’anatomie. [5]",
      "Le contexte de conservation est une partie de la preuve.",
      "Que deviendrait l’argument si les mêmes proportions de molécules apparaissaient dans toute la roche environnante ?"
    ]
  ],
  "plancton": [
    [
      0,
      "Un nageur peut-il dériver ?",
      "Un copépode peut se déplacer vers la surface la nuit et rester entraîné horizontalement par les courants. Le terme plancton décrit cette dépendance au mouvement de l’eau. Il réunit des organismes très différents. Le phytoplancton réalise la photosynthèse et le zooplancton se nourrit de matière organique. Certains organismes combinent plusieurs modes de nutrition. [1, 2]",
      "Distingue le mouvement par rapport à l’eau et le trajet observé depuis le rivage.",
      "Une photographie prise à midi suffit-elle à décrire l’abondance du zooplancton dans la couche superficielle ?"
    ],
    [
      4,
      "Pourquoi une efflorescence apparaît-elle ?",
      "Une population de phytoplancton augmente lorsque les gains dépassent les pertes. Un meilleur éclairement peut accélérer la production si des nutriments sont disponibles. Dans le même temps, les consommateurs prélèvent des cellules et les courants peuvent déplacer la nappe. Une image plus verte peut donc avoir plusieurs explications. [2, 3]",
      "Pour expliquer un changement local, compare croissance, consommation et transport.",
      "Comment distinguer une nappe arrivée avec un courant d’une augmentation sur place ?"
    ],
    [
      6,
      "Quel trajet suit le carbone ?",
      "Une partie du carbone fixé en surface est consommée dans la couche éclairée. Une autre descend avec des particules. Certains animaux se nourrissent près de la surface la nuit puis rejoignent des eaux plus profondes où ils respirent et rejettent de la matière. Ces trajets contribuent à des voies distinctes de transport. [4, 5]",
      "Franchir une profondeur donnée et rester longtemps hors de l’atmosphère sont deux questions différentes.",
      "Quelles mesures supplémentaires faudrait-il pour passer d’une distance de migration à un flux de carbone ?"
    ],
    [
      8,
      "Comment interpréter un pourcentage ?",
      "Suppose que 20 unités de carbone sur 100 franchissent un premier niveau. Si 40 % de ce qui arrive franchit chaque niveau suivant, il en reste successivement 8, puis 3,2, puis 1,28. Les pertes successives portent chaque fois sur un stock plus petit. Ce calcul fictif illustre le modèle du laboratoire. [4]",
      "Indique toujours si le pourcentage porte sur la quantité initiale ou sur l’étape précédente.",
      "Dans la synthèse de Clements et ses collègues, pourquoi les estimations de transport actif dépendent-elles de la profondeur de référence ?"
    ]
  ],
  "algues-plantes": [
    [
      0,
      "Feuille ou lame ?",
      "Une laminaire et une posidonie forment toutes deux un couvert sous l’eau. La laminaire est une algue brune maintenue au substrat par un crampon. La posidonie est une plante à fleurs, avec des racines et une tige appelée rhizome. La ressemblance des silhouettes tient en partie aux mêmes contraintes du milieu. [1, 2, 3]",
      "Pour identifier une plante marine, cherche plusieurs caractères concordants.",
      "Une photo limitée aux extrémités des lames permet-elle de trancher entre ces deux organisations ?"
    ],
    [
      3,
      "Jusqu’où pénètre la lumière ?",
      "Deux herbiers placés à la même profondeur peuvent recevoir des éclairements différents. Dans un modèle d’atténuation exponentielle, chaque mètre supplémentaire retire une fraction de la lumière restante. À dix mètres, deux eaux fictives laissent passer environ 37 % et 14 % de la lumière de surface. La différence s’accumule pendant la traversée. [2, 4]",
      "Un seuil lumineux choisi pour un exercice ne fixe pas une limite universelle pour les herbiers.",
      "Quel effet aurait un changement de turbidité sur l’interprétation d’une carte des profondeurs ?"
    ],
    [
      5,
      "Que change un couvert végétal ?",
      "Les feuilles de posidonie et les grandes lames de kelp créent des espaces où des organismes trouvent des abris. Dans un herbier, les parties souterraines contribuent aussi à stabiliser les sédiments. La disparition du couvert transforme ainsi les conditions physiques offertes aux animaux qui y vivent. [3, 4]",
      "Distingue l’effet du couvert sur l’habitat de son rôle dans la production de matière organique.",
      "Quels facteurs autres que le couvert expliqueraient un écart de richesse entre deux sites ?"
    ],
    [
      7,
      "Davantage de fleurs, meilleure santé ?",
      "Dans l’étude de Ruiz et ses collègues, la floraison a augmenté dans le groupe exposé à la chaleur alors que la croissance des feuilles diminuait. Ces deux résultats peuvent coexister. La floraison renseigne sur une étape de la reproduction. La survie des jeunes plantes et le maintien de la surface de l’herbier demandent d’autres observations. [5]",
      "Une réponse à court terme ne décrit pas à elle seule l’avenir d’un herbier.",
      "Quelle observation à plus long terme permettrait de relier la floraison au renouvellement de la population ?"
    ]
  ],
  "invertebres": [
    [
      0,
      "Que signifie « invertébré » ?",
      "Une éponge et un poulpe n’ont ni l’un ni l’autre de colonne vertébrale. Ce constat rassemble des animaux dont l’organisation diffère profondément. Pour comprendre leurs parentés, compare des caractères qu’ils possèdent et replace ces caractères sur un arbre. La seule absence de vertèbres ne résout pas la question. [1, 2]",
      "Un regroupement commode pour décrire des animaux ne correspond pas toujours à une branche de l’arbre.",
      "Pourquoi les échinodermes compliquent-ils une classification fondée sur la silhouette adulte ?"
    ],
    [
      2,
      "Comment obtenir de la nourriture ?",
      "Chez une éponge, l’eau circule dans un ensemble de canaux et des cellules captent des particules. Chez de nombreux cnidaires, les tentacules portent des cellules spécialisées qui contribuent à saisir les proies. Dans les deux cas, mettre de la nourriture à portée et la retenir sont deux fonctions à distinguer. [1]",
      "Le volume d’eau traversé et la quantité réellement captée sont des grandeurs différentes.",
      "Comment deux filtreurs traitant le même volume d’eau peuvent-ils retenir des quantités différentes ?"
    ],
    [
      4,
      "Pourquoi comparer une moule et un poulpe ?",
      "La moule reste fixée et se nourrit par filtration. Le poulpe se déplace et capture des proies. Tous deux appartiennent aux mollusques. Leur manteau et les transformations du pied musculaire renseignent sur leur histoire commune. Chercher seulement une coquille externe ferait manquer de nombreux mollusques. [1]",
      "Le mode de nutrition peut changer au sein d’une même lignée.",
      "Quel caractère utiliserais-tu pour vérifier une identification lorsque la coquille est absente ?"
    ],
    [
      8,
      "Que mesure un débit de filtration ?",
      "Un filtre fictif reçoit deux litres d’eau par heure contenant chacun cent particules. Deux cents particules lui parviennent donc en une heure. Avec une efficacité de 60 %, il en retient cent vingt. Si la même eau repasse sans apport nouveau, la concentration baisse et ce rythme ne peut pas rester constant.",
      "Avant de multiplier un débit par une durée, vérifie que l’apport reste stable.",
      "Dans l’étude du génome du poulpe, pourquoi le nombre de gènes ne suffit-il pas à expliquer un comportement ?"
    ]
  ],
  "poissons-vertebres": [
    [
      0,
      "Comment respirer en mer ?",
      "Les branchies de nombreux poissons offrent une grande surface où l’oxygène dissous passe de l’eau vers le sang. Un dauphin possède des poumons. Il doit rejoindre la surface pour renouveler l’air, même quand son corps reste presque entièrement immergé. Une silhouette adaptée à la nage ne révèle donc pas le mode respiratoire. [1, 2]",
      "Distingue l’endroit où vit l’animal et le milieu dans lequel il prélève son oxygène.",
      "Comment la nécessité de respirer en surface influence-t-elle la probabilité d’observer un mammifère marin ?"
    ],
    [
      3,
      "Pourquoi le sel pose-t-il problème ?",
      "Chez beaucoup de poissons osseux marins, les liquides corporels sont moins concentrés en solutés que l’eau de mer. Une perte d’eau par osmose tend à se produire. Boire de l’eau de mer aide à la compenser, mais apporte des sels. Les branchies participent à l’élimination de l’excès de certains ions. [1]",
      "Une solution au problème de l’eau crée une contrainte sur le bilan des sels.",
      "Pourquoi faut-il vérifier le groupe étudié avant d’appliquer ce modèle à un requin ?"
    ],
    [
      5,
      "Que révèle un déplacement ?",
      "Un vertébré marin peut changer de zone pour se nourrir, rejoindre un site de reproduction ou trouver des conditions thermiques différentes. Une carte des positions décrit son trajet. Pour en comprendre la cause, confronte les dates de passage aux conditions du milieu et au stade de vie de l’animal. [2, 4]",
      "Une trajectoire compatible avec une hypothèse peut aussi en admettre une autre.",
      "Quelle information aiderait à distinguer migration saisonnière et déplacement lié aux proies ?"
    ],
    [
      8,
      "Compter sans compter deux fois",
      "Sur quarante hippocampes photographiés une première fois, dix sont reconnus parmi cinquante individus lors d’une seconde observation fictive. Si la proportion de 10 sur 50 reflète celle des 40 individus connus dans la population, on estime un effectif de 40 ÷ 0,20 = 200. Ce résultat dépend de la reconnaissance des individus. [3]",
      "Si deux correspondances échappent à l’observateur, l’estimation monte à 250 à effectifs observés inchangés.",
      "Comment les performances différentes de la reconnaissance chez les adultes et les jeunes pourraient-elles fausser une estimation ?"
    ]
  ],
  "reseaux-trophiques": [
    [
      0,
      "Dans quel sens tracer la flèche ?",
      "Une flèche allant du phytoplancton vers un copépode signifie que le copépode consomme le phytoplancton. Elle suit le transfert de matière vers le consommateur. Si un poisson consomme plusieurs proies, plusieurs flèches arrivent sur lui. Une suite de flèches est une chaîne parmi les nombreux trajets possibles du réseau. [1]",
      "Formule chaque lien en une phrase pour vérifier le sens choisi.",
      "Quelles voies disparaissent du dessin si l’on oublie les débris organiques ?"
    ],
    [
      3,
      "Pourquoi l’énergie disponible diminue-t-elle ?",
      "Sur 10 000 unités de production initiale, un transfert de 10 % donne 1 000 unités de production au niveau suivant. Deux autres transferts identiques donnent 100 puis 10. Une partie des ressources reste non consommée, une autre est rejetée ou utilisée dans la respiration. Le taux de 10 % est ici une hypothèse. [1]",
      "La production se rapporte à une durée. La biomasse est un stock mesuré à une date.",
      "Comment une faible biomasse de phytoplancton peut-elle soutenir une production importante ?"
    ],
    [
      5,
      "Que se passe-t-il si un prédateur disparaît ?",
      "Une loutre de mer peut consommer des oursins qui broutent les kelps. Si les oursins échappent davantage à la prédation, leur broutage peut augmenter et le couvert de kelp régresser. L’effet de la loutre sur les algues est indirect. Il dépend entre autres du nombre de jeunes oursins qui rejoignent la population. [3]",
      "Un même lien alimentaire peut avoir des conséquences différentes selon les sites.",
      "Quelles variations du milieu pourraient modifier le kelp indépendamment des loutres ?"
    ],
    [
      7,
      "Comment reconstituer un régime ?",
      "Un contenu digestif renseigne sur des repas récents. Les signatures chimiques des tissus peuvent intégrer une période plus longue. Pour les interpréter, il faut disposer de références adaptées au réseau local. Un écart entre les deux approches peut traduire un changement de régime ou des périodes d’observation différentes. [2]",
      "Une position trophique moyenne peut résulter de plusieurs combinaisons de proies.",
      "Dans le tableau de la mer des Wadden, quelles estimations peut-on vraiment distinguer en tenant compte des incertitudes ?"
    ]
  ]
};
for(const lesson of marineBiologyCourse.lessons)lesson.revision=(lesson.revision??1)+1;

function marineReadingPlan(lesson,cite,offline=false){
 const steps=marineReading[lesson.id];
 const prefix=offline?lesson.id+'-':'';
 const plan=offline?'':`<div class="power-switch" role="group" aria-label="Parcours de lecture rapide">
  ${learningPaths.map(({id,label},i)=>`<button type="button" data-power-choice="${i}" data-power-level="${id}" aria-pressed="false">${e(label)}</button>`).join('')}
  </div><div class="power-guide"><div data-power-route role="status"></div>
  <button type="button" data-power-resume hidden>Reprendre</button></div>
  <details class="quick-path-menu"><summary id="lesson-plan" tabindex="-1">Sommaire du cours</summary>
  <ol>${steps.map((row,i)=>`<li><a href="#marine-step-${i}" data-plan-link>${e(row[1])}</a></li>`).join('')}</ol></details>`;
 const body=steps.map(([start,title,explanation,tip,inquiry],i)=>{
  const end=steps[i+1]?.[0]??lesson.sections.length;
  const full=lesson.sections.slice(start,end).map(([heading,text],k)=>{
   const n=start+k;
   return `<h3 id="${prefix}lesson-section-${n}" tabindex="-1">${e(heading)}</h3>`+
    text.split('\n\n').map((p,j)=>`<p data-power-paragraph="${i}-s${n}-${j}" tabindex="-1">${cite(p)}</p>`).join('');
  }).join('');
  const figure=marineFigure(lesson.id,i);
  const intro=explanation.split(/(?<=[.!?]) (?=[A-ZÀÉÈÎÇ])/u).map((t,j)=>`<span${j&&j%2===0?' class="power-break"':''}>${cite(t)}</span>`).join(' ');
  return `<details class="power-step" data-power-step="${i}" ${i===0||offline?'open':''}>
   <summary id="${prefix}marine-step-${i}" tabindex="-1">${i+1}. ${e(title)}</summary>
   <p data-power-paragraph="${i}-intro" tabindex="-1">${intro}</p>
   ${marinePhotograph(lesson.id,i,offline)}${figure}${lessonVideos("biologie-marine",lesson.id,i,offline)}<aside class="power-take"><strong>À retenir</strong>${e(tip)}</aside>
   <details class="power-extra" ${offline?'open':''}><summary>Approfondir · ${e(lesson.sections[start][0].replace(/^\d+\. /,''))}</summary>${full}</details>
   ${!offline&&i===steps.length-1?'<p><a data-plan-link href="#marine-method">Préparer l’exercice avec des exemples résolus</a></p>':''}
   ${offline?`<aside><strong>Question de recherche</strong>${e(inquiry)}</aside>`:`<button type="button" data-power-next="${i}">Suite</button>`}</details>`;
 }).join('');
 return {plan,body:`<section class="physics-explained" data-marine-reading aria-label="Cours illustré">${body}</section>${marineMethodMarkup(lesson.id,offline)}`};
}

// Schémas originaux. Les données numériques sont distinguées des croquis conceptuels.
function marineFigure(id,i){
 const ink='#153b4d',sea='#126883',leaf='#126445',amber='#a84318',light='#b8ded6';
 const label=(x,y,t,c=ink)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-size="15" font-weight="600">${e(t)}</text>`;
 const path=(d,c=ink,w=2,f='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}" stroke-linejoin="round" stroke-linecap="round"/>`;
 const dot=(x,y,r,c=sea)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
 const arrow=(x,y,n,a=0,c=sea)=>`<g transform="translate(${x} ${y}) rotate(${a})">${path('M0 0H'+n,c,3)}${path('M'+n+' 0l-9 -4v8Z',c,1,c)}</g>`;
 const fig=(caption,art,ref)=>`<figure class="power-figure" data-power-figure="${id}-${i}">
  <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 360 180" role="img" aria-label="${e(caption)}">
  <rect width="360" height="180" rx="14" fill="#eff7f5"/>${art}</svg>
  <figcaption>${e(caption)} <small>Schéma original · ${e(ref)}</small></figcaption></figure>`;
 const bars=(caption,rows,scale,ref='Exemple fictif, échelle linéaire')=>fig(caption,rows.map(([t,n,u],k)=>{
  const y=90+(k-(rows.length-1)/2)*41;
  return label(58,y+5,t)+`<rect x="116" y="${y-10}" width="${n*scale}" height="20" rx="2" fill="${[sea,leaf,amber,ink][k]}"/>`+label(317,y+5,u);
 }).join(''),ref);
 const flow=(caption,nodes,ref)=>fig(caption,nodes.map(([a,b],k)=>{
  const x=60+k*120;
  return dot(x,80,40,light)+label(x,85,a)+label(x,151,b)+(k<2?arrow(x+43,80,32):'');
 }).join(''),ref);
 const fish=(x,y,c=sea)=>`<g transform="translate(${x} ${y})">${path('M-25 0Q0 -24 29 0Q0 24 -25 0L-39 12V-12Z',c,1,c)}${dot(15,-2,2.4,'white')}</g>`;
 const grass=(x,y,c=leaf)=>[-1,0,1].map(s=>path(`M${x} ${y}q${s*14} -35 ${s*26} -60`,c,5)).join('');
 const a=marineCycleOneIds.indexOf(id);
 if(a<0&&typeof oceanFigure==="function"&&marineCycleFourIds.includes(id))return oceanFigure(id,i,{fig,bars,flow,label,path,arrow,dot});
 if(a<0&&typeof strategyFigure==="function"&&marineCycleThreeIds.includes(id))return strategyFigure(id,i,{fig,bars,flow,label,path,arrow,dot});
 if(a<0&&typeof ecosystemFigure==="function")return ecosystemFigure(id,i,{fig,flow,bars,label});
 switch(a+'-'+i){
 case '0-0':return fig('À 30 m, la pression absolue approche 4 bars. La lumière restante dépend aussi de la transparence.',
   [0,1,2,3].map(k=>`<rect x="80" y="${10+40*k}" width="145" height="40" fill="${['#c4e8e5','#92d4d7','#559bb0','#1b5779'][k]}"/>`+label(41,32+40*k,k*10+' m')+label(280,32+40*k,(1+k)+(k?' bars':' bar'))).join('')+arrow(154,18,140,90,ink),'NOAA [2, 3] · ordre de grandeur');
 case '0-1':return fig('Le plancton dérive dans la colonne d’eau, le poisson nage et l’oursin se déplace sur le fond.',
   arrow(20,25,133)+[0,1,2,3,4].map(k=>dot(37+k*22,46+7*(k%2),4,leaf)).join('')+label(240,41,'Plancton')+fish(135,91)+label(240,96,'Necton')+path('M20 155Q140 140 340 155',amber,4)+dot(81,133,15,ink)+Array.from({length:12},(_,k)=>path(`M81 133l${21*Math.cos(k*Math.PI/6)} ${21*Math.sin(k*Math.PI/6)}`,ink)).join('')+label(240,137,'Benthos'),'Repères écologiques [1] · tailles relatives simplifiées');
 case '0-2':return fig('Deux sources d’énergie permettent de fixer du carbone minéral et de produire de la matière organique.',
   dot(64,43,20,'#edb251')+label(64,83,'Lumière')+label(260,42,'Réactions')+label(260,62,'chimiques')+arrow(85,94,58,27)+arrow(260,82,66,142)+label(180,153,'Matière organique',leaf),'NASA et NOAA [5, 7] · voies simplifiées');
 case '1-0':return fig('L’ADN est dans une région sans enveloppe nucléaire à gauche, dans un noyau à droite.',
   '<rect x="20" y="46" width="130" height="62" rx="31" fill="#c6e7dc" stroke="#126445" stroke-width="3"/>'+path('M44 76q18 -39 31 0t27 -1t24 5',sea,4)+dot(261,77,56,light)+dot(261,77,29,sea)+label(261,82,'Noyau','white')+label(85,157,'Bactérie')+label(261,157,'Eucaryote'),'OpenStax [1, 2] · tailles non comparables');
 case '1-2':return fig('La membrane retient les solutés. À pression initiale égale, davantage d’eau passe vers la droite que vers la gauche.',
   path('M17 25V138H343V25',ink,3)+path('M180 24V138',leaf,4)+[39,90,135,210,230,260,280,305,330,218,292].map((x,k)=>dot(x,k<9?104+15*(k%2):43,6,amber)).join('')+arrow(96,60,158)+arrow(213,82,64,180)+label(86,160,'Moins concentré')+label(266,160,'Plus concentré'),'OpenStax [4] · solutés en orange, flux d’eau en bleu');
 case '1-3':return bars('Rapport surface sur volume en unités inverses de longueur. Chaque doublement du côté divise le rapport par deux.',[['Côté 1',6,'6'],['Côté 2',3,'3'],['Côté 4',1.5,'1,5']],26,'Modèle géométrique du cube');
 case '2-0':return fig('Une trace datée établit une présence à cette date. Une origine plus ancienne reste possible.',
   arrow(26,94,307)+path('M65 70H194',amber,4)+dot(194,94,8,leaf)+label(118,48,'Origine possible',amber)+label(194,127,'Fossile daté',leaf)+label(57,159,'Passé')+label(303,159,'Présent'),'Temps relatif · principe de lecture [1, 4]');
 case '2-1':return fig('Le caractère orange passe de deux à cinq individus sur dix. Ce décompte seul ne distingue pas sélection et hasard.',
   [2,5].map((n,r)=>label(64,56+r*72,r?'Plus tard':'Départ')+Array.from({length:10},(_,k)=>dot(129+k*22,51+72*r,8,k<n?amber:sea)).join('')).join(''),'Population fictive [2]');
 case '2-2':return fig('A et B partagent un ancêtre commun plus récent que celui qu’ils partagent avec C.',
   path('M26 90H91V53H195V26H309M195 53V82H309M91 90V146H309',sea,4)+dot(91,90,6,amber)+dot(195,53,6,amber)+['A','B','C'].map((t,k)=>label(330,[31,87,151][k],t)).join('')+label(184,120,'Ancêtres communs',amber),'Arbre fictif · longueurs sans échelle de temps');
 case '3-0':return fig('La dérive horizontale et une nage verticale peuvent coexister.',
   arrow(35,42,270)+label(166,28,'Courant')+arrow(174,142,79,-90,leaf)+dot(174,143,9,amber)+label(243,110,'Remontée',leaf)+label(64,150,'Profondeur'),'NOAA [1] · directions indicatives');
 case '3-2':return fig('Sur un trajet fictif de 20 à 120 m, la migration représente 100 m dans un sens et 200 m aller-retour.',
   path('M22 18H338',sea,4)+label(75,49,'Nuit · 20 m')+label(85,157,'Jour · 120 m')+arrow(177,43,108,90)+arrow(219,151,108,-90,leaf)+label(280,101,'100 m'),'Calcul de distance [5] · profil fictif');
 case '3-3':return bars('Quantité restante par rapport aux 100 unités initiales. À partir du premier niveau, chaque étape en conserve 40 %.',[['Niveau 1',20,'20'],['Niveau 2',8,'8'],['Niveau 3',3.2,'3,2'],['Niveau 4',1.28,'1,28']],8);
 case '4-0':return fig('Le crampon de la laminaire assure sa fixation. Chez la posidonie, les racines partent du rhizome.',
   path('M15 111H345',amber,3)+path('M82 106Q61 75 82 62Q50 34 100 15Q128 44 91 65L86 107Z',leaf,2,light)+path('M63 113L82 104L102 113M211 116H310',leaf,6)+grass(232,110)+grass(288,110)+[222,244,268,292].map(x=>path('M'+x+' 117l-7 19',amber,3)).join('')+label(80,161,'Crampon')+label(257,161,'Rhizome et racines'),'OFB et NOAA [2, 3] · morphologie simplifiée');
 case '4-1':return bars('Lumière restante à 10 m pour deux coefficients d’atténuation en m⁻¹. La surface sert de référence.',[['Surface',100,'100 %'],['k = 0,1',marineLight(10,.1),'36,8 %'],['k = 0,2',marineLight(10,.2),'13,5 %']],1.6);
 case '4-3':return fig('Après exposition à la chaleur, les fleurs sont plus fréquentes et le développement des feuilles diminue par rapport au témoin.',
   label(180,30,'Comparaison au témoin')+arrow(90,123,65,-90,leaf)+arrow(268,58,65,90,amber)+label(90,151,'Floraison',leaf)+label(268,151,'Croissance foliaire',amber),'Ruiz et coll. [5] · sens des effets uniquement');
 case '5-1':return fig('Sur dix particules qui arrivent, six sont retenues et quatre passent. Les nombres illustrent une efficacité de 60 %.',
   path('M183 21V132',leaf,6)+Array.from({length:10},(_,n)=>dot(39+n%2*20,34+20*Math.floor(n/2),5)).join('')+arrow(77,78,66)+Array.from({length:6},(_,n)=>dot(172,31+18*n,6,amber)).join('')+arrow(205,78,52)+[0,1,2,3].map(n=>dot(292,45+n*20,5)).join('')+label(53,155,'10 entrées')+label(177,155,'6 retenues')+label(292,155,'4 sorties'),'Bilan fictif du laboratoire');
 case '5-2':return fig('La moule et le poulpe partagent une parenté malgré des modes de nutrition différents.',
   path('M35 89H163V41H207M163 89V133H207',sea,3)+label(89,74,'Mollusques')+label(271,35,'Moule')+label(271,57,'Filtration',leaf)+label(271,125,'Poulpe')+label(271,147,'Prédation',leaf),'OpenStax [1] · deux exemples parmi les mollusques');
 case '5-3':return bars('Sur 200 particules arrivant en une heure, 120 sont retenues et 80 poursuivent leur trajet.',[['Arrivée',200,'200'],['Rétention',120,'120'],['Sortie',80,'80']],.8);
 case '6-0':return fig('Le poisson prélève l’oxygène dissous par les branchies. Le dauphin renouvelle l’air de ses poumons en surface.',
   path('M22 78H338',sea,4)+label(81,34,'Air')+arrow(145,17,45,90)+label(249,45,'Dauphin')+label(248,66,'Poumons',leaf)+fish(70,121)+arrow(145,121,39,180)+label(244,114,'Poisson')+label(244,137,'Branchies',leaf)+label(69,157,'Eau'),'OpenStax [1, 2] · représentation fonctionnelle');
 case '6-1':return fig('Chez de nombreux poissons osseux marins, boire compense des pertes d’eau. Les branchies excrètent certains ions.',
   fish(162,92)+arrow(310,92,102,180)+label(279,74,'Eau bue')+arrow(149,66,44,-90)+label(237,35,'Eau perdue')+arrow(149,115,41,90,amber)+label(249,149,'Ions excrétés',amber),'Bilan partiel [1] · sens des échanges');
 case '6-3':return bars('Population estimée pour 40 puis 50 observations. Moins de correspondances reconnues augmente l’estimation.',[['10 reprises',200,'200'],['8 reprises',250,'250']],.64,'Exemple fictif de photo-identification [3]');
 case '7-0':return flow('La flèche va de la ressource au consommateur. Chaque organisme ne représente ici qu’un maillon possible.',[['Algue','Producteur'],['Copépode','Brouteur'],['Poisson','Prédateur']],'Chaîne simplifiée [1]');
 case '7-1':return bars('Production après trois transferts, en kJ/m²/an. Le modèle part de 10 000 kJ/m²/an avec un rendement identique à chaque étape.',[['10 %',10,'10'],['15 %',33.75,'33,75'],['20 %',80,'80']],2);
 case '7-2':return flow('Les oursins broutent le kelp et les loutres consomment les oursins. Les flèches suivent les transferts alimentaires.',[['Kelp','Producteur'],['Oursin','Brouteur'],['Loutre','Prédateur']],'Estes et Duggins [3] · extrait du réseau');
 default:return '';
 }
}

// Numéros bibliographiques historiques et pistes de correction rédigées pour le cours.
const marineDocumentGuides={
 'ocean-monde-vivant':[
  [2,'Deux plongeurs descendent à 15 m, l’un en eau claire, l’autre après une crue. Lequel reçoit le plus de lumière à éclairement de surface égal ?','Les particules en suspension diffusent ou absorbent une partie de la lumière. Une eau plus trouble laisse généralement parvenir moins de lumière au plongeur, même à profondeur identique.'],
  [1,'Au-dessus d’un plateau continental, une méduse nage à deux mètres du fond. Faut-il la classer dans le benthos ?','La proximité du fond ne suffit pas. L’animal évolue ici dans la colonne d’eau, en milieu pélagique. Une anémone fixée au même endroit sur le substrat serait benthique.'],
  [8,'L’étude porte sur la couche éclairée. Quelle affirmation sur la diversité des abysses dépasserait ses résultats ?','Conclure que les organismes non détectés en surface sont absents des grandes profondeurs serait injustifié. Il faudrait des prélèvements profonds et une méthode de détection comparable.']
 ],
 'cellule-marine':[
  [7,'Sur le dessin de la cellule, suis le trajet d’une molécule d’eau depuis le milieu marin jusqu’au cytoplasme. Quelle frontière franchit-elle ?','Elle traverse la membrane plasmique. Même en présence d’une paroi externe, la membrane règle sélectivement les échanges entre l’intérieur de la cellule et le milieu.'],
  [4,'Une cellule passe dans une eau moins salée. Les solutés restent de leur côté de la membrane. Dans quel sens débute le flux net d’eau si les pressions sont égales et le milieu extérieur moins concentré ?','L’eau entre par osmose. Des molécules passent dans les deux sens, mais le bilan initial est dirigé vers le compartiment le plus concentré en solutés non diffusibles.'],
  [6,'Deux populations donnent un signal optique différent. Peut-on déduire laquelle contient le plus de cellules ?','La taille des cellules et leurs propriétés optiques influencent aussi le signal. Il faut un comptage indépendant ou un étalonnage adapté avant de convertir le signal en abondance.']
 ],
 'origine-evolution':[
  [4,'Pourquoi des empreintes de parties molles changent-elles notre représentation des mers anciennes ?','Les organismes dépourvus de squelette se conservent rarement. Un site exceptionnel révèle une part de la diversité qui échappe aux assemblages dominés par les coquilles.'],
  [2,'Après une tempête, seuls quelques individus subsistent. La fréquence d’un allèle augmente. Est-ce une preuve de sélection ?','Un échantillon de survivants peut différer par hasard de la population de départ. Pour défendre la sélection, il faut relier le caractère héréditaire au succès de survie ou de reproduction.'],
  [5,'Dans l’étude de Dickinsonia, pourquoi comparer les molécules du fossile à celles du sédiment voisin ?','Le sédiment donne un témoin du fond chimique local. Un profil distinct associé au fossile renforce l’interprétation biologique, sans restituer à lui seul toute son anatomie.']
 ],
 'plancton':[
  [1,'Une larve de poisson remue ses nageoires. Peut-elle néanmoins faire partie du plancton ?','Oui. Elle peut nager sur une courte distance tout en restant entraînée par les courants à l’échelle de son déplacement. Ce statut peut changer au cours de sa vie.'],
  [7,'Dans la partie sur Tara Océans, repère deux étapes qui séparent l’eau de mer d’un inventaire génétique. Que risque-t-on de manquer ?','Le prélèvement et le fractionnement par taille déterminent ce qui sera analysé. Le séquençage renseigne ensuite sur le matériel génétique récupéré. Un organisme exclu par le filet peut manquer à l’inventaire.'],
  [5,'Un copépode mange près de la surface la nuit puis redescend. Quel processus laisse une partie du carbone en profondeur même si l’animal remonte ?','La respiration en profondeur libère du carbone inorganique dissous. L’excrétion et les déjections peuvent aussi contribuer au transfert. La seule distance parcourue ne mesure donc pas le flux de carbone.']
 ],
 'algues-plantes':[
  [2,'Sur une posidonie, quelles structures permettent de la distinguer d’une grande algue brune ?','Cherche les feuilles portées par un rhizome et les véritables racines. La posidonie est une plante à fleurs. Un crampon d’algue peut assurer la fixation sans être une racine.'],
  [1,'Compare une diatomée et une algue brune. La taille suffit-elle pour déduire leur parenté ?','Une diatomée unicellulaire et une grande algue brune appartiennent toutes deux aux straménopiles. La taille renseigne ici sur leur organisation, mais leur parenté exige d’autres caractères.'],
  [5,'Compare le dispositif expérimental à la floraison observée en mer dans la référence 6. Quelle hypothèse le dispositif teste-t-il mieux ?','Un traitement thermique comparé à un témoin permet de tester l’effet du réchauffement dans les conditions étudiées. En mer, température, éclairement et état des herbiers peuvent varier ensemble. Fleurir ne garantit pas la survie des plantules.']
 ],
 'invertebres':[
  [1,'Une méduse et une moule sont toutes deux des invertébrés. Quelle différence de construction corporelle peux-tu décrire ?','Chez la méduse, l’organisation est principalement radiaire. Le corps de la moule présente un plan bilatéral. L’absence de vertèbres réunit ici des animaux très différents.'],
  [5,'Chez un bivalve filtreur, suis une particule portée par le courant d’eau. Quel autre rôle jouent les branchies ?','Les branchies ciliées retiennent des particules qui peuvent être acheminées vers la bouche. Elles assurent aussi les échanges gazeux. Une particule retenue peut être rejetée avant ingestion.'],
  [4,'Une famille de gènes est particulièrement nombreuse chez le poulpe. Que faudrait-il pour la relier à un comportement précis ?','Le nombre de copies ne décrit pas leur fonction. Il faudrait établir où et quand ces gènes sont exprimés et disposer de résultats fonctionnels indépendants reliant leur activité au comportement étudié.']
 ],
 'poissons-vertebres':[
  [2,'Un dauphin et un thon ont une silhouette fuselée. Quel caractère te permet de les distinguer au moment de respirer ?','Le dauphin ventile des poumons en prenant de l’air à la surface. Le thon extrait l’oxygène dissous avec ses branchies. La forme hydrodynamique est une ressemblance fonctionnelle.'],
  [1,'Comment un poisson osseux muni d’une vessie natatoire et un requin peuvent-ils maintenir leur position dans l’eau ?','Le premier peut ajuster le volume de gaz de sa vessie. Chez les requins, le foie riche en lipides contribue à la flottabilité et la nage peut fournir de la portance. Les besoins varient selon les espèces.'],
  [3,'Une photographie floue empêche de reconnaître un hippocampe déjà observé. Dans quel sens cela déplace-t-il l’estimation de l’effectif par capture-recapture ?','À nombres de captures constants, le nombre de correspondances diminue au dénominateur. L’effectif estimé augmente. Si aucune correspondance ne subsiste, le calcul simple devient impossible.']
 ],
 'reseaux-trophiques':[
  [4,'Trace deux flèches du consommé vers le consommateur entre le kelp, l’oursin et la loutre. Que prévois-tu si les loutres se raréfient ?','Le kelp nourrit l’oursin, qui nourrit la loutre. Si les oursins augmentent, le broutage peut réduire le kelp. C’est une prédiction à vérifier localement.'],
  [1,'Sur 1 000 kJ de production primaire, 15 % passent dans la production des herbivores puis 10 % dans celle des carnivores. Combien reste-t-il à ce dernier niveau ?','Les herbivores produisent 150 kJ et les carnivores 15 kJ. Le rendement global est de 1,5 %. Ces valeurs illustratives dépendent du réseau et de la période considérés.'],
  [3,'Confronte le récit simplifié de la NOAA aux comparaisons entre sites en Alaska. Quelles observations permettraient de tester une cascade trophique ?','Mesure l’abondance des loutres, la densité et la taille des oursins, puis la couverture du kelp. Compare plusieurs sites et plusieurs dates en tenant compte de la houle. Une seule photographie du kelp ne distingue pas ces mécanismes.']
 ]
};
function marineDocumentGuide(lesson,index){
 const row=marineDocumentGuides[lesson.id]?.find(([n])=>n===index+1);
 if(!row)return '';
 return `<aside class="marine-document"><strong>Lecture guidée</strong><p>${e(row[1])}</p><details><summary>Comparer ma réponse</summary><p>${e(row[2])}</p></details></aside>`;
}

// Chaque légende distingue le détail visible de l’interprétation proposée.
const marinePhotoNotes={
 'ocean-monde-vivant':['Au voisinage des sources hydrothermales','Des panaches rouges émergent de tubes blancs serrés sur la roche sombre.','Repère les panaches rouges des vers Riftia pachyptila, photographiés sur la dorsale des Galápagos.','Comment ces vers vivent-ils sans lumière ?','Le panache capte notamment du dioxygène et du sulfure. Des bactéries hébergées dans le ver utilisent l’énergie de l’oxydation du sulfure pour fabriquer de la matière organique à partir du CO₂. La photo montre les vers, les bactéries restent invisibles.'],
 'cellule-marine':['La paroi d’une diatomée','Un disque presque circulaire porte un motif régulier de petits points, au microscope.','Observe le motif qui couvre la valve de Coscinodiscus radiatus, photographiée au microscope à un grossissement de 600×.','Voit-on la membrane plasmique ?','Le disque ornementé est une partie du frustule, l’enveloppe rigide de silice. La membrane qui contrôle les échanges se trouve en dessous. On ne la distingue pas sur cette image.'],
 'origine-evolution':['Dickinsonia, une empreinte énigmatique','Empreinte ovale dans la roche, avec une ligne centrale et des reliefs répétés de part et d’autre.','Suis les motifs répétés de Dickinsonia costata de part et d’autre de l’axe médian. Le spécimen a été photographié au musée à Bruxelles.','Ces reliefs suffisent-ils pour établir une parenté ?','Des organismes éloignés peuvent présenter des motifs semblables. Les molécules étudiées sur d’autres fossiles de Dickinsonia apportent un indice indépendant en faveur d’une appartenance aux animaux.'],
 'plancton':['Les yeux d’un copépode','Deux lentilles claires surmontent le corps translucide d’un petit crustacé aux appendices latéraux.','Chez ce copépode du genre Corycaeus, repère les deux lentilles frontales. Le photographe indique une largeur de 200 µm, soit 0,2 mm, pour une lentille.','Des yeux et des appendices suffisent-ils à le classer parmi les nageurs autonomes ?','Il peut détecter son environnement et se déplacer localement. Pour distinguer plancton et necton, on compare sa capacité de déplacement à celle des masses d’eau. La photo seule ne mesure ni sa vitesse ni le courant.'],
 'algues-plantes':['Sous la canopée de posidonie','De longs rubans verts dressés côte à côte se détachent sur le bleu de l’eau.','À La Ciotat, les feuilles de Posidonia oceanica forment un couvert dense. Compare la lumière au sommet et à la base des faisceaux.','Comment vérifier l’effet de ce couvert sur la lumière ?','Compare simultanément l’éclairement au-dessus et sous les feuilles, puis au même niveau sur un fond voisin dégagé. Les zones sombres de la photo suggèrent une différence, sans en donner la mesure.'],
 'invertebres':['Les bras du poulpe commun','Un poulpe sur la roche déploie plusieurs bras. Des rangées de ventouses apparaissent sous les bras recourbés.','Sur Octopus vulgaris, suis un bras jusqu’à sa face interne pour repérer les ventouses.','Quel rapport avec le pied de la moule ?','Chez les céphalopodes, le pied ancestral des mollusques a notamment donné les bras. Chez la moule, le pied intervient dans la mise en place des filaments de fixation. Cette parenté repose sur l’anatomie comparée et le développement.'],
 'poissons-vertebres':['Reconnaître un hippocampe','Un hippocampe jaune moucheté se tient presque à la verticale devant un support alvéolé.','Observe le profil et les taches de cet hippocampe à long museau, Hippocampus guttulatus, photographié à l’aquarium de Monterey.','Comment comparer deux clichés sans compter deux fois le même individu ?','Photographie le même flanc sous un angle comparable. Compare plusieurs repères dont la stabilité a été vérifiée pour cette espèce. Si le flanc est masqué, garde la correspondance comme incertaine. La couleur seule ne suffit pas.'],
 'reseaux-trophiques':['La loutre et l’oursin','Une loutre de mer flotte sur le dos et tient un oursin sombre entre ses pattes.','Repère l’oursin entre les pattes de la loutre. Dans le réseau du cours, l’énergie passe de l’oursin vers la loutre.','La présence d’une loutre garantit-elle une forêt de kelp ?','L’image illustre une interaction entre deux individus. Pour tester un effet indirect sur le kelp, il faut aussi suivre le nombre d’oursins, leur activité de broutage et la couverture algale sur plusieurs sites.']
};
function marinePhotograph(id,step,offline=false){
 const p=marinePhotoAssets[id];
 if(!p||p.step!==step)return '';
 const [title,alt,caption,question,answer]=marinePhotoNotes[id];
 const link=(url,label)=>`<a href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(label)}</a>`;
 return `<figure class="marine-photo">
 <img src="data:image/webp;base64,${p.image}" width="${p.width}" height="${p.height}" alt="${e(alt)}" decoding="async">
 <figcaption><strong>${e(title)}</strong><p>${e(caption)}</p>
 <details><summary>${e(question)}</summary><p>${e(answer)}</p></details>
 <small>${link(p.source,p.credit)} · ${p.rights?link(p.rights,p.label):e(p.label)} · ${e(p.change)}</small>
 ${offline?'':'<button type="button" class="title-action" data-campus-click="marineAtlas|'+e(id)+'">Voir la fiche dans l’atlas</button>'}
 ${!offline&&id==='invertebres'?'<button type="button" class="title-action" data-campus-click="marineAtlas|poulpe">Anatomie interactive du poulpe</button><button class="title-action" type="button" data-campus-click="marineAtlas|anatomie-etoile">Anatomie interactive de l’étoile de mer</button><button type="button" class="title-action" data-campus-click="marineAtlas|anatomie-crabe">Anatomie interactive · Le crabe vert</button><button type="button" class="title-action" data-campus-click="marineAtlas|anatomie-oursin">Anatomie interactive · L’oursin violet</button><button type="button" class="title-action" data-campus-click="marineAtlas|anatomie-moule">Anatomie interactive · La moule commune</button>':''}
 ${!offline&&id==='poissons-vertebres'?'<button class="title-action" type="button" data-campus-click="marineAtlas|anatomie-sar">Anatomie interactive · Le sar à tête noire</button><button type="button" class="title-action" data-campus-click="marineAtlas|anatomie-hippocampe">Anatomie interactive · L’hippocampe moucheté</button>':''}
 ${!offline&&id==='plancton'?'<button class="title-action" type="button" data-campus-click="marineAtlas|anatomie-meduse">Anatomie interactive · La méduse œuf au plat</button>':''}
 </figcaption></figure>`;
}

// Les exemples utilisent des paramètres différents de ceux de la copie évaluée.
const marineMethods={
 'ocean-monde-vivant':{
  title:'Quelle ressource manque en premier ?',
  steps:[
   ['Comparer deux ressources','Pour produire de la matière organique, le phytoplancton a besoin de lumière et de nutriments. Dans ce modèle fictif, L et N indiquent ce que chaque ressource permettrait de produire sur une échelle commune de 0 à 100. Le facteur limitant est celui qui fixe le plafond le plus bas.','Production = min(L, N)','Min signifie « la plus petite valeur ». Si L = 35 et N = 50, la production vaut 35. Ajouter des nutriments ne change rien tant que la lumière manque.'],
   ['Doubler la lumière sans dépasser 100','Multiplie seulement L par deux. Si le résultat dépasse 100, remplace-le par 100. Compare cette nouvelle valeur à N, qui reste fixe.','Nouvelle lumière = min(2 × L, 100)','Avec L = 35, on obtient 70. La production atteint min(70, 50) = 50. Ce sont désormais les nutriments qui limitent. Avec L = 65 et N = 90, on plafonne 130 à 100, puis on retient 90. Si L et N sont égaux, augmenter une seule ressource ne suffit plus.'],
   ['Passer de la profondeur à la pression','On change de modèle. P désigne la pression absolue en bars et z la profondeur en mètres. L’air exerce déjà environ 1 bar à la surface. Chaque tranche de 10 m d’eau ajoute environ 1 bar.','P ≈ 1 + z / 10','À 45 m, l’eau ajoute 45 / 10 = 4,5 bars. On trouve 1 + 4,5 = 5,5 bars au total. À 0 m, on retrouve bien 1 bar. Cette approximation suppose une masse volumique constante.']
  ],
  check:['Si L = 60 et N = 40, combien produit-on après doublement de L ? À 25 m, quelle est la pression absolue ?','On plafonne 120 à 100. Les nutriments maintiennent la production à 40. Séparément, 1 + 25 / 10 donne environ 3,5 bars.']
 },
 'cellule-marine':{
  title:'Relier les dimensions de la cellule aux échanges',
  steps:[
   ['Construire le rapport surface sur volume','Un cube de côté a possède six faces carrées. La surface S mesure l’interface disponible pour les échanges et le volume V représente l’espace intérieur. Un micromètre (µm) vaut un millionième de mètre.','S = 6 × a²     V = a³     S/V = 6/a','Pour a = 3 µm, S = 6 × 3 × 3 = 54 µm² et V = 3 × 3 × 3 = 27 µm³. Donc S/V = 54/27 = 2 µm⁻¹. En doublant le côté, on divise ce rapport par deux.'],
   ['Prévoir le déplacement de l’eau','À pression égale, si seule l’eau franchit la membrane, compare les concentrations du même soluté. Le flux net initial d’eau va vers le côté le plus concentré.','Moins concentré → plus concentré','Avec 200 unités à l’intérieur et 250 à l’extérieur, l’eau sort de la cellule. À égalité, des molécules passent encore dans les deux sens, mais leurs flux se compensent.'],
   ['Mesurer un gain ou une perte','La référence est la masse de départ. Soustrais-la à la masse finale avant de diviser. Les deux masses doivent être dans la même unité.','Variation (%) = 100 × (fin − départ) / départ','De 8 à 7 g, la différence vaut −1 g. Le calcul 100 × (−1) / 8 donne −12,5 %. Le signe indique une perte. Un tissu végétal comporte des parois qui modifient sa réponse au gonflement.']
  ],
  check:['Un bâtonnet passe de 8 à 9 g. Son gain vaut-il 1 % ?','Il gagne 1 g sur 8 g, soit 100 × 1/8 = 12,5 %.']
 },
 'origine-evolution':{
  title:'Compter les descendants et situer un événement',
  steps:[
   ['Suivre chaque lignée','La génération 0 correspond au départ. Multiplie séparément chaque effectif par le nombre de descendants du même type. Recommence avec les nouveaux effectifs, sans ajouter les parents.','Fréquence de R = R / (R + S)','Au départ, 10 R et 20 S. Si chaque R laisse deux R et chaque S un S, on obtient 20 R et 20 S, puis 40 R et 20 S. La part de R passe de 10/30 à 20/40, puis à 40/60, soit 66,7 % à la deuxième génération.'],
   ['Choisir le bon dénominateur','Une proportion se calcule sur la population entière de la génération considérée. Pour l’exprimer en pourcentage, multiplie la fraction par 100.','Effectif après g doublements = départ × 2ᵍ','Trois doublements donnent 10 × 2 × 2 × 2 = 80. Si les deux groupes sont multipliés par le même nombre positif, leurs proportions restent les mêmes.'],
   ['Convertir un âge en jours écoulés','Ma signifie million d’années et Ga milliard d’années. Divise les Ma par 1 000 pour obtenir des Ga. L’âge t est compté depuis aujourd’hui, alors que le calendrier démarre à la formation de la Terre.','Jours écoulés = 365 × (4,54 − t) / 4,54','Un événement vieux de 1 135 Ma date de 1,135 Ga. Il survient après 4,54 − 1,135 = 3,405 Ga. Cela représente 365 × 3,405 / 4,54 = 273,75 jours. Un événement plus ancien tombe plus tôt dans cette année.']
  ],
  check:['Après deux générations, on compte 18 R et 6 S. Quelle est la proportion de R ?','18 sur 24, donc 18/24 = 0,75, soit 75 %. Le rapport 18/6 compare les deux groupes entre eux.']
 },
 plancton:{
  title:'Choisir la référence à chaque étape',
  steps:[
   ['Distinguer amplitude et trajet','L’amplitude est l’écart positif entre les deux profondeurs. L’aller-retour vertical minimal comporte deux fois cet écart.','Amplitude = profondeur maximale − profondeur minimale','Entre 20 et 170 m, la différence vaut 150 m. L’aller-retour vaut 300 m. Un trajet oblique peut être plus long.'],
   ['Suivre ce qui subsiste','Convertis le pourcentage en fraction en divisant par 100. À chaque transfert, pars de la quantité qui a atteint l’étape précédente. Pour le bilan final, reprends la quantité initiale comme référence.','Quantité suivante = quantité reçue × fraction conservée','Sur 800 unités, 25 % passent, soit 800 × 0,25 = 200. Deux transferts à 50 % laissent 100 puis 50 unités. Il reste 100 × 50 / 800 = 6,25 % du départ.'],
   ['Construire un test qui peut échouer','Une variation de couleur admet plusieurs causes. Sépare ce qui est visible de ton explication, puis précise ce que tu mesurerais au même endroit et aux mêmes dates.','Observation → hypothèse → prédiction → résultat contraire','Une eau brunit après une pluie. Si des sédiments en suspension l’expliquent, leur concentration devrait augmenter. Des concentrations durablement inchangées lors de plusieurs épisodes comparables fragiliseraient cette explication.']
  ],
  check:['Après deux transferts à 30 %, quelle part reste-t-il ?','0,30 × 0,30 = 0,09, soit 9 % du départ. Le second transfert porte sur les 30 % restants.']
 },
 'algues-plantes':{
  title:'Calculer la lumière reçue ou retrouver une profondeur',
  steps:[
   ['Passer de la profondeur à la lumière','I₀ est l’éclairement en surface, I celui qui reste à la profondeur z en mètres. Le coefficient k en m⁻¹ indique la rapidité de l’atténuation. Le produit k × z est sans unité.','Fraction restante I/I₀ = exp(−k × z)','À 5 m avec k = 0,08 m⁻¹, tape eˣ avec l’exposant −0,08 × 5 = −0,4. On obtient 0,6703, soit 67,0 %. La touche eˣ est parfois accessible par la seconde fonction de ln.'],
   ['Inverser le calcul','Pour chercher z, écris la fraction restante f entre 0 et 1. Le logarithme naturel ln défait l’exponentielle. Ainsi ln(f) = −k × z. Divise par −k pour isoler z.','z = −ln(f) / k','Pour 25 %, f = 0,25. Avec k = 0,08, calcule −ln(0,25) / 0,08 ≈ 17,3 m. Pour 10 %, utilise f = 0,10. Si ta calculatrice manque, exp(−1) ≈ 0,36788, exp(−2) ≈ 0,13534 et ln(0,10) ≈ −2,30259.'],
   ['Choisir des indicateurs de santé','Une floraison mesure une étape de la reproduction. Pour évaluer une population, distingue la croissance des individus, leur survie et le recrutement, c’est-à-dire l’arrivée de nouveaux individus établis.','Indicateur mesuré → conclusion possible → suivi à prévoir','Dans une parcelle fictive, 30 fleurs au lieu de 15 mais seulement 2 nouveaux plants au lieu de 5 indiquent une floraison accrue et un recrutement plus faible. Il faut suivre les deux au cours du temps.']
  ],
  check:['À seuil identique, que devient la profondeur si k double ?','Le numérateur ne change pas. Diviser par un coefficient deux fois plus grand donne une profondeur deux fois plus faible.']
 },
 invertebres:{
  title:'Relier un débit à une capture et justifier une comparaison',
  steps:[
   ['Compter les particules retenues','Le débit Q est le volume d’eau traité par heure. La concentration C donne les particules par litre. L’efficacité E est la fraction capturée. Multiplie le débit par la concentration pour annuler les litres, puis par E.','Capture horaire = Q × C × E','Avec 3 L/h et 80 particules/L, 240 particules passent chaque heure. Si 25 % restent dans le filtre, on en retient 240 × 0,25 = 60 par heure. En 5 h, cela donne 60 × 5 = 300.'],
   ['Changer une seule variable','Un calcul proportionnel suppose ici une eau renouvelée et une efficacité stable. À concentration et efficacité fixes, multiplie la capture par le même facteur que le débit.','Capture totale = capture horaire × durée','Passer de 3 à 9 L/h triple le débit. La capture passe donc de 60 à 180 particules par heure, puis à 900 en 5 h.'],
   ['Justifier une classification ou un indicateur','Un clade comprend un ancêtre et tous ses descendants. Pour juger une capacité, précise quel comportement tu observes et comment tu le mesures.','Définition → critère → vérification','Un ancêtre donne trois lignées A, B et C. En garder seulement deux en excluant C ne restitue pas tout ce clade. De même, compter les pièces d’un instrument ne mesure pas sa précision. Un nombre de gènes décrit un génome, alors qu’un test d’apprentissage suit des comportements.']
  ],
  check:['Une eau apporte 90 particules par heure. Le filtre en retient un tiers. Combien en 2 h ?','90 × 1/3 = 30 particules par heure, soit 60 en deux heures.']
 },
 'poissons-vertebres':{
  title:'Estimer les individus non observés',
  steps:[
   ['Raisonner avec une proportion','On reconnaît M individus à la première visite. À la seconde, on en observe n, dont r déjà vus. Si la population est fermée, bien mélangée, les individus également détectables et les identifications fiables, r/n estime la part M/N du total N déjà repérée.','r/n ≈ M/N donc N ≈ M × n / r','Avec M = 24, n = 30 et r = 6, on retrouve 6/30 = 0,20. Si 24 animaux représentent 20 % du total, celui-ci vaut environ 24/0,20 = 120.'],
   ['Repérer les biais','Le nombre de retrouvailles est au dénominateur. Une correspondance manquée le diminue. Des individus particulièrement visibles peuvent au contraire être retrouvés trop souvent.','Plus r augmente, plus N estimé diminue, à M et n fixes','Avec 12 retrouvailles, 24 × 30 / 12 = 60. Si r vaut zéro, la division est impossible. Cela ne veut pas dire que la population est vide.'],
   ['Ne pas changer d’échelle sans preuve','Une comparaison entre espèces associe des caractères. Elle ne modifie pas isolément un caractère chez un même individu. Cherche une autre variable qui pourrait expliquer le résultat.','Qui compare-t-on ? Quel facteur a été modifié ?','Si les grandes espèces parcourent en moyenne le double de la distance des petites, on ne peut pas en déduire qu’un individu doublera son trajet en grandissant. Les habitats peuvent aussi différer.']
  ],
  check:['Si une photographie floue empêche de reconnaître un animal déjà vu, quel est le sens du biais à effectifs observés fixes ?','Le nombre r diminue. Tant qu’il reste positif, la division donne une estimation trop grande par rapport au calcul sans cette erreur.']
 },
 'reseaux-trophiques':{
  title:'Distinguer transfert, régime alimentaire et effet indirect',
  steps:[
   ['Suivre un flux d’énergie','Une production en kJ/m²/an est une énergie par surface et par an. À chaque niveau, multiplie la production précédente par la fraction transférée. Garde la même unité.','Production suivante = production précédente × efficacité','Avec 2 000 kJ/m²/an et 20 % de transfert, on obtient 2 000 × 0,20 = 400, puis 80, puis 16 kJ/m²/an. Le taux est une hypothèse du modèle.'],
   ['Pondérer les ressources','La position trophique PT du consommateur est un niveau au-dessus de la moyenne de ses ressources. Chaque poids représente la part assimilée. Vérifie que le total vaut 1.','PT = 1 + somme des produits (part × niveau)','Avec 80 % de niveau 2 et 20 % de niveau 3, la moyenne vaut 0,80 × 2 + 0,20 × 3 = 2,2. Ajoute 1 pour obtenir 3,2.'],
   ['Lire une moyenne','n compte les observations. L’erreur standard (ES) mesure l’incertitude de la moyenne estimée. Un arrondi peut masquer une petite valeur.','Écart orienté = moyenne comparée − moyenne de référence','Si les moyennes sont 2,8 et 2,6, leur écart vaut 0,2. Une ES de 0,04 arrondie au dixième s’écrit 0,0. Le seul écart ne suffit pas pour établir une différence statistiquement significative.'],
   ['Donner un signe aux effets','Une flèche d’effet va de ce qui change à ce qui réagit. Écris + si la cible tend à augmenter et − si elle tend à diminuer lorsque la cause augmente. La flèche de consommation, elle, suit le transfert de nourriture.','Deux effets négatifs successifs donnent un effet indirect positif','Si les poissons réduisent les brouteurs et si les brouteurs réduisent les algues, davantage de poissons peut favoriser les algues. On suppose les autres influences inchangées.']
  ],
  check:['Un animal assimile autant de ressources de niveau 2 que de niveau 3. Quelle est sa PT ?','La moyenne vaut 0,5 × 2 + 0,5 × 3 = 2,5. La position du consommateur vaut 3,5.']
 }
};

function marineMethodMarkup(id,offline=false){
 const {title,steps,check}=marineMethods[id];
 const anchor=offline?'method-'+id:'marine-method';
 return `<section class="sea-method" aria-labelledby="${anchor}">
  <h3 id="${anchor}" tabindex="-1">Méthode · ${e(title)}</h3>
  <p>Les exemples utilisent d’autres valeurs que l’exercice. Refais chaque calcul avant de lire la suite.</p>
  ${steps.map(([heading,rule,formula,example],i)=>`<section>
   <h4>${i+1}. ${e(heading)}</h4><p>${e(rule)}</p>
   <p class="sea-rule"><strong>${e(formula)}</strong></p>
   <p><strong>Exemple résolu.</strong> ${e(example)}</p>
  </section>`).join('')}
  <aside><strong>À toi de vérifier</strong><p>${e(check[0])}</p>
   <details><summary>Vérifier mon raisonnement</summary><p>${e(check[1])}</p></details>
  </aside>
  ${offline?'':'<a data-plan-link href="#lesson-exercise">Passer à l’exercice ↓</a>'}
 </section>`;
}
function marineTaskMarkup(lesson){
 return '<ol class="sea-tasks">'+lesson.activity.split('\n').map(task=>'<li>'+e(task)+'</li>').join('')+'</ol>';
}
