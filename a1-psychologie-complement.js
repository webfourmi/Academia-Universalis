/* Psychologie A1. Les chiffres des exercices sont des données de démonstration. */
const a1PsychSource=(author,title,year,url,note)=>[author,title,year,url,note,'anglais','04/12/2026'];
const a1PsychSources={
 signal:a1PsychSource('J. E. Kihlstrom · UC Berkeley','Sensation · Signal Detection','s. d.','https://www.ocf.berkeley.edu/~jfkihlstrom/IntroductionWeb/sensation_supplement.htm','Catégories de réponses et distinction entre sensibilité et critère.'),
 methods:a1PsychSource('R. Spielman et al. · OpenStax','Psychology 2e · Approaches to Research','2020','https://openstax.org/books/psychology-2e/pages/2-2-approaches-to-research','Sections observation, corrélation et expériences aléatoires.'),
 measure:a1PsychSource('AERA, APA, NCME','Standards for Educational and Psychological Testing','2014','https://www.testingstandards.net/open-access-files.html','Chapitres sur preuves de validité, fidélité/précision et équité.'),
 ci:a1PsychSource('Geoff Cumming','The New Statistics: Why and How','2014','https://pubmed.ncbi.nlm.nih.gov/24220629/','Estimation, tailles d’effet et intervalles ; le cours n’exige pas l’accès au texte externe.'),
 neuro:a1PsychSource('R. Spielman et al. · OpenStax','Psychology 2e · Cells of the Nervous System','2020','https://openstax.org/books/psychology-2e/pages/3-2-cells-of-the-nervous-system','Structure du neurone, potentiels et transmission synaptique.'),
 bold:a1PsychSource('Nikolaus K. Logothetis et al.','Neurophysiological investigation of the basis of the fMRI signal','2001','https://www.nature.com/articles/35084005','Étude primaire sur le lien entre réponse BOLD et mesures de l’activité neurale dans le cortex visuel de macaques. Le résumé situe les variables mesurées.'),
 dev:a1PsychSource('R. Spielman et al. · OpenStax','Psychology 2e · Stages of Development','2020','https://openstax.org/books/psychology-2e/pages/9-3-stages-of-development','Développement à travers la vie et variabilité des trajectoires.'),
 infants:a1PsychSource('The ManyBabies Consortium','Quantifying Sources of Variability in Infancy Research Using the Infant-Directed-Speech Preference','2020','https://manybabies.org/MB1/','Étude primaire multicentrique : préférence moyenne, variabilité de la procédure et des populations.'),
 conditioning:a1PsychSource('R. Spielman et al. · OpenStax','Psychology 2e · Classical Conditioning','2020','https://openstax.org/books/psychology-2e/pages/6-2-classical-conditioning','Relations entre signaux, réponses et extinction.'),
 culture:a1PsychSource('J. Henrich, S. J. Heine et A. Norenzayan','The Weirdest People in the World?','2010','https://doi.org/10.1017/S0140525X0999152X','Synthèse comparative sur les limites d’échantillons et de contextes.'),
 belmont:a1PsychSource('National Commission · HHS','The Belmont Report','1979','https://www.hhs.gov/ohrp/regulations-and-policy/belmont-report/read-the-belmont-report/index.html','Rapport fondateur américain : respect des personnes, bienfaisance, justice ; pas une règle universelle de droit.'),
 prereg:a1PsychSource('B. A. Nosek et al.','The Preregistration Revolution','2018','https://pubmed.ncbi.nlm.nih.gov/29531091/','Distinguer formulation préalable d’une hypothèse et analyse exploratoire.'),
 replication:a1PsychSource('Open Science Collaboration','Estimating the Reproducibility of Psychological Science','2015','https://pubmed.ncbi.nlm.nih.gov/26315443/','Étude primaire : réplications de travaux sélectionnés ; lecture limitée à ce corpus.')
};

const a1PsychologieBlocks=[
 ['enquete','Semestre I · Cycle 1 · Observer, mesurer, tester',['intro-psychologie','methodes','mesures-psy','ethique-psy','prereg-psy']],
 ['cognition','Semestre I · Cycle 2 · Cognition et apprentissage',['perception','attention','mecanismes-memoire','memoire','apprentissage','conditionnement-psy']],
 ['developpement','Semestre II · Cycle 3 · Développement, émotions et différences',['developpement-psy','cerveau-comportement','emotions','distributions-psy']],
 ['social','Semestre II · Cycle 4 · Jugement, société et réplication',['sociale','detection-signal-psy','incertitude-psy','replication-psy','culture-psy']]
];

