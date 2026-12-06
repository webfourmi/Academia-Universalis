const assert=require('node:assert/strict');
const fs=require('node:fs');
const {createHash}=require('node:crypto');
const vm=require('node:vm');
const context=vm.createContext({localStorage:{},document:{querySelector(){return null;}},window:{addEventListener(){}}});
const html=fs.readFileSync('index.html','utf8');
for(const [,file] of html.matchAll(/<script src="([^"]+)"/g)){
  if(file!=='pwa.js') vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file});
}
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1].split('initializeCampusHistory();')[0],context);
const result=JSON.parse(vm.runInContext(`JSON.stringify((()=>{
 const ids=Object.keys(mathExcellenceCases);
 return {scope:mathFoundationLessons.map(l=>l.id),foundation:mathFoundationLessons.slice(0,6).map(l=>a1InquiryFor('math',l.id)),functions:mathFoundationLessons.slice(6,12).map(l=>a1InquiryFor('math',l.id)),linear:mathFoundationLessons.slice(12,18).map(l=>a1InquiryFor('math',l.id)),calculus:mathFoundationLessons.slice(18,24).map(l=>a1InquiryFor('math',l.id)),probability:mathFoundationLessons.slice(24,30).map(l=>a1InquiryFor('math',l.id)),modeling:mathFoundationLessons.slice(30,36).map(l=>a1InquiryFor('math',l.id)), ids, rows:ids.map(id=>{
  const l=mathFoundationLessons.find(x=>x.id===id), guide=mathFoundationGuides[id], inq=a1InquiryFor('math',id);
  return {id,prompts:[l.prompt,l.transfer,guide.excellenceSeminar[0],l.revisionQuestions[0].prompt,inq[0],inq[4],inq[6]],rubric:guide.excellenceSeminar[1],legacy:guide.seminar[0],section:guide.quiz[0][1]};
 }), legacy:mathFoundationLessons.slice(6).map(({id})=>[id,mathFoundationGuides[id].seminar]), root:mathFoundationLessons.find(l=>l.id==='fondements-2').sections[0][1],
  text:[...mathFoundationLessons.flatMap(l=>[l.transferSolution,...l.sections.map(s=>s[1])]),
 ...ids.flatMap(id=>[...a1InquiryFor('math',id),...mathFoundationGuides[id].excellenceSeminar[1]])].join(' ')};
})())`,context));
assert.deepEqual(result.scope,[...Array.from({length:6},(_,i)=>'fondements-'+(i+1)),...Array.from({length:30},(_,i)=>'math-a1-'+String(i+7).padStart(2,'0'))]);
assert.deepEqual([...result.ids].sort(),result.scope.slice(6));
assert.ok(result.foundation.every(row=>row[8]?.length>110));
assert.ok(result.functions.every(row=>row[8]?.length>110));
assert.equal(createHash('sha256').update(JSON.stringify(result.functions.map(row=>row.slice(0,8)))).digest('hex'),
 'af4fb64ad092434c9c1e034b3012f4280e62262bcff52bf1e77dd5fc6ab8ad48','Les consignes et corrigés historiques du cycle II restent inchangés.');
assert.ok(result.linear.every(row=>row[8]?.length>110));
assert.equal(createHash('sha256').update(JSON.stringify(result.linear.map(row=>row.slice(0,8)))).digest('hex'),
 'dcd69947af4ee01d6b38a11ca896e7a271048f7a28b1b9f1da35bb6d264ef414','Les consignes et corrigés historiques du cycle III restent inchangés.');
