const formationSource = ['OpenStax', 'Introduction to Anthropology · Archaeological Research Methods', '2022', 'https://openstax.org/books/introduction-anthropology/pages/2-1-archaeological-research-methods', 'Contexte archéologique, excavation et chronologie relative.'];
const ethnographySource = ['OpenStax','Introduction to Anthropology · Ethnography and Ethnology','2022','https://openstax.org/books/introduction-anthropology/pages/2-3-ethnography-and-ethnology','Méthodes ethnographiques et observation participante.'];
const frameSource = ['Kevin Lynch et Frank Park · Northwestern University','Modern Robotics · Rigid-Body Motions','2017','https://modernrobotics.northwestern.edu/chapters/chapter3/','Repères du corps et de l’espace, rotations et transformations.'];
const splitSource = ['Niels Bohr Institute · University of Copenhagen','Train, Validation, Test and Cross-Validation','2025','https://www.nbi.dk/~petersen/Teaching/ML2025/Week1/ML2025_TrainValidTest_CrossValidation.pdf','Précautions de séparation chronologique des données.'];
const rubricSource = ['Carnegie Mellon University · Eberly Center','Creating and Using Rubrics','s. d.','https://www.cmu.edu/teaching/assessment/assesslearning/rubrics.html','Critères et niveaux explicites dans un barème.'];
const formsSource = ['W3C · Web Accessibility Initiative','Forms Tutorial · Labeling Controls','s. d.','https://www.w3.org/WAI/tutorials/forms/labels/','Libellés visibles et noms accessibles des contrôles.'];
const powerSource = ['OpenStax','University Physics Volume 1 · Power','2016','https://openstax.org/books/university-physics-volume-1/pages/7-4-power','Travail, durée et puissance moyenne.'];

