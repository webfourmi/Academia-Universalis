const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const context=vm.createContext({litterature:[]});
for(const f of ['litterature-cycle2.js','litterature-cycle3.js','litterature-annee1-suite.js']){
 assert.ok(fs.existsSync(f),'Le dossier de fin d’année doit être présent : '+f);
 vm.runInContext(fs.readFileSync(f,'utf8'),context,{filename:f});
}
const a=context.litterature;
assert.equal(a.length,30);
assert.equal(new Set(a.map(l=>l.id)).size,30);
for(const c of [2,3,4,5,6]){
 const lessons=a.filter(l=>l.literatureCycle===c);
 assert.equal(lessons.length,6);
 for(const l of lessons){
  assert.ok(l.sections.every(x=>x[1].length>=50)&&l.dossier.length>=80&&l.correction.length>=100,l.id);
  assert.ok(l.sources.length>=2&&l.sources.every(s=>s.length>=7&&s[3].startsWith('https://')),l.id);
  assert.ok(l.labChoice[1].length>=2&&l.quiz[1][l.quiz[2]]&&l.practiceQuiz[1][l.practiceQuiz[2]],l.id);
  assert.equal(l.assessmentGuide.rubric.reduce((sum,c)=>sum+parseInt(c,10),0),20,l.id);
 }
}
assert.ok(fs.readFileSync('index.html','utf8').includes('src="litterature-annee1-suite.js"'));
assert.ok(fs.readFileSync('sw.js','utf8').includes("'./litterature-annee1-suite.js'"));
vm.runInContext(fs.readFileSync('syntheses.js','utf8'),context);
for(const id of ['litterature-cycle4-examen','litterature-cycle5-examen','litterature-cycle6-examen','litterature-annee1-examen']){
 const exam=vm.runInContext('writtenProjects.find(p=>p.id==='+JSON.stringify(id)+')',context);
 assert.ok(exam?.correction.length>100,id);
 assert.equal(exam.rubric.reduce((s,row)=>s+Number(row.match(/(\d+) points/)[1]),0),20,id);
}
console.log('Littérature I–VI : leçons des cycles II–VI, examens des cycles IV–VI et épreuve annuelle.');
