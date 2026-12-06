const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const sourceDir = path.join(root, 'content/maths-a1');
const outputPath = path.join(root, 'mathematiques-cycle1.js');
const output = fs.readFileSync(outputPath, 'utf8');
const start = '  // BEGIN GENERATED MATH PILOT\n';
const end = '  // END GENERATED MATH PILOT\n';
const from = output.indexOf(start), to = output.indexOf(end);
assert.ok(from >= 0 && to > from && output.indexOf(start,from+start.length) < 0 && output.indexOf(end,to+end.length) < 0);
const sources = vm.runInNewContext(output.split('const mathFoundationLessons')[0] + '; mathFoundationSources');
const slug = v => typeof v === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(v);
const nonempty = v => typeof v === 'string' && !!v.trim();
const strings = v => Array.isArray(v) && v.length && v.every(nonempty);
const shape = (obj, keys) => obj && typeof obj === 'object' && !Array.isArray(obj) &&
  Object.keys(obj).sort().join(',') === keys.split(' ').sort().join(',');
const keys = fs.readdirSync(sourceDir).filter(f => f.endsWith('.json')).sort();
assert.deepEqual(keys, Array.from({length:6}, (_, i) => 'fondements-'+(i+1)+'.json'),
  'Le cycle I doit contenir exactement ses six leçons, dans l’ordre du programme.');
const lessons = keys.map(file => {
  const d = JSON.parse(fs.readFileSync(path.join(sourceDir,file),'utf8'));
  const check = (v, name) => assert.ok(v, file+': '+name);
  check(shape(d,'id title year revision status estimatedMinutes sources prerequisites objectives sections exercise transfer recall revisions'),'champs de la leçon');
  check(Number.isInteger(d.revision) && d.revision >= 1,'révision du chapitre');
  check(slug(d.id) && file === d.id+'.json' && nonempty(d.title) && d.year === 1 && d.status === 'redigee', 'identité et statut');
  check(Number.isInteger(d.estimatedMinutes) && d.estimatedMinutes > 0 && d.estimatedMinutes <= 180,'durée estimée');
  check(strings(d.sources) && d.sources.length === 1 && Object.hasOwn(sources,d.sources[0]),'source existante (le format historique en affiche une)');
  check(strings(d.prerequisites) && strings(d.objectives),'prérequis et objectifs explicites');
  check(Array.isArray(d.sections) && d.sections.length && d.sections.every(s=>shape(s,'title text') && nonempty(s.title) && nonempty(s.text)),'sections');
  for(const [block, fields] of [['exercise','prompt solution criterion'],['transfer','prompt solution']]){
    check(shape(d[block],fields) && Object.values(d[block]).every(nonempty),block+' et corrigé');
  }
  check(shape(d.recall,'id prompt answer legacyPrompts') && Array.isArray(d.revisions) && d.revisions.length,'rappel et révisions');
  const ids=new Set(), prompts=new Set();
  for(const q of [d.recall,...d.revisions]){
    check(q && slug(q.id) && !ids.has(q.id) && nonempty(q.prompt) && nonempty(q.answer),'identifiant de rappel unique et texte');
    check(Array.isArray(q.legacyPrompts) && q.legacyPrompts.every(nonempty),'alias historiques');
    const names=new Set([q.prompt,...q.legacyPrompts].map(p=>p.normalize('NFC').trim()));
    check(![...names].some(p=>prompts.has(p)),'alias ambigu entre deux questions');
    for(const p of names)prompts.add(p);
    ids.add(q.id);
    if(q!==d.recall)check(shape(q,'kind id prompt answer notionIds difficulty remediation legacyPrompts') && q.kind === 'recall' && Array.isArray(q.notionIds) && q.notionIds.every(nonempty) &&
      ['recall','understanding','application','analysis','argumentation','transfer'].includes(q.difficulty) && nonempty(q.remediation),'métadonnées de révision');
  }
  return {
    id:d.id, title:d.title, revision:d.revision, source:d.sources[0], prerequisite:d.prerequisites.join(' '),
    objective:d.objectives.join(' '), sections:d.sections.map(s=>[s.title,s.text]),
    prompt:d.exercise.prompt,solution:d.exercise.solution,criterion:d.exercise.criterion,
    transfer:d.transfer.prompt,transferSolution:d.transfer.solution,recall:[d.recall.prompt,d.recall.answer],
    recallIdentity:{id:d.recall.id,legacyPrompts:d.recall.legacyPrompts},revisionQuestions:d.revisions
  };
});
const block=lessons.map(row=>JSON.stringify(row,null,2).split('\n').map(l=>'  '+l).join('\n')+',\n').join('');
const generated=output.slice(0,from+start.length)+block+output.slice(to);
assert.ok(process.argv.length===2 || (process.argv.length===3 && process.argv[2]==='--check'),'Usage : compile-maths-pilot.cjs [--check]');
if(process.argv[2]==='--check')assert.equal(output===generated,true,'Relancer npm run content:generate');
else if(output!==generated)fs.writeFileSync(outputPath,generated);
console.log(lessons.length+' sources du cycle I vérifiées.');
