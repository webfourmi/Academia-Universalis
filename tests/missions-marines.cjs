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
const valid=new Function('marineCycleTwoIds',fs.readFileSync('campus-storage.js','utf8')+';return validDiveReports')(lessons.map(l=>l.id));
const entry={sites:[0,1,2],hyp:'Une hypothèse',value:'46',text:'Un constat',choice:1,submitted:true};
const wrap=r=>({[lessons[0].id]:r});
assert.ok(valid(undefined)&&valid(wrap(entry)));
assert.ok(!valid({unknown:entry}));
for(const bad of [{sites:[0,0,1]},{sites:[1,2]},{text:''},{value:'<b>'},{choice:-1}])assert.ok(!valid(wrap({...entry,...bad})));
const third=new Function(fs.readFileSync('missions-marines.js','utf8')+';return strategySurveys')();
assert.equal(third.length,8);
const solve=[(a,b,c)=>2*(a-c),(a,b,c)=>(40-c)*2.5,(...r)=>Math.min(...r.map(x=>Math.abs(x-20))),(a,b,c)=>(a+b+c)/60*100,(a,b)=>360-a+b,(a,b)=>b/80*100,(a,b,c)=>4*(25-c),(a,b,c)=>(b-c)/30*100];
third.forEach((s,i)=>{
 assert.equal(solve[i](...s.sites.map(x=>x[2])),s.result);
 assert.equal(new Set(s.choices).size,3);
 assert.ok(s.choices[s.correct]&&s.example&&s.work&&s.report&&s.protocol);
});
console.log('Cycle III · 24 relevés et 8 calculs vérifiés.');