const cycleContinuations = {
  anthropologie: consolidationLesson('enquete','Anthropologie · Construire une enquête de terrain','Choisir un protocole qui distingue conduites observées et explications données par les participants.',[
    ['Choisir une unité d’observation','Pour observer l’usage d’une salle commune, choisissez un ensemble d’épisodes comparables : arrivées, déplacements ou discussions à des moments définis. Consignez les circonstances et ce que la grille laisse de côté. Une comparaison entre deux moments exige des conditions suffisamment proches. [1]'],
    ['Confronter plutôt que confirmer','Si une personne dit que la salle est toujours ouverte à tous, cette formulation peut décrire une règle officielle ou un idéal. Comparez-la à des observations de fréquentation et à des entretiens menés auprès de personnes occupant des positions différentes. Les écarts peuvent signaler des usages variés.'],
    ['Expliciter sa position','L’accès au terrain et la présence de l’observateur modifient ce qu’il peut voir. Indiquez qui vous a présenté le lieu et quels créneaux n’ont pas été couverts. Pour ce travail dirigé, utilisez une situation fictive et évitez de recueillir des données nominatives.']
  ],'Construisez une grille de six observations fictives sur l’accès à une salle. Indiquez deux cas à rechercher pour mettre à l’épreuve votre hypothèse.',
  'Une grille peut consigner l’heure, l’état de la porte, la présence d’un responsable et le type de demande. Cherchez un accès accordé sans réservation et un refus malgré réservation : ces cas forcent à préciser la règle.',
  ['Quel matériau permet de comparer une règle déclarée et sa pratique ?', ['Des observations situées et des entretiens.', 'Le nom de la salle seul.', 'Une photographie sans date ni contexte.'],0,'Le croisement permet d’examiner la relation entre règle et usage.'],ethnographySource),

  archeologie: consolidationLesson('site','Archéologie · Reconstituer la formation d’un site','Expliquer comment creusement, érosion et remblai peuvent produire un assemblage mélangé.',[
    ['Séparer dépôt et perturbation','Un site résulte d’actions anciennes et de transformations ultérieures. Un talus remanié peut mêler des objets issus de lieux ou d’épisodes distincts. Décrivez où ils se trouvent aujourd’hui avant d’inférer où ils se trouvaient lors de leur usage. [1]'],
    ['Construire deux histoires possibles','Un foyer diffus peut correspondre à une zone où l’on a brûlé du combustible ou à des rejets étalés ailleurs après nettoyage. Un sol rubéfié sous une accumulation de cendres et des raccords entre fragments dispersés ne soutiennent pas les mêmes interprétations.'],
    ['Vérifier les contacts','Localisez les limites nettes, les couches coupées et les éléments déplacés. Comparez une coupe avec un plan, car une anomalie vue dans la coupe peut se prolonger latéralement. Faites apparaître les zones non fouillées afin de conserver la distinction entre absence de trace et absence d’information.']
  ],'Une couche récente contient trois tessons anciens concentrés dans le remplissage d’une fosse. Reconstituez les événements et proposez un contrôle.',
  'Le creusement et le comblement sont postérieurs aux couches qu’ils recoupent. Les tessons ont pu être apportés avec un remblai ancien ou remobilisés depuis les bords. Comparer les pâtes et les raccords avec les couches traversées peut étayer une hypothèse.',
  ['Quel constat soutient le mieux un remploi des tessons ?', ['Un raccord avec un fragment de la couche recoupée.', 'L’orientation du nord sur le plan.', 'Le nom donné à la fosse.'],0,'Un raccord établit un lien matériel entre des fragments retrouvés dans des dépôts distincts.'],formationSource),

  ia: consolidationLesson('fuite','IA · Éviter la fuite d’information','Définir quelles données sont disponibles au moment d’une prédiction.',[
    ['Fixer l’instant utile','Pour prédire le nombre de prêts du lendemain, indiquez précisément quand la prévision est émise. Une moyenne hebdomadaire qui inclut le lendemain contient une information indisponible à cet instant. Une bonne performance obtenue avec cette variable peut disparaître en usage réel.'],
    ['Respecter la chronologie','Nous pouvons entraîner un modèle sur janvier à septembre, orienter les réglages sur octobre et le tester sur novembre, si l’usage visé est d’anticiper des dates futures. L’ordre des jeux évite de prédire le passé à l’aide de données venues du futur. [1]'],
    ['Tout préparer à la bonne date','Calculer la moyenne ou normaliser les variables sur l’ensemble de la série avant de la partager peut incorporer des données du test. Ajustez les paramètres de préparation sur l’entraînement et appliquez ensuite cette transformation aux données de validation et de test.']
  ],'Un modèle de fréquentation utilise la météo réellement observée le lendemain, alors qu’il prédit la veille. Proposez une variable utilisable et contrôlez la séparation des données.',
  'Utilisez la prévision météo publiée avant l’heure de décision, en conservant ses dates d’émission. Construisez les jeux selon le temps et vérifiez que les autres variables étaient disponibles au même instant.',
  ['Quelle variable révèle le résultat futur ?', ['Le jour de la semaine annoncé à l’avance.', 'La fréquentation totale finale du jour que l’on cherche à prédire.', 'L’heure d’émission de la prévision.'],1,'La fréquentation finale ne peut être utilisée pour prédire sa propre valeur.'],splitSource),

  robotique: consolidationLesson('reperes','Robotique · Convertir des coordonnées entre deux repères','Transformer la position d’un point ou la direction d’un vecteur dans un cas plan.',[
    ['Nommer les repères','Un repère fixe peut être attaché à la table et un autre au robot. Les coordonnées d’un point décrivent sa position relativement à un repère défini par son origine et ses axes. Les composantes changent si on change de repère, même si le point reste immobile. [1]'],
    ['Rotation et translation','Supposons que le repère B ait son origine à (2, 1) dans A et soit tourné de 90° dans le sens trigonométrique. Le point (1, 0) dans B correspond au déplacement (0, 1) depuis l’origine de B dans A. En ajoutant la translation, on obtient (2, 2) dans A.'],
    ['Ne pas translater une direction','Une flèche dont les composantes sont (1, 0) dans B a pour composantes (0, 1) dans A. La translation intervient pour la position d’un point, pas pour une direction libre. Vérifiez le résultat en dessinant les origines et les deux bases. [1]']
  ],'Dans le plan, l’origine de B a pour coordonnées (2,1) dans A et les axes de B sont tournés de +90° (sens trigonométrique) par rapport à ceux de A. Les deux repères utilisent la même unité de longueur. Donnez dans A les coordonnées du point (0,1) de B, puis les composantes d’un vecteur libre qui vaut (0,1) dans B.',
  'La rotation envoie (0, 1) sur (−1, 0) dans A. Le point reçoit en plus la translation (2, 1), donc sa position est (1, 1). Le vecteur reste (−1, 0).',
  ['Quel terme différencie la transformation du point de celle du vecteur ?', ['La translation de l’origine.', 'La couleur du repère.', 'La longueur du nom des axes.'],0,'L’origine est nécessaire à la description d’une position absolue dans le repère.'],frameSource),

  applications: consolidationLesson('formulaire','Conception d’applications · Libellés et erreurs de formulaire','Rendre une erreur identifiable et vérifier que le parcours reste utilisable au clavier.',[
    ['Définir un libellé durable','Le libellé visible identifie la donnée demandée. Une indication de format complète le libellé lorsque la valeur doit respecter une convention. Un texte de remplissage qui disparaît à la saisie ne suffit pas à rappeler le nom du champ. [1]'],
    ['Associer les informations','En HTML, un label peut viser explicitement un input grâce au couple for et id. Les consignes annexes peuvent aussi être reliées au champ selon le composant. Vérifiez dans le navigateur que chaque champ est identifiable lorsqu’on le parcourt au clavier. [1]'],
    ['Tester une récupération','Soumettez un formulaire incomplet et repérez où se trouve le focus. Le message doit expliquer le problème et permettre de corriger la donnée. Retestez ensuite une soumission correcte en confirmant que les champs déjà remplis n’ont pas été perdus.']
  ],'Maquettez un formulaire à deux champs. Écrivez un libellé pour chaque champ, un message d’erreur et un test de correction.',
  'Utilisez par exemple « Adresse e-mail » comme libellé et « Indique une adresse du type nom@exemple.fr » pour l’erreur de format. Vérifiez le nom du champ au focus, la disponibilité du message et que le deuxième champ reste rempli.',
  ['Quel contrôle permet d’identifier la fonction d’un champ déjà saisi ?', ['Un libellé explicite toujours visible.', 'Un texte d’exemple qui a disparu.', 'Une bordure sans texte.'],0,'Le libellé demeure une référence pendant la saisie et la correction.'],formsSource),

  pedagogie: consolidationLesson('bareme','Pédagogie · Créer un barème critérié','Rédiger des niveaux observables et tester l’accord de deux corrections.',[
    ['Distinguer critères et niveaux','Un critère identifie ce qui est évalué, par exemple la justification d’un choix. Les niveaux distinguent ce à quoi ressemble une réponse aboutie, partielle ou insuffisante. Le barème distribue ensuite le poids entre les critères. [1]'],
    ['Décrire le palier','Pour vérifier l’usage d’une source, un niveau peut demander un passage précis relié à une proposition. Un niveau partiel peut citer le passage sans expliciter le lien. Cette distinction est plus contrôlable que des adjectifs vagues comme « bon » ou « faible ».'],
    ['Comparer deux corrections','Faites évaluer deux productions courtes avec le même barème. Relevez les critères où les décisions divergent. Révisez la description du niveau et identifiez un exemple de réponse à la frontière pour documenter votre interprétation.']
  ],'Construisez un barème à deux critères et trois niveaux pour un commentaire de document. Affectez dix points au total.',
  'Un exemple attribue six points à l’appui documentaire (six, trois ou zéro) et quatre à la limite de l’interprétation (quatre, deux ou zéro). Chaque niveau précise ce que le correcteur peut relever dans le texte.',
  ['Quel descripteur est le plus utilisable ?', ['Une argumentation très bonne.', 'La réponse associe un passage identifiable à chaque affirmation principale.', 'Un effort satisfaisant.'],1,'Le correcteur peut repérer les passages et leurs liens avec les affirmations.'],rubricSource)
};

