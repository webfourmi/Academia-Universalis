const studyDays = ['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche'];
const auditDate = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
const studySteps = ['Rappel des connaissances','Lecture de la leçon','Exercice d’application','Synthèse personnelle'];
const tutorModes = {
  Professeur:'Réexplique la notion avec un exemple puis vérifie ma compréhension.',
  Socrate:'Pose une question à la fois et attends ma réponse avant de proposer une piste.',
  Examinateur:'Conduis un oral progressif puis donne un retour argumenté.',
  'Directeur de mémoire':'Aide-moi à formuler une question, une méthode et un plan de recherche.',
  Correcteur:'Demande mon texte et le barème, puis évalue chaque critère séparément.',
  Chercheur:'Propose des pistes bibliographiques et indique les références qui restent à vérifier.',
  Contradicteur:'Cherche un contre-exemple et formule la meilleure objection possible.',
  Mentor:'Aide-moi à choisir une méthode de travail et une piste d’approfondissement adaptée.'
};

function validAuditState(data) {
  const {studyPlan:p, studySession:s, quizEvidence:q,studyJournal:j,exerciseEvidence:w} = data || {};
  const planOK = p===undefined || p && (p.dailyMinutes===undefined
    ? Array.isArray(p.days)&&p.days.length<=7&&p.days.every(d=>Number.isInteger(d)&&d>=0&&d<7)&&
      new Set(p.days).size===p.days.length&&validDailyMinutes(p.minutes)
    : Array.isArray(p.dailyMinutes)&&p.dailyMinutes.length===7&&
      p.dailyMinutes.every(minutes=>minutes===0||validDailyMinutes(minutes))) &&
    typeof p.priority==='string'&&p.priority.length<=120 &&
    (p.from===''&&p.to===''||auditDate(p.from)&&auditDate(p.to)&&p.from<=p.to);
  const sessionOK = s===undefined || s && typeof s.key==='string'&&s.key.length<=240 &&
    Number.isInteger(s.step)&&s.step>=0&&s.step<4 && Number.isFinite(s.elapsed)&&s.elapsed>=0&&s.elapsed<=86400000 &&
    (s.minutes===undefined||validDailyMinutes(s.minutes)) &&
    (s.started===null||Number.isFinite(s.started)&&s.started>0);
  const evidenceOK = q===undefined || q && typeof q==='object'&&!Array.isArray(q) &&
    Object.entries(q).length<=5000 && Object.entries(q).every(([key,item])=>key.length<=240 && item &&
      Array.isArray(item.success)&&item.success.length<=2&&item.success.every(auditDate) &&
      new Set(item.success).size===item.success.length &&
      (item.error===null||auditDate(item.error?.date)&&typeof item.error.answer==='string'&&item.error.answer.length<=5000));
  const journalOK = j===undefined || Array.isArray(j)&&j.length<=1000&&j.every(row=>row&&
    auditDate(row.date)&&typeof row.key==='string'&&row.key.length<=240&&
    Number.isInteger(row.minutes)&&row.minutes>=0&&row.minutes<=1440);
  const writtenOK = w===undefined || w && typeof w==='object'&&!Array.isArray(w) &&
    Object.entries(w).length<=1000&&Object.entries(w).every(([key,row])=>key.length<=240&&row&&
      auditDate(row.date)&&Number.isInteger(row.revision)&&row.revision>=1&&
      typeof row.answer==='string'&&row.answer.trim()!==''&&row.answer.length<=12000&&
      (row.criteria===null||Array.isArray(row.criteria)&&row.criteria.length===exerciseCriteria.length&&
        row.criteria.every(value=>Number.isInteger(value)&&value>=0&&value<=2)));
  return Boolean(planOK&&sessionOK&&evidenceOK&&journalOK&&writtenOK);
}

function auditSave(fields) {
  const next = {...S,...fields};
  try {
    persistCampusState(next);
    S = next;
  } catch {
    alert('Enregistrement impossible. Exporte tes données puis vérifie l’espace disponible.');
    return false;
  }
  if(typeof syncLessonPath==='function')syncLessonPath();
  return true;
}

function studyItems() {
  return allStudyCourses().flatMap(course=>course.lessons.map((lesson,index)=>({
    course,lesson,index,key:lessonProgressKey(course.key,lesson.id)
  })));
}

function validDailyMinutes(minutes) {
  return Number.isInteger(minutes)&&minutes>=5&&minutes<=240;
}

function plannedMinutes(plan,weekday) {
  return plan.dailyMinutes?.[weekday]??(plan.days.includes(weekday)?plan.minutes??45:0);
}

function planningCalendarDays(today=new Date()) {
  return Array.from({length:14},(_,offset)=>{
    const date=new Date(today);date.setDate(date.getDate()+offset);
    return {day:localStudyDate(date),weekday:(date.getDay()+6)%7};
  });
}

function adaptiveSchedule(plan, items, today = new Date()) {
  const dates = planningCalendarDays(today).filter(({day,weekday})=>plannedMinutes(plan,weekday)>0&&!(plan.from&&day>=plan.from&&day<=plan.to));
  const used = new Set();
  const ordered = [...items].sort((a,b)=>Number(b.course.key===plan.priority)-Number(a.course.key===plan.priority));
  const previous = new Map(), lastByCourse = new Map();
  for (const item of items) {
    previous.set(item.key,lastByCourse.get(item.course.key));
    lastByCourse.set(item.course.key,item);
  }
  const byRef=new Map(items.map(item=>[item.course.key+':'+item.lesson.id,item]));
  const engineering=curriculumMode()==='mecatronique';
  const prerequisites=new Map(ordered.map(item=>[item.key,engineering?planningPrerequisites(item,byRef):[]]));
  const labs=planningPracticalItems(ordered);
  const project=planningProjectStep(items);
  let projectScheduled=false;
  let nextKind=0;
  return dates.map(({day,weekday})=>{
    const minutes=plannedMinutes(plan,weekday);
    const review=ordered.find(item=>{
      const entry=S.reviews?.[item.key+(item.legacyMath?'-rappel':'')];
      return !used.has(item.key)&&entry&&reviewDate(entry)<=day;
    });
    if(review){
      used.add(review.key);
      return {day,minutes,kind:'revision',item:review,title:review.lesson.title};
    }
    const available=ordered.filter(item=>!studyItemComplete(item)&&!used.has(item.key));
    const sequential=available.filter(item=>
      (engineering&&item.course.key==='robotique'&&Object.hasOwn(engineeringRobotPrerequisites,item.lesson.id))
      ||!previous.get(item.key)||studyItemComplete(previous.get(item.key))
    );
    const ready=sequential.find(item=>!prerequisites.get(item.key).length);
    const tentative=ready||(engineering?sequential[0]||available[0]:sequential[0]);
    const choices=[
      tentative&&{kind:'cours',item:tentative,title:tentative.lesson.title,prerequisites:prerequisites.get(tentative.key)},
      labs.find(lab=>lab.minMinutes<=minutes),
      !projectScheduled&&project&&project.minMinutes<=minutes?project:null
    ];
    for(let offset=0;offset<choices.length;offset++){
      const index=(nextKind+offset)%choices.length, activity=choices[index];
      if(!activity)continue;
      nextKind=(index+1)%choices.length;
      if(activity.item)used.add(activity.item.key);
      if(activity.kind==='pratique'||activity.kind==='td')labs.splice(labs.indexOf(activity),1);
      if(activity.kind==='projet')projectScheduled=true;
      return {day,minutes,...activity};
    }
    return {day,minutes};
  });
}

let planningViewDay; // Selection temporaire, sans nouvelle préférence persistée.

