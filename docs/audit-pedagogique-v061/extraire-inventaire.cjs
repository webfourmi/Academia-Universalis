const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');

const root = path.resolve(__dirname, '../..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const html = read('index.html');
const context = vm.createContext({localStorage:{}, document:{querySelector(){return null;}}, window:{addEventListener(){}}});
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(([,file])=>file);
for (const file of scripts.filter(file=>file!=='pwa.js')) vm.runInContext(read(file), context, {filename:file});
const run = source => vm.runInContext(source, context);
run('installEngineeringCurriculum()');
run('const e = value => String(value ?? "")');
const data = run(`({
  courses:allStudyCourses(), base:campusCatalog().map(c=>c.key), years:curricula.mecatronique.years,
  maths:mathFoundationLessons, mathGuides:mathFoundationGuides, mathSources:mathFoundationSources,
  mathExtra:mathReferences, mathModel:mathModelCourse(), mathQuiz:mathModelQuiz, mathObjectives:mathModelObjectives,
  projects:engineeringProjectCatalog, missions:engineeringMissions, projectRubric:engineeringProjectRubric,
  engineeringExams:Object.entries(engineeringExams).map(([id,e])=>({id,title:e.title,count:e.items.length})),
  historySeminars, guides:historyAssessmentGuidance, writtenProjects,
  physicsLabs:physicsLabSpecs, psychologyLabs:psychologyLabSpecs, philosophyWorkshops:philosophyWorkshopItems,
  literatureWorkshops:literatureWorkshopItems, psychologyWorkshops:psychologyWorkshopItems,
  economicsWorkshops:economicsWorkshopItems,
  mandarinLabs:mandarinCycleLabs, methodologyLabs:methodologyCycleLabs,
  assessments:assessmentOptions().map(a=>({id:a.key,title:a.title,size:a.items.length,lessons:a.items.map(i=>i.course.key+':'+i.course.lessons[i.index].id)})),
  visuals:Object.fromEntries(allStudyCourses().flatMap(c=>c.lessons.map(l=>[c.key+':'+l.id,
    [cycleOneVisual(l),evolutionExtras(l),migrationMap(l),archaeologyInteractive(l)].map(Boolean)])))
})`);
const names = {histoire:'Histoire',antiquite:'Histoire',math:'Mathématiques',philosophie:'Philosophie',
  litterature:'Littérature',physique:'Physique',psychologie:'Psychologie',economie:'Économie',logique:'Logique',
  chinois:'Chinois',methode:'Méthodologie',robotique:'Mécatronique et robotique'};
const units = data.years.flatMap((year,i)=>year.semesters.flatMap((groups,j)=>groups.map(([title,scope,references=[]],k)=>({
  id:'M'+(i+1)+'S'+(j+1)+'U'+(k+1), title, scope, year:i+1, semester:j+1, references,
  hours:year.workload?.[j]?.units[k]??null, status:references.length?'avec références':'planifié'
}))));
const catalogue = [];
const plain = value => String(value??'').replace(/<[^>]*>/g,' ').replace(/&[a-z]+;/gi,' ').replace(/\[\d+(?:, *\d+)*\]/g,' ');
const words = value => (plain(value).match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu)||[]).length;
const marked = (object,id) => Object.hasOwn(object,id);
const unique = values => [...new Set(values.filter(Boolean))];
const scriptLines = scripts.filter(f=>!['pwa.js','index.js'].includes(f)).map(file=>[file,read(file).split('\n')]);
const escape = text => text.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function location(course, lesson) {
  if (lesson.id==='ouverture') {
    const title = data.courses.find(item=>item.key===course).title;
    return ['cycles-data.js:'+ (scriptLines.find(([file])=>file==='cycles-data.js')[1].findIndex(line=>line.includes(title))+1)];
  }
  const id = escape(lesson.id);
  const pattern = new RegExp(`(?:["']?id["']?\\s*:\\s*["']${id}["']|(?:addEngineeringYearOne|engineeringLesson|consolidationLesson)\\([^\\n]*?["']${id}["'])`);
  return scriptLines.flatMap(([file,lines])=>lines.flatMap((line,index)=>pattern.test(line)?[file+':'+(index+1)]:[]));
}
function add(course, lesson, math = false) {
  const id=course.key+':'+lesson.id;
  const slots=units.filter(u=>u.references.includes(id));
  const alternatives = math ? data.mathGuides[lesson.id] : null;
  const model=math&&lesson.id==='fondements-1';
  const sections=model ? [...data.mathModel.matchAll(/<h3 id="math-section-\d+"[^>]*>([^<]+)<\/h3>([\s\S]*?)<\/section>/g)]
    .map(([,title,body])=>[title,body.replace(/<figure>[\s\S]*?<\/figure>/g,'').replace(/<p><a [\s\S]*?<\/p>/g,'')])
    : [...lesson.sections,...(alternatives?[alternatives.method]:[])];
  const wordCount=sections.reduce((sum,[,body])=>sum+words(body),0)+(math?words(lesson.engineeringExtension?.[1]):0);
  const sourceRows=math ? [[data.mathSources[lesson.source][4],...data.mathSources[lesson.source].slice(0,1),
    null,data.mathSources[lesson.source][1],data.mathSources[lesson.source][3],data.mathSources[lesson.source][2]],
    ...(model?[['David E. Joyce · Clark University','Euclide · I.1',null,'https://mathcs.clarku.edu/~djoyce/elements/bookI/propI1.html','Construction commentée','anglais','28/11/2026']]:[]),
    ...(lesson.engineeringExtension?[lesson.engineeringExtension[2]]:[]),
    ...(lesson.id==='fondements-6'?[data.mathExtra.recurrence]:[])] : lesson.sources;
  const specialized = course.key==='histoire' ? data.historySeminars[lesson.id] : null;
  const assessments = data.assessments.filter(item=>item.lessons.includes(id)).map(({id,title,size})=>({id,title,size}));
  const visuals=data.visuals[id]||[];
  const labs=unique([lesson.lab,math&&'Exploration de fondements',course.key==='physique'&&marked(data.physicsLabs,lesson.id)&&'Simulation de physique',
    course.key==='psychologie'&&marked(data.psychologyLabs,lesson.id)&&'Simulation de psychologie',
    course.key==='philosophie'&&marked(data.philosophyWorkshops,lesson.id)&&'Atelier de philosophie',
    course.key==='litterature'&&marked(data.literatureWorkshops,lesson.id)&&'Atelier littéraire',
    course.key==='psychologie'&&marked(data.psychologyWorkshops,lesson.id)&&'Atelier de psychologie',
    course.key==='economie'&&marked(data.economicsWorkshops,lesson.id)&&'Simulation économique',
    course.key==='chinois'&&marked(data.mandarinLabs,lesson.id)&&'Activité à choix de mandarin',
    course.key==='methode'&&marked(data.methodologyLabs,lesson.id)&&'Activité à choix de méthodologie',
    ...visuals.slice(2).map((exists,i)=>exists&&['Carte des migrations','Atelier archéologique'][i])]);
  const lessonYear=course.key==='robotique'&&slots.some(u=>u.year===1)?1:(course.year||1);
  const durationMatch=lesson.prerequisite?.match(/Durée indicative : (\d+) heures?/i);
  const practice=lesson.practice||[];
  catalogue.push({
    type:'leçon',id,courseId:course.key,title:lesson.title,matiere:names[course.key]||course.subject||course.title.split(' · ')[0],
    year:lessonYear,catalogueYear:course.year||1,cycle:math?'I · Fondements':course.key==='histoire'?'Naissance des civilisations':course.key==='antiquite'?'Grèce et Rome':null,
    semester:unique(slots.filter(u=>u.year===lessonYear).map(u=>u.semester)).length===1?slots.find(u=>u.year===lessonYear).semester:null,
    slots:slots.map(u=>u.id),modes:slots.length?['libre','mecatronique']:['libre'],
    status:lesson.id==='ouverture'?'ouverture rédigée':/^intro(?:duction)?-/.test(lesson.id)?'introduction rédigée':wordCount?'leçon rédigée':'maquette',
    provenance:location(course.key,lesson),mainWords:wordCount,objectifs:model?data.mathObjectives:alternatives?alternatives.objectives:[lesson.goal||lesson.objective],
    prerequis:lesson.prerequisite||null,theorie:sections.map(([title])=>title),
    visuels:unique([lesson.diagram?.[0],math&&(model?'Construction d’Euclide':'Tableau pédagogique original'),...visuals.map((v,i)=>v&&['Graphique de cycle','Compléments évolution','Carte des migrations','Atelier archéologique'][i])]),
    lectures:math?[data.mathSources[lesson.source][0],...(model?['Euclide I.1']:[])]:unique([lesson.dossier,specialized&&sourceRows[specialized.source]?.[1]]),
    conferences:[],sources:sourceRows.map(([author,title,year,url,evidence,language,declaredDate])=>({author,title,year,url,evidence,language:language||null,declaredDate:declaredDate||null})),
    exercices: [[lesson.activity||lesson.prompt,lesson.correction||lesson.solution],...(math?[[lesson.transfer,lesson.transferSolution]]:[])].filter(([question])=>question)
      .map(([question,correction])=>({question,correction:correction||null})),
    td:[...practice.filter(([title])=>/^TD\b/i.test(title)),...(course.key==='methode'&&['verification','lecture','synthese-documentee'].includes(lesson.id)?[lesson.activity]:[])],
    tp:practice.filter(([title])=>!/^TD\b/i.test(title)).concat(lesson.activity?.match(/Travail pratique/i)?[lesson.activity.split(/\n\n(?=Travail pratique)/i).at(-1)]:[]),labs,seminaires:unique([lesson.seminar,specialized?.task,alternatives?.seminar?.[0],model&&'Justifier une démonstration']),
    correctionsSeminaire:unique([lesson.seminarCorrection,specialized?.answer,alternatives?.seminar?.[1],data.guides[lesson.id]?.answer]),
    glossaire:lesson.glossary||alternatives?.terms||data.guides[lesson.id]?.terms||[],
    revisions:[...(lesson.revisionQuestions||[]),...(lesson.flashcards||[]),...(lesson.recall?[lesson.recall]:[])],
    consigneRevision:lesson.review||null,quiz:math?(model?data.mathQuiz:alternatives?.quiz):[lesson.quiz,...(lesson.practiceQuiz?[lesson.practiceQuiz]:[])],
    evaluations:assessments,baremes:unique([specialized?.rubric,math&&(model?'Barème du séminaire dans mathModelSeminar':'Séminaire /6'),lesson.assessmentGuide?.rubric,lesson.seminar?.match(/barème[^.]+/i)?.[0]]),
    tutorat:math?'Fiches de raisonnement et révision, intégration huit rôles à confirmer':
      lesson.glossary?.length&&lesson.practice?.length?'Huit rôles locaux ingénierie, application au contenu selon le rôle':'Interface hybride générique ou fiches propres selon la leçon',
    duree:{dureeExpliciteMinutes:durationMatch?60*Number(durationMatch[1]):null,niveauEssentiel:[30,45],niveauUniversitaire:[90,120],recherche:[180,300],type:'repère générique, minutes, sans mesure par leçon'},
    progressKey:math?'done:math-'+lesson.id:'history:'+(course.key==='histoire'?lesson.id:id),
    fingerprint:wordCount?crypto.createHash('sha256').update(sections.map(([,body])=>plain(body).toLowerCase().replace(/\s+/g,' ').trim()).join('\n')).digest('hex'):null
  });
}
for (const course of data.courses) for(const lesson of course.lessons) add(course,lesson);
for (const lesson of data.maths) add({key:'math'},lesson,true);
const projects=data.projects.map(project=>({...project,missions:project.id==='au-01'?data.missions:[],bareme:project.id==='au-01'?data.projectRubric:[]}));
const counts = Object.fromEntries([...new Set(catalogue.map(l=>l.matiere))].map(name=>[name,catalogue.filter(l=>l.matiere===name).length]));
const duplicateGroups=new Map();
for(const lesson of catalogue.filter(l=>l.fingerprint)) {
  const ids=duplicateGroups.get(lesson.fingerprint)||[];
  ids.push(lesson.id); duplicateGroups.set(lesson.fingerprint,ids);
}
const duplicates=[...duplicateGroups.values()].filter(ids=>ids.length>1);
assert.equal(new Set(catalogue.map(l=>l.id)).size,catalogue.length);
assert.ok(units.flatMap(u=>u.references).every(id=>catalogue.some(l=>l.id===id)));
assert.ok(catalogue.every(l=>l.provenance.length&&l.provenance.every(ref=>!ref.endsWith(':0'))));
assert.equal(units.filter(u=>u.year===1).reduce((sum,u)=>sum+u.hours,0)+data.years[0].workload.reduce((sum,s)=>sum+s.project,0),615);
const inventory = {base:'2eb57df81c84831119a604fea25a786cf1ec2395', version:'0.60.4',date:'2026-12-02',
  bilan:{lecons:catalogue.length,matieres:Object.keys(counts).length,conteneursCours:data.courses.length+1,parMatiere:counts,
    parAnnee:Object.fromEntries([1,2,3,4,5].map(year=>[year,catalogue.filter(l=>l.year===year).length])),
    leconsPartagees:catalogue.filter(l=>l.modes.length>1).length,doublonsExacts:duplicates},
  cours:[...data.courses,{key:'math',title:'Mathématiques · Fondements',lessons:data.maths}].map(c=>({id:c.key,title:c.title,anneeCatalogue:c.year||1,lecons:c.lessons.map(l=>c.key+':'+l.id)})),
  lecons:catalogue,unitesIngenieur:units,projets:projects,examensIngenieur:data.engineeringExams,
  synthesesLibres:data.writtenProjects.map(({id,title})=>({id,title}))};
