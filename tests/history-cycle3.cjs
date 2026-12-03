const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');

const context=vm.createContext({e:value=>String(value??'')});
for(const file of ['civilisations-data','antiquite-data','histoire-cycles-suite','histoire-cycle1','histoire-cycle2','histoire-evaluations','question-bank','syntheses','civilisations']){
  vm.runInContext(fs.readFileSync(file+'.js','utf8'),context,{filename:file+'.js'});
}
const lesson=vm.runInContext("civilisations.find(item=>item.id==='perse-achemenide')",context);
assert.ok(lesson,'La leçon Perse achéménide doit exister.');
const result=vm.runInContext(`(()=>{
  const lesson=civilisations.find(item=>item.id==='perse-achemenide');
  const course={key:'histoire',lessons:civilisations};
  return {
    work:historyDirectedWork(course,lesson),
    roles:['Professeur','Socrate','Examinateur','Directeur de mémoire','Correcteur','Chercheur','Contradicteur','Mentor'].map(role=>historyTutorEvidence(course,lesson,role)),
    questions:QuestionBank.build([course],()=>[],historySupplementaryQuestions).filter(item=>item.lessonId===lesson.id&&item.itemId?.startsWith('v0625-'))
  };
})()`,context);
assert.equal(lesson.historyCycle,3);
assert.equal(lesson.sections.at(-1)[0],'Synthèse');
assert.ok(lesson.historyEvidence.includes('role="img"'));
assert.ok(lesson.criticalDocuments.every(([index])=>lesson.sources[index-1]));
assert.ok(lesson.assessmentGuide.rubric.length>=3);
assert.equal(result.work.rubric.reduce((sum,[,points])=>sum+points,0),20);
assert.equal(result.work.documents.length,3);
assert.match(result.work.documents[1][1],/6 QA/);
assert.match(result.work.correction.join(' '),/1,5 QA/);
assert.equal(result.questions.length,3);
assert.equal(new Set(result.questions.map(q=>q.id)).size,3);
assert.ok(result.roles.every(list=>list.length===1));
const cycle=vm.runInContext('civilisations.filter(lesson=>lesson.historyCycle===3)',context);
assert.deepEqual(Array.from(cycle,item=>item.id),[
  'perse-achemenide','inde-vedique','maurya-ashoka','zhou-bronzes','qin-administration','han-xuanquan'
]);
for(const item of cycle){
  assert.ok(item.plan.length>=3, item.id);
  assert.ok(item.diagram[2].length>=2, item.id);
  assert.ok(item.sources.length>=2, item.id);
  assert.ok(item.criticalDocuments.every(([index])=>item.sources[index-1]),item.id);
  assert.ok(item.historyRecall.every(([, , , , ,section])=>item.sections.some(([title])=>title===section)),item.id);
  const links=[item.assessmentGuide.quiz,...item.assessmentGuide.exercise,...item.assessmentGuide.seminar];
  assert.ok(links.every(index=>item.sections[index]),item.id);
  assert.equal(item.historyWork.rubric.reduce((sum,[,points])=>sum+points,0),20,item.id);
  assert.ok(item.historyWork.revised,item.id);
}
const exam=vm.runInContext('historyCycleAssessments().find(exam=>exam.cycle==="III")',context);
assert.equal(exam.work.minutes,90);
assert.equal(exam.work.rubric.reduce((sum,[,points])=>sum+points,0),20);
assert.equal(vm.runInContext('historyCycleAssessmentForNote(historyCycleThreeExamKey+":revision").cycle',context),'III');
console.log('Cycle III · six corpus, six TD sur 20, révisions et épreuve sur 20.');

const nextCycle=vm.runInContext('historyLaterLessons.filter(lesson=>lesson.historyCycle===4)',context);
assert.deepEqual(Array.from(nextCycle,item=>item.id),['pheniciens-carthage','alexandre-royaumes-hellenistiques']);
for(const item of nextCycle){
  assert.ok(item.sources.length>=2,item.id);
  assert.equal(item.historyWork.rubric.reduce((sum,[,points])=>sum+points,0),20,item.id);
  assert.ok(item.criticalDocuments.every(([index])=>item.sources[index-1]),item.id);
}
assert.equal(vm.runInContext('historyCycleFourExam.rubric.reduce((sum,[,points])=>sum+points,0)',context),20);

const regionalCycle=vm.runInContext('historyLaterLessons.filter(lesson=>lesson.historyCycle===5)',context);
assert.deepEqual(Array.from(regionalCycle,item=>item.id),[
  'koush-meroe','aksoum-monnaie','nok-contextes','mesoamerique-tikal','andes-moche-nasca','oceanie-lapita'
]);
for(const item of regionalCycle){
  assert.ok(item.sections.every(([title,text])=>typeof title==='string'&&typeof text==='string'),item.id);
  assert.equal(item.historyWork.rubric.reduce((sum,[,points])=>sum+points,0),20,item.id);
  assert.ok(item.criticalDocuments.every(([index])=>item.sources[index-1]),item.id);
}
assert.equal(vm.runInContext('historyCycleFiveExam.rubric.reduce((sum,[,points])=>sum+points,0)',context),20);

const annual=vm.runInContext(`historyProgrammeCycles().map(([title,entries])=>({
  title,
  ids:entries.map(([course,id])=>course.key+':'+id),
  work:entries.map(([course,id])=>historyDirectedWork(course,course.lessons.find(lesson=>lesson.id===id)))
}))`,context);
assert.equal(annual.length,6);
assert.ok(annual.every(({ids})=>ids.length===6));
assert.equal(new Set(annual.flatMap(({ids})=>Array.from(ids))).size,36);
for (const cycle of annual) {
  assert.ok(cycle.work.every(work=>work && work.rubric.reduce((sum,[,points])=>sum+points,0)===20),cycle.title);
}
const yearExams=vm.runInContext('historyCycleAssessments()',context);
assert.equal(yearExams.length,9);
assert.equal(new Set(Array.from(yearExams,exam=>exam.key)).size,9);
assert.deepEqual(Array.from(yearExams.slice(-3),exam=>exam.work.minutes),[120,120,240]);
assert.ok(yearExams.every(exam=>exam.work.rubric.reduce((sum,[,points])=>sum+points,0)===20));
console.log('Histoire A1 · 36 clés, 36 TD, six cycles et neuf évaluations sur 20.');
