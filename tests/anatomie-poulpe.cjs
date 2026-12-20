const assert=require('node:assert/strict'),fs=require('node:fs');
const {parts,score,figure}=new Function(fs.readFileSync('anatomie-poulpe.js','utf8')+';return {parts:octoParts,score:octoScore,figure:octoFigure}')();
assert.equal(parts.length,10);
assert.equal(new Set(parts.map(p=>p[1])).size,10);
for(const [id,p] of parts.entries()){
 assert.ok(p[6]&&p[7]);
 assert.equal(new Set([id,...p.slice(8)]).size,3);
 assert.ok(p.slice(8).every(k=>parts[k]));
 assert.ok(!figure(p[0],[id],id,true).includes(p[1]));
}
for(let n=0;n<=10;n++)assert.equal(score(parts.map((p,id)=>[id,id<n?id:p[8]])),n*2);
for(const layer of [0,1,2]){
 const ids=parts.flatMap((p,i)=>p[0]===layer?[i]:[]);
 const svg=figure(layer,ids,ids[0],false);
 assert.equal(svg.match(/data-pin=/g).length,[5,3,2][layer]);
 assert.doesNotMatch(svg,/NaN|undefined/);
}
console.log('Poulpe · trois couches, dix repères, choix distincts et barème de 0 à 20.');
const specimen=new Function(fs.readFileSync('poulpe-illustration.js','utf8')+';return octoSpecimen')();
assert.match(specimen,/^data:image\/webp;base64,/);
const bytes=Buffer.from(specimen.split(',')[1],'base64');
assert.equal(bytes.toString('ascii',8,12),'WEBP');
assert.equal(bytes.readUInt32LE(4)+8,bytes.length);
assert.ok(fs.readFileSync('sw.js','utf8').includes("'./poulpe-illustration.js'"));
for(const [,,x,y,a,b] of parts){
 assert.ok([x,y,a,b].every(v=>v>0&&v<1254));
 assert.ok(Math.max(Math.abs(x-a),Math.abs(y-b))<1254/2.5);
}
