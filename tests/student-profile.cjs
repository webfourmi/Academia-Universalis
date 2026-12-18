const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const context=vm.createContext({});
const storage=fs.readFileSync('campus-storage.js','utf8');
const navigation=fs.readFileSync('navigation.js','utf8');
vm.runInContext(storage.slice(storage.indexOf('function validStudentProfile('),storage.indexOf('const campusRecord')),context);
vm.runInContext(navigation.slice(0,navigation.indexOf('function updateCampusNavigation')),context);
vm.runInContext(navigation.slice(navigation.indexOf('function primaryCampusDestination'),navigation.indexOf('function syncPrimaryNavigation')),context);
const lib=vm.runInContext('({validStudentProfile,primaryCampusDestination,campusShortcuts})',context);
for (const value of [undefined,{displayName:''},{displayName:'Webfourmi <3'},{displayName:'Élodie'},{displayName:'A'.repeat(60)}]) assert.equal(lib.validStudentProfile(value),true);
for (const value of [null,{},[],{displayName:42},{displayName:'  A'},{displayName:'A'.repeat(61)},{displayName:'line\nfeed'},{displayName:'X',extra:1}]) assert.equal(lib.validStudentProfile(value),false);
assert.deepEqual(Array.from(lib.campusShortcuts,row=>row[1]),['Accueil','Cours','Campus','Carnet','Profil']);
for(const [route,expected] of [
  [{kind:'tab',tab:0},0],[{kind:'tab',tab:1},12],[{kind:'tab',tab:5},11],[{kind:'tab',tab:6},6],
  [{kind:'tab',tab:13},16],[{kind:'tab',tab:14},14],[{kind:'tab',tab:15},16],[{kind:'tab',tab:16},16],
  [{kind:'lesson',tab:0},12],[{kind:'space',name:'Laboratoire',tab:0},11],[{kind:'space',name:'Planning',tab:11},0],
  [{kind:'tools',tab:12},16],[{kind:'adaptive-revision',tab:0},16]
]) assert.equal(lib.primaryCampusDestination(route),expected);
assert.match(fs.readFileSync('sw.js','utf8'),/\.\/student-profile\.js/);
assert.match(fs.readFileSync('notes.js','utf8'),/validStudentProfile\(data\?\.studentProfile\)/);
console.log('Profil local, validation, compatibilité de sauvegarde, destination des cinq onglets et précache vérifiés.');
