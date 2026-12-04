const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const c=await browser.newContext(devices['Pixel 7']);
  const p=await c.newPage(),errors=[];
  p.on('pageerror',err=>errors.push(err.message));
  await p.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await p.waitForFunction(()=>navigator.serviceWorker.controller);
  const scope=await p.evaluate(()=>{
   const courses=glossaryCourses().filter(c=>['philosophie','litterature'].includes(c.key));
   return {counts:Object.fromEntries(courses.map(c=>[c.key,c.lessons.filter(l=>a1InquiryFor(c.key,l.id)?.length===8).length])),
    rows:Object.entries(a1HumanitiesWorkedReadings).flatMap(([key,byId])=>
     Object.entries(byId).map(([id,[anchor,title,reference,url,passage,analysis]])=>[key,id,anchor,title,url,analysis]))};
  });
  assert.deepEqual(scope.counts,{philosophie:37,litterature:39});
  assert.equal(scope.rows.length,8);
  for(const [key,id,anchor,title,url,analysis] of scope.rows){
   const expected=await p.evaluate(([key,id,anchor])=>{
    const {lesson}=locateLesson(key,id);
    return {index:lesson.sections.findIndex(([title])=>title===anchor),count:lesson.sections.length};
   },[key,id,anchor]);
   assert.ok(expected.index>=0,[key,id,anchor].join(':'));
   await p.evaluate(([key,id])=>spaceLesson(key,id),[key,id]);
   const card=p.locator('.a1-textual-example').and(p.getByLabel(title,{exact:true}));
   await card.waitFor();
   assert.ok((await card.textContent()).includes(analysis));
   assert.equal(await card.getByRole('link').getAttribute('href'),url);
   assert.equal(await p.locator('.lesson-plan a[href^="#lesson-section-"]').count(),expected.count);
   assert.equal(await card.evaluate(node=>{
    let prev=node.previousElementSibling;
    while(prev&&!prev.matches('[id^="lesson-section-"]'))prev=prev.previousElementSibling;
    return prev?.id;
   }),'lesson-section-'+expected.index);
  }
  await p.evaluate(()=>spaceLesson('litterature','nuits-recit-cadre'));
  await p.evaluate(()=>jumpToStudySection('a1-inquiry-transfer'));
  const box=p.locator('#a1-inquiry-transfer'),feedback=box.locator('[data-a1-inquiry-feedback] details');
  assert.equal(await feedback.count(),0);
  const draft='Je distingue le niveau de la narration et celui de la prise de parole.';
  await box.locator('textarea').fill(draft);
  await box.getByRole('button',{name:'Enregistrer ma tentative'}).click();
  assert.match(await feedback.textContent(),/l’acte d’interrompre appartient au deuxième/);
  await c.setOffline(true);
  await p.reload();
  await p.evaluate(()=>spaceLesson('litterature','nuits-recit-cadre'));
  await p.evaluate(()=>jumpToStudySection('a1-inquiry-transfer'));
  assert.equal(await box.locator('textarea').inputValue(),draft);
  assert.ok(await p.getByLabel('Pourquoi deux attentes se superposent',{exact:true}).isVisible());
  assert.deepEqual(errors,[]);
  console.log('Humanités : 76 enquêtes, 8 exemples ancrés, corrigé après tentative et copie hors connexion.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
