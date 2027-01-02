'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
function assemble(){
 const env=vm.createContext({localStorage:{},document:{querySelector(){return null;},createElement(){return {set innerHTML(s){this.content={textContent:s.replace(/<[^>]+>/g,'')};}};}},window:{addEventListener(){}}});
 for(const [,file] of html.matchAll(/<script src="([^"]+)"/g)){
  if(file==='pwa.js')continue;
  vm.runInContext(fs.readFileSync(file,'utf8'),env,{filename:file});
 }
 vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1].split('initializeCampusHistory();')[0],env);
 return JSON.parse(vm.runInContext(`(()=>{
  const course=allStudyCourses().find(c=>c.key==='litterature');
  const lessons=course.lessons.filter((l,i)=>i<6||l.literatureCycle);
  return JSON.stringify({lessons,copy:offlineCourseDocument({...course,lessons}),reading:lessons.map(l=>renderLessonPlan(l,e,'litterature').body),inquiries:lessons.map(l=>a1InquiryFor('litterature',l.id)),labs:lessons.map(l=>Boolean(literatureExperiment(l))),exams:writtenProjects.filter(p=>p.literaturePhase6)});
 })()`,env));
}

const {lessons,copy,reading,inquiries,labs,exams}=assemble();
assert.equal(lessons.length,36);
let refs=0,questions=0,paragraphs=0,figures=0;
const uniqueQuestions=new Set(),answers=[0,0,0],cycles=Array(6).fill(0);
for(const [i,l] of lessons.entries()){
 const id=l.id;
 cycles[(l.literatureCycle||1)-1]++;
 for(const key of ['goal','prerequisite','overview','review','research','diagram','seminar','correctionAfterAttempt','activity','correction'])assert.ok(l[key],id+' '+key);
 assert.ok(inquiries[i]&&labs[i],id);
 assert.equal(l.assessmentGuide.rubric.reduce((sum,c)=>sum+parseInt(c,10),0),20,id);
 for(const [j,heading] of l.plan)assert.ok(l.sections[j]&&heading,id);
 paragraphs+=l.sections.reduce((sum,s)=>sum+s[1].split('\n\n').length,0);
 for(const s of l.sources){
  assert.equal(s.length,8,id);
  assert.ok(s.every(Boolean)&&s[3].startsWith('https://'),id);
  assert.ok(copy.includes(s[3].replaceAll('&','&amp;')),id);
  refs++;
 }
 const items=[l.quiz,...(l.practiceQuiz?[l.practiceQuiz]:[]),...(l.quizComplement||[])];
 assert.equal(items.length,5,id);
 for(const [q,options,answer,feedback,target] of items){
  assert.ok(q&&feedback&&options.length===3&&new Set(options).size===3&&Number.isInteger(answer)&&options[answer],id);
  assert.ok(!uniqueQuestions.has(q),id);
  uniqueQuestions.add(q);answers[answer]++;questions++;
 }
 if(l.literatureStudyFigure){
  figures++;
  const match=reading[i].match(/class="literature-study-figure" aria-labelledby="([^"]+)" aria-describedby="([^"]+)"/);
  assert.ok(match,id);
  for(const anchor of match.slice(1))assert.ok(reading[i].includes('id="'+anchor+'"')&&copy.includes('id="'+anchor+'"'),id);
 }
}
assert.deepEqual(cycles,[6,6,6,6,6,6]);
assert.equal(refs,90);assert.equal(paragraphs,333);assert.equal(questions,180);assert.deepEqual(answers,[60,60,60]);assert.equal(figures,25);
assert.equal((copy.match(/class="literature-source-metadata"/g)||[]).length,90);
assert.equal(exams.length,8);
assert.equal((copy.match(/class="literature-exam-copy"/g)||[]).length,8);
for(const p of exams){
 assert.ok(copy.includes('id="copy-'+p.id+'"'),p.id);
 assert.ok(copy.includes(p.question.slice(0,25))&&copy.includes(p.examGuide.slice(0,25))&&copy.includes(p.correction.slice(0,25)),p.id);
}
assert.ok(copy.includes('href="#literature-exam-appendix"')&&copy.includes('Cette copie est en lecture seule'));
assert.ok(!/<script\b|<iframe\b/i.test(copy));
console.log('36 cours, 333 paragraphes, 90 références documentées, 180 QCM équilibrés, 25 figures légendées et 8 examens autonomes.');
