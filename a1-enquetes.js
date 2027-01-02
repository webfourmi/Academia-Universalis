/* Ouvertures pédagogiques de l’année 1. Sans dépendance réseau, y compris pour les corrigés. */
const a1InquiryRegistry=new Map();
const a1InquiryStages=['opening','transfer','recall'];
const a1CharterCases=new Map();
const a1CharterInstallers=[];
const a1WorkedExamples=new Map();
function registerA1WorkedExamples(courses){
 for(const [course,lessons] of Object.entries(courses)){
  for(const [id,row] of Object.entries(lessons)){
   const key=course+':'+id;
   if(a1WorkedExamples.has(key)||row.length!==5||row.some(v=>typeof v!=='string'||!v.trim())||!row[4].startsWith('https://')){
    throw Error('Exemple guidé invalide : '+key);
   }
   a1WorkedExamples.set(key,Object.freeze(row.slice()));
  }
 }
}
function a1WorkedExample(course,id){
 const row=a1WorkedExamples.get(course+':'+id);
 if(!row)return '';
 const [title,caseText,reasoning,reference,url]=row;
 return `<aside class="card" data-a1-worked-example aria-labelledby="a1-worked-example-title">
  <h3 id="a1-worked-example-title">${e(title)}</h3>
  <p><strong>Données du cas.</strong> ${e(caseText)}</p>
  <p><strong>Raisonnement, étape par étape.</strong> ${e(reasoning)}</p>
  <p><a href="${e(url)}" target="_blank" rel="noopener">${e(reference)} (approfondissement facultatif)</a></p>
 </aside>`;
}
function registerA1CharterInstaller(install){
 if(typeof install!=='function')throw Error('Installation éditoriale invalide');
 a1CharterInstallers.push(install);
}
function installA1Charter(){
 for(const install of a1CharterInstallers.splice(0))install();
}

function installEditorialChapters(lessons,chapters){
 for(const [id,{sections,questions,diagram,quizContext,practiceQuizContext}] of Object.entries(chapters)){
  const lesson=lessons.find(item=>item.id===id);
  if(!lesson)throw Error('Chapitre introuvable : '+id);
  const headings=lesson.sections.map(([title])=>title);
  const sectionIndex=title=>{
   const index=headings.indexOf(title);
   if(index<0||index!==headings.lastIndexOf(title))throw Error('Section introuvable ou ambiguë : '+id+' · '+title);
   return index;
  };
  for(const [title,body] of Object.entries(sections))lesson.sections[sectionIndex(title)][1]=body;
  const complement=questions.map(([question,options,answer,explanation,section])=>
   [question,options,answer,explanation,sectionIndex(section)]);
  const total=Number(Boolean(lesson.quiz))+Number(Boolean(lesson.practiceQuiz))+complement.length;
  if(total<5||lesson.quizComplement?.length)throw Error('Quiz incomplet ou déjà installé : '+id);
  lesson.quizComplement=complement;
  if(diagram)lesson.diagram=diagram;
  if(quizContext)lesson.quizContext=quizContext;
  if(practiceQuizContext)lesson.practiceQuizContext=practiceQuizContext;
  lesson.revision=(lesson.revision??1)+1;
 }
}

function registerA1CharterCases(courses){
 for(const [course,lessons] of Object.entries(courses)){
  for(const [lesson,row] of Object.entries(lessons)){
   const key=course+':'+lesson;
   if(a1CharterCases.has(key)||!Array.isArray(row)||row.length!==5||row.some(x=>typeof x!=='string'||!x.trim())||!/^https:\/\/[^\s]+$/.test(row[2])){
    throw Error('Document A1 invalide : '+key);
   }
   a1CharterCases.set(key,Object.freeze(row.slice()));
  }
 }
}
function a1CharterStudyTiming(){
 return '<details class="card"><summary>Durées indicatives des trois parcours</summary><ul><li>Essentiel : 30 à 45 min.</li><li>Universitaire : 1 h 30 à 2 h.</li><li>Recherche : 3 à 5 h.</li></ul><p>Repères de la charte, non des durées obligatoires ni des temps mesurés. Les sources externes servent à approfondir.</p></details>';
}
function a1CharterDocument(course,lesson){
 const row=a1CharterCases.get(course+':'+lesson);if(!row)return '';
 const [provenance,title,url,comment,limit]=row;
 return `<section class="card" id="a1-charter-document" tabindex="-1" aria-labelledby="a1-charter-document-title">
  <h3 id="a1-charter-document-title">Document de référence commenté</h3>
  <p><strong>${e(title)}</strong> · ${e(provenance)}</p>
  <p>${e(comment)}</p><p><strong>Limites et droits.</strong> ${e(limit)}</p>
  <p><a href="${e(url)}" target="_blank" rel="noopener">Ouvrir la source (connexion nécessaire, nouvel onglet)</a></p>
 </section>`;
}

