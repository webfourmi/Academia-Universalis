const histoire = {
  title: 'La naissance des civilisations',
  introduction: 'Interpréter des vestiges et des textes, comparer des trajectoires régionales et défendre une thèse documentée. Le programme annuel va des origines humaines aux transformations de l’Antiquité tardive, à travers six cycles.',
  key: 'histoire',
  lessons: [...civilisations,...historyLaterLessons],
  links: [
    ['docs/chronologie.html', 'Frise des premières villes'],
    ['docs/controle-editorial.html', 'Programmes consultés et contrôle éditorial']
  ]
};

function showCivilisations() {
  showCourse(histoire);
}

function lessonStatus(courseKey, lesson) {
  const key=lessonProgressKey(courseKey,lesson.id);
  if(!S.history?.[key])return '';
  const attained=pathBadge(key,true);
  const updated=(lesson.revision??1)>(S.lessonRevisions?.[key]??1);
  return attained+(updated?'<span class="lesson-status lesson-updated" title="Mise à jour depuis la validation">✦ <span class="lesson-status-label">À réviser</span></span>':'');
}

const courseIntroductions = {
  philosophie: ['Lecture · Qu’est-ce que la philosophie ? (OpenStax, anglais)', 'https://openstax.org/books/introduction-philosophy/pages/1-1-what-is-philosophy'],
  litterature: ['Lecture · Approaching prose fiction (Open University, anglais)', 'https://www.open.edu/openlearn/history-the-arts/literature/approaching-prose-fiction/'],
  physique: ['Lecture · Introduction aux unités et aux mesures (OpenStax, anglais)', 'https://openstax.org/books/university-physics-volume-1/pages/1-introduction'],
  psychologie: ['Conférence · Introduction to Psychology (Yale, anglais, transcription disponible)', 'https://oyc.yale.edu/psychology/psyc-110/lecture-1']
};

const prerequisiteReminders = {
  'maths-physicien': 'La pente entre deux points est Δy/Δx. Pour une position en mètres lue à deux instants en secondes, la pente s’exprime en mètres par seconde.',
  'vitesse-acceleration': 'Soustraire les valeurs dans l’ordre final moins initial. Passer de 2 m à 8 m en 3 s donne un déplacement de +6 m et une vitesse moyenne de +2 m/s.',
  'prevoir-mouvement': 'Un mouvement uniforme a une vitesse constante. Si l’accélération est constante, la vitesse varie de la même quantité sur des durées égales.',
  forces: 'Choisir le sens positif de l’axe. Une force dans le sens opposé porte un signe négatif. Une flèche de force représente une interaction sur le système.',
  energie: 'Le carré d’une vitesse se calcule avant de multiplier par la masse. À masse constante, doubler la vitesse multiplie mv²/2 par quatre.',
  perception: 'Pour tester une explication, modifier un facteur et garder les autres aussi semblables que possible. Ici, on change le contexte en conservant le signal.',
  memoire: 'Pour comparer deux stratégies, appliquer le même test avec le même délai. Une impression de facilité pendant l’étude ne mesure pas la rétention.',
  'fondements-2': 'Simplifier d’abord une fraction. Par exemple, −12/4 vaut −3, un entier négatif.',
  'fondements-4': 'x ∈ A signifie que x est un élément de A. A ⊆ B signifie que tous les éléments de A appartiennent à B.',
  'fondements-5': 'La contraposée de « si P alors Q » est « si Q est faux alors P est faux ». Elle a la même valeur de vérité que l’implication.',
  'fondements-6': 'Pour passer de n à n+1 dans une somme, conserver les n premiers termes et ajouter exactement le nouveau terme.'
};

function prerequisiteDetails(lesson,courseKey) {
  const prerequisite = lesson.prerequisite?.trim();
  if (!prerequisite || /^aucun(?:e)?[.!]?$/i.test(prerequisite)) return '';
  const reminder = prerequisiteReminders[lesson.id];
  const references = courseKey==='robotique' ? engineeringRobotPrerequisites[lesson.id]||[] : [];
  const links = references.map(ref=>[ref,curriculumLesson(ref)]).filter(([,target])=>target);
  return `<details class="card"><summary>Rappel des prérequis (facultatif)</summary><p>${e(prerequisite)}</p>
    ${reminder ? `<p>${e(reminder)}</p>` : ''}
    ${links.length?`<ul>${links.map(([ref,{lesson,done}])=>`<li><button type="button" class="title-action" data-robot-prerequisite="${e(ref)}">${e(lesson.title)}${done?' ✓':''}</button></li>`).join('')}</ul>`:''}</details>`;
}

function showCourse(course) {
  if (course.key!=='methode' || tab!==9) rememberCampusRoute('course',{key:course.key});
  const {title, introduction, key, lessons, links = []} = course;
  const entryResource = courseIntroductions[key];
  const physicsIds=key==='physique'?physicsYearCycles.flatMap(c=>c.ids):[];
  const a1Blocks=a1SubjectBlocks(key);
  const a1Ids=a1Blocks?new Set(a1Blocks.flatMap(([, ,ids])=>ids)):null;
  const logicIds=key==='logique'?[...logicCycleOneIds,...logicCycleTwoIds,...logicCycleThreeIds]:[];
  const progressLessons = key==='histoire' ? historyProgrammeCycles().flatMap(([,entries])=>entries) : lessons.filter((lesson,index)=>
     (!a1Ids||a1Ids.has(lesson.id)) && (key!=='litterature'||index<6||lesson.literatureCycle) && (key!=='physique'||physicsIds.includes(lesson.id)) && (key!=='logique'||logicIds.includes(lesson.id))).map(lesson=>[course,lesson.id]);
  const complete = progressLessons.filter(([item,id])=>S.history?.[lessonProgressKey(item.key,id)]).length;
  const lessonRow=(lesson,index)=>`<li class="card lesson-card"><h3><button class="title-action lesson-title" type="button" data-lesson="${index}"><span class="lesson-name" title="${e(lesson.title)}">${e(lesson.title)}</span>${curriculumBadge(key,lesson.id)}${lessonStatus(key,lesson)}</button></h3><p>${e(lesson.goal)}</p></li>`;
  const lessonRows=(include=()=>true)=>`<ol class="lesson-list">${lessons.map((lesson,index)=>include(lesson,index)?lessonRow(lesson,index):'').join('')}</ol>`;
  const infoModules=()=>infoAnnualBlocks.map(([label,heading,ids],block)=>`
    <section aria-labelledby="info-${label}"><h3 id="info-${label}">${e(heading)}</h3>
      <ol class="lesson-list" start="${1+infoAnnualBlocks.slice(0,block).reduce((sum,entry)=>sum+entry[2].length,0)}">${ids.map(id=>{const i=lessons.findIndex(lesson=>lesson.id===id);return lessonRow(lessons[i],i);}).join('')}</ol>
      ${block===1?'<p><button class="title-action" type="button" data-campus-click="openInfoExam">Dossier pratique d’informatique · sur 20</button></p>':''}</section>`).join('')+`
    <section class="card" aria-labelledby="info-annual-heading"><h3 id="info-annual-heading">Évaluation de fin d’année</h3>
      <p><button class="title-action" type="button" data-campus-click="openInfoExam|true">Épreuve annuelle d’informatique · sur 20</button></p>
      <p><a href="docs/programme-informatique-annee1.html" target="_blank" rel="noopener">Programme et objectifs des deux semestres</a></p></section>`;
  const a1Modules=()=>a1Blocks.map(([slug,heading,ids],block)=>`
    <section aria-labelledby="annual-${key}-${e(slug)}"><h3 id="annual-${key}-${e(slug)}">${e(heading)}</h3>
      <ol class="lesson-list" start="${1+a1Blocks.slice(0,block).reduce((sum,entry)=>sum+entry[2].length,0)}">${ids.map(id=>{
        const i=lessons.findIndex(lesson=>lesson.id===id);
        return i<0?'':lessonRow(lessons[i],i);
      }).join('')}</ol></section>`).join('')+a1WrittenLinks(key)+
      (lessons.some(l=>!a1Ids.has(l.id))?`<details class="card"><summary>Compléments et lectures déjà disponibles</summary>${lessonRows(l=>!a1Ids.has(l.id))}</details>`:'');
  const logicModules=()=>`
    <section aria-labelledby="logic-cycle-1"><h3 id="logic-cycle-1">Cycle I · Évaluer les raisons</h3>${lessonRows(l=>logicCycleOneIds.includes(l.id))}
      <p><button class="title-action" type="button" data-campus-click="openLogicCycleExam|1">Évaluation du cycle I · Évaluer les raisons</button></p></section>
    <section aria-labelledby="logic-cycle-2"><h3 id="logic-cycle-2">Cycle II · De la formule au contre-modèle</h3>${lessonRows(l=>logicCycleTwoIds.includes(l.id))}
      <p><button class="title-action" type="button" data-campus-click="openLogicCycleExam|2">Évaluation du cycle II · De la formule au contre-modèle</button></p></section>
    <section aria-labelledby="logic-cycle-3"><h3 id="logic-cycle-3">Cycle III · Modèles, preuve et synthèse</h3>${lessonRows(l=>logicCycleThreeIds.includes(l.id))}</section>
    ${a1WrittenLinks(key)}
    <details class="card"><summary>Applications et compléments de mécatronique</summary>${lessonRows(l=>!logicIds.includes(l.id))}</details>`;
  const physicsModules=()=>physicsYearCycles.map(({number,title,ids})=>`
    <section aria-labelledby="physics-cycle-${number}"><h3 id="physics-cycle-${number}">Cycle ${number} · ${e(title)}</h3>
      <ol class="lesson-list" start="${(number-1)*6+1}">${ids.map(id=>{
        const i=lessons.findIndex(lesson=>lesson.id===id);
        return i<0?'':lessonRow(lessons[i],i);
      }).join('')}</ol>
      <p><button class="title-action" type="button" data-physics-bilan="${e(ids.at(-1))}">Bilan inédit du cycle ${number}</button></p>
      <p><button class="title-action" type="button" data-campus-click="openPhysicsYearExam|${number}">Évaluation du cycle ${number} · ${e(title)}</button></p></section>`).join('')+`
      <section class="card"><h3>Épreuve annuelle de physique</h3><p><button type="button" class="title-action" data-campus-click="openPhysicsYearExam|annee1">Ouvrir l’épreuve finale de physique</button></p>
      <p><a href="docs/Academia_Universalis_Physique_Annee1.pdf" target="_blank" rel="noopener">Programme de référence (PDF)</a></p></section>
      <details class="card"><summary>Lectures complémentaires déjà disponibles</summary>${lessonRows(l=>!physicsIds.includes(l.id))}</details>`;
  const literatureModules=()=>`
    <section aria-labelledby="literature-cycle-one"><h3 id="literature-cycle-one">Cycle I · L’art de lire</h3>${lessonRows((_,i)=>i<6)}
      <p><button class="title-action" type="button" data-campus-click="openLiteratureCycleExam|1">Évaluation du cycle I · L’art de lire</button></p></section>
    <section aria-labelledby="literature-cycle-two"><h3 id="literature-cycle-two">Cycle II · Aux origines des récits</h3>${lessonRows(l=>l.literatureCycle===2)}
      <p><button class="title-action" type="button" data-campus-click="openLiteratureCycleExam|2">Évaluation du cycle II · Aux origines des récits</button></p>
      <p><button class="title-action" type="button" data-campus-click="openLiteratureVariantExam">Variante inédite · Cycle II</button></p></section>
    <section aria-labelledby="literature-cycle-three"><h3 id="literature-cycle-three">Cycle III · La poésie du monde</h3>${lessonRows(l=>l.literatureCycle===3)}
      <p><button class="title-action" type="button" data-campus-click="openLiteratureCycleExam|3">Évaluation du cycle III · La poésie du monde</button></p></section>
    ${[['four','IV','Le théâtre et les arts du récit'],['five','V','Le roman et les sociétés'],['six','VI','Mémoire, identité et imaginaires']].map(([id,roman,label],i)=>`
      <section aria-labelledby="literature-cycle-${id}"><h3 id="literature-cycle-${id}">Cycle ${roman} · ${label}</h3>${lessonRows(l=>l.literatureCycle===i+4)}
        <p><button class="title-action" type="button" data-campus-click="openLiteratureCycleExam|${i+4}">Évaluation du cycle ${roman} · ${label}</button></p></section>`).join('')}
    <section class="card" aria-labelledby="literature-annual-heading"><h3 id="literature-annual-heading">Dossier de fin d’année</h3>
      <p>Comparer deux documents de traditions distinctes. La première et la seconde copie sont conservées sur cet appareil.</p>
      <p><button class="title-action" type="button" data-campus-click="openLiteratureAnnualExam">Ouvrir l’épreuve finale de littérature</button></p>
      <p><a href="docs/Academia_Universalis_Litterature_Annee1.pdf" target="_blank" rel="noopener">Programme de référence de la première année (PDF)</a></p></section>
    <details class="card"><summary>Lectures complémentaires déjà disponibles</summary>${lessonRows((l,i)=>i>=6&&!l.literatureCycle)}</details>`;
  v.innerHTML = `
    <h2>${curriculumBadge(key)}${title}</h2>
    <p>Année ${course.year || 1}${course.year ? (lessons.length > 1 ? ' · Cycle en développement' : ' · Leçon d’ouverture') : ''}</p>
    ${course.year ? `<p><button data-campus-click="go|${course.year}">Retour aux matières</button></p>` : ''}
    <article class="card">
      <h3>Ce que vous saurez faire</h3>
      <p>${introduction}</p>
      <label for="history-progress">${complete} leçon${complete === 1 ? '' : 's'} sur ${progressLessons.length} terminée${complete === 1 ? '' : 's'}</label>
      <progress id="history-progress" value="${complete}" max="${progressLessons.length}"></progress>
      <details><summary>Choisir mon rythme</summary>
        <ul><li>Essentiel · 30 à 45 min. Lire le cours, interpréter le schéma et faire le quiz.</li>
          <li>Universitaire · 1 h 30 à 2 h. Ajouter le dossier et l’exercice écrit.</li>
          <li>Recherche · 3 à 5 h. Comparer une deuxième source et préparer une réponse argumentée au séminaire.</li></ul>
      </details>
    </article>
    ${['histoire','antiquite'].includes(key) ? historyModularNavigation()+historyDepthCatalog() : ''}
    ${key==='histoire'?historyCitiesCoursePanel()+`<p><button type="button" class="title-action" data-campus-click="openHistoryCycleOneExam">Évaluation du cycle I · Origines et méthodes</button></p>
      <p><button type="button" class="title-action" data-campus-click="openHistoryCycleTwoExam">Évaluation du cycle II · Premières villes et États</button></p>
      <p><button type="button" class="title-action" data-campus-click="openHistoryCycleThreeExam">Évaluation du cycle III · Royaumes et empires d’Asie</button></p>
      <p><button type="button" class="title-action" data-campus-click="openHistoryCycleFourExam">Évaluation du cycle IV · Méditerranée et empires</button></p>
      <p><button type="button" class="title-action" data-campus-click="openHistoryCycleFiveExam">Évaluation du cycle V · Mondes africains, américains et océaniens</button></p>
      <p><button type="button" class="title-action" data-campus-click="openHistoryAssessment|history-cycle-six-assessment">Évaluation du cycle VI · Connexions et comparaison</button></p>
      <details class="card"><summary>Évaluations semestrielles et dossier annuel</summary>
        <p><button type="button" class="title-action" data-campus-click="openHistoryAssessment|history-semester-one-assessment">Semestre I · Deux transitions néolithiques</button></p>
        <p><button type="button" class="title-action" data-campus-click="openHistoryAssessment|history-semester-two-assessment">Semestre II · Deux politiques impériales</button></p>
        <p><button type="button" class="title-action" data-campus-click="openHistoryAssessment|history-annual-assessment">Dossier annuel · Comparaison et défense orale</button></p>
      </details>`:''}
    ${key==='biologie-marine'?marineToolsGuide(true):''}
    ${key==='physique'?'<details class="card"><summary>Explorer la physique librement</summary><p>Chaque leçon commence par une question et une prédiction à mettre à l’épreuve, puis développe le raisonnement et un exemple résolu. Tu n’as pas besoin d’ouvrir les articles pour apprendre. Les six cycles sont accessibles dans l’ordre ou séparément. Les laboratoires restent virtuels.</p></details>':''}
    ${key==='philosophie'?'<details class="card"><summary>Explorer la philosophie librement</summary><p>Choisissez une question, un auteur ou une méthode sans ordre imposé. Les six cycles de première année sont accessibles librement. Les exercices et les évaluations permettent de travailler les acquis de chaque cycle.</p></details>':''}
    ${key==='litterature'?'<details class="card"><summary>Explorer la littérature librement</summary><p>Choisissez une œuvre, une forme ou une méthode. Les six cycles sont accessibles dans l’ordre ou séparément ; les dossiers et exercices restent utilisables hors connexion.</p></details>':''}
    ${key==='physique'?physicsPracticeList():''}
    ${key==='litterature'?tolkien2027CourseCard():''}
    ${key==='litterature'?literatureModules():key==='physique'?physicsModules():key==='logique'?logicModules():key==='informatique'?infoModules():a1Blocks?a1Modules():lessonRows()}
    ${key === 'histoire' ? '<article class="card"><h3><button class="title-action" data-campus-click="showAntiquite">Grèce et Rome · cycle Méditerranée et empires</button></h3></article>' : ''}
    ${key === 'antiquite' ? '<p><button data-campus-click="showCivilisations">Retour aux enseignements d’histoire</button></p>' : ''}
    ${entryResource ? `<details class="card"><summary>Pour commencer (facultatif)</summary>
      <p>${readingBadge(entryResource[1])}<a href="${e(entryResource[1])}" target="_blank" rel="noopener">${e(entryResource[0])}</a> · Connexion requise.</p>
    </details>` : ''}
    ${links.map(([url, label]) => `<p><a href="${url}" target="_blank" rel="noopener">${label}</a></p>`).join('')}`;
  v.querySelector('.lesson-list')?.before(offlineCourseControls(course));
  if(key==='physique')bindPhysicsPracticeList(v);
  bindA1Projects(v);
  v.querySelectorAll('[data-lesson]').forEach(button => {
    button.addEventListener('click', () => showLesson(course, Number(button.dataset.lesson)));
  });
}

function historyDepthCatalog(){
 const courses=[histoire,antiquite];
 const available=courses.flatMap(course=>course.lessons.map((lesson,index)=>({course,lesson,index})));
 const button=(course,index,section,label)=>'<p><button type="button" class="title-action" data-campus-click="spaceLesson|'+e(course.key)+'|'+e(course.lessons[index].id)+'|'+e(section)+'">'+e(label)+'</button></p>';
 const advanced=available.filter(({course,lesson})=>course.key==='histoire'&&historySeminars[lesson.id]&&lesson.sources?.[historySeminars[lesson.id].source]);
 const themes=['Paléoanthropologie et paléogénétique','Archéologie et méthodes de datation','Origines de l’agriculture','Urbanisation et États comparés','Institutions et pouvoirs antiques'];
 return '<details class="card"><summary>Approfondissements disponibles</summary><p>Choisissez librement un travail universitaire, sans prérequis obligatoire.</p><h4>Séminaires approfondis ('+advanced.length+')</h4>'+advanced.map(({course,lesson,index})=>button(course,index,'lesson-history-seminar',historySeminars[lesson.id].title)).join('')+'<h4>Lecture critique des sources</h4>'+available.filter(({lesson})=>historyCriticalDocumentItems(lesson).length).map(({course,lesson,index})=>button(course,index,'history-critical-documents',lesson.title)).join('')+'</details><details class="card"><summary>Horizons de spécialisation · à construire</summary><p>Thèmes proposés pour de futurs modules, non disponibles comme cours. Leur rédaction et leur validation scientifique restent nécessaires.</p><ul>'+themes.map(t=>'<li>'+e(t)+'</li>').join('')+'</ul></details>';
}

function historyProgrammeCycles() {
  const historicalLessons = ids=>ids.map(id=>[histoire,id]);
  const cycleLessons = cycle=>historicalLessons(histoire.lessons.filter(lesson=>lesson.historyCycle===cycle).map(lesson=>lesson.id));
  return [
    ['Cycle I · Origines et méthodes', historicalLessons(histoire.lessons.slice(0,6).map(lesson=>lesson.id))],
    ['Cycle II · Premières villes et États', historicalLessons(historyCycleTwoIds)],
    ['Cycle III · Royaumes et empires d’Asie', cycleLessons(3)],
    ['Cycle IV · Méditerranée et empires', [
      [histoire,'pheniciens-carthage'],[antiquite,'athenes'],[antiquite,'empire-athenien'],
      [histoire,'alexandre-royaumes-hellenistiques'],[antiquite,'republique-romaine'],[antiquite,'auguste']
    ]],
    ['Cycle V · Mondes africains, américains et océaniens', cycleLessons(5)],
    ['Cycle VI · Connexions et comparaison', [...cycleLessons(6),...historicalLessons(['comparaison'])]]
  ];
}

function historyModularNavigation() {
  const entries = historyProgrammeCycles().map(([label,lessons])=>`<h4>${e(label)}</h4><ul>${lessons.map(([course,id])=>{
    const lesson=course.lessons.find(item=>item.id===id);
    return `<li><button type="button" class="title-action" data-campus-click="spaceLesson|${course.key}|${id}">${e(lesson.title)}</button></li>`;
  }).join('')}</ul>`).join('');
  return `<details class="card"><summary>Explorer librement les enseignements d’histoire</summary>
    <p>Choisissez un thème sans ordre imposé. Les parcours chronologiques restent disponibles.</p>${entries}</details>`;
}

function lessonProgressKey(courseKey, lessonId) {
  return courseKey === 'histoire' ? lessonId : `${courseKey}:${lessonId}`;
}

function evolutionFossils(){
const docs=[['Jebel Irhoud · Maroc','Reconstruction scientifique par tomodensitométrie de plusieurs fossiles originaux, environ 300 000 ans. Philipp Gunz, MPI EVA Leipzig, CC BY-SA 2.0 (image signalée sur la page source).','https://humanorigins.si.edu/research/whats-hot-human-origins/our-species-arose-least-300000-years-ago','Comparez le profil facial et la forme de la boîte crânienne.','La face relativement moderne coexiste avec une boîte crânienne allongée.'],['Lucy · AL 288-1 · Hadar, Éthiopie','Squelette partiel d’Australopithecus afarensis, environ 3,2 millions d’années. La page présente notamment un squelette reconstitué, crédit Chip Clark, Smithsonian.','https://humanorigins.si.edu/evidence/human-fossils/fossils/al-288-1','Quels caractères du bassin renseignent sur la bipédie ?','Un bassin court et large participe au maintien du tronc lors de la marche.'],['La Ferrassie 1 · Dordogne, France','Crâne néandertalien découvert en 1909 ; photographies créditées au Smithsonian, James Di Loreto et Donald H. Hurlbert pour le profil.','https://humanorigins.si.edu/evidence/human-fossils/fossils/la-ferrassie','Observez le front et l’ouverture nasale.','Le front est bas et incliné ; l’ouverture nasale est large. Ces caractères ne démontrent pas une infériorité cognitive.'],['Collection 3D · Smithsonian','Numérisations de fossiles, dont Cro-Magnon 1 et La Ferrassie 1. Consulter la notice individuelle pour distinguer original et moulage.','https://humanorigins.si.edu/evidence/3d-collection/fossils','Comparez les profils dans une orientation similaire.','Une comparaison de forme exige des orientations et des échelles contrôlées.']];
return '<h3>Atlas : observer les documents scientifiques</h3><p>Notices consultées le 27/11/2026. Documents hébergés par les institutions, accès internet requis. Aucune photographie protégée reproduite localement.</p>'+docs.map(([title,desc,url,q,a])=>'<section class="card"><h4>'+e(title)+'</h4><p>'+e(desc)+'</p><a target="_blank" rel="noopener" href="'+e(url)+'">Observer le document institutionnel</a><p>'+e(q)+'</p><details><summary>Correction</summary><p>'+e(a)+'</p></details></section>').join('');
}

