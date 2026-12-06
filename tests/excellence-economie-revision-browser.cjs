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
   const rewrittenExamples={
    "consommateur-budget":"Le prix relatif d’un livre est donc de deux places par livre.",
    "equilibre":"Qd = 20 − 2P et les vendeurs offrent Qs = 2P",
    "elasticite":"Diviser la seconde par la première donne environ −0,58.",
    "firme-couts":"le coût moyen est 90 ÷ 2 = 45 € par lot.",
   };
   const course=glossaryCourses().find(c=>c.key==='economie');
   return {catalogue:course.lessons.map(l=>l.id),rows:Object.entries(economieA1WorkedCases).map(([id,[anchor,text]])=>[id,anchor,rewrittenExamples[id]||text,a1InquiryFor('economie',id)[8]])};
  });
  assert.equal(scope.rows.length,20);
  assert.deepEqual(scope.catalogue.sort(),scope.rows.map(([id])=>id).sort());
  const check=async(answered)=>{
   for(const [id,anchor,example,setup] of scope.rows){
    await p.evaluate(id=>spaceLesson('economie',id),id);
    const opening=p.locator('#a1-inquiry-opening');
    assert.equal((await opening.locator('[data-a1-inquiry-setup]').textContent()).includes(setup),true,id);
    assert.ok((await p.locator('#view').textContent()).includes(example),id);
    assert.equal(await p.locator('.lesson-plan').getByRole('link',{name:anchor,exact:true}).count(),1,id);
    assert.equal(await opening.locator('[data-a1-inquiry-feedback] details').count(),id===answered?1:0,id);
    assert.equal(await opening.locator('[data-a1-inquiry-feedback] details[open]').count(),0,id);
   }
  };
  await check();
  const copy=await p.evaluate(()=>offlineCourseDocument(glossaryCourses().find(c=>c.key==='economie')));
  for(const [id,,example,setup] of scope.rows){
   const unescaped=copy.replaceAll('&amp;','&').replaceAll('&#39;',"'");
   assert.ok(unescaped.includes(example),id);
   assert.ok(unescaped.includes(setup),id);
  }
  await p.evaluate(()=>spaceLesson('economie','emploi-activite'));
  const box=p.locator('#a1-inquiry-opening'),attempt='480 emplois restent 480 ; le dénominateur du chômage change.';
  await box.locator('textarea').fill(attempt);
  await box.getByRole('button',{name:'Mettre ma réponse à l’épreuve'}).click();
  assert.match(await box.locator('[data-a1-inquiry-feedback] details').textContent(),/environ 11,1 %.*environ 7,7 %/);
  await c.setOffline(true);
  await p.reload();
  await p.evaluate(()=>spaceLesson('economie','emploi-activite'));
  assert.equal(await box.locator('textarea').inputValue(),attempt);
  await check('emploi-activite');
  assert.deepEqual(errors,[]);
  console.log('Économie A1 : les 20 dossiers et exemples sont lisibles sur mobile simulé, dans la copie et hors connexion.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
