const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync('index.html','utf8');
const sw = fs.readFileSync('sw.js','utf8');
const manifest = JSON.parse(fs.readFileSync('manifest.json','utf8'));
const assets = vm.runInNewContext(sw.split('self.addEventListener')[0]+'; ASSETS');
for (const asset of assets) assert.ok(fs.existsSync(asset), 'Cache: '+asset);
for (const match of html.matchAll(/<script src="([^"]+)"/g)) {
  assert.ok(assets.includes('./'+match[1]), 'Script absent du cache: '+match[1]);
  new vm.Script(fs.readFileSync(match[1],'utf8'), {filename:match[1]});
}
for (const match of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new vm.Script(match[1]);
for (const icon of manifest.icons) assert.ok(fs.existsSync(icon.src));
assert.ok(fs.existsSync(manifest.start_url));
const version = html.match(/Campus numérique · V(\d+)\.(\d+)\.(\d+)/);
assert.ok(version, 'Version affichée absente');
assert.ok(sw.includes('academia-v'+version.slice(1).join('.')), 'Version du cache incohérente');
console.log('Contrôles statiques réussis');
const mathRefonte=fs.readFileSync('mathematiques-cycle1.js','utf8');
const mathSandbox={e:x=>String(x)};
vm.createContext(mathSandbox);
vm.runInContext(mathRefonte,mathSandbox);
for(let i=1;i<=6;i++){
 assert.ok(vm.runInContext('mathVisualLab({id:"fondements-'+i+'"})',mathSandbox).includes('data-math-visual'));
 assert.ok(vm.runInContext('mathExplorationPanel({id:"fondements-'+i+'"})',mathSandbox).includes('data-math-exploration'));
}
assert.ok(mathRefonte.includes('bindMathVisualLab(content)'));
assert.ok(mathRefonte.includes('bindHistoryMastery(content,key)'));
console.log('Six laboratoires mathématiques présents');


const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync('notes.js','utf8'), sandbox);
assert.equal(vm.runInContext('safeBackupTree({notes:{a:"texte"},done:{a:true}})',sandbox),true);
assert.equal(vm.runInContext('safeBackupTree(JSON.parse(\'{"notes":{"__proto__":{}}}\'))',sandbox),false);
assert.equal(vm.runInContext('safeBackupTree({constructor:{}})',sandbox),false);
assert.equal(vm.runInContext('safeBackupTree(Array.from({length:45}).reduce(a=>({a}),{}))',sandbox),false);
assert.equal(vm.runInContext('validHistoryArchives({})',sandbox),true);
const archive={seminarArchive:{'histoire:evolution-humaine':[{date:'2026-11-29T12:00:00Z',stage:'first',text:'Argument initial',feedback:'Préciser les preuves',grade:12},{date:'2026-11-29T13:00:00Z',stage:'revised',text:'Argument révisé',feedback:'',grade:17}]},historyMastery:{'histoire:evolution-humaine':[{date:'2026-11-29T13:00:00Z',level:3,evidence:'Exercice réussi'}]}};
sandbox.archive=archive;
assert.equal(vm.runInContext('validHistoryArchives(JSON.parse(JSON.stringify(archive)))',sandbox),true);
for(const invalid of [{seminarArchive:{a:[{...archive.seminarArchive['histoire:evolution-humaine'][0],grade:21}]}},{historyMastery:{a:[{date:'invalid',level:3,evidence:'x'}]}},{historyMastery:{a:[{date:'2026-11-29',level:6,evidence:'x'}]}},{seminarArchive:[]}]){sandbox.invalid=invalid;assert.equal(vm.runInContext('validHistoryArchives(invalid)',sandbox),false);}
assert.ok(fs.readFileSync('notes.js','utf8').includes('!validHistoryArchives(data)'));
console.log('Contrôles de structure des sauvegardes réussis');

