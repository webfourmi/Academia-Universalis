const assert=require('node:assert/strict'),fs=require('node:fs');
const {tiers,labels,tier}=new Function(fs.readFileSync('campus.js','utf8')+';return {tiers:documentTiers,labels:documentLevels,tier:documentTier}')();
assert.deepEqual(labels,['Essentiel','Universitaire','Recherche']);
assert.ok(tiers.size>=578);
for(const [url,i] of tiers){
 assert.match(url,/^https?:\/\//);
 assert.equal(tier(url),i);
 assert.ok(labels[i]);
}
console.log('Registre documentaire vérifié',labels.map((l,i)=>[l,[...tiers.values()].filter(v=>v===i).length]));
