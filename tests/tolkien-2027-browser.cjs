const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const c=await browser.newContext({...devices['Pixel 7']});
  const p=await c.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));
  const openLiterature=async()=>{await p.evaluate(()=>go(1));await p.locator('#view').getByRole('button',{name:'Littérature',exact:true}).click();assert.equal(await p.locator('#history-progress').getAttribute('max'),'36');};
  await p.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await p.waitForFunction(()=>navigator.serviceWorker.controller);
  await openLiterature();
  await p.getByRole('button',{name:'Une année avec Tolkien',exact:true}).click();
  assert.equal(await p.locator('[data-tolkien-season]').count(),4);
  assert.equal(await p.locator('[data-tolkien-quiz]').count(),5);
  const q=p.locator('[data-tolkien-quiz]').first();
  await q.locator('input').nth(1).check();
  await q.getByRole('button',{name:'Vérifier'}).click();
  assert.match(await q.locator('[role=status]').innerText(),/Bonne réponse/);
  const progress=p.getByLabel('Lecture de La Chute d’Arthur');
  await progress.selectOption('reading');
  await p.getByRole('button',{name:'Ouvrir mon carnet Arthur'}).click();
  const notes=p.locator('#notebook-literature');
  assert.match(await notes.innerText(),/La Chute d’Arthur/);
  await notes.getByLabel('Impressions personnelles').fill('Le conflit entre la fidélité et le pouvoir.');
  await notes.locator('label').filter({hasText:'Impressions personnelles'}).getByRole('button',{name:'Enregistrer'}).click();
  await p.goBack();
  assert.equal(await p.getByLabel('Lecture de La Chute d’Arthur').inputValue(),'reading');
  await c.setOffline(true);
  await p.reload();await openLiterature();await p.getByRole('button',{name:'Une année avec Tolkien',exact:true}).click();
  assert.equal(await p.getByLabel('Lecture de La Chute d’Arthur').inputValue(),'reading');
  assert.equal(await p.locator('#view').evaluate(el=>el.scrollWidth<=el.clientWidth+2),true);
  await p.getByRole('button',{name:'Ouvrir mon carnet Arthur'}).click();
  assert.equal(await p.locator('#notebook-literature').getByLabel('Impressions personnelles').inputValue(),'Le conflit entre la fidélité et le pouvoir.');
  assert.deepEqual(errs,[]);
  console.log('Tolkien : accès mobile, quiz, carnet, retour et hors connexion vérifiés.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
