/* Recensement hors réseau du catalogue A1 installé. Ne juge pas la qualité scientifique. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const sandbox=vm.createContext({localStorage:{},document:{querySelector(){return null;}},window:{addEventListener(){}}});
const html=read('index.html');
for(const [,file] of html.matchAll(/<script src="([^"]+)"/g)){
  if(file!=='pwa.js')vm.runInContext(read(file),sandbox,{filename:file});
}
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1].split('initializeCampusHistory();')[0],sandbox);
const result=JSON.parse(vm.runInContext(`JSON.stringify((()=>{
  const keys=new Set([...a1CompleteSubjectKeys,'antiquite']);
  const applied=new Set(['mathematiques-appliquees','conception-numerique','materiaux','electronique','genie-mecanique','anglais-technique','robotique']);
  const refs=new Set(curriculumYearReferences(curricula.mecatronique.years[0]));
  const present=v=>typeof v==='string'&&v.trim().length>0;
  const rows=glossaryCourses().filter(c=>keys.has(c.key)||applied.has(c.key)).flatMap(c=>c.lessons.flatMap(l=>{
    const ref=c.key+':'+l.id, engineering=applied.has(c.key);
    if(engineering&&!refs.has(ref))return [];
    const inq=a1InquiryFor(c.key,l.id), ph=c.key==='physique';
    const phInq=ph?physicsInquiryItem(l.id):null, phPractice=ph?physicsPractice[l.id]:null;
    const ex=a1TextualExamples[c.key]?.[l.id]||[];
    const guide=l.assessmentGuide||(c.key==='histoire'||c.key==='antiquite'?historyAssessmentGuidance[l.id]:null);
    const mathQuiz=c.key==='math'?(l.id==='fondements-1'?mathModelQuiz:mathFoundationGuides[l.id]?.quiz):null;
    const sections=(l.sections||[]).map(x=>Array.isArray(x)?String(x[0]):String(x.title??x.heading??''));
    const opening=inq?.[0]??phInq?.question??'',transfer=inq?.[4]??phPractice?.[3]??'',recall=inq?.[6]??phPractice?.[1]??'';
    const sources=Array.isArray(l.sources)?l.sources.length:(l.source?1:0);
    return [{ref,title:l.title,track:engineering?'ingénieur':'commun',sections:sections.length,
      objectives:present(l.goal)||present(l.objective),prereq:present(l.prerequisite),
      readingSourceCount:sources,document:a1CharterCases.has(ref),textExamples:ex.length,
      namedExample:ex.length>0||sections.some(s=>/exemple|application guidée/i.test(s)),
      namedVisual:!!l.diagram||sections.some(s=>/schéma|carte|graphique|chronologie|tableau/i.test(s)),
      quiz:mathQuiz?mathQuiz.length>0:Array.isArray(l.quiz)&&l.quiz.length>=3,quizAnchor:mathQuiz?mathQuiz.every(item=>Number.isInteger(item[1])):ph?Number.isInteger(physicsQuizSection(l)):Number.isInteger(guide?.quiz)&&Boolean(l.sections?.[guide.quiz]),rubric:Boolean(guide?.rubric?.length),criterion:present(l.criterion),
      glossary:lessonGlossaryEntries(c,l).length,opening:present(opening),transfer:present(transfer),recall:present(recall),
      distinctPrompts:[opening,transfer,recall].every(present)&&new Set([opening,transfer,recall].map(s=>s.trim().toLowerCase())).size===3,
      authenticCheck:'à vérifier',qualitative:'à relire'}];
  }));
  return {rows,scopedLessons:rows.length,exerciseMissions:engineeringMissions.map(([title,task,proof,reference],i)=>({id:i+1,title,reference,task:Boolean(task),evidence:Boolean(proof)})),
    expectedInquiryRows:[...a1InquiryRegistry.keys()],expectedEngineering:[...refs].filter(r=>applied.has(r.split(':')[0])),knownCoreSubjects:[...keys]};
})())`,sandbox));
const found=new Set(result.rows.map(r=>r.ref));
assert.equal(found.size,result.rows.length,'Identifiants dupliqués');
for(const ref of [...result.expectedInquiryRows,...result.expectedEngineering])assert.ok(found.has(ref),'Référence hors inventaire : '+ref);
for(const c of result.knownCoreSubjects)assert.ok(result.rows.some(r=>r.ref.startsWith(c+':')),'Matière manquante : '+c);
assert.equal(result.exerciseMissions.length,12);
for(const m of result.exerciseMissions)assert.ok(found.has(m.reference),'Mission associée à une leçon non recensée : '+m.title);
const fields=['ref','title','track','sections','objectives','prereq','readingSourceCount','document','textExamples','namedExample','namedVisual','quiz','quizAnchor','rubric','criterion','glossary','opening','transfer','recall','distinctPrompts','authenticCheck','qualitative'];
const value=x=>typeof x==='boolean'?(x?'oui':'non repéré'):String(x??'').replace(/[\r\n\t]/g,' ');
const tsv=[fields.join('\t'),...result.rows.map(r=>fields.map(k=>value(r[k])).join('\t'))].join('\n')+'\n';
const missions=['mission\titre\tleçon liée\tconsigne présente\tpreuve demandée',...result.exerciseMissions.map(r=>[r.id,r.title,r.reference,value(r.task),value(r.evidence)].join('\t'))].join('\n')+'\n';
const folder=path.join(root,'docs/excellence-a1');
if(process.argv.includes('--write')){
  fs.writeFileSync(path.join(folder,'01-lecons.tsv'),tsv);
  fs.writeFileSync(path.join(folder,'01-missions-au01.tsv'),missions);
}else if(process.argv.includes('--verify-identifiants')){
  const baseline=fs.readFileSync(path.join(folder,'01-lecons.tsv'),'utf8').trimEnd().split('\n').slice(1).map(l=>l.split('\t')[0]);
  assert.deepEqual([...found].sort(),baseline.sort(),'Identifiants A1 déplacés, ajoutés ou supprimés');
  const storedMissions=fs.readFileSync(path.join(folder,'01-missions-au01.tsv'),'utf8').trimEnd().split('\n').slice(1).map(l=>l.split('\t').slice(0,3));
  assert.deepEqual(result.exerciseMissions.map(m=>[String(m.id),m.title,m.reference]),storedMissions,'Missions AU-01 déplacées, ajoutées ou supprimées');
}else{
  assert.equal(fs.readFileSync(path.join(folder,'01-lecons.tsv'),'utf8'),tsv,'Inventaire des leçons divergent');
  assert.equal(fs.readFileSync(path.join(folder,'01-missions-au01.tsv'),'utf8'),missions,'Inventaire des missions divergent');
}
const counts=result.rows.reduce((groups,r)=>{const key=r.ref.split(':')[0];(groups[key]??=[]).push(r);return groups;},Object.create(null));
console.log(Object.entries(counts).map(([k,rs])=>k+': '+rs.length).join(' · '));
console.log(result.rows.length+' leçons distinctes, '+result.exerciseMissions.length+' missions distinctes.');
console.log('Repères présents (pas une validation) :');
for(const field of fields.slice(4,-2)){
 if(typeof result.rows[0][field]==='boolean')console.log(field+': '+result.rows.filter(r=>r[field]).length+'/'+result.rows.length);
}
