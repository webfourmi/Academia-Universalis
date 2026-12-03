const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const old=['intro-physique','mesures','maths-physicien','referentiels','vitesse-acceleration','prevoir-mouvement','forces','energie','ondes','relativite','puissance'];
const physique=old.map(id=>({id,revision:7,goal:'ancienne leçon',sources:[],sections:[],quiz:['?',[],0,''],correction:'ancienne correction'}));
const ctx=vm.createContext({physique});
assert.ok(fs.existsSync('physique-annee1.js'),'Le programme annuel doit être intégré.');
vm.runInContext(fs.readFileSync('physique-annee1.js','utf8'),ctx);
const groups=vm.runInContext('physicsYearCycles',ctx);
const annual=Array.from(groups).flatMap(g=>Array.from(g.ids));
assert.equal(annual.length,36);
assert.equal(new Set(annual).size,36);
assert.equal(physique.filter(l=>!old.includes(l.id)).length,26);
for(const l of physique.filter(l=>old.includes(l.id)))assert.equal(l.revision,7);
for(const id of annual){
 const lesson=physique.find(l=>l.id===id);assert.ok(lesson,id);
 const lab=lesson.physicsAnnualLab;
 assert.ok(lab,id+' : laboratoire');
 assert.ok(lab.unit&&lab.xUnit&&lab.high>lab.low&&lab.start>=lab.low&&lab.start<=lab.high,id);
 for(let i=0;i<=40;i++)assert.ok(Number.isFinite(lab.model(lab.low+(lab.high-lab.low)*i/40)),id);
 assert.ok(Math.abs(lab.model(lab.start)-lab.expected)<1e-8*Math.max(1,Math.abs(lab.expected)),id+' : solution indépendante');
 if(!old.includes(id)){
  assert.ok(lesson.sections.length>=6&&lesson.sources[0][3].startsWith('https://'),id);
  assert.ok(lesson.glossary.length>=3&&lesson.quiz[1][lesson.quiz[2]]&&lesson.practiceQuiz[1][lesson.practiceQuiz[2]],id);
  assert.equal(lesson.assessmentGuide.rubric.reduce((sum,c)=>sum+parseInt(c,10),0),20,id);
 }
}
vm.runInContext(fs.readFileSync('syntheses.js','utf8'),ctx);
for (const id of ['physique-cycle2-examen','physique-cycle3-examen','physique-cycle4-examen','physique-cycle5-examen','physique-cycle6-examen','physique-annee1-examen']){
 const p=vm.runInContext('writtenProjects.find(p=>p.id==='+JSON.stringify(id)+')',ctx);
 assert.ok(p?.correction.length>100,id);
 assert.equal(p.rubric.reduce((sum,c)=>sum+Number(c.match(/(\d+) points/)[1]),0),20,id);
}
assert.ok(fs.readFileSync('index.html','utf8').includes('src="physique-annee1.js"'));
assert.ok(fs.readFileSync('sw.js','utf8').includes("'./physique-annee1.js'"));
console.log('Physique A1 : 36 identifiants, 26 nouvelles leçons, 36 modèles testés et sept épreuves.');
