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

const historyCycleSixExam = {
  title:'Évaluation du cycle VI · Prouver une connexion',minutes:90,
  corpusLabel:'Dossier fictif. Toutes les pièces utiles sont reproduites ici sous forme de résumés.',
  documents:[
    ['A · Lettre commerciale','Une lettre mentionne le port C comme destination de quatre colis et une remise à un intermédiaire dans la ville B. Elle est trouvée dans une archive de B et aucune réponse n’est conservée.'],
    ['B · Verreries du port C','Deux fragments de verre de type comparable à des pièces trouvées à B proviennent d’un dépôt daté. Les analyses de surface indiquent des compositions voisines. Un des fragments est altéré.'],
    ['C · Document portuaire','Une liste de droits en vigueur à C nomme le verre parmi les catégories taxées. Elle n’énumère ni expéditeur, ni provenance, ni volumes réels.']
  ],
  task:'10 min : distinguez trois genres de documents. 25 min : tracez les liens attestés et supposés. 25 min : discutez les hypothèses « même atelier » et « transfert par B ». 20 min : proposez des contrôles de provenance, de date et de réception. 10 min : relisez. Environ 400 mots.',
  rubric:[['Identification, contexte et échelles',8],['Analyse comparée, connexions et limites',6],['Contrôles des deux hypothèses',4],['Traçabilité et clarté',2]],
  correction:[
    'A est une lettre conservée à un point intermédiaire et décrit une destination. B est un ensemble matériel identifiable avec une réserve analytique. C est une prescription fiscale.',
    'Le texte ne prouve pas l’arrivée et ne relie pas les fragments aux colis. Les compositions proches sont compatibles avec une recette partagée ou une provenance commune. La taxe annonce une catégorie, sans décrire de transaction.',
    'Contrôler l’altération par des mesures comparables et rechercher des résidus d’atelier, puis des séries de trouvailles datées. Vérifier la réception avec une lettre de réponse, une livraison enregistrée ou une marque d’identification indépendante.',
    'Attribuer chaque indice à sa pièce. Présenter deux hypothèses susceptibles d’être mises en défaut.'
  ],
  errors:'Lire une réglementation comme un comptage effectif ou une convergence de composition comme une unique route.',
  revised:'Une analyse de l’intérieur du verre écarte la proximité de composition avec la série de B. Révisez le lien proposé à partir de B. Indiquez la portée qui subsiste pour A et C.'
};

const historySemesterOneExam = {
  title:'Évaluation du semestre I · Comparer deux transitions néolithiques',minutes:120,
  corpusLabel:'Les terrains R et S et les chiffres sont fictifs. L’exercice mobilise les méthodes des cycles I à III. L’âge fourni pour chaque échantillon est calibré.',
  documents:[
    ['A · R, une habitation et deux niveaux','Dans R1, 12 bases d’épillets sur 60 possèdent le caractère D, associé à un trait de domestication. Dans R2, 24 sur 80 le présentent. Une graine annuelle de R1 est datée de 7900–7600 av. n. è., et une graine de R2 de 7700–7400. R2 recouvre R1. Les prélèvements sont comparables.'],
    ['B · S, deux structures en bordure de marais','La structure S1 présente des traces d’aménagement et des restes de plantes cultivables, sans caractère de domestication identifié. Une graine du comblement est datée de 7850–7550 av. n. è. S2 recoupe S1, sa datation est inconnue. La taille des échantillons de S n’est pas donnée.'],
    ['C · Proposition de comparaison','« R et S ont adopté les mêmes plantes et les mêmes institutions au même moment. La date de S1 prouve la date de construction et les pourcentages de R fixent la quantité récoltée. »']
  ],
  task:'20 min : identifiez nature, contexte et événements datables. 20 min : calculez les deux proportions et leur écart. 35 min : discutez C en distinguant culture, domestication et aménagement. 30 min : proposez un contrôle régional avec deux résultats différents. 15 min : relisez. 500 à 700 mots.',
  rubric:[['Critique des traces et chronologie',8],['Calcul et comparaison régionale',6],['Hypothèses et contrôles',4],['Références et clarté',2]],
  correction:[
    'R1 précède R2 selon la superposition malgré le recouvrement des plages. S2 est postérieur au dépôt recoupé, sans date calendaire fournie. La graine du comblement peut dater ce dépôt sous conditions, puis renseigner indirectement une utilisation.',
    '12/60 = 20 %, 24/80 = 30 %, soit +10 points. Ce résultat porte sur un caractère dans les restes prélevés. La récolte totale, les plantes de S et l’évolution des institutions ne s’en déduisent pas.',
    'Comparer des échantillons du même type et des dates bien associées. Un trait comparable apparaissant dans plusieurs phases renforce une hypothèse graduelle ; un décalage entre culture et caractère indique que les seuils analysés diffèrent.',
    'Citer A et B, les dates et les unités. Présenter explicitement les deux limites du rapprochement.'
  ],
  errors:'Transformer une date de comblement en date de construction ou des pourcentages d’épillets en quantités produites.',
  revised:'R2 a été prélevé avec une maille différente, qui retient davantage de petits fragments. Discutez l’effet possible sur la comparaison et proposez une répétition du prélèvement.'
};

