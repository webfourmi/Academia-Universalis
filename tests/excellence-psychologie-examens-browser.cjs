const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const c=await browser.newContext(devices['Pixel 7']);const page=await c.newPage(),errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  await page.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  await page.evaluate(()=>{
   auditSave({notes:{...S.notes,'synthese:psychologie-s2-examen':'Ancienne réponse : 12 sur 20.'}});
   showWrittenProjects();
  });
  const old=page.locator('article').filter({has:page.locator('#project-psychologie-s2-examen')});
  await old.locator('details > summary').first().click();
  assert.match(await old.textContent(),/12 anomalies sur 20.*Ancienne réponse/s);
  const novel=page.locator('article').filter({has:page.locator('#project-psychologie-s2-examen-v0640')});
  const feedback=novel.locator('[data-a1-exam-feedback]');
  await novel.locator('details > summary').first().click();
  assert.match(await novel.textContent(),/15 images avec cible et 25 sans cible/);
  assert.equal(await feedback.locator('details').count(),0);
  await novel.locator('#project-psychologie-s2-examen-v0640').fill('Ne pas employer le même dénominateur.');
  await novel.getByRole('button',{name:'Enregistrer',exact:true}).first().click();
  await feedback.getByText('Lire le plan indicatif',{exact:true}).click();
  assert.ok(await feedback.getByText(/9\/15 = 60 %.*10\/25 = 40 %/).isVisible());
  const annual=page.locator('article').filter({has:page.locator('#project-psychologie-annuel-examen-v0640')});
  assert.equal(await annual.locator('[data-a1-exam-feedback] details').count(),0);
  assert.match(await annual.textContent(),/31 élèves observés sur 36.*20 observés sur 30/);
  await c.setOffline(true);
  await page.reload();
  await page.evaluate(()=>showWrittenProjects());
  await novel.locator('details > summary').first().click();
  assert.equal(await feedback.locator('details').evaluate(d=>d.open),false);
  assert.match(await novel.textContent(),/Ne pas employer le même dénominateur/);
  assert.equal(await page.evaluate(()=>S.notes['synthese:psychologie-s2-examen']),'Ancienne réponse : 12 sur 20.');
  assert.deepEqual(errors,[]);
  console.log('Psychologie : anciennes et nouvelles copies distinctes, correction après sauvegarde, reprise hors ligne.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
