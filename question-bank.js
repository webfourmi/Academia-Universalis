/* V0.44.0 — catalogue local issu exclusivement des contenus éditoriaux existants. */
const QuestionBank = (() => {
  const difficulties = ['recall','understanding','application','analysis','argumentation','transfer'];
  function build(courses, cardsFor, supplementaryQuestions = ()=>[]) {
    const questions = new Map();
    for (const course of courses) {
      for (const lesson of course.lessons || []) {
        const scope = [course.key, lesson.id].map(encodeURIComponent).join(':');
        function insert(kind, prompt, answer, extra = {}) {
          if(typeof prompt !== 'string' || !prompt.trim() || typeof answer !== 'string' || !answer.trim()) return;
          const id = extra.itemId ? scope+':item:'+encodeURIComponent(extra.itemId) : scope+':'+kind+':'+encodeURIComponent(prompt.normalize('NFC').trim());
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
          }else insert('recall',q.prompt,q.answer,extra);
        }
        const cards = cardsFor(lesson);
        for(const [index,card] of (Array.isArray(cards)?cards:[]).entries()) {
          if(!Array.isArray(card)) continue;
          insert('recall',card[0],card[1],{legacyIndex:index});
        }
      }
    }
    return [...questions.values()];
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
  return Object.freeze({build,select,coverage});
})();
if(typeof module!=='undefined' && module.exports) module.exports=QuestionBank;
