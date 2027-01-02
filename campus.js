const campusResources = [
  {region:'Europe', author:'University of Cambridge', title:'World Archaeology', year:'s. d.', language:'anglais', level:'premier cycle', access:'Présentation publique du programme', rights:'Page institutionnelle citée par lien', url:'https://www.arch.cam.ac.uk/prospective-students/undergraduates/course-structure-1', evidence:'Organisation d’un parcours comparatif en archéologie.'},
  {region:'Afrique', author:'University of Cape Town', title:'Africa in Question', year:'s. d.', language:'anglais', level:'premier cycle', access:'Descriptif public, cours réservé aux inscrits', rights:'Page institutionnelle citée par lien', url:'https://humanities.uct.ac.za/department-historical-studies/our-degrees-undergraduate-studies/africa-question-ancient-pre-colonial-africa-between-past-present', evidence:'Historiographie africaine, Égypte et Nubie.'},
  {region:'Asie', author:'Deccan College', title:'MA in Ancient Indian History, Culture and Archaeology', year:'s. d.', language:'anglais', level:'master', access:'Programme PDF public', rights:'Document institutionnel cité par lien', url:'https://dcpune.ac.in/pdf/II.%20M.A.%20in%20A.%20I.%20H.%20C.%20and%20Archaeology%20Course%20Structure.pdf', evidence:'Place du cours sur l’Indus dans la formation à l’archéologie sud-asiatique.'},
  {region:'Amériques', author:'MIT OpenCourseWare', title:'Empire: Introduction to Ancient and Medieval Studies', year:'2012', language:'anglais', level:'premier cycle', access:'Calendrier et ressources publiques', rights:'CC BY-NC-SA selon les conditions OCW et les mentions propres aux ressources', url:'https://ocw.mit.edu/courses/21h-007j-empire-introduction-to-ancient-and-medieval-studies-fall-2012/pages/calendar/', evidence:'Séquence de cours consacrée à Auguste et aux Res Gestae.'},
  {region:'Océanie', author:'University of Queensland', title:'ARCS2080 · Plants and Archaeology: Food, fuel, foraging and farming in the human past', year:'s. d.', language:'anglais', level:'premier cycle', access:'Descriptif public du cours', rights:'Page institutionnelle citée par lien', url:'https://course-profiles.uq.edu.au/course-profiles/ARCS2080-20848-7620', evidence:'Comparaison archéologique des pratiques de gestion des plantes.'}
];

const campusSpaces = {
  'Plongée virtuelle': 'Explorer cinq stations et mener vingt-quatre missions scientifiques des cycles II à IV.',
  'Réseaux trophiques marins': 'Simuler trois perturbations et suivre leurs effets sur cinq groupes marins.',
  'Microscope virtuel': 'Examiner quatorze clichés et seize schémas comparatifs.',
  'Atlas naturaliste marin': 'Explorer les planches des quatre cycles et reconnaître les espèces sur les photos du cycle I.',
  'Vidéothèque': 'Retrouver les vidéos des cours par matière, année, chapitre et niveau.',
  'Mathématiques': 'Expérimenter, démontrer, résoudre des problèmes et réviser les formules.',
  'Salon de lecture': 'Lire les œuvres et retrouver les éditions gratuites.',
  'Qualité scientifique': 'Consulter les contrôles structurels des leçons et les vérifications restant à effectuer.',
  'Projets universitaires': 'Conduire un projet personnel, documenter ses étapes et conserver un dossier de travail.',
  'Portfolio': 'Consulter les acquis, les preuves et les résultats enregistrés.',
  'Planning': 'Planifier les séances et les révisions selon tes disponibilités.',
  'Compétences et erreurs': 'Revoir les questions difficiles et suivre la consolidation.',
  'Vie du campus': 'Découvrir une conférence, une lecture, un séminaire et une recherche.',
  'Amphithéâtre': 'Suivre une conférence ou une lecture de cours.',
  'Séminaires': 'Préparer une argumentation ou un devoir comparatif.',
  'Laboratoire': 'Formuler une hypothèse et la tester.',
  'Banc d’essai': 'Comparer les modèles des circuits, du mouvement et des capteurs.',
  'Atelier': 'Appliquer une méthode et produire une réponse.',
  'Musée': 'Analyser un objet et son contexte.',
  'Observatoire': 'Observer un phénomène et noter les conditions de l’observation.',
  'Cabinet de recherche': 'Documenter une question et vérifier les preuves.'
};

const studyLevels = [
  ['Essentiel', '30–45 min', 'Lire le cours, noter deux idées de mémoire, puis faire le quiz.'],
  ['Universitaire', '1 h 30–2 h', 'Ajouter la lecture guidée et rédiger une réponse à l’exercice avant d’ouvrir le corrigé.'],
  ['Recherche', '3–5 h', 'Comparer deux sources, justifier un choix de méthode et développer la question de séminaire.']
];

function campusCatalog() {
  return [histoire, antiquite, ...Object.values(firstYearCourses), studyMethods, appliedMathCourse, ...engineeringDisciplines];
}

function studyLevel() {
  return S.hours === 3 ? 0 : S.hours === 10 ? 2 : 1;
}

function localStudyDate(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth()+1).padStart(2,'0');
  const day = String(date.getDate()).padStart(2,'0');
  return year+'-'+month+'-'+day;
}

const memoryIntervals=[2,7,30,60,120];
function reviewDate(entry){
 if(entry.due)return entry.due;
 const date=new Date(entry.date+'T12:00:00');date.setDate(date.getDate()+memoryIntervals[Math.min(entry.step,4)]);return localStudyDate(date);
}
function reviewDue(entry,date=new Date()){return reviewDate(entry)<=localStudyDate(date);}
function nextMemoryReview(previous,correct,today){
 let step=previous?.step??0;
 if(!correct)step=0;
 else if(previous&&previous.last!==today&&previous.correct&&reviewDate(previous)<=today)step=Math.min(4,step+1);
 else if(previous&&previous.last===today)return {...previous,correct:previous.correct&&correct};
 else if(previous&&previous.correct&&reviewDate(previous)>today)return previous;
 const date=new Date(today+'T12:00:00');date.setDate(date.getDate()+(correct?memoryIntervals[step]:1));
 return {date:previous?.date||today,last:today,step,correct,due:localStudyDate(date)};
}
function recordReview(course,lesson,correct){
 const key=lessonProgressKey(course.key,lesson.id);S.reviews??={};
 S.reviews[key]=nextMemoryReview(S.reviews[key],correct,localStudyDate());save();
}

const campusGroups=[
  ['Étudier', ['Planning','Amphithéâtre','Vidéothèque','Atlas naturaliste marin','Séminaires','Mathématiques','Salon de lecture']],
  ['Expérimenter', ['Laboratoire','Plongée virtuelle','Microscope virtuel','Réseaux trophiques marins','Banc d’essai','Atelier','Bureau d’études','Hangar robotique','Projets universitaires']],
  ['Approfondir', ['Portfolio','Compétences et erreurs','Qualité scientifique','Cabinet de recherche','Musée','Observatoire','Vie du campus']]
];

const campusGroupIcons=['M4 5h6l2 2 2-2h6v14h-6l-2 2-2-2H4z','M9 3h6m-5 0v7l-6 10h16l-6-10V3M7 15h10','M3 19h18M5 19v-8l7-7 7 7v8M9 19v-5h6v5'];
let campusDirectorySelection='';

function showCampus() {
  const engineering=curriculumMode()==='mecatronique';
  const unavailable=engineering?new Set(['Salon de lecture','Vie du campus','Musée','Observatoire']):curriculumMode()==='biologie-marine'?new Set(['Banc d’essai','Bureau d’études','Hangar robotique']):new Set();
  const spaces={...campusSpaces,...engineeringWorkspaces};
  const heading=engineering?'Campus · Sciences de l’ingénieur':curriculumMode()==='biologie-marine'?'Campus · Biologie marine':'Le campus universitaire';
  v.innerHTML=`<header class="campus-directory-heading">
      <h2>${heading}</h2>
      <label for="campus-space-search">Rechercher un espace</label>
      <input id="campus-space-search" type="search" autocomplete="off">
      <p role="status" id="campus-space-count"></p>
      <div class="campus-group-picker" role="group" aria-label="Catégories du campus"><button type="button" data-campus-filter="">Tous</button>${campusGroups.map(([group],index)=>`<button type="button" data-campus-filter="${index}">${e(group)}</button>`).join('')}</div>
    </header>
    ${campusGroups.map(([group,names],index)=>`<section class="campus-directory-group" aria-labelledby="campus-group-${index}">
      <h3 id="campus-group-${index}">${e(group)}</h3>
      <div class="grid au-campus-grid">${names.filter(name=>!unavailable.has(name)).map(name=>`
        <article class="card au-campus-space" data-campus-group="${index}">
          <div class="campus-space-heading">${campusIcon(campusGroupIcons[index])}<h4><button type="button" class="title-action" data-space="${e(name)}">${e(name)}</button></h4></div>
          <p>${e(spaces[name])}</p>
        </article>`).join('')}</div>
    </section>`).join('')}
    <nav class="lesson-jumps" aria-label="Repères du campus"><button type="button" data-campus-click="go|5">Bibliothèque</button><button type="button" data-campus-click="showAdaptiveRevision">Révisions</button><button type="button" data-campus-click="go|7">Charte</button><button type="button" data-campus-click="go|8">Atlas</button><button type="button" data-campus-click="go|9">Méthode</button></nav>`;
  const search=v.querySelector('#campus-space-search');
  const groups=[...v.querySelectorAll('.campus-directory-group')];
  const cards=[...v.querySelectorAll('.au-campus-space')].map(card=>({card,text:searchableText(card.textContent)}));
  const refresh=()=>{
    const query=searchableText(search.value.trim());
    let count=0;
    for(const {card,text} of cards){
      card.hidden=!text.includes(query)||(campusDirectorySelection!==''&&card.dataset.campusGroup!==campusDirectorySelection);
      if(!card.hidden)count++;
    }
    for(const group of groups)group.hidden=!group.querySelector('.au-campus-space:not([hidden])');
    v.querySelector('#campus-space-count').textContent=count?count+' espace'+(count===1?'':'s'):'Aucun espace ne correspond à la recherche.';
  };
  const chips=[...v.querySelectorAll('[data-campus-filter]')];
  const update=()=>{chips.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.campusFilter===campusDirectorySelection)));refresh();};
  search.addEventListener('input',()=>{if(search.value.trim())campusDirectorySelection='';update();});
  chips.forEach(button=>button.onclick=()=>{campusDirectorySelection=button.dataset.campusFilter;search.value='';update();});
  update();
  v.querySelectorAll('[data-space]').forEach(button=>button.onclick=()=>showSpace(button.dataset.space));
}

function spaceLesson(courseKey, lessonId, section) {
  const course=allStudyCourses().find(item=>item.key===courseKey);
  const index=course?.lessons.findIndex(lesson=>lesson.id===lessonId);
  if (index>=0) {
    showLesson(course,index);
    if(section) jumpToStudySection(section);
  }
}

function spaceButton(courseKey, lessonId, label) {
  return '<h4><button class="title-action" data-course="'+courseKey+'" data-lesson-id="'+lessonId+'">'+label+'</button></h4>';
}

const campusActivitySections = {
  'Amphithéâtre':'lesson-reading',
  'Séminaires':'lesson-seminar',
  'Laboratoire':'lesson-exercise',
  'Atelier':'lesson-exercise',
  'Musée':'lesson-dossier',
  'Observatoire':'lesson-reading',
  'Cabinet de recherche':'lesson-exercise'
};

const historyCampusActivities = {
  'evolution-humaine': ['Amphithéâtre', 'Laboratoire', 'Musée'],
  'migrations-humaines': ['Amphithéâtre', 'Laboratoire', 'Musée'],
  mobilites: ['Amphithéâtre', 'Laboratoire'],
  neolithiques: ['Amphithéâtre', 'Laboratoire'],
  'villages-neolithiques': ['Amphithéâtre', 'Laboratoire'],
  'methodes-archeologiques': ['Amphithéâtre', 'Laboratoire'],
  uruk: ['Amphithéâtre', 'Musée'],
  nil: ['Amphithéâtre', 'Musée'],
  'nubie-kerma': ['Amphithéâtre', 'Musée'],
  indus: ['Amphithéâtre'],
  chine: ['Amphithéâtre', 'Musée'],
  ameriques: ['Amphithéâtre'],
  comparaison: ['Amphithéâtre', 'Cabinet de recherche'],
  athenes: ['Amphithéâtre'],
  'empire-athenien': ['Amphithéâtre'],
  'republique-romaine': ['Amphithéâtre'],
  auguste: ['Amphithéâtre', 'Cabinet de recherche']
};

function courseCampusActivities(course, name) {
  return course.lessons.flatMap(lesson=>{
    const entries=new Map();
    const add=(title,section)=>entries.set(section,{lessonId:lesson.id,title,section});
    const historySpaces = course.key === 'histoire' || course.key === 'antiquite'
      ? historyCampusActivities[lesson.id] : undefined;
    const spaces = [...(lesson.campusSpaces || []), ...(historySpaces || [])];
    const literatureLab=name==='Laboratoire'&&course.key==='litterature'&&Boolean(literatureExperiment(lesson));
    if(spaces.includes(name)) {
      const target=course.key==='biologie-marine'&&name==='Laboratoire'?'marine-lab':
        course.key==='biologie-marine'&&name==='Cabinet de recherche'?'lesson-research':literatureLab?'lesson-literature-lab':campusActivitySections[name];
      add(lesson.title,target);
    }
    if(course.key==='biologie-marine'&&name==='Amphithéâtre')add(lesson.title,'lesson-reading');
    if(name==='Atelier'&&lesson.activity&&!spaces.includes('Laboratoire')
      &&!spaces.includes('Cabinet de recherche')) {
      add(lesson.title,'lesson-exercise');
    }
    const directedWork=historyDirectedWork(course,lesson);
    if(name==='Atelier'&&directedWork) add(directedWork.title,'lesson-history-td');
    if(name==='Séminaires') {
      if(lesson.seminar) add(lesson.title,'lesson-seminar');
      const seminar=course.key==='histoire'&&historySeminars[lesson.id];
      if(seminar&&lesson.sources?.[seminar.source]) add(seminar.title,'lesson-history-seminar');
    }
    if(literatureLab)add('Laboratoire du texte · '+lesson.title,'lesson-literature-lab');
    if(name==='Laboratoire'&&course.key==='methode'&&methodologyCycleLabs[lesson.id]) add(lesson.title,'lesson-method-lab');
    if(name==='Laboratoire'&&course.key==='chinois'&&mandarinCycleLabs[lesson.id]) add(lesson.title,'lesson-mandarin-lab');
    if(name==='Laboratoire'&&course.key==='informatique'&&lesson.lab&&Object.hasOwn(engineeringLabs,lesson.lab)){
      add('Atelier informatique · '+engineeringLabs[lesson.lab].title,'engineering-lab-'+lesson.lab);
    }
    if(name==='Laboratoire'&&course.key==='logique'&&(lesson.id==='validite'||lesson.logicLab)) add(lesson.logicLab?'Laboratoire · '+lesson.title:'Tester un contre-modèle','lesson-logic-lab');
    if(name==='Laboratoire'&&course.key==='physique'&&(physicsLabSpecs[lesson.id]||lesson.physicsAnnualLab)) {
      add('Laboratoire virtuel · '+lesson.title,'lesson-physics-lab');
    }
    if(name==='Atelier'&&course.key==='philosophie'&&philosophyWorkshopItems[lesson.id]) add('Atelier de raisonnement · '+lesson.title,'lesson-philosophy-workshop');
    if(name==='Atelier'&&course.key==='litterature'&&literatureWorkshopItems[lesson.id]) add('Lecture et écriture · '+lesson.title,'lesson-literature-workshop');
    if(name==='Laboratoire'&&course.key==='psychologie'&&psychologyWorkshopItems[lesson.id]) add('Laboratoire de psychologie · '+lesson.title,'lesson-psychology-workshop');
    if(name==='Laboratoire'&&course.key==='psychologie'&&psychologyLabSpecs[lesson.id]) add(psychologyLabSpecs[lesson.id][0]+' · '+lesson.title,'lesson-psychology-lab');
    if(name==='Laboratoire'&&course.key==='economie'&&economicsWorkshopItems[lesson.id]) add('Laboratoire économique · '+lesson.title,'lesson-economics-workshop');
    return [...entries.values()];
  });
}

function campusCourseActivityPanel(name) {
  const mathActivities=mathCampusSpaces[name]||[];
  const groups=allStudyCourses().map(course=>({
    course, entries:courseCampusActivities(course,name).filter(({lessonId})=>curriculumAllows(course.key,lessonId))
  })).filter(({entries})=>entries.length);
  const panel=document.createElement('section');
  panel.className='card au-campus-activities';
  panel.innerHTML='<h3>Activités des cours</h3>';
  for(const mathSpace of mathActivities) {
    const button=document.createElement('button');
    button.type='button';
    button.className='title-action';
    button.innerHTML=curriculumBadge('math')+e(mathSpaces[mathSpace])+' · Mathématiques, année 1';
    button.onclick=()=>showMath(mathSpace);
    const row=document.createElement('p');
    row.append(button);
    panel.append(row);
  }
  for(const {course,entries} of groups) {
    const group=document.createElement('details');
    const heading=document.createElement('summary');
    heading.innerHTML=curriculumBadge(course.key)+e(course.title)+' · Année '+(course.year||1)+' ('+entries.length+')';
    const list=document.createElement('ul');
    for(const {lessonId,title,section} of entries) {
      const row=document.createElement('li');
      const button=document.createElement('button');
      button.type='button';
      button.className='title-action';
      button.innerHTML=curriculumBadge(course.key,lessonId)+e(title);
      button.onclick=()=>spaceLesson(course.key,lessonId,section);
      row.append(button);
      list.append(row);
    }
    group.append(heading,list);
    panel.append(group);
  }
  if(!groups.length&&!mathActivities.length) {
    const empty=document.createElement('p');
    empty.textContent='Aucune activité de cours disponible dans cet espace.';
    panel.append(empty);
  }
  return panel;
}

function historyDocumentCampusPanel(name){
 const panel=document.createElement('section');panel.className='card';
 const entries=campusCatalog().filter(c=>['histoire','antiquite'].includes(c.key)).flatMap(course=>course.lessons.flatMap(lesson=>historyCriticalDocumentItems(lesson).map((item,i)=>({course,lesson,item,i}))));
 const museum=new Set(['uruk','nil','chine','villages-neolithiques']);
 const selected=name==='Musée'?entries.filter(x=>museum.has(x.lesson.id)):entries;
 panel.innerHTML='<details><summary>Ateliers documentaires d’histoire ('+selected.length+')</summary><p>Accès direct aux questions et aux sources des cours.</p>'+selected.map(({course,lesson,item,i})=>'<p><button type="button" class="title-action" data-doc-course="'+e(course.key)+'" data-doc-lesson="'+e(lesson.id)+'" data-doc-index="'+i+'">'+e(item[1])+'</button><br><small>'+e(lesson.title)+'</small></p>').join('')+'</details>';
 panel.querySelectorAll('[data-doc-course]').forEach(button=>button.onclick=()=>spaceLesson(button.dataset.docCourse,button.dataset.docLesson,'history-document-'+button.dataset.docIndex));
 return panel;
}

