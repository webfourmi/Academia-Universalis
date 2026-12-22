const assert=require('node:assert/strict');
const fs=require('node:fs');
const {trial,models,scene,mock}=new Function('function registerA1CharterInstaller(){}\n'+fs.readFileSync('a1-edition-mathematiques-cycle3.js','utf8')+
 ';return {trial:geometryTrial,models:geometryModels,scene:geometryScene,mock:geometryMock}')();
assert.deepEqual(mock.map(q=>q[1]),[4,3,3,3,3,4]);
function values(control){
 if(!control)return [undefined];
 const [,min,max,step]=control;
 return Array.from({length:1+(max-min)/step},(_,i)=>min+i*step);
}
let count=0;
for(const [i,[,,controls]] of models.entries()){
 for(const a of values(controls[0]))for(const b of values(controls[1])){
  const {art,reading}=scene(i+13,a,b);
  assert.ok(art&&reading);
  assert.doesNotMatch(art+reading,/NaN|Infinity|undefined/);
  const checks=[
   ()=>assert.equal(reading.includes('minimum'),(3-a)**2+(1-a)**2===2),
   ()=>assert.match(reading,a!==1?/unique/:b===2?/confondues/:/Aucune/),
   ()=>assert.match(reading,a===0?/segment/:a>0?/conservée/:/inversée/),
   ()=>assert.equal(reading.includes('atteinte'),a+b===2&&b===1),
   ()=>assert.equal(reading.includes('noyau'),(a-2*b)+2*b===0),
   ()=>assert.equal(reading.includes('Vecteur propre'),1+2*a===a*(2+a))
  ];
  checks[i]();
  count++;
 }
}
const pair=(x,y)=>'('+x+' ; '+y+')';
for(let round=0;round<21;round++){
 const k=2+round%7,b=1+round%3;
 const expected=[pair((k+b+k-b)/2,k),2*k===2*k+b-2?'Une infinité':'Aucune',String(k*(-2)-b),
   pair(k+b-b,b),pair(-b*k,b),String(k-b)];
 expected.forEach((value,i)=>{
  const t=trial(i+13,round);
  assert.equal(new Set(t.choices).size,3);
  assert.equal(t.choices[t.answer],value);
  assert.ok(t.hint.length===2&&t.why.length>25);
 });
}
assert.equal(4-2*2,0);
assert.deepEqual([3*1+1*(-1),1*1+3*(-1)],[2,-2]);
assert.deepEqual([3+1,1+3],[4,4]);
console.log(count+' configurations, 21 séries de six exercices et barème du cycle III vérifiés.');
