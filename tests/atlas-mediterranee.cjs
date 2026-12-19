const fs=require('node:fs'),assert=require('node:assert/strict');
const load=files=>files.map(x=>fs.readFileSync(x+'.js','utf8')).join('\n');
const {photos,originals}=new Function(load(['marine-photos','atlas-mediterranee-photos'])+';return {photos:marineMediterraneanPhotos,originals:marinePhotoAssets}')();
assert.equal(Object.keys(photos).filter(x=>x.startsWith('quiz-')).length,8);
assert.equal(Object.keys(photos).length,13);
const all=[...Object.values(photos),...Object.values(originals)];
assert.equal(new Set(all.map(x=>x.source)).size,21);
assert.equal(new Set(all.map(x=>x.image)).size,21);
for(const photo of Object.values(photos)){
 assert.ok(photo.credit&&photo.rights&&photo.label&&photo.change);
 const buf=Buffer.from(photo.image,'base64');
 assert.equal(buf.toString('ascii',8,12),'WEBP');
 assert.equal(buf.readUInt32LE(4)+8,buf.length);
}
console.log('Treize nouvelles photos créditées dont huit réservées à la reconnaissance.');
const {catalog,challenge,lessons}=new Function(load(['biologie-marine-data','atlas-marin'])+';return {catalog:marineAtlas,challenge:marineFieldQuiz,lessons:marineReading}')();
assert.equal(Object.keys(catalog).length,13);
assert.equal(Object.keys(challenge).length,8);
for(const [id,q] of Object.entries(challenge)){
 const item=catalog[id];
 assert.ok(item&&photos['quiz-'+id]&&q.why&&q.prompt&&q.alt!==item.alt);
 assert.equal(new Set(q.choices).size,3);
 if(item.lesson){
  assert.ok(photos[id]&&lessons[item.lesson][item.step]&&item.limit&&item.name&&item.scientific);
  assert.equal(item.features.length,2);
  assert.match(item.ref[1],/^https:\/\/doris.ffessm.fr\//);
 }
}
