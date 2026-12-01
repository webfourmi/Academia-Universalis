const assert = require('node:assert/strict');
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
    const input=page.locator('input[onchange="restore(this)"]');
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
    assert.equal(await page.locator('#history-notes').inputValue(),oldBackup.notes['physique:forces']);
    await page.locator('#history-notes + div + button').click();
    await page.locator('#history-notes').fill('Même note dans les deux modes');
    await page.locator('#history-notes + div + button').click();
    await page.locator('#history-done').uncheck();
    await page.goBack();
    await physics.waitFor();
    assert.doesNotMatch(await physics.textContent(),/✓/);
    await selector.selectOption('libre');
    await page.getByRole('button',{name:'Année 1 · Comprendre le monde',exact:true}).click();
    await page.locator('.subject-card').getByRole('button',{name:'Physique',exact:true}).click();
    const title = await page.evaluate(()=>locateLesson('physique','forces').lesson.title);
    await page.getByRole('button',{name:title,exact:true}).click();
    assert.equal(await page.locator('#history-notes').inputValue(),'Même note dans les deux modes');
    await page.locator('#history-done').check();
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

    await page.evaluate(()=>go(15));
    const downloading=page.waitForEvent('download');
    await page.getByRole('button',{name:'Exporter ma sauvegarde',exact:true}).click();
    const download=await downloading;
    await selector.selectOption('libre');
    await page.evaluate(()=>go(15));
    await input.setInputFiles(await download.path());
    await page.getByText('Sauvegarde restaurée.').waitFor();
    assert.equal(await selector.inputValue(),mode);
    assert.equal(await page.evaluate(()=>S.notes['physique:forces']),'Même note dans les deux modes');

    await page.waitForFunction(()=>navigator.serviceWorker.controller);
    await context.setOffline(true);
    await page.reload();
    assert.equal(await selector.inputValue(),mode);
    await page.evaluate(()=>go(12));
    await page.locator('[data-curriculum-year="0"]').click();
    await math.click();
    assert.equal(await page.locator('[data-math-assessed]').isChecked(),true);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true);
    assert.deepEqual(errors,[]);
  } finally {
    await context.close();
  }
}

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
  try {
    await verify(browser,{viewport:{width:1280,height:800}});
    await verify(browser,devices['Pixel 7']);
    console.log('Cursus : navigation, badges, données communes, sauvegardes et accès hors connexion vérifiés.');
  } finally {
    await browser.close();
  }
})().catch(error=>{console.error(error);process.exitCode=1;});
