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
   const course=glossaryCourses().find(c=>c.key==='methode');
   return {catalogue:course.lessons.map(l=>l.id),rows:Object.entries(methodologieA1WorkedCases).map(([id,[anchor,text]])=>[id,anchor,text,a1InquiryFor('methode',id)[8],course.lessons.find(l=>l.id===id).sections.findIndex(([heading])=>heading===anchor)])};
  });
  assert.equal(scope.rows.length,12);
  assert.deepEqual(scope.catalogue.sort(),scope.rows.map(([id])=>id).sort());
  const check=async(answered)=>{
   for(const [id,anchor,example,setup,section] of scope.rows){
    await p.evaluate(id=>spaceLesson('methode',id),id);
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
  const copy=await p.evaluate(()=>offlineCourseDocument(glossaryCourses().find(c=>c.key==='methode')));
  for(const [id,,example,setup] of scope.rows){
   const unescaped=copy.replaceAll('&amp;','&').replaceAll('&#39;',"'");
   assert.ok(unescaped.includes(example),id);
   assert.ok(unescaped.includes(setup),id);
  }
  await p.evaluate(()=>spaceLesson('methode','a1-donnees-reproductibles'));
  const box=p.locator('#a1-inquiry-opening'),attempt='Une valeur manquante n’est pas un zéro mesuré.';
  await box.locator('textarea').fill(attempt);
  await box.getByRole('button',{name:'Mettre ma réponse à l’épreuve'}).click();
  assert.match(await box.locator('[data-a1-inquiry-feedback] details').textContent(),/Le vrai zéro entre au dénominateur/);
  await c.setOffline(true);
  await p.reload();
  await p.evaluate(()=>spaceLesson('methode','a1-donnees-reproductibles'));
  assert.equal(await box.locator('textarea').inputValue(),attempt);
  await check('a1-donnees-reproductibles');
  assert.deepEqual(errors,[]);
  console.log('Méthodologie A1 : les 12 dossiers et exemples sont lisibles sur mobile simulé, dans la copie et hors connexion.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
