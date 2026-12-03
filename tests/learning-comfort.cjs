const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');

const context=vm.createContext({S:{}});
vm.runInContext(fs.readFileSync('lesson-quizzes.js','utf8'),context);
const run=code=>vm.runInContext(code,context);
run(`
const original=[['Question',['A','B'],1,'Explication']];
const updated=[['Question',['A','B'],0,'Nouvelle explication']];
const key='histoire:test:principal';
S={quizEvidence:{test:{success:['2026-12-02'],error:null}}};
`);
assert.equal(run('currentQuizAttempts(key,original).length'),0);
run('Object.assign(S,quizAttemptFields(key,original,[0]));Object.assign(S,quizAttemptFields(key,original,[1]));');
assert.equal(run('currentQuizAttempts(key,original).map(a=>quizResult(original,a.choices)).join()'),'0,1');
assert.equal(run('currentQuizAttempts(key,updated).length'),0);
run('Object.assign(S,quizAttemptFields(key,updated,[0]));');
assert.equal(run('Object.keys(S.quizAttempts[key]).length'),2);
assert.equal(run('validQuizAttempts(JSON.parse(JSON.stringify(S.quizAttempts)))'),true);
assert.equal(run('validQuizAttempts({x:{bad:{items:[],attempts:[]}}})'),false);
assert.equal(run('S.quizEvidence.test.success[0]'),'2026-12-02');
console.log('Quiz : versions, intégrité de sauvegarde et absence de migration fictive.');

vm.runInContext(fs.readFileSync('learning-paths.js','utf8'),context);
assert.equal(run('validLessonPaths(undefined)'),true);
assert.equal(run('validLessonPaths({uruk:{level:0,selected:2,declared:{lecture:true}}})'),true);
assert.equal(run('validLessonPaths({uruk:{level:3}})'),false);
assert.equal(run('validLessonPaths({uruk:{declared:{lecture:"true"}}})'),false);
