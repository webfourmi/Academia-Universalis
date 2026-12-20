const assert=require('node:assert/strict'),{chromium,devices}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const ctx=await browser.newContext({...devices['Pixel 7'],deviceScaleFactor:1,viewport:{width:320,height:820}});
  const p=await ctx.newPage(),errors=[];p.setDefaultTimeout(5000);
  p.on('pageerror',err=>errors.push(err.message));
  await p.goto(process.env.CAMPUS_URL);await p.waitForFunction(()=>navigator.serviceWorker.controller);
  await ctx.setOffline(true);await p.reload();
  const el=s=>p.locator('#field-notebook '+s),click=s=>el(s).click();
  const fit=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  const choose=async step=>click('[data-key-choice="'+step+'"]');
  const reply=async a=>click('[data-key-answer="'+a+'"]');
  await p.evaluate(()=>showMarineAtlas());await p.locator('[data-campus-click=marineKey]').click();
  await el('.field-key').waitFor();await fit();
  await reply('unknown');assert.equal(await el('[data-key-apply]').count(),0);
  await click('[data-key-back]');await choose('fish');await reply('no');
  assert.equal(await el('[data-key-apply]').count(),0);
  await click('[data-key-reset]');await click('[data-key-close]');
  await el('[name=identification]').fill('À vérifier');
  await el('[name=notes]').fill('Repère conservé');await el('[name=depth]').fill('1.5');
  const image=await p.evaluate(()=>marineAsset('saupe').image);
  await el('[name=picture]').setInputFiles({name:'terrain.webp',mimeType:'image/webp',buffer:Buffer.from(image,'base64')});
  await el('.field-preview').waitFor();
  const paths=['fish bars saupe','fish bars sar','fish merou','fish poissons-vertebres','arms invertebres','arms etoile','meduse','algues-plantes'];
  for(const path of paths){
   await click('[data-key-open]');await el('.key-personal img').evaluate(img=>img.decode());
   for(const step of path.split(' ')){
    await el('.key-options img').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode())));
    await choose(step);
   }
   await fit();await reply('unknown');assert.equal(await el('[data-key-apply]').count(),0);
   await click('[data-key-back]');await reply('yes');
   await el('.field-key > img').evaluate(img=>img.decode());await fit();
   if(path==='fish bars saupe'){
    p.once('dialog',d=>d.dismiss());await click('[data-key-apply]');
    assert.equal(await el('[name=identification]').inputValue(),'À vérifier');
   }
   p.once('dialog',d=>d.accept());await click('[data-key-apply]');
   const expected=await p.evaluate(id=>marineAtlas[id].scientific,path.split(' ').pop());
   assert.ok((await el('[name=identification]').inputValue()).includes(expected));
   assert.equal(await el('[name=certainty]').inputValue(),'Probable');
   assert.equal(await el('[name=notes]').inputValue(),'Repère conservé');
   assert.equal(await el('[name=depth]').inputValue(),'1.5');
   assert.equal(await p.evaluate(()=>S.fieldRecords?.length||0),0);
  }
  await click('[type=submit]');await el('.field-entry').waitFor();await fit();
  await p.reload();await p.evaluate(()=>openSubjectNotebook('Biologie marine'));
  assert.match(await el('.field-entry').innerText(),/Posidonia oceanica/);
  await el('.field-entry img').evaluate(img=>img.decode());
  await click('[data-field-edit]');await click('[data-key-open]');await choose('arms');await reply('no');await click('[data-key-leave]');
  assert.match(await el('[name=identification]').inputValue(),/Posidonia oceanica/);
  assert.deepEqual(errors,[]);console.log('Clé marine · huit parcours, comparaison photo, refus, correction et persistance hors ligne.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