const a1PsychDefinitions=[
{
 id:'mesures-psy',title:'Mesurer un construit : fidélité, validité et équité',goal:'Distinguer stabilité d’un score, validité de l’interprétation et comparabilité entre groupes.',prereq:'Distinguer hypothèse, observation et théorie.',
 question:'Un questionnaire qui donne deux fois le même score mesure-t-il forcément ce qu’il annonce ?',
 sections:[
 ['Construire un indicateur','L’attention soutenue n’est pas observée directement. Des omissions dans une tâche de dix minutes en sont un indicateur possible, mais les omissions dépendent aussi de la fatigue, de la perception et de la consigne. Préciser le construit, la population et l’usage avant d’interpréter un score. [1]'],
 ['Précision et stabilité','Une forte stabilité entre deux administrations ne garantit pas la validité : un chronomètre systématiquement lent est reproductible et biaisé. En psychologie, une faible stabilité peut aussi être normale pour un état fluctuant. Documenter les conditions et le délai entre mesures. [1]'],
 ['Faisceau d’indices','Examiner le contenu des items, les réponses, et les associations attendues ou inattendues avec d’autres mesures. L’instrument n’est pas « valide en soi » pour tous les usages. Vérifier également si langue, format ou équipement changent le sens des scores selon le groupe. [1]']
 ],
 dossier:'Deux formes d’un test synthétique : forme A chronométrée sur clavier connu, forme B sur une interface jamais utilisée. Même construit annoncé, conditions différentes.',
 activity:'A donne des scores très stables mais dépend de la vitesse de frappe. Faut-il conclure que la mesure d’attention est valide ?',
 answer:'Non. La stabilité soutient la fidélité pour les conditions testées, mais la frappe peut expliquer une part du score sans relever de l’attention. Mesurer séparément la frappe ou comparer à une tâche sans clavier, puis vérifier si le score prédit ce que la théorie attend.',
 quiz:['Un score très stable suffit-il à valider son usage ?', ['Oui, toujours.','Non, l’usage et les preuves de validité restent à examiner.','Oui dès que les groupes sont grands.'],1,'La stabilité ne dit pas si le score reflète le bon construit ou s’il est comparable entre groupes.'],
 seminar:['Propose une adaptation pour comparer deux publics parlant des langues différentes.','Construire une version accessible et vérifier compréhension et fonctionnement des items avant de comparer des moyennes ; une traduction littérale seule n’établit pas l’équivalence.'],
 term:'Fidélité',meaning:'Précision ou cohérence des scores dans des conditions précisées.',sources:['measure']
},{
 id:'incertitude-psy',title:'Taille d’effet, incertitude et puissance',goal:'Calculer une différence et interpréter la précision sans transformer un intervalle en certitude.',prereq:'Moyenne, différence et échantillon.',
 question:'Deux essais trouvent le même écart moyen : apportent-ils la même information ?',
 sections:[
 ['Décrire l’effet','Pour un score de 0 à 20, les moyennes 12 et 10 donnent un écart brut de 2 points. Ce n’est ni +2 % ni une garantie individuelle. Avant de normaliser, préciser l’unité et la différence minimale que l’étude juge pertinente. [1]'],
 ['Lire un intervalle','Un intervalle de confiance fréquentiste à 95 % vient d’une procédure qui couvre le paramètre dans environ 95 % des répétitions, sous le modèle. Pour une estimation +2, comparer [−1 ; 5] et [1 ; 3] : le second intervalle est plus étroit. Dans le premier, un effet nul ou négatif reste compatible avec ces données et hypothèses. [1]'],
 ['Planifier et interpréter','La puissance est la probabilité d’obtenir un rejet selon un test donné si un effet spécifié existe, avec les hypothèses du plan. Augmenter l’effectif améliore souvent la précision mais ne corrige ni biais d’échantillon ni mauvais indicateur. Un résultat non concluant ne prouve pas l’équivalence. [1, 2]']
 ],
 dossier:'Deux études fictives utilisent le même score : écart +2, intervalle [−1 ; 5] pour l’une, [1 ; 3] pour l’autre. Ce sont des intervalles fournis, pas des résultats à recalculer.',
 activity:'On juge pertinent un bénéfice d’au moins +3 points. L’intervalle [1 ; 3] permet-il de soutenir que tout effet compatible atteint ce seuil ?',
 answer:'Non. L’intervalle comprend 1 et 2, sous le seuil. Même si zéro n’est pas dans l’intervalle, cela ne démontre pas un effet minimal de 3. Comparer les bornes au seuil annoncé et documenter le modèle, plutôt que traduire en certitude à 95 %.',
 quiz:['Quelle étude donne l’estimation la plus précise, à méthode comparable ?', ['Celle dont l’intervalle est le plus étroit.','Celle dont l’intervalle contient zéro.','Les deux, si l’estimation vaut +2.'],0,'La largeur, pas la seule valeur centrale, représente la précision estimée.'],
 seminar:['Que doit-on annoncer avant de choisir la taille d’un échantillon ?','Spécifier l’effet jugé important, la règle de décision, la variabilité anticipée et la précision recherchée. Une estimation de puissance dépend de ce scénario, pas d’une qualité permanente du test.'],
 term:'Puissance',meaning:'Probabilité de rejeter l’hypothèse nulle sous une alternative spécifiée.',sources:['ci','methods']
},{
 id:'cerveau-comportement',title:'Bases biologiques : du signal au comportement',goal:'Expliquer la transmission neuronale et distinguer activité associée et mécanisme causal.',prereq:'Distinguer observation et mécanisme.',
 question:'Une zone plus active pendant une tâche est-elle nécessaire à cette tâche ?',
 sections:[
 ['Propager et transmettre','Le potentiel d’action est un événement électrique propagé le long de l’axone. Dans une synapse chimique, il peut entraîner la libération de neurotransmetteurs ; le récepteur et le contexte influent sur l’effet. Un neurone ne représente pas seul un comportement complexe. [1]'],
 ['Du réseau à la mesure','Les réseaux coordonnent des signaux à plusieurs échelles. Beaucoup de mesures reflètent un proxy et non un processus mental directement. Un signal associé à l’effort peut refléter la difficulté, une stratégie ou une autre cause. Le contraste entre tâches n’isole un processus que sous hypothèses. [1, 2]'],
 ['Construire une comparaison','Comparer deux tâches avec le même matériel et des exigences perceptives proches, mais une seule règle mentale différente. Cette comparaison améliore l’interprétation ; elle ne permet toujours pas de déduire une causalité à partir d’une corrélation seule. [2]']
 ],
 dossier:'Une étude fictive observe un signal plus élevé lors d’un calcul difficile que lors d’un calcul facile ; difficulté et stress peuvent varier ensemble.',
 activity:'Propose deux explications concurrentes et une mesure qui aide à les examiner.',
 answer:'Le contraste peut dépendre de l’effort de calcul ou du stress. Mesurer séparément le temps, l’exactitude et une appréciation du stress ; faire varier la difficulté avec des consignes identiques. La comparaison améliore le contrôle sans prouver que le signal est nécessaire.',
 quiz:['Que peut prouver une mesure associative seule ?', ['Une nécessité causale.','Une association dans les conditions étudiées.','Que la tâche est localisée à un seul neurone.'],1,'Une mesure associée ne départage pas à elle seule cause, conséquence ou facteur tiers.'],
 seminar:['Distingue réponse neuronale et récit d’expérience pour une même tâche.','Ce sont des niveaux d’observation différents. On peut les comparer avec une procédure commune, sans remplacer le récit par le signal ni inférer une intention individuelle.'],
 term:'Synapse',meaning:'Jonction où une cellule transmet un signal à une autre.',sources:['neuro','methods','bold']
},{
 id:'conditionnement-psy',title:'Apprentissages associatifs et extinction',goal:'Identifier le signal, le résultat et la réponse dans une chronologie d’apprentissage.',prereq:'Mémoire et stratégies d’apprentissage.',
 question:'Quand une réponse apprise s’atténue, l’apprentissage initial est-il forcément effacé ?',
 sections:[
 ['Prédire un événement','Dans un modèle de conditionnement classique, un signal d’abord peu informatif précède un événement significatif. Si le signal prédit mieux l’événement que le contexte seul, la réponse anticipée peut évoluer. Coïncidence et délai ne sont pas des explications suffisantes. [1]'],
 ['Séparer deux mécanismes','Associer le signal et l’événement n’est pas renforcer une action volontaire : dans un modèle opérant, ce sont les conséquences contingentes à un comportement qui modifient sa probabilité. Nommer la relation avant d’interpréter le changement. [1]'],
 ['Extinction et contexte','Si le signal se répète sans l’événement, la réponse peut diminuer. Cela ne démontre pas que toute trace initiale a disparu : une récupération peut se produire après un délai ou un changement de contexte. Les exemples sont des modèles d’apprentissage, pas des prescriptions. [1]']
 ],
 dossier:'Jeu fictif : un son annonce un changement d’écran pendant huit essais. Lors de six essais suivants, le son n’annonce plus rien.',
 activity:'Identifie le signal, l’événement et ce qui changerait dans un contrôle non apparié.',
 answer:'Le son est le signal, le changement d’écran l’événement. Dans un contrôle, présenter autant de sons et de changements sans lien prédictif ; comparer ensuite une réponse définie à l’avance, par exemple l’orientation du regard. L’écart n’établit que la portée de cette tâche.',
 quiz:['Que décrit l’extinction ici ?', ['Une diminution de la réponse quand le signal ne prédit plus l’événement.','Un effacement démontré de toute mémoire.','Un renforcement de l’action.'],0,'Une baisse de réponse ne permet pas de trancher entre oubli et apprentissage concurrent.'],
 seminar:['Pourquoi faire un essai après un délai plutôt qu’immédiatement ?','Comparer le test immédiat à un test différé peut révéler une récupération de la réponse. Contrôler que contexte et exposition ne varient pas en même temps.'],
 term:'Extinction',meaning:'Réduction de la réponse lorsque la relation apprise cesse d’être renforcée.',sources:['conditioning']
},{
 id:'developpement-psy',title:'Développement : trajectoires, cohortes et contextes',goal:'Distinguer changement avec l’âge, différence de cohorte et biais de recrutement.',prereq:'Méthodes, précision et comparabilité.',
 question:'Si des groupes d’âges différents obtiennent des scores différents, est-ce un effet de l’âge ?',
 sections:[
 ['Observation transversale','Comparer à une date deux groupes d’âges différents donne une différence entre personnes. Âge, histoire scolaire et familiarité numérique peuvent y varier ensemble. Cette méthode donne un instantané, pas la variation de chaque personne. [1]'],
 ['Suivi et attrition','Suivre les mêmes individus aide à décrire leur trajectoire, mais des abandons non aléatoires ou un effet de répétition peuvent déformer les résultats. Un plan séquentiel avec plusieurs cohortes ajoute des comparaisons sans éliminer automatiquement les confusions. [1]'],
 ['Portée des mesures','Dans l’étude ManyBabies sur la préférence pour une parole adressée aux bébés, plusieurs laboratoires ont examiné les variations liées aux procédures et aux langues. Une préférence moyenne n’établit ni jalon universel ni diagnostic individuel. Décrire âge, groupe, langue et procédure. [2]']
 ],
 dossier:'Scénario fictif : en 2030, des adultes de 30 et de 65 ans exécutent une tâche sur tablette ; les habitudes numériques ne sont pas mesurées.',
 activity:'Propose une comparaison plus informative, puis précise un biais qui demeure.',
 answer:'Mesurer l’expérience de la tablette et suivre des groupes à plusieurs dates avec un équipement comparable. Le suivi ajoute une preuve de changement intra-individuel, mais les abandons et l’habituation peuvent encore modifier les différences.',
 quiz:['Quel plan suit directement le changement des mêmes individus ?', ['Transversal.','Longitudinal.','Un seul sondage de volontaires.'],1,'Le suivi longitudinal compare des observations répétées chez les mêmes participants.'],
 seminar:['Comment rapporter des résultats hétérogènes entre laboratoires ?', 'Donner l’estimation moyenne et la dispersion, expliquer les différences de procédures, et préciser les populations non étudiées. Éviter de qualifier l’un des résultats de « normal » sans critères.'],
 term:'Cohorte',meaning:'Groupe partageant une période ou une expérience de référence.',sources:['dev','infants']
},{
 id:'culture-psy',title:'Culture, contexte et portée d’une étude',goal:'Délimiter une généralisation et proposer une mesure comparable entre contextes.',prereq:'Psychologie sociale et validité des mesures.',
 question:'Un effet observé dans un seul groupe peut-il être formulé comme une caractéristique humaine générale ?',
 sections:[
 ['Définir la population','Une étude chez des étudiants volontaires documente d’abord une population recrutée par une procédure donnée. Généraliser demande des preuves de transportabilité, et pas seulement un grand nombre de volontaires du même campus. [1]'],
 ['Comparer le sens','Deux questionnaires traduits peuvent conserver les mots mais pas la signification sociale des réponses. Tester le sens auprès des publics concernés, décrire les conditions et mesurer facteurs alternatifs avant d’opposer deux « cultures » comme si chacune était homogène. [1, 2]'],
 ['Décrire les écarts','L’absence de répétition d’un effet peut refléter population, pratique, langue ou bruit. Privilégier des hypothèses alternatives et des collaborations locales ; ne pas inférer un trait à partir de la seule appartenance à un groupe. [1, 2]']
 ],
 dossier:'Des classes de deux lieux répondent à un item sur « prendre la parole ». Dans un lieu, lever la main relève de l’élève ; dans l’autre l’enseignant appelle les élèves.',
 activity:'Réécris une conclusion qui attribuait directement l’écart à la personnalité des élèves.',
 answer:'Dans les deux classes comparées, le nombre de prises de parole diffère dans leurs règles actuelles. La consigne et les invitations de l’enseignant offrent une explication concurrente ; ni personnalité ni population entière ne sont établies.',
 quiz:['Quelle première vérification précède une comparaison de moyennes ?', ['Que le score mesure un construit comparable dans les deux contextes.','Que les deux fichiers portent le même nom.','Que les groupes représentent des nations.'],0,'Une moyenne n’est informative entre groupes que si l’indicateur garde un sens compatible.'],
 seminar:['Propose un meilleur recueil de données sans gommer le contexte.','Comparer plusieurs classes par lieu, relever les règles et l’ordre des invitations, puis rapporter résultats par contexte. Clarifier ce qui reste non mesuré et ne pas traiter le lieu comme un mécanisme unique.'],
 term:'Transportabilité',meaning:'Possibilité d’appliquer un résultat à un autre contexte sous des hypothèses explicites.',sources:['culture','measure']
},{
 id:'ethique-psy',title:'Éthique : consentement, confidentialité et justice',goal:'Identifier risques et contraintes éthiques avant la collecte, sans confondre exercice et recherche réelle.',prereq:'Méthodes et recrutement.',
 question:'Pourquoi l’accord à répondre ne suffit-il pas toujours à rendre une collecte acceptable ?',
 sections:[
 ['Respect des personnes','Un consentement valable implique une information compréhensible, un choix sans pression et des règles claires sur le retrait. Une activité facultative notée par l’enseignant peut créer une dépendance ; proposer une alternative équivalente. [1]'],
 ['Risques et données','Ne collecter que ce dont la question a besoin. Retirer un nom ne rend pas à lui seul un dossier anonyme : des combinaisons de variables peuvent réidentifier quelqu’un. Expliquer accès, conservation et limites de retrait avant la collecte. [1]'],
 ['Justice et supervision','Demander qui supporte les risques et qui bénéficie des travaux. Une démonstration de cours n’autorise pas un recrutement réel. Pour une étude institutionnelle, se référer au comité et aux règles du contexte ; le rapport Belmont est un repère historique américain. [1]']
 ],
 dossier:'Un enseignant souhaite demander aux étudiants une information intime non indispensable pour analyser leurs scores.',
 activity:'Énumère trois modifications utiles à la proposition.',
 answer:'Supprimer la variable non nécessaire, séparer décision de participer et notation avec une activité de remplacement, et définir précisément information, accès et retrait. Soumettre toute étude réelle à la procédure institutionnelle applicable ; les TP Academia utilisent des valeurs fictives.',
 quiz:['Quel changement réduit directement le risque lié aux données ?', ['Exiger les noms.','Ne pas collecter l’information non nécessaire.','Publier les réponses individuelles.'],1,'La minimisation réduit ce qui pourrait être exposé ou utilisé hors contexte.'],
 seminar:['Rendre des données ouvertes est-il toujours compatible avec la confidentialité ?', 'Non. Partager code, protocole et résultats agrégés peut être préférable. Il faut apprécier réidentification, consentement et règles locales avant tout partage.'],
 term:'Minimisation',meaning:'Limitation de la collecte aux données nécessaires à son but.',sources:['belmont']
},{
 id:'prereg-psy',title:'Préenregistrer une expérience et analyser les absences',goal:'Définir à l’avance résultat principal, exclusions, ordre et traitement des manquants.',prereq:'Causalité, mesure et éthique.',
 question:'Comment distinguer une prédiction d’une explication formulée après avoir vu les scores ?',
 sections:[
 ['Écrire avant d’observer','Préciser hypothèses, mesure principale, recrutement, exclusions et modèle d’analyse. Horodater le protocole avant d’examiner les résultats. Des analyses nouvelles restent utiles si elles sont clairement qualifiées d’exploratoires. [1]'],
 ['Équilibrer et décrire','Dans une tâche répétée, répartir les séquences AB et BA réduit une confusion systématique entre condition et ordre. Reporter nombre prévu, analysé et absent dans chaque ordre. L’affectation aux séquences n’efface ni effets de report ni perte sélective. [2]'],
 ['Lire une anomalie','Dans une simulation de 40 adultes volontaires, 20 par ordre, il manque une réponse B dans AB et quatre réponses B dans BA. Exclure les cinq paires sans commentaire change la population effectivement observée ; comparer les motifs et faire une analyse de sensibilité. [1, 2]']
 ],
 dossier:'Mini-protocole fictif : résultat principal = score B−A, deux ordres, analyse annoncée sur paires complètes avec collecte des motifs de valeurs manquantes.',
 activity:'Combien de paires sont analysables ? Pourquoi le résultat sur ces paires peut-il être biaisé ?',
 answer:'35 paires au total : 19 en AB et 16 en BA. Si les abandons sont liés à la difficulté ou à l’ordre, les répondants restants ne représentent pas pareillement les 40 affectés. Rapporter l’écart par ordre et vérifier si des scénarios plausibles d’absences changent le résultat.',
 quiz:['Quel changement conserve la distinction confirmation/exploration ?', ['Remplacer le résultat principal après lecture, sans le signaler.','Horodater le plan, expliquer les écarts et signaler les analyses nouvelles.','Ne publier que la comparaison favorable.'],1,'Le suivi des écarts rend lisibles les décisions prises avant et après observation.'],
 seminar:['L’analyse des participants restants suffit-elle si les absences diffèrent par ordre ?', 'Non automatiquement ; comparer les motifs, rapporter les dénominateurs et discuter des scénarios de sensibilité. Des données absentes ne deviennent pas des zéros.'],
 term:'Préenregistrement',meaning:'Plan de recherche consigné avant de connaître les résultats analysés.',sources:['prereg','methods']
},{
 id:'replication-psy',title:'Réplication et rapport de résultats',goal:'Comparer des études sans conclure à partir de deux seuils de significativité.',prereq:'Intervalles, préenregistrement et portée culturelle.',
 question:'Une étude conclut et une autre non : cela prouve-t-il que les résultats se contredisent ?',
 sections:[
 ['Quel résultat est reproduit ?','Réanalyser les mêmes données vérifie des calculs ; refaire l’étude sur de nouvelles données teste le phénomène dans une autre réalisation. Documenter ce qui est maintenu ou modifié avant d’interpréter une différence. [1, 2]'],
 ['Comparer les estimations','Un effet fictif +3 [1 ; 5] puis +2 [−1 ; 5] peut être compatible avec un même écart ; comparer unités, précision et protocoles, pas seulement la présence de zéro. Le chevauchement n’est pas à lui seul un test formel d’égalité. [1, 3]'],
 ['Rendre le rapport vérifiable','Déposer les procédures, les définitions et, si permis, les données appropriées. Dans une synthèse, indiquer ce que le recrutement et les mesures autorisent. L’étude collaborative de 2015 porte sur un ensemble d’articles sélectionnés ; son résultat n’est pas un taux universel. [1]']
 ],
 dossier:'Deux campus utilisent la même tâche et des supports différents ; les estimations fictives sont +3 [1 ; 5] et +2 [−1 ; 5].',
 activity:'Écris une conclusion en trois phrases qui sépare comparaison, contexte et information manquante.',
 answer:'Les estimations sont proches mais la seconde moins précise. Les supports et les publics peuvent limiter la comparaison. Il faudrait une procédure harmonisée, un plan de test de l’interaction et des effectifs décrits avant d’attribuer l’écart à un mécanisme.',
 quiz:['Deux conclusions dichotomiques différentes sur la significativité prouvent-elles un effet différent ?', ['Oui sans autre test.','Uniquement si les effectifs sont différents.','Non : comparer les effets et l’incertitude, puis tester la différence si pertinent.'],2,'Confondre significativité et différence empêche d’évaluer la précision et la cohérence des mesures.'],
 seminar:['Quels éléments minimaux partager sans données individuelles ?', 'Un dictionnaire des variables, le code reproductible, le plan, les écarts et des résultats agrégés compatibles avec l’éthique. La transparence ne lève pas les obligations de confidentialité.'],
 term:'Réplication',meaning:'Nouvelle collecte destinée à éprouver une affirmation déjà étudiée.',sources:['replication','prereg','ci']
},
{
 id:'distributions-psy',title:'Différences individuelles : distributions et recouvrement',goal:'Comparer moyenne, étendue et recouvrement sans étiquette individuelle.',prereq:'Mesure, échantillonnage et comparabilité.',
 question:'Deux moyennes différentes permettent-elles de reconnaître le groupe d’une personne ?',
 sections:[
 ['Décrire des observations', 'Pour les temps 7, 8, 8, 9 et 13, la médiane vaut 8 et la moyenne 9. La valeur 13 tire la moyenne vers le haut. L’étendue vaut 6 mais ne dit pas où se trouvent les mesures intermédiaires ; regarder aussi l’effectif et la distribution. [1]'],
 ['Comparer du comparable', 'Supposons des scores fictifs A : 2, 4, 5, 6, 8 ; B : 4, 6, 7, 8, 10. Les moyennes diffèrent de deux points, mais certains scores comme 6 apparaissent dans les deux séries. L’ampleur et le recouvrement dépendent des distributions, pas seulement des moyennes. [1]'],
 ['Limiter les inférences', 'Échantillon, conditions et biais de mesure peuvent produire des écarts. Même dans un modèle bien mesuré, une différence moyenne ne détermine pas une personne. En contexte d’évaluation, des exigences d’équité et de validité précèdent toute décision. [2]']
 ],
 dossier:'Deux groupes de cinq scores de démonstration ; aucun renseignement clinique ou démographique.',
 activity:'Calcule les deux moyennes et indique si 8 permet de distinguer les groupes.',
 answer:'A : 25/5=5 ; B : 35/5=7. Un score 8 est présent dans chacun, donc ne suffit pas à identifier son groupe. Ces cinq cas ne permettent ni estimation de population solide, ni règle individuelle.',
 quiz:['Qu’est-ce qu’une distribution ajoute à la moyenne ?', ['La dispersion et le recouvrement des valeurs.','Une preuve de causalité.','Un diagnostic individuel.'],0,'Des observations des deux groupes peuvent occuper les mêmes régions même avec des moyennes différentes.'],
 seminar:['Propose une autre façon honnête de visualiser les deux séries.','Tracer les valeurs sur le même axe et annoter médianes et effectifs. Un diagramme agrégé seul cacherait les valeurs communes ; préciser les conditions de mesure.'],
 term:'Recouvrement',meaning:'Zone où se rencontrent les valeurs de plusieurs groupes.',sources:['methods','measure']
},{
 id:'detection-signal-psy',title:'Détection du signal : sensibilité et tendance à répondre',goal:'Calculer détections et fausses alarmes et distinguer critère de décision et discrimination.',prereq:'Perception, pourcentages et tableaux croisés.',
 question:'Plus de réponses correctes « oui » signifient-elles forcément une meilleure perception ?',
 sections:[
 ['Quatre résultats possibles','Sur des essais avec signal : oui = détection, non = omission. Sur des essais sans signal : oui = fausse alarme, non = rejet correct. Diviser par les essais avec signal pour le taux de détection et par ceux sans signal pour les fausses alarmes. [1]'],
 ['Déplacer le critère','Sur 20 essais de chaque type, répondre plus facilement oui peut faire passer de 12 à 16 détections mais de 2 à 5 fausses alarmes. Les taux passent de 60 % à 80 % et de 10 % à 25 %. Cela ne démontre pas à lui seul un gain de discrimination : le critère a pu devenir moins strict. [1]'],
 ['Comparer la capacité de discrimination','Un protocole avec plusieurs critères fait varier conséquences ou consigne, puis trace détections et fausses alarmes ensemble. Comparer les taux avec la procédure et leur incertitude. On ne calcule pas ici un d-prime : il supposerait un modèle distributionnel distinct. [1]']
 ],
 dossier:'Configuration fictive : 20 sons avec signal et 20 sans. Consigne 1 stricte, consigne 2 tolérante.',
 activity:'Consigne 1 : 12 détections et 2 fausses alarmes. Consigne 2 : 16 et 5. Donne omissions, rejets corrects et une interprétation prudente.',
 answer:'Consigne 1 : 8 omissions, 18 rejets corrects ; consigne 2 : 4 omissions, 15 rejets corrects. Les deux taux de oui augmentent. L’écart est compatible avec un critère moins strict ; il ne suffit pas à établir un changement de discrimination.',
 quiz:['Quel dénominateur utiliser pour les fausses alarmes ?', ['Essais sans signal.','Tous les essais.','Essais avec signal.'],0,'Une fausse alarme ne peut survenir que lorsque le signal est absent.'],
 seminar:['Comment décider si une consigne plus stricte est pertinente ?', 'Comparer les coûts des omissions et des fausses alarmes sous le même objectif, puis vérifier lesquels sont prioritaires. Il n’existe pas un meilleur critère indépendamment de la tâche.'],
 term:'Critère de décision',meaning:'Seuil au-delà duquel l’observateur répond que le signal est présent.',sources:['signal']
}
];