vm.runInContext(fs.readFileSync('campus.js','utf8'),sandbox);
assert.equal(vm.runInContext('validStudyMinutes({"2026-11-27":45})',sandbox),true);
assert.equal(vm.runInContext('validStudyMinutes({"2026-11-27":-1})',sandbox),false);
assert.equal(vm.runInContext('validStudyMinutes(undefined)',sandbox),true);
assert.equal(vm.runInContext('studentWeek(new Date(2026,10,29,12))[0]',sandbox),'2026-11-23');
assert.ok(html.includes('studentDesk()'));
console.log('Contrôles du bureau étudiant réussis');

const readingSource=fs.readFileSync('civilisations.js','utf8');
vm.runInContext(readingSource.slice(readingSource.indexOf('function validReadingTools('),readingSource.indexOf('function installReadingTools(')),sandbox);
assert.equal(vm.runInContext('validReadingTools(undefined)',sandbox),true);
assert.equal(vm.runInContext('validReadingTools({theme:"sepia",size:115,marks:{a:{highlight:true,note:"test"}}})',sandbox),true);
assert.equal(vm.runInContext('validReadingTools({theme:"invalid",size:115,marks:{}})',sandbox),false);
console.log('Contrôles des préférences de lecture réussis');

vm.runInContext(readingSource.slice(readingSource.indexOf('function sameBookmark('),readingSource.indexOf('function bookmarkPanel(')),sandbox);
assert.equal(vm.runInContext('validBookmarks(undefined)',sandbox),true);
assert.equal(vm.runInContext('validBookmarks([{courseKey:"a",lessonId:"b",section:0,title:"Titre"}])',sandbox),true);
assert.equal(vm.runInContext('validBookmarks([{courseKey:"a",lessonId:"b",section:-1,title:"Titre"}])',sandbox),false);

assert.equal(vm.runInContext('nextMemoryReview(undefined,false,"2026-11-27").due',sandbox),'2026-11-28');
assert.equal(vm.runInContext('nextMemoryReview(undefined,true,"2026-11-27").due',sandbox),'2026-11-29');
assert.equal(vm.runInContext('nextMemoryReview(nextMemoryReview(undefined,true,"2026-11-27"),true,"2026-11-29").step',sandbox),1);
assert.equal(vm.runInContext('nextMemoryReview(nextMemoryReview(undefined,true,"2026-11-27"),true,"2026-11-27").step',sandbox),0);
assert.equal(vm.runInContext('validMemoryCards([{question:"Q",answer:"A"}])',sandbox),true);
assert.equal(vm.runInContext('validMemoryCards([{question:42,answer:"A"}])',sandbox),false);

assert.equal(vm.runInContext('validLibraryShelf(undefined)',sandbox),true);
assert.equal(vm.runInContext('validLibraryShelf({"https://example.org":"read"})',sandbox),true);
assert.equal(vm.runInContext('validLibraryShelf({"https://example.org":"invalid"})',sandbox),false);
assert.equal(vm.runInContext('validLibraryShelf({"javascript:alert(1)":"read"})',sandbox),false);

assert.equal(vm.runInContext('editorialStatus({})',sandbox),'Structure à compléter');
assert.equal(vm.runInContext('editorialStatus({goal:"g",prerequisite:"p",sections:[["titre","texte [1]"]],activity:"a",correction:"c",quiz:["q",["r"],0,"j"],sources:[["a","t","2026","https://example.org","preuve"]],review:"r"})',sandbox),'Structure complète');
assert.equal(vm.runInContext('editorialChecks({sections:[["t","[2]"]],sources:[["a","t","2026","https://example.org","p"]]}).find(x=>x[0].startsWith("Renvois"))[1]',sandbox),false);

assert.equal(vm.runInContext('validPracticeProjects(undefined)',sandbox),true);
assert.equal(vm.runInContext('validPracticeProjects([{id:"1",kind:"Laboratoire",title:"Test",steps:["","","",""],status:"draft"}])',sandbox),true);
assert.equal(vm.runInContext('validPracticeProjects([{id:"1",kind:"Laboratoire",title:"Test",steps:[],status:"draft"}])',sandbox),false);

