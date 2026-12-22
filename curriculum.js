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
    const studyKey='math-'+id;
    return lesson && {lesson,studyKey,done:studyItemComplete({key:studyKey,legacyMath:true}),open:()=>showMath(id)};
  }
  const target = locateLesson(key,id);
  if (!target) return undefined;
  const {course,lesson,index} = target;
  const studyKey=lessonProgressKey(key,id);
  return {lesson,studyKey,done:Boolean(S.history?.[studyKey]),open:()=>showLesson(course,index)};
}

function curriculumYearStatus(year, catalog) {
  const references = curriculumYearReferences(year);
  const count = references.filter(reference=>catalog.has(reference)).length;
  if (year.coverage && count===references.length) return year.coverage;
  return count ? 'En développement' : 'À venir';
}

function showCurriculum(yearIndex) {
  const id = curriculumMode();
  const program = curricula[id];
  if (!program) return go(12);
  const marine=id==='biologie-marine';
  if (Number.isInteger(yearIndex)) rememberCampusRoute('curriculum',{yearIndex});
  const catalog = new Map([...curriculumReferences.get(id)].map(ref=>[ref,curriculumLesson(ref)]).filter(([,item])=>item));
  const year = program.years[yearIndex];
  if (!year) {
    const hours = program.years.reduce((sum,item)=>sum+item.hours,0);
    v.innerHTML = `<h2>${e(program.faculty)}</h2><p class="curriculum-intro">${curriculumBadge()}${e(program.title)}</p>
      <p>${marine?'Une année · quatre cycles · 32 cours prévus':'Cinq ans · dix semestres'} · ${hours.toLocaleString('fr-FR')} h indicatives. Formation personnelle sans diplôme officiel.</p>
      <div class="grid">${program.years.map((item,index)=>`<article class="card curriculum-year">
        <h3><button type="button" class="title-action" data-curriculum-year="${index}">Année ${index+1} · ${e(item.title)}</button></h3>
        <p>${marine?'Quatre cycles':`Semestres ${index*2+1} et ${index*2+2}`} · ${item.hours} h</p>
        <p>${e(item.project)}</p>${curriculumUnitProgress(item.semesters.flat().flatMap(([, , refs=[]])=>refs),catalog)}<p class="curriculum-state">${curriculumYearStatus(item,catalog)}</p>
      </article>`).join('')}</div>${marine?marineToolsGuide():engineeringCompetencyPanel()}`;
    if(!marine)bindEngineeringCompetencies();
    v.querySelectorAll('[data-curriculum-year]').forEach(button=>button.onclick=()=>showCurriculum(Number(button.dataset.curriculumYear)));
    return;
  }
  v.innerHTML = `<button type="button" id="curriculum-back">Toutes les années du parcours</button>
    <h2>Année ${yearIndex+1} · ${e(year.title)}</h2>${curriculumUnitProgress(curriculumYearReferences(year),catalog)}<p><label for="curriculum-filter">Afficher les leçons</label> <select id="curriculum-filter"><option value="all">Toutes</option><option value="todo">À étudier</option><option value="done">Validées</option></select></p><p role="status" id="curriculum-filter-status"></p>
    <p>${year.hours} h indicatives · ${e(year.project)}</p>
    ${year.workload?'<p>Les durées incluent les lectures, travaux dirigés, révisions et essais personnels.</p>':''}
    ${!marine&&yearIndex===0?`<p><button type="button" data-campus-click="showSpace|Hangar robotique">${curriculumBadge()}Ouvrir AU-01</button>
    <button type="button" data-campus-click="showEngineeringExam">Examen de synthèse</button>
    <button type="button" data-campus-click="showEngineeringExam|dossier-annuel">Dossier annuel et soutenance</button></p>`:''}
    ${marine?marineToolsGuide(true):''}
    ${year.semesters.map((groups,index)=>`<section class="curriculum-semester" aria-labelledby="semester-${index}">
      <h3 id="semester-${index}">${marine?'Cycle '+(index+1):'Semestre '+(yearIndex*2+index+1)}</h3>${curriculumUnitProgress(curriculumSemesterReferences(year,index),catalog)}
      ${!marine&&yearIndex===0?`<p><button type="button" data-campus-click="showEngineeringExam|semestre${index+1}">Examen du semestre ${index+1}</button></p>`:''}
      ${marine&&index===0?`<p><button type="button" class="title-action" data-a1-project="${e(marineCycleOneExam.id)}">Examen universitaire du cycle I · sur 20</button></p>`:''}
      ${marine&&index===1&&typeof marineCycleTwoExam!=='undefined'?`<p><button type="button" class="title-action" data-a1-project="${e(marineCycleTwoExam.id)}">Examen universitaire du cycle II · sur 20</button></p>`:''}
      ${marine&&index===2&&typeof marineCycleThreeExam!=='undefined'?`<p><button type="button" class="title-action" data-a1-project="${e(marineCycleThreeExam.id)}">Examen universitaire du cycle III · sur 20</button></p>`:''}
      ${marine&&index===3&&typeof marineCycleFourExam!=='undefined'?`<p><button type="button" class="title-action" data-a1-project="${e(marineCycleFourExam.id)}">Examen universitaire du cycle IV · sur 20</button></p>`:''}
      ${year.workload?.[index]?`<p>${year.workload[index].units.reduce((sum,hours)=>sum+hours,year.workload[index].project)} h de travail indicatif, dont ${year.workload[index].project} h de projet intégré.</p>`:''}
      <div class="grid">${[
        ...groups,
        ...(year.projectLessons?.[index]?.length?[['Robotique par le projet','Architecture, odométrie, validation et capteurs.',year.projectLessons[index]]]:[])
      ].map(([name,topics,references = []],unitIndex)=>{
        const ready = references.filter(reference=>catalog.has(reference));
        const hours = year.workload?.[index]?.units[unitIndex] ?? year.workload?.[index]?.project;
        return `<article class="card curriculum-unit"><h4>${curriculumBadge()}${e(name)}</h4>${curriculumUnitProgress(references,catalog)}<p>${e(topics)}${hours?' · '+hours+' h indicatives':''}</p>
          ${ready.length?`<ul>${ready.map(reference=>{
            const {lesson,done,studyKey}=catalog.get(reference);
            return `<li data-curriculum-complete="${done}"><button type="button" class="title-action" data-curriculum-lesson="${e(reference)}">${curriculumBadge()}${e(lesson.title)}${pathBadge(studyKey,done)}</button></li>`;
          }).join('')}</ul><p class="curriculum-state">Leçons disponibles${year.coverage?'':' · module en développement'}</p>`:'<p class="curriculum-state">À venir</p>'}
        </article>`;
      }).join('')}</div></section>`).join('')}`;
  v.querySelector('#curriculum-back').onclick=()=>go(12);
  v.querySelector('#curriculum-filter').onchange=event=>{
    const mode=event.target.value;let visible=0;
    v.querySelectorAll('[data-curriculum-complete]').forEach(row=>{row.hidden=mode!=='all'&&(row.dataset.curriculumComplete==='true')!==(mode==='done');if(!row.hidden)visible++;});
    v.querySelector('#curriculum-filter-status').textContent=visible+' leçons affichées (occurrences dans les unités).';
  };
  v.querySelectorAll('[data-curriculum-lesson]').forEach(button=>button.onclick=()=>catalog.get(button.dataset.curriculumLesson).open());
  if(marine)bindA1Projects(v);
}

