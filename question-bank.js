/* V0.44.0 — catalogue local issu exclusivement des contenus éditoriaux existants. */
const QuestionBank = (() => {
  const difficulties = ['recall','understanding','application','analysis','argumentation','transfer'];
  const legacyKey = (scope,kind,prompt) => scope+':'+kind+':'+encodeURIComponent(prompt.normalize('NFC').trim());
  function build(courses, cardsFor, supplementaryQuestions = ()=>[]) {
    const questions = new Map();
    for (const course of courses) {
      for (const lesson of course.lessons || []) {
        const scope = [course.key, lesson.id].map(encodeURIComponent).join(':');
        function insert(kind, prompt, answer, extra = {}) {
          if(typeof prompt !== 'string' || !prompt.trim() || typeof answer !== 'string' || !answer.trim()) return;
          const id = extra.itemId ? scope+':item:'+encodeURIComponent(extra.itemId) : legacyKey(scope,kind,prompt);
          if(!questions.has(id)) questions.set(id, {id, courseKey:course.key, lessonId:lesson.id, kind, prompt, answer, ...annotate(kind,prompt), ...extra});
        }
        // Métadonnées éditoriales explicites : aucune attribution automatique de notion.
        const metadata = Array.isArray(lesson.questionMetadata)?lesson.questionMetadata:[];
        const annotate = (kind,prompt) => {
          const m=metadata.find(x=>x&&x.kind===kind&&x.prompt===prompt);
          return {notionIds:Array.isArray(m?.notionIds)?[...new Set(m.notionIds.filter(x=>typeof x==='string'&&x.trim()))]:[],difficulty:difficulties.includes(m?.difficulty)?m.difficulty:null,remediation:typeof m?.remediation==='string'?m.remediation:null};
        };
        const quiz = lesson.quiz;
        if(Array.isArray(quiz) && Array.isArray(quiz[1]) && Number.isInteger(quiz[2]) && quiz[2]>=0 && quiz[2]<quiz[1].length && quiz[1].every(x=>typeof x==='string')) {
          insert('quiz',quiz[0],quiz[1][quiz[2]],{choices:[...quiz[1]],correctIndex:quiz[2],explanation:typeof quiz[3]==='string'?quiz[3]:''});
        }
        for(const q of [...(Array.isArray(lesson.revisionQuestions)?lesson.revisionQuestions:[]),...supplementaryQuestions(course,lesson)]){
          if(!q||!['quiz','recall'].includes(q.kind))continue;
          const extra={itemId:typeof q.id==='string'&&q.id.trim()?q.id:null,notionIds:Array.isArray(q.notionIds)?[...new Set(q.notionIds.filter(x=>typeof x==='string'&&x.trim()))]:[],difficulty:difficulties.includes(q.difficulty)?q.difficulty:null,remediation:typeof q.remediation==='string'?q.remediation:null};
          if(q.kind==='quiz'){
            if(!Array.isArray(q.choices)||!q.choices.every(x=>typeof x==='string')||!Number.isInteger(q.correctIndex)||q.correctIndex<0||q.correctIndex>=q.choices.length)continue;
            insert('quiz',q.prompt,q.choices[q.correctIndex],{...extra,choices:[...q.choices],correctIndex:q.correctIndex,explanation:typeof q.explanation==='string'?q.explanation:''});
          }else insert('recall',q.prompt,q.answer,{...extra,...recallAliases(scope,q)});
        }
        const cards = cardsFor(lesson);
        for(const [index,card] of (Array.isArray(cards)?cards:[]).entries()) {
          if(!Array.isArray(card)) continue;
          const identity=index===0&&card===lesson.recall ? lesson.recallIdentity : null;
          insert('recall',card[0],card[1],{legacyIndex:index,...(identity?{itemId:identity.id,...recallAliases(scope,identity)}:{})});
        }
      }
    }
    return [...questions.values()];
  }
  function recallAliases(scope,question) {
    if(!question.id||!Array.isArray(question.legacyPrompts))return {};
    return {legacyIds:[...new Set(question.legacyPrompts
      .filter(prompt=>typeof prompt==='string'&&prompt.trim())
      .map(prompt=>legacyKey(scope,'recall',prompt)))]};
  }
  // An alias means the same assessed skill, not merely a similar prompt.
  function migrateSavedRevisions(data,bank) {
    const aliases=new Map(), ambiguous=new Set(), liveIds=new Set(bank.map(q=>q.id));
    for(const {id,legacyIds=[]} of bank)for(const previous of legacyIds){
      if(liveIds.has(previous)||(aliases.has(previous)&&aliases.get(previous)!==id))ambiguous.add(previous);
      else aliases.set(previous,id);
    }
    for(const id of ambiguous)aliases.delete(id);
    const resolve=id=>aliases.get(id)||id;
    let states=data.adaptiveStates,session=data.adaptiveSession;
    if(states)for(const [oldId,newId] of aliases){
      // A mixed backup can contain both histories. Retain both rather than invent a merged score.
      if(!Object.hasOwn(states,oldId)||Object.hasOwn(states,newId))continue;
      if(states===data.adaptiveStates)states={...states};
      states[newId]=states[oldId];
      delete states[oldId];
    }
    if(session?.queue.some(id=>aliases.has(id))){
      const queue=session.queue.map(resolve);
      const answers=session.answers.map((answer,i)=>answer.id===queue[i]?answer:{...answer,id:queue[i]});
      session={...session,queue,answers};
    }
    if(states===data.adaptiveStates&&session===data.adaptiveSession)return data;
    return {...data,...(states!==data.adaptiveStates?{adaptiveStates:states}:{}),
      ...(session!==data.adaptiveSession?{adaptiveSession:session}:{})};
  }
  function select(bank, filters={}) {
    return bank.filter(q=>(!filters.courseKey||q.courseKey===filters.courseKey)&&(!filters.lessonId||q.lessonId===filters.lessonId)&&(!filters.kind||q.kind===filters.kind));
  }
  function coverage(bank,courses) {
    const counts=new Map();
    for(const q of bank) {
      const key=JSON.stringify([q.courseKey,q.lessonId]);
      counts.set(key,(counts.get(key)||0)+1);
    }
    return courses.flatMap(c=>(c.lessons||[]).map(l=>({courseKey:c.key,lessonId:l.id,count:counts.get(JSON.stringify([c.key,l.id]))||0})));
  }
  return Object.freeze({build,select,coverage,migrateSavedRevisions});
})();
if(typeof module!=='undefined' && module.exports) module.exports=QuestionBank;
