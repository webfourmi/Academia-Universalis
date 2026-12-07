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
   const rewrittenEnglishExamples={
    datasheet:'the typical current is 12 mA and the specified maximum is 19 mA',
    'rapport-laboratoire':'It was 0.18 s above the target and met the stated criterion.',
    'revue-bilingue':'Three produced a reading, and two of those readings were within range.'
   };
   const rewrittenDesignExamples={
    chassis:'18−6=12 mm et 18+6=24 mm',
    'cao-cotation':'(largeur horizontale−7 ; hauteur/2) donne (37 ; 12) mm',
    'fabrication-coupon':'On obtient [0,06 ; 0,21] mm.',
    'reception-coupons':'[0,19 ; 0,25] mm est entièrement dans la plage'
   };
   return [
     ['mathematiques-appliquees',mathematiquesAppliqueesA1WorkedCases],
     ['conception-numerique',conceptionNumeriqueA1WorkedCases],
     ['materiaux',materiauxA1WorkedCases],['electronique',electroniqueA1WorkedCases],
     ['genie-mecanique',genieMecaniqueA1WorkedCases],['anglais-technique',anglaisTechniqueA1WorkedCases],
     ['robotique',robotiqueA1WorkedCases]
    ].map(([key,cases])=>[key,Object.entries(cases).map(([id,[anchor,text]])=>{
     const l=locateLesson(key,id).lesson;
     const workedExample=key==='anglais-technique'?rewrittenEnglishExamples[id]:
      key==='conception-numerique'?rewrittenDesignExamples[id]:text;
     return [id,anchor,workedExample,a1InquiryFor(key,id)[8],l.sections.findIndex(s=>s[0]===anchor)];
    })]);
  });
  assert.equal(scope.reduce((n,[,a])=>n+a.length,0),42);
  const check=async(answered)=>{
   for(const [key,rows] of scope)for(const [id,anchor,example,setup,section] of rows){
    await p.evaluate(([c,id])=>spaceLesson(c,id),[key,id]);
    const opening=p.locator('#a1-inquiry-opening');
    assert.ok((await opening.locator('[data-a1-inquiry-setup]').textContent()).includes(setup),id);
    assert.ok((await p.locator('#view').textContent()).includes(example),id);
    assert.equal(await p.locator('#lesson-section-'+section).textContent(),anchor,id);
    assert.equal(await opening.locator('[data-a1-inquiry-feedback] details').count(),id===answered?1:0,id);
    assert.equal(await opening.locator('[data-a1-inquiry-feedback] details[open]').count(),0,id);
   }
  };
  await check();
  for(const [key,rows] of scope){
   const copy=await p.evaluate(key=>new DOMParser().parseFromString(offlineCourseDocument(glossaryCourses().find(c=>c.key===key)),'text/html').body.textContent,key);
   for(const [id,,example,setup] of rows){assert.ok(copy.includes(example),id);assert.ok(copy.includes(setup),id);}
  }
  await p.evaluate(()=>spaceLesson('robotique','reperes-odometrie'));
  const box=p.locator('#a1-inquiry-opening'),attempt='Le changement concerne le repère, pas le point lui-même.';
  await box.locator('textarea').fill(attempt);
  await box.getByRole('button',{name:'Mettre ma réponse à l’épreuve'}).click();
  assert.ok((await box.locator('[data-a1-inquiry-feedback] details').textContent()).includes('2 cm'));
  await c.setOffline(true);
  await p.reload();
  await p.evaluate(()=>spaceLesson('robotique','reperes-odometrie'));
  assert.equal(await box.locator('textarea').inputValue(),attempt);
  await check('reperes-odometrie');
  assert.deepEqual(errors,[]);
  console.log('Ingénieur A1 : 42 dossiers et exemples sur mobile simulé, copie exportée et tentative hors connexion.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
