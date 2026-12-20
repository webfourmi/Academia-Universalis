const assert=require('node:assert/strict'),fs=require('node:fs');
for(const [id,fn] of [['meduse','showJelly'],['sar','showBream']]){
 const read=name=>fs.readFileSync(name+'.js','utf8');
 const plate=new Function('showAnatomy',read(id+'-illustration')+read('anatomie-'+id)+';let result;showAnatomy=p=>result=p;'+fn+'();return result')();
 assert.equal(plate.parts.length,10);
 assert.equal(plate.layers.length,3);
 assert.equal(new Set(plate.parts.map(p=>p[1])).size,10);
 for(const [i,p] of plate.parts.entries()){
  assert.ok(p[6]&&p[7]&&plate.layers[p[0]]);
  assert.ok(p.slice(2,6).every(n=>n>0&&n<1254));
  assert.equal(new Set([i,...p.slice(8)]).size,3);
  assert.ok(p.slice(8).every(j=>plate.parts[j]));
  assert.doesNotMatch(plate.overlay(p[0]),/NaN|undefined/);
 }
 assert.equal(Buffer.from(plate.image.split(',')[1],'base64').toString('ascii',8,12),'WEBP');
 for(const page of ['atlas-marin','biologie-marine-data'])assert.ok(read(page).includes('marineAtlas|'+plate.route));
 console.log(id+' · 3 vues, 10 repères et accès vérifiés.');
}
