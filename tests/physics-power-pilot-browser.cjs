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
  const open=()=>page.evaluate(()=>spaceLesson('physique','puissance'));
  await page.evaluate(()=>{
   S.readingTools={theme:'light',size:100,marks:{'physique:puissance:5':{highlight:true,note:'Ancien repère puissance'}}};
   S.notes={...S.notes,'physique:puissance':'Note historique puissance'};
   save();
  });
  await open();
  const diagrams=page.locator('[data-physics-explained] figure[data-power-figure]');
  const reading=page.locator('[data-physics-explained]');
  assert.equal(await reading.locator('h3[id^=lesson-section-]').count(),10);
  assert.match(await reading.textContent(),/12,1 tr\/min.*1 173,7 tr\/min/);
  assert.equal(await reading.locator('a[href^="http"]').count(),0);
  const steps=reading.locator('.power-step');
  assert.equal(await steps.count(),10);
  assert.equal(await reading.locator('.power-step[open]').count(),1);
  assert.equal(await reading.locator('.power-optional').count(),4);
  await reading.locator('[data-power-next="0"]').click();
  assert.ok(await page.locator('#lesson-section-9').isVisible());
  const quick=page.locator('.power-switch');
  assert.deepEqual(await quick.locator('button').allTextContents(),['Essentiel','Universitaire','Recherche']);
  for(const width of [320,390,800]){
   await page.setViewportSize({width,height:800});
   await page.evaluate(()=>jumpToStudySection('lesson-section-9'));
   const position=()=>page.locator('#lesson-section-9').evaluate(el=>el.getBoundingClientRect().top);
   const before=await position();
   for(const level of [1,2,0]){
    const choice=quick.locator('[data-power-choice="'+level+'"]');
    await choice.click();
    assert.equal(await choice.getAttribute('aria-pressed'),'true');
    assert.equal(await page.locator('[data-path-choice="'+level+'"]').getAttribute('aria-pressed'),'true');
    assert.ok(Math.abs((await position())-before)<4,'Passage stable à '+width+' px');
    assert.ok(await quick.evaluate(el=>el.getBoundingClientRect().bottom<=document.querySelector('#lesson-section-9').getBoundingClientRect().top));
    assert.ok(await quick.locator('button').evaluateAll(items=>items.every(b=>b.scrollWidth<=b.clientWidth+1&&b.offsetHeight>=44)));
    assert.equal(await reading.locator('[data-power-question]:not([hidden])').count(),level===2?9:0);
   }
  }
  await page.setViewportSize({width:390,height:800});
  for(const level of [1,2,0]){
   await page.locator('[data-path-choice="'+level+'"]').click();
   assert.equal(await quick.locator('[data-power-choice="'+level+'"]').getAttribute('aria-pressed'),'true');
   assert.equal(await reading.locator('.power-extra[open]').count(),level?13:0);
   assert.equal(await reading.locator('[data-power-research]').evaluate(el=>el.hidden),level!==2);
  }
  await page.evaluate(()=>{
   const p=document.querySelector('[data-power-paragraph="1-1"]');
   window.scrollBy({top:p.getBoundingClientRect().top-innerHeight*.25+8,behavior:'instant'});
   saveReading();
  });
  await page.reload();await open();
  await page.locator('[data-power-resume]').click();
  assert.equal(await page.evaluate(()=>document.activeElement.dataset.powerParagraph),'1-1');
  assert.equal(await page.locator('#lesson-section-5').isVisible(),false);
  await page.evaluate(()=>jumpToStudySection('lesson-section-5'));
  const old=page.locator('#lesson-section-5 + p + details.passage-tools');
  await old.locator(':scope > summary').click();
  assert.match(await old.locator('[data-note-preview]').innerText(),/Ancien repère puissance/);
  await page.evaluate(()=>jumpToStudySection('lesson-physics-lab'));
  const lab=page.locator('[data-physics-annual-lab=puissance]');
  await lab.locator('input[type=range]').evaluate(input=>{
    input.value='40';input.dispatchEvent(new Event('input',{bubbles:true}));
  });
  await lab.locator('input[type=number]').fill('15');
  await lab.getByRole('button',{name:'Comparer au modèle'}).click();
  assert.match(await lab.locator('[data-physics-result]').innerText(),/15 W.*0 W/);
  await lab.locator('[data-physics-curve] > summary').click();
  assert.ok(await lab.locator('[data-physics-curve] svg').isVisible());
  await page.evaluate(()=>jumpToStudySection('history-quiz'));
  const main=page.locator('#history-quiz'),complement=page.locator('#lesson-quiz-complement');
  assert.equal(await main.locator('fieldset').count(),1);
  assert.equal(await complement.locator('fieldset').count(),4);
  const answers=await page.evaluate(()=>{
   const {lesson}=locateLesson('physique','puissance');
   return [historyQuiz(lesson)[2],...lesson.quizComplement.map(row=>row[2])];
  });
  await main.locator('input[name=answer][value="'+answers[0]+'"]').check();
  await main.getByRole('button',{name:'Vérifier ma réponse',exact:true}).click();
  assert.match(await main.locator('#quiz-result').textContent(),/Réponse correcte/);
  for(let i=0;i<4;i++)await complement.locator('input[name=complement-'+i+'][value="'+answers[i+1]+'"]').check();
  await complement.getByRole('button',{name:'Vérifier mes réponses'}).click();
  assert.match(await complement.getByRole('status').textContent(),/4 \/ 4/);
  const rotationLink=complement.getByRole('link').nth(1);
  assert.equal(await rotationLink.getAttribute('href'),'#lesson-section-13');
  await rotationLink.click();
  assert.equal(await page.evaluate(()=>document.activeElement.id),'lesson-section-13');
  await steps.evaluateAll(nodes=>nodes.forEach(node=>node.open=true));
  for(const width of [320,390]){
   await page.setViewportSize({width,height:800});
   assert.equal(await diagrams.count(),7);
   assert.ok(await diagrams.evaluateAll(figures=>figures.every(f=>{
    const svg=f.querySelector('svg');
    return svg.getBoundingClientRect().width>0&&svg.getAttribute('aria-label')&&f.querySelector('figcaption').textContent.length>35&&f.scrollWidth<=f.clientWidth+2;
   })));
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+3),'Débordement à '+width+' px');
  }
  await quick.locator('[data-power-choice="2"]').click();
  await context.setOffline(true);
  await page.reload();await open();
  assert.equal(await quick.locator('[data-power-choice="2"]').getAttribute('aria-pressed'),'true');
  await quick.locator('[data-power-choice="0"]').click();
  assert.equal(await diagrams.count(),7);
  assert.equal(await page.evaluate(()=>{
   const c=glossaryCourses().find(c=>c.key==='physique');
   const doc=new DOMParser().parseFromString(offlineCourseDocument({...c,lessons:c.lessons.filter(l=>l.id==='puissance')}),'text/html');
   return doc.querySelectorAll('figure[data-power-figure] svg').length;
  }),7);
  assert.equal(await reading.locator('h3[id^=lesson-section-]').count(),10);
  assert.equal(await page.evaluate(()=>S.readingTools.marks['physique:puissance:5'].note),'Ancien repère puissance');
  assert.equal(await page.evaluate(()=>S.notes['physique:puissance']),'Note historique puissance');
  await page.evaluate(()=>jumpToStudySection('history-quiz'));
  assert.match(await main.locator('#quiz-result').textContent(),/Réponse correcte/);
  assert.match(await complement.getByRole('status').textContent(),/4 \/ 4/);
  assert.ok(await lab.count());
  assert.deepEqual(errors,[]);
  console.log('Pilote puissance : lecture, archive annotée, laboratoire, quiz, mobile et hors connexion.');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
