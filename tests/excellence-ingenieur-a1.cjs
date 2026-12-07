const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const {createHash}=require('node:crypto');
const context=vm.createContext({localStorage:{},document:{querySelector(){return null;}},window:{addEventListener(){}}});
const html=fs.readFileSync('index.html','utf8');
for(const [,file] of html.matchAll(/<script src="([^"]+)"/g)) if(file!=='pwa.js') vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file});
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1].split('initializeCampusHistory();')[0],context);
const result=vm.runInContext(`
const rewrittenEnglishExamples={
 datasheet:'the typical current is 12 mA and the specified maximum is 19 mA',
 'rapport-laboratoire':'It was 0.18 s above the target and met the stated criterion.',
 'revue-bilingue':'Three produced a reading, and two of those readings were within range.'
};
const rewrittenDesignExamples={
 chassis:'18−6=12 mm et 18+6=24 mm',
 'cao-cotation':'(largeur horizontale−7 ; hauteur/2) donne (37 ; 12) mm',
 'fabrication-coupon':'On obtient [0,06 ; 0,21] mm.',
 'reception-coupons':'[0,19 ; 0,25] mm est entièrement dans la plage'
};
[

 ['mathematiques-appliquees',mathematiquesAppliqueesA1WorkedCases],
 ['conception-numerique',conceptionNumeriqueA1WorkedCases],
 ['materiaux',materiauxA1WorkedCases],
 ['electronique',electroniqueA1WorkedCases],
 ['genie-mecanique',genieMecaniqueA1WorkedCases],
 ['anglais-technique',anglaisTechniqueA1WorkedCases],
 ['robotique',robotiqueA1WorkedCases]
].map(([key,cases])=>{
 const lessons=allStudyCourses().find(c=>c.key===key).lessons;
 return [key,Object.entries(cases).map(([id,[anchor,example]])=>{
  const lesson=lessons.find(l=>l.id===id);
  const workedExample=key==='anglais-technique'?rewrittenEnglishExamples[id]:
   key==='conception-numerique'?rewrittenDesignExamples[id]:example;
  return [id,a1InquiryFor(key,id),lesson.sections.filter(s=>s[0]===anchor&&s[1].includes(workedExample)).length,
   editorialChecks(lesson).find(([name])=>name.startsWith('Renvois'))[1],example];
 })];
})`,context);
const hashes={
 'mathematiques-appliquees':[10,'46c321d5ca0db27282fbd9dd03036f761be443b20568f8d3133a370d0a684416'],
 'conception-numerique':[4,'883f553439c30e3252828673fb57a2c07395c39552b373968635142479b00640'],
 materiaux:[4,'b2371f2a5760b78910edf44d795649d579a9af56f3b616ca3751fb5b602b47fb'],
 electronique:[5,'fd9d2920fa8c2269d58c4be2908cbc8ec820d36b0956e54a88927ec3c6ebe652'],
 'genie-mecanique':[4,'c80d53677c0b2b34f82c1a4a9f0b8f73c8dbe0ee6d3324e7a9b3ef95a9218fa0'],
 'anglais-technique':[3,'a6db72555f59efc00fc808c83467c6386fda8936b09c147273ad3016f0e208d4'],
 robotique:[12,'3b45b661f668712d6a041b9ca9223b869e3aad40621cfd6a62d15b22071870ed']
};
assert.equal(result.length,7);
for(const [key,rows] of result){
 const [count,hash]=hashes[key];
 assert.equal(rows.length,count,key);
 assert.equal(createHash('sha256').update(JSON.stringify(rows.map(([id,data])=>[id,data.slice(0,8)]).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0))).digest('hex'),hash,key);
 for(const [id,data,anchors,references,example] of rows){
  assert.ok(data.length===9&&data[8].length>=70,id);
  assert.equal(anchors,1,id);
  assert.ok(references,id+' : garder les citations existantes');
  assert.doesNotMatch(example,/\[\d+(?:, *\d+)*\]/,id);
 }
}
console.log('Ingénieur A1 : 42 enquêtes autonomes, exemples intégrés, identifiants et renvois conservés.');

{
const assert = require('node:assert/strict');
const close = (x,y) => assert.ok(Math.abs(x-y)<1e-10, `${x} ≠ ${y}`);
const hypot = (x,y)=>Math.hypot(x,y);
const rot=([x,y])=>[-y,x];
const dot=([a,b],[c,d])=>a*c+b*d;
const cmul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c];
const mean=xs=>xs.reduce((a,b)=>a+b,0)/xs.length;
const sd=xs=>Math.sqrt(xs.map(x=>(x-mean(xs))**2).reduce((a,b)=>a+b,0)/(xs.length-1));
const trap=(times,z)=>times.slice(1).map((t,j)=>(t-times[j])*(z[j]+z[j+1])/2).reduce((a,b)=>a+b,0);
close(.5*Math.cos(2*Math.PI/3),-.25);
close(.5*Math.sin(2*Math.PI/3),Math.sqrt(3)/4);
close(hypot(.5*3,.8),1.7);
assert.deepEqual(rot([2,1]),[-1,2]);
const d=[.2,-.1].map(x=>x*3);
close(rot(d)[0],.3); close(rot(d)[1],.6);close(hypot(...rot(d))**2,.45);
const a=(46-24)/(40-20), b=24-a*20;close(a,1.1);close(b,2);close(34-(a*30+b),-1);
const T=t=>22+4*t-2*t*t; assert.deepEqual([T(0),T(1),T(2),T(3)],[22,24,22,16]);
close(trap([0,2,5],[10,14,14]),66);close(66/5,13.2);
assert.deepEqual(cmul([1,1],[.5,-.5]),[1,0]);
close(hypot(1,1)*hypot(.5,-.5),1);
const tau=4/Math.log(4);close(18+12*Math.exp(-4/tau),21);close(18+12*Math.exp(-6/tau),19.5);
close(mean([50.1,50.2,50.3])-50,.2);close(sd([50.1,50.2,50.3]),.1);
assert.ok(.8*.5**4 >= .03 && .8*.5**5 < .03);
const p=dot([2,5],[1,2])/dot([1,2],[1,2]);close(p,2.4);close(dot([2-p,5-2*p],[1,2]),0);
console.log("Mathématiques appliquées A1 : dix calculs d’exemples vérifiés.");

}

