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
    "tons":"Dans 你好, les deux tons lexicaux successifs sont des troisièmes tons.",
    "saluer":"B répond 我叫王丽。",
    "a1-questions":"Bú shì, wǒ shì lǎoshī.",
    "a1-nombres":"Observe ensuite 二十二本书 èrshí’èr běn shū, vingt-deux livres.",
    "a1-temps":"B répond 三点半可以吗？",
   };
   const course=glossaryCourses().find(c=>c.key==='chinois');
   return {catalogue:course.lessons.map(l=>l.id),rows:Object.entries(chinoisA1WorkedCases).map(([id,[anchor,text]])=>[id,anchor,rewrittenExamples[id]||text,a1InquiryFor('chinois',id)[8],course.lessons.find(l=>l.id===id).sections.findIndex(([heading])=>heading===anchor)])};
  });
  assert.equal(scope.rows.length,17);
  assert.deepEqual(scope.catalogue.sort(),scope.rows.map(([id])=>id).sort());
  const check=async(answered)=>{
   for(const [id,anchor,example,setup,section] of scope.rows){
    await p.evaluate(id=>spaceLesson('chinois',id),id);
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
  const copy=await p.evaluate(()=>offlineCourseDocument(glossaryCourses().find(c=>c.key==='chinois')));
  for(const [id,,example,setup] of scope.rows){
   const unescaped=copy.replaceAll('&amp;','&').replaceAll('&#39;',"'");
   assert.ok(unescaped.includes(example),id);
   assert.ok(unescaped.includes(setup),id);
  }
  await p.evaluate(()=>spaceLesson('chinois','a1-ecoute-reparation'));
  const box=p.locator('#a1-inquiry-opening'),attempt='Je vérifie seulement le lieu en cas de doute.';
  const media=p.locator('#a1-mandarin-audio');
  await box.getByRole('link',{name:'Aller à l’écoute de l’atelier'}).click();
  assert.equal(await p.evaluate(()=>document.activeElement.id),'a1-mandarin-audio');
  assert.equal(await media.locator('details').evaluate(d=>d.open),false);
  assert.match(await media.locator('audio').getAttribute('src'),/^data:audio\/mpeg;base64,/);
  await media.getByRole('link',{name:'Revenir à ma première réponse'}).click();
  assert.equal(await p.evaluate(()=>document.activeElement.id),'a1-inquiry-opening');
  await box.locator('textarea').fill(attempt);
  await box.getByRole('button',{name:'Mettre ma réponse à l’épreuve'}).click();
  assert.match(await box.locator('[data-a1-inquiry-feedback] details').textContent(),/demain à 11 h devant l’entrée de la bibliothèque/);
  await c.setOffline(true);
  await p.reload();
  await p.evaluate(()=>spaceLesson('chinois','a1-ecoute-reparation'));
  assert.equal(await box.locator('textarea').inputValue(),attempt);
  await check('a1-ecoute-reparation');
  await p.evaluate(()=>spaceLesson('chinois','tons'));
  await box.getByRole('link',{name:'Aller à l’écoute de l’atelier'}).click();
  await p.evaluate(()=>Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[{lang:'yue-HK',localService:true},{lang:'zh-CN',localService:false}],speak(){throw Error('Voix non admissible sollicitée');}}}));
  await media.getByRole('button',{name:'Écouter le dialogue'}).click();
  assert.match(await media.getByRole('status').textContent(),/Aucune voix locale mandarine disponible.*lecture, pas comme écoute/);
  assert.equal(await media.locator('details').evaluate(d=>d.open),false);
  assert.deepEqual(errors,[]);
  console.log('Chinois A1 : les 17 dossiers et exemples sont lisibles sur mobile simulé, dans la copie et hors connexion.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
