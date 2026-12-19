const assert=require('node:assert/strict'),{chromium,devices}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const ctx=await browser.newContext({...devices['Pixel 7'],viewport:{width:320,height:780}});
  const p=await ctx.newPage(),errors=[];
  p.on('pageerror',err=>errors.push(err.message));
  p.setDefaultTimeout(4500);
  await p.goto(process.env.CAMPUS_URL);
  await p.waitForFunction(()=>navigator.serviceWorker.controller);
  const levels=['Essentiel','Universitaire','Recherche'];
  const {missing,counts}=await p.evaluate(()=>{
   const rows=libraryCatalog();
   return {missing:rows.filter(r=>!documentTiers.has(r.url)).map(r=>r.url),counts:documentLevels.map(label=>rows.filter(r=>r.readingLevel===label).length)};
  });
  assert.deepEqual(missing,[]);
  await p.evaluate(()=>go(5));
  const buttons=p.locator('.reading-filter button');
  for(const [i,label] of levels.entries()){
   await buttons.nth(i+1).click();
   assert.ok(counts[i]>0);
   assert.equal(await p.locator('#library-count').textContent(),counts[i]+' références sur '+counts.reduce((a,b)=>a+b));
   assert.ok(await p.locator('.library-record .reading-badge').evaluateAll(nodes=>nodes.length&&nodes.every(n=>n.textContent===nodes[0].textContent)));
   assert.equal(await p.locator('.library-record .reading-badge').first().textContent(),label);
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=321));
  }
  await p.locator('#library-next').click();
  await buttons.first().click();
  assert.match(await p.locator('#library-page').textContent(),/^Page 1 /);
  await p.locator('#library-search').fill('plankton');
  assert.ok(await p.locator('.library-record').count()>0);
  await p.locator('.library-record select').first().selectOption('saved');
  await p.locator('[data-shelf=saved]').click();
  assert.equal(await p.locator('.library-record').count(),1);
  await ctx.setOffline(true);
  await p.reload();
  // Simuler le catalogue antérieur, qui ne proposait aucune lecture intermédiaire.
  await p.evaluate(()=>{
   const lesson=marineBiologyCourse.lessons.find(l=>l.id==='plancton');
   const original=lesson.sources;
   try{
    lesson.sources=original.filter(s=>documentTier(s[3])!==1);
    spaceLesson('biologie-marine','plancton');
   }finally{lesson.sources=original;}
  });
  await p.locator('.quick-path button').nth(1).click();
  assert.match(await p.locator('[data-reading-note]').textContent(),/Aucune lecture classée « Universitaire »/);
  assert.equal(await p.locator('.reading-group').count(),2);
  await p.evaluate(()=>spaceLesson('biologie-marine','plancton'));
  assert.equal(await p.locator('.reading-group').count(),3);
  assert.match(await p.locator('[data-reading-tier="1"]').textContent(),/Plancton, la nouvelle frontière/);
  await p.evaluate(()=>spaceLesson('biologie-marine','ocean-monde-vivant'));
  const expected=await p.evaluate(()=>marineBiologyCourse.lessons.find(l=>l.id==='ocean-monde-vivant').sources.map(s=>[s[1],documentTier(s[3])]));
  for(const [i,[title,tier]] of expected.entries()){
   const ref=p.locator('#source-'+(i+1));
   assert.equal(await ref.getAttribute('value'),String(i+1));
   assert.equal(await ref.locator('a').textContent(),title);
   assert.equal(await ref.evaluate(n=>Number(n.closest('details').dataset.readingTier)),tier);
  }
  for(const i of [1,2,0]){
   await p.locator('.quick-path button').nth(i).click();
   assert.equal(await p.locator('.reading-group[open]').getAttribute('data-reading-tier'),String(i));
  }
  await p.evaluate(n=>jumpToStudySection('source-'+n),expected.findIndex(x=>x[1]===2)+1);
  assert.ok(await p.locator('[data-reading-tier="2"] li').first().isVisible());
  assert.equal(await p.locator('.quick-path button').first().getAttribute('aria-pressed'),'true');
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=321));
  assert.equal(await p.evaluate(()=>new DOMParser().parseFromString(offlineCourseDocument(marineBiologyCourse),'text/html').querySelectorAll('.reading-group li').length),await p.evaluate(()=>marineBiologyCourse.lessons.reduce((n,l)=>n+l.sources.length,0)));
  assert.equal(await p.evaluate(()=>new DOMParser().parseFromString(offlineCourseDocument(marineBiologyCourse),'text/html').querySelectorAll('.marine-document details').length),24);
  for(const id of await p.evaluate(()=>marineCycleOneIds)){
    await p.evaluate(id=>spaceLesson('biologie-marine',id),id);
    await p.locator('[data-learning-section="documents"] > summary').click();
    for(const level of [0,1,2]){
      await p.locator('.quick-path button').nth(level).click();
      const guide=p.locator('[data-reading-tier="'+level+'"] .marine-document');
      assert.equal(await guide.count(),1,id);
      await guide.locator('summary').click();
      assert.ok(await guide.locator('details p').isVisible(),id);
      assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=321),id);
    }
  }
  assert.deepEqual(errors,[]);
  console.log('Catalogue, favoris, parcours, renvois et références hors ligne à 320 px',counts);
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
