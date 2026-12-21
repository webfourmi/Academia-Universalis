const fs=require('node:fs');const path=require('node:path');const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),read=name=>fs.readFileSync(path.join(root,name),'utf8');
const sources=['biologie-marine-data.js','curriculum-data.js','curriculum.js','a1-programmes.js','lesson-quizzes.js'].map(read);
const icon=new Function(read('navigation.js')+'\nreturn campusIcon;')();
sources.push(icon.toString());
const renderer=read('civilisations.js'),a=renderer.indexOf('function lessonProgressKey('),b=renderer.indexOf('\n}',a);
assert.ok(a>=0&&b>=0);
const checks=new Function("let S={curriculum:'libre',done:{},history:{'physique:mesures':true},notes:{'physique:mesures':'note existante'}};\nconst raw=[Array.from({length:8},(_,i)=>['Matière '+i])], subjectIcons=[Array.from({length:8},()=> 'M0 0')];\nconst firstYearCourses=Object.fromEntries(Array.from({length:7},(_,i)=>[i+1,{key:'course-'+(i+1),lessons:[]}]));\nconst a1ChinoisSupplement={lessons:[]},a1MethodeSupplement={lessons:[]},studyMethods={lessons:[]};\nconst allStudyCourses=()=>Object.values(firstYearCourses);\nfunction locateLesson(key,id){const course=allStudyCourses().find(c=>c.key===key);const index=course?.lessons.findIndex(l=>l.id===id);if(index>=0)return {course,index,lesson:course.lessons[index]};}\nconst studyItems=()=>allStudyCourses().flatMap(course=>course.lessons.map((lesson,index)=>({course,lesson,index,key:lessonProgressKey(course.key,lesson.id)})));\nconst mathFoundationLessons=[];\nlet opened=null;const showLesson=(course,index)=>{opened={course,index}};\nconst e=x=>String(x??''),pathBadge=()=>'',rememberCampusRoute=()=>{},go=()=>{};\nconst v={innerHTML:'',querySelector:()=>({}),querySelectorAll:()=>[]};\n"+'\n'+sources.join('\n')+'\n'+renderer.slice(a,b+2)+'\n'+"\nconst checks=[];function check(name,condition){if(!condition)throw Error(name);checks.push(name)}\ninstallA1GeneralSupplements();\nconst c=firstYearCourses[8], l=c.lessons[0], ref=c.key+':'+l.id;\ncheck('catalogue général : un seul objet',c===marineBiologyCourse && raw[0].length===9 && subjectIcons[0].length===9 && allStudyCourses().filter(x=>x.key===c.key).length===1);\ncheck('index des programmes',a1SubjectIndex.some(x=>x[0]===c.key));\ncheck('identifiants de leçons stables',marineCycleOneIds.length===8 && new Set(marineCycleOneIds).size===8 && marineCycleOneIds[0]===l.id);\ncheck('5 questions / 20',l.quizItems.length===5&&l.quizItems.every(q=>q[1][q[2]]&&q[3])&&quizResult(l.quizItems,l.quizItems.map(q=>q[2]))*4===20);\ncheck('renvois du quiz',l.quizSections.length===5&&l.quizSections.every(s=>s.length&&s.every(i=>l.sections[i])));\ncheck('plan, glossaire, recherche',l.plan.length===3&&l.glossary.length===11&&l.research&&l.flashcards.length===7);\ncheck('citations résolues',l.sections.every(([,s])=>[...s.matchAll(/\\[(\\d+(?:, *\\d+)*)\\]/g)].every(m=>m[1].split(',').every(i=>l.sources[Number(i)-1]))));\ncheck('barème 20',l.assessmentGuide.rubric.reduce((sum,s)=>sum+Number(s.match(/(\\d+) points/)[1]),0)===20);\ncheck('modèles : valeurs et extrêmes',marineDepthPressure(0)===1&&marineDepthPressure(100)===11&&marineDepthPressure(4000)===401&&marineProduction(80,20)===20&&marineProduction(30,70)===30&&marineProduction(80,70)===70&&marineProduction(0,100)===0);\ncheck('modes valides',validCurriculum('libre')&&validCurriculum('mecatronique')&&validCurriculum('biologie-marine')&&!validCurriculum('inconnu'));\nconst free=curriculumStudyItems().find(item=>item.course.key===c.key);\nS.history[ref]=true;S.notes[ref]='note marine';S.curriculum='biologie-marine';\nconst dedicated=curriculumStudyItems();\nconst target=curriculumLesson(ref);\ncheck('progression commune',dedicated.length===marineBiologyCourse.lessons.length&&dedicated[0].course===free.course&&dedicated[0].key===free.key&&target.studyKey===free.key&&target.done);\ntarget.open();check('ouverture de la même leçon',opened.course===c&&opened.index===0);\ncheck('filtre spécialisé',curriculumAllows(c.key,l.id)&&!curriculumAllows('physique','mesures')&&curriculumReferences.get('biologie-marine').size===8);\nshowCurriculum(0);check('quatre cycles, sans examens ingénieur',v.innerHTML.includes('Cycle 4')&&!v.innerHTML.includes('showEngineeringExam')&&!v.innerHTML.includes('Hangar robotique'));\nS.curriculum='mecatronique';check('mécatronique préservée',curriculumReferences.get('mecatronique').has('physique:mesures')&&!curriculumAllows(c.key,l.id)&&curriculumBadge('physique','mesures').includes('mécatronique'));\nS.curriculum='libre';check('données antérieures préservées',S.notes['physique:mesures']==='note existante'&&S.history['physique:mesures']&&S.notes[ref]==='note marine'&&S.history[ref]&&curriculumAllows(c.key,l.id));\nreturn checks;\n")();
assert.match(read('index.html'),/<script src="biologie-marine-data\.js"><\/script><script src="a1-programmes\.js"><\/script>/);
assert.ok(read('sw.js').includes("'./biologie-marine-data.js'"));
console.log('Biologie marine : '+checks.length+' contrôles ciblés OK.');

