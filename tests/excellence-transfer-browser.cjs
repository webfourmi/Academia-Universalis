const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const c=await browser.newContext(devices['Pixel 7']);const page=await c.newPage();
  const errors=[];page.on('pageerror',err=>errors.push(err.message));
  await page.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  const scope=await page.evaluate(()=>({
   keys:excellenceTransfers.map(r=>r[0]),
   valid:excellenceTransfers.every(r=>r[2].length>0&&r[3].length>50&&r[4].reduce((sum,x)=>sum+x[1],0)===20&&r[5].length>=2)
  }));
  assert.deepEqual(scope.keys,['histoire','philosophie','litterature','math','physique','psychologie','economie','logique','chinois','methode','informatique','ingenierie']);
  assert.ok(scope.valid);
  await page.evaluate(()=>showWrittenProjects());
  const card=page.locator('[data-excellence-transfer="economie"]');
  await card.locator(':scope > summary').click();
  assert.match(await card.textContent(),/96.*108.*112/s);
  assert.equal(await card.getByText('Corrigé argumenté').count(),0);
  await card.locator('textarea').fill('   ');
  await card.getByRole('button',{name:'Enregistrer ma tentative'}).click();
  assert.match(await card.locator('[data-excellence-status]').textContent(),/Écris ton raisonnement/);
  assert.equal(await card.getByText('Corrigé argumenté').count(),0);
  await card.locator('textarea').fill('Sur un an, je compare 108 à 96.');
  await card.getByRole('button',{name:'Enregistrer ma tentative'}).click();
  await card.getByText('Corrigé argumenté',{exact:true}).click();
  assert.ok(await card.getByText(/12,5 %.*3,57 %/).isVisible());
  await card.locator('textarea').fill('Brouillon révisé.');
  await card.getByRole('button',{name:'Enregistrer ma tentative'}).click();
  await c.setOffline(true);
  await page.reload();
  await page.evaluate(()=>showWrittenProjects());
  await card.locator(':scope > summary').click();
  assert.equal(await card.locator('textarea').inputValue(),'Brouillon révisé.');
  assert.equal(await card.locator('[data-excellence-feedback] details').evaluate(el=>el.open),false);
  assert.equal(await page.evaluate(()=>S.notes['synthese:v064-transfert-economie:tentative']),'Sur un an, je compare 108 à 96.');
  assert.equal(await page.locator('#project-informatique-annuel-examen').count(),1);
  assert.deepEqual(errors,[]);
  console.log('12 nouveaux dossiers, barèmes sur 20, rapports distincts, correction différée et conservation hors ligne : OK.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
