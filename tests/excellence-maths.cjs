const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const context=vm.createContext({localStorage:{},document:{querySelector(){return null;}},window:{addEventListener(){}}});
const html=fs.readFileSync('index.html','utf8');
for(const [,file] of html.matchAll(/<script src="([^"]+)"/g)){
  if(file!=='pwa.js') vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file});
}
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1].split('initializeCampusHistory();')[0],context);
const result=JSON.parse(vm.runInContext(`JSON.stringify((()=>{
 const ids=Object.keys(mathExcellenceCases);
 return {scope:mathFoundationLessons.map(l=>l.id),ids, rows:ids.map(id=>{
  const l=mathFoundationLessons.find(x=>x.id===id), guide=mathFoundationGuides[id], inq=a1InquiryFor('math',id);
  return {id,prompts:[l.prompt,l.transfer,guide.excellenceSeminar[0],l.revisionQuestions[0].prompt,inq[0],inq[4],inq[6]],rubric:guide.excellenceSeminar[1],legacy:guide.seminar[0],section:guide.quiz[0][1]};
 }), root:mathFoundationLessons.find(l=>l.id==='fondements-2').sections[0][1],
  text:[...mathFoundationLessons.flatMap(l=>[l.transferSolution,...l.sections.map(s=>s[1])]),
 ...ids.flatMap(id=>[...a1InquiryFor('math',id),...mathFoundationGuides[id].excellenceSeminar[1]])].join(' ')};
})())`,context));
assert.deepEqual(result.scope,[...Array.from({length:6},(_,i)=>'fondements-'+(i+1)),...Array.from({length:30},(_,i)=>'math-a1-'+String(i+7).padStart(2,'0'))]);
assert.equal(result.ids.length,9);
assert.ok(result.rows.every(r=>new Set(r.prompts).size===7&&r.prompts.every(Boolean)&&r.rubric.length===3&&r.legacy.includes('Cas A :')&&r.legacy!==r.prompts[2]&&r.section>0&&r.section<6));
assert.match(result.root,/4k²\+4k\+1.*b²=2m².*1,999396/);
assert.equal(1414**2,1999396);
assert.equal((2**3)/(1**3),8);
assert.ok(1/110>0.005);
assert.ok(Math.abs((1/1.1-.9)-1/110)<1e-12);
assert.equal(18+49,67);
assert.equal(2+931,933);
assert.deepEqual([6/10,6/20,12/30,12/40],[.6,.3,.4,.3]);
assert.deepEqual([(64+4)/100,((64/80)+(4/20))/2],[.68,.5]);
assert.ok(-.1+.03<0&&.12-.03>0&&.01-.03<0&&.01+.03>0);
assert.deepEqual([(-1+3)/2,(-2)*1+2*1,4*(24-2*4)],[1,0,64]);
for(const actual of ['1/110','67 signalées','933 non signalées','[−0,02;+0,04]','64 m²'])assert.ok(result.text.includes(actual),actual);
console.log('Excellence mathématiques : 36 identifiants, 9 séminaires distincts et cas chiffrés vérifiés.');