const lot=new Function(read('biologie-marine-data.js')+'\nreturn {course:marineBiologyCourse,ids:marineCycleOneIds,cube:marineCube,osmosis:marineOsmosis,selection:marineSelection,migration:marineMigration,carbon:marineExport,light:marineLight,filter:marineFilter,recapture:marineRecapture,energy:marineTrophicEnergy,pt:marineTrophicPosition};')();
assert.deepEqual(lot.course.lessons.map(l=>l.id),lot.ids.slice(0,lot.course.lessons.length));
assert.equal(lot.course.lessons.length,8);
for(const l of lot.course.lessons){
 assert.equal(l.quizItems.length,5,l.id);
 assert.ok(l.quizItems.every(q=>q[1][q[2]]&&q[3]),l.id);
 assert.equal(l.quizSections.length,5,l.id);
 assert.ok(l.quizSections.every(s=>s.length&&s.every(i=>l.sections[i])),l.id);
 assert.equal(l.assessmentGuide.rubric.reduce((sum,s)=>sum+Number(s.match(/(\d+) points/)[1]),0),20,l.id);
 assert.ok(l.plan.length>=3&&l.glossary.length>=7&&l.flashcards.length>=7&&l.research,l.id);
 assert.ok(l.sections.every(([,s])=>[...s.matchAll(/\[(\d+(?:, *\d+)*)\]/g)].every(m=>m[1].split(',').every(i=>l.sources[Number(i)-1]))),l.id);
}
assert.deepEqual(lot.cube(4),{surface:96,volume:64,ratio:1.5});
assert.equal(lot.osmosis(300,300),'pas de flux net');
assert.match(lot.osmosis(300,100),/entrée/);
assert.match(lot.osmosis(300,500),/sortie/);
assert.ok(Math.abs(lot.selection(5,2)-96.9697)<.001);
assert.equal(lot.selection(10,1),50);
assert.deepEqual(lot.migration(50,450),{amplitude:400,distance:800});
assert.ok(Math.abs(lot.carbon(1000,.2,.4)[3]-12.8)<1e-8);
console.log('Biologie marine : '+lot.course.lessons.length+' leçons, quiz, barèmes, sources et modèles contrôlés.');

