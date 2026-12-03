const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const context = vm.createContext({e:value=>String(value??'')});
for (const file of ['civilisations-data', 'histoire-cycle1', 'histoire-cycle2', 'question-bank']) {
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

const cities = vm.runInContext(`(() => {
  const lessons = historyCycleTwoIds.map(id=>civilisations.find(lesson=>lesson.id===id));
  const history = {key:'histoire',lessons};
  const cards = ()=>[['Question ancienne','Réponse ancienne']];
  const roles = ['Professeur','Socrate','Examinateur','Directeur de mémoire','Correcteur','Chercheur','Contradicteur','Mentor'];
  return {
    lessons, work:lessons.map(lesson=>historyDirectedWork(history,lesson)),
    before:QuestionBank.build([history],cards),
    after:QuestionBank.build([history],cards,historySupplementaryQuestions),
    layouts:lessons.map(lesson=>historyCycleEvidence(lesson)+historyCityFigure(lesson.id)),
    tutors:lessons.map(lesson=>roles.flatMap(role=>historyTutorEvidence(history,lesson,role))),
    exam:historyCycleTwoExam, key:historyCycleTwoExamKey, previousKey:historyCycleOneExamKey,
    exercises:lessons.map(lesson=>historyCityStudies[lesson.id].tasks),
    comparison:historyCityComparison
  };
})()`,context);
assert.equal(cities.lessons.map(l=>l.id).join(),'uruk,nil,nubie-kerma,indus,chine,ameriques');
assert.notEqual(cities.key,cities.previousKey);
assert.equal(cities.exam.minutes,90);
assert.equal(cities.exam.rubric.map(([,points])=>points).join(),'8,6,4,2');
assert.ok(cities.exam.correction[0].includes(`36/18 = ${36/18}`));
assert.ok(cities.exam.correction[0].includes(`20/10 = ${20/10}`));
for(const work of [...cities.work,cities.exam]){
  assert.equal(work.rubric.reduce((sum,[,n])=>sum+n,0),20,work.title);
  assert.ok(work.documents.length>=2&&work.correction.length>=3&&work.errors&&work.revised,work.title);
}
assert.equal(cities.work.reduce((sum,work)=>sum+work.minutes,0),210);
const newItems = cities.after.filter(q=>q.itemId?.startsWith('v0621-'));
assert.deepEqual(cities.after.filter(q=>!q.itemId?.startsWith('v0621-')),cities.before);
assert.equal(new Set(newItems.map(q=>q.id)).size,18);
assert.equal(new Set(newItems.map(q=>q.difficulty)).size,6);
for(const [i,lesson] of cities.lessons.entries()){
  const items = newItems.filter(q=>q.lessonId===lesson.id);
  assert.equal(items.length,3,lesson.title);
  assert.ok(items.every(q=>q.remediation&&lesson.sections.some(([title])=>title===q.notionIds[0])),lesson.title);
  assert.ok(cities.layouts[i].includes('role="img"'),lesson.title);
  assert.equal(cities.tutors[i].length,8,lesson.title);
  assert.equal(cities.exercises[i].filter(task=>task.length===3&&task.every(Boolean)).length,3,lesson.title);
  for(const [,body] of lesson.sections){
    for(const cite of body.matchAll(/\[([\d, ]+)\]/g)){
      for(const index of cite[1].split(','))assert.ok(lesson.sources[Number(index)-1],lesson.title+' '+cite[0]);
    }
  }
}
assert.equal(cities.comparison.length,7);
console.log('Cycle II · six leçons, six TD sur 20, examen inédit, dix-huit exercices, révisions et tutorat.');

const accessibleCycleSources=vm.runInContext(`Object.fromEntries(historyCycleTwoIds.map(id=>[
  id,civilisations.find(lesson=>lesson.id===id).sources.map(source=>source[3])
]))`,context);
assert.ok(accessibleCycleSources.uruk.includes('https://whc.unesco.org/document/169033#page=85'));
assert.ok(!accessibleCycleSources.uruk.some(url=>url.includes('vl_novak_meso')));
assert.ok(accessibleCycleSources.indus.includes('https://pmc.ncbi.nlm.nih.gov/articles/PMC3387054/'));
assert.ok(accessibleCycleSources.chine.includes('https://asia.si.edu/whats-on/exhibitions/anyang-chinas-ancient-city-of-kings/'));
assert.ok(accessibleCycleSources.ameriques.includes('https://pmc.ncbi.nlm.nih.gov/articles/PMC4522775/'));
assert.ok(!accessibleCycleSources.ameriques.some(url=>url.includes('servicios-galileo')));
console.log('Cycle II · références documentaires directes et liens facultatifs retirés.');

require('./history-cycle3.cjs');
