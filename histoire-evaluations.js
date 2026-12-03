const historyCycleThreeExamKey = 'synthese:histoire-cycle3-royaumes-asie';

const historyCycleThreeExam = {
  title:'Évaluation du cycle III · Du texte officiel à la décision locale',minutes:90,
  corpusLabel:'A à C sont des pièces pédagogiques fictives. Les lieux et les pratiques d’écriture s’inspirent du cycle. Toutes les données nécessaires sont fournies ici.',
  documents:[
    ['A · Inscription royale, région X','Deux inscriptions de même règne annoncent des relais pour les agents porteurs d’une autorisation. L’inscription X1 nomme cinq districts. La seconde, dans une autre langue, ne les énumère pas. Les deux inscriptions proviennent de sites distincts.'],
    ['B · Dossier du relais R, district cité dans X1','Une demande de farine mentionne quatre messagers munis d’une autorisation. Une pièce du même dossier enregistre 8 unités de farine distribuées en parts égales. Une troisième note donne leur destination future.'],
    ['C · Dossier du relais S, district non nommé dans X1','Un relevé enregistre 6 unités de farine au total pour quatre voyageurs. Le relevé date de la même année. Le statut des voyageurs et le type d’autorisation ne sont pas conservés. Une note range les quatre voyageurs dans une opération collective.']
  ],
  task:'10 min : situez les pièces et donnez deux différences de genre ou d’échelle. 20 min : calculez les montants comparables, en séparant données explicites et moyennes. 30 min : discutez l’affirmation « X1 fixe une ration individuelle uniforme pour tous les relais ». 20 min : proposez un échantillon de vérification et un contrôle sur la différence de langue entre les inscriptions. 10 min : relisez les références et la conclusion. 350 à 500 mots, calculs compris.',
  rubric:[['Contextualisation et calculs',8],['Analyse comparée et limites',6],['Hypothèse et stratégie de vérification',4],['Traçabilité et clarté',2]],
  correction:[
    'A est une annonce royale, B et C des documents de relais. R donne une ration individuelle de 8 ÷ 4 = 2 unités ; S donne une moyenne de 6 ÷ 4 = 1,5 unité, sans établir le détail des parts.',
    'A ne contient pas de barème chiffré. B appuie une distribution liée à une autorisation ; la destination annoncée ne prouve pas l’arrivée. C ne permet ni d’identifier la catégorie des voyageurs ni de comparer deux distributions régies par la même règle. L’absence de nom dans X1 ne suffit pas à exclure S du système.',
    'Comparer des dossiers contemporains de même denrée et unité, à effectif et statut comparables. Relever les marques d’autorisation et les variations entre relais. Pour A, comparer des éditions identifiées et étudier si la liste a pu être adaptée, tronquée ou omise dans une version locale.',
    'Citer A, B et C pour chaque conclusion, conserver les unités du dossier et distinguer l’hypothèse des faits fournis.'
  ],
  errors:'Lire une liste comme une carte complète, traiter la moyenne de S comme quatre rations observées, ou attribuer un écart à la langue du document.',
  revised:'Une quatrième pièce atteste que les quatre voyageurs de S étaient des messagers autorisés. Elle ne donne pas les parts individuelles. Révisez le parallèle entre R et S en conservant la distinction entre la somme, la moyenne et la règle cherchée.'
};

function openHistoryCycleThreeExam() {
  showWrittenProjects();
  jumpToStudySection('history-cycle-three-assessment');
}

const historyCycleFourExamKey = 'synthese:histoire-cycle4-mediterranee';

