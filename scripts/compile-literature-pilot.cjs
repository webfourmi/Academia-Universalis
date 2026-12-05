const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const file=path.join(root,'litterature-cycle3.js');
const original=fs.readFileSync(file,'utf8');
const start=' // BEGIN GENERATED LITERATURE PILOT\n',end=' // END GENERATED LITERATURE PILOT\n';
const from=original.indexOf(start),to=original.indexOf(end);
assert.ok(from>=0&&to>from&&original.indexOf(start,from+start.length)<0&&original.indexOf(end,to+end.length)<0);
const sources=vm.runInNewContext(original.split('const literatureCycleThree = [')[0]+'; literatureCycleThreeSources');
const lesson=JSON.parse(fs.readFileSync(path.join(root,'content/litterature-a1/langage-poetique.json'),'utf8'));
const text=v=>typeof v==='string'&&!!v.trim();
const strings=v=>Array.isArray(v)&&v.length>0&&v.every(text);
const shape=(v,keys)=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join(',')===keys.split(' ').sort().join(',');
const textRecord=(v,keys)=>shape(v,keys)&&Object.values(v).every(text);
const check=(v,field)=>assert.ok(v,'langage-poetique.json : '+field);
const {id,title,year,cycle,status,objective,openingQuestion,sections,corpus,comparison,glossary,exercise,quiz,transfer,readingLab,seminar,research}=lesson;
check(shape(lesson,'id title year cycle status sources objective openingQuestion sections corpus comparison glossary exercise quiz transfer readingLab seminar research'),'champs de la leçon');
check(id==='langage-poetique'&&year===1&&cycle===3&&status==='redigee'&&[title,objective,openingQuestion,research].every(text),'identité et statut');
check(strings(lesson.sources)&&new Set(lesson.sources).size===lesson.sources.length&&lesson.sources.every(id=>Object.hasOwn(sources,id)),'références connues et non dupliquées');
check(Array.isArray(sections)&&sections.length&&sections.every(s=>textRecord(s,'title text')),'sections');
check(shape(corpus,'original quotation note')&&text(corpus.note),'corpus');
const {original:micro,quotation:q}=corpus;
check(shape(micro,'label variants comment')&&[micro.label,micro.comment].every(text)&&strings(micro.variants)&&micro.variants.length===2,'microtexte comparatif');
check(shape(q,'label author title collection edition locator source lines')&&[q.label,q.author,q.title,q.collection,q.locator].every(text)&&
 Number.isInteger(q.edition)&&lesson.sources.includes(q.source)&&sources[q.source][0]===q.author&&sources[q.source][2]===String(q.edition)&&
 strings(q.lines)&&q.lines.length>=2,'citation, auteur, édition, emplacement et vers séparés');
check(shape(comparison,'caption columns rows')&&text(comparison.caption)&&strings(comparison.columns)&&Array.isArray(comparison.rows)&&
 comparison.rows.length&&comparison.rows.every(row=>strings(row)&&row.length===comparison.columns.length),'tableau de comparaison');
check(Array.isArray(glossary)&&glossary.length&&glossary.every(term=>textRecord(term,'term definition')),'glossaire');
check(textRecord(exercise,'prompt correction')&&textRecord(seminar,'prompt guidance'),'exercice et séminaire corrigés');
for(const [field,item] of [['quiz',quiz],['transfer',transfer]])check(shape(item,'prompt choices correctIndex explanation')&&
 [item.prompt,item.explanation].every(text)&&strings(item.choices)&&item.choices.length>=2&&
 Number.isInteger(item.correctIndex)&&item.correctIndex>=0&&item.correctIndex<item.choices.length,field);
check(shape(readingLab,'prompt options')&&text(readingLab.prompt)&&Array.isArray(readingLab.options)&&readingLab.options.length>=2&&
 readingLab.options.every(option=>textRecord(option,'choice feedback')),'activité de lecture');
const docs=micro.label+' : '+micro.variants.map((v,i)=>(i ? 'Version ' : 'version ')+(i+1)+' « '+v+' »').join(' ')+
 ' '+micro.comment+' '+q.label+', '+q.author+', « '+q.title+' », '+q.collection+', '+q.edition+', '+q.locator+' : « '+
 q.lines.join(' / ')+' ». '+corpus.note;
const compiled={id,title,refs:lesson.sources,goal:objective,overview:openingQuestion,
 sections:sections.map(s=>[s.title,s.text]),docs,table:[comparison.caption,comparison.columns,comparison.rows],
 terms:glossary.map(t=>[t.term,t.definition]),task:exercise.prompt,correction:exercise.correction,
 question:quiz.prompt,opts:quiz.choices,correct:quiz.correctIndex,why:quiz.explanation,
 transfer:[transfer.prompt,transfer.choices,transfer.correctIndex,transfer.explanation],
 lab:[readingLab.prompt,readingLab.options.map(o=>[o.choice,o.feedback])],seminar:seminar.prompt,seminarKey:seminar.guidance,research};
const generated=original.slice(0,from+start.length)+JSON.stringify(compiled,null,2).split('\n').map(l=>' '+l).join('\n')+',\n'+original.slice(to);
assert.ok(process.argv.length===2||(process.argv.length===3&&process.argv[2]==='--check'),'Usage : compile-literature-pilot.cjs [--check]');
if(process.argv[2]==='--check')assert.equal(original===generated,true,'Relancer npm run content:generate');
else if(original!==generated)fs.writeFileSync(file,generated);
console.log('Pilote littérature validé : '+title+'.');