function evolutionAnatomy(){
return '<figure class="history-overview"><svg viewBox="0 0 340 150" width="100%" role="img" aria-label="Comparaison schématique de deux formes de boîte crânienne"><g fill="none" stroke="currentColor" stroke-width="2"><path d="M20 85 Q5 20 85 25 Q145 25 145 75 L125 95 L125 116 L90 116 L70 96 Z"/><path d="M190 85 Q165 12 235 12 Q300 12 305 75 L285 95 L285 116 L250 116 L230 96 Z"/><path d="M82 89 L112 89 M242 89 L272 89"/></g><g fill="currentColor" font-size="10" text-anchor="middle"><text x="83" y="135">Forme allongée</text><text x="247" y="135">Forme plus globulaire</text></g></svg><figcaption>Schéma conceptuel, non métrique, non reproduction de fossiles : évolution en mosaïque de la face et de la boîte crânienne. Voir Hublin et al. [3].</figcaption></figure>';
}
const evolutionQuizItems=[['Que date la thermoluminescence du silex ?',['La dernière chauffe suffisante','La naissance du fabricant','La formation de la roche'],0,'Le signal est réinitialisé par une chauffe suffisante.'],['Quel est le recouvrement des deux intervalles publiés ?',['254 000–349 000','281 000–318 000','286 000–315 000'],1,'Le maximum des bornes basses et le minimum des bornes hautes donnent 281 000–318 000.'],['Que signifie évolution en mosaïque ?',['Tous les caractères changent ensemble','Les caractères évoluent à des rythmes différents','Les espèces suivent une échelle'],1,'La face et la boîte crânienne peuvent évoluer différemment.'],['Que démontre le génome étudié par Slon et al. ?',['Une origine unique de Sapiens','Une filiation directe de tous les humains','Une reproduction entre Néandertaliens et Denisoviens'],2,'Cet individu avait une mère néandertalienne et un père denisovien.']];
const evolutionQuizIntervals='Âges publiés à Jebel Irhoud. Silex chauffés de la couche 7 : 281 000 à 349 000 ans. Dent d’Irhoud 3 : 254 000 à 318 000 ans.';

function evolutionQuiz(lesson){
  const sections=[4,4,3,5];
  return '<h3>Quiz complémentaire</h3>'+evolutionQuizItems.map(([question,options,answer,why],index)=>
    `<fieldset><legend>${e(question)}</legend>${index===1?`<p>${e(evolutionQuizIntervals)}</p>`:''}
      ${options.map((option,i)=>`<label class="quiz-option"><input type="radio" name="evo-extra-${index}" value="${i}"> ${e(option)}</label>`).join('')}
      <button type="button" data-evo-answer="${answer}" data-evo-why="${e(why)}">Vérifier</button><p role="status"></p>
      ${historySectionLinks(lesson,[sections[index]],'Passage du cours.')}</fieldset>`
  ).join('');
}

function migrationCardDefinitions(){return [["Que prouve une occupation datée ?","Une présence locale, pas une filiation ni un itinéraire."],["Où se trouve Dmanisi ?","Dans le Caucase, en Géorgie."],["Âge des occupations de Dmanisi selon l’étude de 2022 ?","Environ 1,80–1,76 Ma."],["Volume endocrânien de D4500 ?","546 cm³."],["Que désigne le Sahul ?","Australie et Nouvelle-Guinée réunies lors des bas niveaux marins."],["Quel fossile a été découvert à Misliya ?","Un maxillaire attribué à Homo sapiens."],["Datation proposée de Misliya ?","194–177 ka, estimation discutée."],["Datation proposée de Madjedbebe ?","Environ 65 ka, estimation discutée."],["Que trouve-t-on à White Sands ?","Des empreintes humaines datées vers 23–21 ka."],["Que mesure la luminescence OSL ?","Le temps depuis la dernière exposition lumineuse des grains."],["Quel biais affecte les graines aquatiques ?","Le carbone ancien peut augmenter leur âge apparent."],["1,80 Ma équivaut à combien de ka ?","1 800 ka."]];}
function lessonCardDefinitions(lesson){return lesson.flashcards || (lesson.id==='migrations-humaines'?migrationCardDefinitions():lesson.id==='evolution-humaine'?[['Pourquoi un arbre plutôt qu’une échelle ?','Divergence, coexistence et échanges génétiques.'],['Évolution en mosaïque ?','Caractères évoluant à des rythmes différents.'],['Âge des silex ?','315 000 ± 34 000 ans.'],['Un fossile date-t-il la naissance de son espèce ?','Non, il atteste sa présence.'],['Parents de l’individu étudié en 2018 ?','Mère néandertalienne et père denisovien.'],['Modèle panafricain ?','Participation possible de plusieurs populations africaines.']]:lesson.quiz?[[lesson.quiz[0],lesson.quiz[1][lesson.quiz[2]]+' · '+lesson.quiz[3]]]:[]);}
function lessonCardKey(course,lesson,i){return lesson.id==='migrations-humaines'?'builtin:migrations-humaines:'+i:'builtin:'+course.key+':'+lesson.id+':'+i;}
function builtinStudyCards(){return allStudyCourses().flatMap(course=>course.lessons.flatMap(lesson=>lessonCardDefinitions(lesson).map(([question,answer],i)=>({question,answer,key:lessonCardKey(course,lesson,i)}))));}
function migrationFlashcards(lesson){
 const cards=lessonCardDefinitions(lesson);if(!cards.length)return '';
 return '<section class="card" id="migration-flashcards"><h3>Flashcards · rappel actif</h3><p>Formulez votre réponse avant de retourner la carte.</p><label><input type="checkbox" id="migration-due-only"> Réviser uniquement les cartes dues ou nouvelles</label><p id="migration-due-count"></p><p id="migration-card-count" role="status"></p><h4 id="migration-card-question"></h4><details id="migration-card-answer"><summary>Retourner la carte</summary><p></p></details><p id="migration-card-level"></p><div><button type="button" id="migration-card-missed">À revoir</button> <button type="button" id="migration-card-known">Retrouvé sans aide</button></div><div><button type="button" id="migration-card-prev">Précédente</button> <button type="button" id="migration-card-next">Suivante</button></div><script type="application/json" id="migration-card-data">'+JSON.stringify(cards)+'</script></section>';
}
function bindMigrationFlashcards(v,course,lesson){
 const root=v.querySelector('#migration-flashcards');if(!root)return;
 const cards=JSON.parse(root.querySelector('#migration-card-data').textContent);let i=0;
 const answer=root.querySelector('#migration-card-answer'),filter=root.querySelector('#migration-due-only');
 const known=root.querySelector('#migration-card-known'),missed=root.querySelector('#migration-card-missed');
 const reviewAt=n=>S.reviews?.[lessonCardKey(course,lesson,n)];
 const due=n=>!reviewAt(n)||reviewDue(reviewAt(n));
 const indices=()=>cards.map((_,n)=>n).filter(n=>!filter.checked||due(n));
 function render(){
 const pool=indices();if(!pool.includes(i))i=pool[0]??-1;
 root.querySelector('#migration-due-count').textContent=cards.filter((_,n)=>due(n)).length+' cartes dues ou nouvelles sur '+cards.length;
 root.querySelector('#migration-card-count').textContent=pool.length?(pool.indexOf(i)+1)+' / '+pool.length:'Aucune carte à réviser dans cette sélection.';
 root.querySelector('#migration-card-question').textContent=i<0?'':cards[i][0];
 answer.querySelector('p').textContent=i<0?'':cards[i][1];answer.open=false;answer.hidden=i<0;
 const review=i<0?null:reviewAt(i);root.querySelector('#migration-card-level').textContent=i<0?'':review?'Niveau '+(review.step+1)+'/5 · prochain rappel '+reviewDate(review):'Non évaluée';
 known.disabled=missed.disabled=true;
 }
 answer.ontoggle=()=>{known.disabled=missed.disabled=i<0||!answer.open;};
 for(const [button,correct] of [[known,true],[missed,false]])button.onclick=()=>{
 if(i<0||!answer.open)return;
 const key=lessonCardKey(course,lesson,i),reviews={...S.reviews,[key]:nextMemoryReview(reviewAt(i),correct,localStudyDate())};
 if(!auditSave({reviews}))return;
 const pool=indices();i=pool.find(n=>n>i)??pool[0]??-1;render();
 };
 function move(delta){const pool=indices();if(pool.length){i=pool[(pool.indexOf(i)+delta+pool.length)%pool.length];render();}}
 root.querySelector('#migration-card-prev').onclick=()=>move(-1);
 root.querySelector('#migration-card-next').onclick=()=>move(1);
 filter.onchange=render;render();
}

function migrationMap(lesson){
 if(lesson.id!=='migrations-humaines')return '';
 const sites=[['Dmanisi',41.33,44.34,1850,'1,85–1,78 Ma','Outils des niveaux anciens',1],['Misliya',32.74,34.97,194,'194–177 ka, discuté','Maxillaire',4],['Madjedbebe',-12.5,132.9,65,'65 ka, discuté','Outils et sédiments',6],['White Sands',32.8,-106.2,23,'23–21 ka','Empreintes et datations indépendantes',7]];
 const xy=(lat,lon)=>[180+lon,90-lat];
 const land=['M12 30 L32 19 65 15 85 25 100 48 82 62 65 59 58 76 48 72 35 55 18 48Z','M78 77 L104 81 119 100 111 127 96 148 85 133 78 110Z','M151 38 L174 24 207 25 225 15 270 19 313 27 345 45 325 65 299 69 282 85 263 72 250 91 233 73 216 65 199 58 184 58 171 51Z','M165 65 L195 63 213 82 204 110 190 125 178 112 169 91 155 79Z','M286 111 L307 103 330 115 335 132 312 139 291 130Z','M265 93 L285 98 300 102 295 106 273 102Z','M110 8 L145 6 140 23 125 32 112 23Z'];
 return '<section class="card" id="migration-map"><h3>Atlas interactif : quatre sites, quatre preuves</h3><p>Fond schématique des continents actuels, non paléogéographique. Positions approximatives. Aucun itinéraire démontré.</p><label for="migration-time">Filtrer selon la borne ancienne indicative</label><select id="migration-time"><option value="0">Tous les sites</option><option value="1000">Au moins 1 Ma</option><option value="100">Au moins 100 ka</option><option value="50">Au moins 50 ka</option><option value="20">Au moins 20 ka</option></select><svg viewBox="0 0 360 180" width="100%" role="img" aria-label="Carte schématique des quatre sites"><rect width="360" height="180" fill="#dcebf4"/>'+land.map(d=>'<path d="'+d+'" fill="#d6d3ad" stroke="#64745b" stroke-width=".7"/>').join('')+sites.map(([name,lat,lon,age],i)=>{const [x,y]=xy(lat,lon);return '<g data-migration-pin="'+i+'" data-age="'+age+'"><circle cx="'+x+'" cy="'+y+'" r="4" fill="#8b3028" stroke="white"/><text x="'+(x+(i===1?-6:6))+'" y="'+(y+(i===1?10:-5))+'" text-anchor="'+(i===1?'end':'start')+'" font-size="7" fill="#172c3c">'+(i+1)+'</text></g>'}).join('')+'</svg><div>'+sites.map(([name,lat,lon,age,date,proof,source],i)=>'<details data-migration-site="'+i+'" data-age="'+age+'"><summary>'+(i+1)+'. '+e(name)+' · '+e(date)+'</summary><p>'+e(proof)+'. <a href="'+e(historyReferenceUrl(lesson.sources[source-1][3]))+'" target="_blank" rel="noopener">Publication ['+source+']</a></p></details>').join('')+'</div><p role="status" id="migration-status">4 sites affichés.</p></section>';
}
function bindMigrationMap(v){
 const root=v.querySelector('#migration-map');if(!root)return;
 const filter=root.querySelector('#migration-time');
 filter.onchange=()=>{let n=0;root.querySelectorAll('[data-age]').forEach(el=>{const show=Number(el.dataset.age)>=Number(filter.value);el.style.display=show?'':'none';if(show&&el.matches('details'))n++;});root.querySelector('#migration-status').textContent=n+' sites affichés.';};
 root.querySelectorAll('[data-migration-pin]').forEach(pin=>{pin.style.cursor='pointer';pin.setAttribute('tabindex','0');pin.setAttribute('role','button');pin.setAttribute('aria-label','Ouvrir la notice du site '+(Number(pin.dataset.migrationPin)+1));pin.onkeydown=event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();pin.onclick();}};pin.onclick=()=>{const d=root.querySelector('[data-migration-site="'+pin.dataset.migrationPin+'"]');d.open=true;d.querySelector('summary').focus();};});
}

function archaeologyInteractive(lesson){
 if(lesson.id==='methodes-archeologiques')return '<section class="card"><h3>Laboratoire : lire une coupe fictive</h3><svg viewBox="0 0 320 180" width="100%" role="img" aria-label="Sol A sous remblai B, fosse C recoupant A et B, remplissage D"><rect x="10" y="25" width="300" height="65" fill="#c6a579"/><rect x="10" y="90" width="300" height="75" fill="#8f694c"/><path d="M125 25 L145 145 Q160 165 175 145 L195 25Z" fill="#d9cdb5" stroke="#48392e" stroke-dasharray="5 3" stroke-width="2"/><g fill="#241b15" font-size="15"><text x="35" y="65">B</text><text x="35" y="130">A</text><text x="155" y="70">D</text><text x="200" y="115">C</text></g></svg><p>C désigne le creusement, D son remplissage. Choisissez les événements du plus ancien au plus récent.</p>'+[1,2,3,4].map(n=>'<label>Événement '+n+' <select data-strata><option value="">Choisir</option>'+['A','B','C','D'].map(x=>'<option>'+x+'</option>').join('')+'</select></label>').join('')+'<button type="button" data-campus-click="checkStrata">Vérifier</button><p role="status" data-strata-result></p><details><summary>Un charbon ancien dans D date-t-il la fosse ?</summary><p>Non : il peut être résiduel et antérieur au remplissage.</p></details></section>';
 if(lesson.id!=='neolithiques')return '';
 const cases=[['Proche-Orient',38,35,'Vers 11 500 cal BP : gestion de populations, non date de domestication.',5],['Tianluoshan',121,30,'6 900–6 600 ans : bases d’épillets de riz.',2],['Balsas',-100,18,'Vers 8 700 cal BP : microrestes de maïs.',3],['Tilemsi',0.5,17,'Vers 2500–2000 av. n. è. : mil perlé domestiqué, repère local.',8],['Kuk',144,-6,'6 950–6 440 cal BP : aménagements interprétés comme indices de culture.',6]];
 return '<section class="card"><h3>Atlas comparatif des indices de domestication</h3><p>Repères géographiques approximatifs sur une grille latitude-longitude, sans frontières ni itinéraires. Les dates concernent des preuves différentes.</p><svg viewBox="0 0 360 180" width="100%" role="img" aria-label="Positions approximatives des cinq dossiers">'+[-60,-30,0,30,60].map(lat=>'<path d="M0 '+(90-lat)+' H360" stroke="currentColor" opacity=".2"/>').join('')+[-120,-60,0,60,120].map(lon=>'<path d="M'+(180+lon)+' 0 V180" stroke="currentColor" opacity=".2"/>').join('')+cases.map(([name,lon,lat],i)=>'<circle cx="'+(180+lon)+'" cy="'+(90-lat)+'" r="5" fill="#39766a"/><text x="'+(180+lon)+'" y="'+(80-lat)+'" font-size="10" text-anchor="middle" fill="currentColor">'+(i+1)+'</text>').join('')+'</svg>'+cases.map(([name,lon,lat,desc,ref],i)=>'<details><summary>'+(i+1)+'. '+e(name)+'</summary><p>'+e(desc)+' <a href="'+e(historyReferenceUrl(lesson.sources[ref-1][3]))+'" target="_blank" rel="noopener">Source ['+ref+']</a></p></details>').join('')+'</section>';
}
function checkStrata(root){
 const order=Array.from(root.querySelectorAll('[data-strata]'),el=>el.value);
 root.querySelector('[data-strata-result]').textContent=order.includes('')?'Complétez les quatre événements.':new Set(order).size!==4?'Utilisez chaque événement une seule fois.':order.join('')==='ABCD'?'Correct : A précède B ; C recoupe A et B ; D remplit C.':'Reprenez les relations de superposition et de recoupement.';
}

function historyCriticalDocumentItems(lesson){
 if(lesson.criticalDocuments)return lesson.criticalDocuments;
 const dossiers={
 'evolution-humaine':[[3,'Identifier les fossiles','Quels caractères anatomiques sont comparés ?','La morphologie permet de discuter une attribution taxonomique, mais ne mesure pas directement l’âge.'],[4,'Dater le contexte','Quel matériau est daté et comment est-il associé aux fossiles ?','La datation des silex chauffés renseigne sur leur dernière chauffe suffisante ; leur association stratigraphique est essentielle.'],[5,'Lire une preuve génétique','Que démontre le génome de cet individu ?','Une filiation individuelle entre deux populations ; pas la fréquence de ces unions.']],
 'migrations-humaines':[[1,'Lire une stratigraphie','Quels éléments relient les outils à la chronologie ?','Examiner les unités, leurs relations et les méthodes de datation ; une occupation ne démontre pas un itinéraire.'],[4,'Confronter une publication et sa critique','Quelle estimation est discutée dans la référence suivante ?','Comparer le matériau daté et les hypothèses de calcul avec la critique [5].'],[7,'Comparer des méthodes indépendantes','Pourquoi rechercher plusieurs matériaux datables ?','Des biais différents peuvent être évalués ; une convergence renforce une estimation sans supprimer toute incertitude.']],
 neolithiques:[[2,'Lire des proportions','Que mesurent les deux séries de pourcentages ?','Les caractères des bases d’épillets et la composition des restes végétaux ; ni l’une ni l’autre ne mesure directement les calories.'],[3,'Identifier des microrestes','Quelle distinction faire entre présence et domestication ?','L’identification et le contexte daté soutiennent une présence ; la transformation héréditaire demande des indices appropriés.'],[6,'Interpréter un aménagement','Quelles observations pourraient départager des fonctions différentes ?','Comparer les structures, les microrestes et leurs relations stratigraphiques.']]
 };
 Object.assign(dossiers,{
 mobilites:[[2,'Saison de chasse et durée de résidence','Une saison de mort des gazelles suffit-elle à établir une résidence permanente ?','Non : distinguer événement de chasse, dépôt et durée de résidence. Chercher des indices indépendants.']],
 'villages-neolithiques':[[1,'Lire une notice patrimoniale','Que peut-on déduire des ouvrages collectifs de Jéricho ?','Ils attestent des travaux coordonnés ; leur fonction et les institutions responsables demandent des preuves complémentaires.'],[2,'Interpréter une série bioarchéologique','Quels biais faut-il examiner avant de comparer la santé des habitants ?','Composition des échantillons, âge, conservation et durée des phases ; les sépultures ne représentent pas nécessairement toute la population.']],
 'methodes-archeologiques':[[1,'Comprendre une courbe de calibration','Pourquoi un âge radiocarbone ne correspond-il pas directement à un âge calendaire ?','La concentration atmosphérique du carbone 14 a varié ; la calibration peut produire plusieurs intervalles.'],[2,'Lire un résultat calibré','Comment présenter plusieurs intervalles associés à une probabilité totale ?','Conserver les intervalles et leur niveau de probabilité, sans les remplacer par une moyenne unique.']],
 'nubie-kerma':[[1,'Comparer les assemblages du cimetière L','Quelles pertes modifient la comparaison entre tombes ?','Le pillage et le déplacement touchent l’inventaire. Comparer les tailles de tombes et les objets restés en place.']],
 uruk:[[3,'Décrire une tablette comptable','Distinguez le support, les signes et leur interprétation par le catalogue.','La notice permet de contextualiser une interprétation administrative ; un compte ne représente pas toutes les activités urbaines.']],
 nil:[[4,'Lire une image royale','Une scène de domination prouve-t-elle une victoire précise ?','Distinguer description iconographique, interprétation politique et identification éventuelle d’un événement.'],[5,'Comparer deux contextes royaux','Quels éléments faut-il contrôler avant de rapprocher Qustul et Narmer ?','Provenance, chronologie, fonction des objets et motifs ; une ressemblance ne suffit pas à établir un emprunt.']],
 indus:[[2,'Tester une hypothèse environnementale','Quelles données permettraient de relier les changements fluviaux aux transformations du peuplement ?','Comparer chronologies, localisations et mécanismes ; rechercher des explications concurrentes.']],
 chine:[[4,'Lire une archive divinatoire','Une question royale sur la récolte décrit-elle les pratiques de toute la société ?','Non : identifier le contexte de production et compléter par des traces issues des habitats et des activités agricoles.']],
 ameriques:[[1,'Dater un ensemble monumental','Que date directement un échantillon organique ?','Le matériau analysé ; son lien avec la construction doit être argumenté.'],[3,'Comparer les pratiques funéraires','Pourquoi comparer plusieurs ensembles résidentiels ?','Pour examiner la diversité interne et éviter de généraliser une pratique locale.']],
 comparaison:[[2,'Comparer les formes urbaines','Quel critère commun permettrait de comparer Djenné-Djeno et Uruk ?','Choisir une propriété observable à une échelle comparable, par exemple la distribution des activités, et expliciter les limites documentaires.']]
 });
 Object.assign(dossiers,{
 athenes:[[2,'Lire une oraison funèbre','Dans le passage II, 37, distinguez les principes politiques revendiqués des pratiques que le texte ne permet pas de vérifier.','Le discours transmis par Thucydide présente un idéal civique ; confronter cet idéal aux règles de citoyenneté et aux exclusions. Ce texte ne constitue pas un relevé exhaustif des pratiques.'],[1,'Confronter un texte ancien et un cours universitaire','Quels éléments du cours de Yale permettent de contextualiser les institutions évoquées par Thucydide ?','Distinguer les institutions, leurs transformations et les conditions de participation ; citer la séance effectivement consultée.']],
 'empire-athenien':[[2,'Alliance et contrainte : Naxos','Dans I, 98, relevez les faits rapportés et distinguez-les de leur interprétation. Consultez aussi I, 99 dans la même édition.','Le récit de la soumission de Naxos permet de discuter les limites de l’autonomie des alliés ; la perspective de Thucydide doit être contextualisée.']],
 'republique-romaine':[[1,'Comparer les institutions républicaines','Construisez un tableau distinguant magistratures, Sénat et assemblées : compétences, recrutement, limites.','La synthèse moderne sert à contextualiser les institutions ; ne pas assimiler leurs compétences à une séparation moderne des pouvoirs.'],[2,'Expansion et crise politique','Distinguez les événements de la fin de la République des hypothèses expliquant leurs liens.','Comparer les mécanismes militaires, sociaux et institutionnels ; la succession chronologique ne suffit pas à démontrer une causalité.']],
 auguste:[[2,'Lire une inscription de légitimation','Dans les Res Gestae, paragraphe 34, relevez la distinction revendiquée entre autorité et pouvoir. Qui parle et dans quel intérêt ?','Il s’agit de la présentation de son propre pouvoir par Auguste ; confronter ses affirmations aux compétences et ressources effectivement détenues.'],[4,'Comparer deux discours politiques','Comparez les valeurs revendiquées dans Thucydide II, 37 et les Res Gestae 34, sans assimiler leurs contextes.','Distinguer genres, auteurs, publics et institutions : éloge civique transmis par un historien et bilan politique monumental à la première personne.']]
 });
 return (dossiers[lesson.id]||[]).filter(([ref])=>lesson.sources?.[ref-1]);
}
function historyCriticalDocuments(lesson){
 const items=historyCriticalDocumentItems(lesson);if(!items.length)return '';
 return '<section class="card" id="history-critical-documents" tabindex="-1"><h3>Atelier de lecture critique des publications</h3><p>Consignes de lecture, non extraits des articles. Notez votre hypothèse avant de consulter le corrigé. Les publications peuvent nécessiter une connexion ou un accès institutionnel.</p>'+items.map(([ref,title,q,answer],i)=>{const source=lesson.sources[ref-1];return '<article id="history-document-'+i+'" tabindex="-1"><h4>'+e(title)+'</h4><p><a href="'+e(historyReferenceUrl(source[3]))+'" target="_blank" rel="noopener">'+e(source[0]+' · '+source[1]+' ('+source[2]+')')+'</a></p><p>'+e(q)+'</p><details><summary>Repères de correction</summary><p>'+e(answer)+'</p></details></article>';}).join('')+'</section>';
}

