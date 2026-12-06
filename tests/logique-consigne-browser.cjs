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
  async function open(lessonIndex=0){
   await p.evaluate(()=>go(1));
   await p.locator('#view').getByRole('button',{name:'Logique',exact:true}).click();
   await p.locator('section[aria-labelledby=logic-cycle-1] [data-lesson]').nth(lessonIndex).click();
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
  const principal=p.locator('#history-quiz');
  const complement=p.locator('#lesson-quiz-complement');
  const feedback=complement.locator('[data-complement-feedback]');
  async function openQuiz(){await p.evaluate(()=>jumpToStudySection('history-quiz'));}
  await openQuiz();
  await principal.locator('input[value="1"]').check();
  await principal.getByRole('button',{name:'Vérifier ma réponse'}).click();
  assert.match(await principal.locator('#quiz-result').textContent(),/Réponse correcte/);
  assert.deepEqual(await feedback.allTextContents(),['','','','']);
  await assertQuiz([0,1,2,1],'3 / 4',/Réponse attendue.*16 cartouches/);
  assert.equal(await p.evaluate(()=>currentQuizAttempts(
   lessonQuizKey('logique','premisses'),[historyQuiz(locateLesson('logique','premisses').lesson)]
  ).length),1);
  for(const [lessonIndex,answers] of [[1,[2,0,1,2]],[2,[0,1,2,0]]]){
   await open(lessonIndex);
   if(lessonIndex===1){
    assert.match(await reading.innerText(),/Dans un dossier d’archives.*fiche porte une date/s);
    assert.match(await reading.innerText(),/modus ponens.*affirmation du conséquent/s);
    assert.equal(await reading.getByRole('heading',{name:'Réutiliser le test',exact:true}).count(),1);
    const tableau=reading.getByRole('table').filter({hasText:'Situation du brouillon'});
    assert.match(await tableau.innerText(),/Conclusion P.*Fausse/s);
    await p.evaluate(()=>jumpToStudySection('lesson-exercise'));
    assert.equal(await correction.getAttribute('hidden'),'');
    await exercise.locator('textarea[name=answer]').fill('Un rapport est publié pour chaque vote. Le projet est rejeté.');
    await exercise.getByRole('button',{name:'Enregistrer ma réponse'}).click();
    assert.equal(await correction.getAttribute('hidden'),null);
    assert.match(await correction.textContent(),/seuls les projets adoptés donnent lieu à un rapport/);
   }else{
    assert.match(await reading.innerText(),/36 personnes sur 40.*échantillonnage stratifié/s);
    assert.match(await reading.innerText(),/80 % et 40 %.*deux tiers des répondants/s);
    assert.equal(await reading.getByRole('heading',{name:'Rédiger une conclusion à la mesure des preuves',exact:true}).count(),1);
    const tableau=reading.getByRole('table').filter({hasText:'Ce que l’on sait'});
    assert.match(await tableau.innerText(),/90 % des répondants/);
   }
   await openQuiz();
   assert.equal(await principal.locator('fieldset').count(),1);
   if(lessonIndex===2)assert.match(await principal.innerText(),/tous les étudiants.*uniquement des membres du club/);
   await assertQuiz(answers,'4 / 4',/Réponse correcte/);
  }
  async function assertQuiz(answers,score,lastFeedback){
   assert.equal(await complement.locator('fieldset').count(),4);
   for(const [i,answer] of answers.entries()){
    await complement.locator(`input[name=complement-${i}][value="${answer}"]`).check();
   }
   await complement.getByRole('button',{name:'Vérifier mes réponses'}).click();
   assert.ok((await complement.getByRole('status').textContent()).includes(score));
   assert.match(await feedback.last().textContent(),lastFeedback);
  }
  await c.setOffline(true);
  await p.reload();
  await open();
  assert.match(await opener.locator('textarea').inputValue(),/places du bas/);
  assert.equal(await p.locator('#history-notes').inputValue(),'Mon annotation avant la reformulation');
  await openQuiz();
  assert.match(await principal.locator('#quiz-result').textContent(),/Réponse correcte/);
  assert.match(await complement.getByRole('status').textContent(),/3 \/ 4/);
  assert.equal(await complement.locator('input:checked').count(),4);
  await complement.getByRole('button',{name:'Refaire le quiz'}).click();
  assert.equal(await complement.locator('input:checked').count(),0);
  assert.deepEqual(await feedback.allTextContents(),['','','','']);
  await assertQuiz([0,1,2,0],'4 / 4',/Réponse correcte/);
  const [html,historyHtml,validityHtml,inductionHtml]=await p.evaluate(()=>{
   const {course,lesson}=locateLesson('logique','premisses');
   const history=locateLesson('histoire','evolution-humaine');
   const validity=locateLesson('logique','validite');
   const induction=locateLesson('logique','induction');
   return [offlineCourseDocument({...course,lessons:[lesson]}),
    offlineCourseDocument({...history.course,lessons:[history.lesson]}),
    offlineCourseDocument({...validity.course,lessons:[validity.lesson]}),
    offlineCourseDocument({...induction.course,lessons:[induction.lesson]})];
  });
  assert.match(html,/Une bibliothèque ferme son étage.*Quel fait la personne donne-t-elle comme raison.*Que faudrait-il vérifier/s);
  assert.match(html,/20 cartouches.*Passage du cours/s);
  assert.equal((html.match(/<summary>Réponse<\/summary>/g)||[]).length,5);
  assert.equal((historyHtml.match(/<summary>Réponse<\/summary>/g)||[]).length,5);
  assert.match(historyHtml,/recouvrement des deux intervalles publiés.*281 000 à 349 000 ans.*254 000 à 318 000 ans/s);
  assert.equal((validityHtml.match(/<summary>Réponse<\/summary>/g)||[]).length,5);
  assert.match(validityHtml,/Réutiliser le test.*Situation du brouillon/s);
  assert.equal((inductionHtml.match(/<summary>Réponse<\/summary>/g)||[]).length,5);
  assert.match(inductionHtml,/non-réponse.*Quel changement traite en priorité.*uniquement des membres du club/s);
  await open(1);
  await openQuiz();
  assert.match(await complement.getByRole('status').textContent(),/4 \/ 4/);
  assert.match(await exercise.locator('textarea[name=answer]').inputValue(),/projet est rejeté/);
  assert.deepEqual(errors,[]);
  console.log('Logique : cinq questions dans chaque cours du cycle I, tentatives distinctes, reprise hors ligne et copies HTML vérifiées.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
