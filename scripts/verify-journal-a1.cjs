/* Contrat de preuve éditoriale ; vérifie les traces, pas l’exactitude scientifique. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const dir=path.join(__dirname,'../docs/excellence-a1');
const inspectStatus=new Set(['constaté','écart','non vérifié','non applicable']);
function validateJournal(records,validRefs){
  assert.ok(Array.isArray(records),'Le journal doit être une liste');
  const seen=new Set(),counts={'constaté':0,'écart':0,'non vérifié':0,'non applicable':0};
  for(const row of records){
    assert.ok(validRefs.has(row.ref),'Identifiant hors A1 : '+row.ref);
    assert.ok(typeof row.notion==='string'&&row.notion.trim().length>0,'Notion absente : '+row.ref);
    const key=row.ref+'\t'+row.notion;
    assert.ok(!seen.has(key),'Notion déjà renseignée : '+key);
    seen.add(key);
    for(const angle of ['professeur','debutant','examinateur']){
      const point=row[angle];
      assert.ok(point&&inspectStatus.has(point.statut),'Statut de lecture absent : '+key+' '+angle);
      assert.ok(typeof point.trace==='string'&&point.trace.trim().length>=10,'Trace absente : '+key+' '+angle);
      counts[point.statut]++;
    }
    assert.ok(Array.isArray(row.sources),'Champ sources requis, même si aucune n’est vérifiée : '+key);
    for(const source of row.sources){
      assert.ok(['consulté','accès partiel','non vérifié'].includes(source.etat),'État d’accès source absent : '+key);
      if(source.etat!=='non vérifié'){
        for(const field of ['titre','institutionOuAuteur','repere','editionOuDate','langue','droits','appui']){
          assert.ok(typeof source[field]==='string'&&source[field].trim(),key+' : source sans '+field);
        }
        assert.match(source.lien,/^https:\/\//,key);
        assert.match(source.consultation,/^\d{4}-\d{2}-\d{2}$/,key);
      }
    }
  }
  return {notions:seen.size,lecons:new Set(records.map(r=>r.ref)).size,lectures:counts};
}
if(require.main===module){
  const validRefs=new Set(fs.readFileSync(path.join(dir,'01-lecons.tsv'),'utf8').trimEnd().split('\n').slice(1).map(l=>l.split('\t')[0]));
  const journals=process.argv.slice(2);
  assert.ok(journals.length,'Indiquer les journaux JSON à contrôler.');
  const rows=journals.flatMap(f=>JSON.parse(fs.readFileSync(f,'utf8')));
  console.log(JSON.stringify(validateJournal(rows,validRefs),null,2));
}
module.exports={validateJournal};