function registerA1Inquiry(courses){
  for(const [course,lessons] of Object.entries(courses)){
    for(const [lesson,row] of Object.entries(lessons)){
      const key=course+':'+lesson;
      if(a1InquiryRegistry.has(key)||!Array.isArray(row)||![8,9].includes(row.length)||row.some(x=>typeof x!=='string'||!x.trim())){
        throw Error('Enquête éditoriale invalide : '+key);
      }
      a1InquiryRegistry.set(key,Object.freeze(row.slice()));
    }
  }
}
function a1InquiryFor(course,lesson){
 if(course==='litterature'&&lesson==='tolkien-arthur'&&typeof tolkienArthurInquiry!=='undefined')return tolkienArthurInquiry;
 if(course==='math'&&typeof mathMouvementInquiryId!=='undefined'&&lesson===mathMouvementInquiryId)return mathMouvementInquiry;
 return a1InquiryRegistry.get(course+':'+lesson);
}
function a1InquirySetupMarkup(data){
 return data?.[8]?'<p data-a1-inquiry-setup><strong>Données du problème.</strong> '+e(data[8])+'</p>':'';
}
function a1InquiryDate(s){
  if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;
  const d=new Date(s+'T12:00:00Z');
  return Number.isFinite(+d)&&d.toISOString().slice(0,10)===s;
}
function a1InquiryDue(s){
  if(!a1InquiryDate(s))return '';
  const d=new Date(s+'T12:00:00');d.setDate(d.getDate()+7);
  return localStudyDate(d);
}
function a1InquiryDateLabel(s){
  return new Date(s+'T12:00:00').toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});
}
function validA1InquiryState(state){
  if(state===undefined)return true;
  const record=o=>o&&typeof o==='object'&&!Array.isArray(o);
  const optionalText=t=>t===undefined||(typeof t==='string'&&t.length<=6000);
  return Boolean(record(state)&&Object.keys(state).length<=2500&&Object.entries(state).every(([key,row])=>
    /^[a-z0-9-]+:[a-z0-9-]+$/.test(key)&&key.length<=150&&record(row)&&
    Object.entries(row).every(([stage,value])=>stage==='start'?a1InquiryDate(value):
      a1InquiryStages.includes(stage)&&record(value)&&Object.keys(value).every(k=>k==='draft'||k==='attempt')&&
      optionalText(value.draft)&&optionalText(value.attempt)&&(value.attempt===undefined||value.attempt.trim()))&&
    (!(row.opening?.attempt||row.transfer?.attempt||row.recall?.attempt)||a1InquiryDate(row.start))
  ));
}
function a1InquiryRecord(key){return S.a1Inquiry?.[key]||{};}
function a1InquiryTitle(stage){
  return {opening:'Une question avant la théorie',transfer:'Réutiliser la notion',recall:'Rappel à J+7'}[stage];
}
function a1InquiryFeedback(data,stage,course){
  if(stage==='opening')return `<h4>Mise à l’épreuve</h4><p>${e(data[2])}</p><h4>Conclusion et limites</h4><p>${e(data[3])}</p>
    <p>Pour approfondir, poursuis dans le cours ci-dessous.</p>`;
  const target=course==='math'?'a1-inquiry-reading':'lesson-reading';
  return `<p>${e(data[stage==='transfer'?5:7])}</p><p><a href="#${target}" data-a1-inquiry-reading>Revenir à la leçon</a></p>`;
}
function a1InquiryCard(course,id,stage,{setupFirst=false}={}){
 const data=a1InquiryFor(course,id);if(!data)return '';
 const saved=a1InquiryRecord(course+':'+id);
 const due=a1InquiryDue(saved.start),open=stage!=='recall'||due&&due<=localStudyDate();
 const prompt=data[stage==='opening'?0:stage==='transfer'?4:6];
 const focus='a1-inquiry-'+stage;
 const title=a1InquiryTitle(stage);
 const attempt=saved[stage]||{};
 const summary=stage==='opening'?'Relire la mise à l’épreuve':'Voir le corrigé';
 const submit=stage==='opening'?'Mettre ma réponse à l’épreuve':'Enregistrer ma tentative';
 return `<section class="card au-a1-inquiry" id="${focus}" data-a1-inquiry="${stage}" tabindex="-1" aria-labelledby="${focus}-title">
   <h3 id="${focus}-title">${title}</h3>
   ${!open?`<p>${due?'Disponible le '+e(a1InquiryDateLabel(due))+'.':'Le rappel sera disponible sept jours après ta première tentative.'} Ne relis pas le cours avant d’essayer.</p>`:
     `${stage==='opening'&&setupFirst?a1InquirySetupMarkup(data):''}
     <p${stage==='opening'?' class="a1-inquiry-question"':''}>${e(prompt)}</p>
     ${stage==='opening'?(!setupFirst?a1InquirySetupMarkup(data):'')+'<p>'+e(data[1])+'</p>':''}
     <form>
     <label for="${focus}-draft">${stage==='opening'?'Ma première idée, et pourquoi':'Ma réponse et son raisonnement'}</label>
     <textarea id="${focus}-draft" rows="4" maxlength="6000" required>${e(attempt.draft||'')}</textarea>
     <button type="submit">${submit}</button>
     <p role="status">${attempt.attempt?'Tentative enregistrée.':''}</p>
     </form>
     <div data-a1-inquiry-feedback>${attempt.attempt?`<details><summary>${summary}</summary>${a1InquiryFeedback(data,stage,course)}</details>`:''}</div>`}
 </section>`;
}
function a1InquiryTransfer(course,id){
 return a1InquiryCard(course,id,'transfer')+a1InquiryCard(course,id,'recall');
}
function bindA1Inquiry(view,course,id){
 const data=a1InquiryFor(course,id);if(!data)return;
 const key=course+':'+id;
 function bind(card){
  const stage=card.dataset.a1Inquiry,form=card.querySelector('form');if(!form)return;
  const textarea=form.querySelector('textarea'),status=form.querySelector('[role=status]'),feedback=card.querySelector('[data-a1-inquiry-feedback]');
  function persist(submit=false){
    const row=a1InquiryRecord(key),draft=textarea.value;
    if(submit&&!draft.trim()){status.textContent='Écris une réponse et sa raison avant de continuer.';return false;}
    const now=localStudyDate(),due=a1InquiryDue(row.start);
    if(stage==='recall'&&(!due||due>now))return false;
    const start=row.start||(submit&&stage!=='recall'?now:'');
    const next={...row,...(start?{start}:{}),[stage]:{...row[stage],draft,...(submit?{attempt:draft.trim()}:{} )}};
    return auditSave({a1Inquiry:{...S.a1Inquiry,[key]:next}});
  }
  textarea.oninput=()=>persist();
  form.onsubmit=event=>{
   event.preventDefault();if(!persist(true))return;
   status.textContent='Tentative enregistrée. Compare-la avec le retour.';
   feedback.innerHTML=`<details open><summary>${stage==='opening'?'Relire la mise à l’épreuve':'Voir le corrigé'}</summary>${a1InquiryFeedback(data,stage,course)}</details>`;
   feedback.querySelector('summary').focus();
   const reminder=view.querySelector('[data-a1-inquiry=recall]');
   if(reminder&&!reminder.querySelector('form')){
     reminder.outerHTML=a1InquiryCard(course,id,'recall');
     const updated=view.querySelector('[data-a1-inquiry=recall]');
     bind(updated);bindReading(updated);
   }
  };
 }
 view.querySelectorAll('[data-a1-inquiry]').forEach(bind);
 view.querySelectorAll('[data-a1-inquiry]').forEach(bindReading);
 function bindReading(card){card.addEventListener('click',event=>{
  const link=event.target.closest('a[data-a1-inquiry-reading]');
  if(!link||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
  event.preventDefault();jumpToStudySection(link.hash.slice(1));
 });}
}
function a1InquiryDashboard(){
 const due=Object.entries(S.a1Inquiry||{}).flatMap(([key,row])=>{
   const due=a1InquiryDue(row.start);
   const [course,id]=key.split(':');
   if(!a1InquiryFor(course,id)||!due||due>localStudyDate()||row.recall?.attempt)return [];
   const lesson=course==='math'?(id===mathMouvementInquiryId?mathMouvementDossier:
    mathFoundationLessons.find(x=>x.id===id)):locateLesson(course,id)?.lesson;
   return lesson?[[course,id,lesson.title,due]]:[];
 });
 if(!due.length)return '';
 due.sort((a,b)=>a[3].localeCompare(b[3]));
 return `<details class="card" data-a1-inquiry-dashboard><summary>Rappels à J+7 · ${due.length} à faire</summary>
   <ul>${due.map(([course,id,title,date])=>`<li><button type="button" class="title-action" data-a1-due="${e(course+':'+id)}">${e(title)}</button> · ${e(a1InquiryDateLabel(date))}</li>`).join('')}</ul></details>`;
}
function bindA1InquiryDashboard(view){
 view.querySelectorAll('[data-a1-due]').forEach(btn=>btn.onclick=()=>{
   const [course,id]=btn.dataset.a1Due.split(':');
   if(course==='math'){showMath(id===mathMouvementLessonId?mathMouvementArchiveId:id);jumpToStudySection('a1-inquiry-recall');}
   else spaceLesson(course,id,'a1-inquiry-recall');
 });
}
