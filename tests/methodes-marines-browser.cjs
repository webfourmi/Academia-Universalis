const assert=require('node:assert/strict'),{chromium,devices}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const p=await browser.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:320,height:780}});
  const errors=[];
  p.on('pageerror',err=>errors.push(err.message));
  await p.goto(process.env.CAMPUS_URL);
  await p.waitForFunction(()=>navigator.serviceWorker.controller);
  await p.context().setOffline(true);
  await p.reload();
  const ids=await p.evaluate(()=>[...marineCycleOneIds,...marineCycleTwoIds,...marineCycleThreeIds,...marineCycleFourIds]),el=s=>p.locator(s);
  const open=id=>p.evaluate(id=>spaceLesson('biologie-marine',id),id);
  const fit=async id=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=321),id);
  for(const id of ids){
   await open(id);
   for(const level of [1,2,0]){
    await el('[data-power-choice="'+level+'"]').click();
    assert.ok(await el('#marine-method').isVisible(),id);
    await fit(id);
   }
   assert.ok(await el('.sea-rule').count()>=3,id);
   await el('.sea-method summary').click();
   assert.ok(await el('.sea-method details p').isVisible());
   await el('.sea-method a').click();
   assert.ok(await el('.sea-tasks').isVisible(),id);
   assert.ok(await el('.written-exercise > details:has(#save-exercise-review)').isHidden(),id);
   await fit(id);
   const broken=await el('[data-learning-section="exercice-1"] a[data-plan-link]').evaluateAll(links=>links.filter(a=>{
    a.click();return document.activeElement.id!==a.hash.slice(1)||!document.activeElement.getClientRects().length;
   }).map(a=>a.hash));
   assert.deepEqual(broken,[],id);
   await el('.sea-method-link a').click();
   assert.equal(await p.evaluate(()=>document.activeElement.id),'marine-method');
   if(id===ids[0]){
    if(process.env.METHOD_CAPTURE)await el('.sea-method').screenshot({path:process.env.METHOD_CAPTURE});
    await el('.sea-method a').click();
    await el('.written-exercise textarea[name=answer]').fill('J’ai comparé les deux indices.');
    await el('#save-exercise').click();
    await el('.written-exercise > details:has(#save-exercise-review) > summary').click();
    assert.match(await el('.written-exercise > details:has(#save-exercise-review)').innerText(),/101 bars/);
   }
  }
  await p.reload();
  await open(ids[0]);await el('[data-jump="lesson-exercise"]').first().click();
  assert.equal(await el('.written-exercise textarea[name=answer]').inputValue(),'J’ai comparé les deux indices.');
  const html=await p.evaluate(()=>offlineCourseDocument(marineBiologyCourse));
  const copy=p;
  await copy.setContent(html);
  assert.equal(await copy.locator('.sea-method').count(),32);
  assert.equal(await copy.locator('.sea-tasks').count(),32);
  assert.equal(await copy.locator('.sea-rule').count(),97);
  assert.ok(await copy.locator('.sea-method').evaluateAll(ns=>ns.every(n=>n.getBoundingClientRect().right<=321&&n.closest('article').querySelector('.sea-tasks').compareDocumentPosition(n)&Node.DOCUMENT_POSITION_PRECEDING)));
  assert.deepEqual(errors,[]);
  console.log('Méthodes · 32 cours × 3 parcours hors ligne, liens, corrigé, réponse après rechargement et copie autonome à 320 px.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
