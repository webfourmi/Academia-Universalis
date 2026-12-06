const {validateEssential}=require('./helpers/lesson-path.cjs');
const assert = require('node:assert/strict');
const {chromium} = require('playwright');

const courseIds=['evolution-humaine','migrations-humaines','mobilites','neolithiques',
  'villages-neolithiques','methodes-archeologiques'];
const examKey='synthese:histoire-cycle1-origines';
const url=process.env.CAMPUS_URL || 'http://localhost:8765/';

async function submitCopy(panel,key,text) {
  const field=panel.locator(`[data-history-copy="${key}"]`);
  if(!await field.isVisible())await field.locator('..').getByRole('button',{name:'Modifier'}).click();
  await field.fill(text);
  await field.locator('..').getByRole('button',{name:'Enregistrer',exact:true}).click();
  assert.equal(await field.inputValue(),text);
}

async function submitWork(panel,key) {
  await submitCopy(panel,key,'Premier travail '+key);
  await panel.getByText('Remédiation et seconde production',{exact:true}).click();
  await submitCopy(panel,key+':revision','Révision '+key);
  const grades=panel.locator(`[data-seminar-grades="${key}"]`);
  await grades.locator('[name=first]').fill('0');
  await grades.locator('[name=revised]').fill('16.5');
  await grades.getByRole('button',{name:'Enregistrer les notes'}).click();
  assert.equal(await grades.locator('[name=first]').inputValue(),'0');
  assert.match(await grades.locator('[data-grade-delta]').textContent(),/16,5/);
}

