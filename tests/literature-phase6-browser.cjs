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
  await page.evaluate(()=>go(1));
  await page.locator('#view').getByRole('button',{name:'Littérature',exact:true}).click();
  await page.getByRole('button',{name:'Variante inédite · Cycle II',exact:true}).click();
  const variant='litterature-cycle2-examen-variante';
  assert.ok(await page.locator('#project-'+variant).isVisible());
  const ids=await page.evaluate(()=>writtenProjects.filter(p=>p.literaturePhase6).map(p=>p.id));
  assert.equal(ids.length,8);
  const save=async(sel,text)=>{
   await page.locator(sel).fill(text);
   await page.locator(sel+' + div + button').click();
  };
  for(const id of ids){
   await page.evaluate(id=>showWrittenProjects(id),id);
   const answer='#project-'+id,initial='#exam-first-'+id,second='#exam-second-'+id,revised='#exam-revised-'+id;
   const feedback=page.locator('[data-a1-exam-feedback="'+id+'"]');
   assert.match(await feedback.innerText(),/Enregistre une première tentative/);
   assert.equal(await feedback.locator('details').count(),0);
   await save(answer,'Première copie '+id);
   assert.equal(await feedback.locator('details').count(),1);
   await feedback.locator('summary').click();
   assert.match(await feedback.innerText(),/Révision :/);
   if(id===variant){
    await save(initial,'20.5');
    assert.match(await page.locator(initial+' + div + button + p').innerText(),/entre 0 et 20/);
   }
   await save(initial,'14');
   await save(revised,'Copie révisée '+id);
   await save(second,'17');
   // The variant and archived exam have separate identities and never overwrite one another.
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+3),id);
  }
  await context.setOffline(true);
  await page.reload();
  for(const id of ids){
   await page.evaluate(id=>showWrittenProjects(id),id);
   assert.equal(await page.locator('#project-'+id+' + div').innerText(),'Première copie '+id);
   assert.equal(await page.locator('#exam-first-'+id+' + div').innerText(),'14');
   assert.equal(await page.locator('#exam-revised-'+id+' + div').innerText(),'Copie révisée '+id);
   assert.equal(await page.locator('#exam-second-'+id+' + div').innerText(),'17');
   assert.equal(await page.locator('[data-a1-exam-feedback="'+id+'"] details').count(),1);
  }
  assert.deepEqual(errors,[]);
  console.log('8 évaluations : première tentative, corrigé conditionnel, deux notes distinctes, copies et variante retrouvées hors connexion.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
