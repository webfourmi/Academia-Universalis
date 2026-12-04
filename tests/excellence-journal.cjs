const assert=require('node:assert/strict');
const test=require('node:test');
const {validateJournal}=require('../scripts/verify-journal-a1.cjs');
const refs=new Set(['physique:mesures']);
const row={ref:'physique:mesures',notion:'Biais estimé',professeur:{statut:'constaté',trace:'Calcul de différence au point étalon.'},debutant:{statut:'constaté',trace:'Jeu de mesures et unité fournis.'},examinateur:{statut:'non vérifié',trace:'Aucune production réelle examinée.'},sources:[{etat:'non vérifié'}]};
test('distingue une absence de validation d’une erreur',()=>assert.deepEqual(validateJournal([row],refs),{notions:1,lecons:1,lectures:{'constaté':2,'écart':0,'non vérifié':1,'non applicable':0}}));
test('refuse une notion en double, un identifiant inventé et un regard absent',()=>{
  assert.throws(()=>validateJournal([row,row],refs),/déjà/);
  assert.throws(()=>validateJournal([{...row,ref:'physique:absent'}],refs),/hors A1/);
  assert.throws(()=>validateJournal([{...row,debutant:null}],refs),/Statut/);
});
test('refuse de déclarer une consultation dépourvue de référence',()=>assert.throws(()=>validateJournal([{...row,sources:[{etat:'consulté'}]}],refs),/source sans titre/));
