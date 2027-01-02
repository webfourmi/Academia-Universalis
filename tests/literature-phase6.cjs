'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script='literature-exams-a1.js';
const env=vm.createContext({});
vm.runInContext(fs.readFileSync('syntheses.js','utf8'),env);
const get=()=>JSON.parse(vm.runInContext('JSON.stringify(writtenProjects)',env));
const before=get();
vm.runInContext(fs.readFileSync(script,'utf8'),env);
const after=get();
const ids=Array.from({length:6},(_,i)=>'litterature-cycle'+(i+1)+'-examen').concat('litterature-annee1-examen');
assert.equal(after.length,before.length+1);
assert.equal(new Set(after.map(p=>p.id)).size,after.length);
for(const p of before){
 const now=after.find(q=>q.id===p.id);
 if(!ids.includes(p.id)){assert.deepEqual(now,p,p.id);continue;}
 assert.equal(now.title,p.title,p.id);
 assert.equal(now.question,p.question,p.id);
 assert.deepEqual(now.rubric.map(r=>Number(r.match(/(\d+) points$/)[1])),p.rubric.map(r=>Number(r.match(/(\d+) points$/)[1])),p.id);
 assert.notEqual(now.correction,p.correction,p.id);
 assert.equal(now.literaturePhase6,true,p.id);
}
const variant=after.find(p=>p.id==='litterature-cycle2-examen-variante');
assert.ok(variant.question.includes('Corpus original A')&&variant.question.includes('Corpus original B')&&variant.a1Graded);
assert.notEqual(variant.question,before.find(p=>p.id==='litterature-cycle2-examen').question);
const revised=after.filter(p=>p.literaturePhase6);
assert.equal(revised.length,8);
for(const p of revised){
 assert.equal(p.rubric.length,4,p.id);
 assert.equal(p.rubric.reduce((sum,r)=>sum+Number(r.match(/(\d+) points$/)[1]),0),20,p.id);
 // Verify component allocations as well as advertised totals. French decimal comma is allowed.
 for(const row of p.rubric){
  const [detail,total]=row.split(' · ').slice(-2);
  const componentSum=[...detail.matchAll(/(?:^|\s)(\d+(?:,\d+)?)(?=\s*(?:;|$))/g)].reduce((s,m)=>s+Number(m[1].replace(',','.')),0);
  assert.equal(componentSum,Number(total.match(/\d+/)[0]),p.id+' : '+row);
 }
 assert.equal(p.minutes,ids[0]===p.id||p.id==='litterature-annee1-examen'?120:90);
 assert.ok(p.examGuide.length>65&&p.correction.length>800&&p.correction.includes('Révision :'),p.id);
}
assert.ok(fs.readFileSync('index.html','utf8').includes('src="'+script+'"'));
assert.ok(fs.readFileSync('sw.js','utf8').includes(script));
assert.ok(fs.readFileSync('civilisations.js','utf8').includes('data-campus-click="openLiteratureVariantExam"'));
console.log('7 sujets et identifiants historiques inchangés, 8 barèmes détaillés équilibrés sur 20, corrections et variante indépendante.');