function curriculumMathItems() {
  return mathFoundationLessons.map(lesson=>({
    key:'math-'+lesson.id,
    course:{key:'math',title:'Mathématiques',year:1},
    lesson,
    legacyMath:true
  }));
}

function curriculumStudyItems() {
  const items = studyItems();
  const references = curriculumReferences.get(curriculumMode());
  if (!references) return items;
  const byReference = new Map([...items,...curriculumMathItems()].map(item=>
    [item.course.key+':'+item.lesson.id,item]
  ));
  return [...references].map(reference=>byReference.get(reference)).filter(Boolean);
}

function curriculumProgressCards() {
  const program = curricula[curriculumMode()];
  if (!program) return '';
  return `<section class="card" id="curriculum-progress"><h3>${curriculumBadge()}${curriculumMode()==='biologie-marine'?'Progression du cursus Biologie marine':'Progression du parcours ingénieur'}</h3>
    <p>Les leçons du socle commun comptent dès leur validation. Les modules à venir ne sont pas inclus.</p>
    <div class="grid">${program.years.map((year,index)=>{
      const items = [...new Set(curriculumYearReferences(year))]
        .map(curriculumLesson).filter(Boolean);
      const done = items.filter(item=>item.done).length;
      return `<article><h4><button type="button" class="title-action" data-campus-click="openCurriculumYear|${index}">Année ${index+1} · ${e(year.title)}</button></h4>
        ${items.length?`<p>${done} / ${items.length} leçons disponibles validées</p><progress aria-label="Leçons validées en année ${index+1} du cursus" value="${done}" max="${items.length}"></progress>`:'<p>Leçons à venir</p>'}
      </article>`;
    }).join('')}</div></section>`;
}