function a1PsychologieLesson(record){
 const {id,title,goal,prereq,question,sections,dossier,activity,answer,quiz,seminar,term,meaning,sources}=record;
 const notions=[[term,meaning]];
 return {id,title,goal,prerequisite:prereq,overview:'<h3>Question de départ</h3><p>'+question+'</p><p>'+goal+'</p>',
  sections,plan:sections.map(([heading],i)=>[i,heading]),dossier,activity,correction:answer,quiz,
  seminar:seminar[0],seminarCorrection:seminar[1],assessmentGuide:{exercise:[0,1,2],quiz:1,seminar:[0,1,2],rubric:['Définir et distinguer les concepts · 6 points','Appliquer la méthode aux données · 8 points','Discuter limites et transfert · 6 points'],answer:seminar[1]},
  glossary:notions,flashcards:notions,learningSummary:answer,campusSpaces:['Amphithéâtre'],
  review:'À J+2, refaites la réponse sans le corrigé. À J+7, changez une hypothèse et expliquez son effet sur la conclusion.',
  revisionQuestions:[{kind:'recall',prompt:activity,answer,notionIds:[term],difficulty:'application',remediation:sections[1][0]}],
  sources:sources.map(key=>a1PsychSources[key])};
}

firstYearCourses[4].lessons.push(...a1PsychDefinitions.map(a1PsychologieLesson));
firstYearCourses[4].title='Psychologie · Mesures, cognition et développement';
firstYearCourses[4].introduction='Deux semestres : comprendre les mécanismes psychologiques, concevoir une étude et interpréter ses limites. Les exercices utilisent des situations synthétiques et ne proposent aucun diagnostic individuel.';

