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
for(const [id,n,start] of [['energie',6,10],['conservation-energie',6,9],['frottements-equilibre',5,9]]){
 const expr="physique.find(l=>l.id==='"+id+"')";
 const l=run(expr),html=run("renderPhysicsExplained("+expr+",x=>x)").body;
 assert.equal(l.physicsExplained.start,start);
 assert.equal(l.sections.length,start+6);
 assert.equal(1+Number(Boolean(l.practiceQuiz))+l.quizComplement.length,5);
 for(const [,o,a,,idx] of l.quizComplement)assert.ok(o[a]&&idx>=start&&idx<start+6);
 assert.equal((html.match(/data-power-figure=/g)||[]).length,n);
 assert.equal((html.match(/class="power-extra"/g)||[]).length,5);
 for(let i=0;i<start+6;i++)assert.ok(html.includes('id="lesson-section-'+i+'"'));
 assert.doesNotMatch(html,/undefined|NaN/);
}
console.log('Mécanique · 18 séquences, 17 schémas, 15 questions et anciennes ancres.');
