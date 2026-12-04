const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const context=await browser.newContext({...devices['Pixel 7']});
  const page=await context.newPage(),errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  page.setDefaultTimeout(11000);
  await page.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  const index=page.locator('#a1-programmes');
  async function open(key){
   await page.evaluate(()=>go(1));
   await index.locator('summary').click();
   await index.locator('[data-a1-course="'+key+'"]').click();
  }
  for(const key of ['philosophie','psychologie','economie','chinois','methode']){
   await open(key);
   const parts=page.locator('section[aria-labelledby^="annual-'+key+'-"]');
   assert.ok(await parts.count()>=2,key);
   assert.ok(await parts.locator('[data-lesson]').count()>=12,key);
   await parts.last().locator('[data-lesson]').last().click();
   assert.ok(await page.locator('#lesson-reading').isVisible(),key);
   assert.equal(await page.locator('#lesson-reading').evaluate(el=>el.scrollWidth<=el.clientWidth+2),true,key);
  }
  await open('math');
  const lateMath=await page.evaluate(()=>mathFoundationLessons.at(-1).id);
  await page.evaluate(id=>showMath(id),lateMath);
  assert.ok(await page.locator('[data-math-content]').isVisible());
  assert.equal(await page.locator('#view').evaluate(el=>el.scrollWidth<=el.clientWidth+2),true);
  await open('logique');
  assert.ok(await page.locator('section[aria-labelledby="logic-cycle-3"] [data-lesson]').count()>=6);
  await open('economie');
  const annual=page.locator('[data-a1-project*="ann"]').last();
  const project=await annual.getAttribute('data-a1-project');
  await annual.click();
  const save=field=>page.locator('#'+field+'-'+project+' + div + button').click();
  await page.locator('#project-'+project).fill('Distinguer comparaison et causalité.');
  await save('project');
  await page.locator('#exam-second-'+project).fill('21');
  await save('exam-second');
  assert.match(await page.locator('#exam-second-'+project+' + div + button + p').textContent(),/entre 0 et 20/);
  await page.locator('#exam-second-'+project).fill('15');
  await save('exam-second');
  await context.setOffline(true);
  await page.reload();
  await open('economie');
  await page.locator('[data-a1-project="'+project+'"]').click();
  assert.equal(await page.locator('#project-'+project+' + div').innerText(),'Distinguer comparaison et causalité.');
  assert.equal(await page.locator('#exam-second-'+project+' + div').innerText(),'15');
  await page.evaluate(()=>go(13));
  const results=page.getByText('Évaluations écrites des programmes annuels',{exact:true});
  await results.click();
  const resultRow=page.locator('[data-a1-project="'+project+'"]').locator('xpath=ancestor::tr');
  assert.match(await resultRow.textContent(),/15 \/ 20/);
  await page.evaluate(()=>openSubjectNotebook('Économie'));
  const notebook=page.locator('[data-note-key="synthese:'+project+'"]');
  assert.ok(await notebook.isVisible());
  await notebook.getByRole('button',{name:/Économie/}).click();
  assert.equal(await page.locator('#project-'+project+' + div').innerText(),'Distinguer comparaison et causalité.');
  await open('chinois');
  await page.evaluate(()=>spaceLesson('chinois','a1-questions','a1-mandarin-audio'));
  const player=page.locator('#a1-mandarin-audio audio');
  assert.equal(await player.count(),1);
  await page.getByRole('button',{name:'Écouter la piste incluse hors connexion'}).click();
  assert.match(await player.getAttribute('src'),/^data:audio\/mpeg;base64,/);
  assert.equal(await page.evaluate(async()=> (await fetch('docs/programmes-premiere-annee.html')).ok),true);
  assert.deepEqual(errors,[]);
  console.log('Programmes de première année : accès mobile, exercices remplis et évaluations hors connexion.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
