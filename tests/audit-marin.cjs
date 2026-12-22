const assert = require('node:assert/strict');
const fs = require('node:fs');
const files = ['data','cycle2','cycle3','cycle4'];
const {lessons, methods, exams} = new Function(files.map(f =>
  fs.readFileSync('biologie-marine-'+f+'.js','utf8')).join('\n')+
  ';return {lessons:marineBiologyCourse.lessons, methods:marineMethods, exams:[marineCycleOneExam,marineCycleTwoExam,marineCycleThreeExam,marineCycleFourExam]}')();
const expected = [
  [60,50],[25,20],[12,11],[25,40],[7,6],[40,60],[1.5,3],[15,8],
  [80,60],[20,60],[70,30],[75,45],[60,24],[60,45],[80,20],[70,30],
  [40,20],[30,10],[3,2],[15,12],[70,50],[25,20],[.3,.2],[75,50]
];
function quiz([prompt,options,key,why]){
  assert.ok(prompt && Number.isInteger(key) && options[key] && why.trim(),prompt);
}
const fmt = n => n.toLocaleString('fr-FR',{maximumFractionDigits:2});
assert.equal(lessons.length,32);
for(const [i,d] of lessons.entries()){
  assert.ok(methods[d.id].steps.length && d.glossary.length && d.activity && d.correction,d.id);
  assert.equal(d.quizItems.length,5,d.id);
  d.quizItems.forEach(quiz);
  if(i<8) continue; // Les huit premiers modèles sont contrôlés par methodes-marines.cjs.
  const factor = [11,13,15,27,28,31].includes(i+1)?1:100;
  const [, [,x,y], rows] = d.diagram;
  const lab = d.ecosystemLab;
  assert.equal(rows.length,2);
  assert.match(methods[d.id].steps[1][2],/A moins B/);
  rows.forEach(([label,a,b],j)=>{
    assert.equal(label,'AB'[j]);
    assert.ok(+b>0 && +a>=0,d.id);
    assert.ok(d.activity.includes('Relevé '+label+' · '+x+' = '+a+', '+y+' = '+b+'.'),d.id);
    assert.equal(+a*factor/+b,expected[i-8][j],d.id);
    const result = lab.calc([a,b]);
    assert.equal(result.split(' ')[0],fmt(expected[i-8][j]),d.id);
    assert.ok(d.correction.includes(label+'. '+a+' ÷ '+b+(factor===100?' × 100':'')+' = '+result),d.id);
    lab.inputs.forEach(([, ,min,max,step,start],k)=>{
      const value=+[a,b][k];
      assert.ok(min<=value && value<=max && (value-min)%step===0 && 2*start<=max,d.id);
    });
  });
  const [A,B]=expected[i-8];
  assert.ok(d.correction.includes('A moins B donne '+fmt(A-B)+(factor===100?' points de pourcentage':'')+'.') ||
    (factor===1 && d.correction.includes('A moins B donne '+fmt(A-B)+' ')),d.id);
}
for(const [i,e] of exams.entries()){
  assert.deepEqual(e.rubric.map(s=>Number(s.match(/(\d+) points$/)[1])),[8,6,6]);
  assert.equal(e.assessmentQuiz.length,8);
  for(const [id,...q] of e.assessmentQuiz){
    assert.ok(lessons.slice(8*i,8*i+8).some(d=>d.id===id),id);
    quiz(q);
  }
}
console.log('32 cours, 160 questions, 24 comparaisons A/B et 4 examens sur 20 vérifiés.');
