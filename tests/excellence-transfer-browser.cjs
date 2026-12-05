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
  await page.evaluate(()=>{
   auditSave({notes:{...S.notes,
    'synthese:informatique-annuel-examen':'Ancienne copie',
    'synthese:informatique-annuel-examen-note-initiale':'13',
    'synthese:v064-transfert-methode':'Révision enregistrée avant la mise à jour',
    'synthese:v064-transfert-methode:tentative':'Version 1 : <b>ma propre réponse</b>'}});
   showWrittenProjects();
  });
  const card=page.locator('[data-excellence-transfer="economie"]');
  await card.locator(':scope > summary').click();
  assert.match(await card.textContent(),/96.*108.*112/s);
  assert.equal(await card.getByText('Corrigé argumenté').count(),0);
  assert.equal(await card.locator('[data-excellence-breakdown]').count(),0);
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
  for(const id of scope.keys.filter(id=>!['economie','methode'].includes(id))){
   const other=page.locator(`[data-excellence-transfer="${id}"]`);
   await other.locator(':scope > summary').click();
   assert.equal(await other.locator('[data-excellence-feedback] details').count(),0,id);
   await other.locator('textarea').fill(`Première copie hors ligne : ${id}`);
   await other.locator('[data-excellence-submit]').click();
   const summary=other.getByText('Corrigé argumenté',{exact:true});
   await summary.click();
   assert.ok(await other.getByRole('heading',{name:'Détail des points'}).isVisible(),id);
   await other.locator(':scope > summary').click();
  }
  await page.reload();
  await page.evaluate(()=>showWrittenProjects());
  await card.locator(':scope > summary').click();
  assert.equal(await card.locator('textarea').inputValue(),'Brouillon révisé.');
  assert.equal(await card.locator('[data-excellence-feedback] details').first().evaluate(el=>el.open),false);
  await card.getByText('Relire mon premier essai',{exact:true}).click();
  assert.equal(await card.locator('[data-excellence-first-copy]').textContent(),'Sur un an, je compare 108 à 96.');
  const old=page.locator('[data-excellence-transfer="methode"]');
  await old.locator(':scope > summary').click();
  assert.equal(await old.locator('textarea').inputValue(),'Révision enregistrée avant la mise à jour');
  await old.getByText('Relire mon premier essai',{exact:true}).click();
  assert.equal(await old.locator('[data-excellence-first-copy]').textContent(),'Version 1 : <b>ma propre réponse</b>');
  assert.equal(await old.locator('[data-excellence-first-copy] b').count(),0);
  const oldCopies=await page.evaluate(()=>[S.notes['synthese:informatique-annuel-examen'],S.notes['synthese:informatique-annuel-examen-note-initiale']]);
  assert.deepEqual(oldCopies,['Ancienne copie','13']);
  assert.equal(await page.evaluate(()=>S.notes['synthese:v064-transfert-economie:tentative']),'Sur un an, je compare 108 à 96.');
  assert.equal(await page.locator('#project-informatique-annuel-examen').count(),1);
  assert.deepEqual(errors,[]);
  console.log('12 nouveaux dossiers, barèmes sur 20, rapports distincts, correction différée et conservation hors ligne : OK.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
