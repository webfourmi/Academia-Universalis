const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const ctx=await browser.newContext({...devices['Pixel 7'],viewport:{width:320,height:800}});
  const page=await ctx.newPage(),errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  await page.goto(process.env.CAMPUS_URL);
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  const open=ref=>page.evaluate(ref=>{
   const [key,id]=ref.split(':');
   if(key==='math')showMath(id);else spaceLesson(key,id);
  },ref);
  const bar=page.locator('.quick-path');
  const menu=page.locator('.quick-path-menu');
  for(const ref of ['histoire:evolution-humaine','math:fondements-1','math:math-a1-13','biologie-marine:ocean-monde-vivant','robotique:ouverture','physique:forces']){
   await open(ref);
   assert.equal(await bar.count(),1,ref);
   assert.equal(await menu.count(),1,ref);
   const main=page.locator('[data-path-choice]');
   const choices=bar.locator('button');
   assert.deepEqual(await choices.allTextContents(),['Essentiel','Universitaire','Recherche']);
   await menu.locator('summary').click();
   const base=await menu.locator('li:not([hidden])').count();
   assert.ok(base>0,ref);
   await menu.locator('summary').click();
   const target=page.locator('[data-learning-section=cours] .lesson-group-body').first();
   await target.evaluate(el=>window.scrollBy({top:el.getBoundingClientRect().top+450,behavior:'instant'}));
   for(const i of [1,2,0]){
    assert.equal(await main.nth(i).isDisabled(),await choices.nth(i).isDisabled(),ref);
    if(await choices.nth(i).isDisabled())continue;
    const pos=()=>menu.evaluate(el=>el.nextElementSibling.getBoundingClientRect().top);
    const before=await pos();
    await choices.nth(i).click({timeout:4000});
    assert.equal(await main.nth(i).getAttribute('aria-pressed'),'true',ref);
    assert.ok(Math.abs((await pos())-before)<4,ref+' stabilité');
    assert.ok(await menu.locator('li:not([hidden])').count()>=base);
   }
   await main.nth(1).click();
   assert.equal(await choices.nth(1).getAttribute('aria-pressed'),'true',ref);
   assert.ok(await choices.evaluateAll(bs=>bs.every(b=>b.scrollWidth<=b.clientWidth+1&&b.offsetHeight>=44)));
  }
  await ctx.setOffline(true);
  await page.reload();await open('histoire:evolution-humaine');
  assert.equal(await bar.locator('button[aria-pressed=true]').textContent(),'Universitaire');
  await menu.locator('summary').click();
  await menu.locator('li:not([hidden]) button').first().click();
  assert.equal(await page.evaluate(()=>document.activeElement.id),'lesson-reading');
  assert.deepEqual(errors,[]);
  console.log('Sélecteur rapide : synchronisation, position, activités et reprise hors ligne sur six leçons.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
