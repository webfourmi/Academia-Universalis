const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const source='tolkien-2027.js';
assert.ok(fs.existsSync(source),'Le parcours Tolkien 2027 doit avoir son propre module');
const context=vm.createContext({});
vm.runInContext(fs.readFileSync(source,'utf8'),context,{filename:source});
const year=vm.runInContext('tolkien2027',context);
assert.equal(year.seasons.length,4);
assert.equal(year.seasons.filter(s=>s.available).length,1);
assert.equal(year.seasons[0].id,'arthur');
assert.equal(year.arthur.weeks.length,8);
assert.ok(year.arthur.sections.length>=5);
assert.ok(year.arthur.objectives.length>=4);
assert.ok(year.arthur.quiz.length>=5);
for(const q of year.arthur.quiz){
 assert.ok(q.options.length>=3&&q.options[q.answer]&&q.explanation.length>=35);
 assert.ok(year.arthur.sections.some(s=>s.id===q.section));
}
assert.equal(year.arthur.rubric.reduce((sum,r)=>sum+r.points,0),20);
assert.ok(year.sources.every(s=>s.url.startsWith('https://')&&s.access&&s.rights&&s.author&&s.title&&s.checked));
assert.match(fs.readFileSync('index.html','utf8'),/src="tolkien-2027\.js"/);
assert.match(fs.readFileSync('sw.js','utf8'),/'\.\/tolkien-2027\.js'/);
assert.match(fs.readFileSync('civilisations.js','utf8'),/tolkien2027CourseCard/);
assert.match(fs.readFileSync('campus-history.js','utf8'),/case 'tolkien-2027'/);
assert.match(fs.readFileSync('campus.js','utf8'),/id:"tolkien-arthur"/);
assert.ok(year.pauses.find(p=>p[0]==='Mars')[1].includes('Kullervo'));
assert.ok(year.pauses.find(p=>p[0]==='Décembre')[1].includes('Formation'));
assert.equal(year.kullervo.weeks.length,4);
assert.equal(year.kullervo.quiz.length,5);
for(const q of year.kullervo.quiz)assert.ok(q.options[q.answer]&&q.why.length>35);
assert.equal(year.kullervo.rubric.reduce((sum,r)=>sum+r.points,0),20);
assert.equal(year.formation.steps.length,4);
for(const isbn of ['9782267058482','9782267019216'])assert.ok(year.sources.some(s=>s.role.includes(isbn)));
for(const section of year.kullervo.sections)for(const id of section.refs)assert.ok(year.sources.some(s=>s.id===id));
for(const id of ['tolkien-kullervo','tolkien-formation'])assert.ok(fs.readFileSync('campus.js','utf8').includes('id:"'+id+'"'));
assert.match(fs.readFileSync(source,'utf8'),/data-kullervo-check/);
const curriculum=vm.runInContext('tolkienCurriculum',context);
assert.deepEqual(Array.from(curriculum.years,y=>y.year),[2027,2028,2029]);
for(const y of curriculum.years)assert.equal(y.cycles.length,4);
assert.ok(curriculum.catalog.length>=20);
assert.equal(new Set(curriculum.catalog.map(x=>x.id)).size,curriculum.catalog.length);
const campus=fs.readFileSync('campus.js','utf8');
for(const item of curriculum.catalog){
 assert.ok(campus.includes('id:"'+item.id+'"'),item.id+' absent du carnet littéraire');
 assert.ok(curriculum.years.some(y=>y.year===item.year));
}
assert.ok(curriculum.resources.length>=8);
for(const r of curriculum.resources)assert.ok(r.author&&r.date&&r.language&&r.access&&r.license&&r.task&&r.response&&r.url.startsWith('https://'));
assert.ok(curriculum.editorial.includes('non réceptionnés'));
assert.match(campus,/e\.ownership===undefined/);
assert.match(fs.readFileSync(source,'utf8'),/data-tolkien-own/);
// Contrôle isolé de la compatibilité des données et des commandes, sans prétendre tester le navigateur complet.
const registry=campus.slice(campus.indexOf('const literaryBooks='),campus.indexOf('function literaryPanel('));
vm.runInContext('const S={}; let shouldFail=false; function persistCampusState(value){if(shouldFail)throw Error("quota");Object.assign(S,value);} function e(x){return String(x);} const msg={textContent:""}; const arthurSelect={value:"todo"}; let controls=[];const v={querySelector(q){return q==="#tolkien-library-status"?msg:arthurSelect;},querySelectorAll(){return controls;}};'+registry,context);
vm.runInContext(`
const mk=(id,own,value)=>({dataset:own?{tolkienOwn:id}:{tolkienRead:id},value,hasAttribute:()=>own});
const old=literaryState();
const arthur={...literaryEntry(old,"tolkien-arthur"),impressions:"Notes antérieures",status:"reading"};
if(!persistLiterary({...old,entries:{"tolkien-arthur":arthur}}))throw Error("Ancienne sauvegarde refusée");
const own=mk("tolkien-kullervo",true,"owned"),read=mk("tolkien-kullervo",false,"reading"),ar=mk("tolkien-arthur",false,"read");
controls=[own,read,ar];bindTolkienLibrary();own.onchange();read.onchange();ar.onchange();
if(literaryEntry(literaryState(),"tolkien-kullervo").ownership!=="owned"||literaryEntry(literaryState(),"tolkien-kullervo").status!=="reading")throw Error("Possession et lecture non persistées ensemble");
if(literaryEntry(literaryState(),"tolkien-arthur").impressions!=="Notes antérieures"||arthurSelect.value!=="read")throw Error("Ancienne note ou état Arthur perdu");
own.value="invalid";own.onchange();if(own.value!=="owned")throw Error("Valeur invalide acceptée");
shouldFail=true;read.value="read";read.onchange();if(read.value!=="reading"||literaryEntry(literaryState(),"tolkien-kullervo").status!=="reading")throw Error("Échec de sauvegarde mal géré");
if(!tolkienLibraryOverview().includes('data-tolkien-book="tolkien-formation"')||!tolkienResourcesOverview().includes('target="_blank"')||!tolkienCurriculumOverview().includes('data-tolkien-year="2029"'))throw Error("Rendu du sous-cursus incomplet");
`,context);
const excellence=vm.runInContext('tolkienArthurExcellence',context);
for(const section of year.arthur.sections){
 const ex=excellence[section.id];
 assert.ok(ex.locator&&ex.university.length>100&&ex.research.length>100);
 for(const id of ex.refs)assert.ok(year.sources.some(s=>s.id===id));
}
vm.runInContext(`
shouldFail=false;
if(!saveTolkienArthurStudy(s=>({...s,level:'research',notes:{'vers-0':'Un son initial'},quiz:{0:{choice:1,checked:true}}})))throw Error('Sauvegarde Arthur refusée');
const freshArthur=literaryEntry(literaryState(),'tolkien-arthur');
if(freshArthur.status!=='read'||freshArthur.impressions!=='Notes antérieures'||freshArthur.tolkienStudy.notes['vers-0']!=='Un son initial')throw Error('Données antérieures perdues');
if(saveTolkienArthurStudy(s=>({...s,level:'invalid'})))throw Error('Niveau invalide accepté');
if(saveTolkienArthurStudy(s=>({...s,notes:{'__invalid__':'x'}})))throw Error('Identifiant de note invalide accepté');
if(saveTolkienArthurStudy(s=>({...s,quiz:{0:{choice:3,checked:true}}})))throw Error('Réponse invalide acceptée');
shouldFail=true;
if(saveTolkienArthurStudy(s=>({...s,level:'essential'}))||tolkienArthurStudy(literaryEntry(literaryState(),'tolkien-arthur')).level!=='research')throw Error('Échec de sauvegarde non atomique');
const html=tolkienArthurSection(tolkien2027.arthur.sections[2],freshArthur.tolkienStudy,ids=>ids.join(','));
if(!html.includes('Analyse guidée sur document authentique')||!html.includes('Un son initial')||!html.includes('data-tolkien-note-save="vers-0"'))throw Error('Rendu incomplet');
`,context);
// Le nouveau chapitre est un vrai objet de leçon, isolé du programme obligatoire.
const native=vm.runInContext('tolkienArthurCourse()',context);
assert.equal(native.key,'litterature');
const lesson=native.lessons[0];
assert.equal(lesson.id,'tolkien-arthur');
assert.equal(lesson.sections.length,5);
assert.ok(lesson.sections.every(s=>s[1].split('\n\n').length===7));
assert.equal(lesson.quizComplement.length+1,5);
assert.equal(lesson.assessmentGuide.rubric.reduce((sum,r)=>sum+parseInt(r,10),0),20);
assert.equal(lesson.flashcards.length,12);
assert.ok(lesson.sources.every(s=>s.length===8&&s.every(Boolean)));
assert.ok(lesson.labChoice&&lesson.literatureStudyFigure&&lesson.learningSummary);
assert.match(fs.readFileSync('campus-search.js','utf8'),/lessonId==='tolkien-arthur'/);
assert.match(fs.readFileSync('civilisations.js','utf8'),/migrateTolkienArthurNotes\(\)/);
assert.match(fs.readFileSync('learning-paths.js','utf8'),/tolkienNativeLevel\(view,chosen\)/);
vm.runInContext(`
function readingPassageKey(c,l,i,n){return c+':'+l+':'+i+(n?':p'+(n+1):'');}
function auditSave(fields){Object.assign(S,fields);return true;}
migrateTolkienArthurNotes();
if(S.readingTools.marks['litterature:tolkien-arthur:2'].note!=='Un son initial')throw Error('Note historique non reprise');
if(S.lessonPaths['litterature:tolkien-arthur'].selected!==2)throw Error('Niveau historique non repris');
S.readingTools.marks['litterature:tolkien-arthur:2'].note='Note révisée';
migrateTolkienArthurNotes();
if(S.readingTools.marks['litterature:tolkien-arthur:2'].note!=='Note révisée')throw Error('Migration répétée');
`,context);
// Enregistrer le lecteur partagé avant le module, comme dans le campus.
const isolated=vm.createContext({});
for(const file of ['a1-enquetes.js',source])vm.runInContext(fs.readFileSync(file,'utf8'),isolated,{filename:file});
assert.equal(vm.runInContext('a1InquiryRegistry.size',isolated),0);
assert.equal(vm.runInContext("a1InquiryFor('litterature','tolkien-arthur').length",isolated),8);
assert.equal(vm.runInContext("a1InquiryFor('histoire','tolkien-arthur')",isolated),undefined);
const guide=vm.runInContext('tolkienArthurGuide',context);
assert.deepEqual(Array.from(guide,g=>g.chant),['I','II','III','IV','V']);
assert.equal(new Set(guide.map(g=>g.excerpt)).size,5);
for(const g of guide)for(const k of ['start','observe','ask','hint','answer','follow','university','research'])assert.ok(g[k].length>35,k);
vm.runInContext(`
shouldFail=false;
const menu={value:'3'},info={};
const panels=tolkienArthurGuide.map((g,i)=>({dataset:{arthurChant:String(i)},querySelectorAll:()=>[]}));
const depths=[1,2].map(n=>({dataset:{arthurDepth:String(n)}}));
const mock={querySelector:q=>q==='#arthur-chant'?menu:info,querySelectorAll:q=>q==='[data-arthur-chant]'?panels:q==='[data-arthur-depth]'?depths:[]};
bindTolkienArthurGuide(mock);menu.onchange();
if(panels.filter(p=>!p.hidden).length!==1||panels[3].hidden)throw Error('Chant visible');
if(!tolkienArthurGuideMarkup().includes('value="3" selected'))throw Error('Chant perdu');
for(const n of [0,1,2,0]){
 tolkienNativeLevel(mock,n);
 if(depths.filter(d=>!d.hidden).length!==n)throw Error('Niveau inattendu');
}
for(const chant of [-1,5,0.5,'1'])if(saveTolkienArthurStudy(s=>({...s,chant})))throw Error('Chant invalide accepté');
shouldFail=true;menu.value='4';menu.onchange();
const studyAfter=tolkienArthurStudy(literaryEntry(literaryState(),'tolkien-arthur'));
if(studyAfter.chant!==3||!studyAfter.notes['vers-0']||!studyAfter.quiz[0]||!info.textContent.includes('impossible'))throw Error('Échec de sauvegarde');
`,context);
console.log('Tolkien : calendrier, séminaire, quiz, sources, intégration et précache vérifiés.');
