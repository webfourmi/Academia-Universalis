const {validateEssential}=require('./helpers/lesson-path.cjs');
const assert = require('node:assert/strict');
const {readFile}=require('node:fs/promises');
const {chromium,devices} = require('playwright');

const mode = 'mecatronique';
const oldBackup = {
  hours:6,
  done:{'math-fondements-2':true},
  history:{'physique:forces':true,'evolution-humaine':true},
  notes:{'physique:forces':'Bilan à conserver'},
  seminarGrades:{'physique:forces:seminaire':{first:12,revised:16}},
  readingTools:{theme:'light',size:100,marks:{}}
};

async function verifyEngineering(page) {
  const lessonRefs = await page.evaluate(()=>allStudyCourses().flatMap(course=>course.lessons
    .filter(lesson=>curriculumReferences.get('mecatronique').has(course.key+':'+lesson.id)
      &&lesson.glossary?.length&&lesson.assessmentGuide)
    .map(lesson=>[course.key,lesson.id])
  ));
  assert.equal(lessonRefs.length,76);
  assert.ok(lessonRefs.some(([course,id])=>course==='physique'&&id==='puissance'));
  assert.ok(lessonRefs.some(([course,lesson])=>course==='logique'&&lesson==='validite'));
  for(const [course,lesson] of lessonRefs){
    await page.evaluate(([course,lesson])=>spaceLesson(course,lesson),[course,lesson]);
    assert.equal(await page.getByText('Plan du cours',{exact:true}).count(),1);
    assert.equal(await page.getByText('Glossaire',{exact:true}).count(),1);
    assert.equal(await page.getByText('Barème et pistes de réponse',{exact:true}).count(),1);
  }
  await page.evaluate(()=>spaceLesson('mathematiques-appliquees','equations-calibrage','engineering-td-0'));
  const td=page.locator('#engineering-td-0');
  await td.fill('Résidu de −2 mm.');
  await page.locator('#engineering-td-0 + div + button').click();
  assert.equal(await page.evaluate(()=>S.notes['mathematiques-appliquees:equations-calibrage:td:0']),'Résidu de −2 mm.');
  assert.equal(await page.evaluate(()=>lessonForNote('mathematiques-appliquees:equations-calibrage:td:0').lesson.id),'equations-calibrage');
  await page.evaluate(()=>go(11));
  const spaceSearch=page.getByRole('searchbox',{name:'Rechercher un espace'});
  await spaceSearch.fill('banc d’essai');
  assert.equal(await page.locator('.au-campus-space:visible').count(),1);
  await spaceSearch.fill('espace absent');
  assert.equal(await page.locator('.au-campus-space:visible').count(),0);
  await spaceSearch.fill('');
  await page.getByRole('button',{name:'Banc d’essai',exact:true}).click();
  const labIds=await page.locator('[data-engineering-lab]').evaluateAll(buttons=>buttons.map(button=>button.dataset.engineeringLab));
  assert.equal(labIds.length,47);
  for(const id of labIds){
    await page.locator(`[data-engineering-lab="${id}"]`).click();
    const lab=page.locator('#engineering-lab-'+id);
    assert.ok(await lab.locator('[data-engineering-results] dd').count());
    assert.match(await lab.locator('[data-lab-status]').textContent(),/Résultats calculés/);
    if(id==='circuits'){
      assert.match(await lab.locator('[data-engineering-results]').textContent(),/20 mA/);
      await lab.getByLabel('Montage').selectOption('1');
      assert.match(await lab.locator('[data-engineering-results]').textContent(),/90 mA/);
      await lab.getByLabel('Tension (V)').fill('13');
      assert.match(await lab.locator('[data-lab-status]').textContent(),/hors limites/);
      await lab.getByRole('button',{name:'Rétablir les paramètres'}).click();
      await lab.getByText('Résultats calculés.').waitFor();
      const report=lab.locator('form[data-report]');
      await report.locator('[name=hypothesis]').fill('La résistance limite le courant.');
      await report.locator('[name=prediction]').fill('Courant nominal de 20 mA.');
      await report.locator('[name=observations]').fill('La simulation donne 20 mA.');
      await report.locator('[name=conclusion]').fill('Résultat cohérent pour un composant idéal.');
      await report.getByRole('button').click();
      await lab.locator('[data-report-status]').filter({hasText:'Compte rendu enregistré'}).waitFor();
    }
    await page.goBack();
  }
  await page.evaluate(()=>go(11));
  await page.getByRole('button',{name:'Bureau d’études',exact:true}).click();
  const macro=page.waitForEvent('download');
  await page.getByRole('link',{name:'Télécharger la macro FreeCAD du coupon'}).click();
  assert.equal((await macro).suggestedFilename(),'au01-coupon.FCMacro');

  await page.getByLabel('Cahier des charges',{exact:true}).fill('Masse ≤ 1 kg, parcours sans contact.');
  await page.getByRole('button',{name:'Enregistrer le dossier',exact:true}).click();
  await page.getByText('Dossier enregistré.').waitFor();
  await page.getByRole('button',{name:'Hangar robotique',exact:true}).click();
  const missions=page.locator('.engineering-mission');
  assert.equal(await missions.count(),12);
  await missions.first().locator(':scope > summary').click();
  const mission=missions.first().locator('form');
  await mission.getByLabel('Mission documentée').check();
  await mission.getByRole('button',{name:'Enregistrer la mission'}).click();
  await mission.getByText(/Ajoute une preuve/).waitFor();
  await mission.getByLabel('Preuve ou observation').fill('Pesée : 910 g avec batterie.');
  await mission.getByRole('button',{name:'Enregistrer la mission'}).click();
  await mission.getByText('Mission enregistrée.').waitFor();
  const trials=page.locator('.engineering-validation');
  await trials.getByText('Détection et freinage',{exact:true}).click();
  const simulation=trials.locator('[data-engineering-trial="obstacle"][data-trial-mode="simulation"]');
  const physical=trials.locator('[data-engineering-trial="obstacle"][data-trial-mode="physical"]');
  await simulation.getByLabel('Conclusion').selectOption('conforme');
  await simulation.getByRole('button').click();
  assert.match(await simulation.getByRole('status').textContent(),/Renseigne le critère/);
  await simulation.getByLabel('Critère et conditions d’essai').fill('Distance ≤ 120 mm en simulation.');
  await simulation.getByLabel('Mesures, date et configuration').fill('Banc modèle 1, résultat 95 mm.');
  await simulation.getByRole('button').click();
  await simulation.getByText('Essai enregistré.').waitFor();
  await physical.getByLabel('Critère et conditions d’essai').fill('Robot sur sol A, cible fixe.');
  await physical.getByRole('button').click();
  await physical.getByText('Essai enregistré.').waitFor();
  assert.deepEqual(await page.evaluate(()=>Object.fromEntries(Object.entries(engineeringProject().trials.obstacle).map(([mode,value])=>[mode,value.outcome]))),{simulation:'conforme',physical:'pending'});
  const proofs=page.locator('#engineering-proofs');
  await proofs.locator('[name=theory]').fill('Bilan statique corrigé.');
  await proofs.locator('[name=simulation]').fill('Banc différentiel, trajectoire simulée.');
  await proofs.getByRole('button').click();
  await proofs.getByText('Preuves enregistrées.').waitFor();
  assert.equal(await page.evaluate(()=>engineeringProject().proofs.physical),'');
  for(const stage of ['initial','revised']){
    const grade=page.locator(`form[data-stage="${stage}"]`);
    for(const input of await grade.getByRole('spinbutton').all()){
      const max=Number(await input.getAttribute('max'));
      await input.fill(String(stage==='initial'?max-1:max));
    }
    await grade.getByRole('button').click();
    await grade.getByText('Évaluation enregistrée.').waitFor();
  }
  assert.equal(await page.evaluate(()=>engineeringGradeTotal(engineeringProject().grades.initial)),14);
  assert.equal(await page.evaluate(()=>engineeringGradeTotal(engineeringProject().grades.revised)),20);
  const portfolioPromise=page.waitForEvent('download');
  await page.getByRole('button',{name:'Exporter le portfolio AU-01'}).click();
  assert.match((await portfolioPromise).suggestedFilename(),/academia-portfolio-AU-01/);
  await page.getByRole('button',{name:'Examen · Fondements du robot mobile'}).click();
  assert.equal(await page.getByText('Corrigé et barème',{exact:true}).count(),5);
  const firstExam=page.locator('#engineering-exam-0');
  await firstExam.fill('Calcul du bilan.');
  await page.locator('#engineering-exam-0 + div + button').click();
  assert.equal(await page.evaluate(()=>S.notes[engineeringExamKey+':0']),'Calcul du bilan.');
  await page.goBack();
  for(const [id,title] of [['semestre1','Semestre 1'],['semestre2','Semestre 2']]){
    await page.getByRole('button',{name:'Examen · '+title,exact:true}).click();
    assert.equal(await page.getByText('Corrigé et barème',{exact:true}).count(),5);
    assert.equal(await page.locator('[data-exam-reference]').count(),5);
    const results=page.locator('.seminar-grades');
    assert.equal(await results.getAttribute('data-seminar-grades'),'engineering:au-01:exam:'+id);
    await page.locator('#engineering-diagnostic').click();
    const correct=await page.evaluate(id=>engineeringAssessments().find(entry=>entry.key.endsWith(id)).items.map(item=>item.quiz[2]),id);
    async function answer(firstOffset){
      for(let index=0;index<correct.length;index++){
        const value=(correct[index]+(index===0?firstOffset:0))%3;
        await page.locator(`[name="question-${index}"][value="${value}"]`).check();
      }
      await page.getByRole('button',{name:'Corriger mon bilan'}).click();
      await page.getByRole('heading',{name:'Résultat · Bilan de maîtrise · '+title}).waitFor();
    }
    await answer(1);
    assert.match(await page.locator('#assessment-title, h2 + [role=status]').textContent(),/5 sur 6/);
    const review=await page.evaluate(id=>{
      const {course,lesson}=engineeringAssessments().find(entry=>entry.key.endsWith(id)).items[0];
      return S.reviews[lessonProgressKey(course.key,lesson.id)];
    },id);
    assert.equal(review.correct,false);
    await page.locator('[data-assessment-item="0"]').click();
    await page.locator('#history-notes').waitFor({state:'attached'});
    await page.goBack();
    await page.getByRole('button',{name:'Refaire le bilan'}).click();
    await answer(0);
    assert.deepEqual(await page.evaluate(id=>S.assessments['mecatronique-bilan-'+id],id),{last:6,best:6,total:6});
    assert.equal(await page.evaluate(()=>S.engineeringMastery),undefined);
    await page.evaluate(()=>showSpace('Hangar robotique'));
  }
  await page.evaluate(()=>spaceLesson('informatique','tests'));
  const tutor=page.locator('details').filter({has:page.locator('[data-local-tutor]')}).last();
  await tutor.locator('summary').first().click();
  assert.equal(await tutor.getByLabel('Rôle').locator('option').count(),8);
  await tutor.getByLabel('Rôle').selectOption('Correcteur');
  await tutor.getByText('Revue du raisonnement ou du code').waitFor();
  assert.match(await tutor.getByRole('textbox').inputValue(),/tests de frontière/);
}

