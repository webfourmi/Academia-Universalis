let readingView;
let readingTimer;

function readingPosition() {
  try {
    const record = JSON.parse(localStorage.getItem('auReading'));
    if (record && typeof record.courseKey==='string' && typeof record.lessonId==='string' && Number.isFinite(record.offset) && record.offset>=0) return record;
  } catch {
    // Un repère illisible ne doit pas bloquer l’accueil.
  }
}

function locateLesson(courseKey,lessonId) {
  if(courseKey==='litterature'&&lessonId==='tolkien-arthur'){const course=tolkienArthurCourse();return {course,index:0,lesson:course.lessons[0]};}
  const course = allStudyCourses().find(item=>item.key===courseKey);
  if (!course) return;
  const index = course.lessons.findIndex(lesson=>lesson.id===lessonId);
  if (index>=0) return {course,index,lesson:course.lessons[index]};
}

function lessonForNote(key) {
  const [courseKey,lessonId,kind,...rest]=key.split(':');
  if(courseKey==='math'&&!kind&&!rest.length)return curriculumMathItems().find(item=>item.lesson.id===lessonId);
  if (kind==='td' && /^\d+$/.test(rest[0]) &&
      (rest.length===1 || (['histoire','antiquite'].includes(courseKey) && rest.length===2 && rest[1]==='revision'))) {
    return locateLesson(courseKey,lessonId);
  }
  if (!rest.length && (kind === undefined || kind === 'seminaire' || kind === 'seminaire-approfondi' || kind==='recherche' ||
      (courseKey==='histoire' && kind==='entrainement' && historyCycleTwoIds.includes(lessonId)) || (courseKey==='physique'&&['laboratoire-hypothese','laboratoire-interpretation'].includes(kind)) || (courseKey==='logique'&&kind==='laboratoire-prediction'))) {
    return locateLesson(courseKey,lessonId);
  }
}

function saveReading() {
  if (!readingView?.heading.isConnected) return;
  readingView.savePower?.();
  const {heading,courseKey,lessonId} = readingView;
  try {
    const offset = Math.max(0, Math.round(window.innerHeight*.2-heading.getBoundingClientRect().top));
    localStorage.setItem('auReading',JSON.stringify({courseKey,lessonId,offset}));
  } catch {
    // La lecture reste possible si le stockage est indisponible.
  }
}

window.addEventListener('scroll',()=>{
  if (!readingView?.heading.isConnected) return;
  clearTimeout(readingTimer);
  readingTimer = setTimeout(saveReading,150);
},{passive:true});
window.addEventListener('pagehide',saveReading);

function rememberLesson(heading,course,lesson,offset) {
  readingView = {heading,courseKey:course.key,lessonId:lesson.id};
  if (offset!==undefined) {
    const headingTop = heading.getBoundingClientRect().top+scrollY;
    window.scrollTo({top:Math.max(0,headingTop+offset-innerHeight*.2),behavior:'instant'});
  }
  saveReading();
}

function resumeReading() {
  const record = readingPosition();
  const target = record && locateLesson(record.courseKey,record.lessonId);
  if (target) showLesson(target.course,target.index,{offset:record.offset});
}

function openNotebookLesson(key) {
  const annual=a1WrittenEvidence(key);
  if(annual){
    showWrittenProjects(annual.project.id);
    jumpToStudySection(annual.field+'-'+annual.project.id);
    return;
  }
  const engineeringAnswer=engineeringExamAnswer(key);
  if(engineeringAnswer){
    showEngineeringExam(engineeringAnswer.id);
    jumpToStudySection('engineering-exam-'+(engineeringAnswer.revised?'revision-':'')+engineeringAnswer.index);
    return;
  }
  const exam=historyCycleAssessmentForNote(key);
  if (exam) {
    exam.open();
    if (key.endsWith(':revision')) {
      const field=v.querySelector('[data-history-copy="'+key+'"]');
      const details=field?.closest('details');
      if(details)details.open=true;
    }
    return;
  }
  const target = lessonForNote(key);
  if (!target) return;
  if(target.legacyMath){openStudyItem(target,'history-notes');return;}
  showLesson(target.course,target.index,{fromNote:key});
  if (historyDirectedWork(target.course,target.lesson) && /:td:0(?::revision)?$/.test(key)) jumpToStudySection('lesson-history-td');
  else if (target.course.key==='histoire' && key.endsWith(':entrainement')) jumpToStudySection('history-city-practice');
  else if (target.course.key==='physique' && /:laboratoire-(hypothese|interpretation)$/.test(key)){
    jumpToStudySection('lesson-physics-lab');
    const note=[...v.querySelectorAll('[data-physics-note]')].find(input=>key.endsWith(':laboratoire-'+input.dataset.physicsNote));
    note?.closest('details')?.setAttribute('open','');
  }
  else if (target.course.key==='logique'&&key.endsWith(':laboratoire-prediction'))jumpToStudySection('lesson-logic-lab');
  else if (key.endsWith(':recherche')) jumpToStudySection('lesson-research');
  else if(key===target.course.key+':'+target.lesson.id)jumpToStudySection('history-notes');
}

