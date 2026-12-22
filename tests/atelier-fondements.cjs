const assert=require('node:assert/strict');
const fs=require('node:fs');
const {trial,mock,quizzes}=new Function(fs.readFileSync('mathematiques-cycle1.js','utf8')+
  ';return {trial:foundationTrial,mock:foundationMock,quizzes:mathFoundationLessons.slice(0,6).map((l,i)=>i?[...mathFoundationGuides[l.id].quiz,...mathFoundationQuizComplements[l.id]]:mathModelQuiz)}')();
assert.equal(mock.length,6);
assert.equal(mock.reduce((s,q)=>s+q[1],0),20);
for(const quiz of quizzes){
  assert.equal(quiz.length,5);
  for(const [,,q,choices,key,explanation] of quiz)assert.ok(q&&choices[key]&&explanation);
}
for(let round=0;round<30;round++){
  const cases=Array.from({length:6},(_,i)=>trial(i+1,round));
  for(const t of cases)assert.ok(t.hint.length===2&&t.why&&t.question);
  const [proof,rational,sets,logic,counter,sum]=cases;
  assert.equal(new Set(proof.chain).size,4);
  const [a,b]=rational.question.match(/-?\d+/g).map(Number);
  assert.equal(rational.choices[rational.answer],a%b?'ℚ':a/b<0?'ℤ':'ℕ');
  const readSets=t=>[...t.question.matchAll(/\{([\d, ]+)\}/g)].map(m=>m[1].split(', ').map(Number));
  const [A,B]=readSets(sets);
  assert.deepEqual(sets.answer.map(i=>+sets.choices[i]),sets.choices.map(Number).filter(x=>
    sets.question.includes('∪')?A.includes(x)||B.includes(x):A.includes(x)&&B.includes(x)));
  const [X,Y]=readSets(logic);
  assert.equal(logic.answer,X.every(x=>Y.some(y=>y>x))?0:2);
  const d=+counter.question.match(/\d+/)[0];
  assert.deepEqual(counter.answer.map(i=>+counter.choices[i]),counter.choices.map(Number).filter(x=>x%d===0&&x%(2*d)!==0));
  const n=+sum.question.match(/n = (\d+)/)[1];
  assert.equal(+sum.choices[sum.answer],(n+1)**2-n**2);
}
console.log('30 séries des six ateliers, 30 questions et barème du blanc vérifiés.');