async function verifyYearOneUpdate(page) {
  await page.evaluate(()=>openCurriculumYear(0));
  for (const index of [0,1]) {
    const semester=page.locator('.curriculum-semester').nth(index);
    assert.equal(await semester.locator('[data-curriculum-lesson^="robotique:"]').count(),6);
  }
  await page.locator('[data-curriculum-lesson="robotique:architecture-interfaces"]').click();
  await page.getByRole('button',{name:'Leçon suivante',exact:true}).click();
  assert.match(await page.locator('.reading-title').textContent(),/Repères et odométrie/);
  await page.getByText('Rappel des prérequis (facultatif)',{exact:true}).click();
  await page.locator('[data-robot-prerequisite="physique:referentiels"]').click();
  assert.match(await page.locator('.reading-title').textContent(),/référentiel/i);

  await page.evaluate(()=>spaceLesson('robotique','cycle-validation'));
  assert.ok(await page.getByRole('heading',{name:/Exemple guidé : la conclusion qui correspond à la preuve/}).filter({visible:true}).first().isVisible());
  assert.ok(await page.getByText(/80,1 mm et n’établit pas la conformité/).filter({visible:true}).first().isVisible());
  await page.evaluate(()=>showSpace('Hangar robotique'));
  assert.equal(await page.locator('[data-engineering-requirement]').count(),12);
  assert.ok(await page.getByText(/conserve la preuve physique « À faire »/).isVisible());
  const requirement=page.locator('[data-engineering-requirement="F04"]');
  await requirement.locator(':scope > summary').click();
  const simulated=requirement.locator('[data-acceptance-mode="simulation"]');
  const physical=requirement.locator('[data-acceptance-mode="physical"]');
  await simulated.locator('[name=outcome]').selectOption('conforme');
  await simulated.getByRole('button',{name:'Enregistrer la preuve'}).click();
  await simulated.getByRole('status').filter({hasText:'Indique la configuration'}).waitFor();
  await simulated.locator('[name=configuration]').fill('Simulation v1, cas de donnée périmée');
  await simulated.locator('[name=evidence]').fill('Arrêt consigné après 101 ms.');
  await simulated.getByRole('button',{name:'Enregistrer la preuve'}).click();
  await simulated.getByRole('status').filter({hasText:'Preuve enregistrée'}).waitFor();
  assert.equal(await physical.locator('[name=outcome]').inputValue(),'pending');
  await simulated.locator('[name=evidence]').fill('Variante : ordre toujours actif à 101 ms.');
  await simulated.locator('[name=outcome]').selectOption('ecart');
  await simulated.getByRole('button',{name:'Enregistrer la preuve'}).click();
  await simulated.getByText('Historique (2)',{exact:true}).click();
  await simulated.getByText('Arrêt consigné après 101 ms.',{exact:true}).waitFor();
  await page.evaluate(()=>showSpace('Portfolio'));
  await page.locator('[data-portfolio-project="au-01"]').locator('..').locator(':scope > summary').click();
  assert.match(await page.getByText(/F04 · Lecture invalide/).textContent(),/Simulation · Écart à examiner.*Robot ou pièce physique · À faire/);
  await page.locator('[data-portfolio-acceptance="au-01"]').click();
  await page.getByRole('heading',{name:'Exigences F01–F12'}).waitFor();

  await page.evaluate(()=>showEngineeringExam('dossier-annuel'));
  await page.locator('#engineering-exam-0').fill('Schéma annoté des trois flux.');
  await page.locator('#engineering-exam-0 + div + button').click();
  await page.locator('#engineering-exam-revision-0').locator('..').locator(':scope > summary').click();
  await page.locator('#engineering-exam-revision-0').fill('Seconde copie et preuve F04.');
  await page.locator('#engineering-exam-revision-0 + div + button').click();
  const key='engineering:au-01:exam:dossier-annuel:0';
  await page.evaluate(key=>openNotebookLesson(key+':revision'),key);
  assert.equal(await page.locator('#engineering-exam-revision-0').inputValue(),'Seconde copie et preuve F04.');
  assert.equal(await page.evaluate(key=>S.notes[key],key),'Schéma annoté des trois flux.');
}

