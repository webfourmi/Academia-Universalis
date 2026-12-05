const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const old=['intro-physique','mesures','maths-physicien','referentiels','vitesse-acceleration','prevoir-mouvement','forces','energie','ondes','relativite','puissance'];
const physique=old.map(id=>({id,revision:7,goal:'ancienne leçon',sources:[],sections:[],quiz:['?',[],0,''],correction:'ancienne correction'}));
const ctx=vm.createContext({physique});
assert.ok(fs.existsSync('physique-annee1.js'),'Le programme annuel doit être intégré.');
vm.runInContext(fs.readFileSync('physique-annee1.js','utf8'),ctx);
const groups=vm.runInContext('physicsYearCycles',ctx);
const annual=Array.from(groups).flatMap(g=>Array.from(g.ids));
assert.equal(annual.length,36);
assert.equal(new Set(annual).size,36);
assert.equal(physique.filter(l=>!old.includes(l.id)).length,26);
for(const l of physique.filter(l=>old.includes(l.id)))assert.equal(l.revision,7);
for(const id of annual){
 const lesson=physique.find(l=>l.id===id);assert.ok(lesson,id);
 const lab=lesson.physicsAnnualLab;
 assert.ok(lab,id+' : laboratoire');
 assert.ok(lab.unit&&lab.xUnit&&lab.high>lab.low&&lab.start>=lab.low&&lab.start<=lab.high,id);
 for(let i=0;i<=40;i++)assert.ok(Number.isFinite(lab.model(lab.low+(lab.high-lab.low)*i/40)),id);
 assert.ok(Math.abs(lab.model(lab.start)-lab.expected)<1e-8*Math.max(1,Math.abs(lab.expected)),id+' : solution indépendante');
 if(!old.includes(id)){
  assert.ok(lesson.sections.length>=6&&lesson.sources[0][3].startsWith('https://'),id);
  assert.ok(lesson.glossary.length>=3&&lesson.quiz[1][lesson.quiz[2]]&&lesson.practiceQuiz[1][lesson.practiceQuiz[2]],id);
  assert.equal(lesson.assessmentGuide.rubric.reduce((sum,c)=>sum+parseInt(c,10),0),20,id);
 }
}
const before=new Map(physique.map(lesson=>[lesson.id,{sections:lesson.sections.slice(),lab:lesson.physicsAnnualLab,quiz:lesson.quiz,revision:lesson.revision}]));
vm.runInContext(fs.readFileSync('physique-cours-expliques.js','utf8'),ctx);
vm.runInContext('installPhysicsExplained()',ctx);
for(const id of [...annual,'puissance']){
 const lesson=physique.find(l=>l.id===id),original=before.get(id);
 assert.ok(lesson.physicsExplained,id);
 const {start,check}=lesson.physicsExplained;
 assert.equal(start,original.sections.length,id);
 const core=lesson.sections.slice(start);
 assert.equal(core.length,3,id);
 assert.ok(core.every(([,paragraph])=>paragraph.trim().split(/\s+/).length>=40),id);
 assert.ok(check[0].length>=24&&check[1].length>=35,id);
 assert.ok(core.every(([,paragraph])=>!paragraph.includes('https://')),id+' : autonome');
 assert.deepEqual(lesson.sections.slice(0,start),original.sections,id+' : textes annotables historiques inchangés');
 assert.equal(lesson.quiz,original.quiz,id);
 assert.equal(lesson.physicsAnnualLab,original.lab,id);
 assert.equal(lesson.revision,(original.revision??1)+1,id);
}
// Reconstruction des exemples du cycle I à partir des données présentées.
vm.runInContext(fs.readFileSync('physique-enquetes-cycle1.js','utf8'),ctx);
const cycle1=vm.runInContext('physicsInquiryCycle1',ctx);
assert.ok(groups[0].ids.every(id=>cycle1[id].setup.length>80));
const pendulum=L=>2*Math.PI*Math.sqrt(L/9.81);
assert.equal(pendulum(.8)/pendulum(.2),2);
const b=[149,150,151]; // mm
assert.equal((Math.max(...b)-Math.min(...b))/2,1);
assert.equal(b.reduce((a,x)=>a+x,0)/b.length-150,0);
const route=[2,5,2],dt=6;
assert.equal((route[2]-route[0])/dt,0);
assert.equal((Math.abs(route[1]-route[0])+Math.abs(route[2]-route[1]))/dt,1);
const mobile=physique.find(row=>row.id==='referentiels').physicsAnnualLab;
assert.match(mobile.result,/dans le chariot/);
assert.equal(mobile.model(2),2);
assert.equal(mobile.model(0),8);
assert.equal(6+(-2),4);
assert.equal((-2-(-5))/3,1);
assert.equal(1**2/.5,2);
assert.equal((.3*.4+.5*.3*.1).toFixed(3),'0.135');
assert.equal((.5*.3*.5).toFixed(3),'0.075');
assert.equal((.4*.3+.5*.4*(.4/.8)).toFixed(2),'0.22');
// Cycle II : comparer deux mesures d’un même poids, puis raisonner sur le bon système.
vm.runInContext(fs.readFileSync('physique-enquetes-cycle2.js','utf8'),ctx);
const cycle2=vm.runInContext('physicsInquiryCycle2',ctx);
assert.ok(groups[1].ids.every(id=>cycle2[id].setup.length>110));
const g=9.81;
const normal=(m,a)=>m*(g+a);
assert.equal(Math.round(normal(60,0)),589);
assert.equal(Math.round(normal(60,-1)),529);
assert.equal(Math.round((normal(.5,0)-normal(.5,-1))*100),50);
const tFall=Math.sqrt(2*.30/g);
assert.equal(tFall.toFixed(3),'0.247');
assert.ok(.5*g*tFall**2 + tFall > .30);
assert.deepEqual([.3*10,.3*15],[3,4.5]);
assert.ok(2<=.3*10&&2<=.3*15&&4>.3*10&&4<=.3*15);
const work=(f,d,angle)=>Math.round(f*d*Math.cos(angle*Math.PI/180));
assert.deepEqual([0,90,180].map(angle=>work(8,1.5,angle)),[12,0,-12]);
assert.equal(work(10,2,60)+work(3,2,180),4);
assert.deepEqual([.18,.12].map(h=>(.5*g*(h-.2)).toFixed(3)),['-0.098','-0.392']);
assert.equal((2*g*.5-7).toFixed(1),'2.8');
const momentum=1*4+3*(-2);
assert.equal(momentum/4,-.5);
assert.equal(.5*1*4**2+.5*3*2**2-.5*4*.5**2,13.5);
assert.equal(6+(-4*.5),4);
// Cycle III : recalculer les différences de pression et les bilans thermiques.
vm.runInContext(fs.readFileSync('physique-enquetes-cycle3.js','utf8'),ctx);
const cycle3=vm.runInContext('physicsInquiryCycle3',ctx);
assert.ok(groups[2].ids.every(id=>cycle3[id].setup.length>110));
const pGas=liters=>.020*8.314*300/(liters*.001);
assert.deepEqual([.5,1].map(L=>(pGas(L)/1000).toFixed(1)),['99.8','49.9']);
assert.equal(100*330/300,110);
assert.deepEqual([10,20].map(A=>(1000*g*.25*A*.0001).toFixed(2)),['2.45','4.91']);
assert.deepEqual([.003,.006].map(A=>2000*A),[6,12]);
const kB=1.380649e-23;
assert.equal((1.5*kB*300).toExponential(2),'6.21e-21');
assert.deepEqual([6.64e-27,3.35e-26].map(m=>Math.round(Math.sqrt(3*kB*300/m))),[1368,609]);
assert.equal(Math.round(Math.sqrt((100**2+300**2)/2)),224);
assert.deepEqual([.02,.04].map(m=>m*334000/10),[668,1336]);
assert.equal(16700/334000,.05);
assert.deepEqual([30,-30].map(w=>80-w),[50,110]);
assert.equal(120-35,85);
assert.equal((60/280-60/350).toFixed(4),'0.0429');
assert.equal((180/400-120/300).toFixed(2),'0.05');
// Cycle IV : modèles à petits angles, trajet d’écho et convention des lentilles.
vm.runInContext(fs.readFileSync('physique-enquetes-cycle4.js','utf8'),ctx);
const cycle4=vm.runInContext('physicsInquiryCycle4',ctx);
assert.ok(groups[3].ids.every(id=>cycle4[id].setup.length>110));
assert.equal(pendulum(1)/pendulum(.25),2);
assert.equal((pendulum(1)/2).toFixed(2),'1.00');
assert.deepEqual([5,10].map(f=>3/f),[.6,.3]);
assert.equal(.5/.25,2);
assert.deepEqual([.020,.040].map(s=>343*s/2),[3.43,6.86]);
assert.equal((1000*(4+3)/343).toFixed(1),'20.4');
const fringe=(nm,b)=>nm*1e-9*2/(b*.001);
assert.deepEqual([500,600].map(nm=>(1000*fringe(nm,.50)).toFixed(2)),['2.00','2.40']);
assert.equal((fringe(500,.10)/fringe(500,.50)).toFixed(1),'5.0');
const degrees=x=>Math.asin(x)*180/Math.PI;
assert.deepEqual([degrees(.5/1.5),degrees(.5*1.5),degrees(1/1.5)].map(x=>x.toFixed(1)),['19.5','48.6','41.8']);
assert.ok(1.5*Math.sin(Math.PI/4)>1);
const inverseImage=(d,f)=>1/f-1/d;
assert.deepEqual([30,5].map(d=>Math.round(1/inverseImage(d,10))),[15,-10]);
assert.deepEqual([30,5].map(d=>-Math.round(1/inverseImage(d,10))/d),[-.5,2]);
assert.equal(inverseImage(10,10),0);
// Tracé indépendant : rayon 1 sort de (0, 2) pour rejoindre (10, 0) ;
// rayon 2 traverse (0, 0) depuis le sommet de l’objet (−d, 2).
const rays=d=>{
 const slope1=-2/10, slope2=-2/d;
 const x=2/(slope2-slope1);
 return [Math.round(x),Math.round(slope2*x)];
};
assert.deepEqual(rays(30),[15,-1]);
assert.deepEqual(rays(5),[-10,4]);

