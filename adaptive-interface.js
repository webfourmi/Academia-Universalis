/* Interface de révision libre V0.44.0 */
const mathRevisionScope='math-foundations';
function migrateCampusRevisionIdentities(data){
 if(!data.adaptiveStates&&!data.adaptiveSession)return data;
 const lessons=mathFoundationLessons.filter(lesson=>lesson.recallIdentity);
 const bank=QuestionBank.build([{key:mathRevisionScope,lessons}],lesson=>[lesson.recall]);
 return QuestionBank.migrateSavedRevisions(data,bank);
}
function showAdaptiveRevision(){
 rememberCampusRoute('adaptive-revision');
 const courses=allStudyCourses();
 if(!courses.some(c=>c.lessons.some(l=>l.id==='fondements-1'))){courses.push({key:mathRevisionScope,title:'Mathématiques · Fondements',year:1,lessons:mathFoundationLessons});}
 const bank=ActiveNotebook.combine(QuestionBank.build(courses,lesson=>lesson.recall?[lesson.recall]:lessonCardDefinitions(lesson),historySupplementaryQuestions),S.activeCards||[]);
 const migrated={...S.adaptiveStates};let changed=false;
 for(const q of bank){if(q.kind!=='recall'||q.legacyIndex===undefined||migrated[q.id])continue;const course=courses.find(c=>c.key===q.courseKey),lesson=course?.lessons.find(l=>l.id===q.lessonId);if(!lesson)continue;const old=S.reviews?.[lessonCardKey(course,lesson,q.legacyIndex)];if(!old?.last)continue;try{const state=AdaptiveLearning.record(null,old.correct?'good':'again',old.last);if(old.due&&/^\d{4}-\d{2}-\d{2}$/.test(old.due))state.due=old.due;migrated[q.id]=state;changed=true;}catch{}}
 if(changed)auditSave({adaptiveStates:migrated});
 v.innerHTML='<button id="ar-back">Retour</button><h2>Révisions intelligentes</h2><section class="card" id="ar-panel"></section>';
 v.querySelector('#ar-back').onclick=()=>go(0);
 const panel=v.querySelector('#ar-panel');
 function setup(){
  panel.innerHTML='<label>Matière <select id="ar-course"><option value="">Toutes</option>'+courses.map(c=>'<option value="'+e(c.key)+'">'+e(c.title)+'</option>').join('')+'</select></label><p><label>Mode <select id="ar-mode"><option value="recommended">Recommandé</option><option value="weak">Difficultés</option><option value="free">Libre</option><option value="mixed">Interdisciplinaire</option></select></label></p><label>Minutes <input id="ar-min" type="number" min="1" max="180" value="15"></label><p><button id="ar-start">Commencer</button></p>';
  const report=LearningMastery.report(bank,S.adaptiveStates||{},courses,localStudyDate());
  const overview=document.createElement('details');overview.innerHTML='<summary>Ma maîtrise des connaissances</summary>'+report.map(x=>'<p>'+e(courses.find(c=>c.key===x.courseKey)?.title)+' : '+(x.total?Math.round(x.durable*100)+' % durablement mémorisé ('+x.total+' questions)':'Non évalué')+'</p>').join('');panel.append(overview);
  const detail=document.createElement('details');detail.innerHTML='<summary>Maîtrise par leçon</summary>'+report.map(c=>'<h4>'+e(courses.find(x=>x.key===c.courseKey)?.title)+'</h4>'+c.lessons.map(l=>'<p>'+e(courses.find(x=>x.key===c.courseKey)?.lessons.find(x=>x.id===l.lessonId)?.title||l.lessonId)+' : '+(l.total?Math.round(l.coverage*100)+' % évalué · '+Math.round(l.durable*100)+' % durable':'Aucune question')+'</p>').join('')).join('');overview.append(detail);
  const notions=LearningMastery.notions(bank,S.adaptiveStates||{},localStudyDate());
  const notionPanel=document.createElement('details');
  notionPanel.innerHTML='<summary>Maîtrise par notion</summary><p>Indicateurs de mémorisation, non notes universitaires.</p>'+ (notions.length?notions.map(n=>'<p><strong>'+e(n.notionId)+'</strong> · '+e(courses.find(c=>c.key===n.courseKey)?.title||n.courseKey)+' : '+n.attempted+'/'+n.total+' questions évaluées · '+Math.round(n.durable*100)+' % durable</p>').join(''):'<p>Les notions ne sont pas encore indexées.</p>')+'<p>'+bank.filter(q=>!q.id.startsWith('personal:')&&!q.notionIds?.length).length+' questions restent à indexer.</p>';
  overview.append(notionPanel);
  const recurring=LearningMastery.recurring(bank,S.adaptiveStates||{});
  const difficulties=document.createElement('details');
  difficulties.innerHTML='<summary>Difficultés récurrentes</summary><p>Questions signalées difficiles sur au moins deux jours distincts, dont la dernière tentative reste difficile.</p>'+ (recurring.length?recurring.map(q=>'<p><strong>'+e(q.prompt)+'</strong> · '+q.difficultyDays+' jours de difficulté<br>'+e(q.notionIds.join(' · '))+'<br>'+e(q.remediation||'Reprendre le cours et refaire le raisonnement sans aide.')+'</p>').join(''):'<p>Aucune difficulté récurrente détectée.</p>');
  overview.append(difficulties);
  const planning=document.createElement('details');planning.innerHTML='<summary>Planifier mes révisions</summary><p>Le planning suit le parcours sélectionné. Les créneaux de cours de 30 min sont des estimations, non la durée totale des leçons.</p><div id="ar-days"></div><button id="ar-plan">Calculer</button><div id="ar-plan-result" role="status"></div>';panel.append(planning);
  const days=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()+i);return {day:d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),label:d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'short'})};});
  planning.querySelector('#ar-days').innerHTML=days.map((d,i)=>'<p><label>'+e(d.label)+' <input type="number" min="0" max="180" value="'+e(S.studyPlan?((S.studyPlan.from&&d.day>=S.studyPlan.from&&d.day<=S.studyPlan.to)?0:plannedMinutes(S.studyPlan,(new Date(d.day+'T12:00:00').getDay()+6)%7)):(S.adaptiveMinutes?.[i]??30))+'" data-ar-day="'+i+'"> min</label></p>').join('');
  planning.querySelector('#ar-plan').onclick=()=>{const minutes=[...planning.querySelectorAll('[data-ar-day]')].map(x=>Number(x.value));if(minutes.some(n=>!Number.isInteger(n)||n<0||n>180)){alert('Durées de 0 à 180 minutes.');return;}const items=curriculumStudyItems();const references=new Set(items.map(item=>(item.legacyMath?'math-foundations':item.course.key)+':'+item.lesson.id));const scopedBank=curriculumMode()==='libre'?bank:bank.filter(q=>references.has(q.courseKey+':'+q.lessonId));const plan=AdaptivePlanning.build({days:days.map((d,i)=>({day:d.day,minutes:minutes[i]})),bank:scopedBank,states:S.adaptiveStates||{},lessons:items.map(item=>({key:item.key,courseKey:item.course.key,completed:studyItemComplete(item),minutes:30})),priorityCourse:panel.querySelector('#ar-course').value||S.studyPlan?.priority});if(!auditSave({adaptiveMinutes:minutes}))return;planning.querySelector('#ar-plan-result').innerHTML=plan.map((d,i)=>'<p><strong>'+e(days[i].label)+'</strong> : '+d.activities.map(a=>e(a.kind==='review'?'Révisions':a.kind==='consolidation'?'Consolidation':'Cours : '+(items.find(item=>item.key===a.lessonKey)?.lesson.title||a.lessonKey))+' '+e(a.minutes)+' min').join(' · ')+' · '+e(d.unallocated)+' min libres</p>').join('');};

  const personal=document.createElement('details');personal.innerHTML='<summary>Créer une carte personnelle</summary><label>Question<textarea id="ar-prompt"></textarea></label><label>Réponse<textarea id="ar-response"></textarea></label><button id="ar-add">Enregistrer la carte</button>';panel.append(personal);
  personal.querySelector('#ar-add').onclick=()=>{try{const courseKey=panel.querySelector('#ar-course').value;if(!courseKey)throw Error('Choisis une matière.');const cards=ActiveNotebook.create(S.activeCards||[],{courseKey,prompt:personal.querySelector('#ar-prompt').value,answer:personal.querySelector('#ar-response').value},crypto.randomUUID(),localStudyDate());if(auditSave({activeCards:cards}))showAdaptiveRevision();}catch(err){alert(err.message);}};
  panel.querySelector('#ar-start').onclick=()=>{
   const minutes=Number(panel.querySelector('#ar-min').value);if(!Number.isFinite(minutes)||minutes<1||minutes>180){alert('Choisis une durée entre 1 et 180 minutes.');return;}
   const session=RevisionSessions.create(bank,S.adaptiveStates||{},{today:localStudyDate(),minutes,courseKey:panel.querySelector('#ar-mode').value==='mixed'?'':panel.querySelector('#ar-course').value,mode:panel.querySelector('#ar-mode').value});
   if(auditSave({adaptiveSession:session}))draw();
  };
 }
 function draw(){
  const session=S.adaptiveSession;
  if(!session){setup();return;}
  const q=RevisionSessions.current(session,bank);
  if(!q){panel.innerHTML='<p>'+e(session.answers.length)+' réponses enregistrées.</p><button id="ar-new">Nouvelle séance</button>';panel.querySelector('#ar-new').onclick=()=>{if(auditSave({adaptiveSession:null}))setup();};return;}
  panel.innerHTML='<p>'+e(session.cursor+1)+' / '+e(session.queue.length)+'</p><h3>'+e(q.prompt)+'</h3><div id="ar-answer"></div><p id="ar-feedback" role="status"></p><button id="ar-stop">Terminer cette séance</button>';
  const answer=panel.querySelector('#ar-answer');
  const quizKey=q.kind==='quiz'?'adaptatif:'+quizVersion([q.id]):null;
  const quiz=q.kind==='quiz'?[[q.prompt,q.choices,q.correctIndex,q.explanation||'']]:null;
  const history=quiz&&quizAttemptHistory(quizKey,quiz);
  if(history){answer.after(history.panel);history.draw();}

  function respond(response){
   if(S.adaptiveSession?.cursor!==session.cursor)return;
   const result=RevisionSessions.respond(session,bank,S.adaptiveStates||{},response,localStudyDate());
   const quizFields=quiz?quizAttemptFields(quizKey,quiz,[response.choice]):{};
   if(!auditSave({adaptiveSession:result.session,adaptiveStates:result.states,...quizFields}))return;
   answer.innerHTML='<p role="status">'+(result.feedback.correct===null?'Réponse enregistrée':result.feedback.correct?'Réponse correcte':'Réponse incorrecte')+'</p><p style="white-space:pre-wrap">'+e(result.feedback.answer)+'</p><p>'+e(result.feedback.explanation)+'</p>'+(result.feedback.needsReview?'<section><h4>À retravailler</h4><p>'+e(result.feedback.notionIds.join(' · '))+'</p><p>'+e(result.feedback.remediation||'Reprendre le passage du cours associé à cette question.')+'</p></section>':'')+'<button id="ar-next">Suivant</button>';
   answer.querySelector('#ar-next').onclick=draw;
   history?.draw();
  }
  if(q.kind==='quiz'){q.choices.forEach((choice,index)=>{const b=document.createElement('button');b.textContent=choice;b.onclick=()=>respond({choice:index});answer.append(b);});}
  else {const b=document.createElement('button');b.textContent='Afficher la réponse';answer.append(b);b.onclick=()=>{answer.style.whiteSpace='pre-wrap';answer.textContent=q.answer;for(const [rating,label] of [['again','À revoir'],['hard','Difficile'],['good','Bien compris'],['easy','Facile']]){const btn=document.createElement('button');btn.textContent=label;btn.onclick=()=>respond({rating});answer.append(btn);}};}
  panel.querySelector('#ar-stop').onclick=()=>{if(confirm('Terminer la séance ? Les réponses restent enregistrées.')&&auditSave({adaptiveSession:null}))setup();};
 }
 draw();
}
