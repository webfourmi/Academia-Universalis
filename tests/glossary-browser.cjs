const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
  try {
    const context=await browser.newContext(devices['Pixel 7']);
    const page=await context.newPage();
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
    const stats=await page.evaluate(()=>{
      const courses=glossaryCourses(),{entries}=buildUniversityGlossary();
      const indexed=new Set(entries.flatMap(e=>[...e.senses.values()].flatMap(s=>s.sources.map(o=>o.key+':'+o.id))));
      const lessonKeys=courses.flatMap(c=>c.lessons.map(l=>c.key+':'+l.id));
      const sample=buildUniversityGlossary([
        {key:'sample',title:'Échantillon',lessons:[
          {id:'a',glossary:[['Masse','Grandeur physique.'],['mā','Maman.']]},
          {id:'b',glossary:[['MASSE','Grandeur physique'],['mǎ','Cheval.']]},
          {id:'c',glossary:[['masse','Partie étendue d’une composition.']]}
        ]}
      ]).entries;
      return {
        lessonCount:lessonKeys.length,missing:lessonKeys.filter(key=>!indexed.has(key)),termCount:entries.length,
        mass:[...sample.find(e=>e.term==='Masse').senses.values()].map(s=>s.sources.length),
        tones:sample.filter(e=>['mā','mǎ'].includes(e.term)).length
      };
    });
    assert.ok(stats.lessonCount>300);
    assert.deepEqual(stats.missing,[]);
    assert.deepEqual(stats.mass,[2,1]);
    assert.equal(stats.tones,2);

    const glossary=page.locator('.au-university-glossary');
    const summary=glossary.locator('summary');
    await summary.focus();await page.keyboard.press('Enter');
    await glossary.getByRole('status').getByText(/25 sur/).waitFor();
    assert.equal(await glossary.locator('dt').count(),25);
    await glossary.getByRole('button',{name:'Afficher plus de notions'}).click();
    assert.equal(await glossary.locator('dt').count(),50);

    const query=glossary.getByRole('searchbox');
    const course=glossary.getByLabel('Enseignement');
    await query.fill('phylogenie');
    await glossary.locator('dt',{hasText:/^Phylogénie$/}).waitFor();
    await course.selectOption('math');
    assert.match(await glossary.getByRole('status').textContent(),/Aucune notion/);
    await query.fill('axiome');
    await glossary.locator('dt',{hasText:/^Axiome$/}).waitFor();
    await glossary.getByRole('button',{name:/Qu’est-ce que les mathématiques/}).click();
    await page.locator('#math-section-1').waitFor();
    await page.locator('.au-university-glossary summary').click();
    await page.waitForFunction(()=>document.querySelector('.au-university-glossary select')?.value==='math');

    await page.evaluate(()=>go(0));
    await page.locator('.au-university-glossary summary').click();
    await glossary.getByRole('searchbox').fill('phylogenie');
    await glossary.getByRole('button',{name:/L’évolution humaine/}).click();
    await page.locator('#lesson-reading').waitFor();
    assert.match(await page.locator('#view h2').first().textContent(),/évolution humaine/i);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),true);

    await page.evaluate(()=>navigator.serviceWorker.ready.then(()=>true));
    await page.waitForFunction(()=>Boolean(navigator.serviceWorker.controller));
    await context.setOffline(true);
    await page.reload();
    await page.evaluate(()=>go(0));
    await page.locator('.au-university-glossary summary').click();
    await glossary.getByRole('searchbox').fill('temps propre');
    await glossary.getByLabel('Enseignement').selectOption('physique');
    await glossary.locator('dt',{hasText:/^Temps propre$/}).waitFor();
    await glossary.getByRole('button',{name:/Relativité · Comparer les durées/}).click();
    await page.locator('#lesson-reading').waitFor();
    assert.match(await page.locator('#view h2').first().textContent(),/Relativité/);
    assert.deepEqual(errors,[]);
    console.log('Glossaire : '+stats.termCount+' notions pour '+stats.lessonCount+' leçons, filtres, regroupements, renvois et mode hors connexion vérifiés.');
  }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
