const assert=require('node:assert/strict'),{chromium,devices}=require('playwright'),fs=require('fs');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const open=async()=>{
   const ctx=await browser.newContext({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:320,height:820}});
   const p=await ctx.newPage();p.setDefaultTimeout(5000);
   p.on('dialog',dialog=>dialog.accept());p.on('pageerror',err=>{throw err;});
   await p.goto(process.env.CAMPUS_URL);await p.waitForFunction(()=>navigator.serviceWorker.controller);
   await ctx.setOffline(true);await p.reload();
   await p.evaluate(()=>openSubjectNotebook('Biologie marine'));return p;
  };
  let p=await open();
  const el=s=>p.locator('#field-notebook '+s),click=s=>el(s).click();
  const fit=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  const img=async()=>{await p.waitForFunction(()=>document.querySelector('.field-entry img')?.naturalWidth>0);return el('.field-entry img').first().getAttribute('src');};
  const save=async()=>{await click('[type=submit]');await el('form').waitFor({state:'hidden'});};
  const download=async selector=>{
   const promise=p.waitForEvent('download');await p.locator(selector).click();
   return JSON.parse(fs.readFileSync(await (await promise).path(),'utf8'));
  };
  const upload=data=>p.locator('[data-campus-change=restore]').setInputFiles({name:'carnet.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))});
  await p.evaluate(()=>auditSave({notes:{'biologie-marine:plancton':'Note antérieure'}}));
  await click('[data-field-new]');await fit();
  await el('[name=identification]').fill('Méduse <test>');await el('[name=place]').fill('Sète');
  await el('[name=certainty]').selectOption('Probable');await el('[name=depth]').fill('0');
  await el('[name=notes]').fill('Ombrelle translucide');
  const png=await p.evaluate(()=>{const c=document.createElement('canvas');c.width=1400;c.height=760;const x=c.getContext('2d');x.fillStyle='#187984';x.fillRect(0,0,1400,760);return c.toDataURL().split(',')[1];});
  await el('[name=picture]').setInputFiles({name:'mer.png',mimeType:'image/png',buffer:Buffer.from(png,'base64')});
  await el('.field-preview').waitFor();await fit();await save();
  const original=await img();assert.ok(original.startsWith('data:image/jpeg;base64,'));
  assert.equal(await el('.field-entry img').evaluate(i=>i.naturalWidth),960);
  await fit();assert.match(await el('.field-entry').innerText(),/Méduse <test>/);
  assert.equal(await p.evaluate(()=>localStorage.au.includes('base64,')),false);
  await p.reload();await p.evaluate(()=>openSubjectNotebook('Biologie marine'));assert.equal(await img(),original);
  await el('[type=search]').fill('sete');assert.equal(await el('.field-entry').count(),1);
  await el('.field-filters select').selectOption('Confirmée');assert.equal(await el('.field-entry').count(),0);
  await el('.field-filters select').selectOption('Probable');
  await click('[data-field-edit]');await el('[name=depth]').fill('2.5');await save();
  assert.match(await el('.field-entry').innerText(),/2,5 m/);
  await click('details summary:has-text("Conserver mes observations")');
  const data=await download('[data-field-backup]');
  assert.equal(data.fieldImages[data.fieldRecords[0].photo],original);
  p=await open();await upload(data);assert.equal(await img(),original);
  assert.equal(await p.evaluate(()=>S.notes['biologie-marine:plancton']),'Note antérieure');
  await upload({...data,fieldImages:{}});await p.waitForFunction(()=>document.querySelector('#notes-import-status').textContent.includes('valide'));
  assert.equal(await img(),original);
  await upload({done:{},notes:{},hours:6});await p.waitForFunction(()=>!S.notes['biologie-marine:plancton']);
  assert.equal(await img(),original);
  const prior=await download('[data-campus-click=recoverPreviousBackup]');
  assert.equal(prior.fieldImages[prior.fieldRecords[0].photo],original);
  await p.locator('[data-notebook-tab="0"]').click();
  await p.locator('#field-shortcut').click();assert.equal(await img(),original);
  await click('[data-field-edit]');await click('[data-field-remove]');await save();
  assert.equal(await el('.field-entry img').count(),0);
  await click('[data-field-delete]');assert.equal(await el('.field-entry').count(),0);
  console.log('Carnet naturaliste · photo réduite, saisie, recherche, modification, suppression, sauvegarde et restauration hors ligne à 320 px.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
