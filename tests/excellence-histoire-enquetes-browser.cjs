const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const c=await browser.newContext(devices['Pixel 7']);const page=await c.newPage(),errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  await page.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  const scope=await page.evaluate(()=>{
   const courses=[histoire,antiquite];
   return {count:courses.flatMap(c=>c.lessons).length,
    complete:courses.flatMap(c=>c.lessons.filter(l=>a1InquiryFor(c.key,l.id)?.length===8)).length,
    rows:Object.entries(historyProofReadings).flatMap(([course,items])=>Object.entries(items).map(([id,[title,text]])=>[course,id,title,text]))};
  });
  assert.equal(scope.count,36);
  assert.equal(scope.complete,36);
  assert.equal(scope.rows.length,8);
  assert.equal(Math.round((8/12)*1000)/10,66.7);
  assert.equal(Math.round((10/12)*1000)/10,83.3);
  assert.equal(18/90*100,20);
  assert.equal(12/24*100,50);
  for(const [course,id,title,text] of scope.rows){
   await page.evaluate(([course,id])=>spaceLesson(course,id),[course,id]);
   const heading=page.getByRole('heading',{name:title,exact:true});
   await heading.waitFor({state:'visible'});
   assert.ok((await heading.evaluate(h=>h.nextElementSibling.textContent)).includes(text.split(' ').slice(0,5).join(' ')),id);
   assert.equal(await heading.evaluate(h=>h.closest('aside').nextElementSibling.textContent),'Synthèse',id);
   assert.equal(await heading.evaluate(h=>h.closest('aside').nextElementSibling.id),
     await page.locator('.lesson-plan a[href^="#lesson-section-"]').last().getAttribute('href').then(anchor=>anchor.slice(1)),id);
   assert.equal(await page.locator('.lesson-plan').getByText(title,{exact:true}).count(),0,id);
  }
  await page.evaluate(()=>spaceLesson('histoire','qin-administration'));
  await page.evaluate(()=>jumpToStudySection('a1-inquiry-transfer'));
  await page.locator('#a1-inquiry-transfer textarea').fill('Ne pas compter les deux zones illisibles comme des décisions sans signature.');
  await page.locator('#a1-inquiry-transfer').getByRole('button',{name:'Enregistrer ma tentative'}).click();
  await c.setOffline(true);
  await page.reload();
  await page.evaluate(()=>spaceLesson('histoire','qin-administration'));
  await page.evaluate(()=>jumpToStudySection('a1-inquiry-transfer'));
  assert.ok(await page.getByRole('heading',{name:'Compter les signatures sans inventer les deux feuilles manquantes',exact:true}).isVisible());
  assert.match(await page.locator('#a1-inquiry-transfer textarea').inputValue(),/zones illisibles/);
  assert.deepEqual(errors,[]);
  console.log('Histoire : 36 enquêtes, huit exemples visibles et conservation d’une tentative hors connexion.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
