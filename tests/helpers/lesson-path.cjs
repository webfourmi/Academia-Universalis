async function validateEssential(page) {
  const panel=page.locator('[data-learning-path]');
  await panel.locator('[data-path-choice="0"]').click();
  if(await panel.getByText('Ce niveau est acquis.').count())return;
  for(const field of await panel.locator('input[data-path-declare]').all())await field.check();
  if(!await panel.locator('[data-path-award]').count()){
    await panel.locator('[data-path-anchor="history-quiz"]').click();
    const correct=await page.evaluate(()=>{
      const {key,id}=history.state.academia.route;
      return locateLesson(key,id).lesson.quiz[2];
    });
    const form=page.locator('#history-quiz');
    const retry=form.getByRole('button',{name:'Refaire le quiz'});
    if(await retry.isVisible())await retry.click();
    await form.locator('input').nth(correct).check();
    await form.getByRole('button',{name:'Vérifier ma réponse'}).click();
  }
  await panel.locator('[data-path-award]').click();
}

module.exports={validateEssential};
