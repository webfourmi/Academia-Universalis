const assert=require('node:assert/strict');
const fs=require('node:fs');
const {trial,models,scene,mock}=new Function('function registerA1CharterInstaller(){}\n'+fs.readFileSync('a1-edition-mathematiques-cycle4.js','utf8')+
 ';return {trial:calculusTrial,models:calculusModels,scene:calculusScene,mock:calculusMock}')();
assert.deepEqual(mock.map(q=>q[1]),[3,3,3,4,4,3]);
function values(control){
 if(!control)return [undefined];
 const [,min,max,step]=control;
 return Array.from({length:1+Math.round((max-min)/step)},(_,i)=>Number((min+i*step).toFixed(4)));
}
const fmt=x=>x.toLocaleString('fr-FR',{maximumFractionDigits:5});
let count=0;
for(const [i,[,,controls]] of models.entries()){
 for(const a of values(controls[0]))for(const b of values(controls[1])){
  const {art,reading}=scene(i+19,a,b);
  assert.ok(art&&reading);
  assert.doesNotMatch(art+reading,/NaN|Infinity|undefined/);
  const check=(part)=>assert.ok(reading.includes(part),reading+' / '+part);
  switch(i+19){
   case 19: check('Somme ≈ '+fmt((1-b**a)/(1-b))+'.');break;
   case 20: assert.equal(reading.includes('est continue'),a===2&&b===0);break;
   case 21: if(a===0)check('indéfini');else check('Erreur = h² = '+fmt((1+a)**2-(1+2*a))+'.');break;
   case 22: check('vaut '+fmt(36-Math.max(6-a,0)**2)+' m²');break;
   case 23:{
    const displacement=a*a/2-2*a;
    check('Déplacement = '+fmt(displacement)+' m');
    check('Distance = '+fmt(a<=2?Math.abs(displacement):4+displacement)+' m');
    break;
   }
   case 24: check('T ≈ '+fmt(20+(a-20)/Math.exp(3*b))+' °C');break;
  }
  count++;
 }
}
for(let round=0;round<21;round++){
 const k=2+round%7,b=1+round%3;
 const expected=[k+'/'+(k-1),String(2*k),fmt(k*k/100),String(k),k*k+' m',String(-b*k)];
 expected.forEach((value,i)=>{
  const t=trial(i+19,round);
  assert.equal(new Set(t.choices).size,3);
  assert.equal(t.choices[t.answer],value);
  assert.ok(t.hint.length===2&&t.why.length>25);
 });
}
assert.ok(Math.abs((4/3-21/16)-1/48)<1e-12);
assert.ok(Math.abs(1.1**3-1.3-.031)<1e-12);
assert.match(scene(23,5).reading,/Déplacement = 2,5 m. Distance = 6,5 m/);
console.log(count+' configurations, 21 séries de six exercices et barème du cycle IV vérifiés.');
