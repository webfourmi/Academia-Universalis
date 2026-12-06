const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const c=await browser.newContext(devices['Pixel 7']);
  await c.addInitScript(()=>{if(!localStorage.au)localStorage.au=JSON.stringify({
   notes:{
    'math:math-a1-13':'Ancienne annotation sur la projection',
    'math-math-a1-13-seminaire':'Ancienne réponse sur la distance au segment',
    'math:vecteurs-trigonometrie-vitesse:annotation':'Note prise sur le dossier V0.64.8'
   },a1Inquiry:{'math:math-a1-13':{start:'2026-03-26',opening:{draft:'Ancienne comparaison des longueurs',attempt:'Ancienne comparaison des longueurs'}}},
   done:{'math-math-a1-13':true},lessonRevisions:{'math-math-a1-13':1},hours:6
  });});
  const p=await c.newPage(),errors=[];
  p.on('pageerror',err=>{errors.push(err.message);console.error(err);});
  await p.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await p.waitForFunction(()=>navigator.serviceWorker.controller);
  const oldChoice=await p.evaluate(()=>{
   const old=mathFoundationGuides['math-a1-13'].quiz.map(([, ,q,o,c,e])=>[q,o,c,e]);
   auditSave(quizAttemptFields(lessonQuizKey('math','math-a1-13'),old,old.map(item=>item[2])));
   const previousDossier=mathMouvementDossier.quiz.map(q=>[q.prompt,q.options,q.answer,q.explanation]);
   auditSave(quizAttemptFields(lessonQuizKey('math','vecteurs-trigonometrie-vitesse'),previousDossier,[0,3,0,2,3,1]));
   return old[0][0];
  });
  async function open(){
   await p.evaluate(()=>go(1));
   await p.locator('#view').getByRole('button',{name:'Mathématiques',exact:true}).click();
   assert.equal(await p.locator('[data-math-year-open="math-a1-13"]').count(),1);
   await p.locator('[data-math-year-open="math-a1-13"]').click();
  }
  await open();
  await p.getByRole('heading',{name:/Vecteurs, trigonométrie/}).waitFor();
  for(const kind of ['objectifs','cours','documents','exercices','laboratoire','quiz','travaux','recherche','annotations'])
   assert.equal(await p.locator('details.lesson-group[data-learning-section="'+kind+'"]').count(),1);
  const reading=p.locator('[data-learning-section=cours]');
  assert.match(await reading.innerText(),/120 m/);
  assert.equal(await reading.locator('figure svg[role=img]').count(),2);
  assert.equal(await reading.locator('math mfrac').count(),1);
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+3));
  assert.equal(await p.locator('#math-main-quiz fieldset').count(),6);
  assert.equal(await p.locator('#math-lesson-note').count(),0);
  assert.equal(await p.locator('#mouv-annotation').inputValue(),'Note prise sur le dossier V0.64.8');
  assert.match(await p.locator('[data-learning-path]').textContent(),/mise à jour depuis ta validation/);
  const opening=p.locator('#a1-inquiry-opening');
  assert.match(await opening.textContent(),/120 m parcourus à 30°/);
  assert.equal(await opening.locator('textarea').inputValue(),'');
  await opening.locator('textarea').fill('Je prédis exactement 60 m.');
  await opening.getByRole('button',{name:'Mettre ma réponse à l’épreuve'}).click();
  assert.match(await opening.locator('[data-a1-inquiry-feedback]').innerText(),/sin 30°/);
  assert.equal(await p.locator('[data-lesson-tutor]').count(),1);
  assert.match(await p.locator('[data-lesson-tutor] textarea').inputValue(),/Vecteurs, trigonométrie et vitesse instantanée/);
  await p.getByText('Laboratoire interactif',{exact:true}).click();
  await p.getByLabel('Écart h (s)').selectOption('-0.1');
  assert.match(await p.locator('#mouv-h-result').innerText(),/11,8 m\/s/);
  await p.getByLabel('Écart h (s)').selectOption('0.1');
  assert.match(await p.locator('#mouv-h-result').innerText(),/12,2 m\/s/);
  await p.locator('[data-learning-section=quiz] > summary').click();
  await p.getByText('5 / 6 réponses correctes.').waitFor();
  await p.getByRole('button',{name:'Refaire le quiz',exact:true}).click();
  for(const [i,n] of [1,3,0,2,3,1].entries())
   await p.locator('#math-main-quiz fieldset').nth(i).locator('input').nth(n).check();
  await p.getByRole('button',{name:'Corriger le quiz'}).click();
  await p.getByText('6 / 6 réponses correctes.').waitFor();
  await p.locator('[data-learning-section=exercices] > summary').click();
  await p.getByText('Transfert à J+7',{exact:true}).click();
  const transfer=p.locator('#mouv-a03');
  assert.equal(await p.locator('[data-mouv-correction=a03] details').count(),0);
  await transfer.fill('Retour à A : déplacement nul. Le trajet fait 10 m.');
  await transfer.locator('xpath=following-sibling::button[1]').click();
  assert.equal(await p.locator('[data-mouv-correction=a03] details').evaluate(x=>x.open),false);
  await p.locator('[data-learning-section=recherche] > summary').click();
  await p.locator('[data-mouv-card=r01] summary').click();
  await p.locator('[data-mouv-card=r01] [data-mouv-rate=yes]').click();
  await c.setOffline(true);
  await p.reload();
  await open();
  await p.locator('[data-learning-section=quiz] > summary').click();
  await p.getByText('6 / 6 réponses correctes.').waitFor();
  assert.match(await transfer.inputValue(),/déplacement nul/);
  assert.equal(await reading.locator('figure svg[role=img]').count(),2);
  assert.equal(await reading.locator('math mfrac').count(),1);
  assert.match(await p.locator('[data-mouv-card=r01] [role=status]').textContent(),/Prochain rappel/);
  await p.locator('[data-learning-section=archive] > summary').click();
  await p.getByRole('button',{name:'Ouvrir l’ancienne version'}).click();
  assert.equal(await p.locator('#math-lesson-note').inputValue(),'Ancienne annotation sur la projection');
  assert.equal(await opening.locator('textarea').inputValue(),'Ancienne comparaison des longueurs');
  assert.equal(await p.evaluate(()=>S.a1Inquiry['math:vecteurs-trigonometrie-vitesse'].opening.attempt),'Je prédis exactement 60 m.');
  assert.equal(await p.locator('#math-seminar').inputValue(),'Ancienne réponse sur la distance au segment');
  assert.ok((await p.locator('#math-main-quiz fieldset legend').first().textContent()).includes(oldChoice));
  assert.equal(await p.locator('#math-main-quiz input:checked').count(),1);
  assert.equal(await p.evaluate(()=>S.done['math-math-a1-13']),true);
  assert.equal(await p.evaluate(()=>S.lessonRevisions['math-math-a1-13']),1);
  // L’ancienne adresse du dossier ouvre désormais le même cours.
  await p.evaluate(()=>showMath('vecteurs-trigonometrie-vitesse'));
  await p.getByRole('heading',{name:/Vecteurs, trigonométrie/}).waitFor();
  assert.equal(await p.evaluate(()=>history.state.academia.route.space),'math-a1-13');
  const copy=await p.evaluate(()=>offlineCourseDocument({key:'math',title:'Mathématiques',lessons:mathFoundationLessons.filter(l=>l.id===mathMouvementLessonId)}));
  assert.ok(copy.includes('Un drone suit un segment de 120 m'));
  assert.ok(!copy.includes(oldChoice));
  assert.deepEqual(errors,[]);
  console.log('Présentation des cours conservée ; nouveaux et anciens quiz, réponses et révisions séparés hors ligne.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
