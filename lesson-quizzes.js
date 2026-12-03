function lessonQuizKey(courseKey, lessonId, kind='principal') {
  return [courseKey, lessonId, kind].join(':');
}

function quizVersion(items) {
  const serialized=JSON.stringify(items);
  let forward=2166136261, reverse=2166136261;
  for(let i=0;i<serialized.length;i++){
    forward=Math.imul(forward^serialized.charCodeAt(i),16777619);
    reverse=Math.imul(reverse^serialized.charCodeAt(serialized.length-1-i),16777619);
  }
  return `${serialized.length}-${forward>>>0}-${reverse>>>0}`;
}

function quizResult(items, choices) {
  return items.reduce((score,[,,correct],i)=>score+Number(choices[i]===correct),0);
}

function validQuizAttempts(value) {
  const map=record=>record&&typeof record==='object'&&!Array.isArray(record);
  const label=text=>typeof text==='string'&&text.length<=16000;
  return value===undefined||Boolean(map(value)&&Object.entries(value).every(([key,versions])=>
    key.length<=1500&&map(versions)&&Object.entries(versions).every(([version,data])=>{
      if(!data||!Array.isArray(data.items)||!data.items.length||data.items.length>300||
         !data.items.every(item=>Array.isArray(item)&&label(item[0])&&Array.isArray(item[1])&&item[1].length>0&&
           item[1].every(label)&&Number.isInteger(item[2])&&item[2]>=0&&item[2]<item[1].length&&label(item[3]))||
         version!==quizVersion(data.items)||!Array.isArray(data.attempts)||!data.attempts.length)return false;
      return data.attempts.every(attempt=>attempt&&typeof attempt.date==='string'&&
        /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(attempt.date)&&
        !Number.isNaN(Date.parse(attempt.date))&&Array.isArray(attempt.choices)&&attempt.choices.length===data.items.length&&
        attempt.choices.every((choice,i)=>choice===null||Number.isInteger(choice)&&choice>=0&&choice<data.items[i][1].length));
    })));
}

function currentQuizAttempts(key, items) {
  return S.quizAttempts?.[key]?.[quizVersion(items)]?.attempts||[];
}

function quizAttemptFields(key, items, choices) {
  const all=S.quizAttempts||{};
  const versions=all[key]||{};
  const version=quizVersion(items);
  const attempts=versions[version]?.attempts||[];
  const attempt={date:new Date().toISOString(),choices};
  return {quizAttempts:{...all,[key]:{...versions,[version]:{items,attempts:[...attempts,attempt]}}}};
}

function quizAttemptHistory(key, items) {
  const panel=document.createElement('details');
  panel.className='quiz-attempt-history';
  const draw=()=>{
    panel.replaceChildren();
    const versions=Object.entries(S.quizAttempts?.[key]||{});
    const version=quizVersion(items);
    const count=versions.reduce((sum,[,record])=>sum+record.attempts.length,0);
    panel.hidden=!count;
    const summary=document.createElement('summary');
    summary.textContent='Historique du quiz · '+count+(count===1?' tentative':' tentatives');
    panel.append(summary);
    for(const [id,record] of versions.sort(([a],[b])=>Number(b===version)-Number(a===version))){
      const values=record.attempts.map(({choices})=>quizResult(record.items,choices));
      const total=record.items.length;
      const best=values.reduce((max,n)=>Math.max(max,n),0);
      const group=document.createElement('details');
      const heading=document.createElement('summary');
      heading.textContent=(id===version?'Version actuelle':'Version antérieure')+
        ` · ${values.length} · Premier ${values[0]}/${total}, dernier ${values.at(-1)}/${total}, meilleur ${best}/${total}`;
      group.append(heading);
      record.attempts.forEach(({date,choices},n)=>{
        const attempt=document.createElement('details'), label=document.createElement('summary'), list=document.createElement('ol');
        label.textContent=new Date(date).toLocaleString('fr-FR')+` · ${values[n]}/${total}`;
        for(const [i,[question,options,correct,explanation]] of record.items.entries()){
          const line=document.createElement('li');
          line.textContent=`${question} — Votre réponse · ${options[choices[i]]??'Sans réponse'}. Correction · ${options[correct]}. ${explanation}`;
          list.append(line);
        }
        attempt.append(label,list);
        group.append(attempt);
      });
      panel.append(group);
    }
  };
  return {panel,draw};
}

// The adapter uses the existing controls so that specialized lessons keep their own feedback and navigation.
function bindChoiceQuiz(root, {key,items,names,submit,feedback,allowBlank=false,fields,onResult,onReset,onSaved,startFresh=false}) {
  if(!root)return;
  submit ||= root.querySelector('button:not([type]),button[type=submit]');
  feedback ||= root.querySelector('[role=status]');
  const fieldsByItem=names.map(name=>[...root.querySelectorAll('input[type=radio]')].filter(input=>input.name===name));
  const history=quizAttemptHistory(key,items);
  const retry=document.createElement('button');
  retry.type='button';
  retry.textContent='Refaire le quiz';
  retry.className='quiz-retry';
  feedback.after(retry,history.panel);
  let locked=false;
  const show=attempt=>{
    locked=Boolean(attempt);
    submit.disabled=locked;
    retry.hidden=!locked;
    if(attempt){
      fieldsByItem.forEach((radios,i)=>radios.forEach(input=>{
        input.checked=String(attempt.choices[i])===input.value;
        input.disabled=true;
      }));
      const score=quizResult(items,attempt.choices);
      if(onResult)onResult(attempt.choices,score,feedback);
      else if(items.length===1){
        const [,options,correct,explanation]=items[0];
        feedback.textContent=(score?'Réponse correcte. ':('Réponse attendue : '+options[correct]+'. '))+explanation;
      }else feedback.textContent=`${score} / ${items.length} réponses correctes.`;
    }
    history.draw();
    if(!attempt&&S.quizAttempts?.[key]&&!currentQuizAttempts(key,items).length)
      feedback.textContent='Le questionnaire a changé. Les résultats précédents restent dans l’historique.';
  };
  const submitAnswers=event=>{
    event.preventDefault();
    if(locked)return;
    const choices=fieldsByItem.map(radios=>{
      const value=radios.find(input=>input.checked)?.value;
      return value===undefined?null:Number(value);
    });
    if(!allowBlank&&choices.includes(null)){
      feedback.textContent='Choisissez une réponse pour chaque question.';
      return;
    }
    const extra=fields?.(choices,quizResult(items,choices))||{};
    if(!auditSave({...quizAttemptFields(key,items,choices),...extra}))return;
    show(currentQuizAttempts(key,items).at(-1));
    onSaved?.(choices);
  };
  if(root.tagName==='FORM')root.addEventListener('submit',submitAnswers);
  else submit.addEventListener('click',submitAnswers);
  retry.onclick=()=>{
    fieldsByItem.flat().forEach(input=>{input.checked=false;input.disabled=false;});
    feedback.replaceChildren();
    onReset?.();
    show(null);
    fieldsByItem[0][0]?.focus();
  };
  show(startFresh?null:currentQuizAttempts(key,items).at(-1));
}
