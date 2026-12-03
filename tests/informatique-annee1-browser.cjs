const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const context=await browser.newContext({...devices['Pixel 7']});
  const page=await context.newPage(),errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  const open=async()=>{
   await page.evaluate(()=>go(1));
   await page.getByRole('button',{name:'Informatique',exact:true}).click();
  };
  await page.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  await open();
  const python=page.locator('section[aria-labelledby=info-python]');
  const names=await python.locator('.lesson-name').allTextContents();
  assert.equal(names.length,9);
  assert.equal(await page.locator('section[aria-labelledby=info-embarque] [data-lesson]').count(),3);
  assert.equal(await page.locator('#history-progress').getAttribute('max'),'12');
  for(const name of names){
   await python.getByRole('button',{name,exact:false}).click();
   await page.locator('#lesson-reading').waitFor();
   assert.equal(await page.locator('#lesson-reading').evaluate(el=>el.scrollWidth<=el.clientWidth+2),true,name);
   const labId=await page.locator('.engineering-lab-inline .engineering-lab').evaluateAll(nodes=>nodes[0]?.id);
   if(labId){
    await page.evaluate(id=>jumpToStudySection(id),labId);
    assert.ok(await page.locator('#'+labId+' [data-engineering-results] dd').first().isVisible(),name);
   }
   await page.locator('#history-back').click();
  }
  await python.getByRole('button',{name:/Lire un CSV/}).click();
  await page.evaluate(()=>jumpToStudySection('engineering-lab-info-journal-valide'));
  const lab=page.locator('#engineering-lab-info-journal-valide');
  assert.match(await lab.locator('[data-engineering-results]').innerText(),/2 : absent/);
  await lab.getByLabel('Jeu de mesures').selectOption('2');
  assert.match(await lab.locator('[data-engineering-results]').innerText(),/Aucune/);
  const report=lab.locator('form[data-report]');
  for(const [key,value] of Object.entries({hypothesis:'Aucune mesure valide',prediction:'Trois rejets',observations:'Total : trois rejets',conclusion:'Ne pas remplacer par zéro'})){
   await report.locator('[name='+key+']').fill(value);
  }
  await report.getByRole('button').click();
  await lab.locator('[data-report-status]').filter({hasText:'Compte rendu enregistré'}).waitFor();
  await page.locator('#history-back').click();
  const examId='informatique-python-examen';
  const openExam=()=>python.getByRole('button',{name:/Dossier pratique d’informatique/}).click();
  await openExam();
  const draft=page.locator('#project-'+examId);
  await draft.fill('Je conserve les motifs de rejet.');
  await page.locator('#project-'+examId+' + div + button').click();
  const score=page.locator('#exam-second-'+examId), save=page.locator('#exam-second-'+examId+' + div + button');
  await score.fill('25');await save.click();
  assert.match(await save.locator('xpath=following-sibling::p[1]').innerText(),/entre 0 et 20/);
  await score.fill('16');await save.click();
  await context.setOffline(true);
  await page.reload();await open();await openExam();
  assert.equal(await page.locator('#project-'+examId+' + div').innerText(),'Je conserve les motifs de rejet.');
  assert.equal(await page.locator('#exam-second-'+examId+' + div').innerText(),'16');
  assert.equal(await page.evaluate(()=>S.engineeringLabReports['info-journal-valide'][0].conclusion),'Ne pas remplacer par zéro');
  assert.deepEqual(errors,[]);
  console.log('Informatique A1 : navigation mobile, atelier, épreuve et reprise des données hors connexion.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
