const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const context = vm.createContext({e:value=>String(value??'')});
for (const file of ['civilisations-data', 'histoire-cycle1', 'question-bank']) {
  vm.runInContext(fs.readFileSync(file+'.js','utf8'),context,{filename:file+'.js'});
}
const {ids, lessons, works, exam, reviews, bank, added, figures, tutor} = vm.runInContext(`(() => {
  const ids = ['evolution-humaine','migrations-humaines','mobilites','neolithiques',
    'villages-neolithiques','methodes-archeologiques'];
  const lessons = civilisations.filter(lesson=>ids.includes(lesson.id));
  const history = {key:'histoire',lessons};
  const courses = [history,{key:'autre',lessons}];
  const cards = ()=>[['Question ancienne','Réponse ancienne']];
  const roles = ['Professeur','Socrate','Examinateur','Directeur de mémoire','Correcteur','Chercheur','Contradicteur','Mentor'];
  return {
    ids, lessons, works:historyCycleOneWork, exam:historyCycleOneExam, reviews:historyCycleReviews,
    bank:QuestionBank.build(courses,cards), added:QuestionBank.build(courses,cards,historySupplementaryQuestions),
    figures:lessons.map(historyCycleEvidence),
    tutor:lessons.map(lesson=>roles.flatMap(role=>historyTutorEvidence(history,lesson,role)))
  };
})()`,context);
assert.equal(ids.join(),lessons.map(l=>l.id).join());
assert.equal(ids.join(),Object.keys(works).join());
for (const work of [...Object.values(works),exam]) {
  assert.equal(work.rubric.reduce((sum,[,points])=>sum+points,0),20,work.title);
  assert.ok(work.minutes>0 && work.documents.length>=2 && work.correction.length>=3,work.title);
  assert.ok(work.task && work.corpusLabel && work.errors && work.revised,work.title);
}
assert.equal(exam.minutes,90);
assert.equal(exam.rubric.map(([,points])=>points).join(),'8,6,4,2');
const frequency = (count,total)=>100*count/total;
const low = frequency(15,60);
const high = frequency(27,90);
assert.ok(exam.correction[0].includes(`15/60 = ${low} % et 27/90 = ${high} %`));
assert.ok(exam.correction[0].includes(`+${high-low} points et +${100*(high-low)/low} %`));
assert.ok(exam.correction[1].includes(`70 + 25 = ${70+25} %`));
const overlap = Math.min(240+20,215+15)-Math.max(240-20,215-15);
assert.ok(works['evolution-humaine'].correction[0].includes(`soit ${overlap} ka`));
const gap = frequency(6,10)-frequency(2,10);
assert.ok(works['villages-neolithiques'].correction[0].includes(`${gap} points de pourcentage`));
assert.equal(figures.filter(markup=>markup.includes('role="img"')).length,5);
for (const evidence of tutor) assert.equal(evidence.length,8);
for (const lesson of lessons) {
  assert.equal(reviews[lesson.id].length,3);
  assert.equal(added.filter(q=>q.courseKey==='histoire'&&q.lessonId===lesson.id&&q.itemId?.startsWith('v062-')).length,3);
}
const previous = added.filter(q=>!q.itemId?.startsWith('v062-'));
assert.deepEqual(previous,bank);
const questions = added.filter(q=>q.itemId?.startsWith('v062-'));
assert.equal(new Set(questions.map(q=>q.id)).size,18);
assert.equal(new Set(questions.map(q=>q.difficulty)).size,6);
assert.ok(questions.every(q=>q.remediation && q.notionIds.length===1));
console.log('Cycle I · intégrité du corpus, barèmes, figures, tutorat et conservation des clés de révision.');
