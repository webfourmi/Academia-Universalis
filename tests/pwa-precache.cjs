const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const vm = require('node:vm');
const {chromium, devices} = require('playwright');

const root = path.resolve(__dirname, '..');
const prefix = '/Academia-Universalis/';
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const workerCode = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
const {C, CRITICAL, OPTIONAL} = vm.runInNewContext(
  workerCode.split('self.addEventListener')[0] + '; ({C, CRITICAL, OPTIONAL})');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'), 'utf8'));
const types = {
  '.html':'text/html;charset=utf-8', '.js':'application/javascript;charset=utf-8',
  '.css':'text/css;charset=utf-8', '.json':'application/json', '.svg':'image/svg+xml',
  '.png':'image/png', '.pdf':'application/pdf', '.woff2':'font/woff2'
};
for (const [, asset] of html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)) {
  assert.ok(CRITICAL.includes('./' + asset.replace(/^\.\//, '')), asset + ' absent du socle critique');
}
for (const [, asset] of html.matchAll(/<link\b(?=[^>]*\brel="stylesheet")[^>]*\bhref="([^"]+)"/g)) {
  assert.ok(CRITICAL.includes('./' + asset.replace(/^\.\//, '')), asset + ' absent du socle critique');
}
for (const asset of [manifest.start_url, ...manifest.icons.map(icon => './' + icon.src), './manifest.json']) {
  assert.ok(CRITICAL.includes(asset), asset + ' absent du socle critique');
}
assert.ok(!CRITICAL.includes('./'));
assert.equal(new Set([...CRITICAL, ...OPTIONAL]).size, CRITICAL.length + OPTIONAL.length);

(async () => {
  const absentPdf = 'docs/Academia_Universalis_charte.pdf';
  const resetNetwork = 'docs/au-01-architecture.md';
  const stalled = 'docs/au-01-essais.md';
  const goodDocument = 'docs/programmes-premiere-annee.html';
  const brokenCritical = 'civilisations-data.js';
  let failOptional = true, failCritical = false;
  const seen = new Set();
  const server = http.createServer((request, response) => {
    const pathname = new URL(request.url, 'http://localhost').pathname;
    if (!pathname.startsWith(prefix)) return response.writeHead(404).end();
    const relative = pathname.slice(prefix.length) || 'index.html';
    seen.add(relative);
    if (relative === 'worker-test.html') return response.writeHead(200, {
      'Content-Type': 'text/html;charset=utf-8'
    }).end('<!doctype html><title>Installation test</title>');
    if ((failOptional && relative === absentPdf) || (failCritical && relative === brokenCritical)) {
      return response.writeHead(404, {'Cache-Control': 'max-age=60'}).end('Fichier absent');
    }
    if (failOptional && relative === resetNetwork) return response.destroy();
    if (failOptional && relative === stalled) return; // Demande suspendue jusqu'à l'abandon du worker.
    const file = path.resolve(root, relative);
    if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
      return response.writeHead(404).end();
    }
    response.writeHead(200, {
      'Content-Type': types[path.extname(file)] || 'application/octet-stream',
      'Cache-Control': 'no-store'
    });
    fs.createReadStream(file).pipe(response);
  });
  let browser;
  try {
    await new Promise((resolve,reject) => server.listen(0,'127.0.0.1',resolve).once('error',reject));
    const base = 'http://127.0.0.1:' + server.address().port + prefix;
    browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
    const context = await browser.newContext(devices['Pixel 7']);
    const page = await context.newPage();
    await page.goto(base);
    await page.waitForFunction(() => navigator.serviceWorker.controller, null, {timeout: 15000});
    for (const asset of [absentPdf, resetNetwork, stalled, goodDocument]) assert.ok(seen.has(asset), asset);
    const match = asset => page.evaluate(async ({version,asset}) => Boolean(
      await (await caches.open(version)).match(new URL(asset,location.href))
    ), {version:C,asset});
    assert.ok(await match(goodDocument));
    for (const asset of [absentPdf, resetNetwork, stalled]) assert.ok(!(await match(asset)), asset);
    assert.equal(await page.evaluate(async asset => (await fetch(asset)).status, absentPdf), 404);
    assert.ok(!(await match(absentPdf)), 'Une 404 optionnelle ne doit jamais rester en cache');

    await page.evaluate(async () => {
      const pack = await caches.open('academia-packs-v1');
      await pack.put(new URL('cours-hors-ligne/mesures-test.html', location.href), new Response('Copie conservée'));
    });
    await context.setOffline(true);
    await page.reload();
    await page.locator('#view').waitFor();
    assert.equal(await page.evaluate(() => typeof showCourse), 'function');
    assert.equal(await page.evaluate(async () => (await fetch('cours-hors-ligne/mesures-test.html')).text()), 'Copie conservée');
    assert.equal(await page.evaluate(async asset => (await fetch(asset)).status, goodDocument), 200);

    await context.setOffline(false);
    failOptional = false;
    assert.equal(await page.evaluate(async asset => (await fetch(asset)).status, absentPdf), 200);
    assert.ok(await match(absentPdf), 'Un fichier optionnel manquant est récupéré en ligne');
    await context.setOffline(true);
    assert.equal(await page.evaluate(async asset => (await fetch(asset)).status, absentPdf), 200);
    await context.close();

    failCritical = true;
    const broken = await browser.newContext(devices['Pixel 7']);
    const check = await broken.newPage();
    await check.goto(base + 'worker-test.html');
    await check.evaluate(async () => {
      await (await caches.open('academia-v0640')).put(new URL('./index.html',location.href),new Response('Version antérieure intacte'));
      const registration = await navigator.serviceWorker.register('./sw.js');
      const worker = registration.installing;
      if (!worker || worker.state === 'redundant') return;
      await new Promise((resolve,reject) => {
        const timer = setTimeout(() => reject(Error('Le worker incomplet n’a pas terminé son installation')), 12000);
        worker.addEventListener('statechange',() => {
          if (worker.state === 'redundant') {
            clearTimeout(timer);
            resolve();
          }
          if (worker.state === 'activated') {
            clearTimeout(timer);
            reject(Error('Le worker incomplet a pris le contrôle'));
          }
        });
      });
    });
    assert.deepEqual(await check.evaluate(() => caches.keys()), ['academia-v0640']);
    assert.equal(await check.evaluate(async () => (await caches.match(new URL('./index.html', location.href))).text()), 'Version antérieure intacte');
    assert.equal(await check.evaluate(() => navigator.serviceWorker.controller),null);
    console.log('Précache mobile : installation malgré 404/coupure/attente optionnelles, relance hors ligne, récupération, copie enregistrée et rejet du socle incomplet.');
  } finally {
    await browser?.close();
    await new Promise(resolve => server.close(resolve));
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
