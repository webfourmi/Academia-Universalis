const {chromium,devices}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const ctx=await browser.newContext({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:320,height:780}});
  const p=await ctx.newPage(),errors=[];
  p.setDefaultTimeout(5000);
  p.on('pageerror',err=>errors.push(err.message));
  ctx.on('request',req=>{if(/wikimedia|creativecommons/.test(req.url()))errors.push(req.url());});
  await p.goto(process.env.CAMPUS_URL);
  await p.waitForFunction(()=>navigator.serviceWorker.controller);
  await ctx.setOffline(true);
  await p.reload();
  const ids=await p.evaluate(()=>marineCycleOneIds);
  for(const id of ids){
   await p.evaluate(id=>spaceLesson('biologie-marine',id),id);
   const photo=p.locator('.marine-photo');
   assert.equal(await photo.count(),1,id);
   await photo.evaluate(f=>f.closest('.power-step').open=true);
   assert.ok(await photo.locator('img').evaluate(async img=>{
    await img.decode();
    return img.alt.length>35&&img.naturalWidth===Number(img.getAttribute('width'))&&img.naturalHeight===Number(img.getAttribute('height'))&&img.width>150;
   }),id);
   await photo.locator('summary').click();
   assert.ok(await photo.locator('details p').isVisible(),id);
   assert.ok(await photo.locator('small a').first().evaluate(a=>a.href.startsWith('https://commons.wikimedia.org/wiki/File:')&&a.target==='_blank'));
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=321),id);
   if(process.env.MARINE_CAPTURE&&id==='algues-plantes'){await photo.locator('img').evaluate(n=>n.scrollIntoView({block:'center',behavior:'instant'}));await p.screenshot({path:process.env.MARINE_CAPTURE});}
  }
  const offline=await ctx.newPage();
  await offline.setContent(await p.evaluate(()=>offlineCourseDocument(marineBiologyCourse)));
  assert.equal(await offline.locator('.marine-photo img').count(),8);
  await offline.locator('.marine-photo img').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode())));
  assert.ok(await offline.locator('.marine-photo').evaluateAll(ns=>ns.every(n=>n.getBoundingClientRect().right<=321)));
  assert.deepEqual(errors,[]);
  console.log('8 photos et réponses à 320 px en mode avion, 8 photos décodées dans la copie autonome.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
