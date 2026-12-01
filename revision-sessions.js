/* V0.44.0 — composition et déroulement des séances, sans dépendance au DOM. */
const RevisionSessions = (() => {
  function create(bank, states, options) {
    const {today, minutes=15, courseKey, lessonId, mode='recommended'}=options;
    if(!Number.isFinite(minutes)||minutes<1||minutes>180) throw new RangeError('Durée invalide');
    if(!['recommended','weak','free','mixed'].includes(mode)) throw new TypeError('Mode invalide');
    const eligible=QuestionBank.select(bank,{courseKey,lessonId}).filter(q=>mode!=='weak'||AdaptiveLearning.mastery(states[q.id],today)==='fragile');
    let ordered=mode==='free'?eligible:[...eligible].sort((a,b)=>AdaptiveLearning.priority(states[b.id],today)-AdaptiveLearning.priority(states[a.id],today));
    if(mode==='mixed'){
      const groups=new Map();
      for(const q of ordered){if(!groups.has(q.courseKey))groups.set(q.courseKey,[]);groups.get(q.courseKey).push(q);}
      ordered=[];while([...groups.values()].some(g=>g.length)){for(const g of groups.values())if(g.length)ordered.push(g.shift());}
    }
    let remaining=minutes*60;
    const queue=[];
    for(const q of ordered){
      const seconds=q.kind==='quiz'?60:90;
      if(seconds>remaining) continue;
      queue.push(q.id);remaining-=seconds;
    }
    return {version:1,created:today,mode,minutes,queue,cursor:0,answers:[]};
  }
  function current(session,bank){
    return bank.find(q=>q.id===session.queue[session.cursor])||null;
  }
  function respond(session,bank,states,response,today){
    const q=current(session,bank);
    if(!q) throw new Error('Question indisponible ou séance terminée');
    let rating=response.rating;
    let correct=null;
    if(q.kind==='quiz'){
      if(!Number.isInteger(response.choice)||response.choice<0||response.choice>=q.choices.length) throw new RangeError('Choix invalide');
      correct=response.choice===q.correctIndex;
      rating=correct?(rating==='easy'?'easy':'good'):'again';
    }
    const next=AdaptiveLearning.record(states[q.id],rating,today);
    const answer={id:q.id,date:today,rating,correct,choice:q.kind==='quiz'?response.choice:null};
    return {session:{...session,cursor:session.cursor+1,answers:[...session.answers,answer]},states:{...states,[q.id]:next},feedback:{answer:q.answer,explanation:q.explanation||'',remediation:q.remediation||'',notionIds:q.notionIds||[],needsReview:rating==='again'||rating==='hard',correct}};
  }
  function summary(session){
    return {total:session.queue.length,answered:session.answers.length,remaining:Math.max(0,session.queue.length-session.cursor),complete:session.cursor>=session.queue.length,review:session.answers.filter(a=>a.rating==='again'||a.rating==='hard').length};
  }
  return Object.freeze({create,current,respond,summary});
})();
if(typeof module!=='undefined'&&module.exports) module.exports=RevisionSessions;
