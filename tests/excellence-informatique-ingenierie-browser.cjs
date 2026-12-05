const assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const {chromium,devices}=require('playwright');
const python=spawnSync('python3',['-c',String.raw`
import csv, io, sqlite3
raw='site,valeur,unite\n"Salle, nord",205,dixieme_C\nSud,21,C\n'
rows=list(csv.DictReader(io.StringIO(raw,newline='')))
assert rows[0] == {'site':'Salle, nord','valeur':'205','unite':'dixieme_C'}
factor={'dixieme_C': .1,'C':1}
assert sum(int(r['valeur'])*factor[r['unite']] for r in rows)/2==20.75
db=sqlite3.connect(':memory:')
db.executescript("""
CREATE TABLE Stations(id TEXT);
CREATE TABLE Mesures(id INTEGER,station TEXT,valeur REAL);
INSERT INTO Stations VALUES ('A'),('B');
INSERT INTO Mesures VALUES (1,'A',0),(2,'A',NULL);
""")
q="""SELECT s.id, COUNT(*),COUNT(m.id),COUNT(m.valeur),AVG(m.valeur)
     FROM Stations s LEFT JOIN Mesures m ON m.station=s.id GROUP BY s.id ORDER BY s.id"""
assert db.execute(q).fetchall()==[('A',2,2,1,0.0),('B',1,0,0,None)]
`],{encoding:'utf8'});
assert.equal(python.status,0,python.stderr||String(python.error));
assert.equal(27-(20+5),2);
assert.equal((60-2)-(60-27),25);
assert.equal((50/5)/(.1/50),5000);
assert.equal((50/5)/(.1/100),10000);
assert.equal(6/2+6/3,5);
assert.equal((10*20**3)/(20*10**3),4);
assert.ok(Math.abs((.3-.12)-.18)<1e-9);

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 const wanted={informatique:24,'mathematiques-appliquees':10,'conception-numerique':4,materiaux:4,electronique:5,'genie-mecanique':4,'anglais-technique':3,robotique:12};
 try{
  const c=await browser.newContext(devices['Pixel 7']),p=await c.newPage(),errors=[];
  p.on('pageerror',err=>errors.push(err.message));
  await p.goto(process.env.CAMPUS_URL||'http://localhost:8765/');
  await p.waitForFunction(()=>navigator.serviceWorker.controller);
  const scope=await p.evaluate(wanted=>{
   const courses=glossaryCourses().filter(c=>Object.hasOwn(wanted,c.key));
   return {counts:Object.fromEntries(courses.map(c=>[c.key,c.lessons.filter(l=>[8,9].includes(a1InquiryFor(c.key,l.id)?.length)).length])),
    rows:[...a1WorkedExamples].filter(([key])=>Object.hasOwn(wanted,key.split(':')[0]))
     .map(([key,[title,data,reasoning,,url]])=>[key.split(':'),title,data,reasoning,url])};
  },wanted);
  assert.deepEqual(scope.counts,wanted);
  assert.equal(scope.rows.length,11);
  const card=p.locator('[data-a1-worked-example]');
  for(const [args,title,data,reasoning,url] of scope.rows){
   const count=await p.evaluate(([c,id])=>locateLesson(c,id).lesson.sections.length,args);
   await p.evaluate(([c,id])=>spaceLesson(c,id),args);
   await card.getByRole('heading',{name:title,exact:true}).waitFor();
   assert.ok((await card.textContent()).includes(data));
   assert.ok((await card.textContent()).includes(reasoning));
   assert.equal(await card.getByRole('link').getAttribute('href'),url);
   assert.equal(await p.locator('.lesson-plan a[href^="#lesson-section-"]').count(),count);
  }
  await p.evaluate(()=>spaceLesson('conception-numerique','fabrication-coupon'));
  await p.evaluate(()=>jumpToStudySection('a1-inquiry-transfer'));
  const box=p.locator('#a1-inquiry-transfer'),feedback=box.locator('[data-a1-inquiry-feedback] details');
  assert.equal(await feedback.count(),0);
  await box.locator('textarea').fill('Comparer les orientations à chacun des deux profils.');
  await box.getByRole('button',{name:'Enregistrer ma tentative'}).click();
  assert.match(await feedback.textContent(),/quatre combinaisons/);
  await c.setOffline(true);
  await p.reload();
  await p.evaluate(()=>spaceLesson('conception-numerique','fabrication-coupon'));
  assert.equal(await box.locator('textarea').inputValue(),'Comparer les orientations à chacun des deux profils.');
  await p.evaluate(()=>spaceLesson('robotique','portfolio-reception'));
  assert.match(await card.textContent(),/Latence mesurée en service.{1,5} doit rester non évaluée/);
  assert.deepEqual(errors,[]);
  console.log('Informatique et ingénierie : 66 enquêtes, 11 cas, CSV et SQLite exécutés, tentative hors connexion.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