// Cycle V : vérifier les signes, les unités et les moyennes pondérées.
vm.runInContext(fs.readFileSync('physique-enquetes-cycle5.js','utf8'),ctx);
const cycle5=vm.runInContext('physicsInquiryCycle5',ctx);
assert.ok(groups[4].ids.every(id=>cycle5[id].setup.length>110));
const forceC=d=>9e9*2e-12/d**2;
assert.deepEqual([.3,.6].map(d=>forceC(d).toFixed(3)),['0.200','0.050']);
assert.deepEqual([.01,.02].map(m=>Math.round(forceC(.3)/m)),[20,10]);
assert.deepEqual([3,-3].map(qMicro=>qMicro*(6-2)),[12,-12]);
assert.equal(16-12,6-2);
assert.equal(1*0+0*1,0); // Force horizontale, déplacement vertical.
assert.deepEqual([3/.025,6/.050,6/.040],[120,120,150]);
assert.equal((6*(6/600)*20).toFixed(1),'1.2');
assert.equal((1000*(6/100+6/300)).toFixed(0),'80');
assert.equal((1000*(6/300+6/600)).toFixed(0),'30');
assert.equal((1000*(6/300)).toFixed(0),'20');
const forceMag=(q,vEast,bNorth)=>q*vEast*bNorth; // Composante verticale (x × y = z).
assert.deepEqual([2e-6,-2e-6].map(q=>Math.round(1e6*forceMag(q,100,.5))),[100,-100]);
const ramps=[[.002,.1],[-.002,.2]];
const emfs=ramps.map(([d,t])=>-20*d/t);
assert.deepEqual(emfs.map(v=>v.toFixed(2)),['-0.40','0.20']);
const weighted=values=>values.reduce((sum,v,i)=>sum+v*ramps[i][1],0)/(.1+.2);
assert.ok(Math.abs(weighted(emfs))<1e-12);
assert.equal(weighted(emfs.map(Math.abs)).toFixed(3),'0.267');
// Cycle VI : calculer le modèle avant de le comparer à une observation.
vm.runInContext(fs.readFileSync('physique-enquetes-cycle6.js','utf8'),ctx);
const cycle6=vm.runInContext('physicsInquiryCycle6',ctx);
assert.ok(groups[5].ids.every(id=>cycle6[id].setup.length>110));
const gamma=beta=>1/Math.sqrt(1-beta**2);
assert.deepEqual([.10,.15,.20].map(v=>(10*gamma(v)).toFixed(3)),['10.050','10.114','10.206']);
assert.deepEqual([.10,.15,.20].map(v=>((gamma(v)-1)*100).toFixed(2)),['0.50','1.14','2.06']);
const clockRest=2*.90/.30;
assert.equal(clockRest.toFixed(1),'6.0');
assert.equal((clockRest*gamma(.80)).toFixed(1),'10.0');
assert.equal(4*gamma(.60),5);
assert.deepEqual([1.5,3,3].map(E=>E<2?null:E-2),[null,1,1]);
assert.equal((3-2.2).toFixed(1),'0.8');
assert.deepEqual([1,2,3].map(n=>(.20*n*n).toFixed(2)),['0.20','0.80','1.80']);
assert.deepEqual([1,2,3].map(n=>Math.abs(Math.sin(n*Math.PI/2))<1e-12),[false,true,false]);
assert.equal(64*.5**2,16);
assert.equal((100/Math.sqrt(2)).toFixed(1),'70.7');
assert.equal((9-2)*300,2100);
assert.equal(1200/300,4);
assert.ok(5*300>1200);
assert.match(cycle6['questions-contemporaines'].result,/14 septembre 2015.*11 février 2016.*6,9 ms/);
// Quatre compléments : choisir la durée, le pivot ou le seuil de mesure.
vm.runInContext(fs.readFileSync('physique-enquetes-complements.js','utf8'),ctx);
const extras=vm.runInContext('physicsInquiryExtras',ctx);
assert.deepEqual(Object.keys(extras),['puissance','moments','induction-rotation','champs-et-courant']);
assert.ok(Object.values(extras).every(row=>row.setup.length>110));
const climb=60*g*3;
assert.deepEqual([12,8].map(t=>Math.round(climb/t)),[147,221]);
function supports(x){return [10*(.50-x)/.50,10*x/.50].map(Math.round);}
assert.deepEqual([.25,.10,.30].map(supports),[[5,5],[8,2],[4,6]]);
const halfFlux=.004*Math.cos(Math.PI/4);
assert.deepEqual([(.004-halfFlux)/.01,halfFlux/.01,.004/.02].map(v=>v.toFixed(2)),['0.12','0.28','0.20']);
const mN=(angle)=>1000*.02*.10*.05*Math.sin(angle*Math.PI/180);
assert.deepEqual([0,30,90].map(angle=>mN(angle).toFixed(2)),['0.00','0.05','0.10']);
assert.deepEqual([0,30,90].map(angle=>mN(angle)>=.06),[false,false,true]);
vm.runInContext(fs.readFileSync('syntheses.js','utf8'),ctx);
for (const id of ['physique-cycle2-examen','physique-cycle3-examen','physique-cycle4-examen','physique-cycle5-examen','physique-cycle6-examen','physique-annee1-examen']){
 const p=vm.runInContext('writtenProjects.find(p=>p.id==='+JSON.stringify(id)+')',ctx);
 assert.ok(p?.correction.length>100,id);
 assert.equal(p.rubric.reduce((sum,c)=>sum+Number(c.match(/(\d+) points/)[1]),0),20,id);
}
assert.ok(fs.readFileSync('index.html','utf8').includes('src="physique-annee1.js"'));
assert.ok(fs.readFileSync('sw.js','utf8').includes("'./physique-annee1.js'"));
console.log('Physique A1 : 36 identifiants, 26 nouvelles leçons, 36 modèles testés et sept épreuves.');
