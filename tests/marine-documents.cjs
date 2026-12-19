const fs=require('node:fs'),assert=require('node:assert/strict');
const {lessons,tiers}=new Function(['campus.js','biologie-marine-data.js'].map(x=>fs.readFileSync(x,'utf8')).join('\n')+';return {lessons:marineBiologyCourse.lessons.filter(l=>marineCycleOneIds.includes(l.id)),tiers:documentTiers}')();
assert.equal(lessons.length,8);
for(const l of lessons){
 const urls=l.sources.map(s=>s[3]);
 assert.equal(urls.length,new Set(urls).size);
 assert.deepEqual(new Set(urls.map(url=>tiers.get(url))),new Set([0,1,2]),l.id);
}
console.log('Cycle I · trois niveaux couverts dans les huit bibliographies.');
const guides=new Function(fs.readFileSync('biologie-marine-data.js','utf8')+';return marineDocumentGuides')();
for(const l of lessons){
 const rows=guides[l.id];
 assert.deepEqual(rows.map(([n])=>tiers.get(l.sources[n-1][3])),[0,1,2],l.id);
 assert.ok(rows.every(([,q,a])=>q.includes('?')&&a.length>80));
}
console.log('24 lectures guidées et corrigées au niveau attendu.');
