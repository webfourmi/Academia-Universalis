function portfolioSnapshot() {
  const items=[...new Map([...studyItems(),...curriculumMathItems()].map(item=>[item.key,item])).values()];
  const subjects=new Map();
  for(const item of items){
    const subject=notebookCourseSubject(item.course);
    const count=subjects.get(subject)||{subject,completed:0,total:0};
    count.total++;
    count.completed+=Number(studyItemComplete(item));
    subjects.set(subject,count);
  }
  const labReports=validEngineeringLabReports(S.engineeringLabReports)?S.engineeringLabReports||{}:{};
  const options=new Map(assessmentOptions().map(option=>[option.key,option.title]));
  return {
    format:'academia-portfolio',
    version:1,
    date:localStudyDate(),
    progress:[...subjects.values()].sort((a,b)=>a.subject.localeCompare(b.subject,'fr')),
    mastery:engineeringCompetencies.map(([id,title])=>({id,title,records:engineeringMasteryRows(id)})).filter(item=>item.records.length),
    labs:Object.entries(labReports).map(([id,reports])=>({id,title:engineeringLabs[id].title,reports})),
    projects:validPracticeProjects(S.practiceProjects)?S.practiceProjects||[]:[],
    engineeringProjects:validEngineeringProjects(S.engineeringProjects)?S.engineeringProjects||{}:{},
    exams:[...Object.entries(engineeringExams).flatMap(([id,exam])=>{
      const grades=S.seminarGrades?.[engineeringExamStorage(id)];
      return grades?[{id,title:exam.title,grades}]:[];
    }),...(()=>{const grades=marineExamGradeSummary(S.notes);return Object.values(grades).some(Number.isFinite)?[{id:marineCycleOneExam.id,title:marineCycleOneExam.title,grades}]:[];})(),
    ...(()=>{if(typeof marineCycleTwoExam==='undefined')return [];
      const grades=marineExamGradeSummary(S.notes,marineCycleTwoExam);
      return Object.values(grades).some(Number.isFinite)?[{id:marineCycleTwoExam.id,title:marineCycleTwoExam.title,grades}]:[];
    })(),
    ...(()=>{if(typeof marineCycleThreeExam==='undefined')return [];
      const grades=marineExamGradeSummary(S.notes,marineCycleThreeExam);
      return Object.values(grades).some(Number.isFinite)?[{id:marineCycleThreeExam.id,title:marineCycleThreeExam.title,grades}]:[];
    })(),
    ...(()=>{if(typeof marineCycleFourExam==='undefined')return [];
      const grades=marineExamGradeSummary(S.notes,marineCycleFourExam);
      return Object.values(grades).some(Number.isFinite)?[{id:marineCycleFourExam.id,title:marineCycleFourExam.title,grades}]:[];
    })()],
    seminars:gradedSeminars(allStudyCourses()).map(({title,course,grades,max})=>({title,course,grades,max})),
    assessments:Object.entries(S.assessments||{}).map(([id,{last,best,total}])=>({id,title:options.get(id)||id,last,best,total}))
  };
}

