let restoringCampusRoute = false;

function focusCampusContent(scroll) {
  const active=document.activeElement;
  if(active!==v&&v.contains(active))return;
  const heading=v.querySelector('h2')||v;
  heading.setAttribute('tabindex','-1');
  heading.focus({preventScroll:true});
  if(scroll)heading.scrollIntoView({block:'start'});
}

function rememberCampusRoute(kind, fields = {}) {
  if (restoringCampusRoute) return;
  const route = {kind, tab, curriculum:curriculumMode(), ...fields};
  const previous = history.state?.academia;
  if (JSON.stringify(previous?.route) === JSON.stringify(route)) return;
  if (previous) {
    history.replaceState({academia:{route:previous.route, scroll:scrollY}},'');
    history.pushState({academia:{route,scroll:0}},'');
  } else {
    history.replaceState({academia:{route,scroll:0}},'');
  }
  if(kind!=='tools')queueMicrotask(()=>{
    if(JSON.stringify(history.state?.academia?.route)===JSON.stringify(route))focusCampusContent(true);
  });
}

function restoreCampusRoute(entry) {
  const route = entry?.route;
  if (!route) return;
  restoringCampusRoute = true;
  try {
    saveReading();
    toggleInstallation(false);
    tab = route.tab;
    if (validCurriculum(route.curriculum) && route.curriculum && curriculumMode()!==route.curriculum) {
      auditSave({curriculum:route.curriculum});
    }
    render();
    switch (route.kind) {
      case 'curriculum':
        if (curriculumMode()!=='libre') showCurriculum(route.yearIndex);
        break;
      case 'tools': toggleInstallation(true); break;
      case 'course': {
        const item = allStudyCourses().find(course=>course.key===route.key);
        if (item) showCourse(item);
        break;
      }
      case 'lesson': {
        const target = locateLesson(route.key,route.id);
        if (target) showLesson(target.course,target.index,{fromNote:route.fromNote});
        break;
      }
      case 'review': {
        const target = locateLesson(route.key,route.id);
        if (target) showQuickReview(target.course,target.index);
        break;
      }
      case 'subject': course(route.year,route.index,route.archives); break;
      case 'session': showStudySession(route.key,route.minutes); break;
      case 'mathematiques': showMath(route.space); break;
      case 'engineering-exam': showEngineeringExam(route.id); break;
      case 'engineering-lab': showEngineeringLab(route.id); break;
      case 'space': showSpace(route.name,route.projectId); break;
      case 'projects': showWrittenProjects(); break;
      case 'assessment':
      case 'assessment-result': {
        const assessment = assessmentOptions().find(item=>item.key===route.key);
        if (assessment && route.kind==='assessment') showAssessment(assessment);
        if (assessment && route.kind==='assessment-result') showAssessmentResult(assessment,route.selections);
        break;
      }
    }
    if(route.kind!=='tools')focusCampusContent(false);
    window.scrollTo({top:entry.scroll||0,behavior:'instant'});
  } finally {
    restoringCampusRoute = false;
  }
}

function initializeCampusHistory() {
  if ('scrollRestoration' in history) history.scrollRestoration='manual';
  history.replaceState({academia:{route:{kind:'tab',tab,curriculum:curriculumMode()},scroll:0}},'');
  render();
  window.addEventListener('popstate',event=>restoreCampusRoute(event.state?.academia));
}
