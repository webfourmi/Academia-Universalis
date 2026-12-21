const {chromium,devices}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const p=await browser.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:320,height:780}});
  p.setDefaultTimeout(4500);
  const errors=[],requests=[];
  p.on('pageerror',err=>errors.push(err.message));
  p.on('request',req=>{if(/youtube|ytimg|googlevideo/.test(req.url()))requests.push(req.url());});
  await p.goto(process.env.CAMPUS_URL);
  await p.waitForFunction(()=>navigator.serviceWorker.controller);
  const open=async()=>{
   await p.evaluate(()=>go(11));
   await p.locator('[data-space="Vidéothèque"]').click();
   await p.locator('#video-count').waitFor();
  };
  await open();
  const cards=p.locator('.au-video-grid article');
  const fit=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=321));
  await fit();
  assert.equal(await cards.count(),40);
  const urls=await p.locator('.au-video-grid a.au-video-link').evaluateAll(ns=>ns.map(n=>[n.href,n.target,n.rel]));
  assert.equal(urls.length,40);
  assert.ok(urls.every(([href,target,rel])=>href.startsWith('https://www.youtube.com/watch?v=')&&target==='_blank'&&rel.includes('noopener')));
  for(const [name,value] of [['subject','Biologie marine'],['studyYear','1'],['level','Recherche'],['lesson','ocean-monde-vivant']]){
   await p.locator('.au-video-filters [name="'+name+'"]').selectOption(value);
  }
  assert.equal(await cards.count(),1);
  const search=p.locator('.au-video-filters input');
  await search.fill('osmose');
  assert.equal(await cards.count(),0);
  await p.locator('.au-video-filters button').click();
  await search.fill('echanges');
  assert.equal(await cards.count(),1);
  await cards.locator('button').click();
  await p.locator('#marine-step-2').waitFor();
  await p.locator('.au-video[open] > summary').waitFor();
  await fit();
  assert.match(await p.locator('.au-video-link').getAttribute('href'),/1lpLErAX-MM&t=320s$/);
  await p.locator('.au-video-guide summary').click();
  assert.match(await p.locator('.au-video-guide details p').innerText(),/flux net/);
  await p.locator('.au-video button').click();
  assert.equal(await cards.count(),1);
  await p.locator('.au-video-filters button').click();
  const cycle=p.locator('.au-video-filters [name=cycle]');
  await cycle.selectOption('IV');assert.equal(await cards.count(),8);
  await cycle.selectOption('III');assert.equal(await cards.count(),8);
  await cycle.selectOption('II');assert.equal(await cards.count(),16);
  await p.locator('.au-video-filters [name=lesson]').selectOption('recifs-coralliens');
  assert.equal(await cards.count(),2);
  await cycle.selectOption('I');assert.equal(await cards.count(),8);
  await p.locator('.au-video-filters button').click();
  await p.context().setOffline(true);
  for(let n=0;n<40;n++){
   await cards.nth(n).locator('button').click();
   await p.locator('.power-step[open] .au-video[open] > summary').waitFor();
   const guide=p.locator('.power-step[open] .au-video[open]');
   assert.equal(await guide.locator('.au-video-link').getAttribute('href'),urls[n][0]);
   await guide.locator('.au-video-guide summary').click();
   assert.ok((await guide.locator('.au-video-guide details p').innerText()).length>40);
   await fit();
   await guide.locator('button').click();
  }
  await p.context().setOffline(true);await p.reload();
  await p.evaluate(()=>go(7));
  await p.locator('#charte-lecture button').click();
  assert.equal(await cards.count(),40);
  await p.evaluate(()=>changeCurriculum('biologie-marine'));
  await open();
  assert.equal(await cards.count(),40);
  const copy=await p.evaluate(()=>{
   const d=new DOMParser().parseFromString(offlineCourseDocument(marineBiologyCourse),'text/html');
   return [d.querySelectorAll('a.au-video-link').length,d.querySelectorAll('.au-video-guide details').length,d.querySelectorAll('iframe').length];
  });
  assert.deepEqual(copy,[40,40,0]);
  assert.deepEqual(requests,[]);assert.deepEqual(errors,[]);
  console.log('Vidéothèque · 40 allers-retours, filtres, fiches, quiz, liens externes et mode avion à 320 px.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
