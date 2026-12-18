const appliedMathCourse = {
  key:'mathematiques-appliquees', subject:'Mathématiques',
  title:'Mathématiques · Modèles pour l’ingénieur',
  introduction:'Calculer des déplacements et modéliser le mouvement dans un repère.',
  lessons:engineeringMath
};

const engineeringHumanSources = {
  attention:engineeringText('NASA · OCHMO','Human Integration Design Handbook','s. d.','https://www.nasa.gov/organizations/ochmo/human-integration-design-handbook/','Cadre de conception des interactions et de prise en compte des capacités humaines.'),
  ethics:engineeringText('National Society of Professional Engineers','Code of Conduct','s. d.','https://www.nspe.org/resources/code-conduct','Étude d’un cadre professionnel américain où la sécurité est prioritaire.'),
  opportunity:engineeringOpenStax('principles-economics-2e','2-key-concepts-and-summary','Choice in a World of Scarcity','Arbitrages et coût d’opportunité.')
};

function enrichEngineeringLesson(course,id,heading,example,source) {
  const lesson = course.lessons.find(item=>item.id===id);
  if (!lesson) throw new Error('Leçon commune manquante : '+course.key+':'+id);
  const known = lesson.sources.findIndex(([, , , url])=>url===source[3]);
  const number = known>=0 ? known+1 : lesson.sources.length+1;
  if (known<0) lesson.sources.push(source);
  lesson.sections.push([heading,example+' ['+number+']']);
  lesson.revision = (lesson.revision ?? 1)+1;
}

