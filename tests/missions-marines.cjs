const assert=require('node:assert/strict'),fs=require('fs');
const [surveys,lessons,sources]=new Function(['biologie-marine-data','biologie-marine-cycle2','missions-marines'].map(f=>fs.readFileSync(f+'.js','utf8')).join('\n')+';return [marineSurveys,ecosystemLessons,ecosystemSources]')();
assert.equal(surveys.length,8);
const check=[(a,b,c)=>2*c,(a,b,c)=>(b-c)*2.5,(a,b,c)=>4*c,(a,b,c)=>a-c,(a,b)=>b/4,(a,b,c)=>c/5,(a,b,c)=>(3-c)/c*100,(a,b,c)=>c/a*100];
surveys.forEach((s,i)=>{
 assert.ok(lessons[i]&&sources[i][s.source][3].startsWith('https://'));
 assert.equal(s.sites.length,3);assert.equal(check[i](...s.sites.map(x=>x[2])),s.result);
 assert.ok(s.choices[s.correct]&&s.report&&s.example&&s.work&&s.protocol);
});
console.log('8 missions, 24 relevés simulés, 8 calculs vérifiés.');
