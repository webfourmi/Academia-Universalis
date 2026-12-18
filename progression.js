function gradedSeminars(catalog) {
  const seminars = [];
  for (const course of catalog) {
    course.lessons.forEach((lesson, index) => {
      const key = `${course.key}:${lesson.id}`;
      const add = (suffix, title, section) => {
        const grades = S.seminarGrades?.[key+suffix];
        if (grades) seminars.push({title, course:course.title, grades, max:20, open:() => {
          showLesson(course, index);
          jumpToStudySection(section);
        }});
      };
      const directedWork=historyDirectedWork(course,lesson);
      if (directedWork) add(':td:0',directedWork.title,'lesson-history-td');
      if (lesson.seminar) add(':seminaire', lesson.title, 'lesson-seminar');
      if(course.key==='physique'&&typeof physicsExcellenceSeminars!=='undefined'&&Object.hasOwn(physicsExcellenceSeminars,lesson.id))add(':seminaire-v064',lesson.title+' · Nouveau sujet','physics-excellence-seminar');
      const advanced = course.key === 'histoire' && historySeminars[lesson.id];
      if (advanced && lesson.sources?.[advanced.source]) {
        add(':seminaire-approfondi', advanced.title, 'lesson-history-seminar');
      }
    });
  }
  for (const lesson of mathFoundationLessons) {
    for(const [suffix,anchor,label] of [['','math-seminar',''],['-v064','math-seminar-v064',' · Nouveau sujet']]){
      if(suffix&&!mathFoundationGuides[lesson.id]?.excellenceSeminar)continue;
      const grades=S.seminarGrades?.[`math-${lesson.id}-seminaire${suffix}`];
      if(grades)seminars.push({title:lesson.title+label,course:'Mathématiques',grades,max:6,open:()=>{
        showMath(lesson.id);
        jumpToStudySection(anchor);
      }});
    }
  }
  for (const {key,work,open} of historyCycleAssessments()) {
    const grades=S.seminarGrades?.[key];
    if(grades)seminars.push({title:work.title,course:histoire.title,grades,max:20,open});
  }
  return seminars;
}

