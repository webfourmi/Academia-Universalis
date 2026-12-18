/* V1.0 · Profil local facultatif, sans compte ni télémétrie.
   Les préférences pédagogiques existantes restent la seule source de vérité. */
function studentDisplayName(){
  return validStudentProfile(S.studentProfile)?S.studentProfile?.displayName||'':'';
}

function firstStudentSetup(){
  return Boolean(campusStartup.fresh&&!S.curriculum&&!S.studyPlan&&!S.history&&
    Object.keys(S.done).length===0&&Object.keys(S.notes).length===0);
}

function profileNameForm({onboarding=false}={}){
  const fresh=onboarding&&firstStudentSetup();
  const panel=document.createElement('section');
  panel.className='card student-profile-card';
  panel.id=onboarding?'student-welcome':'student-profile';
  panel.innerHTML=`
    <h3>${onboarding?'Bienvenue dans ton université':'Mon identité'}</h3>
    <p>${onboarding?'Comment souhaites-tu être appelé ?':'Tu peux modifier ou effacer ton prénom ou pseudonyme.'}</p>
    <form class="student-profile-form">
      <label for="student-name">Prénom ou pseudonyme</label>
      <input id="student-name" name="displayName" autocomplete="given-name" maxlength="60" value="${e(studentDisplayName())}" ${onboarding?'required':''}>
      ${fresh?`
      <label for="welcome-curriculum">Parcours</label>
      <select id="welcome-curriculum" name="curriculum">
        <option value="libre">Apprentissage libre</option>
        ${Object.entries(curricula).map(([id,program])=>`<option value="${e(id)}">${e(program.title)}</option>`).join('')}
      </select>
      <label for="welcome-hours">Niveau et rythme indicatif</label>
      <select id="welcome-hours" name="hours">${[3,6,10].map((h,i)=>`<option value="${h}" ${h===S.hours?'selected':''}>${studyLevels[i][0]} · ${h} h/semaine</option>`).join('')}</select>
      <label for="welcome-minutes">Temps disponible par jour (minutes)</label>
      <input type="number" id="welcome-minutes" name="minutes" min="5" max="240" required value="30">
      <small>Tu pourras ensuite adapter chaque jour de la semaine dans le planning.</small>`:''}
      <div class="student-profile-actions">
        <button type="submit" class="active">${onboarding?'Continuer':'Enregistrer'}</button>
        ${onboarding?'<button type="button" data-profile-skip>Plus tard</button>':''}
      </div>
      <p role="status"></p>
    </form>
    <small>Le prénom est conservé sur cet appareil et dans tes sauvegardes. Aucun compte n’est nécessaire.</small>`;
  const form=panel.querySelector('form');
  const status=panel.querySelector('[role=status]');
  form.onsubmit=event=>{
    event.preventDefault();
    const fields=new FormData(form);
    const studentProfile={displayName:String(fields.get('displayName')||'').trim()};
    if(!validStudentProfile(studentProfile)||(onboarding&&!studentProfile.displayName)){
      status.textContent=onboarding?'Saisis un prénom ou pseudonyme de 1 à 60 caractères, ou choisis Plus tard.':'Saisis un prénom ou pseudonyme de 60 caractères au maximum.';return;
    }
    const next={studentProfile};
    // A user returning with an existing study plan must never have it replaced by onboarding.
    if(fresh&&firstStudentSetup()){
      const hours=Number(fields.get('hours')), minutes=Number(fields.get('minutes'));
      const curriculum=String(fields.get('curriculum')||'');
      if(![3,6,10].includes(hours)||!validCurriculum(curriculum)||!curriculum||!validDailyMinutes(minutes)){
        status.textContent='Vérifie ton parcours et ton temps quotidien.';return;
      }
      Object.assign(next,{curriculum,hours,studyPlan:{dailyMinutes:Array(7).fill(minutes),priority:'',from:'',to:''}});
    }
    if(!auditSave(next)){status.textContent='Enregistrement impossible.';return;}
    if(onboarding){
      // Change the current entry instead of letting Back restore the unconfigured path.
      const current=history.state?.academia;
      if(next.curriculum&&current?.route)history.replaceState({academia:{...current,route:{...current.route,curriculum:curriculumMode()}}},'');
      render();return;
    }
    showStudentProfile('Profil enregistré.');
  };
  panel.querySelector('[data-profile-skip]')?.addEventListener('click',()=>{
    if(auditSave({studentProfile:{displayName:''}}))render();
    else status.textContent='Enregistrement impossible.';
  });
  return panel;
}

