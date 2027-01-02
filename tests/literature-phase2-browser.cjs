const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const {chromium,devices}=require('playwright');
const url=process.env.CAMPUS_URL||'http://localhost:8765/';
const oldKey='litterature:intro-litterature:1';
const newKey=oldKey+':p2';
const paragraphId='lesson-paragraph-1-2';
const open=(page,id)=>page.evaluate(id=>{
  const target=locateLesson('litterature',id);showLesson(target.course,target.index);
},id);

async function start(page){
 await page.goto(url);
 await page.waitForFunction(()=>navigator.serviceWorker.controller);
}
async function download(page,action){
 const pending=page.waitForEvent('download');await action();
 const dl=await pending;
 return fs.readFile(await dl.path());
}
async function test(page,context,browser,options){
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await start(page);
 const catalogue=await page.evaluate(()=>{
  const course=allStudyCourses().find(c=>c.key==='litterature');
  return course.lessons.filter((l,i)=>i<6||l.literatureCycle).map(l=>({id:l.id,paragraphs:l.sections.reduce((n,[,body])=>n+body.split('\n\n').length,0),target:l.practiceQuizSection}));
 });
 assert.equal(catalogue.length,36);
 // Count the actual editors mounted in every lesson; test the application
 // link at the three levels without submitting or awarding anything.
 let marked=0,applications=0;
 const before=await page.evaluate(()=>JSON.stringify({history:S.history,attempts:S.quizAttempts}));
 for(const row of catalogue){
  await open(page,row.id);
  const proof=await page.evaluate(({target})=>{
   const paragraphs=[...v.querySelectorAll('#lesson-reading p[data-lesson-paragraph]')];
   const editors=paragraphs.every(p=>p.nextElementSibling?.matches('.passage-tools[data-passage-key]'));
   const controls=[...v.querySelectorAll('#lesson-reading .passage-tools')];
   const total=controls.length,unique=new Set(controls.map(c=>c.dataset.passageKey)).size===total;
   const nav=[...v.querySelectorAll('p > a[href="#lesson-plan"]')].every(a=>!a.parentElement.nextElementSibling?.matches('.passage-tools'));
   const link=v.querySelector('#lesson-practice-quiz a[data-plan-link]');
   const destinations=[];
   if(link){
    for(const level of v.querySelectorAll('[data-learning-path] button[data-path-choice]')){
     if(level.disabled)continue;
     level.click();link.click();
     destinations.push({selected:level.getAttribute('aria-pressed'),id:document.activeElement.id});
    }
   }
   return {total,editors,nav,unique,link:link?.getAttribute('href'),destinations,lab:v.querySelectorAll('#lesson-literature-lab').length};
  },row);
  assert.equal(proof.total,row.paragraphs,row.id);
  assert.ok(proof.editors&&proof.nav&&proof.unique,row.id);
  assert.equal(proof.lab,1,row.id);marked+=proof.total;
  if(row.target!==undefined){
   assert.equal(proof.link,'#lesson-section-'+row.target,row.id);
   assert.equal(proof.destinations.length,3,row.id);
   assert.ok(proof.destinations.every(r=>r.selected==='true'&&r.id==='lesson-section-'+row.target),row.id);
   applications++;
  }
 }
 assert.equal(marked,333);assert.equal(applications,30);
 assert.equal(await page.evaluate(()=>JSON.stringify({history:S.history,attempts:S.quizAttempts})),before);

 // Restore an old section annotation before adding a distinct second-paragraph note.
 await open(page,'intro-litterature');
 await page.evaluate(key=>{
  const text=document.querySelector('#lesson-paragraph-1-1').textContent.slice(0,8);
  const readingTools=S.readingTools||{theme:'light',size:100,marks:{}};
  if(!auditSave({readingTools:{...readingTools,marks:{...readingTools.marks,[key]:{note:'Annotation ancienne',highlight:false,rich:'<b>Annotation ancienne</b>',ranges:[{start:0,text}],createdAt:'2026-01-01T10:00:00.000Z'}}}}))throw Error('Sauvegarde de test impossible');
 },oldKey);
 await open(page,'intro-litterature');
 const first=page.locator('.passage-tools[data-passage-key="'+oldKey+'"]');
 const second=page.locator('.passage-tools[data-passage-key="'+newKey+'"]');
 assert.equal(await first.locator('[data-note-preview] b').textContent(),'Annotation ancienne');
 await second.locator(':scope > summary').click();
 await second.getByRole('textbox',{name:'Annotation personnelle'}).fill('Deuxième paragraphe');
 await second.getByRole('button',{name:'Enregistrer l’annotation'}).click();
 const passage=page.locator('#'+paragraphId);
 const selected=await passage.evaluate(p=>{
   const walker=document.createTreeWalker(p,NodeFilter.SHOW_TEXT),node=walker.nextNode();
   const range=document.createRange();range.setStart(node,0);range.setEnd(node,Math.min(10,node.length));
   const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
   document.dispatchEvent(new Event('selectionchange'));const text=range.toString();selection.removeAllRanges();return text;
 });
 await second.getByRole('button',{name:'Surligner la sélection'}).click();
 assert.equal(await passage.locator('mark[data-course-highlight]').allTextContents().then(x=>x.join('')),selected);
 const marks=await page.evaluate(()=>S.readingTools.marks);
 assert.equal(marks[oldKey].note,'Annotation ancienne');assert.equal(marks[newKey].note,'Deuxième paragraphe');
 assert.equal(marks[newKey].ranges[0].text,selected);assert.equal(marks[oldKey].createdAt,'2026-01-01T10:00:00.000Z');

 // Carnet : exact paragraphe et retour à la même fiche.
 await page.evaluate(()=>go(6));
 const card=page.locator('[data-passage-entry][data-note-key="'+newKey+'"]');
 assert.match(await card.textContent(),/Paragraphe 2/);
 await card.getByRole('button',{name:'Revenir au passage annoté / modifier'}).click();
 assert.equal(await page.evaluate(()=>document.activeElement.id),paragraphId);
 assert.equal(await second.evaluate(el=>el.open),true);
 await page.locator('#return-to-note').click();
 assert.equal(await page.evaluate(()=>document.activeElement.dataset.noteKey),newKey);

 // Le labo du Campus ouvre la vraie activité, dont la note garde sa clé.
 await page.evaluate(()=>showSpace('Laboratoire'));
 const lab=page.locator('.au-campus-activities button').filter({hasText:/Laboratoire du texte · Qu’est-ce que la littérature/});
 assert.equal(await lab.count(),1);
 await lab.evaluate(el=>{el.closest('details').open=true;});
 await lab.click();
 const labSection=page.locator('#lesson-literature-lab');
 assert.equal(await page.evaluate(()=>document.activeElement.id),'lesson-literature-lab');
 await labSection.getByLabel('Choisir une lecture',{exact:true}).selectOption('0');
 await labSection.getByRole('button',{name:'Afficher le retour explicatif'}).click();
 assert.ok((await labSection.locator('[data-literature-result]').textContent()).trim());
 await labSection.getByRole('link',{name:'Revenir au cours'}).click();
 assert.equal(await page.evaluate(()=>document.activeElement.id),'lesson-reading');

 // Les résultats et validations existants d'un QCM sont inchangés par les renvois.
 await open(page,'gilgamesh-enheduanna');
 await page.evaluate(()=>{
  const {course,lesson}=locateLesson('litterature','gilgamesh-enheduanna');
  const key=lessonQuizKey(course.key,lesson.id,'application');
  const fields=quizAttemptFields(key,[lesson.practiceQuiz],[lesson.practiceQuiz[2]]);
  const progress=lessonProgressKey(course.key,lesson.id);
  if(!auditSave({...fields,history:{...S.history,[progress]:true},lessonRevisions:{...S.lessonRevisions,[progress]:lesson.revision??1}}))throw Error('Préparation de test impossible');
 });
 const saved=await page.evaluate(()=>({history:S.history,quizAttempts:S.quizAttempts}));
 await open(page,'gilgamesh-enheduanna');
 assert.equal(await page.locator('#lesson-practice-quiz input:checked').count(),1);
 await page.locator('#lesson-practice-quiz a[data-plan-link]').evaluate(el=>el.click());
 assert.equal(await page.evaluate(()=>document.activeElement.id),'lesson-section-0');
 assert.deepEqual(await page.evaluate(()=>({history:S.history,quizAttempts:S.quizAttempts})),saved);

 // Téléchargement et import dans un profil vierge ; aucune donnée réelle utilisée.
 await page.evaluate(()=>go(6));
 const notes=await download(page,()=>page.evaluate(()=>exportNotes()));
 assert.deepEqual(JSON.parse(notes).readingTools.marks,marks);
 const full=await download(page,()=>page.evaluate(()=>backup(true)));
 const restoreContext=await browser.newContext(options);
 try{
  const fresh=await restoreContext.newPage();await start(fresh);
  await fresh.evaluate(()=>go(6));
  await fresh.locator('input[data-campus-change="importNotes"]').setInputFiles({name:'notes.json',mimeType:'application/json',buffer:notes});
  await fresh.waitForFunction(key=>S.readingTools?.marks?.[key]?.note==='Deuxième paragraphe',newKey);
  assert.deepEqual(await fresh.evaluate(()=>S.readingTools.marks),marks);
  fresh.once('dialog',d=>d.accept());
  await fresh.locator('input[data-campus-change="restore"]').setInputFiles({name:'sauvegarde.json',mimeType:'application/json',buffer:full});
  await fresh.waitForFunction(()=>document.querySelector('#notes-import-status')?.textContent.includes('restaurée'));
  assert.deepEqual(await fresh.evaluate(()=>S.readingTools.marks),marks);
  assert.deepEqual(await fresh.evaluate(()=>({history:S.history,quizAttempts:S.quizAttempts})),saved);
  await open(fresh,'intro-litterature');
  assert.equal(await fresh.locator('#'+paragraphId+' mark[data-course-highlight]').allTextContents().then(x=>x.join('')),selected);
 }finally{await restoreContext.close();}

 // Une page HTML autonome contient les encadrés sans requête réseau.
 const copy=await page.evaluate(()=>{const course=allStudyCourses().find(c=>c.key==='litterature');return offlineCourseDocument({...course,lessons:course.lessons.filter((l,i)=>i<6||l.literatureCycle)});});
 const standalone=await context.newPage();
 await context.setOffline(true);
 await standalone.setContent(copy);
 assert.equal(await standalone.locator('.a1-textual-example').count(),46);
 assert.equal(await standalone.locator('article').count(),36);
 assert.equal(await standalone.locator('details > summary').filter({hasText:/^Réponse$/}).count(),180);
 await standalone.close();
 await page.reload();await open(page,'intro-litterature');
 assert.equal(await page.locator('#'+paragraphId+' mark[data-course-highlight]').allTextContents().then(x=>x.join('')),selected);
 assert.equal(await page.locator('.passage-tools[data-passage-key="'+oldKey+'"] [data-note-preview] b').textContent(),'Annotation ancienne');
 assert.deepEqual(errors,[]);
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const options=devices['Pixel 7'];
  const context=await browser.newContext(options);
  try{await test(await context.newPage(),context,browser,options);}
  finally{await context.close();}
  console.log('Littérature phase 2 : 36 leçons, 3 niveaux, annotations tactiles simulées, sauvegarde/restauration, Campus et mode avion.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