assert.deepEqual([[5,0],[3,4]].map(([x,y])=>Math.hypot(x,y)),[5,5]);
assert.deepEqual([0,1,2,3].map(x=>(3-x)**2+1),[10,5,2,1]);
for (const y of [-3,0,1,4]) {
 const x=4-2*y;
 assert.equal(x+2*y,4);
 assert.equal(3*x+6*y,12);
}
assert.deepEqual([12,13].map(c=>c-3*4),[0,1]);
const stretch=([x,y])=>[2*x,y],rotate=([x,y])=>[-y||0,x];
assert.deepEqual(rotate(stretch([1,0])),[0,2]);
assert.deepEqual(stretch(rotate([1,0])),[0,1]);
const plane=(a,b)=>[a,b,0];
for(const [a,b] of [[0,0],[1,0],[0,1],[-3,5]])assert.notDeepEqual(plane(a,b),[0,0,1]);
const observe=([x,y])=>[x+2*y,0];
assert.deepEqual(observe([3,5]),observe([3-2,5+1]));
assert.notEqual((2*1)**2,2*1**2);
const shear=([x,y])=>[x+y,y];
let eigenExample=[0,1];
for(let step=1;step<=5;step++){eigenExample=shear(eigenExample);assert.deepEqual(eigenExample,[step,1]);}
assert.ok(result.calculus.every(row=>row[8]?.length>110));
assert.equal(createHash('sha256').update(JSON.stringify(result.calculus.map(row=>row.slice(0,8)))).digest('hex'),
 '6f50a80658b283efccd460435b0ec73b9db6fc3a0a0de68ec7ef5bc766c13db9','Les consignes et corrigés historiques du cycle IV restent inchangés.');
assert.ok(result.probability.every(row=>row[8]?.length>110));
assert.equal(createHash('sha256').update(JSON.stringify(result.probability.map(row=>row.slice(0,8)))).digest('hex'),
 '56fd73d9d35538a6028b866c087605801b804516a07b8d8c391eac3bc5fe342f','Les consignes et corrigés historiques du cycle V restent inchangés.');
const badges=['A','B','C'].flatMap(a=>['A','B','C'].map(b=>[a,b].sort().join('')));
assert.equal(badges.length,9);
assert.equal(new Set(badges).size,6);
assert.equal(badges.filter(b=>b==='AA').length,1);
assert.equal(badges.filter(b=>b==='AB').length,2);
const flips=['PP','PF','FP','FF'], firstPile=flips.filter(s=>s[0]==='P');
assert.equal(firstPile.filter(s=>s[1]==='P').length/firstPile.length,flips.filter(s=>s[1]==='P').length/flips.length);
const cards=Array.from({length:20},(_,i)=>({blue:i<8,star:i<2||i>=8&&i<11}));
assert.equal(cards.filter(c=>c.blue&&c.star).length/cards.filter(c=>c.star).length,2/5);
assert.equal(cards.filter(c=>c.blue&&c.star).length/cards.filter(c=>c.blue).length,2/8);
const paths5=[6,6,6,14];
const avg5=paths5.reduce((a,b)=>a+b)/paths5.length;
assert.equal(avg5,8);
assert.equal(paths5.reduce((sum,t)=>sum+(t-avg5)**2,0)/paths5.length,12);
const medSamples5=[[1,2,11,12,13],[1,2,17,18,19]];
assert.deepEqual(medSamples5.map(xs=>[xs.filter(t=>t<10).length,xs.filter(t=>t>=10&&t<20).length]),[[2,3],[2,3]]);
assert.deepEqual(medSamples5.map(xs=>xs[2]),[11,17]);
assert.equal((10+40)/(50+50),.50);
assert.equal((800*(10/50)+200*(40/50))/1000,.32);
assert.ok(result.modeling.every(row=>row[8]?.length>110));
assert.equal(createHash('sha256').update(JSON.stringify(result.modeling.map(row=>row.slice(0,8)))).digest('hex'),
 '88a90afe22ee40001dd55260ac7239497e68f21bc56ab9e8bf132c7bfa2d7056','Les consignes et corrigés historiques du cycle VI restent inchangés.');
