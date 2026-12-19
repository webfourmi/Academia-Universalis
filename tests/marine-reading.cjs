const assert=require('node:assert/strict'),fs=require('node:fs');
const {lessons,guide}=new Function(fs.readFileSync('biologie-marine-data.js','utf8')+';return {lessons:marineBiologyCourse.lessons,guide:marineReading}')();
const before=JSON.stringify(lessons.map(l=>[l.sections,l.quizItems,l.quizSections]));
assert.equal(require('node:crypto').createHash('sha256').update(before).digest('hex'),'69ad01fcfcc60affc62bf53ea4610f93307c49a094613c5acfff0464ff111377');
for(const l of lessons){
 const steps=guide[l.id];
 assert.equal(steps.length,4);
 assert.equal(steps[0][0],0);
 for(const [i,[start,title,body,tip,q]] of steps.entries()){
  assert.ok(l.sections[start]&&(!i||start>steps[i-1][0]));
  assert.ok(title&&body&&tip&&q.endsWith('?'));
  for(const [,refs] of body.matchAll(/\[([0-9, ]+)\]/g))
   for(const n of refs.split(','))assert.ok(l.sources[Number(n)-1],l.id);
 }
}
console.log('Biologie marine · intégrité des anciens textes, quiz, repères et références des 32 séquences.');
