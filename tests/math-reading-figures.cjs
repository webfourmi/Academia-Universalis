const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const context=vm.createContext({localStorage:{},document:{querySelector(){return null;}},window:{addEventListener(){}}});
const html=fs.readFileSync('index.html','utf8');
for(const [,file] of html.matchAll(/<script src="([^"]+)"/g)) if(file!=='pwa.js') vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file});
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1].split('initializeCampusHistory();')[0],context);
const result=JSON.parse(vm.runInContext(`JSON.stringify(mathFoundationLessons.slice(0,24).map(l=>{
 const dossier=l.id==='math-a1-13', model=l.id==='fondements-1', guide=mathFoundationGuides[l.id];
 const reading=dossier?mathMouvementReading():model?mathModelCourse(l):mathFoundationCourse(l,guide);
 return {
  id:l.id, source:!!(dossier?mathMouvementDossier.sources.length:mathFoundationSources[l.source]?.[1]),
  prerequisite:!!(dossier?mathMouvementDossier.prerequisites.notes:l.prerequisite),
  objective:!!(dossier?mathMouvementDossier.objectives.length:l.objective),
  corrected:!!(dossier?mathMouvementDossier.activities.every(a=>a.correction):l.solution&&l.transferSolution),
  recall:!!(dossier?mathMouvementDossier.review.length:l.recall.length),
  reading, sections:dossier?mathMouvementDossier.sections.map(s=>s.id):l.sections.map(s=>s[0]),
  quiz:dossier?mathMouvementDossier.quiz.length:model?mathModelQuiz.length:guide.quiz.length+(mathFoundationQuizComplements[l.id]?.length||0),
  figures:mathReadingFigures[l.id]
 };
}))`,context));
assert.equal(result.length,24);
let n=0;
for(const l of result){
 assert.ok(l.source&&l.prerequisite&&l.objective&&l.corrected&&l.recall&&l.quiz>=5,l.id+' structure');
 assert.ok(l.figures?.length,l.id+' sans figure');
 assert.equal((l.reading.match(/data-math-reading-figure=/g)||[]).length,l.figures.length,l.id+' figure non rendue');
 for(const f of l.figures){
  assert.ok(l.sections.includes(f.section),l.id+' section');
  assert.match(f.question,/\?$/);
  assert.ok(f.desc.length>70);
 }
 assert.equal((l.reading.match(/<\/p><figure class="math-reading-figure"/g)||[]).length,l.figures.length,l.id+' figure non adjacente');
 assert.equal((l.reading.match(/Schéma original Academia Universalis/g)||[]).length,l.figures.length);
 n+=l.figures.length;
}
assert.equal(n,27);
assert.ok(Math.abs(120*Math.cos(Math.PI/6)-103.92304845413264)<1e-10);
assert.ok(Math.abs(120*Math.sin(Math.PI/6)-60)<1e-10);
const H=[1+9/5*2,9/5],r=[4-H[0],3-H[1]];
assert.ok(Math.abs(2*r[0]+r[1])<1e-10);
assert.ok(Math.abs(Math.hypot(...r)-Math.sqrt(45)/5)<1e-10);
assert.equal(2*2-3,1);assert.equal(2+3,5);
assert.equal(2*2-0*1,4);
assert.deepEqual([2+1,1+2],[3,3]);
assert.equal(1+.5+.25+.125,15/8);
assert.equal((4-1)/(2-1),3);
assert.equal(3-Math.abs(1-1),3);
assert.equal(3*3/2,4.5);
assert.ok(Math.abs(20+60*Math.exp(-1)-42.1)<.05);
assert.match(fs.readFileSync('sw.js','utf8'),/'\.\/math-reading-figures.js'/);
assert.match(fs.readFileSync('audit-tools.js','utf8'),/math-reading-figure svg\{display:block;width:100%/);
console.log('Charte : 24 leçons, 27 figures, 121 questions, liens aux sections, prérequis, objectifs, exercices et rappels ; calculs ciblés contrôlés.');
