/*
 * Diagnostic en lecture seule de la littérature A1.
 * Depuis la racine du dépôt : node scripts/diagnostic-litterature-a1.cjs
 * --baseline confirme les mesures de la V1.21.0 ; sans ce drapeau, mesure
 * les écarts actuels sans exiger la persistance des anomalies.
 * Pas de navigation, de stockage ni de réseau simulés : extraction HTML
 * et contrôles sur les données assemblées par les scripts du dépôt.
 */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

process.chdir(path.resolve(__dirname, '..'));
const read = p => fs.readFileSync(p, 'utf8');
const env = vm.createContext({e: a => String(a)});
const run = (s,f='diagnostic') => vm.runInContext(s,env,{filename:f});
function slice(f,a,b) {
  const s=read(f), start=s.indexOf(a), end=s.indexOf(b,start+a.length);
  assert.ok(start>=0&&end>start,'Extraction impossible dans '+f+' : '+a);
  return s.slice(start+a.length,end);
}
for (const [,f] of read('index.html').matchAll(/src="([^"]+\.js)"/g)) {
  if (!/^(humanites-data|annee1-complements|litterature-.*|a1-enquetes|a1-enquetes-litterature|a1-edition-litterature.*|a1-exemples-textuels)\.js$/.test(f)) continue;
  const s=read(f);
  run(f==='annee1-complements.js'?s.split('philosophie.push')[0]+slice(f,'litterature.push','psychologie.push').replace(/^/,'litterature.push'):s,f);
}
run('installA1Charter();const documentLevels='+slice('campus.js','const documentLevels=','function readingBadge')+
  ';const campusVideos='+slice('campus.js','const campusVideos=','function campusVideoUrl')+
  ';const literatureWorkshopItems='+slice('civilisations.js','const literatureWorkshopItems=','function bindLiteratureWorkshop')+
  ';function renderLessonPlan('+slice('civilisations.js','function renderLessonPlan(','function historyQuiz')+
  ';function historySectionLinks('+slice('civilisations.js','function historySectionLinks(','function seminarModelAnswer')+
  ';function renderPracticeQuiz('+slice('civilisations.js','function renderPracticeQuiz(','function renderQuizComplement'));
const all=run(`litterature.map((l,i)=>({...l,main:i<6||!!l.literatureCycle,
  examples:a1TextualExamples.litterature[l.id],inquiry:a1InquiryFor('litterature',l.id),
  doc:a1CharterCases.get('litterature:'+l.id),tiers:l.sources.map(z=>documentTiers.get(z[3])),
  videos:campusVideos.filter(v=>v.lesson===l.id),practiceMarkup:l.practiceQuiz?renderPracticeQuiz(l.practiceQuiz,l.practiceQuizContext,l):'',rendered:renderLessonPlan(l,x=>x,'litterature')}))`);
const lessons=all.filter(x=>x.main);
assert.equal(lessons.length,36);
assert.equal(new Set(lessons.map(l=>l.id)).size,36);
for (let cycle=1;cycle<=6;cycle++) assert.equal(lessons.filter(l=>(l.literatureCycle||1)===cycle).length,6);
run(read('glossary-lesson-terms.js'));
run(read('university-glossary.js').split('function glossaryCourses')[0]);
run('function literatureExperiment('+slice('civilisations.js','function literatureExperiment(','function bindLiteratureExperiments'));
run(read('syntheses.js').split('function historyCycleAssessments')[0]);
const extras=run(`litterature.filter((l,i)=>i<6||l.literatureCycle).map(l=>({id:l.id,gloss:lessonGlossaryEntries({key:'litterature'},l).length,lab:!!literatureExperiment(l)}))`);
const exams=run("writtenProjects.filter(p=>p.id.startsWith('litterature'))");
assert.equal(exams.length,7);
for (const p of exams) assert.equal(p.rubric.reduce((a,b)=>a+Number(b.match(/(\d+) points/)[1]),0),20,p.id);

run(read('histoire-approfondissement.js').split('const historyReferenceDetails')[0]);
run('function historyQuiz('+slice('civilisations.js','function historyQuiz(','function historySectionLinks')+
  ';function lessonProgramMarkup('+slice('civilisations.js','function lessonProgramMarkup(','function showLesson')+
  ';function isEngineeringVectorLesson('+slice('math-mouvement.js','function isEngineeringVectorLesson(','function engineeringVectorQuizItems')+
  ';function readingGroups('+slice('campus.js','function readingGroups(','function libraryCatalog')+
  ';function offlineCourseDocument('+slice('audit-tools.js','function offlineCourseDocument(','function offlineCourseControls'));
