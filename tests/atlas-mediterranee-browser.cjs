const assert=require('node:assert/strict'),{chromium,devices}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const p=await browser.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:320,height:780}});
  const errors=[];
  p.setDefaultTimeout(4500);
  p.on('pageerror',err=>errors.push(err.message));
  p.on('request',req=>{if(/wikimedia|creativecommons|ffessm/.test(req.url()))errors.push(req.url());});
  await p.goto(process.env.CAMPUS_URL);
  await p.waitForFunction(()=>navigator.serviceWorker.controller);
  await p.context().setOffline(true);
  await p.reload();
  const el=s=>p.locator(s),click=s=>el(s).click();
  const fit=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=321));
  await p.evaluate(()=>go(11));await click('[data-space="Atlas naturaliste marin"]');
  await el('.sea-filters select').selectOption('med');
  assert.equal(await el('[data-specimen]:visible').count(),8);
  const ids=await p.evaluate(()=>Object.keys(marineFieldQuiz));
  await click('[data-specimen="algues-plantes"]');
  const sequence=new Set();
  for(let i=0;i<8;i++){
   sequence.add(await el('.sea-atlas h2').textContent());
   await click('[data-atlas-next]');
  }
  assert.deepEqual(sequence,new Set(await p.evaluate(ids=>ids.map(id=>marineAtlas[id].name),ids)));
  await click('[data-atlas-home]');
  for(const id of ids){
   await click('[data-specimen="'+id+'"]');
   await el('.sea-atlas figure img').evaluate(img=>img.decode());
   await fit();
   if(await p.evaluate(id=>!!marineAtlas[id].lesson,id)){
    await click('.sea-atlas [data-campus-click^="spaceLesson"]');
    assert.ok(await el('.power-step[open]').count());
    await p.goBack();
    await el('.sea-atlas article').waitFor();
   }
   await click('[data-atlas-home]');
  }
  await click('[data-atlas-field]');
  const seen=new Set();
  for(let i=0;i<8;i++){
   assert.match(await el('.sea-atlas h2').textContent(),/Défi Méditerranée/);
   const id=await p.evaluate(()=>marineRounds.terrain.questions[marineRounds.terrain.index].id);
   seen.add(id);
   await el('.sea-atlas img').evaluate(img=>img.decode());
   assert.ok(await p.evaluate(id=>document.querySelector('.sea-atlas img').src.endsWith(marineMediterraneanPhotos['quiz-'+id].image),id));
   await fit();
   await click('[data-pick="'+(i<2?2:0)+'"]');
   await click('.sea-compare summary');
   await el('.sea-compare img').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode())));
   assert.ok(await el('.sea-compare img').evaluateAll(imgs=>imgs.length===2&&imgs[0].src!==imgs[1].src));
   await fit();
   if(!i){
    await click('[data-atlas-home]');await click('[data-atlas-start]');
    await click('[data-pick="0"]');await click('[data-atlas-home]');
    await click('[data-atlas-field]');assert.equal(await el('[data-pick]:disabled').count(),3);
   }
   await click('[data-atlas-continue]');
  }
  assert.deepEqual(seen,new Set(ids));
  assert.equal(await el('.sea-score').textContent(),'6 / 8');
  await click('[data-atlas-retry]');
  for(let i=0;i<2;i++){await click('[data-pick="0"]');await click('[data-atlas-continue]');}
  assert.equal(await el('.sea-score').textContent(),'2 / 2');
  await click('[data-atlas-replay]');
  assert.match(await el('.sea-atlas h2').textContent(),/Défi Méditerranée · 1 \/ 8/);
  assert.deepEqual(errors,[]);
  console.log('Méditerranée · 8 fiches, huit photos distinctes, comparaison, deux quiz indépendants, reprise et revanche hors connexion.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
