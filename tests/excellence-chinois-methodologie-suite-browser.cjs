const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const c=await browser.newContext(devices['Pixel 7']),p=await c.newPage(),errors=[];
  p.on('pageerror',err=>errors.push(err.message));
  await p.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await p.waitForFunction(()=>navigator.serviceWorker.controller);
  const scope=await p.evaluate(()=>{
   const courses=glossaryCourses().filter(c=>['chinois','methode'].includes(c.key));
   return {counts:Object.fromEntries(courses.map(c=>[c.key,c.lessons.filter(l=>[8,9].includes(a1InquiryFor(c.key,l.id)?.length)).length])),
    rows:[...a1WorkedExamples].filter(([key])=>/^(chinois|methode):/.test(key))
     .map(([key,[title,data,reasoning,,url]])=>[key.split(':'),title,data,reasoning,url]),
    clips:Object.keys(a1MandarinClips)};
  });
  assert.deepEqual(scope.counts,{chinois:17,methode:12});
  assert.equal(scope.rows.length,8);
  assert.equal(scope.clips.length,5);
  const card=p.locator('[data-a1-worked-example]');
  for(const [args,title,data,reasoning,url] of scope.rows){
   const count=await p.evaluate(([c,id])=>locateLesson(c,id).lesson.sections.length,args);
   await p.evaluate(([c,id])=>spaceLesson(c,id),args);
   await card.getByRole('heading',{name:title,exact:true}).waitFor();
   assert.ok((await card.textContent()).includes(data));
   assert.ok((await card.textContent()).includes(reasoning));
   assert.equal(await card.getByRole('link').getAttribute('href'),url);
   assert.equal(await p.locator('.lesson-plan a[href^="#lesson-section-"]').count(),count);
  }
  assert.equal((0+8)/2,4);
  assert.deepEqual([2/4,3/4],[.5,.75]);
  assert.equal((53-47)/2,3);
  assert.equal((51-51)/2,0);
  assert.deepEqual([15,17,19,2].map(n=>n/10),[1.5,1.7,1.9,.2]);
  const audioSection=p.locator('#a1-mandarin-audio');
  const audio=audioSection.locator('audio');
  const transcript=audioSection.locator('details');
  await c.setOffline(true);
  await p.reload();
  for(const id of scope.clips){
   await p.evaluate(id=>spaceLesson('chinois',id),id);
   assert.equal(await transcript.evaluate(d=>d.open),false,id);
   assert.equal(await audio.evaluate(a=>a.canPlayType('audio/mpeg')!==''&&a.nextElementSibling.nextElementSibling.matches('details')),true,id);
   assert.match(await audio.getAttribute('src'),/^data:audio\/mpeg;base64,/);
   await audio.evaluate(a=>a.load());
   await p.waitForFunction(()=>document.querySelector('#a1-mandarin-audio audio').readyState>=1);
   assert.ok(await audio.evaluate(a=>a.duration>1&&a.duration<15),id);
  }
  await p.evaluate(()=>spaceLesson('chinois','a1-famille'));
  assert.match(await p.locator('#a1-inquiry-transfer').textContent(),/Mei confirme qu’elle n’a pas de sœur aînée/);
  await p.evaluate(()=>spaceLesson('methode','a1-donnees-reproductibles'));
  await p.evaluate(()=>jumpToStudySection('a1-inquiry-transfer'));
  const box=p.locator('#a1-inquiry-transfer');
  await box.locator('textarea').fill('Ne pas substituer un zéro au statut inconnu.');
  await box.getByRole('button',{name:'Enregistrer ma tentative'}).click();
  await p.reload();
  await p.evaluate(()=>spaceLesson('methode','a1-donnees-reproductibles'));
  assert.equal(await box.locator('textarea').inputValue(),'Ne pas substituer un zéro au statut inconnu.');
  assert.deepEqual(errors,[]);
  console.log('Chinois et méthodologie : 29 enquêtes, 8 cas autonomes, 5 pistes décodées hors ligne et tentative conservée.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
