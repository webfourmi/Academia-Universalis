const {validateEssential}=require('./helpers/lesson-path.cjs');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');

const address=process.env.CAMPUS_URL||'http://localhost:8765/';
async function quizRecipe(page,context){
  await page.goto(address);
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  const open=id=>page.evaluate(id=>spaceLesson('histoire',id,'history-quiz'),id);
  await open('evolution-humaine');
  const form=page.locator('#history-quiz');
  const key='histoire:evolution-humaine:principal';
  const [correct,wrong]=await page.evaluate(()=>{
    const [,options,correct]=historyQuiz(civilisations[0]);
    return [correct,options.findIndex((_,i)=>i!==correct)];
  });
  const result=form.locator('#quiz-result');
  await form.locator('input').nth(wrong).check();
  await form.getByRole('button',{name:'Vérifier ma réponse'}).click();
  assert.match(await result.textContent(),/Réponse attendue/);
  await form.evaluate(el=>el.dispatchEvent(new Event('submit',{cancelable:true})));
  assert.equal(await page.evaluate(key=>Object.values(S.quizAttempts[key])[0].attempts.length,key),1);

  await open('nil');
  await open('evolution-humaine');
  assert.equal(await form.locator('input').nth(wrong).isChecked(),true);
  assert.match(await result.textContent(),/Réponse attendue/);
  await form.getByRole('button',{name:'Refaire le quiz'}).click();
  await form.locator('input').nth(correct).check();
  await form.getByRole('button',{name:'Vérifier ma réponse'}).click();
  assert.match(await form.locator('.quiz-attempt-history').textContent(),/Premier 0\/1, dernier 1\/1, meilleur 1\/1/);

  await page.reload();
  await open('evolution-humaine');
  assert.equal(await form.locator('input').nth(correct).isChecked(),true);
  const extra=page.locator('[data-evo-answer]').first().locator('..');
  await extra.locator('input').first().check();
  await extra.getByRole('button',{name:'Vérifier',exact:true}).click();
  assert.match(await extra.locator('[role=status]').textContent(),/Réponse correcte/);

  await page.evaluate(()=>showMath('fondements-1'));
  const math=page.locator('[data-math-model-quiz]');
  for(const field of await math.locator('fieldset').all())await field.locator('input').first().check();
  await math.getByRole('button',{name:'Corriger le quiz'}).click();
  const mathResult=await math.locator('[data-math-quiz-score]').textContent();
  await page.evaluate(()=>showMath('fondements-2'));
  await page.evaluate(()=>showMath('fondements-1'));
  assert.equal(await math.locator('[data-math-quiz-score]').textContent(),mathResult);

  await page.evaluate(()=>go(15));
  const downloading=page.waitForEvent('download');
  await page.getByRole('button',{name:'Exporter ma sauvegarde'}).click();
  const backup=await downloading;
  await page.evaluate(()=>auditSave({quizAttempts:{}}));
  await page.locator('input[onchange="restore(this)"]').setInputFiles(await backup.path());
  await page.getByText('Sauvegarde restaurée.').waitFor();
  assert.equal(await page.evaluate(key=>Object.values(S.quizAttempts[key])[0].attempts.length,key),2);
  await open('evolution-humaine');
  await page.evaluate(()=>{
    civilisations[0].quiz[0]+=' (version suivante)';
    spaceLesson('histoire','evolution-humaine','history-quiz');
  });
  assert.match(await result.textContent(),/questionnaire a changé/);
  assert.equal(await form.locator('input:checked').count(),0);
  assert.match(await form.locator('.quiz-attempt-history').textContent(),/Version antérieure/);
  await context.setOffline(true);
  await page.reload();
  await open('evolution-humaine');
  assert.match(await result.textContent(),/Réponse correcte/);
}

