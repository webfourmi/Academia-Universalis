const historyCycleOneWork = {
  'evolution-humaine': {
    title: 'Une fouille archéologique hypothétique', minutes: 30,
    corpusLabel: 'Données entièrement fictives, distinctes de Jebel Irhoud.',
    documents: [
      ['A · Silex et dent', 'Dans une même couche, un silex chauffé donne 240 ± 20 ka par thermoluminescence. Une dent donne 215 ± 15 ka par U/ESR. Les valeurs sont conçues pour l’exercice.'],
      ['B · Anatomie et contexte', 'Un fragment facial porte des caractères proches de populations humaines récentes. Le neurocrâne manque. Une perturbation de la couche pourrait avoir rapproché des objets de niveaux différents.']
    ],
    task: 'Présentez les deux intervalles, l’événement daté par chaque méthode et le verdict sur la mosaïque anatomique. Proposez deux contrôles indépendants et une conclusion prudente en citant A et B.',
    rubric: [['Calcul des intervalles et de leur intersection',4],['Matériaux, méthodes et événements',5],['Diagnostic anatomique argumenté',4],['Contrôles et conclusion',5],['Traçabilité du scénario',2]],
    correction: [
      'A donne [220, 260] ka pour le silex et [200, 230] pour la dent. L’intervalle commun va du maximum des bornes basses (220) au minimum des bornes hautes (230), soit 10 ka. Le recouvrement décrit cette représentation des âges.',
      'La thermoluminescence vise la dernière chauffe qui a réinitialisé le signal du silex. L’âge U/ESR dépend du modèle dosimétrique appliqué à la dent. Une couche remaniée peut réunir des événements éloignés dans le temps.',
      'Le visage fournit un caractère à comparer. Sans neurocrâne, on ne peut pas tester la combinaison faciale et neurocrânienne étudiée ici. On peut rechercher une nouvelle coupe stratigraphique et répéter une datation sur un objet au contexte indépendant. Les valeurs sont compatibles avec une occupation ancienne dans ce scénario. La contemporanéité exacte et la filiation restent indéterminées.'
    ],
    errors: 'Interpréter le recouvrement comme un test d’accord, dater la naissance d’une espèce avec un silex, ou déduire une mosaïque d’un seul caractère.',
    revised: 'Reprenez la section Jebel Irhoud : datation. Remplacez l’âge de la dent par 195 ± 15 ka, recalculez puis précisez quelle hypothèse de contexte devient prioritaire.'
  },
  'migrations-humaines': {
    title: 'Une controverse scientifique : comment dater Misliya ?', minutes: 35,
    corpusLabel: 'Notices de lecture originales d’après les résumés scientifiques de 2018. Données documentaires, sans reproduction de figures.',
    documents: [
      ['A · Étude initiale', 'Hershkovitz et al. proposent 177–194 ka pour le maxillaire Misliya-1. Le dossier associe des méthodes de datation, dont des mesures sur des croûtes et sur des silex chauffés. Le fossile est attribué au groupe de Homo sapiens.'],
      ['B · Commentaire', 'Sharp et Paces contestent l’interprétation des mesures uranium-thorium sur les croûtes. Selon eux, cette composante du dossier soutient un minimum de l’ordre de 60–70 ka.'],
      ['C · Réponse', 'Hershkovitz et al. maintiennent une estimation proche de 185 ka en soulignant les autres éléments du dossier, notamment les datations de silex chauffés.']
    ],
    task: 'Construisez une grille avec matériau, méthode, événement ou borne et limite. Expliquez l’objection puis la réponse. Concluez sur ce que ce dossier permet d’affirmer à propos d’une présence au Levant.',
    rubric: [['Matériaux, méthodes et événements',6],['Interprétation du minimum',5],['Confrontation des arguments',5],['Conclusion et traçabilité',4]],
    correction: [
      'Une croûte se forme après l’objet qu’elle recouvre si l’association est sûre. Une mesure valide y donnerait donc une borne minimale pour l’ancienneté du fossile. La nouvelle borne défendue en B ne donne pas un nouvel âge du décès.',
      'Les silex chauffés visent une chauffe. Pour un âge de présence, leur relation stratigraphique au fossile est décisive. En C, les auteurs défendent la convergence d’autres éléments même si la preuve de croûte est écartée. Examiner la fiabilité et l’indépendance des éléments avant de combiner leurs résultats.',
      'On peut soutenir qu’une présence ancienne attribuée à Sapiens est proposée et que l’âge précis reste discuté. Le corpus de résumés ne tranche pas chaque hypothèse de laboratoire. L’hypothèse de filiation avec une population actuelle est extérieure au corpus.'
    ],
    errors: 'Écrire que Misliya date de 60–70 ka, ou traiter les différentes mesures comme des votes indépendants portant toutes sur le même événement.',
    revised: 'Reprenez la section Sapiens au Levant. Argumentez de nouveau en supposant que le lien stratigraphique d’un silex au fossile est fragilisé. Indiquez la mesure qui vous manquerait.'
  },
  mobilites: {
    title: 'Habiter ou revenir ?', minutes: 30,
    corpusLabel: 'Site et valeurs fictifs. L’analogie méthodologique avec Hayonim ne fournit aucune donnée réelle à cette coupe.',
    documents: [
      ['A · Dentition animale', 'Un dépôt mélangé livre 20 dents. La saison probable de mort se répartit ainsi : hiver 5, printemps 4, été 6, automne 5. Les assemblages ne sont pas séparés par microcouche.'],
      ['B · Architecture', 'La même maison montre deux réfections de mur. On ignore le temps qui sépare ces chantiers. Une surface peu visible pourrait correspondre à un hiatus.']
    ],
    task: 'Formulez deux scénarios, une résidence prolongée et des retours saisonniers. Pour chacun, expliquez A et B. Proposez un test stratigraphique et un indice saisonnier indépendant. Indiquez un résultat qui affaiblirait votre scénario préféré.',
    rubric: [['Description et attribution des traces',4],['Deux scénarios plausibles',6],['Tests discriminants',6],['Limites et conclusion',4]],
    correction: [
      'A indique des saisons diverses de prélèvement, avec 5 + 4 + 6 + 5 = 20 dents. Le mélange autorise une accumulation en plusieurs visites. B atteste des interventions sur la maison, sans mesurer la durée entre deux interventions.',
      'Une résidence prolongée rend possible l’apport de restes en plusieurs saisons au cours d’un même épisode. Des retours peuvent également produire un assemblage plurisaisonnier si des séjours de saisons différentes se superposent.',
      'Rechercher des surfaces scellées, une couche d’abandon ou des remontages entre unités. Comparer les signatures dentaires à un autre marqueur saisonnier dont le dépôt est bien situé. Un hiatus documenté fragilise une résidence continue dans cet intervalle. Son absence visible ne prouve pas une continuité.'
    ],
    errors: 'Assimiler saison de mort et saison de dépôt ou traiter deux réparations comme deux années d’occupation continue.',
    revised: 'Reprenez Étude originale : Hayonim et Comparer les preuves. Imaginez que deux saisons sont attestées dans une seule unité scellée. Réévaluez les deux scénarios.'
  },
  neolithiques: {
    title: 'Quand peut-on parler d’agriculture ?', minutes: 35,
    corpusLabel: 'Notices de lecture d’après Denham et al. (2003) et la discussion de Denham, Golson et Hughes (2004). Âges calendaires BP.',
    documents: [
      ['A · Kuk, trois contextes', '10 220–9 910 cal BP : exploitation végétale et pratiques culturales proposées en marge du marais. 6 950–6 440 : culture sur buttes. 4 350–3 980 : réseaux de fossés de culture.'],
      ['B · Deux seuils de lecture', 'Golson et Hughes reconnaissent une agriculture dès les traces anciennes. Denham retient comme preuve nette l’aménagement de la phase des buttes. Ces descriptions concernent des contextes archéologiques.']
    ],
    task: 'Construisez une frise. Pour chaque phase, distinguez observation ou contexte, interprétation et preuve qui manquerait pour dater un caractère héréditaire. Défendez un seuil d’agriculture et expliquez dans quelle définition l’autre seuil reste recevable.',
    rubric: [['Chronologie et unités',4],['Nature et provenance des traces',6],['Culture, domestication et agriculture',6],['Limites de la conclusion',4]],
    correction: [
      'En cal BP, les nombres les plus grands sont les plus anciens. Lire dans l’ordre marge du marais, buttes, fossés. Fossés et buttes indiquent une gestion du milieu. Le contexte des premières traces est l’objet de l’interprétation.',
      'Cultiver est intervenir sur la croissance ou la reproduction. Domestiquer implique des changements héréditaires dans la population. Parler d’agriculture demande une définition de l’organisation de la production. Le seuil dépend de la place accordée aux indices de gestion ancienne.',
      'Une interprétation large peut retenir les pratiques de la phase 1 comme début. Une interprétation exigeant un aménagement cultivé bien attesté retient la phase 2. Il faudrait une série diagnostique indépendante, datée et compatible avec la biologie des plantes pour discuter un caractère héréditaire.'
    ],
    errors: 'Lire les dates BP à l’envers, identifier tout fossé comme preuve directe de domestication ou appliquer aux tubercules un critère d’épillet de riz.',
    revised: 'Reprenez Quatre concepts. Ajoutez une phase hypothétique qui ne conserve que des restes de plantes et écrivez deux conclusions à niveaux de preuve différents.'
  },
  'villages-neolithiques': {
    title: 'La maison néolithique : famille biologique ou communauté sociale ?', minutes: 35,
    corpusLabel: 'Paires et conditions d’échantillonnage entièrement fictives. Ces valeurs ne proviennent pas de Çatalhöyük.',
    documents: [
      ['A · Deux séries de paires', 'Série ancienne : 6 paires sur 10 testées ont une parenté génétique proche. Série tardive : 2 sur 10. Les paires ont été formées à partir des inhumations d’un bâtiment par période.'],
      ['B · Provenance', 'Les maisons ont pu être reconstruites. Certains individus manquent à l’échantillon et une même personne peut figurer dans plusieurs paires. Aucun registre de résidence ou d’autorité domestique n’est disponible.']
    ],
    task: 'Calculez les proportions de paires et leur écart. Proposez deux explications possibles pour la différence et un contrôle pour chacune. Distinguez parenté, résidence et pouvoir dans une conclusion.',
    rubric: [['Proportions et écart',4],['Interprétation des paires et de leur contexte',6],['Limites et contrôles',6],['Argumentation et vocabulaire',4]],
    correction: [
      'Dans A, 6 ÷ 10 = 60 % et 2 ÷ 10 = 20 %. L’écart descriptif est de 40 points de pourcentage. Le dénominateur est un nombre de paires testées, pas un nombre d’habitants.',
      'Une évolution des pratiques funéraires peut modifier la probabilité d’inhumer ensemble des parents proches. Un échantillonnage différent ou une accumulation de phases peut produire un écart comparable. Contrôler la chronologie de chaque sépulture et la représentativité des séries.',
      'La dépendance éventuelle des paires et les petits effectifs empêchent une inférence statistique à partir de ce simple tableau. Parenté biologique entre inhumés, cohabitation des vivants et autorité sociale doivent être étayées par des preuves distinctes.'
    ],
    errors: 'Confondre 40 points de pourcentage et une diminution relative de 40 %, compter les paires comme des individus, ou conclure au pouvoir politique d’un groupe.',
    revised: 'Reprenez Maison et société. Imaginez que trois paires anciennes partagent une même personne. Précisez ce que l’écart descriptif conserve et quelle comparaison vous écarteriez.'
  },
  'methodes-archeologiques': {
    title: 'Reconstituer l’histoire d’un site archéologique', minutes: 40,
    corpusLabel: 'Coupe et échantillons fictifs. Les lettres désignent des unités stratigraphiques, pas des dates.',
    documents: [
      ['A · Relations de coupe', 'B repose sur A. Les deux fosses C et E recoupent B. D comble C et F comble E. Les fosses ne se touchent pas dans la partie observée.'],
      ['B · Échantillon', 'Un charbon contenu dans D est issu d’un bois ancien et pourrait être résiduel. Son association avec le dépôt de D doit être établie.']
    ],
    task: 'Dessinez ou transcrivez une matrice en plaçant les événements les plus récents en haut. Justifiez les relations directes, le rapport entre D et F et la portée d’une datation du charbon décrit dans le document B.',
    rubric: [['Relations stratigraphiques directes',8],['Absence de relation entre branches',4],['Datation et résidualité',4],['Justification et traçabilité',4]],
    correction: [
      'Du plus ancien au plus récent, A → B → C → D et A → B → E → F. Dans la matrice, A est en bas, B immédiatement au-dessus, puis les deux branches. Éviter les liens redondants A–D ou A–F.',
      'Les branches partagent un antécédent B. Ce partage ne permet pas de choisir l’ordre relatif de C et E ou celui de D et F. Plusieurs ordres globaux sont compatibles avec les observations.',
      'Un charbon résiduel peut être antérieur de longtemps au dépôt. Si l’association à D est fiable, la formation du carbone fournit une borne inférieure conditionnelle du comblement, avec son incertitude. Chercher un échantillon à vie courte en position primaire pour une meilleure contrainte.'
    ],
    errors: 'Déduire que D et F sont simultanés parce qu’ils sont dessinés à la même hauteur, ou dater exactement C par un charbon résiduel de D.',
    revised: 'Reprenez Stratigraphie et Taphonomie. Imaginez que E recoupe D. Redessinez les relations directes et expliquez ce que cette observation tranche.'
  }
};

