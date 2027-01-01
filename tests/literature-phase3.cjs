'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const env=vm.createContext({localStorage:{},document:{querySelector(){return null;},createElement(){return {set innerHTML(s){this.content={textContent:s.replace(/<[^>]+>/g,'')};}};}},window:{addEventListener(){}}});
const html=fs.readFileSync('index.html','utf8');
for(const [,file] of html.matchAll(/<script src="([^"]+)"/g)) if(file!=='pwa.js')vm.runInContext(fs.readFileSync(file,'utf8'),env,{filename:file});
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1].split('initializeCampusHistory();')[0],env);
const run=s=>vm.runInContext(s,env);
const course=run("allStudyCourses().find(c=>c.key==='litterature')");
const lessons=course.lessons.filter((l,i)=>i<6||l.literatureCycle);
const copy=run("offlineCourseDocument(allStudyCourses().find(c=>c.key==='litterature'))");
const positions=[0,0,0],questions=new Set();
let longest=0,shortest=0;
assert.equal(lessons.length,36);
for(const l of lessons){
 const items=[[...l.quiz,l.assessmentGuide.quiz],...(l.practiceQuiz?[[...l.practiceQuiz,l.practiceQuizSection]]:[]),...l.quizComplement];
 assert.equal(items.length,5,l.id);
 const ranks=new Set();
 for(const [prompt,opts,answer,why,section] of items){
  assert.ok(!questions.has(prompt),prompt);questions.add(prompt);
  assert.equal(new Set(opts).size,3,prompt);
  assert.ok(opts[answer]&&opts.every(x=>x.trim().length>8)&&why.length>=65,prompt);
  assert.ok(Number.isInteger(section)&&l.sections[section],prompt);
  assert.ok(copy.includes('href="#'+l.id+'-lesson-section-'+section+'"'),prompt);
  positions[answer]++;ranks.add(answer);
  const lens=opts.map(s=>Array.from(s).length),others=lens.filter((v,j)=>j!==answer);
  if(lens[answer]>Math.max(...others))longest++;
  if(lens[answer]<Math.min(...others))shortest++;
 }
 assert.equal(ranks.size,3,l.id);
}
assert.equal(questions.size,180);
assert.deepEqual(positions,[60,60,60]);
assert.ok(longest>=40&&longest<=77&&shortest>=40&&shortest<=77,JSON.stringify({longest,shortest}));
console.log({questions:questions.size,positions,longest,shortest});
