const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const c=await browser.newContext(devices['Pixel 7']);
  await c.addInitScript(()=>{if(!localStorage.au)localStorage.au=JSON.stringify({
   notes:{'logique:premisses':'Mon annotation avant la reformulation'},hours:6,
   a1Inquiry:{'logique:premisses':{opening:{draft:'Il faut savoir si les places du bas sont occupées.'}}}
  });});
  const p=await c.newPage(),errors=[];
  p.on('pageerror',err=>errors.push(err.message));
  await p.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await p.waitForFunction(()=>navigator.serviceWorker.controller);
  async function open(){
   await p.evaluate(()=>go(1));
   await p.locator('#view').getByRole('button',{name:'Logique',exact:true}).click();
   await p.locator('section[aria-labelledby=logic-cycle-1] [data-lesson]').first().click();
  }
  await open();
  const opener=p.locator('#a1-inquiry-opening');
  const setup=opener.locator('[data-a1-inquiry-setup]');
  const question1=opener.getByText('1. Quel fait la personne donne-t-elle comme raison ?', {exact:true});
  const question2=opener.getByText('2. Que faudrait-il vérifier pour savoir si ouvrir plus longtemps serait utile ?', {exact:true});
  await question1.waitFor();await question2.waitFor();
  assert.match(await setup.textContent(),/Une bibliothèque ferme son étage.*prolonger les horaires au rez-de-chaussée/);
  const position=await opener.evaluate(el=>{
   const setup=el.querySelector('[data-a1-inquiry-setup]'),q=el.querySelector('.a1-inquiry-question'),form=el.querySelector('form');
   const after=(a,b)=>Boolean(a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING);
   return [after(setup,q),after(q,q.nextElementSibling),after(q.nextElementSibling,form)];
  });
  assert.deepEqual(position,[true,true,true]);
  assert.match(await opener.locator('textarea').inputValue(),/places du bas/);
  assert.equal(await opener.locator('[data-a1-inquiry-feedback] details').count(),0);
  const reading=p.locator('#lesson-reading');
  assert.match(await reading.innerText(),/contre-exemple/);
  assert.equal(await reading.getByRole('table').filter({hasText:'Hypothèse sur le besoin'}).count(),1);
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+3));

  await opener.getByRole('button',{name:'Mettre ma réponse à l’épreuve'}).click();
  await opener.getByRole('heading',{name:'Conclusion et limites'}).waitFor();
  await p.evaluate(()=>jumpToStudySection('lesson-exercise'));
  const exercise=p.locator('form.written-exercise');
  const correction=exercise.getByText('Lire le corrigé et relire ma réponse',{exact:true}).locator('..');
  assert.equal(await correction.getAttribute('hidden'),'');
  await exercise.locator('textarea[name=answer]').fill('La dépense dépasse les recettes prévues, mais on peut revoir un poste.');
  await exercise.getByRole('button',{name:'Enregistrer ma réponse'}).click();
  assert.equal(await correction.getAttribute('hidden'),null);
  await c.setOffline(true);
  await p.reload();
  await open();
  assert.match(await opener.locator('textarea').inputValue(),/places du bas/);
  assert.equal(await p.locator('#history-notes').inputValue(),'Mon annotation avant la reformulation');
  const html=await p.evaluate(()=>{
   const {course,lesson}=locateLesson('logique','premisses');
   return offlineCourseDocument({...course,lessons:[lesson]});
  });
  assert.match(html,/Une bibliothèque ferme son étage.*Quel fait la personne donne-t-elle comme raison.*Que faudrait-il vérifier/s);
  assert.deepEqual(errors,[]);
  console.log('Logique : situation avant les deux questions, brouillon et annotation retrouvés hors ligne.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
