const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const context=await browser.newContext(devices['Pixel 7']);
  const page=await context.newPage(),errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  await page.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  await page.evaluate(()=>spaceLesson('physique','mesures','lesson-seminar'));
  const prompt=page.locator('#lesson-seminar + p');
  const text=await prompt.textContent();
  const raw=text.match(/15,0 ; 15,1 ; 15,2 ; 15,1 ; 15,1 cm/);
  const added=text.match(/ajoute ([0-9]+,[0-9]+) cm/);
  assert.ok(raw&&added,'Il faut toutes les lectures et la valeur du décalage dans le seul énoncé.');
  const cmToMM=s=>Math.round(Number(s.replace(',','.'))*10);
  const readings=raw[0].replace(' cm','').split(' ; ').map(cmToMM);
  const shift=cmToMM(added[1]);
  const m=values=>values.reduce((sum,n)=>sum+n,0)/values.length/1000;
  const half=values=>(Math.max(...values)-Math.min(...values))/2000;
  const corrected=readings.map(n=>n-shift);
  assert.equal(shift,2);
  assert.deepEqual([m(readings),half(readings),m(corrected),half(corrected)],[.151,.001,.149,.001]);
  const correction=page.locator('#seminar-course-guide [data-seminar-model]');
  assert.equal(await correction.isVisible(),false);
  await page.locator('#seminar-answer').fill('Je pars des cinq lectures et je soustrais le décalage.');
  await page.locator('#seminar-course-guide > summary').click();
  assert.ok(await correction.isVisible());
  for(const s of ['0,151 m','0,149 m','0,001 m','14,8 ; 14,9 ; 15,0 ; 14,9 ; 14,9 cm'])assert.ok((await correction.textContent()).includes(s));

  const examples=await page.evaluate(()=>[
    ['informatique','fichiers-csv'],['informatique','trames-telemetrie'],['conception-numerique','reception-coupons'],
    ['methode','a1-donnees-reproductibles'],['methode','a1-comparer-methodes'],['logique','quantificateurs'],
    ['finance','ouverture']
  ].map(([k,id])=>{const l=locateLesson(k,id).lesson;return [l.activity,l.correction];}));
  const cases=[
   [/capteur,distance_mm.*0 à 4 000 mm inclus/,/0,50 m, C → 0 m/],
   [/somme des trois premiers modulo 256.*0 à 4 000 mm inclus/,/258 mm/],
   [/20,20 mm.*19,92 mm.*0,10 à 0,25 mm inclus/,/0,25–0,31 mm/],
   [/12 mm, 14 mm et une donnée manquante/,/8,67 mm.*4,33 mm/],
   [/20 mm.*18, 19 et 20 mm.*17, 20 et 23 mm/,/1 mm contre 2 mm/],
   [/R\(A,A\) et R\(B,B\) sont vrais/,/pas de témoin commun/],
   [/121 unités.*actualisation composée annuelle/,/100 unités/]
  ];
  cases.forEach(([prompt,answer],i)=>{assert.match(examples[i][0],prompt);assert.match(examples[i][1],answer);});
  assert.equal(Math.round((20.20-19.92)*100),28);
  assert.equal(256+2,258);
  assert.equal(9/12,.75);
  assert.equal(Math.round(121/1.1**2),100);
  await context.setOffline(true);
  await page.reload();
  await page.evaluate(()=>spaceLesson('physique','mesures','lesson-seminar'));
  assert.ok((await prompt.textContent()).includes(raw[0]));
  assert.match(await page.locator('#seminar-answer').inputValue(),/cinq lectures/);
  assert.deepEqual(errors,[]);
  console.log('Problèmes scientifiques : ancrages de données, recalcul et brouillon de séminaire hors connexion.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
