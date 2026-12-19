const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');

const context=vm.createContext({localStorage:{},document:{querySelector(){return null;}},window:{addEventListener(){}}});
const html=fs.readFileSync('index.html','utf8');
for(const [,file] of html.matchAll(/<script src="([^"]+)"/g)){
  if(file!=='pwa.js') vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file});
}
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1].split('initializeCampusHistory();')[0],context);
const run=code=>vm.runInContext(code,context);
const ids=run('physicsYearCycles[0].ids');
assert.equal(ids.length,6);
for(const [i,id] of ids.entries()){
 const expr="physique.find(l=>l.id==='"+id+"')";
 const l=run(expr),html=run("renderPhysicsExplained("+expr+",x=>x)").body;
 const start=[16,19,16,17,18,18][i];
 assert.equal(l.physicsExplained.start,start,id);
 assert.equal(l.sections.length,start+6);
 assert.equal((html.match(/data-power-figure=/g)||[]).length,4,id);
 assert.equal(1+Number(Boolean(l.practiceQuiz))+l.quizComplement.length,5);
 for(const [,o,a,,idx] of l.quizComplement)assert.ok(o[a]&&idx>=start&&idx<start+6);
 assert.equal((html.match(/class="power-extra"/g)||[]).length,6);
 for(let j=0;j<start+6;j++)assert.ok(html.includes('id="lesson-section-'+j+'"'));
 for(const [,body] of l.sections.slice(start)){
  for(const [,refs] of body.matchAll(/\[([0-9, ]+)\]/g))
   for(const n of refs.split(','))assert.ok(l.sources[Number(n)-1],id);
 }
 assert.doesNotMatch(html,/undefined|NaN/);
}
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8);
const lab=(i,x)=>run("physique.find(l=>l.id===physicsYearCycles[0].ids["+i+"]).physicsAnnualLab.model("+x+")");
close(lab(0,.8)/lab(0,.2),2);
close(lab(1,.2),15.3);
close(lab(2,3),11);
close(lab(3,3),-1);
close(lab(4,2),6);
close(lab(5,-1),-1.5);
console.log('Cycle I · six cours, six modèles, 36 séquences et 30 questions.');
