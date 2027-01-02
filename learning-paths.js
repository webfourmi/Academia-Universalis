const learningPaths = [
  {id:'essentiel',label:'Essentiel',duration:'30 à 45 min',icon:'<path d="M12 5c-3-3-7-3-10-2v15c4-1 7 0 10 2 3-2 6-3 10-2V3c-3-1-7-1-10 2v15M12 5v15"/>'},
  {id:'universitaire',label:'Universitaire',duration:'1 h 30 à 2 h',icon:'<path d="m2 8 10-5 10 5-10 5L2 8Zm4 2v6c4 3 8 3 12 0v-6m4-2v7"/>'},
  {id:'recherche',label:'Recherche',duration:'3 à 5 h',icon:'<path d="M4 21h16M8 16h6m-2 5c4 0 7-3 7-7 0-3-2-5-5-6M6 17l3-5m1 1-3-2 5-8 3 2-5 8Zm3-10 2 1"/>'}
];

function learningPathIcon(level) {
  return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${learningPaths[level].icon}</svg>`;
}

function pathBadge(key, legacy=false) {
  const level=S.lessonPaths?.[key]?.level;
  if(Number.isInteger(level)&&learningPaths[level]){
    const label='Parcours '+learningPaths[level].label.toLowerCase()+' validé';
    return `<span class="learning-path-badge" title="${label}" aria-label="${label}">${learningPathIcon(level)}<span>${learningPaths[level].label}</span></span>`;
  }
  return legacy?`<span class="learning-path-badge path-legacy" title="Validation historique, niveau non renseigné">✓ <span>Validation historique</span></span>`:'';
}

function validLessonPaths(value) {
  return value===undefined||Boolean(value&&typeof value==='object'&&!Array.isArray(value)&&
    Object.entries(value).every(([key,row])=>key.length<=240&&row&&
      (row.selected===undefined||Number.isInteger(row.selected)&&row.selected>=0&&row.selected<3)&&
      (row.level===undefined||Number.isInteger(row.level)&&row.level>=0&&row.level<3)&&
      (row.declared===undefined||row.declared&&typeof row.declared==='object'&&!Array.isArray(row.declared)&&
        Object.entries(row.declared).every(([id,done])=>id.length<=70&&typeof done==='boolean'))));
}

function pathRequirements(course,lesson,view,mathQuiz) {
  const math=course.key==='math';
  const studyKey=math?'math-'+lesson.id:lessonProgressKey(course.key,lesson.id);
  const noteKey=math?studyKey:course.key+':'+lesson.id;
  const evidence=[];
  const declaration=(level,id,label,anchor,ready=()=>true)=>evidence.push({level,id,label,anchor,ready});
  const observed=(level,id,label,anchor,status)=>evidence.push({level,id,label,anchor,status});
  declaration(0,'lecture','Lire le cours',math?'math-section-1':'lesson-reading');
  if (math||lesson.dossier) declaration(0,'documents','Étudier les documents essentiels',math?'math-documents':'lesson-dossier');
  const quiz=math?mathQuiz:lesson.quizItems||(lesson.quiz?[historyQuiz(lesson)]:null);
  if(quiz?.length)observed(0,'quiz','Réussir le quiz principal',math?'math-main-quiz':'history-quiz',()=>
    currentQuizAttempts(lessonQuizKey(course.key,lesson.id),quiz).some(a=>quizResult(quiz,a.choices)===quiz.length)?'Quiz réussi':'');
  if(math){
    observed(1,'exercice','Rédiger et autoévaluer la démonstration','math-reasoning',()=>
      S.done?.[studyKey]&&S.notes?.[studyKey+'-tentative']?'Exercice autoévalué':'');
    declaration(1,'transfert','Rédiger le transfert et comparer au corrigé','math-transfer',()=>Boolean(S.notes?.[studyKey+'-transfert']?.trim()));
  }else if(lesson.activity&&lesson.correction){
    observed(1,'exercice','Enregistrer et autoévaluer l’exercice','lesson-exercise',()=>{
      const record=S.exerciseEvidence?.[studyKey];
      return record?.criteria&&record.revision===(lesson.revision??1)?'Exercice autoévalué':'';
    });
  }
  const written=(level,id,label,anchor,key)=>{
    declaration(level,id,label,anchor,()=>Boolean(S.notes?.[key]?.trim()));
    evidence.at(-1).grade=()=>S.seminarGrades?.[key];
  };
  if(math){
    const lab=view.querySelector('[data-math-visual] h3');
    if(lab){lab.id='path-laboratory';lab.tabIndex=-1;declaration(1,'laboratoire','Réaliser l’activité du laboratoire','path-laboratory');}
  }else{
    if(historyDirectedWork(course,lesson))written(1,'td','Réaliser le TD et relire le corrigé','lesson-history-td',noteKey+':td:0');
    for(let i=0;i<(lesson.practice?.length||0);i++){
      written(1,'td-'+i,'Réaliser et revoir le TD '+(i+1),'engineering-td-'+i,noteKey+':td:'+i);
    }
    const lab=view.querySelector('.au-lab-heading,.engineering-lab h3,[data-math-visual] h3');
    if(lab){
      lab.id||='path-laboratory';
      lab.tabIndex=-1;
      if(lesson.lab)observed(1,'laboratoire','Réaliser le laboratoire et enregistrer un compte rendu',lab.id,()=>S.engineeringLabReports?.[lesson.lab]?.length?'Compte rendu enregistré':'');
      else declaration(1,'laboratoire','Réaliser l’activité de laboratoire',lab.id);
    }
  }
  if(math||lesson.seminar){
    const original=noteKey+(math?'-seminaire':':seminaire');
    const newer=view.querySelector(math?'#math-seminar-v064':'#physics-excellence-seminar');
    if(newer){
      const updated=original+'-v064';
      declaration(1,'seminaire','Rédiger le séminaire et comparer sa réponse',newer.id,()=>Boolean(S.notes?.[updated]?.trim()||S.notes?.[original]?.trim()));
      evidence.at(-1).grade=()=>S.seminarGrades?.[updated]||S.seminarGrades?.[original];
    }else written(1,'seminaire','Rédiger le séminaire et comparer sa réponse',math?'math-seminar':'lesson-seminar',original);
  }
  const advanced=view.querySelector('#lesson-history-seminar');
  const research=view.querySelector('[data-path-research]');
  if(advanced||research){
    declaration(2,'sources','Étudier au moins un complément',advanced?.id||'lesson-research');
    if(advanced)written(2,'avance','Réaliser le séminaire approfondi',advanced.id,noteKey+':seminaire-approfondi');
    if(research)written(2,'recherche','Produire un travail de recherche','lesson-research',noteKey+':recherche');
  }
  return evidence;
}

// Même sélection que dans les objectifs. Aucun état de validation supplémentaire.
function installQuickPath(view,buttons,requirements){
  const body=view.querySelector('[data-learning-section="cours"] > .lesson-group-body');
  if(!body)return ()=>{};
  const pilot=body.querySelector('.power-switch');
  if(pilot){
    pilot.classList.add('quick-path');
    pilot.querySelectorAll('button').forEach((el,i)=>el.dataset.quickLevel=learningPaths[i].id);
    return ()=>{};
  }
  const bar=document.createElement('div');
  bar.className='quick-path';
  bar.setAttribute('role','group');
  bar.setAttribute('aria-label','Parcours de lecture rapide');
  const menu=document.createElement('details');
  menu.className='quick-path-menu';
  const summary=document.createElement('summary');
  const list=document.createElement('ul');
  menu.append(summary,list);
  const links=requirements.map(item=>{
    const row=document.createElement('li');
    const link=document.createElement('button');
    link.type='button';
    link.className='title-action';
    link.textContent=item.label;
    link.onclick=()=>{
      if(view.querySelector('.reading-immersive')&&!body.contains(document.getElementById(item.anchor))){
        view.querySelector('[data-focus]')?.click();
      }
      jumpToStudySection(item.anchor);
    };
    row.append(link);
    list.append(row);
    return row;
  });
  const quick=learningPaths.map(({id,label},i)=>{
    const choice=document.createElement('button');
    choice.type='button';
    choice.textContent=label;
    choice.dataset.quickLevel=id;
    choice.disabled=buttons[i].disabled;
    if(choice.disabled)choice.title=buttons[i].title;
    choice.onclick=()=>{
      if(choice.getAttribute('aria-pressed')==='true')return;
      // Le panneau Objectifs change de hauteur au-dessus du cours.
      const reading=menu.nextElementSibling;
      const before=reading?.getBoundingClientRect().top;
      const keep=before<bar.getBoundingClientRect().bottom+12;
      buttons[i].click();
      if(keep){
        const delta=reading.getBoundingClientRect().top-before;
        if(Math.abs(delta)>1)window.scrollBy({top:delta,behavior:'instant'});
      }
    };
    bar.append(choice);
    return choice;
  });
  const reading=body.querySelector('#lesson-reading')||body.firstElementChild;
  reading.before(bar,menu);
  let current=-1;
  return chosen=>{
    if(current===chosen)return;
    current=chosen;
    quick.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===chosen)));
    let count=0;
    links.forEach((row,i)=>{
      const item=requirements[i];
      row.hidden=item.level>chosen||!document.getElementById(item.anchor);
      if(!row.hidden)count++;
    });
    const path=learningPaths[chosen];
    summary.textContent=path.label+' · '+count+' activité'+(count===1?'':'s')+' · '+path.duration;
    menu.hidden=count===0;
  };
}

function bindLessonPath(view,course,lesson,mathQuiz,customRequirements) {
  const root=view.querySelector('[data-learning-path]');
  if(!root)return;
  const math=course.key==='math';
  const key=math?'math-'+lesson.id:lessonProgressKey(course.key,lesson.id);
  const requirements=customRequirements||pathRequirements(course,lesson,view,mathQuiz);
  const maxLevel=requirements.reduce((max,item)=>Math.max(max,item.level),0);
  const legacy=()=>math?S.done?.[key]:S.history?.[key];
  const state=()=>S.lessonPaths?.[key]||{};
  const update=record=>auditSave({lessonPaths:{...S.lessonPaths,[key]:record}});
  const progress=document.createElement('div');
  progress.className='lesson-path-segments';
  progress.setAttribute('role','group');
  progress.setAttribute('aria-label','Progression des trois parcours');
  const picker=document.createElement('div');
  picker.className='lesson-path-choices';
  picker.setAttribute('role','group');
  picker.setAttribute('aria-label','Choisir un parcours');
  const buttons=learningPaths.map(({id,label},i)=>{
    const button=document.createElement('button');
    button.type='button';
    button.dataset.pathChoice=String(i);
    button.dataset.pathLevel=id;
    button.disabled=i>maxLevel;
    if(button.disabled)button.title='Non proposé dans cette leçon';
    button.onclick=()=>{
      if(i!==state().selected)update({...state(),selected:i});
    };
    return button;
  });
  picker.append(...buttons);
  const content=document.createElement('div');
  root.replaceChildren(progress,picker,content);
  const syncQuick=installQuickPath(view,buttons,requirements);
  let previousReadingLevel;
  const render=()=>{
    const record=state();
    const chosen=Math.min(record.selected??0,maxLevel);
    if(previousReadingLevel!==chosen){
      for(const set of view.querySelectorAll('.reading-set')){
        const groups=[...set.querySelectorAll('[data-reading-tier]')];
        const active=groups.find(g=>Number(g.dataset.readingTier)===chosen);
        const note=set.querySelector('[data-reading-note]');
        note.hidden=Boolean(active);
        note.textContent=active?'':'Aucune lecture classée « '+learningPaths[chosen].label+' » ici. Tu peux consulter les autres niveaux ci-dessous.';
        for(const group of groups)group.open=group===active;
      }
      previousReadingLevel=chosen;
    }
    if(lesson.id==='tolkien-arthur')tolkienNativeLevel(view,chosen);
    syncQuick(chosen);
    const attained=record.level??-1;
    const evidence=requirements.map(item=>{
      const grade=item.grade?.();
      const scored=Number.isFinite(grade?.revised)||Number.isFinite(grade?.first);
      const signal=item.status?.();
      const ready=item.ready?.()===true;
      const done=attained>=item.level||scored||Boolean(signal)||Boolean(ready&&record.declared?.[item.id]);
      const stateLabel=scored?'Note saisie · '+(grade.revised??grade.first):signal||
        (attained>=item.level?'Exigence déjà validée':done?'Réalisation déclarée':item.ready&&!ready?'Production à enregistrer':'À faire');
      return {item,ready,done,stateLabel,scored};
    });
    progress.innerHTML=learningPaths.map(({id,label},i)=>{
      const levelRows=evidence.filter(row=>row.item.level===i);
      const completed=levelRows.filter(row=>row.done).length;
      const available=i<=maxLevel;
      const validated=available&&attained>=i;
      const stateLabel=!available?'Non proposé':validated?'Validé':completed+' sur '+levelRows.length+' activités';
      const max=Math.max(1,levelRows.length);
      return `<progress data-path-level="${id}" data-path-available="${available}" value="${available?(validated?max:completed):0}" max="${max}" aria-label="${label}" aria-valuetext="${stateLabel}"></progress>`;
    }).join('');
    buttons.forEach((button,i)=>{
      const validated=i<=maxLevel&&attained>=i;
      button.setAttribute('aria-pressed',String(i===chosen));
      button.innerHTML=`<span>${learningPaths[i].label}</span>${validated?'<span class="lesson-path-validated">✓ Validé</span>':''}`;
    });
    const rows=evidence.filter(row=>row.item.level<=chosen);
    const achieved=rows.filter(row=>row.done).length;
    const canValidate=achieved===rows.length&&attained<chosen;
    const revisionDue=(attained>=0||legacy())&&(lesson.revision??1)>(S.lessonRevisions?.[key]??1);
    const {label,duration}=learningPaths[chosen];
    content.innerHTML=`<h3 tabindex="-1">${learningPathIcon(chosen)} ${label} · ${duration}</h3>
      ${state().level!==undefined||legacy()?'<p>'+pathBadge(key,legacy())+'</p>':''}
      ${revisionDue?'<p>La leçon a été mise à jour depuis ta validation. Tu peux conserver ton acquis et revoir les passages modifiés.</p>':''}
      <p>${achieved} sur ${rows.length} activités requises</p>
      <ul>${rows.map(({item,ready,stateLabel,scored})=>`<li><button type="button" class="title-action" data-path-anchor="${e(item.anchor)}">${e(item.label)}</button>
        <span class="path-evidence">${e(stateLabel)}</span>
        ${item.ready&&ready&&attained<item.level&&!scored?
          `<label class="path-declaration"><input type="checkbox" data-path-declare="${e(item.id)}" ${record.declared?.[item.id]?'checked':''}>
          Déclarer cette activité réalisée</label>`:''}</li>`).join('')}</ul>
      ${maxLevel<2?'<p>La leçon ne propose pas de travail de recherche à valider.</p>':''}
      ${attained>=chosen?'<p>Ce niveau est acquis.</p>':canValidate?
        '<button type="button" data-path-award>Valider ce parcours</button>':
        '<p>Pour valider, complète les activités indiquées comme restant à faire.</p>'}`;
    content.querySelectorAll('[data-path-anchor]').forEach(button=>button.onclick=()=>jumpToStudySection(button.dataset.pathAnchor));
    content.querySelectorAll('[data-path-declare]').forEach(input=>input.onchange=()=>{
      const id=input.dataset.pathDeclare;
      if(update({...state(),declared:{...state().declared,[id]:input.checked}}))
        content.querySelector('[data-path-declare="'+id+'"]')?.focus({preventScroll:true});
      else input.checked=!input.checked;
    });
    const award=content.querySelector('[data-path-award]');
    if(award)award.onclick=()=>{
      const next=S.lessonPaths||{};
      const fields={lessonPaths:{...next,[key]:{...state(),level:chosen}}};
      fields.lessonRevisions={...S.lessonRevisions,[key]:lesson.revision??1};
      if(!math)fields.history={...S.history,[key]:true};
      if(auditSave(fields))content.querySelector('h3')?.focus();
    };
  };
  lessonPathRefresh=()=>{if(root.isConnected)render();};
  render();
}

let lessonPathRefresh;

function syncLessonPath() {
  lessonPathRefresh?.();
}

function bindPathResearch(view,key,prompt) {
  const panel=view.querySelector('[data-path-research]');
  if(!panel)return;
  const field=panel.querySelector('textarea');
  if(prompt)panel.querySelector('[data-research-prompt]').textContent=prompt;
  field.value=S.notes[key+':recherche']||'';
  installSavedAnswer(field,key+':recherche');
}
