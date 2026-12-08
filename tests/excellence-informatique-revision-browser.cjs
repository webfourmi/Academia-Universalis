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
   const revisedCases={
    embarque:'trois relevés hauts puis un bas produisent un seul événement montant',
    'c-types-echantillons':'8×255=2 040',
    'cpp-boucle-embarquee':'85 ms au plus tôt, soit 64 ms plus tard',
    'graphes-bfs':'2 puis 3 minutes, soit 5 minutes',
    'sql-integrite':'Un prêt au lecteur 99, absent, échoue.',
    'projet-reproductible':'(2+3)/2=2,5 m',
    'octets-formats':'16×256+2=4 098',
    'c-memoire':'la valeur 8 existe dans le tableau d’origine, l’indice 3 sort du contrat',
    'automates-evenements':'La sortie finale est (REPOS ; 2).',
    'temps-sans-blocage':'3 000−2 400=600 ms',
    'trames-telemetrie':'(2 ; 0 ; 2) échoue à la version et (1 ; 101 ; 102) à la plage',
    'integration-relecture':'180/100=1,8 m à l’interface et 3,6 m à la sortie'
   };
   return {catalogue:course.lessons.map(l=>l.id),programmes:course.lessons.map(l=>[l.id,l.code]),rows:Object.entries(informatiqueA1WorkedCases).map(([id,[anchor,text]])=>[id,anchor,revisedCases[id]??text,a1InquiryFor('informatique',id)[8],course.lessons.find(l=>l.id===id).sections.findIndex(([heading])=>heading===anchor)])};
  });
  assert.equal(scope.rows.length,24);
  assert.deepEqual(scope.catalogue.sort(),scope.rows.map(([id])=>id).sort());
  const programmes=new Map(scope.programmes);
  const check=async(answered)=>{
   for(const [id,anchor,example,setup,section] of scope.rows){
    await p.evaluate(id=>spaceLesson('informatique',id),id);
    const opening=p.locator('#a1-inquiry-opening');
    const program=p.locator('#lesson-reading pre code');
    assert.equal(await program.textContent(),programmes.get(id),id);
    assert.equal(await p.locator('#history-quiz fieldset,#lesson-practice-quiz fieldset,#lesson-quiz-complement fieldset').count(),5,id);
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
  await p.evaluate(()=>showA1Course('informatique'));
  await p.locator('[data-save-pack]').click();
  await p.getByText('Copie disponible hors connexion sur cet appareil.').waitFor();
  const url=await p.locator('[data-open-pack]').getAttribute('href');
  await c.setOffline(true);
  await p.reload();
  const saved=await c.newPage();
  await saved.goto(url);
  assert.deepEqual(await saved.locator('article pre code').allTextContents(),scope.programmes.map(([,code])=>code));
  assert.equal(await saved.locator('script').count(),0);
  await saved.getByText('Programme commenté',{exact:true}).nth(0).click();
  assert.ok(await saved.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+3));
  await saved.close();
  await p.evaluate(()=>spaceLesson('informatique','python'));
  assert.equal(await box.locator('textarea').inputValue(),attempt);
  await check('python');
  assert.deepEqual(errors,[]);
  console.log('Informatique A1 : les 24 dossiers et programmes sont lisibles sur mobile simulé, dans la copie HTML et hors connexion.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