function showProgress() {
  const catalog = allStudyCourses();
  const yearCards = years.map((title,index) => {
    const year = index+1;
    const courses = catalog.filter(course => (course.year || 1) === year);
    const total = courses.reduce((sum,course)=>sum+course.lessons.length,0);
    const count = course => course.lessons.filter(lesson=>S.history?.[lessonProgressKey(course.key,lesson.id)]).length;
    const done = courses.reduce((sum,course)=>sum+count(course),0);
    return `<article class="card"><h3><button class="title-action" data-campus-click="go|${year}">Année ${year} · ${title}</button></h3>
      <p>${done} / ${total} leçons terminées</p><progress aria-label="Leçons terminées en année ${year}" value="${done}" max="${total}"></progress>
      <details><summary>Voir par parcours</summary><ul>${courses.map(course=>`<li>${course.title} · ${count(course)} / ${course.lessons.length}</li>`).join('')}</ul></details>
      </article>`;
  }).join('');
  const studied = catalog.flatMap(course=>course.lessons.map((lesson,index)=>({
    course,lesson,index,
    review:S.reviews?.[lessonProgressKey(course.key,lesson.id)]
  }))).filter(item=>item.review);
  const acquisitions=[...studyItems(),...curriculumMathItems()].filter(studyItemComplete);
  const due = studied.filter(item=>reviewDue(item.review));
  const correct = studied.filter(item=>item.review.correct).length;
  const options = assessmentOptions();
  const seminars = gradedSeminars(catalog);
  const format = new Intl.NumberFormat('fr-FR', {maximumSignificantDigits:15});
  const score = (grade, max) => grade === undefined ? '—' : `${format.format(grade)} / ${max}`;
  const paired=seminars.filter(({grades,max})=>Number.isFinite(grades.first)&&Number.isFinite(grades.revised)&&max>0);
  const gain=paired.length?paired.reduce((sum,{grades,max})=>sum+(grades.revised-grades.first)*20/max,0)/paired.length:null;
  const total=catalog.reduce((sum,course)=>sum+course.lessons.length,0);
  const completed=catalog.reduce((sum,course)=>sum+course.lessons.filter(lesson=>S.history?.[lessonProgressKey(course.key,lesson.id)]).length,0);
  v.innerHTML=`<h2>Progression et évaluations</h2>
    <div class="au-progress-summary"><article class="card"><h3>Leçons du catalogue</h3><strong>${completed} / ${total}</strong></article><article class="card"><h3>Révisions à échéance</h3><strong>${due.length}</strong></article><article class="card"><h3>Évolution des séminaires</h3><strong>${gain===null?'Non évaluée':(gain>0?'+':'')+format.format(Math.round(gain*100)/100)+' / 20'}</strong><p>${paired.length} séminaire(s) avec deux notes · écart moyen normalisé sur 20</p></article></div>
    <details class="card"><summary>Parcours acquis · ${acquisitions.length} leçons</summary>
      ${acquisitions.length?`<ul>${acquisitions.map(item=>`<li><button type="button" class="title-action" data-path-lesson="${e(item.key)}">${e(item.lesson.title)}</button>
        ${pathBadge(item.key,true)}</li>`).join('')}</ul>`:'<p>Les validations de leçon apparaîtront ici.</p>'}</details>
    ${curriculumProgressCards()}
    ${curriculumMode()==='mecatronique'||S.engineeringProjects||hasEngineeringExamGrades()?engineeringProjectSummary()+engineeringExamSummary():''}
    <p>Retrouve tes leçons terminées, tes scores et les révisions en attente.</p>
    <button type="button" data-campus-click="showSpace|Portfolio">Mon portfolio</button>
    <button type="button" id="jump-to-assessment">Aller aux évaluations</button>
    <section class="card"><h3>Résultats des quiz</h3><p>${studied.length ? `${correct} / ${studied.length} bonnes réponses au dernier essai de chaque quiz travaillé.` : 'Les résultats apparaîtront après ton premier quiz.'}</p></section>
    <section class="card"><h3>Examen écrit · Histoire cycle I</h3><p>Note initiale : ${score(examGrade(S.notes?.['synthese:histoire-cycle1-examen-note-initiale']),20)} · Après révision : ${score(examGrade(S.notes?.['synthese:histoire-cycle1-examen-note-revisee']),20)}</p><button type="button" data-campus-click="showWrittenProjects">Retrouver mon examen</button></section>
    <section class="card"><h3>Examen écrit · Philosophie cycle I</h3><p>Note initiale : ${score(examGrade(S.notes?.['synthese:philosophie-cycle1-examen-note-initiale']),20)} · Après révision : ${score(examGrade(S.notes?.['synthese:philosophie-cycle1-examen-note-revisee']),20)}</p><button type="button" data-campus-click="showWrittenProjects">Retrouver mon examen</button></section>
    <section class="card"><h3>Examen écrit · Littérature cycle I</h3><p>Note initiale : ${score(examGrade(S.notes?.['synthese:litterature-cycle1-examen-note-initiale']),20)} · Après révision : ${score(examGrade(S.notes?.['synthese:litterature-cycle1-examen-note-revisee']),20)}</p><button type="button" data-campus-click="showWrittenProjects">Retrouver mon examen</button></section>
    <section class="card"><h3>Examen écrit · Physique cycle I</h3><p>Note initiale : ${score(examGrade(S.notes?.['synthese:physique-cycle1-examen-note-initiale']),20)} · Après révision : ${score(examGrade(S.notes?.['synthese:physique-cycle1-examen-note-revisee']),20)}</p><button type="button" data-campus-click="showWrittenProjects">Retrouver mon examen</button></section>
    <section class="card"><h3>Examen écrit · Psychologie cycle I</h3><p>Note initiale : ${score(examGrade(S.notes?.['synthese:psychologie-cycle1-examen-note-initiale']),20)} · Après révision : ${score(examGrade(S.notes?.['synthese:psychologie-cycle1-examen-note-revisee']),20)}</p><button type="button" data-campus-click="showWrittenProjects">Retrouver mon examen</button></section>
    <section class="card"><h3>Examen écrit · Économie cycle I</h3><p>Note initiale : ${score(examGrade(S.notes?.['synthese:economie-cycle1-examen-note-initiale']),20)} · Après révision : ${score(examGrade(S.notes?.['synthese:economie-cycle1-examen-note-revisee']),20)}</p><button type="button" data-campus-click="showWrittenProjects">Retrouver mon examen</button></section>
    <section class="card"><h3>Examen écrit · Logique cycle I</h3><p>Note initiale : ${score(examGrade(S.notes?.['synthese:logique-cycle1-examen-note-initiale']),20)} · Après révision : ${score(examGrade(S.notes?.['synthese:logique-cycle1-examen-note-revisee']),20)}</p><button type="button" data-campus-click="showWrittenProjects">Retrouver mon examen</button></section>
    <section class="card"><h3>Examen écrit · Chinois cycle I</h3><p>Note initiale : ${score(examGrade(S.notes?.['synthese:chinois-cycle1-examen-note-initiale']),20)} · Après révision : ${score(examGrade(S.notes?.['synthese:chinois-cycle1-examen-note-revisee']),20)}</p><button type="button" data-campus-click="showWrittenProjects">Retrouver mon examen</button></section>
    <section class="card"><h3>Examen écrit · Méthodologie cycle I</h3><p>Note initiale : ${score(examGrade(S.notes?.['synthese:methode-cycle1-examen-note-initiale']),20)} · Après révision : ${score(examGrade(S.notes?.['synthese:methode-cycle1-examen-note-revisee']),20)}</p><button type="button" data-campus-click="showWrittenProjects">Retrouver mon examen</button></section>
    ${a1ProgressPanel(score)}
    <section class="card"><h3>Notes des séminaires</h3>
      ${seminars.length ? `<div class="lesson-table"><table>
        <thead><tr><th scope="col">Séminaire</th><th scope="col">Premier rendu</th><th scope="col">Après révision</th></tr></thead>
        <tbody>${seminars.map(({title,course,grades,max},index) => `<tr><th scope="row"><button type="button" class="title-action" data-graded-seminar="${index}">${e(title)}</button><br><small>${e(course)}</small></th>
          <td>${score(grades.first,max)}</td><td>${score(grades.revised,max)}</td></tr>`).join('')}</tbody>
      </table></div>` : '<p>Les notes apparaissent ici après leur enregistrement dans un séminaire.</p>'}
    </section>
    <section class="card"><h3>À revoir aujourd’hui</h3>
      ${due.length ? due.map(({course,lesson},index)=>`<h4><button class="title-action" data-review="${index}">${e(lesson.title)}</button></h4><p>${e(course.title)}</p>`).join('') : '<p>Aucune révision à échéance.</p>'}
    </section>
    <section class="card"><h3><button class="title-action" type="button" data-campus-click="showMath">Mathématiques</button></h3><p>${mathProgress()}</p></section>
    <h3>Leçons terminées</h3><div class="grid">${yearCards}</div>
    ${assessmentSection(options)}`;
  bindA1Projects(v);
  v.querySelectorAll('[data-path-lesson]').forEach(button=>button.onclick=()=>{
    const item=acquisitions.find(item=>item.key===button.dataset.pathLesson);
    if(item)openStudyItem(item);
  });
  v.querySelector('#jump-to-assessment').onclick=()=>{
    const heading=v.querySelector('#assessment-title');
    heading.focus({preventScroll:true});
    heading.scrollIntoView({block:'center'});
  };
  v.querySelectorAll('[data-graded-seminar]').forEach(button => {
    button.onclick = seminars[Number(button.dataset.gradedSeminar)].open;
  });
  v.querySelectorAll('[data-assessment]').forEach(button=>{
    button.onclick=()=>showAssessment(options.find(entry=>entry.key===button.dataset.assessment));
  });
  v.querySelectorAll('[data-review]').forEach(button=>{
    button.onclick=()=>{const {course,index}=due[Number(button.dataset.review)];showQuickReview(course,index);};
  });
}