function evolutionLivingKinship(){
 return historyEvidenceFigure('Humains, chimpanzés et bonobos',
  'Un premier embranchement sépare la lignée humaine de celle du genre Pan. Un second sépare la lignée des chimpanzés de celle des bonobos.',
  `<path d="M170 27V48H62V102 M170 48H230V73H178V102 M230 73H286V102" fill="none" stroke="currentColor" stroke-width="2"/>
    <g fill="currentColor" text-anchor="middle" font-size="12">
     <text x="170" y="19">Population ancestrale commune</text>
     <text x="62" y="119">Humains</text>
     <text x="178" y="119">Chimpanzés</text>
     <text x="286" y="119">Bonobos</text>
    </g>`,
  132,'Schéma original de parenté, sans échelle de temps, d’après Prüfer et al. [9]. La position des extrémités peut changer quand on pivote une branche. Les bifurcations restent les mêmes.');
}

function evolutionKinship(){
 return '<section class="card"><h3>Parentés génétiques : trois lignées</h3><figure><svg viewBox="0 0 340 190" width="100%" role="img" aria-label="Sapiens est une lignée sœur du groupe Néandertal et Denisova ; des échanges génétiques relient ces lignées"><g stroke="currentColor" stroke-width="2" fill="none"><path d="M170 28 V48 H60 V128 M170 48 H235 V75 H175 V128 M235 75 H290 V128"/><path stroke="#b37a35" stroke-dasharray="5 4" d="M60 116 H175 M175 105 H290"/></g><g fill="currentColor" font-size="11" text-anchor="middle"><text x="170" y="18">Population ancestrale commune</text><text x="60" y="145">Sapiens</text><text x="175" y="145">Néandertal</text><text x="290" y="145">Denisova</text><text x="170" y="172">Pointillés : échanges génétiques documentés</text></g></svg><figcaption>Schéma simplifié, non daté, non exhaustif. Les branches représentent des divergences de populations, non des individus.</figcaption></figure><details><summary>Que démontre le génome étudié par Green et al. ?</summary><p>Des échanges génétiques entre Néandertaliens et ancêtres de certaines populations humaines actuelles. <a href="https://doi.org/10.1126/science.1188021" target="_blank" rel="noopener">Étude [2]</a>.</p></details><details><summary>Que démontre le fossile étudié par Slon et al. ?</summary><p>Un individu avait une mère néandertalienne et un père denisovien. <a href="https://doi.org/10.1038/s41586-018-0455-x" target="_blank" rel="noopener">Étude [5]</a>.</p></details></section>';
}

function evolutionExtras(lesson){
 if(lesson.id!=='evolution-humaine')return '';
 const species=[['Sahelanthropus',7,6],['Orrorin',6.1,5.7],['Ardipithecus kadabba',5.8,5.2],['Ardipithecus ramidus',4.4,4.4],['A. anamensis',4.2,3.8],['A. afarensis',3.85,2.95],['A. africanus',3.3,2.1],['P. boisei',2.3,1.2],['H. habilis',2.4,1.4],['H. erectus',1.89,.11],['H. heidelbergensis',.7,.2],['Néandertal',.4,.04],['H. naledi',.335,.236],['H. floresiensis',.1,.06],['H. sapiens',.3,0]];
 const timeline=max=>{const rows=species.filter(s=>s[2]<=max);return '<svg viewBox="0 0 340 '+(35+rows.length*21)+'" width="100%" role="img" aria-label="Chronologie indicative des fossiles"><text x="145" y="12" fill="currentColor" font-size="10">'+max+' Ma</text><text x="325" y="12" fill="currentColor" font-size="10">0</text>'+rows.map((s,i)=>'<text x="2" y="'+(32+i*21)+'" font-size="10" fill="currentColor">'+e(s[0])+'</text><rect x="'+(145+185*(1-Math.min(max,s[1])/max))+'" y="'+(22+i*21)+'" width="'+Math.max(2,185*(Math.min(max,s[1])-s[2])/max)+'" height="12" rx="2" fill="#39766a" stroke="currentColor" stroke-width=".5"><title>'+e(s[0])+' : '+s[1]+' à '+s[2]+' Ma</title></rect>').join('')+'</svg>';};
 const compare='<section class="card"><h4>Comparer les périodes attestées</h4><p>Choisissez deux taxons. Le chevauchement des intervalles ne prouve ni rencontre ni parenté directe.</p>'+[0,1].map((n)=>'<label>Taxon '+(n+1)+' <select data-evo-range="'+n+'" data-campus-change="compareEvolutionRanges">'+species.map((s,i)=>'<option value="'+s[1]+','+s[2]+'" '+(i===(n?14:11)?'selected':'')+'>'+e(s[0])+'</option>').join('')+'</select></label>').join('')+'<p data-evo-result role="status">Néandertal et H. sapiens : recouvrement indicatif de 300 000 à 40 000 ans avant le présent.</p></section>';
 return evolutionKinship()+evolutionAnatomy()+evolutionFossils()+'<h3>Chronologie graphique</h3><figure class="history-overview">'+timeline(7)+'<figcaption>Intervalles fossiles indicatifs, non filiations. Source : Smithsonian [7]. Les bornes ne datent pas nécessairement l’apparition ou l’extinction des taxons.</figcaption><details><summary>Zoom sur le dernier million d’années</summary>'+timeline(1)+'</details></figure>'+compare+'<details class="card"><summary>Parentés et échanges : lire un arbre évolutif</summary><p>Les lignées divergent à partir de populations ancestrales. Les relations précises entre plusieurs taxons fossiles restent débattues. Les données génétiques attestent aussi des échanges entre certaines populations de Sapiens, Néandertaliens et Denisoviens. Une frise ne permet pas de déduire un arbre de filiation. Voir Green et al. [2] et Slon et al. [5].</p></details>';
}

function compareEvolutionRanges(section){
 const [a,b]=Array.from(section.querySelectorAll('[data-evo-range]'),el=>el.value.split(',').map(Number));
 const older=Math.min(a[0],b[0]), younger=Math.max(a[1],b[1]);
 const fmt=x=>Math.round(x*1000000).toLocaleString('fr-FR');
 section.querySelector('[data-evo-result]').textContent=older<younger?'Aucun recouvrement dans les intervalles indiqués.':older===younger?'Les intervalles se touchent vers '+fmt(older)+' ans avant le présent.':'Recouvrement indicatif : '+fmt(older)+' à '+fmt(younger)+' ans avant le présent. Ce résultat ne prouve pas une rencontre.';

}

// Each part names its first section by the existing zero-based section index.
const historyLessonPlans = {
  'evolution-humaine': [[0, 'Parentés et preuves'], [3, 'Jebel Irhoud et les populations humaines']],
  'migrations-humaines': [[0, 'Les premières dispersions du genre Homo'], [3, 'Les dispersions de Sapiens et leurs preuves']],
  mobilites: [[0, 'Échelles et rythmes de mobilité'], [3, 'Études de cas et interprétation des traces']],
  neolithiques: [[0, 'Définir et reconnaître la domestication'], [3, 'Comparer les trajectoires régionales'], [8, 'Conséquences et limites']],
  'villages-neolithiques': [[0, 'Deux formes d’habitat durable'], [3, 'Vie sociale, santé et mobilité']],
  'methodes-archeologiques': [[0, 'Contexte, stratigraphie et conservation'], [4, 'Datations et argumentation']],
  uruk: [[0, 'La ville et son approvisionnement'], [2, 'Comptes et échelles de comparaison']],
  nil: [[0, 'Le milieu et la formation du royaume'], [2, 'Frontières, royauté et travail']],
  indus: [[0, 'Formes et techniques urbaines'], [2, 'Archives lacunaires et transformations']],
  chine: [[0, 'Régions et temporalités'], [2, 'Archives divinatoires et preuves']],
  ameriques: [[0, 'Sites, contextes et chronologies'], [2, 'Habitat et coordination du travail']],
  comparaison: [[0, 'Choisir les critères et les terrains'], [2, 'Argumenter à partir de preuves incomplètes']],
  athenes: [[0, 'La cité et ses institutions'], [2, 'Participation et représentation politique']],
  'empire-athenien': [[0, 'Les mécanismes de l’alliance'], [2, 'Les indices de domination']],
  'republique-romaine': [[0, 'Institutions et conflits'], [2, 'Expansion et compétition politique']],
  auguste: [[0, 'La transformation des institutions'], [2, 'La continuité dans les discours']],
};

// Même figure sémantique dans le cours et dans la copie autonome ; aucun média distant.
function literatureStudyFigureMarkup(lesson,index) {
  const fig=lesson.literatureStudyFigure;
  if(!fig||fig.index!==index)return '';
  const uid='literature-figure-'+lesson.id+'-'+index;
  return `<figure class="literature-study-figure" aria-labelledby="${e(uid)}-caption" aria-describedby="${e(uid)}-note" style="margin:1rem 0;padding:.85rem;border:1px solid currentColor;border-radius:.65rem;overflow-wrap:anywhere">
    <figcaption id="${e(uid)}-caption" style="font-weight:700;margin-bottom:.65rem">${e(fig.caption)}</figcaption>
    ${fig.rows.map(([label,nodes])=>`<div style="margin:.5rem 0"><strong>${e(label)}</strong><ol role="list" aria-label="${e(label)}" style="display:flex;flex-wrap:wrap;gap:.4rem;list-style:none;padding:0;margin:.35rem 0">${nodes.map((node,i)=>`<li style="display:flex;align-items:center;gap:.35rem;max-width:100%;min-width:0">${i?'<span aria-hidden="true">→</span>':''}<span style="border:1px solid currentColor;border-radius:.4rem;padding:.35rem .55rem;min-width:0">${e(node)}</span></li>`).join('')}</ol></div>`).join('')}
    <small id="${e(uid)}-note">Schéma de lecture · ${e(fig.note)}</small></figure>`;
}

function renderLessonPlan(lesson, cite, courseKey) {
  const starts = lesson.plan || historyLessonPlans[lesson.id] || [[0, 'Cours']];
  const parts = starts.map(([start, title], part) => ({
    title,
    sections: lesson.sections.slice(start, starts[part + 1]?.[0]).map(([heading, paragraph], offset) => ({
      heading, paragraph, index: start + offset
    }))
  }));

  const plan = `<details class="card lesson-plan" open>
    <summary id="lesson-plan" tabindex="-1">Plan du cours</summary>
    <ol>${parts.map(({title, sections}, part) => `<li>
      <a href="#lesson-part-${part}" data-plan-link>${e(title)}</a>
      <ol style="list-style:none;padding-inline-start:1rem" role="list">${sections.map(({heading, index}, offset) => `<li>
        <a href="#lesson-section-${index}" data-plan-link>${part + 1}.${offset + 1} ${e(heading)}</a>
      </li>`).join('')}</ol>
    </li>`).join('')}</ol>
  </details>`;

  // Un encadré non numéroté ne décale ni les liens ni les clés d’annotations.
  const proof=lesson.historyProofReading;
  const proofMarkup=proof?`<aside class="card" aria-labelledby="history-proof-reading"><h4 id="history-proof-reading">${e(proof[0])}</h4><p>${e(proof[1])}</p></aside>`:'';
  const body = parts.map(({title, sections}, part) => `<section aria-labelledby="lesson-part-${part}">
    <h3 id="lesson-part-${part}" tabindex="-1">${part + 1}. ${e(title)}</h3>
    ${sections.map(({heading, paragraph, index}) => `${index === lesson.sections.length-1 ? proofMarkup : ''}<h3 role="heading" aria-level="4" id="lesson-section-${index}" tabindex="-1">${heading}</h3>${paragraph.split('\n\n').map((block,n)=>`<p data-lesson-paragraph="${n}">${cite(block)}</p>`).join('')}${lesson.id==='evolution-humaine'&&index===0?evolutionLivingKinship():''}${index===2&&lesson.periodOverview?cite(lesson.periodOverview):''}${a1TextualExampleMarkup(courseKey,lesson.id,heading)}${courseKey==='litterature'?literatureStudyFigureMarkup(lesson,index):''}`).join('')}
    <p><a href="#lesson-plan" data-plan-link>Retour au plan du cours</a></p>
  </section>`).join('');

  return {plan, body};
}

function historyQuiz(lesson) {
  const guidance = historyAssessmentGuidance[lesson.id];
  const [question, options, answer, rationale] = lesson.quiz;
  return [question, options, answer, guidance?.rationale || rationale];
}

function historySectionLinks(lesson, indices, label) {
  if (!indices?.length) return '';
  return `<p><strong>${label}</strong> ${indices.map(index =>
    `<a href="#lesson-section-${index}" data-plan-link>${e(lesson.sections[index][0])}</a>`).join(' · ')}</p>`;
}

function seminarModelAnswer(markup) {
  return `<p data-seminar-need-attempt>Rédige une première réponse pour comparer ton raisonnement au corrigé.</p><div data-seminar-model hidden>${markup}</div>`;
}

function historySeminarFeedback(lesson, guidance, isHistory) {
  if (!guidance) return '';
  if(!Array.isArray(guidance.rubric))return historySectionLinks(lesson,guidance.seminar,'Passages pour préparer le séminaire.');
  return `${historySectionLinks(lesson, guidance.seminar, 'Passages pour préparer le séminaire.')}
    <details id="seminar-course-guide"><summary>${isHistory?'Corrigé indicatif et barème':'Barème et pistes de réponse'}</summary>
      <h4>Barème sur 20</h4><ul>${guidance.rubric.map(criterion=>`<li>${e(criterion)}</li>`).join('')}</ul>
      ${seminarModelAnswer(String(guidance.answer||'').split('\n\n').filter(Boolean).map(paragraph=>`<p>${e(paragraph)}</p>`).join(''))}
    </details>`;
}

function renderPracticeQuiz([question, options],context,lesson) {
  return `<form id="lesson-practice-quiz">
    <fieldset><legend>${e(question)}</legend>${context?`<p>${e(context)}</p>`:''}${options.map((option, index) =>
      `<label class="quiz-option"><input type="radio" name="practice-answer" value="${index}" required> ${e(option)}</label>`
    ).join('')}${Number.isInteger(lesson?.practiceQuizSection)&&lesson.sections[lesson.practiceQuizSection]?
      historySectionLinks(lesson,[lesson.practiceQuizSection],'Passage du cours pour cette application.') : ''}
    ${lesson?.practiceQuizDossier&&lesson.dossier?'<p><a href="#lesson-dossier" data-plan-link>Relire aussi le dossier commenté.</a></p>':''}
    </fieldset>
    <button>Vérifier cet exercice</button>
    <p role="status"></p>
  </form>`;
}

function renderQuizComplement(lesson) {
  return `<form id="lesson-quiz-complement">
    <h3>Questions complémentaires</h3>
    ${lesson.quizComplement.map(([question,options,,,section],index)=>`
      <fieldset style="min-inline-size:0"><legend>${e(question)}</legend>
        ${options.map((option,choice)=>`<label class="quiz-option"><input type="radio" name="complement-${index}" value="${choice}" required> ${e(option)}</label>`).join('')}
        ${historySectionLinks(lesson,Number.isInteger(section)?[section]:[],'Passage du cours.')}
        <p data-complement-feedback></p>
      </fieldset>`).join('')}
    <button>Vérifier mes réponses</button><p role="status"></p>
  </form>`;
}

