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
  const scope=await page.evaluate(()=>({
   math:mathAnnualCycleLessons[1].map(lesson=>lesson.id),
   physics:['puissance','moments','induction-rotation','champs-et-courant'],
   semesters:curricula.mecatronique.years[0].semesters.map(rows=>rows.flatMap(row=>row[2]))
  }));
  assert.equal(scope.math.length,6);
  assert.ok(scope.physics.every(id=>scope.semesters.flat().includes('physique:'+id)));

  const openMath=async id=>page.evaluate(id=>{
   showMath(id);
   jumpToStudySection('math-main-quiz');
  },id);
  const openPhysics=async id=>page.evaluate(id=>{
   spaceLesson('physique',id);
   jumpToStudySection('history-quiz');
  },id);
  const mathMain=page.locator('#math-main-quiz');
  const mathComplement=page.locator('#math-quiz-complement');
  const mathScore=form=>form.locator('[data-math-quiz-score]');
  const checkChoices=async(form,choices,button)=>{
   for(const [index,value] of choices.entries()){
    await form.getByRole('group').nth(index).getByRole('radio').nth(value).check();
   }
   await form.getByRole('button',{name:button,exact:true}).click();
  };
  await page.evaluate(()=>showMath('accueil'));
  assert.match(await page.locator('#view').textContent(),/Algèbre, fonctions et représentations/);
  for(const id of scope.math){
   await openMath(id);
   const {main,complement}=await page.evaluate(id=>({
    main:mathFoundationGuides[id].quiz.map(item=>item[4]),
    complement:mathFoundationQuizComplements[id].map(item=>item[4])
   }),id);
   assert.equal(main.length,1,id);
   assert.equal(complement.length,4,id);
   assert.ok(await page.locator('#math-section-1').locator('..').locator(':scope > p').count()>0,id);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+3),id);
   const link=mathComplement.getByRole('link').first();
   const anchor=(await link.getAttribute('href')).slice(1);
   await link.click();
   assert.equal(await page.evaluate(()=>document.activeElement.id),anchor,id);
   await page.evaluate(()=>jumpToStudySection('math-main-quiz'));
   await checkChoices(mathMain,main,'Corriger le quiz');
   assert.match(await mathScore(mathMain).textContent(),/1 \/ 1 réponses correctes/,id);
   await checkChoices(mathComplement,complement,'Corriger les questions complémentaires');
   assert.match(await mathScore(mathComplement).textContent(),/4 \/ 4 réponses correctes/,id);
   assert.equal(await mathComplement.locator('[data-math-quiz-feedback]').filter({hasText:/Correct\./}).count(),4,id);
  }

  await page.evaluate(()=>{changeCurriculum('mecatronique');openCurriculumYear(0);});
  await page.locator('[data-curriculum-lesson="physique:moments"]').click();
  assert.match(await page.locator('.reading-title').textContent(),/Forces et moments/);
  const physicsMain=page.locator('#history-quiz');
  const physicsComplement=page.locator('#lesson-quiz-complement');
  for(const id of scope.physics){
   await openPhysics(id);
   const {main,complement}=await page.evaluate(id=>{
    const {lesson}=locateLesson('physique',id);
    return {main:historyQuiz(lesson)[2],complement:lesson.quizComplement.map(item=>item[2])};
   },id);
   assert.equal(await physicsMain.locator('fieldset').count(),1,id);
   assert.equal(await physicsComplement.locator('fieldset').count(),4,id);
   await checkChoices(physicsMain,[main],'Vérifier ma réponse');
   assert.match(await physicsMain.locator('#quiz-result').textContent(),/Réponse correcte/,id);
   await checkChoices(physicsComplement,complement,'Vérifier mes réponses');
   assert.match(await physicsComplement.getByRole('status').textContent(),/4 \/ 4/,id);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+3),id);
  }
  for(const [lesson,id] of [['moments','moments'],['champs-et-courant','force-magnetique']]){
   await openPhysics(lesson);
   await page.evaluate(()=>jumpToStudySection('lesson-labs'));
   const lab=page.locator('.engineering-lab-inline');
   await lab.locator(':scope > summary').click();
   const panel=lab.locator('#engineering-lab-'+id);
   const results=panel.locator('[data-engineering-results]');
   const before=await results.textContent();
   const parameter=panel.locator('form input[type=number]').first();
   const {min,max,value}=await parameter.evaluate(input=>({min:input.min,max:input.max,value:input.value}));
   await parameter.fill(value===min?max:min);
   await panel.getByRole('button',{name:'Recalculer'}).click();
   assert.match(await panel.locator('[data-lab-status]').textContent(),/Résultats calculés/,id);
   assert.notEqual(await results.textContent(),before,id);
  }

  await page.evaluate(()=>{changeCurriculum('libre');showMath('accueil');});
  await page.locator('[data-save-pack]').click();
  await page.getByText('Copie disponible hors connexion sur cet appareil.').waitFor();
  const packURL=await page.locator('[data-open-pack]').getAttribute('href');
  const download=page.waitForEvent('download');
  await page.locator('[data-download-pack]').click();
  assert.equal((await download).suggestedFilename(),'academia-math.html');
  await context.setOffline(true);
  await page.reload();
  const exportResult=await page.evaluate(async({physicsIds,packURL})=>{
   const parse=html=>new DOMParser().parseFromString(html,'text/html');
   const answers=article=>[...article.querySelectorAll('summary')].filter(s=>s.textContent==='Réponse').length;
   const courses=glossaryCourses();
   const response=await fetch(packURL);
   if(!response.ok)throw Error('Copie indisponible : '+response.status);
   const math=parse(await response.text());
   const physicsCourse=courses.find(c=>c.key==='physique');
   const physics=parse(offlineCourseDocument({...physicsCourse,lessons:physicsIds.map(id=>physicsCourse.lessons.find(l=>l.id===id))}));
   const mathArticles=[...math.querySelectorAll('article')];
   return {
    mathCount:mathArticles.length,
    mathAnswers:mathArticles.map(answers),
    physicsAnswers:[...physics.querySelectorAll('article')].map(answers),
    mathLinks:[...math.querySelectorAll('article a[href^="#copie-"]')].every(a=>a.closest('article').querySelector(a.hash)),
    mathIdsUnique:new Set([...math.querySelectorAll('[id]')].map(el=>el.id)).size===math.querySelectorAll('[id]').length
   };
  },{physicsIds:scope.physics,packURL});
  assert.equal(exportResult.mathCount,36);
  assert.deepEqual(exportResult.mathAnswers.slice(0,13),[...Array(12).fill(5),6]);
  assert.ok(exportResult.mathAnswers.slice(13).every(count=>count>=1));
  assert.deepEqual(exportResult.physicsAnswers,Array(4).fill(5));
  assert.equal(exportResult.mathLinks,true);
  assert.equal(exportResult.mathIdsUnique,true);

  await page.evaluate(()=>changeCurriculum('mecatronique'));
  for(const id of scope.physics){
   await openPhysics(id);
   assert.equal(await physicsMain.locator('input:checked').count(),1,id);
   assert.equal(await physicsComplement.locator('input:checked').count(),4,id);
  }
  await page.evaluate(()=>changeCurriculum('libre'));
  for(const id of scope.math){
   await openMath(id);
   assert.equal(await mathMain.locator('input:checked').count(),1,id);
   assert.equal(await mathComplement.locator('input:checked').count(),4,id);
   assert.match(await mathScore(mathComplement).textContent(),/4 \/ 4 réponses correctes/,id);
  }
  assert.deepEqual(errors,[]);
  console.log('Mathématiques II et physique ingénieur : 10 leçons, 50 réponses, deux laboratoires et la copie des 36 leçons de mathématiques vérifiés.');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
