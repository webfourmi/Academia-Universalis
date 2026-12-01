/* V0.44.0 — planning de révision local, sans modifier le planning historique. */
const AdaptivePlanning = (() => {
  function build({days,bank,states,lessons=[],priorityCourse=null}) {
    const scheduled=new Set(), introduced=new Set();
    return days.map(({day,minutes})=>{
      if(!Number.isFinite(minutes)||minutes<0||minutes>1440) throw new RangeError('Durée invalide');
      const activities=[]; let remaining=Math.floor(minutes);
      const cost=q=>q.kind==='quiz'?1:1.5;
      const score=q=>AdaptiveLearning.priority(states[q.id],day)+(q.courseKey===priorityCourse?10:0);
      const due=bank.filter(q=>!scheduled.has(q.id)&&states[q.id]?.due&&states[q.id].due<=day).sort((a,b)=>score(b)-score(a));
      const weak=bank.filter(q=>!scheduled.has(q.id)&&AdaptiveLearning.mastery(states[q.id],day)==='fragile').sort((a,b)=>score(b)-score(a));
      function allocate(pool,budget,kind){
        const ids=[];let spent=0;
        for(const q of pool){
          if(scheduled.has(q.id)||spent+cost(q)>budget||spent+cost(q)>remaining)continue;
          ids.push(q.id);scheduled.add(q.id);spent+=cost(q);
        }
        if(ids.length){activities.push({kind,minutes:spent,questionIds:ids});remaining-=spent;}
      }
      allocate(due,Math.ceil(minutes*.4),'review');
      allocate(weak,Math.ceil(minutes*.2),'consolidation');
      const next=[...lessons].filter(l=>!l.completed&&!introduced.has(l.key)&&Number.isFinite(l.minutes)&&l.minutes>0&&l.minutes<=remaining).sort((a,b)=>Number(b.courseKey===priorityCourse)-Number(a.courseKey===priorityCourse))[0];
      if(next){activities.push({kind:'lesson',minutes:next.minutes,lessonKey:next.key});introduced.add(next.key);remaining-=next.minutes;}
      allocate(due,remaining,'review');
      allocate(weak,remaining,'consolidation');
      return {day,minutes,activities,unallocated:remaining};
    });
  }
  return Object.freeze({build});
})();
if(typeof module!=='undefined'&&module.exports)module.exports=AdaptivePlanning;
