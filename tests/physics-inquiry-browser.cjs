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
  const allReadings=[
   ['intro-physique',/0,20 m et 0,80 m/,/Un simulateur.*n’a rien mesuré/],
   ['mesures',/15,0 cm/,/demi-étendue de B est 0,2 ÷ 2 = 0,1 cm/],
   ['maths-physicien',/4, 5 et 6 m.*7, 5 et 3 m/,/allure moyenne est 6 m ÷ 6 s = 1 m\/s/],
   ['referentiels',/\+2 m\/s.*8 m.*2 m/,/6 \+ \(−2\) = 4 m/],
   ['vitesse-acceleration',/1 m\/s.*0,50 m/,/−2 − \(−5\).*\+1 m\/s²/],
   ['prevoir-mouvement',/0,40 m\/s.*0,30 s.*0,80 m\/s/,/0,135 m, soit 13,5 cm au lieu de 7,5 cm/],
   ['forces',/0,50 kg.*\+2,0 à \+1,0 m\/s.*9,81 m\/s²/,/589 − 60 ≈ 529 N/],
   ['gravitation-chute',/0,30 m.*froissée.*9,81 m\/s²/,/1,0 × 0,247 ≈ 0,247 m/],
   ['frottements-equilibre',/poids 10 N.*2 N.*5 N.*4 N/,/maximum passe de 3 à 4,5 N.*reste de 2 N/],
   ['energie',/1,5 m.*8 N.*0°, 90° et 180°/,/travail total vaut 10 − 6 = \+4 J/],
   ['conservation-energie',/0,50 kg.*0,20 m.*0,18 m.*0,12 m/,/7,0 J passent en énergie cinétique.*environ 2,8 J/],
   ['quantite-mouvement',/1 kg.*\+4 m\/s.*3 kg.*−2 m\/s/,/−2 N·s.*deviendrait \+4 kg·m\/s/],
   ['etats-matiere',/0,50 L et 1,00 L.*0,020 mol.*300 K/,/330 ÷ 300 = 1,10/],
   ['pression-fluides',/10 et 20 cm².*0,25 m.*1 000 kg\/m³/,/2 000 × 0,003 = 6 N.*12 N/],
   ['agitation-thermique',/300 K.*6,64 × 10⁻²⁷ kg.*3,35 × 10⁻²⁶ kg/,/√50 000 ≈ 224 m\/s/],
   ['chaleur-changements',/20 g et 40 g.*0 °C.*10 W.*334 kJ/,/16,7 ÷ 334 = 0,050 kg/],
   ['thermodynamique-premier',/80 J.*30 J de travail au piston.*30 J au gaz/,/120 − 35 = \+85 J/],
   ['entropie-second',/350 K et 280 K.*60 J/,/180 J.*\+0,05 J\/K/],
   ['oscillations-pendules',/0,250 m et 1,000 m.*9,81 m\/s².*5°/,/gauche en environ 2,0 s/],
   ['ondes',/3,0 m\/s.*5 Hz puis à 10 Hz/,/avancé de 0,50 m en 0,25 s/],
   ['son-acoustique',/343 m\/s.*20 ms et 40 ms/,/4 \+ 3 = 7 m.*20,4 ms/],
   ['interference-diffraction',/2,0 m.*0,50 mm.*500 nm puis 600 nm/,/10 mm.*cinquième frange claire/],
   ['reflexion-refraction',/1,00.*1,50.*30°.*45°/,/environ 41,8°/],
   ['lentilles-images',/focale \+10 cm.*2 cm de haut.*30 cm puis 5 cm/,/pas d’image à distance finie/],
   ['charges-coulomb',/\+1 µC.*−2 µC.*0,30 m et 0,60 m/,/respectivement 20 et 10 m\/s²/],
   ['champ-potentiel',/A \(2 V\) à B \(6 V\).*\+3 µC et de −3 µC/,/force électrique est horizontale.*aucun travail/],
   ['courant-resistance',/3 V.*25 mA.*6 V.*50 mA.*40 mA/,/0,060 × 20 = 1,2 J/],
   ['kirchhoff-circuits',/6 V.*100 Ω.*300 Ω.*300 Ω est ouverte/,/courant de la source descend de 30 à 20 mA/],
   ['champs-magnetiques',/\+2 µC.*100 m\/s.*0,50 T.*vers l’est/,/pouce indique le haut.*force part vers le bas/],
   ['induction-ondes-em',/20 spires.*\+0,002 Wb.*0,10 s.*0,20 s/,/0,30 = 0 V.*≈ 0,267 V/],
   ['limites-classique',/10 s.*0,10 c et 0,20 c.*1 %/,/10,114 s.*1,14 %/],
   ['relativite',/0,90 m.*0,80 c.*0,30 m\/ns/,/horloges synchronisées.*5 s.*4 s/],
   ['photons-photoelectrique',/2,0 eV.*1,5 eV.*3,0 eV/,/photon de 2,2 eV.*plafond de 0,8 eV/],
   ['quantique-introduction',/2,0 nm.*1, 2 et 3 demi-ondes.*0,20 eV/,/milieu est un nœud.*chacune 1\/2/],
   ['noyaux-radioactivite',/64 jetons.*tirages sont indépendants.*deux tours/,/1\/√2, soit environ 70,7 %/],
   ['questions-contemporaines',/2 ms sur A et à 9 ms sur B.*300 km\/ms/,/1 200 ÷ 300 = 4 ms.*5 ms.*1 500 km/],
   ['puissance',/60 kg.*3,0 m.*12 s.*9,81 m\/s²/,/147 W.*8 s de montée.*221 W/],
   ['moments',/50 cm.*10 N.*10 cm de l’appui gauche/,/2,0 ÷ 0,50 = 4,0 N/],
   ['induction-rotation',/une spire.*\+0,004 Wb.*0,02 s/i,/0,00283 Wb.*\+0,12 V.*\+0,28 V/],
   ['champs-et-courant',/5 cm.*0,10 A.*0,02 T.*0°, 30° et 90°/,/0,06 mN.*0,05 mN.*0,10 mN/],






  ];
  assert.deepEqual(allReadings.map(row=>row[0]).sort(),scope.expected.slice().sort());
  for (const [id,data,lesson] of allReadings){
   await page.evaluate(id=>spaceLesson('physique',id),id);
   assert.match(await panel.getByText('Données du problème.').locator('..').textContent(),data,id);
   assert.equal(await feedback.locator('.au-inquiry-result').count(),0,id);
   assert.match(await page.locator('[data-physics-explained]').textContent(),lesson,id);
  }
  await page.evaluate(()=>spaceLesson('physique','referentiels','lesson-physics-lab'));
  const movingLab=page.locator('#lesson-physics-lab').locator('..');
  assert.match(await movingLab.textContent(),/position dans le chariot à 3 s.*seule la situation à 3 s est commune/);
  assert.equal(await page.evaluate(()=>physique.find(row=>row.id==='referentiels').physicsAnnualLab.model(2)),2);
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
  assert.match(await page.locator('#lesson-reading').textContent(),/l’étendue donne la différence entre le maximum et le minimum/);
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
  const choice=page.locator('#physics-practice-method-choice');
  const transfer=page.locator('#physics-practice-method-transfer');
  await page.locator('.power-guide > details > summary').click();
  await page.getByRole('link',{name:'Choisir le bon test',exact:true}).click();
  assert.equal(await page.evaluate(()=>document.activeElement.id),'physics-practice-method-choice');
  assert.match(await choice.textContent(),/37,2 °C/);
  assert.equal(await choice.getByRole('radio').count(),3);
  assert.match(await transfer.textContent(),/480 g.*500 g/);
  assert.equal(await transfer.getByRole('radio').count(),0);
  assert.equal(await choice.locator('[data-physics-check]').count(),0);
  assert.equal(await transfer.locator('[data-physics-check]').count(),0);
  await choice.getByRole('radio',{name:/B\. Sortir/}).check();
  await choice.locator('textarea').fill('   ');
  await choice.getByRole('button',{name:'Enregistrer ma tentative'}).click();
  assert.match(await choice.getByRole('status').textContent(),/raisonnement/);
  assert.equal(await choice.locator('[data-physics-check]').count(),0);
  await choice.locator('textarea').fill('Je pensais mesurer dans l’air.');
  await page.reload();
  await page.evaluate(()=>spaceLesson('physique','mesures','physics-practice-method-choice'));
  assert.equal(await choice.getByRole('radio',{name:/B\. Sortir/}).isChecked(),true);
  assert.match(await choice.locator('textarea').inputValue(),/l’air/);
  assert.equal(await choice.locator('[data-physics-check]').count(),0);
  await choice.getByRole('button',{name:'Enregistrer ma tentative'}).click();
  assert.match(await choice.getByRole('status').textContent(),/choix B/);
  await choice.getByText('Voir le corrigé commenté',{exact:true}).click();
  assert.ok(await choice.getByText(/^A\. Une série supplémentaire/).isVisible());
  assert.ok(await choice.getByText(/^B\. Tu mesures maintenant la température de l’air/).isVisible());
  assert.ok(await choice.getByText(/biais estimé vaut \+0,2 °C/).isVisible());
  assert.equal(await page.evaluate(()=>Boolean(S.physicsStudy.mesures.start)),false);
  assert.equal(await transfer.locator('[data-physics-check]').count(),0);
  await transfer.locator('textarea').fill('Je pèse la référence et compare sa masse aux indications.');
  await transfer.getByRole('button',{name:'Enregistrer ma tentative'}).click();
  await transfer.getByText('Voir le corrigé commenté',{exact:true}).click();
  assert.ok(await transfer.getByText(/490 − 500 = −10 g/).isVisible());
  assert.match(await page.locator('#physics-practice-delayed').textContent(),/Disponible le/);
  assert.equal(await page.evaluate(()=>validPhysicsStudy(S.physicsStudy)),true);
  assert.equal(await page.evaluate(()=>validPhysicsStudy({mesures:{'method-choice':{choice:'invalide'}}})),false);
  assert.equal(await page.evaluate(()=>validPhysicsStudy({energie:{'method-choice':{choice:'A'}}})),false);
  assert.equal(await page.evaluate(()=>validPhysicsStudy({mesures:{'method-choice':{choice:'B',attempt:'Je compare.'}}})),false);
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
  assert.equal(await choice.getByRole('radio',{name:/B\. Sortir/}).isChecked(),true);
  assert.match(await choice.locator('textarea').inputValue(),/l’air/);
  assert.match(await transfer.locator('textarea').inputValue(),/référence/);
  assert.equal(await choice.locator('[data-physics-check]').evaluate(node=>node.open),false);
  assert.equal(await transfer.locator('[data-physics-check]').evaluate(node=>node.open),false);
  const dump=await page.evaluate(()=>({data:S.physicsStudy.mesures.inquiry,copy:offlineCourseDocument(firstYearCourses[3])}));
  assert.match(dump.data.attempt,/référence/);
  assert.match(dump.copy,/Avant la théorie/);
  assert.match(dump.copy,/Données du problème.*La pièce fait 15,0 cm/);
  assert.match(dump.copy,/Les trois lectures de chaque appareil/);
  assert.match(dump.copy,/plus régulières/);
  assert.match(dump.copy,/plus proche de 15,0 cm/);
  for (const [id,data,lesson] of allReadings){
   assert.match(dump.copy,data);
   assert.match(dump.copy,lesson);
   await page.evaluate(id=>spaceLesson('physique',id),id);
   assert.match(await panel.getByText('Données du problème.').locator('..').textContent(),data,id);
   assert.match(await page.locator('[data-physics-explained]').textContent(),lesson,id);
  }

  await page.evaluate(()=>spaceLesson('physique','vitesse-acceleration','physics-practice-method-choice'));
  assert.match(await choice.textContent(),/0 m à 0 s, 6 m à 1 s, 10 m à 2 s et 12 m à 3 s/);
  assert.match(await transfer.textContent(),/24 m à 0 s, 20 m à 1 s, 14 m à 3 s et 8 m à 6 s/);
  assert.equal(await choice.getByRole('radio').count(),3);
  assert.equal(await transfer.getByRole('radio').count(),0);
  assert.equal(await choice.locator('[data-physics-check]').count(),0);
  await choice.getByRole('radio',{name:/C\. Diviser/}).check();
  await choice.locator('textarea').fill('Je pensais prendre la moyenne totale.');
  await choice.getByRole('button',{name:'Enregistrer ma tentative'}).click();
  await choice.getByText('Voir le corrigé commenté',{exact:true}).click();
  assert.ok(await choice.getByText(/vitesses moyennes sont 6, 4 puis 2 m\/s/).isVisible());
  assert.ok(await choice.getByText(/4 m\/s tout le long/).isVisible());
  assert.equal(await transfer.locator('[data-physics-check]').count(),0);
  await transfer.locator('textarea').fill('Je divise chaque déplacement par la durée correspondante.');
  await transfer.getByRole('button',{name:'Enregistrer ma tentative'}).click();
  await transfer.getByText('Voir le corrigé commenté',{exact:true}).click();
  assert.ok(await transfer.getByText(/−4\/1 = −4 m\/s, −6\/2 = −3 m\/s et −6\/3 = −2 m\/s/).isVisible());
  assert.ok(await transfer.getByText(/variation de vitesse, pas une accélération/).isVisible());
  assert.match(await page.locator('#physics-practice-delayed').textContent(),/Disponible le/);
  await page.reload();
  await page.evaluate(()=>spaceLesson('physique','vitesse-acceleration','physics-practice-method-choice'));
  assert.equal(await choice.getByRole('radio',{name:/C\. Diviser/}).isChecked(),true);
  assert.match(await transfer.locator('textarea').inputValue(),/durée correspondante/);
  assert.equal(await transfer.locator('[data-physics-check]').evaluate(node=>node.open),false);
  assert.equal(await page.evaluate(()=>validPhysicsStudy(S.physicsStudy)&&S.physicsStudy.mesures['method-choice'].attemptChoice==='B'),true);
  // The new force evidence uses the same durable choice state without disturbing the two pilots.
  await page.evaluate(()=>spaceLesson('physique','forces','physics-force-projection'));
  const forceDiagram=page.locator('[data-physics-force-diagram]');
  assert.ok(await forceDiagram.getByRole('img',{name:'Quatre forces sur le même chariot'}).isVisible());
  assert.match(await forceDiagram.textContent(),/aucune ne représente sa vitesse/);
  assert.equal(await choice.getByRole('radio').count(),3);
  assert.equal(await transfer.getByRole('radio').count(),0);
  assert.equal(await choice.locator('[data-physics-check]').count(),0);
  await choice.getByRole('radio',{name:/B\. Lire le dynamomètre/}).check();
  await choice.locator('textarea').fill('La traction montre au moins une force horizontale.');
  await choice.getByRole('button',{name:'Enregistrer ma tentative'}).click();
  await choice.getByText('Voir le corrigé commenté',{exact:true}).click();
  assert.ok(await choice.getByText(/\+2,4 N vers la droite.*−2,4 N/).isVisible());
  await transfer.locator('textarea').fill('La normale est perpendiculaire. Je compare les forces tangentielles.');
  await transfer.getByRole('button',{name:'Enregistrer ma tentative'}).click();
  await transfer.getByText('Voir le corrigé commenté',{exact:true}).click();
  assert.ok(await transfer.getByText(/la résultante tangentielle devient −7 − 3 = −10 N/).isVisible());
  assert.match(await page.locator('#physics-practice-delayed').textContent(),/Disponible le/);
  await page.reload();
  await page.evaluate(()=>spaceLesson('physique','forces','physics-practice-method-choice'));
  assert.equal(await choice.getByRole('radio',{name:/B\. Lire le dynamomètre/}).isChecked(),true);
  assert.equal(await page.evaluate(()=>validPhysicsStudy(S.physicsStudy)&&S.physicsStudy.forces['method-choice'].attemptChoice==='B'),true);

  // The new transfer seminar cannot use a legacy answer to unlock its own corrigé.
  await page.evaluate(()=>spaceLesson('physique','lentilles-images','lesson-seminar'));
  const oldSeminar=page.locator('#seminar-answer');
  const newSeminar=page.locator('[data-physics-excellence-seminar]');
  const newCorr=newSeminar.locator('#physics-excellence-correction');
  await oldSeminar.fill('Brouillon historique indépendant.');
  const oldGrades=page.locator('[data-seminar-grades="physique:lentilles-images:seminaire"]');
  const newGrades=newSeminar.locator('[data-seminar-grades]');
  await oldGrades.locator('[name=first]').fill('11');
  await oldGrades.getByRole('button',{name:'Enregistrer les notes'}).click();
  assert.match(await newSeminar.textContent(),/12 cm.*8 cm/);
  await newCorr.locator('summary').click();
  assert.equal(await newCorr.locator('[data-seminar-model]').isVisible(),false);
  assert.equal(await newCorr.locator('li').count(),4);
  await newSeminar.locator('#physics-excellence-answer').fill('Je trace les prolongements des rayons et choisis le calcul signé.');
  assert.ok(await newCorr.getByText(/donc dᵢ = −24 cm/).isVisible());
  await newGrades.locator('[name=first]').fill('17');
  await newGrades.getByRole('button',{name:'Enregistrer les notes'}).click();
  await newSeminar.getByRole('button',{name:'Archiver cette version'}).click();
  assert.match(await newSeminar.locator('[data-archive-list]').textContent(),/Je trace/);
  await page.reload();
  await page.evaluate(()=>spaceLesson('physique','lentilles-images','lesson-seminar'));
  assert.equal(await oldSeminar.inputValue(),'Brouillon historique indépendant.');
  assert.match(await newSeminar.locator('#physics-excellence-answer').inputValue(),/Je trace/);
  assert.equal(await newCorr.evaluate(el=>el.open),false);
  assert.equal(await page.evaluate(()=>S.seminarArchive['physique:lentilles-images:seminaire-v064'].length),1);
  assert.equal(await oldGrades.locator('[name=first]').inputValue(),'11');
  assert.equal(await newGrades.locator('[name=first]').inputValue(),'17');
  assert.equal(await page.evaluate(()=>S.seminarArchive['physique:lentilles-images:seminaire-v064'][0].grade),17);
  assert.deepEqual(errors,[]);
  console.log('Physique : 40 ouvertures, six cycles, prédiction d’abord, laboratoire de mesures cohérent, données préservées hors connexion.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
