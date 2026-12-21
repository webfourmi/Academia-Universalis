const assert=require('node:assert/strict'),fs=require('fs');
const data=new Function(['biologie-marine-data','biologie-marine-cycle2',...[0,1,2,3].map(i=>'planches-milieux-'+i),'atlas-milieux'].map(f=>fs.readFileSync(f+'.js','utf8')).join('\n')+';return [ecosystemPlates,marineCycleTwoIds,marineReading]')();
const [plates,ids,steps]=data;
assert.deepEqual(Object.keys(plates),ids);
const set=new Set();
for(const [id,p] of Object.entries(plates)){
 assert.ok(steps[id][p.step]&&p.refs.length&&p.refs.every(([url])=>url.startsWith('https://')));
 assert.equal(p.parts.length,10);
 assert.equal(p.images.length,3);
 p.images.forEach((s,i)=>{
  assert.ok(p.caps[i]&&p.parts.filter(([l])=>l===i).length>=3);
  assert.equal(Buffer.from(s.split(',')[1],'base64').toString('ascii',8,12),'WEBP');set.add(s);
 });
 for(const [l,n,x,y,a,b,m,q] of p.parts)assert.ok(p.caps[l]&&n&&m&&q&&[x,y,a,b].every(v=>v>0&&v<627));
}
assert.equal(set.size,24);
console.log('8 espèces, 24 images distinctes, 80 repères et 8 renvois.');
