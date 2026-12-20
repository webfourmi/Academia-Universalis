const assert=require('node:assert/strict'),fs=require('fs');
const {read,stops}=new Function(['biologie-marine-data.js','plongee.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')+';return {read:diveReadings,stops:diveStops}')();
assert.equal(stops.length,5);
for(const [i,s] of stops.entries()){
 assert.equal(read(s.start).zone,i);assert.equal(read(s.z).zone,i);
 if(i)assert.equal(read(s.start-10).zone,i-1);
 assert.ok(s.options[s.correct]&&s.why&&s.ref[1].startsWith('https://'));
}
for(const k of [.035,.07,.14]){
 assert.ok(Math.abs(read(read(0,k).limit,k).sun-1)<1e-10);
 for(let z=10;z<=8000;z+=10){
  const before=read(z-10,k),r=read(z,k);
  assert.ok(r.temp<=before.temp&&r.temp>=2&&r.sun<=before.sun&&r.sun>=0);
  assert.equal(r.pressure,before.pressure+1);
 }
}
assert.equal(read(0).sun,100);assert.equal(read(0).pressure,1);assert.equal(read(1000).pressure,101);
assert.equal(read(8000).pressure,801);assert.equal(read(125).temp,19.5);
console.log('Plongée · cinq stations, 2 400 intervalles et trois seuils optiques vérifiés.');
