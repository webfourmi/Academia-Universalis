const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const c=await browser.newContext({viewport:{width:320,height:740},hasTouch:true,isMobile:true});
  const p=await c.newPage(),errors=[];
  p.setDefaultTimeout(15000);
  p.on('pageerror',err=>errors.push(err.message));
  await p.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await p.waitForFunction(()=>navigator.serviceWorker.controller);
  await c.setOffline(true);
  await p.reload();
  for(const [n,values,reading,key] of [
    [19,[3,-0.5],/Somme ≈ 0,75/,1],[20,[2,0],/est continue/,0],[21,[0],/indéfini/,2],
    [22,[8],/36 m²/,1],[23,[2],/Déplacement = -2 m/,0],[24,[20,0.2],/équilibre/,2]
  ]){
   await p.evaluate(i=>showMath('math-a1-'+String(i).padStart(2,'0')),n);
   await p.locator('[data-learning-section=laboratoire]>summary').click();
   const lab=p.locator('[data-calculus]'),trial=p.locator('[data-foundation-trial]');
   const start=await lab.locator('svg').innerHTML();
   for(const [i,v] of values.entries())await lab.locator('input').nth(i).fill(String(v));
   assert.match(await lab.getByRole('status').last().textContent(),reading);
   assert.notEqual(await lab.locator('svg').innerHTML(),start);
   await lab.locator('[data-reset-calculus]').click();
   assert.equal(await lab.locator('svg').innerHTML(),start);
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+3),'largeur du cours '+n);
   await trial.locator('[data-hint]').click();
   await trial.locator('[data-hint]').click();
   assert.ok(await trial.locator('[data-hint]').isDisabled());
   await trial.locator('input[value="'+key+'"]').check();
   await trial.locator('[data-verify]').click();
   assert.match(await trial.getByRole('status').textContent(),/^Exact/);
   const question=await trial.locator('legend').textContent();
   await trial.locator('[data-next]').click();
   assert.notEqual(await trial.locator('legend').textContent(),question);
   assert.equal(await trial.locator('input:checked').count(),0);
   await lab.locator('a').click();
   assert.ok(await p.evaluate(()=>document.activeElement.id.startsWith('math-section-')));
   for(const [target,label] of [['math-reasoning','Besoin d’un exemple'],['math-transfer','Revoir la méthode de transfert']]){
    await p.evaluate(id=>jumpToStudySection(id),target);
    const link=p.locator('p').filter({hasText:label}).locator('a').first();
    const id=(await link.getAttribute('href')).slice(1);
    await link.click();
    assert.equal(await p.evaluate(()=>document.activeElement.id),id);
   }
  }
  await p.evaluate(()=>{auditSave({notes:{...S.notes,'synthese:math-cycle4-examen':'Examen conservé','math-geometrie-blanc-v1':'Cycle III'}});showMath('accueil');});
  const mock=p.locator('[data-calculus-mock]');
  await mock.locator('summary').first().click();
  await mock.locator('#calculus-copy').fill('La vitesse change de signe.');
  await mock.getByRole('button',{name:'Enregistrer',exact:true}).click();
  await mock.locator('summary').last().click();
  for(const [i,v] of [3,0,3,4,4,3].entries())await mock.locator('[data-mark]').nth(i).selectOption(String(v));
  await p.reload();
  await p.evaluate(()=>showMath('accueil'));
  assert.equal(await mock.locator('#calculus-copy').inputValue(),'La vitesse change de signe.');
  assert.match(await mock.locator('[data-total]').textContent(),/17 \/ 20/);
  assert.equal(await p.evaluate(()=>S.notes['math-geometrie-blanc-v1']),'Cycle III');
  await mock.locator('[data-official]').click();
  assert.equal(await p.locator('#project-math-cycle4-examen').inputValue(),'Examen conservé');
  assert.deepEqual(errors,[]);
  console.log('Six figures, indices, exercices, liens et blanc hors connexion à 320 pixels vérifiés.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
