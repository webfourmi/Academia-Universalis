const assert = require('node:assert/strict');
const {chromium, devices} = require('playwright');

(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
  try {
    const context = await browser.newContext(devices['Pixel 7']);
    await context.addInitScript(() => {
      window.cspViolations = [];
      document.addEventListener('securitypolicyviolation', event => {
        window.cspViolations.push([event.effectiveDirective, event.blockedURI]);
      });
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const base=process.env.CAMPUS_URL || 'http://localhost:8765/';
    await page.goto(base);
    const policy = await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content');
    assert.match(policy, /(?:^|; )script-src 'self' 'sha256-/);
    assert.match(policy, /(?:^|; )script-src-attr 'none'(?:;|$)/);
    assert.doesNotMatch(policy.match(/(?:^|; )script-src ([^;]+)/)[1], /unsafe-inline|unsafe-eval/);
    await page.locator('#campus-shortcuts').getByRole('button',{name:'Cours',exact:true}).click();
    assert.equal(await page.locator('#campus-shortcuts [data-tab="12"]').getAttribute('aria-current'),'page');
    await page.locator('#view [data-campus-click="go|1"]').click();
    await page.getByRole('button',{name:'Mathématiques',exact:true}).click();
    await page.getByRole('button',{name:'Laboratoire mathématique',exact:true}).click();
    await page.locator('[name=gap]').selectOption('-0.1');
    assert.match(await page.locator('[data-lab-result]').innerText(),/sécante 1,9/);
    await page.locator('#campus-shortcuts').getByRole('button',{name:'Accueil',exact:true}).click();
    assert.equal(await page.locator('#campus-shortcuts [data-tab="0"]').getAttribute('aria-current'),'page');
    assert.equal(await page.locator('[onclick],[onchange],[onsubmit]').count(),0);
    assert.deepEqual(await page.evaluate(()=>window.cspViolations),[]);
    assert.deepEqual(errors,[]);
    await page.goto(new URL('docs/chronologie.html',base).href);
    assert.equal(await page.locator('meta[http-equiv="Content-Security-Policy"]').count(),1);
    assert.deepEqual(await page.evaluate(()=>window.cspViolations),[]);
    assert.deepEqual(errors,[]);
    console.log('CSP : navigation, actions, labo et chronologie sans violation sur Chromium mobile.');
  } finally { await browser.close(); }
})().catch(error => {console.error(error);process.exitCode=1;});
