const fs=require('node:fs'),assert=require('node:assert/strict');
const slides=new Function(['marine-photos.js','microscope-photos.js','microscope.js'].map(x=>fs.readFileSync(x,'utf8')).join('\n')+';return scopeSlides')();
assert.equal(slides.length,14);
assert.equal(new Set(slides.map(s=>s.photo.image)).size,14);
for(const s of slides){
 const p=s.photo,b=Buffer.from(p.image,'base64');
 assert.equal(b.toString('ascii',8,12),'WEBP');
 assert.equal(b.readUInt32LE(4)+8,b.length);
 assert.ok(p.credit&&p.label&&p.source&&s.alt&&s.limit&&s.why&&s.task&&s.ref[1].startsWith('https://'));
 assert.equal(s.points.length,2);
 assert.ok(s.points.every(([x,y,name])=>x>0&&x<1&&y>0&&y<1&&name));
 assert.ok(s.options[s.answer]&&new Set(s.options).size===3);
}
console.log('Microscope · 14 clichés distincts, crédits, 28 repères et 14 corrigés.');