async function verifyPlanningAndMastery(page) {
  for(const [course,id] of [['physique','moments'],['robotique','mobile-differentiel']]){
    await page.evaluate(([course,id])=>spaceLesson(course,id),[course,id]);
    await validateEssential(page);
  }
  await page.evaluate(()=>showSpace('Planning'));
  const planning=page.locator('.personal-planning');
  await planning.getByText('Modifier mon planning',{exact:true}).click();
  for(const input of await planning.locator('[name^=day-]').all())await input.fill('60');
  await planning.getByRole('button',{name:'Enregistrer le planning'}).click();
  await planning.getByRole('button',{name:'Tout',exact:true}).click();
  const project=planning.getByRole('button',{name:'Projet · AU-01 · Dimensionnement'});
  const lab=planning.getByRole('button',{name:/Travaux pratiques · /}).first();
  await lab.click();
  await page.getByRole('heading',{name:'Laboratoire de mécatronique'}).waitFor();
  await page.goBack();
  await project.click();
  assert.equal(await page.locator('[data-mission="2"]').locator('..').getAttribute('open'),'');
  await page.evaluate(()=>go(12));
  const competency=page.locator('[data-competency-id]').first();
  await competency.locator('summary').first().click();
  const form=competency.locator('[data-mastery-form]');
  await form.locator('[name=level]').selectOption('2');
  await form.locator('[name=proof]').fill('Je vérifie le signe du moment et son unité.');
  await form.getByRole('button',{name:'Enregistrer mon autoévaluation'}).click();
  await form.getByRole('status').filter({hasText:'Autoévaluation enregistrée.'}).waitFor();
}

