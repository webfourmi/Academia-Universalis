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
  const chapters=await page.evaluate(()=>({
   physique:physicsYearCycles[5].ids,
   'genie-mecanique':curricula.mecatronique.years[0].semesters[1]
    .flatMap(([, , references])=>references.filter(reference=>reference.startsWith('genie-mecanique:')))
    .map(reference=>reference.split(':')[1])
  }));
  assert.equal(chapters.physique.length,6);
  assert.equal(chapters['genie-mecanique'].length,4);
  await page.evaluate(()=>showCourse(campusCatalog().find(course=>course.key==='physique')));
  assert.match(await page.locator('#view').textContent(),/Aux frontières de la physique/);
  await page.evaluate(()=>{changeCurriculum('mecatronique');openCurriculumYear(0);});
  const semester=page.locator('.curriculum-semester').nth(1);
  assert.equal(await semester.locator('[data-curriculum-lesson^="genie-mecanique:"]').count(),4);
  await semester.locator('[data-curriculum-lesson="genie-mecanique:transmissions"]').click();
  assert.match(await page.locator('.reading-title').textContent(),/liaisons, axes, roulements et engrenages/i);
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
    const count=await application.count()?3:4;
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
  for(const [course,id,caption] of [
   ['physique','limites-classique','Comparaison de deux durées'],
   ['genie-mecanique','transmissions','Réducteur à deux étages'],
   ['genie-mecanique','axes-roulements','Axe de portée 100 mm'],
   ['genie-mecanique','statique-flexion','Moment fléchissant pour une charge fixe']
  ]){
   await open(course,id);
   const table=page.getByRole('region',{name:new RegExp(caption)});
   assert.equal(await table.getByRole('table').count(),1,id);
   assert.ok(await table.getByRole('row').count()>=3,id);
  }
  for(const [lesson,id] of [
   ['transmissions','transmissions'],['axes-roulements','reactions-appuis'],
   ['moteurs-et-point-de-service','dimensionnement-traction'],['statique-flexion','statique-flexion']
  ]){
   await open('genie-mecanique',lesson);
   await page.evaluate(()=>jumpToStudySection('lesson-labs'));
   const laboratory=page.locator('.engineering-lab-inline');
   await laboratory.locator(':scope > summary').click();
   const panel=laboratory.locator('#engineering-lab-'+id);
   assert.ok(await panel.isVisible(),id);
   const results=panel.locator('[data-engineering-results]');
   const before=await results.textContent();
   const parameter=panel.locator('form input[type=number]').first();
   const {min,max,value}=await parameter.evaluate(input=>({min:input.min,max:input.max,value:input.value}));
   await parameter.fill(value===min?max:min);
   await panel.getByRole('button',{name:'Recalculer'}).click();
   assert.match(await panel.locator('[data-lab-status]').textContent(),/Résultats calculés/,id);
   assert.notEqual(await results.textContent(),before,id);
   for(const name of ['hypothesis','prediction','observations','conclusion']){
    await panel.locator(`[name=${name}]`).fill('Compte rendu fictif '+id+' · '+name);
   }
   await panel.getByRole('button',{name:'Enregistrer le compte rendu'}).click();
   assert.match(await panel.locator('[data-report-status]').textContent(),/Compte rendu enregistré/,id);
  }
  await context.setOffline(true);
  await page.reload();
  for(const [course,ids] of Object.entries(chapters)){
   for(const id of ids){
    await open(course,id);
    const count=await application.count()?3:4;
    assert.equal(await principal.locator('input:checked').count(),1,id);
    assert.match(await principal.locator('#quiz-result').textContent(),/Réponse correcte/,id);
    if(await application.count()){
     assert.equal(await application.locator('input:checked').count(),1,id);
     assert.match(await application.getByRole('status').textContent(),/Réponse correcte/,id);
    }
    assert.equal(await complement.locator('input:checked').count(),count,id);
    assert.match(await complement.getByRole('status').textContent(),new RegExp(count+' / '+count),id);
   }
  }
  await open('genie-mecanique','moteurs-et-point-de-service');
  await page.evaluate(()=>jumpToStudySection('lesson-labs'));
  const laboratory=page.locator('.engineering-lab-inline');
  await laboratory.locator(':scope > summary').click();
  await laboratory.locator('[data-report-history] summary').click();
  assert.match(await laboratory.locator('[data-report-history]').textContent(),/Compte rendu fictif dimensionnement-traction/);
  await open('genie-mecanique','axes-roulements');
  await page.evaluate(()=>jumpToStudySection('lesson-labs'));
  const reactionLab=page.locator('.engineering-lab-inline');
  await reactionLab.locator(':scope > summary').click();
  await reactionLab.locator('[data-report-history] summary').click();
  assert.match(await reactionLab.locator('[data-report-history]').innerText(),/Compte rendu fictif reactions-appuis/);
  const reactionPanel=reactionLab.locator('#engineering-lab-reactions-appuis');
  const field=name=>reactionPanel.locator(`input[name="${name}"]`);
  const resultRows=reactionPanel.locator('[data-engineering-results] dd');
  await field('L').fill('40');
  await field('F').fill('10');
  await field('position').fill('50');
  assert.deepEqual(await resultRows.allTextContents(),
    ['20 mm','5 N','5 N','-0,2 N·m','0,2 N·m','0 N','Les deux appuis poussent vers le haut']);
  const graph=reactionPanel.getByRole('img',{name:'Réaction A à 50 % de la portée : 5 N'});
  assert.ok(Math.abs(Number(await graph.locator('circle').getAttribute('cx'))-120.6667)<.001);
  await field('position').fill('100');
  assert.deepEqual(await resultRows.allTextContents(),
    ['40 mm','0 N','10 N','-0,4 N·m','0,4 N·m','0 N','Appui A sans effort de contact']);
  await field('position').fill('150');
  assert.deepEqual(await resultRows.allTextContents(),
    ['60 mm','-5 N','15 N','-0,6 N·m','0,6 N·m','0 N','Maintien vers le bas nécessaire en A']);
  assert.equal(await reactionPanel.getByRole('img',{name:'Réaction A à 150 % de la portée : -5 N'}).count(),1);
  await field('F').fill('0');
  assert.deepEqual(await resultRows.allTextContents(),
    ['60 mm','0 N','0 N','0 N·m','0 N·m','0 N','Aucun effort sur les appuis']);
  await field('position').fill('151');
  assert.equal(await resultRows.count(),0);
  await open('genie-mecanique','statique-flexion');
  await page.evaluate(()=>jumpToStudySection('lesson-labs'));
  const flexionLab=page.locator('.engineering-lab-inline');
  await flexionLab.locator(':scope > summary').click();
  await flexionLab.locator('[data-report-history] summary').click();
  assert.match(await flexionLab.locator('[data-report-history]').innerText(),/Compte rendu fictif statique-flexion/);
  const flexionPanel=flexionLab.locator('#engineering-lab-statique-flexion');
  const flexionField=name=>flexionPanel.locator(`input[name="${name}"]`);
  const flexionReadings=()=>flexionPanel.locator('[data-engineering-results] dd').allTextContents();
  assert.deepEqual(await flexionReadings(),['200 mm','7,2 N','4,8 N','200 mm','1,44 N·m','1,44 N·m']);
  await flexionField('cutPosition').fill('0');
  assert.deepEqual(await flexionReadings(),['200 mm','7,2 N','4,8 N','0 mm','0 N·m','1,44 N·m']);
  await flexionField('cutPosition').fill('70');
  assert.deepEqual(await flexionReadings(),['200 mm','7,2 N','4,8 N','350 mm','0,72 N·m','1,44 N·m']);
  const flexionGraph=flexionPanel.getByRole('img',{name:'Diagramme du moment fléchissant à la coupe de 350 mm : 0,72 N·m'});
  assert.ok(Math.abs(Number(await flexionGraph.locator('circle').getAttribute('cx'))-185.2)<.001);
  assert.ok(Math.abs(Number(await flexionGraph.locator('circle').getAttribute('cy'))-120)<.001);
  await flexionField('cutPosition').fill('100');
  assert.deepEqual(await flexionReadings(),['200 mm','7,2 N','4,8 N','500 mm','0 N·m','1,44 N·m']);
  await flexionField('loadPosition').fill('70');
  await flexionField('cutPosition').fill('70');
  assert.deepEqual(await flexionReadings(),['350 mm','3,6 N','8,4 N','350 mm','1,26 N·m','1,26 N·m']);
  await flexionField('loadPosition').fill('101');
  assert.deepEqual(await flexionReadings(),[]);
  assert.deepEqual(errors,[]);
  console.log('Physique VI et génie mécanique S2 : 10 lectures, 50 questions, quatre laboratoires ingénieur, réactions et flexion de la tablette, reprise hors connexion.');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
