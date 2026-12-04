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
 const l=(c,id)=>locateLesson(c,id).lesson;
 const exam=id=>writtenProjects.find(p=>p.id===id);
 return {rubrics:firstYearCourses[5].lessons.map(l=>[l.id,l.assessmentGuide.rubric,l.assessmentGuide.answer]),
  inflation:l('economie','inflation-indices'),jobs:l('economie','emploi-activite'),arbitrages:l('economie','arbitrages'),
  jobsTransfer:a1InquiryFor('economie','emploi-activite')[5],
  russell:l('logique','russell-ensembles'),rule:a1InquiryFor('logique','logique-satisfaisabilite')[4],
  capture:a1InquiryFor('logique','logique-portee-substitution').slice(4,6),
  ecoExam:exam('economie-annuel-examen-v0640'),logicExam:exam('logique-annee1-examen-v0640'),oldEco:exam('economie-annuel-examen'),oldLogic:exam('logique-annee1-examen')};
})()`,context);
assert.equal(result.rubrics.length,20);
for(const [id,rubric,answer] of result.rubrics){
 assert.equal(rubric.map(s=>Number(s.match(/(\d+) points$/)[1])).reduce((a,b)=>a+b),20,id);
 assert.doesNotMatch(answer,/^Critères :.*\(\d+\)/,id);
}
assert.match(result.inflation.sections[1][1],/baisse générale et durable.*variation isolée/);
assert.match(result.inflation.sources[2][3],/c2023$/);
assert.match(result.jobs.sections[2][1],/10\/70.*14,3 %.*5\/65.*7,7 %/);
assert.match(result.jobsTransfer,/chômage selon la définition de l’enquête/);
assert.match(result.arbitrages.sections[3][1],/coût d’opportunité vaut 17 €.*non 2 €/);
assert.match(result.russell.sections.find(([h])=>h==='Exercice guidé')[1],/Rₐ = \{∅, \{∅\}\} = A.*n’est pas la preuve générale/);
assert.match(result.rule,/Q vrai impose P vrai/);
assert.match(result.capture[1],/F\(v\) ∧ ∃z ∀w R\(v,z,w\)/);
assert.match(result.oldEco.question,/indices mensuels 100, 105, 103/);
assert.match(result.oldLogic.question,/P, P→Q et ¬Q/);
assert.match(result.ecoExam.question,/120 en mars et 117 en avril.*base 100 en 2023.*900 personnes/);
assert.match(result.ecoExam.correction,/−2,5 %.*60\/600 = 10 %.*540\/900 = 60 %/);
assert.ok(Math.abs((117-120)/120*100+2.5)<1e-10);
const bounds=[[false,false,false],[false,true,false],[true,false,false],[true,true,false]];
const admitted=([E,L,S],withL)=>(E||L)&&(!E||S)&&(!withL||!L||S)&&!S;
assert.equal(bounds.filter(b=>admitted(b,true)).length,0);
assert.deepEqual(bounds.filter(b=>admitted(b,false)),[[false,true,false]]);
assert.match(result.logicExam.correction,/E=faux, L=vrai, S=faux/);
console.log('Excellence phase 6 : barèmes économie, calculs, transfert et réfutation vérifiés.');