const a1PsychIndex=id=>firstYearCourses[4].lessons.find(l=>l.id===id);
a1PsychIndex('prereg-psy').diagram=['Protocole fictif horodaté avant lecture des résultats',['Ordre','Affectés','Paires complètes','Absence B'],[['AB','20','19','1'],['BA','20','16','4'],['Total','40','35','5']]];
// V0.64.0 : les anciennes sections sont conservées à leurs indices.
function a1PsychAddWorkedExample(id,title,body){
 const l=a1PsychIndex(id), index=l.sections.length;
 l.sections.push([title,body]);
 l.plan.push([index,title]);
}
a1PsychIndex('mesures-psy').diagram=['Même tâche, deux interfaces · données fictives',['Interface','Clics, essais 1 et 2','Omissions, essais 1 et 2'],[['Raccourci','36 puis 35','4/20 puis 4/20'],['Menu','22 puis 21','4/20 puis 4/20']]];
a1PsychAddWorkedExample('mesures-psy','Suivre un indice indépendant',
 'Exemple fictif, deux essais par interface et par personne. Même série équilibrée de signaux, même durée et même consigne ; le menu demande un geste plus long que le raccourci. Avec le raccourci, on compte 36 puis 35 clics ; avec le menu, 22 puis 21. Les nombres sont proches à l’intérieur de chaque interface, signe de répétabilité dans cet exemple. Une mesure séparée comptabilise toutefois 4 omissions sur 20 cibles dans chacun des quatre essais, soit 20 %. L’écart de clics coexiste donc avec la même proportion d’omissions. Il peut dépendre de l’interface et ne suffit pas à conclure à un écart d’attention. Pour tester cette explication, équilibrer l’ordre des interfaces et mesurer le temps du geste sur une tâche simple séparée. Le taux d’omission dépend lui aussi de conditions comme la visibilité : ce n’est pas une preuve parfaite. [1]');