async function check(browser,width) {
  const context=await browser.newContext({viewport:{width,height:844},hasTouch:width<500,isMobile:width<500});
  const page=await context.newPage();
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  page.on('dialog',dialog=>dialog.accept());
  try {
    await page.goto(url);
    await page.waitForFunction(()=>navigator.serviceWorker.controller);
    for(const id of courseIds) {
      await page.evaluate(id=>spaceLesson('histoire',id,'lesson-history-td'),id);
      assert.equal(await page.evaluate(()=>document.activeElement.id),'lesson-history-td');
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+3));
      if(id==='evolution-humaine'){
        const figure=page.getByRole('img',{name:/Humains, chimpanzés et bonobos/});
        assert.equal(await figure.count(),1);
        assert.match(await figure.getAttribute('viewBox'),/0 0 360 132/);
        assert.match(await figure.locator('..').locator('figcaption').textContent(),/Prüfer/);
      }
      const key='histoire:'+id+':td:0';
      const panel=page.locator('#lesson-history-td').locator('..');
      await submitWork(panel,key);
      const citation=page.locator('li[id^=source-] a').first();
      assert.equal(await citation.getAttribute('target'),'_blank');
      assert.equal(await citation.getAttribute('rel'),'noopener');
      if(width<500){
        await page.evaluate(()=>jumpToStudySection('history-quiz'));
        const principal=page.locator('#history-quiz');
        assert.equal(await principal.locator('fieldset').count(),1,id);
        const complement=page.locator('#lesson-quiz-complement');
        if(id==='evolution-humaine'){
          assert.equal(await page.locator('[data-evo-answer]').count(),4);
        }else{
          assert.equal(await complement.locator('fieldset').count(),4,id);
          for(const input of await complement.locator('fieldset input:first-of-type').all()){
            if((await input.getAttribute('value'))==='0')await input.check();
          }
          await complement.getByRole('button',{name:'Vérifier mes réponses'}).click();
          assert.match(await complement.getByRole('status').textContent(),/[0-4] \/ 4/,id);
          assert.equal(await complement.locator('[data-complement-feedback]').filter({hasText:/Réponse/}).count(),4,id);
        }
      }
    }

    await page.evaluate(()=>showSpace('Atelier'));
    const history=page.locator('.au-campus-activities details').filter({has:page.locator('summary').filter({hasText:/La naissance des civilisations.*Année 1/})});
    await history.locator('summary').click();
    for(const title of await page.evaluate(()=>Object.values(historyCycleOneWork).map(w=>w.title))){
      assert.equal(await history.getByRole('button',{name:title,exact:true}).count(),1,title);
    }
    await page.getByRole('button',{name:'Habiter ou revenir ?',exact:true}).click();
    assert.equal(await page.evaluate(()=>document.activeElement.id),'lesson-history-td');

    await page.evaluate(()=>{
      const i=studyItems().find(item=>item.lesson.id==='evolution-humaine');
      S.history={...S.history,[i.key]:true};
      const key='histoire:evolution-humaine:td:0';
      const copy=S.notes[key];
      delete S.notes[key];
      const plan={dailyMinutes:Array(7).fill(60),priority:'histoire',from:'',to:''};
      const slot=adaptiveSchedule(plan,studyItems()).find(s=>s.kind==='td');
      if(!slot || slot.lessonId!==i.lesson.id)throw Error('TD absent du planning');
      S.notes[key]=copy;
      save();
      openPlanningActivity(slot);
    });
    assert.equal(await page.evaluate(()=>document.activeElement.id),'lesson-history-td');

    await page.evaluate(()=>openSubjectNotebook(notebookCourseSubject(histoire)));
    const revisedKey='histoire:evolution-humaine:td:0:revision';
    const note=page.locator(`[data-note-key="${revisedKey}"]`);
    await note.getByRole('button',{name:/Fouille.*seconde production/i}).click();
    assert.equal(await page.evaluate(()=>document.activeElement.id),'lesson-history-td');
    assert.equal(await page.locator(`[data-history-copy="${revisedKey}"]`).inputValue(),'Révision histoire:evolution-humaine:td:0');

    await page.evaluate(()=>openHistoryCycleOneExam());
    await submitWork(page.locator('#history-cycle-one-assessment').locator('..'),examKey);
    await page.evaluate(()=>go(15));
    const downloading=page.waitForEvent('download');
    await page.getByRole('button',{name:'Exporter ma sauvegarde'}).click();
    const backup=await downloading;
    await page.evaluate(()=>{S.notes={};S.seminarGrades={};save();});
    await page.locator('input[data-campus-change="restore"]').setInputFiles(await backup.path());
    await page.getByText('Sauvegarde restaurée.').waitFor();
    assert.equal(await page.evaluate(key=>S.notes[key+':revision'],examKey),'Révision '+examKey);
    assert.deepEqual(await page.evaluate(key=>S.seminarGrades[key],examKey),{first:0,revised:16.5});
    assert.equal(await page.evaluate(()=>portfolioSnapshot().seminars.filter(s=>s.grades.first===0).length),7);

    await context.setOffline(true);
    await page.reload();
    await page.evaluate(()=>spaceLesson('histoire','evolution-humaine','lesson-history-td'));
    const key='histoire:evolution-humaine:td:0';
    assert.equal(await page.locator(`[data-history-copy="${key}"]`).inputValue(),'Premier travail '+key);
    assert.equal(await page.getByRole('img',{name:/Deux matériaux, deux estimations/}).count(),1);
    assert.equal(await page.getByRole('img',{name:/Humains, chimpanzés et bonobos/}).count(),1);
    assert.equal(await page.locator('#pleistocene-title').count(),1);
    await page.evaluate(()=>openHistoryCycleOneExam());
    assert.match(await page.locator('#history-cycle-one-assessment').textContent(),/Origines et méthodes/);
    assert.deepEqual(errors,[]);
  } finally { await context.close(); }
}

