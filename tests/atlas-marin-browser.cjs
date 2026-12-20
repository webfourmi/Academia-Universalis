const {chromium,devices}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const ctx=await browser.newContext({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:390,height:820}});
  const p=await ctx.newPage(),errors=[];
  p.setDefaultTimeout(4500);
  p.on('pageerror',err=>errors.push(err.message));
  await p.goto(process.env.CAMPUS_URL);
  await p.waitForFunction(()=>navigator.serviceWorker.controller);
  const el=s=>p.locator(s),click=s=>el(s).click();
  const fit=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  const open=async()=>{await p.evaluate(()=>go(11));await click('[data-space="Atlas naturaliste marin"]');};
  await open();
  assert.equal(await el('[data-specimen]').count(),51);
  await fit();
  if(process.env.ATLAS_SHOT)await p.screenshot({path:'/tmp/atlas.png'});
  await el('.sea-filters input').fill('copepode');
  assert.equal(await el('[data-specimen]:visible').count(),1);
  await click('[data-specimen="plancton"]');
  await p.goBack();
  assert.equal(await el('[data-specimen]:visible').count(),1);
  await el('.sea-filters select').selectOption({label:'Plantes'});
  assert.equal(await el('[data-specimen]:visible').count(),0);
  await click('[data-atlas-clear]');
  await ctx.setOffline(true);
  await p.reload();
  await p.setViewportSize({width:320,height:780});
  await open();
  await el('.sea-grid img').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode())));
  await el('.sea-filters select').selectOption({label:'Requins'});
  assert.equal(await el('[data-specimen]:visible').count(),4);
  await click('[data-specimen="rhincodon-typus"]');
  await fit();
  await click('[data-atlas-next]');
  assert.equal(await el('.sea-atlas h2').textContent(),'Grand requin blanc');
  await click('[data-atlas-home]');
  await click('[data-atlas-clear]');
  await el('.sea-filters input').fill('fucus vesiculosus');
  await click('[data-specimen="fucus-vesiculosus"]');
  await fit();
  assert.ok(await el('[data-atlas-next]').isHidden());
  await click('.sea-atlas [data-campus-click^="spaceLesson"]');
  await el('#marine-step-0').waitFor();
  await open();
  await click('[data-atlas-clear]');
  const ids=await p.evaluate(()=>marineCycleOneIds);
  for(const id of ids){
   await click('[data-specimen="'+id+'"]');
   await el('.sea-atlas figure img').evaluate(img=>img.decode());
   assert.equal(await el('.sea-atlas li').count(),2);
   await fit();
   await click('.sea-atlas [data-campus-click^="spaceLesson"]');
   assert.ok(await el('.marine-photo img').isVisible(),id);
   await click('.marine-photo button[data-campus-click="marineAtlas|'+id+'"]');
   assert.equal(await el('.sea-atlas h2').textContent(),await p.evaluate(id=>marineAtlas[id].name,id));
   await click('[data-atlas-home]');
  }
  await click('[data-atlas-start]');
  if(process.env.ATLAS_SHOT)await p.screenshot({path:'/tmp/quiz.png'});
  const seen=new Set();
  for(let n=0;n<8;n++){
   const img=el('.sea-atlas img');
   await img.evaluate(i=>i.decode());
   seen.add(await img.getAttribute('alt'));
   await fit();
   await click('[data-pick="'+(n===0?1:0)+'"]');
   assert.equal(await el('[data-pick]:disabled').count(),3);
   assert.ok(await el('.sea-answer aside').isVisible());
   if(!n){
    await click('[data-atlas-home]');await click('[data-atlas-start]');
    assert.equal(await el('[data-pick]:disabled').count(),3);
   }
   await click('[data-atlas-continue]');
  }
  assert.equal(seen.size,8);
  assert.equal(await el('.sea-score').textContent(),'7 / 8');
  await click('[data-atlas-retry]');
  await click('[data-pick="0"]');await click('[data-atlas-continue]');
  assert.equal(await el('.sea-score').textContent(),'1 / 1');
  await click('[data-atlas-replay]');
  assert.match(await el('.sea-atlas h2').textContent(),/1 \/ 8/);
  assert.deepEqual(errors,[]);
  console.log('Atlas · 8 allers-retours, filtres, mode avion, quiz, reprise et correction des erreurs à 320 et 390 px.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