a1PsychIndex('detection-signal-psy').diagram=['Les quatre cases, par consigne · données fictives',['Consigne','Présent / oui','Présent / non','Absent / oui','Absent / non'],[['Stricte','12 détections','8 omissions','2 fausses alarmes','18 rejets corrects'],['Tolérante','16 détections','4 omissions','5 fausses alarmes','15 rejets corrects']]];
a1PsychAddWorkedExample('detection-signal-psy','Retrouver les cases manquantes',
 'Exemple fictif : 20 sons portent un signal et 20 n’en portent pas sous chaque consigne. En consigne stricte, la ligne « signal présent » contient 12 oui et 20 − 12 = 8 non. La ligne « signal absent » contient 2 oui et 20 − 2 = 18 non. En consigne tolérante, les lignes appariées donnent 16 et 4, puis 5 et 15. Il y a quatre possibilités sous chaque consigne ; les erreurs ne constituent pas une seule case. Les taux de détection et fausses alarmes sont 12/20 = 60 % et 2/20 = 10 %, puis 16/20 = 80 % et 5/20 = 25 %. Compter plus de détections sans regarder les fausses alarmes ne mesure pas une meilleure discrimination. Pour les comparer, il faut d’autres essais contrôlés à plusieurs critères et traiter leur incertitude. [1]');