function showStudentProfile(message=''){
  v.innerHTML='<h2>Mon profil</h2>';
  v.append(profileNameForm());
  const prefs=document.createElement('section');
  prefs.className='card student-profile-card';
  prefs.innerHTML=`<h3>Mes études</h3>
    <div class="student-profile-setting"><div><strong>Parcours</strong><p>${curriculumMode()==='libre'?'Apprentissage libre':e(curricula[curriculumMode()].title)}</p></div><button type="button" id="profile-curriculum">Modifier</button></div>
    <label class="student-profile-setting" for="profile-hours"><span><strong>Niveau et rythme indicatif</strong></span><select id="profile-hours">${[3,6,10].map((h,i)=>`<option value="${h}" ${h===S.hours?'selected':''}>${studyLevels[i][0]} · ${h} h/semaine</option>`).join('')}</select></label>
    <div class="student-profile-setting"><strong>Temps disponible et planning</strong><button type="button" data-campus-click="showSpace|Planning">Modifier</button></div>
    <p role="status">${e(message)}</p>`;
  prefs.querySelector('#profile-curriculum').onclick=()=>{
    const selector=document.querySelector('#curriculum-mode');
    selector.scrollIntoView({block:'center'});selector.focus({preventScroll:true});
  };
  prefs.querySelector('#profile-hours').onchange=event=>{
    const hours=Number(event.target.value);
    if([3,6,10].includes(hours)&&auditSave({hours}))showStudentProfile('Niveau et rythme enregistrés.');
    else event.target.value=S.hours;
  };
  v.append(prefs);
  const links=document.createElement('section');
  links.className='card student-profile-card';
  links.innerHTML=`<h3>Suivi et données</h3><div class="profile-link-list">
    <button type="button" data-campus-click="go|13">Ma progression et mes évaluations</button>
    <button type="button" data-campus-click="showAdaptiveRevision">Révisions intelligentes</button>
    <button type="button" data-campus-click="showSpace|Portfolio">Mon portfolio</button>
    <button type="button" data-campus-click="go|15">Mes données et sauvegardes</button>
    <button type="button" data-campus-click="go|7">Charte universitaire</button>
    <button type="button" id="profile-pwa">Installation et mises à jour</button>
  </div>`;
  links.querySelector('#profile-pwa').onclick=()=>document.querySelector('#campus-installation').click();
  v.append(links,universityDashboard());
}

// Today's plan is calculated from the actual schedule. Rest days remain rest days.
function studentTodayPanel(){
  const today=localStudyDate();
  const plan=S.studyPlan||{days:[0,2,4],minutes:S.hours*20,priority:'',from:'',to:''};
  const slot=adaptiveSchedule(plan,curriculumStudyItems()).find(item=>item.day===today);
  const panel=document.createElement('section');
  panel.className='card student-today';
  panel.innerHTML=`<div class="student-section-heading"><h3>Mon programme du jour</h3><button type="button" data-campus-click="showSpace|Planning">Planning</button></div>
    ${slot?`<p><strong>${e(slot.minutes)} min prévues</strong></p>${slot.kind?`<button type="button" class="student-activity" data-today-activity><span>${e(planningLabels[slot.kind])}</span><strong>${e(slot.title)}</strong></button>`:'<p>Relecture ou exercice libre.</p>'}`:'<p>Aucun créneau prévu aujourd’hui. Tu peux reprendre un cours librement.</p>'}
    <button type="button" data-campus-click="showAdaptiveRevision">Révisions intelligentes</button>`;
  if(slot?.kind)panel.querySelector('[data-today-activity]').onclick=()=>openPlanningActivity(slot);
  return panel;
}

// The subject summary shares the same completion rules as the curriculum and planning.
function subjectProgressItems(courses){
  const items=courses.filter(Boolean).flatMap(course=>(course.lessons||[]).map(lesson=>({key:lessonProgressKey(course.key,lesson.id)})));
  return [...new Map(items.map(item=>[item.key,item])).values()];
}
function subjectProgressMarkup(items,label){
  if(!items.length)return '<p class="subject-status">Cours à venir</p>';
  const completed=items.filter(studyItemComplete).length;
  return `<div class="subject-progress"><span>${completed} / ${items.length} leçons validées</span><progress aria-label="${e('Progression '+label)}" value="${completed}" max="${items.length}"></progress></div>`;
}
