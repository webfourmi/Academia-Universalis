const {chromium,devices}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});try{
 const p=await b.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:320,height:780}});
 const errors=[];p.on('pageerror',err=>errors.push(err.message));
 await p.goto(process.env.CAMPUS_URL);
 await p.waitForFunction(()=>navigator.serviceWorker.controller);
 for(const [id,n] of [['energie',6],['conservation-energie',6],['frottements-equilibre',5]]){
  await p.evaluate(id=>spaceLesson('physique',id),id);
  for(const i of [1,2,0]){
   const btn=p.locator('[data-power-choice="'+i+'"]');
   await btn.click({timeout:4000});
   assert.equal(await btn.getAttribute('aria-pressed'),'true');
   await p.locator('.power-step').evaluateAll(ns=>ns.forEach(n=>n.open=true));
   assert.equal(await p.locator('[data-power-question]:visible').count(),i===2?6:0);
   assert.equal(await p.locator('.power-extra[open]').count(),i?5:0);
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=321));
  }
  await p.context().setOffline(true);
  await p.reload();
  await p.evaluate(id=>spaceLesson('physique',id),id);
  assert.equal(await p.locator('.power-step').count(),6);
  assert.equal(await p.locator('.power-figure svg').count(),n);
 }
 assert.deepEqual(errors,[]);
 console.log('Mécanique · trois parcours sur 320 px et relecture hors connexion.');
}finally{await b.close()}})().catch(error=>{console.error(error);process.exitCode=1;});