function showQuickReview(course,index) {
  const lesson = course.lessons[index];
  const quiz=historyQuiz(lesson);
  const [question,options,answer,rationale] = quiz;
  rememberCampusRoute('review',{key:course.key,id:lesson.id});
  v.innerHTML=`<h2 class="reading-title">Révision · ${e(lesson.title)}</h2>
    <form id="quick-review" class="card"><fieldset><legend>${e(question)}</legend>
      ${options.map((text,i)=>`<label class="quiz-option"><input type="radio" name="answer" value="${i}" required> ${e(text)}</label>`).join('')}
    </fieldset><button>Vérifier ma réponse</button><p role="status"></p><div id="review-links" hidden>
    <button type="button" id="review-lesson">Relire le passage du cours</button>
    <button type="button" data-campus-click="go|13">Retour au suivi</button></div></form>`;
  const form = v.querySelector('#quick-review');
  const links=form.querySelector('#review-links');
  bindChoiceQuiz(form,{key:lessonQuizKey(course.key,lesson.id),items:[quiz],names:['answer'],
    fields:([selected],score)=>lessonQuizEvidenceFields(course,lesson,selected,score===1),
    onResult:(_,score,feedback)=>{
      feedback.textContent=`${score?'Réponse correcte.':'Réponse attendue : '+options[answer]+'.'} ${rationale}`;
      links.hidden=false;
    },
    onReset:()=>{links.hidden=true;}
  });
  form.querySelector('#review-lesson').onclick=()=>{
    showLesson(course,index);
    jumpToStudySection(quizReadingTarget(lesson));
  };
}