function installEngineeringCurriculum() {
  const physics = firstYearCourses[3];
  const logic = firstYearCourses[6];
  physics.lessons.push(...engineeringPhysics);
  logic.lessons.push(engineeringLogic);
  studyMethods.lessons.push(engineeringMethod);
  const yearOneCourses=[appliedMathCourse,physics,logic,studyMethods,...engineeringDisciplines];
  for (const {key,lessons} of yearOneCourses) lessons.push(...(engineeringYearOneLessons[key]||[]));
  const informatique=engineeringDisciplines.find(course=>course.key==='informatique');
  informatique.lessons.push(...infoLessons,...infoAnnualLessons);
  completeInfoCourseStructure(informatique.lessons);
  const journal=informatique.lessons.find(lesson=>lesson.id==='python-journal');
  journal.sources.push(engineeringSources.infoSorting);
  journal.revision=(journal.revision??1)+1;
  engineeringRobotics.push(...(engineeringYearOneLessons.robotique||[]));

  const sections = [
    [physics,'mesures','Mesurer une roue avant de calculer','La circonférence calculée pour un diamètre de 64 mm est π × 0,064 m, environ 0,201 m. Convertir d’abord en mètres. Comparer à trois distances relevées par tour sur le sol d’essai, sous la masse du robot. Une différence persistante met en cause la géométrie effective ou la mesure.',engineeringSources.units],
    [physics,'referentiels','Deux repères pour le même robot','Le capteur indique une distance dans le repère du châssis. La position d’un mur s’exprime dans un repère du sol. Avant de superposer les observations, consigner la position et le cap du châssis au même instant. Une erreur de cap décale davantage la position projetée d’un objet éloigné.',engineeringSources.mobile],
    [physics,'vitesse-acceleration','Mesurer une vitesse à partir des tours','Sur 0,50 s, une roue de rayon 0,03 m tourne d’un radian, ce qui donne 0,03 m de déplacement périphérique et 0,06 m/s de moyenne. Si elle patine, compare la valeur à une mesure de position au sol. Vérifie que le chronométrage se rapporte aux deux mesures.',engineeringSources.odometry],
    [physics,'prevoir-mouvement','Distance parcourue pendant une rampe','Avec une accélération constante de 0,4 m/s² pendant 0,5 s depuis le repos, le modèle prévoit x=½at²=0,05 m. Si le variateur introduit un délai ou que le moteur ne démarre qu’au-delà d’un seuil, ce calcul ne décrit plus toute la rampe mesurée.',engineeringSources.motion],
    [physics,'forces','Traction et adhérence du robot','Sur sol horizontal, un essieu moteur portant 8 N avec μₛ=0,35 donne une borne de traction statique de 2,8 N. L’effort nécessaire pour vaincre les résistances et accélérer doit rester dans cette borne. Vérifier la répartition sur les roues motrices et observer le patinage au sol.',engineeringSources.friction],
    [physics,'energie','Énergie de translation du châssis','Pour 1,2 kg à 0,25 m/s, E=½mv²=0,0375 J. Ce calcul ne couvre que la translation. La rotation des roues et la puissance consommée par l’électronique demandent chacune un bilan distinct.',engineeringSources.energy],
    [physics,'puissance','Puissance utile à l’arbre','Un couple de 0,08 N·m maintenu à 15 rad/s correspond à 1,2 W. Si ce point exige 2 W électriques, le rendement du sous-système vaut 60 % dans ces conditions. Un rendement mesuré à une autre charge ne donne pas nécessairement la même puissance.',engineeringSources.mechanicalPower],
    [logic,'premisses','Repérer les faits derrière une décision','« Obstacle » est une conclusion construite à partir d’une distance mesurée et d’un seuil. Écrire séparément les prémisses « la mesure est valide » et « la distance est sous le seuil ». La seconde ne suffit pas si l’instrument signale une erreur.',engineeringSources.boolean],
    [logic,'validite','Tester une règle composée','La règle « avancer si le trajet est libre et la lecture valide » est une conjonction. Chercher un contre-exemple à une implémentation utilisant OU : trajet annoncé libre, lecture invalide. La règle attendue refuse l’avance alors que l’implémentation l’accepte.',engineeringSources.boolean],
    [studyMethods,'verification','Lire la fiche du composant exact','Avant de citer un courant maximal, relever fabricant, référence, révision, tension d’emploi, température et conditions de charge. Comparer le composant du fabricant et le module réellement monté. La présence d’un chiffre dans une fiche ne valide pas l’usage dans le robot.',engineeringSources.drive],
    [studyMethods,'synthese-documentee','Écrire le résultat d’un essai pour le reproduire','Consigner le critère annoncé, le nombre de répétitions, les mesures brutes et les anomalies. Distinguer une borne instrumentale d’une dispersion observée. La conclusion ne doit couvrir que la configuration et le terrain testés.',engineeringSources.uncertainty],
    [firstYearCourses[4],'methodes','Évaluer une alarme du robot','Comparer deux signaux d’arrêt auprès de participants dans le même scénario, avec l’ordre des essais équilibré. Observer la proportion de signaux détectés et le temps de réaction. Une détection plus rapide peut s’accompagner de plus de fausses alertes.',engineeringHumanSources.attention],
    [firstYearCourses[4],'attention','Répartir l’attention sur un poste de pilotage','Comparer la détection d’une alerte lorsque l’opérateur observe une seule zone et lorsqu’il suit en même temps une autre tâche. Mesurer les omissions et la latence. L’essai évalue un dispositif dans ces conditions et ne constitue pas un diagnostic individuel.',engineeringHumanSources.attention],
    [firstYearCourses[1],'conditions','Examiner l’acceptabilité d’une démonstration','Distinguer ce que la démonstration apporte, la responsabilité envers le public et la réversibilité d’une décision. Si une panne de capteur peut exposer des tiers, comparer le report de la démonstration à un essai cloisonné. Examiner le principe professionnel de priorité à la sécurité dans son contexte.',engineeringHumanSources.ethics],
    [firstYearCourses[5],'arbitrages','Budgéter une heure d’atelier','Avec un budget de quatre heures, utiliser une heure pour refaire le châssis peut faire renoncer à un essai d’endurance. Le coût d’opportunité correspond à la meilleure activité sacrifiée. Documenter ce renoncement avant de comparer deux choix de projet.',engineeringHumanSources.opportunity]
  ];
  sections.forEach(args=>enrichEngineeringLesson(...args));

  const mathExtensions = {
    'fondements-2':['Convertir et contrôler l’ordre de grandeur','Un encodeur annonce 125 mm. La longueur 125/1000 m est exactement 1/8 m dans le modèle numérique. La résoudre comme fraction aide à repérer une confusion entre millimètres et mètres. La précision de l’instrument reste une question distincte.',engineeringSources.units],
    'fondements-3':['Une application entre commande et réponse','Le modèle v(D)=0,4D associe une vitesse en m/s à un rapport cyclique D entre 0 et 1. Il a une image de [0 ; 0,4] et attribue une seule vitesse à chaque D. Un moteur réel peut présenter une zone morte et des réponses différentes sous charge.',engineeringSources.pwm]
  };
  for (const lesson of mathFoundationLessons) {
    const extension=mathExtensions[lesson.id];
    if (!extension) continue;
    lesson.engineeringExtension=extension;
    lesson.revision=(lesson.revision??1)+1;
  }
}

function showEngineeringDiscipline(key) {
  const course = allStudyCourses().find(item=>item.key===key);
  if (course) showCourse(course);
}

function engineeringSubjectCards(year) {
  const subjects=engineeringDisciplines.filter(course=>(course.year||1)===year);
  if (year===1) subjects.push({key:'robotique',subject:'Mécatronique et robotique',introduction:'Modéliser, déplacer et tester un robot mobile.'});
  return subjects.map(course=>`<article class="card subject-card">
    <h3><button type="button" class="title-action" data-campus-click="showEngineeringDiscipline|${course.key}">${curriculumBadge(course.key)}${e(course.subject)}</button></h3>
    <p class="subject-subtitle">${e(course.introduction)}</p>${subjectProgressMarkup(subjectProgressItems([course.lessons?course:allStudyCourses().find(item=>item.key===course.key)]),course.subject)}</article>`).join('');
}