assert.ok(Math.abs(lot.light(10,.2)-13.5335)<.001);
assert.equal(lot.light(0,.4),100);
assert.equal(lot.filter(2,100,.6),120);
assert.equal(lot.filter(0,100,.6),0);
assert.equal(lot.recapture(40,50,10),200);
assert.equal(lot.recapture(40,50,20),100);
assert.equal(lot.recapture(40,50,0),null);
assert.equal(lot.recapture(40,50,45),null);
assert.ok(Math.abs(lot.energy(10000,.15)[2]-33.75)<1e-8);
assert.ok(lot.energy(10000,0).every(x=>x===0));
assert.equal(lot.pt(.3),3.3);
assert.equal(lot.pt(0),3);
assert.equal(lot.pt(1),4);
assert.deepEqual(lot.course.lessons[7].diagram[2].map(r=>r.slice(1)),[['2,1','0,1','14'],['2,2','0,1','21'],['2,4','0,2','13'],['3,2','0,1','18'],['3,4','0,0 (arrondi)','10'],['3,5','0,1','8']]);
console.log('Biologie marine : modèles des leçons 5–8 et tableau scientifique vérifiés.');

const examTests=new Function(read('biologie-marine-data.js')+'\nreturn {exam:marineCycleOneExam,ids:marineCycleOneIds,score:marineExamQcmScore,submission:marineExamSubmission,read:marineExamScoreFromCopy,sum:marineExamSum,key:marineExamKey,grades:marineExamGradeSummary,owns:marineExamOwnsNote};')();
const exam=examTests.exam, answers=exam.assessmentQuiz.map(q=>q[3]);
assert.equal(exam.assessmentQuiz.length,8);
assert.deepEqual(exam.assessmentQuiz.map(q=>q[0]),examTests.ids);
assert.ok(exam.assessmentQuiz.every(q=>q[2][q[3]]&&q[4]));
assert.equal(exam.analysisCorrection.length,3);
assert.equal(exam.synthesisCorrection.length,3);
assert.equal(exam.rubric.reduce((sum,r)=>sum+Number(r.match(/(\d+) points$/)[1]),0),20);
assert.equal(examTests.score(answers),8);
const wrong=answers.map((answer,i)=>i===0?0:answer);
assert.equal(examTests.score(wrong),7);
assert.equal(examTests.score(answers.slice(0,7)),null);
assert.equal(examTests.score(answers.map(()=>99)),null);
assert.equal(examTests.submission(answers,' ','texte'),null);
const first=examTests.submission(wrong,'Analyse initiale','Synthèse initiale');
const revised=examTests.submission(answers,'Analyse révisée','Synthèse révisée');
assert.equal(examTests.read(first),7);
assert.equal(examTests.read(revised),8);
assert.equal(examTests.read('copie non structurée'),null);
assert.equal(examTests.sum(7,10.5),17.5);
assert.equal(examTests.sum(8,12),20);
assert.equal(examTests.sum(8,12.5),null);
assert.equal(examTests.sum(7,0),7);
assert.equal(examTests.sum(null,10),null);
assert.equal(examTests.sum(7,10.1),null);
const keys=['first','revised'].flatMap(stage=>[examTests.key(stage),examTests.key(stage,true)]);
assert.equal(new Set(keys).size,4);
assert.ok(keys.every(examTests.owns));
assert.ok(!examTests.owns('physique:mesures'));
const saved={[keys[0]]:first,[keys[1]]:'17.5',[keys[2]]:revised,[keys[3]]:'20','physique:mesures':'note préexistante'};
assert.deepEqual(examTests.grades(saved),{first:17.5,revised:20});
assert.deepEqual(examTests.grades({...saved,[keys[1]]:'6'}),{first:undefined,revised:20});
assert.match(read('a1-programmes.js'),/marineCycleOneExam\s*\n\s*\]/);
assert.match(read('curriculum.js'),/data-a1-project="\$\{e\(marineCycleOneExam.id\)\}"/);
assert.match(read('syntheses.js'),/mountMarineCycleExam\(v\)/);
assert.match(read('portfolio.js'),/marineExamGradeSummary\(S.notes\)/);
console.log('Biologie marine : examen transversal, couverture, calcul du score, barème et clés de sauvegarde contrôlés.');