a1PsychSources.contrast=a1PsychSource('Andrew Gelman et Hal Stern','The Difference Between “Significant” and “Not Significant” is not Itself Statistically Significant','2006','https://sites.stat.columbia.edu/gelman/surveys.course/GelmanStern2006.pdf','Introduction et exemple chiffré : la différence des seuils ne teste pas le contraste.');
a1PsychIndex('replication-psy').sources.push(a1PsychSources.contrast);
a1PsychAddWorkedExample('replication-psy','Lire la différence, puis demander sa précision',
 'Sur deux études fictives au même score sur 20 et au même niveau de confiance, les effets sont +3 points, intervalle [1 ; 5], puis +2 points, intervalle [−1 ; 5]. Les largeurs valent 5 − 1 = 4 points et 5 − (−1) = 6 points ; la seconde estimation est moins précise dans ce dossier. La différence descriptive des estimations est 3 − 2 = 1 point. Tester cette différence exige sa propre estimation d’incertitude selon le plan, par exemple en considérant la dépendance si les mêmes personnes sont mesurées deux fois. Soustraire les bornes ou comparer le statut « significatif » de chaque étude n’est pas ce test. [4]');
const a1PsychNewRecall={
 'mesures-psy':['Une lecture de code-barres reste stable mais change lorsqu’on remplace le scanner, alors que le nombre de codes correctement reconnus reste le même. Quel usage du score n’est plus garanti ?','Comparer la performance des lecteurs à partir du compte brut n’est plus garanti : le score dépend peut-être du capteur. Répétabilité du compte et sens du score selon l’usage sont distincts.'],
 'prereg-psy':['Un rapport distingue deux analyses prévues d’avance, puis une troisième publiée pour expliquer une anomalie. La troisième doit-elle disparaître ?','Non : la garder en la qualifiant d’exploratoire. Elle peut guider un test sur de nouvelles données, mais ne reçoit pas le même statut que le test prévu.'],
 'replication-psy':['On retrouve le même résultat en corrigeant le code de l’équipe, sans mesurer de nouvelles personnes. Quel type de vérification vient d’être fait ?','Une réanalyse ou vérification du calcul sur les mêmes données, pas une réplication avec une nouvelle collecte. Si le nouveau code corrige une erreur, documenter sa modification.'],
 'detection-signal-psy':['Sur des lots où la proportion d’essais avec signal change, pourquoi éviter de diviser les fausses alarmes par tous les essais ?','Cela ferait varier la mesure avec la fréquence du signal, même si la tendance à signaler en son absence reste la même. Diviser par les occasions où le signal était absent.']
};
for(const [id,[prompt,answer]] of Object.entries(a1PsychNewRecall)){
 const question=a1PsychIndex(id).revisionQuestions[0];
 Object.assign(question,{prompt,answer});
}
a1PsychIndex('distributions-psy').diagram=['Deux distributions simulées',['Groupe','Scores rangés','Moyenne'],[['A','2 · 4 · 5 · 6 · 8','5'],['B','4 · 6 · 7 · 8 · 10','7']]];
a1PsychIndex('methodes').sections.push(['Contrôler la portée de l’expérience','Exemple fictif, distinct du dossier du cours : deux séquences sont attribuées au hasard à 40 volontaires recrutés dans une seule filière, 20 par ordre. Il manque 1 paire en AB et 4 en BA. L’analyse retient 35 paires et fournit un écart de +2 points sur 20, intervalle illustratif de −1 à +5. L’affectation limite les confusions d’ordre, mais les pertes peuvent biaiser la comparaison ; la généralisation au-delà des volontaires reste à éprouver. Voir « Préenregistrer une expérience ».']);
const a1PsychRecognition=firstYearCourses[4].lessons.find(l=>l.id==='mecanismes-memoire');
if(a1PsychRecognition?.quiz){
 a1PsychRecognition.quiz[3]='La reconnaissance fournit des options ou des indices à identifier ; le rappel libre demande de produire la réponse sans ces options. Les deux tâches n’exigent donc pas exactement les mêmes opérations.';
}

