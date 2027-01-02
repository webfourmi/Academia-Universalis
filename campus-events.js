// Fixed set of campus actions. Markup supplies data, never JavaScript.
function bindCampusEvents() {
  const numeric = value => /^\d{1,2}$/.test(value);
  const slug = value => /^[a-z0-9][a-z0-9-]{0,119}$/i.test(value);
  const archiveKey = value => /^\d-\d{1,2}-\d{1,2}$/.test(value);
  const ranges = ['Plongée virtuelle','Réseaux trophiques marins','Atlas naturaliste marin','Microscope virtuel','Vidéothèque','Banc d’essai','Compétences et erreurs','Hangar robotique','Planning','Portfolio'];
  const action = (run, ...signatures) => ({run, signatures:signatures.length ? signatures : [[]]});
  const noArgs = fn => action(() => fn());
  const oneNumber = fn => action((_, n) => fn(Number(n)), [numeric]);
  const optionalTrue = fn => action((_, flag) => fn(flag === 'true'), [], [x=>x==='true']);
  const click = {
    go:oneNumber(go),
    marineKey:noArgs(()=>{
      openSubjectNotebook(notebookCourseSubject(marineBiologyCourse));
      v.querySelector('[data-key-new]').click();
    }),
    marineNotes:noArgs(()=>openSubjectNotebook(notebookCourseSubject(marineBiologyCourse))),
    marineLibrary:noArgs(()=>{
      go(5);
      const discipline=v.querySelector('[data-library-filter="discipline"]');
      discipline.value=marineBiologyCourse.title;
      discipline.dispatchEvent(new Event('change'));
    }),
    openTopTool:oneNumber(openTopTool),
    course:action((_, y, i, archived) => course(Number(y), Number(i), archived === 'true'),
      [numeric,numeric], [numeric,numeric,x=>x==='true']),
    showMath:action((_, id) => showMath(id), [], [x=>x==='cycle-1']),
    showSpace:action((_, name) => showSpace(name), [x=>ranges.includes(x)]),
    marineAtlas:action((_,id)=>showMarineAtlas(id),[slug]),
    spaceLesson:action((_, ...args) => spaceLesson(...args), [slug,slug], [slug,slug,slug]),
    openCurriculumYear:oneNumber(openCurriculumYear),
    openGuidedLesson:noArgs(openGuidedLesson),
    resumeReading:noArgs(resumeReading),
    showAntiquite:noArgs(() => showCourse(antiquite)),
    showCivilisations:noArgs(showCivilisations),
    showCompetencies:noArgs(showCompetencies),
    showAssessments:noArgs(showAssessments),
    showAdaptiveRevision:noArgs(showAdaptiveRevision),
    showWrittenProjects:noArgs(showWrittenProjects),
    showTolkien2027:noArgs(showTolkien2027),
    openInfoExam:optionalTrue(openInfoExam),
    openLogicCycleExam:oneNumber(openLogicCycleExam),
    openPhysicsYearExam:action((_, n) => openPhysicsYearExam(n==='annee1'?n:Number(n)), [n=>numeric(n)||n==='annee1']),
    openLiteratureCycleExam:oneNumber(openLiteratureCycleExam),
    openLiteratureVariantExam:noArgs(openLiteratureVariantExam),
    openLiteratureAnnualExam:noArgs(openLiteratureAnnualExam),
    openHistoryCycleOneExam:noArgs(openHistoryCycleOneExam),
    openHistoryCycleTwoExam:noArgs(openHistoryCycleTwoExam),
    openHistoryCycleThreeExam:noArgs(openHistoryCycleThreeExam),
    openHistoryCycleFourExam:noArgs(openHistoryCycleFourExam),
    openHistoryCycleFiveExam:noArgs(openHistoryCycleFiveExam),
    openHistoryAssessment:action((_, id) => openHistoryAssessment(id), [slug]),
    showEngineeringDiscipline:action((_, id) => showEngineeringDiscipline(id), [slug]),
    showEngineeringExam:action((_, id) => showEngineeringExam(id), [], [slug]),
    checkStrata:action(el => {const section=el.closest('section'); if(section)checkStrata(section);}),
    exportNotes:noArgs(exportNotes),
    backup:optionalTrue(backup),
    chooseBackupFolder:noArgs(chooseBackupFolder),
    forgetBackupFolder:noArgs(forgetBackupFolder),
    chooseRestoreFolder:noArgs(chooseRestoreFolder),
    forgetRestoreFolder:noArgs(forgetRestoreFolder),
    browseRestoreFolder:noArgs(browseRestoreFolder),
    restoreFromRememberedFolder:noArgs(restoreFromRememberedFolder),
    recoverPreviousBackup:noArgs(recoverPreviousBackup)
  };
  const change = {
    changeCurriculum:action(el => {if(el.matches('select'))changeCurriculum(el.value);}),
    compareEvolutionRanges:action(el => {const section=el.closest('section'); if(section)compareEvolutionRanges(section);}),
    importNotes:action(el => {if(el.matches('input[type=file]'))importNotes(el);}),
    restore:action(el => {if(el.matches('input[type=file]'))restore(el);}),
    saveArchiveNote:action((el, key) => {if(el.matches('textarea')){S.notes[key]=el.value;save();}}, [archiveKey]),
    saveArchiveDone:action((el, key) => {if(el.matches('input[type=checkbox]')){S.done[key]=el.checked;save();}}, [archiveKey])
  };
  for (const [type, actions] of [['click',click],['change',change]]) {
    const attr='data-campus-'+type;
    document.addEventListener(type, event => {
      const element=event.target.closest?.('['+attr+']');
      if(!element)return;
      const [name,...args]=element.getAttribute(attr).split('|');
      if(!Object.hasOwn(actions,name))return;
      const {run,signatures}=actions[name];
      if(signatures.some(signature=>signature.length===args.length&&signature.every((valid,i)=>valid(args[i])))){
        const source=type==='click'&&element.closest('.marine-tools');
        if(source)source.dataset.selectedTool=element.dataset.campusClick;
        try{run(element,...args);}
        finally{if(source)delete source.dataset.selectedTool;}
      }
    });
  }
}
