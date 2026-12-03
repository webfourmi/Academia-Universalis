const assert=require('node:assert/strict');
const {chromium}=require('playwright');

async function seminarFlow(){
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
  try {
    const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
    const scenarios=[
      [()=>spaceLesson('histoire','evolution-humaine','lesson-seminar'),'#seminar-answer',20],
      [()=>spaceLesson('histoire','nubie-kerma','lesson-history-seminar'),'#advanced-seminar-answer',20],
      [()=>{showMath('fondements-1');jumpToStudySection('math-seminar');},'#math-seminar',6],
      [()=>{showMath('fondements-2');jumpToStudySection('math-seminar');},'#math-seminar',6]
    ];
    for (const [open,selector,max] of scenarios) {
      await page.evaluate(open);
      const field=page.locator(selector);
      const guide=page.locator('[data-seminar-guide="'+selector.slice(1)+'"]');
      const request=guide.getByRole('button',{name:'Préparer une demande de correction'});
      assert.equal(await guide.count(),1,selector+' '+await page.locator('#view h2').first().textContent());
      assert.match(await guide.textContent(),/ne note pas ta réponse automatiquement/);
      assert.equal(await request.isDisabled(),true);
      await field.fill('Voici le premier rendu du séminaire.');
      const correction=guide.getByRole('button',{name:'Voir le corrigé du cours'});
      await correction.click();
      const corrigé=page.locator('#'+await correction.getAttribute('aria-controls'));
      assert.equal(await corrigé.evaluate(el=>el.open),true);
      const tutor=page.locator('[data-lesson-tutor]');
      assert.equal(await tutor.evaluate(el=>el.open),false);
      await request.click();
      assert.equal(await tutor.evaluate(el=>el.open),true);
      assert.equal(await tutor.getByLabel('Rôle').inputValue(),'Correcteur');
      const prompt=await tutor.getByLabel('Prompt',{exact:true}).inputValue();
      assert.match(prompt,/Voici le premier rendu du séminaire/);
      assert.match(prompt,/Question du séminaire : \S/);
      assert.match(prompt,new RegExp('sur '+max));
      assert.match(prompt,/Barème et repères du cours :\s*\S/);
      assert.equal(await page.evaluate(()=>Boolean(Object.keys(S.seminarArchive||{}).length)),false);
      await field.fill('');
      assert.equal(await request.isDisabled(),true);
    }
    await page.evaluate(scenarios[0][0]);
    const field=page.locator('#seminar-answer');
    const panel=page.locator('[data-seminar-key="histoire:evolution-humaine:seminaire"]');
    await field.fill('Premier rendu conservé.');
    await panel.getByRole('button',{name:'Archiver cette version'}).click();
    await field.fill('Version relue et révisée.');
    await panel.getByLabel('Étape du rendu').selectOption('revised');
    await panel.getByLabel('Retour reçu ou mes remarques (facultatif)').fill('Donner un exemple.');
    await panel.getByRole('button',{name:'Archiver cette version'}).click();
    await page.reload();
    await page.evaluate(scenarios[0][0]);
    assert.equal(await field.inputValue(),'Version relue et révisée.');
    const entries=await page.evaluate(()=>S.seminarArchive['histoire:evolution-humaine:seminaire']);
    assert.deepEqual(entries.map(({stage,text,feedback,grade})=>[stage,text,feedback,grade]),[
      ['first','Premier rendu conservé.','',null],
      ['revised','Version relue et révisée.','Donner un exemple.',null]
    ]);
    assert.deepEqual(errors,[]);
  } finally {await browser.close();}
  console.log('Séminaires : étapes, corrigés, demandes de retour ciblées et archivage vérifiés sur mobile.');
}
module.exports=seminarFlow;
if(require.main===module)seminarFlow().catch(error=>{console.error(error);process.exitCode=1;});
