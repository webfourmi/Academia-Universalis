const fs=require('node:fs'),assert=require('node:assert/strict');
const code=['biologie-marine-data','marine-photos','atlas-mediterranee-photos','atlas-marin','atlas-oceans','atlas-oceans-photos'].map(x=>fs.readFileSync(x+'.js','utf8')).join('\n');
const {catalog,photos,reading}=new Function(code+';return {catalog:marineAtlas,photos:marineOceanPhotos,reading:marineReading}')();
const names=Object.values(catalog).map(x=>x.scientific);
assert.equal(names.length,51);
assert.equal(new Set(names.filter(n=>!n.endsWith(' sp.'))).size,50);
assert.equal(Object.keys(photos).length,38);
assert.equal(new Set(Object.values(photos).map(x=>x.image)).size,38);
const refs=new Set();
for(const [id,p] of Object.entries(photos)){
 const item=catalog[id];
 assert.ok(item.name&&item.alt&&item.limit&&item.place&&reading[item.lesson][item.step]);
 assert.equal(new Set(item.features).size,2);
 assert.match(item.ref[1],/^https:\/\/www\.marinespecies\.org\/aphia\.php\?p=taxdetails&id=\d+$/);
 refs.add(item.ref[1]);
 assert.ok(p.credit&&p.label&&p.change&&p.width>0&&p.height>0);
 assert.equal(new URL(p.source).hostname,'commons.wikimedia.org');
 if(p.label!=='Domaine public')assert.equal(new URL(p.rights).hostname,'creativecommons.org');
 const buf=Buffer.from(p.image,'base64');
 assert.equal(buf.toString('ascii',8,12),'WEBP');
 assert.equal(buf.readUInt32LE(4)+8,buf.length);
}
assert.equal(refs.size,38);
console.log('Atlas · 50 espèces et un genre, 38 photos et notices WoRMS distinctes.');
