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
  const python=page.locator('section[aria-labelledby=info-bases]');
  const names=await page.locator('[aria-labelledby^=info-] .lesson-name').allTextContents();
  assert.equal(names.length,24);
  assert.equal(await page.locator('section[aria-labelledby=info-embarque] [data-lesson]').count(),9);
  assert.equal(await page.locator('#history-progress').getAttribute('max'),'24');
  let labCount=0;
  for(const name of names){
   await page.getByRole('button',{name,exact:false}).click();
   await page.locator('#lesson-reading').waitFor();
   assert.equal(await page.locator('#lesson-reading').evaluate(el=>el.scrollWidth<=el.clientWidth+2),true,name);
   const labId=await page.locator('.engineering-lab-inline .engineering-lab').evaluateAll(nodes=>nodes[0]?.id);
   if(labId){
    labCount++;
    await page.evaluate(id=>jumpToStudySection(id),labId);
    assert.ok(await page.locator('#'+labId+' [data-engineering-results] dd').first().isVisible(),name);
   }
   await page.locator('#history-back').click();
  }
  assert.equal(labCount,10);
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
  const openExam=()=>page.getByRole('button',{name:/Dossier pratique d’informatique/}).click();
  await openExam();
  const draft=page.locator('#project-'+examId);
  await draft.fill('Je conserve les motifs de rejet.');
  await page.locator('#project-'+examId+' + div + button').click();
  const score=page.locator('#exam-second-'+examId), save=page.locator('#exam-second-'+examId+' + div + button');
  await score.fill('25');await save.click();
  assert.match(await save.locator('xpath=following-sibling::p[1]').innerText(),/entre 0 et 20/);
  await score.fill('16');await save.click();
  await open();
  const openAnnual=()=>page.getByRole('button',{name:/Épreuve annuelle d’informatique/}).click();
  await openAnnual();
  const annual='informatique-annuel-examen';
  for(const [field,value] of [['project-','Je distingue le contrôle de la plage.'],['exam-revised-','Une mesure zéro et deux rejets.'],['exam-first-','12'],['exam-second-','17']]){
   const editor=page.locator('#'+field+annual);
   await editor.fill(value);
   await page.locator('#'+field+annual+' + div + button').click();
  }
  await context.setOffline(true);
  await page.reload();await open();await openExam();
  assert.equal(await page.locator('#project-'+examId+' + div').innerText(),'Je conserve les motifs de rejet.');
  assert.equal(await page.locator('#exam-second-'+examId+' + div').innerText(),'16');
  assert.equal(await page.evaluate(()=>S.engineeringLabReports['info-journal-valide'][0].conclusion),'Ne pas remplacer par zéro');
  await open();await openAnnual();
  assert.equal(await page.locator('#exam-revised-'+annual+' + div').innerText(),'Une mesure zéro et deux rejets.');
  assert.equal(await page.locator('#exam-first-'+annual+' + div').innerText(),'12');
  assert.equal(await page.locator('#exam-second-'+annual+' + div').innerText(),'17');
  await page.evaluate(()=>go(11));
  await page.getByRole('button',{name:'Laboratoire',exact:true}).click();
  await page.locator('.au-campus-activities summary').filter({hasText:'Informatique · Programmer et tester'}).click();
  await page.getByRole('button',{name:/Atelier informatique · Vérifier une trame de télémétrie synthétique/}).click();
  const tel=page.locator('#engineering-lab-info-trame');
  await tel.getByLabel('Trame').selectOption('2');
  assert.match(await tel.locator('[data-engineering-results]').innerText(),/Rejet : plage/);
  const fromCache=await page.evaluate(async()=>{
    const r=await fetch('docs/programme-informatique-annee1.html');
    return [r.ok,(await r.text()).includes('Semestre II')];
  });
  assert.deepEqual(fromCache,[true,true]);
  await page.evaluate(()=>spaceLesson('informatique','sql-integrite'));
  assert.ok(await page.getByText(/COUNT\(m\.mm\) compte les valeurs non NULL et vaut zéro/).filter({visible:true}).first().isVisible());
  assert.equal(await page.locator('#lesson-reading').evaluate(el=>el.scrollWidth<=el.clientWidth+2),true);
  assert.match(await page.evaluate(()=>locateLesson('informatique','sql-integrite').lesson.correction),/B a zéro mesure non nulle/);
  assert.deepEqual(errors,[]);
  console.log('Informatique A1 : navigation mobile, atelier, épreuve et reprise des données hors connexion.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
