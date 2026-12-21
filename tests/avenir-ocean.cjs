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
const missions=new Function(fs.readFileSync('outils-ocean.js','utf8').split('const oceanSurveys=')[1].replace(/^/,'return '))();
assert.equal(missions.length,8);
const check=[(a,b)=>b-a,(a,b)=>(b-a)*2,(a,b,c)=>(a-c)/5,(a,b,c)=>c/3,(a,b,c)=>(a-(b+c)/2)*5,(a,b,c)=>c/2,a=>a/20,(a,b,c)=>c*20];
missions.forEach((s,i)=>{
 assert.equal(check[i](...s.sites.map(x=>x[2])),s.result);
 assert.equal(new Set(s.choices).size,3);
 assert.ok(s.choices[s.correct]&&s.example&&s.work&&s.report&&s.protocol);
});
const expectedB=['20 %','10 %','2 suspects/L','12 kg/h','50 %','20 %','0,2 ind./m²','50 %'];
for(const [i,l] of lessons.entries()){
 assert.equal(labs[l.id].calc(l.diagram[2][1].slice(1)),expectedB[i]);
 assert.doesNotMatch(JSON.stringify(l),/NaN|undefined/);
 assert.ok(l.sections[3][1].includes('[3]')&&!l.sections[3][1].includes(l.examItem[1]));
}
