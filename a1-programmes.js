/* Catalogue de l'année 1. Les blocs contiennent des identifiants stables, pas des positions sauvegardées. */
const a1CompleteSubjectKeys=['histoire','philosophie','litterature','math','physique','psychologie','economie','logique','chinois','methode','informatique'];
const a1SubjectIndex=[
 ['histoire','Histoire','Passer des sources préhistoriques aux sociétés connectées.'],
 ['philosophie','Philosophie','Examiner des arguments et comparer des traditions.'],
 ['litterature','Littérature','Lire, interpréter et comparer les formes et les genres.'],
 ['math','Mathématiques','Construire une démonstration et choisir un modèle ou un calcul.'],
 ['physique','Physique','Relier des lois, des mesures et leurs limites expérimentales.'],
 ['psychologie','Psychologie','Interpréter les résultats d’une recherche et ses limites.'],
 ['economie','Économie','Mobiliser un modèle et discuter ses hypothèses face aux données.'],
 ['logique','Logique','Formaliser, prouver, construire un contre-modèle et évaluer des données.'],
 ['chinois','Chinois et civilisation','Communiquer en mandarin débutant et contextualiser les sources culturelles.'],
 ['methode','Méthodologie','De la question de départ au dossier reproductible.'],
 ['informatique','Informatique','Programmer et tester, de Python aux systèmes embarqués.'],
 ['biologie-marine','Biologie marine','Comprendre la vie océanique en trente-deux cours et quatre examens sur 20.']
];

function showA1Course(key){
  if(key==='math'){showMath();return;}
  if(key==='histoire'){showCivilisations();return;}
  if(key==='methode'){go(9);return;}
  const entry=campusCatalog().find(course=>course.key===key);
  if(entry)showCourse(entry);
}

function a1ProgramIndex(){
 return `<details class="card" id="a1-programmes"><summary>Programmes de première année</summary>
   <p>Les matières du tronc commun sont accessibles sans ordre imposé. Le parcours de mécatronique ajoute des enseignements appliqués et ses propres bilans.</p>
   <ol>${a1SubjectIndex.map(([key,title,description])=>`<li><button type="button" class="title-action" data-a1-course="${key}">${e(title)}</button> · ${e(description)}</li>`).join('')}</ol>
   <p><a href="docs/programmes-premiere-annee.html" target="_blank" rel="noopener">Voir le périmètre et les évaluations</a></p></details>`;
}

function bindA1ProgramIndex(container){
 container.querySelectorAll('[data-a1-course]').forEach(button=>button.onclick=()=>showA1Course(button.dataset.a1Course));
}

function a1SubjectBlocks(key){
 switch(key){
  case 'philosophie':return philosophieA1Cycles.map(({number,title,ids})=>[String(number),'Cycle '+number+' · '+title,ids]);
  case 'psychologie':return a1PsychologieBlocks;
  case 'economie':return a1EconomieBlocks;
  case 'chinois':return a1ChinoisSupplement.blocks;
  case 'methode':return a1MethodeSupplement.blocks;
  case 'biologie-marine':return [['1','Cycle I · Les fondements de la biologie marine',marineCycleOneIds],...(typeof marineCycleTwoIds==='undefined'?[]:[['2','Cycle II · Les écosystèmes marins',marineCycleTwoIds]]),...(typeof marineCycleThreeIds==='undefined'?[]:[['3','Cycle III · Les stratégies du vivant',marineCycleThreeIds]]),...(typeof marineCycleFourIds==='undefined'?[]:[['4','Cycle IV · L’avenir de l’océan',marineCycleFourIds]])];
  default:return null;
 }
}

