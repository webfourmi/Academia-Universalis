const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
  try{
    const context=await browser.newContext({...devices['Pixel 7']});
    const page=await context.newPage(),errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    const url=process.env.CAMPUS_URL||'http://localhost:8765/';
    await page.goto(url);
    await page.waitForFunction(()=>navigator.serviceWorker.controller);
    const open=async()=>{await page.evaluate(()=>go(1));await page.locator('#view').getByRole('button',{name:'Littérature',exact:true}).click();};
    await open();
    assert.equal(await page.locator('section[aria-labelledby=literature-cycle-one] [data-lesson]').count(),6);
    const cycle=page.locator('section[aria-labelledby=literature-cycle-two]');
    assert.equal(await cycle.locator('[data-lesson]').count(),6);
    const titles=await cycle.locator('.lesson-name').allTextContents();
    assert.equal(new Set(titles).size,6);
    const extraSources=new Map([
      ['Le Mahābhārata et le Rāmāyaṇa : deux épreuves épiques','https://sanskritdocuments.org/sites/valmikiramayan/ayodhya/sarga19/ayodhyaroman19.htm'],
      ['Soundiata : épopée, performance et transmission','https://mediatheque.ifs.sn/index.php?id=2472&lvl=notice_display'],
      ['Popol Vuh et traditions narratives océaniennes','https://www.mesoweb.org/publications/Christenson/PopolVuh.pdf']
    ]);
    for(const title of titles){
      await cycle.getByRole('button',{name:title,exact:false}).click();
      assert.equal(await page.locator('#lesson-reading .lesson-table tr').count()>=3,true);
      assert.equal(await page.locator('[data-literature-lab]').count(),1);
      const links=page.locator('li[id^=source-] a');
      assert.equal(await links.count(),extraSources.has(title)?3:2,title);
      if(extraSources.has(title))assert.equal(await links.last().getAttribute('href'),extraSources.get(title));
      assert.ok((await links.evaluateAll(items=>items.map(link=>link.target))).every(target=>target==='_blank'),title);
      assert.equal(await page.locator('#seminar-course-guide li').count(),4);
      assert.equal(await page.locator('#lesson-reading').evaluate(el=>el.scrollWidth<=el.clientWidth+2),true,title);
      await page.locator('#history-back').click();
    }
    await cycle.getByRole('button',{name:titles[0]}).click();
    await page.evaluate(()=>jumpToStudySection('history-quiz'));
    await page.locator('#history-quiz input').nth(1).check();
    await page.locator('#history-quiz').getByRole('button',{name:'Vérifier ma réponse'}).click();
    assert.match(await page.locator('#quiz-result').innerText(),/Réponse correcte/);
    const quizFeedback=await page.locator('#quiz-result').innerText();
    await page.locator('#history-back').click();
    await cycle.getByRole('button',{name:/Évaluation du cycle II/}).click();
    const exam=page.locator('#project-litterature-cycle2-examen');
    await exam.fill('Comparer autorité, décision et sources.');
    await page.locator('#project-litterature-cycle2-examen + div + button').click();
    const grade=page.locator('#exam-first-litterature-cycle2-examen');
    await grade.fill('21');
    const saveGrade=page.locator('#exam-first-litterature-cycle2-examen + div + button');
    await saveGrade.click();
    assert.match(await saveGrade.locator('xpath=following-sibling::p[1]').innerText(),/entre 0 et 20/);
    await grade.fill('14');
    await saveGrade.click();
    await context.setOffline(true);
    await page.reload();
    await open();
    await cycle.getByRole('button',{name:titles[0]}).click();
    await page.evaluate(()=>jumpToStudySection('history-quiz'));
    assert.equal(await page.locator('#quiz-result').innerText(),quizFeedback);
    await page.locator('#history-back').click();
    await cycle.getByRole('button',{name:/Évaluation du cycle II/}).click();
    assert.equal(await page.locator('#project-litterature-cycle2-examen + div').innerText(),'Comparer autorité, décision et sources.');
    assert.equal(await page.locator('#exam-first-litterature-cycle2-examen + div').innerText(),'14');
    assert.deepEqual(errors,[]);
    console.log('Littérature II sur mobile : six leçons accessibles ; quiz, copie et note retrouvés hors connexion.');
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
