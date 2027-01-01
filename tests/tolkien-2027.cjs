const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const source='tolkien-2027.js';
assert.ok(fs.existsSync(source),'Le parcours Tolkien 2027 doit avoir son propre module');
const context=vm.createContext({});
vm.runInContext(fs.readFileSync(source,'utf8'),context,{filename:source});
const year=vm.runInContext('tolkien2027',context);
assert.equal(year.seasons.length,4);
assert.equal(year.seasons.filter(s=>s.available).length,1);
assert.equal(year.seasons[0].id,'arthur');
assert.equal(year.arthur.weeks.length,8);
assert.ok(year.arthur.sections.length>=5);
assert.ok(year.arthur.objectives.length>=4);
assert.ok(year.arthur.quiz.length>=5);
for(const q of year.arthur.quiz){
 assert.ok(q.options.length>=3&&q.options[q.answer]&&q.explanation.length>=35);
 assert.ok(year.arthur.sections.some(s=>s.id===q.section));
}
assert.equal(year.arthur.rubric.reduce((sum,r)=>sum+r.points,0),20);
assert.ok(year.sources.every(s=>s.url.startsWith('https://')&&s.access&&s.rights&&s.author&&s.title&&s.checked));
assert.match(fs.readFileSync('index.html','utf8'),/src="tolkien-2027\.js"/);
assert.match(fs.readFileSync('sw.js','utf8'),/'\.\/tolkien-2027\.js'/);
assert.match(fs.readFileSync('civilisations.js','utf8'),/tolkien2027CourseCard/);
assert.match(fs.readFileSync('campus-history.js','utf8'),/case 'tolkien-2027'/);
assert.match(fs.readFileSync('campus.js','utf8'),/id:"tolkien-arthur"/);
console.log('Tolkien : calendrier, séminaire, quiz, sources, intégration et précache vérifiés.');
