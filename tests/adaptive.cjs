const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const ctx=vm.createContext({});
for(const file of ['adaptive-learning','question-bank','revision-sessions','active-notebook','adaptive-planning','learning-mastery','adaptive-interface'])vm.runInContext(fs.readFileSync(file+'.js','utf8'),ctx,{filename:file+'.js'});
const run=code=>vm.runInContext(code,ctx);
assert.equal(run("AdaptiveLearning.mastery(undefined,'2026-12-01')"),'unknown');
assert.equal(run("AdaptiveLearning.record(null,'good','2026-12-01').due"),'2026-12-02');
assert.equal(run("AdaptiveLearning.record(AdaptiveLearning.record(null,'good','2026-12-01'),'good','2026-12-01').step"),0);
run("var courses=[{key:'h',lessons:[{id:'l',quiz:['Q',['A','B'],0,'Exp']}]}];var bank=QuestionBank.build(courses,()=>[['Recall','Answer']]);var states={};var session=RevisionSessions.create(bank,states,{today:'2026-12-01',minutes:5});");
assert.equal(run('bank.length'),2);
assert.equal(run('session.queue.length'),2);
assert.equal(run("RevisionSessions.respond(session,bank,states,{choice:1},'2026-12-01').feedback.correct"),false);
assert.equal(run("LearningMastery.report(bank,states,courses,'2026-12-01')[0].counts.unknown"),2);
assert.equal(run("AdaptivePlanning.build({days:[{day:'2026-12-01',minutes:0}],bank,states})[0].activities.length"),0);
assert.equal(run("ActiveNotebook.valid(ActiveNotebook.create([],{courseKey:'h',prompt:'Q',answer:'A'},'test','2026-12-01'))"),true);
console.log('Tests adaptatifs réussis');

run("var enriched=[{key:'h',lessons:[{id:'a',revisionQuestions:[{kind:'recall',prompt:'Q1',answer:'Étape 1\\nÉtape 2',notionIds:['preuve'],difficulty:'analysis',remediation:'Relire section 2'},{kind:'recall',prompt:'Q2',answer:'A2'}]}]},{key:'p',lessons:[{id:'b',revisionQuestions:[{kind:'recall',prompt:'Q3',answer:'A3'}]}]}];var eb=QuestionBank.build(enriched,()=>[]);var mixed=RevisionSessions.create(eb,{}, {today:'2026-12-01',minutes:5,mode:'mixed'});");
assert.equal(run('eb.length'),3);
assert.equal(run('eb[0].difficulty'),'analysis');
assert.equal(run('eb[0].notionIds[0]'),'preuve');
assert.equal(run('eb.find(q=>q.id===mixed.queue[1]).courseKey'),'p');
assert.equal(run("RevisionSessions.respond(mixed,eb,{}, {rating:'again'},'2026-12-01').feedback.remediation"),'Relire section 2');
assert.equal(run("RevisionSessions.respond(mixed,eb,{}, {rating:'again'},'2026-12-01').feedback.needsReview"),true);
assert.equal(run("LearningMastery.notions(eb,{},'2026-12-01')[0].notionId"),'preuve');
console.log('Contrôles V0.45 : métadonnées, remédiation, alternance des matières');

vm.runInContext(fs.readFileSync('notes.js','utf8'),ctx,{filename:'notes.js'});
assert.equal(run('validAdaptiveBackup({adaptiveSession:mixed})'),true);
assert.equal(run("validAdaptiveBackup({adaptiveSession:{...mixed,mode:'invalid'}})"),false);

run("var recurrentState={ [eb[0].id]:{history:[{date:'2026-12-01',rating:'again'},{date:'2026-12-01',rating:'hard'},{date:'2026-12-02',rating:'hard'}]}}");
assert.equal(run('LearningMastery.recurring(eb,recurrentState)[0].difficultyDays'),2);
run("recurrentState[eb[0].id].history.push({date:'2026-12-03',rating:'good'})");
assert.equal(run('LearningMastery.recurring(eb,recurrentState).length'),0);
