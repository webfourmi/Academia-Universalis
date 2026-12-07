const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const context=await browser.newContext(devices['Pixel 7']);
  const page=await context.newPage(),errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  const designKey='conception-numerique';
  const scope=await page.evaluate(key=>({
   math:mathAnnualCycleLessons[2].slice(1).map(lesson=>lesson.id),
   design:allStudyCourses().find(course=>course.key===key).lessons.map(lesson=>lesson.id)
  }),designKey);
  assert.deepEqual(scope.math,['math-a1-14','math-a1-15','math-a1-16','math-a1-17','math-a1-18']);
  assert.deepEqual(scope.design,['chassis','cao-cotation','fabrication-coupon','reception-coupons']);

  const checkChoices=async(form,choices,button)=>{
   for(const [index,value] of choices.entries()){
    await form.getByRole('group').nth(index).getByRole('radio').nth(value).check();
   }
   await form.getByRole('button',{name:button,exact:true}).click();
  };
  const openMath=id=>page.evaluate(id=>{
   showMath(id);
   jumpToStudySection('math-main-quiz');
  },id);
  const openDesign=id=>page.evaluate(({key,id})=>{
   spaceLesson(key,id);
   jumpToStudySection('history-quiz');
  },{key:designKey,id});
  const noHorizontalOverflow=()=>page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+3);
  const mathMain=page.locator('#math-main-quiz'),mathExtra=page.locator('#math-quiz-complement');
  const principle=page.locator('#history-quiz'),designExtra=page.locator('#lesson-quiz-complement');

  await page.evaluate(()=>showMath('accueil'));
  assert.match(await page.locator('#view').textContent(),/Géométrie et algèbre linéaire/);
  for(const id of scope.math){
   await openMath(id);
   const answers=await page.evaluate(id=>({
    main:mathFoundationGuides[id].quiz.map(q=>q[4]),
    extra:mathFoundationQuizComplements[id].map(q=>q[4])
   }),id);
   assert.equal(answers.main.length,1,id);
   assert.equal(answers.extra.length,4,id);
   assert.ok(await noHorizontalOverflow(),id);
   assert.ok(await page.locator('#math-section-1').locator('..').locator(':scope > p').count()>0,id);
   await checkChoices(mathMain,answers.main,'Corriger le quiz');
   assert.match(await mathMain.locator('[data-math-quiz-score]').textContent(),/1 \/ 1 réponses correctes/,id);
   await checkChoices(mathExtra,answers.extra,'Corriger les questions complémentaires');
   assert.match(await mathExtra.locator('[data-math-quiz-score]').textContent(),/4 \/ 4 réponses correctes/,id);
  }
  await page.evaluate(()=>{changeCurriculum('mecatronique');openCurriculumYear(0);});
  await page.locator('[data-curriculum-lesson="conception-numerique:chassis"]').click();
  assert.match(await page.locator('.reading-title').textContent(),/châssis paramétrique/);
  for(const id of scope.design){
   await openDesign(id);
   const answers=await page.evaluate(({key,id})=>{
    const {lesson}=locateLesson(key,id);
    return {main:historyQuiz(lesson)[2],extra:lesson.quizComplement.map(q=>q[2])};
   },{key:designKey,id});
   assert.equal(await principle.locator('fieldset').count(),1,id);
   assert.equal(await designExtra.locator('fieldset').count(),4,id);
   assert.ok(await noHorizontalOverflow(),id);
   await checkChoices(principle,[answers.main],'Vérifier ma réponse');
   assert.match(await principle.locator('#quiz-result').textContent(),/Réponse correcte/,id);
   await checkChoices(designExtra,answers.extra,'Vérifier mes réponses');
   assert.match(await designExtra.getByRole('status').textContent(),/4 \/ 4/,id);
  }

  await openDesign('fabrication-coupon');
  await page.evaluate(()=>jumpToStudySection('lesson-labs'));
  const lab=page.locator('.engineering-lab-inline');
  await lab.locator(':scope > summary').click();
  const panel=lab.locator('#engineering-lab-tolerances');
  const results=panel.locator('[data-engineering-results]');
  assert.match(await results.textContent(),/0[,.]06/);
  assert.match(await results.textContent(),/à revoir/);
  await panel.getByLabel('Largeur de logement (mm)',{exact:true}).fill('10.25');
  await panel.getByRole('button',{name:'Recalculer'}).click();
  assert.match(await panel.locator('[data-lab-status]').textContent(),/Résultats calculés/);
  assert.match(await results.textContent(),/0[,.]11/);
  assert.match(await results.textContent(),/0[,.]39/);
  assert.match(await results.textContent(),/Critère du modèle satisfait/);

  await page.evaluate(()=>{changeCurriculum('libre');showMath('accueil');});
  await page.locator('[data-save-pack]').click();
  await page.getByText('Copie disponible hors connexion sur cet appareil.').waitFor();
  const packURL=await page.locator('[data-open-pack]').getAttribute('href');
  await context.setOffline(true);
  await page.reload();
  const copies=await page.evaluate(async({key,packURL})=>{
   const parse=html=>new DOMParser().parseFromString(html,'text/html');
   const count=article=>[...article.querySelectorAll('summary')].filter(s=>s.textContent==='Réponse').length;
   const articles=doc=>[...doc.querySelectorAll('article')];
   const response=await fetch(packURL);
   if(!response.ok)throw Error('Copie indisponible : '+response.status);
   const math=articles(parse(await response.text()));
   const course=glossaryCourses().find(course=>course.key===key);
   const design=articles(parse(offlineCourseDocument(course)));
   return {math:math.slice(12,18).map(count),design:design.map(count),diagrams:design.map(article=>article.querySelectorAll('table').length)};
  },{key:designKey,packURL});
  assert.deepEqual(copies.math,[6,5,5,5,5,5]);
  assert.deepEqual(copies.design,[5,5,5,5]);
  assert.ok(copies.diagrams[0]>0 && copies.diagrams[3]>0);

  for(const id of scope.math){
   await openMath(id);
   assert.equal(await mathMain.locator('input:checked').count(),1,id);
   assert.equal(await mathExtra.locator('input:checked').count(),4,id);
  }
  await page.evaluate(()=>changeCurriculum('mecatronique'));
  for(const id of scope.design){
   await openDesign(id);
   assert.equal(await principle.locator('input:checked').count(),1,id);
   assert.equal(await designExtra.locator('input:checked').count(),4,id);
  }
  assert.deepEqual(errors,[]);
  console.log('Mathématiques III et conception numérique : neuf chapitres, 45 réponses, laboratoire de tolérances, deux tableaux et copies hors connexion vérifiés.');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