const historyCycleTwoIds = ['uruk','nil','nubie-kerma','indus','chine','ameriques'];

const historyCycleTwoWork = {
  ameriques: {
    title: 'Caral et Teotihuacan : comparer les chantiers sans rapprocher les époques', minutes: 35,
    corpusLabel: 'A : paraphrase de Shady Solís et al. et de la notice UNESCO [1, 4]. B : synthèse INAH et Clayton [3, 5]. C : scénario fictif.',
    documents: [
      ['A · Supe, Pérou', 'À Caral, des terrasses et plateformes monumentales sont associées à des places circulaires en contrebas. Le rapport de 2001 étudie notamment des matériaux végétaux de sacs employés dans les remblais. Parmi les dates publiées, deux repères sont 2627 et 1977 cal av. n. è.'],
      ['B · Bassin de Mexico', 'À Teotihuacan, les ensembles monumentaux se déploient le long d’axes et voisinent avec des quartiers. L’INAH décrit à La Ventilla des ensembles à fonctions diverses, dont des habitations et des activités artisanales. Clayton compare des sépultures de plusieurs ensembles résidentiels et d’un site de l’arrière-pays.'],
      ['C · Faux dossier', 'Un cartel fictif déduit de la présence de constructions monumentales que les villes ont été contemporaines et gouvernées par le même type d’institution. Aucun indice de circulation entre les deux sites n’est fourni.']
    ],
    task: 'Situez les sites sur une frise et une carte schématique textuelle. Identifiez un indicateur comparable du travail collectif. Expliquez comment A et B le renseignent, puis rédigez une réponse à C en explicitant la portée et la limite de chaque archive.',
    rubric: [['Temps, lieu et provenance',4],['Lecture propre à chaque dossier',6],['Critère et comparaison argumentée',6],['Limites et références',4]],
    correction: [
      'A relève des Andes centrales et des IIIe et début du IIe millénaires avant notre ère. B concerne le centre du Mexique et la ville des premiers siècles de notre ère. Employer une comparaison indépendante des contacts ou de la contemporanéité.',
      'Un critère possible est la coordination nécessaire pour maintenir un aménagement collectif. Dans A, volumes et séquences de remblai éclairent un chantier. Un âge organique doit être associé à la phase d’ouvrage. Dans B, axes, accès et structures résidentielles renseignent des usages et aménagements à une autre échelle.',
      'Un chantier coordonné ne suffit pas à identifier qui décide ni comment le travail est mobilisé. Demander des séquences d’entretien et des indices indépendants d’accès ou de distribution. La comparaison porte sur des questions communes et des résultats propres à chaque site.'
    ],
    errors: 'Confondre monumentalité et même régime politique, donner un âge d’inauguration à partir d’une seule fibre, ou généraliser La Ventilla à tous les quartiers.',
    revised: 'Cas fictif : une analyse montre des réparations dans trois quartiers de Teotihuacan et un seul état conservé à Caral. Reformulez votre comparaison en distinguant conservation et comportements anciens.'
  },
  chine: {
    title: 'Que nous apprend une inscription oraculaire Shang ?', minutes: 35,
    corpusLabel: 'A : paraphrase de deux notices d’Academia Sinica [7]. B : synthèse archéologique [8]. C : comparaison fictive explicitement indiquée.',
    documents: [
      ['A · Deux plastrons', 'L’IHP conserve le plastron I-pien 0867, qui porte une paire de propositions divinatoires concernant une bonne récolte. Dans le dossier I-pien 5867+8202, la notice identifie une consultation sur la pluie, une date et le nom du devin, gravés sur deux faces. Il s’agit de deux objets distincts.'],
      ['B · Fonderies et récipients', 'Les fouilles d’Anyang ont livré des bronzes et des restes de fonderie, dont des fragments de moules en terre. Yu Liu rapproche les vestiges d’atelier de l’étude des récipients rituels pour discuter la chaîne de production.'],
      ['C · Terrain fictif', 'Un établissement A livre des fragments de moules mais aucun récipient intact. Une tombe B révèle deux récipients entiers dans un contexte contemporain du premier site. Le corpus ne donne ni analyse de matière ni lien direct entre A et B.']
    ],
    task: 'Identifiez le support et le producteur de chaque information. Distinguez question, réponse et événement. À partir de B et C, proposez une méthode pour relier production et dépôt. Terminez par une comparaison de ce que chaque type d’archive apprend de la cour et de ses relations.',
    rubric: [['Lecture et identification du corpus',5],['Opérations de l’archive rituelle',5],['Production, contexte et contrôle',6],['Interprétation et traçabilité',4]],
    correction: [
      'A donne une question sur la récolte et une autre sur la pluie, sur deux objets. Une paire positive/négative renseigne la formulation. Elle ne donne ni rendement observé ni fréquence de consultation. La date et le nom gravés appartiennent à l’autre notice.',
      'Un fragment de moule en contexte primaire appuie une activité de production. Un récipient intact en tombe renseigne le choix de dépôt. Pour relier les deux, comparer profils et motifs en négatif et positif, datations et caractéristiques techniques. Plusieurs ateliers peuvent partager des procédés.',
      'Le corpus de cour documente des préoccupations, des gestes et des circonstances de conservation. Un quartier producteur et une tombe renseignent d’autres acteurs et temporalités. Conclure en nommant ce qu’il faudrait encore observer pour reconstruire une relation de contrôle.'
    ],
    errors: 'Fusionner deux numéros d’inventaire, transformer une demande rituelle en réponse enregistrée ou attribuer un récipient à un atelier par la seule contemporanéité.',
    revised: 'Cas fictif : un troisième plastron donne une observation datée après une consultation. Précisez ce que cet ajout change pour la prévision, l’événement et la possibilité de généraliser à d’autres récoltes.'
  },
  indus: {
    title: 'Briques, drains et sceaux : qui coordonne la ville ?', minutes: 35,
    corpusLabel: 'A : lecture de plans et de notices [3, 4, 9]. B : exemple de briques d’après Kenoyer [5] et scénario fictif explicitement signalé. C : notice [6].',
    documents: [
      ['A · Plans de deux échelles', 'À Harappa, un secteur du tertre E montre une rue, des drains et des pots de décantation. À Mohenjo-Daro, un plan d’ensemble distingue le secteur occidental surélevé avec le Grand Bain et des secteurs résidentiels à l’est. Les deux relevés couvrent des surfaces différentes.'],
      ['B · Standard et entretien', 'Kenoyer donne des briques crues de 10 × 20 × 40 cm dans des murailles du Harappa ancien. Scénario fictif : dans deux îlots d’une ville type, trois canaux de même largeur se rejoignent. Le raccord de l’îlot B recoupe le sol construit avec le premier drain.'],
      ['C · Objet 49.40.3', 'Fragment de sceau en stéatite chauffée du Met, phase harappéenne mature (vers 2600–1900). Motif dit de licorne, signes brefs et objet au sens discuté. La notice donne une attribution à la vallée de l’Indus, sans préciser ici le bâtiment de découverte.']
    ],
    task: 'Simplifiez le rapport des dimensions de B. Comparez les échelles d’A et datez relativement le raccord fictif. Défendez une coordination centrale et une coordination entre unités locales à partir d’indices explicites. Donnez un test pour chacune et expliquez ce que C permet de soutenir.',
    rubric: [['Provenance, plan et phases',5],['Calcul et interprétation du standard',4],['Deux modèles et contrôles',7],['Lecture du sceau et limites',4]],
    correction: [
      '10:20:40 devient 1:2:4. Un rapport commun autorise des mesures absolues différentes. A compare une zone précise et plusieurs secteurs d’une autre ville. La surface ou la densité de traits n’y est pas comparable directement.',
      'Le raccord de B est postérieur au sol qu’il recoupe. Une administration commune peut avoir planifié un réseau puis organisé sa maintenance en phases. Des unités de quartier peuvent aussi avoir raccordé plus tard leurs installations. Tester, sur une même phase, les récurrences de chantiers, marques de lots, entretien et accès.',
      'Le sceau documente un support et des conventions graphiques. Le signe et sa traduction demeurent des problèmes distincts. Pour associer ce type d’objet à un contrôle particulier, chercher empreintes et contextes d’usage, en distinguant échange, stockage et information sur le pouvoir.'
    ],
    errors: 'Confondre largeur égale et chantier synchrone, supposer qu’un plan saisit toute la ville ou traduire un titre de souverain à partir d’un signe.',
    revised: 'Dans B, supposez qu’un autre quartier utilise des briques 7 × 14 × 28 cm. Reprenez le standard, l’hypothèse sur l’entretien et les preuves qui permettraient d’aller plus loin.'
  },
  'nubie-kerma': {
    title: 'Enquêter sur l’autorité en Nubie à partir de trois archives', minutes: 35,
    corpusLabel: 'A et B : notices de synthèse d’après le rapport de Qustul et celui de Pré-Kerma [1, 2, 5]. C : synthèse du dossier patrimonial soudanais et de la mission [3, 4].',
    documents: [
      ['A · Qustul', 'La tombe L24 a livré un brûle-parfum fragmentaire dont le décor restitué comporte une embarcation et des signes rapprochés de conventions royales. Dans le cimetière L, les tombes et les équipements sont inégaux ; le pillage affecte l’inventaire.'],
      ['B · Pré-Kerma', 'Des fosses de réserve et des céramiques sont installées avant les tombes de la nécropole orientale. D’autres séries pré-Kerma sont documentées sur des sites voisins et des îles. La continuité vers la ville plus récente reste à démontrer.'],
      ['C · Kerma', 'La ville rassemble habitats, réserves, ateliers et monument en briques crues. Certains édifices ont été remaniés. Dans les contextes fouillés apparaissent des produits issus de plusieurs régions et des scellés.']
    ],
    task: 'Situez les trois contextes. Pour chaque dossier, indiquez une observation, une proposition sur l’organisation collective et sa limite. Défendez deux modèles du rôle des réserves et proposez une façon de les départager. Citez A, B et C.',
    rubric: [['Provenance et chronologie',4],['Observations et inférences',6],['Deux modèles et contrôle',6],['Limites et traçabilité',4]],
    correction: [
      'A est une archive funéraire de Basse-Nubie vers la fin du IVe millénaire ; B documente des occupations plus anciennes que la ville de Kerma, en Haute-Nubie. C est une archive urbaine du IIIe et du IIe millénaires. Les contextes ne décrivent pas une dynastie continue.',
      'A étaye une différenciation au sein des dépôts funéraires. Une élite peut partager, emprunter ou recréer un répertoire visuel. B montre une mise en réserve dans des contextes d’habitat. C étaye une coordination plus vaste et durable. La construction monumentale et les scellés ne révèlent pas seuls les règles de décision.',
      'Comparer réserves distribuées de ménages et dispositif commun de collecte. Tester leur capacité et leur accès dans une même phase et chercher des traces de mesure et de contrôle. Les archives disponibles documentent des pratiques différentes. Indiquer pour chaque hypothèse la donnée qui pourrait l’affaiblir.'
    ],
    errors: 'Confondre origine d’un objet et lieu de dépôt, identifier une frontière par un motif, ou aligner trois contextes en une succession politique démontrée.',
    revised: 'Cas fictif : des fosses apparemment voisines dans le plan appartiennent à deux phases écartées. Révisez le modèle de stockage et proposez une comparaison qui reste possible au sein d’une seule phase.'
  },

  nil: {
    title: 'Narmer : image royale ou récit de bataille ?', minutes: 35,
    corpusLabel: 'A et B : descriptions originales des deux faces, d’après OpenStax, figure 3.18, source [1] du cours. C : scénario fictif.',
    documents: [
      ['A · Couronne blanche', 'Un personnage royal de grande taille lève une massue au-dessus d’un captif agenouillé. Il porte la couronne blanche.'],
      ['B · Couronne rouge', 'Le roi porte la couronne rouge dans une procession. Deux animaux fantastiques aux longs cous entrelacés figurent dans un autre registre. Le manuel date la palette vers 3150–3000 av. J.-C.'],
      ['C · Hypothèse à tester', 'Un chercheur fictif propose que la palette représente une seule bataille ayant unifié toute la vallée en une journée. Aucun lieu de bataille ni date indépendante ne sont fournis.']
    ],
    task: 'Situez Haute et Basse-Égypte. Distinguez quatre observations et deux interprétations. Discutez C, proposez deux preuves indépendantes et concluez en citant A et B.',
    rubric: [['Repères spatiaux et chronologiques',4],['Observations et attributs',6],['Critique de l’hypothèse',6],['Preuves complémentaires et conclusion',4]],
    correction: [
      'Haute-Égypte au sud en amont, Basse-Égypte au nord vers le delta. La plage 3150–3000 av. J.-C. situe approximativement l’objet, non la date d’une bataille.',
      'A et B montrent notamment deux couronnes, un geste de domination, une procession et des animaux fantastiques. Les scènes construisent une image de souveraineté ; leur lecture comme affirmation d’autorité sur les deux régions est une interprétation.',
      'C dépasse le corpus : ni durée ni localisation de l’événement ne sont établies. Comparer les contextes datés de plusieurs sites et la distribution d’indices administratifs ou d’inscriptions royales. Ces séries peuvent renseigner la progression de l’intégration politique sans démontrer une bataille unique.'
    ],
    errors: 'Inverser Haute et Basse-Égypte, confondre date de fabrication et date d’un événement, traiter une image cérémonielle comme un reportage.',
    revised: 'Reprenez Former un royaume. Imaginez que des indices administratifs royaux apparaissent dans deux sites à des dates différentes. Expliquez ce que cela change à C et quelles incertitudes de datation demeurent.'
  },
  uruk: {
    title: 'Une tablette peut-elle expliquer le fonctionnement d’une ville ?', minutes: 35,
    corpusLabel: 'A : notice muséale résumée dans le cours, source [3]. B : scénario fictif, sans attribution à une fouille réelle.',
    documents: [
      ['A · Tablette administrative', 'Metropolitan Museum, inventaire 1988.433.3, argile, vers 3100–2900 av. J.-C., provenance probable Uruk. La notice identifie du malt et de l’orge concassée et propose une distribution institutionnelle de céréales. Voir la source [3] du cours.'],
      ['B · Prospection fictive', 'Trois secteurs livrent des bols de forme semblable. Des scellés et des tablettes sont retrouvés dans le secteur X uniquement. Les secteurs Y et Z ont été moins fouillés. Les bâtiments représentés sur le plan appartiennent à deux phases dont les limites restent incertaines.']
    ],
    task: 'Identifiez A et situez-le dans le temps. Séparez les observations, les attributions et les interprétations. Proposez deux modèles de circulation des denrées compatibles avec B et deux observations susceptibles de les départager. Concluez sur les limites du corpus.',
    rubric: [['Identification et provenance',4],['Contextualisation chronologique',4],['Distinction entre données et interprétations',6],['Modèles et preuves complémentaires',6]],
    correction: [
      'A est un compte administratif sur argile, attribué probablement à Uruk et daté approximativement de 3100–2900 av. J.-C. Cette date ne fixe pas celle de l’invention de l’écriture.',
      'Les catégories de denrées identifiées renseignent une opération comptable. La provenance probable et la distribution par une institution sont des interprétations à distinguer du matériau et des catégories lues. Aucun total de livraisons pour la ville entière ne peut être calculé.',
      'B est compatible avec une redistribution centralisée ou avec plusieurs réseaux adoptant des formes communes. Comparer les contextes contemporains de stockage et de scellés, puis les lieux de fabrication et les analyses de pâte. La différence de surface fouillée et les phases multiples limitent la comparaison. Une absence de tablette ne prouve pas une absence d’administration.'
    ],
    errors: 'Confondre provenance probable et certaine, dater l’invention de l’écriture avec A, traiter un plan multiphasé comme synchrone ou assimiler absence de découverte et absence historique.',
    revised: 'Reprenez Écrire pour compter et Comparer à bonne échelle. Dans B, supposez que Y livre des scellés de même type que X, mais dans une phase plus récente. Réévaluez les deux modèles et proposez un contrôle chronologique.'
  }
};