const gcd6=(a,b)=>b?gcd6(b,a%b):a;
for(const m of [5,12,18,24]){
 for(const d of [1,3,6,12,19]){
  let x=0,steps=0;
  do{x=(x+d)%m;steps++;}while(x);
  assert.equal(steps,m/gcd6(m,d));
 }
}
const graph6={A:['B','C'],B:['D'],C:['D'],D:['E'],E:[]};
for(const neighbors of [['B','C'],['C','B']]){
 const queue=['A'], seen=new Map([['A',null]]);
 graph6.A=neighbors;
 for(let i=0;i<queue.length;i++)for(const child of graph6[queue[i]])if(!seen.has(child)){
  seen.set(child,queue[i]);queue.push(child);
 }
 const route=[];
 for(let current='E';current!==null;current=seen.get(current))route.unshift(current);
 assert.deepEqual(route,['A',neighbors[0],'D','E']);
}
assert.ok(3/2**8>.01&&3/2**9<=.01);
assert.ok(Math.abs((1-.4)*(1+40/60)-1)<1e-12);
assert.equal((1-.4)*(1+.4),.84);
assert.ok([70,72].every(v=>Math.abs(v-71)<=2));
assert.deepEqual([70,72].filter(v=>Math.abs(v-71.8)<=.3),[72]);
const argmax6=(xs,f)=>xs.filter(x=>f(x)===Math.max(...xs.map(f)));
const splits6=Array.from({length:12},(_,i)=>i);
assert.deepEqual(argmax6(splits6,x=>x*(11-x)),[5,6]);
assert.deepEqual(argmax6(splits6.filter(x=>x%2===0),x=>x*(11-x)),[6]);
const geom8=Array.from({length:8},(_,n)=>2**(-n)).reduce((a,b)=>a+b,0);
assert.equal(geom8,255/128);
for(let k=0;k<8;k++){
 const block=Array.from({length:2**k},(_,i)=>1/(2**k+i+1)).reduce((a,b)=>a+b,0);
 assert.ok(block>=.5);
}
for(const t of [1.91,2.01,2.09]){
 assert.ok(Math.abs((2*t+1)-5)<.2);
}
const err=x=>Math.abs((1+x)**2-(1+2*x));
assert.ok(Math.abs(err(-.1)-.01)<1e-12&&err(-.2)>.01);
const peak=x=>3-Math.abs(x-1);
assert.deepEqual([0,1,2].map(peak),[2,3,2]);
const primitive=t=>t*t-2*t;
assert.equal(primitive(3)-primitive(0),3);
assert.equal(Math.abs(primitive(1)-primitive(0))+Math.abs(primitive(3)-primitive(1)),5);
for(const initial of [6,10,14]){
 const u0=initial-10, k=.5;
 const u=t=>u0*Math.exp(-k*t);
 assert.equal(10+u(0),initial);
 assert.ok(Math.abs(Math.exp(k*3)*u(3)-u0)<1e-12);
}
const cost=n=>8-3*n;
assert.deepEqual([1,2,3].map(n=>Math.max(0,cost(n))),[5,2,0]);
assert.equal(Math.sqrt(6-2*3),0);
assert.ok(!Number.isFinite(1/Math.sqrt(6-2*3)));
assert.deepEqual([4.9,5.1,4.99,5.01].map(x=>Math.round(1/(x-5)**2)),[100,100,10000,10000]);
assert.equal((64*Math.sqrt(.75)).toFixed(2),'55.43');
assert.equal((64+48)/2,56);
const phase=t=>2+3*Math.cos(Math.PI*t/6+Math.PI/2);
assert.deepEqual([0,9,12,21].map(t=>Math.round(phase(t))),[2,5,2,5]);
assert.equal(2*(-1)+1*2,0);
assert.equal(2**2+1**2,(-1)**2+2**2);

assert.equal(createHash('sha256').update(JSON.stringify(result.foundation.map(row=>row.slice(0,8)))).digest('hex'),
 'b6f8fb40806a0faaef15575e8e1a2bf888c8624280305be4bcb4801e4aa48210','Les questions et corrigés d’enquête historiques du cycle I restent inchangés.');
// Éprouver les exemples du cycle I indépendamment du rendu.
for(const d of [1,2,7]){
 assert.ok(Math.abs((d/2)**2+(Math.sqrt(3)*d/2)**2-d*d)<1e-10);
 assert.ok(Math.abs((d/2-d)**2+(Math.sqrt(3)*d/2)**2-d*d)<1e-10);
}
assert.equal(2*(3+5),16);
assert.equal((3*5)%2,1);
assert.equal(100*3/4,75);
const images=[1,1,2];
assert.equal(new Set(images).size,2);
assert.ok([1,2].every(x=>images.includes(x))&&![1,2,3].every(x=>images.includes(x)));
const accessible=[[true,false],[false,true]];
assert.ok(accessible.every(row=>row.some(Boolean)));
assert.ok(![0,1].some(i=>accessible.every(row=>row[i])));
assert.ok(.5**2<.5);
for(let n=-10;n<=10;n++)assert.ok(n*(n-1)>=0);
for(let n=1;n<10;n++)assert.equal(n*(n+1)/2+(n+1),(n+1)*(n+2)/2);

