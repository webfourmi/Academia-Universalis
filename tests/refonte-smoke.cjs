const fs=require('node:fs');const assert=require('node:assert/strict');const vm=require('node:vm');
for(const f of ['campus.js','civilisations.js','progression.js','navigation.js','notes.js','sw.js'])new vm.Script(fs.readFileSync(f,'utf8'),{filename:f});
const manifest=JSON.parse(fs.readFileSync('manifest.json','utf8'));
for(const icon of manifest.icons)assert.ok(fs.existsSync(icon.src),icon.src);
const sw=fs.readFileSync('sw.js','utf8');const assets=sw.match(/const ASSETS=(\[[^\]]+\])/)[1];for(const asset of vm.runInNewContext(assets))assert.ok(fs.existsSync(asset),asset);
assert.ok(fs.readFileSync('index.html','utf8').includes('src="icon.svg"'));
assert.ok(sw.includes('academia-packs-v1'));
console.log('Syntaxe, manifeste, ressources hors ligne et référence du blason : OK');