function historyDirectedWork(course, lesson) {
  if (course.key === 'antiquite') return lesson.historyWork;
  return course.key === 'histoire' ? (historyCycleOneWork[lesson.id] || historyCycleTwoWork[lesson.id] || lesson.historyWork) : undefined;
}

function historyWorkMarkup(work, key) {
  return `<p><strong>Durée indicative</strong> · ${work.minutes} min.</p>
    <p>${e(work.corpusLabel)}</p>
    <dl>${work.documents.map(([title,text])=>`<dt><strong>${e(title)}</strong></dt><dd>${e(text)}</dd>`).join('')}</dl>
    <h4>Consigne</h4><p>${e(work.task)}</p>
    <h4>Barème sur 20</h4><ul>${work.rubric.map(([criterion,points])=>`<li>${e(criterion)} · ${points} points</li>`).join('')}</ul>
    <label>Première production <textarea rows="7" maxlength="12000" data-history-copy="${e(key)}">${e(S.notes[key])}</textarea></label>
    <details><summary>Corrigé détaillé et erreurs fréquentes</summary>
      <ol>${work.correction.map(paragraph=>`<li>${e(paragraph)}</li>`).join('')}</ol>
      <p><strong>Erreurs fréquentes</strong> · ${e(work.errors)}</p>
    </details>
    <details><summary>Remédiation et seconde production</summary>
      <p>${e(work.revised)}</p>
      <label>Production après correction <textarea rows="7" maxlength="12000" data-history-copy="${e(key+':revision')}">${e(S.notes[key+':revision'])}</textarea></label>
    </details>
    ${seminarGradeForm(key,20,'du travail écrit')}`;
}

