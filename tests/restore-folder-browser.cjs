const assert = require('node:assert/strict');
const {chromium,devices} = require('playwright');

(async()=>{
  const browser=await chromium.launch();
  try{
    const context=await browser.newContext({...devices['Pixel 7'],acceptDownloads:true});
    const page=await context.newPage();
    await page.addInitScript(()=>{
      window.showDirectoryPicker=async options=>{
        sessionStorage.setItem('test-last-mode',options.mode);
        const root=await navigator.storage.getDirectory();
        return root.getDirectoryHandle(options.mode==='read'?'Import':'Exports',{create:true});
      };
    });
    const base=process.env.ACADEMIA_TEST_URL||'http://127.0.0.1:8765';
    await page.goto(base);
    await page.evaluate(async()=>{
      showBackup();
      const root=await navigator.storage.getDirectory();
      const folder=await root.getDirectoryHandle('Import',{create:true});
      for(const [name,data] of [
        ['academia-test.json',JSON.stringify({...S,notes:{restore:'note importée'}})],
        ['ignored.txt','ignore'],
      ]){
        const file=await folder.getFileHandle(name,{create:true});
        const writer=await file.createWritable();await writer.write(data);await writer.close();
      }
    });
    await page.locator('#backup-folder-choose').click();
    await page.getByText('Dossier mémorisé : Exports.').waitFor();
    await page.locator('#restore-folder-choose').click({timeout:4000});
    await page.getByText('Dossier de chargement mémorisé : Import.').waitFor();
    assert.equal(await page.evaluate(()=>sessionStorage.getItem('test-last-mode')),'read');
    await page.reload();
    await page.evaluate(()=>showBackup());
    await page.getByText('Dossier mémorisé : Exports.').waitFor();
    await page.getByText('Dossier de chargement mémorisé : Import.').waitFor();
    await page.locator('#restore-folder-browse').click();
    const files=page.locator('#restore-folder-files');
    await files.getByRole('option',{name:'academia-test.json'}).waitFor({state:'attached'});
    assert.equal(await files.getByRole('option').count(),2);
    await files.selectOption('academia-test.json');
    let canceled=false;
    page.once('dialog',async dialog=>{canceled=true;await dialog.dismiss();});
    await page.locator('#restore-folder-load').click();
    await page.waitForFunction(()=>!restoreFolderBusy);
    assert.ok(canceled);
    assert.equal(await page.evaluate(()=>S.notes.restore),undefined);
    page.once('dialog',dialog=>dialog.accept());
    await page.locator('#restore-folder-load').click();
    await page.waitForFunction(()=>S.notes.restore==='note importée');
    await page.evaluate(()=>showBackup());
    await page.getByText('Dossier de chargement mémorisé : Import.').waitFor();
    await page.locator('#restore-folder-forget').click();
    await page.getByText('Aucun dossier de chargement mémorisé.').waitFor();
    await page.getByText('Dossier mémorisé : Exports.').waitFor();
    console.log('Chargement : sélection en lecture seule, dossier réutilisé après rechargement, confirmation et restauration vérifiées.');
  }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
