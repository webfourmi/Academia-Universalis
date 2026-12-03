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

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
  try{
    const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    const page=await context.newPage();
    page.on('dialog',dialog=>dialog.accept());
    await quizRecipe(page,context);
    console.log('Quiz principaux, complémentaires et mathématiques : navigation, restauration, version, reprise hors ligne.');
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
