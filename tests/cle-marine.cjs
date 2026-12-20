const assert=require('node:assert/strict'),fs=require('fs');
const {nodes,checks,atlas,targets,walk}=new Function(['atlas-marin.js','cle-marine.js'].map(x=>fs.readFileSync(x,'utf8')).join('\n')+
 ';return {nodes:marineKeySteps,checks:marineKeyChecks,atlas:marineAtlas,targets:marineFieldQuiz,walk:marineKeyCandidates}')();
const ids=walk('silhouette');
assert.equal(ids.length,8);
assert.deepEqual(ids.sort(),Object.keys(targets).sort());
assert.deepEqual(Object.keys(checks).sort(),ids);
for(const id of ids){
 assert.ok(atlas[id].ref[1].startsWith('https://doris.ffessm.fr/Especes/'));
 assert.equal(checks[id].length,2);
}
for(const node of Object.values(nodes)){
 assert.ok(node.ask&&node.tip&&node.choices.length>=2);
 for(const [text,next,pic] of node.choices)assert.ok(text&&walk(next).includes(pic)&&atlas[pic]);
}
console.log('Clé marine · huit parcours, photographies, vérifications et références DORIS.');
