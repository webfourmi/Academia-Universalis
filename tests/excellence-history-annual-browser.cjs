const assert = require('node:assert/strict');
const { chromium, devices } = require('playwright');

(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
  try {
    const context = await browser.newContext({...devices['Pixel 7'], timezoneId:'Europe/Paris'});
    const page = await context.newPage();
    const errors = [];
    const legacy = 'synthese:histoire-annee-1';
    const newId = 'histoire-annee1-archives-v0640';
    const fresh = 'synthese:'+newId;
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(process.env.CAMPUS_URL || 'http://localhost:8765/');
    await page.waitForFunction(() => navigator.serviceWorker.controller);
    assert.deepEqual(await page.evaluate(() => ({
      old:historyCycleAssessments().filter(p => p.key==='synthese:histoire-annee-1').length,
      fresh:writtenProjects.filter(p => p.id==='histoire-annee1-archives-v0640').length
    })),{old:1,fresh:1});
    await page.evaluate(key => {
      auditSave({
        notes:{...S.notes,[key]:'Ancienne comparaison historique.',[key+':revision']:'Ancienne défense révisée.'},
        seminarGrades:{...S.seminarGrades,[key]:{first:13,revised:16}}
      });
      showWrittenProjects();
    },legacy);

    const legacyAnswer = page.locator('[data-history-copy="'+legacy+'"]');
    const old = page.locator('article').filter({ has:page.locator('#history-annual-assessment') });
    const newAnswer = page.locator('#project-'+newId);
    const novel = page.locator('article').filter({ has:newAnswer });
    const feedback = novel.locator('[data-a1-exam-feedback]');
    await old.locator('details > summary').first().click();
    assert.match(await old.textContent(),/Uruk.*Persépolis.*Nukuleka/s);
    assert.equal(await legacyAnswer.inputValue(),'Ancienne comparaison historique.');
    await old.getByText('Remédiation et seconde production',{exact:true}).click();
    assert.equal(await page.locator('[data-history-copy="'+legacy+':revision"]').inputValue(),'Ancienne défense révisée.');
    assert.equal(await old.getByRole('spinbutton',{name:'Premier rendu'}).inputValue(),'13');
    assert.equal(await old.getByRole('spinbutton',{name:'Après correction et révision'}).inputValue(),'16');

    await novel.locator('details > summary').first().click();
    assert.match(await novel.textContent(),/8 janvier 57.*105 deniers.*97–105.*19 janvier 103/s);
    const links=novel.locator('a[href^="https://romaninscriptionsofbritain.org/inscriptions/"]');
    assert.equal(await links.count(),3);
    for(const link of await links.all()) assert.equal(await link.getAttribute('target'),'_blank');
    assert.equal(await feedback.locator('details').count(),0);
    const record = async (control, value) => {
      await control.fill(value);
      await control.locator('xpath=following-sibling::button[1]').click();
    };
    await record(newAnswer,'Il faut distinguer la date de fête, le contexte et la date de l’acte.');
    await feedback.getByText('Lire le plan indicatif',{exact:true}).click();
    assert.match(await feedback.textContent(),/Chevauchement possible ne veut dire ni contemporanéité certaine ni réseau commun/);
    await record(novel.locator('#exam-first-'+newId),'11');
    await record(novel.locator('#exam-revised-'+newId),'Je borne le cartel à ces trois écrits.');
    await record(novel.locator('#exam-second-'+newId),'15');

    await context.setOffline(true);
    await page.reload();
    await page.evaluate(() => showWrittenProjects());
    await novel.locator('details > summary').first().click();
    assert.match(await novel.textContent(),/105 deniers.*Vindolanda.*Malpas/s);
    assert.equal(await feedback.locator('details').evaluate(details=>details.open),false);
    assert.equal(await novel.locator('#exam-first-'+newId).inputValue(),'11');
    assert.equal(await novel.locator('#exam-second-'+newId).inputValue(),'15');
    assert.equal(await novel.locator('#exam-revised-'+newId).inputValue(),'Je borne le cartel à ces trois écrits.');
    assert.deepEqual(await page.evaluate(([a,b]) => [S.notes[a],S.notes[a+':revision'],S.seminarGrades[a],S.notes[b]], [legacy,fresh]),
      ['Ancienne comparaison historique.','Ancienne défense révisée.',{first:13,revised:16},'Il faut distinguer la date de fête, le contexte et la date de l’acte.']);
    assert.deepEqual(errors,[]);
  } finally { await browser.close(); }
  console.log('Histoire : corpus annuel inédit en ligne et hors connexion, corrigé après tentative, anciennes productions et notes préservées.');
})().catch(error=>{console.error(error);process.exitCode=1;});