const readingCss=fs.readFileSync('civilisations.css','utf8');
assert.ok(readingCss.includes('.history-overview,.card,blockquote,pre,details'));
function luminance(hex){const rgb=hex.match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=0.04045?x/12.92:((x+0.055)/1.055)**2.4);return rgb[0]*0.2126+rgb[1]*0.7152+rgb[2]*0.0722;}
for(const [fg,bg] of [['f0f3ed','293936'],['a7e4d4','293936'],['233b36','f2f7f5'],['17665b','f2f7f5'],['382d20','eee0c3'],['65451e','eee0c3'],['302a17','f8e6a1']]){const a=luminance(fg),b=luminance(bg);assert.ok((Math.max(a,b)+0.05)/(Math.min(a,b)+0.05)>=4.5);}

vm.runInContext(fs.readFileSync('civilisations-data.js','utf8'),sandbox);
assert.equal(vm.runInContext('civilisations.filter(l=>l.id==="evolution-humaine").length',sandbox),1);
const evolutionSources=vm.runInContext('civilisations.find(l=>l.id==="evolution-humaine").sources.map(s=>s[3])',sandbox);
assert.equal(evolutionSources.length,9);
assert.ok(evolutionSources.includes('https://doi.org/10.1038/nature11128'));
assert.match(readingSource,/function evolutionQuiz\(/);
assert.ok(readingSource.includes("function evolutionAnatomy()"));

assert.equal(vm.runInContext('civilisations[1].id',sandbox),'migrations-humaines');
assert.equal(vm.runInContext('civilisations[1].sources.length',sandbox),10);
assert.equal(vm.runInContext('civilisations[1].quiz[2]',sandbox),1);

const migrationSource=fs.readFileSync('civilisations.js','utf8');
assert.ok(migrationSource.includes('function migrationMap(lesson)'));
assert.ok(migrationSource.includes('bindMigrationMap(v);'));
assert.ok(migrationSource.includes('data-migration-pin'));

assert.ok(migrationSource.includes('function migrationFlashcards(lesson)'));
assert.ok(migrationSource.includes('bindMigrationFlashcards(v,course,lesson);'));

assert.ok(migrationSource.includes('lessonCardKey(course,lesson,i)'));
assert.ok(migrationSource.includes('nextMemoryReview(reviewAt(i),correct,localStudyDate())'));
assert.ok(migrationSource.includes('auditSave({reviews})'));
assert.ok(migrationSource.includes('reviewDue(reviewAt(n))'));
assert.ok(fs.readFileSync('campus.js','utf8').includes('...builtinDue.map'));

assert.ok(migrationSource.includes('function lessonCardDefinitions(lesson)'));
assert.ok(migrationSource.includes('function builtinStudyCards()'));

assert.equal(vm.runInContext('civilisations.find(l=>l.id==="mobilites").flashcards.length',sandbox),20);
assert.equal(vm.runInContext('civilisations.filter(l=>l.id==="mobilites").length',sandbox),1);
assert.equal(vm.runInContext('civilisations.find(l=>l.id==="mobilites").sources.length',sandbox),4);

assert.equal(vm.runInContext('civilisations.find(l=>l.id==="neolithiques").flashcards.length',sandbox),28);
assert.equal(vm.runInContext('civilisations.filter(l=>l.id==="neolithiques").length',sandbox),1);
assert.equal(vm.runInContext('civilisations.find(l=>l.id==="neolithiques").sources.length',sandbox),8);
assert.ok(vm.runInContext('civilisations.find(l=>l.id==="neolithiques").flashcards.every(c=>c.length===2&&c.every(t=>typeof t==="string"&&t.length))',sandbox));

// Execute the actual lesson-specific rendering, not merely a source-string check.
const extrasStart=readingSource.indexOf('function evolutionKinship(');
const extrasEnd=readingSource.indexOf('function showLesson(',extrasStart);
vm.runInContext('function e(x){return String(x)};function evolutionAnatomy(){return ""};function evolutionFossils(){return ""};'+readingSource.slice(extrasStart,extrasEnd),sandbox);
assert.ok(vm.runInContext('evolutionExtras(civilisations[0]).includes("Chronologie graphique")',sandbox));
assert.equal(vm.runInContext('evolutionExtras(civilisations[1])',sandbox),'');

assert.equal(vm.runInContext('civilisations[4].id',sandbox),'villages-neolithiques');
assert.equal(vm.runInContext('civilisations[5].id',sandbox),'methodes-archeologiques');
assert.equal(vm.runInContext('civilisations[4].flashcards.length',sandbox),20);
assert.equal(vm.runInContext('civilisations[5].flashcards.length',sandbox),28);
assert.equal(vm.runInContext('new Set(civilisations.map(l=>l.id)).size',sandbox),vm.runInContext('civilisations.length',sandbox));

vm.runInContext(fs.readFileSync('humanites-data.js','utf8'),sandbox);
assert.equal(vm.runInContext('philosophie[0].id',sandbox),'introduction-philosophie');
assert.equal(vm.runInContext('philosophie[1].id',sandbox),'socrate');
assert.equal(vm.runInContext('philosophie[0].flashcards.length',sandbox),30);
assert.ok(vm.runInContext('philosophie[0].flashcards.every(c=>c.length===2&&c.every(s=>typeof s==="string"&&s.length>0))',sandbox));

assert.equal(vm.runInContext('philosophie.length',sandbox),6);
assert.ok(vm.runInContext('philosophie.every(l=>l.flashcards.length>=12&&l.sources.length&&l.correction)',sandbox));

vm.runInContext(fs.readFileSync('sciences-data.js','utf8'),sandbox);

assert.equal(vm.runInContext('physique.slice(0,6).map(l=>l.id).join(",")',sandbox),'intro-physique,mesures,maths-physicien,referentiels,vitesse-acceleration,prevoir-mouvement');
assert.ok(vm.runInContext('physique.slice(0,6).every(l=>l.flashcards.length>=12&&l.correction&&l.sources.length)',sandbox));
assert.equal(vm.runInContext('new Set(physique.map(l=>l.id)).size',sandbox),8);

const physLabSource=fs.readFileSync('civilisations.js','utf8').split('function physicsModel(')[1].split('function bindPhysicsLab(')[0];
const pm=vm.runInNewContext('(function physicsModel('+physLabSource.trim()+')');
assert.ok(Math.abs(pm('intro-physique',.8,3)/pm('intro-physique',.2,3)-2)<1e-10);
const measurementContext=vm.createContext({});
vm.runInContext(fs.readFileSync('physique-enquetes.js','utf8'),measurementContext);
assert.ok(Math.abs(vm.runInContext('physicsMeasurementExample(.2).mean',measurementContext)-15.3)<1e-10);
assert.equal(vm.runInContext('physicsMeasurementExample(-.2).halfRange',measurementContext),.1);
assert.equal(pm('maths-physicien',3,3),11);
assert.equal(pm('referentiels',2,3),2);
assert.equal(pm('vitesse-acceleration',2,3),6);
assert.equal(pm('prevoir-mouvement',2,3),12);

assert.equal(vm.runInContext('litterature.slice(0,6).map(l=>l.id).join(",")',sandbox),'intro-litterature,genres-litteraires,odyssee,fable,japon-heian,commentaire-litteraire');
assert.ok(vm.runInContext('litterature.slice(0,6).every(l=>l.flashcards.length>=12&&l.correction)',sandbox));
const literarySource=fs.readFileSync('campus.js','utf8').split('function validLiteraryState(')[1].split('function literaryState(')[0];
const vl=vm.runInNewContext('(function validLiteraryState('+literarySource.trim()+')');
assert.ok(vl(undefined));
assert.ok(vl({theme:'sepia',size:115,entries:{fable:{status:'reading',impressions:'note',quotes:'',analysis:'',characters:'',position:.5}}}));
assert.ok(!vl({theme:'bad',size:115,entries:{}}));
assert.ok(!vl({theme:'dark',size:115,entries:{fable:{status:'read',position:2}}}));

const campusActivityFixture = {
  historySeminars: { cities: {source: 0, title: 'Comparer deux villes'} },
  physicsLabSpecs: { forces: [] }
};
vm.createContext(campusActivityFixture);
vm.runInContext(fs.readFileSync('histoire-cycle1.js','utf8'),campusActivityFixture);
vm.runInContext(fs.readFileSync('campus.js','utf8'),campusActivityFixture);
const listCampusActivities = (course,name) =>
  Array.from(vm.runInContext('courseCampusActivities',campusActivityFixture)(course,name),item=>item.section);
const sampleHistory = {
  key: 'histoire',
  lessons: [
    {id:'cities',title:'Deux villes',activity:'Comparer deux notices',seminar:'Argumenter',sources:[[]],campusSpaces:['Musée']},
    {id:'research',title:'Enquêter',activity:'Vérifier une datation',campusSpaces:['Cabinet de recherche']},
    {id:'lecture',title:'Une lecture',campusSpaces:['Amphithéâtre']}
  ]
};
assert.deepEqual(listCampusActivities(sampleHistory,'Séminaires'),['lesson-seminar','lesson-history-seminar']);
assert.deepEqual(listCampusActivities(sampleHistory,'Atelier'),['lesson-exercise']);
assert.deepEqual(listCampusActivities(sampleHistory,'Musée'),['lesson-dossier']);
assert.deepEqual(listCampusActivities(sampleHistory,'Amphithéâtre'),['lesson-reading']);
assert.deepEqual(listCampusActivities(sampleHistory,'Cabinet de recherche'),['lesson-exercise']);
assert.deepEqual(listCampusActivities({key:'physique',lessons:[{id:'forces'}]},'Laboratoire'),['lesson-physics-lab']);
sampleHistory.lessons.push({id:'night-sky',title:'Le ciel nocturne',campusSpaces:['Observatoire']});
assert.deepEqual(listCampusActivities(sampleHistory,'Observatoire'),['lesson-reading']);
sampleHistory.lessons.pop();
assert.deepEqual(listCampusActivities(sampleHistory,'Observatoire'),[]);
console.log('Classement et actualisation des activités du campus vérifiés');

require('./adaptive.cjs');

// Contrôles sur les données réelles du cycle I et la validation des notes.
assert.ok(vm.runInContext('civilisations.slice(0,6).every(l=>l.activity&&l.correction&&l.seminar&&l.sources.length)',sandbox));
const examContext=vm.createContext({});
vm.runInContext(fs.readFileSync('syntheses.js','utf8'),examContext);
for(const [raw,expected] of [['0',0],['20',20],['12,5',12.5],['12.5',12.5],['21',undefined],['-1',undefined],['',undefined],['abc',undefined]]) assert.equal(vm.runInContext('examGrade',examContext)(raw),expected);
assert.ok(vm.runInContext('writtenProjects.some(p=>p.id==="histoire-cycle1-examen"&&p.rubric.length===4)',examContext));

// Philosophie I : données, rendu des six laboratoires et examen.
assert.ok(vm.runInContext('philosophie.every(l=>l.activity&&l.correction&&l.seminar&&l.sources.length)',sandbox));
const philoContext=vm.createContext({e:x=>String(x??'')});
const philoSource=fs.readFileSync('civilisations.js','utf8');
vm.runInContext(philoSource.slice(philoSource.indexOf('function philosophyExperiment('),philoSource.indexOf('function cycleOneVisual(')),philoContext);
for(const id of ['introduction-philosophie','socrate','confucius','conditions','aristote-raisonnement','doute-argumentation']){
 const html=vm.runInContext('philosophyExperiment',philoContext)({id});
 assert.ok(html.includes('data-philosophy-note="hypothese"')&&html.includes('data-philosophy-note="revision"'));
 assert.ok(vm.runInContext('philosophyLab',philoContext)({id}).includes('Laboratoire du raisonnement'));
}
assert.equal(vm.runInContext('philosophyExperiment',philoContext)({id:'unknown'}),'');
assert.ok(vm.runInContext('writtenProjects.some(p=>p.id==="philosophie-cycle1-examen"&&p.rubric.length===4)',examContext));

 // Littérature I : conservation des identifiants, ressources et rendu.
 const litIds=['intro-litterature','genres-litteraires','odyssee','fable','japon-heian','commentaire-litteraire'];
 const litLessons=vm.runInContext('litterature',sandbox);
 assert.deepEqual(Array.from(litLessons.slice(0,6),l=>l.id),litIds);
 const litContext=vm.createContext({e:x=>String(x??'')});
 vm.runInContext(philoSource.slice(philoSource.indexOf('function literatureExperiment('),philoSource.indexOf('function cycleOneVisual(')),litContext);
 const tutorSource=fs.readFileSync('audit-tools.js','utf8');
 const tutorContext=vm.createContext({});
 vm.runInContext(tutorSource.slice(tutorSource.indexOf('const literatureTutorAnswers ='),tutorSource.indexOf('function localTutorAnswers(')),tutorContext);
 const roles=['Professeur','Socrate','Examinateur','Directeur de mémoire','Correcteur','Chercheur','Contradicteur','Mentor'];
 const bank=require('../question-bank.js').build([{key:'litterature',lessons:litLessons}],l=>l.flashcards||[]);
 for(const id of litIds){
  const lesson=litLessons.find(l=>l.id===id);
  assert.ok(lesson.correction&&lesson.seminarCorrection&&lesson.sources.length);
  assert.ok(lesson.sections.some(s=>s[0]==='Glossaire complémentaire'));
  assert.ok(bank.filter(q=>q.lessonId===id&&['application','analysis'].includes(q.difficulty)).length>=2);
  const html=vm.runInContext('literatureExperiment',litContext)({id});
  assert.ok(html.includes('data-literature-note="hypothese"')&&html.includes('data-literature-note="revision"'));
  for(const role of roles)assert.ok(vm.runInContext('literatureTutorAnswers',tutorContext)[id][role].length);
 }
 assert.ok(vm.runInContext('writtenProjects.some(p=>p.id==="litterature-cycle1-examen"&&p.rubric.length===4)',examContext));
 console.log('Littérature I : six leçons, douze questions, 48 ressources leçon-rôle et examen contrôlés');

{
 const ids=['intro-physique','mesures','maths-physicien','referentiels','vitesse-acceleration','prevoir-mouvement'];
 const lessons=vm.runInContext('physique',sandbox);
 const questions=require('../question-bank.js').build([{key:'physique',lessons}],l=>l.flashcards||[]);
 const ctx=vm.createContext({});
 vm.runInContext(philoSource.slice(philoSource.indexOf('const physicsLabSpecs='),philoSource.indexOf('const philosophyWorkshopItems=')),ctx);
 const model=vm.runInContext('physicsModel',ctx);
 assert.ok(Math.abs(model('intro-physique',0.8,3)/model('intro-physique',0.2,3)-2)<1e-10);
 assert.equal(model('referentiels',2,3),2);assert.equal(model('prevoir-mouvement',2,3),12);
 for(const id of ids){const l=lessons.find(x=>x.id===id);assert.ok(l.activity.includes('Travail pratique complémentaire')&&l.correction.includes('Corrigé du travail pratique'));assert.ok(questions.filter(q=>q.lessonId===id&&['application','analysis'].includes(q.difficulty)).length>=3);assert.ok(vm.runInContext('physicsCycleOneTutor',tutorContext)[id]['Chercheur'].length);}
 assert.ok(vm.runInContext('writtenProjects.some(p=>p.id==="physique-cycle1-examen"&&p.rubric.length===4)',examContext));
}
