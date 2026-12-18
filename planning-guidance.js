function planningPrerequisites(item, byCourseReference) {
  const reference=item.course.key+':'+item.lesson.id;
  if(item.course.key==='robotique'&&Object.hasOwn(engineeringRobotPrerequisites,item.lesson.id)){
    return engineeringRobotPrerequisites[item.lesson.id].map(ref=>byCourseReference.get(ref))
      .filter(candidate=>candidate&&!studyItemComplete(candidate)).map(candidate=>candidate.lesson.title);
  }
  const parents=new Set(engineeringCompetencies.filter(([, , ,refs])=>refs.includes(reference)).flatMap(([, ,ids])=>ids));
  return engineeringCompetencies.filter(([id,,,refs])=>{
    if(!parents.has(id)||engineeringMasteryLevel(id)>=2)return false;
    const available=refs.map(ref=>byCourseReference.get(ref)).filter(Boolean);
    return available.length>0&&available.some(candidate=>!studyItemComplete(candidate));
  }).map(([,label])=>label);
}

function planningPracticalItems(items) {
  if(curriculumMode()!=='mecatronique')return items.flatMap(item=>{
    const work=historyDirectedWork(item.course,item.lesson);
    const copyKey=item.course.key+':'+item.lesson.id+':td:0';
    if (!work || !studyItemComplete(item) || S.notes[copyKey]?.trim()) return [];
    return [{kind:'td',courseKey:item.course.key,lessonId:item.lesson.id,title:work.title,minMinutes:work.minutes}];
  });
  const reports=S.engineeringLabReports||{};
  const labs=new Map();
  for(const item of items){
    const id=item.lesson.lab;
    if(id&&Object.hasOwn(engineeringLabs,id)&&studyItemComplete(item)&&!reports[id]?.length){
      labs.set(id,{kind:'pratique',id,title:engineeringLabs[id].title,minMinutes:30});
    }
    const reference=item.course.key+':'+item.lesson.id;
    if(item.course.key==='robotique'&&item.lesson.practice?.length&&studyItemComplete(item)&&!S.notes[reference+':td:0']?.trim()){
      labs.set(reference+':td',{kind:'td',courseKey:item.course.key,lessonId:item.lesson.id,
        section:'engineering-td-0',title:item.lesson.practice[0][0]+' · '+item.lesson.title,minMinutes:30});
    }
  }
  return [...labs.values()];
}

function planningProjectStep(items) {
  if(curriculumMode()!=='mecatronique')return;
  const refMap=new Map(items.map(item=>[item.course.key+':'+item.lesson.id,item]));
  const project=engineeringProject();
  const index=engineeringMissions.findIndex((_,index)=>!project.missions?.[index+1]?.completed);
  if(index<0)return;
  const [title,,,reference]=engineeringMissions[index];
  const lesson=refMap.get(reference);
  if(lesson&&studyItemComplete(lesson))return {kind:'projet',id:index+1,title:'AU-01 · '+title,minMinutes:45};
}

function openPlanningActivity(slot) {
  if(slot.kind==='td')spaceLesson(slot.courseKey,slot.lessonId,slot.section||'lesson-history-td');
  else if(slot.kind==='pratique')showEngineeringLab(slot.id);
  else if(slot.kind==='projet'){
    showSpace('Hangar robotique');
    const mission=v.querySelector('[data-mission="'+slot.id+'"]')?.closest('details');
    if(mission){
      mission.open=true;
      mission.querySelector('summary').focus();
      mission.scrollIntoView({block:'start'});
    }
  }else if(slot.item)showStudySession(slot.item.key,slot.minutes);
}

const planningLabels={td:'Travaux dirigés',revision:'Réviser',cours:'Étudier',pratique:'Travaux pratiques',projet:'Projet'};
