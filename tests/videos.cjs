const fs=require('node:fs'),assert=require('node:assert/strict');
const {catalog,lessons,steps,url}=new Function(['campus.js','biologie-marine-data.js'].map(x=>fs.readFileSync(x,'utf8')).join('\n')+';return {catalog:campusVideos,lessons:marineBiologyCourse.lessons,steps:marineReading,url:campusVideoUrl}')();
const marine=catalog.filter(x=>x.course==='biologie-marine');
assert.deepEqual(new Set(marine.map(x=>x.lesson)),new Set(lessons.map(l=>l.id)));
assert.equal(new Set(marine.map(x=>x.id)).size,8);
for(const item of marine){
 assert.ok(steps[item.lesson][item.step]&&item.author&&item.focus&&item.question&&item.answer&&item.duration);
 assert.match(url(item),/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}(&t=\d+s)?$/);
 if(item.start)assert.ok(item.start>0&&item.end>item.start);
}
assert.equal(marine.filter(v=>v.start).length,2);
assert.equal(new Set(marine.map(v=>v.level)).size,3);
console.log('8 leçons, 8 liens YouTube, 3 niveaux, 2 passages ciblés.');
