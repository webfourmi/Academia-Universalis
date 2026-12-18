const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const fs=require('node:fs/promises');
(async()=>{
 const browser=await chromium.launch();
 const base=process.env.CAMPUS_URL||'http://localhost:8765/';
 async function open(raw){
   const context=await browser.newContext({...devices['Pixel 7'],viewport:{width:390,height:844},acceptDownloads:true});
   if(raw)await context.addInitScript(raw=>{if(localStorage.getItem('au')===null)localStorage.setItem('au',raw)},raw);
   const page=await context.newPage(),errors=[];
   page.on('pageerror',err=>errors.push(err.message));
   page.on('dialog',dialog=>dialog.accept());
   await page.goto(base);
   return {context,page,errors};
 }
 const nav=(page,name)=>page.locator('#campus-shortcuts').getByRole('button',{name,exact:true});
 try{
   {
    const {context,page,errors}=await open();
    assert.equal(await page.evaluate(()=>localStorage.getItem('au')),null,'Ne pas écrire au démarrage');
    await page.locator('#student-name').fill('Lucie <3');
    await page.locator('#welcome-curriculum').selectOption('biologie-marine');
    await page.locator('#welcome-hours').selectOption('3');
    await page.locator('#welcome-minutes').fill('25');
    await page.locator('#student-welcome button[type=submit]').click();
    await page.getByRole('heading',{name:'Bonjour, Lucie <3'}).waitFor();
    assert.equal(await page.locator('#student-welcome').count(),0);
    assert.deepEqual(await page.evaluate(()=>[S.studentProfile,S.curriculum,S.hours,S.studyPlan.dailyMinutes]),[{displayName:'Lucie <3'},'biologie-marine',3,Array(7).fill(25)]);
    await page.reload();
    await page.getByRole('heading',{name:'Bonjour, Lucie <3'}).waitFor();
    await nav(page,'Profil').click();
    await page.locator('#student-name').fill('Webfourmi');
    await page.locator('#student-profile button[type=submit]').click();
    await page.getByText('Profil enregistré.',{exact:true}).waitFor();
    assert.equal(await nav(page,'Profil').getAttribute('aria-current'),'page');
    await nav(page,'Accueil').click();
    await page.getByRole('heading',{name:'Bonjour, Webfourmi'}).waitFor();
    await page.goBack();
    assert.equal(await page.evaluate(()=>curriculumMode()),'biologie-marine');
    await page.getByRole('heading',{name:'Mon profil',exact:true}).waitFor();
    assert.equal(await nav(page,'Profil').getAttribute('aria-current'),'page');
    for(const width of [320,390,430,768]){
      await page.setViewportSize({width,height:844});
      for(const name of ['Accueil','Cours','Campus','Carnet','Profil']){
        await nav(page,name).click();
        assert.equal(await nav(page,name).getAttribute('aria-current'),'page',name);
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),name+' à '+width+'px');
        assert.ok((await nav(page,name).boundingBox()).height>=44);
      }
    }
    await page.locator('#campus-tools [data-tab="14"]').click();
    assert.equal(await page.locator('#campus-tools [data-tab="14"]').getAttribute('aria-current'),'page');
    await page.evaluate(()=>spaceLesson('biologie-marine','ocean-monde-vivant'));
    assert.equal(await nav(page,'Cours').getAttribute('aria-current'),'page');
    await page.waitForFunction(()=>navigator.serviceWorker.controller,null,{timeout:20000});
    await context.setOffline(true);
    await page.reload();
    await page.getByRole('heading',{name:'Bonjour, Webfourmi'}).waitFor();
    await nav(page,'Profil').click();
    assert.equal(await page.locator('#student-name').inputValue(),'Webfourmi');
    assert.deepEqual(errors,[]);
    await context.close();
   }
   {
    const legacy={done:{exercice:true},notes:{memo:'Note existante'},history:{cours:true},hours:10,curriculum:'mecatronique',studyPlan:{dailyMinutes:[15,0,45,0,0,60,0],priority:'',from:'',to:''},extraLegacy:'à conserver'};
    const raw=JSON.stringify(legacy);
    const {context,page,errors}=await open(raw);
    assert.equal(await page.evaluate(()=>localStorage.getItem('au')),raw);
    assert.equal(await page.locator('#welcome-curriculum').count(),0);
    assert.equal(await page.locator('#welcome-minutes').count(),0);
    await page.locator('#student-name').fill('Ancien étudiant');
    await page.locator('#student-welcome button[type=submit]').click();
    assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('au'))),{...legacy,studentProfile:{displayName:'Ancien étudiant'}});
    await page.evaluate(()=>go(15));
    const download=page.waitForEvent('download');await page.evaluate(()=>backup(true));
    const saved=JSON.parse(await fs.readFile(await (await download).path(),'utf8'));
    assert.equal(saved.studentProfile.displayName,'Ancien étudiant');
    assert.equal(saved.notes.memo,'Note existante');
    await page.locator('input[data-campus-change="restore"]').setInputFiles({name:'ancienne-sauvegarde.json',mimeType:'application/json',buffer:Buffer.from(raw)});
    await page.getByText('Sauvegarde restaurée.',{exact:true}).waitFor();
    assert.equal(await page.evaluate(()=>S.studentProfile.displayName),'Ancien étudiant');
    await page.reload();await page.getByRole('heading',{name:'Bonjour, Ancien étudiant'}).waitFor();
    assert.deepEqual(errors,[]);await context.close();
   }
   {
    const {context,page,errors}=await open();
    await page.locator('[data-profile-skip]').click();
    await page.reload();assert.equal(await page.locator('#student-welcome').count(),0);
    await nav(page,'Profil').click();await page.locator('#student-name').fill('Nouveau prénom');
    await page.locator('#student-profile button[type=submit]').click();
    assert.equal(await page.evaluate(()=>S.studentProfile.displayName),'Nouveau prénom');
    assert.deepEqual(errors,[]);await context.close();
   }
   console.log('Accueil, profil, navigation, parcours, planning, sauvegarde et hors-ligne : OK.');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
