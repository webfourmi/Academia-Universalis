const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
  try{
    const context=await browser.newContext({...devices['Pixel 7']});
    const page=await context.newPage(),errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    const url=process.env.CAMPUS_URL||'http://localhost:8765/';
    const open=async()=>{await page.evaluate(()=>go(1));await page.locator('#view').getByRole('button',{name:'Littérature',exact:true}).click();};
    await page.goto(url);
    await page.waitForFunction(()=>navigator.serviceWorker.controller);
    await open();
    assert.equal(await page.locator('#history-progress').getAttribute('max'),'36');
    const allTitles=[];
    for(const id of ['one','two','three','four','five','six']){
      const cycle=page.locator('section[aria-labelledby=literature-cycle-'+id+']');
      const titles=await cycle.locator('.lesson-name').allTextContents();
      assert.equal(titles.length,6,id);allTitles.push(...titles);
      if(!['four','five','six'].includes(id))continue;
      for(const title of titles){
        await cycle.getByRole('button',{name:title,exact:false}).click();
        const expected=await page.evaluate(title=>{
          const [caption,columns,rows]=litterature.find(l=>l.title===title).diagram;
          return {caption,lines:[columns,...rows]};
        },title);
        assert.ok(expected.lines.length>=3,title);
        const table=page.locator('#lesson-reading .lesson-table table');
        assert.equal(await table.locator('caption').textContent(),expected.caption,title);
        const lines=await table.locator('tr').evaluateAll(rows=>rows.map(row=>Array.from(row.cells,cell=>cell.textContent)));
        assert.deepEqual(lines,expected.lines,title);
        assert.equal(await page.locator('[data-literature-lab]').count(),1,title);
        assert.ok(await page.locator('li[id^=source-] a').count()>=2,title);
        assert.equal(await page.locator('#seminar-course-guide li').count(),4,title);
        assert.equal(await page.locator('#lesson-reading').evaluate(el=>el.scrollWidth<=el.clientWidth+2),true,title);
        await page.locator('#history-back').click();
      }
    }
    assert.equal(new Set(allTitles).size,36);
    await page.getByRole('button',{name:'Ouvrir l’épreuve finale de littérature'}).click();
    const id='litterature-annee1-examen';
    const draft=page.locator('#project-'+id);
    await draft.fill('Ma comparaison de deux traditions.');
    await page.locator('#project-'+id+' + div + button').click();
    const revised=page.locator('#exam-revised-'+id);
    await revised.fill('Comparaison révisée avec quatre indices.');
    await page.locator('#exam-revised-'+id+' + div + button').click();
    const score=page.locator('#exam-second-'+id);
    const saveScore=page.locator('#exam-second-'+id+' + div + button');
    await score.fill('24');await saveScore.click();
    assert.match(await saveScore.locator('xpath=following-sibling::p[1]').innerText(),/entre 0 et 20/);
    await score.fill('17');await saveScore.click();
    await context.setOffline(true);
    await page.reload();await open();
    assert.equal(await page.locator('#history-progress').getAttribute('max'),'36');
    await page.getByRole('button',{name:'Ouvrir l’épreuve finale de littérature'}).click();
    assert.equal(await page.locator('#project-'+id+' + div').innerText(),'Ma comparaison de deux traditions.');
    assert.equal(await page.locator('#exam-revised-'+id+' + div').innerText(),'Comparaison révisée avec quatre indices.');
    assert.equal(await page.locator('#exam-second-'+id+' + div').innerText(),'17');
    assert.deepEqual(errors,[]);
    console.log('Littérature annuelle sur mobile : 36 entrées, 18 nouvelles leçons ouvertes, copies et note finale retrouvées hors ligne.');
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
