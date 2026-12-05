const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
  try{
    const context=await browser.newContext({...devices['Pixel 7'],timezoneId:'Europe/Paris'});
    const page=await context.newPage(),errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.clock.setFixedTime(new Date('2026-03-26T23:15:00Z')); // 27 mars en France
    await page.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
    await page.waitForFunction(()=>navigator.serviceWorker.controller);
    const data=await page.evaluate(()=>{
      const keys=physique.map(l=>l.id);
      const hasProof=l=>{
        const item=physicsPractice[l.id], slots=[l.physicsExplained?.check[0],item?.[1],item?.[3]];
        return Boolean(item?.every(s=>s.trim().length>20)&&slots.every(Boolean)&&new Set(slots).size===3&&
          item[1]!==l.activity&&item[3]!==l.activity&&l.sections[physicsRemediationIndex(l,'transfer')]&&l.sections[physicsQuizSection(l)]);
      };
      return {lessonCount:keys.length,coverage:physique.filter(hasProof).length,mixed:physicsYearCycles.every(c=>Boolean(physicsMixedPractice[c.ids.at(-1)])),
        importAccept:validPhysicsStudy({forces:{start:'2026-03-27',memory:{draft:'Un texte.',attempt:'Un texte.'}}}),
        importReject:!validPhysicsStudy({forces:{start:'2026-02-31'}})&&!validPhysicsStudy({forces:{delayed:{attempt:'sans échéance'}}})};
    });
    assert.deepEqual(data,{lessonCount:40,coverage:40,mixed:true,importAccept:true,importReject:true});

    await page.evaluate(()=>spaceLesson('physique','forces'));
    const reboot=async()=>{await page.reload();await page.evaluate(()=>spaceLesson('physique','forces','physics-practice-delayed'));};
    const memory=page.locator('#physics-check'),transfer=page.locator('#physics-practice-transfer'),delayed=page.locator('#physics-practice-delayed');
    const due=page.locator('[aria-labelledby=physics-due-title]');
    await page.getByRole('button',{name:'Problème inédit',exact:true}).click();
    assert.match(await transfer.innerText(),/ascenseur/);
    assert.equal(await transfer.locator('[data-physics-check]').count(),0);
    assert.match(await delayed.textContent(),/première reformulation/);
    await transfer.locator('textarea').fill('   ');
    await transfer.getByRole('button',{name:'Enregistrer ma tentative'}).click();
    assert.match(await transfer.getByRole('status').textContent(),/Écris d’abord/);
    assert.equal(await transfer.locator('[data-physics-check]').count(),0);
    await transfer.locator('textarea').fill('Brouillon : je compare le poids et la normale.');
    await reboot();
    await page.getByRole('button',{name:'Problème inédit',exact:true}).click();
    assert.match(await transfer.locator('textarea').inputValue(),/Brouillon/);
    assert.equal(await transfer.locator('[data-physics-check]').count(),0);
    await transfer.getByRole('button',{name:'Enregistrer ma tentative'}).click();
    assert.equal(await transfer.locator('[data-physics-check]').evaluate(el=>el.open),false);
    await transfer.getByText('Voir le corrigé commenté',{exact:true}).click();
    assert.match(await transfer.locator('[data-physics-check] p').first().innerText(),/N − mg/);
    await transfer.getByRole('link',{name:'Relire le passage du cours'}).click();
    assert.match(await page.evaluate(()=>document.activeElement.textContent),/action et réaction/i);
    assert.match(await delayed.textContent(),/3 avril 2026/); // passage à l’heure d’été
    assert.equal(await delayed.locator('form').count(),0);

    await memory.locator('textarea').fill('On peut garder une vitesse constante sans force nette.');
    await memory.getByRole('button',{name:'Enregistrer ma reformulation'}).click();
    assert.match(await delayed.textContent(),/3 avril 2026/);
    await page.clock.setFixedTime(new Date('2026-04-02T21:59:00Z'));
    await reboot();
    assert.equal(await delayed.locator('form').count(),0);
    await page.clock.setFixedTime(new Date('2026-04-02T22:15:00Z')); // 3 avril, Europe/Paris
    await context.setOffline(true);
    await reboot();
    assert.match(await delayed.innerText(),/Quel objet reçoit la force partenaire/);
    assert.equal(await delayed.locator('[data-physics-check]').count(),0);
    await page.evaluate(()=>go(0));
    await due.getByRole('button',{name:/Forces · Prévoir/}).click();
    assert.equal(await page.evaluate(()=>document.activeElement.id),'physics-practice-delayed');
    await delayed.locator('textarea').fill('La force partenaire est exercée sur la table.');
    await delayed.getByRole('button',{name:'Enregistrer ma tentative'}).click();
    await delayed.getByText('Voir le corrigé commenté',{exact:true}).click();
    assert.match(await delayed.locator('[data-physics-check] p').first().innerText(),/partenaire agit sur la table/);
    await reboot();
    assert.match(await delayed.locator('textarea').inputValue(),/partenaire/);
    assert.equal(await delayed.locator('[data-physics-check]').evaluate(el=>el.open),false);
    const stored=await page.evaluate(()=>S.physicsStudy.forces);
    assert.equal(stored.start,'2026-03-27');
    assert.match(stored.delayed.attempt,/partenaire/);
    assert.equal(await page.evaluate(()=>validPhysicsStudy(JSON.parse(localStorage.au).physicsStudy)),true);
    await page.evaluate(()=>go(0));
    assert.equal(await due.count(),0);
    await page.evaluate(()=>showCourse(firstYearCourses[3]));
    await page.getByRole('button',{name:'Bilan inédit du cycle 2'}).click();
    const mixed=page.locator('#physics-practice-mixed');
    assert.match(await mixed.innerText(),/zone rugueuse/);
    assert.equal(await mixed.locator('[data-physics-check]').count(),0);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),true);
    const backup=await page.evaluate(()=>JSON.stringify(S));
    await page.evaluate(()=>{delete S.physicsStudy;save();go(6);});
    await page.locator('input[data-campus-change="restore"]').waitFor({state:'attached'});
    await page.evaluate(()=>{
      for(let node=document.querySelector('input[data-campus-change="restore"]');node;node=node.parentElement){
        if(node.tagName==='DETAILS')node.open=true;
      }
    });
    page.once('dialog',dialog=>dialog.accept());
    await page.locator('input[data-campus-change="restore"]').setInputFiles({name:'academia.json',mimeType:'application/json',buffer:Buffer.from(backup)});
    await page.waitForFunction(()=>S.physicsStudy?.forces?.delayed?.attempt);
    assert.deepEqual(await page.evaluate(()=>S.physicsStudy.forces),stored);
    assert.deepEqual(errors,[]);
    console.log('Physique : 40 parcours, 6 bilans, tentative avant correction, date locale J+7, sauvegarde et reprise hors ligne.');
  }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
