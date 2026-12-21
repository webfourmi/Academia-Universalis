const assert=require('node:assert/strict'),fs=require('node:fs');
const {lessons,exam,labs,methods,reading}=new Function(['biologie-marine-data','biologie-marine-cycle2','biologie-marine-cycle3','biologie-marine-cycle4'].map(f=>fs.readFileSync(f+'.js','utf8')).join('\n')+';return {lessons:oceanLessons,exam:marineCycleFourExam,labs:oceanLabs,methods:marineMethods,reading:marineReading}')();
assert.equal(new Set(lessons.map(l=>l.id)).size,8);
const expected=['40 %','30 %','3 suspects/L','15 kg/h','70 %','25 %','0,3 ind./m²','75 %'];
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
console.log('Cycle IV · 8 cours, 40 questions, 8 modèles, examen et barèmes.');
for(const l of lessons){
 const [a,b]=l.diagram[2].map(r=>labs[l.id].calc(r.slice(1).map(Number)));
 assert.ok(l.correction.includes(a)&&l.correction.includes(b));
 if(![2,3,6].includes(lessons.indexOf(l)))assert.match(labs[l.id].calc([5,4]),/Impossible/);
 assert.equal(l.sources.length,3);
 assert.equal(l.cycle,4);
}