async function tutorRecipe(page){
  const expectTutor=async(id)=>{
    const tutor=page.locator('[data-lesson-tutor]');
    assert.equal(await tutor.count(),1);
    assert.equal(await tutor.evaluate(node=>node.open),false);
    await tutor.locator('#lesson-tutor').click();
    assert.equal(await tutor.locator('select option').count(),8);
    await tutor.locator('select').selectOption('Correcteur');
    assert.match(await tutor.locator('textarea').inputValue(),/Rôle : Correcteur/);
    const title=await page.locator('#view h2').first().evaluate(h=>Array.from(h.childNodes).filter(n=>n.nodeType===3).map(n=>n.textContent).join(' ').trim());
    assert.ok((await tutor.locator('textarea').inputValue()).includes(title.trim()),id);
    return tutor;
  };
  await page.evaluate(()=>spaceLesson('histoire','nubie-kerma','lesson-reading'));
  await expectTutor('histoire');
  await page.evaluate(()=>showMath('fondements-2'));
  assert.ok(await page.evaluate(()=>curriculumContains('math','fondements-2')));
  const math=await expectTutor('math');
  assert.match(await math.locator('textarea').inputValue(),/tests de frontière/);
  await page.evaluate(()=>spaceLesson('physique','forces','lesson-reading'));
  await page.locator('[data-jump="lesson-tutor"]').click();
  assert.equal(await page.locator('[data-lesson-tutor]').evaluate(node=>node.open),true);
  assert.match(await page.locator('[data-lesson-tutor] textarea').inputValue(),/grandeur|unités/);
}

async function pathRecipe(page){
  await page.evaluate(()=>spaceLesson('histoire','nubie-kerma','lesson-reading'));
  const panel=page.locator('[data-learning-path]');
  assert.equal(await panel.locator('[data-path-award]').count(),0);
  await validateEssential(page);
  assert.match(await panel.textContent(),/Parcours essentiel validé/);
  const selector=panel.locator('select');
  await selector.selectOption('1');
  assert.equal(await panel.locator('[data-path-award]').count(),0);
  await panel.locator('[data-path-anchor="lesson-exercise"]').click();
  const exercise=page.locator('.written-exercise');
  await exercise.locator('textarea').fill('Comparer les dépôts et leurs phases.');
  await exercise.locator('#save-exercise').click();
  assert.equal(await panel.locator('[data-path-award]').count(),0);
  await exercise.locator('summary').click();
  for(const criterion of await exercise.locator('select').all())await criterion.selectOption('2');
  await exercise.locator('#save-exercise-review').click();
  const td=page.locator('[data-history-copy="histoire:nubie-kerma:td:0"]');
  await td.fill('Compter les fosses contemporaines.');
  await td.locator('..').getByRole('button',{name:'Enregistrer',exact:true}).click();
  assert.equal(await panel.locator('[data-path-award]').count(),0);
  const grades=page.locator('[data-seminar-grades="histoire:nubie-kerma:td:0"]');
  await grades.locator('[name=first]').fill('0');
  await grades.getByRole('button',{name:'Enregistrer les notes'}).click();
  assert.match(await panel.textContent(),/Note saisie · 0/);
  await page.locator('#seminar-answer').fill('Comparer des preuves à la même échelle.');
  await panel.locator('[data-path-declare="seminaire"]').check();
  await panel.locator('[data-path-award]').click();
  assert.match(await panel.textContent(),/Parcours universitaire validé/);
  await selector.selectOption('2');
  await panel.locator('[data-path-anchor="lesson-history-seminar"]').first().click();
  await panel.locator('[data-path-declare="sources"]').check();
  await page.locator('#advanced-seminar-answer').fill('Une preuve réfutable à partir des réserves.');
  await panel.locator('[data-path-declare="avance"]').check();
  await panel.locator('[data-path-award]').click();
  assert.match(await panel.textContent(),/Parcours recherche validé/);
  await selector.selectOption('0');
  await page.evaluate(()=>showCivilisations());
  assert.equal(await page.getByText('Parcours recherche validé',{exact:true}).count(),1);
  await page.evaluate(()=>go(13));
  await page.getByText(/Parcours acquis/).click();
  assert.equal(await page.getByText('Parcours recherche validé',{exact:true}).count(),1);
  await page.evaluate(()=>{
    auditSave({history:{...S.history,ameriques:true}});
    spaceLesson('histoire','ameriques','lesson-reading');
  });
  assert.match(await panel.textContent(),/Validation historique/);
  assert.equal(await page.evaluate(()=>S.lessonPaths.ameriques?.level),undefined);
}

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
  try{
    const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    const page=await context.newPage();
    page.on('dialog',dialog=>dialog.accept());
    await quizRecipe(page,context);
    await tutorRecipe(page);
    await pathRecipe(page);
    console.log("Parcours : validation cumulative et héritage sans niveau inventé.");
    console.log('Tutorat : panneau unique, huit rôles et consignes de mécatronique préservées.');
    console.log('Quiz principaux, complémentaires et mathématiques : navigation, restauration, version, reprise hors ligne.');
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