const out=path.resolve(process.argv[2]||__dirname);
fs.writeFileSync(path.join(out,'01-inventaire.json'),JSON.stringify(inventory,null,2)+'\n');
const rows=[
  ...catalogue,...units.map(u=>({type:'unité ingénieur',id:u.id,title:u.title,matiere:u.title,year:u.year,semester:u.semester,status:u.status,slots:u.references,duree:u.hours,modes:['mecatronique']})),
  ...projects.map(p=>({type:'projet',id:p.id,title:p.title,year:p.year,status:p.status,objectifs:[p.goal],modes:['mecatronique'],tp:p.missions,baremes:p.bareme}))
];
const columns=Object.keys(catalogue[0]);
const cell=value=>'"'+(value==null?'':typeof value==='object'?JSON.stringify(value):String(value)).replace(/"/g,'""')+'"';
fs.writeFileSync(path.join(out,'01-inventaire.csv'),'\uFEFF'+[columns,...rows.map(row=>columns.map(k=>row[k]))].map(row=>row.map(cell).join(';')).join('\n')+'\n');
if(process.env.ACADEMIA_AUDIT_CORPUS) fs.writeFileSync(process.env.ACADEMIA_AUDIT_CORPUS,JSON.stringify(data,null,2));
console.log(JSON.stringify(inventory.bilan));
