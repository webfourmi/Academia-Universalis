const assert = require('node:assert/strict');
const {chromium,devices} = require('playwright');

(async()=>{
  const base=process.env.ACADEMIA_TEST_URL||'http://127.0.0.1:8765';
  const browser=await chromium.launch();
  try{
    for(const width of [320,390]){
      const context=await browser.newContext({...devices['Pixel 7'],viewport:{width,height:844},deviceScaleFactor:1});
      const page=await context.newPage();
      await page.goto(base);
      await page.evaluate(()=>{
        S.readingTools={theme:'dark',size:150,marks:{}};
        showMath('fondements-2');
      });
      const plan=page.getByRole('navigation',{name:'Plan de la leçon'});
      const bridge=page.getByRole('navigation',{name:'Passerelles mathématiques'});
      assert.equal(await plan.evaluate(el=>getComputedStyle(el).position),'static','Le plan doit défiler avec le cours');
      assert.equal(await plan.evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(41, 57, 54)','Le plan suit le fond du thème sombre');
      assert.equal(await bridge.evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(41, 57, 54)','Les passerelles suivent le thème sombre');
      assert.equal(await page.locator('#campus-tools').evaluate(el=>getComputedStyle(el).position),'sticky','La barre du campus reste fixe');
      await bridge.locator('summary').click();
      assert.equal(await bridge.evaluate(el=>el.scrollWidth===el.clientWidth),true,'Les liens longs de passerelles restent visibles sur le petit écran');
      await bridge.locator('summary').click();
      await plan.getByRole('link',{name:/Stabilité d’une opération/}).click();
      const bounds=await page.evaluate(()=>{
        const target=document.querySelector('#math-section-3');
        const rect=target.getBoundingClientRect();
        const text=target.nextElementSibling.getBoundingClientRect();
        const tool=document.querySelector('#campus-tools').getBoundingClientRect();
        return {targetStartsBelowTools:rect.top>=tool.bottom,
          coveringNav:document.elementFromPoint(rect.x+2,rect.y+rect.height/2)?.closest('nav')?.getAttribute('aria-label')||null,
          horizontalScroll:window.scrollX,contentLeft:text.left,contentRight:text.right,width:innerWidth,scrollWidth:document.documentElement.scrollWidth};
      });
      assert.equal(bounds.targetStartsBelowTools,true);
      assert.equal(bounds.coveringNav,null,'Aucune barre de navigation ne doit masquer le titre atteint');
      assert.equal(bounds.horizontalScroll,0);
      assert.ok(bounds.contentLeft>0&&bounds.contentRight<=bounds.width);
      assert.equal(bounds.scrollWidth,bounds.width);
      await context.close();
    }
    console.log('Mathématiques en thème sombre à 150 % : le plan suit le cours et le lien ne masque ni le titre ni le texte aux largeurs 320 et 390 px.');
  }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
