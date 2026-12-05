const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const env=vm.createContext({localStorage:{},document:{querySelector(){return null;}},window:{addEventListener(){}}});
const html=fs.readFileSync('index.html','utf8');
for(const [,file] of html.matchAll(/<script src="([^"]+)"/g)) if(file!=='pwa.js') vm.runInContext(fs.readFileSync(file,'utf8'),env,{filename:file});
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1].split('initializeCampusHistory();')[0],env);
env.receptionRefs=fs.readFileSync('docs/excellence-a1/01-lecons.tsv','utf8').trimEnd().split('\n').slice(1).map(l=>l.split('\t')[0]);
const coverage=vm.runInContext(`receptionRefs.map(ref=>{
 const [key,id]=ref.split(':');
 const lesson=glossaryCourses().find(c=>c.key===key)?.lessons.find(l=>l.id===id);
 const row=a1InquiryFor(key,id), physics=key==='physique'?physicsInquiryItem(id):null;
 if(!lesson||(!row&&!physics))throw Error('Absence de leçon ou d’enquête: '+ref);
 const question=physics?.question??row[0], setup=physics?.setup??row[8], answer=physics?.result??row[3];
 const rendered=physics?physicsInquiryOpening(lesson):a1InquiryCard(key,id,'opening');
 return {ref,key,setup,question,answer,rendered};
})`,env);
assert.equal(coverage.length,342);
assert.equal(new Set(coverage.map(r=>r.ref)).size,342);
assert.equal(coverage.filter(r=>r.key==='physique').length,40);
for(const {ref,key,setup,question,answer,rendered} of coverage){
 assert.ok(typeof setup==='string'&&setup.trim().length>0,ref);
 assert.ok(question.trim()&&answer.trim()&&setup!==question&&setup!==answer,ref);
 const dataStart=rendered.indexOf('Données du problème.');
 assert.ok(dataStart!==-1&&dataStart<rendered.indexOf('<form'),ref);
 assert.doesNotMatch(rendered,key==='physique'?/<h4>Ce que montre le cas<\/h4>/:/<h4>Conclusion et limites<\/h4>/,ref);
}
console.log('Réception A1 : 342 dossiers de départ présents avant réponse ; aucun corrigé injecté avant la première tentative.');