function openCurriculumYear(index) {
  go(12);
  showCurriculum(index);
}

function studyItemComplete(item) {
  return Boolean(Number.isInteger(S.lessonPaths?.[item.key]?.level)||(item.legacyMath?S.done[item.key]:S.history?.[item.key]));
}

function openStudyItem(item, section) {
  if (item.legacyMath) {
    showMath(item.lesson.id);
    const anchor={'history-quiz':'math-main-quiz','lesson-reading':'math-section-1',
      'lesson-exercise':'math-reasoning','history-notes':'math-lesson-note'}[section];
    if(anchor)jumpToStudySection(anchor);
    return;
  }
  showLesson(item.course,item.index);
  if (section) jumpToStudySection(section);
}

const engineeringCompetencies = [
  [
    "units",
    "Mesurer et convertir",
    [],
    [
      "math:fondements-2",
      "physique:mesures"
    ]
  ],
  [
    "models",
    "Modéliser un mouvement",
    [
      "units"
    ],
    [
      "math:fondements-3",
      "mathematiques-appliquees:fonctions-vecteurs",
      "physique:referentiels",
      "physique:vitesse-acceleration",
      "physique:prevoir-mouvement"
    ]
  ],
  [
    "logic",
    "Formaliser une décision",
    [],
    [
      "logique:premisses",
      "logique:validite",
      "logique:boole",
      "logique:algorithmes-etats"
    ]
  ],
  [
    "code",
    "Programmer et tester",
    [
      "logic"
    ],
    [
      "informatique:python",
      "informatique:tests",
      "informatique:python-journal"
    ]
  ],
  [
    "cad",
    "Concevoir une pièce",
    [
      "units"
    ],
    [
      "conception-numerique:chassis",
      "conception-numerique:cao-cotation",
      "conception-numerique:fabrication-coupon"
    ]
  ],
  [
    "evidence",
    "Documenter une preuve",
    [
      "units"
    ],
    [
      "methode:verification",
      "methode:synthese-documentee",
      "methode:protocole-robotique",
      "methode:validation-experimentale",
      "anglais-technique:datasheet",
      "anglais-technique:rapport-laboratoire"
    ]
  ],
  [
    "mechanics",
    "Dimensionner la mécanique",
    [
      "models",
      "cad"
    ],
    [
      "physique:forces",
      "physique:energie",
      "physique:moments",
      "genie-mecanique:transmissions",
      "genie-mecanique:axes-roulements",
      "genie-mecanique:moteurs-et-point-de-service"
    ]
  ],
  [
    "materials",
    "Choisir les matériaux",
    [
      "units",
      "cad"
    ],
    [
      "materiaux:polymeres-structure",
      "materiaux:energie-stockee",
      "materiaux:metaux-rigidite"
    ]
  ],
  [
    "electrical",
    "Analyser les circuits",
    [
      "units"
    ],
    [
      "electronique:circuits",
      "electronique:composants-rc",
      "electronique:instrumentation-basse-tension",
      "electronique:commande-et-protection"
    ]
  ],
  [
    "embedded",
    "Programmer un système embarqué",
    [
      "code",
      "electrical"
    ],
    [
      "informatique:embarque",
      "informatique:c-types-echantillons",
      "informatique:cpp-boucle-embarquee"
    ]
  ],
  [
    "robot-foundations",
    "Modéliser et observer un robot mobile",
    ["models"],
    curricula.mecatronique.years[0].projectLessons[0]
  ],
  [
    "robot",
    "Intégrer un robot mobile",
    [
      "mechanics",
      "embedded",
      "evidence",
      "materials",
      "robot-foundations"
    ],
    curricula.mecatronique.years[0].semesters[1].at(-1)[2]
  ],
  [
    "control",
    "Réguler une boucle (année 2)",
    [
      "robot"
    ],
    [
      "automatique:pid"
    ]
  ],
  [
    "analysis",
    "Calculer et analyser les modèles",
    [
      "models"
    ],
    [
      "mathematiques-appliquees:equations-calibrage",
      "mathematiques-appliquees:derivees-optimisation",
      "mathematiques-appliquees:integration-matrices",
      "mathematiques-appliquees:integration-numerique",
      "mathematiques-appliquees:complexes-rotation",
      "mathematiques-appliquees:equations-differentielles",
      "mathematiques-appliquees:statistiques-essais"
    ]
  ],
  [
    "physics-electro",
    "Expliquer les phénomènes électromagnétiques",
    [
      "units",
      "models"
    ],
    [
      "physique:puissance",
      "physique:induction-rotation",
      "physique:champs-et-courant"
    ]
  ]
];
const engineeringMasteryLabels=['Non évaluée','Découverte','Application','Autonomie','Transfert','Maîtrise pratique'];
const engineeringProofTypes=['explication','td','examen','simulation','projet','realisation'];
function validEngineeringMastery(value){
 if(value===undefined)return true;
 return Boolean(value&&typeof value==='object'&&!Array.isArray(value)&&Object.entries(value).length<=engineeringCompetencies.length&&Object.entries(value).every(([id,rows])=>engineeringCompetencies.some(c=>c[0]===id)&&Array.isArray(rows)&&rows.length>0&&rows.length<=20&&rows.every(row=>row&&Number.isInteger(row.level)&&row.level>=1&&row.level<=5&&engineeringProofTypes.includes(row.type)&&(row.level!==5||row.type==='realisation')&&auditDate(row.date)&&typeof row.proof==='string'&&row.proof.trim().length>0&&row.proof.length<=2000)));
}
function engineeringMasteryRows(id){
 const records=S.engineeringMastery;
 return validEngineeringMastery(records)?records?.[id]||[]:[];
}
function engineeringMasteryLevel(id){return engineeringMasteryRows(id).at(-1)?.level||0;}
function engineeringCompetencyDepth(id){
 const entry=engineeringCompetencies.find(c=>c[0]===id);
 return entry[2].length?1+Math.max(...entry[2].map(engineeringCompetencyDepth)):0;
}
function engineeringCompetencyOverview(){
 const levels=engineeringCompetencies.map(c=>engineeringMasteryLevel(c[0]));
 const depths=[...new Set(engineeringCompetencies.map(c=>engineeringCompetencyDepth(c[0])))].sort((a,b)=>a-b);
 return `<div class="engineering-tree"><p><strong>${levels.filter(Boolean).length}/${levels.length}</strong> compétences autoévaluées · ${levels.filter(n=>n>=3).length} au niveau autonomie ou supérieur</p><label>Afficher <select data-competency-filter><option value="all">Toutes les compétences</option><option value="review">Prérequis à consolider</option><option value="unknown">Non évaluées</option></select></label><div class="engineering-tree-map" aria-label="Carte des dépendances">${depths.map(depth=>`<section><h4>Palier ${depth+1}</h4><div class="engineering-tree-grid">${engineeringCompetencies.filter(c=>engineeringCompetencyDepth(c[0])===depth).map(([id,title,parents])=>`<button type="button" class="engineering-tree-node" data-competency-jump="${id}" data-needs-review="${parents.some(p=>engineeringMasteryLevel(p)<2)}" data-unknown="${engineeringMasteryLevel(id)===0}"><strong>${e(title)}</strong><small>${e(engineeringMasteryLabels[engineeringMasteryLevel(id)])}</small><progress max="5" value="${engineeringMasteryLevel(id)}" aria-label="Niveau autoévalué sur cinq"></progress></button>`).join('')}</div></section>`).join('')}</div><p role="status" data-competency-count></p></div>`;
}
function engineeringCompetencyPanel(){
 const byId=new Map(engineeringCompetencies.map(c=>[c[0],c]));
 return `<section class="card" id="engineering-competencies"><h3>Arbre des compétences</h3><p>Prérequis conseillés, jamais bloquants. Les niveaux sont des autoévaluations documentées, non des certifications.</p>${engineeringCompetencyOverview()}${engineeringCompetencies.map(([id,title,parents,refs])=>{const available=refs.map(ref=>[ref,curriculumLesson(ref)]).filter(([,item])=>item);const done=available.filter(([,item])=>item.done).length;const rows=engineeringMasteryRows(id);const level=engineeringMasteryLevel(id);const review=parents.filter(p=>engineeringMasteryLevel(p)<2);return `<details data-competency-id="${id}" data-needs-review="${review.length>0}" data-unknown="${level===0}"><summary>${e(title)} · ${done}/${available.length} leçons · ${e(engineeringMasteryLabels[level])}</summary><p>Prérequis conseillés : ${parents.length?parents.map(p=>`<button type="button" class="title-action" data-competency-jump="${p}">${e(byId.get(p)[1])}</button>`).join(' · '):'aucun dans cet arbre'}</p><p>${review.length?'À consolider ou documenter : '+review.map(p=>e(byId.get(p)[1])).join(' ; '):'Aucun prérequis signalé par cet indicateur.'}</p><ul>${available.map(([ref,item])=>`<li><button type="button" class="title-action" data-competency-ref="${e(ref)}">${e(item.lesson.title)}${item.done?' ✓':''}</button></li>`).join('')}</ul><form data-mastery-form="${id}"><label>Niveau autoévalué <select name="level" required>${engineeringMasteryLabels.slice(1).map((label,i)=>`<option value="${i+1}" ${level===i+1?'selected':''}>${e(label)}</option>`).join('')}</select></label><label>Type de preuve <select name="type">${engineeringProofTypes.map(t=>`<option value="${t}">${e(t)}</option>`).join('')}</select></label><label>Référence et résultat de la preuve <textarea name="proof" required maxlength="2000" rows="3"></textarea></label><p>Le niveau 5 exige une réalisation physique documentée.</p><button>Enregistrer mon autoévaluation</button><p role="status"></p></form><details><summary>Historique (${rows.length})</summary><ul>${rows.slice().reverse().map(row=>`<li>${e(row.date)} · ${e(engineeringMasteryLabels[row.level])} · ${e(row.type)} : ${e(row.proof)}</li>`).join('')}</ul></details></details>`}).join('')}</section>`;
}
function bindEngineeringCompetencies(){
 const panel=v.querySelector('#engineering-competencies');if(!panel)return;
 const filter=panel.querySelector('[data-competency-filter]');
 const applyFilter=()=>{const mode=filter.value;let count=0;panel.querySelectorAll('[data-competency-id],.engineering-tree-node').forEach(el=>{el.hidden=!(mode==='all'||(mode==='review'&&el.dataset.needsReview==='true')||(mode==='unknown'&&el.dataset.unknown==='true'));if(el.hasAttribute('data-competency-id')&&!el.hidden)count++;});panel.querySelector('[data-competency-count]').textContent=count+' compétence(s) affichée(s).';};
 filter.onchange=applyFilter;applyFilter();
 panel.querySelectorAll('[data-competency-jump]').forEach(button=>button.onclick=()=>{const target=panel.querySelector('[data-competency-id="'+button.dataset.competencyJump+'"]');if(!target)return;if(target.hidden){filter.value='all';applyFilter();}target.open=true;target.querySelector('summary').focus();target.scrollIntoView({block:'start'});});
 v.querySelectorAll('[data-competency-ref]').forEach(button=>button.onclick=()=>curriculumLesson(button.dataset.competencyRef)?.open());
 v.querySelectorAll('[data-mastery-form]').forEach(form=>form.onsubmit=event=>{
 event.preventDefault();const id=form.dataset.masteryForm;const fields=new FormData(form);const row={level:Number(fields.get('level')),type:fields.get('type'),proof:String(fields.get('proof')||'').trim(),date:localStudyDate()};const status=form.querySelector('[role=status]');
 if(!validEngineeringMastery(S.engineeringMastery)){status.textContent='Historique invalide : exporter les données avant correction.';return;}
 const next={...S.engineeringMastery,[id]:[...engineeringMasteryRows(id),row].slice(-20)};
 if(!validEngineeringMastery(next)){status.textContent='Indique une preuve valide ; le niveau 5 exige une réalisation.';return;}
 if(auditSave({engineeringMastery:next})){const panel=v.querySelector('#engineering-competencies');const opened=[...panel.querySelectorAll('[data-competency-id][open]')].map(el=>el.dataset.competencyId);panel.outerHTML=engineeringCompetencyPanel();bindEngineeringCompetencies();v.querySelectorAll('[data-competency-id]').forEach(el=>{el.open=opened.includes(el.dataset.competencyId)});const updated=v.querySelector('[data-mastery-form="'+id+'"] [role=status]');updated.textContent='Autoévaluation enregistrée.';}
 });
}