async function verifyPortfolio(page,selector) {
  await page.evaluate(()=>showSpace('Portfolio'));
  await page.getByRole('heading',{name:'Mon portfolio'}).waitFor();
  await page.locator('#portfolio-filter').selectOption('projects');
  assert.equal(await page.locator('[data-portfolio-section]:visible').count(),1);
  await page.locator('[data-portfolio-project="au-01"]').locator('..').locator(':scope > summary').click();
  assert.match(await page.getByRole('heading',{name:'Essais physiques'}).locator('+ ul').textContent(),/Détection et freinage · À faire/);
  const downloading=page.waitForEvent('download');
  await page.getByRole('button',{name:'Exporter mon portfolio'}).click();
  const data=JSON.parse(await readFile(await (await downloading).path(),'utf8'));
  assert.equal(data.format,'academia-portfolio');
  assert.equal(data.mastery[0].records[0].level,2);
  assert.equal(data.engineeringProjects['au-01'].trials.obstacle.physical.outcome,'pending');
  assert.equal(data.engineeringProjects['au-01'].acceptance.F04.simulation.length,2);
  assert.equal(data.engineeringProjects['au-01'].acceptance.F04.physical,undefined);
  assert.equal(data.labs.find(lab=>lab.id==='circuits').reports[0].observations,'La simulation donne 20 mA.');
  assert.ok(data.seminars.some(seminar=>seminar.grades.revised===16));
  assert.ok(data.assessments.some(row=>row.title==='Bilan de maîtrise · Semestre 2'&&row.best===6));
  await selector.selectOption('libre');
  await page.evaluate(()=>go(6));
  await page.getByRole('button',{name:'Mon portfolio'}).click();
  await page.locator('#portfolio-filter').selectOption('labs');
  assert.equal(await page.locator('[data-portfolio-lab="circuits"]').count(),1);
  await selector.selectOption(mode);
}