function bindHistoryWork(view) {
  view.querySelectorAll('[data-history-copy]').forEach(field=>installSavedAnswer(field,field.dataset.historyCopy));
}

function historyEvidenceFigure(title, description, body, height, caption) {
  return `<figure class="history-overview" data-history-evidence>
    <svg viewBox="0 0 360 ${height}" width="100%" role="img" aria-label="${e(title+'. '+description)}">${body}</svg>
    <figcaption><strong>${e(title)}</strong> · ${e(caption)}</figcaption>
  </figure>`;
}

function historyRangeFigure(title, rows, {min,max,ticks,unit,oldestFirst=false,caption}) {
  const x = value => 125+210*(oldestFirst?(max-value):(value-min))/(max-min);
  const height = 45+rows.length*29;
  const labels = ticks.map(value=>`<text x="${x(value)}" y="17" text-anchor="middle">${value}</text>
    <path d="M${x(value)} 24V${height-16}" stroke="currentColor" opacity=".22"/>`).join('');
  const marks = rows.map(([name,from,to],i)=>{
    const y=43+i*29;
    return `<text x="4" y="${y+4}">${e(name)}</text>
      <path d="M${x(from)} ${y}H${x(to)}" stroke="currentColor" stroke-width="7" stroke-linecap="round"/>`;
  }).join('');
  const description=rows.map(([name,from,to])=>name+' '+from+' à '+to+' '+unit).join('. ');
  return historyEvidenceFigure(title,description,
    `<g font-size="12" fill="currentColor">${labels}${marks}<text x="334" y="${height-2}" text-anchor="end">${e(unit)}</text></g>`,
    height,caption);
}