{
const assert = require('node:assert/strict');
const round = (x, p=4) => +x.toFixed(p);
const near = (a,b) => assert.ok(Math.abs(a-b) < 1e-10, a+' ≠ '+b);
const play = ([pmin,pmax],[lmin,lmax],pMargin,lMargin) =>
  [lmin-pmax-pMargin-lMargin,lmax-pmin+pMargin+lMargin].map(x=>round(x));
const classify = ([a,b],[m,M]) => a>=m && b<=M ? 'admis' : b<m || a>M ? 'hors plage' : 'non démontré';
const uncertainty = (nominal,margin) => [round(nominal-margin),round(nominal+margin)];
assert.equal(60/3,20);
near(80/3,26+2/3);
assert.deepEqual([18-6,18+6], [12,24]);
assert.equal((70-50)/2,10);
assert.deepEqual([40-35,55-35,55-5],[5,20,50]);
assert.deepEqual([[32-7,20/2],[44-7,24/2]],[ [25,10],[37,12] ]);
assert.equal(44-25,19);
assert.deepEqual(play([8,8.08],[8.11,8.21],0,0),[0.03,0.21]);
assert.deepEqual(play([8,8.08],[8.11,8.21],.02,.02),[-.01,.25]);
assert.deepEqual(play([5,5.04],[5.13,5.18],.01,.02),[.06,.21]);
assert.deepEqual([.18,.23,.29].map(x=>classify(uncertainty(x,.03),[.12,.25])), ['admis','non démontré','hors plage']);
assert.deepEqual([.28,.32,.33].map(x=>classify(uncertainty(x,.02),[.10,.30])), ['admis','non démontré','hors plage']);
assert.deepEqual([.6,.75,1.2,1].map(x=>3/x),[5,4,2.5,3]);
assert.equal(4/.5,8);
near(7.5*1.6*.6/2.4,3);
near(5*2*.7/3,7/3);
near(9*2*.7/3,4.2);
assert.deepEqual([12*60/(3000*12),12*90/(3000*9)],[.02,.04]);
assert.deepEqual([8,16].map(s=>[10/s,10*80/(2000*s)]),[[1.25,.05],[.625,.025]]);
assert.deepEqual([.36,.27].map(x=>round(x-.16)), [.20,.11]);
assert.deepEqual([.36,.27].map(x=>x<=.30),[false,true]);
console.log('Conception numérique et matériaux : 8 jeux et cas aux frontières vérifiés.');

}

{
const assert = require('node:assert/strict');
const close = (x,y) => assert.ok(Math.abs(x-y)<1e-10, x+' != '+y);
const rho = (a,b) => a*b/(a+b);
const div = (U,top,bottom) => U*bottom/(top+bottom);
const rad = rpm => rpm*2*Math.PI/60;
const moment = (span,forces) => {
 const rb = forces.reduce((s,[x,f])=>s+x*f,0)/span;
 return [forces.reduce((s,[x,f])=>s+f,0)-rb,rb];
};
close(6/(1000+2000)*1000,2); close(6*(6/1000+6/2000)*1000,54);
close(1/100*1000,10); close(1*1/100*1000,10);
close(30*Math.log(5),48.28313737302301); close(30*Math.log(3),32.95836866004329);
close(div(5,10000,rho(10000,10000)),5/3);
close(div(5,10000,rho(10000,90000)),45/19);
close(div(5,50,200),4); close(div(5,50,450),4.5);
close(rad(300)*0.040,Math.PI*0.4);close(rad(150)*0.060,Math.PI*0.3);
moment(.20,[[.25,12]]).forEach((v,i)=>close(v,[-3,15][i]));
close(.30*8,2.4);close(.28*8,2.24);close(.34*8,2.72);
moment(.60,[[.10,6],[.40,18]]).forEach((v,i)=>close(v,[11,13][i]));
close(3*(1-Math.exp(-1)),1.896361676485673);close(80*Math.log(4),110.90354888959125);
moment(.40,[[.10,20]]).forEach((v,i)=>close(v,[15,5][i]));
console.log("Électronique et mécanique : calculs sur modèles et exemples vérifiés.");

}

{
const assert=require('node:assert/strict');
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-10);
const rotation=(l,r,width)=>(r-l)/width;
close(rotation(6,6,25),0);
close(rotation(4,9,25),.2);
close((4+9)/2,6.5);
assert.ok(180-100>50);
assert.deepEqual([16/2,10/2],[8,5]);
close(3/2,1.5);
assert.equal(-(70-50),-20);
assert.equal((34-26)/2,4);
const gain=(34-12)/(30-10),offset=12-gain*10;
close(gain,1.1);close(offset,1);
close((23-offset)/gain,20);
close(29-(gain*25+offset),.5);
assert.deepEqual([85-20,100-40,100-85],[65,60,15]);
close(17.3-18,-.7);
close(12-11.6,.4);
assert.notEqual((6-2)+(6-5),6-2);

}
