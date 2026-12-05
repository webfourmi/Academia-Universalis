const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const c=await browser.newContext(devices['Pixel 7']),p=await c.newPage(),errors=[];
  p.on('pageerror',err=>errors.push(err.message));
  await p.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await p.waitForFunction(()=>navigator.serviceWorker.controller);
  const scope=await p.evaluate(()=>{
   const course=glossaryCourses().find(c=>c.key==='informatique');
   return {catalogue:course.lessons.map(l=>l.id),rows:Object.entries(informatiqueA1WorkedCases).map(([id,[anchor,text]])=>[id,anchor,text,a1InquiryFor('informatique',id)[8],course.lessons.find(l=>l.id===id).sections.findIndex(([heading])=>heading===anchor)])};
  });
  assert.equal(scope.rows.length,24);
  assert.deepEqual(scope.catalogue.sort(),scope.rows.map(([id])=>id).sort());
  const check=async(answered)=>{
   for(const [id,anchor,example,setup,section] of scope.rows){
    await p.evaluate(id=>spaceLesson('informatique',id),id);
    const opening=p.locator('#a1-inquiry-opening');
    assert.equal((await opening.locator('[data-a1-inquiry-setup]').textContent()).includes(setup),true,id);
    assert.ok((await p.locator('#view').textContent()).includes(example),id);
    assert.equal(await p.locator('#lesson-section-'+section).textContent(),anchor,id);
    assert.equal(await p.locator('.lesson-plan a[href="#lesson-section-'+section+'"]').count(),1,id);
    assert.equal(await opening.locator('[data-a1-inquiry-feedback] details').count(),id===answered?1:0,id);
    assert.equal(await opening.locator('[data-a1-inquiry-feedback] details[open]').count(),0,id);
   }
  };
  await check();
  const copy=await p.evaluate(()=>new DOMParser().parseFromString(offlineCourseDocument(glossaryCourses().find(c=>c.key==='informatique')),'text/html').body.textContent);
  for(const [id,,example,setup] of scope.rows){
   assert.ok(copy.includes(example),id);
   assert.ok(copy.includes(setup),id);
  }
  await p.evaluate(()=>spaceLesson('informatique','python'));
  const box=p.locator('#a1-inquiry-opening'),attempt='Le nombre de valeurs valides doit rester distinct du nombre de champs.';
  await box.locator('textarea').fill(attempt);
  await box.getByRole('button',{name:'Mettre ma réponse à l’épreuve'}).click();
  assert.match(await box.locator('[data-a1-inquiry-feedback] details').textContent(),/les moyennes sont 3 et 2/);
  await c.setOffline(true);
  await p.reload();
  await p.evaluate(()=>spaceLesson('informatique','python'));
  assert.equal(await box.locator('textarea').inputValue(),attempt);
  await check('python');
  assert.deepEqual(errors,[]);
  console.log('Informatique A1 : les 24 dossiers et exemples sont lisibles sur mobile simulé, dans la copie et hors connexion.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
