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
      const key='histoire:'+id+':td:0';
      const panel=page.locator('#lesson-history-td').locator('..');
      await submitWork(panel,key);
      const citation=page.locator('li[id^=source-] a').first();
      assert.equal(await citation.getAttribute('target'),'_blank');
      assert.equal(await citation.getAttribute('rel'),'noopener');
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
    await page.locator('input[onchange="restore(this)"]').setInputFiles(await backup.path());
    await page.getByText('Sauvegarde restaurée.').waitFor();
    assert.equal(await page.evaluate(key=>S.notes[key+':revision'],examKey),'Révision '+examKey);
    assert.deepEqual(await page.evaluate(key=>S.seminarGrades[key],examKey),{first:0,revised:16.5});
    assert.equal(await page.evaluate(()=>portfolioSnapshot().seminars.filter(s=>s.grades.first===0).length),7);

    await context.setOffline(true);
    await page.reload();
    await page.evaluate(()=>spaceLesson('histoire','evolution-humaine','lesson-history-td'));
    const key='histoire:evolution-humaine:td:0';
    assert.equal(await page.locator(`[data-history-copy="${key}"]`).inputValue(),'Premier travail '+key);
    assert.equal(await page.locator('[data-history-evidence] svg').count(),1);
    await page.evaluate(()=>openHistoryCycleOneExam());
    assert.match(await page.locator('#history-cycle-one-assessment').textContent(),/Origines et méthodes/);
    assert.deepEqual(errors,[]);
  } finally { await context.close(); }
}

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
  try {
    await check(browser,390);
    await check(browser,1366);
    console.log('Cycle I · six TD, évaluation, grades, carnet et portfolio, planning, sauvegarde et hors connexion sur deux vues.');
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
