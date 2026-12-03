const civilisations = [
{
  "id": "evolution-humaine",
  "revision": 2,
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
  "prerequisite": "Point de départ du cycle. Lire une frise de gauche à droite et distinguer un spécimen de l’espèce à laquelle il est attribué. Rappel : ka signifie millier d’années. Compter environ 2 heures hors TD et séminaire.",
  "sections": [
    [
      "Parentés",
      "Humains, chimpanzés et bonobos partagent un ancêtre commun. Les humains ne descendent pas des chimpanzés actuels. L’évolution est ramifiée, non une marche vers la perfection. [7] Imaginez une bifurcation : deux populations issues d’une même population ancestrale suivent des trajectoires différentes. Chaque branche peut à son tour se diviser, se maintenir ou disparaître. Les espèces actuelles se situent aux extrémités des branches survivantes. On peut donc représenter un proche parent à côté d’une lignée, sans le placer sur le chemin qui mène à cette lignée."
    ],
    [
      "Les preuves",
      "Fossiles, empreintes, outils et ADN ancien apportent des indices complémentaires. Un outil ne permet pas toujours d’identifier son fabricant. La conservation différentielle limite les inférences. Commencez par nommer la trace, puis la conclusion qu’elle autorise. Une mâchoire permet de comparer des caractères anatomiques, tandis qu’un fragment de génome permet de tester certaines parentés. Des outils dans une même couche que des os peuvent éclairer leur contexte, sous réserve que la couche n’ait pas mêlé plusieurs épisodes. Une région où l’ADN se conserve mal peut être sous-représentée dans les études génétiques."
    ],
    [
      "Chronologie indicative",
      "En millions d’années avant le présent : Sahelanthropus 7–6 ; Orrorin 6,1–5,7 ; Ardipithecus kadabba 5,8–5,2 ; A. ramidus 4,4 ; Australopithecus anamensis 4,2–3,8 ; A. afarensis 3,85–2,95 ; A. africanus 3,3–2,1 ; Paranthropus boisei 2,3–1,2 ; Homo habilis 2,4–1,4 ; H. erectus 1,89–0,11 ; H. heidelbergensis 0,7–0,2 (classification discutée) ; Néandertal 0,4–0,04 ; H. naledi 0,335–0,236 ; H. floresiensis 0,1–0,06 ; H. sapiens environ 0,3 à aujourd’hui. Intervalles fossiles arrondis, non dates exactes de spéciation. [7] Sur la frise, comparez la position et la longueur des barres. Le chevauchement entre Néandertal et les premiers Sapiens indique un chevauchement dans le temps. Pour inférer une rencontre, il faut aussi établir une proximité géographique et, si possible, une preuve indépendante. L’absence de barre au-delà d’une limite indique ici une limite des observations disponibles."
    ],
    [
      "Jebel Irhoud : anatomie",
      "Les fossiles marocains associent une face relativement moderne et une boîte crânienne plus allongée. Cette évolution en mosaïque soutient une attribution à une phase ancienne de Sapiens. [3] La morphologie du visage et celle de la boîte crânienne sont deux séries de caractères. Leur combinaison à Irhoud montre que des caractères associés aux humains actuels ont pu apparaître à des rythmes différents. Hublin et ses collègues discutent cette attribution à partir de comparaisons anatomiques. Leur correctif de 2018 rectifie notamment les pourcentages des axes de la figure 3a et l’identification de spécimens comparatifs de Qafzeh. Ce correctif concerne les comparaisons morphologiques ; les estimations d’âge relèvent de l’étude de Richter. [3, 4, 8]"
    ],
    [
      "Jebel Irhoud : datation",
      "Pour les silex chauffés de la couche 7, Richter et al. (2017) donnent une moyenne pondérée de 315 000 ± 34 000 ans (incertitude totale à un écart-type, d’après les méthodes et le tableau 1). Cette méthode estime le temps écoulé depuis une chauffe suffisante pour réinitialiser le signal. Une estimation recalculée combinant séries de l’uranium et résonance de spin électronique sur une dent de la mandibule Irhoud 3 donne 286 000 ± 32 000 ans. Ces deux résultats ne datent pas directement la naissance de notre espèce. Les silex et les nouveaux restes sont associés par leur contexte, dans un sédiment hétérogène. Pour la mandibule fouillée anciennement, la position exacte d’Irhoud 3 est inconnue. L’âge de 286 ± 32 ka correspond à un modèle de captation rapide de l’uranium suivi d’un système fermé ; l’article présente aussi un modèle de captation continue. [4] Exemple résolu avec des valeurs fictives : 100 ± 10 ka donne l’intervalle 90–110 ka et 108 ± 6 ka donne 102–114 ka. La borne basse commune est la plus grande des deux bornes basses (102) et la borne haute commune la plus petite des bornes hautes (110). Le recouvrement est donc 102–110 ka. Ce recouvrement descriptif ne constitue pas un test statistique d’accord : il faut connaître la définition des incertitudes, leurs éventuelles corrélations et les biais des méthodes. Le lien entre les événements dépend aussi de ce que chaque méthode date et du contexte de fouille. Appliquez ensuite la même méthode aux estimations du tableau."
    ],
    [
      "Populations et échanges",
      "Les génomes anciens montrent des échanges entre Sapiens et Néandertal ; un individu avait une mère néandertalienne et un père denisovien. [2, 5] Omo I est stratigraphiquement antérieur à une couche de cendres attribuée à une éruption datée de 233 000 ± 22 000 ans : cette estimation contraint son âge minimal, sans dater directement le fossile. [6] Une origine africaine ne désigne pas un lieu de naissance unique. Une origine à l’échelle africaine peut être étudiée comme une histoire de populations présentant des caractères et des âges différents. Pour l’étayer, on confronte plusieurs sites et on explicite les lacunes géographiques du registre fossile. De même, les échanges génétiques indiqués ici relient des populations déjà différenciées et complètent l’image d’un arbre ramifié. [2, 5, 6]"
    ],
    [
      "Glossaire",
      "Phylogénie : relations évolutives. Stratigraphie : relations entre couches. Taphonomie : transformations des restes après la mort. Introgression : transfert génétique par hybridation et croisements ultérieurs. Évolution en mosaïque : rythmes différents selon les caractères."
    ],
    [
      "Synthèse",
      "Pour défendre une hypothèse sur les origines humaines, distinguez la parenté, la coexistence et les échanges entre lignées. À Jebel Irhoud, l’anatomie permet une attribution, tandis que les datations situent des matériaux et des événements. L’accord de plusieurs indices renforce une interprétation à condition de respecter leurs limites."
    ]
  ],
  "diagram": [
    "Jebel Irhoud : comparer les estimations",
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
  "activity": "Calculez les intervalles des deux datations. Se recouvrent-ils ? Pourquoi un silex ne date-t-il pas directement un fossile ? Pourquoi ne peut-on identifier un lieu de naissance unique de Sapiens ?\n\nAtelier complémentaire : Comparer les deux méthodes de datation dans un tableau : matériau, événement daté, intervalle, limite. Conclure en deux phrases.",
  "correction": "1. Thermoluminescence : 315 000 − 34 000 = 281 000 ; 315 000 + 34 000 = 349 000 ans.\n2. Dent ESR/U : 286 000 − 32 000 = 254 000 ; 286 000 + 32 000 = 318 000 ans.\n3. Intersection : retenir la plus grande borne inférieure (281 000) et la plus petite borne supérieure (318 000). Le recouvrement vaut 318 000 − 281 000 = 37 000 ans. Il ne démontre pas un accord statistique.\n4. Le silex date une chauffe ; son association au fossile dépend du contexte stratigraphique.\n5. Le registre fossile incomplet ne permet pas de désigner un premier individu ou un lieu unique d’origine.\n\nAtelier complémentaire : Silex : chauffe, 281–349 ka ; dent : estimation ESR/U, 254–318 ka. Les événements et modèles de mesure diffèrent. Le contexte permet de discuter leur association, sans établir une identité d’âge.",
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
  "seminar": "400 à 600 mots : Pourquoi l’évolution humaine ressemble-t-elle davantage à un arbre avec plusieurs branches qu’à une échelle dont les étapes se succèdent jusqu’à Homo sapiens ? Appuyez votre réponse sur un exemple du cours. Barème sur 20 : exactitude 6, parentés 5, preuves 5, argumentation 4. Corrigé indicatif : divergence depuis un ancêtre commun, coexistence des lignées, évolution en mosaïque, fossiles et génétique avec leurs limites. Corpus : Jebel Irhoud et génomes anciens du cours. Attendus : distinguer divergence et coexistence ; expliquer pourquoi la face et la boîte crânienne d’Irhoud illustrent une évolution en mosaïque ; distinguer preuve anatomique et preuve génétique. Une coexistence chronologique ne démontre pas à elle seule un métissage. Conclusion : le modèle ramifié admet des échanges entre certaines lignées.",
  "review": "J+2 : définir divergence et mosaïque. J+7 : expliquer les deux datations et leurs limites. J+30 : reconstruire une chronologie et expliquer les échanges génétiques.",
  "sources": [
    [
      "Brunet et al.",
      "A new hominid from the Upper Miocene of Chad, Central Africa",
      "2002",
      "https://doi.org/10.1038/nature00879",
      "Toumaï et débat sur les origines",
      "anglais"
    ],
    [
      "Green et al.",
      "A Draft Sequence of the Neandertal Genome",
      "2010",
      "https://doi.org/10.1126/science.1188021",
      "Échanges génétiques",
      "anglais"
    ],
    [
      "Hublin et al.",
      "New fossils from Jebel Irhoud, Morocco and the pan-African origin of Homo sapiens",
      "2017",
      "https://doi.org/10.1038/nature22336",
      "Anatomie",
      "anglais"
    ],
    [
      "Richter et al.",
      "The age of the hominin fossils from Jebel Irhoud, Morocco, and the origins of the Middle Stone Age",
      "2017",
      "https://doi.org/10.1038/nature22335",
      "Datations",
      "anglais"
    ],
    [
      "Slon et al.",
      "The genome of the offspring of a Neanderthal mother and a Denisovan father",
      "2018",
      "https://doi.org/10.1038/s41586-018-0455-x",
      "Parentés génétiques",
      "anglais"
    ],
    [
      "Vidal et al.",
      "Age of the oldest known Homo sapiens from eastern Africa",
      "2022",
      "https://doi.org/10.1038/s41586-021-04275-8",
      "Omo I",
      "anglais"
    ],
    [
      "Smithsonian Institution",
      "Human Family Tree",
      "s.d.",
      "https://humanorigins.si.edu/evidence/human-family-tree",
      "Chronologie indicative",
      "anglais"
    ],
    ["Hublin et al.", "Author Correction · New fossils from Jebel Irhoud", "2018", "https://doi.org/10.1038/s41586-018-0166-3", "Rectifications morphométriques et précisions sur les spécimens de comparaison", "anglais"]
  ],
  "overview": "<p><strong>Introduction.</strong> Les fossiles ne livrent que des fragments de populations dispersées dans le temps et l’espace. Comment passer de ces fragments à une histoire des parentés humaines ? On examinera d’abord les indices de parenté et de coexistence, puis on dissociera, à Jebel Irhoud, l’identification des fossiles de la mesure de leur âge.</p><p><strong>Passerelle facultative et approfondissement :</strong> Génétique et physique : comparer fossiles, génomes et datations.</p>"
},
{
  "id": "migrations-humaines",
  "revision": 2,
    "revisionQuestions": [{"kind":"recall","prompt":"Convertissez 1,85–1,78 Ma en ka et expliquez ce que cette datation établit.","answer":"1. 1 Ma=1000 ka.\n2. 1,85×1000=1850 ka ; 1,78×1000=1780 ka.\n3. La borne 1850 ka est la plus ancienne.\n4. Les outils attestent une occupation locale dans les couches concernées, non la date du premier départ d’Afrique ni un itinéraire précis.","notionIds":["Datation et dispersion"],"difficulty":"application","remediation":"Dmanisi : premiers Homo en Eurasie"}],
  "title": "Les premières migrations humaines",
  "goal": "Distinguer dispersions du genre Homo et de Sapiens ; comparer quatre dossiers datés ; argumenter sur les limites des preuves.",
  "prerequisite": "Repères facultatifs, sans obligation de suivre les cours précédents : Leçon 1. Rappel : une trace date un lieu et un événement précis. 1 Ma = 1 000 ka. Pour comparer des âges, convertissez d’abord les unités.",
  "sections": [
    [
      "Une histoire de populations",
      "Une dispersion désigne une extension géographique, non un voyage unique. Une présence archéologique établit une occupation, non la continuité d'une population ni son ascendance. Problématique : comment reconstruire des déplacements sans témoignages écrits ? Distinguez trois affirmations qui exigent chacune des preuves différentes : une population était présente dans un lieu, elle est arrivée par tel trajet, ses descendants sont restés dans la région. Une carte de sites répond d’abord à la première. Pour identifier un itinéraire, il faudrait relier des occupations successives dans l’espace et le temps et écarter les scénarios concurrents."
    ],
    [
      "Dmanisi : premiers Homo en Eurasie",
      "En Géorgie, les outils des couches anciennes ont été datés en 2011 entre 1,85 et 1,78 million d'années ; les fossiles de couches ultérieures avoisinent 1,77 million d'années. Ce cadre reste une estimation de la séquence de dépôts et de l’occupation locale. Les études de formation du site examinent aussi comment les niveaux fossilifères et les traces d’occupation ont été constitués. [1, 2] Pour comparer des dates, utilisez une unité commune : 1 Ma vaut 1 000 ka. Exemple résolu : 1,75 Ma × 1 000 = 1 750 ka. Dans le dossier de Dmanisi, distinguez les outils des niveaux les plus anciens et les fossiles provenant de niveaux ultérieurs. La présence d’un site à une date donnée fournit une borne pour la présence locale. La date du premier départ d’Afrique reste une autre question. [1, 2]"
    ],
    [
      "Le crâne D4500",
      "Associé à la mandibule D2600, ce crâne présente un volume endocrânien de 546 cm³ et une face projetée vers l'avant. Les cinq crânes du site documentent une diversité anatomique. Les auteurs proposent une seule lignée évolutive pour les premiers Homo : c'est une interprétation taxonomique, non une certitude. [3] La capacité endocrânienne donne une mesure approximative du volume qu’occupait le cerveau. Avec D4500, elle sert à tester une hypothèse simple : un volume élevé était-il indispensable à une présence ancienne hors d’Afrique ? Le crâne fragilise cette condition supposée. À lui seul, il ne précise ni l’itinéraire ni les techniques qui ont rendu cette présence possible. [3]"
    ],
    [
      "Sapiens au Levant",
      "Une étude de 2018 propose 177–194 milliers d'années pour le maxillaire Misliya-1. Sharp et Paces contestent l'interprétation de certaines mesures uranium-thorium. Leur réanalyse concerne les croûtes calcitiques : ils proposent un âge minimal de 60–70 ka, ce qui ne constitue pas une datation du décès de l’individu. Dans leur réponse de 2018, Hershkovitz et ses collègues maintiennent une estimation proche de 185 ka en s’appuyant notamment sur les silex chauffés et les autres éléments du dossier. [9] Le débat porte sur le poids des différentes preuves, pas seulement sur deux nombres opposés. Une date de présence ne suffit pas à démontrer une filiation avec les populations actuelles. [4, 5] Placez la plage 177–194 ka sur une droite des âges : 194 ka représente la borne la plus ancienne. Comparez ensuite avec une seconde plage, dans la même unité, avant de parler d’antériorité. La discussion sur Misliya porte aussi sur les matériaux et événements datés. La chronologie et l’identification du fossile doivent donc être examinées ensemble, avec leurs incertitudes respectives. [4, 5]"
    ],
    [
      "Sahul",
      "Lorsque les mers étaient plus basses, Australie et Nouvelle-Guinée formaient le Sahul. Des traversées maritimes restaient nécessaires. À Madjedbebe, Clarkson et ses collègues associent des objets d’une bande stratigraphique à une chronologie OSL sur le sédiment et proposent un début d’occupation vers 65 ka. Cette date dépend de l’association des objets au sable daté. Les auteurs mobilisent des remontages et la stratigraphie pour défendre l’intégrité du contexte ; une discussion publiée porte sur le déplacement possible d’objets dans les dépôts. [6, 10] Sur la carte, distinguez l’étendue du Sahul aux basses mers, l’emplacement du site et un itinéraire hypothétique. Le contexte maritime rend les franchissements plausibles et nécessaires pour atteindre le Sahul, mais la position du site ne permet pas de choisir un point de départ, une traversée précise ou un type d’embarcation. [6]"
    ],
    [
      "Amériques",
      "À White Sands, des empreintes humaines sont associées à des couches datées vers 23–21 milliers d'années. La datation de graines aquatiques pouvait être biaisée par du carbone ancien. Des mesures indépendantes sur pollen terrestre et sédiments confortent cette estimation. Elles ne fixent pas la route d'arrivée. [7] Une plante aquatique peut incorporer du carbone dont une partie est plus ancienne que la plante elle-même. Sa datation peut alors vieillir artificiellement l’horizon. À White Sands, les chercheurs ont testé ce problème avec du pollen terrestre et avec la luminescence de sédiments. Comparer ces résultats revient à comparer des méthodes dont les biais ne sont pas identiques. [7, 8]"
    ],
    [
      "Méthodes et limites",
      "La stratigraphie ordonne les dépôts ; le paléomagnétisme rapproche des inversions du champ terrestre de chronologies calibrées ; la luminescence stimulée optiquement (OSL) estime le temps écoulé depuis la dernière remise à zéro suffisante du signal par la lumière ; la thermoluminescence peut dater une chauffe. Le radiocarbone date du carbone organique et dépend de sa provenance. La génétique peut renseigner des parentés et des mélanges, mais non restituer seule un itinéraire exact. Application à la carte du cours : notez pour chacun des quatre points le nom, la date ou la plage, la nature de la preuve et une limite. Une légende doit préciser que les contours sont schématiques. Sans donnée reliant des points, évitez les flèches de déplacement. Pour comparer deux sites, exprimez leurs dates dans la même unité et précisez quels événements elles représentent."
    ],
    [
      "Glossaire",
      "Dispersion : extension géographique d'une population. Sahul : continent réunissant Australie et Nouvelle-Guinée en période de bas niveau marin. Taphonomie : transformations des vestiges. Effet réservoir : biais lié à du carbone ancien. OSL : luminescence stimulée optiquement. Ma : million d'années ; ka : millier d'années."
    ],
    [
      "Synthèse",
      "Comparer des dispersions suppose de convertir les unités, d’identifier ce que date chaque méthode et de replacer la trace dans son contexte. Une occupation datée établit une présence locale. L’itinéraire, la continuité et la filiation exigent chacun des indices supplémentaires."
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
  "seminar": "500–700 mots : les dispersions humaines exigeaient-elles des innovations anatomiques ou techniques particulières ? Mobiliser Dmanisi et deux autres sites. Barème /20 : données 6, méthodes 5, critique 5, argumentation 4. Corrigé indicatif : Dmanisi contredit la nécessité d'un gros cerveau ; le Sahul pose la question des traversées ; White Sands montre la valeur des datations indépendantes. Éviter les conclusions causales sans preuve. Attendus : distinguer les outils datés de Dmanisi et les fossiles ; expliquer que leur anatomie ne permet pas de poser un seuil cérébral nécessaire à la dispersion. Madjedbebe documente une occupation proposée du Sahul, non la technique exacte de traversée. White Sands illustre la confrontation de méthodes indépendantes. Conclusion : les conditions nécessaires à chaque dispersion restent à établir.",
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
  "revision": 2,
  "revisionQuestions": [{"kind":"recall","prompt":"Dix dents sont étudiées, quatre attribuées à l’automne. Calculez la proportion et discutez la résidence.","answer":"1. Diviser 4 par 10 : 0,4.\n2. Multiplier par 100 : 40 % des dents.\n3. Plusieurs dents peuvent appartenir au même animal ; ce n’est pas nécessairement 40 % des animaux.\n4. Des visites automnales répétées peuvent produire le même dépôt. Examiner les unités stratigraphiques et des indices saisonniers indépendants.","notionIds":["Mobilité saisonnière"],"difficulty":"analysis","remediation":"Comparer les preuves"}],
  "title": "Chasseurs-cueilleurs et mobilités",
  "goal": "Distinguer mobilité résidentielle et logistique, interpréter trois indices archéologiques et défendre une hypothèse réfutable.",
  "prerequisite": "Repères facultatifs, sans obligation de suivre les cours précédents : Les premières migrations humaines. Rappel : observer une réfection de mur et inférer la durée de résidence sont deux opérations distinctes.",
  "overview": "<p><strong>Introduction.</strong> Des foyers, des outils et des dents d’animaux révèlent des activités accomplies en des lieux et à des moments différents. Comment reconstituer la durée d’un séjour et distinguer un camp occupé longtemps d’un site revisité ? La leçon combine les échelles de mobilité de Binford et une étude archéologique de la saison de chasse à Hayonim.</p><p>Pourquoi se déplacer, pourquoi revenir, pourquoi rester ? Étude essentielle : 40 min ; parcours universitaire : 2 h ; recherche : 4 h.</p><p><strong>Passerelle facultative et approfondissement :</strong> Anthropologie et écologie : tester les hypothèses de mobilité saisonnière.</p>",
  "sections": [
    [
      "Habiter un territoire",
      "La subsistance par chasse, pêche et collecte ne détermine pas une forme unique de résidence. Un territoire comprend des lieux de séjour, de prélèvement, de rencontre et de circulation. Les déplacements peuvent répondre aux variations des ressources, aux relations sociales ou aux besoins techniques. Un campement n’est qu’une partie de ce système. Pour raisonner à l’échelle d’un territoire, séparez le lieu d’habitation, le lieu de prélèvement et le lieu où les ressources sont préparées ou consommées. Un ensemble d’os découvert dans le lieu d’habitation n’implique pas que la chasse se soit pratiquée sur place. Les déplacements de personnes, de matériaux et de denrées posent donc des questions distinctes."
    ],
    [
      "Deux échelles de mobilité",
      "Binford distingue les déplacements de résidence et les sorties spécialisées depuis une base. Dans le premier cas, le groupe déplace son lieu de vie ; dans le second, certains membres rapportent des ressources. Ces stratégies se combinent : elles ne constituent ni deux peuples figés ni deux stades d’évolution. [1] Exemple fictif : plusieurs foyers quittent leur vallée pour un séjour saisonnier en altitude. C’est un déplacement résidentiel. Deux personnes quittent ensuite ce camp et y rapportent des matières premières. Cette sortie est logistique. La recherche de vestiges doit porter sur la relation entre ces lieux, car un seul site peut conserver surtout la trace d’une des deux activités. [1]"
    ],
    [
      "Calendriers et stockage",
      "Le stockage peut différer la consommation et rendre avantageux le retour à un lieu. Mais il nécessite du travail, de la protection et des contenants adaptés. Une ressource abondante à une saison ne garantit pas sa disponibilité annuelle. Les décisions dépendent aussi du coût du transport et des risques. Construisez un calendrier avec trois colonnes : moment où la ressource est disponible, moment où elle est transportée et moment où elle est consommée. Un stockage peut dissocier ces moments. Ainsi, un déchet de consommation ne donne pas à lui seul la saison de récolte. Le calendrier constitue une hypothèse à confronter à des traces indépendantes."
    ],
    [
      "Le Levant à la fin du Pléistocène",
      "Le Natoufien précède les premières sociétés agricoles du Levant. Des séjours prolongés sont compatibles avec une alimentation principalement issue de ressources sauvages. Le degré de mobilité varie selon les sites et les moments : une architecture durable ne suffit pas à démontrer une résidence continue. Le Natoufien fournit un contre-exemple à une succession simple qui ferait de l’agriculture la condition préalable de tout séjour prolongé. Sur un site donné, comparez la fréquence des réfections, la continuité des dépôts et les indices saisonniers. Un bâtiment entretenu suggère un investissement durable, compatible aussi avec des retours réguliers."
    ],
    [
      "Étude originale : Hayonim",
      "Lieberman (1991) analyse les couches de cément des dents de gazelles de Hayonim pour estimer leur saison de mort. L’auteur présente les résultats comme un argument en faveur d’une occupation annuelle de Hayonim. Dans son introduction (p. 47), il définit toutefois la sédentarité au sens large, par une occupation relativement longue sur plusieurs saisons et une modification anthropique du milieu. [2] Il faut distinguer cette définition de la résidence ininterrompue d’un même groupe. Elle repose sur la relation entre croissance dentaire et cycle annuel, ainsi que sur la qualité de conservation et du contexte. Une accumulation de visites distinctes reste à examiner. [2] Dans l’étude, la dent sert à estimer la saison de mort de la gazelle, à partir de la relation entre croissance du cément et cycle annuel. Présentez d’abord cette observation biologique. Pour en faire un indice de résidence, il faut ensuite relier la chasse, l’apport de la carcasse et le dépôt à une même séquence. Plusieurs saisons représentées sont compatibles avec plusieurs modalités d’occupation. [2]"
    ],
    [
      "Comparer les preuves",
      "Un mur renseigne sur l’investissement ; une pierre distante sur la circulation ; une dent sur un événement biologique. Aucun indice isolé ne démontre à lui seul un calendrier résidentiel. Les couches remaniées et les dépôts mêlés peuvent produire une fausse impression de continuité. Exemple fictif : sur dix dents provenant d’un même dépôt, quatre sont attribuées à l’automne. La proportion est 4 ÷ 10 × 100, soit 40 % des dents étudiées, et non nécessairement 40 % des animaux : plusieurs dents peuvent provenir du même individu. Ce résultat décrit l’échantillon. Si l’on ajoute des dents d’une autre couche, le total peut agréger deux occupations. Pour départager fréquentation longue et visites séparées, comparez les couches et recherchez des indices saisonniers indépendants."
    ],
    [
      "Réseaux sociaux et ethnographie",
      "Migliano et ses collègues ont mesuré les contacts de proximité chez des Agta et BaYaka contemporains. Les liens non familiaux peuvent favoriser les échanges de connaissances. Cette enquête constitue une comparaison méthodologique, non une observation de la préhistoire ; elle ne permet pas de transposer directement les pratiques actuelles aux populations anciennes. [3] L’ethnographie peut suggérer des relations à tester. Par exemple, si des contacts hors parenté facilitent des échanges, on peut chercher si la circulation d’une matière première s’accorde avec plusieurs réseaux plausibles. Le matériau seul laisse ouvertes des possibilités comme le déplacement, l’échange direct ou un transfert par étapes. [3]"
    ],
    [
      "Climat : tester plutôt que supposer",
      "Une étude isotopique des dents de gazelles de deux sites de Galilée indique que le Dryas récent (environ 12 900 à 11 500 ans BP) y fut plus frais, sans preuve de diminution locale de la disponibilité en eau. Un changement climatique global ne se traduit donc pas partout par les mêmes contraintes. [4] Posez une prédiction testable avant d’attribuer la mobilité au climat. Une hypothèse de pénurie d’eau suppose des indices locaux compatibles avec une telle baisse, à rapprocher de la chronologie des occupations. L’étude de Galilée illustre l’intérêt de tester séparément température et disponibilité en eau. [4]"
    ],
    [
      "Glossaire",
      "Mobilité résidentielle : déplacement du lieu de vie. Mobilité logistique : sortie spécialisée. Saisonnalité : distribution annuelle d’un phénomène. Cément : tissu recouvrant la racine dentaire. Taphonomie : transformations entre dépôt et observation. Palimpseste : superposition d’événements difficiles à séparer. Analogie ethnographique : comparaison contrôlée avec des pratiques documentées. BP : avant 1950."
    ],
    [
      "Synthèse",
      "Une dent peut renseigner une saison de chasse, un foyer une activité et un bâtiment un investissement. Pour reconstruire un calendrier de résidence, reliez les traces au sein de chaque couche, puis confrontez au moins deux scénarios et précisez l’observation qui permettrait de les départager."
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
  "seminar": "500 à 700 mots : discuter la proposition « un village implique une population sédentaire ». Comparer Binford [1] et Hayonim [2], formuler une hypothèse alternative et son test. Barème /20 : concepts 5, sources et méthode 6, alternatives 5, argumentation 4. Corrigé indicatif : distinguer investissement, saison de présence et continuité ; une architecture durable peut être réutilisée. La convergence d’indices stratifiés renforce une hypothèse sans abolir son incertitude. Attendus : définir mobilité résidentielle et logistique ; opposer résidence prolongée et retours saisonniers ; expliquer comment les dents renseignent la saison de chasse plutôt que la durée du séjour. Proposer un test par séries stratifiées et indices saisonniers indépendants. Une architecture durable n’exclut pas les déplacements.",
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
  "revision": 2,
  "revisionQuestions": [{"kind":"recall","prompt":"À Tianluoshan, un caractère passe de 27 % à 39 %. Calculez l’écart en points et la hausse relative.","answer":"1. Soustraire : 39−27=12 points de pourcentage.\n2. Rapporter l’écart à la valeur initiale : 12÷27≈0,4444.\n3. Multiplier par 100 : hausse relative d’environ 44,4 %.\n4. Il s’agit de la fréquence du caractère dans les restes étudiés, pas de la part calorique du riz ni de la date initiale de domestication.","notionIds":["Indicateurs de domestication"],"difficulty":"analysis","remediation":"Chine : Tianluoshan"}],
  "title": "Néolithiques et domestications",
  "goal": "Distinguer collecte, culture, domestication et agriculture ; comparer quatre régions ; interpréter une série archéobotanique quantitative.",
  "prerequisite": "Repères facultatifs, sans obligation de suivre les cours précédents : Chasseurs-cueilleurs et mobilités. Pour calculer une proportion, divisez l’effectif considéré par le total de son groupe, puis multipliez par 100.",
  "overview": "<p><strong>Introduction.</strong> En passant du Proche-Orient au bas Yangzi, au Mexique et à la Nouvelle-Guinée, on change de plantes, de paysages et d’archives. Comment reconnaître une transformation des pratiques et une domestication lorsque les témoins diffèrent d’un site à l’autre ? La leçon établit des critères comparables et montre leurs limites.</p><p>Comment les pratiques humaines modifient-elles les populations vivantes ? Essentiel : 40 min ; universitaire : 2 h ; recherche : 4 h.</p><p><strong>Passerelle facultative et approfondissement :</strong> Biologie évolutive et statistiques : comparer les indicateurs de domestication.</p>",
  "sections": [
    [
      "Des néolithisations au pluriel",
      "Le terme Néolithique désigne des configurations historiques variables. La poterie, la résidence durable, la production alimentaire et les outils polis ne constituent pas partout un ensemble simultané. La transition est étudiée régionalement, sans hiérarchie entre sociétés. Pour comparer deux régions, fixez une seule variable à la fois : présence de plantes, transformation de leurs caractères, aménagement du milieu ou dépendance de l’alimentation. Les dates correspondant à ces variables peuvent être différentes pour une même région. C’est à partir de cette distinction qu’on parlera de plusieurs néolithisations."
    ],
    [
      "Quatre concepts",
      "Collecter consiste à prélever des ressources ; cultiver implique de favoriser la croissance des plantes ; domestiquer implique une transformation héréditaire de populations sous influence humaine ; une économie agricole repose principalement sur la production de ressources végétales cultivées et/ou animales élevées. Une plante cultivée peut encore présenter des caractères sauvages. [1] Exemple de raisonnement : une graine dans un foyer atteste qu’une plante est parvenue jusqu’au site. Une préparation répétée du sol peut étayer une hypothèse de culture. Une série de caractères héréditaires devenant plus fréquents apporte un autre type de preuve, utile pour discuter la domestication. La place de ces plantes dans l’alimentation exige des données supplémentaires. [1]"
    ],
    [
      "Sélection et transmission",
      "Lorsqu'une récolte favorise certains individus et que ceux-ci fournissent les semences suivantes, leur caractère héréditaire peut devenir plus fréquent. La sélection n'implique pas nécessairement un projet conscient. Chez certaines céréales, la rétention des graines facilite leur récolte mais limite leur dispersion naturelle. Lors de la récolte de certaines céréales, les grains qui se détachent spontanément peuvent tomber avant le passage du récolteur. Les plants dont les grains restent fixés peuvent alors contribuer davantage aux semences conservées. Si le caractère est transmis, plusieurs cycles peuvent modifier sa fréquence. Le mécanisme proposé doit être confronté aux échantillons et aux pratiques possibles."
    ],
    [
      "Proche-Orient : plantes et animaux",
      "Les céréales, légumineuses et troupeaux ont des histoires distinctes. La synthèse de Zeder situe des pratiques de gestion de populations encore morphologiquement sauvages vers 11 500 ans calendaires BP ou auparavant. Les trajectoires concernent plusieurs secteurs du Proche-Orient plutôt qu'un unique village fondateur. [5] Pour étudier une plante ou un troupeau, organisez les observations dans l’ordre suivant : première présence attestée, premiers indices de gestion, indices de transformation biologique. La série repose sur des sites différents et sur des couches successives. Ce cadre explique pourquoi une date de gestion ne vaut pas à elle seule date de domestication. [5]"
    ],
    [
      "Chine : Tianluoshan",
      "Dans le Zhejiang, Fuller et ses collègues comparent des bases d'épillets de riz. Entre environ 6 900 et 6 600 ans avant le présent, le caractère de rétention des grains devient plus fréquent : 27 % puis 39 %. La part des restes de riz parmi les restes végétaux passe de 8 % à 24 %. Ces deux indicateurs ne mesurent pas la même chose. [2] Exemple résolu sur des chiffres fictifs : un caractère passe de 20 % à 30 %. L’écart est 30 − 20 = 10 points de pourcentage. La hausse relative, rapportée à la valeur de départ, vaut 10 ÷ 20 × 100 = 50 %. À Tianluoshan, calculez séparément ces deux grandeurs pour les deux indicateurs. Le nombre de restes dépend aussi de leur conservation, du prélèvement et du traitement des plantes. Il ne mesure donc pas directement leur apport calorique. Une hausse de fréquence des caractères de domestication ne permet pas non plus de dater précisément le début de la domestication. [2]"
    ],
    [
      "Mexique : Xihuatoxtla",
      "Dans le bassin du Balsas, des résidus microscopiques conservés sur des outils et dans des sédiments renseignent sur la présence précoce du maïs, vers 8 700 ans calendaires BP au moins. Les dates concernent le contexte étudié : elles ne désignent pas la première plante domestiquée. [3, 4] Comparez ce dossier à celui de Tianluoshan : à Xihuatoxtla on étudie des microrestes dans un contexte stratifié, tandis que l’évolution de la proportion des bases d’épillets est au centre du dossier sur le riz. La présence d’une plante, la fréquence d’un caractère et la dépendance alimentaire se discutent avec des séries différentes. [2, 3, 4]"
    ],
    [
      "Afrique occidentale et Nouvelle-Guinée",
      "La synthèse comparative de Fuller aborde le mil perlé africain et les cultures à multiplication végétative des régions tropicales. Dans la vallée du Tilemsi, au Mali, des restes archéobotaniques documentent du mil perlé identifié comme domestiqué vers 2500–2000 avant notre ère. Ce repère local ne date pas la première culture ou domestication du mil dans l’ensemble du Sahara. [8] Les tubercules et plantes reproduites par fragments posent des problèmes différents des céréales : les critères fondés sur la dispersion des graines ne sont pas universels. [1] À Kuk, Denham et ses collègues associent stratigraphie, datations et microrestes végétaux. Ils distinguent trois étapes : exploitation végétale et certaines pratiques culturales vers 10 220–9 910 cal BP, culture sur buttes vers 6 950–6 440 cal BP, puis réseaux de fossés de culture vers 4 350–3 980 cal BP. [6] Denham, Golson et Hughes (2004) s’accordent sur l’exploitation végétale ancienne mais divergent sur le seuil à partir duquel parler d’agriculture : environ 10 000 cal BP pour Golson et Hughes, au moins 6 950–6 440 cal BP pour Denham. [7] Ces dates décrivent des aménagements et leurs interprétations, pas l’apparition d’un caractère domestique précis. Comparez cette archive du sol avec celle des bases d’épillets à Tianluoshan : la première renseigne d’abord sur la gestion du milieu et la seconde sur des caractères du riz. Dans les deux cas, la datation doit porter sur un contexte associé aux traces. [2, 6]"
    ],
    [
      "Domestication animale",
      "La gestion des troupeaux peut être étudiée par les profils de mortalité selon l'âge et le sexe, les changements morphologiques et les données génétiques. Un profil de mortalité peut aussi dépendre de pratiques de chasse ou de conservation différentielle : croiser les preuves est indispensable. Un animal apprivoisé ne constitue pas à lui seul une population domestiquée. Un profil dominé par certaines classes d’âge peut être compatible avec la sélection des animaux abattus dans un troupeau, mais aussi avec une chasse sélective. Pour trancher, comparez plusieurs couches et recherchez si les différences de taille, de sexe ou de morphologie appuient la même interprétation. [5]"
    ],
    [
      "Conséquences et causalité",
      "La production alimentaire peut modifier le travail saisonnier, la densité de population, le stockage, les maladies et les paysages. Ces effets varient selon les contextes ; ni la croissance démographique ni les inégalités ne constituent une conséquence automatique à une date unique. Pour tester une cause, formuler une prédiction et chercher des données susceptibles de la réfuter. Pour tester si la production alimentaire entraîne une occupation plus dense, définissez d’abord un indice de densité indépendant des restes de plantes. Comparez ensuite des séquences de datation compatibles. Une hausse observée dans un habitat particulier ne permet pas de généraliser à tous les environnements ou d’isoler un effet unique."
    ],
    [
      "Glossaire",
      "Archéobotanique : étude des vestiges végétaux. Phytolithe : structure minérale formée dans une plante. Amidon : réserve glucidique végétale. Épillet : unité florale des graminées. Rachis : axe portant les épillets. Sélection : variation du succès reproductif de caractères héréditaires. Multiplication végétative : reproduction à partir de parties de plante. Cal BP : années calendaires avant 1950."
    ],
    [
      "Synthèse",
      "Les néolithisations regroupent des trajectoires régionales. Distinguez collecte, culture, domestication et dépendance alimentaire, puis associez chaque affirmation à l’indice qui peut l’étayer. Comparez les preuves avec des unités explicites et signalez leurs différences de conservation et d’échantillonnage."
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
  "seminar": "500–700 mots : comparer Tianluoshan et Xihuatoxtla. Pourquoi ne peut-on pas fixer une date mondiale de l'invention agricole ? Barème /20 : concepts 5, comparaison des preuves 6, limites 5, argumentation 4. Corrigé indicatif : les indicateurs, chronologies et populations diffèrent ; distinguer présence, gestion, transformation et dépendance alimentaire. Attendus : distinguer culture et domestication ; à Tianluoshan, expliquer les bases d’épillets et les proportions de restes végétaux ; à Xihuatoxtla, discuter les microrestes dans leur contexte. Les deux archives ne mesurent pas la même transformation. Conclusion : processus régionaux, progressifs et non synchrones.",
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
  "revision": 2,
  "goal": "Comparer deux habitats, interpréter les indices de santé et discuter les modèles d'organisation sociale.",
  "prerequisite": "Repères facultatifs, sans obligation de suivre les cours précédents : Néolithiques et domestications.",
  "overview": "<p><strong>Introduction.</strong> Jéricho conserve des ouvrages collectifs et Çatalhöyük une longue succession de maisons et de sépultures. Que permettent ces vestiges de comprendre de l’habitat, de la santé et de l’organisation sociale ? On partira des traces de résidence, avant d’examiner les interprétations politiques et démographiques qu’elles peuvent soutenir.</p><p>Problématique : vivre ensemble transforme-t-il nécessairement la société ? 40 minutes / 2 heures / 4 heures.</p><p><strong>Passerelle facultative et approfondissement :</strong> Bioarchéologie et démographie : examiner les limites des estimations de population.</p>",
  "sections": [
    [
      "Habiter durablement",
      "La sédentarité est une durée de résidence, non une absence de déplacements. Un village peut réunir des foyers qui exploitent des territoires éloignés. Les maisons, leurs reconstructions et leurs dépôts renseignent sur la durée d'occupation. Ne confondez pas la durée d’un bâtiment avec la durée du séjour de ses occupants. L’alternance entre sols, épisodes d’entretien et reconstructions est un indice plus précis qu’un bâtiment pris isolément. La recherche peut ainsi discuter une présence durable, même lorsqu’une partie des habitants continue de se déplacer."
    ],
    [
      "Jéricho",
      "Tell es-Sultan se situe près d'une source permanente dans la vallée du Jourdain. Les dépôts remontent vers 10 500 avant notre ère. Au IXe–VIIIe millénaire, mur, fossé et tour témoignent d'un travail collectif. Leur fonction précise ne se déduit pas de leur seule monumentalité. [1] La tour, le mur et le fossé donnent des indices de construction et de coordination. Pour distinguer les fonctions envisagées, il faudrait comparer la relation entre les ouvrages, leur accès, le relief et les dépôts associés. Une réalisation collective peut mobiliser un groupe sans que nous connaissions la forme de l’autorité qui l’organise. [1]"
    ],
    [
      "Çatalhöyük",
      "Sur le plateau anatolien, le tell étudié couvre environ 13 hectares et conserve une succession de dépôts atteignant près de 21 mètres. L'étude bioarchéologique situe son occupation entre 7100 et 5950 cal BCE. Une surface cumulée ne donne pas directement la population simultanée. Larsen et al. rapportent néanmoins une estimation de 3 500 à 8 000 habitants au maximum de la phase intermédiaire, fondée sur des reconstructions archéologiques des maisons et de leur densité ; ce n’est pas un recensement. [2] Il faut distinguer surface totale du site, surface occupée pendant une phase et incertitude sur le nombre de personnes par habitation. [2] Une maison reconstruite sur un même emplacement augmente l’épaisseur des dépôts sans ajouter deux maisons simultanées. Pour estimer la population d’une phase, il faudrait isoler les bâtiments contemporains et expliciter une hypothèse sur le nombre d’occupants de chacun. [2]"
    ],
    [
      "Maison et société",
      "Les bâtiments et sépultures permettent d'étudier les groupes domestiques. Une proximité funéraire ne prouve pas une parenté biologique. Les différences de mobilier peuvent refléter l'âge, les pratiques rituelles ou les ressources, sans établir seules une hiérarchie politique. Pour interpréter une sépulture sous une habitation, distinguez le lieu de dépôt, les personnes qui ont organisé les funérailles et les relations entre les personnes enterrées. Des individus inhumés au même endroit peuvent appartenir à un groupe domestique, à un ensemble rituel ou à des épisodes distincts. L’espace seul ne donne pas leur généalogie. [2] En 2025, Yüncü et al. ont combiné 131 paléogénomes et des données archéologiques : les personnes inhumées ensemble étaient souvent proches parentes aux premières phases, mais fréquemment sans parenté génétique proche aux phases tardives. Parmi les liens dont la direction pouvait être reconstruite, les connexions par les lignées maternelles étaient plus nombreuses. Leur correctif du 3 juillet 2025 porte sur les dates de l’introduction du résumé structuré et la visibilité de tracés sur la figure 3. Ces résultats éclairent les pratiques funéraires et la parenté ; ils ne démontrent ni un matriarcat ni une règle universelle de résidence. [3]"
    ],
    [
      "Santé et démographie",
      "Larsen et ses collègues distinguent trois phases d'occupation. Leur synthèse relie croissance et densité de population à des contraintes sanitaires et à une charge de travail accrue. Il s'agit d'une trajectoire locale, non d'une loi universelle. [2] Exemple résolu : de 9000 à 8600 avant notre ère, les valeurs diminuent quand le temps avance. La durée est donc 9000 − 8600 = 400 ans. Appliquez cette méthode aux phases de Çatalhöyük données dans l’exercice. Dans l’étude, la part des jeunes parmi certains individus inhumés varie entre phases. Les chercheurs la rapprochent de la natalité, mais les rites, la mortalité et la préservation influencent aussi l’ensemble observé. [2]"
    ],
    [
      "Mesurer les mobilités",
      "La géométrie des os longs peut renseigner sur les contraintes mécaniques. Les signatures isotopiques et les traces d'usure dentaire des animaux complètent l'étude des pratiques pastorales. Chaque indicateur demande une interprétation contextualisée. [2] Distinguez la mobilité liée au travail des changements de résidence. Les os longs aident à discuter les efforts répétés, tandis qu’un changement dans les signatures des animaux peut éclairer des pratiques de pâturage. Une hausse de l’effort ou de la distance parcourue ne démontre pas que tout le village s’est déplacé. [2]"
    ],
    [
      "Comparer sans hiérarchiser",
      "Jéricho et Çatalhöyük ne sont ni contemporains à toutes leurs phases ni représentatifs de tous les villages agricoles. Distinguer organisation collective, spécialisation du travail et institution politique. La comparaison avec les foyers chinois et américains de la leçon précédente ouvre des hypothèses plutôt qu'une chronologie universelle. Pour comparer les deux sites, choisissez le même axe, par exemple le travail collectif. À Jéricho, examinez la construction monumentale. À Çatalhöyük, examinez les reconstructions de maisons et la densité des dépôts. Les traces offrent des échelles différentes. Votre conclusion doit porter sur une forme de coordination précisément décrite, avec une limite propre à chaque dossier."
    ],
    [
      "Glossaire",
      "Tell : accumulation de dépôts d'occupation. Bioarchéologie : étude contextualisée des restes humains. Groupe domestique : unité de vie et de coopération. Isotope : variante d'un élément chimique. Monumentalité : construction de dimensions ou d'investissement remarquables."
    ],
    [
      "Synthèse",
      "Les bâtiments documentent des investissements et des usages. Les sépultures documentent un échantillon de pratiques funéraires et renseignent indirectement la population. Les rapprochements entre architecture, démographie et politique exigent des phases bien définies et des preuves distinctes. Pour vérifier votre comparaison, nommez le même critère dans les deux sites et précisez, pour chacun, une observation qui changerait votre interprétation."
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
  "seminar": "Comparer les deux sites en 500 mots. Barème : contexte 5, preuves 6, limites 5, argumentation 4. Plan indicatif : habitat et durée, coopération et santé, limites de l'inférence politique. Problématique : les villages durables impliquent-ils une autorité politique centralisée ? Corpus : Jéricho [1] et Çatalhöyük [2]. Attendus : la tour et le mur attestent un investissement collectif, mais leur fonction reste discutée ; les dépôts de Çatalhöyük cumulent des occupations et ne donnent pas un effectif simultané. Discuter les biais funéraires de l’indice de juvénilité. Comparer les échelles et proposer une preuve supplémentaire de centralisation. Conclusion : coopération et centralisation ne sont pas synonymes.",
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
  "revision": 2,
  "revisionQuestions": [{"kind":"recall","prompt":"Une fosse coupe deux sols superposés et contient un charbon ancien. Reconstituez l’ordre des événements.","answer":"1. Le sol inférieur précède le supérieur si la succession est intacte.\n2. Le creusement de la fosse est postérieur aux deux sols qu’il coupe.\n3. Le comblement est postérieur au creusement.\n4. Le charbon peut être résiduel : sa date renseigne le matériau, pas automatiquement le creusement. Contrôler son association et rechercher un échantillon pertinent.","notionIds":["Stratigraphie et résidualité"],"difficulty":"analysis","remediation":"Stratigraphie et Taphonomie"}],
  "title": "Méthodes archéologiques : de la trace à la preuve",
  "goal": "Construire une chronologie relative, interpréter une datation et distinguer observation, hypothèse et conclusion.",
  "prerequisite": "Repères facultatifs, sans obligation de suivre les cours précédents : Leçons 1 à 5.",
  "overview": "<p><strong>Introduction.</strong> Un charbon découvert dans une fosse fournit une mesure, mais la question de recherche peut concerner le moment où la fosse a été creusée. Comment relier l’âge d’un matériau à un événement archéologique ? On construira une chronologie relative, puis on examinera les datations et leurs limites.</p><p>Comment produire une preuve à partir d'un contexte incomplet ? 40 minutes / 2 heures / 4 heures.</p><p><strong>Passerelle facultative et approfondissement :</strong> Physique et probabilités : approfondir la calibration radiocarbone.</p>",
  "sections": [
    [
      "Enquête et contexte",
      "Une question de recherche détermine les données à recueillir. Le contexte associe position, unité stratigraphique, relations et circonstances de découverte. Un objet isolé perd une partie de sa valeur informative. Avant tout prélèvement, écrivez l’événement que vous cherchez à situer : construction, usage, abandon, dépôt ou perturbation. Un même lieu peut en conserver plusieurs. Chaque échantillon doit rester associé à l’unité et aux relations observées qui justifient son emploi."
    ],
    [
      "Stratigraphie",
      "Dans une succession non perturbée, les dépôts supérieurs sont postérieurs aux dépôts inférieurs. Une fosse coupe des couches préexistantes ; son remplissage lui est postérieur. Enregistrer les relations plutôt que supposer que la profondeur seule suffit. Exemple fictif : une fosse recoupe deux sols superposés. Le sol inférieur précède le sol supérieur, puis vient le creusement, puis le comblement. Si la fosse contient un objet plus ancien que les deux sols, l’ordre des unités ne change pas. L’objet peut avoir été déplacé lors du comblement. Construisez d’abord l’ordre des événements, puis discutez la place des objets. La matrice de Harris représente les relations chronologiques directes entre unités : les plus anciennes en bas, les plus récentes en haut. Dans cet exemple, A puis B puis C puis D forment une chaîne ; on ne trace pas de lien redondant entre A et D. Deux unités sans relation établie ne sont pas nécessairement contemporaines. La matrice ne donne pas de durée ni de date absolue. [3]"
    ],
    [
      "Fouille et documentation",
      "La fouille transforme irréversiblement le contexte. Plans, coupes, photographies avec échelle, coordonnées, fiches et inventaires permettent de documenter les observations. Le prélèvement doit répondre à une question et limiter les contaminations. Pour qu’un autre chercheur puisse contrôler le raisonnement, consignez l’observation et son interprétation séparément. Exemple : une limite sombre coupe le sol sur le plan de coupe est une observation. Cette limite correspond à un creusement est une interprétation à confronter à la forme et au remplissage."
    ],
    [
      "Taphonomie",
      "Les processus naturels et humains modifient les assemblages entre dépôt et découverte. Les matériaux organiques disparaissent plus facilement dans certains milieux ; une absence observée ne prouve pas l'absence passée. Un matériau résiduel a été produit ou déposé une première fois avant d’être redéposé dans une unité plus récente. Un élément intrusif est entré dans un contexte déjà formé. Un charbon résiduel peut fournir un terminus post quem pour son redépôt si son association est sûre : le dépôt ne peut précéder la formation du carbone daté, mais peut lui être très postérieur. Cette borne demeure soumise aux incertitudes de datation. Une racine intrusive ne fournit pas une telle borne pour la formation initiale du dépôt. [4]"
    ],
    [
      "Radiocarbone",
      "Le carbone 14 décroît après la cessation des échanges de carbone d'un organisme. Une mesure conventionnelle n'est pas directement une date calendaire. La calibration corrige notamment les variations passées du carbone atmosphérique. [1, 2] Distinguez trois opérations : mesurer un signal, le convertir en âges calendaires possibles, l’attribuer à un événement. Pour un charbon, le signal renseigne le carbone du bois. Le rapport entre ce bois, son utilisation et le dépôt se défend à partir du matériau et de la stratigraphie. [1, 2]"
    ],
    [
      "Choisir la courbe",
      "IntCal20 couvre les échantillons terrestres de l'hémisphère Nord jusqu'à 55 000 années calendaires BP. Pour les échantillons terrestres de l’hémisphère Sud, examiner la pertinence de SHCal20 et, en zone de transition, la provenance effective du carbone. Les échantillons marins demandent une autre courbe et une correction du réservoir local lorsque pertinente. [1, 2] Le choix dépend de la provenance du carbone. Pour un échantillon terrestre pertinent de l’hémisphère Nord, IntCal20 est une référence dans sa plage de couverture. Pour des ressources marines, la calibration doit tenir compte du réservoir marin. De l’eau douce contenant du carbone ancien peut aussi fausser l’âge apparent, comme dans le cas de White Sands étudié dans le cours sur les migrations. [1, 2]"
    ],
    [
      "Conventions chronologiques",
      "ka signifie mille ans et Ma un million d’années. La convention radiocarbone BP prend 1950 comme origine. Un âge radiocarbone BP non calibré ne se convertit pas en date civile par une simple soustraction : il faut une calibration. cal BP désigne un âge calendaire rapporté à 1950. Ne pas supposer que toutes les publications utilisant ka adoptent la même origine ou la même méthode. Vérifier la convention et l’incertitude dans chaque article."
    ],
    [
      "Lire une date",
      "Publier code laboratoire, mesure brute, incertitude, courbe utilisée et intervalles calibrés. Des intervalles disjoints peuvent être nécessaires. Historic England donne un exemple à trois plages totalisant 95 % de probabilité. [2] Exemple fictif : deux plages portent 60 % et 35 % de probabilité. Leur somme vaut 95 %, sans rendre plausibles les années situées dans le creux entre elles. Une moyenne unique peut tomber dans ce creux. Pour lire le résultat, recopiez chaque plage et sa masse de probabilité, puis vérifiez que les plages sont disjointes avant d’additionner les poids. Dans l’exercice sur GrA-24663, conservez les trois plages et leurs poids et indiquez qu’il s’agit des bornes arrondies selon le protocole de Historic England. [2] Les intervalles non arrondis sont 749–685, 666–638 et 567–385 cal BC. Le protocole arrondit ici vers l’extérieur à la décennie : 749 devient 750 et 685 devient 680, par exemple. On conserve les poids de probabilité indiqués pour les plages d’origine ; l’arrondi ne constitue pas un nouveau calcul de probabilité. [2]"
    ],
    [
      "Datations complémentaires",
      "La dendrochronologie compare des séries de cernes ; la luminescence peut dater la dernière exposition à la lumière de grains minéraux dans des conditions adaptées. La méthode doit dater l'événement pertinent, non simplement un matériau associé. Pour choisir entre des méthodes, comparez l’événement que chacune éclaire. Les cernes d’un bois donnent des repères de croissance. La luminescence d’un sédiment peut renseigner la dernière remise à zéro suffisante du signal par la lumière avant l’enfouissement ; un blanchiment incomplet peut biaiser l’estimation. Un résultat indépendant est utile s’il teste le rapport entre le matériau et l’événement étudié."
    ],
    [
      "Argumentation et éthique",
      "Une hypothèse doit rendre compte des observations et rester révisable. Chercher des preuves indépendantes, signaler les données manquantes, respecter les autorisations de fouille, la conservation et le traitement digne des restes humains. Pour le dossier de synthèse, prenez deux études puis formulez pour chacune cinq éléments : contexte, méthode, résultat, incertitude, hypothèse alternative. Exemple de comparaison : Jebel Irhoud met en relation silex chauffés, dent et couches, tandis que White Sands met à l’épreuve un âge tiré de graines aquatiques par des mesures indépendantes. Terminez en précisant quelle donnée changerait votre conclusion."
    ],
    [
      "Glossaire",
      "Unité stratigraphique : événement ou dépôt individualisé. Intrusion : élément introduit après formation du contexte. Résidualité : matériau ancien redéposé. Calibration : conversion probabiliste vers le calendrier. Terminus post quem : date après laquelle un événement peut avoir eu lieu."
    ],
    [
      "Synthèse",
      "Situez d’abord la trace dans son contexte et ordonnez les événements. Choisissez ensuite une méthode adaptée au matériau, conservez les plages et incertitudes, puis justifiez le lien entre la mesure et l’événement que vous cherchez à dater."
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
  "seminar": "Dossier de synthèse du cycle : 600 mots comparant deux études des leçons 1 à 5. Identifier contexte, méthode, résultat, incertitude et hypothèse alternative. Barème /20 : contexte 4, méthodes 6, critique 6, références 4. Plan corrigé : deux dossiers distincts, comparaison des événements datés, limites et données complémentaires. Attendus : pour chaque dossier, nommer le matériau, son contexte, la méthode et l’événement effectivement daté. Comparer les incertitudes sans confondre intervalle calibré et erreur de mesure. Formuler une hypothèse alternative testable et une donnée susceptible de la départager. Citer les publications effectivement utilisées. La conclusion doit répondre à la problématique commune, non juxtaposer deux résumés.",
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
    id: 'nubie-kerma', title: 'Nubie et premiers États du Nil : de Qustul à Kerma',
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
    dossier: 'Les paragraphes intégrés sur les tombes pillées, la céramique de Saï et les secteurs de Kerma fournissent trois archives comparables. Pour chacune, écrivez une preuve employable et une question qu’elle laisse ouverte.',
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
    prerequisite: 'Repères facultatifs, sans obligation de suivre les cours précédents : Les sept leçons précédentes.',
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
      ['Richard T. Hallock · University of Chicago','Persepolis Fortification Tablets, OIP 92','1969','https://oi.uchicago.edu/sites/default/files/uploads/shared/docs/oip92.pdf#page=384','P. 374, PF 1321 et 1322 : texte, traduction, quantité et notes éditoriales. Pas de reproduction.','élamite et anglais','03/12/2026'],
      ['Department of Ancient Near Eastern Art · The Met','The Achaemenid Persian Empire (550–330 B.C.)','2004','https://www.metmuseum.org/essays/the-achaemenid-persian-empire-550-330-b-c','Contextualisation des règnes et borne conventionnelle.','anglais','03/12/2026'],
      ['Archaeological Exploration of Sardis · recueil de sources','Appendix: Near Eastern Sources, documents 298 et 301','2011','https://omphale.arthistory.wisc.edu/pdf/Sardis_M2.pdf#page=47','Reproduction des lectures de Hallock (PF 1321) et de Kent (DB I, l. 12–17), pour comparer le vocabulaire.','anglais','03/12/2026']
    ]
  }
];
