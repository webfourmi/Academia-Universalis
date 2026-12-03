const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const context=await browser.newContext({...devices['Pixel 7']});
  const page=await context.newPage(),errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  const open=()=>page.evaluate(()=>{go(1);course(0,3);});
  await page.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  await open();
  assert.equal(await page.locator('#history-progress').getAttribute('max'),'36');
  assert.equal(await page.evaluate(()=>courseCampusActivities(firstYearCourses[3],'Laboratoire').filter(a=>a.section==='lesson-physics-lab').length),36);
  const titles=[];
  for(let i=1;i<=6;i++){
   const cycle=page.locator('section[aria-labelledby=physics-cycle-'+i+']');
   const names=await cycle.locator('.lesson-name').allTextContents();
   assert.equal(names.length,6,'cycle '+i);titles.push(...names);
   for(const name of names){
    await cycle.getByRole('button',{name,exact:false}).click();
    assert.equal(await page.locator('#lesson-physics-lab').count(),1,name);
    assert.ok(await page.locator('li[id^=source-] a').count(),name);
    assert.equal(await page.locator('#lesson-reading').evaluate(el=>el.scrollWidth<=el.clientWidth+2),true,name);
    await page.locator('#history-back').click();
   }
   await cycle.getByRole('button',{name:new RegExp('Évaluation du cycle '+i+' ·')}).click();
   assert.equal(await page.locator('#project-physique-cycle'+i+'-examen').isVisible(),true);
   await open();
  }
  assert.equal(new Set(titles).size,36);
  await page.locator('section[aria-labelledby=physics-cycle-2] [data-lesson]').first().click();
  await page.locator('#history-next').click();
  assert.match(await page.locator('#view h2').innerText(),/Gravitation et chute des corps/);
  await page.evaluate(()=>jumpToStudySection('lesson-physics-lab'));
  const lab=page.locator('[data-physics-annual-lab=gravitation-chute]');
  await lab.getByRole('button',{name:'Comparer au modèle'}).tap();
  assert.match(await lab.locator('[data-physics-result]').innerText(),/Saisis une prédiction/);
  await lab.locator('input[type=number]').fill('1');
  await lab.getByRole('button',{name:'Comparer au modèle'}).tap();
  assert.match(await lab.locator('[data-physics-result]').innerText(),/Temps de chute : 1 s.*écart prédiction − modèle : 0 s/i);
  await lab.getByText('Carnet expérimental',{exact:true}).tap();
  const hypothesis=lab.locator('[data-physics-note=hypothese]');
  await hypothesis.fill('Hypothèse : résistance de l’air négligeable.');
  await lab.locator('[data-physics-note=hypothese] + div + button').tap();
  await page.evaluate(()=>openSubjectNotebook('Physique'));
  const saved=page.locator('[data-note-key="physique:gravitation-chute:laboratoire-hypothese"]');
  assert.equal(await saved.isVisible(),true);
  await saved.getByRole('button',{name:/Hypothèse.*Gravitation/}).tap();
  assert.equal(await lab.locator('[data-physics-note=hypothese] + div').isVisible(),true);
  await open();
  await page.getByRole('button',{name:'Ouvrir l’épreuve finale de physique'}).tap();
  const exam='physique-annee1-examen';
  await page.locator('#project-'+exam).fill('Bilan d’énergie et contrôle virtuel.');
  await page.locator('#project-'+exam+' + div + button').tap();
  await page.locator('#exam-revised-'+exam).fill('Bilan révisé avec unités.');
  await page.locator('#exam-revised-'+exam+' + div + button').tap();
  const score=page.locator('#exam-second-'+exam),save=page.locator('#exam-second-'+exam+' + div + button');
  await score.fill('25');await save.tap();
  assert.match(await save.locator('xpath=following-sibling::p[1]').innerText(),/entre 0 et 20/);
  await score.fill('18');await save.tap();
  await context.setOffline(true);
  await page.reload();await open();
  await page.getByRole('button',{name:'Ouvrir l’épreuve finale de physique'}).tap();
  assert.equal(await page.locator('#project-'+exam+' + div').innerText(),'Bilan d’énergie et contrôle virtuel.');
  assert.equal(await page.locator('#exam-revised-'+exam+' + div').innerText(),'Bilan révisé avec unités.');
  assert.equal(await page.locator('#exam-second-'+exam+' + div').innerText(),'18');
  assert.deepEqual(errors,[]);
  console.log('Physique A1 mobile : 36 leçons, 36 laboratoires, navigation, carnet et examen annuel hors connexion.');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
