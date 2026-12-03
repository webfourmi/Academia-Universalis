const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const {randomUUID} = require('node:crypto');

function app({supported=true, saved=new Map(), picker, idbFails=false}) {
  const values = new Map(), writes = [], input = {textContent:'',hidden:false}, downloads = [];
  const ui = new Map(['backup-folder-status','backup-folder-settings','backup-folder-choose','backup-folder-forget','backup-folder-export','last-export'].map(id=>['#'+id,{...input}]));
  const indexedDB = {open(){
    const req = {};
    queueMicrotask(() => {
      if(idbFails){req.onerror();return;}
      req.result = {close(){},transaction(){
        const tx = {objectStore(){return {
          get(key){return request(()=>saved.get(key));},
          put(data,key){return request(()=>saved.set(key,data));},
          delete(key){return request(()=>saved.delete(key));}
        };}};
        function request(fn){const op={};queueMicrotask(()=>{op.result=fn();tx.oncomplete();});return op;}
        return tx;
      }};
      req.onsuccess();
    });
    return req;
  }};
  const scope = vm.createContext({window:supported?{showDirectoryPicker:picker}:{},indexedDB,crypto:{randomUUID},
    S:{notes:{test:'une note'},done:{}},localStudyDate:()=> '2026-12-03',
    localStorage:{setItem:(k,v)=>values.set(k,v),getItem:k=>values.get(k)},
    v:{querySelector:id=>ui.get(id)??null}});
  vm.runInContext(fs.readFileSync('notes.js','utf8')+'\ndownloadBackup=(data,name)=>downloads.push({data,name});',Object.assign(scope,{downloads}));
  const folder = name => ({name,kind:'directory',permission:'granted', async queryPermission(){return this.permission;}, async requestPermission(){this.asked=true;return this.permission;},
    async getFileHandle(name){if(this.fail)throw new Error('dossier indisponible');return {async createWritable(){let data;return {async write(t){data=t;},async close(){writes.push({name,data});}};}};}});
  return {scope, ui, writes, downloads, folder, values};
}

(async()=>{
  let selected, picked=0;
  const saved=new Map(), first=app({saved,picker:async()=>{picked++;if(!selected)throw Object.assign(new Error(),{name:'AbortError'});return selected;}});
  selected=first.folder('Archives Academia');
  assert.equal(typeof first.scope.chooseBackupFolder,'function','Le sélecteur de dossier doit exister');
  await first.scope.chooseBackupFolder();
  assert.match(first.ui.get('#backup-folder-status').textContent,/Archives Academia/);
  const reopened=app({saved,picker:()=>assert.fail('Pas de nouveau sélecteur après réouverture')});
  await reopened.scope.backup();
  await reopened.scope.backup();
  assert.equal(picked,1);
  assert.equal(first.writes.length,2);
  assert.notEqual(first.writes[0].name,first.writes[1].name);
  assert.equal(JSON.parse(first.writes[0].data).notes.test,'une note');
  assert.equal(reopened.downloads.length,0);
  assert.equal(reopened.values.get('au-export-date'),'2026-12-03');
  selected.permission='denied';
  const refused=app({saved,picker:()=>assert.fail('Pas de sélecteur automatique')});
  await refused.scope.backup();
  assert.ok(selected.asked);
  assert.equal(refused.downloads.length,0);
  assert.equal(refused.values.get('au-export-date'),undefined);
  assert.match(refused.ui.get('#backup-folder-status').textContent,/autorisation/i);
  selected.permission='granted';selected.fail=true;
  await refused.scope.backup();
  assert.match(refused.ui.get('#backup-folder-status').textContent,/Impossible/i);
  assert.equal(refused.values.get('au-export-date'),undefined);
  selected=undefined;
  await first.scope.chooseBackupFolder();
  assert.equal([...saved.values()][0].name,'Archives Academia');
  await reopened.scope.forgetBackupFolder();
  const afterForget=app({saved,picker:()=>assert.fail('Pas de sélecteur sans demande')});
  await afterForget.scope.backup();
  assert.equal(afterForget.downloads.length,1);
  const legacy=app({supported:false});
  await legacy.scope.backup();
  assert.equal(legacy.downloads.length,1);
  const failedStorage=app({idbFails:true,picker:async()=>first.folder('Documents')});
  await failedStorage.scope.chooseBackupFolder();
  assert.match(failedStorage.ui.get('#backup-folder-status').textContent,/Impossible/i);
  await failedStorage.scope.backup(true);
  assert.equal(failedStorage.downloads.length,1);
  console.log('Dossier de sauvegarde : persistance, permissions, annulation et téléchargement OK.');
})().catch(err=>{console.error(err);process.exitCode=1;});