assert.ok(result.rows.every(r=>r.prompts.every(Boolean)&&r.prompts.filter(x=>x===r.prompts[2]).length===1
  &&r.rubric.length===3&&r.rubric.every(Boolean)&&r.legacy.includes('Cas A :')&&r.legacy!==r.prompts[2]&&r.section>0&&r.section<6));
assert.equal(new Set(result.rows.map(r=>r.prompts[2])).size,30);
assert.equal(createHash('sha256').update(JSON.stringify(result.legacy)).digest('hex'),
 '75e74757c840ceac71ea9da018d107219ad048a76a34b4c461098a2595dc561a','Les trente séminaires historiques sont à conserver sans modification');
assert.match(result.root,/4k²\+4k\+1.*b²=2m².*1,999396/s);
assert.equal(1414**2,1999396);
assert.equal((2**3)/(1**3),8);
assert.ok(1/110>0.005);
assert.ok(Math.abs((1/1.1-.9)-1/110)<1e-12);
assert.equal(18+49,67);
assert.equal(2+931,933);
assert.deepEqual([6/10,6/20,12/30,12/40],[.6,.3,.4,.3]);
assert.deepEqual([(64+4)/100,((64/80)+(4/20))/2],[.68,.5]);
assert.ok(-.1+.03<0&&.12-.03>0&&.01-.03<0&&.01+.03>0);
assert.deepEqual([(-1+3)/2,(-2)*1+2*1,4*(24-2*4)],[1,0,64]);
for(const actual of ['1/110','67 signalées','933 non signalées','[−0,02;+0,04]','64 m²'])assert.ok(result.text.includes(actual),actual);

