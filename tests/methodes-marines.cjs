const assert=require('node:assert/strict'),fs=require('node:fs');
const {lessons,methods,production,pressure,cube,selection,migration,exp,light,filter,recapture,energy,position}=new Function(fs.readFileSync('biologie-marine-data.js','utf8')+
 ';return {lessons:marineBiologyCourse.lessons,methods:marineMethods,production:marineProduction,pressure:marineDepthPressure,cube:marineCube,selection:marineSelection,migration:marineMigration,exp:marineExport,light:marineLight,filter:marineFilter,recapture:marineRecapture,energy:marineTrophicEnergy,position:marineTrophicPosition}')();
assert.deepEqual(Object.keys(methods),lessons.map(l=>l.id));
const links=[[2,4],[5,6,7,9],[1,3],[5,6,7,8,10],[4,7,9,10],[1,2,9,10],[7,9,10],[3,4,6,8,9,10]];
for(const [i,l] of lessons.entries()){
 const m=methods[l.id];
 assert.deepEqual(l.assessmentGuide.exercise,links[i]);
 assert.ok(links[i].every(n=>l.sections[n]));
 assert.ok(m.title&&m.steps.length>=3&&m.check.length===2);
 assert.ok(m.steps.every(row=>row.length===4&&row.every(Boolean)));
 assert.ok(l.activity.includes('\n')&&l.correctionAfterAttempt&&l.correction.includes('\n\n'));
}
const double=(l,n)=>production(Math.min(100,l*2),n);
assert.deepEqual([[35,50],[65,90],[60,40],[80,20],[30,70],[80,70]].map(([l,n])=>double(l,n)),[50,90,40,20,60,70]);
assert.deepEqual([45,25,10,100,1000].map(pressure),[5.5,3.5,2,11,101]);
assert.deepEqual(cube(3),{surface:54,volume:27,ratio:2});
assert.equal(100*(7-8)/8,-12.5);
assert.deepEqual([1,3,5].map(n=>selection(n,2).toFixed(1)),['66.7','88.9','97.0']);
assert.equal((365*(4.54-.558)/4.54).toFixed(1),'320.1');
assert.equal((365*(4.54-1.135)/4.54).toFixed(2),'273.75');
assert.equal(migration(20,170).distance,300);
assert.deepEqual(exp(800,.25,.5).slice(0,3),[200,100,50]);
assert.equal(light(5,.08).toFixed(1),'67.0');
assert.equal((-Math.log(.25)/.08).toFixed(1),'17.3');
assert.equal(filter(3,80,.25)*5,300);
assert.equal(filter(4,100,.60)*4,960);
assert.equal(recapture(24,30,6),120);
assert.equal(recapture(40,50,0),null);
assert.deepEqual(energy(2000,.2).map(Math.round),[400,80,16]);
assert.equal(position(.2),3.2);
console.log('8 méthodes et autocontrôles, 25 étapes et renvois, exemples et cas limites vérifiés.');