function historyNileMap() {
  const sites = [
    [159,37,'Delta · Basse-Égypte'],
    [159,72,'Vallée · Haute-Égypte'],
    [154,107,'Nekhen'],
    [148,139,'1re cataracte · Assouan'],
    [153,177,'Qustul · Basse-Nubie'],
    [145,210,'2e cataracte'],
    [150,244,'3e cataracte'],
    [157,275,'Kerma · Haute-Nubie']
  ];
  return historyEvidenceFigure('Repères de la vallée du Nil',
    'Schéma orienté nord en haut. Le Nil coule vers le delta. En remontant, Nekhen précède Assouan puis Qustul et Kerma.',
    `<path d="M157 280Q140 255 149 239T145 207T153 174T148 137T156 103T159 67V37L130 16M159 37L183 16" stroke="#387e9a" stroke-width="4" fill="none"/>
      <path d="M36 57V23L29 32M36 23L43 32" stroke="currentColor" fill="none"/>
      <text x="54" y="34" fill="currentColor" font-size="12">Nord · aval</text>
      <g fill="currentColor" font-size="13">${sites.map(([x,y,name])=>
        `<circle cx="${x}" cy="${y}" r="3"/><text x="178" y="${y+4}">${e(name)}</text>`).join('')}</g>`,
    294,'Carte schématique originale, sans distances ni frontières. Ordre des repères d’après les notices de Nekhen [4], Qustul [5] et la localisation de Kerma dans le dossier du Soudan à l’UNESCO. Les positions correspondent à des lieux ou secteurs, pas à une extension politique.');
}

