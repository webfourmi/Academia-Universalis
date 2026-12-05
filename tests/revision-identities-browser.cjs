const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const old='math-foundations:fondements-1:recall:'+encodeURIComponent('Quel travail transforme une conjecture en théorème ?');
const id='math-foundations:fondements-1:item:conjecture-theoreme';
const previous={step:1,attempts:2,successes:1,streak:1,days:['2026-11-29','2026-12-01'],last:'2026-12-01',due:'2026-12-07',
 history:[{date:'2026-11-29',rating:'again'},{date:'2026-12-01',rating:'good'}]};
const backup=note=>({notes:{'math-fondements-1':note},done:{'math-fondements-1':true},hours:6,
 adaptiveStates:{[old]:previous},adaptiveSession:{version:1,created:'2026-12-01',mode:'free',minutes:15,queue:[old],cursor:0,answers:[]}});
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const c=await browser.newContext(devices['Pixel 7']);
  await c.addInitScript(saved=>{if(!localStorage.au)localStorage.au=JSON.stringify(saved);},backup('Note existante'));
  const p=await c.newPage(),errors=[];
  p.on('pageerror',error=>errors.push(error.message));
  await p.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await p.waitForFunction(()=>navigator.serviceWorker.controller);
  assert.deepEqual(await p.evaluate(key=>S.adaptiveStates[key],id),previous);
  assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.au)),backup('Note existante'));
  await c.setOffline(true);
  await p.reload();
  await p.evaluate(()=>showAdaptiveRevision());
  assert.equal(await p.getByRole('heading',{name:'Comment passe-t-on d’une conjecture à un théorème ?'}).count(),1);
  assert.deepEqual(await p.evaluate(key=>S.adaptiveStates[key],id),previous);
  await p.getByRole('button',{name:'Afficher la réponse'}).click();
  await p.getByRole('button',{name:'Bien compris'}).click();
  assert.equal(await p.evaluate(key=>S.adaptiveStates[key].attempts,id),3);
  assert.equal(await p.evaluate(()=>S.adaptiveSession.answers[0].id),id);
  await p.evaluate(()=>showBackup());
  p.once('dialog',dialog=>dialog.accept());
  await p.locator('input[data-campus-change="restore"]').setInputFiles({
   name:'ancienne-sauvegarde.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(backup('Note importée')))
  });
  await p.waitForFunction(()=>S.notes['math-fondements-1']==='Note importée');
  assert.deepEqual(await p.evaluate(key=>JSON.parse(localStorage.au).adaptiveStates[key],id),previous);
  assert.equal(await p.evaluate(()=>S.done['math-fondements-1']),true);
  assert.equal(await p.evaluate(()=>S.adaptiveSession.queue[0]),id);
  await p.evaluate(()=>showAdaptiveRevision());
  assert.equal(await p.getByRole('heading',{name:'Comment passe-t-on d’une conjecture à un théorème ?'}).count(),1);
  assert.deepEqual(errors,[]);
  console.log('Révisions : sauvegarde historique relue, échéance conservée, séance reprise et import vérifié hors ligne sur mobile.');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
