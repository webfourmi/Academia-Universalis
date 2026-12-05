const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const d=require('../lecons/math/vecteurs-trigonometrie-vitesse.lesson.json');
const compiled=vm.runInNewContext(fs.readFileSync('math-mouvement-data.js','utf8')+';JSON.stringify(mathMouvementDossier)');
const {$schema,history,...rest}=d;
assert.deepEqual(JSON.parse(compiled),rest);
const fit=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-8,actual+' vs '+expected);
const rad=degree=>degree*Math.PI/180;
fit(120*Math.cos(rad(30)),60*Math.sqrt(3));
fit(120*Math.sin(rad(30)),60);
fit(Math.hypot(60*Math.sqrt(3),60),120);
fit(Math.atan2(4,-3)/Math.PI*180,126.86989764584402);
for(const [a,b,c] of d.visuals[1].rows){
 const [h,delta,speed]=[a,b,c].map(x=>Number(x.replace(',','.').replace('−','-')));
 fit(2*(3+h)**2-18,delta);
 fit(delta/h,speed);
}
const x=t=>t*t-4*t;
for(const h of [1,.1,.01])fit((x(1+h)-x(1))/h,-2+h);
fit(Math.hypot(80-20,60+20)/20,5);
assert.equal(((100+Math.hypot(-20,20))/20).toFixed(1),'6.4');
fit(Math.atan2(2,3)/Math.PI*180,33.690067525979785);
fit(Math.hypot(-3,4)*2/10,1);
assert.deepEqual(d.quiz.map(q=>q.answer),[1,3,0,2,3,1]);
assert.match(fs.readFileSync('sw.js','utf8'),/math-mouvement-data\.js/);
console.log('Dossier : contenu construit et résultats numériques recalculés indépendamment.');
