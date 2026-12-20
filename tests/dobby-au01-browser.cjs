const assert = require('node:assert/strict');
const {chromium, devices} = require('playwright');

(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
  try {
    const context = await browser.newContext(devices['Pixel 7']);
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(process.env.CAMPUS_URL);
    await page.evaluate(() => navigator.serviceWorker.ready.then(() => true));
    await page.reload();
    await page.waitForFunction(() => !!navigator.serviceWorker.controller);
    await context.setOffline(true);
    await page.reload();
    await page.evaluate(() => { S.curriculum='mecatronique'; showSpace('Hangar robotique'); });
    const panel = page.getByRole('region',{name:'Dobby sur roulettes'});
    await panel.waitFor({timeout:3000});
    const button = name => panel.getByRole('button',{name,exact:true});
    const status = () => panel.getByRole('status').innerText();
    await button('Avancer').click();
    assert.match(await status(),/Avance/);
    await button('Couper la liaison').click();
    for(let i=0;i<5;i++) await button('Avancer de 100 ms').click();
    assert.match(await status(),/arrêt verrouillé/i);
    await button('Rétablir la liaison').click();
    await button('Avancer').click();
    assert.match(await status(),/arrêt verrouillé/i);
    await button('Réarmer').click();
    assert.match(await status(),/À l’arrêt/);
    await button('Avancer').click();
    assert.match(await status(),/Avance/);
    assert.deepEqual(errors,[]);
    console.log('Hangar : fiche et simulateur utilisables hors connexion sur Chromium mobile.');
  } finally { await browser.close(); }
})().catch(error => {console.error(error);process.exitCode=1;});