function updateSeminarWordCount(field) {
  const words = field.value.match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:[’'‑-][\p{L}\p{M}\p{N}]+)*/gu);
  const count = words?.length ?? 0;
  field.nextElementSibling.textContent = `${count} ${count > 1 ? 'mots' : 'mot'}`;
}

function seminarGradeDelta(grades,max=20){
 if(!Number.isFinite(grades?.first)||!Number.isFinite(grades?.revised))return 'La comparaison sera disponible après les deux évaluations.';
 const delta=grades.revised-grades.first;
 return 'Écart après révision : '+(delta>0?'+':'')+Number(delta.toFixed(2)).toLocaleString('fr-FR')+' points sur '+max+'.';
}

function seminarGradeForm(key, max, label = 'du séminaire') {
  const grades = S.seminarGrades?.[key];
  return `<form class="seminar-grades" data-seminar-grades="${e(key)}" data-max="${max}">
    <fieldset><legend>Notes ${label} sur ${max}</legend>
      <label>Premier rendu <input type="number" name="first" min="0" max="${max}" step="any" value="${e(grades?.first)}"></label>
      <label>Après correction et révision <input type="number" name="revised" min="0" max="${max}" step="any" value="${e(grades?.revised)}"></label>
      <p data-grade-delta aria-live="polite">${seminarGradeDelta(grades,max)}</p>
      <button type="submit">Enregistrer les notes</button>
      <p role="status"></p>
    </fieldset>
  </form>`;
}

function validSeminarGrades(grades) {
  const isRecord = value => value && typeof value === 'object' && !Array.isArray(value);
  return grades === undefined || (isRecord(grades) && Object.values(grades).every(entry =>
    isRecord(entry) && Object.keys(entry).length > 0 && Object.entries(entry).every(([stage, grade]) =>
      ['first', 'revised'].includes(stage) && Number.isFinite(grade) && grade >= 0 && grade <= 20)));
}

function bindSeminarGrades(view) {
  view.querySelectorAll('[data-seminar-grades]').forEach(form => {
    form.onsubmit = event => {
      event.preventDefault();
      const status = form.querySelector('[role="status"]');
      const key = form.dataset.seminarGrades;
      const max = Number(form.dataset.max);
      const scores = {};
      for (const stage of ['first', 'revised']) {
        const input = form.elements[stage];
        if (!input.validity.valid) {
          status.textContent = `Saisissez une note entre 0 et ${max}.`;
          return;
        }
        if (input.value !== '') scores[stage] = input.valueAsNumber;
      }
      const seminarGrades = {...S.seminarGrades};
      const previous=seminarGrades[key]||{};
      const merged={...previous,...scores};
      if (!Object.keys(merged).length){status.textContent='Saisissez au moins une note.';return;}
      seminarGrades[key]=merged;
      if(auditSave({seminarGrades})){
        for(const stage of ['first','revised'])form.elements[stage].value=merged[stage]??'';
        form.querySelector('[data-grade-delta]').textContent=seminarGradeDelta(merged,max);
        status.textContent='Notes enregistrées. Une case vide ne supprime pas une note existante.';
      }else status.textContent='Enregistrement impossible.';
    };
  });
}

function seminarQuestionText(markup) {
  const template=document.createElement('template');
  template.innerHTML=markup;
  return template.content.textContent.trim();
}
function seminarNextSteps(id, {question, correction, max=20}) {
  return `<section class="card seminar-next-steps" data-seminar-guide="${e(id)}" data-question="${e(question)}" data-correction="${e(correction||'')}" data-max="${max}">
    <h4>Que faire après ta réponse ?</h4>
    <p>Ton brouillon est sauvegardé pendant la saisie. Academia ne note pas ta réponse automatiquement.</p>
    <ol>
      <li><strong>Garde ton premier rendu.</strong> Choisis « Premier rendu », puis « Archiver cette version » avant de retoucher ton texte.</li>
      <li><strong>Relis ton travail.</strong> ${correction?'Le corrigé du cours est une réponse indicative, pas un commentaire sur ta copie.':'Ce séminaire ne propose pas de corrigé intégré. Appuie-toi sur les notions du cours pour te relire.'} Pour un retour personnalisé, prépare une demande, puis copie-la dans ChatGPT ou donne-la à une personne qui te relit. Rien n’est envoyé automatiquement.</li>
      <li><strong>Révise et archive à nouveau.</strong> Modifie ta réponse, choisis « Après révision » et archive-la séparément. Si tu as une note, reporte-la dans la case correspondante. Tu peux garder un commentaire reçu ou tes propres remarques, mais ce n’est pas obligatoire.</li>
    </ol>
    ${correction?`<button type="button" data-seminar-correction aria-controls="${e(correction)}">Voir le corrigé du cours</button>`:''}
    <button type="button" data-seminar-tutor disabled>Préparer une demande de correction</button>
    <p>Le bouton s’active dès que tu as écrit une réponse.</p>
  </section>`;
}
function bindSeminarGuides(view) {
  view.querySelectorAll('[data-seminar-guide]').forEach(guide=>{
    const field=document.getElementById(guide.dataset.seminarGuide);
    const correction=document.getElementById(guide.dataset.correction);
    const tutor=view.querySelector('[data-lesson-tutor]');
    const request=guide.querySelector('[data-seminar-tutor]');
    const associated=new Set([correction]);
    if(field.id==='seminar-answer')associated.add(view.querySelector('#seminar-course-correction'));
    const gated=[...associated].filter(Boolean).map(block=>[
      block.querySelector('[data-seminar-model]'),block.querySelector('[data-seminar-need-attempt]')
    ]);
    const archiveKey=field.closest('[data-seminar-key]')?.dataset.seminarKey;
    const update=()=>{
      const draft=Boolean(field.value.trim());
      request.disabled=!draft;
      const available=draft||Boolean(archiveKey&&S.seminarArchive?.[archiveKey]?.length);
      for(const [model,note] of gated){
        if(model)model.hidden=!available;
        if(note)note.hidden=available;
      }
    };
    field.addEventListener('input',update);
    update();
    const compare=guide.querySelector('[data-seminar-correction]');
    if(compare&&correction)compare.onclick=()=>{
      correction.open=true;
      const heading=correction.querySelector('summary');
      heading.focus({preventScroll:true});
      heading.scrollIntoView({block:'start'});
    };
    request.onclick=()=>{
      if(!field.value.trim())return;
      const rubric=correction?.querySelector('[data-seminar-rubric]')||correction?.querySelector('ul,ol')||correction;
      const items=rubric?.matches('ul,ol')?[...rubric.children].map(item=>'- '+item.textContent.trim()).join('\n'):rubric?.textContent.trim();
      tutor.prepareSeminarReview({question:guide.dataset.question,text:field.value,max:Number(guide.dataset.max),rubric:items});
      jumpToStudySection('lesson-tutor');
    };
  });
}
function seminarAnswer(id, key, options) {
  return `<div class="seminar-answer" data-seminar-key="${e(key)}">
    <label for="${id}">Ma réponse au séminaire</label>
    <textarea id="${id}" rows="7" maxlength="12000" aria-describedby="${id}-count"></textarea>
    <p id="${id}-count"></p>
    ${seminarNextSteps(id,options)}
    <label>Étape du rendu <select data-archive-stage><option value="first">Premier rendu</option><option value="revised">Après révision</option></select></label>
    <label>Retour reçu ou mes remarques (facultatif) <textarea data-archive-feedback rows="3" maxlength="12000"></textarea></label>
    <button type="button" data-archive-submit>Archiver cette version</button>
    <div data-archive-list></div>
    <p role="status"></p>
  </div>${seminarGradeForm(key, 20)}`;
}

function bindSeminarAnswers(view) {
  view.querySelectorAll('[data-seminar-key]').forEach(panel => {
    const key = panel.dataset.seminarKey;
    const field = panel.querySelector('textarea');
    const status = panel.querySelector('[role="status"]');
    field.value = S.notes[key] ?? "";
    updateSeminarWordCount(field);
    const list=panel.querySelector('[data-archive-list]');
    const feedback=panel.querySelector('[data-archive-feedback]');
    const stage=panel.querySelector('[data-archive-stage]');
    const records=()=>Array.isArray(S.seminarArchive?.[key])?S.seminarArchive[key].filter(x=>x&&typeof x.text==='string'&&typeof x.date==='string'):[];
    function renderArchive(){
      list.innerHTML=records().map((entry,i)=>'<details><summary>Version '+(i+1)+' · '+e(entry.stage==='first'?'Premier rendu':'Révision')+' · '+e(new Date(entry.date).toLocaleString('fr-FR'))+'</summary><p>Note archivée : '+e(entry.grade??'Non renseignée')+'</p><pre style="white-space:pre-wrap;overflow-wrap:anywhere">'+e(entry.text)+'</pre><p>Correction :</p><pre style="white-space:pre-wrap;overflow-wrap:anywhere">'+e(entry.feedback||'Non renseignée')+'</pre></details>').join('');
    }
    renderArchive();
    panel.querySelector('[data-archive-submit]').onclick=()=>{
      if(!field.value.trim()){status.textContent='Rédigez un travail avant de l’archiver.';return;}
      const entry={date:new Date().toISOString(),stage:stage.value,text:field.value,feedback:feedback.value,grade:S.seminarGrades?.[key]?.[stage.value]??null};
      const prior=records(),last=prior[prior.length-1];
      if(last&&['stage','text','feedback','grade'].every(k=>last[k]===entry[k])){status.textContent='Cette version est déjà archivée.';return;}
      const seminarArchive={...S.seminarArchive,[key]:[...prior,entry]};
      if(auditSave({seminarArchive})){renderArchive();status.textContent='Version archivée. Le brouillon reste modifiable.';}else status.textContent='Archivage impossible.';
    };
    field.oninput = () => {
      updateSeminarWordCount(field);
      const next = {...S, notes: {...S.notes, [key]: field.value}, noteDates: updatedNoteDates(key)};
      try {
        persistCampusState(next);
        S = next;
        syncLessonPath();
        status.textContent = 'Brouillon enregistré.';
      } catch {
        status.textContent = 'Enregistrement impossible.';
      }
    };
  });
}

const historyMasteryLevels=['Non évalué','Découvert','Compris','Appliqué','Maîtrisé','Consolidé'];
function historyMasteryPanel(lesson){
 return '<section class="card" data-history-mastery><h3>Maîtrise de la compétence</h3><p>'+e(lesson.goal)+'</p><p>Autoévaluation facultative, distincte de la note et de la validation du cours.</p><label>Niveau <select data-mastery-level>'+historyMasteryLevels.map((label,i)=>'<option value="'+i+'">'+label+'</option>').join('')+'</select></label><label>Preuve ou exemple de réussite <textarea data-mastery-evidence maxlength="2000" rows="3"></textarea></label><p>Pour « Consolidé », indiquez un rappel ou une application réussie après un délai.</p><button type="button" data-mastery-save>Enregistrer mon bilan</button><p role="status"></p><div data-mastery-history></div></section>';
}
function bindHistoryMastery(view,key){
 const root=view.querySelector('[data-history-mastery]');if(!root)return;
 const level=root.querySelector('[data-mastery-level]'),evidence=root.querySelector('[data-mastery-evidence]'),status=root.querySelector('[role="status"]');
 const records=()=>Array.isArray(S.historyMastery?.[key])?S.historyMastery[key].filter(x=>x&&Number.isInteger(x.level)&&x.level>=0&&x.level<6&&typeof x.date==='string'):[];
 function render(){
 const entries=records(),last=entries[entries.length-1];level.value=last?.level??0;evidence.value=last?.evidence??'';
 root.querySelector('[data-mastery-history]').innerHTML=entries.length?'<details><summary>Historique des bilans ('+entries.length+')</summary>'+entries.slice().reverse().map(x=>'<p><strong>'+e(historyMasteryLevels[x.level])+'</strong> · '+e(new Date(x.date).toLocaleDateString('fr-FR'))+'<br>'+e(x.evidence||'')+'</p>').join('')+'</details>':'';
 }
 root.querySelector('[data-mastery-save]').onclick=()=>{
 const n=Number(level.value),proof=evidence.value.trim();if(!Number.isInteger(n)||n<0||n>5)return;
 if(n>=3&&!proof){status.textContent='Indiquez un exemple concret de réussite.';return;}
 const prior=records(),last=prior[prior.length-1];if(last?.level===n&&last?.evidence===proof){status.textContent='Bilan déjà enregistré.';return;}
 if(auditSave({historyMastery:{...S.historyMastery,[key]:[...prior,{level:n,evidence:proof,date:new Date().toISOString()}]}})){render();status.textContent='Bilan enregistré.';}else status.textContent='Enregistrement impossible.';
 };render();
}

function historyBridges(lesson){
 const links={
 arbitrages:[['equilibre','Passer du choix individuel au marché']],
 equilibre:[['institutions','Modifier une règle'],['elasticite','Mesurer une réaction relative']],
 institutions:[['equilibre','Revenir au modèle de référence']],
 monnaie:[['crises','Distinguer monnaie et liquidité']],
 elasticite:[['equilibre','Relier prix et quantité']],
 crises:[['monnaie','Revoir les fonctions de la monnaie']],
 methodes:[['memoire','Comparer deux méthodes de révision'],['perception','Contrôler le contexte']],
 perception:[['methodes','Construire un protocole'],['emotions','Distinguer signal et interprétation']],
 memoire:[['methodes','Évaluer une comparaison expérimentale']],
 emotions:[['perception','Examiner le rôle du contexte']],
 sociale:[['methodes','Tester des explications concurrentes']],
 'intro-litterature':[['genres-litteraires','Comparer les conventions'],['odyssee','Étudier la transmission narrative']],
 'genres-litteraires':[['fable','Analyser une forme brève'],['tragedie','Étudier le dialogue dramatique']],
 'commentaire-litteraire':[['achebe','Argumenter sur le point de vue'],['heian','Contextualiser une lecture']],
 odyssee:[['achebe','Comparer les cadres narratifs']],
 fable:[['tragedie','Comparer les conflits de parole']],
 achebe:[['odyssee','Comparer les choix du narrateur']],
 tragedie:[['fable','Comparer les rapports de pouvoir']],
 heian:[['commentaire-litteraire','Relier contexte et indices textuels']],
 'introduction-philosophie':[['socrate','Éprouver une définition par le dialogue'],['confucius','Comparer les traditions']],
 socrate:[['conditions','Examiner les dépendances et les oppositions absolues'],['doute-argumentation','Formuler une objection']],
 confucius:[['aristote','Comparer la formation des dispositions morales'],['socrate','Comparer deux pratiques du dialogue']],
 conditions:[['doute-argumentation','Évaluer les raisons de croire']],
 'aristote-raisonnement':[['doute-argumentation','Évaluer la validité des arguments']],
 'doute-argumentation':[['descartes','Approfondir le doute méthodique']],
 aristote:[['confucius','Comparer les conceptions de la formation morale']],
 descartes:[['conditions','Comparer deux démarches philosophiques distinctes']],
 'intro-physique':[['mesures','Quantifier les écarts entre modèle et mesure'],['maths-physicien','Construire un modèle quantitatif']],
 mesures:[['intro-physique','Revenir aux hypothèses expérimentales'],['vitesse-acceleration','Exploiter des mesures de mouvement']],
 'maths-physicien':[['referentiels','Appliquer les fonctions au mouvement'],['prevoir-mouvement','Construire une prédiction']],
 referentiels:[['vitesse-acceleration','Décrire la vitesse dans un repère']],
 'vitesse-acceleration':[['prevoir-mouvement','Intégrer les conditions initiales'],['forces','Relier accélération et résultante']],
 'prevoir-mouvement':[['forces','Expliquer les changements de mouvement'],['energie','Comparer deux approches mécaniques']],
 forces:[['energie','Relier travail et énergie'],['referentiels','Préciser le référentiel']],
 energie:[['forces','Revenir aux interactions'],['intro-physique','Discuter les limites des modèles']],
 'evolution-humaine':[['mesures','Comprendre les incertitudes de datation'],['intro-physique','Distinguer modèle et observation']],
 'migrations-humaines':[['referentiels','Situer une observation dans un référentiel'],['mesures','Comparer des mesures incertaines']],
 mobilites:[['arbitrages','Explorer les choix sous contrainte']],
 neolithiques:[['arbitrages','Comparer les coûts et bénéfices de choix de subsistance']],
 'villages-neolithiques':[['mesures','Interpréter les mesures et leurs limites']],
 'methodes-archeologiques':[['mesures','Comprendre les incertitudes de mesure'],['doute-argumentation','Examiner les raisons de douter']],
 uruk:[['arbitrages','Étudier les décisions économiques']],
 nil:[['nubie-kerma','Étudier les sociétés nubiennes à partir de leurs propres archives'],['commentaire-litteraire','Distinguer description et interprétation']],
 'routes-terrestres':[['han-xuanquan','Relire le dossier du relais Han']],
 'reseaux-maritimes':[['aksoum-monnaie','Revoir la lecture des monnaies et des ports'],['pheniciens-carthage','Comparer les fonctions d’un port']],
 'religions-circulation':[['maurya-ashoka','Comparer l’adresse publique des édits'],['inde-vedique','Relire les étapes de transmission orale']],
 'techniques-matieres':[['oceanie-lapita','Comparer les observations sur les tessons']],
 'transformations-imperiales':[['auguste','Revenir au cadre du principat'],['han-xuanquan','Comparer avec un autre repère dynastique']],
 'koush-meroe':[['nubie-kerma','Comparer deux périodes de la vallée nubienne'],['auguste','Comparer l’image impériale à son contexte romain']],
 'aksoum-monnaie':[['alexandre-royaumes-hellenistiques','Revoir la lecture des monnaies']],
 'nok-contextes':[['methodes-archeologiques','Revoir les associations stratigraphiques']],
 'mesoamerique-tikal':[['ameriques','Approfondir le contexte de Teotihuacan']],
 'andes-moche-nasca':[['ameriques','Revoir le contexte andin de Caral']],
 'oceanie-lapita':[['methodes-archeologiques','Vérifier la relation entre matière datée et dépôt']],
 'pheniciens-carthage':[['republique-romaine','Relier Carthage à l’expansion de Rome']],
 'alexandre-royaumes-hellenistiques':[['perse-achemenide','Reprendre le cadre achéménide']],
 'inde-vedique':[['indus','Distinguer occupations et traditions textuelles'],['methodes-archeologiques','Revoir la lecture des couches']],
 'maurya-ashoka':[['perse-achemenide','Comparer deux publications royales en plusieurs langues']],
 'zhou-bronzes':[['chine','Relire les documents divinatoires Shang']],
 'qin-administration':[['qin','Revoir le contexte impérial dans le cursus chinois'],['zhou-bronzes','Situer la transition politique']],
 'han-xuanquan':[['han','Revoir la transition Qin–Han dans le cursus chinois'],['qin-administration','Comparer des pratiques de bureau']],
 'perse-achemenide':[['uruk','Revoir la lecture d’un compte'],['nil','Comparer deux représentations de souveraineté']],
 'nubie-kerma':[['nil','Comparer des représentations de souveraineté'],['villages-neolithiques','Relier habitat, contextes et échelle de comparaison']],
 indus:[['intro-physique','Tester une hypothèse explicative']],
 chine:[['qin','Comparer archives rituelles et administration impériale'],['confucius','Explorer la pensée chinoise']],
 ameriques:[['mesures','Interroger les datations']],
 comparaison:[['doute-argumentation','Comparer des arguments']],
 athenes:[['socrate','Découvrir le questionnement socratique']],
 'empire-athenien':[['arbitrages','Examiner les choix sous contrainte']],
 'republique-romaine':[['introduction-philosophie','Explorer les questions politiques et morales']],
 auguste:[['commentaire-litteraire','Analyser un discours de légitimation']]
 };
 const entries=(links[lesson.id]||[]).flatMap(([id,why])=>allStudyCourses().flatMap(c=>c.lessons.filter(l=>l.id===id).map(l=>({c,l,why}))));
 if(!entries.length)return '';
 return '<section class="card" data-history-bridges><h3>Horizons à explorer</h3><p>Passerelles facultatives vers des cours disponibles. Le bouton retour du navigateur permet de retrouver cette leçon.</p>'+entries.map(({c,l,why})=>'<p><button type="button" class="title-action" data-bridge-course="'+e(c.key)+'" data-bridge-id="'+e(l.id)+'">'+e(l.title)+'</button><br><small>'+e(c.title)+' · '+e(why)+'</small></p>').join('')+'</section>';
}
function bindHistoryBridges(view){
 view.querySelectorAll('[data-bridge-course]').forEach(button=>button.onclick=()=>spaceLesson(button.dataset.bridgeCourse,button.dataset.bridgeId));
}

function philosophyExperiment(lesson){
 const scenarios=lesson.id==='conditions'?[
 ['Alimentation inactive, interrupteur ouvert','Lampe éteinte : aucune condition nécessaire satisfaite.'],
 ['Alimentation active, interrupteur ouvert','Lampe éteinte : alimentation seule insuffisante.'],
 ['Alimentation inactive, interrupteur fermé','Lampe éteinte : interrupteur seul insuffisant.'],
 ['Alimentation active, interrupteur fermé','Lampe allumée : les deux conditions réunies sont suffisantes dans ce modèle.']
 ]:lesson.id==='aristote-raisonnement'?[
 ['A = {1}, B = {2}, C = {1, 2}','A et B sont inclus dans C mais A ne l’est pas dans B : contre-modèle.'],
 ['A = {1}, B = {1, 2}, C = {1, 2, 3}','A est inclus dans B et B dans C ; A est inclus dans C.'],
 ['A = {1}, B = {1}, C = {1, 2}','Les deux prémisses et la conclusion peuvent être vraies sans que la forme générale soit valide.']
 ]:({"introduction-philosophie":[["80 % des étudiants fréquentent la bibliothèque.","Énoncé descriptif : il faut vérifier le chiffre."],["La bibliothèque doit servir tous les étudiants.","Énoncé normatif : il faut justifier le principe."],["80 % la fréquentent, donc les autres services doivent disparaître.","Inférence incomplète : une prémisse normative manque."]],"socrate":[["Toute règle juste doit être suivie sans exception.","Engagement initial : préciser ce que signifie juste."],["Une règle juste peut être enfreinte dans une urgence.","Tension avec le premier engagement si les termes gardent le même sens."],["Une règle juste doit être suivie sauf conflit avec un devoir prioritaire.","Révision possible : il reste à justifier la priorité."]],"confucius":[["Temps de parole identique pour tous.","Règle initiale : préciser son objectif."],["Une personne utilise un dispositif de communication lent.","Cas inédit : une durée identique peut limiter sa participation."],["Accorder un temps adapté et vérifier la participation de tous.","Adaptation argumentée à tester sur d’autres cas."]],"doute-argumentation":[["Trois réussites après un changement de méthode.","Observation compatible avec plusieurs hypothèses."],["Les étudiants étaient déjà mieux préparés.","Explication concurrente : mesurer la préparation initiale."],["Comparer des groupes de préparation et de temps de travail similaires.","Contrôle partiel : des biais résiduels restent possibles."]]})[lesson.id];
 if(!scenarios)return '';
 const id='philosophy-experiment-'+lesson.id;
 return '<section class="card"><h3>Expérimentation</h3><p>'+ (lesson.id==='conditions'?'Modèle idéalisé : la lampe fonctionne exactement si alimentation et interrupteur sont actifs.':lesson.id==='aristote-raisonnement'?'Testez la forme : A et B inclus dans C impliquent-ils A inclus dans B ?':({"introduction-philosophie":"Distinguez description, norme et inférence.","socrate":"Examinez les engagements successifs et leur compatibilité.","confucius":"Éprouvez une règle de discussion dans un cas inédit.","doute-argumentation":"Comparez observation, hypothèse concurrente et contrôle."})[lesson.id])+'</p><label for="'+id+'">Choisissez une configuration et prédisez le résultat.</label><select id="'+id+'" data-philosophy-experiment><option value="">Choisir…</option>'+scenarios.map(([label],i)=>'<option value="'+i+'">'+e(label)+'</option>').join('')+'</select><label for="'+id+'-prediction">Mon hypothèse et sa justification</label><textarea id="'+id+'-prediction" rows="4" data-philosophy-note="hypothese"></textarea><button type="button" data-philosophy-reveal>Afficher le retour explicatif</button><p role="status" aria-live="polite" data-philosophy-result></p><label for="'+id+'-revision">Mon raisonnement après correction</label><textarea id="'+id+'-revision" rows="4" data-philosophy-note="revision"></textarea><script type="application/json" data-philosophy-data>'+JSON.stringify(scenarios).replace(/</g,'\\u003c')+'</script></section>';
}
function bindPhilosophyExperiments(root){
 root.querySelectorAll('[data-philosophy-reveal]').forEach(button=>{
 const section=button.closest('section'), select=section.querySelector('[data-philosophy-experiment]'), result=section.querySelector('[data-philosophy-result]'), data=JSON.parse(section.querySelector('[data-philosophy-data]').textContent);
 const lessonId=select.id.slice('philosophy-experiment-'.length);
 section.querySelectorAll('[data-philosophy-note]').forEach(input=>{
 const key='philosophie:'+lessonId+':laboratoire-'+input.dataset.philosophyNote;
 input.value=S.notes[key]||'';
 installSavedAnswer(input,key);
 });
 select.addEventListener('change',()=>{result.textContent='';});
 button.addEventListener('click',()=>{result.textContent=select.value===''?'Choisissez une configuration.':data[Number(select.value)][1];});
 });
}
function philosophyLab(lesson){
 const items={"introduction-philosophie":["Une bibliothèque est fréquentée par 80 % des étudiants. Doit-elle supprimer les services destinés aux autres ?","Oui, la statistique suffit.","Non, il faut aussi justifier le principe normatif.","Une fréquence ne détermine pas à elle seule ce qui est juste."],"socrate":["Une personne affirme que toute règle juste doit être suivie, puis accepte une exception à une règle qu’elle juge juste. Que faire ?","Examiner la compatibilité des deux engagements.","Conclure que toute règle est injuste.","La tension invite à préciser les engagements, non à rejeter toutes les règles."],"confucius":["Une étudiante connaît une règle mais ne sait pas l’appliquer à un cas inédit.","Réciter encore la règle.","Comparer les cas et justifier une adaptation.","L’étude nourrit la réflexion et la réflexion éprouve l’application."],"conditions":["Dans un modèle où une lampe fonctionne exactement si alimentation et interrupteur sont actifs, l’alimentation seule est-elle suffisante ?","Non, les deux conditions sont requises.","Oui, elle garantit le fonctionnement.","Chaque condition est nécessaire ; leur conjonction est suffisante dans ce modèle moderne."],"aristote-raisonnement":["Tous les chats sont des animaux ; tous les mammifères sont des animaux ; donc tous les chats sont des mammifères. La forme est-elle valide ?","Oui, la conclusion est vraie.","Non, une catégorie commune ne garantit pas l’inclusion.","Une conclusion vraie ne garantit pas la validité. Deux sous-ensembles peuvent être disjoints."],"doute-argumentation":["Trois étudiants réussissent après un changement de méthode. Que peut-on conclure ?","La méthode mérite d’être étudiée parmi d’autres explications.","La méthode garantit toute réussite.","La succession temporelle et trois cas ne démontrent pas un effet causal universel."]};
 const answers={"introduction-philosophie":1,"socrate":0,"confucius":1,"conditions":0,"aristote-raisonnement":1,"doute-argumentation":0};
 const item=items[lesson.id];
 if(!item)return '';
 const right=answers[lesson.id];
 return '<section class="card" aria-label="Laboratoire du raisonnement"><h3>Laboratoire du raisonnement</h3><p>'+e(item[0])+'</p>'+[1,2].map((n,i)=>'<details><summary>'+e(item[n])+'</summary><p><strong>'+(i===right?'Réponse correcte.':'Réponse à revoir.')+'</strong> '+e(item[3])+'</p></details>').join('')+'<p>Justifiez votre choix avant d’ouvrir le retour.</p></section>';
}

function literatureExperiment(lesson){
 const item=lesson.labChoice||({"intro-litterature":["Que conserve une transcription ?",[["Les mots prononcés","Elle peut conserver les mots, mais pas nécessairement les gestes ou l’intonation."],["Toute la performance","Non : le contexte et les réactions du public peuvent disparaître."]]],"genres-litteraires":["Classez une épopée en vers.",[["Poésie uniquement","La versification ne supprime pas la narration."],["Poésie et récit","Les axes de classement peuvent se recouvrir."]]],"odyssee":["Que comprend le voisin du Cyclope ?",[["Personne est un nom propre","Le public informé comprend cette lecture, mais le voisin ignore le stratagème."],["Aucun agresseur","Le voisin interprète le mot autrement que le public : cet écart produit l’ironie."]]],"fable":["Que se passe-t-il après la réfutation du grief ancien ?",[["Le Loup accepte la défense","Non : il déplace le grief."],["Le Loup change de responsable","La réfutation ne suffit pas face au pouvoir de décider du Loup."]]],"japon-heian":["Inversez deux éléments de la liste inventée, puis deux événements du récit.",[["Liste : lettre puis branche, ou inversement","Le rapprochement thématique demeure possible ; l’ordre peut néanmoins modifier l’accent."],["Récit : elle voit la lettre puis entend la branche","La succession des perceptions change ; cela peut modifier l’attente du lecteur."]]],"commentaire-litteraire":["La maison attendait. Chaque soir, la lampe restait éteinte. Quelle conclusion est soutenue ?",[["Une personne est certainement morte","La cause de l’absence n’est pas donnée."],["Le texte suggère une attente prolongée","La personnification et la répétition temporelle soutiennent cette lecture, sans déterminer la cause."]]]})[lesson.id];
 if(!item)return '';
 const id='literature-experiment-'+lesson.id;
 return '<section class="card" id="lesson-literature-lab" tabindex="-1" data-literature-lab="'+e(lesson.id)+'"><h3>Laboratoire du texte</h3><p>'+e(item[0])+'</p><label for="'+id+'">Choisir une lecture</label><select id="'+id+'"><option value="">Choisir…</option>'+item[1].map(([label],i)=>'<option value="'+i+'">'+e(label)+'</option>').join('')+'</select><label for="'+id+'-hyp">Mon hypothèse et ses indices</label><textarea id="'+id+'-hyp" rows="4" data-literature-note="hypothese"></textarea><button type="button" data-literature-reveal>Afficher le retour explicatif</button><p role="status" aria-live="polite" data-literature-result></p><label for="'+id+'-rev">Mon interprétation révisée</label><textarea id="'+id+'-rev" rows="4" data-literature-note="revision"></textarea><p><a href="#lesson-reading" data-plan-link>Revenir au cours</a></p><script type="application/json" data-literature-data>'+JSON.stringify(item[1]).replace(/</g,'\\u003c')+'</script></section>';
}
function bindLiteratureExperiments(root){
 root.querySelectorAll('[data-literature-lab]').forEach(section=>{
 const select=section.querySelector('select'),result=section.querySelector('[data-literature-result]'),data=JSON.parse(section.querySelector('[data-literature-data]').textContent);
 section.querySelectorAll('[data-literature-note]').forEach(input=>{
 const key='litterature:'+section.dataset.literatureLab+':laboratoire-'+input.dataset.literatureNote;
 input.value=S.notes[key]||'';installSavedAnswer(input,key);
 });
 select.addEventListener('change',()=>{result.textContent='';});
 section.querySelector('[data-literature-reveal]').addEventListener('click',()=>{result.textContent=select.value===''?'Choisissez une lecture.':data[Number(select.value)][1];});
 });
}

function cycleOneVisual(lesson){
 const wrap=(title,svg,caption)=>'<figure class="card"><h3>'+title+'</h3><svg viewBox="0 0 340 155" width="100%" role="img" aria-label="'+e(caption)+'">'+svg+'</svg><figcaption>'+caption+'</figcaption></figure>';
 if(lesson.id==='neolithiques'){
 const bars=[[27,39],[8,24]].map((pair,i)=>pair.map((n,j)=>'<rect x="'+(80+i*150+j*42)+'" y="'+(112-n*2)+'" width="30" height="'+n*2+'" fill="'+(j?'#39766a':'#a47b49')+'"/><text x="'+(95+i*150+j*42)+'" y="'+(106-n*2)+'" text-anchor="middle" fill="currentColor" font-size="12">'+n+' %</text>').join('')).join('');
 return wrap('Tianluoshan : deux indicateurs',bars+'<path d="M45 112 H330" stroke="currentColor"/><g fill="currentColor" font-size="10" text-anchor="middle"><text x="116" y="130">Bases domestiques</text><text x="266" y="130">Restes de riz</text><text x="170" y="148">Brun : début ; vert : fin de la séquence</text></g>','Fuller et al. [2] : 27 à 39 % et 8 à 24 %. Les deux proportions ont des dénominateurs différents.');
 }
 if(lesson.id==='villages-neolithiques'){
 const bounds=[7100,6700,6500,5950],x=n=>20+(7100-n)*300/1150;
 return wrap('Çatalhöyük : durée des phases',bounds.slice(0,3).map((n,i)=>'<rect x="'+x(n)+'" y="50" width="'+(x(bounds[i+1])-x(n))+'" height="35" fill="'+['#39766a','#a47b49','#53789c'][i]+'"/><text x="'+((x(n)+x(bounds[i+1]))/2)+'" y="72" fill="white" text-anchor="middle" font-size="12">'+(n-bounds[i+1])+' ans</text>').join('')+bounds.map(n=>'<text x="'+x(n)+'" y="103" text-anchor="middle" font-size="10" fill="currentColor">'+n+'</text>').join('')+'<text x="170" y="130" text-anchor="middle" fill="currentColor" font-size="11">Années cal BCE</text>','Bornes utilisées dans le cours [2] ; durée totale 1150 ans. La frise ne représente pas les effectifs de population.');
 }
 return '';
}

function applyLessonAppearance(view,prefs) {
  view.querySelectorAll(':scope > .lesson-group, :scope > .lesson-tutor').forEach(section=>{
    section.dataset.learningTheme=prefs.theme;
    section.style.setProperty('--learning-scale',prefs.size+'%');
  });
}

function learningSection(kind,title,body,{open=false,inner=false}={}) {
  return `<details class="${inner?'lesson-item':'card lesson-group'}" data-learning-section="${kind}" ${open?'open':''}>
    <summary>${title}</summary><div class="lesson-group-body">${body}</div></details>`;
}

function exerciseHeading(number,title,difficulty='',status='À faire') {
  return `${number}. ${e(title)}${difficulty?' · '+e(difficulty):''} <small data-exercise-state>${e(status)}</small>`;
}

function lessonProgramMarkup(lesson) {
  return lesson.code ? `<details class="card"><summary>Programme commenté</summary><pre><code>${e(lesson.code)}</code></pre></details>` : '';
}

function showLesson(course, index, {offset,fromNote} = {}) {
  saveReading();
  const {key, lessons} = course;
  const lesson = lessons[index];
  const fromEngineeringYearOne = key==='robotique' && curriculumMode()==='mecatronique'
    && Object.hasOwn(engineeringRobotPrerequisites,lesson.id);
  let sequence = lessons.map(item=>[course,item.id]);
  if (['histoire','antiquite'].includes(key)) {
    sequence = historyProgrammeCycles().flatMap(([,entries])=>entries);
  } else if(key==='physique'){
    const ordered=physicsYearCycles.flatMap(c=>c.ids);
    sequence=[...ordered,...lessons.filter(item=>!ordered.includes(item.id)).map(item=>item.id)].map(id=>[course,id]);
  } else if (fromEngineeringYearOne) {
    sequence = curriculumYearReferences(curricula.mecatronique.years[0])
      .filter(reference=>reference.startsWith('robotique:'))
      .map(reference=>[course,reference.split(':')[1]]);
  }
  const position = sequence.findIndex(([item,id])=>item.key===key&&id===lesson.id);
  const previous = sequence[position-1];
  const next = sequence[position+1];
  const openAdjacent = ([item,id])=>showLesson(item,item.lessons.findIndex(candidate=>candidate.id===id),{fromNote});
  rememberCampusRoute('lesson',{key,id:lesson.id,...(fromNote?{fromNote}:{})});
  const [caption, columns, rows] = lesson.diagram || [];
  const [question, options, answer, rationale] = historyQuiz(lesson);
  const vectorApplied=isEngineeringVectorLesson(key,lesson.id);
  const appliedQuiz=vectorApplied?engineeringVectorQuizItems():null;
  const marineQuiz=key==='biologie-marine'?lesson.quizItems:null;
  const multiQuiz=appliedQuiz||marineQuiz;
  const multiPrefix=vectorApplied?'vecteur-':'marine-';
  const opening=vectorApplied?a1InquiryCard(key,lesson.id,'opening',{setupFirst:true}):'';
  const baseGuide = lesson.assessmentGuide || historyAssessmentGuidance[lesson.id];
  const explained = lesson.physicsExplained?.start;
  const assessmentGuide = Number.isInteger(explained)?{
    ...baseGuide,quiz:physicsQuizSection(lesson),exercise:[explained,explained+1,explained+2],seminar:[explained+1,explained+2]
  }:baseGuide;
  const candidate = key === 'histoire' ? historySeminars[lesson.id] : undefined;
  const seminar = candidate && lesson.sources?.[candidate.source] ? candidate : undefined;
  let citationIndex = 0;
  const cite = text => text.replace(/\[(\d+(?:, *\d+)*)\]/g, (match, numbers) => {
    const refs = numbers.split(',').map(Number);
    if (refs.some(number => !lesson.sources[number-1])) return match;
    return refs.map(number => `<a class="citation-ref" id="citation-${++citationIndex}" href="#source-${number}" aria-label="Voir la référence ${number}">[${number}]</a>`).join(' ');
  });
  const overview = lesson.overview ? cite(lesson.overview) : '';
  const pilotIntro=key==='logique'&&lesson.id==='premisses'?'<h3>Introduction et problématique</h3><p>'+
    'À partir de la question sur la bibliothèque, cherche ce qui fait tenir une proposition. Le chapitre suit trois gestes : repérer la raison, formuler ce que le texte laisse implicite, puis examiner ce que cette raison permet vraiment de conclure.</p>':'';
  const cityStudy = key==='histoire' ? historyCityStudies[lesson.id] : undefined;
  const glossary = lesson.id==='tolkien-arthur'?lesson.glossary:lessonGlossaryEntries(course,lesson);
  const glossaryMarkup = glossary?.length ? `<details class="card"><summary>Glossaire</summary><dl>${glossary.map(([term,definition])=>`<dt><strong>${e(term)}</strong></dt><dd>${e(definition)}</dd>`).join('')}</dl></details>` : '';
  const hasAnnualInquiry=Boolean(a1InquiryFor(key,lesson.id));
  const charterDocument=a1CharterDocument(key,lesson.id);
  const lessonPlan = marineQuiz ? marineReadingPlan(lesson,cite) : lesson.physicsExplained ? renderPhysicsExplained(lesson,cite) : lesson.plan || hasAnnualInquiry || key === 'histoire' || key === 'antiquite' ? renderLessonPlan(lesson, cite, key) : null;
  const noteKey = `${key}:${lesson.id}`;
  const directedWork = historyDirectedWork(course,lesson);
  const seminarCorrection = lesson.seminarCorrection || cityStudy?.seminar;
  const reading=vectorApplied?`<article class="lesson" id="lesson-reading" tabindex="-1">
    ${engineeringVectorReading()}
    <details class="card"><summary>Ancienne lecture et annotations conservées</summary>${lessonPlan.body}</details>
    ${glossaryMarkup}</article>`:`<article class="lesson" id="lesson-reading" tabindex="-1">${lesson.id==='tolkien-arthur'?tolkienArthurGuideMarkup():''}${lesson.physicsExplained?physicsInquiryOpening(lesson):a1InquiryCard(key,lesson.id,'opening',{setupFirst:key==='logique'&&lesson.id==='premisses'})}${pilotIntro||overview}
      ${key==='histoire'||key==='antiquite'||key==='physique'||key==='philosophie'||key==='litterature'||key==='psychologie'||key==='economie'?historyBridges(lesson):''}
      ${lessonPlan?.plan || ''}
      ${lessonPlan?.body || lesson.sections.map(([heading, paragraph],section) => `<h3 id="lesson-section-${section}" tabindex="-1">${heading}</h3><p>${cite(paragraph)}</p>${a1TextualExampleMarkup(key,lesson.id,heading)}`).join('')}
      ${a1WorkedExample(key,lesson.id)}
      ${lesson.learningSummary?`<section class="lesson-summary"><h3>Synthèse des acquis</h3><p>${e(lesson.learningSummary)}</p></section>`:''}
      ${lessonProgramMarkup(lesson)}
      ${glossaryMarkup}
      ${evolutionExtras(lesson)}
      ${migrationMap(lesson)}
      ${key==='histoire'?historyCycleEvidence(lesson)+historyCityFigure(lesson.id)+(lesson.historyEvidence||''):''}
      ${cycleOneVisual(lesson)}
      ${lesson.diagram ? `<div class="lesson-table" tabindex="0" role="region" aria-label="${e(caption)}">
        <table><caption>${caption}</caption>
          <thead><tr>${columns.map(column => `<th scope="col">${column}</th>`).join('')}</tr></thead>
          <tbody>${rows.map(([label, ...cells]) => `<tr><th scope="row">${label}</th>${cells.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>` : ''}
  </article>`;
  const documents=`${vectorApplied?'<h3>Sources du nouveau cours</h3>'+mathMouvementSources():''}${lesson.dossier?`<h3>Dossier commenté</h3>${key==='litterature'&&lesson.dossier.includes('\n\n')?`<div id="lesson-dossier" tabindex="-1"><p>${cite(lesson.dossier).replaceAll('\n\n','</p><p>')}</p></div>`:`<p id="lesson-dossier" tabindex="-1">${cite(lesson.dossier)}</p>`}`:''}
    ${charterDocument}${historyCriticalDocuments(lesson)}${lesson.sources.length?`<h3>Bibliographie</h3>
      ${readingGroups(lesson.sources,([author, title, year, url, evidence, language, consulted, rights], sourceIndex) => `
        <li value="${sourceIndex+1}" id="source-${sourceIndex+1}" tabindex="-1">${author} (${year}). <a href="${e(historyReferenceUrl(url))}" target="_blank" rel="noopener">${title}</a>
        <br><small>${evidence} · ${language || 'anglais'}${cityStudy ? '' : historyReference(url) ? ' · '+e(historyReference(url).access)+' · '+e(historyReference(url).rights || 'Droits de réutilisation à vérifier') : ' · consulté le '+e(consulted || (course.year ? '27/11/2026' : '26/11/2026'))}${key==='litterature'&&rights?' · '+e(rights):''}. S’ouvre dans un nouvel onglet.</small>${key==='biologie-marine'?marineDocumentGuide(lesson,sourceIndex):''}<div class="source-return"></div></li>`)}
`:''}`;
  const application=lesson.activity?learningSection('exercice-1',
    exerciseHeading(1,lesson.exerciseTitle||'Exercice d’application',lesson.exerciseDifficulty,
      exercisePracticeLabel(S.exerciseEvidence?.[lessonProgressKey(key,lesson.id)],lesson)),
    `<h3 id="lesson-exercise" class="au-activity-heading au-workshop-heading" tabindex="-1">Exercice d’application</h3>
      ${marineQuiz?`<p class="sea-method-link"><a href="#marine-method" data-plan-link>Revoir la méthode et les exemples résolus ↑</a></p>${marineTaskMarkup(lesson)}`:`<p>${lesson.activity}</p>`}
      ${key==='litterature'&&lesson.correctionAfterAttempt&&lesson.dossier?'<p><a href="#lesson-dossier" data-plan-link>Retrouver les données de l’exercice dans le dossier</a></p>':''}
      ${historySectionLinks(lesson,assessmentGuide?.exercise,'Passages pour préparer l’exercice.')}
      <div id="written-exercise"></div>`,{inner:true}):'';
  const physicsTasks=lesson.physicsExplained?['transfer','delayed',...(physicsMixedPractice[lesson.id]?['mixed']:[])].map(stage=>physicsPracticeCard(lesson,stage)).join(''):'';
  const a1Tasks=a1InquiryTransfer(key,lesson.id);
  const drill=cityStudy?historyCityStudyMarkup(lesson,noteKey):'';
  const laboratories=`<div id="lesson-labs">
    ${archaeologyInteractive(lesson)}
    ${key==='philosophie'?philosophyLab(lesson)+philosophyExperiment(lesson):''}
    ${key==='litterature'?literatureExperiment(lesson):''}</div>`;
  const quiz=multiQuiz?`<form id="history-quiz" tabindex="-1">${multiQuiz.map(([prompt,choices],i)=>
      `<fieldset style="min-inline-size:0"><legend>${i+1}. ${e(prompt)}</legend>${marineQuiz?historySectionLinks(lesson,lesson.quizSections?.[i],'Passages du cours.'):''}${choices.map((choice,j)=>
      `<label class="quiz-option"><input type="radio" name="${multiPrefix}${i}" value="${j}" required> ${e(choice)}</label>`).join('')}
      <p data-vector-feedback role="status"></p></fieldset>`).join('')}
      <button>Vérifier mes réponses</button><p role="status" id="quiz-result"></p></form>
      ${vectorApplied?`<details class="card"><summary>Relire l’ancien quiz</summary><p>${e(question)}</p><ul>${options.map(o=>'<li>'+e(o)+'</li>').join('')}</ul>
      <details><summary>Voir son corrigé</summary><p>${e(options[answer])} · ${e(rationale)}</p></details></details>`:''}`:`<form id="history-quiz" tabindex="-1">
        <fieldset><legend>${question}</legend>
          ${lesson.quizContext?`<p>${e(lesson.quizContext)}</p>`:''}
          ${Number.isInteger(assessmentGuide?.quiz) ? historySectionLinks(lesson,[assessmentGuide.quiz],'Objectif de la leçon · Passage pour préparer le quiz.') : ''}
          ${options.map((option, n) => `<label class="quiz-option"><input type="radio" name="answer" value="${n}" required> ${option}</label>`).join('')}
        </fieldset>
        <button>Vérifier ma réponse</button>
        <p role="status" id="quiz-result"></p>
      </form>
      ${lesson.practiceQuiz ? renderPracticeQuiz(lesson.practiceQuiz,lesson.practiceQuizContext,lesson) : ''}
      ${lesson.id==='evolution-humaine'?evolutionQuiz(lesson):''}
      ${lesson.quizComplement?.length?renderQuizComplement(lesson):''}`;
  const work=`    ${directedWork?`<section class="card"><h3 id="lesson-history-td" class="au-activity-heading au-workshop-heading" tabindex="-1">${e(directedWork.title)}</h3>
        ${historyWorkMarkup(directedWork,noteKey+':td:0')}</section>`:''}
      ${lesson.seminar ? `<h3 class="au-activity-heading au-seminar-heading" id="lesson-seminar" tabindex="-1">Séminaire</h3><p>${lesson.seminar}</p>${seminarAnswer("seminar-answer", noteKey+":seminaire",{question:seminarQuestionText(lesson.seminar),correction:assessmentGuide?.rubric?"seminar-course-guide":seminarCorrection?"seminar-course-correction":""})}${historySeminarFeedback(lesson,assessmentGuide,key==='histoire')}${seminarCorrection?`<details class="card" id="seminar-course-correction"><summary>Corrigé indicatif du séminaire</summary>${seminarModelAnswer(`<p data-seminar-rubric>${e(seminarCorrection)}</p>`)}<p>Ce corrigé pré-rédigé ne constitue pas une évaluation individualisée.</p></details>`:""}` : ''}

    ${key==='physique'&&typeof renderPhysicsExcellenceSeminar==='function'?renderPhysicsExcellenceSeminar(lesson,noteKey):''}
    <div data-engineering-practice></div>`;
  const further=`      ${lesson.research ? `<details class="card" data-path-research><summary id="lesson-research">Travail de recherche</summary><p>${cite(lesson.research)}</p><label>Ma production de recherche <textarea rows="6" maxlength="12000"></textarea></label><p>Les lectures externes nécessitent une connexion.</p></details>` : ''}
    ${seminar ? `      <details>
        <summary>Approfondissement universitaire</summary>
        <h3 id="lesson-history-seminar" tabindex="-1">${seminar.title}</h3>
        ${historySectionLinks(lesson, assessmentGuide?.seminar, 'Passages pour préparer le séminaire.')}
        <p>Les dossiers intégrés permettent de préparer ce travail. La lecture guidée approfondit leur analyse.</p>
        ${seminar.method.map(paragraph => `<p>${cite(paragraph)}</p>`).join('')}
        <p><a href="${e(historyReferenceUrl(lesson.sources[seminar.source][3]))}" target="_blank" rel="noopener">Lecture guidée · ${lesson.sources[seminar.source][1]}</a></p>
        <h3>Travail écrit</h3><p>${seminar.task}</p>${seminarAnswer("advanced-seminar-answer", noteKey+":seminaire-approfondi",{question:seminarQuestionText(seminar.task),correction:"advanced-seminar-correction"})}
        <details id="advanced-seminar-correction"><summary>Corrigé indicatif et barème sur 20</summary><ul>${seminar.rubric.map(criterion => `<li>${criterion}</li>`).join('')}</ul>${seminarModelAnswer(`<p>${seminar.answer}</p>`)}</details>
      </details>
` : ''}
    <h3>Révision espacée</h3><p>${lesson.review}</p>${migrationFlashcards(lesson)}
      ${key==="histoire"||key==="antiquite"||key==="physique"||key==="philosophie"||key==="litterature"||key==="psychologie"||key==="economie"?historyMasteryPanel(lesson):""}
`;
  v.innerHTML=`
    ${fromNote ? '<button type="button" id="return-to-note">Retour à la note</button>' : ''}
    <button id="history-back">${key==='histoire'?'Retour au cycle d’histoire':'Retour au parcours'}</button>
    <h2 class="reading-title" tabindex="-1">${curriculumBadge(key,lesson.id)}${lesson.title}</h2>
    <nav class="lesson-jumps" aria-label="Sommaire de la leçon">
      <button type="button" data-jump="lesson-reading">Cours</button>
      <button type="button" data-jump="history-quiz">Quiz</button>
      <button type="button" data-jump="history-notes">Notes</button>
      <button type="button" data-jump="lesson-tutor">Tuteur</button>
      ${vectorApplied?'<button type="button" data-jump="a1-inquiry-opening">Avant la théorie</button>':''}
      ${lesson.dossier?'<button type="button" data-jump="lesson-dossier">Documents</button>':charterDocument?'<button type="button" data-jump="a1-charter-document">Documents</button>':''}
      ${application?'<button type="button" data-jump="lesson-exercise">Exercice</button>':''}
      ${physicsTasks?'<button type="button" data-jump="physics-practice-transfer">Problème inédit</button><button type="button" data-jump="physics-practice-delayed">Rappel J+7</button>':hasAnnualInquiry?'<button type="button" data-jump="a1-inquiry-transfer">Problème inédit</button><button type="button" data-jump="a1-inquiry-recall">Rappel J+7</button>':''}
      ${directedWork?'<button type="button" data-jump="lesson-history-td">TD</button>':''}
    </nav>
    ${learningSection('objectifs','Objectifs, prérequis et parcours',
      `<section class="learning-path" data-learning-path aria-label="Parcours de validation"></section>
      <p class="au-reading-objective"><strong>Objectif.</strong> ${lesson.goal}</p>${(hasAnnualInquiry||lesson.physicsExplained)?a1CharterStudyTiming():''}${prerequisiteDetails(lesson,key)}`,{open:true})}
    ${vectorApplied?learningSection('avant-theorie','Avant la théorie',opening,{open:true}):''}
    ${learningSection('cours','Cours et connaissances',reading,{open:true})}
    ${documents.trim()?learningSection('documents','Documents et sources',documents):''}
    ${application||drill||a1Tasks?learningSection('exercices','Exercices d’application',application+drill+physicsTasks+a1Tasks):''}
    ${learningSection('laboratoire','Laboratoire interactif',laboratories)}
    ${learningSection('quiz','Quiz',quiz)}
    ${directedWork||lesson.practice?.length||lesson.seminar?learningSection('travaux','Travaux dirigés et séminaires',work):''}
    ${learningSection('recherche','Approfondissement et recherche',further+`<details><summary>Qualité éditoriale · ${editorialStatus(lesson)}</summary>
      <p>Contrôle automatique de structure, sans validation scientifique indépendante attestée.</p>
      <ul>${editorialChecks(lesson).map(([label,ok])=>`<li>${ok?'Présent':'À vérifier'} · ${e(label)}</li>`).join('')}</ul>
      <a href="docs/controle-editorial.html" target="_blank" rel="noopener">Protocole éditorial</a></details>`)}
    <div data-lesson-tutor-slot></div>
    ${learningSection('annotations','Mes annotations',
      `<label for="history-notes">Mes notes</label><textarea id="history-notes">${e(S.notes[noteKey])}</textarea>
      <p>Pour annoter un passage, utilisez les commandes placées dans le cours.</p>`)}
    <nav aria-label="Navigation des leçons">
      ${previous ? '<button id="history-prev">Leçon précédente</button>' : ''}
      ${next ? '<button id="history-next">Leçon suivante</button>' : ''}
    </nav>`;
  bindPhilosophyExperiments(v);
  bindLiteratureExperiments(v);
  v.querySelectorAll('[data-jump]').forEach(button=>{
    button.onclick=()=>jumpToStudySection(button.dataset.jump);
  });
  v.querySelectorAll('[data-plan-link]').forEach(link=>{
    link.addEventListener('click',event=>{
      if(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)return;
      event.preventDefault();
      jumpToStudySection(link.hash.slice(1));
    });
  });
  v.querySelectorAll('[data-evo-answer]').forEach((submit,i)=>bindChoiceQuiz(submit.closest('fieldset'),{
    key:lessonQuizKey(key,lesson.id,'complement-'+i),items:[evolutionQuizItems[i]],names:['evo-extra-'+i],submit
  }));
  bindSeminarAnswers(v);
  bindSeminarGrades(v);
  bindHistoryWork(v);
  bindHistoryMastery(v,noteKey);
  bindHistoryBridges(v);
  bindMigrationMap(v);
  bindMigrationFlashcards(v,course,lesson);
  if(course.key==='physique'){bindPhysicsLab(v,lesson);if(lesson.physicsExplained){bindPhysicsPractice(v,lesson);bindPhysicsInquiry(v,lesson);}}
  bindA1Inquiry(v,key,lesson.id);
  if(course.key==='psychologie')bindPsychologyLab(v,lesson);
  if(course.key==='philosophie')bindPhilosophyWorkshop(v,lesson);
  if(course.key==='litterature')bindLiteratureWorkshop(v,lesson);
  if(course.key==='psychologie')bindPsychologyWorkshop(v,lesson);
  if(course.key==='economie')bindEconomicsWorkshop(v,lesson);
  if(course.key==='logique')bindLogicLab(v,lesson);
  if(course.key==='chinois')bindCourseChoiceLab(v,course,lesson,mandarinCycleLabs[lesson.id],'lesson-mandarin-lab','Laboratoire · Langue et civilisation');
  if(course.key==='chinois'){mountA1MandarinListening(v,lesson);mountA1CachedMandarin(v,lesson);}
  if(course.key==='methode')bindCourseChoiceLab(v,course,lesson,methodologyCycleLabs[lesson.id],'lesson-method-lab','Laboratoire · Vérifier, lire et synthétiser');
  const exercise=v.querySelector('#written-exercise');
  const labs=v.querySelector('#lesson-labs');
  if(key==='biologie-marine')mountMarineLabs(labs,lesson);
  if(lesson.lab)labs.append(inlineEngineeringLab(lesson.lab));
  if(!labs.childElementCount)labs.closest('[data-learning-section]').remove();
  else addReaderSectionJump(v.querySelector('.lesson-jumps'),'Laboratoire',labs.closest('[data-learning-section]'),'laboratoire');
  if(lesson.practice?.length){
    const practice=document.createElement('section');
    practice.className='card engineering-practice';
    practice.innerHTML=`<h3>Travaux dirigés</h3>${lesson.practice.map(([title,prompt,answer],n)=>
      `<article><h4>${e(title)}</h4><p>${e(prompt)}</p><label for="engineering-td-${n}">Mon raisonnement</label>
      <textarea id="engineering-td-${n}" maxlength="16000">${e(S.notes[noteKey+':td:'+n])}</textarea>
      <details><summary>Corrigé commenté</summary><p>${e(answer)}</p></details></article>`
    ).join('')}`;
    v.querySelector('[data-engineering-practice]').replaceWith(practice);
    lesson.practice.forEach((_,n)=>installSavedAnswer(practice.querySelector('#engineering-td-'+n),noteKey+':td:'+n));
  }
  if(exercise&&lesson.correction)exercise.replaceWith(writtenExercise(course,lesson));
  const tutorLesson=vectorApplied?{...lesson,sections:mathMouvementDossier.sections.map(s=>[s.title,s.body]),
    goal:mathMouvementDossier.objectives.join(' '),quiz:appliedQuiz[0],
    sources:mathMouvementDossier.sources.map(s=>[s.author,s.title,s.year,s.url,s.role])}:lesson;
  v.querySelector('[data-lesson-tutor-slot]').replaceWith(tutorPanel(course,tutorLesson));
  bindSeminarGuides(v);
  if(lesson.id==='tolkien-arthur'){migrateTolkienArthurNotes();bindTolkienArthurGuide(v);}
  installReadingTools(course,lesson);
  if(S.studySession?.key===lessonProgressKey(course.key,lesson.id)){
    const resume=document.createElement('button');
    resume.textContent='Reprendre la séance guidée';
    resume.onclick=()=>showStudySession(S.studySession.key);
    v.querySelector('#history-back').after(resume);
  }
  const heading = v.querySelector('h2');
  heading.focus({preventScroll:offset!==undefined});
  rememberLesson(heading,course,lesson,offset);
  v.querySelector('#return-to-note')?.addEventListener('click',()=>returnToNotebookNote(fromNote));
  v.querySelectorAll('.citation-ref').forEach(link => {
    link.onclick = event => {
      event.preventDefault();
      const reference = v.querySelector(link.getAttribute('href'));
      const container = reference.querySelector('.source-return');
      const back = document.createElement('button');
      back.type = 'button';
      back.textContent = 'Retour au passage';
      back.onclick = () => jumpToStudySection(link.id);
      container.replaceChildren(back);
      jumpToStudySection(reference.id);
    };
  });
  v.querySelectorAll('[data-robot-prerequisite]').forEach(button=>{
    button.onclick=()=>curriculumLesson(button.dataset.robotPrerequisite)?.open();
  });
  v.querySelector('#history-back').onclick = () => {
    saveReading();
    if(fromEngineeringYearOne) openCurriculumYear(0);
    else if(lesson.id==='tolkien-arthur')showTolkien2027();
    else showCourse(course);
  };
  v.querySelector('#history-prev')?.addEventListener('click', () => openAdjacent(previous));
  v.querySelector('#history-next')?.addEventListener('click', () => openAdjacent(next));
  if(multiQuiz){
   const form=v.querySelector('#history-quiz'), feedback=form.querySelectorAll('[data-vector-feedback]');
   bindChoiceQuiz(form,{key:lessonQuizKey(key,lesson.id),items:multiQuiz,names:multiQuiz.map((_,i)=>multiPrefix+i),feedback:form.querySelector('#quiz-result'),
    ...(marineQuiz?{fields:(choices,score)=>{
      const i=Math.max(0,multiQuiz.findIndex((q,j)=>choices[j]!==q[2]));
      return lessonQuizEvidenceFields(course,{...lesson,quiz:multiQuiz[i]},choices[i],score===multiQuiz.length);
    }}:{}),
    onResult:(choices,score,status)=>{
      status.textContent=marineQuiz?`${score} / ${multiQuiz.length} réponses correctes · ${score*4}/20`:`${score} / ${multiQuiz.length} réponses correctes.`;
      multiQuiz.forEach(([,options,answer,why],i)=>{
        feedback[i].textContent=(choices[i]===answer?'Correct. ':'À revoir. ')+options[answer]+'. '+why;
      });
    },onReset:()=>feedback.forEach(node=>node.replaceChildren())});
  }else bindChoiceQuiz(v.querySelector('#history-quiz'),{
    key:lessonQuizKey(key,lesson.id),items:[[question,options,answer,rationale]],names:['answer'],
    fields:([selected],score)=>lessonQuizEvidenceFields(course,lesson,selected,score===1),
    onResult:([selected],score,feedback)=>{
      feedback.textContent=`${score?'Réponse correcte.':'Réponse attendue : '+options[answer]+'.'} ${rationale}`;
      if(score)return;
      const link=document.createElement('button');
      link.type='button';
      link.textContent='Relire le passage du cours';
      link.onclick=()=>jumpToStudySection(Number.isInteger(assessmentGuide?.quiz)?`lesson-section-${assessmentGuide.quiz}`:quizReadingTarget(lesson));
      const practice=document.createElement('button');
      practice.type='button';
      practice.textContent='Faire un rappel actif';
      practice.onclick=()=>{
        const target=v.querySelector('#migration-flashcards');
        if(target)target.setAttribute('tabindex','-1');
        jumpToStudySection(target?.id||'lesson-exercise');
      };
      feedback.append(' ',link,' ',practice);
      const prompt=document.createElement('p');
      prompt.textContent='Avant de réessayer, expliquez quelle notion permet de corriger votre réponse.';
      feedback.append(prompt);
    }
  });
  if(lesson.practiceQuiz)bindChoiceQuiz(v.querySelector('#lesson-practice-quiz'),{
    key:lessonQuizKey(key,lesson.id,'application'),items:[lesson.practiceQuiz],names:['practice-answer']
  });
  const complement=v.querySelector('#lesson-quiz-complement');
  if(complement){
    const items=lesson.quizComplement.map(item=>item.slice(0,4));
    const corrections=complement.querySelectorAll('[data-complement-feedback]');
    bindChoiceQuiz(complement,{
      key:lessonQuizKey(key,lesson.id,'complement'),items,names:items.map((_,index)=>'complement-'+index),
      onResult:(choices,score,feedback)=>{
        items.forEach(([,options,answer,why],index)=>{
          const prefix=choices[index]===answer?'Réponse correcte. ':'Réponse attendue. ';
          corrections[index].textContent=prefix+options[answer]+' '+why;
        });
        feedback.textContent=`${score} / ${items.length} réponses correctes.`;
      },
      onReset:()=>corrections.forEach(node=>node.replaceChildren())
    });
  }
  installSavedAnswer(v.querySelector('#history-notes'),noteKey);
  bindPathResearch(v,noteKey);
  bindLessonPath(v,course,vectorApplied?{...lesson,quizItems:appliedQuiz,revision:(lesson.revision??1)+1}:lesson);
  if(lesson.powerPilot||marineQuiz)readingView.savePower=bindPowerReading(v,lesson,offset!==undefined,marineQuiz?marineReading[lesson.id]:null);
}

function guidedJourney() {
  const plan = curriculumMode()==='libre' ? campusCatalog().flatMap(course =>
    course.lessons.map((lesson,index)=>({course,lesson,index,key:lessonProgressKey(course.key,lesson.id)}))
  ) : curriculumStudyItems();
  const remaining = plan.filter(item=>!studyItemComplete(item));
  return {next: remaining[0], total: plan.length, completed: plan.length - remaining.length};
}

function openGuidedLesson() {
  const {next} = guidedJourney();
  if (next) openStudyItem(next);
}

// Local navigation uses the existing section nodes; unavailable activities have no button.
function addReaderSectionJump(nav,label,target,kind){
  if(!target)return;
  target.id||='reader-section-'+kind;
  if(!target.hasAttribute('tabindex'))target.tabIndex=-1;
  const button=document.createElement('button');
  button.type='button';button.textContent=label;button.dataset.jump=target.id;
  button.onclick=()=>jumpToStudySection(target.id);
  nav.append(button);
}
function mathReaderNavigation(content){
  const nav=document.createElement('nav');
  nav.className='lesson-jumps';nav.setAttribute('aria-label','Sommaire de la leçon');
  const sections=[['cours','Cours'],['quiz','Quiz'],['annotations','Notes'],['tuteur','Tuteur'],
    ['objectifs','Objectifs'],['documents','Documents'],['exercices','Exercices'],
    ['laboratoire','Laboratoire'],['travaux','Séminaire'],['recherche','Recherche']];
  for(const [kind,label] of sections){
    const target=kind==='tuteur'?content.querySelector('[data-lesson-tutor]'):content.querySelector(':scope > [data-learning-section="'+kind+'"]');
    addReaderSectionJump(nav,label,target,kind);
  }
  return nav;
}

// Mathématiques partage les préférences existantes des autres lecteurs, sans nouvelle clé.
function mountMathReaderSettings(content){
  const body=content.querySelector(':scope > [data-learning-section="cours"] .lesson-group-body');
  if(!body)return;
  const panel=document.createElement('details');panel.className='card math-reader-settings';
  panel.innerHTML=`<summary>Confort de lecture</summary><div class="reading-controls">
    <label>Thème <select data-math-reader-theme><option value="light">Jour</option><option value="sepia">Papier</option><option value="dark">Nuit</option></select></label>
    <label>Taille <select data-math-reader-size>${[100,115,130,150].map(n=>`<option value="${n}">${n} %</option>`).join('')}</select></label>
    </div><p role="status"></p>`;
  body.prepend(panel);
  const theme=panel.querySelector('[data-math-reader-theme]'),size=panel.querySelector('[data-math-reader-size]');
  const settings=()=>validReadingTools(S.readingTools)&&S.readingTools?S.readingTools:{theme:'light',size:100,marks:{}};
  const sync=()=>{const value=settings();theme.value=value.theme;size.value=String(value.size);applyLessonAppearance(content,value);};
  const change=()=>{
    const next={...settings(),theme:theme.value,size:Number(size.value)};
    if(validReadingTools(next)&&auditSave({readingTools:next}))panel.querySelector('[role=status]').textContent='Préférences enregistrées.';
    else panel.querySelector('[role=status]').textContent='Enregistrement impossible.';
    sync();
  };
  theme.onchange=change;size.onchange=change;sync();
}

function jumpToStudySection(id) {
  const section = document.getElementById(id);
  if (!section) return;
  for(let parent=section.parentElement;parent;parent=parent.parentElement)if(parent.tagName==='DETAILS')parent.open=true;
  if(section.tagName==='DETAILS')section.open=true;
  const target=section.hidden&&section.matches('textarea')?section.nextElementSibling?.nextElementSibling||section:section;
  target.focus({preventScroll:true});
  target.scrollIntoView({block:'start'});
}

function quizReadingTarget(lesson) {
  const index = lesson.physicsExplained ? physicsQuizSection(lesson) : (lesson.assessmentGuide || historyAssessmentGuidance[lesson.id])?.quiz;
  if (Number.isInteger(index) && lesson.sections[index]) return 'lesson-section-'+index;
  const words = text=>[...new Set(searchableText(text).match(/[a-z]{5,}/g)||[])];
  const [question,options,answer,rationale] = lesson.quiz;
  const terms = words([question,options[answer],rationale].join(' '));
  let bestScore = 0;
  let target = 'lesson-reading';
  lesson.sections.forEach(([title,text],index)=>{
    const section = new Set(words(title+' '+text));
    const score = terms.filter(term=>section.has(term)).length;
    if (score>bestScore) {
      bestScore=score;
      target='lesson-section-'+index;
    }
  });
  return target;
}

function guidedJourneyCard() {
  const record = readingPosition();
  const bookmark = record && locateLesson(record.courseKey,record.lessonId);
  const resume = bookmark && curriculumAllows(bookmark.course.key,bookmark.lesson.id) && !S.history?.[lessonProgressKey(bookmark.course.key,bookmark.lesson.id)];
  const journey = guidedJourney();
  const target = resume ? bookmark : journey.next;
  return `<article class="card next-session">
    <p class="session-label">${resume?'Reprendre ma lecture':'Ma prochaine leçon'}</p>
    ${target ? `<h3><button class="title-action" data-campus-click="${resume?'resumeReading':'openGuidedLesson'}">${e(target.lesson.title)}</button></h3>
    <p>${e(target.course.title)} · ${studyLevels[studyLevel()][1]}</p>
    ` : '<h3>Parcours conseillé terminé</h3><p>Explore les cours ou consulte tes révisions dans Suivi.</p>'}
    <progress aria-label="Progression dans les leçons du parcours conseillé" value="${journey.completed}" max="${journey.total}"></progress>
    <p>${journey.completed} / ${journey.total} leçons du parcours validées</p>
  </article>`;
}

function validReadingTools(value) {
  return value===undefined || Boolean(value && typeof value==='object' && !Array.isArray(value) &&
    ['light','sepia','dark'].includes(value.theme) && [100,115,130,150].includes(value.size) &&
    value.marks && typeof value.marks==='object' && !Array.isArray(value.marks) &&
    Object.values(value.marks).every(mark=>mark && typeof mark==='object' && typeof mark.highlight==='boolean' && typeof mark.note==='string' && mark.note.length<=10000 &&
      (mark.rich===undefined||typeof mark.rich==='string'&&mark.rich.length<=40000) &&
      (mark.ranges===undefined||Array.isArray(mark.ranges)&&mark.ranges.length<=100&&mark.ranges.every(range=>
        range&&Number.isInteger(range.start)&&range.start>=0&&typeof range.text==='string'&&range.text.length>0&&range.text.length<=20000))));
}
// Les clés et les signets du premier paragraphe sont identiques aux anciennes versions.
// Les paragraphes suivants ont un suffixe explicite (p2, p3...). Une réédition qui
// déplace un paragraphe devra conserver son repère ou prévoir une migration.
function readingPassageKey(courseKey,lessonId,section,paragraph=0){
  return courseKey+':'+lessonId+':'+section+(paragraph>0?':p'+(paragraph+1):'');
}
function readingPassageAnchor(section,paragraph=0){
  // Le préfixe lesson-section- reste réservé aux titres, dont dépendent les renvois et dossiers.
  return 'lesson-paragraph-'+section+'-'+(paragraph+1);
}
function parseReadingPassageKey(key){
  const match=/^(.+):([^:]+):(\d+)(?::p([1-9]\d*))?$/.exec(key);
  if(!match)return null;
  const section=Number(match[3]),paragraph=match[4]?Number(match[4])-1:0;
  if(!Number.isSafeInteger(section)||!Number.isSafeInteger(paragraph)||(match[4]&&paragraph<1))return null;
  return {courseKey:match[1],lessonId:match[2],section,paragraph};
}
function readingSectionParagraphs(heading){
  const first=heading.nextElementSibling;
  if(!first||first.tagName!=='P')return [];
  // Rendu spécialisé ancien : préserver exactement son paragraphe historique.
  if(first.dataset.lessonParagraph!=='0')return [first];
  const paragraphs=[];
  for(let p=first;p?.tagName==='P'&&p.dataset.lessonParagraph===String(paragraphs.length);p=p.nextElementSibling){
    paragraphs.push(p);
  }
  return paragraphs;
}
function installReadingTools(course,lesson) {
  const article=v.querySelector('#lesson-reading');
  const prefs=validReadingTools(S.readingTools)&&S.readingTools?S.readingTools:{theme:'light',size:100,marks:{}};
  const panel=document.createElement('details');panel.className='card reading-tools';
  panel.innerHTML=`<summary>Outils de lecture</summary><div class="reading-controls"><label>Thème <select data-theme><option value="light">Jour</option><option value="sepia">Papier</option><option value="dark">Nuit</option></select></label><label>Taille <select data-size>${[100,115,130,150].map(n=>`<option value="${n}">${n} %</option>`).join('')}</select></label><button type="button" data-focus aria-pressed="false">Lecture immersive</button><button type="button" data-speak>Écouter</button><button type="button" data-stop>Arrêter</button></div><p role="status"></p>`;
  article.before(panel);
  panel.append(glossaryPanel({courseKey:course.key}));
  panel.append(bookmarkPanel());
  const theme=panel.querySelector('[data-theme]'),size=panel.querySelector('[data-size]'),status=panel.querySelector('[role=status]');
  theme.value=prefs.theme;size.value=String(prefs.size);
  function persist(){try{S.readingTools=prefs;save();status.textContent='Préférences enregistrées.';}catch{status.textContent='Enregistrement impossible.';}}
  function apply(){
    article.dataset.readingTheme=prefs.theme;
    article.style.fontSize=prefs.size+'%';
    applyLessonAppearance(v,prefs);
  }
  theme.onchange=()=>{prefs.theme=theme.value;apply();persist();};size.onchange=()=>{prefs.size=Number(size.value);apply();persist();};apply();
  const focus=panel.querySelector('[data-focus]');
  const immersiveHidden=[];
  focus.onclick=()=>{
    const active=article.classList.toggle('reading-immersive');
    focus.setAttribute('aria-pressed',String(active));
    focus.textContent=active?'Quitter la lecture immersive':'Lecture immersive';
    if(active){
      v.querySelectorAll(':scope > .lesson-group:not([data-learning-section=cours]), :scope > .lesson-jumps, :scope > .lesson-tutor')
        .forEach(el=>{if(!el.hidden){el.hidden=true;immersiveHidden.push(el);}});
    }else immersiveHidden.splice(0).forEach(el=>{el.hidden=false;});
  };
  const speech=window.speechSynthesis;
  const speak=panel.querySelector('[data-speak]'),stop=panel.querySelector('[data-stop]');
  const localVoice=()=>speech?.getVoices().find(voice=>voice.localService&&voice.lang.toLowerCase().startsWith('fr'));
  speak.disabled=!speech;stop.disabled=!speech;
  speak.onclick=()=>{const voice=localVoice();if(!voice){status.textContent='Aucune voix française locale disponible sur cet appareil.';return;}speech.cancel();const text=[...article.querySelectorAll('p,h3')].map(el=>el.textContent).join('. ');const utterance=new SpeechSynthesisUtterance(text);utterance.voice=voice;utterance.lang='fr-FR';speech.speak(utterance);};
  stop.onclick=()=>speech?.cancel();
  article.querySelectorAll('h3[id^="lesson-section-"]').forEach(heading=>{
    const index=Number(heading.id.slice('lesson-section-'.length));
    if(!Number.isInteger(index))return;
    // Les paragraphes marqués appartiennent à cette section du cours.
    // Les retours au plan et les encadrés documentaires restent hors de ce décompte.
    readingSectionParagraphs(heading).forEach((paragraph,n)=>{
      const key=readingPassageKey(course.key,lesson.id,index,n);
      paragraph.id||=readingPassageAnchor(index,n);
      if(!paragraph.hasAttribute("tabindex"))paragraph.tabIndex=-1;
      const mark=prefs.marks[key]||{highlight:false,note:''};
      const controls=passageEditor(paragraph,mark,next=>{
        const now=new Date().toISOString();const previous=prefs.marks[key];next.createdAt=previous?previous.createdAt||null:now;next.updatedAt=now;
        if(!auditSave({readingTools:{...prefs,marks:{...prefs.marks,[key]:next}}}))return false;
        prefs.marks=S.readingTools.marks;
        return true;
      },course.key==='litterature'?heading.textContent+' · paragraphe '+(n+1):'');
      controls.dataset.passageKey=key;
      // Un signet historique représente une section ; une commande suffit.
      if(n===0){
        const bookmark=document.createElement('button');bookmark.type='button';
        const entry={courseKey:course.key,lessonId:lesson.id,section:index,title:heading.textContent};
        function refresh(){const active=(S.bookmarks||[]).some(b=>sameBookmark(b,entry));bookmark.textContent=active?'Retirer le signet':'Ajouter un signet';bookmark.setAttribute('aria-pressed',String(active));}
        bookmark.onclick=()=>{const list=validBookmarks(S.bookmarks)?(S.bookmarks||[]):[];S.bookmarks=list.some(b=>sameBookmark(b,entry))?list.filter(b=>!sameBookmark(b,entry)):[...list,entry];persist();refresh();};
        controls.append(bookmark);refresh();
      }
      paragraph.after(controls);
    });
  });
}

function cleanAnnotation(html) {
  const input=document.createElement('template');
  input.innerHTML=html;
  const result=document.createElement('div');
  const allowed=new Set(['B','STRONG','I','EM','MARK','BR','DIV','P']);
  function copy(source,target){
    for(const node of source.childNodes){
      if(node.nodeType===Node.TEXT_NODE){target.append(node.data);continue;}
      if(node.nodeType!==Node.ELEMENT_NODE||['SCRIPT','STYLE'].includes(node.tagName))continue;
      if(!allowed.has(node.tagName)){copy(node,target);continue;}
      const element=document.createElement(node.tagName);
      copy(node,element);
      target.append(element);
    }
  }
  copy(input.content,result);
  return result;
}

// Keep clipboard and drag data out of the live rich-text DOM. The toolbar
// still controls formatting, and saved markup is independently cleaned.
function bindAnnotationTextIngress(editor) {
  function insert(text, range) {
    const selection=window.getSelection();
    if(!selection||!range||!editor.contains(range.startContainer)||!editor.contains(range.endContainer))return;
    text=text.replace(/\r\n?/g,'\n');
    if(!text)return;
    editor.focus({preventScroll:true});
    selection.removeAllRanges();
    selection.addRange(range);
    // Use the browser's text-only editing operation to preserve Undo.
    if(document.execCommand('insertText',false,text))return;
    const node=document.createTextNode(text);
    range.deleteContents();
    range.insertNode(node);
    range.setStartAfter(node);
    range.collapse(true);
    selection.removeAllRanges();
    selection.addRange(range);
  }
  editor.addEventListener('paste',event=>{
    event.preventDefault();
    const clipboard=event.clipboardData;
    const selection=window.getSelection();
    if(!clipboard||clipboard.files.length||!selection?.rangeCount)return;
    insert(clipboard.getData('text/plain'),selection.getRangeAt(0));
  });
  editor.addEventListener('dragover',event=>{
    event.preventDefault();
    const data=event.dataTransfer;
    if(data)data.dropEffect=data.types.includes('text/plain')&&!data.types.includes('Files')?'copy':'none';
  });
  editor.addEventListener('drop',event=>{
    event.preventDefault();
    const data=event.dataTransfer;
    if(!data||data.files.length||data.types.includes('Files'))return;
    const text=data.getData('text/plain');
    if(!text)return;
    const {clientX,clientY}=event;
    const position=document.caretPositionFromPoint?.(clientX,clientY);
    let range;
    if(position&&editor.contains(position.offsetNode)){
      range=document.createRange();
      range.setStart(position.offsetNode,position.offset);
      range.collapse(true);
    }else{
      range=document.caretRangeFromPoint?.(clientX,clientY);
    }
    insert(text,range);
  });
  // Reject native rich insertions from editing commands with no usable
  // clipboard/drop event; our text-only path uses insertText instead.
  editor.addEventListener('beforeinput',event=>{
    if(event.inputType?.startsWith('insertFromPaste')||event.inputType==='insertFromDrop')event.preventDefault();
  });
}

// Capture native selections as they change (including Android selection handles).
// The toolbar can steal focus or collapse the selection before its click fires.
// One shared listener and weak keys avoid retaining removed lesson/notebook editors.
const annotationSelections=new WeakMap();
let previousAnnotationSelection;
function rememberNativeAnnotationSelection(){
  const selection=window.getSelection();
  if(!selection?.rangeCount||selection.isCollapsed)return;
  const range=selection.getRangeAt(0);
  for(let root=range.commonAncestorContainer;root;root=root.parentNode){
    const tracker=annotationSelections.get(root);
    if(!tracker)continue;
    if(previousAnnotationSelection!==tracker)previousAnnotationSelection?.reset();
    tracker.capture();
    previousAnnotationSelection=tracker;
    return;
  }
}
let annotationSelectionListening=false;
function trackAnnotationSelection(root){
  if(!annotationSelectionListening){
    document.addEventListener('selectionchange',rememberNativeAnnotationSelection);
    annotationSelectionListening=true;
  }
  let remembered=null;
  const valid=range=>range&&root.contains(range.startContainer)&&root.contains(range.endContainer);
  function capture(){
    const selection=window.getSelection();
    const range=selection?.rangeCount?selection.getRangeAt(0):null;
    if(valid(range)&&!range.collapsed)remembered=range.cloneRange();
    return remembered&&valid(remembered)&&!remembered.collapsed?remembered:null;
  }
  const tracker={capture,reset:()=>{remembered=null;}};
  annotationSelections.set(root,tracker);
  root.addEventListener('pointerdown',tracker.reset);
  root.addEventListener('pointerup',capture);
  root.addEventListener('keyup',()=>{
    if(window.getSelection()?.isCollapsed)tracker.reset();
    else capture();
  });
  root.addEventListener('input',tracker.reset);
  return tracker;
}

function highlightAnnotationRange(editor,range){
  // Wrap only selected text nodes, keeping paragraphs, line breaks and existing
  // bold/italic markup intact even when the selection crosses multiple blocks.
  const walker=document.createTreeWalker(editor,NodeFilter.SHOW_TEXT);
  const fragments=[];
  for(let node=walker.nextNode();node;node=walker.nextNode()){
    if(!range.intersectsNode(node))continue;
    const start=node===range.startContainer?range.startOffset:0;
    const end=node===range.endContainer?range.endOffset:node.length;
    if(end>start)fragments.push({node,start,end});
  }
  const highlighted=[];
  for(const {node,start,end} of fragments){
    if(node.parentElement.closest('mark')){
      const selected=document.createRange();
      selected.setStart(node,start);selected.setEnd(node,end);
      highlighted.push(selected);
      continue;
    }
    const selected=document.createRange();
    selected.setStart(node,start);selected.setEnd(node,end);
    const mark=document.createElement('mark');
    selected.surroundContents(mark);
    selected.selectNodeContents(mark);
    highlighted.push(selected);
  }
  if(!highlighted.length)return false;
  const result=document.createRange();
  result.setStart(highlighted[0].startContainer,highlighted[0].startOffset);
  const last=highlighted.at(-1);
  result.setEnd(last.endContainer,last.endOffset);
  const selection=window.getSelection();
  selection.removeAllRanges();selection.addRange(result);
  return true;
}

function bindAnnotationFormatting(editor,toolbar,status){
  const tracker=trackAnnotationSelection(editor);
  for(const button of toolbar.querySelectorAll('[data-format]')){
    button.onpointerdown=event=>{
      tracker.capture();
      // Keep native selection and caret when pressing a formatting button.
      event.preventDefault();
    };
    button.onclick=()=>{
      const range=tracker.capture();
      editor.focus({preventScroll:true});
      const selection=window.getSelection();
      if(range){
        selection.removeAllRanges();selection.addRange(range);
      }
      const command=button.dataset.format;
      if(command==='highlight'){
        if(!range||!highlightAnnotationRange(editor,range)){
          status.textContent='Sélectionne le texte de ton annotation à surligner.';
          return;
        }
        status.textContent='Sélection surlignée. Enregistre ton annotation.';
      }else{
        document.execCommand(command);
        status.textContent='';
      }
      tracker.reset();tracker.capture();
    };
  }
  return tracker;
}

function selectedPassage(paragraph) {
  const selection=window.getSelection();
  if(!selection?.rangeCount||selection.isCollapsed)return null;
  const range=selection.getRangeAt(0);
  if(!paragraph.contains(range.startContainer)||!paragraph.contains(range.endContainer))return null;
  const before=document.createRange();
  before.selectNodeContents(paragraph);
  before.setEnd(range.startContainer,range.startOffset);
  return {start:before.toString().length,text:range.toString()};
}

function paintPassage(paragraph,mark) {
  for(const span of paragraph.querySelectorAll('mark[data-course-highlight]'))span.replaceWith(...span.childNodes);
  paragraph.normalize();
  paragraph.classList.toggle('passage-highlight',mark.highlight);
  const content=paragraph.textContent;
  const intervals=(mark.ranges||[]).filter(({start,text})=>content.slice(start,start+text.length)===text)
    .map(({start,text})=>[start,start+text.length]).sort((a,b)=>a[0]-b[0]);
  const merged=[];
  for(const interval of intervals){
    const last=merged.at(-1);
    if(last&&interval[0]<=last[1])last[1]=Math.max(last[1],interval[1]);
    else merged.push(interval);
  }
  const walker=document.createTreeWalker(paragraph,NodeFilter.SHOW_TEXT);
  const nodes=[];
  let offset=0;
  for(let node=walker.nextNode();node;node=walker.nextNode()){
    nodes.push([node,offset]);
    offset+=node.length;
  }
  for(const [node,start] of nodes){
    const end=start+node.length;
    for(const [left,right] of [...merged].reverse()){
      if(left>=end||right<=start)continue;
      const range=document.createRange();
      range.setStart(node,Math.max(0,left-start));
      range.setEnd(node,Math.min(end,right)-start);
      const highlight=document.createElement('mark');
      highlight.dataset.courseHighlight='';
      range.surroundContents(highlight);
    }
  }
}

function passageEditor(paragraph,initial,persist,contextLabel='') {
  let mark=initial;
  const controls=document.createElement('details');
  controls.className='passage-tools';
  controls.innerHTML=`<summary></summary>
    <p>Sélectionne quelques mots dans le texte du cours, puis touche « Surligner la sélection ».</p>
    <div class="annotation-toolbar"><button type="button" data-add-highlight>Surligner la sélection</button><button type="button" data-clear-highlight>Effacer les surlignages</button></div>
    <div data-note-preview></div><div data-note-form>
      <div class="annotation-toolbar" role="group" aria-label="Mise en forme de l’annotation">
        <button type="button" data-format="bold"><strong>Gras</strong></button>
        <button type="button" data-format="italic"><em>Italique</em></button>
        <button type="button" data-format="highlight">Surligner</button>
      </div>
      <div contenteditable="true" class="annotation-editor" role="textbox" aria-label="Annotation personnelle" aria-multiline="true"></div>
      <button type="button" data-save-note>Enregistrer l’annotation</button>
      <button type="button" data-cancel-note>Annuler</button>
    </div><button type="button" data-edit-note>Modifier l’annotation</button><p role="status"></p>`;
  const summary=controls.querySelector('summary');
  const editor=controls.querySelector('[contenteditable]');
  const preview=controls.querySelector('[data-note-preview]');
  const form=controls.querySelector('[data-note-form]');
  const edit=controls.querySelector('[data-edit-note]');
  const cancel=controls.querySelector('[data-cancel-note]');
  const add=controls.querySelector('[data-add-highlight]');
  const clear=controls.querySelector('[data-clear-highlight]');
  const status=controls.querySelector('[role=status]');
  const editorTracker=bindAnnotationFormatting(editor,controls.querySelector('[aria-label="Mise en forme de l’annotation"]'),status);
  const courseTracker=trackAnnotationSelection(paragraph);
  const saved=()=>Boolean(mark.note);
  function renderNote(editing){
    summary.textContent=saved()?'Annotation du passage':'Annoter ce passage';
    if(contextLabel)summary.setAttribute('aria-label',summary.textContent+' · '+contextLabel);
    edit.hidden=editing;
    form.hidden=!editing;
    preview.hidden=editing;
    cancel.hidden=!saved();
    preview.replaceChildren();
    if(mark.rich)preview.append(...cleanAnnotation(mark.rich).childNodes);
    else preview.textContent=mark.note;
    if(editing)editor.replaceChildren(...[...preview.childNodes].map(node=>node.cloneNode(true)));
    else renderScientificMarkup(preview);
    editorTracker.reset();
  }
  function renderHighlights(){
    paintPassage(paragraph,mark);
    clear.hidden=!(mark.highlight||mark.ranges?.length);
  }
  function save(next,message){
    if(!persist(next)){status.textContent='Enregistrement impossible.';return false;}
    mark=next;
    status.textContent=message;
    return true;
  }
  renderNote(!saved());
  renderHighlights();
  edit.onclick=()=>{renderNote(true);editor.focus();};
  cancel.onclick=()=>{renderNote(false);edit.focus();};
  bindAnnotationTextIngress(editor);
  controls.querySelector('[data-save-note]').onclick=()=>{
    const clean=cleanAnnotation(editor.innerHTML);
    const note=editor.innerText.trim();
    if(note.length>10000||clean.innerHTML.length>40000){status.textContent='L’annotation est trop longue.';return;}
    if(save({...mark,note,rich:note?clean.innerHTML:''},'Annotation enregistrée.')){
      renderNote(!saved());
      if(saved())edit.focus();
    }
  };
  summary.addEventListener('pointerdown',()=>courseTracker.capture());
  add.onpointerdown=event=>{
    if(courseTracker.capture())event.preventDefault();
  };
  add.onclick=()=>{
    const captured=courseTracker.capture();
    let range=null;
    if(captured){
      const before=document.createRange();
      before.selectNodeContents(paragraph);
      before.setEnd(captured.startContainer,captured.startOffset);
      range={start:before.toString().length,text:captured.toString()};
    }
    courseTracker.reset();
    if(!range?.text.trim()){status.textContent='Sélectionne d’abord des mots dans ce passage du cours.';return;}
    const ranges=mark.ranges||[];
    if(ranges.length>=100){status.textContent='Ce passage contient déjà 100 surlignages.';return;}
    if(save({...mark,highlight:false,ranges:[...ranges,range]},'Sélection surlignée.')){
      window.getSelection()?.removeAllRanges();
      renderHighlights();
    }
  };
  clear.onclick=()=>{courseTracker.reset();if(save({...mark,highlight:false,ranges:[]},'Surlignages effacés.'))renderHighlights();};
  return controls;
}

function sameBookmark(a,b){return a.courseKey===b.courseKey&&a.lessonId===b.lessonId&&a.section===b.section;}
function validBookmarks(value){return value===undefined||Array.isArray(value)&&value.length<=10000&&value.every(b=>b&&typeof b.courseKey==='string'&&typeof b.lessonId==='string'&&Number.isInteger(b.section)&&b.section>=0&&typeof b.title==='string'&&b.title.length<=1000);}
function bookmarkPanel(){
 const panel=document.createElement('details');panel.className='card';panel.innerHTML='<summary>Mes signets</summary><div></div>';
 const body=panel.querySelector('div');
 panel.ontoggle=()=>{
 if(!panel.open)return;
 const list=validBookmarks(S.bookmarks)?(S.bookmarks||[]):[];
 body.replaceChildren();
 if(!list.length){body.textContent='Aucun signet enregistré.';return;}
 list.forEach(b=>{
 const target=locateLesson(b.courseKey,b.lessonId);
 const row=document.createElement('div');row.className='bookmark-row';
 const open=document.createElement('button');open.type='button';open.className='title-action';open.textContent=(target?.lesson.title||b.lessonId)+' · '+b.title;
 open.disabled=!target;
 open.onclick=()=>{showLesson(target.course,target.index);const section=target.lesson.sections[b.section];jumpToStudySection(section&&section[0]===b.title?'lesson-section-'+b.section:'lesson-reading');};
 const remove=document.createElement('button');remove.type='button';remove.textContent='Retirer';remove.onclick=()=>{S.bookmarks=(S.bookmarks||[]).filter(item=>!sameBookmark(item,b));save();panel.ontoggle();};
 row.append(open,remove);body.append(row);
 });
 };
 return panel;
}
const physicsLabSpecs={
 'energie':['Hauteur initiale (m)',0,10,0.5,4,'Énergie potentielle (J)','Prévoir l’énergie potentielle d’une masse de 2 kg par rapport au sol.','Eₚ = mgh ; m = 2 kg, g = 9,81 m/s². Sans dissipation, la perte d’énergie potentielle égale le gain d’énergie cinétique.'],
 'intro-physique':['Longueur du pendule (m)',0.2,0.8,0.1,0.4,'Période (s)','À petite amplitude, prévoir l’effet d’une longueur quadruplée.','T = 2π√(L/g) ; g = 9,81 m/s².'],
 'forces':['Force appliquée vers la droite (N)',0,20,1,6,'Accélération (m/s²)','Prévoir l’accélération d’un chariot de 2 kg sans frottement.','Dans ce modèle, la force horizontale résultante vaut F et a = F/m.'],
 'maths-physicien':['Pente (m/s)',-3,3,0.5,1,'Position (m)','Prévoir le signe de la pente.','x = 2 m + pt.'],
 'referentiels':['Vitesse du chariot par rapport au sol (m/s)',-3,3,0.5,2,'Position dans le chariot (m)','Prévoir la position dans le chariot à 3 s. Ici la boîte reste à 8 m du repère du sol pendant tout l’essai : seule la situation à 3 s est commune à l’enquête pour la vitesse +2 m/s.','Position dans le chariot = 8 m − U × t, avec U la vitesse du chariot par rapport au sol et t le temps en secondes. Les origines coïncident à 0 s.'],
 'vitesse-acceleration':['Accélération (m/s²)',-3,3,0.5,2,'Vitesse (m/s)','Prévoir le signe de la vitesse à 3 s.','v = at ; vitesse initiale nulle.'],
 'prevoir-mouvement':['Accélération (m/s²)',-3,3,0.5,2,'Position (m)','Prévoir la position à 3 s.','x = (1 m/s)t + ½at² ; x₀ = 0 m, v₀ = 1 m/s.']
};

function physicsModel(id,p,t){
 if(id==='energie')return 2*9.81*p;
 if(id==='intro-physique')return 2*Math.PI*Math.sqrt(p/9.81);
 if(id==='maths-physicien')return 2+p*t;
 if(id==='referentiels')return 8-p*t;
 if(id==='vitesse-acceleration')return p*t;
 if(id==='forces')return p/2;
 return t+0.5*p*t*t;
}
function bindPhysicsLab(v,lesson){
 if(lesson.id==='mesures'){bindPhysicsMeasurementLab(v);return;}
 const s=physicsLabSpecs[lesson.id];if(!s){if(lesson.physicsAnnualLab)bindAnnualPhysicsLab(v,lesson);return;}
 const root=document.createElement('section');root.className='card';root.innerHTML='<h3 class="au-activity-heading au-lab-heading" id="lesson-physics-lab" tabindex="-1">Laboratoire virtuel</h3><p></p><p></p><label>'+s[0]+' <input type="range" min="'+s[1]+'" max="'+s[2]+'" step="'+s[3]+'" value="'+s[4]+'"></label><p data-param></p><label>Votre prédiction numérique à t = 3 s (ou résultat indépendant du temps) <input type="number" step="any"></label><button type="button">Comparer au modèle</button><p role="status"></p><figure><svg viewBox="0 0 320 180" width="100%" role="img"></svg><figcaption></figcaption></figure><p>Modèle idéal, données calculées et non mesures expérimentales.</p>';
 root.querySelectorAll('p')[0].textContent=s[6];root.querySelectorAll('p')[1].textContent=s[7];
 const range=root.querySelector('input[type=range]'), guess=root.querySelector('input[type=number]'), status=root.querySelector('[role=status]'), svg=root.querySelector('svg');
 function draw(){
 const p=Number(range.value), independent=['intro-physique','forces','energie'].includes(lesson.id);
 const xs=Array.from({length:31},(_,i)=>independent?s[1]+(s[2]-s[1])*i/30:i/10);
 const ys=xs.map(x=>physicsModel(lesson.id,independent?x:p,independent?3:x));
 const lo=Math.min(0,...ys),hi=Math.max(0,...ys),span=hi-lo||1;
 const X=i=>42+i*260/30,Y=y=>145-(y-lo)/span*115;
 svg.innerHTML='<path d="M42 20 V145 H302" fill="none" stroke="currentColor"/><text x="4" y="12" font-size="10" fill="currentColor">'+s[5]+'</text><text x="4" y="32" font-size="10" fill="currentColor">'+hi.toFixed(2)+'</text><text x="4" y="145" font-size="10" fill="currentColor">'+lo.toFixed(2)+'</text><polyline fill="none" stroke="#4387cc" stroke-width="2.5" points="'+ys.map((y,i)=>X(i)+','+Y(y)).join(' ')+'"/><text x="42" y="162" font-size="10" fill="currentColor">'+xs[0]+'</text><text x="270" y="162" font-size="10" fill="currentColor">'+xs[30]+'</text><text x="160" y="177" text-anchor="middle" font-size="10" fill="currentColor">'+(independent?s[0]:'Temps (s)')+'</text>';
 svg.setAttribute('aria-label',s[5]+' selon '+(independent?s[0]:'le temps'));
 root.querySelector('[data-param]').textContent=s[0]+' : '+p;
 root.querySelector('figcaption').textContent='Courbe calculée. Valeurs aux extrémités : '+ys[0].toFixed(3)+' et '+ys[30].toFixed(3)+'.';
 status.textContent='';
 }
 const table=document.createElement('details');table.innerHTML='<summary>Tableau des valeurs calculées</summary><table><thead><tr><th>Variable</th><th>Résultat</th></tr></thead><tbody></tbody></table><p>Ces valeurs ne sont pas des mesures réelles.</p>';root.append(table);
 function updateTable(){const p=Number(range.value),independent=['intro-physique','forces','energie'].includes(lesson.id);table.querySelector('th').textContent=independent?s[0]:'Temps (s)';table.querySelectorAll('th')[1].textContent=s[5];table.querySelector('tbody').innerHTML=Array.from({length:7},(_,i)=>{const x=independent?s[1]+(s[2]-s[1])*i/6:i/2;return '<tr><td>'+x.toFixed(3)+'</td><td>'+physicsModel(lesson.id,independent?x:p,independent?3:x).toFixed(3)+'</td></tr>';}).join('');}
 range.addEventListener('input',updateTable);updateTable();
 range.oninput=draw;root.querySelector('button').onclick=()=>{if(guess.value.trim()===''||!Number.isFinite(Number(guess.value))){status.textContent='Saisissez une prédiction numérique.';return;}const actual=physicsModel(lesson.id,Number(range.value),3);status.textContent=s[5]+' : '+actual.toFixed(3)+' ; écart prédiction − modèle : '+(Number(guess.value)-actual).toFixed(3);};draw();
 const cycleIds=['intro-physique','mesures','maths-physicien','referentiels','vitesse-acceleration','prevoir-mouvement'];
 if(cycleIds.includes(lesson.id)){
 const journal=document.createElement('details');
 journal.innerHTML='<summary>Carnet expérimental</summary><p>Noter le paramètre, son unité et la prédiction avant de comparer. Après comparaison, expliquer l’écart et les limites du modèle.</p><label>Hypothèse et prédiction<textarea rows="4" data-physics-note="hypothese"></textarea></label><label>Résultats et interprétation<textarea rows="5" data-physics-note="interpretation"></textarea></label>';
 root.append(journal);
 journal.querySelectorAll('textarea').forEach(input=>{const key='physique:'+lesson.id+':laboratoire-'+input.dataset.physicsNote;input.value=S.notes[key]||'';installSavedAnswer(input,key);});
 }
 v.querySelector('#lesson-labs')?.append(root);
}

function bindAnnualPhysicsLab(view,lesson){
 const lab=lesson.physicsAnnualLab;
 const target=view.querySelector('#lesson-labs');
 if(!target)return;
 const root=document.createElement('section');
 root.className='card';root.dataset.physicsAnnualLab=lesson.id;
 root.innerHTML=`<h3 class="au-activity-heading au-lab-heading" id="lesson-physics-lab" tabindex="-1">Laboratoire virtuel</h3>
  <p>Choisissez une valeur, écrivez votre prédiction et comparez-la au calcul. Il s’agit d’un modèle, non d’une mesure.</p>
  <label>${e(lab.variable)} (${e(lab.xUnit)}) <input type="range" min="${lab.low}" max="${lab.high}" step="${lab.step}" value="${lab.start}"></label>
  <p data-physics-param></p>
  <label>${e(lab.result)} : ma prédiction (${e(lab.unit)}) <input type="number" step="any"></label>
  <button type="button" data-physics-compare>Comparer au modèle</button><p role="status" data-physics-result></p>
  <details data-physics-curve><summary>Courbe et tableau des résultats calculés</summary>
   <figure><svg viewBox="0 0 320 144" width="100%" role="img"></svg><figcaption></figcaption></figure>
   <div class="lesson-table" tabindex="0" role="region" aria-label="Valeurs du modèle"><table><thead><tr><th scope="col">${e(lab.variable)} (${e(lab.xUnit)})</th><th scope="col">${e(lab.result)} (${e(lab.unit)})</th></tr></thead><tbody></tbody></table></div>
  </details>
  <details><summary>Carnet expérimental</summary><label>Hypothèse, paramètre et unité <textarea rows="3" maxlength="12000" data-physics-note="hypothese"></textarea></label>
  <label>Écart et limite du modèle <textarea rows="4" maxlength="12000" data-physics-note="interpretation"></textarea></label></details>`;
 const range=root.querySelector('input[type=range]');
 const guess=root.querySelector('input[type=number]');
 const status=root.querySelector('[data-physics-result]');
 const curve=root.querySelector('[data-physics-curve]');
 const svg=root.querySelector('svg');
 const xs=lab.discrete?Array.from({length:lab.high-lab.low+1},(_,i)=>lab.low+i):
   Array.from({length:31},(_,i)=>lab.low+(lab.high-lab.low)*i/30);
 const ys=xs.map(lab.model);
 const lo=Math.min(0,...ys),hi=Math.max(0,...ys),span=hi-lo||1;
 const points=xs.map((x,i)=>[34+(x-lab.low)*264/(lab.high-lab.low),113-(ys[i]-lo)*93/span]);
 const segments=lab.jumpAfter===undefined?[points]:
   [points.filter((_,i)=>xs[i]<=lab.jumpAfter),points.filter((_,i)=>xs[i]>lab.jumpAfter)];
 svg.setAttribute('aria-label',lab.result+' selon '+lab.variable+'. Valeurs détaillées dans le tableau.');
 svg.innerHTML='<path d="M34 14V113H302" fill="none" stroke="currentColor"/>'+
   (lab.discrete?points.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="3" fill="currentColor"/>').join(''):
    segments.map(segment=>'<polyline fill="none" stroke="currentColor" stroke-width="2" points="'+segment.map(p=>p.join(',')).join(' ')+'"/>').join(''))+
   '<text x="34" y="130" font-size="10" fill="currentColor">'+e(lab.low)+'</text><text x="275" y="130" font-size="10" fill="currentColor">'+e(lab.high)+'</text>';
 root.querySelector('figcaption').textContent='Modèle calculé : '+lab.result+' ('+lab.unit+') selon '+lab.variable+' ('+lab.xUnit+'). Pas de mesures expérimentales.';
 const rows=lab.discrete?xs:xs.filter((_,i)=>i%5===0);
 root.querySelector('tbody').innerHTML=rows.map(x=>'<tr><td>'+e(auPhysicsNumber(x))+'</td><td>'+e(auPhysicsNumber(lab.model(x)))+'</td></tr>').join('');
 const update=()=>{
   const p=Number(range.value);
   root.querySelector('[data-physics-param]').textContent=lab.variable+' : '+auPhysicsNumber(p)+' '+lab.xUnit;
   range.setAttribute('aria-valuetext',auPhysicsNumber(p)+' '+lab.xUnit);
   status.textContent='';
   if(curve.open)curve.open=false;
 };
 range.addEventListener('input',update);update();
 root.querySelector('[data-physics-compare]').onclick=()=>{
   if(!guess.value.trim()||!Number.isFinite(Number(guess.value))){status.textContent='Saisis une prédiction numérique dans l’unité indiquée.';return;}
   const actual=lab.model(Number(range.value));
   status.textContent=lab.result+' : '+auPhysicsNumber(actual)+' '+lab.unit+
     '. Écart prédiction − modèle : '+auPhysicsNumber(Number(guess.value)-actual)+' '+lab.unit+'.';
 };
 root.querySelectorAll('textarea').forEach(input=>{
   const key='physique:'+lesson.id+':laboratoire-'+input.dataset.physicsNote;
   input.value=S.notes[key]||'';installSavedAnswer(input,key);
 });
 target.append(root);
}

const philosophyWorkshopItems={
 'introduction-philosophie':['Tous les êtres humains sont mortels. Socrate est humain. Donc Socrate est mortel.','Quelle est la conclusion ?',['Tous les humains sont mortels','Socrate est humain','Socrate est mortel'],2,'La conclusion est la proposition soutenue par les deux prémisses.'],
 socrate:['Une personne affirme : le courage consiste toujours à affronter le danger.','Quelle objection éprouve cette définition ?',['Le courage est admirable','Affronter un danger inutile peut être téméraire','Socrate vivait à Athènes'],1,'Un contre-exemple met en cause le caractère universel de la définition.'],
 confucius:['Une étudiante mémorise une règle mais ne sait pas l’appliquer à un cas inédit.','Quelle démarche répond au problème étudié dans les Entretiens 2.15 ?',['Répéter uniquement la règle','Confronter la règle à des exemples et réfléchir à son application','Abandonner toute étude'],1,'L’exercice transpose la complémentarité de l’étude et de la réflexion, sans prétendre traduire le texte.'],
 conditions:['Un malentendu apparaît lorsqu’un message ambigu rencontre des attentes préexistantes.','Quelle démarche examine les dépendances ?',['Étudier ce qui change si le message est clarifié','Déclarer le malentendu permanent','Nier toute condition'],0,'Cet exemple moderne illustre une dépendance ; il ne traduit pas la production conditionnée du discours SN 12.15.'],
 'aristote-raisonnement':['Tous les chats sont des mammifères. Tous les chiens sont des mammifères. Donc tous les chiens sont des chats.','Le raisonnement est-il valide ?',['Oui','Non'],1,'Les prémisses peuvent être vraies et la conclusion fausse.'],
 'doute-argumentation':['Un témoignage contredit une observation.','Quelle démarche est la plus rigoureuse ?',['Rejeter automatiquement le témoignage','Examiner les conditions et la fiabilité des deux sources','Accepter la première affirmation'],1,'Le doute méthodique demande un examen des raisons, non un rejet automatique.']
};
function bindPhilosophyWorkshop(v,lesson){
 const item=philosophyWorkshopItems[lesson.id];if(!item)return;
 const [scenario,question,options,correct,feedback]=item;
 const root=document.createElement('section');root.className='card';root.innerHTML='<h3 id="lesson-philosophy-workshop" tabindex="-1">Atelier de raisonnement</h3><p>'+e(scenario)+'</p><fieldset><legend>'+e(question)+'</legend>'+options.map((o,i)=>'<label><input type="radio" name="philosophy-choice" value="'+i+'"> '+e(o)+'</label>').join('')+'</fieldset><button type="button" data-philosophy-check>Examiner ma réponse</button><p role="status"></p><label>Formuler une objection ou une limite <textarea rows="3" maxlength="4000"></textarea></label><p data-philosophy-save role="status"></p>';
 const key='philosophie:'+lesson.id+':atelier-argumentation',field=root.querySelector('textarea');field.value=S.notes[key]||'';
 field.oninput=()=>{root.querySelector('[data-philosophy-save]').textContent=auditSave({notes:{...S.notes,[key]:field.value}})?'Brouillon enregistré.':'Enregistrement impossible.';};
 bindChoiceQuiz(root,{key:lessonQuizKey('philosophie',lesson.id,'atelier'),
   items:[[question,options,correct,feedback]],names:['philosophy-choice'],submit:root.querySelector('[data-philosophy-check]')});
 const reading=document.createElement('details');reading.innerHTML='<summary>Lecture critique du dossier</summary><p>Reprenez le dossier et les références du cours. Distinguez le texte primaire, sa traduction et le commentaire moderne.</p><label>Passage et référence <textarea data-reading="reference" rows="2"></textarea></label><label>Thèse et raisons <textarea data-reading="argument" rows="3"></textarea></label><label>Objection ou limite de la comparaison <textarea data-reading="limit" rows="3"></textarea></label><p data-reading-status role="status"></p>';
 reading.querySelectorAll('textarea').forEach(f=>{const k=key+':'+f.dataset.reading;f.value=S.notes[k]||'';f.oninput=()=>{reading.querySelector('[data-reading-status]').textContent=auditSave({notes:{...S.notes,[k]:f.value}})?'Brouillon enregistré.':'Enregistrement impossible.';};});root.append(reading);
 v.querySelector('#lesson-labs')?.append(root);
}

const literatureWorkshopItems={
 'intro-litterature':['Un récit oral varie selon son public.','Identifier une conséquence de la performance.','Comparer deux versions possibles sans considérer toute variante comme une erreur.'],
 'genres-litteraires':['Une épopée raconte des événements en vers.','Expliquer pourquoi deux catégories peuvent se recouvrir.','Inventer un exemple hybride et justifier son classement.'],
 'commentaire-litteraire':['Exemple original : La maison attendait. Chaque soir, la lampe restait éteinte.','Relever deux indices et proposer une interprétation.','Proposer une autre lecture compatible avec les indices.'],
 odyssee:['Au chant IX, Ulysse raconte son aventure aux Phéaciens.','Distinguer ce que savent Ulysse, Polyphème et ses voisins.','Réécrire une scène du point de vue d’un voisin ; préciser ce que le lecteur perd.'],
 fable:['Le Loup change de grief après les réponses de l’Agneau.','Repérer dans la fable deux déplacements de l’accusation.','Expliquer comment la forme du dialogue contribue au rapport de force.'],
 achebe:['Le commissaire envisage de réduire le récit d’Okonkwo à un bref épisode.','Comparer les deux cadres narratifs à partir du dossier.','Raconter un événement fictif selon deux perspectives et expliquer les omissions.'],
 tragedie:['Créon interroge Antigone sur son acte et ses raisons.','Distinguer reconnaissance du fait et conflit de normes.','Comparer les positions sans réduire la scène à un verdict.'],
 heian:['Choisissez un passage du dossier sur la littérature de Heian.','Identifier la voix, le genre et deux détails significatifs.','Formuler une limite à la généralisation historique.']
};
function bindLiteratureWorkshop(v,lesson){
 const item=literatureWorkshopItems[lesson.id];if(!item)return;
 const root=document.createElement('section');root.className='card';root.innerHTML='<h3 id="lesson-literature-workshop" tabindex="-1">Atelier de lecture et d’écriture</h3><p>'+e(item[0])+'</p><p>'+e(item[1])+'</p><label>Passage et référence <textarea data-literature="source" rows="2"></textarea></label><label>Indices et interprétation <textarea data-literature="analysis" rows="4"></textarea></label><p>'+e(item[2])+'</p><label>Contre-lecture ou réécriture <textarea data-literature="transfer" rows="4"></textarea></label><details><summary>Critères de relecture</summary><p>Référence précise, indices observables, lien explicite avec l’interprétation, distinction entre fait et hypothèse, prise en compte d’une autre lecture. Ces critères ne constituent pas une note automatique.</p></details><p role="status"></p>';
 root.querySelectorAll('textarea').forEach(f=>{const key='litterature:'+lesson.id+':atelier:'+f.dataset.literature;f.value=S.notes[key]||'';f.oninput=()=>{root.querySelector('[role=status]').textContent=auditSave({notes:{...S.notes,[key]:f.value}})?'Brouillon enregistré.':'Enregistrement impossible.';};});
 v.querySelector('#lesson-labs')?.append(root);
}

const psychologyWorkshopItems={
 methodes:['Données fictives : les étudiants fréquentant la bibliothèque obtiennent de meilleures notes.','Quel facteur pourrait expliquer les deux variables ?',['La motivation initiale','La couleur du tableau','La causalité est déjà prouvée'],0,'La motivation peut contribuer aux deux variables ; une association ne prouve pas un effet causal.'],
 perception:['Le même symbole ambigu apparaît entre des lettres ou des nombres.','Que faut-il maintenir constant ?',['Le contexte','Le symbole central','La réponse'],1,'Modifier seulement le contexte permet une comparaison plus informative.'],
 memoire:['Données fictives : rappel actif 7/12 ; relecture 5/12.','Quel est l’écart en points de pourcentage ?',['2','16,7 environ','40'],1,'(7−5)/12 × 100 ≈ 16,7 points. Un essai individuel ne suffit pas à généraliser.'],
 emotions:['Une accélération cardiaque est observée avant une prise de parole.','Quelle conclusion est justifiée ?',['La personne a nécessairement peur','Plusieurs interprétations sont possibles','La personne est nécessairement enthousiaste'],1,'Le signal seul ne permet pas de déterminer une émotion.'],
 sociale:['Données fictives : 60 % suivent un groupe en public, 30 % anonymement.','Quelle interprétation est prudente ?',['La pression normative est une hypothèse compatible','Le mécanisme est définitivement prouvé','Tous les participants mentent'],0,'Le contraste est compatible avec une pression normative, mais d’autres mécanismes restent possibles.']
};
function bindPsychologyWorkshop(v,lesson){
 const item=psychologyWorkshopItems[lesson.id];if(!item)return;
 const root=document.createElement('section');root.className='card';root.innerHTML='<h3 id="lesson-psychology-workshop" tabindex="-1">Laboratoire de psychologie</h3><p>'+e(item[0])+'</p><fieldset><legend>'+e(item[1])+'</legend>'+item[2].map((o,i)=>'<label><input type="radio" name="psy-choice" value="'+i+'"> '+e(o)+'</label>').join('')+'</fieldset><button type="button" data-psy-check>Examiner le résultat</button><p role="status"></p><label>Hypothèse <textarea data-psy="hypothesis" rows="2"></textarea></label><label>Protocole et mesure <textarea data-psy="protocol" rows="3"></textarea></label><label>Limites et explications concurrentes <textarea data-psy="limits" rows="3"></textarea></label><p data-psy-save role="status"></p><p>Activité pédagogique, sans valeur diagnostique.</p>';
 bindChoiceQuiz(root,{key:lessonQuizKey('psychologie',lesson.id,'atelier'),
   items:[item.slice(1)],names:['psy-choice'],submit:root.querySelector('[data-psy-check]')});
 root.querySelectorAll('textarea').forEach(f=>{const key='psychologie:'+lesson.id+':atelier:'+f.dataset.psy;f.value=S.notes[key]||'';f.oninput=()=>{root.querySelector('[data-psy-save]').textContent=auditSave({notes:{...S.notes,[key]:f.value}})?'Brouillon enregistré.':'Enregistrement impossible.';};});
 if(lesson.id==='memoire'){
 const sim=document.createElement('section');sim.innerHTML='<h4>Simulation : comparer deux résultats fictifs</h4><label>Rappel actif <input data-psy-a type="range" min="0" max="12" value="7"></label><label>Relecture <input data-psy-b type="range" min="0" max="12" value="5"></label><output data-psy-result></output><p>Écart descriptif uniquement, sans inférence causale.</p>';
 const draw=()=>{const a=Number(sim.querySelector('[data-psy-a]').value),b=Number(sim.querySelector('[data-psy-b]').value);sim.querySelector('output').textContent=a+'/12 contre '+b+'/12 : '+((a-b)/12*100).toLocaleString('fr-FR',{maximumFractionDigits:1})+' points de pourcentage';};sim.oninput=draw;draw();root.append(sim);
 }
 v.querySelector('#lesson-labs')?.append(root);
}

const economicsWorkshopItems={
 arbitrages:['Frais du tutorat',0,12,6,'€',v=>'Tutorat net : '+(22-v)+' € ; meilleure option monétaire : '+(22-v>18?'tutorat':22-v<18?'traduction':'égalité tutorat et traduction')+'.'],
 equilibre:['Constante de demande A',12,32,20,'',v=>'Qd = '+v+' − 2P ; Qs = 2P. Équilibre : P = '+v/4+' ; Q = '+v/2+'.'],
 institutions:['Prix plafond',0,10,4,'',v=>v<5?'Excès de demande : '+(20-4*v)+' unités ; quantité offerte : '+2*v+'.':'Plafond non contraignant : P = 5, Q = 10.'],
 monnaie:['Nouveau prix du panier',50,100,55,'€',v=>'Avec 110 € : '+(110/v).toFixed(2)+' paniers ; variation du pouvoir d’achat : '+((50/v-1)*100).toFixed(1)+' %.'],
 elasticite:['Quantité finale',40,100,90,'',v=>'Prix initial 10, final 12 ; quantité initiale 100. Élasticité absolue : '+(Math.abs((v-100)/((v+100)/2)/(2/11))).toFixed(2)+' ; recettes finales : '+12*v+'.'],
 crises:['Retraits immédiats',0,90,25,'',v=>'Caisse initiale 10 ; besoin de liquidité supplémentaire : '+Math.max(0,v-10)+' ; actifs initiaux 110, engagements 90.']
};
function bindEconomicsWorkshop(v,lesson){
 const item=economicsWorkshopItems[lesson.id];if(!item)return;
 const root=document.createElement('section');root.className='card';root.innerHTML='<h3 id="lesson-economics-workshop" tabindex="-1">Laboratoire économique</h3><p>Modèle simplifié, données fictives. Les résultats ne sont pas des prévisions empiriques.</p><label>'+e(item[0])+' <input data-econ-slider type="range" min="'+item[1]+'" max="'+item[2]+'" value="'+item[3]+'"></label><output data-econ-result role="status"></output><label>Hypothèses et interprétation <textarea data-econ="analysis" rows="3"></textarea></label><label>Limites du modèle et données nécessaires <textarea data-econ="limits" rows="3"></textarea></label><p data-econ-save role="status"></p>';
 const input=root.querySelector('input'),draw=()=>{root.querySelector('output').textContent=input.value+' '+item[4]+' : '+item[5](Number(input.value));};input.oninput=draw;draw();
 root.querySelectorAll('textarea').forEach(f=>{const key='economie:'+lesson.id+':atelier:'+f.dataset.econ;f.value=S.notes[key]||'';f.oninput=()=>{root.querySelector('[data-econ-save]').textContent=auditSave({notes:{...S.notes,[key]:f.value}})?'Brouillon enregistré.':'Enregistrement impossible.';};});
 v.querySelector('#lesson-labs')?.append(root);
}

const psychologyLabSpecs={
 'intro-psychologie':['Mesurer un concept','Deux tâches censées mesurer la concentration donnent des résultats différents.','Conclure que la concentration est inexistante','Examiner la validité des deux mesures','Une mesure ne couvre pas nécessairement tout le concept.'],
 'methodes':['Facteur de confusion','Données fictives : 80 % des étudiants motivés fréquentent la bibliothèque contre 20 % des autres. La motivation favorise aussi la réussite.','Attribuer toute la réussite à la bibliothèque','Contrôler la motivation ou randomiser une intervention','Une association peut refléter une troisième variable.'],
 'perception':['Stimulus ambigu','Comparer le symbole central dans A 13 C et 12 13 14. La chaîne centrale reste identique ; cet exemple typographique illustre le contexte, sans constituer un stimulus ambigu validé.','Changer aussi le symbole central','Garder le symbole identique et contrebalancer l’ordre','Le contrôle du signal aide à isoler le contexte.'],
 'attention':['Double tâche','Données fictives : 18/20 cibles détectées seul, 14/20 en double tâche.','Conclure à une capacité universelle','Calculer 20 points de différence et contrôler la difficulté','La différence descriptive ne suffit pas à identifier un mécanisme universel.'],
 'memoire':['Rétention différée','Données fictives : rappel actif 7/12, relecture 5/12 au même délai.','Comparer seulement la facilité ressentie','Calculer 16,7 points de différence et discuter les listes','Un essai individuel ne démontre pas un effet général.'],
 'apprentissage':['Espacement','Deux calendriers de pratique sont comparés.','Donner davantage de temps à un groupe','Égaliser le temps et utiliser un test différé commun','Le temps total est une explication concurrente à contrôler.']
};
function bindPsychologyLab(v,lesson){
 const s=psychologyLabSpecs[lesson.id];if(!s)return;
 const root=document.createElement('section');root.className='card';
 root.innerHTML='<h3 id="lesson-psychology-lab" tabindex="-1" class="au-activity-heading au-lab-heading">Laboratoire de psychologie</h3><h4></h4><p data-scenario></p><label>Hypothèse et prédiction<textarea rows="4" data-psychology-note="hypothese"></textarea></label><label>Choisir une démarche<select><option value="">Choisir</option><option value="0"></option><option value="1"></option></select></label><button type="button" data-compare>Analyser</button><p data-feedback role="status"></p><label>Interprétation et limites<textarea rows="5" data-psychology-note="interpretation"></textarea></label><p>Activité pédagogique, sans valeur diagnostique ou psychométrique.</p>';
 root.querySelector('h4').textContent=s[0];root.querySelector('[data-scenario]').textContent=s[1];
 const select=root.querySelector('select');select.options[1].textContent=s[2];select.options[2].textContent=s[3];
 root.querySelector('[data-compare]').onclick=()=>{root.querySelector('[data-feedback]').textContent=select.value===''?'Choisissez une démarche.':(select.value==='1'?'Démarche pertinente. ':'À revoir. ')+s[4];};
 root.querySelectorAll('textarea').forEach(input=>{const key='psychologie:'+lesson.id+':laboratoire-'+input.dataset.psychologyNote;input.value=S.notes[key]||'';installSavedAnswer(input,key);});
 v.querySelector('#lesson-labs')?.append(root);
}

function bindLogicLab(view, lesson) {
  if (lesson.logicLab) { bindFormalLogicLab(view,lesson); return; }
  if (lesson.id !== 'validite') return;
  const panel = document.createElement('section');
  panel.className = 'card';
  panel.innerHTML = `<h3 id="lesson-logic-lab" tabindex="-1" class="au-activity-heading au-lab-heading">Laboratoire · Tester un contre-modèle</h3>
    <p>L’implication P → Q est la première prémisse. Choisissez la seconde prémisse et la conclusion, puis faites varier P et Q.</p>
    <label>Raisonnement <select><option value="modus">P, donc Q</option><option value="consequent">Q, donc P</option></select></label>
    <fieldset><legend>Valeurs de vérité</legend><label><input type="checkbox" name="p"> P est vrai</label>
    <label><input type="checkbox" name="q"> Q est vrai</label></fieldset>
    <button type="button">Vérifier cette ligne</button><p role="status"></p>
    <p>Pour tester la validité, examinez les quatre lignes. Une seule ligne avec toutes les prémisses vraies et une conclusion fausse suffit à réfuter le raisonnement.</p>`;
  const value = name => panel.querySelector('[name="'+name+'"]').checked;
  const label = truth => truth ? 'vrai' : 'faux';
  panel.querySelector('button').onclick = () => {
    const p = value('p');
    const q = value('q');
    const implication = !p || q;
    const modus = panel.querySelector('select').value === 'modus';
    const premise = modus ? p : q;
    const conclusion = modus ? q : p;
    const countermodel = implication && premise && !conclusion;
    panel.querySelector('[role=status]').textContent = 'P → Q : '+label(implication)
      +' ; deuxième prémisse : '+label(premise)+' ; conclusion : '+label(conclusion)
      +'. '+(countermodel ? 'Cette ligne est un contre-modèle.' : 'Cette ligne ne fournit pas de contre-modèle.');
  };
  view.querySelector('#lesson-labs')?.append(panel);
}

function bindFormalLogicLab(view,lesson){
  const lab=lesson.logicLab;
  const panel=document.createElement('section');
  panel.className='card';panel.dataset.formalLogicLab=lesson.id;
  panel.innerHTML=`<h3 id="lesson-logic-lab" tabindex="-1" class="au-activity-heading au-lab-heading">Laboratoire de logique</h3>
    <p>${e(lab.prompt)}</p>
    <label>Cas à examiner <select>${lab.models.map((model,i)=>'<option value="'+i+'">'+e(model.name)+'</option>').join('')}</select></label>
    <label>Ma prédiction / mon raisonnement <textarea rows="3" maxlength="12000" data-logic-prediction></textarea></label>
    <button type="button" data-logic-reveal>Vérifier le cas</button>
    <p role="status" data-logic-feedback></p>
    <div hidden data-logic-table class="lesson-table" role="region" aria-label="Résultat du modèle" tabindex="0">
      <table><caption>Résultat pour le cas choisi</caption><thead><tr>${lab.headers.map(h=>'<th scope="col">'+e(h)+'</th>').join('')}</tr></thead><tbody></tbody></table>
    </div>`;
  const select=panel.querySelector('select');
  const field=panel.querySelector('[data-logic-prediction]');
  const table=panel.querySelector('[data-logic-table]');
  const feedback=panel.querySelector('[data-logic-feedback]');
  const key='logique:'+lesson.id+':laboratoire-prediction';
  field.value=S.notes[key]||'';
  installSavedAnswer(field,key);
  const reveal=panel.querySelector('[data-logic-reveal]');
  select.onchange=()=>{table.hidden=true;feedback.textContent='';};
  reveal.onclick=()=>{
    const model=lab.models[Number(select.value)];
    table.querySelector('tbody').innerHTML=model.rows.map(row=>'<tr>'+row.map(value=>'<td>'+e(value)+'</td>').join('')+'</tr>').join('');
    table.hidden=false;
    feedback.textContent=model.feedback;
  };
  view.querySelector('#lesson-labs')?.append(panel);
}

const mandarinCycleLabs = {
  "tons": [
    "Quels sont les tons lexicaux écrits dans nǐ hǎo ?",
    [
      "2 puis 3",
      "3 puis 3",
      "3 puis 4"
    ],
    1,
    "Les deux accents caron indiquent le troisième ton. La réalisation du premier change devant le second."
  ],
  "saluer": [
    "Quel début convient à « Je m’appelle Wang Li » ?",
    [
      "我叫王丽。",
      "你叫王丽。",
      "你好吗？"
    ],
    0,
    "我 wǒ désigne le locuteur, 叫 jiào introduit ici le nom."
  ],
  "caracteres": [
    "Que permet d’inférer la présence de 马 dans 吗 ?",
    [
      "Le ton est forcément le troisième.",
      "Le caractère signifie forcément cheval.",
      "Une piste sur la lecture, à vérifier dans le lexique."
    ],
    2,
    "吗 ma sert notamment de particule interrogative. Sa lecture n’a pas le ton de 马 mǎ."
  ],
  "qin": [
    "Un objet inscrit est identifié comme Qin. Quelle démarche aide à examiner sa fonction ?",
    [
      "Comparer provenance, transcription et objets analogues.",
      "Déduire sa fonction du nom de la dynastie.",
      "Généraliser son usage à tout le territoire."
    ],
    0,
    "Les indices matériels et les objets de comparaison permettent de discuter la fonction."
  ],
  "han": [
    "Que permet d’établir directement un objet bien documenté trouvé dans une tombe Han ?",
    [
      "Son usage dans tous les foyers.",
      "Sa présence dans le dépôt funéraire documenté.",
      "L’absence de cet objet dans les habitations."
    ],
    1,
    "La découverte renseigne sur le dépôt. L’usage quotidien doit être argumenté à partir d’autres indices."
  ]
};
const methodologyCycleLabs = {
  "verification": [
    "Quel document consulter d’abord pour confirmer le chiffre cité ?",
    [
      "La publication primaire qui calcule le chiffre.",
      "Un autre article qui cite la même infographie.",
      "La page d’accueil du diffuseur."
    ],
    0,
    "Remonter au résultat primaire puis vérifier son contexte et son indépendance."
  ],
  "lecture": [
    "Une étude compare deux groupes volontaires et rapporte 10 points d’écart. Quelle inférence est justifiée ?",
    [
      "Le traitement a nécessairement causé l’écart.",
      "Un écart est observé et des différences initiales restent possibles.",
      "L’écart vaut 10 % dans toute population."
    ],
    1,
    "La sélection des volontaires peut expliquer une part de l’association. Il faut examiner le protocole."
  ],
  "synthese-documentee": [
    "Deux études utilisent des délais et des tâches de rappel différents. Comment les agréger dans un texte ?",
    [
      "Faire la moyenne des scores bruts.",
      "Retenir celle dont le chiffre est le plus élevé.",
      "Comparer leurs questions, leurs mesures et leurs délais avant de synthétiser."
    ],
    2,
    "Décrire les mesures et la portée de chaque résultat évite de confondre deux critères de réussite."
  ]
};
function bindCourseChoiceLab(view, course, lesson, item, id, heading) {
  if (!item) return;
  const [question, options, correct, explanation] = item;
  const panel = document.createElement('section');
  panel.className = 'card';
  panel.innerHTML = `<h3 id="${id}" tabindex="-1" class="au-activity-heading au-lab-heading">${e(heading)}</h3>
    <form><fieldset><legend>${e(question)}</legend>
    ${options.map((option,index)=>`<label class="quiz-option"><input type="radio" name="course-lab-choice" value="${index}" required> ${e(option)}</label>`).join('')}
    </fieldset><button type="submit">Vérifier</button><p role="status"></p></form>`;
  bindChoiceQuiz(panel.querySelector('form'),{key:lessonQuizKey(course.key,lesson.id,id),
    items:[item],names:['course-lab-choice'],onResult:(_,score,status)=>{status.textContent=(score?'Correct. ':'À revoir. ')+explanation;}});
  view.querySelector('#lesson-labs')?.append(panel);
}