const corrected=(n,re)=>{
 const id='math-a1-'+String(n).padStart(2,'0');
 assert.match(result.rows.find(r=>r.id===id).rubric.join(' '),re,id);
};
const range=(n)=>Array.from({length:n},(_,i)=>i);
const close=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-10,`${actual} ≠ ${expected}`);
assert.deepEqual(range(10).filter(x=>Math.abs(x/2-2)<=1),[2,3,4,5,6]);
corrected(7,/2≤x≤6.*cinq/);
assert.equal((2+3)/(2-4),-2.5);
assert.ok((3.999+3)/(3.999-4)<-1e3&&(4.001+3)/(4.001-4)>1e3);
close((-3+3)/(-3-4),0);
corrected(9,/−2,5.*en 4/);
assert.equal(range(6).find(n=>100*.8**n<50),4);
close(100*.8**2,64);
corrected(10,/60 et 64.*51,2.*40,96/);
const height=t=>2+Math.cos(Math.PI*t/3);
close(height(1),2.5);close(height(5),2.5);
assert.ok(height(.5)>2.5&&height(3)<2.5&&height(5.5)>2.5);
corrected(11,/\[0;1\] et \[5;6\].*2 h/);
const cmul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c];
assert.deepEqual(cmul([1,1],[1,-1]),[2,0]);
assert.deepEqual(cmul([1,1],[.5,-.5]),[1,0]);
corrected(12,/i²=2.*\/2/);
const det=([a,b],[c,d])=>a*d-b*c;
assert.equal(det([1,1],[0,1])*det([-2,0],[0,1]),-2);
assert.deepEqual([-2*(3+1),1],[-8,1]);
corrected(15,/6 unités carrées.*\(3,1\)/);
const reconstruction=(x,y)=>[x,y,x,-y];
for (const [x,y] of [[0,0],[1,0],[0,1],[3,-2]]){
 const [a,b,c,d]=reconstruction(x,y);assert.ok(a===c&&b+d===0);
}
corrected(16,/x\(1,0,1,0\)\+y\(0,1,0,−1\).*dimension est 2/);
const read3=([a,b,c])=>[a+b,b+c,a-c];
for(const t of [-5,0,2,7])assert.deepEqual(read3([3-t,t,7-t]),[3,7,-4]);
corrected(17,/−3.*−4.*\(1,2,5\)/);
const swap=([x,y])=>[y,x];
assert.deepEqual(swap([1,1]),[1,1]);
assert.deepEqual(swap([1,-1]),[-1,1]);
assert.deepEqual(swap(swap([5,1])),[5,1]);
corrected(18,/\(5,1\), \(1,5\).*ne convergent pas/);
const partial=n=>range(n).reduce((a,k)=>a+12*(-.5)**k,0);
assert.deepEqual([Math.abs(partial(4)-8),Math.abs(partial(5)-8)],[.5,.25]);
corrected(19,/12\/\(1\+1\/2\)=8.*n=5.*0,25/);
const left=x=>2*x+1,right=x=>3*x-1;assert.equal(left(2),right(2));
assert.notEqual(right(2),4);
corrected(20,/a=2.*f\(2\)=5.*f\(2\)=4/);
const grid=range(7).flatMap(x=>range(7).map(y=>({x,y,B:2*x+y}))).filter(({x,y})=>x+y<=6);
assert.equal(Math.max(...grid.map(p=>p.B)),12);
assert.equal(Math.max(...grid.filter(p=>p.y>=2).map(p=>p.B)),10);
corrected(22,/\(6,0\).*12.*\(4,2\).*10/);
assert.deepEqual([4*4,4**2,9/4,Math.sqrt(9)],[16,16,2.25,3]);
corrected(23,/16 L.*2,25 min.*3 min/);
const colors='ABCD', rows=[...colors].flatMap(a=>[...colors].flatMap(b=>[...colors].filter(c=>a!==c).map(c=>a+b+c)));
assert.equal(rows.length,48);
assert.equal(new Set(rows.map(s=>[s,[...s].reverse().join('')].sort()[0])).size,24);
corrected(25,/48 rangées.*48\/2=24/);
const deck=range(24).map(i=>({left:i<8,orange:i<5||i>=8&&i<15}));
assert.equal(deck.filter(p=>p.left&&p.orange).length,5);
assert.equal(deck.filter(p=>p.left||p.orange).length,15);
assert.notEqual(5/24,(8/24)*(12/24));
corrected(26,/5\/24.*15\/24=5\/8/);
const outcomes=[[1,.75],[9,.25]],E=outcomes.reduce((a,[v,p])=>a+v*p,0);
assert.equal(E,3);
assert.equal(outcomes.reduce((a,[v,p])=>a+(v-E)**2*p,0),12);
assert.equal(outcomes.filter(([v])=>v>6).reduce((a,[,p])=>a+p,0),.25);
corrected(28,/3 min.*1\/4.*12 min²/);
for(const [a,b] of [[1,11],[9,17]]){
 const measures=[...Array(6).fill(a),...Array(14).fill(b)];
 assert.ok(measures[9]>=10&&measures[10]<20);
 assert.equal(measures.filter(n=>n<5).length,a===1?6:0);
}
corrected(29,/rangs 10 et 11.*\[10;20\[.*indéterminée/);
assert.deepEqual(range(40).filter(n=>n%6===2&&n%9===5),[14,32]);
assert.deepEqual(range(90).filter(n=>n%6===2&&n%9===4),[]);
corrected(31,/14 min.*32 min.*impossible/);
function reachable(edges){
 const seen=new Set(['A']);
 for(const from of seen)for(const [u,v] of edges)if(u===from)seen.add(v);
 return [...seen].sort();
}
const edges=['AB','AC','BD','CD','EC'];
assert.deepEqual(reachable(edges),['A','B','C','D']);
assert.deepEqual(reachable([...edges,'CE']),['A','B','C','D','E']);
corrected(32,/n’existe plus d’arc entrant vers E.*A→C→E/);
close(120*1.1**2,145.2); close(100*1.1**2+20,141);
corrected(34,/145,2 jetons.*141 jetons.*4,2 jetons/);
assert.deepEqual([40+2*10,40*1.25**2,40+3*10,40*1.25**3],[60,62.5,70,78.125]);
assert.ok(70<76.5&&78.125>=76.5&&78.125<=78.5);
corrected(35,/60.*62,5.*70.*78,125/);
console.log('Excellence mathématiques : 36 identifiants, 30 nouveaux séminaires et 30 sujets historiques préservés ; 21 cas réévalués.');
