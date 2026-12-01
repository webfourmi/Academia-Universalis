function changeCurriculum(value) {
  if (!validCurriculum(value) || !value || value === curriculumMode()) return;
  if (!auditSave({curriculum:value})) {
    document.querySelector('#curriculum-mode').value = curriculumMode();
    document.querySelector('#curriculum-status').textContent = 'Le choix du parcours n’a pas pu être enregistré.';
    return;
  }
  document.querySelector('#curriculum-status').textContent = '';
  go(12);
}

function curriculumLesson(reference) {
  const [key,id] = reference.split(':');
  if (key === 'math') {
    const lesson = mathFoundationLessons.find(item=>item.id===id);
    return lesson && {lesson, done:Boolean(S.done['math-'+id]), open:()=>showMath(id)};
  }
  const target = locateLesson(key,id);
  if (!target) return undefined;
  const {course,lesson,index} = target;
  return {lesson, done:Boolean(S.history?.[lessonProgressKey(key,id)]), open:()=>showLesson(course,index)};
}

function curriculumYearStatus(year, catalog) {
  const groups = year.semesters.flat(1);
  const count = groups.reduce((sum,[, , refs = []])=>sum+refs.filter(ref=>catalog.has(ref)).length,0);
  return count ? 'En développement' : 'À venir';
}

function showCurriculum(yearIndex) {
  const id = curriculumMode();
  const program = curricula[id];
  if (!program) return go(12);
  if (Number.isInteger(yearIndex)) rememberCampusRoute('curriculum',{yearIndex});
  const catalog = new Map([...curriculumReferences.get(id)].map(ref=>[ref,curriculumLesson(ref)]).filter(([,item])=>item));
  const year = program.years[yearIndex];
  if (!year) {
    const hours = program.years.reduce((sum,item)=>sum+item.hours,0);
    v.innerHTML = `<h2>${e(program.faculty)}</h2><p class="curriculum-intro">${curriculumBadge()}${e(program.title)}</p>
      <p>Cinq ans · dix semestres · ${hours.toLocaleString('fr-FR')} h indicatives. Formation personnelle sans diplôme officiel.</p>
      <div class="grid">${program.years.map((item,index)=>`<article class="card curriculum-year">
        <h3><button type="button" class="title-action" data-curriculum-year="${index}">Année ${index+1} · ${e(item.title)}</button></h3>
        <p>Semestres ${index*2+1} et ${index*2+2} · ${item.hours} h</p>
        <p>${e(item.project)}</p><p class="curriculum-state">${curriculumYearStatus(item,catalog)}</p>
      </article>`).join('')}</div>`;
    v.querySelectorAll('[data-curriculum-year]').forEach(button=>button.onclick=()=>showCurriculum(Number(button.dataset.curriculumYear)));
    return;
  }
  v.innerHTML = `<button type="button" id="curriculum-back">Toutes les années du parcours</button>
    <h2>Année ${yearIndex+1} · ${e(year.title)}</h2>
    <p>${year.hours} h indicatives · ${e(year.project)}</p>
    ${year.semesters.map((groups,index)=>`<section class="curriculum-semester" aria-labelledby="semester-${index}">
      <h3 id="semester-${index}">Semestre ${yearIndex*2+index+1}</h3>
      <div class="grid">${groups.map(([name,topics,references = []])=>{
        const ready = references.filter(reference=>catalog.has(reference));
        return `<article class="card curriculum-unit"><h4>${curriculumBadge()}${e(name)}</h4><p>${e(topics)}</p>
          ${ready.length?`<ul>${ready.map(reference=>{
            const {lesson,done}=catalog.get(reference);
            return `<li><button type="button" class="title-action" data-curriculum-lesson="${e(reference)}">${curriculumBadge()}${e(lesson.title)}${done?' ✓':''}</button></li>`;
          }).join('')}</ul><p class="curriculum-state">Leçons disponibles · module en développement</p>`:'<p class="curriculum-state">À venir</p>'}
        </article>`;
      }).join('')}</div></section>`).join('')}`;
  v.querySelector('#curriculum-back').onclick=()=>go(12);
  v.querySelectorAll('[data-curriculum-lesson]').forEach(button=>button.onclick=()=>catalog.get(button.dataset.curriculumLesson).open());
}