function universityDashboard(){
  const items=curriculumStudyItems();
  const unique=[...new Map(items.map(item=>[item.key,item])).values()];
  const done=unique.filter(studyItemComplete).length;
  const plan=S.studyPlan||{days:[0,2,4],minutes:S.hours*20,priority:'',from:'',to:''};
  const next=adaptiveSchedule(plan,unique).find(slot=>slot.kind);
  const panel=document.createElement('section');
  panel.className='card university-dashboard';
  panel.innerHTML=`<h2>Mon parcours</h2><p>${curriculumMode()==='libre'?'Apprentissage libre':e(curricula[curriculumMode()].title)}</p>
    <p><strong>${done} / ${unique.length}</strong> leçons disponibles validées dans le périmètre suivi</p>
    ${unique.length?`<progress aria-label="Progression des leçons disponibles" value="${done}" max="${unique.length}"></progress>`:''}
    <p>La validation d’une leçon ne constitue pas une preuve de maîtrise.</p>
    ${next?`<h3>Prochaine activité proposée</h3><button type="button" class="title-action" data-dashboard-next>${planningLabels[next.kind]} · ${e(next.title)}</button>`:'<p>Aucune activité proposée dans les créneaux actuels.</p>'}
    <p><button type="button" data-dashboard-courses>Cours</button> <button type="button" data-dashboard-progress>Progression</button> <button type="button" data-dashboard-campus>Campus</button></p>`;
  if(next)panel.querySelector('[data-dashboard-next]').onclick=()=>openPlanningActivity(next);
  panel.querySelector('[data-dashboard-courses]').onclick=()=>go(12);
  panel.querySelector('[data-dashboard-progress]').onclick=()=>go(13);
  panel.querySelector('[data-dashboard-campus]').onclick=()=>go(11);
  return panel;
}

