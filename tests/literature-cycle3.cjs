const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const context=vm.createContext({litterature:[]});
vm.runInContext(fs.readFileSync('litterature-cycle2.js','utf8'),context);
const before=JSON.stringify(context.litterature);
let lessons;
try{
  vm.runInContext(fs.readFileSync('litterature-cycle3.js','utf8'),context,{filename:'litterature-cycle3.js'});
  assert.equal(JSON.stringify(context.litterature.slice(0,6)),before);
  lessons=context.litterature.slice(6);
}catch(error){
  if(error.code==='ENOENT') assert.fail('Le cycle III doit être livré sous forme de six leçons.')
  throw error;
}
assert.equal(lessons.length,6);
assert.equal(new Set(lessons.map(l=>l.id)).size,6);
for(const l of lessons){
  for(const field of ['title','goal','prerequisite','overview','dossier','activity','correction','seminar','research','review'])assert.ok(l[field]?.length>25,l.id+' '+field);
  assert.ok(l.sections.length>=6&&l.plan.length>=3&&l.sources.length>=2&&l.flashcards.length>=6,l.id);
  assert.ok(l.sources.every(s=>s.length>=7&&s[3].startsWith('https://')),l.id);
  assert.ok(l.glossary.length>=3&&l.diagram[2].length>=2&&l.labChoice[1].length>=2,l.id);
  assert.equal(l.assessmentGuide.rubric.reduce((sum,c)=>sum+parseInt(c,10),0),20,l.id);
  for(const field of ['quiz','practiceQuiz'])assert.ok(l[field][1][l[field][2]]&&l[field][3].length>70,l.id+' '+field);
  assert.ok(l.revisionQuestions.every(q=>l.sections.some(([title])=>title===q.remediation)),l.id);
}
assert.ok(fs.readFileSync('index.html','utf8').includes('src="litterature-cycle3.js"'));
assert.ok(fs.readFileSync('sw.js','utf8').includes("'./litterature-cycle3.js'"));
assert.match(fs.readFileSync('syntheses.js','utf8'),/litterature-cycle3-examen/);
console.log('Littérature : six leçons, sources, plans, corrections, révision, examen et cache hors ligne.');
