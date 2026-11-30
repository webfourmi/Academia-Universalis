/* V0.44.0 — cartes personnelles issues du carnet, sans modifier les notes. */
const ActiveNotebook = (() => {
  function clean(value,max) {
    if(typeof value!=='string'||!value.trim()||value.length>max) throw new TypeError('Texte invalide');
    return value.trim();
  }
  function create(cards,input,id,today) {
    id=clean(id,200);
    if(!/^[a-zA-Z0-9_-]+$/.test(id)||cards.some(c=>c.id==='personal:'+id)) throw new Error('Identifiant invalide ou déjà utilisé');
    if(!/^\d{4}-\d{2}-\d{2}$/.test(today)) throw new TypeError('Date invalide');
    const card={id:'personal:'+id,kind:'recall',courseKey:clean(input.courseKey,200),lessonId:input.lessonId?clean(input.lessonId,200):null,prompt:clean(input.prompt,2000),answer:clean(input.answer,10000),sourceNote:input.sourceNote?clean(input.sourceNote,500):null,created:today,archived:false};
    return [...cards,card];
  }
  function archive(cards,id,archived=true) {
    return cards.map(c=>c.id===id?{...c,archived:Boolean(archived)}:c);
  }
  function edit(cards,id,input) {
    return cards.map(c=>c.id===id?{...c,prompt:clean(input.prompt,2000),answer:clean(input.answer,10000)}:c);
  }
  function combine(bank,cards) {
    const ids=new Set(bank.map(q=>q.id));
    return [...bank,...cards.filter(c=>!c.archived&&!ids.has(c.id))];
  }
  function valid(cards) {
    return Array.isArray(cards)&&cards.length<=10000&&new Set(cards.map(c=>c?.id)).size===cards.length&&cards.every(c=>c&&typeof c.id==='string'&&/^personal:[a-zA-Z0-9_-]{1,200}$/.test(c.id)&&c.kind==='recall'&&typeof c.courseKey==='string'&&c.courseKey.trim()&&c.courseKey.length<=200&&(c.lessonId===null||typeof c.lessonId==='string'&&c.lessonId.length<=200)&&typeof c.prompt==='string'&&c.prompt.trim()&&c.prompt.length<=2000&&typeof c.answer==='string'&&c.answer.trim()&&c.answer.length<=10000&&(c.sourceNote===null||typeof c.sourceNote==='string'&&c.sourceNote.length<=500)&&typeof c.archived==='boolean'&&typeof c.created==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(c.created));
  }
  return Object.freeze({create,archive,edit,combine,valid});
})();
if(typeof module!=='undefined'&&module.exports) module.exports=ActiveNotebook;
