const assert=require('node:assert/strict'),fs=require('node:fs');
const {lessons,exam,labs,methods,reading}=new Function(['biologie-marine-data','biologie-marine-cycle2'].map(f=>fs.readFileSync(f+'.js','utf8')).join('\n')+';return {lessons:ecosystemLessons,exam:marineCycleTwoExam,labs:ecosystemLabs,methods:marineMethods,reading:marineReading}')();
assert.equal(new Set(lessons.map(l=>l.id)).size,8);
const expected=['60 %','25 %','12 g/m²','25 %','7 individus/m²','40 %','1,5','15 %'];
for(const [i,l] of lessons.entries()){
 const spec=labs[l.id];
 assert.equal(spec.calc(l.diagram[2][0].slice(1).map(Number)),expected[i]);
 assert.ok(l.correction.includes(expected[i]));
 assert.equal(l.quizItems.length,5);
 assert.equal(reading[l.id].length,4);
 assert.ok(methods[l.id].steps.length>=2&&l.glossary.length>=7&&l.sources.length>=2);
 assert.equal(l.assessmentGuide.rubric.reduce((sum,t)=>sum+parseInt(t.match(/(\d+) points/)[1]),0),20);
 for(const [q,options,key,why] of l.quizItems){assert.equal(new Set(options).size,3);assert.ok(q&&options[key]&&why)}
 for(const [,n] of JSON.stringify(l.sections).matchAll(/\[(\d+)\]/g))assert.ok(l.sources[n-1]);
}
assert.equal(exam.assessmentQuiz.length,8);
assert.equal(new Set(exam.assessmentQuiz.map(q=>q[3])).size,3);
console.log('Cycle II · 8 cours, 40 questions, 8 modèles, examen et barèmes.');
