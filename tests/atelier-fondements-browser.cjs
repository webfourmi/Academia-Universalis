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
  const answers=[[],[],[1],[1,3],[2],[1,3],[1]];
  for(let n=1;n<=6;n++){
   await p.evaluate(i=>showMath('fondements-'+i),n);
   await p.locator('[data-learning-section=laboratoire]>summary').click();
   const r=p.locator('[data-foundation-trial]');
   assert.ok(await r.evaluate(el=>el.scrollWidth<=el.clientWidth+1),n+' largeur');
   const hint=r.locator('[data-hint]');
   await hint.click();await hint.click();assert.ok(await hint.isDisabled());
   if(n===1){
    await r.locator('[data-step="2"]').click();
    assert.match(await r.locator('[role=status]').innerText(),/définir/);
    for(let i=0;i<4;i++)await r.locator('[data-step="'+i+'"]').click();
    assert.match(await r.locator('[role=status]').innerText(),/complète/);
   }else{
    await r.locator('[data-verify]').click();
    assert.match(await r.locator('[role=status]').innerText(),/Sélectionne/);
    for(const i of answers[n])await r.locator('input[value="'+i+'"]').check();
    await r.locator('[data-verify]').click();
    assert.match(await r.locator('[role=status]').innerText(),/^Exact/);
   }
   const first=await r.locator('legend').textContent();
   await r.locator('[data-next]').click();
   assert.notEqual(await r.locator('legend').textContent(),first);
   assert.equal(await r.locator('[data-clue]').textContent(),'');
   assert.equal(await r.locator('input:checked').count(),0);
   await p.evaluate(()=>jumpToStudySection('math-reasoning'));
   await p.locator('[data-math-jump]').filter({hasText:'Section '}).locator('..').filter({hasText:'Besoin'}).locator('a').first().click();
   assert.equal(await p.evaluate(()=>document.activeElement.id),'math-section-'+[0,2,2,4,3,3,4][n]);
   await p.evaluate(()=>jumpToStudySection('math-transfer'));
   await p.locator('p').filter({hasText:'Revoir la méthode de transfert'}).locator('a').click();
   assert.equal(await p.evaluate(()=>document.activeElement.id),'math-section-'+[0,2,2,4,4,3,4][n]);
  }
  await p.evaluate(()=>{auditSave({notes:{...S.notes,'synthese:math-cycle1-examen':'Ancienne copie'}});showMath('cycle-1');});
  const mock=p.locator('[data-foundation-mock]');
  await mock.locator('summary').first().click();
  await mock.locator('#foundation-copy').fill('Ma démonstration');
  await mock.getByRole('button',{name:'Enregistrer',exact:true}).click();
  await mock.locator('summary').last().click();
  for(const [i,v] of [3,3,3,3,3,5].entries())await mock.locator('[data-mark]').nth(i).selectOption(String(v));
  assert.match(await mock.locator('[data-total]').innerText(),/20 \/ 20/);
  await mock.locator('[data-mark]').first().selectOption('0');
  await p.reload();
  await p.evaluate(()=>showMath('cycle-1'));
  assert.equal(await mock.locator('#foundation-copy').inputValue(),'Ma démonstration');
  assert.match(await mock.locator('[data-total]').textContent(),/17 \/ 20/);
  await mock.locator('[data-official]').click();
  assert.equal(await p.locator('#project-math-cycle1-examen').inputValue(),'Ancienne copie');
  assert.deepEqual(errors,[]);
  console.log('Six ateliers hors ligne à 320 px, liens, indices, copie et note distinctes après rechargement.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
