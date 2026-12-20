const assert=require('node:assert/strict'),fs=require('node:fs');
const ids=['crabe','oursin','moule','hippocampe'];
const code=[...ids.map(id=>id+'-illustration'),'anatomie-littoral'].map(f=>fs.readFileSync(f+'.js','utf8')).join('\n');
for(const id of ids){
 const data=new Function('showAnatomy','marineShuffle','id',code+';let got;showAnatomy=p=>got=p;showShore(id);return got')(null,a=>a,id);
 assert.equal(data.parts.length,10);
 assert.equal(new Set(data.parts.map(p=>p[1])).size,10);
 const buf=Buffer.from(data.image.split(',')[1],'base64');
 assert.equal(buf.toString('ascii',8,12),'WEBP');
 assert.equal(buf.readUInt32LE(4)+8,buf.length);
 for(const [i,p] of data.parts.entries()){
  assert.ok(p[6]&&p[7]&&data.layers[p[0]]);
  assert.ok(p.slice(2,6).every(n=>n>0&&n<1254));
  assert.equal(new Set([i,...p.slice(8)]).size,3);
  assert.ok(p.slice(8).every(j=>data.parts[j][0]===p[0]));
  assert.doesNotMatch(data.overlay(p[0]),/NaN|undefined/);
 }
 assert.equal(data.layers.length,3);
 assert.match(data.references(url=>url),/doris.ffessm.fr/);
}
console.log('Littoral · 4 illustrations, 12 vues, 40 repères avec distracteurs et sources.');
