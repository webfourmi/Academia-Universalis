/* V0.44.0 — synthèse des preuves de mémorisation, distincte des notes universitaires. */
const LearningMastery = (() => {
  const levels=['unknown','fragile','understood','durable'];
  function summarize(questions,states,today){
    const counts=Object.fromEntries(levels.map(k=>[k,0]));
    let due=0,attempted=0;
    for(const q of questions){
      const state=Object.hasOwn(states,q.id)?states[q.id]:undefined;
      counts[AdaptiveLearning.mastery(state,today)]++;
      if(state?.attempts)attempted++;
      if(state?.due&&state.due<=today)due++;
    }
    const total=questions.length;
    return {total,counts,due,attempted,coverage:total?attempted/total:null,consolidated:total?(counts.understood+counts.durable)/total:null,durable:total?counts.durable/total:null};
  }
  function report(bank,states,courses,today){
    const academic=bank.filter(q=>!q.id.startsWith('personal:'));
    return courses.map(course=>{
      const questions=academic.filter(q=>q.courseKey===course.key);
      return {courseKey:course.key,...summarize(questions,states,today),lessons:(course.lessons||[]).map(lesson=>({lessonId:lesson.id,...summarize(questions.filter(q=>q.lessonId===lesson.id),states,today)}))};
    });
  }
  function notions(bank,states,today){
    const groups=new Map();
    for(const q of bank){
      if(q.id.startsWith('personal:')||!Array.isArray(q.notionIds))continue;
      for(const id of new Set(q.notionIds)){
        if(typeof id!=='string'||!id.trim())continue;
        const key=JSON.stringify([q.courseKey,id]);
        if(!groups.has(key))groups.set(key,{courseKey:q.courseKey,notionId:id,questions:[]});
        groups.get(key).questions.push(q);
      }
    }
    return [...groups.values()].map(({questions,...group})=>({...group,...summarize(questions,states,today)}));
  }
  function recurring(bank,states){
    return bank.filter(q=>!q.id.startsWith('personal:')).map(q=>{
      const history=states[q.id]?.history||[];
      const days=new Set(history.filter(h=>h.rating==='again'||h.rating==='hard').map(h=>h.date));
      return {id:q.id,courseKey:q.courseKey,prompt:q.prompt,notionIds:q.notionIds||[],remediation:q.remediation||'',difficultyDays:days.size,lastRating:history[history.length-1]?.rating};
    }).filter(q=>q.difficultyDays>=2&&['again','hard'].includes(q.lastRating)).sort((a,b)=>b.difficultyDays-a.difficultyDays);
  }
  return Object.freeze({summarize,report,notions,recurring});
})();
if(typeof module!=='undefined'&&module.exports)module.exports=LearningMastery;