run(`const localStudyDate=()=>'2026-12-31',document={createElement:()=>({set innerHTML(s){this.content={textContent:s.replace(/<[^>]+>/g,'')}}})}`);
const offline=run(`offlineCourseDocument({key:'litterature',title:'Littérature',lessons:litterature.filter((l,i)=>i<6||l.literatureCycle)})`);
run('function courseCampusActivities('+slice('campus.js','function courseCampusActivities(','function campusCourseActivityPanel'));
run('function historyDirectedWork('+slice('histoire-cycle1.js','function historyDirectedWork(','\n}')+'\n}');
const campus=run(`['Atelier','Laboratoire','Séminaires'].map(name=>courseCampusActivities({key:'litterature',lessons:litterature.filter((l,i)=>i<6||l.literatureCycle)},name).length)`);
const sourceReader=read('civilisations.js');
const firstParagraphOnly=/const paragraph=heading\.nextElementSibling;\s*if\(!paragraph\|\|paragraph\.tagName!==['"]P['"]\)return;/.test(sourceReader);
const markedParagraphsSupported=sourceReader.includes('readingSectionParagraphs(heading).forEach');
const practiceLinked=l=>Number.isInteger(l.practiceQuizSection)&&l.sections[l.practiceQuizSection]&&l.practiceMarkup.includes('href="#lesson-section-'+l.practiceQuizSection+'" data-plan-link');
const noPracticeLink=lessons.filter(l=>l.practiceQuiz).every(l=>!practiceLinked(l));
const sums={courses:0,sections:0,paragraphs:0,paragraphsWithoutOwnControlEstimate:0,
  questions:0,uniqueLongestCorrect:0,tiedLongest:0,allFiveLongest:0,applicationQuestions:0,
  applicationsWithoutLinkInFormEstimate:0,examples:0,examplesInExport:0,references:0,
  titlesWithTable:0,videos:0,glossary:0,labs:0};
const tiers=[0,0,0], referenceUrls=new Set(), questions=new Set();
const rows=lessons.map((l,i)=>{
  const items=[l.quiz,...(l.practiceQuiz?[l.practiceQuiz]:[]),...l.quizComplement];
  assert.equal(items.length,5,l.id);
  const flags=items.map(([question,options,answer,why])=>{
    assert.ok(typeof question==='string'&&question.trim()&&options[answer]&&why,l.id);
    assert.ok(!questions.has(question),'Question répétée : '+l.id);questions.add(question);
    const lengths=options.map(x=>Array.from(x).length),max=Math.max(...lengths);
    return lengths.filter(x=>x===max).length>1?'=':lengths[answer]===max?'L':'·';
  });
  const sections=l.sections.length, paragraphs=l.sections.reduce((n,[,body])=>n+body.split('\n\n').length,0);
  const heads=[...l.rendered.body.matchAll(/<h3\b[^>]*id="lesson-section-(\d+)"/g)].map(m=>Number(m[1]));
  assert.deepEqual(heads,Array.from({length:sections},(_,n)=>n),l.id);
  assert.ok(heads.includes(l.assessmentGuide.quiz),l.id);
  assert.ok(l.quizComplement.every(q=>heads.includes(q[4])),l.id);
  const examples=l.examples||[];
  assert.equal((l.rendered.body.match(/class="card a1-textual-example"/g)||[]).length,examples.length,l.id);
  const inExport=examples.filter(x=>offline.includes(x[1])).length;
  l.sources.forEach(s=>referenceUrls.add(s[3]));
  for(const t of l.tiers){assert.ok([0,1,2].includes(t),l.id);tiers[t]++;}
  const extra=extras.find(x=>x.id===l.id); assert.ok(extra,l.id);
  const longest=flags.filter(x=>x==='L').length;
  const row={n:i+1,cycle:l.literatureCycle||1,id:l.id,title:l.title,sections,paragraphs,
    paragraphsWithoutOwnControlEstimate:firstParagraphOnly?paragraphs-sections:markedParagraphsSupported?paragraphs-(l.rendered.body.match(/<p data-lesson-paragraph="\d+"/g)||[]).length:null,flags,
    uniqueLongestCorrect:longest,examples:examples.length,examplesInExport:inExport,
    references:l.sources.length,tiers:[0,1,2].map(t=>l.tiers.filter(x=>x===t).length)};
  sums.courses++;sums.sections+=sections;sums.paragraphs+=paragraphs;
  sums.paragraphsWithoutOwnControlEstimate+=row.paragraphsWithoutOwnControlEstimate||0;
  sums.questions+=items.length;sums.uniqueLongestCorrect+=longest;sums.tiedLongest+=flags.filter(x=>x==='=').length;
  sums.allFiveLongest+=Number(longest===5);sums.applicationQuestions+=Number(!!l.practiceQuiz);
  sums.applicationsWithoutLinkInFormEstimate+=Number(!!l.practiceQuiz&&!practiceLinked(l));
  sums.examples+=examples.length;sums.examplesInExport+=inExport;sums.references+=l.sources.length;
  sums.titlesWithTable+=Number(!!l.diagram);sums.videos+=l.videos.length;sums.glossary+=extra.gloss;sums.labs+=Number(extra.lab);
  return row;
});
if(!firstParagraphOnly&&!markedParagraphsSupported) sums.paragraphsWithoutOwnControlEstimate=null;
const report={version:JSON.parse(read('version.json')).version,totals:sums,referenceUrls:referenceUrls.size,
  tiers:{essential:tiers[0],university:tiers[1],research:tiers[2]},firstParagraphOnly,markedParagraphsSupported,noPracticeLink,
  supplements:all.filter(l=>!l.main).map(l=>l.id),exams:exams.map(p=>p.id),
  offline:{articles:(offline.match(/<article /g)||[]).length,quizAnswers:(offline.match(/<summary>Réponse</g)||[]).length},
  campus:{workshops:campus[0],laboratories:campus[1],seminars:campus[2]},rows};
if(process.argv.includes('--baseline')){
  assert.equal(report.version,'1.21.0');
  assert.deepEqual(sums,{courses:36,sections:260,paragraphs:286,paragraphsWithoutOwnControlEstimate:26,
    questions:180,uniqueLongestCorrect:144,tiedLongest:7,allFiveLongest:12,applicationQuestions:30,
    applicationsWithoutLinkInFormEstimate:30,examples:46,examplesInExport:0,references:84,
    titlesWithTable:36,videos:0,glossary:115,labs:36});
  assert.equal(referenceUrls.size,76); assert.deepEqual(tiers,[29,52,3]);
  assert.equal(report.supplements.length,3); assert.deepEqual(report.offline,{articles:36,quizAnswers:180});
  assert.deepEqual(report.campus,{workshops:41,laboratories:0,seminars:36});
  assert.equal(firstParagraphOnly,true);assert.equal(noPracticeLink,true);
}
console.log(JSON.stringify(report,null,2));