function historyCycleEvidence(lesson) {
  if (lesson.id==='nil') {
    return historyNileMap()+historyRangeFigure('Repères comparés · Nil au tournant du IVe millénaire',
      [['Prédynastique',4500,3100],['Débuts dynastiques',3100,2649],
       ['Ancien Empire',2649,2150],['Groupe A',3700,2800],['Qustul, E24069',3100,3100]],
      {min:2000,max:4500,ticks:[4500,4000,3500,3000,2500,2000],unit:'av. n. è.',
        oldestFirst:true,caption:'Échelle chronologique linéaire. Les bandes suivent les conventions du Met [2]. Qustul est un repère approximatif d’après la notice de Chicago [5], pas la durée d’un règne. Les chronologies régionales ont des recouvrements.'});
  }
  if (lesson.id==='evolution-humaine') {
    return historyRangeFigure('Deux matériaux, deux estimations',
      [['Silex · TL',281,349],['Dent · U/ESR',254,318]],
      {min:250,max:350,ticks:[250,275,300,325,350],unit:'ka',oldestFirst:true,
        caption:'Schéma original à échelle linéaire, d’après Richter et al., tableau 1 et estimation de la dent [4]. Recouvrement descriptif de 281 à 318 ka. Les deux méthodes ne datent pas le même événement.'});
  }
  if (lesson.id==='migrations-humaines') {
    return historyRangeFigure('Repères synchronisés du Pléistocène récent',
      [['Misliya',177,194],['Madjedbebe',65,65],['White Sands',21,23]],
      {min:0,max:200,ticks:[0,50,100,150,200],unit:'ka',oldestFirst:true,
        caption:'Échelle linéaire. Les repères ne sont pas de même nature : plage proposée, point indicatif OSL discuté et plage des empreintes. Dmanisi, en Ma, est hors de cette fenêtre. Sources [1, 4, 6, 7].'});
  }
  if (lesson.id==='neolithiques') {
    return historyRangeFigure('Tianluoshan · deux proportions',
      [['Bases non déhiscentes',27,39],['Riz parmi les restes',8,24]],
      {min:0,max:50,ticks:[0,10,20,30,40,50],unit:'%',caption:'Schéma original. Chaque trait relie uniquement les deux valeurs publiées par Fuller et al. [2], aux extrémités de la séquence étudiée. Les deux indicateurs ont des dénominateurs différents. Le trait ne décrit pas l’évolution entre les observations.'});
  }
  if (lesson.id==='villages-neolithiques') {
    return historyEvidenceFigure('Maison reconstruite, deux états',
      'Coupe schématique : un sol ancien avec une fosse sous un sol plus récent. La limite du bâtiment change entre les deux états.',
      `<g fill="none" stroke="currentColor" stroke-width="2">
         <path d="M20 45H122 Q140 84 160 45H340 M30 45V23H110V45 M205 45V23H320V45"/>
         <path d="M20 100H115 Q137 145 159 100H340 M60 100V82H95V100 M212 100V82H294V100"/>
       </g><g fill="currentColor" font-size="12"><text x="173" y="73">Sol et fosse · état récent</text>
       <text x="173" y="132">Sol et fosse · état ancien</text></g>`,156,
      'Coupe pédagogique fictive, sans échelle et sans attribution à un bâtiment précis. Vérifier la contemporanéité des maisons avant une estimation démographique.');
  }
  if (lesson.id==='methodes-archeologiques') {
    return historyEvidenceFigure('Une matrice de Harris élémentaire',
      'Quatre unités reliées dans l’ordre D, C, B, A de haut en bas. Le remplissage D suit le creusement C, lui-même postérieur au dépôt B et au sol A.',
      `<path d="M91 23V146" stroke="currentColor" fill="none" stroke-width="2"/>
      <g fill="#e2ece9" stroke="#31594f">
        <rect x="70" y="11" width="42" height="24"/><rect x="70" y="51" width="42" height="24"/>
        <rect x="70" y="91" width="42" height="24"/><rect x="70" y="131" width="42" height="24"/>
      </g><g fill="#17342e" text-anchor="middle" font-size="13">
        <text x="91" y="28">D</text><text x="91" y="68">C</text>
        <text x="91" y="108">B</text><text x="91" y="148">A</text>
      </g><g fill="currentColor" font-size="13">
        <text x="129" y="28">Remplissage le plus récent</text><text x="129" y="68">Creusement</text>
        <text x="129" y="108">Dépôt supérieur</text><text x="129" y="148">Sol le plus ancien</text>
      </g>`,166,'Schéma original du laboratoire fictif du cours, distinct de la matrice à deux fosses du TD. Les lignes représentent des relations directes, sans échelle temporelle.');
  }
  return '';
}