const historySemesterTwoExam = {
  title:'Évaluation du semestre II · Comparer des politiques impériales',minutes:120,
  corpusLabel:'Dossier inédit fictif. Les deux ensembles sont indépendants. Les notices indiquent ce qui est matériellement observé.',
  documents:[
    ['A · Royaume Q, deux inscriptions portuaires','L’autorité annonce une même exemption en deux langues. Une version énumère quatre ports et l’autre est lacunaire à cet endroit. Dans un des ports, un reçu daté montre un paiement ; la catégorie du marchand ne figure pas.'],
    ['B · Empire T, décret et deux registres','Le décret exempte les transporteurs munis d’une autorisation. Deux registres de la même année montrent dix cas : cinq autorisations inscrites sans paiement, deux autorisations inscrites avec paiement, et trois paiements sans information sur l’autorisation.'],
    ['C · Contact entre les deux régions','Des objets de types attribués à Q et à T sont réunis dans un remblai sur une côte intermédiaire. Ni l’origine des propriétaires du lot ni une correspondance politique ne sont établies.']
  ],
  task:'20 min : présentez les pièces et leurs échelles. 25 min : calculez la proportion de paiements dans les cas avec autorisation inscrite en B. 35 min : comparez proclamation, application et contrôle. 25 min : discutez au moins deux modèles de contact et définissez un test. 15 min : relisez. 500 à 700 mots.',
  rubric:[['Contextualisation et calcul',8],['Comparaison des politiques et des pratiques',6],['Critique du contact et contrôles',4],['Références et clarté',2]],
  correction:[
    'A associe proclamation et reçu incomplet. B donne un texte normatif et un petit ensemble de pratique. Parmi sept autorisations inscrites, deux paiements donnent 2/7, environ 29 %. Le chiffre ne représente pas tous les échanges ni les autorisations non renseignées.',
    'Le reçu de Q peut être compatible avec une exemption et demander de vérifier catégorie, date et circonstances. Les deux cas surnuméraires de T demandent de chercher une exception, un autre droit, ou une incohérence d’application.',
    'Les objets peuvent être réunis par des échanges indirects, un dépôt secondaire ou des échanges directs. Étudier provenance, contexte et documents croisés pour vérifier une liaison ou une décision commune.',
    'Citer les trois pièces, conserver les unités de comparaison et distinguer l’hypothèse des observations.'
  ],
  errors:'Employer 2/10 à la place du dénominateur demandé ou attribuer les paiements non renseignés à une seule catégorie.',
  revised:'Une des deux autorisations avec paiement a expiré avant le passage. Calculez la proportion parmi les autorisations valides connues et expliquez ce que change la vérification.'
};

