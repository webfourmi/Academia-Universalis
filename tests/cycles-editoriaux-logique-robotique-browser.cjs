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
  const {chapters,logicCycleTwo}=await page.evaluate(()=>{
   const year=curricula.mecatronique.years[0];
   const appliedLogic=year.semesters[0].find(unit=>unit[0]==='Logique')[2]
    .map(reference=>reference.split(':')[1]).filter(id=>!logicCycleOneIds.includes(id));
   return {logicCycleTwo:logicCycleTwoIds,chapters:{
    logique:[...logicCycleTwoIds,...appliedLogic],
    robotique:year.projectLessons[0].map(reference=>reference.split(':')[1])
   }};
  });
  assert.equal(logicCycleTwo.length,6);
  assert.equal(chapters.logique.length,8);
  assert.equal(chapters.robotique.length,6);
  await page.evaluate(()=>showCourse(campusCatalog().find(course=>course.key==='logique')));
  assert.match(await page.locator('section[aria-labelledby="logic-cycle-2"]').textContent(),/Propositions et connecteurs/);
  await page.evaluate(()=>{changeCurriculum('mecatronique');openCurriculumYear(0);});
  const firstSemester=page.locator('.curriculum-semester').first();
  assert.equal(await firstSemester.locator('[data-curriculum-lesson^="robotique:"]').count(),6);
  await firstSemester.locator('[data-curriculum-lesson="robotique:architecture-interfaces"]').click();
  assert.match(await page.locator('.reading-title').textContent(),/Architecture|interfaces/i);
  const principal=page.locator('#history-quiz');
  const application=page.locator('#lesson-practice-quiz');
  const complement=page.locator('#lesson-quiz-complement');
  const open=async(course,id)=>{
   await page.evaluate(([key,lesson])=>spaceLesson(key,lesson),[course,id]);
   await page.evaluate(()=>jumpToStudySection('history-quiz'));
  };
  for(const [course,ids] of Object.entries(chapters)){
   for(const id of ids){
    await open(course,id);
    const count=logicCycleTwo.includes(id)?3:4;
    assert.equal(await complement.locator('fieldset').count(),count,id);
    const allQuestions=page.locator('#history-quiz fieldset,#lesson-practice-quiz fieldset,#lesson-quiz-complement fieldset');
    assert.equal(await allQuestions.count(),5,id);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+3),id);
    assert.deepEqual(await complement.locator('[data-complement-feedback]').allTextContents(),Array(count).fill(''),id);
    const firstLink=complement.getByRole('link').first();
    const target=(await firstLink.getAttribute('href')).slice(1);
    await firstLink.click();
    assert.equal(await page.evaluate(()=>document.activeElement.id),target,id);
    await page.evaluate(()=>jumpToStudySection('history-quiz'));
    const {mainAnswer,appliedAnswer,expected}=await page.evaluate(([key,id])=>{
     const {lesson}=locateLesson(key,id);
     return {mainAnswer:historyQuiz(lesson)[2],appliedAnswer:lesson.practiceQuiz?.[2],
      expected:lesson.quizComplement.map(item=>item[2])};
    },[course,id]);
    await principal.locator(`input[name=answer][value="${mainAnswer}"]`).check();
    await principal.getByRole('button',{name:'Vérifier ma réponse',exact:true}).click();
    assert.match(await principal.locator('#quiz-result').textContent(),/Réponse correcte/,id);
    if(appliedAnswer!==undefined){
     await application.locator(`input[name=practice-answer][value="${appliedAnswer}"]`).check();
     await application.getByRole('button',{name:'Vérifier cet exercice'}).click();
     assert.match(await application.getByRole('status').textContent(),/Réponse correcte/,id);
    }
    for(const [i,answer] of expected.entries()){
     await complement.locator(`input[name=complement-${i}][value="${answer}"]`).check();
    }
    await complement.getByRole('button',{name:'Vérifier mes réponses'}).click();
    assert.match(await complement.getByRole('status').textContent(),new RegExp(count+' / '+count),id);
    assert.equal(await complement.locator('[data-complement-feedback]').filter({hasText:/Réponse correcte/}).count(),count,id);
   }
   const exported=await page.evaluate(([key,references])=>{
    const current=glossaryCourses().find(course=>course.key===key);
    const html=offlineCourseDocument({...current,lessons:references.map(id=>current.lessons.find(lesson=>lesson.id===id))});
    const doc=new DOMParser().parseFromString(html,'text/html');
    return [...doc.querySelectorAll('article')].map(article=>[...article.querySelectorAll('summary')]
     .filter(summary=>summary.textContent==='Réponse').length);
   },[course,ids]);
   assert.deepEqual(exported,ids.map(()=>5),course);
  }
  await context.setOffline(true);
  await page.reload();
  for(const [course,ids] of Object.entries(chapters)){
   await open(course,ids[0]);
   const count=logicCycleTwo.includes(ids[0])?3:4;
   assert.equal(await principal.locator('input:checked').count(),1,course);
   assert.match(await principal.locator('#quiz-result').textContent(),/Réponse correcte/,course);
   if(logicCycleTwo.includes(ids[0])){
    assert.equal(await application.locator('input:checked').count(),1,course);
    assert.match(await application.getByRole('status').textContent(),/Réponse correcte/,course);
   }
   assert.equal(await complement.locator('input:checked').count(),count,course);
   assert.match(await complement.getByRole('status').textContent(),new RegExp(count+' / '+count),course);
  }
  assert.deepEqual(errors,[]);
  console.log('Logique et robotique AU-01 : 14 lectures, 70 questions dans les deux parcours et les copies, réponses reprises hors connexion.');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
