const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const dossiers = vm.runInNewContext(fs.readFileSync('excellence-evaluations.js','utf8') +
  ';JSON.stringify([excellenceTransfers,excellenceTransferBreakdowns])');
const [rows,details] = JSON.parse(dossiers);
const scope = ['histoire','philosophie','litterature','math','physique','psychologie','economie','logique','chinois','methode','informatique','ingenierie'];
assert.deepEqual(rows.map(row=>row[0]),scope);
assert.deepEqual(Object.keys(details),scope);
for (const [id,,,,rubric,answers] of rows){
  assert.equal(rubric.length,3,id);
  assert.equal(rubric.reduce((sum,[,n])=>sum+n,0),20,id);
  assert.equal(answers.length,2,id);
  assert.equal(details[id].length,rubric.length,id);
  for (const [i,group] of details[id].entries()){
    assert.ok(group.length>=2,id);
    assert.ok(group.every(([n,label])=>Number.isSafeInteger(n)&&n>0&&label.length>12),id);
    assert.equal(group.reduce((sum,[n])=>sum+n,0),rubric[i][1],id);
  }
}
const result = id=>rows.find(r=>r[0]===id)[5].join(' ');
const f = x=>x*x-7;
assert.deepEqual([2,3,2.5,2.75].map(f),[-3,2,-0.75,0.5625]);
assert.match(result('math'), /−0,75.*0,5625/);
const dx = [0,9,18,27].slice(1).map((cm,i)=>cm-[0,9,18][i]);
assert.deepEqual(dx,[9,9,9]); // Positions en décimètres, intervalle d’une seconde.
assert.match(result('physique'), /\+0,9 m\/s.*−2,0 N/);
assert.match(result('psychologie'), /écart descriptif est de deux.*attribuer également l’horaire au hasard/);
const delta=(end,start)=>(end-start)/start*100;
assert.deepEqual([delta(108,96).toFixed(2),delta(108,112).toFixed(2)],['12.50','-3.57']);
assert.match(result('economie'), /\+12,5 %.*−3,57 %/);
const model = [[true,false],[false,true]];
assert.equal(model.every(([p,q])=>p||q),true);
assert.equal(model.every(([p])=>p)||model.every(([,q])=>q),false);
assert.match(result('logique'), /est vraie.*est fausse/);
assert.match(result('chinois'), /星期六上午十一点可以吗/);
assert.equal(delta(9,18),-50);
assert.match(result('methode'), /9 \/ 18 = 0,5.*50 %/);
const ids=['x','x','y',''];
assert.deepEqual([new Set(ids.filter(id=>id!=='')).size,ids.filter(id=>id!=='').length,new Set(ids).size],[2,3,3]);
assert.match(result('informatique'), /sortie correcte est 2.*A renvoie 3.*B renvoie 3/);
assert.deepEqual([1130,1220].map(t=>t-1000),[130,220]);
const meets = ms=>ms<200;
assert.deepEqual([170,200,210].map(meets),[true,false,false]);
assert.match(result('ingenierie'), /130 ms.*220 ms.*exactement 200 ms/);
console.log('Douze dossiers : clés stables, barèmes détaillés alignés et exemples quantitatifs recalculés.');