// Réception transversale sur le véritable catalogue initialisé de la PWA.
const vm=require('node:vm');
const context=vm.createContext({localStorage:{},document:{querySelector(){return null;}},window:{addEventListener(){}}});
const html=read('index.html');
for(const [,file] of html.matchAll(/<script src="([^"]+)"/g)){
  if(file!=='pwa.js')vm.runInContext(read(file),context,{filename:file});
}
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1].split('initializeCampusHistory();')[0],context);
const integration=JSON.parse(vm.runInContext(`JSON.stringify((()=>{
 const c=marineBiologyCourse, ids=[...marineCycleOneIds,...marineCycleTwoIds,...marineCycleThreeIds,...marineCycleFourIds];
 const activities=Object.fromEntries(['Amphithéâtre','Laboratoire','Cabinet de recherche','Séminaires','Atelier'].map(space=>[space,courseCampusActivities(c,space)]));
 const glossary=buildUniversityGlossary().entries.flatMap(entry=>[...entry.senses.values()].flatMap(sense=>sense.sources)).filter(source=>source.key===c.key);
 const library=libraryCatalog();
 const links=library.flatMap(resource=>resource.links).filter(link=>link.courseKey===c.key);
 const refs=c.lessons.every(l=>l.sources.every(source=>library.some(resource=>resource.url===source[3]&&resource.links.some(link=>link.courseKey===c.key&&link.lessonId===l.id))));
 const notes={'physique:mesures':'note préexistante',[marineExamKey('first')]:marineExamSubmission(marineCycleOneExam.assessmentQuiz.map(q=>q[3]),'Analyse','Synthèse'),[marineExamKey('first',true)]:'18'};
 const loaded=loadCampusState(()=>({getItem:()=>JSON.stringify({...S,curriculum:'biologie-marine',notes})}));
 S={...loaded.state};
 const items=curriculumStudyItems();
 const plan=adaptiveSchedule({days:[0,1,2,3,4,5,6],minutes:30,priority:c.key},items,new Date(2026,11,18));
 return {ids,activities,glossaryIds:[...new Set(glossary.map(source=>source.id))],libraryIds:[...new Set(links.map(link=>link.lessonId))],uniqueUrls:new Set(library.map(resource=>resource.url)).size===library.length,refs,
 categories:[notebookCategory(marineExamKey('first')),notebookCategory(marineExamKey('first',true)),notebookCategory('physique:mesures')],
 saved:!loaded.original&&S.notes['physique:mesures']==='note préexistante'&&S.notes[marineExamKey('first',true)]==='18',
 grade:portfolioSnapshot().exams.find(row=>row.id===marineCycleOneExam.id)?.grades.first,
 itemIds:items.map(item=>item.lesson.id),plan:plan.filter(row=>row.item).map(row=>({key:row.item.course.key,id:row.item.lesson.id}))};
})())`,context));
for(const [space,section] of Object.entries({'Amphithéâtre':'lesson-reading','Laboratoire':'marine-lab','Cabinet de recherche':'lesson-research','Séminaires':'lesson-seminar','Atelier':'lesson-exercise'})){
 const entries=integration.activities[space];
 assert.deepEqual(entries.map(row=>row.lessonId),integration.ids,space);
 assert.ok(entries.every(row=>row.section===section),space);
}
assert.deepEqual(integration.glossaryIds.sort(),[...integration.ids].sort());
assert.deepEqual(integration.libraryIds.sort(),[...integration.ids].sort());
assert.ok(integration.uniqueUrls&&integration.refs&&integration.saved);
assert.deepEqual(integration.categories.slice(0,2),[[1,'Biologie marine'],[1,'Biologie marine']]);
assert.equal(integration.categories[2][1],'Physique');
assert.equal(integration.grade,18);
assert.deepEqual(integration.itemIds,integration.ids);
assert.ok(integration.plan.length>0&&integration.plan.every(row=>row.key==='biologie-marine'&&integration.ids.includes(row.id)));
console.log('Biologie marine : campus, glossaire, bibliothèque dédupliquée, restauration, portfolio et planning réel contrôlés.');