const historyCycleReviews = {
  'evolution-humaine': [
    ['mosaïque','recall','Mémorisation','Définissez l’évolution en mosaïque en une phrase.','Des caractères différents peuvent changer à des rythmes et à des moments différents.','Glossaire'],
    ['échantillon','application','Application','Dans un autre site, une chauffe est datée à 180 ± 20 ka et une dent à 214 ± 10 ka. Les plages se croisent-elles ?','[160, 200] et [204, 224] ka ne se croisent pas. Il reste à examiner les incertitudes, les modèles et le contexte avant d’en tirer une conclusion.','Jebel Irhoud : datation'],
    ['ancestral','transfer','Transfert','Une empreinte récente ressemble à celle d’un taxon plus ancien. Quelle preuve vous manquerait pour proposer une filiation directe ?','Il faudrait une attribution et des liens de population mieux étayés, par exemple par une série de caractères et des contextes intermédiaires. La ressemblance peut avoir plusieurs causes.','Les preuves']
  ],
  'migrations-humaines': [
    ['route','understanding','Compréhension','Pourquoi quatre points datés sur une carte ne déterminent-ils pas une route de dispersion ?','Chaque point renseigne une présence locale. Une route exige des occupations intermédiaires reliées chronologiquement et une confrontation avec des routes concurrentes.','Une histoire de populations'],
    ['croûte','analysis','Analyse documentaire','Comparez une croûte déposée sur une dent et un silex chauffé du même niveau. Quel lien avec la dent doit être établi pour chacune ?','La croûte donne une borne minimale si elle s’est formée sur la dent. Le silex date une chauffe. Sa relation avec la dent exige un contexte d’association établi.','Sapiens au Levant'],
    ['convergence','argumentation','Argumentation','Un lecteur écarte White Sands à cause des graines aquatiques. Donnez une objection documentée et une limite.','Le pollen terrestre et la luminescence des sédiments testent la chronologie par d’autres biais. Même une présence locale bien datée ne révèle pas l’itinéraire.','Amériques']
  ],
  mobilites: [
    ['échelles','recall','Mémorisation','Définissez les mobilités résidentielle et logistique.','La première déplace le lieu de vie. La seconde organise des sorties depuis une base de résidence.','Deux échelles de mobilité'],
    ['saison','analysis','Analyse documentaire','Des dents indiquent deux saisons et proviennent d’un dépôt mélangé. Qu’est-ce qui a été réellement mesuré et qu’est-ce qui reste ouvert ?','La dent renseigne un indice de saison de mort. Le moment du dépôt, l’association entre les dents et la résidence continue restent à discuter.','Étude originale : Hayonim'],
    ['transport','transfer','Transfert','Dans un site côtier, des coquilles d’hiver sont déposées auprès d’un foyer daté d’été. Proposez deux explications à tester.','Un transport ou stockage pourrait dissocier collecte et dépôt. Un remaniement pourrait joindre des restes de deux épisodes. Vérifier la formation et la fermeture du niveau.','Calendriers et stockage']
  ],
  neolithiques: [
    ['culture','understanding','Compréhension','Pourquoi une structure de culture ne date-t-elle pas forcément une domestication ?','La structure atteste une intervention sur le milieu selon son interprétation. La domestication exige de documenter une transformation héréditaire de la population exploitée.','Quatre concepts'],
    ['dénominateur','application','Application','Dans un lot fictif, 18 épillets sur 60 présentent le caractère recherché, puis 28 sur 70. Comparez les fréquences.','18/60 = 30 %, 28/70 = 40 %. Plus 10 points, soit un tiers de hausse relative. La comparaison suppose des modalités de prélèvement comparables.','Chine : Tianluoshan'],
    ['seuil','argumentation','Argumentation','Défendez un seuil d’agriculture avec deux arguments tirés de Kuk, et indiquez une interprétation concurrente.','Les buttes et leur contexte appuient un seuil fondé sur l’aménagement de la production. Une définition plus large peut retenir les pratiques de la marge du marais. Il faut nommer le seuil et ses limites.','Afrique occidentale et Nouvelle-Guinée']
  ],
  'villages-neolithiques': [
    ['tell','recall','Mémorisation','Définissez un tell et nommez la grandeur que sa superficie cumulée ne donne pas directement.','Un tell est une accumulation de dépôts d’occupation. Sa surface ne donne pas la surface habitée simultanément à une phase.','Glossaire'],
    ['parenté','analysis','Analyse documentaire','Deux inhumations sous une même maison sont génétiquement proches. Classez parenté, résidence et pouvoir selon la présomption que le corpus autorise.','La parenté des deux individus est appuyée. Une résidence commune reste une hypothèse. La relation d’autorité n’est pas inférée par ces seules traces.','Maison et société'],
    ['population','application','Application','Dans un site fictif, 18 maisons contemporaines sont estimées, avec 3 à 5 habitants chacune. Calculez la plage et nommez sa dépendance.','54–90 habitants si les maisons étaient habitées en même temps et les tailles de groupes retenues sont plausibles. La densité d’un tell cumulé n’apporte pas ces hypothèses.','Çatalhöyük']
  ],
  'methodes-archeologiques': [
    ['calibration','understanding','Compréhension','Pourquoi une mesure radiocarbone peut-elle donner plusieurs plages calendaires ?','La courbe de calibration comporte des fluctuations. Des dates différentes peuvent avoir des mesures conventionnelles compatibles, en tenant compte des incertitudes.','Lire une date'],
    ['intrusion','argumentation','Argumentation','Un collègue date un sol à partir d’une graine découverte dans un terrier. Opposez-lui une objection et proposez un contrôle précis.','La graine peut s’être introduite après la formation du sol. Relever les limites du terrier puis chercher un échantillon à vie courte, en place dans une unité scellée.','Taphonomie'],
    ['branches','transfer','Transfert','Deux fosses coupent le même dépôt. Une monnaie du comblement de la première est retrouvée dans la seconde. Quelle nouvelle observation vous permettrait d’ordonner les fosses ?','Observer que la seconde fosse recoupe le premier comblement ordonnerait les événements. Des objets de même date peuvent circuler ou être redéposés et ne suffisent pas à les ordonner.','Stratigraphie']
  ]
};

function historySupplementaryQuestions(course,lesson) {
  if (course.key!=='histoire') return [];
  const secondCycle=historyCycleTwoIds.includes(lesson.id);
  const items=lesson.historyRecall||(secondCycle?historyCityReviews[lesson.id]:historyCycleReviews[lesson.id]);
  return (items||[]).map(([id,difficulty,label,prompt,answer,section])=>({
    id:(lesson.historyRecall?'v0625-':secondCycle?'v0621-':'v062-')+id,kind:'recall',difficulty,prompt:label+' · '+prompt,answer,
    notionIds:[section],remediation:'Reprendre « '+section+' », puis refaire la tâche en distinguant trace, interprétation et limite.'
  }));
}