function returnToNotebookNote(key) {
  go(6);
  const note = [...v.querySelectorAll('[data-note-key]')].find(card=>card.dataset.noteKey===key);
  if (note) {
    note.focus({preventScroll:true});
    note.scrollIntoView({block:'center'});
  }
}

function showCampusSearch() {
  const catalog = [...allStudyCourses(),tolkienArthurCourse()];
  const lessons = catalog.flatMap(course=>course.lessons.map((lesson,index)=>({
    type:'Leçon',title:lesson.title,context:course.title,course,index,
    search:searchableText([lesson.title,course.title,lesson.goal,lesson.sections.flat().join(' ')].join(' '))
  })));
  const notes = Object.entries(S.notes).filter(([,note])=>note.trim()).map(([key,note])=>{
    const title=noteTitle(key);
    return {type:'Note',title,context:note.slice(0,180)+(note.length>180?'…':''),key,search:searchableText(title+' '+note)};
  });
  const resources = libraryCatalog().map(resource=>({
    type:'Ressource',title:resource.title,context:resource.author+' · '+resource.theme,url:resource.url,
    search:searchableText([resource.title,resource.author,resource.evidence,resource.theme,
      ...resource.links.flatMap(link=>[link.title,link.discipline])].join(' '))
  }));
  const entries=[...lessons,...notes,...resources];
  v.innerHTML=`<h2>Rechercher sur le campus</h2><div class="library-filters">
    <label>Mot-clé <input type="search" id="campus-query" placeholder="Un sujet, un titre, un passage…"></label>
    <div><label for="campus-search-type">Rechercher dans</label>
    <select id="campus-search-type"><option value="">Tout le campus</option><option>Leçon</option><option>Note</option><option>Ressource</option></select></div>
    </div><p id="campus-search-count" role="status"></p><div id="campus-search-results"></div>`;
  const query=v.querySelector('#campus-query');
  const type=v.querySelector('#campus-search-type');
  const counter=v.querySelector('#campus-search-count');
  const results=v.querySelector('#campus-search-results');
  function find() {
    const terms = searchableText(query.value.trim()).split(/\s+/).filter(Boolean);
    if (!terms.length) {
      counter.textContent='Entre un mot-clé pour rechercher dans les leçons, les notes et la bibliothèque.';
      results.replaceChildren();
      return;
    }
    const matches=entries.map((entry,index)=>({entry,index})).filter(({entry})=>
      (!type.value||type.value===entry.type) && terms.every(term=>entry.search.includes(term)));
    counter.textContent=matches.length+' '+(matches.length===1?'résultat':'résultats');
    results.innerHTML=matches.map(({entry,index})=>`<article class="card"><small>${entry.type}</small>
      <h3>${entry.url ? `<a href="${e(entry.url)}" target="_blank" rel="noopener">${e(entry.title)}</a>`
        : `<button class="title-action" type="button" data-search-result="${index}">${e(entry.title)}</button>`}</h3><p>${e(entry.context)}</p></article>`).join('');
  }
  results.onclick=event=>{
    const button=event.target.closest('[data-search-result]');
    if (!button) return;
    const entry=entries[Number(button.dataset.searchResult)];
    if (entry.type==='Note') returnToNotebookNote(entry.key);
    else showLesson(entry.course,entry.index);
  };
  query.oninput=type.onchange=find;
  find();
  query.focus({preventScroll:true});
}
