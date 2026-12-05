const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');
const fs = require('node:fs');
const vm = require('node:vm');

const lessons = vm.runInNewContext(fs.readFileSync('mathematiques-cycle1.js','utf8') +
  '; mathFoundationLessons.filter(l => /^fondements-/.test(l.id))');
assert.deepEqual(Array.from(lessons, l => l.id), Array.from({length:6}, (_, i) => 'fondements-'+(i+1)));

// Empreinte du contenu effectivement chargé en V0.64.5 ; seuls les identifiants
// techniques et leurs alias sont exclus. Ne pas actualiser pour une simple migration.
function canonical(value) {
  if (Array.isArray(value)) return value.map(canonical);
  if (!value || typeof value !== 'object') return value;
  return Object.fromEntries(Object.keys(value).sort().map(key => [key,canonical(value[key])]));
}
const content=lessons.map(({recallIdentity,revisionQuestions,...lesson})=>({
  ...lesson,revisionQuestions:revisionQuestions.map(({id,legacyPrompts,...question})=>question)
}));
assert.equal(createHash('sha256').update(JSON.stringify(canonical(content))).digest('hex'),
  'aed6e16aa4f8d68471e220f7c9c4b09c8d1e1a7d274f29364e79fe9d64d036c2','Le texte, les activités, les références et l’ordre du cycle I ne changent pas.');
console.log('Six leçons : contenu chargé identique à la V0.64.5.');
