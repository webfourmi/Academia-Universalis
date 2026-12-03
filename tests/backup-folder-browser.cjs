const assert = require('node:assert/strict');
const {chromium,devices} = require('playwright');

(async()=>{
  const browser=await chromium.launch();
  try{
    const context=await browser.newContext({...devices['Pixel 7'],acceptDownloads:true});
    const page=await context.newPage();
    await page.addInitScript(()=>{
      window.showDirectoryPicker=async()=> {
        const times=Number(sessionStorage.getItem('test-picker-count')||0);
        sessionStorage.setItem('test-picker-count',String(times+1));
        return (await navigator.storage.getDirectory()).getDirectoryHandle('Archives Academia',{create:true});
      };
    });
    const base=process.env.ACADEMIA_TEST_URL||'http://127.0.0.1:8765';
    await page.goto(base);
    // Exercise the real UI, IndexedDB and writable streams. Only the OS picker
    // is replaced by a directory in Chromium's private test filesystem.
    await page.evaluate(()=>showBackup());
    await page.locator('#backup-folder-choose').click();
    await page.getByText('Dossier mémorisé : Archives Academia.').waitFor();
    await page.reload();
    await page.evaluate(()=>showBackup());
    await page.getByText('Dossier mémorisé : Archives Academia.').waitFor();
    await page.getByRole('button',{name:'Exporter ma sauvegarde',exact:true}).click();
    await page.getByText(/Sauvegarde enregistrée dans/).last().waitFor();
    assert.equal(await page.evaluate(()=>sessionStorage.getItem('test-picker-count')),'1');
    const data=await page.evaluate(async()=>{
      const folder=await (await navigator.storage.getDirectory()).getDirectoryHandle('Archives Academia');
      const result=[];
      for await(const [name,handle] of folder.entries())result.push({name,parsed:JSON.parse(await (await handle.getFile()).text())});
      return result;
    });
    assert.equal(data.length,1);
    assert.match(data[0].name,/^academia-sauvegarde-.*\.json$/);
    assert.ok(data[0].parsed.notes && data[0].parsed.done);
    await page.locator('#backup-folder-forget').click();
    await page.getByText(/Aucun dossier choisi/).waitFor();
    const [download]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:'Exporter ma sauvegarde',exact:true}).click()]);
    assert.match(download.suggestedFilename(),/^academia-sauvegarde-\d{4}-\d{2}-\d{2}\.json$/);
    await context.close();
    console.log('Sauvegarde : choix, dossier mémorisé après rechargement, JSON écrit et téléchargement testés dans Chromium (format mobile).');
  }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
