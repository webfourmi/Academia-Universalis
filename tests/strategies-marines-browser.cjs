const assert=require('node:assert/strict'),{chromium,devices}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const p=await browser.newPage({...devices['Pixel 7'],viewport:{width:320,height:820}});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5000);
  await p.goto(process.env.CAMPUS_URL);await p.waitForFunction(()=>navigator.serviceWorker.controller);
  await p.context().setOffline(true);await p.reload();
  await p.locator('#curriculum-mode').selectOption('biologie-marine');
  await p.evaluate(()=>showCurriculum(0));
  const ids=await p.evaluate(()=>marineCycleThreeIds);
  assert.equal(await p.locator('[data-curriculum-lesson^="biologie-marine:"]').count(),24);
  for(const id of ids){
   await p.evaluate(id=>spaceLesson('biologie-marine',id),id);
   assert.equal(await p.locator('#marine-model-result').count(),1);
   assert.equal(await p.locator('.marine-document').count(),3);
   assert.equal(await p.locator('.power-figure').count(),3);
   await p.locator('[data-learning-section=quiz]>summary').click();
   const answers=await p.evaluate(id=>locateLesson('biologie-marine',id).lesson.quizItems.map(q=>q[2]),id);
   for(const [i,n] of answers.entries())await p.locator('#history-quiz input[name="marine-'+i+'"][value="'+n+'"]').check();
   await p.locator('#history-quiz button').first().click();
   assert.match(await p.locator('#quiz-result').innerText(),/20\/20/);
  }
  await p.evaluate(()=>showCurriculum(0));
  const id='biologie-marine-cycle3-examen';
  await p.locator('[data-a1-project="'+id+'"]').click();
  const exam=p.locator('[data-marine-exam="'+id+'"]');
  assert.equal(await exam.locator('[data-marine-correction]').count(),0);
  const choices=await p.evaluate(()=>marineCycleThreeExam.assessmentQuiz.map(q=>q[3]));
  for(const stage of ['first','revised']){
   const form=exam.locator('[data-marine-submission="'+stage+'"]');
   for(const [i,n] of choices.entries())await form.locator('fieldset').nth(i).locator('input').nth(n).check();
   await form.locator('[name=analysis]').fill('Analyse '+stage);await form.locator('[name=synthesis]').fill('Synthèse '+stage);
   await form.locator('button[type=submit]').click();
   const grade=exam.locator('[data-marine-grade="'+stage+'"]');
   await grade.locator('input').fill(stage==='first'?'8.5':'12');await grade.locator('button[type=submit]').click();
   assert.equal(await exam.locator('[data-marine-correction]').count(),1);
  }
  await p.reload();
  assert.deepEqual(await p.evaluate(()=>marineExamGradeSummary(S.notes,marineCycleThreeExam)),{first:16.5,revised:20});
  assert.equal(await p.evaluate(()=>S.notes[marineExamKey('first')]||''),'');
  assert.equal(await p.evaluate(()=>portfolioSnapshot().exams.find(x=>x.id===marineCycleThreeExam.id).grades.revised),20);
  assert.deepEqual(errors,[]);
  console.log('Cycle III · 24 accès, 40 réponses, 8 modèles et deux rendus indépendants hors ligne.');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
