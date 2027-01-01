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
    const search=previous.route?.kind==='tab'&&previous.route.tab===11&&v.querySelector('#campus-space-search');
    const directory=search?{query:search.value,group:campusDirectorySelection,space:v.contains(document.activeElement)?document.activeElement.dataset.space:undefined}:previous.directory;
    const marineTool=v.querySelector('.marine-tools[data-selected-tool]')?.dataset.selectedTool;
    history.replaceState({academia:{...previous,scroll:scrollY,directory,marineTool}},'');
    history.pushState({academia:{route,scroll:0}},'');
  } else {
    history.replaceState({academia:{route,scroll:0}},'');
  }
  syncPrimaryNavigation(route);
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
      case 'adaptive-revision': showAdaptiveRevision(); break;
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
      case 'space':
        if(route.name==='Planning')planningViewDay=entry.planningDay;
        showSpace(route.name,route.projectId);
        break;
      case 'projects': showWrittenProjects(route.projectId); break;
      case 'tolkien-2027': showTolkien2027(); break;
      case 'assessment':
      case 'assessment-result': {
        const assessment = assessmentOptions().find(item=>item.key===route.key);
        if (!assessment) break;
        if (route.kind==='assessment-result' && route.version===quizVersion(assessment.items.map(item=>item.quiz))) showAssessmentResult(assessment,route.selections);
        else showAssessment(assessment);
        break;
      }
    }
    if(route.kind==='tab'&&route.tab===11&&entry.directory){
      const search=v.querySelector('#campus-space-search');
      campusDirectorySelection=['','0','1','2'].includes(entry.directory.group)?entry.directory.group:'';
      search.value=entry.directory.query;
      search.dispatchEvent(new Event('input'));
      const space=[...v.querySelectorAll('[data-space]')].find(button=>button.dataset.space===entry.directory.space&&!button.closest('[hidden]'));
      space?.focus({preventScroll:true});
    }
    const tool=entry.marineTool&&[...v.querySelectorAll('.marine-tools button')].find(
      button=>button.dataset.campusClick===entry.marineTool);
    if(tool){
      const guide=tool.closest('details');
      if(guide)guide.open=true;
      tool.focus({preventScroll:true});
    }else if(route.kind!=='tools')focusCampusContent(false);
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