async function verify(browser, options) {
  const context = await browser.newContext(options);
  try {
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror',error=>errors.push(error.message));
    page.on('dialog',dialog=>dialog.accept());
    await page.goto(process.env.CAMPUS_URL || 'http://localhost:8765/');
    const selector = page.getByLabel('Mode d’étude');
    assert.equal(await selector.inputValue(),'libre');
    await page.evaluate(()=>go(15));
    const input=page.locator('input[data-campus-change="restore"]');
    await input.setInputFiles({name:'ancienne-sauvegarde.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(oldBackup))});
    await page.getByText('Sauvegarde restaurée.').waitFor();
    await selector.selectOption(mode);
    await page.getByRole('heading',{name:'Faculté des sciences de l’ingénieur'}).waitFor();
    assert.equal(await page.locator('[data-curriculum-year]').count(),5);
    await page.locator('[data-curriculum-year="0"]').click();
    assert.equal(await page.locator('.curriculum-semester').count(),2);
    assert.ok(await page.locator('.curriculum-badge').count()>5);
    const physics = page.locator('[data-curriculum-lesson="physique:forces"]');
    assert.match(await physics.textContent(),/✓/);
    const math = page.locator('[data-curriculum-lesson="math:fondements-2"]');
    assert.match(await math.textContent(),/✓/);
    await physics.click();
    await page.evaluate(()=>jumpToStudySection('history-notes'));
    assert.equal(await page.locator('#history-notes').inputValue(),oldBackup.notes['physique:forces']);
    await page.locator('#history-notes + div + button').click();
    await page.locator('#history-notes').fill('Même note dans les deux modes');
    await page.locator('#history-notes + div + button').click();
    await page.goBack();
    await physics.waitFor();
    assert.match(await physics.textContent(),/✓/);
    await selector.selectOption('libre');
    await page.getByRole('button',{name:'Année 1 · Comprendre le monde',exact:true}).click();
    await page.locator('.subject-card').getByRole('button',{name:'Physique',exact:true}).click();
    const title = await page.evaluate(()=>locateLesson('physique','forces').lesson.title);
    await page.locator('.lesson-title').filter({has:page.getByText(title,{exact:true})}).click();
    assert.equal(await page.locator('#history-notes').inputValue(),'Même note dans les deux modes');
    await validateEssential(page);
    await selector.selectOption(mode);
    await page.evaluate(()=>showSpace('Planning'));
    const courses=await page.locator('.personal-planning select[name=priority] option').evaluateAll(options=>options.map(option=>option.value));
    assert.ok(courses.includes('physique'));
    assert.ok(courses.includes('math'));
    assert.ok(!courses.includes('histoire'));
    await page.evaluate(()=>showSpace('Laboratoire'));
    assert.equal(await page.locator('.au-campus-activities summary').filter({hasText:'La naissance des civilisations'}).count(),0);
    await page.evaluate(()=>go(13));
    assert.equal(await page.locator('#curriculum-progress article').count(),5);
    assert.equal(await page.evaluate(()=>S.history['evolution-humaine']),true);
    assert.equal(await page.evaluate(()=>S.seminarGrades['physique:forces:seminaire'].revised),16);
    assert.equal(await page.evaluate(()=>S.lessonRevisions['physique:forces']>=1),true);

    await verifyEngineering(page);
    await verifyYearOneUpdate(page);
    await verifyPlanningAndMastery(page);
    await verifyPortfolio(page,selector);
    await page.evaluate(()=>go(15));
    const downloading=page.waitForEvent('download');
    await page.getByRole('button',{name:'Exporter ma sauvegarde',exact:true}).click();
    const download=await downloading;
    await page.evaluate(()=>{
      const {acceptance,...project}=engineeringProject();
      const notes={...S.notes};
      delete notes['engineering:au-01:exam:dossier-annuel:0:revision'];
      auditSave({engineeringProjects:{...S.engineeringProjects,'au-01':project},notes});
    });
    await selector.selectOption('libre');
    await page.evaluate(()=>go(15));
    await input.setInputFiles(await download.path());
    await page.getByText('Sauvegarde restaurée.').waitFor();
    assert.equal(await selector.inputValue(),mode);
    assert.equal(await page.evaluate(()=>S.notes['physique:forces']),'Même note dans les deux modes');
    assert.equal(await page.evaluate(()=>engineeringProject().missions[1].evidence),'Pesée : 910 g avec batterie.');
    assert.equal(await page.evaluate(()=>engineeringGradeTotal(engineeringProject().grades.revised)),20);
    assert.equal(await page.evaluate(()=>engineeringProject().trials.obstacle.simulation.evidence),'Banc modèle 1, résultat 95 mm.');
    assert.equal(await page.evaluate(()=>engineeringProject().acceptance.F04.simulation.length),2);
    assert.equal(await page.evaluate(()=>S.notes['engineering:au-01:exam:dossier-annuel:0:revision']),'Seconde copie et preuve F04.');
    assert.equal(await page.evaluate(()=>S.notes['mathematiques-appliquees:equations-calibrage:td:0']),'Résidu de −2 mm.');

    assert.equal(await page.evaluate(()=>S.engineeringLabReports.circuits[0].observations),'La simulation donne 20 mA.');
    assert.equal(await page.evaluate(()=>S.assessments['mecatronique-bilan-semestre2'].best),6);
    assert.equal(await page.evaluate(()=>engineeringMasteryLevel(engineeringCompetencies[0][0])),2);
    await page.waitForFunction(()=>navigator.serviceWorker.controller);
    await context.setOffline(true);
    await page.reload();
    assert.equal(await selector.inputValue(),mode);
    await page.evaluate(()=>go(12));
    await page.locator('[data-curriculum-year="0"]').click();
    await math.click();
    assert.equal(await page.locator('[data-math-assessed]').isChecked(),true);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true);
    await page.evaluate(()=>showSpace('Hangar robotique'));
    await page.getByRole('heading',{name:'Hangar robotique',exact:true}).waitFor();
    assert.equal(await page.evaluate(()=>engineeringProject().fields.requirements),'Masse ≤ 1 kg, parcours sans contact.');
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true);
    assert.match(await page.locator('[data-engineering-requirement="F04"] > summary').textContent(),/Écart à examiner.*À faire/);
    await page.evaluate(()=>showEngineeringExam('dossier-annuel'));
    assert.equal(await page.locator('#engineering-exam-revision-0').inputValue(),'Seconde copie et preuve F04.');
    assert.deepEqual(errors,[]);
  } finally {
    await context.close();
  }
}

