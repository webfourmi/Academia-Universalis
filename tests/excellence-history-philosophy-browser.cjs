const assert = require('node:assert/strict');
const { chromium, devices } = require('playwright');

(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
  try {
    const context = await browser.newContext({...devices['Pixel 7'], timezoneId:'Europe/Paris'});
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(process.env.CAMPUS_URL || 'http://localhost:8765/');
    await page.waitForFunction(() => navigator.serviceWorker.controller);
    const open = async (course,id) => {
      await page.evaluate(([course,id]) => spaceLesson(course,id), [course,id]);
      await page.locator('#lesson-reading').waitFor();
    };
    const transfer = page.locator('#a1-inquiry-transfer');
    const feedback = transfer.locator('[data-a1-inquiry-feedback] details');
    const submit = async text => {
      await page.evaluate(() => jumpToStudySection('a1-inquiry-transfer'));
      assert.equal(await feedback.count(),0);
      await transfer.locator('textarea').fill(text);
      await transfer.getByRole('button',{name:'Enregistrer ma tentative'}).click();
      assert.equal(await feedback.count(),1);
    };
    await open('histoire','perse-achemenide');
    assert.match(await page.locator('#lesson-section-2').textContent(),/Persépolis/);
    const fiche = page.locator('#a1-charter-document');
    assert.match(await fiche.textContent(),/précise 1,5 QA pour chacun des quatre messagers/);
    assert.match(await page.locator('#lesson-reading').textContent(),/une part de 1,5 QA pour chacun.*la précision des parts dans le texte qui établit leur égalité/);
    await submit('Le total fixe la moyenne, pas les parts de A.');
    assert.match(await feedback.textContent(),/parts de 3, 4 et 5.*Dans B, les parts égales sont écrites/s);

    await open('antiquite','athenes');
    assert.match(await page.locator('#lesson-section-3').textContent(),/Lire un éloge politique/);
    assert.match(await page.locator('#lesson-reading').textContent(),/Périclès tel que l’historien le fait parler/);
    assert.match(await transfer.textContent(),/18 présents modestes et 12 aisés/);

    await open('philosophie','platon-connaissance');
    assert.match(await page.locator('#lesson-reading').textContent(),/Théétète, 201a–c.*des jurés/s);
    await open('philosophie','hume-induction');
    assert.match(await page.locator('#lesson-section-2').textContent(),/La difficulté de l’induction/);
    assert.match(await page.locator('#lesson-reading').textContent(),/Voilà le cercle/);
    await submit('L’argument extrapole d’anciens résultats pour fonder l’extrapolation.');
    assert.match(await feedback.textContent(),/le problème philosophique reste/);

    await open('philosophie','rawls-equite');
    assert.match(await page.locator('#lesson-reading').textContent(),/§13, p. 65.*16 contre 12 pour B/s);
    await submit('B améliore la tranche la moins dotée : 5 plutôt que 3.');
    assert.match(await feedback.textContent(),/5 plutôt que 3.*13 au lieu de 15/s);

    await open('philosophie','beauvoir-liberte-situation');
    assert.match(await page.locator('#lesson-section-1').textContent(),/Fabrication d’une position/);
    assert.match(await page.locator('#lesson-reading').textContent(),/Le Deuxième Sexe, tome I, Introduction, début/);
    assert.match(await transfer.textContent(),/conservatoire fictif/);

    await context.setOffline(true);
    await page.reload();
    await open('histoire','perse-achemenide');
    assert.match(await fiche.textContent(),/6 ÷ 4 = 1,5 QA/);
    assert.equal(await transfer.locator('textarea').inputValue(), 'Le total fixe la moyenne, pas les parts de A.');
    assert.equal(await feedback.evaluate(details=>details.open),false);
    await open('philosophie','hume-induction');
    assert.match(await transfer.locator('textarea').inputValue(),/pour fonder l’extrapolation/);
    assert.equal(await feedback.evaluate(details=>details.open),false);
    assert.deepEqual(errors,[]);
  } finally { await browser.close(); }
  console.log('Excellence Histoire–Philosophie : sources, ancrages, correction après tentative et reprise hors ligne.');
})().catch(error=>{console.error(error);process.exitCode=1;});
