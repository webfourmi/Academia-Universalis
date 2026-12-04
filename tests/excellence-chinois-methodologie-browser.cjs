const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const c=await browser.newContext({...devices['Pixel 7']});
  const p=await c.newPage(),errors=[];
  p.on('pageerror',err=>errors.push(err.message));
  p.setDefaultTimeout(11000);
  await p.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await p.waitForFunction(()=>navigator.serviceWorker.controller);
  const exam='chinois-annee1-examen-v0640';
  const audio=p.getByLabel('Piste de l’épreuve annuelle, mandarin de synthèse');
  const box=p.locator('#project-'+exam).locator('xpath=ancestor::article');
  async function checkAudio(){
   assert.ok(await audio.isVisible());
   assert.equal(await audio.evaluate(a=>a.canPlayType('audio/mpeg')!==''),true);
   await audio.evaluate(a=>a.load());
   await p.waitForFunction(()=>document.querySelector('audio[aria-label^="Piste de l’épreuve"]').readyState>=1);
   const duration=await audio.evaluate(a=>a.duration);
   assert.ok(duration>5&&duration<7);
   assert.equal(await p.locator('#view').evaluate(el=>el.scrollWidth<=el.clientWidth+2),true);
  }
  const legacy='chinois-annee1-examen';
  await p.evaluate(id=>openA1WrittenProject(id),legacy);
  await p.locator('#project-'+legacy).fill('Copie du sujet historique de 10 h 30.');
  await p.locator('#project-'+legacy+' + div + button').click();
  await p.evaluate(id=>openA1WrittenProject(id),exam);
  await checkAudio();
  assert.equal(await box.getByText('Aujourd’hui à 16 h 30',{exact:false}).isVisible(),false);
  await p.locator('#project-'+exam).fill('Essai oral non noté, à comparer après écoute.');
  await p.locator('#project-'+exam+' + div + button').click();
  await c.setOffline(true);
  await p.reload();
  await p.evaluate(id=>openA1WrittenProject(id),exam);
  await checkAudio();
  assert.match(await p.locator('#project-'+exam+' + div').innerText(),/Essai oral non noté/);
  await p.evaluate(id=>openA1WrittenProject(id),legacy);
  assert.match(await p.locator('#project-'+legacy+' + div').innerText(),/Copie du sujet historique de 10 h 30/);
  const oldBox=p.locator('#project-'+legacy).locator('xpath=ancestor::article');
  assert.match(await oldBox.innerText(),/Jours, heures et rendez-vous/);
  assert.equal(await oldBox.locator('audio').count(),0);
  await p.evaluate(id=>openA1WrittenProject(id),exam);

  assert.equal(await box.getByText('Aujourd’hui à 16 h 30',{exact:false}).isVisible(),false);
  await p.evaluate(()=>spaceLesson('chinois','a1-aspect-le','lesson-reading'));
  assert.ok(await p.getByText('Former un contraste',{exact:true}).filter({visible:true}).count()>0);
  await p.evaluate(()=>spaceLesson('methode','verification','lesson-reading'));
  assert.ok(await p.getByText(/C ← B ← A/).first().isVisible());
  await p.evaluate(()=>openA1WrittenProject('methode-annee1-examen-v0640'));
  assert.ok(await p.getByText(/Le symbole ≥15 signifie/).isVisible());
  assert.deepEqual(errors,[]);
  console.log('Excellence phase 7 : lecteur et fiche annuelle mobile, audio décodable et brouillon restauré hors connexion.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
