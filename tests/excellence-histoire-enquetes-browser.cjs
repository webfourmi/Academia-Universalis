const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const {chromium,devices}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const c=await browser.newContext(devices['Pixel 7']);const page=await c.newPage(),errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  await page.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  const scope=await page.evaluate(()=>{
   const courses=[histoire,antiquite];
   return {count:courses.flatMap(c=>c.lessons).length,
    complete:courses.flatMap(c=>c.lessons.filter(l=>[8,9].includes(a1InquiryFor(c.key,l.id)?.length))).length,
    rows:Object.entries(historyProofReadings).flatMap(([course,items])=>Object.entries(items).map(([id,[title,text]])=>[course,id,title,text]))};
  });
  assert.equal(scope.count,36);
  assert.equal(scope.complete,36);
  assert.equal(scope.rows.length,36);
  assert.equal(Math.round((8/12)*1000)/10,66.7);
  assert.equal(Math.round((10/12)*1000)/10,83.3);
  assert.equal(18/90*100,20);
  assert.equal(12/24*100,50);
  for(const [course,id,title,text] of scope.rows){
   await page.evaluate(([course,id])=>spaceLesson(course,id),[course,id]);
   const heading=page.getByRole('heading',{name:title,exact:true});
   await heading.waitFor({state:'visible'});
   assert.ok((await heading.evaluate(h=>h.nextElementSibling.textContent)).includes(text.split(' ').slice(0,5).join(' ')),id);
   assert.equal(await heading.evaluate(h=>h.closest('aside').nextElementSibling.textContent),'Synthèse',id);
   assert.equal(await heading.evaluate(h=>h.closest('aside').nextElementSibling.id),
     await page.locator('.lesson-plan a[href^="#lesson-section-"]').last().getAttribute('href').then(anchor=>anchor.slice(1)),id);
   assert.equal(await page.locator('.lesson-plan').getByText(title,{exact:true}).count(),0,id);
  }
  const origins=[
   ['evolution-humaine',/Pièce A.*Pièce B.*allongée/],
   ['migrations-humaines',/23 000 à 21 000 ans.*pollen terrestre.*sédiments/],
   ['mobilites',/chassés en automne.*chassés au printemps.*épisodes distincts/],
   ['neolithiques',/27 % à 39 %.*Xihuatoxtla.*amidon/],
   ['villages-neolithiques',/Jéricho.*Çatalhöyük.*ni d’une liste de travailleurs/],
   ['methodes-archeologiques',/terrier qui tranche ce sol.*graine se trouve dans C/]
  ];
  const cities=[
   ['uruk',/1988\.433\.3.*3100–2900.*malt et de l’orge.*ni liste des foyers/],
   ['nil',/Narmer.*Nekhen.*Qustul.*tombe L24/],
   ['nubie-kerma',/tombe L24 à Qustul.*Deffufa occidentale.*plus ancien/],
   ['indus',/épaisseur, largeur et longueur.*1 : 2 : 4.*Mohenjo-Daro/],
   ['chine',/règne de Wu Ding.*une bonne récolte.*son contraire.*phytolithes/],
   ['ameriques',/Caral \(Pérou\).*Teotihuacan \(Mexique\).*Tlajinga 33/]
  ];
  const citiesHistoric=await page.evaluate(ids=>ids.map(id=>a1InquiryFor('histoire',id).slice(0,8)),cities.map(([id])=>id));
  assert.equal(createHash('sha256').update(JSON.stringify(citiesHistoric)).digest('hex'),
    '0d2599ee3ec3b59e1062f5c269054946a9d7f092ada8dc2def48300654fb020b');
  assert.deepEqual([[6,12,24],[8,16,32]].map(([h,...sizes])=>[1,...sizes.map(x=>x/h)]),[[1,2,4],[1,2,4]]);
  const administration=[
   ['perse-achemenide',/DB I, § 6.*6 QA.*quatre messagers.*1,5 QA.*Sardes.*aucun reçu/],
   ['inde-vedique',/10\.129.*Bhagwanpura.*Aucun vers/],
   ['maurya-ashoka',/édit XIII.*Kalinga.*Shar-i-Kuna.*en grec et en araméen.*édits XII et XIII/],
   ['zhou-bronzes',/grand ding de Yu.*291 caractères.*Anyang/],
   ['qin-administration',/8-157.*Qiling.*Qianling.*circulation du courrier/],
   ['han-xuanquan',/Xuanquan.*cheval postal.*âge.*aucun inventaire complet/]
  ];
  const administrationHistoric=await page.evaluate(ids=>ids.map(id=>a1InquiryFor('histoire',id).slice(0,8)),administration.map(([id])=>id));
  assert.equal(createHash('sha256').update(JSON.stringify(administrationHistoric)).digest('hex'),
    '53810eac57c69386eb76a8f4a93cfaa98faca6116df9a0a42387333ab03aa6ff');
  assert.equal([1,1,2,2].reduce((x,y)=>x+y)/4,1.5);
  const horses=new Set(['A','B']);
  horses.delete('A'); horses.add('A'); horses.add('C');
  assert.equal(horses.size,3);
  const circulation=[
   ['pheniciens-carthage',/Cas fictif.*amphore au Levant.*à Carthage.*Aucun port intermédiaire/],
   ['alexandre-royaumes-hellenistiques',/Ptolémée.*Zeus assis.*Athéna en mouvement.*Lysimaque.*Athéna assise/],
   ['koush-meroe',/Auguste.*Méroé.*Hamadab.*Amanirenas et d’Akinidad/],
   ['aksoum-monnaie',/Butts.*Ezana.*une croix.*disque et un croissant/],
   ['nok-contextes',/Nok, au Nigeria central.*couche documentée.*pas de provenance connue/],
   ['mesoamerique-tikal',/445.*stèle 31.*378.*Siyaj K’ahk’.*Teopancazco/]
  ];
  const circulationHistoric=await page.evaluate(ids=>ids.map(id=>a1InquiryFor('histoire',id).slice(0,8)),circulation.map(([id])=>id));
  assert.equal(createHash('sha256').update(JSON.stringify(circulationHistoric)).digest('hex'),
    '7e396c05645374c497a8702114a708eac3a04669a02b997318d38c5b1fb6e6af');
  assert.equal(445-378,67);
  const andesOcean=[
   ['andes-moche-nasca',/2016.*Huacas de Moche.*Cahuachi.*ni registre d’entretien/],
   ['oceanie-lapita',/Nukuleka.*99-10.*Nëndo.*râpes de corail.*ni datation directe/]
  ];
  const mediterranean=[
   ['athenes',/Thucydide \(II, 37\).*pauvreté.*Aucun registre de présence/],
   ['empire-athenien',/I, 98–99.*Naxos.*quitter.*contributions annuelles/],
   ['republique-romaine',/Onze personnes.*5 oui et 0 non.*1 oui et 2 non.*une seule voix par groupe/],
   ['auguste',/§ 34.*Sénat.*supérieur en autorité.*pas une liste des budgets/]
  ];
  const newHistoric=await page.evaluate(([h,a])=>[...h.map(id=>a1InquiryFor('histoire',id).slice(0,8)),...a.map(id=>a1InquiryFor('antiquite',id).slice(0,8))],[andesOcean.map(([id])=>id),mediterranean.map(([id])=>id)]);
  assert.equal(createHash('sha256').update(JSON.stringify(newHistoric)).digest('hex'),
    '20080b0e8912ee5fcdcb907a702e644930ba394d800b3841e3fe2dbd5d9f01f9');
  assert.equal(Math.max(400,500)>Math.min(450,550),true);
  const caucuses=[[5,0],[1,2],[1,2]];
  assert.deepEqual(caucuses.reduce(([a,b],[x,y])=>[a+x,b+y],[0,0]),[7,4]);
  assert.equal(caucuses.filter(([a,b])=>a>b).length,1);
  const synthesis=[
   ['routes-terrestres',/Nanai-vandak.*Samarkand.*Dunhuang.*pas de reçu.*Xuanquan/],
   ['reseaux-maritimes',/Adulis.*ivoire.*Barygaza.*vin.*tissus de coton/],
   ['religions-circulation',/Faxian.*Vinaya.*transmission orale.*Pataliputra/],
   ['techniques-matieres',/41 objets.*plomb et du baryum.*fluorescence X.*altération/],
   ['transformations-imperiales',/Notitia Dignitatum.*Orient et en Occident.*Justinien.*527–565/],
   ['comparaison',/20 objets importés sur 40.*20 objets importés sur 200.*fonction des dépôts diffèrent/]
  ];
  const synthesisHistoric=await page.evaluate(ids=>ids.map(id=>a1InquiryFor('histoire',id).slice(0,8)),synthesis.map(([id])=>id));
  assert.equal(createHash('sha256').update(JSON.stringify(synthesisHistoric)).digest('hex'),
    '123fcdbbf2562852f9b0ff08ca7666842e6b30630fcc36fc4be8bd9f60336a18');
  assert.deepEqual([[20,40],[20,200]].map(([x,n])=>100*x/n),[50,10]);
  const originsHistoric=await page.evaluate(ids=>ids.map(id=>a1InquiryFor('histoire',id).slice(0,8)),origins.map(([id])=>id));
  assert.equal(createHash('sha256').update(JSON.stringify(originsHistoric)).digest('hex'),
    '9d3a6527eeb0ba687349a4aad706f354b0c39571359e5cab875dba5987386a76');
  async function checkOpenings(reopened=false){
   for(const [course,entries] of [['histoire',[...synthesis,...andesOcean,...circulation,...administration,...cities,...origins]],['antiquite',mediterranean]])for(const [id,data] of entries){
    await page.evaluate(([course,id])=>spaceLesson(course,id),[course,id]);
    const opening=page.locator('#a1-inquiry-opening');
    assert.match(await opening.locator('[data-a1-inquiry-setup]').textContent(),data,id);
    assert.equal(await opening.locator('[data-a1-inquiry-feedback] details').count(),reopened&&id==='methodes-archeologiques'?1:0,id);
    assert.equal(await opening.locator('[data-a1-inquiry-feedback] details[open]').count(),0,id);
    assert.equal(await opening.locator('textarea').count(),1,id);
   }
  }
  await checkOpenings();
  const copies=await page.evaluate(()=>({histoire:offlineCourseDocument(histoire),antiquite:offlineCourseDocument(antiquite)}));
  for (const [course,entries] of [['histoire',[...origins,...cities,...administration,...circulation,...andesOcean,...synthesis]],['antiquite',mediterranean]])for (const [id,data] of entries){
   assert.match(copies[course],data,id);
   const reading=scope.rows.find(([c,key])=>c===course&&key===id);
   assert.ok(reading&&copies[course].includes(reading[2]),id);
  }
  await page.evaluate(()=>spaceLesson('histoire','methodes-archeologiques'));
  await page.evaluate(()=>jumpToStudySection('a1-inquiry-opening'));
  await page.locator('#a1-inquiry-opening textarea').fill('Le sol était déjà présent avant le creusement du terrier.');
  await page.locator('#a1-inquiry-opening').getByRole('button',{name:'Mettre ma réponse à l’épreuve'}).click();
  await page.evaluate(()=>spaceLesson('histoire','qin-administration'));
  await page.evaluate(()=>jumpToStudySection('a1-inquiry-transfer'));
  await page.locator('#a1-inquiry-transfer textarea').fill('Ne pas compter les deux zones illisibles comme des décisions sans signature.');
  await page.locator('#a1-inquiry-transfer').getByRole('button',{name:'Enregistrer ma tentative'}).click();
  await c.setOffline(true);
  await page.reload();
  await checkOpenings(true);
  await page.evaluate(()=>spaceLesson("histoire","methodes-archeologiques"));
  assert.match(await page.locator("#a1-inquiry-opening textarea").inputValue(),/avant le creusement/);
  await page.evaluate(()=>spaceLesson('histoire','qin-administration'));
  await page.evaluate(()=>jumpToStudySection('a1-inquiry-transfer'));
  assert.ok(await page.getByRole('heading',{name:'Compter les signatures sans inventer les deux feuilles manquantes',exact:true}).isVisible());
  assert.match(await page.locator('#a1-inquiry-transfer textarea').inputValue(),/zones illisibles/);
  assert.deepEqual(errors,[]);
  console.log('Histoire : 36 enquêtes, trente-six exemples visibles, dossiers relus en histoire et antiquité et tentatives hors connexion.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
