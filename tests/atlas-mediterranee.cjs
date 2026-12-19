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