const historyAnnualExam = {
  title:'Dossier annuel · Défendre une comparaison historique',minutes:240,
  corpusLabel:'Trois dossiers authentiques résumés à partir des cours. Les résumés et les fiches intégrées suffisent. Les éditions externes sont facultatives.',
  documents:[
    ['A · Uruk, tablette d’argile, Met 1988.433.3','La notice attribue probablement la tablette à Uruk, vers 3100–2900 av. n. è. Elle identifie des denrées céréalières et propose une opération de distribution institutionnelle. Dossier Uruk, cycle II.'],
    ['B · Persépolis, PF 1321 et PF 1322','PF 1321 enregistre 6 QA de farine et indique 1,5 QA pour chacun des quatre messagers, avec une autorisation mentionnée et une destination. PF 1322 enregistre 2 QA par personne pour deux voyageurs. Dossier Perse, cycle III.'],
    ['C · Tonga, niveau ancien de Nukuleka','Dans l’étude de Burley et Dickinson, quelques tessons ont des constituants étrangers à Tonga. L’un est rapproché par pétrographie d’un tesson des Santa Cruz. L’étude U–Th est distincte et date des râpes de corail. Dossier Océanie, cycle V.']
  ],
  task:'20 min : formulez une question et un indicateur partagé. 55 min : annotez les trois pièces (producteur, contexte, date, observation, interprétation, limite). 95 min : rédigez un dossier de 900 à 1 200 mots avec un contre-exemple et un test. 35 min : préparez une défense de 5 à 7 minutes et deux réponses aux objections. 35 min : présentez votre défense à voix haute, puis consignez votre plan, une objection et votre réponse dans la copie.',
  rubric:[['Critique des trois preuves et traçabilité',8],['Comparaison et contre-exemple',6],['Défense orale, objection et révision',4],['Clarté du dossier',2]],
  correction:[
    'A est une trace de compte attribuée avec réserve. B distingue une moyenne (6 ÷ 4 = 1,5 QA) des parts égales effectivement indiquées dans PF 1321. PF 1322 fournit un contre-exemple à une ration universelle de 1,5 QA. C documente une comparaison de matériaux et une provenance possible avec une limite de trajet.',
    'Un indicateur recevable porte sur la traçabilité d’un transfert, en précisant que la provenance de C et le compte de B décrivent des phénomènes différents. Le changement de lieu, la distribution et l’étendue d’une institution ne se déduisent pas d’une seule trace.',
    'À l’oral, citer trois preuves et expliciter une limite propre à chaque preuve. Répondre à une objection sur la portée du rapprochement en indiquant un résultat susceptible de changer la conclusion.',
    'Le dossier donne les références précises, distingue les échelles et identifie le statut de chaque conclusion. Les hypothèses restent falsifiables.'
  ],
  errors:'Imposer un même étalon aux trois dossiers, attribuer une totalité institutionnelle à une opération isolée ou confondre itinéraire et provenance.',
  revised:'Refaites la défense en remplaçant l’une des pièces par un dossier d’un autre cycle. Indiquez comment le remplacement affecte l’indicateur, le contre-exemple et la portée de la thèse. Conservez un plan de la seconde présentation.'
};

