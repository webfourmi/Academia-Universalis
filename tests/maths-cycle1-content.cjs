const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');
const fs = require('node:fs');
const vm = require('node:vm');

const lessons = vm.runInNewContext(fs.readFileSync('mathematiques-cycle1.js','utf8') +
  '; mathFoundationLessons.filter(l => /^fondements-/.test(l.id))');
assert.deepEqual(Array.from(lessons, l => l.id), Array.from({length:6}, (_, i) => 'fondements-'+(i+1)));

// Les sections du cours sont réécrites. Les exercices, leurs corrigés, les sources
// et les rappels conservent leur contenu et leur ordre.
function canonical(value) {
  if (Array.isArray(value)) return value.map(canonical);
  if (!value || typeof value !== 'object') return value;
  return Object.fromEntries(Object.keys(value).sort().map(key => [key,canonical(value[key])]));
}
const content=lessons.map(({sections,revision,recallIdentity,revisionQuestions,...lesson})=>({
  ...lesson,revisionQuestions:revisionQuestions.map(({id,legacyPrompts,...question})=>question)
}));
assert.equal(createHash('sha256').update(JSON.stringify(canonical(content))).digest('hex'),
  '9d4f40dfab79e2a5462f6bfc6e5a4d15c98e651719833f2b66a89e774fd11790','Les activités, les références et l’ordre du cycle I sont conservés.');
for(const lesson of lessons){
  assert.equal(lesson.revision,2,lesson.id);
  assert.ok(lesson.sections.every(([,body])=>body.split('\n\n').length>=2),lesson.id);
}
console.log('Six chapitres réécrits, exercices, sources et rappels conservés.');