physique.push(consolidationLesson('puissance','Physique · Travail et puissance','Calculer une puissance moyenne et interpréter deux rythmes d’exécution.',[
  ['Relier deux grandeurs','Le travail décrit un transfert mécanique d’énergie associé à des forces et à un déplacement. La puissance moyenne rapporte ce travail à une durée : P = W/Δt. Les unités sont le joule pour W, la seconde pour Δt et le watt pour P. Un watt vaut un joule par seconde. [1]'],
  ['Comparer deux essais','Un appareil effectue un travail de 600 J en 20 s : sa puissance moyenne pendant cet intervalle est 30 W. Pour le même travail en 10 s, la puissance moyenne est 60 W. Ces moyennes ne disent pas quel est le maximum momentané.'],
  ['Préciser le système','Si le problème porte sur un véhicule, séparez le travail fourni par la traction du travail total qui inclut les résistances. Pour un mouvement à vitesse constante, l’énergie cinétique ne varie pas. La traction peut cependant effectuer un travail positif compensé par celui des forces opposées. [1]']
],'Deux monte-charges idéaux soulèvent chacun 20 kg de 3 m à vitesse constante. L’un y met 6 s et l’autre 12 s. Avec g = 9,81 m/s², calculez travail utile et puissance moyenne.',
'Le travail utile vaut mgh = 588,6 J pour les deux. Les puissances moyennes valent environ 98 W et 49 W. Sans pertes, ces nombres se rapportent au transfert mécanique utile; ils ne donnent pas la consommation électrique d’un appareil réel.',
['Pour le même travail, que se passe-t-il si le temps double ?', ['La puissance moyenne est multipliée par deux.', 'La puissance moyenne est divisée par deux.', 'Le travail est multiplié par quatre.'],1,'La puissance moyenne est le quotient du travail par la durée.'],powerSource));