const a1PsychologieExam={
 id:'psychologie-annuel-examen',title:'Psychologie · Rapport annuel de réplication (3 h)',
 question:'Données fictives. Des adultes volontaires font une tâche de mémoire en deux conditions A et B, ordres répartis aléatoirement : 20 AB et 20 BA. Les paires complètes sont 19 AB et 16 BA. L’écart moyen B−A vaut +2 points sur 20, intervalle fourni [−1 ; 5]. L’épreuve B demande de reconnaître les mots parmi des options, A de les rappeler sans options. Les deux scores sont sur 20. Une réplication fictive dans quatre classes donne B−A = +1 point sur 20, intervalle [−1 ; 3]. Les deux intervalles sont fournis au même niveau de confiance et calculés par une méthode tenant compte du plan ; aucun résultat individuel de la réplication n’est fourni. A (40 min) : rédiger la question, les mesures et une explication concurrente. B (45 min) : vérifier les proportions de paires complètes et comparer les deux effets et intervalles sans inférer une équivalence. C (55 min) : décrire un plan préenregistré, les absences, l’éthique, la méthode de comparaison et les hypothèses du contraste. D (40 min) : rédiger un rapport avec limites, données nécessaires pour reproduire les calculs, et proposition de transfert à un autre public.',
 rubric:['Construits et explication concurrente · 5 points','Calculs et interprétation de l’incertitude · 6 points','Protocole, manquants et éthique · 6 points','Portée et transfert · 3 points'],
 correction:'A. Le score n’isole pas la rétention : B fournit des options, A exige une production. Une différence de demande de récupération peut expliquer l’écart, indépendamment de l’apprentissage. B. AB : 19/20 = 95 % ; BA : 16/20 = 80 %. Au total, 35/40 = 87,5 % des paires sont complètes. Les intervalles −1 à +5 et −1 à +3 comprennent zéro et des bénéfices plausibles. Les estimations +2 et +1 ne diffèrent que d’un point. Le second intervalle de même niveau est plus étroit (4 points contre 6), donc indique une meilleure précision dans cette comparaison. Ni l’absence d’effet ni l’équivalence ne sont établies ; la comparaison de la différence elle-même exige les données ou son erreur-type, et le regroupement par classes doit être considéré. C. Annoncer la mesure principale, le plan d’ordre, les règles d’exclusion, les motifs des pertes et une analyse de sensibilité ; conserver le choix de participation, la confidentialité et les règles locales. D. Une tâche et des volontaires ne suffisent pas pour généraliser. Joindre dictionnaire des variables, dénominateurs, procédure de calcul et matériaux compatibles avec l’éthique ; documenter les données manquantes de la réplication plutôt que supposer des effectifs. Répéter chez d’autres publics.'
};

const a1PsychologieExams=[
 {id:'psychologie-s1-examen',title:'Psychologie · Épreuve du semestre I (90 min)',
 question:'Données fictives : une classe apprend une liste en se testant (n=12, score moyen de 72 % de mots rappelés) ; une autre relit (n=10, score moyen de 58 % de mots rappelés au même délai). La première a disposé de 25 min, la seconde de 15. A (20 min) : décris le plan et exprime l’écart. B (35 min) : explique les facteurs confondants et construis un contrôle. C (35 min) : écris une mesure, un plan d’exclusion et une garantie éthique.',
 rubric:['Plan et différence avec unité · 4 points','Confusions et protocole contrôlé · 8 points','Mesure et plan explicite · 5 points','Éthique · 3 points'],
 correction:'L’écart descriptif vaut 14 points de pourcentage. Stratégie, temps et différence entre classes varient ensemble. Répartir au hasard dans des conditions de même temps, équilibrer les listes, garder le délai et la consigne de mesure identiques. Annoncer score principal, règles de retards et d’absences, et recueillir l’échantillon sans pression ni données superflues. Les chiffres ne servent pas à conclure sur un élève.'},
 {id:'psychologie-s2-examen',title:'Psychologie · Épreuve du semestre II (90 min)',
 question:'Données fictives : deux groupes d’adultes utilisent une plateforme. Le groupe plus jeune reçoit une consigne stricte et détecte 12 anomalies sur 20, avec 2 fausses alarmes sur les 20 cas sans anomalie. Le groupe plus âgé reçoit une consigne tolérante : 16 détections sur 20 et 5 fausses alarmes sur 20. A (25 min) : calcule les quatre taux, puis explique si cela suffit à établir un écart de sensibilité. B (35 min) : proposer des changements qui distinguent âge, cohorte et règles sociales. C (30 min) : justifier un nouveau test et limiter la généralisation.',
 rubric:['Calculs et interprétation · 6 points','Âge, cohorte et contexte · 6 points','Nouveau test comparatif · 5 points','Limites · 3 points'],
 correction:'Détections : 60 et 80 % ; fausses alarmes : 10 et 25 %. Une hausse commune peut provenir d’un critère plus libéral ; rien ne permet d’attribuer cet écart à l’âge ni d’établir un gain de sensibilité. Plusieurs critères ou une méthode explicite seraient nécessaires pour quantifier la discrimination. Comparer les mêmes consignes à chaque âge, relever l’expérience de la plateforme et varier expérimentalement la règle. Un suivi peut décrire des changements intra-individuels mais reste exposé aux abandons. Répéter avec des publics et procédures documentés : aucune inférence clinique.'},
 a1PsychologieExam
];

