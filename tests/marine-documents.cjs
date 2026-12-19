const fs=require('node:fs'),assert=require('node:assert/strict');
const {lessons,tiers}=new Function(['campus.js','biologie-marine-data.js'].map(x=>fs.readFileSync(x,'utf8')).join('\n')+';return {lessons:marineBiologyCourse.lessons.filter(l=>marineCycleOneIds.includes(l.id)),tiers:documentTiers}')();
assert.equal(lessons.length,8);
for(const l of lessons){
 const urls=l.sources.map(s=>s[3]);
 assert.equal(urls.length,new Set(urls).size);
 assert.deepEqual(new Set(urls.map(url=>tiers.get(url))),new Set([0,1,2]),l.id);
}
console.log('Cycle I · trois niveaux couverts dans les huit bibliographies.');
