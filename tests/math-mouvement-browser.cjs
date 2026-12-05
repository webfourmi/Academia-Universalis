const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const c=await browser.newContext(devices['Pixel 7']);
  await c.addInitScript(()=>{if(!localStorage.au)localStorage.au=JSON.stringify({
   notes:{'math:math-a1-13':'Ancienne annotation sur la projection'},done:{'math-math-a1-13':true},hours:6
  });});
  const p=await c.newPage(),errors=[];
  p.on('pageerror',err=>errors.push(err.message));
  await p.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await p.waitForFunction(()=>navigator.serviceWorker.controller);
  async function open(){
   await p.evaluate(()=>showMath('math-a1-13'));
   assert.equal(await p.locator('#math-lesson-note').inputValue(),'Ancienne annotation sur la projection');
   await p.getByRole('button',{name:/Dossier : Vecteurs/}).click();
  }
  await open();
  await p.getByRole('heading',{name:/Vecteurs, trigonométrie/}).waitFor();
  await p.getByLabel('Écart h (s)').selectOption('-0.1');
  assert.match(await p.locator('#mouv-h-result').innerText(),/11,8 m\/s/);
  await p.getByLabel('Écart h (s)').selectOption('0.1');
  assert.match(await p.locator('#mouv-h-result').innerText(),/12,2 m\/s/);
  for(const [i,n] of [1,3,0,2,3,1].entries())
   await p.locator('#mouv-quiz fieldset').nth(i).locator('input').nth(n).check();
  await p.getByRole('button',{name:'Corriger le quiz'}).click();
  await p.getByText('6 / 6 réponses correctes.').waitFor();
  await p.getByText('Transfert à J+7',{exact:true}).click();
  const transfer=p.locator('#mouv-a03');
  assert.equal(await p.locator('[data-mouv-correction=a03] details').count(),0);
  await transfer.fill('Retour à A : déplacement nul. Le trajet fait 10 m.');
  await transfer.locator('xpath=following-sibling::button[1]').click();
  assert.equal(await p.locator('[data-mouv-correction=a03] details').evaluate(x=>x.open),false);
  await p.locator('[data-mouv-card=r01] summary').click();
  await p.locator('[data-mouv-card=r01] [data-mouv-rate=yes]').click();
  await c.setOffline(true);
  await p.reload();
  await open();
  await p.getByText('6 / 6 réponses correctes.').waitFor();
  assert.match(await transfer.inputValue(),/déplacement nul/);
  assert.match(await p.locator('[data-mouv-card=r01] [role=status]').textContent(),/Prochain rappel/);
  assert.equal(await p.evaluate(()=>S.done['math-math-a1-13']),true);
  assert.deepEqual(errors,[]);
  console.log('Dossier ouvert depuis l’ancien cours, puis quiz, transfert et rappel repris hors ligne.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