function planningPanel(message='') {
  const plan=S.studyPlan||{days:[0,2,4],minutes:S.hours*20,priority:'',from:'',to:''};
  const items=curriculumStudyItems();
  const courses=[...new Map(items.map(item=>[item.course.key,item.course])).values()];
  const now=new Date(), days=planningCalendarDays(now);
  const schedule=adaptiveSchedule(plan,items,now);
  if(planningViewDay!=='all'&&!days.some(d=>d.day===planningViewDay))planningViewDay=days[0].day;
  const durations=studyDays.map((_,i)=>plannedMinutes(plan,i));
  const total=durations.reduce((sum,minutes)=>sum+minutes,0);
  const panel=document.createElement('section');
  panel.className='card personal-planning';
  panel.innerHTML=`<header class="planning-heading"><h3>Planning personnalisé</h3>
    <p>${total} min par semaine · ${durations.filter(Boolean).length} jours d’étude</p></header>
    <div class="planning-week-picker" role="group" aria-label="Période du planning"><button type="button" data-planning-week="0">7 prochains jours</button><button type="button" data-planning-week="1">7 suivants</button><button type="button" data-planning-all>Tout</button></div>
    <div class="planning-day-tabs" role="group" aria-label="Choisir un jour">${days.map(({day},i)=>{const date=new Date(day+'T12:00:00');return `<button type="button" data-planning-day="${day}" data-week="${Math.floor(i/7)}" aria-label="${e(date.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}))}"><small>${e(date.toLocaleDateString('fr-FR',{weekday:'short'}))}</small><strong>${date.getDate()}</strong></button>`;}).join('')}</div>
    <h4 data-planning-heading></h4><p data-planning-empty aria-live="polite" hidden></p>
    <ol class="planning-agenda">${schedule.map(({day,minutes,kind,title,prerequisites,item,lessonId,courseKey},i)=>`<li data-agenda-day="${day}"><div><time datetime="${day}">${new Date(day+'T12:00:00').toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'})}</time><span>${minutes} min</span></div>${kind?`<button type="button" class="title-action" data-slot="${i}">${planningLabels[kind]} · ${e(title)}</button>${item?pathBadge(item.key,studyItemComplete(item)):lessonId?pathBadge(lessonProgressKey(courseKey,lessonId),S.history?.[lessonProgressKey(courseKey,lessonId)]):''}${prerequisites?.length?`<small>À revoir selon tes besoins · ${e(prerequisites.join(', '))}</small>`:''}`:'Relecture ou exercice libre'}</li>`).join('')}</ol>
    <details class="planning-settings" ${message?'open':''}><summary>Modifier mon planning</summary><form>
      <fieldset><legend>Durée par jour</legend><p id="planning-hint">Laisse 0 pour un jour sans séance. Les séances durent de 5 à 240 min.</p>
      <div class="planning-days">${studyDays.map((day,i)=>`<label><span>${day}</span><input type="number" name="day-${i}" min="0" max="240" step="1" required aria-label="${day}, minutes" aria-describedby="planning-hint" value="${durations[i]}"><span aria-hidden="true">min</span></label>`).join('')}</div></fieldset>
      <label class="planning-priority">Matière prioritaire <select name="priority"><option value="">Toutes les matières</option>${courses.map(c=>`<option value="${e(c.key)}" ${c.key===plan.priority?'selected':''}>${e(c.title)} · année ${c.year||1}</option>`).join('')}</select></label>
      <details class="planning-break" ${plan.from?'open':''}><summary>Vacances</summary><div>
        <label>Du <input type="date" name="from" value="${e(plan.from)}"></label>
        <label>Au <input type="date" name="to" value="${e(plan.to)}"></label></div></details>
      <button class="active">Enregistrer le planning</button><p role="status">${e(message)}</p>
    </form></details>`;
  const refreshAgenda=()=>{
    const all=planningViewDay==='all';
    const selected=days.findIndex(d=>d.day===planningViewDay);
    const week=selected<0?0:Math.floor(selected/7);
    panel.querySelectorAll('[data-planning-week]').forEach(button=>button.setAttribute('aria-pressed',String(!all&&Number(button.dataset.planningWeek)===week)));
    panel.querySelector('[data-planning-all]').setAttribute('aria-pressed',String(all));
    panel.querySelectorAll('[data-planning-day]').forEach(button=>{
      button.hidden=all||Number(button.dataset.week)!==week;
      button.setAttribute('aria-pressed',String(!all&&button.dataset.planningDay===planningViewDay));
    });
    const visible=schedule.filter(slot=>all||slot.day===planningViewDay);
    panel.querySelectorAll('[data-agenda-day]').forEach(row=>row.hidden=!all&&row.dataset.agendaDay!==planningViewDay);
    panel.querySelector('[data-planning-heading]').textContent=all?'Les 14 prochains jours':selected===0?'Aujourd’hui · '+new Date(planningViewDay+'T12:00:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}):new Date(planningViewDay+'T12:00:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
    const empty=panel.querySelector('[data-planning-empty]');empty.hidden=visible.length>0;
    empty.textContent=all?'Aucun créneau disponible sur cette période.':plan.from&&planningViewDay>=plan.from&&planningViewDay<=plan.to?'Jour de vacances.':'Aucune séance prévue ce jour.';
    const entry=history.state?.academia;
    if(!restoringCampusRoute&&entry?.route?.kind==='space'&&entry.route.name==='Planning')history.replaceState({academia:{...entry,planningDay:planningViewDay}},'');
  };
  panel.querySelectorAll('[data-planning-week]').forEach(button=>button.onclick=()=>{planningViewDay=days[Number(button.dataset.planningWeek)*7].day;refreshAgenda();});
  panel.querySelector('[data-planning-all]').onclick=()=>{planningViewDay='all';refreshAgenda();};
  panel.querySelectorAll('[data-planning-day]').forEach(button=>button.onclick=()=>{planningViewDay=button.dataset.planningDay;refreshAgenda();});
  refreshAgenda();
  const form=panel.querySelector('form');
  form.onsubmit=event=>{
    event.preventDefault();
    const fields=new FormData(form);
    const dailyMinutes=studyDays.map((_,i)=>Number(fields.get('day-'+i)));
    const chosenPriority=fields.get('priority');
    const priority=!chosenPriority&&plan.priority&&!courses.some(course=>course.key===plan.priority)
      ? plan.priority : chosenPriority;
    const next={dailyMinutes,priority,from:fields.get('from'),to:fields.get('to')};
    const status=panel.querySelector('[role=status]');
    if(dailyMinutes.some(minutes=>minutes!==0&&!validDailyMinutes(minutes))){
      status.textContent='Indique 0 pour un jour sans séance, ou de 5 à 240 minutes.';
      return;
    }
    if(!validAuditState({studyPlan:next})){
      status.textContent='Indique une période de vacances complète, avec une fin égale ou postérieure au début.';
      return;
    }
    if(auditSave({studyPlan:next})){
      const updated=planningPanel('Planning enregistré.');
      panel.replaceWith(updated);
      updated.querySelector('.planning-settings summary').focus({preventScroll:true});
    }
  };
  panel.querySelectorAll('[data-slot]').forEach(button=>button.onclick=()=>{
    const slot=schedule[Number(button.dataset.slot)];
    openPlanningActivity(slot);
  });
  return panel;
}

function sessionElapsed(session) {
  return Math.min(86400000, session.elapsed+(session.started===null?0:Math.max(0,Date.now()-session.started)));
}

function studentSessionCard() {
  const items=curriculumStudyItems();
  const allItems=curriculumMode()==='libre' ? [...items,...curriculumMathItems()] : [...studyItems(),...curriculumMathItems()];
  const item=allItems.find(i=>i.key===S.studySession?.key);
  const next=adaptiveSchedule(S.studyPlan||{days:[0,1,2,3,4,5,6],priority:''},items).find(slot=>slot.item);
  const key=item?.key||next?.item.key;
  const journal=(S.studyJournal||[]).slice(-7).reverse();
  const titles=new Map(allItems.map(i=>[i.key,i.lesson.title]));
  return `<section class="card"><h3>Séance guidée</h3>${key?`<button id="desk-session" data-session-key="${e(key)}" data-session-minutes="${e((item&&S.studySession?.minutes)||next?.minutes||45)}" class="title-action">${item?'Reprendre la séance':'Préparer une séance'} · ${e((item||next.item).lesson.title)}</button>`:'<p>Choisis une leçon dans le campus pour étudier à ton rythme.</p>'}<p><button data-campus-click="showSpace|Planning">Planning personnalisé</button> <button data-campus-click="showSpace|Compétences et erreurs">Compétences et erreurs</button></p><details><summary>Journal des séances guidées</summary>${journal.length?`<ul>${journal.map(row=>`<li>${e(row.date)} · ${e(titles.get(row.key)||'Leçon archivée')} · ${e(row.minutes)} min</li>`).join('')}</ul>`:'<p>Aucune séance enregistrée.</p>'}</details></section>`;
}

function showStudySession(key,planned) {
  const session = S.studySession;
  if(session && key && session.key!==key) {
    alert('Termine la séance en cours avant d’en démarrer une autre.');
    key=session.key;
  }
  key ||= session?.key;
  const item=[...studyItems(),...curriculumMathItems()].find(i=>i.key===key);
  const weekday=(new Date().getDay()+6)%7;
  const minutes=session?.minutes||(session?S.studyPlan?.minutes:planned)||(S.studyPlan?plannedMinutes(S.studyPlan,weekday):0)||45;
  rememberCampusRoute('session',{key,minutes});
  if(!item){v.innerHTML='<h2>Séance terminée</h2><button data-campus-click="go|0">Accueil</button>';return;}
  const state=session?{...session,minutes}:{key,step:0,elapsed:0,started:null,minutes};
  const durations=[5,20,15,5].map(weight=>Math.floor(minutes*weight/45));
  for(let i=0;durations.reduce((a,b)=>a+b,0)<minutes;i++) durations[i%4]++;
  const section=['history-quiz','lesson-reading','lesson-exercise','history-notes'][state.step];
  v.innerHTML=`<h2>Séance guidée</h2><article class="card"><h3>${e(item.lesson.title)}</h3>
    <ol>${studySteps.map((label,i)=>`<li ${i===state.step?'aria-current="step"':''}>${label} · ${durations[i]} min</li>`).join('')}</ol>
    <p>Temps écoulé <output id="session-time"></output></p>
    <button id="session-toggle">${state.started!==null?'Pause':session?'Reprendre':'Démarrer'}</button>
    <button id="session-open">Ouvrir l’étape</button>
    <button id="session-prev" ${state.step===0?'disabled':''}>Étape précédente</button>
    <button id="session-next" ${state.step===3?'disabled':''}>Étape suivante</button>
    <form id="session-finish"><p><label>Temps à inscrire au journal (minutes) <input name="minutes" type="number" min="0" max="1440" step="1" placeholder="Temps chronométré"></label></p><button ${session?'':'disabled'}>Terminer et enregistrer</button></form></article>`;
  const timer=v.querySelector('#session-time');
  const tick=()=>{
    if(!timer.isConnected)return;
    const seconds=Math.floor(sessionElapsed(state)/1000);
    timer.value=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
    setTimeout(tick,1000);
  };
  tick();
  v.querySelector('#session-toggle').onclick=()=>{
    if(auditSave({studySession:{...state,elapsed:sessionElapsed(state),started:state.started!==null?null:Date.now()}}))showStudySession(key);
  };
  for(const [id,delta] of [['session-prev',-1],['session-next',1]]){
    v.querySelector('#'+id).onclick=()=>{
      if(auditSave({studySession:{...state,step:state.step+delta}}))showStudySession(key);
    };
  }
  v.querySelector('#session-open').onclick=()=>{
    if(!S.studySession&&!auditSave({studySession:{...state,started:Date.now()}}))return;
    openStudyItem(item,section);
  };
  v.querySelector('#session-finish').onsubmit=event=>{
    event.preventDefault();
    if(!S.studySession)return;
    const correction=event.currentTarget.elements.minutes.value;
    const elapsed=correction===''?Math.round(sessionElapsed(S.studySession)/60000):Number(correction);
    const date=localStudyDate();
    if(!Number.isInteger(elapsed)||elapsed<0||elapsed>1440)return;
    const studyJournal=[...(S.studyJournal||[]),{date,key,minutes:elapsed}].slice(-1000);
    const studyMinutes={...S.studyMinutes,[date]:Math.min(1440,(S.studyMinutes?.[date]||0)+elapsed)};
    if(auditSave({studySession:undefined,studyMinutes,studyJournal})) {
      go(0);

    }
  };
}

function lessonQuizEvidenceFields(course,lesson,selected,correct) {
  const key=lessonProgressKey(course.key,lesson.id);
  const evidence=S.quizEvidence?.[key]||{success:[],error:null};
  const date=localStudyDate();
  const success=correct?[...new Set([...evidence.success,date])].slice(-2):[];
  const error=correct?evidence.error:{date,answer:String(lesson.quiz[1][selected]??'').slice(0,5000)};
  return {
    quizEvidence:{...S.quizEvidence,[key]:{success,error}},
    reviews:{...S.reviews,[key]:nextMemoryReview(S.reviews?.[key],correct,date)}
  };
}

const exerciseCriteria = [
  'La réponse traite toutes les demandes de la consigne.',
  'Les notions du cours sont utilisées avec exactitude.',
  'La démarche est justifiée et les résultats sont expliqués.'
];

function exercisePracticeLabel(record,lesson) {
  if(!record) return 'Exercice à faire';
  if(record.revision!==(lesson.revision??1)) return 'À relire après la mise à jour du cours';
  if(!record.criteria) return 'Réponse enregistrée · à relire';
  return record.criteria.every(value=>value===2)
    ? 'Exercice réussi en autoévaluation'
    : 'Exercice à consolider selon ton autoévaluation';
}

function writtenExercise(course,lesson) {
  const form=document.createElement('form');
  form.className='written-exercise';
  const key=lessonProgressKey(course.key,lesson.id);
  const saved=S.exerciseEvidence?.[key];
  const revision=lesson.revision??1;
  const requiresAttempt=course.key==='physique'||lesson.correctionAfterAttempt;
  const correction=lesson.correctionAfterAttempt?lesson.correction.split('\n\n').map(part=>'<p>'+e(part)+'</p>').join(''):'<p>'+lesson.correction+'</p>';
  form.innerHTML=`<label>Ma réponse à l’exercice <textarea name="answer" maxlength="12000" required rows="6"></textarea></label>
    <button id="save-exercise">Enregistrer ma réponse</button>
    <details><summary>Lire le corrigé et relire ma réponse</summary>${correction}
    <fieldset><legend>Autoévaluation</legend>${exerciseCriteria.map((criterion,index)=>`<p><label>${criterion}
      <select name="criterion-${index}"><option value="">Choisir</option><option value="0">À revoir</option><option value="1">Partiellement atteint</option><option value="2">Atteint</option></select></label></p>`).join('')}
    <button type="button" id="save-exercise-review">Enregistrer mon autoévaluation</button></fieldset></details>
    <p role="status"></p>`;
  const status=form.querySelector('[role=status]');
  const correctionPanel=form.querySelector('details');
  const answer=form.elements.answer;
  const picks=exerciseCriteria.map((_,index)=>form.elements['criterion-'+index]);
  answer.value=saved?.answer||'';
  const redraw=record=>{
    if(requiresAttempt)correctionPanel.hidden=!record?.answer?.trim();
    status.textContent=exercisePracticeLabel(record,lesson);
    const heading=form.closest('.lesson-item')?.querySelector('[data-exercise-state]');
    if(heading)heading.textContent=status.textContent;
    picks.forEach((pick,index)=>pick.value=record?.revision===revision&&record.criteria?String(record.criteria[index]):'');
  };
  redraw(saved);
  const saveButton=form.querySelector('#save-exercise');
  let editing=!saved?.answer;
  function mode(){answer.readOnly=!editing;saveButton.textContent=editing?'Enregistrer ma réponse':'Modifier';}
  mode();
  function persist(review){
    if(!form.reportValidity())return;
    const text=answer.value.trim();
    if(!text){status.textContent='Écris une réponse avant de l’enregistrer.';return;}
    const previous=S.exerciseEvidence?.[key];
    if(review&&(previous?.answer!==text||previous.revision!==revision)){
      status.textContent='Enregistre d’abord cette version de ta réponse.';
      return;
    }
    if(review&&picks.some(pick=>pick.value==='')){
      status.textContent='Renseigne chaque critère en comparant ta réponse au corrigé.';
      return;
    }
    const criteria=review?picks.map(pick=>Number(pick.value)):
      previous?.answer===text&&previous.revision===revision?previous.criteria:null;
    const record={answer:text,criteria,revision,date:localStudyDate()};
    const exerciseEvidence={...S.exerciseEvidence,[key]:record};
    if(!validAuditState({exerciseEvidence})){
      status.textContent='La réponse dépasse la capacité de stockage prévue pour les exercices.';
      return;
    }
    if(auditSave({exerciseEvidence})){redraw(record);editing=false;mode();}
  }
  form.onsubmit=event=>{event.preventDefault();if(!editing){editing=true;mode();answer.focus();return;}persist(false);};
  form.querySelector('#save-exercise-review').onclick=()=>persist(true);
  return form;
}

function showCompetencies() {
  const items=studyItems().filter(i=>i.lesson.quiz||i.lesson.activity&&i.lesson.correction);
  const errors=items.filter(i=>S.quizEvidence?.[i.key]?.error);
  v.innerHTML=`<h2>Compétences et carnet des erreurs</h2>
    <p>Une réponse correcte ouvre la consolidation. Deux réussites à des dates différentes documentent le rappel de la question. Pour les exercices écrits, le suivi indique le résultat de ton autoévaluation après comparaison au corrigé.</p>
    <section class="card"><h3>Mes erreurs · ${errors.length}</h3><button id="personal-test" ${errors.length?'':'disabled'}>Réviser mes difficultés</button><div id="error-list"></div></section>
    <details class="card"><summary>Cartographie par leçon</summary><ul>${items.map((i,index)=>{
      const n=S.quizEvidence?.[i.key]?.success.length||0;
      const label=i.lesson.quiz?['Quiz à faire','Quiz en consolidation','Quiz réussi à deux dates'][n]:'';
      const practice=i.lesson.activity&&i.lesson.correction?exercisePracticeLabel(S.exerciseEvidence?.[i.key],i.lesson):'';
      return `<li><button class="title-action" data-competency="${index}">${e(i.lesson.goal||i.lesson.title)}</button><br>${[label,practice].filter(Boolean).join(' · ')}</li>`;
    }).join('')}</ul></details>`;
  v.querySelectorAll('[data-competency]').forEach(button=>button.onclick=()=>{
    const item=items[Number(button.dataset.competency)];
    showLesson(item.course,item.index);
    if(item.lesson.activity&&item.lesson.correction)jumpToStudySection('lesson-exercise');
  });
  const list=v.querySelector('#error-list');
  for(const item of errors){
    const {lesson}=item;
    const error=S.quizEvidence[item.key].error;
    const card=document.createElement('details');
    card.innerHTML=`<summary>${e(lesson.title)} · ${e(error.date)}</summary><p>${e(lesson.quiz[0])}</p><p>Réponse donnée · ${e(error.answer)}</p><p>Correction · ${e(lesson.quiz[1][lesson.quiz[2]])} · ${e(lesson.quiz[3])}</p><button>Relire le passage</button>`;
    card.querySelector('button').onclick=()=>{showLesson(item.course,item.index);jumpToStudySection(quizReadingTarget(lesson));};
    list.append(card);
  }
  v.querySelector('#personal-test').onclick=()=>showPersonalExam(errors.sort((a,b)=>S.quizEvidence[a.key].success.length-S.quizEvidence[b.key].success.length).slice(0,10));
}

function showPersonalExam(items) {
  let index=0,score=0;
  function draw(){
    v.innerHTML='<h2>Examen de révision</h2>';
    const item=items[index];
    if(!item){
      v.insertAdjacentHTML('beforeend',`<p>Résultat · ${score} / ${items.length}</p><button data-campus-click="showCompetencies">Retour au carnet</button>`);
      return;
    }
    const [question,options,answer,rationale]=item.lesson.quiz;
    v.insertAdjacentHTML('beforeend',`<form class="card"><fieldset><legend>${e(question)}</legend>${options.map((label,i)=>`<p><label><input type="radio" name="answer" value="${i}" required> ${e(label)}</label></p>`).join('')}</fieldset><button>Valider</button><p role="status"></p><button type="button" hidden>Continuer</button></form>`);
    const form=v.querySelector('form');
    let answered=false;
    form.onsubmit=event=>{
      event.preventDefault();
      const raw=new FormData(form).get('answer');
      if(answered||raw===null)return;
      const selected=Number(raw);
      const quiz=historyQuiz(item.lesson);
      if(!auditSave({...quizAttemptFields(lessonQuizKey(item.course.key,item.lesson.id),[quiz],[selected]),
        ...lessonQuizEvidenceFields(item.course,item.lesson,selected,selected===answer)}))return;
      answered=true;
      score+=Number(selected===answer);
      form.querySelector('fieldset').disabled=true;
      form.querySelector('button').disabled=true;
      form.querySelector('[role=status]').textContent=options[answer]+' · '+rationale;
      const next=form.querySelector('[hidden]');
      next.hidden=false;
      next.onclick=()=>{index++;draw();};
    };
  }
  draw();
}

// Réponses éditoriales locales : aucun appel à un modèle ni transmission de données.
const editorialTutorAnswers = {
  "evolution-humaine": {
    "Professeur": [
      [
        "Pourquoi un arbre plutôt qu’une échelle ?",
        "Une bifurcation représente une divergence de populations, non un progrès obligatoire. Deux branches peuvent coexister ; les échanges génétiques rendent même l’arbre seul insuffisant. [2,5]"
      ],
      [
        "Que signifie la mosaïque anatomique ?",
        "À Irhoud, la face relativement moderne coexiste avec une boîte crânienne allongée. Il faut donc distinguer les trajectoires des caractères plutôt que classer le fossile sur une échelle unique. [3]"
      ],
      [
        "Que date réellement chaque méthode ?",
        "La thermoluminescence date la dernière chauffe des silex ; la méthode ESR/U appliquée à la dent repose sur un autre signal. Leur rapprochement exige le contexte stratigraphique. [4]"
      ],
      [
        "Pourquoi un recouvrement ne suffit-il pas ?",
        "Les intervalles 281–349 et 254–318 ka se recouvrent de 281 à 318 ka. Ce calcul ne teste pas statistiquement l’égalité des âges. [4]"
      ],
      [
        "Que démontre le génome ancien ?",
        "Les résultats de Green et de Slon documentent des échanges entre populations différenciées, sans impliquer que toutes les lignées se soient mélangées. [2,5]"
      ]
    ],
    "Socrate": [
      [
        "Une coexistence temporelle prouve-t-elle une rencontre ?",
        "Indice : comparez les lieux autant que les dates."
      ],
      [
        "Réponse à la question de coexistence",
        "Non. Il faut une proximité géographique et idéalement une preuve indépendante de contact."
      ],
      [
        "Un fossile possède-t-il nécessairement tous les caractères modernes ?",
        "Indice : comparez la face et la boîte crânienne d’Irhoud."
      ],
      [
        "Réponse à la question anatomique",
        "Non. Les caractères peuvent évoluer à des rythmes différents. [3]"
      ],
      [
        "Quel événement est daté par un silex chauffé ?",
        "Indice : distinguez l’objet daté du fossile associé."
      ],
      [
        "Réponse à la question de datation",
        "La dernière chauffe ; le lien avec le fossile dépend du contexte. [4]"
      ]
    ],
    "Correcteur": [
      [
        "Exemple de synthèse argumentée",
        "L’évolution humaine est ramifiée : des populations divergent et certaines coexistent. Irhoud illustre une évolution en mosaïque, tandis que les génomes anciens attestent certains échanges. Les fossiles et les datations éclairent des aspects distincts de cette histoire. [2–5]"
      ],
      [
        "Barème du séminaire",
        "Exactitude 6 : notions et faits ; parentés 5 : divergence et coexistence ; preuves 5 : exemples et limites ; argumentation 4 : enchaînement logique. Aucun score automatique."
      ]
    ],
    "Contradicteur": [
      [
        "Objection : un arbre suffit-il ?",
        "Un arbre décrit les divergences, mais représente mal les échanges génétiques. Un réseau complète utilement cette représentation. [2,5]"
      ],
      [
        "Objection : le plus ancien fossile connu est-il le premier Sapiens ?",
        "Non : le registre fossile est incomplet. Une découverte ancienne contraint une chronologie sans identifier le premier individu. [3,6]"
      ]
    ],
    "Mentor": [
      [
        "Approfondissement conseillé",
        "Lire d’abord Hublin et al. [3] pour l’anatomie, puis Richter et al. [4] pour les datations. Construire un tableau observation, conclusion, limite."
      ],
      [
        "Révision autonome",
        "Sans relire, expliquer divergence, mosaïque et introgression ; calculer ensuite le recouvrement des datations et préciser ce qu’il ne démontre pas."
      ]
    ]
  }
};
Object.assign(editorialTutorAnswers, {
  "migrations-humaines": {
    "Professeur": [
      [
        "Une carte de sites est-elle une carte de routes ?",
        "Non : les points attestent des présences locales. Relier deux points suppose des preuves supplémentaires de continuité."
      ],
      [
        "Comment comparer Ma et ka ?",
        "1,80 Ma = 1 800 ka. Convertir avant de comparer évite une erreur de facteur mille."
      ]
    ],
    "Socrate": [
      [
        "Le carbone ancien peut-il fausser une datation ?",
        "Indice : distinguez les observations des conclusions autorisées."
      ],
      [
        "Réponse commentée",
        "Oui, il peut augmenter l’âge apparent des graines aquatiques ; confronter pollen terrestre et OSL permet de tester cette explication."
      ]
    ],
    "Contradicteur": [
      [
        "Le carbone ancien peut-il fausser une datation ?",
        "Oui, il peut augmenter l’âge apparent des graines aquatiques ; confronter pollen terrestre et OSL permet de tester cette explication."
      ]
    ],
    "Mentor": [
      [
        "Travail autonome",
        "Reconstituez sans le cours les données de l’exercice, puis rédigez une conclusion et une limite. Vérifiez ensuite avec le corrigé et les références de la leçon."
      ]
    ]
  },
  "mobilites": {
    "Professeur": [
      [
        "Que signifie 57,1 % ?",
        "Dans le jeu fictif, 8 dents sur 14 sont automnales. Ce résultat ne mesure ni la durée des séjours ni la proportion des animaux chassés."
      ],
      [
        "Pourquoi séparer les couches ?",
        "Leur regroupement efface la succession des événements et peut fabriquer une apparente occupation continue."
      ]
    ],
    "Socrate": [
      [
        "Comment départager deux scénarios ?",
        "Indice : distinguez les observations des conclusions autorisées."
      ],
      [
        "Réponse commentée",
        "Chercher des séries saisonnières répétées dans des contextes stratigraphiques distincts et contrôler le remaniement."
      ]
    ],
    "Contradicteur": [
      [
        "Comment départager deux scénarios ?",
        "Chercher des séries saisonnières répétées dans des contextes stratigraphiques distincts et contrôler le remaniement."
      ]
    ],
    "Mentor": [
      [
        "Travail autonome",
        "Reconstituez sans le cours les données de l’exercice, puis rédigez une conclusion et une limite. Vérifiez ensuite avec le corrigé et les références de la leçon."
      ]
    ]
  },
  "neolithiques": {
    "Professeur": [
      [
        "Points ou pourcentage relatif ?",
        "De 27 à 39 %, la différence est de 12 points ; rapportée à 27, elle vaut environ 44,4 %. Les deux expressions ne sont pas interchangeables."
      ],
      [
        "Pourquoi deux indicateurs ?",
        "La morphologie des épillets et la proportion de riz dans le dépôt répondent à deux questions différentes."
      ]
    ],
    "Socrate": [
      [
        "Peut-on reconstruire le régime alimentaire ?",
        "Indice : distinguez les observations des conclusions autorisées."
      ],
      [
        "Réponse commentée",
        "Pas directement à partir du nombre de restes : conservation, échantillonnage et traitement des déchets modifient le dépôt."
      ]
    ],
    "Contradicteur": [
      [
        "Peut-on reconstruire le régime alimentaire ?",
        "Pas directement à partir du nombre de restes : conservation, échantillonnage et traitement des déchets modifient le dépôt."
      ]
    ],
    "Mentor": [
      [
        "Travail autonome",
        "Reconstituez sans le cours les données de l’exercice, puis rédigez une conclusion et une limite. Vérifiez ensuite avec le corrigé et les références de la leçon."
      ]
    ]
  },
  "villages-neolithiques": {
    "Professeur": [
      [
        "Comment calculer la durée d’une phase avant notre ère ?",
        "Soustraire la borne récente de la borne ancienne : 7100 − 6700 = 400 ans."
      ],
      [
        "Pourquoi l’indice de juvénilité n’est-il pas un recensement ?",
        "Les sépultures représentent une sélection dépendant de la mortalité, des rites et de la conservation."
      ]
    ],
    "Socrate": [
      [
        "Que faut-il pour comparer deux habitats ?",
        "Indice : distinguez les observations des conclusions autorisées."
      ],
      [
        "Réponse commentée",
        "Expliciter les périodes, les types de traces et les biais avant de proposer une interprétation sociale."
      ]
    ],
    "Contradicteur": [
      [
        "Que faut-il pour comparer deux habitats ?",
        "Expliciter les périodes, les types de traces et les biais avant de proposer une interprétation sociale."
      ]
    ],
    "Mentor": [
      [
        "Travail autonome",
        "Reconstituez sans le cours les données de l’exercice, puis rédigez une conclusion et une limite. Vérifiez ensuite avec le corrigé et les références de la leçon."
      ]
    ]
  },
  "methodes-archeologiques": {
    "Professeur": [
      [
        "Un charbon ancien date-t-il le remplissage ?",
        "Pas exactement : un charbon résiduel peut être antérieur à son redépôt."
      ],
      [
        "Pourquoi conserver plusieurs plages calibrées ?",
        "Une moyenne peut tomber dans un intervalle peu plausible. Les trois plages du cours totalisent 95 %."
      ]
    ],
    "Socrate": [
      [
        "Comment distinguer observation et hypothèse ?",
        "Indice : distinguez les observations des conclusions autorisées."
      ],
      [
        "Réponse commentée",
        "Décrire d’abord la position des couches, puis proposer une chronologie et préciser les conditions qui pourraient la remettre en cause."
      ]
    ],
    "Contradicteur": [
      [
        "Comment distinguer observation et hypothèse ?",
        "Décrire d’abord la position des couches, puis proposer une chronologie et préciser les conditions qui pourraient la remettre en cause."
      ]
    ],
    "Mentor": [
      [
        "Travail autonome",
        "Reconstituez sans le cours les données de l’exercice, puis rédigez une conclusion et une limite. Vérifiez ensuite avec le corrigé et les références de la leçon."
      ]
    ]
  }
});
Object.assign(editorialTutorAnswers, {
  "uruk": {
    "Professeur": [
      [
        "Des bols standardisés prouvent-ils une redistribution centralisée ?",
        "Non. Des ateliers indépendants peuvent reproduire une forme commune. Comparez les pâtes, les lieux de fabrication et les scellés."
      ]
    ],
    "Socrate": [
      [
        "Pourquoi les tablettes ne représentent-elles pas toute la ville ?",
        "Indice : distinguez la portée de la source et celle de l’interprétation."
      ],
      [
        "Réponse commentée",
        "Leur distribution dépend des lieux fouillés et de leur conservation."
      ]
    ],
    "Contradicteur": [
      [
        "Des bols standardisés prouvent-ils une redistribution centralisée ?",
        "Non. Des ateliers indépendants peuvent reproduire une forme commune. Comparez les pâtes, les lieux de fabrication et les scellés."
      ]
    ],
    "Mentor": [
      [
        "Exercice de transfert",
        "Reprenez la question : Pourquoi les tablettes ne représentent-elles pas toute la ville ? Rédigez une hypothèse, un indice du cours et une limite, puis comparez votre réponse au corrigé."
      ]
    ]
  },
  "nil": {
    "Professeur": [
      [
        "Une image royale est-elle un compte rendu de bataille ?",
        "Elle atteste un langage de victoire et d’autorité ; identifier une bataille précise exige des preuves indépendantes."
      ]
    ],
    "Socrate": [
      [
        "Comment éviter une histoire centrée sur un seul pouvoir ?",
        "Indice : distinguez la portée de la source et celle de l’interprétation."
      ],
      [
        "Réponse commentée",
        "Comparer les centres égyptiens et nubiens et les circulations entre eux."
      ]
    ],
    "Contradicteur": [
      [
        "Une image royale est-elle un compte rendu de bataille ?",
        "Elle atteste un langage de victoire et d’autorité ; identifier une bataille précise exige des preuves indépendantes."
      ]
    ],
    "Mentor": [
      [
        "Exercice de transfert",
        "Reprenez la question : Comment éviter une histoire centrée sur un seul pouvoir ? Rédigez une hypothèse, un indice du cours et une limite, puis comparez votre réponse au corrigé."
      ]
    ]
  },
  "indus": {
    "Professeur": [
      [
        "Une norme de brique implique-t-elle un État centralisé ?",
        "Une convention partagée ou une norme imposée avec tolérances peuvent produire des dimensions similaires."
      ]
    ],
    "Socrate": [
      [
        "Comment tester les deux modèles ?",
        "Indice : distinguez la portée de la source et celle de l’interprétation."
      ],
      [
        "Réponse commentée",
        "Comparer les lots datés, les ateliers et les variations entre quartiers."
      ]
    ],
    "Contradicteur": [
      [
        "Une norme de brique implique-t-elle un État centralisé ?",
        "Une convention partagée ou une norme imposée avec tolérances peuvent produire des dimensions similaires."
      ]
    ],
    "Mentor": [
      [
        "Exercice de transfert",
        "Reprenez la question : Comment tester les deux modèles ? Rédigez une hypothèse, un indice du cours et une limite, puis comparez votre réponse au corrigé."
      ]
    ]
  },
  "chine": {
    "Professeur": [
      [
        "Que révèle une archive divinatoire sur une récolte ?",
        "Elle documente une préoccupation de l’entourage royal, pas nécessairement les pratiques de toute la population."
      ]
    ],
    "Socrate": [
      [
        "Comment élargir l’enquête ?",
        "Indice : distinguez la portée de la source et celle de l’interprétation."
      ],
      [
        "Réponse commentée",
        "Confronter les archives de cour aux contextes domestiques et régionaux."
      ]
    ],
    "Contradicteur": [
      [
        "Que révèle une archive divinatoire sur une récolte ?",
        "Elle documente une préoccupation de l’entourage royal, pas nécessairement les pratiques de toute la population."
      ]
    ],
    "Mentor": [
      [
        "Exercice de transfert",
        "Reprenez la question : Comment élargir l’enquête ? Rédigez une hypothèse, un indice du cours et une limite, puis comparez votre réponse au corrigé."
      ]
    ]
  },
  "ameriques": {
    "Professeur": [
      [
        "Deux monuments semblables prouvent-ils une filiation ?",
        "Non. Caral et Teotihuacan sont séparés dans le temps et l’espace ; leur comparaison peut porter sur la coordination des travaux."
      ]
    ],
    "Socrate": [
      [
        "Pourquoi étudier les quartiers ?",
        "Indice : distinguez la portée de la source et celle de l’interprétation."
      ],
      [
        "Réponse commentée",
        "Ils permettent de confronter l’organisation quotidienne aux interprétations fondées sur les monuments."
      ]
    ],
    "Contradicteur": [
      [
        "Deux monuments semblables prouvent-ils une filiation ?",
        "Non. Caral et Teotihuacan sont séparés dans le temps et l’espace ; leur comparaison peut porter sur la coordination des travaux."
      ]
    ],
    "Mentor": [
      [
        "Exercice de transfert",
        "Reprenez la question : Pourquoi étudier les quartiers ? Rédigez une hypothèse, un indice du cours et une limite, puis comparez votre réponse au corrigé."
      ]
    ]
  },
  "comparaison": {
    "Professeur": [
      [
        "Comment définir le progrès sans échelle unique ?",
        "Choisir des indicateurs explicites, par exemple coordination et distribution de l’effort, puis examiner leurs effets séparément."
      ]
    ],
    "Socrate": [
      [
        "Quel contre-exemple à une centralisation nécessaire ?",
        "Indice : distinguez la portée de la source et celle de l’interprétation."
      ],
      [
        "Réponse commentée",
        "Le réseau de sites autour de Djenné-Djeno fragilise un modèle fondé sur un centre unique."
      ]
    ],
    "Contradicteur": [
      [
        "Comment définir le progrès sans échelle unique ?",
        "Choisir des indicateurs explicites, par exemple coordination et distribution de l’effort, puis examiner leurs effets séparément."
      ]
    ],
    "Mentor": [
      [
        "Exercice de transfert",
        "Reprenez la question : Quel contre-exemple à une centralisation nécessaire ? Rédigez une hypothèse, un indice du cours et une limite, puis comparez votre réponse au corrigé."
      ]
    ]
  },
  "athenes": {
    "Professeur": [
      [
        "Égalité civique signifie-t-elle égalité de participation ?",
        "Non. Distinguer accès juridique aux institutions, exclusions statutaires et possibilités concrètes de présence."
      ]
    ],
    "Socrate": [
      [
        "Que prouve l’oraison de Périclès ?",
        "Indice : distinguez la portée de la source et celle de l’interprétation."
      ],
      [
        "Réponse commentée",
        "Elle éclaire un idéal politique proclamé, pas un recensement des pratiques."
      ]
    ],
    "Contradicteur": [
      [
        "Égalité civique signifie-t-elle égalité de participation ?",
        "Non. Distinguer accès juridique aux institutions, exclusions statutaires et possibilités concrètes de présence."
      ]
    ],
    "Mentor": [
      [
        "Exercice de transfert",
        "Reprenez la question : Que prouve l’oraison de Périclès ? Rédigez une hypothèse, un indice du cours et une limite, puis comparez votre réponse au corrigé."
      ]
    ]
  },
  "empire-athenien": {
    "Professeur": [
      [
        "Une contribution monétaire suffit-elle à prouver une domination ?",
        "Non : elle peut être consentie. Une sortie sanctionnée constitue un indice distinct de contrainte."
      ]
    ],
    "Socrate": [
      [
        "Une démocratie peut-elle dominer ses alliés ?",
        "Indice : distinguez la portée de la source et celle de l’interprétation."
      ],
      [
        "Réponse commentée",
        "La décision collective des citoyens athéniens ne démontre pas le consentement des autres cités."
      ]
    ],
    "Contradicteur": [
      [
        "Une contribution monétaire suffit-elle à prouver une domination ?",
        "Non : elle peut être consentie. Une sortie sanctionnée constitue un indice distinct de contrainte."
      ]
    ],
    "Mentor": [
      [
        "Exercice de transfert",
        "Reprenez la question : Une démocratie peut-elle dominer ses alliés ? Rédigez une hypothèse, un indice du cours et une limite, puis comparez votre réponse au corrigé."
      ]
    ]
  },
  "republique-romaine": {
    "Professeur": [
      [
        "Comment une conquête renforce-t-elle deux types de pouvoir ?",
        "Elle peut accroître les ressources publiques et le prestige personnel du commandant ; les trajectoires et attributions doivent être documentées."
      ]
    ],
    "Socrate": [
      [
        "Popularité et contournement des règles sont-ils équivalents ?",
        "Indice : distinguez la portée de la source et celle de l’interprétation."
      ],
      [
        "Réponse commentée",
        "Non. Il faut établir le mécanisme institutionnel qui transforme une position personnelle en capacité de déroger aux règles."
      ]
    ],
    "Contradicteur": [
      [
        "Comment une conquête renforce-t-elle deux types de pouvoir ?",
        "Elle peut accroître les ressources publiques et le prestige personnel du commandant ; les trajectoires et attributions doivent être documentées."
      ]
    ],
    "Mentor": [
      [
        "Exercice de transfert",
        "Reprenez la question : Popularité et contournement des règles sont-ils équivalents ? Rédigez une hypothèse, un indice du cours et une limite, puis comparez votre réponse au corrigé."
      ]
    ]
  },
  "auguste": {
    "Professeur": [
      [
        "Comment comparer deux textes de légitimation ?",
        "Comparer situation d’énonciation, institutions invoquées et limites documentaires : oraison transmise par un historien et inscription autobiographique."
      ]
    ],
    "Socrate": [
      [
        "Une restauration proclamée prouve-t-elle une continuité réelle ?",
        "Indice : distinguez la portée de la source et celle de l’interprétation."
      ],
      [
        "Réponse commentée",
        "Non. Comparer les conditions concrètes d’exercice des pouvoirs avant et après la transformation."
      ]
    ],
    "Contradicteur": [
      [
        "Comment comparer deux textes de légitimation ?",
        "Comparer situation d’énonciation, institutions invoquées et limites documentaires : oraison transmise par un historien et inscription autobiographique."
      ]
    ],
    "Mentor": [
      [
        "Exercice de transfert",
        "Reprenez la question : Une restauration proclamée prouve-t-elle une continuité réelle ? Rédigez une hypothèse, un indice du cours et une limite, puis comparez votre réponse au corrigé."
      ]
    ]
  }
});
Object.assign(editorialTutorAnswers, {
  "fondements-1": {
    "Professeur": [
      [
        "Pourquoi une preuve avec des lettres est-elle générale ?",
        "Les entiers k et m sont arbitraires. La factorisation ne dépend donc pas du choix d’un couple particulier."
      ]
    ],
    "Socrate": [
      [
        "La somme de trois impairs est-elle paire ?",
        "Indice : revenez aux définitions et vérifiez le domaine de chaque variable."
      ],
      [
        "Réponse commentée",
        "Écrire 2a+1, 2b+1, 2c+1. Leur somme vaut 2(a+b+c+1)+1 : elle est impaire."
      ]
    ],
    "Correcteur": [
      [
        "Exemple supplémentaire résolu",
        "La somme de trois impairs est-elle paire ? Écrire 2a+1, 2b+1, 2c+1. Leur somme vaut 2(a+b+c+1)+1 : elle est impaire."
      ]
    ],
    "Contradicteur": [
      [
        "Pourquoi une preuve avec des lettres est-elle générale ?",
        "Les entiers k et m sont arbitraires. La factorisation ne dépend donc pas du choix d’un couple particulier."
      ]
    ],
    "Mentor": [
      [
        "Entraînement",
        "Refaites la démonstration sans consulter le corrigé, puis modifiez une hypothèse et testez si la conclusion subsiste."
      ]
    ]
  },
  "fondements-2": {
    "Professeur": [
      [
        "Pourquoi simplifier avant de classer ?",
        "Une écriture fractionnaire peut représenter un entier : 12/4=3 appartient à ℕ."
      ]
    ],
    "Socrate": [
      [
        "Les rationnels non nuls sont-ils stables par addition ?",
        "Indice : revenez aux définitions et vérifiez le domaine de chaque variable."
      ],
      [
        "Réponse commentée",
        "Non : 1 et −1 sont non nuls mais leur somme est nulle."
      ]
    ],
    "Correcteur": [
      [
        "Exemple supplémentaire résolu",
        "Les rationnels non nuls sont-ils stables par addition ? Non : 1 et −1 sont non nuls mais leur somme est nulle."
      ]
    ],
    "Contradicteur": [
      [
        "Pourquoi simplifier avant de classer ?",
        "Une écriture fractionnaire peut représenter un entier : 12/4=3 appartient à ℕ."
      ]
    ],
    "Mentor": [
      [
        "Entraînement",
        "Refaites la démonstration sans consulter le corrigé, puis modifiez une hypothèse et testez si la conclusion subsiste."
      ]
    ]
  },
  "fondements-3": {
    "Professeur": [
      [
        "Une application surjective est-elle toujours injective ?",
        "Non : de {1,2,3} vers {a,b}, envoyer 1 et 2 sur a, 3 sur b."
      ]
    ],
    "Socrate": [
      [
        "Comment rendre cette application injective sans changer les images existantes ?",
        "Indice : revenez aux définitions et vérifiez le domaine de chaque variable."
      ],
      [
        "Réponse commentée",
        "Restreindre le départ à {1,3} ; les images sont distinctes et couvrent encore l’arrivée."
      ]
    ],
    "Correcteur": [
      [
        "Exemple supplémentaire résolu",
        "Comment rendre cette application injective sans changer les images existantes ? Restreindre le départ à {1,3} ; les images sont distinctes et couvrent encore l’arrivée."
      ]
    ],
    "Contradicteur": [
      [
        "Une application surjective est-elle toujours injective ?",
        "Non : de {1,2,3} vers {a,b}, envoyer 1 et 2 sur a, 3 sur b."
      ]
    ],
    "Mentor": [
      [
        "Entraînement",
        "Refaites la démonstration sans consulter le corrigé, puis modifiez une hypothèse et testez si la conclusion subsiste."
      ]
    ]
  },
  "fondements-4": {
    "Professeur": [
      [
        "Pourquoi l’ordre des quantificateurs importe-t-il ?",
        "∀n∃m>n autorise m=n+1 ; ∃m∀n m>n échoue en choisissant n=m."
      ]
    ],
    "Socrate": [
      [
        "Nier : tout entier possède un multiple strictement positif.",
        "Indice : revenez aux définitions et vérifiez le domaine de chaque variable."
      ],
      [
        "Réponse commentée",
        "Il existe un entier dont aucun multiple n’est strictement positif. L’entier 0 vérifie cette négation."
      ]
    ],
    "Correcteur": [
      [
        "Exemple supplémentaire résolu",
        "Nier : tout entier possède un multiple strictement positif. Il existe un entier dont aucun multiple n’est strictement positif. L’entier 0 vérifie cette négation."
      ]
    ],
    "Contradicteur": [
      [
        "Pourquoi l’ordre des quantificateurs importe-t-il ?",
        "∀n∃m>n autorise m=n+1 ; ∃m∀n m>n échoue en choisissant n=m."
      ]
    ],
    "Mentor": [
      [
        "Entraînement",
        "Refaites la démonstration sans consulter le corrigé, puis modifiez une hypothèse et testez si la conclusion subsiste."
      ]
    ]
  },
  "fondements-5": {
    "Professeur": [
      [
        "Comment choisir un contre-exemple valide ?",
        "Il faut satisfaire l’hypothèse et contredire la conclusion. Pour un produit pair, 2×3 réfute la nécessité de deux facteurs pairs."
      ]
    ],
    "Socrate": [
      [
        "Prouver que si n² est impair, n est impair.",
        "Indice : revenez aux définitions et vérifiez le domaine de chaque variable."
      ],
      [
        "Réponse commentée",
        "Contraposée : si n=2k, alors n²=4k²=2(2k²), donc pair."
      ]
    ],
    "Correcteur": [
      [
        "Exemple supplémentaire résolu",
        "Prouver que si n² est impair, n est impair. Contraposée : si n=2k, alors n²=4k²=2(2k²), donc pair."
      ]
    ],
    "Contradicteur": [
      [
        "Comment choisir un contre-exemple valide ?",
        "Il faut satisfaire l’hypothèse et contredire la conclusion. Pour un produit pair, 2×3 réfute la nécessité de deux facteurs pairs."
      ]
    ],
    "Mentor": [
      [
        "Entraînement",
        "Refaites la démonstration sans consulter le corrigé, puis modifiez une hypothèse et testez si la conclusion subsiste."
      ]
    ]
  },
  "fondements-6": {
    "Professeur": [
      [
        "Pourquoi l’hérédité seule ne suffit-elle pas ?",
        "La propriété n≥10 se transmet de n à n+1 mais n’est pas vraie au rang 1."
      ]
    ],
    "Socrate": [
      [
        "Prouver 1+3+…+(2n−1)=n² pour n≥1.",
        "Indice : revenez aux définitions et vérifiez le domaine de chaque variable."
      ],
      [
        "Réponse commentée",
        "Initialisation : 1=1². Hérédité : n²+2n+1=(n+1)². Conclusion par récurrence."
      ]
    ],
    "Correcteur": [
      [
        "Exemple supplémentaire résolu",
        "Prouver 1+3+…+(2n−1)=n² pour n≥1. Initialisation : 1=1². Hérédité : n²+2n+1=(n+1)². Conclusion par récurrence."
      ]
    ],
    "Contradicteur": [
      [
        "Pourquoi l’hérédité seule ne suffit-elle pas ?",
        "La propriété n≥10 se transmet de n à n+1 mais n’est pas vraie au rang 1."
      ]
    ],
    "Mentor": [
      [
        "Entraînement",
        "Refaites la démonstration sans consulter le corrigé, puis modifiez une hypothèse et testez si la conclusion subsiste."
      ]
    ]
  }
});
Object.assign(editorialTutorAnswers, {
  "intro-physique": {
    "Professeur": [
      [
        "Pourquoi quadrupler la longueur double-t-il la période ?",
        "Dans le modèle du pendule simple à faible amplitude, T=2π√(L/g). Le rapport vaut √4=2."
      ]
    ],
    "Socrate": [
      [
        "Pour L=0,45 m et g=9,81 m/s², prévoir dix oscillations.",
        "Indice : identifiez les grandeurs, leurs unités et les hypothèses du modèle."
      ],
      [
        "Réponse commentée",
        "T≈1,35 s, donc environ 13,5 s. C’est une prédiction, non une mesure."
      ]
    ],
    "Correcteur": [
      [
        "Calcul supplémentaire résolu",
        "Pour L=0,45 m et g=9,81 m/s², prévoir dix oscillations. T≈1,35 s, donc environ 13,5 s. C’est une prédiction, non une mesure."
      ]
    ],
    "Contradicteur": [
      [
        "Pourquoi quadrupler la longueur double-t-il la période ?",
        "Dans le modèle du pendule simple à faible amplitude, T=2π√(L/g). Le rapport vaut √4=2."
      ]
    ],
    "Mentor": [
      [
        "Contrôle du modèle",
        "Refaites le calcul sans aide, vérifiez les unités et précisez une condition de validité. Distinguez données fictives, prédictions et mesures."
      ]
    ]
  },
  "mesures": {
    "Professeur": [
      [
        "Une série très dispersée révèle-t-elle forcément un biais ?",
        "Non. La dispersion décrit les variations des lectures ; un décalage constant peut affecter toutes les lectures sans changer leur dispersion."
      ]
    ],
    "Socrate": [
      [
        "Trois lectures : 10,0 ; 10,2 ; 10,4 cm. Calculer moyenne et demi-étendue.",
        "Indice : identifiez les grandeurs, leurs unités et les hypothèses du modèle."
      ],
      [
        "Réponse commentée",
        "10,2 cm et 0,2 cm, soit 0,102 m et 0,002 m. La demi-étendue n’est pas à elle seule une incertitude complète."
      ]
    ],
    "Correcteur": [
      [
        "Calcul supplémentaire résolu",
        "Trois lectures : 10,0 ; 10,2 ; 10,4 cm. Calculer moyenne et demi-étendue. 10,2 cm et 0,2 cm, soit 0,102 m et 0,002 m. La demi-étendue n’est pas à elle seule une incertitude complète."
      ]
    ],
    "Contradicteur": [
      [
        "Une série très dispersée révèle-t-elle forcément un biais ?",
        "Non. La dispersion décrit les variations des lectures ; un décalage constant peut affecter toutes les lectures sans changer leur dispersion."
      ]
    ],
    "Mentor": [
      [
        "Contrôle du modèle",
        "Refaites le calcul sans aide, vérifiez les unités et précisez une condition de validité. Distinguez données fictives, prédictions et mesures."
      ]
    ]
  },
  "maths-physicien": {
    "Professeur": [
      [
        "Pourquoi deux courbes peuvent-elles avoir la même pente moyenne ?",
        "La pente moyenne dépend des extrémités, pas de la forme intermédiaire. Une droite et une parabole peuvent partager ces extrémités."
      ]
    ],
    "Socrate": [
      [
        "Pour x=(1 m/s²)t², calculer la vitesse moyenne entre 2 et 4 s.",
        "Indice : identifiez les grandeurs, leurs unités et les hypothèses du modèle."
      ],
      [
        "Réponse commentée",
        "(16−4)/2=6 m/s. La vitesse instantanée à 4 s vaut 8 m/s."
      ]
    ],
    "Correcteur": [
      [
        "Calcul supplémentaire résolu",
        "Pour x=(1 m/s²)t², calculer la vitesse moyenne entre 2 et 4 s. (16−4)/2=6 m/s. La vitesse instantanée à 4 s vaut 8 m/s."
      ]
    ],
    "Contradicteur": [
      [
        "Pourquoi deux courbes peuvent-elles avoir la même pente moyenne ?",
        "La pente moyenne dépend des extrémités, pas de la forme intermédiaire. Une droite et une parabole peuvent partager ces extrémités."
      ]
    ],
    "Mentor": [
      [
        "Contrôle du modèle",
        "Refaites le calcul sans aide, vérifiez les unités et précisez une condition de validité. Distinguez données fictives, prédictions et mesures."
      ]
    ]
  },
  "referentiels": {
    "Professeur": [
      [
        "Un objet immobile peut-il avoir une vitesse non nulle ?",
        "Oui, dans un autre référentiel en translation. La vitesse dépend du repère choisi."
      ]
    ],
    "Socrate": [
      [
        "Avec origines confondues à t=0, xA=12 m, U=3 m/s et t=5 s, trouver xB.",
        "Indice : identifiez les grandeurs, leurs unités et les hypothèses du modèle."
      ],
      [
        "Réponse commentée",
        "xB=12−15=−3 m. Le signe indique le côté de l’origine B."
      ]
    ],
    "Correcteur": [
      [
        "Calcul supplémentaire résolu",
        "Avec origines confondues à t=0, xA=12 m, U=3 m/s et t=5 s, trouver xB. xB=12−15=−3 m. Le signe indique le côté de l’origine B."
      ]
    ],
    "Contradicteur": [
      [
        "Un objet immobile peut-il avoir une vitesse non nulle ?",
        "Oui, dans un autre référentiel en translation. La vitesse dépend du repère choisi."
      ]
    ],
    "Mentor": [
      [
        "Contrôle du modèle",
        "Refaites le calcul sans aide, vérifiez les unités et précisez une condition de validité. Distinguez données fictives, prédictions et mesures."
      ]
    ]
  },
  "vitesse-acceleration": {
    "Professeur": [
      [
        "Une accélération négative implique-t-elle un ralentissement ?",
        "Seulement si la vitesse est positive dans le repère choisi. Si la vitesse est négative, une accélération négative augmente sa norme."
      ]
    ],
    "Socrate": [
      [
        "v initiale=−2 m/s, a=−1 m/s² durant 3 s. Quelle vitesse finale ?",
        "Indice : identifiez les grandeurs, leurs unités et les hypothèses du modèle."
      ],
      [
        "Réponse commentée",
        "v=−5 m/s ; la norme augmente de 2 à 5 m/s."
      ]
    ],
    "Correcteur": [
      [
        "Calcul supplémentaire résolu",
        "v initiale=−2 m/s, a=−1 m/s² durant 3 s. Quelle vitesse finale ? v=−5 m/s ; la norme augmente de 2 à 5 m/s."
      ]
    ],
    "Contradicteur": [
      [
        "Une accélération négative implique-t-elle un ralentissement ?",
        "Seulement si la vitesse est positive dans le repère choisi. Si la vitesse est négative, une accélération négative augmente sa norme."
      ]
    ],
    "Mentor": [
      [
        "Contrôle du modèle",
        "Refaites le calcul sans aide, vérifiez les unités et précisez une condition de validité. Distinguez données fictives, prédictions et mesures."
      ]
    ]
  },
  "prevoir-mouvement": {
    "Professeur": [
      [
        "Pourquoi réserver une mesure pour tester le modèle ?",
        "Un ajustement peut bien reproduire les données utilisées sans prévoir correctement une nouvelle observation."
      ]
    ],
    "Socrate": [
      [
        "Le modèle x=(0,10 m/s²)t² prévoit quelle position à 5 s ? Si la mesure fictive vaut 2,42 m, quel résidu ?",
        "Indice : identifiez les grandeurs, leurs unités et les hypothèses du modèle."
      ],
      [
        "Réponse commentée",
        "Prévision 2,50 m ; résidu observation moins prévision = −0,08 m. Comparer aux incertitudes."
      ]
    ],
    "Correcteur": [
      [
        "Calcul supplémentaire résolu",
        "Le modèle x=(0,10 m/s²)t² prévoit quelle position à 5 s ? Si la mesure fictive vaut 2,42 m, quel résidu ? Prévision 2,50 m ; résidu observation moins prévision = −0,08 m. Comparer aux incertitudes."
      ]
    ],
    "Contradicteur": [
      [
        "Pourquoi réserver une mesure pour tester le modèle ?",
        "Un ajustement peut bien reproduire les données utilisées sans prévoir correctement une nouvelle observation."
      ]
    ],
    "Mentor": [
      [
        "Contrôle du modèle",
        "Refaites le calcul sans aide, vérifiez les unités et précisez une condition de validité. Distinguez données fictives, prédictions et mesures."
      ]
    ]
  },
  "forces": {
    "Professeur": [
      [
        "Une résultante nulle signifie-t-elle immobilité ?",
        "Dans un référentiel inertiel, elle implique une accélération nulle, donc une vitesse constante, éventuellement non nulle."
      ]
    ],
    "Socrate": [
      [
        "Un objet de 4 kg reçoit 9 N à droite et 5 N à gauche. Calculer a.",
        "Indice : identifiez les grandeurs, leurs unités et les hypothèses du modèle."
      ],
      [
        "Réponse commentée",
        "Résultante +4 N, donc a=+1 m/s²."
      ]
    ],
    "Correcteur": [
      [
        "Calcul supplémentaire résolu",
        "Un objet de 4 kg reçoit 9 N à droite et 5 N à gauche. Calculer a. Résultante +4 N, donc a=+1 m/s²."
      ]
    ],
    "Contradicteur": [
      [
        "Une résultante nulle signifie-t-elle immobilité ?",
        "Dans un référentiel inertiel, elle implique une accélération nulle, donc une vitesse constante, éventuellement non nulle."
      ]
    ],
    "Mentor": [
      [
        "Contrôle du modèle",
        "Refaites le calcul sans aide, vérifiez les unités et précisez une condition de validité. Distinguez données fictives, prédictions et mesures."
      ]
    ]
  },
  "energie": {
    "Professeur": [
      [
        "Un travail négatif arrête-t-il forcément un objet ?",
        "Il diminue l’énergie cinétique si le travail total est négatif. L’arrêt exige que cette diminution atteigne l’énergie initiale."
      ]
    ],
    "Socrate": [
      [
        "Une masse de 2 kg à 3 m/s subit un travail total de −5 J. Trouver sa vitesse finale.",
        "Indice : identifiez les grandeurs, leurs unités et les hypothèses du modèle."
      ],
      [
        "Réponse commentée",
        "K initiale=9 J, K finale=4 J, v=√(2K/m)=2 m/s."
      ]
    ],
    "Correcteur": [
      [
        "Calcul supplémentaire résolu",
        "Une masse de 2 kg à 3 m/s subit un travail total de −5 J. Trouver sa vitesse finale. K initiale=9 J, K finale=4 J, v=√(2K/m)=2 m/s."
      ]
    ],
    "Contradicteur": [
      [
        "Un travail négatif arrête-t-il forcément un objet ?",
        "Il diminue l’énergie cinétique si le travail total est négatif. L’arrêt exige que cette diminution atteigne l’énergie initiale."
      ]
    ],
    "Mentor": [
      [
        "Contrôle du modèle",
        "Refaites le calcul sans aide, vérifiez les unités et précisez une condition de validité. Distinguez données fictives, prédictions et mesures."
      ]
    ]
  },
  "ondes": {
    "Professeur": [
      [
        "Pourquoi doubler la fréquence ne double-t-il pas forcément la vitesse ?",
        "Dans un milieu où la vitesse reste constante, λ=v/f : la longueur d’onde est divisée par deux."
      ]
    ],
    "Socrate": [
      [
        "Une onde à 4 Hz se propage à 2 m/s. Calculer T et λ.",
        "Indice : identifiez les grandeurs, leurs unités et les hypothèses du modèle."
      ],
      [
        "Réponse commentée",
        "T=0,25 s et λ=0,50 m."
      ]
    ],
    "Correcteur": [
      [
        "Calcul supplémentaire résolu",
        "Une onde à 4 Hz se propage à 2 m/s. Calculer T et λ. T=0,25 s et λ=0,50 m."
      ]
    ],
    "Contradicteur": [
      [
        "Pourquoi doubler la fréquence ne double-t-il pas forcément la vitesse ?",
        "Dans un milieu où la vitesse reste constante, λ=v/f : la longueur d’onde est divisée par deux."
      ]
    ],
    "Mentor": [
      [
        "Contrôle du modèle",
        "Refaites le calcul sans aide, vérifiez les unités et précisez une condition de validité. Distinguez données fictives, prédictions et mesures."
      ]
    ]
  },
  "relativite": {
    "Professeur": [
      [
        "Pourquoi distinguer émission et réception ?",
        "La dilatation du temps compare les intervalles entre les mêmes événements dans deux référentiels ; la réception dépend aussi de la propagation des signaux."
      ]
    ],
    "Socrate": [
      [
        "À 0,60 c, deux émissions sont séparées de 16 s de temps propre. Quelle durée coordonnée extérieure ?",
        "Indice : identifiez les grandeurs, leurs unités et les hypothèses du modèle."
      ],
      [
        "Réponse commentée",
        "γ=1,25 ; Δt=20 s. Ce n’est pas nécessairement l’intervalle entre réceptions."
      ]
    ],
    "Correcteur": [
      [
        "Calcul supplémentaire résolu",
        "À 0,60 c, deux émissions sont séparées de 16 s de temps propre. Quelle durée coordonnée extérieure ? γ=1,25 ; Δt=20 s. Ce n’est pas nécessairement l’intervalle entre réceptions."
      ]
    ],
    "Contradicteur": [
      [
        "Pourquoi distinguer émission et réception ?",
        "La dilatation du temps compare les intervalles entre les mêmes événements dans deux référentiels ; la réception dépend aussi de la propagation des signaux."
      ]
    ],
    "Mentor": [
      [
        "Contrôle du modèle",
        "Refaites le calcul sans aide, vérifiez les unités et précisez une condition de validité. Distinguez données fictives, prédictions et mesures."
      ]
    ]
  }
});
Object.assign(editorialTutorAnswers, {
  "introduction-philosophie": {
    "Professeur": [
      [
        "Un fait suffit-il à justifier une obligation ?",
        "Le taux de fréquentation d’une bibliothèque ne suffit pas à justifier son financement : il faut une prémisse normative et examiner les autres besoins."
      ]
    ],
    "Socrate": [
      [
        "Deux quartiers reçoivent chacun dix places, mais l’un compte trois fois plus d’habitants. Est-ce juste ?",
        "Indice : identifiez le principe, les raisons et la portée de la conclusion."
      ],
      [
        "Réponse possible",
        "Cela dépend du critère : égalité entre quartiers, entre personnes ou priorité aux besoins. Défendre le critère avant de conclure."
      ]
    ],
    "Correcteur": [
      [
        "Critères de relecture",
        "Distinguer thèse et prémisses, justifier les inférences, examiner une objection et respecter le contexte du texte. Aucune note automatique."
      ]
    ],
    "Contradicteur": [
      [
        "Un fait suffit-il à justifier une obligation ?",
        "Le taux de fréquentation d’une bibliothèque ne suffit pas à justifier son financement : il faut une prémisse normative et examiner les autres besoins."
      ]
    ],
    "Mentor": [
      [
        "Approfondissement",
        "Revenez au texte ou à la notice citée dans la leçon. Distinguez la formulation de l’auteur, votre reconstruction et votre objection."
      ]
    ]
  },
  "socrate": {
    "Professeur": [
      [
        "Une contradiction réfute-t-elle nécessairement la première affirmation ?",
        "Non : si plusieurs engagements sont incompatibles, il faut déterminer lequel réviser et pourquoi."
      ]
    ],
    "Socrate": [
      [
        "Si une personne accepte une exception à sa règle universelle, que faut-il lui demander ?",
        "Indice : identifiez le principe, les raisons et la portée de la conclusion."
      ],
      [
        "Réponse possible",
        "De préciser la règle révisée et de la tester sur un nouveau cas, sans lui imposer une réponse."
      ]
    ],
    "Correcteur": [
      [
        "Critères de relecture",
        "Distinguer thèse et prémisses, justifier les inférences, examiner une objection et respecter le contexte du texte. Aucune note automatique."
      ]
    ],
    "Contradicteur": [
      [
        "Une contradiction réfute-t-elle nécessairement la première affirmation ?",
        "Non : si plusieurs engagements sont incompatibles, il faut déterminer lequel réviser et pourquoi."
      ]
    ],
    "Mentor": [
      [
        "Approfondissement",
        "Revenez au texte ou à la notice citée dans la leçon. Distinguez la formulation de l’auteur, votre reconstruction et votre objection."
      ]
    ]
  },
  "confucius": {
    "Professeur": [
      [
        "Pourquoi associer étude et réflexion ?",
        "Dans les Entretiens 2.15, le rapprochement des deux activités invite à éviter aussi bien l’accumulation sans examen que la réflexion sans apprentissage."
      ]
    ],
    "Socrate": [
      [
        "Comment étudier une règle de débat sans la mémoriser mécaniquement ?",
        "Indice : identifiez le principe, les raisons et la portée de la conclusion."
      ],
      [
        "Réponse possible",
        "Comparer deux échanges, repérer un conflit entre règles et justifier une décision à partir des exemples."
      ]
    ],
    "Correcteur": [
      [
        "Critères de relecture",
        "Distinguer thèse et prémisses, justifier les inférences, examiner une objection et respecter le contexte du texte. Aucune note automatique."
      ]
    ],
    "Contradicteur": [
      [
        "Pourquoi associer étude et réflexion ?",
        "Dans les Entretiens 2.15, le rapprochement des deux activités invite à éviter aussi bien l’accumulation sans examen que la réflexion sans apprentissage."
      ]
    ],
    "Mentor": [
      [
        "Approfondissement",
        "Revenez au texte ou à la notice citée dans la leçon. Distinguez la formulation de l’auteur, votre reconstruction et votre objection."
      ]
    ]
  },
  "conditions": {
    "Professeur": [
      [
        "Que change une analyse des conditions ?",
        "Elle déplace la question vers les dépendances d’apparition et de cessation. Une analogie moderne ne constitue pas une traduction exhaustive du texte bouddhique."
      ]
    ],
    "Socrate": [
      [
        "Une rumeur cesse après une clarification : a-t-on identifié sa cause unique ?",
        "Indice : identifiez le principe, les raisons et la portée de la conclusion."
      ],
      [
        "Réponse possible",
        "Non. La clarification peut modifier une condition de circulation ; d’autres facteurs restent possibles."
      ]
    ],
    "Correcteur": [
      [
        "Critères de relecture",
        "Distinguer thèse et prémisses, justifier les inférences, examiner une objection et respecter le contexte du texte. Aucune note automatique."
      ]
    ],
    "Contradicteur": [
      [
        "Que change une analyse des conditions ?",
        "Elle déplace la question vers les dépendances d’apparition et de cessation. Une analogie moderne ne constitue pas une traduction exhaustive du texte bouddhique."
      ]
    ],
    "Mentor": [
      [
        "Approfondissement",
        "Revenez au texte ou à la notice citée dans la leçon. Distinguez la formulation de l’auteur, votre reconstruction et votre objection."
      ]
    ]
  },
  "aristote-raisonnement": {
    "Professeur": [
      [
        "Une conclusion vraie rend-elle un syllogisme valide ?",
        "Non. La validité exige que la conclusion ne puisse être fausse lorsque les prémisses sont vraies."
      ]
    ],
    "Socrate": [
      [
        "Tous les chats sont des mammifères ; tous les chiens sont des mammifères ; donc tous les chiens sont des chats. Où est l’erreur ?",
        "Indice : identifiez le principe, les raisons et la portée de la conclusion."
      ],
      [
        "Réponse possible",
        "Le terme moyen mammifères ne permet pas de relier ainsi les deux classes. Les prémisses vraies n’empêchent pas la conclusion fausse."
      ]
    ],
    "Correcteur": [
      [
        "Critères de relecture",
        "Distinguer thèse et prémisses, justifier les inférences, examiner une objection et respecter le contexte du texte. Aucune note automatique."
      ]
    ],
    "Contradicteur": [
      [
        "Une conclusion vraie rend-elle un syllogisme valide ?",
        "Non. La validité exige que la conclusion ne puisse être fausse lorsque les prémisses sont vraies."
      ]
    ],
    "Mentor": [
      [
        "Approfondissement",
        "Revenez au texte ou à la notice citée dans la leçon. Distinguez la formulation de l’auteur, votre reconstruction et votre objection."
      ]
    ]
  },
  "doute-argumentation": {
    "Professeur": [
      [
        "Pourquoi trois réussites ne prouvent-elles pas une garantie universelle ?",
        "Un petit ensemble de cas favorables ne suffit pas ; préparation et soutien peuvent expliquer les résultats."
      ]
    ],
    "Socrate": [
      [
        "Comment renforcer une conclusion sur une méthode d’apprentissage ?",
        "Indice : identifiez le principe, les raisons et la portée de la conclusion."
      ],
      [
        "Réponse possible",
        "Comparer des groupes et documenter leur préparation, les conditions d’étude et les résultats, sans promettre une réussite universelle."
      ]
    ],
    "Correcteur": [
      [
        "Critères de relecture",
        "Distinguer thèse et prémisses, justifier les inférences, examiner une objection et respecter le contexte du texte. Aucune note automatique."
      ]
    ],
    "Contradicteur": [
      [
        "Pourquoi trois réussites ne prouvent-elles pas une garantie universelle ?",
        "Un petit ensemble de cas favorables ne suffit pas ; préparation et soutien peuvent expliquer les résultats."
      ]
    ],
    "Mentor": [
      [
        "Approfondissement",
        "Revenez au texte ou à la notice citée dans la leçon. Distinguez la formulation de l’auteur, votre reconstruction et votre objection."
      ]
    ]
  },
  "aristote": {
    "Professeur": [
      [
        "La vertu du juste milieu est-elle une moyenne numérique ?",
        "Non : le jugement porte sur la situation, les risques et la fin de l’action."
      ]
    ],
    "Socrate": [
      [
        "Un entraînement répété suffit-il à former le courage ?",
        "Indice : identifiez le principe, les raisons et la portée de la conclusion."
      ],
      [
        "Réponse possible",
        "Il peut préparer des réactions, mais il faut aussi apprendre à distinguer le risque justifié de la témérité."
      ]
    ],
    "Correcteur": [
      [
        "Critères de relecture",
        "Distinguer thèse et prémisses, justifier les inférences, examiner une objection et respecter le contexte du texte. Aucune note automatique."
      ]
    ],
    "Contradicteur": [
      [
        "La vertu du juste milieu est-elle une moyenne numérique ?",
        "Non : le jugement porte sur la situation, les risques et la fin de l’action."
      ]
    ],
    "Mentor": [
      [
        "Approfondissement",
        "Revenez au texte ou à la notice citée dans la leçon. Distinguez la formulation de l’auteur, votre reconstruction et votre objection."
      ]
    ]
  },
  "descartes": {
    "Professeur": [
      [
        "Douter d’une perception revient-il à la déclarer fausse ?",
        "Non : suspendre son assentiment ne revient pas à affirmer la négation."
      ]
    ],
    "Socrate": [
      [
        "Que reste-t-il certain dans l’exemple d’une perception trompeuse ?",
        "Indice : identifiez le principe, les raisons et la portée de la conclusion."
      ],
      [
        "Réponse possible",
        "L’acte présent de penser, dans la démarche du cours ; cela ne garantit pas la vérité du contenu perçu."
      ]
    ],
    "Correcteur": [
      [
        "Critères de relecture",
        "Distinguer thèse et prémisses, justifier les inférences, examiner une objection et respecter le contexte du texte. Aucune note automatique."
      ]
    ],
    "Contradicteur": [
      [
        "Douter d’une perception revient-il à la déclarer fausse ?",
        "Non : suspendre son assentiment ne revient pas à affirmer la négation."
      ]
    ],
    "Mentor": [
      [
        "Approfondissement",
        "Revenez au texte ou à la notice citée dans la leçon. Distinguez la formulation de l’auteur, votre reconstruction et votre objection."
      ]
    ]
  },
  "kant": {
    "Professeur": [
      [
        "Pourquoi préciser la maxime plutôt que le geste ?",
        "La maxime exprime la circonstance, l’action et sa fin ; deux gestes semblables peuvent répondre à des règles différentes."
      ]
    ],
    "Socrate": [
      [
        "Puis-je promettre sans intention de tenir ma parole pour obtenir un avantage ?",
        "Indice : identifiez le principe, les raisons et la portée de la conclusion."
      ],
      [
        "Réponse possible",
        "Dans l’analyse kantienne du cours, généraliser cette maxime compromet la confiance dont dépend la fausse promesse. Il faut distinguer cette justification d’un simple calcul d’avantages."
      ]
    ],
    "Correcteur": [
      [
        "Critères de relecture",
        "Distinguer thèse et prémisses, justifier les inférences, examiner une objection et respecter le contexte du texte. Aucune note automatique."
      ]
    ],
    "Contradicteur": [
      [
        "Pourquoi préciser la maxime plutôt que le geste ?",
        "La maxime exprime la circonstance, l’action et sa fin ; deux gestes semblables peuvent répondre à des règles différentes."
      ]
    ],
    "Mentor": [
      [
        "Approfondissement",
        "Revenez au texte ou à la notice citée dans la leçon. Distinguez la formulation de l’auteur, votre reconstruction et votre objection."
      ]
    ]
  },
  "nietzsche": {
    "Professeur": [
      [
        "Une origine historique suffit-elle à invalider une valeur ?",
        "Non : expliquer sa formation et juger sa validité sont deux démarches distinctes."
      ]
    ],
    "Socrate": [
      [
        "Une règle d’endurance est née dans un contexte dangereux. Faut-il la conserver aujourd’hui ?",
        "Indice : identifiez le principe, les raisons et la portée de la conclusion."
      ],
      [
        "Réponse possible",
        "Il faut examiner ses fonctions actuelles et défendre un critère d’évaluation ; son origine seule ne tranche pas."
      ]
    ],
    "Correcteur": [
      [
        "Critères de relecture",
        "Distinguer thèse et prémisses, justifier les inférences, examiner une objection et respecter le contexte du texte. Aucune note automatique."
      ]
    ],
    "Contradicteur": [
      [
        "Une origine historique suffit-elle à invalider une valeur ?",
        "Non : expliquer sa formation et juger sa validité sont deux démarches distinctes."
      ]
    ],
    "Mentor": [
      [
        "Approfondissement",
        "Revenez au texte ou à la notice citée dans la leçon. Distinguez la formulation de l’auteur, votre reconstruction et votre objection."
      ]
    ]
  }
});
Object.assign(editorialTutorAnswers, {
  "intro-litterature": {
    "Professeur": [
      [
        "Une transcription conserve-t-elle toute une performance ?",
        "Elle fixe une version verbale mais peut perdre rythme, gestes et réactions du public."
      ]
    ],
    "Socrate": [
      [
        "Comment comparer deux versions orales d’un récit ?",
        "Indice : repérez la voix, la forme et les indices effectivement présents dans le passage."
      ],
      [
        "Réponse possible",
        "Relever les variantes, leur contexte et leurs effets sur l’auditoire, sans présumer que l’une est fautive."
      ]
    ],
    "Correcteur": [
      [
        "Exemple de commentaire",
        "Relever les variantes, leur contexte et leurs effets sur l’auditoire, sans présumer que l’une est fautive. Oui : la situation de performance peut expliquer une variation pertinente."
      ]
    ],
    "Contradicteur": [
      [
        "Une variante peut-elle être un choix de création plutôt qu’une erreur ?",
        "Oui : la situation de performance peut expliquer une variation pertinente."
      ]
    ],
    "Mentor": [
      [
        "Lecture autonome",
        "Relisez le passage indiqué dans le dossier, relevez deux indices précis et rédigez une interprétation puis une lecture concurrente."
      ]
    ]
  },
  "genres-litteraires": {
    "Professeur": [
      [
        "Une épopée doit-elle être classée uniquement comme récit ?",
        "Non : narration et versification peuvent coexister. Les catégories décrivent des conventions, pas des essences."
      ]
    ],
    "Socrate": [
      [
        "Dans « La porte s’ouvrit ; Lina entra », quels indices signalent un récit ?",
        "Indice : repérez la voix, la forme et les indices effectivement présents dans le passage."
      ],
      [
        "Réponse possible",
        "Deux événements successifs sont organisés par une voix narrative."
      ]
    ],
    "Correcteur": [
      [
        "Exemple de commentaire",
        "Deux événements successifs sont organisés par une voix narrative. Non : examiner aussi rythme, images, usages et conventions historiques."
      ]
    ],
    "Contradicteur": [
      [
        "La présence de vers suffit-elle à définir un poème ?",
        "Non : examiner aussi rythme, images, usages et conventions historiques."
      ]
    ],
    "Mentor": [
      [
        "Lecture autonome",
        "Relisez le passage indiqué dans le dossier, relevez deux indices précis et rédigez une interprétation puis une lecture concurrente."
      ]
    ]
  },
  "commentaire-litteraire": {
    "Professeur": [
      [
        "Comment passer d’un procédé à une interprétation ?",
        "Nommer le procédé, citer un indice précis, puis expliquer son effet dans le passage."
      ]
    ],
    "Socrate": [
      [
        "Dans l’exemple de la maison qui attend, que suggère la lampe éteinte ?",
        "Indice : repérez la voix, la forme et les indices effectivement présents dans le passage."
      ],
      [
        "Réponse possible",
        "Elle peut suggérer une absence ; la personnification et la répétition temporelle soutiennent cette lecture."
      ]
    ],
    "Correcteur": [
      [
        "Exemple de commentaire",
        "Elle peut suggérer une absence ; la personnification et la répétition temporelle soutiennent cette lecture. Non. Le texte permet une hypothèse d’absence sans établir sa cause."
      ]
    ],
    "Contradicteur": [
      [
        "La lampe éteinte prouve-t-elle un deuil ?",
        "Non. Le texte permet une hypothèse d’absence sans établir sa cause."
      ]
    ],
    "Mentor": [
      [
        "Lecture autonome",
        "Relisez le passage indiqué dans le dossier, relevez deux indices précis et rédigez une interprétation puis une lecture concurrente."
      ]
    ]
  },
  "odyssee": {
    "Professeur": [
      [
        "Pourquoi le faux nom agit-il sur l’intrigue ?",
        "Les voisins interprètent Personne autrement que le public informé de la ruse. Cette asymétrie rend leur réponse inefficace."
      ]
    ],
    "Socrate": [
      [
        "Que changerait un récit limité au savoir des voisins ?",
        "Indice : repérez la voix, la forme et les indices effectivement présents dans le passage."
      ],
      [
        "Réponse possible",
        "Le lecteur pourrait partager leur erreur et ne comprendre la ruse que plus tard."
      ]
    ],
    "Correcteur": [
      [
        "Exemple de commentaire",
        "Le lecteur pourrait partager leur erreur et ne comprendre la ruse que plus tard. Le récit rétrospectif lui permet de sélectionner les événements ; cela invite à examiner son autoportrait sans présumer un mensonge."
      ]
    ],
    "Contradicteur": [
      [
        "Ulysse narrateur est-il un témoin parfaitement neutre ?",
        "Le récit rétrospectif lui permet de sélectionner les événements ; cela invite à examiner son autoportrait sans présumer un mensonge."
      ]
    ],
    "Mentor": [
      [
        "Lecture autonome",
        "Relisez le passage indiqué dans le dossier, relevez deux indices précis et rédigez une interprétation puis une lecture concurrente."
      ]
    ]
  },
  "fable": {
    "Professeur": [
      [
        "Pourquoi les réponses de l’Agneau ne le sauvent-elles pas ?",
        "Le Loup change les griefs après chaque réfutation et contrôle l’issue du dialogue."
      ]
    ],
    "Socrate": [
      [
        "Quel effet produit la morale placée avant le récit ?",
        "Indice : repérez la voix, la forme et les indices effectivement présents dans le passage."
      ],
      [
        "Réponse possible",
        "Elle oriente la lecture vers le mécanisme de domination plutôt que vers la seule surprise finale."
      ]
    ],
    "Correcteur": [
      [
        "Exemple de commentaire",
        "Elle oriente la lecture vers le mécanisme de domination plutôt que vers la seule surprise finale. Non : leur efficacité pratique découle du rapport de force, malgré leurs défauts."
      ]
    ],
    "Contradicteur": [
      [
        "La fable affirme-t-elle que les arguments du Loup sont logiquement meilleurs ?",
        "Non : leur efficacité pratique découle du rapport de force, malgré leurs défauts."
      ]
    ],
    "Mentor": [
      [
        "Lecture autonome",
        "Relisez le passage indiqué dans le dossier, relevez deux indices précis et rédigez une interprétation puis une lecture concurrente."
      ]
    ]
  },
  "achebe": {
    "Professeur": [
      [
        "Pourquoi la réduction finale est-elle perceptible ?",
        "Le lecteur a parcouru une histoire longue et complexe avant de découvrir le projet de récit du commissaire."
      ]
    ],
    "Socrate": [
      [
        "Comment analyser un rapport fictif qui réduit un conflit à un incident ?",
        "Indice : repérez la voix, la forme et les indices effectivement présents dans le passage."
      ],
      [
        "Réponse possible",
        "Comparer les motifs, les voix et les événements retenus ou supprimés dans les deux versions."
      ]
    ],
    "Correcteur": [
      [
        "Exemple de commentaire",
        "Comparer les motifs, les voix et les événements retenus ou supprimés dans les deux versions. Non : il faut distinguer construction romanesque, contexte historique et enquête ethnographique."
      ]
    ],
    "Contradicteur": [
      [
        "Le roman constitue-t-il une description exhaustive de la société igbo ?",
        "Non : il faut distinguer construction romanesque, contexte historique et enquête ethnographique."
      ]
    ],
    "Mentor": [
      [
        "Lecture autonome",
        "Relisez le passage indiqué dans le dossier, relevez deux indices précis et rédigez une interprétation puis une lecture concurrente."
      ]
    ]
  },
  "tragedie": {
    "Professeur": [
      [
        "Comment le dialogue dramatise-t-il un conflit de normes ?",
        "L’interrogatoire passe de la reconnaissance du geste à la justification de l’autorité invoquée."
      ]
    ],
    "Socrate": [
      [
        "Que faut-il analyser après avoir identifié les positions de Créon et d’Antigone ?",
        "Indice : repérez la voix, la forme et les indices effectivement présents dans le passage."
      ],
      [
        "Réponse possible",
        "Les tours de parole, les questions et les réponses qui rendent leur opposition perceptible."
      ]
    ],
    "Correcteur": [
      [
        "Exemple de commentaire",
        "Les tours de parole, les questions et les réponses qui rendent leur opposition perceptible. Non : un commentaire littéraire doit expliquer comment la scène construit le conflit."
      ]
    ],
    "Contradicteur": [
      [
        "Suffit-il de décider qui a raison ?",
        "Non : un commentaire littéraire doit expliquer comment la scène construit le conflit."
      ]
    ],
    "Mentor": [
      [
        "Lecture autonome",
        "Relisez le passage indiqué dans le dossier, relevez deux indices précis et rédigez une interprétation puis une lecture concurrente."
      ]
    ]
  },
  "heian": {
    "Professeur": [
      [
        "Pourquoi situer la voix qui décrit un rite de cour ?",
        "Le genre, le milieu et le destinataire orientent la sélection des détails."
      ]
    ],
    "Socrate": [
      [
        "Comment commenter un détail vestimentaire dans un texte de cour ?",
        "Indice : repérez la voix, la forme et les indices effectivement présents dans le passage."
      ],
      [
        "Réponse possible",
        "Identifier le passage, la voix et la fonction du détail avant de proposer une interprétation."
      ]
    ],
    "Correcteur": [
      [
        "Exemple de commentaire",
        "Identifier le passage, la voix et la fonction du détail avant de proposer une interprétation. Non, sans documents concernant d’autres milieux."
      ]
    ],
    "Contradicteur": [
      [
        "Peut-on généraliser ce détail à tout le Japon de Heian ?",
        "Non, sans documents concernant d’autres milieux."
      ]
    ],
    "Mentor": [
      [
        "Lecture autonome",
        "Relisez le passage indiqué dans le dossier, relevez deux indices précis et rédigez une interprétation puis une lecture concurrente."
      ]
    ]
  }
});
Object.assign(editorialTutorAnswers, {
  "methodes": {
    "Professeur": [
      [
        "Pourquoi le tirage au sort ne garantit-il pas deux groupes identiques ?",
        "Il équilibre les différences initiales en moyenne sur les répétitions possibles du tirage, mais un échantillon particulier peut rester déséquilibré. [1]"
      ]
    ],
    "Socrate": [
      [
        "Des étudiants dormant davantage réussissent mieux. Quelle troisième variable envisager ?",
        "Indice : cherchez un facteur susceptible d’influencer le sommeil et les résultats."
      ],
      [
        "Réponse possible",
        "La charge de travail peut réduire le sommeil et affecter les performances. Cette hypothèse doit être testée."
      ]
    ],
    "Correcteur": [
      [
        "Protocole fictif",
        "Répartir des volontaires aléatoirement entre deux niveaux de bruit non nocifs, conserver durée et tâche identiques, mesurer les cibles repérées et rapporter l’incertitude."
      ]
    ],
    "Contradicteur": [
      [
        "Une expérience sur une tâche d’attention démontre-t-elle un effet sur toutes les notes ?",
        "Non : la généralisation dépend de la population, de la tâche et du contexte."
      ]
    ],
    "Mentor": [
      [
        "Lecture critique",
        "Dans OpenStax §2.3 [1], distinguer association, manipulation et affectation aléatoire."
      ]
    ]
  },
  "perception": {
    "Professeur": [
      [
        "Pourquoi conserver le symbole central ?",
        "Pour isoler la contribution du contexte plutôt que confondre deux modifications du stimulus."
      ]
    ],
    "Socrate": [
      [
        "Si 16 sur 20 choisissent la lettre en contexte alphabétique et 5 sur 20 en contexte numérique, quel écart observe-t-on ?",
        "Indice : convertir les deux proportions en pourcentages. Données fictives."
      ],
      [
        "Réponse",
        "80 % contre 25 %, soit 55 points. Si les mêmes personnes répondent deux fois, les réponses individuelles appariées sont nécessaires à une analyse statistique adaptée."
      ]
    ],
    "Correcteur": [
      [
        "Protocole",
        "Croiser contexte et consigne neutre ou suggestive, contrebalancer l’ordre et conserver le signal."
      ]
    ],
    "Contradicteur": [
      [
        "Une réponse différente prouve-t-elle une perception différente ?",
        "Non : la consigne peut modifier la décision rapportée sans modifier l’expérience perceptive."
      ]
    ],
    "Mentor": [
      [
        "Transfert",
        "Imaginer un son ambigu dans deux contextes et préciser comment garder le signal acoustique identique."
      ]
    ]
  },
  "memoire": {
    "Professeur": [
      [
        "Pourquoi tester après un délai ?",
        "La facilité immédiate et la rétention différée ne mesurent pas la même chose. L’étude de Karpicke et Roediger [1] porte sur un matériel et un protocole déterminés."
      ]
    ],
    "Socrate": [
      [
        "Dans un exercice fictif, 9 mots sur 12 contre 6 sur 12 : quel écart ?",
        "Indice : soustraire les proportions avant de multiplier par 100."
      ],
      [
        "Réponse",
        "75 % contre 50 %, soit 25 points de pourcentage. Cela ne suffit pas à estimer un effet général."
      ]
    ],
    "Correcteur": [
      [
        "Comparaison contrôlée",
        "Alterner l’attribution de listes comparables aux stratégies, égaliser le temps et utiliser le même test différé."
      ]
    ],
    "Contradicteur": [
      [
        "Le rappel actif dispense-t-il de comprendre un texte ?",
        "Non. Le résultat sur des paires de mots ne démontre pas à lui seul un bénéfice identique pour toutes les tâches complexes."
      ]
    ],
    "Mentor": [
      [
        "Lecture",
        "Lire le résumé de Karpicke et Roediger (2008) [1] et distinguer matériel, entraînement et test final."
      ]
    ]
  },
  "emotions": {
    "Professeur": [
      [
        "Pourquoi une fréquence cardiaque élevée est-elle un indice non spécifique ?",
        "Elle peut accompagner un effort, une inquiétude ou un enthousiasme ; le contexte et le vécu rapporté complètent la mesure."
      ]
    ],
    "Socrate": [
      [
        "Deux volontaires ont le même pouls avant une présentation. Éprouvent-ils la même émotion ?",
        "Indice : distinguer mesure corporelle et expérience déclarée."
      ],
      [
        "Réponse possible",
        "Non nécessairement. Une autoévaluation et les circonstances aident à examiner les interprétations concurrentes."
      ]
    ],
    "Correcteur": [
      [
        "Protocole fictif",
        "Comparer deux situations consenties, relever le pouls et une autoévaluation, sans inférer un diagnostic individuel."
      ]
    ],
    "Contradicteur": [
      [
        "Une autoévaluation est-elle une mesure directe de tous les processus émotionnels ?",
        "Non : elle renseigne sur le vécu rapporté, avec des limites de formulation et de contexte."
      ]
    ],
    "Mentor": [
      [
        "Lecture",
        "Comparer les composantes et théories de l’émotion dans OpenStax §10.4 [1]."
      ]
    ]
  },
  "sociale": {
    "Professeur": [
      [
        "Pourquoi distinguer influence normative et informationnelle ?",
        "Une même réponse conforme peut refléter la recherche d’acceptation ou la confiance dans les informations du groupe."
      ]
    ],
    "Socrate": [
      [
        "Dans un exercice fictif, 60 % se conforment en public et 30 % anonymement. Que suggère cet écart ?",
        "Indice : examiner ce que change la visibilité de la réponse."
      ],
      [
        "Réponse",
        "30 points de différence, compatibles avec une influence normative, sans démontrer qu’elle est l’unique mécanisme."
      ]
    ],
    "Correcteur": [
      [
        "Protocole",
        "Comparer réponses publiques et anonymes avec difficulté, temps et avis du groupe identiques ; recueillir aussi la confiance accordée au groupe."
      ]
    ],
    "Contradicteur": [
      [
        "L’anonymat supprime-t-il toute influence sociale ?",
        "Non : une personne peut encore juger l’information du groupe fiable."
      ]
    ],
    "Mentor": [
      [
        "Lecture",
        "Dans la référence OpenStax/CUNY [1], relever les critères distinguant les deux formes d’influence."
      ]
    ]
  }
});
Object.assign(editorialTutorAnswers, {
  "arbitrages": {
    "Professeur": [
      [
        "Pourquoi ne pas additionner toutes les options sacrifiées ?",
        "Si elles sont mutuellement exclusives, le coût d’opportunité est la valeur de la meilleure alternative réalisable."
      ]
    ],
    "Socrate": [
      [
        "Tutorat 22 €, traduction 18 €, saisie 12 €. Le tutorat coûte 5 € de trajet. Quel choix monétaire ?",
        "Indice : précisez les hypothèses, les unités et la base de comparaison."
      ],
      [
        "Réponse commentée",
        "Tutorat net 17 €, traduction 18 € : choisir la traduction. Le coût d’opportunité de ce choix est 17 €."
      ]
    ],
    "Correcteur": [
      [
        "Exercice résolu",
        "Tutorat 22 €, traduction 18 €, saisie 12 €. Le tutorat coûte 5 € de trajet. Quel choix monétaire ? Tutorat net 17 €, traduction 18 € : choisir la traduction. Le coût d’opportunité de ce choix est 17 €."
      ]
    ],
    "Contradicteur": [
      [
        "Le meilleur choix monétaire est-il nécessairement le meilleur choix personnel ?",
        "Non : formation, fatigue et temps de trajet peuvent modifier le critère."
      ]
    ],
    "Mentor": [
      [
        "Approfondissement",
        "Refaites le calcul avec une hypothèse différente, puis identifiez les données nécessaires pour appliquer ce modèle à une situation réelle. Consultez la référence de la leçon."
      ]
    ]
  },
  "equilibre": {
    "Professeur": [
      [
        "Pourquoi distinguer déplacement et mouvement sur une courbe ?",
        "Une variation du prix seul modifie la quantité le long de la courbe ; un changement des autres déterminants peut déplacer la courbe."
      ]
    ],
    "Socrate": [
      [
        "Qd=28−2P et Qs=2P. Trouver l’équilibre.",
        "Indice : précisez les hypothèses, les unités et la base de comparaison."
      ],
      [
        "Réponse commentée",
        "28=4P, donc P=7 et Q=14. Exemple fictif."
      ]
    ],
    "Correcteur": [
      [
        "Exercice résolu",
        "Qd=28−2P et Qs=2P. Trouver l’équilibre. 28=4P, donc P=7 et Q=14. Exemple fictif."
      ]
    ],
    "Contradicteur": [
      [
        "Un équilibre est-il nécessairement équitable ?",
        "Non : l’égalité des quantités offertes et demandées ne renseigne pas à elle seule sur la répartition des bénéfices."
      ]
    ],
    "Mentor": [
      [
        "Approfondissement",
        "Refaites le calcul avec une hypothèse différente, puis identifiez les données nécessaires pour appliquer ce modèle à une situation réelle. Consultez la référence de la leçon."
      ]
    ]
  },
  "institutions": {
    "Professeur": [
      [
        "Pourquoi mesurer les coûts d’accès ?",
        "Un prix officiel ne décrit pas les délais, les démarches ou les demandes non satisfaites."
      ]
    ],
    "Socrate": [
      [
        "Dans le modèle initial Qd=20−2P et Qs=2P, un plafond de 3 est appliqué. Calculer l’excès de demande.",
        "Indice : précisez les hypothèses, les unités et la base de comparaison."
      ],
      [
        "Réponse commentée",
        "Qd=14, Qs=6, excès de demande=8 unités, sous les hypothèses du modèle."
      ]
    ],
    "Correcteur": [
      [
        "Exercice résolu",
        "Dans le modèle initial Qd=20−2P et Qs=2P, un plafond de 3 est appliqué. Calculer l’excès de demande. Qd=14, Qs=6, excès de demande=8 unités, sous les hypothèses du modèle."
      ]
    ],
    "Contradicteur": [
      [
        "Une pénurie suffit-elle à condamner toute règle de prix ?",
        "Non : l’évaluation exige des critères explicites, des données sur l’accès et une comparaison des alternatives."
      ]
    ],
    "Mentor": [
      [
        "Approfondissement",
        "Refaites le calcul avec une hypothèse différente, puis identifiez les données nécessaires pour appliquer ce modèle à une situation réelle. Consultez la référence de la leçon."
      ]
    ]
  },
  "monnaie": {
    "Professeur": [
      [
        "Pourquoi une hausse de prix de 25 % ne réduit-elle pas le pouvoir d’achat de 25 % ?",
        "À montant nominal constant, le pouvoir d’achat varie comme l’inverse du prix : 1/1,25=0,8."
      ]
    ],
    "Socrate": [
      [
        "Un panier passe de 60 à 72 €. Avec 360 €, combien de paniers avant et après ?",
        "Indice : précisez les hypothèses, les unités et la base de comparaison."
      ],
      [
        "Réponse commentée",
        "6 puis 5 paniers : baisse de 1/6, soit environ 16,7 %, pour une hausse du prix de 20 %."
      ]
    ],
    "Correcteur": [
      [
        "Exercice résolu",
        "Un panier passe de 60 à 72 €. Avec 360 €, combien de paniers avant et après ? 6 puis 5 paniers : baisse de 1/6, soit environ 16,7 %, pour une hausse du prix de 20 %."
      ]
    ],
    "Contradicteur": [
      [
        "Le prix d’un seul produit mesure-t-il l’inflation générale ?",
        "Non : il faut un ensemble de biens et services pondérés selon une méthode explicite."
      ]
    ],
    "Mentor": [
      [
        "Approfondissement",
        "Refaites le calcul avec une hypothèse différente, puis identifiez les données nécessaires pour appliquer ce modèle à une situation réelle. Consultez la référence de la leçon."
      ]
    ]
  },
  "elasticite": {
    "Professeur": [
      [
        "Pourquoi utiliser le point milieu ?",
        "Les moyennes des deux observations donnent les mêmes bases de comparaison dans les deux sens."
      ]
    ],
    "Socrate": [
      [
        "Prix de 10 à 12, quantité de 100 à 80. Calculer élasticité et recettes.",
        "Indice : précisez les hypothèses, les unités et la base de comparaison."
      ],
      [
        "Réponse commentée",
        "Élasticité signée = (−20/90)/(2/11)≈−1,22. Recettes : 1000 puis 960."
      ]
    ],
    "Correcteur": [
      [
        "Exercice résolu",
        "Prix de 10 à 12, quantité de 100 à 80. Calculer élasticité et recettes. Élasticité signée = (−20/90)/(2/11)≈−1,22. Recettes : 1000 puis 960."
      ]
    ],
    "Contradicteur": [
      [
        "Deux observations suffisent-elles à isoler l’effet causal du prix ?",
        "Non : horaires, clientèle et autres facteurs peuvent aussi changer."
      ]
    ],
    "Mentor": [
      [
        "Approfondissement",
        "Refaites le calcul avec une hypothèse différente, puis identifiez les données nécessaires pour appliquer ce modèle à une situation réelle. Consultez la référence de la leçon."
      ]
    ]
  },
  "crises": {
    "Professeur": [
      [
        "Comment distinguer liquidité et solvabilité ?",
        "La liquidité concerne les paiements à échéance ; la solvabilité dépend de la valeur des actifs et des engagements."
      ]
    ],
    "Socrate": [
      [
        "Banque fictive : caisse 15, prêts évalués à 85, engagements 90, retraits immédiats 25. Quel diagnostic ?",
        "Indice : précisez les hypothèses, les unités et la base de comparaison."
      ],
      [
        "Réponse commentée",
        "Déficit immédiat de caisse de 10 avant financement ou vente d’actifs ; actifs estimés 100, supérieurs aux engagements de 90."
      ]
    ],
    "Correcteur": [
      [
        "Exercice résolu",
        "Banque fictive : caisse 15, prêts évalués à 85, engagements 90, retraits immédiats 25. Quel diagnostic ? Déficit immédiat de caisse de 10 avant financement ou vente d’actifs ; actifs estimés 100, supérieurs aux engagements de 90."
      ]
    ],
    "Contradicteur": [
      [
        "Une banque solvable peut-elle manquer de liquidité ?",
        "Oui : des actifs remboursables plus tard ne permettent pas nécessairement de payer maintenant."
      ]
    ],
    "Mentor": [
      [
        "Approfondissement",
        "Refaites le calcul avec une hypothèse différente, puis identifiez les données nécessaires pour appliquer ce modèle à une situation réelle. Consultez la référence de la leçon."
      ]
    ]
  }
});
const literatureTutorAnswers = {
  "intro-litterature": {
    "Professeur": [
      [
        "Distinguer performance et transcription",
        "Une transcription conserve des mots mais peut perdre voix, gestes et interaction."
      ]
    ],
    "Socrate": [
      [
        "Une œuvre orale est-elle nécessairement improvisée ?",
        "Formulez votre réponse avant de consulter la piste."
      ],
      [
        "Piste",
        "Non : mémorisation et variation peuvent coexister."
      ]
    ],
    "Examinateur": [
      [
        "Distinguer performance et transcription",
        "Répondez sans consulter le cours."
      ],
      [
        "Réponse attendue",
        "Une transcription conserve des mots mais peut perdre voix, gestes et interaction."
      ]
    ],
    "Directeur de mémoire": [
      [
        "Comparer deux versions d’un conte",
        "Identifier provenance, collecteur et conditions de performance. Formulez une question délimitée et un plan."
      ]
    ],
    "Correcteur": [
      [
        "Critère de correction",
        "Une transcription conserve des mots mais peut perdre voix, gestes et interaction. Vérifiez les indices dans votre copie ; aucune note automatique."
      ]
    ],
    "Chercheur": [
      [
        "Comparer deux versions d’un conte",
        "Identifier provenance, collecteur et conditions de performance."
      ]
    ],
    "Contradicteur": [
      [
        "Une œuvre orale est-elle nécessairement improvisée ?",
        "Non : mémorisation et variation peuvent coexister."
      ]
    ],
    "Mentor": [
      [
        "Étape de progression",
        "Comparer deux versions d’un conte. Identifier provenance, collecteur et conditions de performance. Puis reformulez votre conclusion sans notes."
      ]
    ]
  },
  "genres-litteraires": {
    "Professeur": [
      [
        "Classer une épopée",
        "Le récit et la versification relèvent de deux axes distincts."
      ]
    ],
    "Socrate": [
      [
        "Un genre est-il universel et immuable ?",
        "Formulez votre réponse avant de consulter la piste."
      ],
      [
        "Piste",
        "Non : les catégories et usages évoluent selon les contextes."
      ]
    ],
    "Examinateur": [
      [
        "Classer une épopée",
        "Répondez sans consulter le cours."
      ],
      [
        "Réponse attendue",
        "Le récit et la versification relèvent de deux axes distincts."
      ]
    ],
    "Directeur de mémoire": [
      [
        "Comparer deux genres sans supposer une filiation",
        "Identifier les conventions et rechercher des preuves de transmission. Formulez une question délimitée et un plan."
      ]
    ],
    "Correcteur": [
      [
        "Critère de correction",
        "Le récit et la versification relèvent de deux axes distincts. Vérifiez les indices dans votre copie ; aucune note automatique."
      ]
    ],
    "Chercheur": [
      [
        "Comparer deux genres sans supposer une filiation",
        "Identifier les conventions et rechercher des preuves de transmission."
      ]
    ],
    "Contradicteur": [
      [
        "Un genre est-il universel et immuable ?",
        "Non : les catégories et usages évoluent selon les contextes."
      ]
    ],
    "Mentor": [
      [
        "Étape de progression",
        "Comparer deux genres sans supposer une filiation. Identifier les conventions et rechercher des preuves de transmission. Puis reformulez votre conclusion sans notes."
      ]
    ]
  },
  "odyssee": {
    "Professeur": [
      [
        "Distinguer Ulysse acteur et narrateur",
        "Le narrateur rétrospectif connaît des événements que son personnage ignorait."
      ]
    ],
    "Socrate": [
      [
        "Ulysse se met-il en scène, donc ment-il ?",
        "Formulez votre réponse avant de consulter la piste."
      ],
      [
        "Piste",
        "Non : la sélection narrative ne suffit pas à démontrer un mensonge."
      ]
    ],
    "Examinateur": [
      [
        "Distinguer Ulysse acteur et narrateur",
        "Répondez sans consulter le cours."
      ],
      [
        "Réponse attendue",
        "Le narrateur rétrospectif connaît des événements que son personnage ignorait."
      ]
    ],
    "Directeur de mémoire": [
      [
        "Comparer le faux nom et la révélation du nom",
        "Lire le chant IX dans une édition identifiée ; distinguer traduction et texte grec. Formulez une question délimitée et un plan."
      ]
    ],
    "Correcteur": [
      [
        "Critère de correction",
        "Le narrateur rétrospectif connaît des événements que son personnage ignorait. Vérifiez les indices dans votre copie ; aucune note automatique."
      ]
    ],
    "Chercheur": [
      [
        "Comparer le faux nom et la révélation du nom",
        "Lire le chant IX dans une édition identifiée ; distinguer traduction et texte grec."
      ]
    ],
    "Contradicteur": [
      [
        "Ulysse se met-il en scène, donc ment-il ?",
        "Non : la sélection narrative ne suffit pas à démontrer un mensonge."
      ]
    ],
    "Mentor": [
      [
        "Étape de progression",
        "Comparer le faux nom et la révélation du nom. Lire le chant IX dans une édition identifiée ; distinguer traduction et texte grec. Puis reformulez votre conclusion sans notes."
      ]
    ]
  },
  "fable": {
    "Professeur": [
      [
        "Distinguer réfutation et pouvoir",
        "Les réponses de l’Agneau contestent les griefs sans empêcher le dénouement."
      ]
    ],
    "Socrate": [
      [
        "La morale épuise-t-elle le sens de la fable ?",
        "Formulez votre réponse avant de consulter la piste."
      ],
      [
        "Piste",
        "Non : rythme, dialogue et structure permettent d’approfondir la lecture."
      ]
    ],
    "Examinateur": [
      [
        "Distinguer réfutation et pouvoir",
        "Répondez sans consulter le cours."
      ],
      [
        "Réponse attendue",
        "Les réponses de l’Agneau contestent les griefs sans empêcher le dénouement."
      ]
    ],
    "Directeur de mémoire": [
      [
        "Comparer morale initiale et morale finale hypothétique",
        "Relever les vers dans une édition identifiée et distinguer texte et réécriture. Formulez une question délimitée et un plan."
      ]
    ],
    "Correcteur": [
      [
        "Critère de correction",
        "Les réponses de l’Agneau contestent les griefs sans empêcher le dénouement. Vérifiez les indices dans votre copie ; aucune note automatique."
      ]
    ],
    "Chercheur": [
      [
        "Comparer morale initiale et morale finale hypothétique",
        "Relever les vers dans une édition identifiée et distinguer texte et réécriture."
      ]
    ],
    "Contradicteur": [
      [
        "La morale épuise-t-elle le sens de la fable ?",
        "Non : rythme, dialogue et structure permettent d’approfondir la lecture."
      ]
    ],
    "Mentor": [
      [
        "Étape de progression",
        "Comparer morale initiale et morale finale hypothétique. Relever les vers dans une édition identifiée et distinguer texte et réécriture. Puis reformulez votre conclusion sans notes."
      ]
    ]
  },
  "japon-heian": {
    "Professeur": [
      [
        "Comparer fragment et narration",
        "La juxtaposition thématique et la succession événementielle sont deux organisations possibles."
      ]
    ],
    "Socrate": [
      [
        "Une liste est-elle nécessairement dépourvue d’ordre ?",
        "Formulez votre réponse avant de consulter la piste."
      ],
      [
        "Piste",
        "Non : sa disposition peut produire des effets de contraste ou de progression."
      ]
    ],
    "Examinateur": [
      [
        "Comparer fragment et narration",
        "Répondez sans consulter le cours."
      ],
      [
        "Réponse attendue",
        "La juxtaposition thématique et la succession événementielle sont deux organisations possibles."
      ]
    ],
    "Directeur de mémoire": [
      [
        "Comparer deux passages authentiques traduits",
        "Noter traducteur, édition, date et limites de la comparaison. Formulez une question délimitée et un plan."
      ]
    ],
    "Correcteur": [
      [
        "Critère de correction",
        "La juxtaposition thématique et la succession événementielle sont deux organisations possibles. Vérifiez les indices dans votre copie ; aucune note automatique."
      ]
    ],
    "Chercheur": [
      [
        "Comparer deux passages authentiques traduits",
        "Noter traducteur, édition, date et limites de la comparaison."
      ]
    ],
    "Contradicteur": [
      [
        "Une liste est-elle nécessairement dépourvue d’ordre ?",
        "Non : sa disposition peut produire des effets de contraste ou de progression."
      ]
    ],
    "Mentor": [
      [
        "Étape de progression",
        "Comparer deux passages authentiques traduits. Noter traducteur, édition, date et limites de la comparaison. Puis reformulez votre conclusion sans notes."
      ]
    ]
  },
  "commentaire-litteraire": {
    "Professeur": [
      [
        "Relier procédé et interprétation",
        "La personnification de la maison et la répétition temporelle soutiennent une lecture de l’attente."
      ]
    ],
    "Socrate": [
      [
        "Une interprétation plausible est-elle une certitude ?",
        "Formulez votre réponse avant de consulter la piste."
      ],
      [
        "Piste",
        "Non : préciser les limites et examiner les indices contraires."
      ]
    ],
    "Examinateur": [
      [
        "Relier procédé et interprétation",
        "Répondez sans consulter le cours."
      ],
      [
        "Réponse attendue",
        "La personnification de la maison et la répétition temporelle soutiennent une lecture de l’attente."
      ]
    ],
    "Directeur de mémoire": [
      [
        "Construire deux lectures concurrentes d’un passage",
        "Citer précisément le texte, distinguer indice et hypothèse. Formulez une question délimitée et un plan."
      ]
    ],
    "Correcteur": [
      [
        "Critère de correction",
        "La personnification de la maison et la répétition temporelle soutiennent une lecture de l’attente. Vérifiez les indices dans votre copie ; aucune note automatique."
      ]
    ],
    "Chercheur": [
      [
        "Construire deux lectures concurrentes d’un passage",
        "Citer précisément le texte, distinguer indice et hypothèse."
      ]
    ],
    "Contradicteur": [
      [
        "Une interprétation plausible est-elle une certitude ?",
        "Non : préciser les limites et examiner les indices contraires."
      ]
    ],
    "Mentor": [
      [
        "Étape de progression",
        "Construire deux lectures concurrentes d’un passage. Citer précisément le texte, distinguer indice et hypothèse. Puis reformulez votre conclusion sans notes."
      ]
    ]
  }
};
const physicsCycleOneTutor={
  "intro-physique": {
    "Examinateur": [
      [
        "Pour L=0,64 m, calculer T.",
        "T≈1,60 s pour g=9,81 m/s²."
      ]
    ],
    "Directeur de mémoire": [
      [
        "Projet guidé",
        "Comparer périodes mesurées à plusieurs longueurs et tracer T² en fonction de L."
      ]
    ],
    "Chercheur": [
      [
        "Enquête documentaire et méthode",
        "Rechercher les hypothèses du pendule simple et documenter les écarts à grande amplitude."
      ]
    ]
  },
  "mesures": {
    "Examinateur": [
      [
        "Pour n=9 et s=0,3 cm, calculer uA.",
        "0,1 cm ; les autres contributions restent à examiner."
      ]
    ],
    "Directeur de mémoire": [
      [
        "Projet guidé",
        "Construire un tableau des contributions à l’incertitude et justifier leur estimation."
      ]
    ],
    "Chercheur": [
      [
        "Enquête documentaire et méthode",
        "Consulter le guide JCGM 100 et distinguer évaluations de type A et B."
      ]
    ]
  },
  "maths-physicien": {
    "Examinateur": [
      [
        "Pour x=3t² en SI, calculer v à 2 s.",
        "v=6t=12 m/s."
      ]
    ],
    "Directeur de mémoire": [
      [
        "Projet guidé",
        "Comparer pente moyenne et tangente sur un graphique annoté."
      ]
    ],
    "Chercheur": [
      [
        "Enquête documentaire et méthode",
        "Vérifier la dimension du coefficient 3 et expliciter les unités."
      ]
    ]
  },
  "referentiels": {
    "Examinateur": [
      [
        "Un repère avance à 4 m/s ; un mobile à 1 m/s dans le même sens. Calculer v′.",
        "−3 m/s, axes parallèles."
      ]
    ],
    "Directeur de mémoire": [
      [
        "Projet guidé",
        "Décrire le même mouvement dans deux repères et comparer les graphiques."
      ]
    ],
    "Chercheur": [
      [
        "Enquête documentaire et méthode",
        "Examiner les hypothèses de la transformation galiléenne et ses limites."
      ]
    ]
  },
  "vitesse-acceleration": {
    "Examinateur": [
      [
        "v=−3+2t : quand le mobile change-t-il de sens ?",
        "À 1,5 s ; a=2 m/s²."
      ]
    ],
    "Directeur de mémoire": [
      [
        "Projet guidé",
        "Tracer x, v et a avec axes et unités cohérents."
      ]
    ],
    "Chercheur": [
      [
        "Enquête documentaire et méthode",
        "Comparer déplacement signé et intégrale de la rapidité."
      ]
    ]
  },
  "prevoir-mouvement": {
    "Examinateur": [
      [
        "Observation 9,7 m, prédiction 10 m, tolérance 0,2 m : conclure.",
        "Résidu −0,3 m ; hors tolérance, examiner les hypothèses."
      ]
    ],
    "Directeur de mémoire": [
      [
        "Projet guidé",
        "Séparer ajustement et validation, annoncer un seuil et documenter les résidus."
      ]
    ],
    "Chercheur": [
      [
        "Enquête documentaire et méthode",
        "Comparer deux modèles sur des données indépendantes et discuter leur domaine de validité."
      ]
    ]
  }
};
const psychologyCycleOneTutor = [
  [
    "intro-psychologie",
    "Les deux tests donnent-ils le même classement ? Cherche une différence de consigne avant de conclure.",
    "Proposer deux indicateurs et une prédiction réfutable. Vérifier la distinction entre concept, mesure et résultat.",
    "Comment le rythme des stimuli modifie-t-il les erreurs ? Comparer deux rythmes et présenter limites et résultats.",
    "Un score stable peut mesurer surtout la vitesse de lecture. Proposer une tâche réduisant cette exigence.",
    "Reprendre une définition, puis inventer deux mesures du même concept et préciser ce que chacune laisse de côté."
  ],
  [
    "methodes",
    "Qui choisit la condition de travail ? Demande-toi si la motivation peut précéder ce choix.",
    "Distinguer association et causalité, puis concevoir un essai volontaire. Vérifier affectation, contrôle et mesure.",
    "Le bruit modifie-t-il le repérage de cibles ? Décrire les groupes, le critère de réussite et la portée attendue des résultats.",
    "Un programme d’étude pourrait sembler efficace parce qu’il attire les étudiants déjà les mieux préparés.",
    "Redessiner la chaîne hypothèse, manipulation, mesure et conclusion avec un exemple inédit."
  ],
  [
    "perception",
    "Que changerais-tu pour tester le contexte tout en gardant la forme du signal identique ?",
    "Proposer quatre conditions croisant contexte et consigne. Expliquer comment calculer et interpréter les contrastes.",
    "La consigne amplifie-t-elle l’effet du contexte ? Prévoir un plan factoriel et présenter les proportions par condition.",
    "Un participant peut voir la même forme et choisir une autre catégorie en réponse à la consigne.",
    "Dessiner les quatre cases du plan ; justifier chaque comparaison à voix haute avant de regarder le corrigé."
  ],
  [
    "attention",
    "Si le score principal est stable, quelle autre mesure révélerait le coût de la double tâche ?",
    "Expliquer les résultats des deux tâches et proposer un contrôle du compromis vitesse-précision.",
    "Comment une consigne de priorité déplace-t-elle le coût de la double tâche ? Mesurer les deux performances et discuter l’entraînement.",
    "Une hausse de la détection accompagnée de davantage de fausses alarmes peut refléter un changement de stratégie.",
    "Inventer un jeu de données avec temps et erreurs ; expliquer les conclusions qui changent selon l’indicateur."
  ],
  [
    "mecanismes-memoire",
    "Quelles informations le test de reconnaissance fournit-il au participant que le rappel libre ne fournit pas ?",
    "Concevoir deux tests sur des listes comparables. Distinguer réponses correctes, intrusions et fausses alarmes.",
    "La ressemblance des distracteurs modifie-t-elle la reconnaissance ? Définir les listes, les distracteurs et les limites.",
    "Un score de reconnaissance élevé peut inclure des réponses devinées. Inclure les fausses alarmes dans la comparaison.",
    "Écrire un exemple d’encodage, d’indice et de récupération pour un même mot."
  ],
  [
    "memoire",
    "Si une méthode paraît plus difficile pendant la séance, que prévoir sur un test indépendant une semaine après ?",
    "Interpréter 9/15 contre 6/15. Attendre 20 points d’écart, une explication concurrente et un contrôle.",
    "Un retour correctif modifie-t-il l’effet du rappel ? Définir les conditions, le délai et la mesure du rappel final.",
    "Une liste plus familière pourrait expliquer tout l’écart. Attribuer chaque liste aux deux conditions.",
    "Construire une fiche avec un calcul de proportions et une autre demandant d’expliquer une limite du protocole."
  ],
  [
    "apprentissage",
    "À temps total égal, combien de jours séparent la dernière séance et le test pour chaque calendrier ?",
    "Comparer deux calendriers. Vérifier la durée totale, le délai depuis la dernière séance et le même test final.",
    "Quel intervalle convient à un horizon de rétention d’une semaine ? Comparer des calendriers et documenter les limites.",
    "Un avantage apparent du calendrier espacé peut refléter une séance finale plus récente.",
    "Tester un calendrier sur ses propres notions, noter les erreurs et ajuster sans tirer de conclusion générale."
  ]
];
const psychologyTutorRoles = ['Socrate','Examinateur','Directeur de mémoire','Contradicteur','Mentor'];

const economicsCycleOneTutor = {
  "arbitrages": [
    "Quel choix abandonnes-tu vraiment si les deux créneaux se chevauchent ?",
    "Recalculer les gains en valorisant le trajet à 5 €, puis justifier le choix.",
    "Comparer deux horaires de travail en explicitant les coûts fixes et les coûts par heure.",
    "Une option moins rémunérée peut libérer du temps. Comparer les gains par créneau complet.",
    "Refaire le calcul avec deux valuations du temps et indiquer le seuil de changement."
  ],
  "equilibre": [
    "Si tu changes seulement le prix, quel terme des équations doit rester fixe ?",
    "Résoudre deux équilibres et identifier quelle courbe s’est déplacée.",
    "Formuler une hypothèse sur un choc de coût, puis proposer des séries de prix et quantités.",
    "Une hausse de prix peut venir d’une demande plus forte ou d’une offre plus faible.",
    "Tracer un tableau de prix et quantités, puis retrouver l’équilibre par le calcul."
  ],
  "institutions": [
    "Le plafond empêche-t-il le prix d’équilibre de se former ? Comment le vérifies-tu ?",
    "Calculer l’excès de demande sous deux plafonds et nommer deux indicateurs d’accès.",
    "Comparer les délais et le taux de service d’une attribution par file et d’une aide ciblée.",
    "Une baisse du prix affiché peut s’accompagner d’un délai plus long ou d’un changement de qualité.",
    "Tracer offre et demande, placer le plafond et colorer l’écart de quantités."
  ],
  "monnaie": [
    "Du point de vue de la banque, le dépôt du client représente-t-il une créance ou une dette ?",
    "Inscrire un prêt et son dépôt au bilan, puis exprimer un revenu en paniers.",
    "Construire deux paniers et comparer les indices de coût sur deux dates.",
    "Une hausse d’un seul prix peut réduire le pouvoir d’achat du ménage sans mesurer l’inflation globale.",
    "Faire deux tableaux : un bilan avant et après prêt, puis un panier avant et après hausse."
  ],
  "crises": [
    "Quels actifs sont mobilisables aujourd’hui ? Lesquels ne le sont qu’à terme ?",
    "Calculer la caisse manquante et le montant de perte qui annule l’actif net.",
    "Comparer deux crises documentées en distinguant retraits, pertes d’actifs et mesures publiques.",
    "Une banque peut détenir assez d’actifs à long terme et rester incapable d’honorer une échéance immédiate.",
    "Séparer dans chaque exercice la date des retraits et la date d’évaluation des actifs."
  ],
  "elasticite": [
    "Quel dénominateur faut-il utiliser pour que l’inversion des deux points conserve la valeur absolue ?",
    "Calculer l’élasticité au point milieu et expliquer l’écart entre recettes et bénéfice.",
    "Estimer la réaction à un prix en choisissant une période et des produits comparables.",
    "La saison et une promotion simultanée peuvent expliquer une variation de quantité attribuée au prix.",
    "Faire un tableau des deux prix, quantités et recettes, puis vérifier les quatre unités."
  ]
};
const logicCycleOneTutor = {
  "premisses": [
    "Quel énoncé les autres propositions cherchent-elles à établir ? Essaie de retirer la conclusion et considère ce qui subsiste.",
    "Reconstruire un argument en deux prémisses, puis justifier explicitement le passage à la conclusion.",
    "Comparer des arguments institutionnels en identifiant prémisses tacites et preuves accessibles.",
    "Deux auteurs peuvent accepter la même conclusion à partir de prémisses incompatibles.",
    "Souligner la conclusion puis classer chaque phrase selon sa fonction dans le raisonnement."
  ],
  "validite": [
    "Peux-tu garder les prémisses vraies et rendre la conclusion fausse ? Commence par fixer la valeur de la conclusion.",
    "Comparer modus ponens et affirmation du conséquent, puis exhiber un contre-modèle.",
    "Étudier les reformulations conditionnelles en langage courant et distinguer nécessité et suffisance.",
    "Une conclusion vraie par hasard ne répare pas une forme invalide.",
    "Faire les quatre lignes de P → Q avant de travailler sur deux prémisses."
  ],
  "induction": [
    "Qui figure dans les données et qui figure dans la population visée ?",
    "Repérer deux biais possibles et proposer un plan de collecte plus solide.",
    "Comparer la couverture de deux méthodes de recrutement et documenter la non-réponse.",
    "Une taille d’échantillon élevée ne corrige pas un recrutement systématiquement biaisé.",
    "Présenter séparément la fréquence observée, la population et les limites de généralisation."
  ]
};
const mandarinCycleOneTutor = {
  "tons": [
    "Le premier caron change-t-il dans l’écriture quand la prononciation monte devant un autre troisième ton ?",
    "Donner les quatre tons de ma et décrire la réalisation de nǐ hǎo.",
    "Comparer deux locuteurs sur des paires et sur les mêmes syllabes en contexte.",
    "Le troisième ton n’a pas toujours la même réalisation. Comparer position isolée et contexte.",
    "Commencer par reconnaître les marques, puis passer à l’écoute de syllabes en contexte."
  ],
  "saluer": [
    "Quel mot indique qui porte le nom : 我 ou 你 ?",
    "Jouer les deux rôles d’une première rencontre et vérifier caractères, pinyin, traduction.",
    "Observer des salutations dans des dialogues documentés et distinguer contexte et niveau de familiarité.",
    "Un dialogue de manuel fournit un exemple possible. L’usage exact peut dépendre de la situation.",
    "Mémoriser une question et deux réponses, puis remplacer le nom sans relire le modèle."
  ],
  "caracteres": [
    "Les trois graphies conservent-elles le même ton ? Que dit le lexique ?",
    "Comparer 妈, 马 et 吗, puis expliquer ce que le composant commun permet de supposer.",
    "Construire un tableau de composants et comparer leur régularité dans un corpus défini.",
    "La forme commune suggère parfois une parenté sonore et laisse souvent le ton indéterminé.",
    "Faire une fiche par caractère avec graphie, exemple, pinyin et fonction."
  ],
  "qin": [
    "La notice indique-t-elle une provenance ou seulement une attribution dynastique ?",
    "Distinguer datation, inscription, hypothèse de fonction et moyen de vérification.",
    "Comparer deux ensembles inscrits d’origine documentée, avec des critères communs.",
    "Une inscription administrative attestée sur un site n’établit pas l’usage uniforme sur tout le territoire.",
    "Annoter la notice en distinguant objet, contexte et inférence."
  ],
  "han": [
    "L’objet a-t-il seulement été trouvé dans la tombe ou observe-t-on des indices d’usage antérieur ?",
    "Comparer un dépôt funéraire et un contexte d’habitation en explicitant les limites.",
    "Comparer des objets analogues retrouvés en habitat et en tombe, en tenant compte du statut social.",
    "Un objet rare dans les habitats peut être mal conservé ou peu fouillé.",
    "Associer à chaque repère chronologique une preuve matérielle et une question ouverte."
  ]
};
const methodologyCycleOneTutor = {
  "verification": [
    "Quel document a produit le chiffre et lesquels ne font que le relayer ?",
    "Retracer une affirmation jusqu’au résultat primaire puis vérifier deux détails de son contexte.",
    "Comparer la circulation d’une affirmation dans un corpus en cartographiant les reprises.",
    "Deux sites qui reprennent le même communiqué ne fournissent pas deux confirmations indépendantes.",
    "Noter en trois colonnes le message, la source primaire et la vérification restante."
  ],
  "lecture": [
    "Quelle mesure a été réalisée et à quel délai ? Qui a produit les données ?",
    "Calculer une différence et séparer observation, mécanisme proposé et explication concurrente.",
    "Comparer les modes d’attribution et d’échantillonnage de deux publications proches.",
    "L’incertitude statistique et le biais de sélection répondent à deux questions différentes.",
    "Écrire une fiche avec méthode, résultat, incertitude et limite avant de lire la discussion."
  ],
  "synthese-documentee": [
    "Les deux publications répondent-elles à la même question avec des critères comparables ?",
    "Rédiger trois phrases où chaque affirmation peut être reliée à sa source.",
    "Construire une grille de comparaison des populations, mesures, délais et contextes.",
    "Une divergence de résultat peut tenir à la mesure ou au délai plutôt qu’à une contradiction.",
    "Relire la synthèse en soulignant les verbes causaux et en vérifiant les preuves requises."
  ]
};
function localTutorAnswers(lesson,mode){
 const sections=(lesson.sections||[]).filter(s=>Array.isArray(s)&&typeof s[1]==='string');
 const text=v=>typeof v==='string'?v:'';
 const result=[...(physicsCycleOneTutor[lesson.id]?.[mode]||[]),...(literatureTutorAnswers[lesson.id]?.[mode]||[]),...(editorialTutorAnswers[lesson.id]?.[mode]||[])];
 const add=(q,a)=>{if(a)result.push([q,a]);};
 const methodologyGuide = Object.hasOwn(methodologyCycleOneTutor, lesson.id) ? methodologyCycleOneTutor[lesson.id] : null;
 if (methodologyGuide) {
  const roleIndex = psychologyTutorRoles.indexOf(mode);
  if (roleIndex >= 0) add('Guide de méthodologie', methodologyGuide[roleIndex]);
  if (mode === 'Correcteur') add('Corrigé du séminaire', text(lesson.seminarCorrection));
 }
 const mandarinGuide = Object.hasOwn(mandarinCycleOneTutor, lesson.id) ? mandarinCycleOneTutor[lesson.id] : null;
 if (mandarinGuide) {
  const roleIndex = psychologyTutorRoles.indexOf(mode);
  if (roleIndex >= 0) add('Guide de chinois', mandarinGuide[roleIndex]);
  if (mode === 'Correcteur') add('Corrigé du séminaire', text(lesson.seminarCorrection));
 }
 const logicGuide = Object.hasOwn(logicCycleOneTutor, lesson.id) ? logicCycleOneTutor[lesson.id] : null;
 if (logicGuide) {
  const roleIndex = psychologyTutorRoles.indexOf(mode);
  if (roleIndex >= 0) add('Guide de logique', logicGuide[roleIndex]);
  if (mode === 'Correcteur') add('Corrigé du séminaire', text(lesson.seminarCorrection));
 }
 const economicsGuide = Object.hasOwn(economicsCycleOneTutor, lesson.id) ? economicsCycleOneTutor[lesson.id] : null;
 if (economicsGuide) {
  const roleIndex = psychologyTutorRoles.indexOf(mode);
  if (roleIndex >= 0) add('Guide d’économie', economicsGuide[roleIndex]);
  if (mode === 'Correcteur') add('Corrigé du séminaire', text(lesson.seminarCorrection));
 }
 const psychologyGuide = psychologyCycleOneTutor.find(([id]) => id === lesson.id);
 if (psychologyGuide) {
  const roleIndex = psychologyTutorRoles.indexOf(mode);
  if (roleIndex >= 0) add('Guide de psychologie', psychologyGuide[roleIndex + 1]);
  if (mode === 'Correcteur') add('Corrigé du séminaire', text(lesson.seminarCorrection));
 }
 if(mode==='Professeur'){
  sections.forEach(([heading,body])=>add(heading,body));
  add('Exemple ou application commentée',text(lesson.correction));
 }else if(mode==='Socrate'||mode==='Examinateur'){
  if(Array.isArray(lesson.quiz)&&typeof lesson.quiz[0]==='string'){const [q,options,index,explanation]=lesson.quiz;add(q,'Indice : '+(sections[0]?.[0]||lesson.goal||'Revenir aux notions du cours')+'.');add('Réponse commentée au quiz',Array.isArray(options)?text(options[index])+' — '+text(explanation):text(explanation));}
  add('Question d’application',text(lesson.activity));
  add('Piste de correction',text(lesson.correction));
 }else if(mode==='Correcteur'){
  add('Consigne',text(lesson.activity));add('Corrigé type de l’exercice',text(lesson.correction));
  add('Séminaire à préparer',text(lesson.seminar));
  add('Limite du corrigé','Comparez votre travail aux critères du cours. Cette ressource ne note pas votre production personnelle.');
 }else if(mode==='Contradicteur'){
  add('Question critique du cours',text(lesson.seminar));add('Contrôler les preuves',text(lesson.dossier));
  add('Distinguer preuve et interprétation','Identifiez une hypothèse du raisonnement, puis cherchez une observation ou un contre-exemple qui permettrait de la mettre à l’épreuve. Cette consigne générale complète les objections propres à la leçon.');
 }else{
  add('Objectif de travail',text(lesson.goal));add('Révision et approfondissement',text(lesson.review));add('Dossier documentaire',text(lesson.dossier));
  (lesson.sources||[]).forEach(([author,title,year,url,evidence])=>add(title,[author,year,evidence,url].filter(Boolean).join(' · ')));
 }
 return result;
}
function tutorPanel(course,lesson,customWork) {
  const specialization=curriculumReferences.get('mecatronique').has(course.key+':'+lesson.id)?engineeringTutor:null;
  const panel=document.createElement('details');
  panel.className='card lesson-tutor';
  panel.dataset.lessonTutor='';
  panel.innerHTML=`<summary id="lesson-tutor">Mon tuteur</summary><label>Rôle <select>${Object.keys(tutorModes).map(mode=>`<option>${mode}</option>`).join('')}</select></label>
    <p>Consulte les ressources préparées du cours hors connexion, ou copie le prompt pour un dialogue personnalisé dans ChatGPT ou Claude.</p><section data-local-tutor></section>
    <label data-tutor-work hidden>Joindre au prompt <select><option value="">Aucune production</option></select></label>
    <label>Prompt <textarea readonly rows="7"></textarea></label><button>Copier le prompt</button><p role="status"></p>`;
  const select=panel.querySelector('select'), prompt=panel.querySelector('textarea');
  let seminarReview;
  const workLabel=panel.querySelector('[data-tutor-work]');
  const workSelect=workLabel.querySelector('select');
  const math=course.key==='math';
  const base=math?'math-'+lesson.id:course.key+':'+lesson.id;
  const choices=()=>(customWork?customWork():[
    ['Exercice',math?S.notes[base+'-tentative']:S.exerciseEvidence?.[lessonProgressKey(course.key,lesson.id)]?.answer],
    ['Premier TD',S.notes[base+':td:0']],
    ['Séminaire',S.notes[base+(math?'-seminaire':':seminaire')]],
    ['Recherche',S.notes[base+':recherche']]
  ]).filter(([,text])=>text?.trim());
  const updateWork=()=>{
    const chosen=workSelect.value;
    const data=choices();
    workSelect.replaceChildren(new Option('Aucune production',''),...data.map(([label])=>new Option(label,label)));
    workSelect.value=data.some(([label])=>label===chosen)?chosen:'';
    workLabel.hidden=!data.length;
  };
  const draw=()=>{
    const local=panel.querySelector('[data-local-tutor]');local.replaceChildren();
    const heading=document.createElement('p');heading.textContent='Ressources locales issues du cours (pas de réponse IA en direct).';local.append(heading);
    const resources=[...historyTutorEvidence(course,lesson,select.value),...localTutorAnswers(lesson,select.value)];
    const guidance=specialization?.[select.value];
    if(guidance)resources.unshift(guidance.slice(0,2),...engineeringTutorEvidence(lesson,select.value));
    for(const [q,a] of resources){const d=document.createElement('details'),summary=document.createElement('summary'),p=document.createElement('p');summary.textContent=q;p.textContent=a;d.append(summary,p);local.append(d);}
    const sources=(lesson.sources||[]).slice(0,8).map(([author,title,year,url])=>`- ${author}, ${title} (${year}) · ${url}`);
    const work=choices().find(([label])=>label===workSelect.value);
    prompt.value=`Rôle : ${select.value}. ${tutorModes[select.value]}${guidance?" "+guidance[2]:""}\nCours : ${course.title} · ${lesson.title}\nObjectif : ${lesson.goal||''}\nNotions : ${(lesson.sections||[]).map(s=>s[0]).join(', ')}\nRéférences du cours :\n${sources.join('\n')}\nRéponds en français. Signale les incertitudes et distingue les références vérifiées des pistes de recherche.`+(work?'\n\nMa production · '+work[0]+'\n'+work[1]:'');
    if(seminarReview){
      const {question,text,max,rubric}=seminarReview;
      prompt.value=`Rôle : Correcteur de séminaire. Donne un retour sur cette copie en français : points solides, lacunes et pistes concrètes de révision. Justifie chaque appréciation à partir du texte. ${rubric?`Propose une note indicative sur ${max} uniquement si les critères fournis permettent de la justifier.`:'Aucun barème n’est fourni : donne un retour qualitatif, sans inventer de note.'}
Cours : ${course.title} · ${lesson.title}
Question du séminaire : ${question}
${rubric?'Barème et repères du cours :\n'+rubric+'\n':''}
Ma réponse :
${text}`;
    }
  };
  updateWork();draw();
  panel.prepareSeminarReview=review=>{
    seminarReview=review;
    updateWork();
    workSelect.value='';
    select.value='Correcteur';
    draw();
  };
  select.onchange=workSelect.onchange=()=>{seminarReview=undefined;draw();};
  panel.ontoggle=()=>{if(panel.open){updateWork();draw();}};
  panel.querySelector('button').onclick=async()=>{
    const status=panel.querySelector('[role=status]');
    try{await navigator.clipboard.writeText(prompt.value);status.textContent='Prompt copié.';}
    catch{prompt.select();status.textContent='Sélection prête à copier.';}
  };
  return panel;
}

const atlasPaths = [
  ['Qu’est-ce que l’humain ?', 'Évolution, migrations, pensée critique, récit et cognition', [['evolution-humaine','migrations-humaines'],['uruk'],['odyssee'],['methodes'],['intro-physique']], ['philosophie']],
  ['Comment établir une preuve ?', 'Archéologie, expérience, mesure et raisonnement', [['uruk'],['methodes'],['mesures'],['premisses']], []],
  ['Qui raconte le passé ?', 'Ulysse, Athènes, Antiquité grecque, Auguste et mémoire', [['odyssee'],['athenes','auguste'],['achebe']], []],
  ['Comment mesurer le changement ?', 'Mouvement, perception et comparaison des observations', [['mesures','vitesse-acceleration','methodes']], []],
  ['Comment les sociétés s’organisent-elles ?', 'Premières villes, pouvoir impérial et institutions', [['uruk','comparaison','auguste','athenes']], []]
];

function showTransversalAtlas() {
  const panel=document.createElement('section');
  panel.className='card';
  panel.innerHTML='<h3>Parcours transversaux</h3><label>Explorer <input type="search" placeholder="Œuvre, personnage, époque, notion…"></label><div data-atlas-results></div>';
  const all=studyItems();
  const input=panel.querySelector('input');
  const filter=document.createElement('label');
  filter.innerHTML=`Année <select><option value="">Toutes les années</option>${[1,2,3,4].map(year=>`<option>${year}</option>`).join('')}</select>`;
  input.parentElement.after(' ',filter);
  const year=filter.querySelector('select');
  panel.insertAdjacentHTML('beforeend','<details><summary>Index des leçons</summary><p data-atlas-count role="status"></p><ul data-atlas-index></ul><button data-atlas-more>Afficher plus de leçons</button></details>');
  const index=panel.querySelector('[data-atlas-index]');
  const more=panel.querySelector('[data-atlas-more]');
  let limit=20;
  const searchCorpus=all.map(i=>({item:i,text:searchableText([i.lesson.title,i.lesson.goal,i.course.title,...(i.lesson.sections||[]).map(section=>section[0])].join(' '))}));
  const results=panel.querySelector('[data-atlas-results]');
  function draw(){
    results.replaceChildren();
    const query=searchableText(input.value.trim()).split(/\s+/);
    atlasPaths.forEach(([title,description,groups,courses])=>{
      const items=all.filter(i=>groups.flat().includes(i.lesson.id)||courses.includes(i.course.key)&&i.index===0);
      const text=searchableText([title,description,...items.map(i=>i.lesson.title+' '+i.course.title)].join(' '));
      if(!query.every(word=>text.includes(word)))return;
      const section=document.createElement('section');
      section.innerHTML=`<h4>${e(title)}</h4><p>${e(description)}</p><ul>${items.map((i,n)=>`<li><button class="title-action" data-item="${n}">${e(i.lesson.title)}</button> · ${e(i.course.title)}</li>`).join('')}</ul>`;
      section.querySelectorAll('button').forEach(b=>b.onclick=()=>{const i=items[Number(b.dataset.item)];showLesson(i.course,i.index);});
      results.append(section);
    });
    if(!results.children.length) results.textContent='Aucun parcours trouvé.';
    const matches=searchCorpus.filter(({item,text})=>(!year.value||Number(year.value)===(item.course.year||1))&&query.every(word=>text.includes(word)));
    panel.querySelector('[data-atlas-count]').textContent=matches.length+' leçons trouvées';
    index.innerHTML=matches.slice(0,limit).map(({item},i)=>`<li><button class="title-action" data-result="${i}">${e(item.lesson.title)}</button> · ${e(item.course.title)} · Année ${item.course.year||1}</li>`).join('');
    index.querySelectorAll('button').forEach(button=>button.onclick=()=>{
      const {item}=matches[Number(button.dataset.result)];
      showLesson(item.course,item.index);
    });
    more.hidden=matches.length<=limit;
  }
  input.oninput=year.onchange=()=>{
    limit=20;
    if(input.value.trim()||year.value)index.closest('details').open=true;
    draw();
  };
  more.onclick=()=>{limit+=20;draw();};
  draw();
  v.prepend(panel);
}

function showCampusLife() {
  v.innerHTML=`<button data-campus-click="go|11">Retour aux espaces</button><h2>Vie du campus</h2><p>Sélection éditoriale de la V0.30</p>
    <article class="card"><h3>Conférence de la semaine</h3><p>Choisis une séance de Yale sur la Grèce antique et formule une question à partir d’un document cité par l’enseignant.</p><a target="_blank" rel="noopener" href="https://online.yale.edu/courses/introduction-ancient-greek-history">Yale · Introduction to Ancient Greek History</a></article>
    <article class="card"><h3>Grand livre du mois</h3><p>Lis le récit d’Ulysse et relève les passages qui peuvent infléchir le jugement de son auditoire.</p><button data-campus-click="spaceLesson|litterature|odyssee">L’Odyssée · dossier et éditions</button></article>
    <article class="card"><h3>Séminaire</h3><p>Quels critères permettent de comparer l’urbanisation de deux sociétés ? Prépare une thèse et une objection à partir du dossier.</p><button data-campus-click="spaceLesson|histoire|comparaison">Comparer les civilisations</button></article>
    <article class="card"><h3>Découverte scientifique</h3><p>Compare les indices et leurs limites dans le dossier sur les migrations humaines. Repère la publication qui fonde chaque datation.</p><button id="campus-discovery">Étudier les migrations humaines</button></article>`;
  v.querySelector('#campus-discovery').onclick=()=>{
    const item=studyItems().find(i=>i.lesson.id==='migrations-humaines');
    if(item)showLesson(item.course,item.index);
  };
}

const academicCriteria = [
  'Objectifs pédagogiques définis','Sources universitaires identifiées','Sources effectivement consultées',
  'Affirmations scientifiques vérifiées','Illustrations et licences contrôlées','Perspectives internationales examinées',
  'Exercices et corrections vérifiés','Évaluation des compétences','Relecture critique indépendante'
];
const academicStatuses = ['En rédaction','Relu','Validé éditorialement','Expertisé indépendamment'];
// Add documentary evidence here after a review has actually been performed.
const academicReviews = {};
function academicReviewSheet(key) {
  const entry=academicReviews[key];
  const sheet=document.createElement('section');
  sheet.innerHTML=`<h4>Fiche de contrôle scientifique</h4><p>Statut · ${academicStatuses[entry?.stage??0]}</p>
    <ul>${academicCriteria.map((label,i)=>`<li>${label} · ${entry?.checks?.[i]?e(entry.checks[i]):'À documenter'}</li>`).join('')}</ul>`;
  return sheet;
}

function addDisciplineWorkshops(name) {
  const cases=campusWorkshopCases.filter(item=>item.kind===name);
  if(!cases.length)return;
  const panel=document.createElement('section');
  panel.className='card';
  panel.innerHTML='<h3>Ateliers disciplinaires</h3>';
  cases.forEach((item,index)=>panel.append(workshopActivity(item,index)));
  v.append(panel);
}

const offlineCourseCache='academia-packs-v1';

function offlineCourseURL(course) {
  return new URL('cours-hors-ligne/'+encodeURIComponent(course.key)+'.html',location.href);
}

function offlineCourseDocument(course) {
  const text=value=>{
    const template=document.createElement('template');
    template.innerHTML=String(value??'');
    return e(template.content.textContent);
  };
  const isMouvement=lesson=>course.key==='math'&&lesson.id===mathMouvementLessonId;
  const lessons=course.lessons.map((lesson,index)=>{
    if(isMouvement(lesson)){
      const d=mathMouvementDossier, markup=mathMouvementMarkup;
      return `<article id="lecon-${index+1}"><h2>${e(d.title)}</h2>${markup(d.overview)}
       <h3>Prérequis</h3>${markup(d.prerequisites.notes)}
       <h3>Objectifs</h3><ul>${d.objectives.map(o=>'<li>'+e(o)+'</li>').join('')}</ul>
       ${mathMouvementReading()}<h3>Exercices</h3>${d.activities.map(a=>markup(a.prompt)+
        '<details><summary>Corrigé indicatif</summary>'+markup(a.correction)+'</details>').join('')}
       <h3>Quiz</h3>${d.quiz.map(q=>markup(q.prompt)+'<ol>'+q.options.map(o=>'<li>'+e(o)+'</li>').join('')+
        '</ol><details><summary>Réponse</summary>'+markup(q.options[q.answer]+' · '+q.explanation)+'</details>').join('')}
       <h3>Séminaire</h3>${markup(d.seminar.prompt)}<ul>${d.seminar.rubric.map(r=>'<li>'+e(r.criterion)+' · '+r.points+' points</li>').join('')}</ul>
       <details><summary>Corrigé indicatif</summary>${markup(d.seminar.correction)}</details>
       <h3>Révision espacée</h3>${markup(d.reviewSchedule)}${d.review.map(q=>'<details><summary>'+e(q.prompt)+'</summary>'+markup(q.answer)+'</details>').join('')}
       <h3>Références</h3>${mathMouvementSources()}<p><a href="#sommaire">Retour au sommaire</a></p></article>`;
    }
    if(course.key==='math'&&(lesson.id==='fondements-1'||mathFoundationGuides[lesson.id])){
      const model=lesson.id==='fondements-1';
      const guide=mathFoundationGuides[lesson.id];
      const quiz=model?mathModelQuiz:[...guide.quiz,...(mathFoundationQuizComplements[lesson.id]||[])];
      const contexts=mathFoundationQuizContexts[lesson.id]||{};
      const inquiry=a1InquiryFor(course.key,lesson.id);
      const reading=(model?mathModelCourse(lesson):mathFoundationCourse(lesson,guide))
        .replace(/((?:id|href|aria-labelledby)="#?)(math-(?:problem|section-\d+))"/g,
          (_,attribute,id)=>attribute+`copie-${index+1}-${id}"`);
      return `<article id="lecon-${index+1}"><h2>${text(lesson.title)}</h2>
        <h3>Prérequis et objectifs</h3><p>${text(lesson.prerequisite)}</p><p>${text(lesson.objective)}</p>
        ${inquiry?`<h3>Une question avant la théorie</h3><p>${text(inquiry[0])}</p>
          ${a1InquirySetupMarkup(inquiry)}<p>${text(inquiry[1])}</p>`:''}
        ${reading}
        <h3>Exercice</h3><p>${text(lesson.prompt)}</p><details><summary>Corrigé</summary><p>${text(lesson.solution)}</p></details>
        <h3>Transfert</h3><p>${text(lesson.transfer)}</p><details><summary>Corrigé</summary><p>${text(lesson.transferSolution)}</p></details>
        ${inquiry?`<h3>Réutiliser la notion</h3><p>${text(inquiry[4])}</p>
          <p>Le retour corrigé et le rappel différé sont disponibles dans le campus.</p>`:''}
        <h3>Quiz</h3>${quiz.map(([,section,question,options,answer,why],i)=>`<p>${text(question)}</p>
          ${contexts[i]?`<p>${text(contexts[i])}</p>`:''}
          <ol>${options.map(option=>`<li>${text(option)}</li>`).join('')}</ol>
          <details><summary>Réponse</summary><p>${text(options[answer])} · ${text(why)}</p>
            <p><a href="#copie-${index+1}-math-section-${section}">Revoir la section ${section}</a></p>
          </details>`).join('')}
        <h3>Références</h3>${mathFoundationSource(lesson.source)}
        ${lesson.id==='fondements-6'?mathSource('recurrence'):''}<p><a href="#sommaire">Retour au sommaire</a></p></article>`;
    }
    const [caption,columns,rows]=lesson.diagram||[];
    const table=lesson.diagram?`<table><caption>${text(caption)}</caption><thead><tr>${columns.map(col=>`<th scope="col">${text(col)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(cell=>`<td>${text(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>`:'';
    const vectorApplied=isEngineeringVectorLesson(course.key,lesson.id);
    const evolution=course.key==='histoire'&&lesson.id==='evolution-humaine';
    const marineCopy=course.key==='biologie-marine';
    const literatureCopy=course.key==='litterature';
    const quizItems=marineCopy?lesson.quizItems:vectorApplied?engineeringVectorQuizItems():[
      lesson.quiz?historyQuiz(lesson):null,lesson.practiceQuiz,...(lesson.quizComplement||[])
    ].filter(Boolean);
    const offlineLitTarget=(itemIndex,section)=>!literatureCopy?undefined:
      itemIndex===0?lesson.assessmentGuide?.quiz:
      lesson.practiceQuiz&&itemIndex===1?lesson.practiceQuizSection:section;
    const intervalQuestion=evolution?quizItems.length+1:-1;
    if(evolution)quizItems.push(...evolutionQuizItems);
    const quiz=quizItems.length?'<h3>Quiz</h3>'+quizItems.map(([question,options,answer,why,section],itemIndex)=>`
      <p>${text(question)}</p>${itemIndex===0&&lesson.quizContext?`<p>${text(lesson.quizContext)}</p>`:''}${itemIndex===intervalQuestion?`<p>${text(evolutionQuizIntervals)}</p>`:''}
      ${itemIndex===Number(Boolean(lesson.quiz))&&lesson.practiceQuiz&&lesson.practiceQuizContext?`<p>${text(lesson.practiceQuizContext)}</p>`:''}
      <ol>${options.map(option=>`<li>${text(option)}</li>`).join('')}</ol>
      <details><summary>Réponse</summary><p>${text(options[answer])} · ${text(why)}</p>
        ${marineCopy?`<p>${lesson.quizSections[itemIndex].map(n=>`<a href="#${lesson.id}-lesson-section-${n}">${text(lesson.sections[n][0])}</a>`).join(' · ')}</p>`:''}
      ${Number.isInteger(offlineLitTarget(itemIndex,section))&&lesson.sections[offlineLitTarget(itemIndex,section)]?
        `<p><a href="#${e(lesson.id)}-lesson-section-${offlineLitTarget(itemIndex,section)}">Passage du cours · ${text(lesson.sections[offlineLitTarget(itemIndex,section)][0])}</a></p>`:
        Number.isInteger(section)?`<p>Passage du cours · ${text(lesson.sections[section][0])}</p>`:''}
      ${literatureCopy&&lesson.practiceQuiz&&itemIndex===1&&lesson.practiceQuizDossier&&lesson.dossier?`<p><a href="#${e(lesson.id)}-dossier">Relire aussi le dossier commenté.</a></p>`:''}
      </details>`).join(''):'';
    const sources=readingGroups(lesson.sources||[],([author,title,year,url,evidence,language,consulted,rights],i)=>`<li value="${i+1}">${text(author)} · ${text(title)} (${text(year)})${/^https?:\/\//i.test(url)?` · <a href="${e(url)}" target="_blank" rel="noopener">${e(url)}</a>`:''}${marineCopy?marineDocumentGuide(lesson,i):''}${literatureCopy?`<p class="literature-source-metadata">${[evidence,language,consulted?'Consulté le '+consulted:'',rights].filter(Boolean).map(value=>text(value)).join(' · ')}</p>`:''}</li>`);
    const sectionText=sections=>sections.map(([title,body],index)=>`<h3${literatureCopy?` id="${e(lesson.id)}-lesson-section-${index}"`:''}>${text(title)}</h3>${body.split('\n\n').map(paragraph=>`<p>${text(paragraph)}</p>`).join('')}${
      lesson.id==='evolution-humaine'&&index===0?evolutionLivingKinship():
      index===2&&lesson.periodOverview?lesson.periodOverview:
      lesson.id==='evolution-humaine'&&index===4?historyCycleEvidence(lesson):''}${literatureCopy?a1TextualExampleMarkup(course.key,lesson.id,title):''}${literatureCopy?literatureStudyFigureMarkup(lesson,index):''}`).join('');
    const chapter=lesson.physicsExplained;
    const inquiry=chapter?physicsInquiryItem(lesson.id):null;
    const a1=chapter?null:a1InquiryFor(course.key,lesson.id);
    const courseSections=lesson.historyProofReading?[...lesson.sections.slice(0,-1),lesson.historyProofReading,lesson.sections.at(-1)]:lesson.sections;
    const main=course.key==='biologie-marine'?marineReadingPlan(lesson,text,true).body:vectorApplied?`<section aria-label="Avant la théorie"><h3>Avant la théorie</h3>${a1InquirySetupMarkup(a1)}<p>${text(a1[0])}</p><p>${text(a1[1])}</p></section>
      ${engineeringVectorReading()}${mathMouvementSources()}
      <details><summary>Exemple guidé du parcours ingénieur</summary><p>${text(mathematiquesAppliqueesA1WorkedCases[lesson.id][1])}</p></details>`+(a1?`<h3>Réutiliser la notion</h3><p>${text(a1[4])}</p>`:''):chapter?(inquiry?`<h3>Avant la théorie : ${text(inquiry.question)}</h3>${physicsInquirySetup(inquiry)}<p>${text(inquiry.prediction)}</p><p>Note ta prédiction avant de lire la suite. Le campus permet de la confronter à la mise à l’épreuve et de relire le retour.</p>`:'')+(lesson.powerPilot?lesson.sections.slice(chapter.start).map((_,i)=>powerSequence(lesson,i,t=>t,true)).join(''):sectionText(lesson.sections.slice(chapter.start)))+
      `<h3>Vérifier que j’ai compris</h3><p>${text(chapter.check[0])}</p>
      <h3>Problème inédit</h3><p>${text(physicsPracticeData(lesson,'transfer')[0])}</p>
      <p>Pour enregistrer une tentative, ouvrir le corrigé ou faire le rappel à J+7, utilise le cours dans le campus, même hors connexion.</p>
      <details><summary>Fiche de révision</summary>${sectionText(lesson.sections.slice(0,chapter.start))}</details>`:(a1?`<h3>Une question avant la théorie</h3>${course.key==='logique'&&lesson.id==='premisses'?a1InquirySetupMarkup(a1):''}<p>${text(a1[0])}</p>${course.key==='logique'&&lesson.id==='premisses'?'':a1InquirySetupMarkup(a1)}<p>${text(a1[1])}</p>`:'')+sectionText(courseSections)+(a1?`<h3>Réutiliser la notion</h3><p>${text(a1[4])}</p><p>Le retour corrigé et le rappel différé sont disponibles dans le campus.</p>`:'');
    return `<article id="lecon-${index+1}"><h2>${text(lesson.title)}</h2><p>${text(lesson.goal)}</p><p>${text(lesson.overview)}</p>
      ${main}${table}${lessonProgramMarkup(lesson)}
      ${lesson.dossier?`<h3${literatureCopy?` id="${e(lesson.id)}-dossier"`:''}>Dossier</h3><p>${literatureCopy?text(lesson.dossier).replaceAll("\n\n","</p><p>"):text(lesson.dossier)}</p>`:''}
      ${lesson.activity?`<h3>Exercice</h3>${course.key==='biologie-marine'?marineTaskMarkup(lesson):`<p>${text(lesson.activity)}</p>`}<details><summary>Corrigé</summary><p>${(marineCopy||literatureCopy)?text(lesson.correction).replaceAll('\n\n','</p><p>'):text(lesson.correction)}</p></details>`:''}
      ${literatureCopy&&lesson.correctionAfterAttempt&&lesson.assessmentGuide?.answer?`<h3>Séminaire</h3><p>${text(lesson.seminar)}</p><details><summary>Discussion et barème</summary><p>${text(lesson.assessmentGuide.answer)}</p><ul>${lesson.assessmentGuide.rubric.map(r=>'<li>'+text(r)+'</li>').join('')}</ul></details><p>${text(lesson.review)}</p>`:''}
      ${quiz}${sources?`<h3>Références</h3>${sources}`:''}
      <p><a href="#sommaire">Retour au sommaire</a></p></article>`;
  }).join('');
  const literatureExams=course.key==='litterature'&&typeof writtenProjects!=='undefined'?
    writtenProjects.filter(p=>p.literaturePhase6).sort((a,b)=>{
      const order=id=>id.includes('annee1')?7:Number(id.match(/cycle(\d+)/)?.[1]||0)+(id.endsWith('variante')?0.5:0);
      return order(a.id)-order(b.id);
    }):[];
  const examAppendix=literatureExams.length?`<section aria-labelledby="literature-exam-appendix"><h2 id="literature-exam-appendix">Évaluations · sujets et barèmes</h2>
    <p>Cette copie est en lecture seule. Rédige d’abord ta réponse séparément avant de déplier le corrigé. Pour enregistrer les deux copies et les notes, utilise le Campus, même hors connexion.</p>
    ${literatureExams.map(p=>`<section class="literature-exam-copy" aria-labelledby="copy-${e(p.id)}"><h3 id="copy-${e(p.id)}">${e(p.title)}</h3><p>${e(p.question)}</p><p>${e(p.examGuide)}</p><h4>Barème sur 20</h4><ul>${p.rubric.map(r=>`<li>${e(r)}</li>`).join('')}</ul><details><summary>Corrigé indicatif · après la première copie</summary>${p.correction.split('\n\n').map(part=>`<p>${e(part)}</p>`).join('')}</details><p><a href="#sommaire">Retour au sommaire</a></p></section>`).join('')}</section>`:'';
  return `<!doctype html><html lang="fr"><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${text(course.title)} · Academia Universalis</title>
    <style>.sea-method,.sea-tasks{overflow-wrap:anywhere}.sea-rule{padding:.6em;border-left:3px solid #08786d;white-space:pre-wrap}.sea-tasks li{margin-bottom:.8em}.marine-photo { margin:1.15rem auto; max-width:35rem; break-inside:avoid; overflow-wrap:anywhere; }
.marine-photo img { display:block; margin:auto; width:auto; max-width:100%; height:auto; max-height:26rem; border-radius:.8rem; }
.marine-photo figcaption { padding:.85rem .25rem; text-align:left; font-size:1rem; line-height:1.55; }
.marine-photo figcaption strong { font-size:1.1rem; }
.marine-photo figcaption p { margin:.45rem 0; }
.marine-photo summary { padding:.7rem 0; cursor:pointer; font-weight:600; }
.marine-photo figcaption small { display:block; margin-top:.6rem; font-size:.84rem; white-space:normal; }
.literature-source-metadata,.literature-exam-copy{overflow-wrap:anywhere}.literature-exam-copy{border-top:1px solid #cddbd5;padding:1rem 0}.literature-exam-copy p{white-space:pre-line}.a1-textual-example{margin:1rem 0;padding:.6rem .8rem;border:1px solid #cddbd5;border-left:3px solid #39766a;border-radius:.5rem;background:#fff;overflow-wrap:anywhere}.a1-textual-example p:first-child{margin-top:0}.a1-textual-example p:last-child{margin-bottom:0}.math-reading-figure{margin:1rem 0;padding:.75rem;border:1px solid #cddbd5;border-radius:.75rem;background:#f7faf9;--math-figure-bg:#f7faf9;break-inside:avoid;overflow-wrap:anywhere}.math-figure-heading{display:grid;gap:.3rem}.math-reading-figure svg{display:block;width:100%;max-width:430px;height:auto;margin:.55rem auto}.math-reading-figure figcaption small{display:block;margin-top:.35rem}.power-step{padding:.75rem 0;border-bottom:1px solid #b8cbc5}.power-step summary{font-weight:bold}.power-step aside{margin:1rem 0;padding:.75rem;background:white}.power-rule strong,.power-break{display:block;margin-top:.7rem}.power-figure{margin:1rem auto;max-width:28rem;break-inside:avoid}.power-figure svg{display:block;width:100%}body{color:#183b38;background:#f4f6f5;font:1rem/1.65 system-ui,sans-serif;max-width:56rem;margin:auto;padding:1rem}article{border-top:1px solid #b8cbc5;padding-block:1rem}a{color:#17665b;overflow-wrap:anywhere}td,th{padding:.35rem;text-align:left;border:1px solid #b8cbc5;overflow-wrap:anywhere}table{border-collapse:collapse;width:100%;table-layout:fixed}pre{max-width:100%;overflow-x:auto}summary{cursor:pointer}</style>
    <h1>${text(course.title)}</h1><p>Academia Universalis · Année ${course.year||1} · Copie du ${localStudyDate()}</p><p>Les références externes s’ouvrent avec Internet. Pour retrouver tes notes et enregistrer ta progression, ouvre le campus.</p>
    <h2 id="sommaire">Sommaire</h2><ol>${course.lessons.map((lesson,index)=>`<li><a href="#lecon-${index+1}">${text(isMouvement(lesson)?mathMouvementDossier.title:lesson.title)}</a></li>`).join('')}</ol>${literatureExams.length?`<p><a href="#literature-exam-appendix">Évaluations · 8 sujets et barèmes</a></p>`:''}${lessons}${examAppendix}</html>`;
}