function historyTutorEvidence(course,lesson,role) {
  const work=historyDirectedWork(course,lesson);
  if (!work) return [];
  const study=historyCycleTwoIds.includes(lesson.id)?historyCityStudies[lesson.id]:null;
  const evidence={
    Professeur: ['Expliciter la méthode',lesson.goal+' '+(study ? study.tasks[0][2] : 'Commencez par identifier le matériau ou la trace du corpus A.')],
    Socrate: ['Chercher l’indice manquant',study ? study.tasks[1][1]+' Quel indice ferait changer votre réponse ?' : 'Quelle autre cause pourrait expliquer le premier document ? Quel indice la distinguerait de votre interprétation ?'],
    Examinateur: ['Travailler sur une variante',work.revised],
    'Directeur de mémoire': ['Formuler une question vérifiable',study ? study.tasks[2][1]+' Définissez une preuve et un résultat qui réfuterait votre hypothèse.' : 'Définissez le site, la période, le matériau et la limite de la comparaison. Formulez ensuite une question dont une observation pourrait changer la réponse.'],
    Correcteur: ['Contrôler le barème et une erreur fréquente',work.rubric.map(([criterion,points])=>criterion+' '+points+' points.').join(' ')+' '+work.errors],
    Chercheur: ['Contrôler la provenance',work.corpusLabel+' Séparez publication originale, résumé et donnée fictive. '+(study ? 'Associez un document à une phrase du dossier '+lesson.title+'. ' : '')+'Notez le passage que vous avez réellement consulté.'],
    Contradicteur: ['Mettre une conclusion à l’épreuve',work.errors+' Formulez une objection en citant le document qui la motive.'],
    Mentor: ['Organiser une reprise','Planifiez '+work.minutes+' minutes pour un premier travail. '+(study ? 'Commencez l’entraînement par « '+study.tasks[0][0]+' ». ' : '')+'Comparez ensuite aux critères, choisissez un point à reprendre et conservez les deux productions.']
  };
  return evidence[role]?[evidence[role]]:[];
}

const historyCycleOneExamKey = 'synthese:histoire-cycle1-origines';
const historyCycleOneExam = {
  title: 'Histoire · Origines et méthodes · Évaluation du cycle I',
  minutes: 90,
  corpusLabel: 'Dossier inédit d’un abri lacustre fictif. Site, mesures, assemblages et contextes sont inventés pour l’épreuve. Les plages calendaires sont fournies, sans recalibration à effectuer.',
  documents: [
    ['A · Coupe et âge', 'Le niveau inférieur U contient un dépôt de rive et un galet équarri. Un niveau V scelle U et contient deux sols séparés par un sédiment fin. Un creusement W traverse les deux sols de V. Les graines d’une plante aquatique du dépôt U donnent 8 420–8 190 cal BP. Un lot de graines terrestres à vie courte d’un foyer sur le sol supérieur de V donne deux plages à 95 % au total : 7 980–7 810 cal BP (70 %) et 7 740–7 690 cal BP (25 %).'],
    ['B · Mobilités et plantes', 'Dans V, trois dents renseignent l’hiver, six le printemps et trois l’été. Tous les restes ont été regroupés au tri, sans distinction entre les deux sols. Deux trous de poteaux ont été repris. Un lot contient 15 épillets à caractère non déhiscent sur 60 et un second 27 sur 90. Le second lot a été prélevé avec une maille différente.'],
    ['C · Interprétations à examiner', 'L’équipe 1 propose des retours saisonniers avec gestion de plantes. L’équipe 2 envisage une occupation longue, suivie d’une transformation du lieu. Un communiqué préliminaire attribue le galet à un groupe d’origine précise, et qualifie l’abri de village agricole permanent dès U. Aucun reste humain diagnostique ne provient de U.']
  ],
  task: 'En 90 minutes, rédigez un rapport structuré. (30 min) Établissez l’ordre de U, V, W, calculez les deux fréquences d’épillets, et distinguez trace, culture et domestication. (25 min) Comparez les mesures A et leur relation aux niveaux, sans fusionner les plages. (25 min) Confrontez les deux scénarios de C aux indices A et B. Discutez l’attribution du galet et indiquez une mesure qui pourrait vous faire réviser votre thèse. (10 min) Relisez et citez les documents, les unités et les limites.',
  rubric: [
    ['Maîtrise disciplinaire · chronologie relative, fréquences et concepts',8],
    ['Méthodes et preuves · matériaux, contexte et masses calibrées',6],
    ['Interprétation et limites · scénarios, biais et transfert',4],
    ['Traçabilité et clarté · mentions A–C, unités et conclusion',2]
  ],
  correction: [
    'Maîtrise (8). U se dépose avant V et W recoupe V. Les deux sols restent distincts. Les fréquences sont 15/60 = 25 % et 27/90 = 30 %, soit +5 points et +20 % en relatif. La différence de maille invite à vérifier l’échantillonnage. Un caractère contribue au dossier de domestication, à distinguer d’un indice de culture ou de gestion.',
    'Méthodes (6). Le carbone des plantes aquatiques de U peut vieillir l’âge apparent par effet réservoir. Le carbone de graines à vie courte dans un contexte primaire de V renseigne mieux l’usage du foyer. Les deux plages du foyer cumulent 70 + 25 = 95 % et doivent rester distinctes. Ni le rapport stratigraphique ni les estimations ne fixent la durée exacte des séjours.',
    'Interprétation (4). Un raisonnement recevable retient des retours si les saisons ont pu s’accumuler sur deux surfaces. Un autre retient une résidence longue comme hypothèse plausible si certains diagnostics sont contemporains. Pour trancher, demander répartitions par sol, hiatus, comparaison de prélèvements ou chronologie indépendante. Le galet renseigne une activité ou un contexte, pas l’espèce ni l’ascendance du fabricant. L’état de production alimentaire et de résidence n’est pas établi pour U.',
    'Traçabilité (2). Associer les nombres à leur document, inclure cal BP, donner les dénominateurs et distinguer l’hypothèse adoptée de celle que les données ne permettent pas d’écarter.'
  ],
  errors: 'Fusionner deux plages disjointes, attribuer la différence de proportions à la domestication en ignorant le prélèvement, ou faire d’un galet la preuve d’une filiation.',
  revised: 'Après retour sur le barème, écrivez un second rapport. Imaginez que toutes les dents d’hiver appartiennent au premier sol et celles de printemps et d’été au second. Expliquez quels arguments changent, quel test vous ferait encore réviser votre conclusion et sur quels critères vous avez progressé.'
};

function openHistoryCycleOneExam() {
  showWrittenProjects();
  jumpToStudySection('history-cycle-one-assessment');
}
