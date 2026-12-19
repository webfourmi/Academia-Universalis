const {chromium,devices}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});try{
 const p=await b.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:320,height:780}});
 const errors=[];p.on('pageerror',err=>errors.push(err.message));
 await p.goto(process.env.CAMPUS_URL);
 await p.waitForFunction(()=>navigator.serviceWorker.controller);
 await p.evaluate(()=>spaceLesson('physique','moments'));
 for(let i of [1,2,0]){
  await p.locator('[data-power-choice="'+i+'"]').click({timeout:3000});
  assert.equal(await p.locator('[data-power-choice="'+i+'"]').getAttribute('aria-pressed'),'true');
 }
 await p.locator('.power-step').evaluateAll(ns=>ns.forEach(n=>n.open=true));
 assert.equal(await p.locator('.power-figure').count(),7);
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=321));
 await p.context().setOffline(true);await p.reload();await p.evaluate(()=>spaceLesson('physique','moments'));
 assert.equal(await p.locator('.power-step').count(),8);
 assert.deepEqual(errors,[]);
 console.log('Moments : trois parcours, sept schémas et huit séquences hors ligne.');
}finally{await b.close()}})().catch(error=>{console.error(error);process.exitCode=1;});
