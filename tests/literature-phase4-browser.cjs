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
  const ids=await page.evaluate(()=>litterature.filter(l=>l.correctionAfterAttempt&&!l.literaturePhase5).map(l=>l.id));
  assert.equal(ids.length,11);
  for(const id of ids){
   await page.evaluate(id=>spaceLesson('litterature',id,'lesson-exercise'),id);
   assert.ok(await page.locator('#lesson-dossier p').count()>=2,id);
   assert.equal(await page.locator('#seminar-course-correction').count(),0,id);
   await page.locator('a[href="#lesson-dossier"][data-plan-link]').filter({hasText:'Retrouver les données'}).click();
   assert.equal(await page.evaluate(()=>document.activeElement.id),'lesson-dossier',id);
   await page.evaluate(()=>jumpToStudySection('lesson-exercise'));
   const form=page.locator('form.written-exercise');
   const correction=form.locator('details:has(#save-exercise-review)');
   assert.equal(await correction.evaluate(d=>d.hidden),true,id);
   await form.locator('textarea[name=answer]').fill('Lecture argumentée de '+id);
   await form.locator('#save-exercise').click();
   assert.equal(await correction.evaluate(d=>d.hidden),false,id);
   assert.match(await correction.textContent(),/Autre lecture recevable/);
   assert.equal(await page.locator('#seminar-course-guide li').count(),4,id);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+3),id);
  }
  await page.reload();
  for(const id of ids){
   await page.evaluate(id=>spaceLesson('litterature',id,'lesson-exercise'),id);
   assert.equal(await page.locator('form.written-exercise textarea[name=answer]').inputValue(),'Lecture argumentée de '+id);
   assert.equal(await page.locator('form.written-exercise details:has(#save-exercise-review)').evaluate(d=>d.hidden),false,id);
  }
  assert.deepEqual(errors,[]);
  console.log('Littérature A1 · 11 ateliers hors ligne, première réponse, correction et persistance après rechargement.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