function curriculumUnitProgress(refs,catalog){
 const available=[...new Set(refs)].map(ref=>catalog.get(ref)).filter(Boolean);
 const done=available.filter(item=>item.done).length;
 return available.length?`<p>${done} / ${available.length} leçons disponibles validées</p><progress aria-label="Leçons disponibles validées" value="${done}" max="${available.length}"></progress>`:'<p>Contenu à venir</p>';
}

// Une même présentation sur l’accueil du cursus et dans le parcours libre.
function marineToolsGuide(compact=false){
 const tools=[
  ['Atlas naturaliste marin','Compare les photos et repère les caractères distinctifs. Essaie ensuite le défi Méditerranée.','showSpace|Atlas naturaliste marin','M4 5h6l2 2 2-2h6v14h-6l-2 2-2-2H4zM12 7v14'],
  ['Microscope virtuel','Explore quatorze clichés et seize schémas comparatifs. Agrandis un détail, propose une identification et vérifie ton hypothèse.','showSpace|Microscope virtuel','M9 3h6v10H9zM12 13v3M15 7a7 7 0 0 1 0 14H4M4 17h10'],
  ['Laboratoires des cours','Commence par la colonne d’eau. Fais varier la profondeur et observe comment la pression évolue.','spaceLesson|biologie-marine|ocean-monde-vivant|marine-lab','M9 3h6m-5 0v7l-6 10h16l-6-10V3M7 15h10'],
  ['Vidéothèque','Choisis une vidéo par chapitre et par niveau. Lis la question avant de lancer la vidéo sur YouTube.','showSpace|Vidéothèque','M3 5h18v14H3zM10 9l5 3-5 3z'],
  ['Bibliothèque scientifique','Retrouve les sources des cours par niveau de lecture et ajoute les références utiles à tes favoris.','marineLibrary','M4 4h4v16H4zM8 6h4v14H8zM14 5l4-1 3 15-4 1z'],
  ['Carnet naturaliste','Compare huit espèces avec la clé illustrée et complète ta fiche avec photo, lieu et profondeur.','marineNotes','M5 3h15v18H5zM3 7h4M3 12h4M3 17h4M10 8h6M10 12h6'],
  ['Réseaux trophiques marins','Que devient le plancton si la morue disparaît ? Teste trois scénarios et suis leurs effets dans le réseau.','showSpace|Réseaux trophiques marins','M12 5L5 12l7 7 7-7zM10 3h4v4h-4zM3 10h4v4H3zM17 10h4v4h-4zM10 17h4v4h-4z'],
  ['Plongée virtuelle','Explore cinq stations du cycle I ou mène vingt-quatre missions des cycles II à IV, des écosystèmes aux comportements.','showSpace|Plongée virtuelle','M12 2v13m-5-5 5 5 5-5M2 19q3-3 6 0t6 0 6 0']
 ];
 const title='Les outils du cycle I';
 const body=`<p>Pour commencer, choisis un organisme dans l’atlas et cherche deux indices qui te permettront de le reconnaître.</p>
 <div class="marine-tools">${tools.map(([name,description,action,icon])=>`<button type="button" data-campus-click="${action}">
 ${campusIcon(icon)}<strong>${name}</strong><span>${description}</span></button>`).join('')}</div>
 <p><small>Les cours, l’atlas et le microscope restent disponibles hors connexion après la mise à jour. Les vidéos et les articles externes nécessitent Internet.</small></p>`;
 return compact?`<details class="card"><summary>${title}</summary>${body}</details>`:
  `<section aria-labelledby="marine-tools-title"><h3 id="marine-tools-title">${title}</h3>${body}</section>`;
}
