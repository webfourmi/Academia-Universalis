const assert=require('node:assert/strict');
const fs=require('node:fs');
const {trial,models,figure,mock}=new Function('function registerA1CharterInstaller(){}\n'+fs.readFileSync('a1-edition-mathematiques-cycle2.js','utf8')+
 ';return {trial:algebraTrial,models:algebraModels,figure:algebraFigure,mock:algebraMock}')();
assert.deepEqual(mock.map(q=>q[1]),[3,3,4,3,4,3]);
let count=0;
for(const [i,[,,,min,max,step]] of models.entries()){
 for(let j=0;j<=Math.round((max-min)/step);j++){
  const {art,reading}=figure(i+7,Number((min+j*step).toFixed(3)));
  assert.ok(art&&reading);
  assert.doesNotMatch(art+reading,/NaN|Infinity|undefined/);
  count++;
 }
}
assert.match(figure(9,1.95).reading,/−20|-20/);
assert.match(figure(9,2.05).reading,/rouge, 20/);
assert.match(figure(9,2).reading,/aucune/);
for(const v of [-2,2])assert.match(figure(8,v).reading,/exclues/);
assert.match(figure(11,150).reading,/5π\/6.*-0,866.*0,5/);
assert.match(figure(12,1).reading,/−1 ; 2|-1 ; 2/);
for(let round=0;round<28;round++){
 const k=2+round%7,b=1+round%4;
 const expected=['x ≤ '+k,'x < '+k,k+' et '+(k+1),k+' ln '+(k+1),'2π/'+k,'(−'+b+' ; '+k+')'];
 expected.forEach((value,i)=>{
  const t=trial(i+7,round);
  assert.equal(new Set(t.choices).size,3);
  assert.equal(t.choices[t.answer],value);
  assert.ok(t.hint.length===2&&t.why.length>25);
 });
}
console.log(count+' positions, 28 séries de six exercices et barème du cycle II vérifiés.');
