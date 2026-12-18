const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 const page=await context.newPage(),errors=[];
 page.on('pageerror',err=>errors.push(err.message));
 try{
  await page.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await page.evaluate(()=>{go(1);auditSave({notes:{...S.notes,'physique:mesures':'note préexistante'}})});
  const openFree=async()=>{
    await page.evaluate(()=>go(1));
    await page.locator('#view [data-campus-click="course|0|8"]').first().click();
    await page.locator('#view [data-lesson="0"]').click();
  };
  await openFree();
  assert.match(await page.locator('h2.reading-title').innerText(),/L’océan, un monde vivant/);
  const identity=await page.evaluate(()=>lessonProgressKey('biologie-marine','ocean-monde-vivant'));
  assert.equal(identity,'biologie-marine:ocean-monde-vivant');
  await page.locator('[data-learning-section=laboratoire]>summary').click();
  await page.locator('#marine-depth').evaluate(input=>{input.value='1000';input.dispatchEvent(new Event('input',{bubbles:true}))});
  assert.match(await page.locator('#marine-pressure-result').innerText(),/101 bars/);
  await page.locator('#marine-light').evaluate(input=>{input.value='30';input.dispatchEvent(new Event('input',{bubbles:true}))});
  await page.locator('#marine-nutrients').evaluate(input=>{input.value='70';input.dispatchEvent(new Event('input',{bubbles:true}))});
  assert.match(await page.locator('#marine-production-result').innerText(),/Production 30/);
  await page.locator('[data-learning-section=quiz]>summary').click();
  const answers=await page.evaluate(()=>marineBiologyCourse.lessons[0].quizItems.map(q=>q[2]));
  for(let i=0;i<answers.length;i++)await page.locator('#history-quiz input[name="marine-'+i+'"][value="'+answers[i]+'"]').check();
  await page.locator('#history-quiz button').first().click();
  assert.match(await page.locator('#quiz-result').innerText(),/20\/20/);
  await page.evaluate(()=>auditSave({history:{...S.history,'biologie-marine:ocean-monde-vivant':true},notes:{...S.notes,'biologie-marine:ocean-monde-vivant':'note marine'}}));
  await page.locator('#curriculum-mode').selectOption('biologie-marine');
  await page.locator('[data-curriculum-year="0"]').click();
  assert.equal(await page.locator('#view h3').filter({hasText:'Cycle 4'}).count(),1);
  assert.equal(await page.locator('#view [data-campus-click^="showEngineeringExam"]').count(),0);
  await page.locator('[data-curriculum-lesson="biologie-marine:ocean-monde-vivant"]').click();
  assert.match(await page.locator('#quiz-result').textContent(),/20\/20/);
  assert.equal(await page.locator('#history-notes').inputValue(),'note marine');
  assert.equal(await page.evaluate(()=>S.notes['physique:mesures']),'note préexistante');
  // Réception du lot 2–8 : les leçons partagent le même catalogue et moteur de quiz.
  for(const [id,field,value,resultPattern] of [
    ['cellule-marine','side','4',/S\/V 1,5/],
    ['origine-evolution','generations','3',/88,89/],
    ['plancton','retention','40',/1,28 %/],
    ['algues-plantes','attenuation','0.2',/13,53 %/],
    ['invertebres','rate','4',/240 particules\/h/],
    ['poissons-vertebres','matched','20',/100 individus/],
    ['reseaux-trophiques','transfer','15',/33,75 kJ/]
  ]){
    await page.evaluate(id=>{const target=locateLesson('biologie-marine',id);showLesson(target.course,target.index);},id);
    await page.locator('[data-learning-section=laboratoire]>summary').click();
    await page.locator('#marine-'+field).evaluate((input,value)=>{input.value=value;input.dispatchEvent(new Event('input',{bubbles:true}));},value);
    assert.match(await page.locator('#marine-model-result').innerText(),resultPattern);
    await page.locator('[data-learning-section=quiz]>summary').click();
    const correct=await page.evaluate(id=>locateLesson('biologie-marine',id).lesson.quizItems.map(q=>q[2]),id);
    for(let i=0;i<correct.length;i++)await page.locator('#history-quiz input[name="marine-'+i+'"][value="'+correct[i]+'"]').check();
    await page.locator('#history-quiz button').first().click();
    assert.match(await page.locator('#quiz-result').innerText(),/20\/20/);
  }
  await page.locator('#curriculum-mode').selectOption('mecatronique');
  await page.locator('[data-curriculum-year="0"]').click();
  assert.ok(await page.locator('[data-campus-click^="showEngineeringExam"]').count()>0);
  await page.locator('#curriculum-mode').selectOption('libre');
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  await context.setOffline(true);
  await page.reload();
  await openFree();
  assert.match(await page.locator('#quiz-result').textContent(),/20\/20/);
  assert.equal(await page.locator('#history-notes').inputValue(),'note marine');
  for(const id of ['cellule-marine','origine-evolution','plancton','algues-plantes','invertebres','poissons-vertebres','reseaux-trophiques']){
    await page.evaluate(id=>{const target=locateLesson('biologie-marine',id);showLesson(target.course,target.index);},id);
    assert.match(await page.locator('#quiz-result').textContent(),/20\/20/);
    assert.equal(await page.locator('#marine-model-result').count(),1);
  }
  assert.deepEqual(errors,[]);
  console.log('Biologie marine : mobile, double accès, quiz, modèles, persistance, parcours ingénieur et hors connexion.');
 }finally{await context.close();await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1});
