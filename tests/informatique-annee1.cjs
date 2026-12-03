const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const fs=require('node:fs');
const vm=require('node:vm');
const context=vm.createContext({localStorage:{},document:{querySelector(){return null;}},window:{addEventListener(){}}});
const html=fs.readFileSync('index.html','utf8');
for(const [,file] of html.matchAll(/<script src="([^"]+)"/g)){
  if(file!=='pwa.js') vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file});
}
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1].split('initializeCampusHistory();')[0],context);
const ev=s=>vm.runInContext(s,context);
const course=ev("campusCatalog().find(c=>c.key==='informatique')");
const core=ev('infoPythonIds'), embedded=ev('infoEmbeddedIds');
assert.equal(core.length,9);
assert.equal(embedded.length,3);
assert.deepEqual([...course.lessons.map(l=>l.id)].sort(),[...core,...embedded].sort());
assert.ok([...core,...embedded].every(id=>ev("curriculumLesson('informatique:"+id+"')")));
const added=ev('infoLessons');
for(const lesson of added){
  assert.equal(lesson.plan.length,4,lesson.id);
  assert.ok(lesson.practice?.[0]?.[2].length>70,lesson.id);
  assert.ok(lesson.revisionQuestions.length>0,lesson.id);
  assert.ok(lesson.sources.every(r=>r[6]==='03/12/2026'),lesson.id);
  execFileSync('python3',['-c',lesson.code],{stdio:'pipe'});
}
const moduleLesson=added.find(l=>l.id==='modules-purs');
const out=execFileSync('python3',['-c','namespace={"__name__":"analyse"}\nexec('+JSON.stringify(moduleLesson.code)+',namespace)\nassert abs(namespace["moyenne_m"]([.2,.4])-.3)<1e-10']);
assert.equal(out.toString(),'');
const csv=added.find(l=>l.id==='fichiers-csv');
execFileSync('python3',['-c',csv.code+
 '\nassert traiter_csv(StringIO("capteur,distance_mm\\nA,4000\\nA,0\\nB,\\nC,nan\\nC,4001\\n")) == ([("A",4.0),("A",0.0)],[(3,"absent"),(4,"hors domaine"),(5,"hors domaine")])'+
 '\nassert traiter_csv(StringIO("capteur,distance_mm\\nA,3,4\\nA,abc\\n")) == ([],[(1,"structure"),(2,"illisible")])'+
 '\ntry:\n    traiter_csv(StringIO("capteur,distance_m\\nA,4\\n"))\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError("unité acceptée à tort")\n']);
const tests=added.find(l=>l.id==='tests-contrat');
assert.throws(()=>execFileSync('python3',['-c',tests.code.replace('mm <= 4000','mm < 4000')],{stdio:'pipe'}),/test_borne_haute_incluse/);
assert.equal(ev("engineeringLabs['info-comparaisons'].calculate({n:100,q:10}).metrics[0][1]"),1000);
assert.equal(ev("engineeringLabs['info-journal-valide'].calculate({lot:2}).metrics[0][1]"),0);
assert.equal(ev("engineeringLabs['info-couverture'].calculate({defaut:1,jeu:1}).metrics[1][1]"),0);
assert.equal(ev("engineeringLabs['info-couverture'].calculate({defaut:1,jeu:2}).metrics[1][1]"),1);
const exam=ev("writtenProjects.find(p=>p.id==='informatique-python-examen')");
assert.equal(exam.rubric.reduce((sum,row)=>sum+Number(row.match(/(\d+) points$/)[1]),0),20);
assert.match(fs.readFileSync('sw.js','utf8'),/informatique-annee1\.js/);
console.log('Informatique A1 : catalogue, programmes Python, CSV, détection de régression, simulations et barème vérifiés.');