function showSpace(name,projectId) {
  if(name==='Plongée virtuelle'&&projectId&&(projectId==='missions'||projectId==='strategies'||projectId==='avenir'||marineCycleFourIds.includes(projectId)||marineCycleTwoIds.includes(projectId)||marineCycleThreeIds.includes(projectId))){
    rememberCampusRoute('space',{name,projectId});
    showMarineSurvey(projectId);return;
  }
  if(name==='Atlas naturaliste marin'){showMarineAtlas(projectId);return;}
  if(name==='Mathématiques'){showMath();return;}
  if(name==='Carnet littéraire'){openSubjectNotebook('Littérature');return;}
  if(Object.hasOwn(engineeringWorkspaces,name)){
    rememberCampusRoute('space',{name,projectId});
    showEngineeringWorkspace(name,projectId);
    return;
  }
  if(!Object.hasOwn(campusSpaces,name))return;
  rememberCampusRoute('space',{name});
  if(name==='Portfolio'){showPortfolio();return;}
  if(name==='Banc d’essai'){
    v.innerHTML='<button data-campus-click="go|11">Retour aux espaces</button><h2>Banc d’essai</h2>';
    v.append(engineeringLabCatalog());return;
  }
  if(name==='Réseaux trophiques marins'){showMarineWeb();return;}
  if(name==='Plongée virtuelle'){showDive();return;}
  if(name==='Microscope virtuel'){showMicroscope();return;}
  if(name==='Vidéothèque'){showVideoLibrary();return;}
  if(name==='Salon de lecture'){literaryPanel(name);return;}
  if(name==='Projets universitaires'){showPractice(name);return;}
  if(name==='Compétences et erreurs'){showCompetencies();return;}
  if(name==='Vie du campus'){showCampusLife();return;}
  if(name==='Qualité scientifique'){showEditorialQuality();return;}
  const engineering=curriculumMode()==='mecatronique';
  const catalog=engineering?allStudyCourses():campusCatalog();
  const due=allStudyCourses().flatMap(course=>course.lessons.filter(lesson=>{
    const review=S.reviews?.[lessonProgressKey(course.key,lesson.id)];
    return curriculumAllows(course.key,lesson.id) && review && reviewDue(review);
  }).map(lesson=>spaceButton(course.key,lesson.id,'Réviser · '+lesson.title)));
  const lessons=catalog.flatMap(course=>course.lessons.filter(lesson=>curriculumAllows(course.key,lesson.id)).map(lesson=>({course,lesson})));
  const weeklyPlan=Array.from({length:40}, (_, index)=>{
    const first=Math.floor(index*lessons.length/40);
    const last=Math.floor((index+1)*lessons.length/40);
    const labels=lessons.slice(first,last).map(item=>spaceButton(item.course.key,item.lesson.id,item.lesson.title));
    const recap=(index+1)%10===0 ? '<p><small>Revoir ses notes et refaire un exercice des semaines précédentes.</small></p>' : '';
    return '<li>'+labels.join(' ')+recap+'</li>';
  }).join('');
  const activities={
    Planning: '<h3>Ton rythme</h3><p>40 semaines · volumes cibles de travail personnel.</p><label>Heures par semaine <select id="campus-hours">'+[3,6,10].map(hours=>'<option value="'+hours+'" '+(S.hours===hours?'selected':'')+'>'+hours+'</option>').join('')+'</select></label><p>'+S.hours*40+' heures sur l’année au rythme choisi.</p><p>Commence par une leçon, puis réserve une courte séance à la relecture et au rappel actif.</p><button data-campus-click="openGuidedLesson" '+(!guidedJourney().next?'disabled':'')+'>Ouvrir la prochaine leçon</button><h3>Révisions à faire · calendrier adaptatif</h3>'+(due.length?due.map(button=>'<p>'+button+'</p>').join(''):'<p>Aucune révision à échéance. Répondre au quiz d’une leçon l’inscrit à la révision. Une réponse correcte à échéance espace le rappel suivant. Une erreur rapproche la prochaine révision.</p>')+'<details><summary>Voir le calendrier sur 40 semaines</summary><p>Un ordre conseillé, à adapter à ton rythme. Chaque ligne correspond à une semaine.</p><ol>'+weeklyPlan+'</ol></details>',
    Amphithéâtre:'<h3>Une conférence et un texte à confronter</h3><p>Regarde une séance du cours de Yale, puis note ce que la source ancienne permet de vérifier et ce qui relève de la synthèse de l’enseignant.</p><p><a target="_blank" rel="noopener" href="https://online.yale.edu/courses/introduction-ancient-greek-history">Yale · Introduction to Ancient Greek History (anglais, en ligne)</a></p>',
    Séminaires:'<h3>Argumenter à partir de documents</h3><p>Rédige une thèse, présente deux preuves et traite une objection. Les barèmes et plans indicatifs figurent dans les leçons de synthèse.</p>',
    Laboratoire:'<h3>Tester un bilan de forces</h3><p>Prévois la résultante pour deux forces opposées. Dans la simulation, fais varier une force à la fois et compare ta prédiction à l’observation. Note les conditions avec et sans frottement.</p><p><a target="_blank" rel="noopener" href="https://phet.colorado.edu/en/simulations/forces-and-motion-basics">Simulation PhET · Forces et mouvement (en ligne)</a></p>',
    Atelier:'<h3>Reconstituer et produire</h3><p>Choisis un exercice, rédige ta réponse puis compare-la au corrigé de la leçon lorsqu’il est disponible.</p>',
    Musée:'<h3>Lire une notice d’objet</h3><p>Sépare la matière, la datation et la provenance de l’usage proposé par le catalogue. Pour chaque information, indique si tu l’as observée ou lue dans la notice.</p><p><a target="_blank" rel="noopener" href="https://www.metmuseum.org/fr/essays/the-origins-of-writing">Metropolitan Museum of Art · The Origins of Writing</a></p>',
    Observatoire:'<h3>Observer le ciel et documenter une mesure</h3><p>Dans la représentation de la NASA, compare deux planètes en lisant les unités avant d’estimer un rapport de distances. Indique si la vue est à l’échelle ou schématique et garde une trace de la date de consultation.</p><p><a target="_blank" rel="noopener" href="https://science.nasa.gov/solar-system/">NASA · Solar System Exploration (anglais, en ligne)</a></p>',
    'Cabinet de recherche':'<h3>Construire une enquête</h3><ol><li>Formule une question et une hypothèse réfutable.</li><li>Repère une publication primaire et une synthèse. Note auteur, titre, date, accès, droits et proposition soutenue.</li><li>Distingue ce que la source observe de ce qu’elle extrapole et cherche un contre-exemple.</li><li>Si tu utilises une IA, conserve une trace de son rôle et remonte aux documents originaux avant de citer.</li></ol><p><a href="docs/controle-editorial.html">Contrôle éditorial et grille de relecture</a></p>'
  };
  const showDescription=!engineering || name==='Planning';
  v.innerHTML='<button data-campus-click="go|11">Retour aux espaces</button><h2>'+name+'</h2>'+
    (showDescription?'<article class="card">'+(name==='Planning'?'<details><summary>Rythme indicatif et révisions</summary>'+activities[name]+'</details>':activities[name])+'</article>':'');
  v.querySelectorAll('[data-course]').forEach(button=>button.onclick=()=>spaceLesson(button.dataset.course,button.dataset.lessonId));
  if(Object.hasOwn(campusActivitySections,name))v.querySelector('h2').after(campusCourseActivityPanel(name));
  if(name==='Laboratoire'){v.querySelector('h2').insertAdjacentHTML('afterend','<button type="button" data-campus-click="showSpace|Microscope virtuel">Microscope virtuel</button> <button type="button" data-campus-click="showSpace|Plongée virtuelle">Plongée virtuelle</button> <button type="button" data-campus-click="showSpace|Réseaux trophiques marins">Réseaux trophiques marins</button>');v.append(engineeringLabCatalog());}
  if(['Séminaires','Laboratoire','Atelier','Cabinet de recherche'].includes(name))v.append(practicePanel(name));
  if(name==='Planning')v.querySelector('article').before(planningPanel());
  if(!engineering && ['Atelier','Musée','Cabinet de recherche'].includes(name))v.append(historyDocumentCampusPanel(name));
  if(!engineering)addDisciplineWorkshops(name);
  const hours=v.querySelector('#campus-hours');
  if(hours) hours.onchange=()=>{S.hours=Number(hours.value);save();showSpace(name);};
}

const libraryThemes = {
  anthropologie:'Sociétés et histoire', archeologie:'Sociétés et histoire', histoire:'Sociétés et histoire',
  physique:'Sciences et environnement', astronomie:'Sciences et environnement', ecologie:'Sciences et environnement', 'biologie-marine':'Sciences et environnement',
  pedagogie:'Enseignement et recherche', methode:'Enseignement et recherche',
  art:'Arts, langues et littérature', musicologie:'Arts, langues et littérature', narratologie:'Arts, langues et littérature',
  ia:'Informatique et technologie', robotique:'Informatique et technologie', applications:'Informatique et technologie',
  jeu:'Informatique et technologie', economie:'Économie'
};

function libraryTheme(resource) {
  if (resource.level==='catalogue') return 'Catalogues universitaires';
  if (resource.level==='méthode de recherche') return 'Enseignement et recherche';
  return libraryThemes[resource.courseKey] || 'Sociétés et histoire';
}

function searchableText(value) {
  return value.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
}

