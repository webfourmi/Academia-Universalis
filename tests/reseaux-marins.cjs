const assert=require('node:assert/strict');
const {calc,cases}=new Function(require('fs').readFileSync('reseaux-marins.js','utf8')+';return {calc:marineCascade,cases:webCases}')();
assert.equal(cases.length,3);
for(const [i,s] of cases.entries()){
 for(let loss=0;loss<=100;loss+=5)for(let w=3;w<=9;w++){
  const rows=calc(i,loss,w/10);
  assert.equal(rows.length,13);
  for(const row of rows){
   assert.equal(row[s.target],100-loss);
   assert.ok(row.every(n=>n>=0&&n<=200));
   if(!loss)assert.deepEqual(row,[100,100,100,100,100]);
  }
  if(loss)assert.equal(Math.sign(rows[12][s.observe]-100),[1,1,-1][i]);
 }
}
assert.deepEqual(calc(0,100)[1],[100,100,124,112,0]);
assert.equal(calc(0,100)[2][0],100);
assert.ok(calc(0,100)[3][0]>100);
assert.ok(calc(1,70,.9)[12][4]<calc(1,70,.3)[12][4]);
assert.equal(calc(2,50)[2][4],100);
assert.ok(calc(2,50)[3][4]<100);
console.log('Réseaux marins · 441 combinaisons, témoin, propagation et sensibilité vérifiés.');