async function verifyNarrowKeyboard(browser) {
  const context=await browser.newContext({viewport:{width:320,height:680},hasTouch:true,isMobile:true});
  try {
    const page=await context.newPage();
    await page.goto(process.env.CAMPUS_URL || 'http://localhost:8765/');
    const campus=page.locator('#campus-shortcuts [data-tab="11"]');
    await campus.focus();
    await page.keyboard.press('Enter');
    const heading=page.getByRole('heading',{name:'Le campus universitaire',exact:true});
    await heading.waitFor();
    assert.equal(await heading.evaluate(node=>document.activeElement===node),true);
    await page.keyboard.press('Tab');
    const search=page.getByRole('searchbox',{name:'Rechercher un espace'});
    const directory=page.locator('#view');
    assert.match(await directory.ariaSnapshot(),/searchbox "Rechercher un espace"/);
    assert.equal(await search.evaluate(node=>document.activeElement===node),true);
    await search.fill('hangar');
    const filteredTree=await directory.ariaSnapshot();
    assert.match(filteredTree,/status: 1 espace/);
    assert.doesNotMatch(filteredTree,/Bureau d’études/);
    const filters=directory.getByRole('group',{name:'Catégories du campus'}).getByRole('button');
    assert.equal(await filters.count(),4);
    assert.deepEqual(await filters.allTextContents(),['Tous','Étudier','Expérimenter','Approfondir']);
    assert.equal(await filters.first().getAttribute('aria-pressed'),'true');
    for(let i=0;i<4;i++){
      await page.keyboard.press('Tab');
      assert.equal(await filters.nth(i).evaluate(node=>document.activeElement===node),true);
      assert.ok((await filters.nth(i).boundingBox()).height>=44);
    }
    await page.keyboard.press('Tab');
    const hangar=page.getByRole('button',{name:'Hangar robotique',exact:true});
    assert.equal(await hangar.evaluate(node=>document.activeElement===node),true);
    assert.ok((await hangar.boundingBox()).height>=44);
    await page.keyboard.press('Enter');
    await page.getByRole('heading',{name:'Hangar robotique',exact:true}).waitFor();
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true);
    await page.goBack();
    await heading.waitFor();
    assert.equal(await search.inputValue(),'hangar');
    assert.equal(await hangar.evaluate(node=>document.activeElement===node),true);
    for(let i=3;i>=0;i--){
      await page.keyboard.press('Shift+Tab');
      assert.equal(await filters.nth(i).evaluate(node=>document.activeElement===node),true);
    }
    await page.keyboard.press('Shift+Tab');
    assert.equal(await search.evaluate(node=>document.activeElement===node),true);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true);
  }finally{await context.close();}
}

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
  try {
    await verify(browser,{viewport:{width:1280,height:800}});
    await verify(browser,devices['Pixel 7']);
    await verifyNarrowKeyboard(browser);
    console.log('Cursus : navigation, badges, sauvegardes, laboratoires, AU-01, tutorat, examen et accès hors connexion vérifiés.');
  } finally {
    await browser.close();
  }
})().catch(error=>{console.error(error);process.exitCode=1;});
