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
assert.match(result.jobsTransfer,/nombre de chômeurs au sens de l’enquête par le nombre d’actifs de référence/);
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
const eco=vm.runInContext(`({
 ids: a1SubjectBlocks('economie').map(row=>row[2]),
 rows: Object.keys(economieA1WorkedCases).map(id=>[id,a1InquiryFor('economie',id)]),
 exams: writtenProjects.filter(p=>/^economie-.*examen/.test(p.id))
})`,context);
assert.deepEqual(Array.from(eco.ids,row=>row.length),[5,4,5,6]);
assert.deepEqual(Array.from(eco.rows,([id])=>id).sort(),Array.from(eco.ids.flat()).sort());
const legacy=eco.rows.map(([id,row])=>row.slice(0,8));
assert.equal(require('node:crypto').createHash('sha256').update(JSON.stringify(legacy)).digest('hex'),
 '041bbebfa28f684b4faebc6b34ae6cb6c4c6df507c30417bed6c90ba232b7b6d');
for(const [id,row] of eco.rows) assert.ok(row.length===9&&row[8].length>70,id);
for(const {id,rubric} of eco.exams){
 assert.equal(rubric.reduce((sum,s)=>sum+Number(s.match(/(\d+) points$/)[1]),0),20,id);
}
const byId=Object.fromEntries(eco.exams.map(x=>[x.id,x]));
assert.deepEqual(Object.keys(byId).sort(),['economie-annuel-examen','economie-annuel-examen-v0640','economie-cycle1-examen','economie-s1-examen','economie-s2-examen'].sort());
const pct=(a,b)=>100*(a/b-1),round=(x,n=2)=>Number(x.toFixed(n));
assert.deepEqual([28/4,2*(28/4),28-2*5-2*5],[7,14,8]);
assert.deepEqual([5,8,10].map(c=>12-c-5),[2,-1,-3]);
assert.match(byId['economie-s1-examen'].correction,/P=7 et Q=14.*excès 8.*10, 13, 15/);
assert.deepEqual([round(pct(110.16,108)),round(50/650*100,1),round(pct(1.06,1.02)),96-108],[2,7.7,3.92,-12]);
assert.match(byId['economie-s2-examen'].correction,/3,92 %.*−5 puis −12/);
assert.deepEqual([Math.floor(36/9),Math.floor(36/6),Math.floor(36/4),2*9+4*6,2*9+4*4,round(pct(103,105),1),round(pct(117,120),1),(4-8)-(5-7)],[4,6,9,42,34,-1.9,-2.5,-2]);
assert.deepEqual([36/3,36-2*9-9,round((-10/95)/(4/12)),14*90,35-20,20+100-105-20],[12,9,-.32,1260,15,-5]);
assert.match(byId['economie-cycle1-examen'].correction,/−0,32.*1 260 €.*35 − 20 = 15.*−5/);
assert.equal(round((-25/87.5)/(2/9)),-1.29);
assert.equal(round(pct(1.04,1.10)),-5.45);
assert.deepEqual([round(66/120*100-60),4*130000,round(pct(520000,500000)),(42-30)-(42-35)],[-5,520000,4,5]);
console.log('Économie A1 : 20 enquêtes autonomes, cinq examens historiques et présents vérifiés.');
const logic=vm.runInContext(`({
 ids: campusCatalog().find(c=>c.key==='logique').lessons.map(l=>l.id),
 rows:Object.keys(logiqueA1WorkedCases).map(id=>[id,a1InquiryFor('logique',id)]),
 exams: writtenProjects.filter(p=>/^logique-.*examen/.test(p.id))
})`,context);
assert.equal(logic.ids.length,19);
assert.deepEqual(Array.from(logic.rows,([id])=>id).sort(),Array.from(logic.ids).sort());
const premises=logic.rows.find(([id])=>id==='premisses')[1];
assert.equal(premises[0],'1. Quel fait la personne donne-t-elle comme raison ?');
assert.equal(premises[1],'2. Que faudrait-il vérifier pour savoir si ouvrir plus longtemps serait utile ?');
// La reformulation autorisée ne doit modifier aucun autre champ évalué.
const legacyLogic=logic.rows.map(([id,row])=>id==='premisses'?[
 'Une bibliothèque ferme son étage, donc il faudrait prolonger les horaires au rez-de-chaussée. Qu’est-ce que la phrase suppose ?',
 'Distingue ce qu’on te demande d’accepter et le lien qu’il faudrait encore défendre.',...row.slice(2,8)
]:row.slice(0,8));
assert.equal(require('node:crypto').createHash('sha256').update(JSON.stringify(legacyLogic)).digest('hex'),
 'fabf8c155273df179f5c7f695a3876203a0ccf6036524e187ee2c12df716b444');
for(const [id,row] of logic.rows) assert.ok(row.length===9&&row[8].length>70,id);
for(const {id,rubric} of logic.exams) assert.equal(rubric.reduce((sum,s)=>sum+Number(s.match(/(\d+) points$/)[1]),0),20,id);
assert.deepEqual(Array.from(logic.exams,x=>x.id).sort(),['logique-annee1-examen','logique-annee1-examen-v0640','logique-cycle1-examen','logique-cycle2-examen'].sort());
assert.match(result.logicExam.question,/n=a=r=0.*Accepter ajoute 1 à n et à a.*attendre ne change rien/);
assert.match(result.oldLogic.question,/prouve par maintien que n=a\+r/);
const implies=(a,b)=>!a||b, bool=[false,true];
const pairs=bool.flatMap(p=>bool.map(q=>[p,q]));
const triples=pairs.flatMap(([p,q])=>bool.map(r=>[p,q,r]));
assert.equal(pairs.filter(([p,q])=>implies(p,q)!==implies(q,p)).length,2);
assert.ok(pairs.every(([p,q])=>implies(p,q)===implies(!q,!p)));
assert.ok(triples.every(([a,b,c])=>!(implies(a,b)&&implies(b,c)) || implies(a,c)));
assert.ok(triples.some(([a,b,c])=>implies(a,b)&&implies(b,c)&&!c));
assert.ok(triples.every(([k,l,m])=>(k||(l&&m))===((k||l)&&(k||m))));
assert.deepEqual(triples.filter(([f,c,b])=>(f&&c&&!b)!==(f&&(c||!b))),[[true,false,false],[true,true,true]]);
const days=[['Nora','Sam'],['Sam','Li'],['Nora','Li']];
assert.ok(days.every(day=>day.length>0));
assert.ok(!days[0].some(person=>days.every(day=>day.includes(person))));
assert.deepEqual(pairs.filter(([u,v])=>(u||v)&&!u&&!v),[]);
assert.deepEqual(pairs.filter(([u,v])=>(u||v)&&!u),[[false,true]]);
for(const a of [0,1,2]) for(const r of [0,1,2]){
 const n=a+r;
 for(const [dn,da,dr] of [[1,1,0],[1,0,1],[0,0,0]]) assert.equal(n+dn,a+da+r+dr);
}
console.log('Logique A1 : 19 enquêtes, quatre évaluations, implications, résolution, témoins et invariant.');