/* Déclarer le sens du contraste avant de comparer au seuil. Les sections existantes gardent leurs indices. */
a1PsychIndex('incertitude-psy').sections.push(['Décider avec une marge de tolérance','Deux interfaces A et B sont comparées sur le temps moyen de la même tâche. B − A est positif si B ralentit la tâche. L’équipe accepte au maximum +0,5 s de ralentissement. Données fictives : une première étude estime l’écart à +1,0 s et fournit un intervalle [0,2 ; 1,8] s, au niveau indiqué de 95 %. L’intervalle franchit la marge de +0,5 s : l’étude ne permet ni d’établir que la marge est respectée ni d’établir qu’elle est dépassée. Dans un autre scénario, un intervalle [0,7 ; 1,3] s est entièrement au-dessus de la marge : il soutient un dépassement, sous les hypothèses du plan et de l’intervalle. Ce n’est pas un seuil clinique, ni le temps de chaque personne.']);
a1PsychIndex('developpement-psy').sources.push(a1PsychSource('The ManyBabies Consortium','Quantifying Sources of Variability in Infancy Research Using the Infant-Directed-Speech Preference','2020','https://doi.org/10.1177/2515245919900809','Article primaire · Méthodes, échantillon final : 2 329 bébés monolingues issus de 67 laboratoires.'));
a1PsychIndex('memoire').sources.push(a1PsychSource('Henry L. Roediger III et Jeffrey D. Karpicke','Test-Enhanced Learning: Taking Memory Tests Improves Long-Term Retention','2006','https://doi.org/10.1111/j.1467-9280.2006.01693.x','Article primaire · Résumé consultable : essais sur textes et tests à 5 minutes, 2 jours ou une semaine. Ne pas attribuer à l’étude les valeurs fictives du cours.'));

/* Réception complémentaire : les sujets V0.64.0 ne réaffectent aucune ancienne copie. */
const psychologyS2Original=a1PsychologieExams.find(exam=>exam.id==='psychologie-s2-examen');
psychologyS2Original.title+=' · Sujet précédent et copies conservées';
a1PsychologieExam.title+=' · Sujet précédent et copies conservées';

a1PsychologieExams.push(
 {id:'psychologie-s2-examen-v0640',title:'Psychologie · Épreuve inédite du semestre II (90 min)',
 question:'Données fictives. On veut comparer deux formulations de consigne face à des images avec ou sans cible. Les mêmes 32 volontaires passent les deux conditions ; la moitié commence par la consigne A, l’autre moitié par B, par tirage au sort. Chaque personne voit, par condition, 15 images avec cible et 25 sans cible ; les résultats ci-dessous sont les décomptes moyens par participant sur les 32, sans données individuelles. Sous A : 9 détections et 5 fausses alarmes. Sous B : 12 détections et 10 fausses alarmes. Les deux séries d’images sont différentes ; leur difficulté n’a pas été comparée. A (25 min) : calcule les quatre taux et interprète le mouvement conjoint. B (35 min) : propose un plan où l’on isole mieux la consigne de la difficulté des images et de la fatigue. C (30 min) : explique ce que les résultats agrégés ne permettent pas d’établir et propose un autre contexte où le prix des fausses alarmes changerait la décision.',
 rubric:['Quatre taux et bons dénominateurs · 6 points','Interprétation et portée · 6 points','Nouveau protocole comparatif · 5 points','Transfert et coût de l’erreur · 3 points'],
 correction:'Sous A : 9/15 = 60 % de détections et 5/25 = 20 % de fausses alarmes. Sous B : 12/15 = 80 % et 10/25 = 40 %. Une plus forte disposition à annoncer une cible est compatible avec cette évolution ; elle ne prouve ni hausse ni baisse de la discrimination. Les ensembles d’images peuvent différer par difficulté et confondre la comparaison avec la consigne. Contrebalancer l’association entre consigne et séries, équilibrer la fréquence des cibles, contrôler durées et pauses, et conserver les résultats par personne et condition pour une analyse appariée. Le contrebalancement de l’ordre ne remplace pas celui des séries. Dans une vérification d’étiquettes, on peut accepter davantage de faux positifs si oublier une anomalie coûte beaucoup plus qu’un second contrôle ; cela ne change pas la preuve sur l’effet de la consigne. Ne pas traiter les essais agrégés comme des personnes indépendantes.'},
 {id:'psychologie-annuel-examen-v0640',title:'Psychologie · Nouveau rapport annuel sur preuves et réplication (3 h)',
 question:'Dossier fictif. Une expérience compare une séance répartie sur deux jours (B) à une séance groupée (A), à durée totale pareille, puis mesure après sept jours le nombre d’items rappelés sur 30. Les classes, et non les élèves, sont tirées au sort, trois classes par condition ; aucun détail par classe n’est fourni. A : 31 élèves observés sur 36 inscrits ; B : 20 observés sur 30 inscrits. Parmi les observés, l’écart B−A vaut +3,0 points sur 30 (intervalle de confiance à 95 % fourni : [−0,5 ; +6,5], calcul ajusté pour les classes). Une réplication indépendante dans huit classes donne +2,0 points (IC à 95 % : [+0,5 ; +3,5], même unité et méthode). L’équipe n’a décidé d’analyser les scores des meilleurs lecteurs qu’après avoir vu le premier résultat. A (40 min) : décrire le construit, la mesure et le plan. B (45 min) : calculer les taux d’observation et comparer estimations, précisions et portée des deux études. C (55 min) : proposer un protocole préenregistré tenant compte des absences et des groupes, sans effacer l’analyse exploratoire. D (40 min) : écrire la conclusion publiable en quatre phrases et préciser deux pièces permettant un contrôle indépendant.',
 rubric:['Mesure et plan par classes · 5 points','Calculs, effets et incertitude · 7 points','Préenregistrement et absences · 5 points','Conclusion et traçabilité · 3 points'],
 correction:'A. Le rappel au bout de sept jours mesure une performance sur ces items, pas une capacité générale de mémoire. L’unité de randomisation est la classe. B. A : 31/36 ≈ 86,1 % ; B : 20/30 ≈ 66,7 % ; ensemble : 51/66 ≈ 77,3 %. Les pertes sont plus fréquentes dans B ; les élèves observés peuvent ne pas représenter tous les élèves inscrits. Les deux estimations sont positives ; la première plage couvre zéro, la seconde l’exclut et est plus étroite (3 au lieu de 7 points). Cela ne suffit pas à démontrer que l’effet diffère entre études. Il faudrait une estimation de la différence et de son incertitude compatible avec les classes et l’indépendance des études. C. Annoncer la mesure, le délai, les critères, la répartition des classes, l’analyse tenant compte des classes et la stratégie pour les absences (motifs par condition et analyses de sensibilité). Garder le sous-groupe des lecteurs comme exploration, à confirmer sur de nouvelles données. D. Rapporter l’effet, les intervalles et les pertes sans conclure que la stratégie fonctionne partout. Pour contrôler le calcul : dictionnaire des variables et données d’étude par classes ou script et protocole complet accessibles sous conditions compatibles avec la confidentialité.'}
);
