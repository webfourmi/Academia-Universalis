const fs=require('node:fs'),assert=require('node:assert/strict');
const {catalog,photos,ids}=new Function(['marine-photos.js','biologie-marine-data.js','atlas-marin.js'].map(x=>fs.readFileSync(x,'utf8')).join('\n')+';return {catalog:marineAtlas,photos:marinePhotoAssets,ids:marineCycleOneIds}')();
assert.deepEqual(Object.keys(catalog).filter(id=>!catalog[id].lesson),ids);
for(const id of ids){
 const item=catalog[id];
 assert.ok(photos[id].image&&item.alt&&item.name&&item.scientific&&item.limit&&item.why);
 assert.equal(item.features.length,2);
 assert.equal(new Set(item.choices).size,3);
 assert.match(item.prompt,/\?$/);
 assert.match(item.ref[1],/^https:\/\//);
}
assert.equal(catalog.plancton.scientific,'Corycaeus sp.');
console.log('Atlas marin · huit photos, seize critères, huit questions avec trois choix et corrections.');