/* Le dossier annuel historique d’origine reste disponible sous sa clé antérieure. */
const historyAnnualNewProject = {
  id:'histoire-annee1-archives-v0640',
  course:'histoire',
  a1Graded:true,
  title:'Histoire · Épreuve annuelle de transfert : trois écritures en Bretagne romaine (120 min)',
  question:`<strong>Corpus inédit pour cette épreuve.</strong> Trois pièces authentiques, présentées en français par des paraphrases originales. Les notices complètes sont facultatives : les éléments ci-dessous suffisent hors connexion. « Bretagne romaine » désigne ici des territoires de la Grande-Bretagne actuelle sous domination romaine.
  <br><br><strong>A · Un engagement de payer (Londinium, 8 janvier 57).</strong> La tablette de bois WT44, trouvée lors des fouilles de Walbrook à Londres, conserve une reconnaissance de dette de Tibullus envers Gratus. Le texte les identifie tous deux comme affranchis, c’est-à-dire anciens esclaves libérés. Tibullus déclare devoir 105 deniers, monnaie de compte, pour des marchandises vendues et livrées. Le jour d’écriture est indiqué par la date interne ; la tablette est fragmentaire. <a href="https://romaninscriptionsofbritain.org/inscriptions/TabLondBloomberg44" target="_blank" rel="noopener">Édition WT44 (en ligne)</a>.
  <br><br><strong>B · Une invitation privée (Vindolanda, 97–105).</strong> Cette tablette de bois trouvée au fort de Vindolanda, au nord de l’Angleterre actuelle, porte un message de Claudia Severa à Sulpicia Lepidina. Elle l’invite à son anniversaire le 11 septembre. Les éditeurs distinguent la main principale du texte et une seconde main, qu’ils attribuent à Severa pour les derniers mots. La fourchette 97–105 correspond au contexte de découverte ; le 11 septembre est le jour de la fête mentionné dans la lettre, sans année indiquée ici. <a href="https://romaninscriptionsofbritain.org/inscriptions/TabVindol291" target="_blank" rel="noopener">Édition Tab. Vindol. 291 (en ligne)</a>.
  <br><br><strong>C · Un acte impérial conservé en copie (trouvé à Malpas, 19 janvier 103 pour l’acte).</strong> Ce diplôme, constitué de deux plaques de bronze, nomme Reburrus, fils de Severus, membre d’une unité de cavalerie stationnée en Bretagne romaine. Dans le texte, l’empereur Trajan accorde la citoyenneté aux personnes nommées appartenant aux unités citées qui ont servi vingt-cinq ans ou davantage, ainsi qu’à leurs enfants et descendants. Le diplôme individuel reproduit un acte affiché à Rome. Le lieu moderne de découverte est le secteur de Malpas, dans le Cheshire. <a href="https://romaninscriptionsofbritain.org/inscriptions/2401.1" target="_blank" rel="noopener">Édition RIB 2401.1 (en ligne, notice en cours d’édition)</a>.
  <br><br><strong>Travail.</strong> Un musée soumet ce cartel : « Partout en Bretagne romaine, les mêmes personnes écrivaient elles-mêmes leurs actes et leurs lettres ; les documents prouvent que paiements, visites et nouveaux droits étaient effectivement réalisés. » En 500 à 700 mots, adressez au musée une note de vérification, puis un cartel de remplacement de 45 à 70 mots. Ancrez votre argument dans au moins un détail vérifiable de chacun des trois documents. Pour deux des actions invoquées par le cartel, dites quelle trace indépendante vous chercheriez et quel résultat vous ferait changer d’avis. Traitez l’objection suivante : puisque l’acte C date de 103, et que la fourchette de B inclut 103, peut-on faire des auteurs de B et C les membres d’un même réseau ? Présentez la chronologie nécessaire et signalez au moins une chose que vous ne pouvez pas trancher. Répartissez les 120 minutes entre lecture (20), plan (25), rédaction (60) et relecture (15). Après avoir consulté le corrigé, révisez une phrase du cartel et justifiez ce changement.`,
  rubric:[
    'Attribuer les trois pièces, leurs situations et leurs dates, avec un détail exact par pièce · 6 points',
    'Distinguer ce que font les écrits et ce qu’ils ne permettent pas d’établir · 6 points',
    'Répondre à l’objection chronologique et proposer deux contrôles indépendants et discriminants · 6 points',
    'Présenter un cartel lisible dont la portée reste proportionnée aux preuves · 2 points'
  ],
  correction:'A atteste une dette déclarée pour des marchandises dites livrées ; 105 deniers est le montant dû, non la preuve qu’il a été réglé ni l’échelle de tous les paiements londoniens. Un reçu attribuable aux mêmes personnes et à la même opération soutiendrait le règlement ; une mention du reliquat le nuancerait. B atteste la formulation d’une invitation et distingue deux écritures, dont une attribuée à Severa pour la fin de la lettre. Ni le projet d’une visite ni des mots d’adresse affectueux n’établissent sa réalisation ni un lien de parenté ; une réponse identifiée ou un récit indépendant de la fête pourrait renforcer l’hypothèse de la visite. C atteste une décision juridique et sa copie adressée à un bénéficiaire nommé : ne pas minimiser la preuve de l’octroi, mais ne pas lui faire prouver l’exercice concret de chaque droit. Un acte ultérieur attribuable au même Reburrus pourrait documenter un usage de son nouveau statut. Le 8 janvier 57 (A) et le 19 janvier 103 (C) datent des écrits ou actes ; 97–105 (B) est une fourchette contextuelle et le 11 septembre la date de fête, pas une année de rédaction. Chevauchement possible ne veut dire ni contemporanéité certaine ni réseau commun. Il faudrait une correspondance, des personnes clairement identifiées en commun ou une trace similaire indépendante. Exemple de cartel : « Trois écrits de Bretagne romaine conservent une dette déclarée à Londres, une invitation dans le milieu de Vindolanda et la copie d’un octroi impérial de citoyenneté. Ils montrent des usages différents de l’écriture. Les pièces ne permettent pas à elles seules de vérifier si le paiement ou la visite ont eu lieu, ni de mesurer ces pratiques dans toute la province. » Plusieurs formulations et contrôles sont recevables s’ils correspondent aux personnes, aux dates et aux opérations en cause.'
};

// Dans l’application, syntheses.js est chargé auparavant ; conserver les tests historiques isolés.
if (typeof writtenProjects !== 'undefined') writtenProjects.push(historyAnnualNewProject);

function openHistoryAssessment(anchor) {
  showWrittenProjects();
  jumpToStudySection(anchor);
}
