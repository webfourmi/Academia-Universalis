const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const fs=require('node:fs');
const vm=require('node:vm');
const os=require('node:os');
const path=require('node:path');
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
const blocks=ev('infoAnnualBlocks');
assert.deepEqual(Array.from(blocks,b=>b[2].length),[9,3,3,9]);
const annualIds=Array.from(blocks).flatMap(b=>Array.from(b[2]));
assert.equal(new Set(annualIds).size,24);
assert.deepEqual([...course.lessons.map(l=>l.id)].sort(),annualIds.slice().sort());
assert.ok([...core,...embedded].every(id=>annualIds.includes(id)));
assert.ok(annualIds.every(id=>ev("curriculumLesson('informatique:"+id+"')")));
assert.ok(course.lessons.every(l=>l.overview&&l.learningSummary&&l.plan.length===l.sections.length&&l.revisionQuestions.length));
assert.equal(ev("courseCampusActivities(campusCatalog().find(c=>c.key==='informatique'),'Laboratoire').length"),10);
const added=ev('infoLessons');
for(const lesson of added){
  assert.equal(lesson.plan.length,4,lesson.id);
  assert.ok(lesson.practice?.[0]?.[2].length>70,lesson.id);
  assert.ok(lesson.revisionQuestions.length>0,lesson.id);
  assert.ok(lesson.sources.every(r=>r[6]==='03/12/2026'),lesson.id);
  execFileSync('python3',['-c',lesson.code],{stdio:'pipe'});
}
const definitions=ev('infoAnnualDefinitions');
assert.equal(definitions.length,12);
assert.equal(ev('Object.keys(infoAnnualRecall).length'),12);
for(const def of definitions){
 const lesson=course.lessons.find(l=>l.id===def.id);
 const [prompt,answer]=ev('infoAnnualRecall')[def.id];
 assert.notEqual(prompt,def.td[0],def.id);
 assert.notEqual(answer,def.td[1],def.id);
 assert.equal(lesson.revisionQuestions[0].prompt,prompt,def.id);
 assert.equal(lesson.practice[0][1],def.td[0],def.id);
 assert.ok(ev(`a1InquiryFor('informatique','${def.id}')`));
}
const sql=course.lessons.find(l=>l.id==='sql-integrite');
assert.match(sql.correction,/B a zéro mesure non nulle, moyenne NULL/);
assert.match(sql.code,/\("B", 0, None, 1\)/);
assert.match(course.lessons.find(l=>l.id==='c-memoire').sections[3][1],/ne prouve ni la durée de vie ni la taille/);
const scratch=fs.mkdtempSync(path.join(os.tmpdir(),'academia-info-a1-'));
try{
 for(const def of definitions){
   assert.ok(def.source.length&&def.td[1].length>70,def.id);
   if(def.language==='c'){
     const src=path.join(scratch,def.id+'.c'),bin=path.join(scratch,def.id);
     fs.writeFileSync(src,def.code);
     execFileSync('gcc',['-std=c11','-Wall','-Wextra','-Werror','-pedantic',src,'-o',bin]);
     execFileSync(bin);
   }else execFileSync('python3',['-c',def.code],{stdio:'pipe'});
 }
}finally{fs.rmSync(scratch,{recursive:true,force:true});}
assert.equal(ev("engineeringLabs['info-binary'].calculate({cible:4}).metrics[0][1]"),1);
assert.equal(ev("engineeringLabs['info-bfs'].calculate({objectif:3}).metrics[1][1]"),'Inaccessible');
assert.equal(ev("engineeringLabs['info-boutisme'].calculate({a:1,b:2}).metrics[1][1]"),513);
assert.equal(ev("engineeringLabs['info-automate'].calculate({scenario:2}).metrics[2][1]"),0);
assert.equal(ev("engineeringLabs['info-trame'].calculate({cas:2}).metrics[0][1]"),'Rejet : plage');
for(const id of ['informatique-python-examen','informatique-annuel-examen']){
 const project=ev("writtenProjects.find(p=>p.id==='"+id+"')");
 assert.equal(project.rubric.reduce((sum,row)=>sum+Number(row.match(/(\d+) points$/)[1]),0),20);
}
assert.match(ev("noteTitle('synthese:informatique-annuel-examen-note-revisee')"),/Épreuve annuelle.*révisée/);
assert.match(fs.readFileSync('sw.js','utf8'),/informatique-suite-a1\.js/);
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
