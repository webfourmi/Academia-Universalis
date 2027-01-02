'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const patch='a1-edition-litterature-quiz-audit.js';
function assemble(withPatch){
 const env=vm.createContext({localStorage:{},document:{querySelector(){return null;},createElement(){return {set innerHTML(s){this.content={textContent:s.replace(/<[^>]+>/g,'')};}};}},window:{addEventListener(){}}});
 for(const [,file] of html.matchAll(/<script src="([^"]+)"/g)){
  if(file==='pwa.js'||(!withPatch&&file===patch))continue;
  vm.runInContext(fs.readFileSync(file,'utf8'),env,{filename:file});
 }
 vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1].split('initializeCampusHistory();')[0],env);
 return JSON.parse(vm.runInContext(`(()=>{
  const course=allStudyCourses().find(c=>c.key==='litterature');
  return JSON.stringify({lessons:course.lessons,copy:offlineCourseDocument(course),reading:course.lessons.map(l=>renderLessonPlan(l,e,'litterature').body)});
 })()`,env));
}


const old=assemble(false).lessons,{lessons,copy}=assemble(true);
const items=l=>[l.quiz,...(l.practiceQuiz?[l.practiceQuiz]:[]),...(l.quizComplement||[])];
let changed=0,all=0;
for(const [i,l] of lessons.entries()){
 const before=old[i];
 assert.deepEqual(l.sections,before.sections,l.id);
 assert.deepEqual(l.sources,before.sources,l.id);
 assert.deepEqual(l.dossier,before.dossier,l.id);
 const a=items(before),b=items(l);
 if(i>=6&&!l.literatureCycle){assert.deepEqual(l,before);continue;}
 assert.equal(a.length,5,l.id);assert.equal(b.length,5,l.id);
 let count=0;
 for(let j=0;j<5;j++){
  assert.equal(a[j][2],b[j][2],l.id);
  if(JSON.stringify(a[j])!==JSON.stringify(b[j])){changed++;count++;assert.ok(copy.includes(b[j][0].slice(0,30)),l.id);}
  all++;
 }
 assert.equal(l.revision,before.revision+(count?1:0),l.id);
}
assert.equal(all,180);assert.equal(changed,12);
assert.ok(fs.readFileSync('sw.js','utf8').includes(patch));
console.log('180 questions contrôlées : 12 révisions, 168 inchangées ; positions, sources et chapitres préservés.');
