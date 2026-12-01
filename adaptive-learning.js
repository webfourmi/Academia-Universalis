/* V0.44.0 — moteur local, indépendant du DOM et des anciennes sauvegardes. */
const AdaptiveLearning = (() => {
  const intervals = [1, 2, 4, 7, 14, 30];
  const day = value => {
    if(typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new TypeError('Date invalide');
    const d = new Date(value+'T00:00:00Z');
    if(!Number.isFinite(+d)||d.toISOString().slice(0,10)!==value) throw new TypeError('Date invalide');
    return d;
  };
  const add = (date,n) => new Date(+day(date)+n*86400000).toISOString().slice(0,10);
  const empty = () => ({step:0, attempts:0, successes:0, streak:0, days:[], last:null, due:null, history:[]});
  function record(previous, rating, today) {
    day(today);
    if(!['again','hard','good','easy'].includes(rating)) throw new TypeError('Évaluation invalide');
    const p = previous || empty();
    if(p.last && today < p.last) throw new RangeError('Date antérieure');
    const correct = rating==='good'||rating==='easy';
    const eligible = !p.last || (p.last!==today && (!p.due || p.due<=today));
    const step = !correct ? Math.max(0,p.step-(rating==='again'?2:1)) : eligible && p.last ? Math.min(intervals.length-1,p.step+1) : p.step;
    const days = correct ? [...new Set([...p.days,today])].slice(-30) : p.days;
    const due = correct && !eligible ? p.due : add(today,correct?intervals[step]:1);
    return {step, attempts:p.attempts+1, successes:p.successes+Number(correct), streak:correct?(eligible?p.streak+1:p.streak):0, days,last:today,due,history:[...p.history,{date:today,rating}].slice(-100)};
  }
  function mastery(state,today) {
    day(today);
    if(!state||!state.attempts) return 'unknown';
    if(state.streak===0 || state.days.length<2) return 'fragile';
    if(state.streak>=4 && state.days.length>=4 && state.step>=3 && today<=add(state.due,7)) return 'durable';
    return 'understood';
  }
  function priority(state,today) {
    day(today);
    if(!state||!state.attempts) return 20;
    const overdue=state.due?Math.floor((+day(today)-+day(state.due))/86400000):0;
    return (state.due&&state.due<=today?40+Math.min(30,overdue):0)+(mastery(state,today)==='fragile'?25:0);
  }
  return Object.freeze({record,mastery,priority,empty});
})();
if(typeof module!=='undefined' && module.exports) module.exports=AdaptiveLearning;
