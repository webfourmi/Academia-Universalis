const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const context=vm.createContext({});
for(const file of ['mathematiques-cycle1','question-bank','adaptive-learning','revision-sessions','adaptive-interface','notes']){
 vm.runInContext(fs.readFileSync(file+'.js','utf8'),context,{filename:file});
}
const run=code=>vm.runInContext(code,context);
const plain=code=>JSON.parse(JSON.stringify(run(code)));
run(`
 var courses=[{key:'math-foundations',lessons:mathFoundationLessons.slice(0,6)}];
 var bank=QuestionBank.build(courses,l=>[l.recall]);
 var pairs=bank.map(q=>[q.legacyIds[0],q.id]);
 var states=Object.fromEntries(pairs.map(([old])=>[old,AdaptiveLearning.record(null,'hard','2026-12-01')]));
 var data={notes:{'math-fondements-1':'Mes notes'},adaptiveStates:states,
  adaptiveSession:{version:1,created:'2026-12-01',mode:'free',minutes:15,queue:pairs.map(p=>p[0]),cursor:1,
   answers:[{id:pairs[0][0],date:'2026-12-01',rating:'hard',correct:null,choice:null}]}};
 var migrated=migrateCampusRevisionIdentities(data);
`);
assert.equal(run('bank.length'),12);
assert.equal(run('new Set(bank.map(q=>q.id)).size'),12);
assert.equal(run('bank.every(q=>q.id.includes(":item:")&&q.legacyIds.length===1)'),true);
assert.equal(run('data.adaptiveStates===states && data.notes===migrated.notes'),true);
assert.equal(run('validAdaptiveBackup(migrated)'),true);
assert.deepEqual(plain('Object.values(migrated.adaptiveStates)'),plain('Object.values(data.adaptiveStates)'));
assert.deepEqual(plain('migrated.adaptiveSession.queue'),plain('pairs.map(p=>p[1])'));
assert.equal(run('migrated.adaptiveSession.answers[0].id===pairs[0][1]'),true);
assert.equal(run('RevisionSessions.current(migrated.adaptiveSession,bank).id===pairs[1][1]'),true);
assert.equal(run('migrateCampusRevisionIdentities(migrated)===migrated'),true);
assert.equal(run(`
 var combined={adaptiveStates:{[pairs[0][0]]:states[pairs[0][0]],
 [pairs[0][1]]:AdaptiveLearning.record(null,'easy','2026-12-02')}};
 migrateCampusRevisionIdentities(combined)===combined
`),true);
assert.equal(run(`
 var original=bank.find(q=>q.itemId==='conjecture-theoreme');
 var rewrite={...courses[0].lessons[0],recall:['Nouvelle formulation',courses[0].lessons[0].recall[1]]};
 var rewritten=QuestionBank.build([{...courses[0],lessons:[rewrite]}],l=>[l.recall]).find(q=>q.itemId===original.itemId);
 rewritten.id===original.id && rewritten.prompt!==original.prompt
`),true);
assert.equal(run(`
 var ambiguous=[{id:'one',legacyIds:['old']},{id:'two',legacyIds:['old']}];
 var orphan={adaptiveStates:{old:states[pairs[0][0]]}};
 QuestionBank.migrateSavedRevisions(orphan,ambiguous)===orphan
`),true);
console.log('Douze identifiants stables, échéances, tentatives, reprise et collisions vérifiés.');