async function checkCities(browser,width) {
  const context=await browser.newContext({viewport:{width,height:844},hasTouch:width<500,isMobile:width<500});
  const page=await context.newPage();
  const errors=[];
  page.setDefaultTimeout(12000);
  page.on('pageerror',error=>errors.push(error.message));
  page.on('dialog',dialog=>dialog.accept());
  try {
    await page.goto(url);
    await page.waitForFunction(()=>navigator.serviceWorker.controller);
    const ids=await page.evaluate(()=>historyCycleTwoIds);
    assert.deepEqual(ids,['uruk','nil','nubie-kerma','indus','chine','ameriques']);
    await page.evaluate(()=>showCivilisations());
    const comparison=page.getByText('Cycle II · Premières villes et États · 18 h',{exact:true});
    await comparison.click();
    assert.equal(await page.getByRole('heading',{name:'Synthèse comparative'}).isVisible(),true);
    assert.equal(await page.getByRole('region',{name:'Comparer les dossiers par terrain'}).locator('tbody tr').count(),7);

    await page.evaluate(()=>showSpace('Atelier'));
    const history=page.locator('.au-campus-activities details').filter({has:page.locator('summary').filter({hasText:/La naissance des civilisations.*Année 1/})});
    await history.locator('summary').click();
    for(const id of ids){
      const title=await page.evaluate(id=>historyCycleTwoWork[id].title,id);
      const button=history.getByRole('button',{name:title,exact:true});
      assert.equal(await button.count(),1,title);
    }
    await history.getByRole('button',{name:/Enquêter sur l’autorité en Nubie/}).click();
    assert.equal(await page.evaluate(()=>document.activeElement.id),'lesson-history-td');

    for (const id of ids) {
      await page.evaluate(id=>spaceLesson('histoire',id,'lesson-history-td'),id);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+3),id);
      assert.ok(await page.locator('[data-history-evidence] svg[role="img"]').count()>0,id);
      await validateEssential(page);
      const key='histoire:'+id+':td:0';
      await submitWork(page.locator('#lesson-history-td').locator('..'),key);
      const citation=page.locator('li[id^=source-] a').first();
      assert.equal(await citation.getAttribute('target'),'_blank');
      assert.equal(await citation.getAttribute('rel'),'noopener');
    }
    await page.evaluate(()=>{
      const i=studyItems().find(item=>item.lesson.id==='nubie-kerma');
      const key='histoire:nubie-kerma:td:0';
      const first=S.notes[key];
      delete S.notes[key];
      const plan={dailyMinutes:Array(7).fill(35),priority:'histoire',from:'',to:''};
      const eligible=adaptiveSchedule(plan,studyItems()).find(s=>s.kind==='td');
      const tooShort=adaptiveSchedule({...plan,dailyMinutes:Array(7).fill(34)},[i]).some(s=>s.kind==='td');
      S.notes[key]=first;
      save();
      if(!eligible || eligible.lessonId!==i.lesson.id || tooShort) throw Error('Créneau du TD incorrect');
      openPlanningActivity(eligible);
    });
    assert.equal(await page.evaluate(()=>document.activeElement.id),'lesson-history-td');

    await page.evaluate(()=>jumpToStudySection('history-city-practice'));
    const practiceKey='histoire:nubie-kerma:entrainement';
    await submitCopy(page.locator('[data-history-city-practice]'),practiceKey,'Analyse de deux contextes');
    await page.evaluate(()=>openSubjectNotebook(notebookCourseSubject(histoire)));
    const note=page.locator(`[data-note-key="${practiceKey}"]`);
    await note.getByRole('button',{name:/Entraînement · Nubie/}).click();
    assert.equal(await page.evaluate(()=>document.activeElement.id),'history-city-practice');
    assert.equal(await page.locator(`[data-history-copy="${practiceKey}"]`).inputValue(),'Analyse de deux contextes');

    await page.evaluate(()=>showAdaptiveRevision());
    await page.getByText('Ma maîtrise des connaissances',{exact:true}).click();
    await page.getByText('Maîtrise par notion',{exact:true}).click();
    assert.equal(await page.getByText('Pré-Kerma, habiter et stocker',{exact:true}).count(),1);

    const exam='synthese:histoire-cycle2-villes-etats';
    await page.evaluate(()=>openHistoryCycleTwoExam());
    await submitWork(page.locator('#history-cycle-two-assessment').locator('..'),exam);
    await page.evaluate(()=>openSubjectNotebook('Travaux de synthèse'));
    const revised=page.locator(`[data-note-key="${exam}:revision"]`);
    await revised.getByRole('button',{name:/Évaluation du cycle II.*Seconde production/}).click();
    assert.equal(await page.evaluate(()=>document.activeElement.id),'history-cycle-two-assessment');
    assert.equal(await page.locator(`[data-history-copy="${exam}:revision"]`).inputValue(),'Révision '+exam);

    await page.evaluate(()=>go(15));
    const downloading=page.waitForEvent('download');
    await page.getByRole('button',{name:'Exporter ma sauvegarde'}).click();
    const backup=await downloading;
    await page.evaluate(()=>{S.notes={};S.seminarGrades={};S.history={};save();});
    await page.locator('input[data-campus-change="restore"]').setInputFiles(await backup.path());
    await page.getByText('Sauvegarde restaurée.').waitFor();
    assert.equal(await page.evaluate(()=>portfolioSnapshot().seminars.filter(s=>s.grades.first===0).length),7);
    for(const id of ids)assert.equal(await page.evaluate(id=>Boolean(S.history[id]),id),true);

    await context.setOffline(true);
    await page.reload();
    await page.evaluate(()=>spaceLesson('histoire','nubie-kerma','lesson-history-td'));
    const td='histoire:nubie-kerma:td:0';
    assert.equal(await page.locator(`[data-history-copy="${td}:revision"]`).inputValue(),'Révision '+td);
    assert.equal(await page.locator('[data-history-evidence] svg').count(),1);
    await page.evaluate(()=>openHistoryCycleTwoExam());
    assert.match(await page.locator('#history-cycle-two-assessment').textContent(),/Premières villes et États/);
    assert.deepEqual(errors,[]);
  } finally { await context.close(); }
}

