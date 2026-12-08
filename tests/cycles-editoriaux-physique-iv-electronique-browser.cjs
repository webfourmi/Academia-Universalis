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
   physique:physicsYearCycles[3].ids,
   electronique:curricula.mecatronique.years[0].semesters[1]
    .flatMap(([, , references])=>references.filter(reference=>reference.startsWith('electronique:')))
    .map(reference=>reference.split(':')[1])
  }));
  assert.equal(chapters.physique.length,6);
  assert.equal(chapters.electronique.length,5);
  await page.evaluate(()=>showCourse(campusCatalog().find(course=>course.key==='physique')));
  assert.match(await page.locator('#view').textContent(),/Vibrations, ondes et lumière/);
  await page.evaluate(()=>{changeCurriculum('mecatronique');openCurriculumYear(0);});
  const semester=page.locator('.curriculum-semester').nth(1);
  assert.equal(await semester.locator('[data-curriculum-lesson^="electronique:"]').count(),5);
  await semester.locator('[data-curriculum-lesson="electronique:circuits"]').click();
  assert.match(await page.locator('.reading-title').textContent(),/courant continu/i);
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
   ['physique','son-acoustique','Trajet de l’écho dans le modèle'],
   ['physique','lentilles-images','Lentille mince convergente de focale'],
   ['electronique','circuits','Source idéale de 6 V']
  ]){
   await open(course,id);
   const table=page.getByRole('region',{name:new RegExp(caption)});
   assert.equal(await table.getByRole('table').count(),1,id);
   assert.ok(await table.getByRole('row').count()>=3,id);
  }
  for(const [lesson,id] of [
   ['circuits','circuits'],['commande-et-protection','moteur-cc'],
   ['composants-rc','rc-charge'],['instrumentation-basse-tension','instrumentation']
  ]){
   await open('electronique',lesson);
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
  await open('electronique','composants-rc');
  await page.evaluate(()=>jumpToStudySection('lesson-labs'));
  const laboratory=page.locator('.engineering-lab-inline');
  await laboratory.locator(':scope > summary').click();
  await laboratory.locator('[data-report-history] summary').click();
  assert.match(await laboratory.locator('[data-report-history]').textContent(),/Compte rendu fictif rc-charge/);
  const rc=laboratory.locator('#engineering-lab-rc-charge');
  const field=name=>rc.locator(`input[name="${name}"]`);
  const resultRows=rc.locator('[data-engineering-results] dd');
  const status=rc.locator('[data-lab-status]');
  const checkResults=async(expected)=>{
   assert.match(await status.textContent(),/Résultats calculés/);
   assert.deepEqual(await resultRows.allTextContents(),expected);
  };
  await checkResults(['0,1 s','3,161 V','0,1839 mA','49,947 µJ']);
  await field('R').fill('4.7');
  await field('C').fill('47');
  await field('t').fill('0');
  await checkResults(['0,2209 s','0 V','1,0638 mA','0 µJ']);
  await field('t').fill('0.2209');
  await checkResults(['0,2209 s','3,161 V','0,3914 mA','234,751 µJ']);
  const plot=rc.getByRole('img',{name:'Tension du condensateur à 0,2209 s : 3,161 V'});
  assert.equal(await plot.count(),1);
  const marker=plot.locator('circle');
  assert.ok(Math.abs(Number(await marker.getAttribute('cx'))-97.2)<1e-8);
  assert.ok(Math.abs(Number(await marker.getAttribute('cy'))-96.7468)<.001);
  await field('U').fill('0');
  await field('initial').fill('5');
  await checkResults(['0,2209 s','1,839 V','-0,3914 mA','79,509 µJ']);
  await field('R').fill('2.2');
  await field('C').fill('100');
  await field('t').fill('0');
  await checkResults(['0,22 s','5 V','-2,2727 mA','1 250 µJ']);
  await field('R').fill('100');
  await field('t').fill('50');
  await checkResults(['10 s','0,034 V','-0,0003 mA','0,057 µJ']);
  await field('t').fill('50.0001');
  assert.match(await status.textContent(),/hors limites/);
  assert.equal(await resultRows.count(),0);

  const readings=panel=>panel.locator('[data-engineering-results] dd').allTextContents();
  const checkVoltmeter=async(panel,name)=>{
   const meter=panel.locator(`input[name="${name}"]`);
   assert.match(await panel.textContent(),/10 MΩ vaut 10 000 kΩ et 1 MΩ vaut 1 000 kΩ/);
   assert.match(await panel.locator('[data-engineering-results]').textContent(),/Écart signé \(avec − sans voltmètre\)/);
   await meter.fill('10000');
   assert.deepEqual(await readings(panel),['2,5 V','99,0099 kΩ','2,4876 V','-12,44 mV','-0,5 %']);
   await meter.fill('1000');
   assert.deepEqual(await readings(panel),['2,5 V','90,9091 kΩ','2,381 V','-119,05 mV','-4,76 %']);
   await meter.fill('10010');
   assert.match(await panel.locator('[data-lab-status]').textContent(),/hors limites/);
   assert.deepEqual(await readings(panel),[]);
   await meter.fill('1000');
  };

  await open('electronique','instrumentation-basse-tension');
  await page.evaluate(()=>jumpToStudySection('lesson-labs'));
  await page.locator('.engineering-lab-inline > summary').click();
  await checkVoltmeter(page.locator('#engineering-lab-instrumentation'),'meter');
  await page.evaluate(()=>showSpace('Banc d’essai'));
  await page.getByRole('button',{name:'Pont diviseur et charge du voltmètre',exact:true}).click();
  const divider=page.locator('#engineering-lab-pont-charge');
  await checkVoltmeter(divider,'Rm');
  await divider.locator('input[name="U"]').fill('6');
  await divider.locator('input[name="R2"]').fill('200');
  assert.deepEqual(await readings(divider),['4 V','166,6667 kΩ','3,75 V','-250 mV','-6,25 %']);
  await divider.locator('input[name="U"]').fill('0');
  assert.deepEqual(await readings(divider),['0 V','166,6667 kΩ','0 V','0 mV','Indéfini']);
  await divider.locator('input[name="U"]').fill('0.1');
  await divider.locator('input[name="R1"]').fill('200');
  await divider.locator('input[name="R2"]').fill('1');
  await divider.locator('input[name="Rm"]').fill('10000');
  const smallDifference=await readings(divider);
  assert.equal(smallDifference[3],'-0,000049 mV');

  const sourceLesson=async()=>{
   await open('electronique','source-charge-reseau');
   await page.evaluate(()=>jumpToStudySection('lesson-labs'));
   await page.locator('.engineering-lab-inline > summary').click();
   return page.locator('#engineering-lab-source-charge-reseau');
  };
  const loadedSource=await sourceLesson();
  const comparison=page.getByRole('table',{name:/Deux sources de 4 V à vide/});
  assert.deepEqual(await comparison.locator('tbody tr:nth-child(2) > *').allTextContents(),
    ['Charge de 900 Ω','4,00','3,60','4']);
  assert.deepEqual(await comparison.locator('tbody tr:nth-child(3) > *').allTextContents(),
    ['Charge de 300 Ω','4,00','3,00','10']);
  assert.deepEqual(await readings(loadedSource),['4 V','4 V','0 mA','0 V']);
  await loadedSource.locator('select[name="connected"]').selectOption('1');
  assert.deepEqual(await readings(loadedSource),['4 V','3,6 V','4 mA','0,4 V']);
  await loadedSource.locator('input[name="load"]').fill('300');
  assert.deepEqual(await readings(loadedSource),['4 V','3 V','10 mA','1 V']);
  for(const name of ['hypothesis','prediction','observations','conclusion']){
   await loadedSource.locator(`[name=${name}]`).fill('Essai source sous 300 Ω · '+name);
  }
  await loadedSource.getByRole('button',{name:'Enregistrer le compte rendu'}).click();
  assert.match(await loadedSource.locator('[data-report-status]').textContent(),/Compte rendu enregistré/);
  await loadedSource.locator('input[name="internal"]').fill('0');
  assert.deepEqual(await readings(loadedSource),['4 V','4 V','13,333 mA','0 V']);
  await loadedSource.locator('input[name="load"]').fill('0');
  assert.match(await loadedSource.locator('[data-lab-status]').textContent(),/hors limites/);
  assert.deepEqual(await readings(loadedSource),[]);
  await page.reload();
  const restoredSource=await sourceLesson();
  await restoredSource.locator('[data-report-history] summary').click();
  assert.match(await restoredSource.locator('[data-report-history]').innerText(),/Essai source sous 300 Ω/);
  assert.deepEqual(errors,[]);
  console.log('Physique IV et électronique S2 : 11 lectures, 55 questions, cinq laboratoires ingénieur, source à vide et sous charge, et reprise hors connexion.');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
