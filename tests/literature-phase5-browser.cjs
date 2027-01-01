'use strict';
const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const context=await browser.newContext(devices['Pixel 7']);
  const page=await context.newPage(),errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  await page.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  await context.setOffline(true);
  await page.reload();
  const ids=await page.evaluate(()=>litterature.filter(l=>l.literaturePhase5).map(l=>l.id));
  assert.equal(ids.length,25);
  for(const id of ids){
   await page.evaluate(id=>spaceLesson('litterature',id,'lesson-reading'),id);
   const fig=page.locator('figure.literature-study-figure');
   assert.equal(await fig.count(),1,id);
   assert.ok(await fig.isVisible(),id);
   assert.ok(await fig.locator('figcaption').textContent(),id);
   assert.ok(await fig.locator('ol').count()>=2,id);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+3),id);
   const previous=await fig.evaluate(f=>{
    let p=f.previousElementSibling;
    // Le moteur insère les commandes de passage après le paragraphe annotable.
    if(p?.matches('details.passage-tools'))p=p.previousElementSibling;
    return !!p?.matches('p[data-lesson-paragraph],.a1-textual-example');
   });
   assert.ok(previous,id);
  }
  assert.deepEqual(errors,[]);
  console.log('25 figures de lecture visibles hors connexion sur écran mobile émulé.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