function validLibraryShelf(value){
 return value===undefined||Boolean(value&&typeof value==='object'&&!Array.isArray(value)&&Object.entries(value).every(([url,status])=>/^https?:\/\//i.test(url)&&['saved','reading','read'].includes(status)));
}
// Classement par adresse originale, indépendant de l’ordre des citations et des URL de consultation.
const documentLevels=['Essentiel','Universitaire','Recherche'];
const documentTiers=new Map();
// Essentiel
for(const address of [
  "https://www.noaa.gov/education/resource-collections/marine-life/aquatic-food-webs",
  "https://askabiologist.asu.edu/explore/building-blocks-life",
  "https://oyc.yale.edu/psychology/psyc-110/lecture-1",
  "https://openstax.org/books/university-physics-volume-1/pages/1-introduction",
  "https://www.open.edu/openlearn/history-the-arts/literature/approaching-prose-fiction/",
  "https://openstax.org/books/prealgebra-2e/pages/1-introduction",
  "https://www.phrasebank.manchester.ac.uk/reporting-results/",
  "https://nvlpubs.nist.gov/nistpubs/jres/72C/jresv72Cn1p1_A1b.pdf",
  "https://www.w3.org/WAI/fundamentals/accessibility-principles/",
  "https://www.britishmuseum.org/sites/default/files/2024-04/African_Kingdoms_Timeline.pdf#page=1",
  "https://smarthistory.org/aksumite-coins/",
  "https://openstax.org/books/world-history-volume-1/pages/3-3-ancient-egypt",
  "https://whc.unesco.org/en/list/1687",
  "https://asia.si.edu/whats-on/exhibitions/anyang-chinas-ancient-city-of-kings/",
  "https://www.open.edu/openlearn/history-the-arts/literature/approaching-prose-fiction/?active-tab=description-tab",
  "https://www.open.edu/openlearn/history-the-arts/literature/approaching-prose-fiction/content-section-0",
  "https://whc.unesco.org/en/list/138",
  "https://whc.unesco.org/en/list/1592/",
  "https://www.the-noh.com/en/plays/data/program_008.html",
  "https://www.federalreservehistory.org/essays/banking-panics-1930-31",
  "https://stroke-order.learningweb.moe.edu.tw/page.jsp?ID=46&la=1",
  "https://science.nasa.gov/earth/earth-observatory/bay-of-biscay-in-bloom-4491/",
  "https://www.penguinrandomhouse.com/books/117647/beloved-pulitzer-prize-winner-by-toni-morrison/9780307388629/",
  "https://www.whoi.edu/ocean-learning-hub/ocean-topics/how-the-ocean-works/cycles/biological-carbon-pump/",
  "https://openstax.org/books/biology-2e/pages/28-chapter-summary",
  "https://docs.arduino.cc/built-in-examples/digital/BlinkWithoutDelay/",
  "https://github.com/arduino/arduino-examples/blob/main/examples/02.Digital/BlinkWithoutDelay/BlinkWithoutDelay.ino",
  "https://docs.arduino.cc/built-in-examples",
  "https://82nd-and-fifth.metmuseum.org/toah/ht/04/eac.html",
  "https://ebooks.inflibnet.ac.in/engp06/chapter/chinua-achebe-things-fall-apart-the-text/",
  "https://owl.purdue.edu/owl/subject_specific_writing/writing_in_literature/writing_about_fiction/index.html",
  "https://openstax.org/books/concepts-biology/pages/15-6-vertebrates",
  "https://www.archaeologists.net/work/toolkits/ag2gp/dating-overview",
  "https://fr.wikisource.org/wiki/D%C3%A9claration_universelle_des_droits_de_l%E2%80%99homme",
  "https://www.insee.fr/fr/metadonnees/definition/c1129",
  "https://www.insee.fr/fr/metadonnees/definition/c2023",
  "https://www.insee.fr/fr/metadonnees/definition/c1557",
  "https://www.insee.fr/fr/metadonnees/definition/c1365",
  "https://www.insee.fr/fr/metadonnees/definition/c2045",
  "https://science.nasa.gov/earth/earth-observatory/dueling-blooms-84135/",
  "https://nationalmuseumindia.gov.in/en/collections/index/21",
  "https://www.metmuseum.org/de/toah/ht/02/afe",
  "https://www.nobelprize.org/prizes/physics/1921/einstein/facts/",
  "https://www.creality.com/products/creality-ender-3-v3-plus",
  "https://www.poetryfoundation.org/education/glossary/enjambment",
  "https://www.anu.edu.au/students/academic-skills/study-skills/researching/evaluating-sources",
  "https://afe.easia.columbia.edu/special/japan_600ce_pillowbook.htm",
  "https://journals.sub.uni-hamburg.de/aethiopica/article/download/2433/2360#page=5",
  "https://www.versobooks.com/blogs/news/2641-factory-girl-an-extract-from-han-kang-s-human-acts",
  "https://www.anu.edu.au/students/academic-skills/study-skills/finding-and-evaluating-sources",
  "https://www.w3.org/WAI/tutorials/forms/labels/",
  "https://www.metmuseum.org/art/collection/search/324064",
  "https://catalogue.museogalileo.it/multimedia/GalileoScienceMotionBis.html",
  "https://www.rsc.org.uk/shakespeare-learning-zone/hamlet/language/to-be-or-not-to-be",
  "https://humanorigins.si.edu/evidence/human-fossils/species/homo-sapiens",
  "https://oceanservice.noaa.gov/facts/pressure.html",
  "https://oceanservice.noaa.gov/facts/light_travel.html",
  "https://huacasdemoche.pe/?idiomaid=2",
  "https://humanorigins.si.edu/evidence/human-family-tree",
  "https://tuhat.helsinki.fi/ws/portalfiles/portal/127256327/Parpola_A_2012._Indus_Civilization_1750_BCE_._Proofs_of_pp._3_18_in_Brill_s_Encyclopedia_of_Hinduism_vol._4.pdf#page=4",
  "https://openstax.org/books/introduction-philosophy/pages/9-summary",
  "https://openstax.org/books/introduction-philosophy/pages/1-1-what-is-philosophy",
  "https://johannesburgreviewofbooks.com/2020/05/21/sampler-issue-when-kim-jiyoung-was-born-her-mother-held-her-in-her-arms-and-wept-read-an-excerpt-from-cho-nam-joos-multi-million-copy-bestseller-kim-jiyoung-born-1982/",
  "https://www.cnil.fr/fr/technologies/lanonymisation-de-donnees-personnelles",
  "https://ich.unesco.org/fr/RL/l-espace-culturel-du-sosso-bala-00009?RL=00009",
  "https://uscupstate.libguides.com/LateralReading/sift",
  "https://fr.wikisource.org/wiki/Le_Loup_et_l%E2%80%99Agneau_%28La_Fontaine%29",
  "https://www.bipm.org/fr/publications/si-brochure/",
  "https://ocw.mit.edu/courses/res-21g-003-learning-chinese-a-foundation-course-in-mandarin-spring-2011/01af9a25b804b7d58a26fa580691df4f_MITRES_21G_003S11_pinyin.pdf",
  "https://whc.unesco.org/en/list/1481/",
  "https://ofb.gouv.fr/les-herbiers-de-posidonies",
  "https://www-1.gsb.columbia.edu/special/japan_600ce_heian.htm",
  "https://www.canterbury.ac.nz/about-uc/what-we-do/uc-in-the-community/exhibitions-and-collections/alexander-the-great-exhibition/the-coins-of-alexander-the-great/lysimachus--ammon-alexander-coin",
  "https://developers.google.com/machine-learning/crash-course/overfitting/overfitting",
  "https://teara.govt.nz/en/maori-creation-traditions/print",
  "https://www.ecb.europa.eu/mopo/intro/transmission/html/index.en.html",
  "https://museum.classics.cam.ac.uk/collections/casts/mero%C3%AB-augustus",
  "https://open-musictheory.github.io/docs/fundamentals/meter/",
  "https://aucpress.com/9789774167133/",
  "https://www.metmuseum.org/art/collection/search/51229",
  "https://egyptianmuseumcairo.eg/artefacts/narmer-palette-collection/",
  "https://museum.sinica.edu.tw/en/exhibitions/21/",
  "https://ich.unesco.org/en/RL/pansori-epic-chant-00070",
  "https://help.prusa3d.com/article/petg_2059",
  "https://oceanservice.noaa.gov/education/dyw-pass-salt.html",
  "https://www.newberry.org/collection/research-guide/popol-vuh",
  "https://ofb.gouv.fr/especes/posidonie-posidonia-oceanica",
  "https://whc.unesco.org/en/list/414",
  "https://openstax.org/books/psychology-2e/pages/1-introduction",
  "https://www.metmuseum.org/de/essays/qin-dynasty-221-206-b-c",
  "https://asia.si.edu/education/educator-resources/teaching-china-with-the-smithsonian/explore-by-dynasty/qin-dynasty/",
  "https://poets.org/poem/remember-0",
  "https://whc.unesco.org/en/list/1269/",
  "https://whc.unesco.org/fr/list/37",
  "https://kerma.ch/en/site/",
  "https://catalogue.bnf.fr/ark:/12148/cb120826963",
  "https://collections.louvre.fr/ark:/53355/cl010148834",
  "https://www.bipm.org/en/measurement-units",
  "https://artsandculture.google.com/asset/the-flood-tablet-relating-part-of-the-epic-of-gilgamesh/wQGL1dmyVmXRYA?hl=en",
  "https://libretheatre.fr/wp-content/uploads/2016/05/tartuffe_moliere_LT.pdf#page=52",
  "https://www.metmuseum.org/essays/the-achaemenid-persian-empire-550-330-b-c",
  "https://openstax.org/books/world-history-volume-1/pages/6-5-the-age-of-augustus",
  "https://burgess-shale.rom.on.ca/",
  "https://www.federalreservehistory.org/time-period/great-depression",
  "https://content.ucpress.edu/catalogs/univ_california_press_f24.pdf#page=7",
  "https://www.britishmuseum.org/sites/default/files/2020-11/British_Museum_Magazine_Autumn2020_reducedsize.pdf#page=24",
  "https://www.metmuseum.org/essays/the-origins-of-writing",
  "https://docs.python.org/3/tutorial/datastructures.html",
  "https://openstax.org/books/world-history-volume-1/pages/6-4-the-roman-republic",
  "https://home.cern/science/physics/standard-model",
  "https://afe.easia.columbia.edu/special/japan_600ce_genji.htm",
  "https://www.metmuseum.org/met-publications/the-tale-of-genji-a-japanese-classic-illuminated",
  "https://penguinrandomhousehighereducation.com/book/?isbn=9780307743855",
  "https://ich.unesco.org/en/RL/tradition-of-vedic-chanting-00062",
  "https://ich.unesco.org/fr/traditions-et-expressions-orales-00053",
  "https://docs.python.org/fr/3/tutorial/errors.html",
  "https://docs.python.org/fr/3/tutorial/modules.html",
  "https://docs.python.org/fr/3/tutorial/datastructures.html",
  "https://www.getty.edu/education/teachers/building_lessons/formal_analysis.html",
  "https://www.getty.edu/education/teachers/building_lessons/principles_design.pdf",
  "https://openstax.org/books/university-physics-volume-1/pages/1-3-unit-conversion",
  "https://openstax.org/books/university-physics-volume-1/pages/1-5-estimates-and-fermi-calculations",
  "https://docs.arduino.cc/hardware/uno-rev3/",
  "https://www.metmuseum.org/essays/uruk-the-first-city",
  "https://support.arduino.cc/hc/en-us/articles/9350537961500-Use-PWM-output-with-Arduino",
  "https://science.nasa.gov/earth/earth-observatory/what-are-phytoplankton/",
  "https://oceanservice.noaa.gov/facts/plankton.html",
  "https://oceanservice.noaa.gov/facts/kelp.html",
  "https://origin.oceanexplorer.noaa.gov/ocean-fact/photochemo/",
  "https://www.vam.ac.uk/articles/william-morris-and-the-va/",
  "https://www.bloomsbury.com/uk/woman-at-point-zero-9780755651481/",
  "https://whc.unesco.org/en/list/1114",
  "https://en.chnmuseum.cn/collections_577/collection_highlights_608/artifacts_handed___down_from_ancient_times_612/201911/t20191121_172610.html",
  "https://oceanservice.noaa.gov/facts/coral_bleach.html",
  "https://oceanservice.noaa.gov/facts/mangroves.html",
  "https://oceanservice.noaa.gov/facts/intertidal-zone.html",
  "https://oceanservice.noaa.gov/facts/kelplives.html",
  "https://oceantoday.noaa.gov/animalsoftheice_krill/",
  "https://oceanexplorer.noaa.gov/ocean-fact/what-are-abyssal-plains/",
  "https://oceanexplorer.noaa.gov/ocean-fact/marinesnow/",
  "https://www.metmuseum.org/art/collection/search/671027",
  "https://www.gutenberg.org/cache/epub/66057/pg66057-images.html",
  "https://api.pageplace.de/preview/DT0400.9781783607419_A25899424/preview-9781783607419_A25899424.pdf#page=12",
  "https://www.anzliterature.com/extract/50-years-of-nz-book-awards-albert-wendt/",
]) documentTiers.set(address,0);
// Universitaire
for(const address of [
  "https://www.unesco.org/en/memory-world/human-rights-documentary-heritage-1980-archives-may-18th-democratic-uprising-against-military-regime",
  "https://www.bookbrowse.com/excerpts/index.cfm/book_number/2251/page_number/1/carpentaria",
  "https://giramondopublishing.com/heat/archive/alexis-wright-on-writing-carpentaria/",
  "https://pressbooks.bccampus.ca/bcbiomajors1e/chapter/chapter-28-invertebrates/",
  "https://planet-vie.ens.fr/thematiques/ecologie/biodiversite/plancton-la-nouvelle-frontiere",
  "https://openstax.org/books/college-algebra-2e/pages/2-5-quadratic-equations",
  "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/mit6_042js15_textbook.pdf",
  "https://exo7.emath.fr/cours/ch_logique.pdf",
  "https://exo7.emath.fr/cours/ch_reels.pdf",
  "https://exo7.emath.fr/cours/ch_ensembles.pdf",
  "https://openstax.org/books/university-physics-volume-1/pages/4-1-displacement-and-velocity-vectors",
  "https://teaching.matmat.org/numerical-analysis/09_Numerical_differentiation.pdf",
  "https://openstax.org/books/university-physics-volume-1/pages/12-1-conditions-for-static-equilibrium",
  "https://openstax.org/books/university-physics-volume-1/pages/12-2-examples-of-static-equilibrium",
  "https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/f53b0774d29ae27ae2092e3c97a573fe_MIT18_03SCF11_s9_1text.pdf",
  "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/",
  "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-15-projections-onto-subspaces/",
  "https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/",
  "https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/pages/lecture-notes/",
  "https://ocw.mit.edu/courses/2-72-elements-of-mechanical-design-spring-2009/pages/lecture-notes/",
  "https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/pages/modules/",
  "https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_bstress/",
  "https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/",
  "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/",
  "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2009/pages/tutorial-problems/",
  "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/",
  "https://brill.com/downloadpdf/view/journals/jaa/14/3/article-p257_2.pdf#page=16",
  "https://warwick.ac.uk/fac/arts/classics/intranets/students/modules/ancientglobalhistory/syllabus/recordofbuddhist00fahsuoft_bw.pdf#page=140",
  "https://www.jstor.org/stable/10.2307/j.ctvkjb25m",
  "https://www.hsps.cam.ac.uk/part-i",
  "https://www.metmuseum.org/art/collection/search/327385",
  "https://humanities.uct.ac.za/department-historical-studies/our-degrees-undergraduate-studies/africa-question-ancient-pre-colonial-africa-between-past-present",
  "https://plato.stanford.edu/entries/african-ethics/",
  "https://plato.stanford.edu/archives/sum2024/entries/african-sage/",
  "https://www.cmu.edu/teaching/assessment/basics/alignment.html",
  "https://beta.perseus.tufts.edu/urn%3Acts%3AgreekLit%3Atlg0011.tlg002.perseus-eng2/card%3A441/",
  "https://beta.perseus.tufts.edu/urn%3Acts%3AgreekLit%3Atlg0011.tlg002.boeckh1884-grc1/modern%3A441/",
  "https://beta.perseus.tufts.edu/urn%3Acts%3AgreekLit%3Atlg0059.tlg002.perseus-eng2%3A38/",
  "https://open.uct.ac.za/server/api/core/bitstreams/63ad5558-bbfa-4bca-b400-5fa108121a85/content",
  "https://www.cdc.gov/niosh/publications/numbered/2024-103.html",
  "https://course-profiles.uq.edu.au/course-profiles/ARCS2080-20848-7620",
  "https://plato.stanford.edu/entries/aristotle-logic/",
  "https://www.iranicaonline.org/articles/asoka-mauryan-emperor/?generate_pdf=1#page=2",
  "https://openstax.org/books/astronomy-2e/pages/17-2-colors-of-stars",
  "https://openstax.org/books/astronomy-2e/pages/3-1-the-laws-of-planetary-motion",
  "https://www.the-noh.com/download/download.cgi?name=008.pdf#page=9",
  "https://creativecommons.org/licenses/by/4.0/deed.fr",
  "https://openstax.org/books/chemistry-2e/pages/17-5-batteries-and-fuel-cells",
  "https://www.livius.org/sources/content/behistun-persian-text/behistun-t-02/",
  "https://docs.python.org/fr/3/library/collections.html",
  "https://docs.python.org/fr/3/library/csv.html",
  "https://docs.python.org/fr/3/library/sqlite3.html",
  "https://docs.python.org/fr/3/library/struct.html",
  "https://docs.python.org/fr/3/library/unittest.html",
  "https://openstax.org/books/biology/pages/29-2-fishes",
  "https://openstax.org/books/biology-2e/pages/46-3-biogeochemical-cycles",
  "https://openstax.org/books/biology-2e/pages/29-1-chordates",
  "https://openstax.org/books/biology-2e/pages/46-2-energy-flow-through-ecosystems",
  "https://openstax.org/books/biology-2e/pages/4-3-eukaryotic-cells",
  "https://openstax.org/books/biology-2e/pages/23-1-eukaryotic-origins",
  "https://openstax.org/books/biology-2e/pages/23-3-groups-of-protists",
  "https://openstax.org/books/biology-2e/pages/41-1-osmoregulation-and-osmotic-balance",
  "https://openstax.org/books/biology-2e/pages/5-2-passive-transport",
  "https://openstax.org/books/biology-2e/pages/19-chapter-summary",
  "https://openstax.org/books/biology-2e/pages/19-2-population-genetics",
  "https://openstax.org/books/biology-2e/pages/4-2-prokaryotic-cells",
  "https://openstax.org/books/biology-2e/pages/44-4-aquatic-biomes",
  "https://whc.unesco.org/en/list/1222/",
  "https://plato.stanford.edu/entries/buddha/",
  "https://www.sqlite.org/lang_aggfunc.html",
  "https://openstax.org/books/calculus-volume-2/pages/5-1-sequences",
  "https://doi.org/10.1017/eac.2024.7",
  "https://giramondopublishing.com/books/carpentaria/",
  "https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=251",
  "https://academic.oup.com/book/48533",
  "https://www.nspe.org/resources/code-conduct",
  "https://plato.stanford.edu/entries/compatibilism/",
  "https://openstax.org/books/precalculus-2e/pages/3-1-complex-numbers",
  "https://www.nobelprize.org/uploads/2024/12/han-lecture-english.pdf",
  "https://plato.stanford.edu/archives/spr2017/entries/confucius/",
  "https://plato.stanford.edu/entries/consciousness/",
  "https://www.cmu.edu/teaching/assessment/assesslearning/rubrics.html",
  "https://web.stanford.edu/class/cs106a/syllabus",
  "https://ctext.org/dao-de-jing",
  "https://learning.cambridgeinternational.org/classroom/pluginfile.php/228454/mod_resource/content/4/OL_SetText_TeachingPack_Drama_KingsHorseman.pdf#page=14",
  "https://wwnorton.co.uk/books/9780393322996-death-and-the-king-s-horseman-86e53b34-8a17-456b-bcf7-2f73d56cb28d",
  "https://www.unesco.org/en/legal-affairs/universal-declaration-bioethics-and-human-rights",
  "https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative",
  "https://suttacentral.net/sn56.11",
  "https://ganjoor.net/hafez/ghazal/sh1",
  "https://github.com/FreeCAD/FreeCAD-documentation/blob/0499378a238ce4c77c643b9cc4a03d0947381e45/wiki/PartDesign_Pad.md",
  "https://github.com/FreeCAD/FreeCAD-documentation/blob/0499378a238ce4c77c643b9cc4a03d0947381e45/wiki/Sketch.md",
  "https://github.com/FreeCAD/FreeCAD-documentation/blob/0499378a238ce4c77c643b9cc4a03d0947381e45/wiki/TechDraw_LengthDimension.md",
  "https://cvc.cervantes.es/literatura/clasicos/quijote/edicion/parte2/cap03/default.htm",
  "https://www.gutenberg.org/files/5946/5946-h/5946-h.htm",
  "https://www.ti.com/lit/ds/symlink/drv8833.pdf",
  "https://fr.wikisource.org/wiki/Du_contrat_social",
  "https://plato.stanford.edu/entries/dualism/",
  "https://www.itl.nist.gov/div898/handbook/",
  "https://openstax.org/books/university-physics-volume-2/pages/10-4-electrical-measuring-instruments",
  "https://iss.fudan.edu.cn/24FISSICES170001ElementaryChinese.pdf",
  "https://ocw.mit.edu/courses/21h-007j-empire-introduction-to-ancient-and-medieval-studies-fall-2012/pages/calendar/",
  "https://davidhume.org/texts/e/4",
  "https://confucius.page/analects-2-15/",
  "https://en.wikisource.org/wiki/An_Essay_Concerning_Human_Understanding/Book_II/Chapter_XXVII",
  "https://classics.mit.edu/Aristotle/nicomachaen.html",
  "https://persweb.wabash.edu/facstaff/helmang/phi110-1516F/phi110-handouts/Euthyphro.pdf",
  "https://openstax.org/books/university-physics-volume-2/pages/13-1-faradays-law",
  "https://plato.stanford.edu/entries/feminism-ethics/",
  "https://www-archiv.fdm.uni-hamburg.de/lhn/node/18.html",
  "https://fr.wikisource.org/wiki/Fondements_de_la_m%C3%A9taphysique_des_m%C5%93urs",
  "https://forallx.openlogicproject.org/",
  "https://openlogicproject.org/wp-content/uploads/2019/03/forallxyyc.pdf#page=11",
  "https://openlogicproject.org/wp-content/uploads/2019/03/forallxyyc.pdf#page=17",
  "https://forallx.openlogicproject.org/html/",
  "https://en.wikisource.org/wiki/Frankenstein%2C_or_the_Modern_Prometheus_%28First_Edition%2C_1818%29/Volume_1/Chapter_4",
  "https://openstax.org/books/university-physics-volume-1/pages/6-2-friction",
  "https://plato.stanford.edu/entries/nietzsche/",
  "https://ctext.org/mengzi/gaozi-i",
  "https://engineering.purdue.edu/ERG/guide/General%20Info",
  "https://docs.python.org/3/howto/sorting.html",
  "https://www.folger.edu/explore/shakespeares-works/hamlet/read/3/1/",
  "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Polybius/6%2A.html",
  "https://www.loc.gov/item/2021666448/",
  "https://www.nasa.gov/organizations/ochmo/human-integration-design-handbook/",
  "https://en.wikisource.org/wiki/Hung_Lou_Meng%2C_or%2C_the_Dream_of_the_Red_Chamber_%28tr._Joly%29",
  "https://www.worldbank.org/en/programs/sief-trust-fund/publication/impact-evaluation-in-practice",
  "https://www.poetryfoundation.org/poems/52551/in-jerusalem",
  "https://fr.wikisource.org/wiki/Indiana/Chapitre_01",
  "https://www.mpiwg-berlin.mpg.de/sites/default/files/P515.pdf#page=32",
  "https://www.econlib.org/library/Bentham/bnthPML.html",
  "https://online.yale.edu/courses/introduction-ancient-greek-history",
  "https://openstax.org/books/introduction-anthropology/pages/2-1-archaeological-research-methods",
  "https://openstax.org/books/introduction-anthropology/pages/2-3-ethnography-and-ethnology",
  "https://openstax.org/books/introduction-anthropology/pages/2-introduction",
  "https://learn.mit.edu/?resource=17503&resource_title=introduction-to-game-design",
  "https://ocw.mit.edu/courses/cms-301-introduction-to-game-design-methods-spring-2016/pages/syllabus/",
  "https://openstax.org/books/introduction-philosophy/pages/5-3-arguments",
  "https://openstax.org/books/introduction-philosophy/pages/5-5-informal-fallacies",
  "https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution",
  "https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling",
  "https://openstax.org/books/introductory-statistics-2e/pages/2-7-measures-of-the-spread-of-the-data",
  "https://www.lyrikline.org/fr/poemes/jai-grandi-avec-lespace-14255",
  "https://plato.stanford.edu/entries/rawls/",
  "https://suttacentral.net/sn12.15/en/sujato?lang=en",
  "https://plato.stanford.edu/entries/popper/",
  "https://openstax.org/books/university-physics-volume-1/pages/7-2-kinetic-energy",
  "https://openstax.org/books/university-physics-volume-2/pages/10-3-kirchhoffs-rules",
  "https://fr.wikisource.org/wiki/L%E2%80%99Utilitarisme",
  "https://beta.perseus.tufts.edu/urn%3Acts%3AgreekLit%3Atlg0003.tlg001.1st1K-eng2/chapter%3A1.98/",
  "https://beta.perseus.tufts.edu/urn%3Acts%3AgreekLit%3Atlg0003.tlg001.perseus-eng6/chapter%3A2.37/",
  "https://classics.mit.edu/Plato/republic.html",
  "https://www.dar-al-masnavi.org/reedsong.html",
  "https://broadviewpress.com/wp-content/uploads/2015/10/Beauvoir-Sample-First-Philosophy.pdf#page=6",
  "https://ocw.mit.edu/courses/res-21g-003-learning-chinese-a-foundation-course-in-mandarin-spring-2011/pages/online-textbook/part-i-introduction-units-1-4-character-lessons-1-3/",
  "https://ocw.mit.edu/courses/res-21g-003-learning-chinese-a-foundation-course-in-mandarin-spring-2011/",
  "https://uhpress.hawaii.edu/title/leaves-of-the-banyan-tree/",
  "https://fr.wikisource.org/wiki/Les_Fleurs_du_mal_%28%C3%A9d._1857%29/Correspondances",
  "https://www.livius.org/sources/content/appian/appian-the-punic-wars/appian-the-punic-wars-20/",
  "https://kinginstitute.stanford.edu/letter-birmingham-jail",
  "https://www.attalus.org/old/diogenes10c.html",
  "https://en.wikisource.org/wiki/Leviathan_(1651)",
  "https://www.unr.edu/writing-speaking-center/writing-speaking-resources/literature-review-basics",
  "https://writingcenter.unc.edu/tips-and-tools/literature-reviews/",
  "https://openstax.org/books/university-physics-volume-2/pages/11-2-magnetic-fields-and-lines",
  "https://openstax.org/books/university-physics-volume-2/pages/11-4-magnetic-force-on-a-current-carrying-conductor",
  "https://classics.mit.edu/Epictetus/epicench.html",
  "https://fr.wikisource.org/wiki/M%C3%A9ditations_m%C3%A9taphysiques",
  "https://fr.wikisource.org/wiki/M%C3%A9tamorphoses/Livre_4",
  "https://classics.mit.edu/Aristotle/metaphysics.html",
  "https://modernrobotics.northwestern.edu/chapters/chapter2/",
  "https://modernrobotics.northwestern.edu/chapters/chapter3/",
  "https://modernrobotics.northwestern.edu/nu-gm-book-resource/13-1-wheeled-mobile-robots/",
  "https://modernrobotics.northwestern.edu/nu-gm-book-resource/13-4-odometry/",
  "https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy",
  "https://www.bankofengland.co.uk/-/media/boe/files/quarterly-bulletin/2014/money-in-the-modern-economy-an-introduction",
  "https://en.wikisource.org/wiki/Mrs._Dalloway/Section_1",
  "https://uni-tuebingen.de/en/233930",
  "https://www-archiv.fdm.uni-hamburg.de/lhn/node/32.html",
  "https://uni-tuebingen.de/en/233933",
  "https://scriptura.si/works/dostoevsky-notes-from-underground/1/",
  "https://sourcebooks.fordham.edu/source/notitiadignitatum.asp",
  "https://scholarworks.iu.edu/iuswrrest/api/core/bitstreams/2accda10-1f4d-465a-8fd9-fb3d4f88c4d8/content#page=10",
  "https://iep.utm.edu/nyaya/",
  "https://www.wisdomlib.org/hinduism/book/nyaya-sutras-of-gautama-with-commentaries/d/doc1907011.html",
  "https://fr.wikisource.org/wiki/L%E2%80%99Odyss%C3%A9e/Traduction_Leconte_de_Lisle",
  "https://homer.johnhboyer.com/odyssey/book/9/",
  "https://openstax.org/books/university-physics-volume-2/pages/9-4-ohms-law",
  "https://www.tolkienestate.com/scholarship/verlyn-flieger-on-fairy-stories/",
  "https://research.hrc.utexas.edu/fasearch/findingaid.cfm?eadid=01083",
  "https://builds.openlogicproject.org/open-logic-complete.pdf",
  "https://rpl.hds.harvard.edu/what-we-do/our-approach",
  "https://topostext.org/work/491",
  "https://plato.stanford.edu/entries/plato-ethics-shorter/",
  "https://fr.wikisource.org/wiki/Po%C3%A9sies_de_Marie_de_France_%28Roquefort%29/Lai_du_Bisclavaret",
  "https://openstax.org/books/precalculus-2e/pages/8-5-polar-form-of-complex-numbers",
  "https://classics.mit.edu/Aristotle/politics.html",
  "https://www.mesoweb.org/publications/Christenson/PopolVuh.pdf",
  "https://www.anzliterature.com/extract/50-years-of-nz-book-awards-patricia-grace/",
  "https://en.wikisource.org/wiki/Pride_and_Prejudice_%281813%29/Volume_1",
  "https://openstax.org/books/principles-economics-2e/pages/2-key-concepts-and-summary",
  "https://openstax.org/books/principles-economics-3e/pages/3-5-demand-supply-and-efficiency",
  "https://openstax.org/books/principles-economics-3e/pages/5-3-elasticity-and-pricing",
  "https://openstax.org/books/principles-economics-3e/pages/33-1-absolute-and-comparative-advantage",
  "https://openstax.org/books/principles-economics-3e/pages/11-1-corporate-mergers",
  "https://openstax.org/books/principles-economics-3e/pages/7-3-costs-in-the-short-run",
  "https://openstax.org/books/principles-economics-3e/pages/3-1-demand-supply-and-equilibrium-in-markets-for-goods-and-services",
  "https://openstax.org/books/principles-economics-3e/pages/9-2-how-a-profit-maximizing-monopoly-chooses-output-and-price",
  "https://openstax.org/books/principles-economics-3e/pages/2-1-how-individuals-make-choices-based-on-their-budget-constraint",
  "https://openstax.org/books/principles-economics-3e/pages/8-2-how-perfectly-competitive-firms-make-output-decisions",
  "https://openstax.org/books/principles-economics-3e/pages/29-1-how-the-foreign-exchange-market-works",
  "https://openstax.org/books/principles-economics-3e/pages/5-1-price-elasticity-of-demand-and-price-elasticity-of-supply",
  "https://openstax.org/books/principles-economics-3e/pages/13-3-public-goods",
  "https://openstax.org/books/principles-economics-3e/pages/12-1-the-economics-of-pollution",
  "https://openstax.org/books/principles-economics-3e/pages/30-4-using-fiscal-policy-to-fight-recession-unemployment-and-inflation",
  "https://openstax.org/books/principles-finance/pages/7-2-time-value-of-money-tvm-basics",
  "https://openstax.org/books/psychology-2e/pages/2-2-approaches-to-research",
  "https://openstax.org/books/psychology-2e/pages/3-2-cells-of-the-nervous-system",
  "https://assets.openstax.org/oscms-prodcms/media/documents/Psychology2e_WEB.pdf",
  "https://openstax.org/books/psychology-2e/pages/6-2-classical-conditioning",
  "https://openstax.org/books/psychology-2e/pages/10-4-emotion",
  "https://openstax.org/books/psychology-2e/pages/9-3-stages-of-development",
  "https://openstax.org/books/psychology-2e/pages/2-3-analyzing-findings",
  "https://openstax.org/books/psychology-2e/pages/2-4-ethics",
  "https://openstax.org/books/psychology-2e/pages/5-1-sensation-versus-perception",
  "https://openstax.org/books/psychology-2e/pages/8-1-how-memory-functions",
  "https://www.canterbury.ac.nz/about-uc/what-we-do/uc-in-the-community/exhibitions-and-collections/alexander-the-great-exhibition/the-coins-of-alexander-the-great/ptolemy-s-divine-alexander-coin",
  "https://ctext.org/zhuangzi/adjustment-of-controversies",
  "https://isac-idb-static.uchicago.edu/multimedia/88/oimp33.pdf#page=162",
  "https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits",
  "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Augustus/Res_Gestae/home.html",
  "https://plato.stanford.edu/entries/russell-paradox/",
  "https://theosislibrary.com/library/verified-rigveda-10-129",
  "https://sacred-texts.com/book/kalidasa-translations-of-shakuntala-and-other-works/act-iv-shakuntala-s-departure",
  "https://fr.wikisource.org/wiki/Sapho_%28Vivien%29/Texte_entier",
  "https://catalogue.museogalileo.it/section/ScienceOfMotion.html",
  "https://www.inf.fu-berlin.de/lehre/WS05/19616-K/materials/PopperScience.pdf#page=3",
  "https://www.klcc.org/npr-books/2009-05-17/excerpt-season-of-migration-to-the-north",
  "https://en.wikisource.org/wiki/Two_Treatises_of_Government",
  "https://classics.mit.edu/Aristotle/posterior.1.i.html",
  "https://www.sqlite.org/lang_select.html",
  "https://www.ocf.berkeley.edu/~jfkihlstrom/IntroductionWeb/sensation_supplement.htm",
  "https://plato.stanford.edu/entries/beauvoir/",
  "https://pressbooks.cuny.edu/openstaxpsychologynycctversion2ndedition/chapter/social-psychology/",
  "https://plato.stanford.edu/entries/socrates/",
  "https://depts.washington.edu/silkroad/texts/sogdlet.html",
  "https://www.newadvent.org/summa/1002.htm",
  "https://es.wikisource.org/wiki/Soneto_CXLV_-_A_su_retrato",
  "https://mediatheque.ifs.sn/index.php?id=2472&lvl=notice_display",
  "https://www.sqlite.org/foreignkeys.html",
  "https://en.cppreference.com/cpp/header/cstdint",
  "https://openstax.org/books/university-physics-volume-1/pages/12-3-stress-strain-and-elastic-modulus",
  "https://openmusictheory.github.io/syncopation.html",
  "https://www.nasa.gov/reference/5-3-product-verification/",
  "https://www.nasa.gov/reference/system-engineering-handbook-appendix/",
  "https://openstax.org/books/precalculus-2e/pages/9-1-systems-of-linear-equations-two-variables",
  "https://fr.wikisource.org/wiki/Tartuffe_ou_l%E2%80%99Imposteur/%C3%89dition_Louandre%2C_1910/Acte_IV",
  "https://www.hhs.gov/ohrp/regulations-and-policy/belmont-report/read-the-belmont-report/index.html",
  "https://www.metmuseum.org/de/essays/the-byzantine-state-under-justinian-i-justinian-the-great",
  "https://www.ursulakleguin.com/the-carrier-bag-theory-of-fiction",
  "https://openstax.org/books/calculus-volume-1/pages/5-2-the-definite-integral",
  "https://plato.stanford.edu/entries/morality-definition/",
  "https://oyc.yale.edu/history/hist-210",
  "https://books.core-econ.org/the-economy/en/index.html",
  "https://etcsl.orinst.ox.ac.uk/section4/tr4072.htm",
  "https://openstax.org/books/calculus-volume-1/pages/5-3-the-fundamental-theorem-of-calculus",
  "https://www.nga.gov/sites/default/files/migrate_images/content/dam/ngaweb/education/learning-resources/teaching-packets/pdfs/chinese-archaeology-tp.pdf#page=13",
  "https://plato.stanford.edu/entries/life-meaning/",
  "https://whc.unesco.org/en/tentativelists/6594",
  "https://openstax.org/books/chemistry-2e/pages/10-5-the-solid-state-of-matter",
  "https://classics.mit.edu/Plato/theatu.html",
  "https://fr.wikisource.org/wiki/Les_Mille_et_Une_Nuits/Le_Marchand_et_le_g%C3%A9nie",
  "https://openstax.org/books/university-physics-volume-1/pages/10-6-torque",
  "https://www.nbi.dk/~petersen/Teaching/ML2025/Week1/ML2025_TrainValidTest_CrossValidation.pdf",
  "https://openstax.org/books/precalculus-2e/pages/5-2-unit-circle-sine-and-cosine-functions",
  "https://docs.python.org/3/library/unittest.html",
  "https://openstax.org/books/university-physics-volume-1/pages/6-summary",
  "https://openstax.org/books/university-physics-volume-1/pages/8-summary",
  "https://openstax.org/books/university-physics-volume-1/pages/13-summary",
  "https://openstax.org/books/university-physics-volume-1/pages/14-summary",
  "https://openstax.org/books/university-physics-volume-1/pages/15-summary",
  "https://openstax.org/books/university-physics-volume-1/pages/9-summary",
  "https://openstax.org/books/university-physics-volume-1/pages/17-summary",
  "https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums",
  "https://openstax.org/books/university-physics-volume-1/pages/2-2-coordinate-systems-and-components-of-a-vector",
  "https://openstax.org/books/university-physics-volume-1/pages/3-2-instantaneous-velocity-and-speed",
  "https://openstax.org/books/university-physics-volume-1/pages/3-3-average-and-instantaneous-acceleration",
  "https://openstax.org/books/university-physics-volume-1/pages/3-4-motion-with-constant-acceleration",
  "https://openstax.org/books/university-physics-volume-1/pages/4-5-relative-motion-in-one-and-two-dimensions",
  "https://openstax.org/books/university-physics-volume-2/pages/5-summary",
  "https://openstax.org/books/university-physics-volume-2/pages/10-summary",
  "https://openstax.org/books/university-physics-volume-2/pages/9-summary",
  "https://openstax.org/books/university-physics-volume-2/pages/11-summary",
  "https://openstax.org/books/university-physics-volume-2/pages/13-summary",
  "https://openstax.org/books/university-physics-volume-2/pages/16-summary",
  "https://openstax.org/books/university-physics-volume-2/pages/7-summary",
  "https://openstax.org/books/university-physics-volume-2/pages/3-summary",
  "https://openstax.org/books/university-physics-volume-2/pages/4-summary",
  "https://openstax.org/books/university-physics-volume-2/pages/1-summary",
  "https://openstax.org/books/university-physics-volume-2/pages/2-summary",
  "https://openstax.org/books/university-physics-volume-3/pages/4-summary",
  "https://openstax.org/books/university-physics-volume-3/pages/3-summary",
  "https://openstax.org/books/university-physics-volume-3/pages/7-summary",
  "https://openstax.org/books/university-physics-volume-3/pages/2-summary",
  "https://openstax.org/books/university-physics-volume-3/pages/6-summary",
  "https://openstax.org/books/university-physics-volume-3/pages/10-summary",
  "https://openstax.org/books/university-physics-volume-3/pages/1-summary",
  "https://openstax.org/books/university-physics-volume-3/pages/5-summary",
  "https://openstax.org/books/university-physics-volume-1/pages/4-4-uniform-circular-motion",
  "https://openstax.org/books/university-physics-volume-1/pages/7-1-work",
  "https://openstax.org/books/university-physics-volume-1/pages/8-1-potential-energy-of-a-system",
  "https://openstax.org/books/university-physics-volume-1/pages/8-3-conservation-of-energy",
  "https://openstax.org/books/university-physics-volume-1/pages/7-4-power",
  "https://openstax.org/books/university-physics-volume-1/pages/16-summary",
  "https://openstax.org/books/university-physics-volume-1/pages/5-3-newtons-second-law",
  "https://openstax.org/books/university-physics-volume-1/pages/7-3-work-energy-theorem",
  "https://openstax.org/books/university-physics-volume-2/pages/10-1-electromotive-force",
  "https://openstax.org/books/university-physics-volume-2/pages/9-5-electrical-energy-and-power",
  "https://openstax.org/books/university-physics-volume-3/pages/5-3-time-dilation",
  "https://ocw.u-tokyo.ac.jp/about/",
  "https://heritage.iitk.ac.in/VRAM/section/868/read",
  "https://sacred-texts.com/hin/m03/m03311.htm",
  "https://openstax.org/books/world-history-volume-1/pages/5-4-vedic-india-to-the-fall-of-the-maurya-empire",
  "https://www.st.com/resource/en/datasheet/vl53l0x.pdf",
  "https://plato.stanford.edu/entries/well-being/",
  "https://doi.org/10.2307/279653",
  "https://openstax.org/books/university-physics-volume-1/pages/10-8-work-and-power-for-rotational-motion",
  "https://www.arch.cam.ac.uk/prospective-students/undergraduates/course-structure-1",
  "https://ctext.org/xunzi/xing-e",
  "https://zh.wikisource.org/wiki/%E6%98%A5%E6%9C%9B",
  "https://zh.wikisource.org/wiki/%E7%8B%82%E4%BA%BA%E6%97%A5%E8%A8%98",
  "https://www.npm.gov.tw/Exhibition-Content.aspx?l=1&sno=04006182",
  "https://zh.wikisource.org/wiki/%E9%9D%9C%E5%A4%9C%E6%80%9D",
  "https://parcsnationaux.fr/explorer-comprendre/flore/herbier-de-posidonie",
  "https://www.noaa.gov/education/resource-collections/marine-life/coral-reef-ecosystems",
  "https://oceanservice.noaa.gov/education/tutorial_estuaries/est07_adaptations.html",
  "https://oceanservice.noaa.gov/facts/tide-pool.html",
  "https://sanctuaries.noaa.gov/visit/ecosystems/kelpdesc.html",
  "https://nsidc.org/learn/parts-cryosphere/sea-ice/why-sea-ice-matters",
  "https://science.nasa.gov/earth/earth-observatory/ocean-crossroads-49492/",
  "https://oceanexplorer.noaa.gov/ocean-fact/photochemo/",
  "https://heritage.iitk.ac.in/VRAM/2.19.2",
  "https://sanskritdocuments.org/sites/valmikiramayan/ayodhya/sarga19/ayodhyaroman19.htm",
  "https://www.gutenberg.org/cache/epub/16659/pg16659-images.html",
  "https://www.litcharts.com/lit/death-and-the-king-s-horseman/summary",
  "https://www.gutenberg.org/cache/epub/9603/pg9603-images.html",
  "https://cdn.penguin.co.uk/dam-assets/books/9780099511656/9780099511656-sample.pdf#page=28",
]) documentTiers.set(address,1);
// Recherche
for(const address of [
  "https://www.sciencedirect.com/science/article/pii/S0305440310003171",
  "https://pubmed.ncbi.nlm.nih.gov/24136960/",
  "https://doi.org/10.1126/science.1188021",
  "https://doi.org/10.1038/nature00879",
  "https://pubmed.ncbi.nlm.nih.gov/40721213/",
  "https://doi.org/10.1038/s41586-021-04275-8",
  "https://pubmed.ncbi.nlm.nih.gov/30237355/",
  "https://omphale.arthistory.wisc.edu/pdf/Sardis_M2.pdf#page=47",
  "https://doi.org/10.1038/s41586-018-0166-3",
  "https://pmc.ncbi.nlm.nih.gov/articles/PMC6601267/",
  "https://www.ancientportsantiques.com/wp-content/uploads/Documents/PLACES/IndOc-Gulf/IndianOcean-Ray2016.pdf#page=67",
  "https://www.bipm.org/fr/publications/si-brochure",
  "https://www.nature.com/articles/s41562-016-0043",
  "https://stratigraphy.org/chart/?language=fr",
  "https://www.nih.gov/health-information/nih-clinical-research-trials-you/basics",
  "https://www.oecd.org/content/dam/oecd/en/publications/reports/2020/11/co2-emissions-embodied-in-international-trade-and-domestic-final-demand_6985df25/8f2963b8-en.pdf#page=3",
  "https://www.usgs.gov/publications/comment-earliest-modern-humans-outside-africa",
  "https://pmc.ncbi.nlm.nih.gov/articles/PMC4434765/",
  "https://www.frontiersin.org/journals/ecology-and-evolution/articles/10.3389/fevo.2022.951047/full",
  "https://turingarchive.kings.cam.ac.uk/publications-lectures-and-talks-amtb/amt-b-9",
  "https://pmc.ncbi.nlm.nih.gov/articles/PMC4035951/",
  "https://doi.org/10.1073/pnas.1308937110",
  "https://pmc.ncbi.nlm.nih.gov/articles/PMC4522775/",
  "https://resources.metmuseum.org/resources/metpublications/pdf/Cultural_Convergence_in_the_Northern_Qi_Period_A_Flamboyant_Chinese_Ceramic_Container_a_research.pdf#page=11",
  "https://doi.org/10.5066/P9E36U4B",
  "https://citeseerx.ist.psu.edu/document?doi=243f13b865449cd85b67d60a49f6c30d76b7e3bb&repid=rep1&type=pdf#page=1",
  "https://doi.org/10.1073/pnas.1704304114",
  "https://docs.nlr.gov/docs/fy09osti/38060.pdf",
  "https://www.cambridge.org/core/books/abs/cambridge-world-history/different-cities-jennejeno-and-african-urbanism/4CDCE74CCE3A6D89C52A283B518F579F",
  "https://pubmed.ncbi.nlm.nih.gov/16719566/",
  "https://pubmed.ncbi.nlm.nih.gov/7972591/",
  "https://pmc.ncbi.nlm.nih.gov/articles/PMC3127884/",
  "https://zonacaral.gob.pe/wp-content/uploads/2025/12/Nayra_kunan_pacha.pdf#page=52",
  "https://riull.ull.es/xmlui/bitstream/handle/915/22334/Laguna%20_47%20%282020%29_07.pdf?sequence=1",
  "https://pubmed.ncbi.nlm.nih.gov/26315443/",
  "https://pubmed.ncbi.nlm.nih.gov/25999516/",
  "https://physics.nist.gov/cuu/Uncertainty/typea.html",
  "https://congresoarqueologia.cultura.gob.pe/sites/default/files/acta/archivos/CNA%20IV%20%282%29.%20Vol%20I%20Baja.pdf#page=37",
  "https://www.harappa.com/sites/default/files/pdf/Kenoyer1989_Excavation%20at%20Harappa-1988.pdf#page=53",
  "https://historicengland.org.uk/content/docs/research/historic-england-archaeological-recording-manual-2018/#page=29",
  "https://ignca.gov.in/Asi_data/80282.pdf#page=49",
  "https://doi.org/10.1017/S0003581500035460",
  "https://isac-idb-static.uchicago.edu/multimedia/708/oine3.pdf#page=146",
  "https://pubmed.ncbi.nlm.nih.gov/29102072/",
  "https://www.antiquity.ac.uk/projgall/kahlheber316",
  "https://pubmed.ncbi.nlm.nih.gov/40570118/",
  "https://pmc.ncbi.nlm.nih.gov/articles/PMC3387054/",
  "https://doi.org/10.1017/S0959774311000023",
  "https://www.saa.org/common/Uploaded%20files/saadocs/CareerPractice/SAA%20Statements%20and%20Guidelines/saa-gtf-statement-on-deep-testing-and-qualifications-for-geoarchaeologists-07mar25.pdf",
  "https://doi.org/10.59161/JCGM100-2008F",
  "https://ligo.org/detections/gw150914/",
  "https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-15",
  "https://www.degruyterbrill.com/document/doi/10.1515/9783111323664-005/pdf?licenseType=open-access#page=13",
  "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0048769",
  "https://www.nature.com/articles/nature22968",
  "https://pubmed.ncbi.nlm.nih.gov/27035951/",
  "https://www.usgs.gov/publications/independent-age-estimates-resolve-controversy-ancient-human-footprints-white-sands",
  "https://ignca.gov.in/Asi_data/67068.pdf#page=126",
  "https://ec.europa.eu/eurostat/web/products-euro-indicators/w/2-24022025-ap",
  "https://committee.iso.org/cms/live/live/en/sites/isoorg/contents/data/standard/06/40/64007.html",
  "https://lugares.inah.gob.mx/es/node/5854",
  "https://doi.org/10.1177/016146811912101102",
  "https://www.sciencedirect.com/science/article/pii/S0047248422001099",
  "https://dcpune.ac.in/pdf/II.%20M.A.%20in%20A.%20I.%20H.%20C.%20and%20Archaeology%20Course%20Structure.pdf",
  "https://echo.mpiwg-berlin.mpg.de/content/scientific_revolution.html",
  "https://pubmed.ncbi.nlm.nih.gov/31873658/",
  "https://www.nature.com/articles/s43247-026-03631-8",
  "https://www.harappa.com/sites/default/files/pdf/Kenoyer%202010%20Measuring%20the%20Harappan%20World.pdf#page=10",
  "https://www.bipm.org/fr/publications/mises-en-pratique/",
  "https://www.cambridge.org/core/journals/cambridge-archaeological-journal/article/abs/mohenjodaros-small-public-structures-heterarchy-collective-action-and-a-revisitation-of-old-interpretations-with-gis-and-3d-modelling/116AF42E0BD599B308A173C39BB12AC2",
  "https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf",
  "https://doi.org/10.1086/658860",
  "https://www.nature.com/articles/35084005",
  "https://doi.org/10.1038/nature22336",
  "https://arxiv.org/abs/1602.03837",
  "https://doi.org/10.1073/pnas.181335398",
  "https://researchportalplus.anu.edu.au/en/publications/origins-of-agriculture-at-kuk-swamp-in-the-highlands-of-new-guine/",
  "https://isac-assets.s3.amazonaws.com/isac-publications/oip92.pdf?VersionId=HIV2PmEg6wUdJiezNm14oYKRp4wjAUJ0#page=384",
  "https://ignca.gov.in/Asi_data/44290.pdf#page=24",
  "https://manybabies.org/MB1/",
  "https://doi.org/10.1177/2515245919900809",
  "https://doi.org/10.4000/ebisu.1103",
  "https://historicengland.org.uk/images-books/publications/radiocarbon-dating-chronological-modelling/radiocarbon-dating/",
  "https://doi.org/10.1017/S0079497X00001195",
  "https://doi.org/10.1017/S007543581300004X",
  "https://pepite-depot.univ-lille.fr/LIBRE/EDSHS/2023/2023ULILH022.pdf",
  "https://www.npm.gov.tw/Exhibition-Content.aspx?l=2&sno=04006182",
  "https://www.nationalacademies.org/read/25303/chapter/6",
  "https://www.cnrs.fr/fr/le-cnrs/responsabilites/responsabilite-de-recherche",
  "https://openresearch-repository.anu.edu.au/items/268d20bb-998e-45e7-8e46-16661e113ddd",
  "https://www.nature.com/articles/s43247-026-03518-8",
  "https://pubs.usgs.gov/publication/1007935",
  "https://www.persee.fr/doc/paleo_0153-9345_1991_num_17_1_4538",
  "https://whc.unesco.org/document/169033#page=85",
  "https://www.mesoweb.com/stuart/notes/Tikal.pdf#page=1",
  "https://www.testingstandards.net/open-access-files.html",
  "https://pmc.ncbi.nlm.nih.gov/articles/PMC2664021/",
  "https://documents1.worldbank.org/curated/en/633201468003009411/pdf/Structural-transformation-and-rural-change-revisited-challenges-for-late-developing-countries-in-a-globalizing-world.pdf",
  "https://eng.libretexts.org/Bookshelves/Mechanical_Engineering/System_Design_for_Uncertainty_(Hover_and_Triantafyllou)/11%3A_Control_Fundamentals/11.06%3A_PID_Controllers",
  "https://quaternary.stratigraphy.org/charts",
  "https://www.nist.gov/pml/nist-technical-note-1297",
  "https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-3-type-evaluation-standard-uncertainty",
  "https://doi.org/10.1111/j.1467-9280.2006.01693.x",
  "https://doi.org/10.1038/nature22335",
  "https://doi.org/10.1038/nature11128",
  "https://www.cambridge.org/core/books/abs/bureaucracy-of-han-times/preface/C85EE6FB5D6DEDB59AC3006FBD3ABDF4",
  "https://learninglab.psych.purdue.edu/downloads/2008/2008_Karpicke_Roediger_Science.pdf",
  "https://pubmed.ncbi.nlm.nih.gov/18276894/",
  "https://pmc.ncbi.nlm.nih.gov/articles/PMC2664064/",
  "https://sites.stat.columbia.edu/gelman/surveys.course/GelmanStern2006.pdf",
  "https://pubmed.ncbi.nlm.nih.gov/19299619/",
  "https://pubmed.ncbi.nlm.nih.gov/29371468/",
  "https://doi.org/10.1038/s41586-018-0455-x",
  "https://doi.org/10.1017/RDC.2020.41",
  "https://doi.org/10.1002/xrs.2651",
  "https://pubmed.ncbi.nlm.nih.gov/24220629/",
  "https://www.nature.com/articles/nature14668",
  "https://www.journals.uchicago.edu/doi/full/10.1086/659307",
  "https://doi.org/10.1017/S0041977X23000228",
  "https://www.kerma.ch/documents/Publications_PDF/Honegger_Sudan%26Nubia_PreKerma.pdf#page=2",
  "https://pubmed.ncbi.nlm.nih.gov/29531091/",
  "https://academic.oup.com/book/33632/chapter-abstract/288152909",
  "https://pubmed.ncbi.nlm.nih.gov/24502668/",
  "https://doi.org/10.1017/S0140525X0999152X",
  "https://www.cambridge.org/core/books/politics-of-the-past-in-early-china/time-out-of-joint/64EA64CE425951C77D90340A7F5AE534",
  "https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-5-combined-standard-uncertainty",
  "https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-6-expanded-uncertainty",
  "https://pmc.ncbi.nlm.nih.gov/articles/PMC6112744/",
  "https://databank.worldbank.org/id/94b87a54",
  "https://marinespecies.org/about.php",
  "https://pubmed.ncbi.nlm.nih.gov/17175019/",
  "https://www.nature.com/articles/s41598-021-98239-7",
  "https://www.usgs.gov/publications/differential-rates-vertical-accretion-and-elevation-change-among-aerial-root-types",
  "https://www.journals.uchicago.edu/doi/10.2307/1543615",
  "https://onlinelibrary.wiley.com/doi/10.1111/ele.14064",
  "https://www.bas.ac.uk/data/our-data/publication/circumpolar-patterns-in-antarctic-krill-larval-recruitment-an-environmentally-driven-model/",
  "https://pubmed.ncbi.nlm.nih.gov/22767922/",
  "https://www.sciencedirect.com/science/article/pii/S0967064519302395",
  "https://doi.org/10.25145/j.laguna.2020.47.07",
]) documentTiers.set(address,2);
function documentTier(url){
 return documentTiers.get(url)??1;
}

function readingBadge(url){
 return '<strong class="reading-badge">'+documentLevels[documentTier(url)]+'</strong> ';
}
function readingGroups(sources,render){
 const groups=documentLevels.map(()=>[]);
 sources.forEach((source,index)=>groups[documentTier(source.url??source[3])].push(render(source,index)));
 const hints=['Découvrir la notion','Approfondir le cours','Examiner les preuves et les méthodes'];
 return '<div class="reading-set"><p data-reading-note hidden></p>'+groups.map((rows,i)=>rows.length?
  `<details class="reading-group" data-reading-tier="${i}" open><summary>${documentLevels[i]} · ${rows.length}</summary><p>${hints[i]}</p><ol>${rows.join('')}</ol></details>`:'').join('')+'</div>';
}

function libraryCatalog(){
 const records=new Map();
 function add(resource,link){
  if(typeof resource.url!=='string'||!/^https?:\/\//i.test(resource.url))return;
  const key=resource.url;
  if(!records.has(key))records.set(key,{...resource,links:[]});
  const item=records.get(key);
  if(link&&!item.links.some(x=>x.courseKey===link.courseKey&&x.lessonId===link.lessonId))item.links.push(link);
 }
 const courses=allStudyCourses();
 for(const resource of [...campusResources,...libraryAdditions]){
  const course=courses.find(x=>x.key===resource.courseKey),lesson=course?.lessons.find(x=>x.id===resource.lessonId);
  add({...resource,theme:libraryTheme(resource)},lesson?{courseKey:course.key,lessonId:lesson.id,title:lesson.title,discipline:course.title,year:course.year||1}:null);
 }
 for(const course of courses)for(const lesson of course.lessons)for(const [author,title,year,url,evidence,language,consulted] of lesson.sources||[]){
  const reference = historyReference(url);
  add({author,title,year,url,evidence,language:language||'Non renseignée',region:'Non renseignée',level:'Non renseigné',access:consulted?'Consultation du '+consulted:'Accès à vérifier',rights:consulted?'Lien vers la ressource originale':'Droits à vérifier',theme:libraryTheme({courseKey:course.key})},{courseKey:course.key,lessonId:lesson.id,title:lesson.title,discipline:course.title,year:course.year||1});
  if(reference && records.has(url)) Object.assign(records.get(url),reference);
 }
 return [...records.values()].map(item=>({...item,readingLevel:documentLevels[documentTier(item.url)],type:item.type||(/programme|descriptif/i.test(item.access)?'Programme':/simulation/i.test(item.access)?'Simulation':/vidéo|conférence/i.test(item.access)?'Conférence':'Non classé')})).sort((a,b)=>a.title.localeCompare(b.title,'fr'));
}
function showCampusLibrary(){
 const resources=libraryCatalog();
 const filters=[['theme','Thème'],['region','Région'],['language','Langue'],['type','Type'],['level','Niveau d’origine'],['access','Accès'],['author','Auteur / organisme'],['discipline','Discipline'],['year','Année du cursus'],['status','Ma bibliothèque']];
 const values=(r,key)=>key==='discipline'?r.links.map(x=>x.discipline):key==='year'?r.links.map(x=>String(x.year)):key==='status'?[S.libraryShelf?.[r.url]||'none']:[String(r[key]||'Non renseigné')];
 v.innerHTML='<h2>Bibliothèque scientifique</h2><p>Références des cours et catalogues universitaires. Choisis un niveau de lecture ou explore toutes les références.</p><label>Rechercher <input type="search" id="library-search" placeholder="Titre, auteur, notion…"></label><details><summary>Filtres du catalogue</summary><div class="library-filters"></div></details><p role="status" id="library-count"></p><button id="library-export">Exporter toutes les références filtrées</button><div id="library-records"></div><div class="library-pages"><button id="library-prev">Précédent</button> <span id="library-page" role="status"></span> <button id="library-next">Suivant</button></div>';
 const controls=v.querySelector('.library-filters'),search=v.querySelector('#library-search'),list=v.querySelector('#library-records');
 const statusLabels={none:'Non enregistré',saved:'Favori',reading:'En cours',read:'Lu'};
 const picks=filters.map(([key,label])=>{
  const wrap=document.createElement('label'),select=document.createElement('select');wrap.textContent=label+' ';wrap.append(select);controls.append(wrap);
  const all=document.createElement('option');all.value='';all.textContent='Tous';select.append(all);
  const options=key==='status'?Object.keys(statusLabels):[...new Set(resources.flatMap(r=>values(r,key)))].sort((a,b)=>a.localeCompare(b,'fr'));
  options.forEach(value=>{const option=document.createElement('option');option.value=value;option.textContent=key==='status'?statusLabels[value]:value;select.append(option);});
  select.dataset.libraryFilter=key;select.onchange=resetPage;return {key,select};
 });
 const levels=document.createElement('div');
 levels.className='au-library-quick reading-filter';
 levels.setAttribute('role','group');
 levels.setAttribute('aria-label','Niveau de lecture');
 search.closest('label').before(levels);
 let selectedLevel='';
 for(const value of ['',...documentLevels]){
   const button=document.createElement('button');
   button.type='button';
   button.textContent=value||'Tous';
   button.setAttribute('aria-pressed',String(!value));
   button.onclick=()=>{
     selectedLevel=value;
     for(const other of levels.children)other.setAttribute('aria-pressed',String(other===button));
     resetPage();
   };
   levels.append(button);
 }
 let matches=[],page=0;
 const pageSize=20;
 function resetPage(){page=0;draw();}
 const disciplineFilter=picks.find(p=>p.key==='discipline').select;
 const prev=v.querySelector('#library-prev'),next=v.querySelector('#library-next');
 prev.onclick=()=>{page--;draw();};next.onclick=()=>{page++;draw();};
 function draw(){
  const terms=searchableText(search.value.trim()).split(/\s+/).filter(Boolean);
  matches=resources.filter(r=>(!selectedLevel||r.readingLevel===selectedLevel)&&picks.every(({key,select})=>!select.value||values(r,key).includes(select.value))&&terms.every(t=>searchableText([r.title,r.author,r.evidence,r.theme,...r.links.map(x=>x.title+' '+x.discipline)].join(' ')).includes(t)));
  controls.closest('details').querySelector('summary').textContent='Filtres du catalogue'+(disciplineFilter.value?' · '+disciplineFilter.value:'');
  v.querySelector('#library-count').textContent=matches.length+' références sur '+resources.length;
  list.replaceChildren();
  const pages=Math.ceil(matches.length/pageSize);
  page=Math.max(0,Math.min(page,pages-1));
  prev.disabled=page===0;next.disabled=page+1>=pages;
  v.querySelector('#library-page').textContent=pages?'Page '+(page+1)+' / '+pages:'Aucune référence';
  matches.slice(page*pageSize,(page+1)*pageSize).forEach(r=>{
   const card=document.createElement('article');card.className='card library-record';
   const badge=document.createElement('strong');badge.className='reading-badge';badge.textContent=r.readingLevel;card.append(badge);
   const h=document.createElement('h3'),a=document.createElement('a');a.href=r.readUrl||r.url;a.target='_blank';a.rel='noopener';a.textContent=r.title;h.append(a);card.append(h);
   for(const line of [[r.author,r.year,r.language,r.region,r.type,r.level].filter(Boolean).join(' · '),r.evidence,[r.access,r.rights,r.consulted?'Consulté le '+r.consulted:'Date de consultation non renseignée'].filter(Boolean).join(' · ')]){
    const p=document.createElement('p');p.textContent=line||'';card.append(p);
   }
   const label=document.createElement('label'),select=document.createElement('select');label.textContent='Ma lecture ';label.append(select);
   Object.entries(statusLabels).forEach(([value,text])=>{const option=document.createElement('option');option.value=value;option.textContent=text;select.append(option);});
   select.value=S.libraryShelf?.[r.url]||'none';
   select.onchange=()=>{S.libraryShelf??={};if(select.value==='none')delete S.libraryShelf[r.url];else S.libraryShelf[r.url]=select.value;save();draw();};card.append(label);
   const links=document.createElement('details');const summary=document.createElement('summary');summary.textContent='Leçons associées ('+r.links.length+')';links.append(summary);
   r.links.forEach(link=>{const button=document.createElement('button');button.type='button';button.className='title-action';button.textContent=link.title;button.onclick=()=>spaceLesson(link.courseKey,link.lessonId);links.append(button);});card.append(links);list.append(card);
  });
 }
 search.oninput=resetPage;
 const quick=document.createElement('div');quick.className='au-library-quick';quick.setAttribute('role','group');quick.setAttribute('aria-label','Ma bibliothèque');
 const shelf=picks.find(p=>p.key==='status').select;
 for(const [value,label] of [['','Catalogue'],['saved','Favoris'],['reading','En cours'],['read','Lus']]){
   const button=document.createElement('button');button.type='button';button.textContent=label;button.dataset.shelf=value;
   button.onclick=()=>{shelf.value=value;shelf.dispatchEvent(new Event('change'));};quick.append(button);
 }
 const sync=()=>quick.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.shelf===shelf.value)));
 shelf.addEventListener('change',sync);sync();search.closest('label').after(quick);
 v.querySelector('#library-export').onclick=()=>{
  const text=matches.map(r=>[r.readingLevel,r.author,r.year,r.title,r.readUrl||r.url,r.access,r.rights].filter(Boolean).join(' · ')).join('\n\n');
  const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='academia-bibliographie.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 };
 draw();
}

function validReviews(reviews) {
  return reviews===undefined || Boolean(reviews && typeof reviews==='object' && !Array.isArray(reviews) &&
    Object.values(reviews).every(entry=>entry && /^\d{4}-\d{2}-\d{2}$/.test(entry.date) &&
      /^\d{4}-\d{2}-\d{2}$/.test(entry.last) && Number.isInteger(entry.step) && entry.step>=0 && entry.step<=4 && (entry.due===undefined || /^\d{4}-\d{2}-\d{2}$/.test(entry.due)) &&
      typeof entry.correct==='boolean'));
}

/* Bureau étudiant : temps déclaré, sans surveillance ni service externe. */
function validStudyMinutes(value) {
  return value === undefined || Boolean(value && typeof value==='object' && !Array.isArray(value) &&
    Object.entries(value).every(([day,minutes])=>/^\d{4}-\d{2}-\d{2}$/.test(day) && Number.isInteger(minutes) && minutes>=0 && minutes<=1440));
}
function studentWeek(date=new Date()) {
  const monday=new Date(date); monday.setDate(monday.getDate()-(monday.getDay()+6)%7);
  return Array.from({length:7},(_,i)=>{const day=new Date(monday);day.setDate(day.getDate()+i);return localStudyDate(day);});
}
function studentDesk() {
  const today=localStudyDate(), week=studentWeek();
  const log=validStudyMinutes(S.studyMinutes)?(S.studyMinutes||{}):{};
  const minutes=week.filter(day=>day<=today).reduce((sum,day)=>sum+(log[day]||0),0);
  const target=S.hours*60;
  const due=allStudyCourses().flatMap(course=>course.lessons.map((lesson,index)=>({course,lesson,index,review:S.reviews?.[lessonProgressKey(course.key,lesson.id)]}))).filter(item=>curriculumAllows(item.course.key,item.lesson.id)&&item.review&&reviewDue(item.review));
  due.sort((a,b)=>Number(a.review.correct)-Number(b.review.correct)||a.review.date.localeCompare(b.review.date));
  v.innerHTML=`<div class="au-desk"><div class="au-desk-heading"><h2 class="student-greeting">${studentDisplayName()?'Bonjour, '+e(studentDisplayName()):'Bonjour et bienvenue'}</h2><p class="session-label">${e(new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}))}</p></div><div class="au-desk-grid"><div class="au-desk-main">
  ${guidedJourneyCard()}
  ${studentSessionCard()}</div><div class="au-desk-side">
  <section class="card"><h3>Révisions prioritaires · ${due.length}</h3>
  ${due.length?due.slice(0,3).map((item,i)=>`<h4><button class="title-action" data-desk-review="${i}">${e(item.lesson.title)}</button></h4><p>${e(item.course.title)}</p>`).join(''):'<p>Aucune révision à échéance.</p>'}
  ${due.length>3?'<button data-campus-click="go|13">Toutes les révisions</button>':''}</section>
  <section class="card"><h3>Ma semaine</h3><label>Rythme <select id="desk-hours">${[3,6,10].map(h=>`<option value="${h}" ${S.hours===h?'selected':''}>${h} h / semaine</option>`).join('')}</select></label>
  <p>${minutes} / ${target} minutes étudiées</p><progress aria-label="Temps déclaré cette semaine" value="${Math.min(minutes,target)}" max="${target}"></progress>
  <form id="desk-time"><label for="desk-minutes">Temps total étudié aujourd’hui (minutes)</label><input id="desk-minutes" type="number" min="0" max="1440" step="1" required value="${log[today]||0}"><button>Enregistrer</button><p role="status"></p></form>
  <details><summary>Planning de la semaine</summary><p>Répartis librement tes ${target} minutes. Priorité aux révisions à échéance, puis à la prochaine leçon.</p><ol>${week.map(day=>`<li>${e(day)} · ${log[day]||0} min déclarées</li>`).join('')}</ol><button data-campus-click="showSpace|Planning">Calendrier du campus</button></details></section>
  </div></div><details class="card au-desk-links"><summary>Autres outils</summary><div class="au-desk-links-grid"><button type="button" data-campus-click="go|13">Mon suivi et mes révisions</button><button type="button" data-campus-click="go|5">Bibliothèque</button></div></details></div>`;
  const main=v.querySelector('.au-desk-main');
  main.querySelector('.next-session').after(studentTodayPanel());
  if(!S.studentProfile)v.querySelector('.au-desk-heading').after(profileNameForm({onboarding:true}));
  const session=v.querySelector('#desk-session');
  if(session)session.onclick=()=>showStudySession(session.dataset.sessionKey,Number(session.dataset.sessionMinutes));
  const inquiryDue=a1InquiryDashboard();
  if(inquiryDue){v.querySelector('.au-desk-side').insertAdjacentHTML('afterbegin',inquiryDue);bindA1InquiryDashboard(v);}
  const physicsDue=physicsPracticeList({dueOnly:true});
  if(physicsDue){v.querySelector('.au-desk-side').insertAdjacentHTML('afterbegin',physicsDue);bindPhysicsPracticeList(v);}
  v.append(memoryPanel(),bookmarkPanel(),glossaryPanel());
  v.querySelectorAll('[data-desk-review]').forEach(button=>button.onclick=()=>{const item=due[Number(button.dataset.deskReview)];showQuickReview(item.course,item.index);});
  v.querySelector('#desk-hours').onchange=event=>{S.hours=Number(event.target.value);save();studentDesk();};
  v.querySelector('#desk-time').onsubmit=event=>{event.preventDefault();const n=Number(v.querySelector('#desk-minutes').value);if(!Number.isInteger(n)||n<0||n>1440)return;const next={...S,studyMinutes:{...log,[today]:n}};try{persistCampusState(next);S=next;studentDesk();v.querySelector('#desk-time [role="status"]').textContent='Temps enregistré.';}catch{v.querySelector('#desk-time [role="status"]').textContent='Enregistrement impossible.';}};
}

function validMemoryCards(cards){
 return cards===undefined||Array.isArray(cards)&&cards.length<=5000&&cards.every(c=>c&&typeof c.question==='string'&&c.question.length<=2000&&typeof c.answer==='string'&&c.answer.length<=10000&&validReviews(c.review?{card:c.review}:undefined));
}
function memoryPanel(){
 const panel=document.createElement('section');panel.className='card';
 const entries=allStudyCourses().flatMap(course=>course.lessons.map((lesson,index)=>({course,lesson,index,review:S.reviews?.[lessonProgressKey(course.key,lesson.id)]}))).filter(x=>x.review);
 const cards=validMemoryCards(S.memoryCards)?S.memoryCards||[]:[];
 const due=entries.filter(x=>reviewDue(x.review)).sort((a,b)=>Number(a.review.correct)-Number(b.review.correct)||reviewDate(a.review).localeCompare(reviewDate(b.review)));
 const personal=cards.filter(x=>!x.review||reviewDue(x.review));
 const lessonCards=typeof builtinStudyCards==='function'?builtinStudyCards():[];
 const mathCards=typeof mathFoundationCards==='function'?mathFoundationLessons.flatMap(mathFoundationCards):[];
 const builtin=[...lessonCards,...mathCards].map(x=>({...x,review:S.reviews?.[x.key]}));
 const builtinDue=builtin.filter(x=>x.review&&reviewDue(x.review));
 panel.innerHTML=`<h3>Mémoire adaptative</h3><p>${due.length+personal.length+builtinDue.length} rappels à faire · ${entries.filter(x=>!x.review.correct).length} notions fragiles (dernier quiz incorrect)</p><details><summary>Calendrier des rappels</summary><ul>${entries.slice().sort((a,b)=>reviewDate(a.review).localeCompare(reviewDate(b.review))).map(x=>`<li>${e(reviewDate(x.review))} · ${e(x.lesson.title)} · niveau ${x.review.step+1}/5</li>`).join('')}${builtin.filter(x=>x.review).map(x=>`<li>${e(reviewDate(x.review))} · ${e(x.question)} · niveau ${x.review.step+1}/5</li>`).join('')}${cards.map(x=>`<li>${e(x.review?reviewDate(x.review):localStudyDate())} · ${e(x.question)}</li>`).join('')}</ul></details><div data-memory-session></div><details><summary>Créer une carte personnelle</summary><form><label>Question<textarea name="question" required maxlength="2000"></textarea></label><label>Réponse<textarea name="answer" required maxlength="10000"></textarea></label><label>Depuis mes annotations <select data-annotation><option value="">Choisir une annotation</option></select></label><button>Ajouter la carte</button></form></details><details><summary>Mes cartes personnelles</summary><div data-personal></div></details><p><small>Les niveaux sont des repères de rappel, pas une mesure de maîtrise globale. Intervalles heuristiques inspirés du rappel actif et de la pratique espacée : <a target="_blank" rel="noopener" href="https://pubmed.ncbi.nlm.nih.gov/26173288/">Dunlosky et al., 2013</a>.</small></p>`;
 const form=panel.querySelector('form'),select=panel.querySelector('[data-annotation]');
 const annotations=Object.entries(S.readingTools?.marks||{}).filter(([,m])=>typeof m.note==='string'&&m.note.trim());
 annotations.forEach(([key,m],i)=>{const option=document.createElement('option');option.value=String(i);option.textContent=key+' · '+m.note.slice(0,60);select.append(option);});
 select.onchange=()=>{if(select.value!=='')form.elements.answer.value=annotations[Number(select.value)][1].note;};
 form.onsubmit=event=>{event.preventDefault();const question=form.elements.question.value.trim(),answer=form.elements.answer.value.trim();if(!question||!answer||cards.length>=5000)return;S.memoryCards=[...cards,{question,answer}];save();panel.replaceWith(memoryPanel());};
 cards.forEach((card,i)=>{const row=document.createElement('p');row.textContent=card.question+' ';const remove=document.createElement('button');remove.type='button';remove.textContent='Supprimer';remove.onclick=()=>{if(!confirm('Supprimer cette carte ?'))return;S.memoryCards=cards.filter((_,n)=>n!==i);save();panel.replaceWith(memoryPanel());};row.append(remove);panel.querySelector('[data-personal]').append(row);});
 const queue=[...due.map(x=>({question:x.lesson.quiz[0],answer:x.lesson.quiz[1][x.lesson.quiz[2]]+' · '+x.lesson.quiz[3],record:correct=>recordReview(x.course,x.lesson,correct)})),...builtinDue.map(x=>({question:x.question,answer:x.answer,record:correct=>{S.reviews[x.key]=nextMemoryReview(S.reviews[x.key],correct,localStudyDate());save();}})),...personal.map(x=>({question:x.question,answer:x.answer,record:correct=>{x.review=nextMemoryReview(x.review,correct,localStudyDate());S.memoryCards=cards;save();}}))];
 const session=panel.querySelector('[data-memory-session]');
 function draw(){session.replaceChildren();const x=queue[0];if(!x){session.textContent='Aucun rappel en attente.';return;}const q=document.createElement('p');q.textContent=x.question;const reveal=document.createElement('button');reveal.type='button';reveal.textContent='Afficher la réponse';session.append(q,reveal);reveal.onclick=()=>{reveal.remove();const a=document.createElement('p');a.textContent=x.answer;session.append(a);for(const correct of [false,true]){const b=document.createElement('button');b.type='button';b.textContent=correct?'Retrouvé sans aide':'À revoir';b.onclick=()=>{x.record(correct);queue.shift();draw();};session.append(b);}};}
 draw();return panel;
}

function editorialChecks(lesson){
 const sources=Array.isArray(lesson.sources)?lesson.sources:[];
 const text=[lesson.overview,...(lesson.sections||[]).map(s=>s[1]),lesson.dossier].join(' ');
 const citations=[...text.matchAll(/\[(\d+(?:, *\d+)*)\]/g)].flatMap(m=>m[1].split(',').map(Number));
 return [
 ['Objectif et prérequis',Boolean(lesson.goal&&lesson.prerequisite)],
 ['Contenu structuré',Boolean(lesson.sections?.length&&lesson.sections.every(s=>s[0]&&s[1]))],
 ['Exercice et corrigé',Boolean(lesson.activity&&lesson.correction)],
 ['Quiz et justification',Boolean(lesson.quiz?.[0]&&Array.isArray(lesson.quiz[1])&&Number.isInteger(lesson.quiz[2])&&lesson.quiz[2]>=0&&lesson.quiz[2]<lesson.quiz[1].length&&lesson.quiz[3])],
 ['Bibliographie renseignée',sources.length>0&&sources.every(s=>s[0]&&s[1]&&s[2]&&/^https?:\/\//i.test(s[3])&&s[4])],
 ['Renvois bibliographiques présents et valides',citations.length>0&&citations.every(n=>n>=1&&n<=sources.length)],
 ['Consigne de révision',Boolean(lesson.review)]
 ];
}
function editorialStatus(lesson){return editorialChecks(lesson).every(x=>x[1])?'Structure complète':'Structure à compléter';}
function showEditorialQuality(){
 const rows=allStudyCourses().flatMap(course=>course.lessons.map((lesson,index)=>({course,lesson,index,checks:editorialChecks(lesson)})));
 const complete=rows.filter(x=>x.checks.every(c=>c[1])).length;
 v.innerHTML='<h2>Qualité éditoriale et scientifique</h2><p>Contrôles automatiques de structure uniquement. Ils ne vérifient ni la vérité des affirmations, ni la pertinence des références, ni les droits, ni la disponibilité des liens.</p><section class="card"><h3>État du corpus</h3><p>'+complete+' / '+rows.length+' leçons satisfont les sept contrôles structurels.</p><progress max="'+Math.max(rows.length,1)+'" value="'+complete+'"></progress><p>Validation scientifique indépendante : non attestée dans ce registre.</p><a href="docs/controle-editorial.html">Protocole éditorial</a></section><label>Afficher <select id="editorial-filter"><option value="all">Toutes les leçons</option><option value="missing">Structures à compléter</option><option value="complete">Structures complètes</option></select></label><div id="editorial-list"></div>';
 const list=v.querySelector('#editorial-list'),filter=v.querySelector('#editorial-filter');
 function draw(){list.replaceChildren();rows.filter(x=>filter.value==='all'||(filter.value==='complete')===x.checks.every(c=>c[1])).forEach(x=>{
 const card=document.createElement('details');card.className='card';const title=document.createElement('summary');title.textContent=x.lesson.title+' · '+editorialStatus(x.lesson);card.append(title);
 const p=document.createElement('p');p.textContent=x.course.title+' · Relecture scientifique indépendante non attestée';card.append(p);
 const ul=document.createElement('ul');x.checks.forEach(([label,ok])=>{const li=document.createElement('li');li.textContent=(ok?'Présent : ':'À vérifier : ')+label;ul.append(li);});card.append(ul,academicReviewSheet(lessonProgressKey(x.course.key,x.lesson.id)));
 const button=document.createElement('button');button.textContent='Consulter la leçon';button.onclick=()=>showLesson(x.course,x.index);card.append(button);list.append(card);
 });}
 filter.onchange=draw;draw();
}

const practiceStages={
 'Séminaires':['Question et thèse','Deux arguments documentés','Objection et réponse','Synthèse et limites'],
 'Laboratoire':['Hypothèse et prédiction','Protocole et variables','Observations et résultats','Interprétation et limites'],
 'Atelier':['Objectif et contraintes','Méthode et réalisation','Vérification et corrections','Production finale'],
 'Cabinet de recherche':['Question de recherche','Sources et méthode','Analyse critique','Conclusion et limites'],
 'Projets universitaires':['Question et objectifs','Plan et sources','Réalisation et résultats','Bilan et perspectives']
};
function validPracticeProjects(value){
 return value===undefined||Array.isArray(value)&&value.length<=500&&value.every(p=>p&&typeof p.id==='string'&&p.id.length<=100&&Object.hasOwn(practiceStages,p.kind)&&typeof p.title==='string'&&p.title.length<=200&&Array.isArray(p.steps)&&p.steps.length===4&&p.steps.every(s=>typeof s==='string'&&s.length<=20000)&&['draft','finished'].includes(p.status))&&new Set(value.map(p=>p.id)).size===value.length;
}
function showPractice(name){
 v.innerHTML='<h2>Projets universitaires</h2><p>Un dossier de travail personnel, de la question initiale au bilan. Aucun résultat n’est évalué automatiquement.</p>';
 v.append(practicePanel(name));
}
function practicePanel(kind){
 const panel=document.createElement('section');panel.className='card';
 const projects=validPracticeProjects(S.practiceProjects)?S.practiceProjects||[]:[];
 panel.innerHTML='<h3>Mes dossiers de travail</h3><p>Rédige tes étapes, conserve tes preuves et indique tes limites. Les dossiers restent sur cet appareil.</p><form><label>Titre du dossier <input name="title" maxlength="200" required></label><button>Créer un dossier</button></form><div data-projects></div>';
 const form=panel.querySelector('form'),list=panel.querySelector('[data-projects]');
 function persist(next){try{persistCampusState({...S,practiceProjects:next});S.practiceProjects=next;return true;}catch{alert('Enregistrement impossible. Exporte une sauvegarde et vérifie l’espace disponible.');return false;}}
 function redraw(){panel.replaceWith(practicePanel(kind));}
 form.onsubmit=event=>{event.preventDefault();const title=form.elements.title.value.trim();if(!title||projects.length>=500)return;const id=globalThis.crypto?.randomUUID?.()||Date.now()+'-'+Math.random().toString(36).slice(2);if(persist([...projects,{id,kind,title,steps:['','','',''],status:'draft'}]))redraw();};
 projects.filter(p=>kind==='Projets universitaires'||p.kind===kind).forEach(p=>{
 const details=document.createElement('details');details.className='card practice-dossier';
 const summary=document.createElement('summary');summary.textContent=p.title+' · '+(p.status==='finished'?'Terminé (auto-déclaré)':'En cours');details.append(summary);
 const edit=document.createElement('form');const labels=practiceStages[p.kind];
 const fields=labels.map((label,i)=>{const wrap=document.createElement('label'),area=document.createElement('textarea');wrap.textContent=label;area.rows=5;area.maxLength=20000;area.value=p.steps[i];wrap.append(area);edit.append(wrap);return area;});
 const done=document.createElement('label'),check=document.createElement('input');check.type='checkbox';check.checked=p.status==='finished';done.append(check,' Dossier terminé (autoévaluation)');edit.append(done);
 const status=document.createElement('p');status.setAttribute('role','status');
 const saveButton=document.createElement('button');saveButton.textContent='Enregistrer';edit.append(saveButton,status);
 let editing=!p.steps.some(s=>s.trim());
 function answerMode(){fields.forEach(a=>a.readOnly=!editing);check.disabled=!editing;saveButton.textContent=editing?'Enregistrer':'Modifier';}
 answerMode();
 edit.onsubmit=event=>{event.preventDefault();if(!editing){editing=true;answerMode();fields[0].focus();return;}const steps=fields.map(a=>a.value);if(check.checked&&steps.some(s=>!s.trim())){status.textContent='Complète les quatre étapes avant de terminer.';return;}const next={...p,steps,status:check.checked?'finished':'draft'};if(persist((S.practiceProjects||[]).map(x=>x.id===p.id?next:x))){Object.assign(p,next);summary.textContent=p.title+' · '+(p.status==='finished'?'Terminé (auto-déclaré)':'En cours');status.textContent='Dossier enregistré.';editing=false;answerMode();}};
 const exportButton=document.createElement('button');exportButton.type='button';exportButton.textContent='Exporter le dossier enregistré';exportButton.onclick=()=>{const text=p.title+'\n'+p.kind+'\n\n'+labels.map((label,i)=>label+'\n'+p.steps[i]).join('\n\n');const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='academia-dossier.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
 const remove=document.createElement('button');remove.type='button';remove.textContent='Supprimer';remove.onclick=()=>{if(confirm('Supprimer ce dossier ?')&&persist((S.practiceProjects||[]).filter(x=>x.id!==p.id)))redraw();};
 details.append(edit,exportButton,remove);list.append(details);
 });return panel;
}

const literaryBooks=[
{id:"fable",title:"Le Loup et l’Agneau",author:"Jean de La Fontaine",access:"Texte intégral du domaine public",url:"https://fr.wikisource.org/wiki/Fables_de_La_Fontaine_%28%C3%A9d._1874%29/Le_Loup_et_l%E2%80%99Agneau",text:"La raison du plus fort est toujours la meilleure :\nNous l’allons montrer tout à l’heure.\n\nUn Agneau se désaltérait\nDans le courant d’une onde pure.\nUn Loup survient à jeun, qui cherchait aventure,\nEt que la faim en ces lieux attirait.\nQui te rend si hardi de troubler mon breuvage ?\nDit cet animal plein de rage :\nTu seras châtié de ta témérité.\nSire, répond l’Agneau, que Votre Majesté\nNe se mette pas en colère ;\nMais plutôt qu’elle considère\nQue je me vas désaltérant\nDans le courant,\nPlus de vingt pas au-dessous d’Elle,\nEt que par conséquent, en aucune façon,\nJe ne puis troubler sa boisson.\nTu la troubles, reprit cette bête cruelle,\nEt je sais que de moi tu médis l’an passé.\nComment l’aurais-je fait si je n’étais pas né ?\nReprit l’Agneau ; je tette encor ma mère.\nSi ce n’est toi, c’est donc ton frère.\nJe n’en ai point. C’est donc quelqu’un des tiens :\nCar vous ne m’épargnez guère,\nVous, vos bergers et vos chiens.\nOn me l’a dit : il faut que je me venge.\nLà-dessus, au fond des forêts\nLe Loup l’emporte et puis le mange,\nSans autre forme de procès."},
{id:"odyssee",title:"L’Odyssée",author:"Homère",access:"Chant IX intégral gratuit en français, Leconte de Lisle, édition Lemerre 1893",url:"https://fr.wikisource.org/wiki/L%E2%80%99Odyss%C3%A9e/Traduction_Leconte_de_Lisle/9"},
{id:"genji",title:"Le Dit du Genji",author:"Murasaki Shikibu",access:"Œuvre intégrale facultative ; catalogue scientifique externe",url:"https://www.metmuseum.org/met-publications/the-tale-of-genji-a-japanese-classic-illuminated"},
{id:"chevet",title:"Notes de chevet",author:"Sei Shōnagon",access:"Œuvre intégrale facultative ; rechercher une édition gratuite",url:"https://gallica.bnf.fr/"},
{id:"achebe",title:"Le Monde s’effondre",author:"Chinua Achebe",access:"Lecture facultative protégée ; emprunt possible"},
{id:"tolkien-arthur",title:"La Chute d’Arthur",author:"J.R.R. Tolkien",access:"Parcours facultatif Tolkien 2027 ; édition française, livre protégé à emprunter ou acquérir",url:"https://bourgoisediteur.fr/catalogue/la-chute-d-arthur-2/"},
{id:"tolkien-kullervo",title:"L’Histoire de Kullervo",author:"J.R.R. Tolkien",access:"Lecture essentielle de mars ; édition Verlyn Flieger, traduction Aurélien Blanchard, ISBN 9782267058482",url:"https://bourgoisediteur.fr/catalogue/lhistoire-de-kullervo-inedit/"},
{id:"tolkien-formation",title:"La Formation de la Terre du Milieu",author:"J.R.R. Tolkien",access:"Approfondissement Recherche de décembre ; traduction Daniel Lauzon, ISBN 9782267019216",url:"https://bourgoisediteur.fr/catalogue/la-formation-de-la-terre-du-milieu/"},
{id:"tolkien-sigurd",title:"La Légende de Sigurd et Gudrún",author:"J.R.R. Tolkien",access:"Lecture de printemps ; séminaire à préparer",url:"https://bourgoisediteur.fr/catalogue/legende-sigurd-gudrun/"},
{id:"tolkien-beowulf",title:"Beowulf",author:"J.R.R. Tolkien (traduction et commentaire)",access:"Lecture d’été ; séminaire à préparer",url:"https://bourgoisediteur.fr/catalogue/beowulf/"},
{id:"tolkien-faerie",title:"Faërie et autres textes",author:"J.R.R. Tolkien",access:"Lecture facultative ; contient Le Retour de Beorhtnoth",url:"https://bourgoisediteur.fr/catalogue/faerie-et-autres-textes/"},
{id:"tolkien-hurin",title:"Les Enfants de Húrin",author:"J.R.R. Tolkien",access:"2027 · Essentiel · Tragédie, responsabilité et comparaison avec Kullervo. Ouvrage protégé, notice externe.",url:"https://bourgoisediteur.fr/catalogue/les-enfants-de-hurin/"},
{id:"tolkien-silmarillion",title:"Le Silmarillion",author:"J.R.R. Tolkien",access:"2027 · Essentiel · Mythologie du légendaire ; lecture progressive en septembre. Ouvrage protégé, notice externe.",url:"https://bourgoisediteur.fr/catalogue/le-silmarillion-broche/"},
{id:"tolkien-aotrou",title:"The Lay of Aotrou and Itroun",author:"J.R.R. Tolkien, éd. Verlyn Flieger",access:"2027 · Universitaire · Lecture en anglais : lai et traditions bretonnes. Ouvrage protégé, notice externe.",url:"https://www.tolkienestate.com/selected-further-reading/"},
{id:"tolkien-monstres",title:"Les Monstres et les critiques et autres essais",author:"J.R.R. Tolkien",access:"2027 · Universitaire · Tolkien philologue ; Beowulf et théorie de la fantasy. Du conte de fées existe aussi dans Faërie. Ouvrage protégé, notice externe.",url:"https://bourgoisediteur.fr/catalogue/les-monstres-et-les-critiques-et-autres-essais/"},
{id:"tolkien-lettres",title:"Lettres de J.R.R. Tolkien",author:"J.R.R. Tolkien",access:"2027 · Recherche · Consultation transversale ; les références de lettres seront précisées dans les cours. Ouvrage protégé, notice externe.",url:"https://www.tolkienestate.com/fr/lettres/"},
{id:"tolkien-hobbit",title:"Le Hobbit",author:"J.R.R. Tolkien",access:"2028 · Essentiel · Relecture sélective : voyage, narration, hospitalité et découverte. Ouvrage protégé, notice externe.",url:"https://bourgoisediteur.fr/jrr-tolkien/"},
{id:"tolkien-seigneur",title:"Le Seigneur des Anneaux (avec appendices)",author:"J.R.R. Tolkien",access:"2028 · Essentiel · Chronologies, peuples, royaumes et langues ; intégrer les appendices de l’édition choisie. Ouvrage protégé, notice externe.",url:"https://bourgoisediteur.fr/le-seigneur-des-anneaux-integrale/"},
{id:"tolkien-inacheves",title:"Contes et légendes inachevés",author:"J.R.R. Tolkien, éd. Christopher Tolkien",access:"2028 · Essentiel · Documentation des trois Âges et variantes ; ne pas confondre états de texte. Ouvrage protégé, notice externe.",url:"https://bourgoisediteur.fr/catalogue/contes-et-legendes-inacheves/"},
{id:"tolkien-beren",title:"Beren et Lúthien",author:"J.R.R. Tolkien, éd. Christopher Tolkien",access:"2028 · Essentiel · Quête héroïque et versions du récit. Ouvrage protégé, notice externe.",url:"https://bourgoisediteur.fr/catalogue/beren-et-luthien/"},
{id:"tolkien-gondolin",title:"La Chute de Gondolin",author:"J.R.R. Tolkien, éd. Christopher Tolkien",access:"2028 · Essentiel · La cité, son histoire et les versions successives du récit. Ouvrage protégé, notice externe.",url:"https://bourgoisediteur.fr/catalogue/la-chute-de-gondolin/"},
{id:"tolkien-atlas",title:"Atlas de la Terre du Milieu",author:"Karen Wynn Fonstad",access:"2028 · Universitaire · Ouvrage secondaire de cartographie, utile au JDR ; vérifier les cartes par rapport aux textes. Ouvrage protégé, notice externe.",url:"https://www.bragelonne.fr/catalogue/9791028113315-atlas-de-la-terre-du-milieu/"},
{id:"tolkien-contes1",title:"Le Livre des contes perdus I",author:"J.R.R. Tolkien, éd. Christopher Tolkien",access:"2029 · Recherche · Premiers textes du légendaire. Ouvrage protégé, notice externe.",url:"https://bourgoisediteur.fr/catalogue/le-livre-des-contes-perdus-tome-i/"},
{id:"tolkien-contes2",title:"Le Livre des contes perdus II",author:"J.R.R. Tolkien, éd. Christopher Tolkien",access:"2029 · Recherche · Suite des premiers récits et commentaires. Ouvrage protégé, notice externe.",url:"https://bourgoisediteur.fr/catalogue/le-livre-des-contes-perdus-tome-2/"},
{id:"tolkien-lais",title:"Les Lais du Beleriand",author:"J.R.R. Tolkien, éd. Christopher Tolkien",access:"2029 · Recherche · Genèse poétique des légendes de Túrin et Lúthien. Ouvrage protégé, notice externe.",url:"https://bourgoisediteur.fr/catalogue/lais-du-beleriand/"},
{id:"tolkien-route",title:"La Route perdue",author:"J.R.R. Tolkien, éd. Christopher Tolkien",access:"2029 · Recherche · Númenor, chronologies et étymologies ; tome V de HoMe. Ouvrage protégé, notice externe.",url:"https://bourgoisediteur.fr/catalogue/la-route-perdue/"},
{id:"tolkien-gauvain",title:"Sire Gauvain et le Chevalier Vert",author:"Anonyme, traduction française Olivier Simonin",access:"Lecture d’automne ; autre traduction que celle de Tolkien",url:"https://www.livredepoche.com/livre/sire-gauvain-et-le-chevalier-vert-9782253104377/"}

];
function validLiteraryState(x){
function validTolkienStudy(x){
 return x===undefined||!!(x&&typeof x==='object'&&!Array.isArray(x)&&['essential','university','research'].includes(x.level)&&(x.chant===undefined||(Number.isInteger(x.chant)&&x.chant>=0&&x.chant<5))&&x.quiz&&typeof x.quiz==='object'&&!Array.isArray(x.quiz)&&Object.entries(x.quiz).every(([k,q])=>/^[0-4]$/.test(k)&&q&&Number.isInteger(q.choice)&&q.choice>=0&&q.choice<=2&&typeof q.checked==='boolean')&&x.notes&&typeof x.notes==='object'&&!Array.isArray(x.notes)&&Object.keys(x.notes).length<=30&&Object.entries(x.notes).every(([k,n])=>/^(tradition|poeme|vers|tragedie|editeur)-(0|1|2|example|university|research)$/.test(k)&&typeof n==='string'&&n.length<=4000));
}
return x===undefined||!!(x&&typeof x==="object"&&!Array.isArray(x)&&["light","sepia","dark"].includes(x.theme)&&[100,115,130,150].includes(x.size)&&x.entries&&typeof x.entries==="object"&&!Array.isArray(x.entries)&&Object.keys(x.entries).length<=500&&Object.entries(x.entries).every(([k,e])=>k.length<=100&&e&&["todo","reading","read"].includes(e.status)&&(e.ownership===undefined||["unknown","owned","wanted","borrowed"].includes(e.ownership))&&validTolkienStudy(e.tolkienStudy)&&["impressions","quotes","analysis","characters"].every(p=>typeof e[p]==="string"&&e[p].length<=20000)&&Number.isFinite(e.position)&&e.position>=0&&e.position<=1));}
function literaryState(){return validLiteraryState(S.literary)&&S.literary?S.literary:{theme:"sepia",size:115,entries:{}};}
function literaryEntry(state,id){return state.entries[id]||{status:"todo",impressions:"",quotes:"",analysis:"",characters:"",position:0};}
function persistLiterary(state){if(!validLiteraryState(state))return false;try{persistCampusState({...S,literary:state});S.literary=state;return true;}catch{return false;}}
function literaryPanel(name,selected,container=v){
 if(name==='Carnet littéraire'&&container===v){openSubjectNotebook('Littérature',selected);return;}
 const state=literaryState(),book=literaryBooks.find(b=>b.id===selected)||literaryBooks[0],entry=literaryEntry(state,book.id);
 container.replaceChildren();const el=(tag,txt,parent=container)=>{const n=document.createElement(tag);if(txt)n.textContent=txt;parent.append(n);return n;};
 const btn=(txt,fn,parent=container)=>{const b=el("button",txt,parent);b.type="button";b.onclick=fn;return b;};
 if(container===v){
   btn("Retour aux espaces",()=>go(11));
   el("h2",name);
   btn("Études tolkieniennes",()=>showTolkien2027());
   btn("Mes notes de lecture",()=>openSubjectNotebook('Littérature',book.id));
 }else{
   notebookBook=book.id;
   el("h3","Notes de lecture");
 }
 const label=el("label","Œuvre ");const select=el("select","",label);literaryBooks.forEach(b=>{const o=el("option",b.title+" · "+b.author,select);o.value=b.id;});select.value=book.id;select.onchange=()=>literaryPanel(name,select.value,container);
 el("h3",book.title);el("p",book.author+" · "+book.access);const lessonId={fable:"fable",odyssee:"odyssee",genji:"japon-heian",chevet:"japon-heian",achebe:"achebe"}[book.id];if(lessonId)btn("Lire la leçon associée",()=>spaceLesson("litterature",lessonId));
 const msg=el("p","");msg.setAttribute("role","status");
 const store=()=>{state.entries={...state.entries,[book.id]:entry};msg.textContent=persistLiterary({...state})?"Enregistré sur cet appareil.":"Enregistrement impossible."};
 const sl=el("label","État de lecture ");const status=el("select","",sl);[["todo","À lire"],["reading","En cours"],["read","Terminé"]].forEach(([k,t])=>{el("option",t,status).value=k;});status.value=entry.status;status.onchange=()=>{entry.status=status.value;store();};
 if(name==="Carnet littéraire"){
 [["impressions","Impressions personnelles"],["quotes","Citations et références de pages"],["characters","Personnages et thèmes"],["analysis","Analyse et questions"]].forEach(([k,t])=>{const l=el("label",t);const a=el("textarea","",l);a.rows=5;a.maxLength=20000;a.value=entry[k];const b=el('button',a.value.trim()?'Modifier':'Enregistrer',l);b.type='button';a.readOnly=Boolean(a.value.trim());b.onclick=()=>{if(a.readOnly){a.readOnly=false;b.textContent='Enregistrer';a.focus();return;}const next={...entry,[k]:a.value};const nextState={...state,entries:{...state.entries,[book.id]:next}};if(persistLiterary(nextState)){Object.assign(entry,next);Object.assign(state,nextState);a.readOnly=true;b.textContent='Modifier';msg.textContent='Enregistré sur cet appareil.';}else msg.textContent='Enregistrement impossible.';};});
 btn("Exporter le carnet",()=>{const content=literaryBooks.map(b=>{const e=literaryEntry(state,b.id);return b.title+" · "+b.author+"\n"+e.status+"\n"+e.impressions+"\n"+e.quotes+"\n"+e.characters+"\n"+e.analysis;}).join("\n\n");const u=URL.createObjectURL(new Blob([content],{type:"text/plain;charset=utf-8"}));const a=document.createElement("a");a.href=u;a.download="carnet-litteraire.txt";a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);});
 }else{
 if(book.url){const a=el("a","Consulter la ressource externe (connexion nécessaire)");a.href=book.url;a.target="_blank";a.rel="noopener noreferrer";}
 if(book.text){const controls=el("div");const theme=el("select","",el("label","Thème ",controls));[["light","Clair"],["sepia","Sépia"],["dark","Nuit"]].forEach(([k,t])=>el("option",t,theme).value=k);theme.value=state.theme;
 const size=el("select","",el("label","Taille ",controls));[100,115,130,150].forEach(n=>el("option",n+" %",size).value=n);size.value=state.size;
 const reader=el("article",book.text);reader.className="card";reader.tabIndex=0;reader.style.cssText="white-space:pre-wrap;line-height:1.8;max-height:65vh;overflow:auto;overflow-wrap:anywhere;";
 const apply=()=>{reader.style.background=state.theme==="dark"?"#20232c":state.theme==="sepia"?"#f3e8ce":"#fff";reader.style.color=state.theme==="dark"?"#f4f4f4":"#29241e";reader.style.fontSize=state.size+"%";};apply();
 theme.onchange=()=>{state.theme=theme.value;apply();store();};size.onchange=()=>{state.size=Number(size.value);apply();store();};
 requestAnimationFrame(()=>{reader.scrollTop=entry.position*Math.max(0,reader.scrollHeight-reader.clientHeight);});
 btn("Mémoriser ce passage",()=>{entry.position=reader.scrollTop/Math.max(1,reader.scrollHeight-reader.clientHeight);store();});
 el("p","Texte de 1668, orthographe modernisée ; collation de l’édition à terminer.");
 }else el("p","Pas de texte intégral embarqué : les droits ou l’accès de l’édition restent à vérifier.");
 btn("Ouvrir mon carnet pour cette œuvre",()=>openSubjectNotebook('Littérature',book.id));
 }
}

// Une seule fiche par ressource pour le Campus, les séquences et la copie hors ligne.
// Durée du support distincte du passage conseillé. Aucun contact avec YouTube avant le clic.
const campusVideos=[
 {lesson:'ocean-monde-vivant',step:2,id:'sOvYQ3-Ery8',title:'Destination Abysses',author:'Nausicaá · Ifremer',year:2024,level:'Recherche',duration:'1 h 37 min 53 s',start:1383,end:1623,
  focus:'Repère ce qui distingue une source hydrothermale du fond qui l’entoure.',
  question:'Sans lumière, quelle source d’énergie peut alimenter la production locale de matière organique ?',
  answer:'Des microorganismes utilisent l’énergie de réactions chimiques pour fixer du carbone minéral. La chaleur du fluide et l’énergie chimique disponible sont deux notions distinctes.'},
 {lesson:'cellule-marine',step:2,id:'1lpLErAX-MM',title:'Les échanges cellulaires · L’osmose',author:'Alloprof',year:2022,level:'Essentiel',duration:'9 min 35 s',start:320,end:421,
  focus:'Suis le déplacement de l’eau à travers la membrane et repère les particules qui restent de chaque côté.',
  question:'Pourquoi une cellule peut-elle perdre de l’eau dans un milieu plus salé ?',
  answer:'À pression initiale égale, si les solutés restent de leur côté et que l’eau traverse la membrane, le flux net d’eau se dirige vers le milieu le plus concentré en particules retenues.'},
 {lesson:'origine-evolution',step:3,id:'rdB4dH_clgU',title:'L’explosion cambrienne et les schistes de Burgess',author:'Science Étonnante',year:2016,level:'Universitaire',duration:'10 min 49 s',
  focus:'Distingue les formes visibles dans la roche des détails ajoutés dans les reconstitutions.',
  question:'Pourquoi la première apparition connue d’un fossile ne date-t-elle pas forcément l’origine de sa lignée ?',
  answer:'La conservation et la découverte des fossiles sont incomplètes. Le fossile atteste une présence à cette date, mais la lignée peut être plus ancienne.'},
 {lesson:'plancton',step:1,id:'OfiOhj1gTCI',title:'Quelle est la place du plancton dans la chaîne alimentaire ?',author:'Fondation Tara Océan',year:2020,level:'Essentiel',duration:'3 min 40 s',
  focus:'Pars de l’alimentation d’une huître du bassin d’Arcachon pour retrouver un producteur primaire.',
  question:'Dans quel sens orienter la flèche entre une microalgue consommée et une huître ?',
  answer:'La flèche va de la microalgue vers l’huître. Elle suit le transfert de matière. Une seule flèche ne décrit pas tout le régime alimentaire.'},
 {lesson:'algues-plantes',step:2,id:'zygda0LH1TE',title:'Protection de la posidonie à Port-Cros',author:'Sauvons l’eau ! · À la source',year:2022,level:'Essentiel',duration:'1 min',
  focus:'Observe la solution proposée aux plaisanciers pour limiter les dégâts du mouillage.',
  question:'Quel problème les bouées d’amarrage cherchent-elles à éviter ?',
  answer:'Les ancres et les chaînes peuvent arracher des parties de la plante ou abîmer le fond. Un amarrage adapté évite de jeter l’ancre dans l’herbier. Le suivi du couvert permet ensuite d’évaluer la protection.'},
 {lesson:'invertebres',step:2,id:'3l0bfxoB7Kc',title:'Le poulpe',author:'Muséum national d’Histoire naturelle',year:2018,level:'Essentiel',duration:'1 min 06 s',
  focus:'Observe le bec et le siphon. Associe chaque structure à une fonction.',
  question:'Pourquoi le poulpe et la moule sont-ils deux bons exemples de la diversité des mollusques ?',
  answer:'Le poulpe capture des proies et peut se propulser en expulsant de l’eau. La moule se nourrit par filtration. Leur parenté ne suppose pas des modes de vie identiques.'},
 {lesson:'poissons-vertebres',step:0,id:'lCExcak7EzM',title:'Respiration des poissons',author:'Éditions Larousse',year:2020,level:'Essentiel',duration:'Animation brève',
  focus:'Suis le trajet de l’eau de la bouche aux branchies. Repasse l’animation si nécessaire.',
  question:'Que prélève le poisson dans l’eau à travers les branchies ?',
  answer:'L’oxygène dissous passe vers le sang au niveau des lamelles branchiales. Le trajet de l’eau et le passage de l’oxygène à travers la surface d’échange sont deux phénomènes différents.'},
 {lesson:'reseaux-trophiques',step:2,id:'2UeXRAEt18c',title:'Surpêche et effets sur la biodiversité et le fonctionnement des écosystèmes',author:'UVED · Philippe Cury',year:2015,level:'Universitaire',duration:'≈ 10 min',
  focus:'Repère une conséquence de la pêche sur une espèce qui n’est pas directement ciblée.',
  question:'Pourquoi une diminution des prédateurs peut-elle modifier l’abondance des producteurs ?',
  answer:'Si les prédateurs consomment des brouteurs, leur raréfaction peut favoriser ces derniers et accentuer le broutage. Pour tester cette explication, il faut aussi suivre les autres ressources et les conditions du milieu.'},
 // Cycle II · voir docs/videotheque-cycle2-reprise.md
 {
  "lesson": "herbier-mediterraneen",
  "cycle": "II",
  "id": "nc1zw7_xXRY",
  "title": "Qu'elle était verte ma Posidonie",
  "author": "Le Blob",
  "year": 2018,
  "duration": "5 min 40 s",
  "step": 0,
  "level": "Essentiel",
  "focus": "À Calvi, distingue ce que la prairie apporte aux animaux de ce que les chercheurs cherchent à mesurer.",
  "question": "Pourquoi trouver des poissons parmi les feuilles ne suffit-il pas pour conclure que l’herbier est en bonne santé ?",
  "answer": "Les feuilles peuvent encore servir d’abri dans une prairie qui régresse. Pour connaître son évolution, on peut mesurer la couverture sur les mêmes parcelles à la même saison et suivre les limites de l’herbier."
},
 {
  "lesson": "herbier-mediterraneen",
  "cycle": "II",
  "id": "Z10bvQ9XhgM",
  "title": "Des ailes pour la science | Sur les traces de la posidonie",
  "author": "Le Blob",
  "year": 2014,
  "duration": "8 min 49 s",
  "step": 2,
  "level": "Universitaire",
  "focus": "À Samos, repère ce que la vue aérienne révèle sur les contours de la prairie. Imagine une grille posée sur la photographie.",
  "question": "Deux cartes donnent 60 % de couverture. Comment reconnaître l’herbier le plus morcelé ?",
  "answer": "À échelle identique, compare le nombre de taches séparées et la taille de la plus grande zone continue. Soixante cases végétalisées peuvent former un bloc ou plusieurs îlots. Une vérification en plongée aidera à distinguer les trouées des ombres."
},
 {
  "lesson": "recifs-coralliens",
  "cycle": "II",
  "id": "lzRT8NAG8Fs",
  "title": "CORAIL - Le blanchissement",
  "author": "Musée océanographique de Monaco",
  "year": 2020,
  "duration": "57 s",
  "step": 1,
  "level": "Essentiel",
  "focus": "Identifie les deux partenaires de la symbiose et repère celui qui donne une partie de sa couleur au corail.",
  "question": "Un polype qui perd ses algues perd-il seulement sa couleur ?",
  "answer": "Il perd aussi une partie des produits de leur photosynthèse. Son tissu peut rester vivant et laisser voir le squelette clair. Un suivi est nécessaire pour distinguer récupération et mortalité."
},
 {
  "lesson": "recifs-coralliens",
  "cycle": "II",
  "id": "wr5gxjaebZU",
  "title": "Des algues entraînées au labo pour sauver le corail | Actu de science",
  "author": "Le Blob",
  "year": 2020,
  "duration": "1 min 49 s",
  "step": 2,
  "level": "Recherche",
  "focus": "Dans l’expérience australienne, identifie le partenaire exposé à la chaleur avant l’association au corail.",
  "question": "Quel groupe témoin faudrait-il pour attribuer une meilleure tolérance aux algues préalablement exposées ?",
  "answer": "Comparer des coraux semblables hébergeant soit les algues préexposées, soit des algues de la même souche initiale maintenues à température habituelle. Les deux groupes doivent subir le même test thermique. Un résultat en laboratoire ne prédit pas à lui seul la survie du récif."
},
 {
  "lesson": "mangroves",
  "cycle": "II",
  "id": "XLWDif_4vd8",
  "title": "Les mangroves de Martinique : un rempart naturel menacé par la montée des eaux | Reportage",
  "author": "Le Blob",
  "year": 2026,
  "duration": "8 min 2 s",
  "step": 2,
  "level": "Universitaire",
  "focus": "En Martinique, observe la position des palétuviers par rapport à l’eau. Choisis un point fixe d’où tu pourrais suivre le rivage.",
  "question": "Pourquoi deux photographies prises à des marées différentes pourraient-elles faire croire à un recul de la mangrove ?",
  "answer": "Le bord de l’eau se déplace avec la marée. Pour suivre le peuplement, compare la limite des arbres enracinés par rapport à des repères fixes, avec le même cadrage et à hauteur de marée comparable."
},
 {
  "lesson": "mangroves",
  "cycle": "II",
  "id": "RN0ZFkPl2Jg",
  "title": "La mangrove, un trésor de biodiversité à protéger (version longue)",
  "author": "Comité français de l'UICN",
  "year": 2018,
  "duration": "9 min 28 s",
  "step": 3,
  "level": "Essentiel",
  "focus": "Cherche un animal qui utilise la mangrove. Distingue ce qu’il fait au moment de la prise de vue de ce qu’il pourrait y faire plus tard.",
  "question": "La présence de jeunes poissons suffit-elle à prouver un rôle de nurserie ?",
  "answer": "Elle montre que les jeunes fréquentent ce milieu. Pour évaluer sa contribution aux populations adultes, il faut aussi comparer leur survie, leur croissance et leur départ vers les habitats adultes avec ceux de jeunes vivant ailleurs."
},
 {
  "lesson": "estran-rocheux",
  "cycle": "II",
  "id": "uqfk6mBiHmk",
  "title": "Le stress du bigorneau",
  "author": "Le Blob",
  "year": 2018,
  "duration": "5 min 49 s",
  "step": 1,
  "level": "Essentiel",
  "focus": "Suis le passage de l’immersion à l’exposition à l’air. Cherche un endroit qui pourrait rester humide sur le rocher.",
  "question": "À même hauteur sur l’estran, pourquoi comparer une fissure à une surface découverte ?",
  "answer": "Les durées d’émersion sont proches mais la fissure peut conserver de l’eau et rester plus fraîche. Mesurer température et humidité dans plusieurs paires de sites permet de tester cette explication."
},
 {
  "lesson": "estran-rocheux",
  "cycle": "II",
  "id": "GgxNh_SdDos",
  "title": "Littoral: le petit monde de l'estran, les steppes",
  "author": "France TV - ICI Bretagne",
  "year": 2025,
  "duration": "5 min 14 s",
  "step": 3,
  "level": "Universitaire",
  "focus": "Compare l’aspect du rocher à distance et en gros plan. Repère des animaux qu’un observateur debout pourrait manquer.",
  "question": "Comment éviter qu’un changement de distance fausse un comptage le long de l’estran ?",
  "answer": "Photographier des cadres de même surface à distance et résolution constantes, puis appliquer le même critère de comptage. Des gros plans de contrôle permettent d’estimer combien d’animaux ont échappé au premier relevé."
},
 {
  "lesson": "forets-kelp",
  "cycle": "II",
  "id": "tG_1JhyhAxc",
  "title": "Littoral · La forêt des laminaires",
  "author": "France TV - ICI Bretagne",
  "year": 2025,
  "duration": "4 min 41 s",
  "step": 1,
  "level": "Essentiel",
  "focus": "Parcours la forêt depuis les crampons jusqu’aux grandes lames. Repère deux endroits où un animal peut se cacher.",
  "question": "Si la canopée disparaît mais que les crampons restent, quels habitats sont encore disponibles ?",
  "answer": "Des interstices persistent à la base, entre les crampons et le rocher. Les surfaces offertes par les lames en hauteur et leur ombrage diminuent. Il faut donc inventorier séparément la base et la canopée."
},
 {
  "lesson": "forets-kelp",
  "cycle": "II",
  "id": "w-RBZGhxFsM",
  "title": "Blog #7 : Des forêts d'algues en profondeur : Les laminaires de Méditerranée",
  "author": "Prince Albert II of Monaco Foundation",
  "year": 2020,
  "duration": "3 min 24 s",
  "step": 3,
  "level": "Recherche",
  "focus": "Relève la profondeur du sommet du banc rocheux méditerranéen exploré par l’équipe de Laurent Ballesta. Pense à ce que voit un observateur en surface.",
  "question": "Un site sans laminaires visibles depuis la surface est-il nécessairement dépourvu de forêt ?",
  "answer": "Le sommet du banc présenté se trouve vers 80 m. Pour vérifier la présence de laminaires en profondeur, une caméra peut parcourir plusieurs transects sur le fond. Mesurer aussi la lumière disponible aiderait à comparer les sites."
},
 {
  "lesson": "banquise-australe",
  "cycle": "II",
  "id": "hHsFH74F-Go",
  "title": "La banquise Antarctique mal en point au sortir de l'hiver • RFI",
  "author": "RFI",
  "year": 2023,
  "duration": "3 min 55 s",
  "step": 0,
  "level": "Essentiel",
  "focus": "Dans ce reportage de septembre 2023, repère l’hémisphère, la saison et la grandeur dont il est question.",
  "question": "Pourquoi comparer cette observation de fin d’hiver austral à la même période des années précédentes ?",
  "answer": "La banquise s’étend et se rétracte au fil des saisons. Une comparaison à saison égale permet de situer l’anomalie de 2023. Une faible étendue ne mesure ni l’épaisseur de la glace ni la durée locale de sa présence."
},
 {
  "lesson": "banquise-australe",
  "cycle": "II",
  "id": "c_3Sw0u1yiQ",
  "title": "Krill antarctique : le convoyeur de carbone de l'océan Austral",
  "author": "Pew",
  "year": 2020,
  "duration": "1 min 58 s",
  "step": 2,
  "level": "Universitaire",
  "focus": "Suis le carbone depuis les algues consommées par le krill jusqu’aux particules qui s’enfoncent dans l’océan.",
  "question": "Pourquoi tout le carbone ingéré par le krill ne parvient-il pas au fond de la mer ?",
  "answer": "Une partie sert à la croissance ou à la respiration du krill. Les particules rejetées peuvent être consommées ou décomposées pendant leur descente. Un flux mesuré sous la surface ne donne donc pas directement le flux abyssal."
},
 {
  "lesson": "haute-mer",
  "cycle": "II",
  "id": "Olgac0nAxfI",
  "title": "À Brest : l'Ifremer observe le plancton grâce à des satellites depuis 20 ans",
  "author": "France TV - ICI Bretagne",
  "year": 2019,
  "duration": "1 min 56 s",
  "step": 2,
  "level": "Essentiel",
  "focus": "À Brest, suis le trajet des données satellitaires jusqu’aux cartes produites à l’Ifremer. Distingue la couleur observée de la grandeur estimée.",
  "question": "Une zone sans données sous un nuage indique-t-elle une absence de phytoplancton ?",
  "answer": "Le nuage peut masquer la surface au capteur. Il faut signaler une donnée manquante, puis chercher une autre image ou un prélèvement proche dans le temps. Attribuer zéro à cette zone ferait baisser artificiellement la moyenne."
},
 {
  "lesson": "haute-mer",
  "cycle": "II",
  "id": "3mEl6DIYPy8",
  "title": "[Conférence] Océans : la couleur de l'eau vue de l'espace",
  "author": "CNES",
  "year": 2024,
  "duration": "1 h 52 min 38 s",
  "step": 3,
  "level": "Recherche",
  "focus": "Conférence facultative. Pour une écoute courte, arrête-toi dès que tu peux distinguer la lumière mesurée par le satellite de l’information biologique recherchée.",
  "question": "Comment vérifier qu’une estimation satellitaire de chlorophylle est fiable près des côtes ?",
  "answer": "Comparer plusieurs estimations à des mesures sur des prélèvements de surface réalisés près du passage du satellite. Vérifier si les écarts augmentent dans les eaux chargées en particules. La chlorophylle reste un indicateur de pigment et ne mesure pas directement une vitesse de production."
},
 {
  "lesson": "plaines-abyssales",
  "cycle": "II",
  "id": "EEUmUuu-9mA",
  "title": "Qu’est-ce que la neige marine ?",
  "author": "Fondation Tara Océan",
  "year": 2023,
  "duration": "50 s",
  "step": 1,
  "level": "Essentiel",
  "focus": "Observe ce qui tombe dans l’eau. Relie le nom de neige marine à l’aspect des particules et à leur origine.",
  "question": "Pourquoi une particule formée près de la surface peut-elle nourrir un animal vivant dans le noir ?",
  "answer": "Des restes d’organismes et des déjections peuvent former des agrégats qui coulent. La matière organique transporte de l’énergie produite ailleurs. Seule la fraction qui échappe à la consommation et à la décomposition en route parvient au fond."
},
 {
  "lesson": "plaines-abyssales",
  "cycle": "II",
  "id": "ZM0SabwngFc",
  "title": "Quand on arrive sur une cheminée hydrothermale... 👀 #Nautile #Genavir",
  "author": "Ifremer",
  "year": 2024,
  "duration": "23 s",
  "step": 2,
  "level": "Universitaire",
  "focus": "Pendant l’approche du Nautile, repère la cheminée et ce qui l’entoure. Sépare ce qui est visible de l’explication proposée dans le cours.",
  "question": "La présence d’animaux près de la cheminée démontre-t-elle à elle seule une production locale par chimiosynthèse ?",
  "answer": "La proximité est un indice spatial. Pour tester l’hypothèse, il faut documenter les composés réduits disponibles et la fixation de carbone minéral par des microorganismes. La température du fluide à elle seule ne suffit pas à expliquer cette production."
},

 {
  "lesson": "ponte-coraux",
  "cycle": "III",
  "title": "La ponte du corail, un phénomène prévisible et synchronisé",
  "id": "cwJvYOvnrCg",
  "author": "Tahiti Nui Television",
  "year": 2021,
  "language": "Français",
  "step": 1,
  "level": "Essentiel",
  "focus": "Repère le moment où les gamètes quittent les colonies.",
  "question": "Que faut-il noter pour vérifier une synchronisation ?",
  "answer": "L’heure d’émission de chaque colonie et la durée de présence des gamètes. Une seule image ne donne pas le décalage entre les pontes."
 },
 {
  "lesson": "seiche-motifs",
  "cycle": "III",
  "title": "NOVA scienceNOW | NOVA Short | Meet the Cuttlefish",
  "id": "JzAfwWTFkTQ",
  "author": "NOVA PBS Official",
  "year": 2007,
  "language": "Anglais",
  "step": 1,
  "level": "Universitaire",
  "focus": "Suis le bord du manteau de la seiche. Cuttlefish signifie seiche.",
  "question": "Comment tester si un motif la dissimule mieux ?",
  "answer": "Présente les images dans un ordre aléatoire pendant le même temps. Compare les taux de détection sur chaque fond."
 },
 {
  "lesson": "lumiere-ventrale",
  "cycle": "III",
  "title": "Deep-sea squid bioluminescence",
  "id": "SfNBLR72W7g",
  "author": "oceancontent",
  "year": 2008,
  "language": "Anglais",
  "step": 2,
  "level": "Universitaire",
  "focus": "Imagine le point de vue du prédateur placé dessous. Belly désigne le ventre.",
  "question": "Pourquoi une émission ventrale trop forte serait-elle risquée ?",
  "answer": "Elle crée une tache plus claire que le fond. Le réglage dépend de la lumière descendante et de la direction de vue."
 },
 {
  "lesson": "seiche-attente",
  "cycle": "III",
  "title": "Can this Cuttlefish Pass an Intelligence Test Designed for Children?",
  "id": "m0CZ6quPyls",
  "author": "NOVA PBS Official",
  "year": 2021,
  "language": "Anglais",
  "step": 1,
  "level": "Recherche",
  "focus": "Note quand chaque proie devient accessible. Delay signifie délai.",
  "question": "Que se passerait-il si on retirait la première proie ?",
  "answer": "L’attente deviendrait obligatoire. Il faut laisser la possibilité de renoncer à la récompense différée."
 },
 {
  "lesson": "tortue-cap",
  "cycle": "III",
  "title": "Sea Turtles Navigate Using Earth’s Magnetic Field",
  "id": "Zo9T4hhjjr0",
  "author": "Museum of Science",
  "year": 2026,
  "language": "Anglais",
  "step": 2,
  "level": "Recherche",
  "focus": "Distingue magnetic field, le champ magnétique, de la route dessinée sur une carte.",
  "question": "Comment changer la position apparente sans transporter la tortue ?",
  "answer": "On reproduit localement un champ régional différent. Un changement de cap indique une réponse à cet indice."
 },
 {
  "lesson": "corail-carbone",
  "cycle": "III",
  "title": "Tout comprendre sur... Les coraux",
  "id": "tLkFzuLxNqg",
  "author": "Nausicaá · Centre national de la mer",
  "year": 2025,
  "language": "Français",
  "step": 0,
  "level": "Essentiel",
  "focus": "Identifie le partenaire qui capte la lumière, puis celui qui héberge les cellules.",
  "question": "Une partie du carbone fixé passe au polype. Comment mesurer cette part ?",
  "answer": "Rapporte le carbone transféré au carbone fixé sur la même durée et multiplie par 100. Le stock final seul ignore le carbone déjà respiré.",
  "start": 62,
  "end": 89,
  "duration": "Extrait de 27 s"
},
 {
  "lesson": "poisson-glace",
  "cycle": "III",
  "title": "Des poissons ANTIGEL en Antarctique ?",
  "id": "e_jXbFkLVMc",
  "author": "MkF editions",
  "year": 2013,
  "language": "Français",
  "step": 2,
  "level": "Universitaire",
  "focus": "Repère à quel moment la glace constitue un risque pour le poisson.",
  "question": "Quelle autre phase étudier après le refroidissement ?",
  "answer": "Pendant le réchauffement, compare la persistance des cristaux. Une protéine qui gêne leur croissance peut aussi freiner leur fonte."
 },
 {
  "lesson": "dauphin-signature",
  "cycle": "III",
  "title": "Enregistrement de clics et sifflements de Grands dauphins en Guadeloupe",
  "id": "qzbxPYmvTmI",
  "author": "Mon École Ma Baleine",
  "year": 2019,
  "language": "Français",
  "step": 0,
  "level": "Essentiel",
  "focus": "À faible volume, distingue les impulsions brèves des sons dont la hauteur varie.",
  "question": "Peut-on attribuer chaque sifflement à un individu à l’oreille ?",
  "answer": "Il faudrait connaître les émetteurs et comparer plusieurs contours enregistrés chez chacun. Le son seul ne donne pas leur identité."
 }
,

 {
  "lesson": "vagues-chaleur",
  "title": "Canicule marine : la Méditerranée en surchauffe, sa biodiversité menacée | Explication",
  "id": "MQkTxmK1gMc",
  "author": "Le Blob",
  "year": 2024,
  "cycle": "IV",
  "language": "Français",
  "step": 3,
  "level": "Universitaire",
  "focus": "Repère où la chaleur est mesurée et quels animaux sont observés.",
  "question": "Un record de surface décrit-il l’exposition de toutes les colonies ?",
  "answer": "Il faut une série thermique à la profondeur des colonies et des observations de leur état avant et après."
 },
 {
  "lesson": "ph-ocean",
  "title": "L’acidification des oceans",
  "id": "WkXp-6Yt_70",
  "author": "Pêches et Océans Canada",
  "year": 2018,
  "cycle": "IV",
  "language": "Français",
  "step": 0,
  "level": "Essentiel",
  "focus": "Suis le trajet du CO₂ entre air et mer.",
  "question": "Pourquoi une eau à pH 8,1 peut-elle avoir subi une acidification ?",
  "answer": "Le pH peut avoir baissé depuis 8,2 tout en restant supérieur à 7. Le mot décrit une évolution."
 },
 {
  "lesson": "debris-plastiques",
  "title": "L’ingestion des microplastiques par les animaux marins",
  "id": "yRvJd2Rg6Dc",
  "author": "Ifremer",
  "year": 2018,
  "cycle": "IV",
  "language": "Français",
  "step": 3,
  "level": "Universitaire",
  "focus": "Distingue l’entrée des particules dans le corps de leurs effets éventuels.",
  "question": "Quel constat manque pour passer de l’ingestion à un effet biologique ?",
  "answer": "Il faudrait observer une réponse comme une variation de croissance à conditions et stades comparables."
 },
 {
  "lesson": "effort-peche",
  "title": "Les ressources halieutiques : gestion et conservation",
  "id": "PuQpNWp7AE0",
  "author": "UVED",
  "year": 2021,
  "cycle": "IV",
  "language": "Français",
  "step": 2,
  "level": "Universitaire",
  "focus": "Sépare quantité débarquée et état de la population exploitée.",
  "question": "Quels renseignements demander avec les prises ?",
  "answer": "Il faut au minimum l’effort, la zone, la période et le matériel. Une campagne indépendante complète ces données."
 },
 {
  "lesson": "protection-marine",
  "title": "Webinaire « Aires marines protégées : préserver pêche et biodiversité »",
  "id": "f3H9r7QwX0w",
  "author": "Humanité et Biodiversité",
  "year": 2025,
  "cycle": "IV",
  "language": "Français",
  "step": 1,
  "level": "Recherche",
  "focus": "Relève une mesure de gestion puis propose un indicateur pour juger son effet.",
  "question": "Pourquoi choisir un site témoin ?",
  "answer": "Une amélioration commune à toute la côte peut être indépendante de la mesure. La tendance témoin aide à l’identifier."
 },
 {
  "lesson": "algues-materiaux",
  "title": "Les super pouvoirs des algues | Sur le fil de l'innovation",
  "id": "nZM8JGWbDwk",
  "author": "CNRS",
  "year": 2026,
  "cycle": "IV",
  "language": "Français",
  "step": 0,
  "level": "Essentiel",
  "focus": "Choisis une propriété des algues et reformule le besoin auquel elle répond.",
  "question": "Pourquoi comparer des services équivalents ?",
  "answer": "Deux matériaux de même masse peuvent avoir des durées de vie différentes et nécessiter des quantités différentes."
 },
 {
  "lesson": "fonds-sonar",
  "title": "Plongée scientifique à la découverte des coraux d'eau froide 🤩",
  "id": "cnAbKZimNf4",
  "author": "Ifremer",
  "year": 2022,
  "cycle": "IV",
  "language": "Français",
  "step": 2,
  "level": "Recherche",
  "focus": "Dans le canyon de Lampaul, cherche un repère de taille et les zones masquées par le relief.",
  "question": "Peut-on comparer deux minutes de film sans connaître la vitesse ?",
  "answer": "La surface parcourue dépend de la vitesse et de la largeur utile du champ. Il faut aussi écarter les images redondantes."
 },
 {
  "lesson": "suivi-littoral",
  "title": "Avec BioLit, explorer le littoral pour mieux le préserver",
  "id": "KKe-fzy_dyM",
  "author": "Planète Mer",
  "year": 2024,
  "cycle": "IV",
  "language": "Français",
  "step": 0,
  "level": "Essentiel",
  "focus": "Relève les informations qu’un autre observateur devrait connaître pour reproduire une sortie.",
  "question": "Que signifie une fiche sans espèce renseignée ?",
  "answer": "Sans savoir si la cible a été recherchée, on ne peut distinguer une visite négative d’une absence de prospection."
 }

].map(item=>({course:'biologie-marine',subject:'Biologie marine',studyYear:1,cycle:'I',language:'Français',...item}));

function campusVideoUrl(item){
 return 'https://www.youtube.com/watch?v='+item.id+(item.start?'&t='+item.start+'s':'');
}
function videoTime(seconds){
 return Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
}

function videoGuide(item,offline=false){
 const excerpt=item.start?`<p>Passage conseillé de ${videoTime(item.start)} à ${videoTime(item.end)} · ${Math.floor((item.end-item.start)/60)} min${(item.end-item.start)%60?' '+((item.end-item.start)%60)+' s':''}</p>`:'';
 return `<div class="au-video-guide">
  <p>${e(item.focus)}</p>${excerpt}
  <a class="au-video-link" href="${e(campusVideoUrl(item))}" target="_blank" rel="noopener noreferrer">▶ ${item.start?'Voir le passage':'Voir sur YouTube'} ↗</a>
  <small>${offline?'Connexion nécessaire pour lire la vidéo.':'YouTube · Internet requis · nouvel onglet'}</small>
  <p><strong>Après la vidéo</strong><br>${e(item.question)}</p>
  <details><summary>Comparer avec le cours</summary><p>${e(item.answer)}</p></details>
 </div>`;
}
function videoInfo(item){
 return `<div class="au-video-info"><strong>${e(item.title)}</strong><br>${e(item.author)} · ${item.year}<br>${e(item.level)} · ${e(item.language)}${item.duration?' · '+e(item.duration):''}</div>`;
}
function lessonVideos(course,id,step,offline){
 return campusVideos.filter(v=>v.course===course&&v.lesson===id&&v.step===step).map(item=>
  `<details class="au-video" data-video="${item.id}"><summary id="marine-video-${item.lesson}-${item.step}">▶ Comprendre en vidéo · ${e(item.duration||item.language)}${item.cycle!=='I'?' · '+e(item.level):''}</summary>
  ${videoInfo(item)}${videoGuide(item,offline)}
  ${offline?'':'<button type="button" data-campus-click="showSpace|Vidéothèque">Toute la vidéothèque</button>'}</details>`).join('');
}
const videoFilters={query:'',subject:'',studyYear:'',cycle:'',lesson:'',level:''};
function showVideoLibrary(){
 const rows=campusVideos.map(item=>{
  const course=allStudyCourses().find(c=>c.key===item.course);
  const number=course.lessons.findIndex(l=>l.id===item.lesson);
  const chapter=course.lessons[number].title;
  return {...item,chapter,number:number+1,search:searchableText([item.title,item.author,item.subject,item.focus,item.question,chapter].join(' '))};
 });
 const options=(key,title,all,format=x=>x)=>`<label>${title}<select name="${key}">
  <option value="">${all}</option>${[...new Set(rows.map(r=>String(r[key])))].map(value=>`<option value="${e(value)}">${e(format(value))}</option>`).join('')}</select></label>`;
 v.innerHTML=`<section class="au-videos">
  <button type="button" data-campus-click="go|11">Retour au Campus</button>
  <h2>Vidéothèque</h2>
  <p>Choisis une vidéo ou rejoins directement la séquence du cours. Les questions et leurs corrigés restent accessibles hors connexion.</p>
  <form class="card au-video-filters">
   <label>Rechercher une vidéo<input type="search" name="query" placeholder="Sujet, chaîne, intervenant…" autocomplete="off"></label>
   <div>${options('subject','Matière','Toutes')}${options('studyYear','Année','Toutes',x=>'Année '+x)}
   ${options('cycle','Cycle','Tous',x=>'Cycle '+x)}${options('lesson','Chapitre','Tous',x=>rows.find(r=>r.lesson===x).chapter)}${options('level','Niveau','Tous')}</div>
   <button type="reset">Effacer les filtres</button>
  </form>
  <p role="status" id="video-count"></p>
  <div class="au-video-grid"></div>
  <details><summary>Comment les vidéos sont-elles choisies ?</summary><p>Sélection des 19 et 21 décembre 2026 à partir des chaînes, des notices et des chapitres disponibles, rapprochés des références du cours. Les vidéos n’ont pas toutes été visionnées en intégralité. Le niveau indique l’usage conseillé. Les vidéos sont facultatives. La date correspond à la mise en ligne.</p></details>
 </section>`;
 const form=v.querySelector('.au-video-filters');
 const grid=v.querySelector('.au-video-grid');
 const count=v.querySelector('#video-count');
 const fields=Object.keys(videoFilters);
 for(const key of fields)form.elements[key].value=videoFilters[key];
 function display(){
  for(const key of fields)videoFilters[key]=form.elements[key].value;
  const chapter=form.elements.lesson;
  for(const opt of chapter.options){
   opt.hidden=!!(opt.value&&videoFilters.cycle&&!rows.some(r=>r.lesson===opt.value&&r.cycle===videoFilters.cycle));
   opt.disabled=opt.hidden;
  }
  if(chapter.selectedOptions[0]?.disabled)chapter.value=videoFilters.lesson='';
  const terms=searchableText(videoFilters.query).trim().split(/\s+/);
  const matches=rows.filter(row=>terms.every(t=>row.search.includes(t))&&fields.slice(1).every(k=>!videoFilters[k]||String(row[k])===videoFilters[k]));
  count.textContent=matches.length?matches.length+(matches.length>1?' vidéos':' vidéo'):'Aucune vidéo trouvée. Essaie un autre mot ou efface les filtres.';
  grid.innerHTML=matches.map(item=>`<article class="card au-video" data-video="${item.id}">
    <div class="au-video-context">${e(item.subject)} · Année ${item.studyYear} · Cycle ${e(item.cycle)}</div>
    <h3>${item.number}. ${e(item.chapter)}</h3>
    ${videoInfo(item)}${videoGuide(item)}
    <button type="button" data-campus-click="spaceLesson|${item.course}|${item.lesson}|marine-video-${item.lesson}-${item.step}">Ouvrir la fiche dans le cours</button>
   </article>`).join('');
 }
 form.onsubmit=event=>event.preventDefault();
 form.oninput=display;
 form.onreset=event=>{event.preventDefault();for(const key of fields)form.elements[key].value='';display();};
 display();
}
