const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
  try{
    const context=await browser.newContext({...devices['Pixel 7']});
    const page=await context.newPage(),errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    const url=process.env.CAMPUS_URL||'http://localhost:8765/';
    await context.addInitScript(()=>{
      if(!localStorage.au)localStorage.au=JSON.stringify({
        done:{},history:{'litterature:langage-poetique':true},hours:6,
        notes:{'litterature:langage-poetique':'Ancienne annotation sur la coupe.',
          'litterature:langage-poetique:seminaire':'Mon ancienne analyse des vers.'}
      });
    });
    await page.goto(url);
    await page.waitForFunction(()=>navigator.serviceWorker.controller);
    const open=async()=>{await page.evaluate(()=>go(1));await page.locator('#view').getByRole('button',{name:'Littérature',exact:true}).click();};
    await open();
    assert.equal(await page.locator('section[aria-labelledby=literature-cycle-one] [data-lesson]').count(),6);
    const cycle=page.locator('section[aria-labelledby=literature-cycle-three]');
    assert.equal(await cycle.locator('[data-lesson]').count(),6);
    const titles=await cycle.locator('.lesson-name').allTextContents();
    assert.equal(new Set(titles).size,6);
    for(const title of titles){
      await cycle.getByRole('button',{name:title,exact:false}).click();
      assert.equal(await page.locator('#lesson-reading .lesson-table tr').count()>=3,true);
      assert.equal(await page.locator('[data-literature-lab]').count(),1);
      const links=page.locator('li[id^=source-] a');
      assert.ok(await links.count()>=2);
      assert.equal(await links.first().getAttribute('target'),'_blank');
      assert.equal(await page.locator('#seminar-course-guide li').count(),4);
      assert.equal(await page.locator('#lesson-reading').evaluate(el=>el.scrollWidth<=el.clientWidth+2),true,title);
      await page.locator('#history-back').click();
    }
    await cycle.getByRole('button',{name:titles[0]}).click();
    assert.match(await page.locator('#lesson-reading').textContent(),/de vivants piliers \/ Laissent parfois sortir/);
    assert.ok((await page.locator('li[id^=source-] a').allTextContents()).some(t=>t.includes('Correspondances')));
    assert.equal(await page.locator('#history-notes').inputValue(),'Ancienne annotation sur la coupe.');
    assert.equal(await page.locator('#seminar-answer').inputValue(),'Mon ancienne analyse des vers.');
    assert.equal(await page.locator('#seminar-course-guide').evaluate(details=>details.open),false);
    await page.evaluate(()=>jumpToStudySection('history-quiz'));
    await page.locator('#history-quiz input').nth(0).check();
    await page.locator('#history-quiz').getByRole('button',{name:'Vérifier ma réponse'}).click();
    assert.match(await page.locator('#quiz-result').innerText(),/Réponse correcte/);
    const quizFeedback=await page.locator('#quiz-result').innerText();
    await page.locator('#history-back').click();
    await cycle.getByRole('button',{name:/Évaluation du cycle III/}).click();
    const exam=page.locator('#project-litterature-cycle3-examen');
    await exam.fill('Comparer la coupe, le rythme et la voix.');
    await page.locator('#project-litterature-cycle3-examen + div + button').click();
    const grade=page.locator('#exam-first-litterature-cycle3-examen');
    await grade.fill('21');
    const saveGrade=page.locator('#exam-first-litterature-cycle3-examen + div + button');
    await saveGrade.click();
    assert.match(await saveGrade.locator('xpath=following-sibling::p[1]').innerText(),/entre 0 et 20/);
    await grade.fill('14');
    await saveGrade.click();
    await context.setOffline(true);
    await page.reload();
    await open();
    await cycle.getByRole('button',{name:titles[0]}).click();
    assert.match(await page.locator('#lesson-reading').textContent(),/de vivants piliers \/ Laissent parfois sortir/);
    assert.ok((await page.locator('li[id^=source-] a').allTextContents()).some(t=>t.includes('Correspondances')));
    assert.equal(await page.locator('#history-notes').inputValue(),'Ancienne annotation sur la coupe.');
    assert.equal(await page.locator('#seminar-answer').inputValue(),'Mon ancienne analyse des vers.');
    assert.equal(await page.locator('#seminar-course-guide').evaluate(details=>details.open),false);
    await page.evaluate(()=>jumpToStudySection('history-quiz'));
    assert.equal(await page.locator('#quiz-result').innerText(),quizFeedback);
    await page.locator('#history-back').click();
    await cycle.getByRole('button',{name:/Évaluation du cycle III/}).click();
    assert.equal(await page.locator('#project-litterature-cycle3-examen + div').innerText(),'Comparer la coupe, le rythme et la voix.');
    assert.equal(await page.locator('#exam-first-litterature-cycle3-examen + div').innerText(),'14');
    assert.deepEqual(errors,[]);
    console.log('Littérature III sur mobile : six leçons accessibles ; quiz, copie et note retrouvés hors connexion.');
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