function showPortfolio() {
  const data=portfolioSnapshot();
  const grade=(value,max)=>Number.isFinite(value)?labNumber(value,2)+' / '+max:'—';
  const lines=fields=>fields.map(([label,value])=>`<dt>${e(label)}</dt><dd>${e(value)}</dd>`).join('');
  const card=(title,body)=>`<details class="card portfolio-entry"><summary>${e(title)}</summary>${body}</details>`;
  const section=(id,title,body)=>`<section data-portfolio-section="${id}"><h3>${e(title)}</h3>${body||'<p>Aucun élément enregistré.</p>'}</section>`;
  const grades=(label,row,max)=>card(label,`<p>Premier rendu ${grade(row.first,max)} · Après révision ${grade(row.revised,max)}</p>`);
  const reports=data.labs.flatMap(({id,title,reports})=>reports.slice().reverse().map(row=>card(title+' · '+row.date,
    `<dl>${lines([['Hypothèse',row.hypothesis],['Prédiction',row.prediction],['Observations',row.observations],['Conclusion',row.conclusion],['Paramètres et résultats simulés',row.snapshot]])}</dl>
    <button type="button" data-portfolio-lab="${e(id)}">Ouvrir le laboratoire</button>`)));

  v.innerHTML=`<h2>Mon portfolio</h2>
    <p>Consulte les acquis et les preuves enregistrés dans les deux parcours. Les résultats d’essai et les niveaux déclarés sont renseignés par l’étudiant.</p>
    <div class="lesson-jumps"><label>Afficher <select id="portfolio-filter">
      <option value="all">Tout le portfolio</option><option value="progress">Leçons</option><option value="mastery">Compétences</option>
      <option value="labs">Simulations</option><option value="projects">Projets</option><option value="results">Évaluations</option>
    </select></label><button type="button" id="portfolio-export">Exporter mon portfolio</button></div>
    <p role="status" id="portfolio-status"></p>
    ${section('progress','Leçons terminées',`<ul>${data.progress.map(({subject,completed,total})=>`<li>${e(subject)} · ${completed} / ${total}</li>`).join('')}</ul>`)}
    ${section('mastery','Compétences autoévaluées',data.mastery.map(({title,records})=>card(title,
      `<dl>${lines(records.slice().reverse().map(row=>[row.date+' · '+engineeringMasteryLabels[row.level]+' · '+row.type,row.proof]))}</dl>`)).join(''))}
    ${section('labs','Comptes rendus de simulation',reports.join(''))}
    ${section('projects','Projets et essais',data.projects.map(project=>card(project.title,
      `<p>${e(project.kind)} · ${project.status==='finished'?'Terminé (auto-déclaré)':'En cours'}</p><dl>${lines(practiceStages[project.kind].map((label,index)=>[label,project.steps[index]]))}</dl>`)).join('')+
      Object.entries(data.engineeringProjects).map(([id,record])=>{
        const project=engineeringProjectDefinition(id);
        const trials=(mode,label)=>`<h4>${label}</h4><ul>${project.trials.map(([key,title])=>{
          const trial=record.trials?.[key]?.[mode];
          return `<li>${e(title)} · ${e(engineeringTrialOutcomes[trial?.outcome||'pending'])}</li>`;
        }).join('')}</ul>`;
        return card(id.toUpperCase()+' · '+project.title,`
          <p>${Object.values(record.missions||{}).filter(mission=>mission.completed).length} / ${project.missions.length} missions documentées.</p>
          ${trials('simulation','Essais en simulation')}${trials('physical','Essais physiques')}
          <h4>Exigences F01–F12</h4>
          <ul>${project.requirements.map(([key,title,,,modes])=>`<li>${e(key)} · ${e(title)} · ${e(engineeringAcceptanceSummary(modes,record.acceptance?.[key]))}</li>`).join('')}</ul>
          <button type="button" data-portfolio-acceptance="${e(id)}">Ouvrir les preuves par exigence</button>
          <p>Premier rendu ${grade(engineeringGradeTotal(record.grades?.initial,id),20)} · Après révision ${grade(engineeringGradeTotal(record.grades?.revised,id),20)}</p>
          <button type="button" data-portfolio-project="${e(id)}">Ouvrir le dossier du projet</button>`);
      }).join(''))}
    ${section('results','Résultats des évaluations',[
      ...data.exams.map(exam=>grades(exam.title,exam.grades,20)),
      ...data.seminars.map(seminar=>grades(seminar.course+' · '+seminar.title,seminar.grades,seminar.max)),
      ...data.assessments.map(result=>card(result.title,`<p>Dernier résultat ${grade(result.last,result.total)} · Meilleur résultat ${grade(result.best,result.total)}</p>`))
    ].join(''))}`;
  v.querySelector('#portfolio-filter').onchange=event=>{
    const value=event.target.value;
    v.querySelectorAll('[data-portfolio-section]').forEach(node=>{node.hidden=value!=='all'&&node.dataset.portfolioSection!==value;});
    v.querySelector('#portfolio-status').textContent=value==='all'?'Toutes les sections sont affichées.':event.target.selectedOptions[0].textContent+' affichés.';
  };
  v.querySelector('#portfolio-export').onclick=()=>downloadBackup(data,'academia-portfolio-'+data.date+'.json');
  v.querySelectorAll('[data-portfolio-lab]').forEach(button=>button.onclick=()=>showEngineeringLab(button.dataset.portfolioLab));
  v.querySelectorAll('[data-portfolio-project]').forEach(button=>button.onclick=()=>showSpace('Hangar robotique',button.dataset.portfolioProject));
  v.querySelectorAll('[data-portfolio-acceptance]').forEach(button=>button.onclick=()=>{
    showSpace('Hangar robotique',button.dataset.portfolioAcceptance);
    jumpToStudySection('engineering-acceptance');
  });
}