function offlineCourseControls(course) {
  const panel=document.createElement('section');
  panel.className='card';
  panel.innerHTML='<h3>Lecture hors connexion</h3><button data-save-pack>Enregistrer sur cet appareil</button> <button data-download-pack>Télécharger le fichier HTML</button> <a data-open-pack hidden>Lire la copie enregistrée</a> <button data-remove-pack hidden>Retirer la copie</button><p role="status"></p>';
  const save=panel.querySelector('[data-save-pack]');
  const remove=panel.querySelector('[data-remove-pack]');
  const link=panel.querySelector('a');
  const status=panel.querySelector('[role=status]');
  const url=offlineCourseURL(course);
  link.href=url.href;
  link.target='_blank';
  link.rel='noopener';
  function mark(available){
    link.hidden=remove.hidden=!available;
    save.textContent=available?'Actualiser la copie':'Enregistrer sur cet appareil';
    status.textContent=available?'Copie disponible hors connexion sur cet appareil.':'Aucune copie enregistrée pour ce cours.';
  }
  async function cache(){
    if(!navigator.serviceWorker?.controller) throw new Error('Service worker unavailable');
    return caches.open(offlineCourseCache);
  }
  function initialize(){
    cache().then(async store=>mark(Boolean(await store.match(url.href)))).catch(()=>{
      save.disabled=true;
      status.textContent='Le fichier HTML reste disponible au téléchargement.';
    });
  }
  initialize();
  if(!navigator.serviceWorker?.controller)navigator.serviceWorker?.addEventListener('controllerchange',()=>{save.disabled=false;initialize();},{once:true});
  async function change(write){
    save.disabled=remove.disabled=true;
    try{
      const store=await cache();
      if(write)await store.put(url.href,new Response(offlineCourseDocument(course),{headers:{'Content-Type':'text/html; charset=utf-8'}}));
      else await store.delete(url.href);
      mark(write);
    }catch{status.textContent='Impossible de modifier la copie sur cet appareil.';}
    finally{save.disabled=remove.disabled=false;}
  }
  save.onclick=()=>change(true);
  remove.onclick=()=>change(false);
  panel.querySelector('[data-download-pack]').onclick=()=>{
    const download=URL.createObjectURL(new Blob([offlineCourseDocument(course)],{type:'text/html;charset=utf-8'}));
    const a=document.createElement('a');
    a.href=download;
    a.download='academia-'+course.key+'.html';
    a.click();
    setTimeout(()=>URL.revokeObjectURL(download),1000);
  };
  return panel;
}

