const {chromium,devices}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const p=await browser.newPage({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:320,height:780}});
  const errors=[];
  p.on('pageerror',err=>errors.push(err.message));
  await p.goto(process.env.CAMPUS_URL);
  await p.waitForFunction(()=>navigator.serviceWorker.controller);
  const ids=await p.evaluate(()=>physicsYearCycles[0].ids);
  for(const id of ids){
   await p.evaluate(id=>spaceLesson('physique',id),id);
   for(const i of [1,2,0]){
    const choice=p.locator('[data-power-choice="'+i+'"]');
    await choice.click({timeout:4000});
    assert.equal(await choice.getAttribute('aria-pressed'),'true');
    await p.locator('.power-step').evaluateAll(ns=>ns.forEach(n=>n.open=true));
    assert.equal(await p.locator('[data-power-question]:visible').count(),i===2?6:0);
    assert.equal(await p.locator('.power-extra[open]').count(),i?6:0);
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=321),id);
   }
   assert.equal(await p.locator('.power-figure svg[aria-label]').count(),4);
   const overflow=await p.locator('.power-figure svg text').evaluateAll(ns=>ns.filter(n=>{
    const b=n.getBBox();return b.x<0||b.x+b.width>360||b.y<0||b.y+b.height>180;
   }).map(n=>n.textContent));
   assert.deepEqual(overflow,[],id);
   await p.locator('[data-power-next="0"]').click();
   assert.ok(await p.locator('[data-power-step="1"] h3').isVisible(),id);
  }
  await p.context().setOffline(true);
  await p.reload();
  for(const id of ids){
   await p.evaluate(id=>spaceLesson('physique',id),id);
   assert.equal(await p.locator('.power-step').count(),6);
   assert.equal(await p.locator('.power-figure svg').count(),4);
  }
  const count=await p.evaluate(()=>{
   const c=firstYearCourses[3],pack=offlineCourseDocument({...c,lessons:c.lessons.slice(0,6)});
   return new DOMParser().parseFromString(pack,'text/html').querySelectorAll('figure.power-figure svg').length;
  });
  assert.equal(count,24);
  await p.evaluate(()=>openPhysicsYearExam(1));
  assert.equal(await p.locator('#project-physique-cycle1-examen').count(),1);
  assert.equal(await p.locator('#exam-second-physique-cycle1-examen').count(),1);
  assert.deepEqual(errors,[]);
  console.log('Cycle I · 24 SVG sur 320 px et dans la copie, 3 niveaux, examen hors connexion.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
