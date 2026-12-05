const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const c=await browser.newContext(devices['Pixel 7']);
  await c.addInitScript(()=>{if(!localStorage.au)localStorage.au=JSON.stringify({
   notes:{'math:fondements-3':'Ma note historique sur les ensembles'},done:{'math-fondements-3':true},hours:6,
   a1Inquiry:{'math:fondements-3':{opening:{draft:'Deux clés peuvent ouvrir le même casier.'}}}
  });});
  const p=await c.newPage(),errors=[];
  p.on('pageerror',err=>errors.push(err.message));
  await p.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await p.waitForFunction(()=>navigator.serviceWorker.controller);
  async function open(){
   await p.evaluate(()=>go(1));
   await p.locator('#view').getByRole('button',{name:'Mathématiques',exact:true}).click();
   await p.locator('#math-a1-c1 + ol [data-math-year-open=fondements-3]').click();
  }
  await open();
  const opener=p.locator('details[data-learning-section=avant-theorie]');
  assert.equal(await opener.locator(':scope > summary').textContent(),'Avant la théorie');
  const course=p.locator('details[data-learning-section=cours]');
  assert.equal(await course.locator('#a1-inquiry-opening').count(),0);
  assert.match(await course.getByRole('heading',{name:'Introduction et problématique'}).locator('xpath=following-sibling::p[1]').textContent(),/ensemble de départ.*ensemble d’arrivée/);
  const position=await opener.evaluate(el=>{
   const setup=el.querySelector('[data-a1-inquiry-setup]'),question=el.querySelector('.a1-inquiry-question'),form=el.querySelector('form');
   return [Boolean(setup.compareDocumentPosition(question)&Node.DOCUMENT_POSITION_FOLLOWING),
    Boolean(question.compareDocumentPosition(form)&Node.DOCUMENT_POSITION_FOLLOWING),
    Boolean(el.compareDocumentPosition(document.querySelector('[data-learning-section=cours]'))&Node.DOCUMENT_POSITION_FOLLOWING)];
  });
  assert.deepEqual(position,[true,true,true]);
  assert.match(await opener.locator('[data-a1-inquiry-setup]').textContent(),/a → 1, b → 1 et c → 2/);
  assert.match(await opener.locator('.a1-inquiry-question').textContent(),/retrouver une clé unique/);
  assert.equal(await opener.locator('[data-a1-inquiry-feedback] details').count(),0);
  assert.match(await opener.locator('textarea').inputValue(),/Deux clés/);
  await opener.getByRole('button',{name:'Mettre ma réponse à l’épreuve'}).click();
  await opener.getByRole('heading',{name:'Conclusion et limites'}).waitFor();
  await c.setOffline(true);
  await p.reload();
  await open();
  assert.match(await opener.locator('textarea').inputValue(),/Deux clés/);
  assert.equal(await p.locator('#math-lesson-note').inputValue(),'Ma note historique sur les ensembles');
  const copy=await p.evaluate(()=>{
   const html=offlineCourseDocument({key:'math',title:'Mathématiques',lessons:mathFoundationLessons.filter(l=>l.id==='fondements-3')});
   return new DOMParser().parseFromString(html,'text/html').querySelector('[aria-label="Avant la théorie"]').textContent;
  });
  assert.ok(copy.indexOf('trois casiers')<copy.indexOf('retrouver une clé unique'));
  assert.deepEqual(errors,[]);
  console.log('Ensembles : énoncé autonome hors de l’introduction, reprise du brouillon et du corrigé hors ligne.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