const campusWorkshopCases = [
  {
    kind:'Laboratoire',title:'Forces · retrouver une accélération signée',course:'physique',lesson:'forces',
    prompt:'Un chariot de 2 kg reçoit une poussée de 6 N vers la droite et un frottement de 10 N vers la gauche. La droite est le sens positif. Quelle est son accélération ?',
    choices:['+8 m/s²','−2 m/s²','+2 m/s²'],answer:1,
    feedback:'La force résultante vaut 6 − 10 = −4 N. La masse de 2 kg donne une accélération de −2 m/s².'
  },
  {
    kind:'Atelier',title:'Histoire · comparer deux chronologies',course:'histoire',lesson:'uruk',
    prompt:'Sur une frise d’exercice, une couche contenant une tablette est datée entre 3400 et 3200 avant notre ère. Une couche d’un autre site contenant un sceau est datée entre 3300 et 3100 avant notre ère. Quelle conclusion respecte les deux intervalles ?',
    choices:['La tablette est forcément plus ancienne.','Le sceau est forcément plus ancien.','Les intervalles se recouvrent entre 3300 et 3200 avant notre ère.'],answer:2,
    feedback:'Les deux datations sont compatibles avec des événements contemporains. Pour établir un ordre strict, il faudrait des données plus précises.'
  },
  {
    kind:'Atelier',title:'Philosophie · chercher la prémisse manquante',course:'logique',lesson:'premisses',
    prompt:'« Cette décision déplaît à la majorité, donc elle est injuste. » Quelle prémisse suffirait à relier la raison donnée à la conclusion ?',
    choices:['Toute décision qui déplaît à la majorité est injuste.','Certaines décisions sont difficiles à prendre.','Toute décision injuste déplaît à la majorité.'],answer:0,
    feedback:'La première prémisse permet la déduction. Sa vérité reste à discuter. Cherche un exemple de décision juste qui déplaît à la majorité.'
  },
  {
    kind:'Atelier',title:'Littérature · comparer deux rendus d’une scène',course:'litterature',lesson:'odyssee',
    prompt:'Deux reformulations libres du même épisode donnent « Je me nomme Personne » et « Personne est mon nom ». Quel effet la seconde formulation produit-elle ?',
    choices:['Elle annonce « Personne » dès le début de la phrase.','Elle supprime la première personne dans tout le récit.','Elle transforme le discours direct en résumé indirect.'],answer:0,
    feedback:'L’antéposition expose immédiatement le mot-clé. Vérifie ensuite, dans les éditions liées au dossier, où les traducteurs placent ce mot et comment la ruse est reprise.'
  }
];

function workshopActivity(item,index) {
  const panel=document.createElement('details');
  panel.className='card';
  panel.innerHTML=`<summary>${e(item.title)}</summary><form><fieldset><legend>${e(item.prompt)}</legend>
    ${item.choices.map((choice,n)=>`<p><label><input type="radio" name="atelier-${index}" value="${n}" required> ${e(choice)}</label></p>`).join('')}
    </fieldset><button>Vérifier mon raisonnement</button><p role="status"></p></form>
    <button type="button">Relire la leçon associée</button>`;
  const form=panel.querySelector('form');
  bindChoiceQuiz(form,{key:lessonQuizKey(item.course,item.lesson,'atelier-'+index),
    items:[[item.prompt,item.choices,item.answer,item.feedback]],names:['atelier-'+index],
    onResult:(_,score,status)=>{status.textContent=(score?'Correct. ':'À revoir. ')+item.feedback;}});
  panel.lastElementChild.onclick=()=>spaceLesson(item.course,item.lesson);
  return panel;
}
