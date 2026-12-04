const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const context=vm.createContext({localStorage:{},document:{querySelector(){return null;}},window:{addEventListener(){}}});
const html=fs.readFileSync('index.html','utf8');
for(const [,file] of html.matchAll(/<script src="([^"]+)"/g)){
  if(file!=='pwa.js') vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file});
}
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1].split('initializeCampusHistory();')[0],context);
const result=vm.runInContext(`(()=>{
 const count=(a)=>new Set(a).size;
 const answerKeys=new Set(writtenProjects.map(p=>p.id));
 const blocks=Object.fromEntries(['philosophie','psychologie','economie','chinois','methode'].map(key=>{
   const ids=a1SubjectBlocks(key).flatMap(([, ,ids])=>ids);
   const course=campusCatalog().find(c=>c.key===key);
   if(ids.length!==count(ids)||!ids.every(id=>course.lessons.some(l=>l.id===id)))throw Error('Périmètre invalide : '+key);
   return [key,ids.length];
 }));
 return {blocks,subjectKeys:a1CompleteSubjectKeys,logic:logicCycleThreeIds.length,
  math:mathFoundationLessons.length, uniqueProjects:answerKeys.size===writtenProjects.length, clips:Object.keys(a1MandarinClips).every(id=>a1ChinoisSupplement.audio[id]&&a1MandarinClips[id].length>1000),
  projects:writtenProjects.filter(p=>p.a1Graded).map(p=>({id:p.id,course:p.course,title:p.title,rubric:p.rubric,question:p.question,correction:p.correction}))};
})()`,context);
assert.equal(result.subjectKeys.length,11);
assert.equal(result.math,36);
assert.equal(result.blocks.philosophie,36);
for(const [key,n] of Object.entries(result.blocks)) assert.ok(n>=12,key+' : '+n);
assert.ok(result.logic>=6);
assert.ok(result.uniqueProjects);
assert.ok(result.clips);
for(const course of ['math','logique','philosophie','psychologie','economie','chinois','methode']){
 assert.ok(result.projects.some(project=>project.course===course&&/ann(?:e|u)/.test(project.id)),course);
}
for(const p of result.projects){
 assert.ok(p.title&&p.question.length>65&&p.correction.length>90,p.id);
 const points=p.rubric.map(row=>Number(String(row).match(/(?:^|\D)(\d+)\s*(?:points?|pts)?\s*$/i)?.[1]));
 assert.equal(points.reduce((sum,n)=>sum+n,0),20,p.id);
}
assert.ok(fs.readFileSync('sw.js','utf8').includes('./docs/programmes-premiere-annee.html'));
console.log('Première année : programmes, identifiants, évaluations et cache vérifiés.');
