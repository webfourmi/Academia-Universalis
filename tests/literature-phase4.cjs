'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const patch='a1-edition-litterature-phase4.js';
function assemble(withPatch){
 const env=vm.createContext({localStorage:{},document:{querySelector(){return null;},createElement(){return {set innerHTML(s){this.content={textContent:s.replace(/<[^>]+>/g,'')};}};}},window:{addEventListener(){}}});
 for(const [,file] of html.matchAll(/<script src="([^"]+)"/g)){
  if(file==='pwa.js'||(!withPatch&&file===patch))continue;
  vm.runInContext(fs.readFileSync(file,'utf8'),env,{filename:file});
 }
 vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1].split('initializeCampusHistory();')[0],env);
 return JSON.parse(vm.runInContext(`(()=>{
  const course=allStudyCourses().find(c=>c.key==='litterature');
  return JSON.stringify({lessons:course.lessons,copy:offlineCourseDocument(course)});
 })()`,env));
}
const ids=['japon-heian','mahabharata-ramayana','soundiata-oralite','basho-hwang-jini','baudelaire-harjo-bacon','kalidasa-pansori','soyinka-dramaturgies','cao-xueqin-pavillon','mahfouz-el-saadawi','grace-wendt','borges-marquez-morrison'];
const before=assemble(false).lessons,{lessons,copy}=assemble(true);
assert.equal(lessons.length,39);
assert.ok(fs.readFileSync('sw.js','utf8').includes(patch));
assert.equal(lessons.filter(l=>ids.includes(l.id)).length,11);
for(const [i,l] of lessons.entries()){
 const old=before[i];
 if(!ids.includes(l.id)){assert.deepEqual(l,old,l.id);continue;}
 assert.equal(l.id,old.id);
 assert.equal(l.revision,old.revision+1);
 assert.equal(l.sections.length,old.sections.length);
 let added=0;
 l.sections.forEach(([heading,body],j)=>{
  const [title,previous]=old.sections[j];
  assert.equal(heading,title);
  const paragraphs=body.split('\n\n'),original=previous.split('\n\n');
  assert.deepEqual(paragraphs.slice(0,original.length),original,l.id);
  added+=paragraphs.length-original.length;
 });
 assert.equal(added,2,l.id);
 assert.equal(l.correctionAfterAttempt,true);
 assert.match(l.correction,/Autre lecture recevable/);
 assert.equal(l.assessmentGuide.rubric.reduce((sum,c)=>sum+parseInt(c,10),0),20);
 for(const key of ['exercise','seminar'])assert.ok(l.assessmentGuide[key].every(n=>l.sections[n]),l.id);
 for(const part of [l.dossier,l.activity,l.correction,l.seminar,l.assessmentGuide.answer,l.review,l.diagram[0]]){
  for(const p of part.split('\n\n'))assert.ok(copy.includes(p.slice(0,40)),l.id+' · '+p.slice(0,40));
 }
 for(const [,refs] of [l.dossier,...l.sections.map(s=>s[1])].join(' ').matchAll(/\[([\d, ]+)\]/g))
  for(const n of refs.split(','))assert.ok(l.sources[Number(n)-1]?.[3].startsWith('https://'),l.id);
}
console.log('11 dossiers, 22 paragraphes ajoutés, repères préservés, exercices et séminaires autonomes, 28 autres leçons inchangées par le module.');
