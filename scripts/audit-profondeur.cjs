/* Audit éditorial reproductible, hors réseau. Mesure des textes de lecture, pas une validation scientifique. */
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),read=file=>fs.readFileSync(path.join(root,file),'utf8');
const sandbox=vm.createContext({localStorage:{},document:{querySelector(){return null;}},window:{addEventListener(){}}});
const html=read('index.html');
for(const [,file] of html.matchAll(/<script src="([^"]+)"/g))if(file!=='pwa.js')vm.runInContext(read(file),sandbox,{filename:file});
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1].split('initializeCampusHistory();')[0],sandbox);
const result=JSON.parse(vm.runInContext(`JSON.stringify((()=>{
 const present=v=>typeof v==='string'&&v.trim().length>0;
 const refYears=Object.fromEntries(Object.entries(curricula).map(([id,c])=>[id,c.years.map(y=>new Set(curriculumYearReferences(y)))]));
 const rows=glossaryCourses().flatMap(c=>c.lessons.map(l=>{
  const ref=c.key+':'+l.id,math=c.key==='math',vector=isEngineeringVectorLesson(c.key,l.id)||(math&&l.id===mathMouvementLessonId);
  const sections=vector?mathMouvementDossier.sections.map(s=>[s.title,s.body]):l.physicsExplained?l.sections.slice(l.physicsExplained.start):l.sections;
  const guide=math?mathFoundationGuides[l.id]:null;
  const metadata=/^(?:(?:\\d+\\.\\s*)?(?:glossaire|contrôle éditorial|bilan éditorial|bibliographie|références|sources|objectifs(?: pédagogiques)?|prérequis))(?:\\s|$|:)/iu;
  const core=sections.filter(([heading])=>!metadata.test(heading)).map(([,s])=>s);
  const count=v=>(String(v??'').replace(/<[^>]+>/g,' ').replace(/https?:\\/\\/[^\\s]+/g,' ').match(/\\p{L}[\\p{L}\\p{M}\\p{N}]*(?:[’'’-][\\p{L}\\p{M}\\p{N}]+)*/gu)||[]).length;
  let quizzes;
  if(vector)quizzes=engineeringVectorQuizItems();
  else if(math)quizzes=[...(l.id==='fondements-1'?mathModelQuiz:guide.quiz),...(mathFoundationQuizComplements[l.id]||[])].map(item=>item.slice(2));
  else if(c.key==='biologie-marine')quizzes=l.quizItems;
  else quizzes=[l.quiz,l.practiceQuiz,...(l.quizComplement||[]),...(c.key==='histoire'&&l.id==='evolution-humaine'?evolutionQuizItems:[])];
  const questions=new Set(quizzes.filter(Boolean).filter(([q,opts,a,why])=>present(q)&&Array.isArray(opts)&&opts.length>=2&&opts.every(present)&&Number.isInteger(a)&&a>=0&&a<opts.length&&present(why)).map(([q])=>q.trim().normalize('NFC').replace(/\\s+/gu,' ').toLocaleLowerCase('fr')));
  const words=core.reduce((n,s)=>n+count(s),0);
  const tags=Object.entries(refYears).flatMap(([id,sets])=>sets.flatMap((set,i)=>set.has(ref)?[id+' A'+(i+1)]:[]));
  const sources=vector?mathMouvementDossier.sources.length:math?Number(Boolean(l.source))+Number(Boolean(l.engineeringExtension?.[2])):(l.sources||[]).length;
  const rubric=vector?Boolean(mathMouvementDossier.seminar?.rubric?.length):math?Boolean(l.id==='fondements-1'||guide?.seminar?.[1]?.length||guide?.excellenceSeminar?.[1]?.length):Boolean((l.assessmentGuide||historyAssessmentGuidance[l.id])?.rubric?.length);
  return {year:c.year||1,course:c.key,courseTitle:c.title,ref,title:vector?mathMouvementDossier.title:l.title,route:tags.join(', '),words,sections:core.length,band:words<300?'P1':words<800?'P2':words<2000?'P3':'P4',
  sources,quiz:questions.size,glossary:lessonGlossaryEntries(c,l).length,exercise:vector?true:present(math?l.prompt:l.activity)&&present(math?l.solution:l.correction),rubric,
  extraWords:math&&!vector?count(guide?.method?.[1]):0,readingMode:vector?'dossier vecteurs actif':l.physicsExplained?'physique active sans archive':math?'socle mathématique (guide séparé)':'sections actives'};
 }));
 return {rows,expectedRefs:[...studyItems(),...curriculumMathItems()].map(({course,lesson})=>course.key+':'+lesson.id),referenceCount:Object.fromEntries(Object.entries(refYears).map(([id,sets])=>[id,sets.map(s=>s.size)]))};
})())`,sandbox));
const rows=result.rows;
assert.equal(new Set(rows.map(r=>r.ref)).size,rows.length,'Identifiants dupliqués');
assert.deepEqual(rows.map(r=>r.ref).sort(),result.expectedRefs.sort(),'Leçon absente du catalogue audité');
assert.ok(rows.every(r=>r.words>0&&r.sections>0&&Number.isInteger(r.quiz)));
const fields=['year','course','ref','title','route','words','sections','band','extraWords','sources','quiz','glossary','exercise','rubric','readingMode'];
const tsv=[fields.join('\t'),...rows.map(r=>fields.map(k=>String(r[k]).replace(/[\r\n\t]/g,' ')).join('\t'))].join('\n')+'\n';
const output=path.join(root,'docs/audit-profondeur-v1.tsv');
if(process.argv.includes('--write'))fs.writeFileSync(output,tsv);
if(process.argv.includes('--check'))assert.equal(read('docs/audit-profondeur-v1.tsv'),tsv,'Inventaire divergent');
function summarize(rs){const sorted=rs.map(r=>r.words).sort((a,b)=>a-b);return {total:rs.length,words:sorted.reduce((a,b)=>a+b,0),min:sorted[0],median:Math.round((sorted[Math.floor((sorted.length-1)/2)]+sorted[Math.floor(sorted.length/2)])/2),max:sorted.at(-1),...Object.fromEntries(['P1','P2','P3','P4'].map(b=>[b,rs.filter(r=>r.band===b).length])),quiz5:rs.filter(r=>r.quiz>=5).length,glossary:rs.filter(r=>r.glossary>0).length,exercise:rs.filter(r=>r.exercise).length,rubric:rs.filter(r=>r.rubric).length};}
if(process.argv.includes('--json'))console.log(JSON.stringify({version:JSON.parse(read('version.json')).version,summary:summarize(rows),years:Object.fromEntries([...new Set(rows.map(r=>r.year))].sort().map(y=>[y,summarize(rows.filter(r=>r.year===y))])),courses:Object.fromEntries([...new Set(rows.map(r=>r.course))].map(k=>[k,summarize(rows.filter(r=>r.course===k))])),specialized:Object.fromEntries(Object.keys(result.referenceCount).map(k=>[k,summarize(rows.filter(r=>r.route.split(', ').some(t=>t.startsWith(k+' A'))))])),references:result.referenceCount,shortest:[...rows].sort((a,b)=>a.words-b.words).slice(0,12),longest:[...rows].sort((a,b)=>b.words-a.words).slice(0,8)},null,2));
else console.log(summarize(rows));
