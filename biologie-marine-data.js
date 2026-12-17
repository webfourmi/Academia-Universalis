// Première édition de reprise ; voir docs/biologie-marine-cycle1-reprise.md.
const marineCycleOneIds = ["ocean-monde-vivant","cellule-marine","origine-evolution","plancton","algues-plantes","invertebres","poissons-vertebres","reseaux-trophiques"];
const marineBiologyCourse = {
  "key": "biologie-marine",
  "subject": "Biologie marine",
  "title": "Biologie marine · Les fondements",
  "year": 1,
  "introduction": "Comprendre la vie dans les océans, du milieu physique aux réseaux trophiques. Cycle I : huit leçons prévues ; première leçon pilote en cours de réception.",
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
      "activity": "Laboratoire : dans un modèle fictif, lumière L et nutriments N sont des indices normalisés de 0 à 100. L’indice de production vaut min(L,N). Comparer A (L=80,N=20), B (L=30,N=70) et C (L=80,N=70). Pour chaque cas calculer l’indice, identifier le facteur limitant et prédire l’effet d’un doublement de lumière plafonné à 100. Puis calculer P à 10, 100 et 1 000 m. Énoncer les limites des deux modèles.",
      "correction": "A : 20, nutriments limitants ; doubler la lumière ne change pas la production. B : 30, lumière limitante ; après augmentation à 60, production 60. C : 70, nutriments limitants ; augmenter la lumière ne change pas la production. Pressions absolues approximatives : 2, 11 et 101 bars. Le modèle min(L,N) n’est pas une loi de croissance réelle ; les indices ne sont pas des mesures et les interactions, la température et les seuils physiologiques sont ignorés.",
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
          1,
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
  if(lesson.id!=='ocean-monde-vivant')return;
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