function installA1GeneralSupplements(){
 const marineIndex=raw[0].length;
 if(firstYearCourses[marineIndex] || raw[0].some(entry=>entry[0]==='Biologie marine'))throw Error('Matière Biologie marine déjà installée ou index occupé');
 raw[0].push(['Biologie marine','Les fondements de la vie océanique']);
 subjectIcons[0].push('M3 12c4-5 10-5 14 0-4 5-10 5-14 0zm14 0 4-4v8zM7 11h.5M3 20q3-2 6 0t6 0t6 0');
 firstYearCourses[marineIndex]=marineBiologyCourse;
 const targets=[[firstYearCourses[7],a1ChinoisSupplement.lessons],[studyMethods,a1MethodeSupplement.lessons]];
 for(const [course,newLessons] of targets){
   const existing=new Set(course.lessons.map(l=>l.id));
   for(const lesson of newLessons){
      if(existing.has(lesson.id))throw Error('Identifiant de cours déjà installé : '+lesson.id);
      course.lessons.push(lesson);
      existing.add(lesson.id);
   }
 }
}

function a1GeneralWrittenProjects(){
 return [
  ...mathAnnualProjects.map(project=>({...project,course:'math'})),
  ...logicAnnualProjects.map(project=>({...project,course:'logique'})),
  ...philosophieA1Projects.map(project=>({...project,course:'philosophie'})),
  ...a1PsychologieExams.map(project=>({...project,course:'psychologie'})),
  ...a1EconomieExams.map(project=>({...project,course:'economie'})),
  ...[...(a1ChinoisSupplement.semesterExams||[]),a1ChinoisSupplement.exam].map(project=>({...project,course:'chinois'})),
  ...[...(a1MethodeSupplement.semesterExams||[]),a1MethodeSupplement.exam].map(project=>({...project,course:'methode'})),
  ...(typeof marineCycleTwoExam==="undefined"?[]:[marineCycleTwoExam]),
  ...(typeof marineCycleThreeExam==="undefined"?[]:[marineCycleThreeExam]),
  ...(typeof marineCycleFourExam==="undefined"?[]:[marineCycleFourExam]),
  marineCycleOneExam
 ].map(project=>({...project,a1Graded:true}));
}

function openA1WrittenProject(id){
 if(!writtenProjects.some(project=>project.id===id))return;
 showWrittenProjects(id);
}

function a1WrittenLinks(key){
 const projects=writtenProjects.filter(project=>project.a1Graded&&project.course===key);
 return projects.length?`<section class="card" aria-label="Évaluations écrites"><h3>Évaluations écrites</h3>${projects.map(project=>`<p><button class="title-action" type="button" data-a1-project="${e(project.id)}">${e(project.title)}</button></p>`).join('')}</section>`:'';
}

function a1WrittenEvidence(key){
 const note=/^synthese:(.+?)(?:-(note-initiale|note-revisee|revision))?$/.exec(key);
 if(!note||typeof writtenProjects==='undefined')return null;
 const project=writtenProjects.find(item=>item.a1Graded&&item.id===note[1]);
 if(!project)return null;
 const field={'note-initiale':'exam-first','note-revisee':'exam-second',revision:'exam-revised'}[note[2]]||'project';
 return {project,field,isGrade:field==='exam-first'||field==='exam-second'};
}

function a1ProgressPanel(score){
 const rows=writtenProjects.filter(project=>project.a1Graded);
 if(!rows.length)return '';
 return `<details class="card"><summary>Évaluations écrites des programmes annuels</summary>
   <div class="lesson-table" role="region" aria-label="Notes des évaluations annuelles" tabindex="0"><table>
   <thead><tr><th scope="col">Évaluation</th><th scope="col">Note initiale</th><th scope="col">Après révision</th></tr></thead>
   <tbody>${rows.map(project=>`<tr><th scope="row"><button type="button" class="title-action" data-a1-project="${e(project.id)}">${e(project.title)}</button></th>
     <td>${score(examGrade(S.notes?.['synthese:'+project.id+'-note-initiale']),20)}</td>
     <td>${score(examGrade(S.notes?.['synthese:'+project.id+'-note-revisee']),20)}</td></tr>`).join('')}</tbody></table></div></details>`;
}

function bindA1Projects(container){
 container.querySelectorAll('[data-a1-project]').forEach(button=>button.onclick=()=>openA1WrittenProject(button.dataset.a1Project));
}
