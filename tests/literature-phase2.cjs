const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const env=vm.createContext({localStorage:{},document:{querySelector(){return null;},createElement(){return {set innerHTML(s){this.content={textContent:s.replace(/<[^>]+>/g,'')};}};}},window:{addEventListener(){}}});
const html=fs.readFileSync('index.html','utf8');
for(const [,file] of html.matchAll(/<script src="([^"]+)"/g))if(file!=='pwa.js')vm.runInContext(fs.readFileSync(file,'utf8'),env,{filename:file});
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1].split('initializeCampusHistory();')[0],env);
const read=snippet=>JSON.parse(JSON.stringify(vm.runInContext(snippet,env)));

// Le programme et les compléments sont distincts. Aucune question n'est réécrite.
const records=read(`(()=>{const course=allStudyCourses().find(c=>c.key==='litterature');
 const lessons=course.lessons.filter((l,i)=>i<6||l.literatureCycle);
 return lessons.map(l=>({id:l.id,sections:l.sections.map(s=>s[0]),paragraphs:l.sections.reduce((n,[,body])=>n+body.split('\\n\\n').length,0),
  body:renderLessonPlan(l,x=>x,course.key).body,
  practice:l.practiceQuiz?renderPracticeQuiz(l.practiceQuiz,l.practiceQuizContext,l):null,target:l.practiceQuizSection,
  questions:[l.quiz,l.practiceQuiz,...l.quizComplement].filter(Boolean).length,
  examples:a1TextualExamples.litterature[l.id],lab:literatureExperiment(l)}));})()`);
assert.equal(records.length,36);
assert.equal(records.reduce((n,l)=>n+l.paragraphs,0),333);
assert.equal(records.reduce((n,l)=>n+l.questions,0),180);
for(const l of records){
  const blocks=[...l.body.matchAll(/<p data-lesson-paragraph="(\d+)"/g)];
  assert.equal(blocks.length,l.paragraphs,'Paragraphes annotables : '+l.id);
  assert.doesNotMatch(l.body,/<p data-lesson-paragraph="\d+"><a href="#lesson-plan"/,l.id);
}

// La phase 5.4 redirige l’application Lu Xun/Cho vers l’exemple des trois repas (section 3).
// Les cibles sont lues dans le texte réellement assemblé, pas déduites de mots communs.
const expected=[0,3,3,2,2,3,1,2,2,2,0,1,3,2,2,2,3,3,0,1,2,2,1,3,0,3,2,2,3,2];
const applications=records.filter(l=>l.practice);
assert.equal(applications.length,30);
applications.forEach((l,i)=>{
 assert.equal(l.target,expected[i],l.id);
 assert.match(l.practice,new RegExp('href="#lesson-section-'+l.target+'" data-plan-link'),l.id);
 assert.ok(l.practice.includes(l.sections[l.target]),l.id);
});

// L'ancien format est conservé octet pour octet ; les autres clés sont distinctes.
const keys=read(`[readingPassageKey('litterature','intro-litterature',1,0),readingPassageKey('litterature','intro-litterature',1,1),readingPassageKey('litterature','intro-litterature',1,2),parseReadingPassageKey('litterature:intro-litterature:1'),parseReadingPassageKey('litterature:intro-litterature:1:p2'),parseReadingPassageKey('parcours:exemple:cours:3:p4')]`);
assert.deepEqual(keys.slice(0,3),['litterature:intro-litterature:1','litterature:intro-litterature:1:p2','litterature:intro-litterature:1:p3']);
assert.deepEqual(read('[readingPassageAnchor(1,0),readingPassageAnchor(1,1)]'),['lesson-paragraph-1-1','lesson-paragraph-1-2']);
assert.deepEqual(keys[3],{courseKey:'litterature',lessonId:'intro-litterature',section:1,paragraph:0});
assert.deepEqual(keys[4],{courseKey:'litterature',lessonId:'intro-litterature',section:1,paragraph:1});
assert.deepEqual(keys[5],{courseKey:'parcours:exemple',lessonId:'cours',section:3,paragraph:3});
const recognized=read(`(()=>{const p=(i,next)=>({tagName:'P',dataset:i===null?{}:{lessonParagraph:String(i)},nextElementSibling:next});
 const navigation=p(null,null),third=p(2,navigation),second=p(1,third),first=p(0,second);
 return [readingSectionParagraphs({nextElementSibling:first}).length,readingSectionParagraphs({nextElementSibling:navigation}).length,
  readingSectionParagraphs({nextElementSibling:{tagName:'ASIDE'}}).length];})()`);
assert.deepEqual(recognized,[3,1,0]);
const notes=read(`(()=>{const mark={note:'Test',highlight:false};S.readingTools={theme:'light',size:100,marks:{
 'litterature:intro-litterature:1':mark,'litterature:intro-litterature:1:p2':mark}};
 return notebookPassages().map(p=>[p.target?.lesson?.id,p.section,p.paragraph]);})()`);
assert.deepEqual(notes,[['intro-litterature',1,0],['intro-litterature',1,1]]); // ancien rendu spécialisé : premier paragraphe conservé

const labs=read(`(()=>{const course=allStudyCourses().find(c=>c.key==='litterature');return courseCampusActivities(course,'Laboratoire');})()`);
assert.equal(labs.length,36);
assert.equal(new Set(labs.map(l=>l.lessonId)).size,36);
assert.ok(labs.every(l=>l.section==='lesson-literature-lab'));
for(const l of records){
 assert.match(l.lab,/id="lesson-literature-lab"/,l.id);
 assert.match(l.lab,/href="#lesson-reading" data-plan-link/,l.id);
}
const exported=vm.runInContext(`(()=>{const c=allStudyCourses().find(c=>c.key==='litterature');return offlineCourseDocument({...c,lessons:c.lessons.filter((l,i)=>i<6||l.literatureCycle)});})()`,env);
assert.equal((exported.match(/<article /g)||[]).length,36);
assert.equal((exported.match(/<summary>Réponse<\/summary>/g)||[]).length,180);
assert.equal((exported.match(/class="card a1-textual-example"/g)||[]).length,46);
for(const l of records){
 for(const [section,title,reference,url,passage,analysis] of l.examples){
   // Shared renderer guarantees that citation/paraphrase, analysis and attribution survive unchanged.
   env.args=[l.id,section];const snippet=vm.runInContext("a1TextualExampleMarkup('litterature',args[0],args[1])",env);
   assert.ok(snippet&&exported.includes(snippet),'Encadré absent : '+l.id+' · '+title);
 }
 if(l.practice){
  const id=l.id+'-lesson-section-'+l.target;
  assert.ok(exported.includes('id="'+id+'"')&&exported.includes('href="#'+id+'"'),l.id);
 }
}
assert.ok(records.find(l=>l.id==='leguin-wright').practice.includes('href="#lesson-dossier" data-plan-link'));
assert.ok(exported.includes('id="leguin-wright-dossier"')&&exported.includes('href="#leguin-wright-dossier"'));
assert.doesNotMatch(exported,/<script\b|<iframe\b/i);
console.log('Phase 2 : 333 paragraphes annotables, 30 applications reliées, 46 encadrés autonomes, 36 laboratoires, 180 corrections conservées.');
