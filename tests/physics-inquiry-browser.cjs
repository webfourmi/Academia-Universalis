const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const context=await browser.newContext({...devices['Pixel 7'],timezoneId:'Europe/Paris'});
  const page=await context.newPage(),errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  await page.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  const scope=await page.evaluate(()=>{
   const fields=['question','prediction','test','result','explanation','trap','prerequisite'];
   const ids=physique.map(x=>x.id);
   const complete=ids.filter(id=>{const row=physicsInquiryItem(id);return row&&fields.every(key=>typeof row[key]==='string'&&row[key].trim().length>20)&&row.source[1].startsWith('https://');});
   const cycles=[physicsInquiryCycle1,physicsInquiryCycle2,physicsInquiryCycle3,physicsInquiryCycle4,physicsInquiryCycle5,physicsInquiryCycle6];
   return {complete,expected:ids,cycles:cycles.map(c=>Object.keys(c)),annual:physicsYearCycles.map(c=>c.ids),allKeys:cycles.flatMap(Object.keys).concat(Object.keys(physicsInquiryExtras))};
  });
  assert.equal(scope.expected.length,40);
  assert.deepEqual(scope.cycles.map(c=>c.slice().sort()),scope.annual.map(c=>c.slice().sort()));
  assert.deepEqual(scope.complete,scope.expected);
  assert.equal(new Set(scope.allKeys).size,40);
  const panel=page.locator('[data-physics-inquiry]');
  const reveal=panel.getByRole('button',{name:'Mettre ma prédiction à l’épreuve'});
  const response=panel.locator('textarea');
  const feedback=panel.locator('[data-inquiry-results]');
  for(const id of scope.expected){
   await page.evaluate(id=>spaceLesson('physique',id),id);
   assert.equal(await panel.count(),1,id);
   assert.equal(await page.locator('#lesson-reading > :first-child').getAttribute('id'),'physics-inquiry',id);
   assert.equal(await feedback.locator('.au-inquiry-result').count(),0,id);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),true,id);
  }
  await page.evaluate(()=>spaceLesson('physique','mesures','physics-inquiry'));
  assert.ok(await panel.getByText(/La pièce fait 15,0 cm/).isVisible());
  const readings=panel.getByRole('table',{name:'Les trois lectures de chaque appareil (en cm)'});
  assert.deepEqual(await readings.getByRole('row').nth(1).getByRole('cell').allTextContents(),['15,3','15,3','15,3']);
  assert.deepEqual(await readings.getByRole('row').nth(2).getByRole('cell').allTextContents(),['14,9','15,0','15,1']);
  assert.deepEqual(await panel.locator('[data-inquiry-prompts] > li').allTextContents(),[
    'Quel appareil donne les lectures les plus régulières ? Réponds A ou B.',
    'Pour quel appareil la moyenne des trois lectures est-elle la plus proche de 15,0 cm ? Réponds A ou B.'
  ]);
  assert.equal(await panel.getByLabel('Mes réponses 1 et 2, avec mes raisons').count(),1);
  assert.equal(await panel.getByText(/son biais vaut/).count(),0);
  await response.fill('  ');
  await reveal.click();
  assert.match(await panel.getByRole('status').textContent(),/Écris une prédiction/);
  assert.equal(await feedback.locator('.au-inquiry-result').count(),0);
  await response.fill('Je comparerais l’écart à une quantité de référence.');
  await page.reload();
  await page.evaluate(()=>spaceLesson('physique','mesures','physics-inquiry'));
  assert.match(await response.inputValue(),/référence/);
  assert.equal(await feedback.locator('.au-inquiry-result').count(),0);
  await reveal.click();
  assert.ok(await feedback.getByRole('heading',{name:'Pourquoi ?'}).isVisible());
  assert.ok(await feedback.getByText(/15,3 − 15,0 = \+0,3 cm/).isVisible());
  assert.ok(await feedback.getByText(/mesurer dix fois ne fera pas disparaître ces 3 mm/).isVisible());
  assert.match(await page.locator('#lesson-reading').textContent(),/la dispersion est la largeur du groupe de lectures/);
  const thirdRule=page.locator('#physics-check');
  assert.match(await thirdRule.textContent(),/La pièce de référence mesure 15,0 cm/);
  assert.match(await thirdRule.textContent(),/14,8 cm ; 14,8 cm ; 14,8 cm/);
  assert.match(await thirdRule.textContent(),/identiques ou différentes/);
  assert.match(await thirdRule.textContent(),/trop grande ou trop petite/);
  assert.equal(await thirdRule.getByText(/2 mm.*trop peu/).count(),0);

  assert.equal(await page.evaluate(()=>Boolean(S.physicsStudy.mesures.start)),false);
  assert.equal(await page.evaluate(()=>validPhysicsStudy(S.physicsStudy)),true);
  assert.match(await feedback.getByRole('link',{name:/Vérifier la référence/}).getAttribute('href'),/^https:\/\//);
  await feedback.getByRole('link',{name:'Reprendre le fil du cours'}).click();
  assert.match(await page.evaluate(()=>document.activeElement.id),/^lesson-section-/);
  assert.ok(await feedback.getByText(/Appareil A. Dispersion.*0,0 cm. Biais estimé : \+0,3 cm/).isVisible());
  assert.ok(await feedback.getByText(/Appareil B. Dispersion.*0,2 cm .*Biais estimé : 0,0 cm/).isVisible());
  await page.evaluate(()=>jumpToStudySection('physics-check'));
  await thirdRule.locator('textarea').fill('Identiques. La règle indique trop peu.');
  await thirdRule.getByRole('button',{name:'Enregistrer ma reformulation'}).click();
  await thirdRule.getByText('Voir le raisonnement',{exact:true}).click();
  assert.ok(await thirdRule.getByText(/Dispersion .* : 0,0 cm/).isVisible());
  assert.ok(await thirdRule.getByText(/Biais estimé : −0,2 cm/).isVisible());
  await page.evaluate(()=>jumpToStudySection('lesson-physics-lab'));
  const lab=page.locator('#lesson-physics-lab').locator('..');
  assert.equal(await lab.getByText('Votre prédiction numérique à t = 3 s',{exact:false}).count(),0);
  await lab.getByLabel('Moyenne prévue (cm)').fill('15.3');
  await lab.getByLabel('Demi-étendue prévue (cm)').fill('0.1');
  await lab.getByRole('button',{name:'Comparer au modèle'}).click();
  assert.match(await lab.locator('form > p[role=status]').textContent(),/Moyenne : 15,3 cm .*Demi-étendue : 0,1 cm/);
  await lab.locator('#physics-m-offset').evaluate(el=>{el.value='-0.2';el.dispatchEvent(new Event('input',{bubbles:true}));});
  await lab.getByLabel('Moyenne prévue (cm)').fill('14.9');
  await lab.getByRole('button',{name:'Comparer au modèle'}).click();
  const labResult=await lab.locator('form > p[role=status]').textContent();
  assert.match(labResult,/Moyenne : 14,9 cm .*Demi-étendue : 0,1 cm/);
  assert.match(labResult,/Biais estimé .*15,0 cm\) : -0,1 cm/);
  await context.setOffline(true);
  await page.reload();
  await page.evaluate(()=>spaceLesson('physique','mesures','physics-inquiry'));
  assert.match(await response.inputValue(),/référence/);
  assert.equal(await feedback.locator(':scope > details').evaluate(d=>d.open),false);
  await feedback.locator(':scope > details > summary').click();
  assert.ok(await feedback.getByRole('heading',{name:'Ce que montre le cas'}).isVisible());
  await feedback.getByText('Aller plus loin : de la dispersion à l’incertitude de la moyenne',{exact:true}).click();
  assert.ok(await feedback.getByText(/0,115 cm/).isVisible());
  const dump=await page.evaluate(()=>({data:S.physicsStudy.mesures.inquiry,copy:offlineCourseDocument(firstYearCourses[3])}));
  assert.match(dump.data.attempt,/référence/);
  assert.match(dump.copy,/Avant la théorie/);
  assert.match(dump.copy,/Données du problème.*La pièce fait 15,0 cm/);
  assert.match(dump.copy,/Les trois lectures de chaque appareil/);
  assert.match(dump.copy,/plus régulières/);
  assert.match(dump.copy,/plus proche de 15,0 cm/);
  assert.deepEqual(errors,[]);
  console.log('Physique : 40 ouvertures, six cycles, prédiction d’abord, laboratoire de mesures cohérent, données préservées hors connexion.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