for (const lesson of physique) {
  const guide = physicsGuides[lesson.id];
  if (guide.extension) lesson.sections.push(guide.extension);
  lesson.overview = guide.question;
  lesson.plan = [...guide.parts,[lesson.sections.length,'Synthèse']];
  lesson.sections.push(['Synthèse des acquis',guide.synthesis]);
  lesson.research = lesson.dossier;
  lesson.dossier = guide.caseText;
  lesson.seminar = guide.task;
  lesson.assessmentGuide = {
    quiz: guide.quiz,
    exercise: guide.exercise,
    seminar: guide.seminar,
    rubric: ['5 points · Identifier le système, les données et les hypothèses utiles.','6 points · Justifier les étapes de la démarche et indiquer les unités pertinentes.','6 points · Interpréter le résultat et répondre à la comparaison demandée.','3 points · Préciser les limites du modèle ou du test.'],
    answer: guide.answer
  };
  lesson.flashcards ||= [];
  lesson.flashcards.push([guide.question,guide.synthesis]);
  lesson.revision = (lesson.revision ?? 1) + 1;
  for (const source of lesson.sources) {
    if (source[3] === 'https://doi.org/10.6028/jres.072C.001') {
      source[3] = 'https://nvlpubs.nist.gov/nistpubs/jres/72C/jresv72Cn1p1_A1b.pdf';
    }
  }
}

const libraryAdditions = [
  ['Europe',splitSource,'premier cycle','support de cours en PDF','Support institutionnel cité par lien','ia','fuite'],
  ['Amériques',formationSource,'premier cycle','chapitre public','Licence indiquée par OpenStax et exceptions indiquées dans le manuel','archeologie','site'],
  ['Amériques',ethnographySource,'premier cycle','chapitre public','Licence indiquée par OpenStax et exceptions indiquées dans le manuel','anthropologie','enquete'],
  ['Amériques',frameSource,'premier cycle','chapitre et vidéos disponibles en ligne','Conditions propres au manuel et aux vidéos, cités par lien','robotique','reperes'],
  ['Amériques',powerSource,'premier cycle','chapitre public','Licence indiquée par OpenStax et exceptions indiquées dans le manuel','physique','puissance'],
  ['Amériques',rubricSource,'formation à la pédagogie','guide en ligne','Guide institutionnel cité par lien','pedagogie','bareme'],
  ['International',formsSource,'introduction','tutoriel en ligne','Document du W3C cité par lien','applications','formulaire'],
  ['Afrique',['University of Cape Town','Application for Approval of Ethics in Research Projects','s. d.','https://open.uct.ac.za/server/api/core/bitstreams/63ad5558-bbfa-4bca-b400-5fa108121a85/content','Exemple de formulaire institutionnel pour distinguer objectifs, participants et procédure d’une enquête.'],'méthode de recherche','formulaire public en PDF','Document institutionnel cité par lien'],
  ['Asie',['University of Tokyo','UTokyo OpenCourseWare','s. d.','https://ocw.u-tokyo.ac.jp/about/','Présentation de ressources ouvertes de l’université et conditions propres à chaque cours.','japonais'],'catalogue','présentation publique','Conditions indiquées pour chaque ressource'],
  ['Océanie',['Australian National University','Evaluating sources','s. d.','https://www.anu.edu.au/students/academic-skills/study-skills/researching/evaluating-sources','Critères pour apprécier la crédibilité et l’utilité des sources.'],'méthode de recherche','guide en ligne','Guide institutionnel cité par lien','methode','verification']
].map(([region,[author,title,year,url,evidence,language='anglais'],level,access,rights,courseKey,lessonId]) =>
  ({region,author,title,year,url,evidence,language,level,access,rights,courseKey,lessonId,consulted:'27/11/2026'}));
