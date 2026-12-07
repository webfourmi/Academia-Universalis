const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const json = file => JSON.parse(read(file));
const args = process.argv.slice(2);
const check = args.length === 1 && args[0] === '--check';
const next = args.length === 3 && args[0] === '--next';
assert.ok(!args.length || check || next,
  'Usage : generate-release.cjs [--check | --next VERSION NOTE]');
const current = json('version.json');
const release = next ? {
  version: args[1], note: args[2].trim(),
  history: [{version: current.version, note: current.note}, ...(current.history ?? [])]
} : current;
const {version, note, history = []} = release;
assert.ok(Array.isArray(history), 'Historique des versions invalide');
const journal = [{version, note}, ...history];
const versionPattern = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
let previous;
for (const entry of journal) {
  assert.match(entry.version, versionPattern);
  assert.ok(typeof entry.note === 'string' && entry.note.trim(), 'Note de version manquante');
  const parts = entry.version.split('.').map(Number);
  if (previous) {
    const firstDifference = parts.findIndex((part, i) => part !== previous[i]);
    assert.ok(firstDifference !== -1 && parts[firstDifference] < previous[firstDifference],
      'Le journal doit être en ordre décroissant sans doublon : ' + entry.version);
  }
  previous = parts;
}
const label = 'V' + version;
const escapeHtml = text => text.replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const index = read('index.html');
const published = index.match(/<!-- BEGIN GENERATED RELEASE -->([\s\S]*?)<!-- END GENERATED RELEASE -->/)?.[1] ?? '';
const versions = new Set(journal.map(entry => entry.version));
for (const [, oldVersion] of published.matchAll(/<h4>V([\d.]+)<\/h4>/g)) {
  assert.ok(versions.has(oldVersion), 'Entrée effacée du journal : V' + oldVersion + '. Utiliser npm run release:prepare.');
}
const manifest = json('manifest.json');
const attributes = (tag, name) => [...tag.matchAll(new RegExp(
  '\\s' + name + '\\s*=\\s*["\']([^"\']+)["\']', 'gi'))].map(m => m[1]);
const styleLinks = [...index.matchAll(/<link\b[^>]*>/gi)].map(m => m[0]).filter(tag =>
  attributes(tag, 'rel').some(rel => /^(?:stylesheet|manifest|icon|apple-touch-icon)$/i.test(rel)));
const normalize = asset => {
  const relative = asset.replace(/^\.\//, '');
  assert.match(relative, /^(?:[\w.-]+\/)*[\w.-]+$/, 'Ressource locale non reconnue');
  assert.ok(!relative.split('/').some(part => part === '..' || part === '.'), asset);
  assert.ok(fs.statSync(path.join(root, relative)).isFile(), asset);
  return './' + relative;
};
const list = assets => [...new Set(assets.map(normalize))].sort();
const critical = list([
  'index.html', ...[...index.matchAll(/<script\b[^>]*>/gi)].flatMap(([tag]) => attributes(tag, 'src')),
  ...styleLinks.flatMap(tag => attributes(tag, 'href')),
  manifest.start_url, ...manifest.icons.map(icon => icon.src)
]);
const extras = list([
  ...json('scripts/precache-extras.json'),
  ...[...read('vendor/katex/katex.min.css').matchAll(/url\(fonts\/([\w.-]+\.woff2)\)/g)]
    .map(m => 'vendor/katex/fonts/' + m[1])
]);
assert.ok(critical.length && extras.length && !extras.some(asset => critical.includes(asset)),
  'La politique de précache a des doublons ou une catégorie vide.');
function replaceBlock(text, start, end, value) {
  const first = text.indexOf(start), last = text.indexOf(end);
  assert.ok(first >= 0 && last >= first + start.length &&
    text.indexOf(start, first + start.length) === -1 && text.indexOf(end, last + end.length) === -1,
    'Bloc généré absent ou dupliqué : ' + start);
  return text.slice(0, first + start.length) + value + text.slice(last);
}
const htmlBlock = (text, name, value) => replaceBlock(text, '<!-- BEGIN GENERATED ' + name + ' -->', '<!-- END GENERATED ' + name + ' -->', value);
const jsBlock = (text, name, value) => replaceBlock(text, '// BEGIN GENERATED ' + name, '// END GENERATED ' + name, '\n' + value + '\n');
const precache = [...critical, ...extras];
const assetLines = Array.from({length: Math.ceil(precache.length / 3)}, (_, i) =>
  '  ' + precache.slice(i * 3, i * 3 + 3).map(asset => "'" + asset + "'").join(', ') + ',');
const outputs = {
  'index.html': htmlBlock(htmlBlock(index, 'VERSION', 'Campus numérique · ' + label), 'RELEASE',
    journal.map(entry => '<h4>V' + entry.version + '</h4><p>' + escapeHtml(entry.note) + '</p>').join('\n')),
  'sw.js': jsBlock(jsBlock(read('sw.js'), 'CACHE VERSION', "const C = 'academia-v" + version + "';"),
    'PRECACHE', 'const ASSETS=[\n' + assetLines.join('\n') + '\n];\nconst CRITICAL = ASSETS.slice(0, ' + critical.length + ');\nconst OPTIONAL = ASSETS.slice(' + critical.length + ');'),
  'README.md': htmlBlock(read('README.md'), 'VERSION', '\n**Version du dépôt : ' + label + '.**\n')
};
if (next) outputs['version.json'] = JSON.stringify(release, null, 2) + '\n';
const stale = Object.entries(outputs).filter(([file, value]) => read(file) !== value);
if (check) assert.equal(stale.length, 0, 'Relancer npm run release:generate : ' + stale.map(([file]) => file).join(', '));
else for (const [file, value] of stale) fs.writeFileSync(path.join(root, file), value);
console.log(label + ' : ' + critical.length + ' ressources critiques, ' + extras.length + ' facultatives.');