async function checkPerse(browser) {
  const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  try {
    const page=await context.newPage();
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
    await page.waitForFunction(()=>navigator.serviceWorker.controller);
    await page.evaluate(()=>showCivilisations());
    await page.getByText('Explorer librement les enseignements d’histoire',{exact:true}).click();
    const navigation=page.getByText('Cycle III · Royaumes et empires d’Asie',{exact:true}).locator('..');
    assert.equal(await navigation.locator('h4').filter({hasText:'Cycle III'}).locator('+ ul button').count(),6);
    await navigation.getByRole('button',{name:/Perse achéménide/}).first().click();
    assert.equal(await page.locator('#history-perse-map svg').count(),1);
    await page.evaluate(()=>jumpToStudySection('history-critical-documents'));
    assert.equal(await page.locator('#history-critical-documents article').count(),2);
    assert.match(await page.locator('#history-document-1 a').getAttribute('href'),/#page=384/);
    const key='histoire:perse-achemenide:td:0';
    await page.evaluate(()=>jumpToStudySection('lesson-history-td'));
    await submitWork(page.locator('#lesson-history-td').locator('..'),key);
    await page.evaluate(()=>jumpToStudySection('lesson-seminar'));
    await page.locator('#seminar-answer').fill('DB I et PF 1321 documentent des opérations différentes.');
    await page.getByRole('button',{name:'Préparer une demande de correction'}).click();
    assert.match(await page.locator('[data-lesson-tutor] textarea').inputValue(),/PF 1321/);
    await context.setOffline(true);
    await page.reload();
    await page.evaluate(()=>spaceLesson('histoire','perse-achemenide','lesson-history-td'));
    assert.equal(await page.locator(`[data-history-copy="${key}:revision"]`).inputValue(),'Révision '+key);
    assert.equal(await page.locator('#history-perse-map svg').count(),1);
    await page.evaluate(()=>jumpToStudySection('lesson-seminar'));
    assert.match(await page.locator('#seminar-answer').inputValue(),/opérations différentes/);
    await page.evaluate(()=>spaceLesson('histoire','han-xuanquan','lesson-history-td'));
    const hanKey='histoire:han-xuanquan:td:0';
    await submitWork(page.locator('#lesson-history-td').locator('..'),hanKey);
    await page.evaluate(()=>openHistoryCycleThreeExam());
    const examKey='synthese:histoire-cycle3-royaumes-asie';
    await submitWork(page.locator('#history-cycle-three-assessment').locator('..'),examKey);
    await page.reload();
    await page.evaluate(()=>openHistoryCycleThreeExam());
    assert.equal(await page.locator(`[data-history-copy="${examKey}:revision"]`).inputValue(),'Révision '+examKey);
    await page.evaluate(()=>showCivilisations());
    await page.getByText('Explorer librement les enseignements d’histoire',{exact:true}).click();
    const mediterranean=page.getByText('Cycle IV · Méditerranée et empires',{exact:true}).locator('+ ul');
    assert.equal(await mediterranean.getByRole('button').count(),6);
    await mediterranean.getByRole('button',{name:/Carthage/}).click();
    await page.locator('#history-next').click();
    assert.match(await page.locator('.reading-title').textContent(),/Athènes/);
    await page.locator('#history-prev').click();
    await page.evaluate(()=>jumpToStudySection('lesson-history-td'));
    await submitWork(page.locator('#lesson-history-td').locator('..'),'histoire:pheniciens-carthage:td:0');
    await page.evaluate(()=>showCivilisations());
    await page.getByText('Explorer librement les enseignements d’histoire',{exact:true}).click();
    await mediterranean.getByRole('button',{name:/Auguste/}).click();
    assert.equal(await page.evaluate(()=>JSON.parse(localStorage.au).notes['histoire:pheniciens-carthage:td:0:revision']),'Révision histoire:pheniciens-carthage:td:0');
    await page.evaluate(()=>openHistoryCycleFourExam());
    assert.match(await page.locator('#history-cycle-four-assessment').textContent(),/Une image, un port et une décision/);
    await page.evaluate(()=>spaceLesson('antiquite','auguste','lesson-history-td'));
    const augustKey='antiquite:auguste:td:0';
    await submitWork(page.locator('#lesson-history-td').locator('..'),augustKey);
    assert.equal(await page.evaluate(key=>lessonForNote(key+':revision').lesson.id,augustKey),'auguste');
    await page.evaluate(()=>showCivilisations());
    assert.equal(await page.locator('#history-progress').getAttribute('max'),'36');
    await page.getByText('Explorer librement les enseignements d’histoire',{exact:true}).click();
    for(const cycle of ['V · Mondes africains','VI · Connexions']){
      assert.equal(await page.getByRole('heading',{name:new RegExp('Cycle '+cycle)}).locator('+ ul button').count(),6);
    }
    await page.evaluate(()=>spaceLesson('histoire','oceanie-lapita','lesson-history-td'));
    assert.match(await page.locator('#lesson-history-td').textContent(),/Matière, style et date/);
    await page.evaluate(()=>openHistoryAssessment('history-annual-assessment'));
    await submitWork(page.locator('#history-annual-assessment').locator('..'),'synthese:histoire-annee-1');
    await page.reload();
    await page.evaluate(()=>openHistoryAssessment('history-annual-assessment'));
    assert.equal(await page.locator('[data-history-copy="synthese:histoire-annee-1:revision"]').inputValue(),'Révision synthese:histoire-annee-1');
    assert.equal(await page.locator('[data-seminar-grades="synthese:histoire-annee-1"] [name=revised]').inputValue(),'16.5');
    assert.deepEqual(errors,[]);
  } finally {await context.close();}
}

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
  try {
    if(process.env.PERSE_ONLY){await checkPerse(browser);return;}
    await check(browser,390);
    await check(browser,1366);
    console.log('Cycle I · six TD, évaluation, notes, carnet et portfolio, planning, sauvegarde et hors connexion sur deux vues.');
    await checkCities(browser,390);
    await checkCities(browser,1366);
    await checkPerse(browser);
    console.log('Histoire A1 sur écran mobile · six cycles, leçons et TD des cycles III à V, dossier annuel, copies et notes hors connexion.');
    console.log('Cycle II · six TD uniques, entraînement, examen, révisions, deux notes, carnet, planning, progression et hors connexion sur deux vues.');
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
