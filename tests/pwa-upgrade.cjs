const assert = require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const fs=require('node:fs');
const http=require('node:http');
const os=require('node:os');
const path=require('node:path');
const {chromium,devices}=require('playwright');

const base='b5475421d5ef51e0d8dd1a6b74554a18fe152fd9';
const types={'.html':'text/html;charset=utf-8','.js':'application/javascript;charset=utf-8',
  '.css':'text/css;charset=utf-8','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.pdf':'application/pdf'};

(async()=>{
  const current=process.cwd();
  const baseline=fs.mkdtempSync(path.join(os.tmpdir(),'academia-v054-'));
  const original={done:{'math-fondements-2':true},history:{'physique:forces':true},
    notes:{'physique:forces':'Note avant migration'},hours:6};
  let directory=baseline, server, browser;
  try{
    const archive=execFileSync('git',['archive',base],{maxBuffer:40*1024*1024});
    execFileSync('tar',['-xf','-','-C',baseline],{input:archive});
    server=http.createServer((request,response)=>{
      const pathname=new URL(request.url,'http://localhost').pathname;
      const relative=pathname==='/'?'index.html':pathname.slice(1);
      const file=path.resolve(directory,relative);
      if(!file.startsWith(directory+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){
        response.writeHead(404).end();
        return;
      }
      response.writeHead(200,{
        'Content-Type':types[path.extname(file)]||'application/octet-stream',
        'Cache-Control':'no-store'
      });
      fs.createReadStream(file).pipe(response);
    });
    await new Promise((resolve,reject)=>server.listen(0,'127.0.0.1',resolve).once('error',reject));
    browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
    const context=await browser.newContext(devices['Pixel 7']);
    const page=await context.newPage();
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto('http://127.0.0.1:'+server.address().port+'/');
    await page.waitForFunction(()=>navigator.serviceWorker.controller);
    assert.match(await page.locator('#pwa strong').textContent(),/V0\.54\.0/);
    await page.evaluate(value=>localStorage.setItem('au',JSON.stringify(value)),original);
    assert.ok(await page.evaluate(async()=> (await caches.keys()).includes('academia-v0540')));

    directory=current;
    await page.locator('#campus-installation').click();
    await page.locator('#updates summary').click();
    await page.locator('#check').click();
    await page.locator('#update').waitFor({timeout:15000});
    const navigation=page.waitForEvent('load');
    await page.locator('#update').click();
    await navigation;
    assert.match(await page.locator('#pwa strong').textContent(),/V0\.60\.0/);
    assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.au)),original);
    assert.deepEqual(await page.evaluate(async()=> (await caches.keys()).filter(key=>key.startsWith('academia-v'))),['academia-v0600-r2']);

    const session=await context.newCDPSession(page);
    const manifest=await session.send('Page.getAppManifest');
    assert.equal(manifest.errors.filter(error=>error.critical).length,0);
    const parsed=JSON.parse(manifest.data);
    assert.equal(parsed.display,'standalone');
    assert.ok(parsed.icons.some(icon=>icon.sizes==='192x192'));
    assert.ok(parsed.icons.some(icon=>icon.sizes==='512x512'));

    await context.setOffline(true);
    await page.reload();
    await page.getByLabel('Mode d’étude').selectOption('mecatronique');
    await page.getByRole('heading',{name:'Faculté des sciences de l’ingénieur'}).waitFor();
    assert.equal(await page.evaluate(()=>S.notes['physique:forces']),'Note avant migration');
    assert.deepEqual(errors,[]);
    console.log('Mise à jour V0.54.0 → V0.60.0, manifeste, retrait de l’ancien cache et reprise hors connexion vérifiés.');
  }finally{
    await browser?.close();
    if(server)await new Promise(resolve=>server.close(resolve));
    fs.rmSync(baseline,{recursive:true,force:true});
  }
})().catch(error=>{console.error(error);process.exitCode=1;});