const historyCycleFourExam = {
  title:'Évaluation du cycle IV · Une image, un port et une décision',minutes:90,
  corpusLabel:'A à C sont fictifs, construits pour exercer la comparaison. Les parallèles du cours servent à formuler des questions.',
  documents:[
    ['A · Île A, registre de contributions','Une liste de la cité P relève pour trois années la livraison annuelle d’argent. Les premières lignes sont perdues. Une lettre de la cité I demande une réduction et fait état d’un refus. Aucun texte ne renseigne la sortie de l’accord.'],
    ['B · Port R, remblai près d’un entrepôt','Une monnaie d’argent montre le portrait du conquérant défunt. Sa légende nomme le roi S. La couche contient des monnaies de S et d’un troisième émetteur. Aucun contexte de paiement n’est conservé.'],
    ['C · Porte du port R, plaque de bronze','Le gouverneur affirme avoir rétabli la liberté des échanges et rendu les recettes à la cité. Le texte comporte son nom et celui d’une assemblée locale. On ne possède pas de compte complet du port.']
  ],
  task:'10 min : construisez une fiche par pièce. 30 min : comparez attribution de l’autorité, contrainte et circulation avec une preuve par document. 20 min : expliquez ce que A renseigne sur les marges de négociation. 20 min : proposez deux recherches précises pour vérifier la portée de B ou C. 10 min : relisez. Environ 400 mots.',
  rubric:[['Identification, supports et contexte',8],['Analyse comparée',6],['Contrôles des limites',4],['Références et clarté',2]],
  correction:[
    'A est une paire de traces administratives. B est une pièce transportable provenant d’un dépôt remanié. C est une proclamation publique. Assigner un producteur, un contexte et une fonction à chaque élément.',
    'Un refus de baisse atteste une limite de négociation dans l’affaire décrite. Il ne révèle pas toutes les institutions locales ni un droit éventuel de sortir. Le portrait et la légende de B ont des référents distincts. La plaque C construit un récit de la décision, à contrôler avec des actes qui enregistrent son effet.',
    'Comparer les provenances et les couches non remaniées pour B. Chercher des séries fiscales ou des décisions datées de l’assemblée pour C. Pour les deux, préciser ce qu’un contre-exemple changerait.',
    'Citer les lettres A à C et distinguer conclusion documentaire, interprétation et hypothèse.'
  ],
  errors:'Lire une monnaie comme preuve de la présence du personnage ou une proclamation comme registre exhaustif. Déduire une domination totale du seul refus.',
  revised:'Un compte contemporain de C enregistre une part de recettes dans la caisse locale et une autre part transférée au gouverneur. Révisez le jugement sur la proclamation et indiquez le dénominateur nécessaire pour mesurer la part locale.'
};

function openHistoryCycleFourExam() {
  showWrittenProjects();
  jumpToStudySection('history-cycle-four-assessment');
}

const historyCycleFiveExamKey = 'synthese:histoire-cycle5-mondes';

const historyCycleFiveExam = {
  title:'Évaluation du cycle V · Qui fait circuler la matière ?',minutes:90,
  corpusLabel:'Dossier entièrement fictif. Les deux terrains sont indépendants. Les valeurs sont construites pour travailler la provenance et la comparaison.',
  documents:[
    ['A · Île A, niveau inférieur','Sur 12 tessons du niveau intact, 3 contiennent des inclusions compatibles avec une roche absente de l’île et connue sur l’île B. Un quatrième tesson de même décor a une pâte locale. Un outil organique trouvé dans le niveau est daté.'],
    ['B · Port D, dépôt remanié','Deux monnaies de type P et quatre formes céramiques assimilées à un atelier de la côte E ont été recueillies dans un remblai. Le lot complet n’est pas connu. Une monnaie plus récente figurait dans le même dépôt.'],
    ['C · Lettre fictive d’exposition','« L’origine des inclusions démontre un aller-retour direct A–B. La monnaie de type P démontre le contrôle de D par son émetteur. Les tessons et monnaies représentent le même pourcentage d’importations. »']
  ],
  task:'15 min : identifiez contexte, support et indices. 20 min : calculez le taux observable pour A et expliquez ce qu’on peut calculer pour B. 25 min : critiquez C et proposez deux modèles de circulation compatibles. 20 min : proposez deux contrôles indépendants. 10 min : rédigez une limite et relisez. Environ 400 mots.',
  rubric:[['Contextes, provenance et calcul',8],['Analyse des mécanismes et critique du cartel',6],['Contrôles et limite raisonnés',4],['Références et clarté',2]],
  correction:[
    'A est un dépôt intact. 3/12 = 25 % des tessons échantillonnés ont la caractéristique décrite. On ne compte pas les contenants ni les voyages. B est un remblai avec un dénominateur inconnu, ce qui empêche le taux équivalent.',
    'Un objet ou une matière peut circuler directement ou avec des intermédiaires. Le décor local compatible avec A est un résultat indépendant. Le type P donne une attribution, pas les compétences politiques exercées sur D.',
    'Pour A, comparer d’autres affleurements, contextes datés et sites intermédiaires. Pour B, chercher des pièces de même série dans des couches intactes, puis un document politique indépendant. La date de l’outil ou de la monnaie ne date pas automatiquement toutes les pièces.',
    'Citer clairement support, nombre, unité de comparaison et dossier.'
  ],
  errors:'Calculer un pourcentage sur un lot incomplet, assimiler la provenance à une route directe, ou la monnaie à la souveraineté.',
  revised:'Une analyse montre des roches compatibles dans deux îles. La date de l’outil organique est confirmée. Révisez la séparation entre le contrôle chronologique et le contrôle de provenance.'
};

function openHistoryCycleFiveExam() {
  showWrittenProjects();
  jumpToStudySection('history-cycle-five-assessment');
}
