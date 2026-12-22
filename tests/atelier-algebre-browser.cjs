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
  for(const [n,value,reading,key] of [[7,3,/échoue/,1],[8,2,/exclues/,2],[9,2,/aucune/,0],[10,0,/120/,1],[11,210,/7π\/6/,2],[12,4,/retrouve/,0]]){
   await p.evaluate(i=>showMath('math-a1-'+String(i).padStart(2,'0')),n);
   await p.locator('[data-learning-section=laboratoire]>summary').click();
   const lab=p.locator('[data-algebra]'),trial=p.locator('[data-foundation-trial]');
   const start=await lab.locator('svg').innerHTML();
   await lab.locator('input').fill(String(value));
   assert.match(await lab.getByRole('status').last().textContent(),reading);
   assert.notEqual(await lab.locator('svg').innerHTML(),start);
   await lab.locator('[data-reset-model]').click();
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
   for(const [target,label] of [['math-reasoning','Besoin d’un exemple'],['math-transfer','Revoir la méthode de transfert']]){
    await p.evaluate(id=>jumpToStudySection(id),target);
    const link=p.locator('p').filter({hasText:label}).locator('a').first();
    const id=(await link.getAttribute('href')).slice(1);
    await link.click();
    assert.equal(await p.evaluate(()=>document.activeElement.id),id);
   }
  }
  await p.evaluate(()=>{auditSave({notes:{...S.notes,'synthese:math-cycle2-examen':'Examen conservé','math-fondements-blanc-v1':'Cycle I'}});showMath('accueil');});
  const mock=p.locator('[data-algebra-mock]');
  await mock.locator('summary').first().click();
  await mock.locator('#algebra-copy').fill('Le seuil est atteint.');
  await mock.getByRole('button',{name:'Enregistrer',exact:true}).click();
  await mock.locator('summary').last().click();
  for(const [i,v] of [3,0,4,3,4,3].entries())await mock.locator('[data-mark]').nth(i).selectOption(String(v));
  await p.reload();
  await p.evaluate(()=>showMath('accueil'));
  assert.equal(await mock.locator('#algebra-copy').inputValue(),'Le seuil est atteint.');
  assert.match(await mock.locator('[data-total]').textContent(),/17 \/ 20/);
  assert.equal(await p.evaluate(()=>S.notes['math-fondements-blanc-v1']),'Cycle I');
  await mock.locator('[data-official]').click();
  assert.equal(await p.locator('#project-math-cycle2-examen').inputValue(),'Examen conservé');
  assert.deepEqual(errors,[]);
  console.log('Six figures, indices, exercices, liens et blanc hors connexion à 320 pixels vérifiés.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
