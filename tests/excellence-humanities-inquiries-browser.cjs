const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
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
   return {counts:Object.fromEntries(courses.map(c=>[c.key,c.lessons.filter(l=>[8,9].includes(a1InquiryFor(c.key,l.id)?.length)).length])),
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
  const philosophyOpenings=[
   ['introduction-philosophie',/huit habitants sur dix.*de même coût.*Aucun effet futur/,/si la priorité est/i],
   ['socrate',/tort prévisible.*rendre l’outil immédiatement.*risque prévisible/,/quel critère existerait indépendamment/],
   ['confucius',/ne pas interrompre.*difficulté urgente.*raisons données/,/au début, répéter peut être utile/],
   ['conditions',/ampoule en état.*pile retirée.*contact ouvert/,/réfute la suffisance, pas la nécessité/],
   ['aristote-raisonnement',/tout triangle est un cercle.*tous les carrés sont des quadrilatères/,/une clarinette qui n’est pas une flûte réfute la conclusion/],
   ['doute-argumentation',/18 h.*19 h.*lu cette même page/,/trois publications, mais une seule chaîne d’information/]
  ];
  const ids=philosophyOpenings.map(([id])=>id);
  const old=await p.evaluate(ids=>ids.map(id=>a1InquiryFor('philosophie',id).slice(0,8)),ids);
  assert.equal(createHash('sha256').update(JSON.stringify(old)).digest('hex'),
    '7c5e7d25202f635d0b5258f6dddca478eb08f0deb63fa31e959f4bb576de6ce3');
  async function checkPhilosophyOpenings(){
   for(const [id,data,analysis] of philosophyOpenings){
    await p.evaluate(id=>spaceLesson('philosophie',id),id);
    const opening=p.locator('#a1-inquiry-opening');
    assert.match(await opening.locator('[data-a1-inquiry-setup]').textContent(),data,id);
    assert.equal(await opening.locator('[data-a1-inquiry-feedback] details').count(),0,id);
    assert.match(await p.locator('#view').textContent(),analysis,id);
   }
  }
  await checkPhilosophyOpenings();
  const copy=await p.evaluate(ids=>{
   const course=glossaryCourses().find(c=>c.key==='philosophie');
   return offlineCourseDocument({...course,lessons:course.lessons.filter(l=>ids.includes(l.id))});
  },ids);
  for(const [id,data,analysis] of philosophyOpenings){assert.match(copy,data,id);assert.match(copy,analysis,id);}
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
  await checkPhilosophyOpenings();
  await p.evaluate(()=>spaceLesson('litterature','nuits-recit-cadre'));
  await p.evaluate(()=>jumpToStudySection('a1-inquiry-transfer'));
  assert.equal(await box.locator('textarea').inputValue(),draft);
  assert.ok(await p.getByLabel('Pourquoi deux attentes se superposent',{exact:true}).isVisible());
  assert.deepEqual(errors,[]);
  console.log('Humanités : 76 enquêtes, 8 exemples ancrés, six dossiers de philosophie complétés, corrigé après tentative et copie hors connexion.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
