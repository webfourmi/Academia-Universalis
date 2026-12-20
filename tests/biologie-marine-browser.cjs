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

  // La même épreuve est accessible dans le cursus et le catalogue général.
  const examId='biologie-marine-cycle1-examen';
  const base='synthese:'+examId;
  const examLink='[data-a1-project="'+examId+'"]';
  await page.evaluate(()=>{go(12);showCurriculum(0)});
  await page.locator(examLink).click();
  assert.equal(await page.locator('[data-marine-correction]').count(),0);
  assert.equal(await page.locator('[data-marine-submission="revised"]').count(),0);
  await page.setViewportSize({width:320,height:844});
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),'Examen à 320 px');
  await page.setViewportSize({width:390,height:844});
  const examAnswers=await page.evaluate(()=>marineCycleOneExam.assessmentQuiz.map(q=>q[3]));
  const submitExam=async(stage,choices)=>{
    const form=page.locator('[data-marine-exam="'+examId+'"] [data-marine-submission="'+stage+'"]');
    for(let i=0;i<choices.length;i++)await form.locator('input[name="marine-exam-'+stage+'-'+i+'"][value="'+choices[i]+'"]').check();
    await form.locator('[name=analysis]').fill('Analyse '+stage+' : comparaison et limites.');
    await form.locator('[name=synthesis]').fill('Synthèse '+stage+' : mécanismes, études et protocole.');
    await form.locator('button[type=submit]').click();
  };
  await submitExam('first',examAnswers.map((a,i)=>i===0?0:a));
  assert.match(await page.locator('[data-marine-qcm="first"]').innerText(),/7\/8/);
  assert.equal(await page.locator('[data-marine-correction]').count(),1);
  assert.equal(await page.locator('[data-marine-exam="biologie-marine-cycle1-examen"] [data-marine-submission="first"]').count(),0);
  await page.locator('[data-marine-grade="first"] input').fill('10.5');
  await page.locator('[data-marine-grade="first"] button[type=submit]').click();
  assert.match(await page.locator('[data-marine-qcm="first"]').innerText(),/17,5\/20/);
  const initialCopy=await page.evaluate(key=>S.notes[key],base);
  await page.locator('#curriculum-mode').selectOption('libre');
  await page.evaluate(()=>go(1));
  await page.locator('#view [data-campus-click="course|0|8"]').first().click();
  await page.locator(examLink).click();
  assert.match(await page.locator('[data-marine-qcm="first"]').innerText(),/17,5\/20/);
  await submitExam('revised',examAnswers);
  await page.locator('[data-marine-grade="revised"] input').fill('12');
  await page.locator('[data-marine-grade="revised"] button[type=submit]').click();
  assert.match(await page.locator('[data-marine-qcm="revised"]').innerText(),/20\/20/);
  assert.equal(await page.evaluate(key=>S.notes[key],base),initialCopy);
  assert.deepEqual(await page.evaluate(()=>marineExamGradeSummary(S.notes)),{first:17.5,revised:20});
  const examInPortfolio=await page.evaluate(id=>portfolioSnapshot().exams.find(row=>row.id===id),examId);
  assert.deepEqual(examInPortfolio.grades,{first:17.5,revised:20});
  await page.evaluate(()=>go(6));
  const copyCard=page.locator('[data-note-key="'+base+'"]');
  assert.equal(await copyCard.count(),1);
  assert.equal(await copyCard.locator('[data-edit-note]').count(),0);
  assert.equal(await page.locator('[data-note-key="physique:mesures"] [data-edit-note]').count(),1);
  const marineTab=page.getByRole('button',{name:'Biologie marine',exact:true});
  await marineTab.click();
  assert.ok(await copyCard.isVisible());
  assert.equal(await page.locator('[data-note-key="physique:mesures"]').isVisible(),false);
  await page.locator('#note-year').selectOption('1');
  await page.locator('#note-search').fill('Analyse first');
  assert.ok(await copyCard.isVisible());
  assert.equal(await page.locator('[data-note-key="'+base+'-note-initiale"]').isVisible(),false);
  await page.locator('#note-search').fill('');
  assert.ok(await page.locator('[data-note-key="'+base+'-note-initiale"]').isVisible());
  await copyCard.locator('[data-note-lesson]').click();
  assert.match(await page.locator('[data-marine-qcm="first"]').innerText(),/17,5\/20/);
  assert.match(await page.locator('[data-marine-qcm="revised"]').innerText(),/20\/20/);
  for(const [space,target] of [['Laboratoire','#marine-lab'],['Cabinet de recherche','#lesson-research']]){
    await page.evaluate(space=>showSpace(space),space);
    const group=page.locator('.au-campus-activities details').filter({has:page.locator('summary').filter({hasText:'Biologie marine'})});
    await group.locator('summary').click();
    await group.getByRole('button',{name:/L’océan, un monde vivant/}).click();
    assert.ok(await page.locator(target).isVisible(),space);
    await page.locator(target).evaluate(el=>{if(!el.getBoundingClientRect().height)throw Error('Ancre masquée')});
  }
  await page.evaluate(()=>showCampusSearch());
  await page.locator('#campus-search-type').selectOption('Ressource');
  await page.locator('#campus-query').fill('Compound-specific stable isotope analysis');
  assert.equal(await page.locator('#campus-search-results a[href*="10.3389/fevo.2022.951047"]').count(),1);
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

  await page.evaluate(()=>go(1));
  await page.locator('#view [data-campus-click="course|0|8"]').first().click();
  await page.locator(examLink).click();
  assert.match(await page.locator('[data-marine-qcm="first"]').innerText(),/17,5\/20/);
  assert.match(await page.locator('[data-marine-qcm="revised"]').innerText(),/20\/20/);
  assert.equal(await page.evaluate(key=>S.notes[key],base),initialCopy);
  assert.equal(await page.locator('[data-marine-correction]').count(),1);
  assert.deepEqual(errors,[]);

  console.log('Biologie marine : mobile, double accès, quiz, modèles, persistance, parcours ingénieur et hors connexion.');
 }finally{await context.close();await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1});
