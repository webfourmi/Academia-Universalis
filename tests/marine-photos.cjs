const assert=require('node:assert/strict'),fs=require('node:fs');
const {ids,photos,reading}=new Function(['marine-photos.js','biologie-marine-data.js'].map(x=>fs.readFileSync(x,'utf8')).join('\n')+';return {ids:marineCycleOneIds,photos:marinePhotoAssets,reading:marineReading}')();
assert.deepEqual(Object.keys(photos),ids);
for(const id of ids){
 const p=photos[id];
 assert.ok(reading[id][p.step]&&p.credit&&p.change);
 assert.ok(p.source.endsWith(encodeURIComponent(p.file)));
 assert.equal(p.rights.startsWith('https://creativecommons.org/licenses/'),p.label.startsWith('CC '));
 const data=Buffer.from(p.image,'base64');
 assert.equal(data.toString('ascii',8,12),'WEBP');
 assert.equal(data.readUInt32LE(4)+8,data.length);
}
console.log('Huit WebP complets, crédits, licences et séquences vérifiés.');
