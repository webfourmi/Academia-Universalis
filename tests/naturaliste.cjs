const assert=require('node:assert/strict');
const {valid,backup}=new Function(require('fs').readFileSync('naturaliste.js','utf8')+';return {valid:validFieldRecords,backup:fieldBackupValid}')();
const id='aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee';
const row={id,date:'2026-12-20',identification:'Méduse',place:'Sète',depth:0,certainty:'Probable',notes:'Ombrelle',photo:''};
assert.ok(valid(undefined)&&valid([])&&valid([row])&&valid([{...row,depth:null}]));
assert.ok(backup({})&&backup({fieldRecords:[row]}));
for(const bad of [{depth:-1},{depth:Infinity},{date:'2026-02-29'},{photo:'http://example.org'},{certainty:'?'},{notes:'a'.repeat(6001)},{id:'bad'},{extra:1}]){
 assert.equal(valid([{...row,...bad}]),false);
}
assert.equal(valid([row,row]),false);
const records=[{...row,photo:id}];
assert.ok(!backup({fieldRecords:records})&&!backup({fieldRecords:records,fieldImages:{[id]:'data:image/svg+xml,test'}}));
assert.ok(!backup({fieldImages:{[id]:'garbage'}}));
console.log('Fiches naturalistes · anciennes sauvegardes, dates, doublons, profondeurs et références photo vérifiés.');
