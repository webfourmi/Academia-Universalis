const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const {join, dirname} = require('node:path');
const {spawnSync} = require('node:child_process');
const vm = require('node:vm');

const dir = fs.mkdtempSync(join(os.tmpdir(), 'academia-release-'));
function write(file, value) {
  const full = join(dir, file);
  fs.mkdirSync(dirname(full), {recursive: true});
  fs.writeFileSync(full, value);
}
const read = file => fs.readFileSync(join(dir, file), 'utf8');
const run = (...args) => spawnSync(process.execPath, ['scripts/generate-release.cjs', ...args], {cwd: dir, encoding: 'utf8'});
try {
  for (const file of ['scripts/generate-release.cjs', 'sw.js', 'README.md']) write(file, fs.readFileSync(file));
  write('version.json', JSON.stringify({version:'12.3.4', note:'Texte <em>test</em>'}));
  write('index.html', '<!-- BEGIN GENERATED VERSION --><!-- END GENERATED VERSION -->\n' +
    '<!-- BEGIN GENERATED RELEASE --><!-- END GENERATED RELEASE -->\n' +
    '<script type="module" src="./new-module.js"></script><link href="theme.css" rel="stylesheet">');
  write('manifest.json', JSON.stringify({start_url:'./index.html', icons:[{src:'icon.png'}]}));
  write('icon.png', 'icon');
  write('theme.css', '');
  write('vendor/katex/katex.min.css', '@font-face{src:url(fonts/KaTeX_Test.woff2)}');
  write('vendor/katex/fonts/KaTeX_Test.woff2', 'font');
  write('scripts/precache-extras.json', '["docs/optional.pdf"]');
  write('docs/optional.pdf', 'optional');
  write('docs/not-included.pdf', 'not included');

  const missing = run();
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /new-module\.js/);
  write('new-module.js', 'export {};');
  assert.equal(run('--check').status, 1);
  const updated = run();
  assert.equal(updated.status, 0, updated.stderr);
  assert.match(read('index.html'), /Campus numérique · V12\.3\.4/);
  assert.match(read('index.html'), /&lt;em&gt;test&lt;\/em&gt;/);
  assert.match(read('README.md'), /Version du dépôt : V12\.3\.4/);
  const {C, CRITICAL, OPTIONAL} = vm.runInNewContext(read('sw.js').split('self.addEventListener')[0] + '; ({C, CRITICAL, OPTIONAL})');
  assert.equal(C, 'academia-v12.3.4');
  assert.deepEqual([...CRITICAL], ['./icon.png','./index.html','./new-module.js','./theme.css']);
  assert.deepEqual([...OPTIONAL], ['./docs/optional.pdf','./vendor/katex/fonts/KaTeX_Test.woff2']);
  assert.equal(run('--check').status, 0);
  assert.equal(run().status, 0);
  const next = run('--next', '12.3.5', 'Note suivante');
  assert.equal(next.status, 0, next.stderr);
  assert.deepEqual(JSON.parse(read('version.json')), {
    version: '12.3.5', note: 'Note suivante',
    history: [{version: '12.3.4', note: 'Texte <em>test</em>'}]
  });
  assert.match(read('index.html'), /<h4>V12\.3\.5<\/h4><p>Note suivante<\/p>\s+<h4>V12\.3\.4<\/h4><p>Texte &lt;em&gt;test&lt;\/em&gt;<\/p>/);
  assert.equal(run('--check').status, 0);
  const previousRelease = read('version.json');
  assert.equal(run('--next', '12.3.5', 'Doublon').status, 1);
  assert.equal(run('--next', '12.3.3', 'Version antérieure').status, 1);
  assert.equal(read('version.json'), previousRelease);
  write('version.json', JSON.stringify({version:'12.3.6',note:'Sans historique'}));
  const deleted = run();
  assert.equal(deleted.status, 1);
  assert.match(deleted.stderr, /Entrée effacée du journal/);
  write('version.json', previousRelease);
  write('index.html', read('index.html').replace('V12.3.5', 'V1.0.0'));
  assert.equal(run('--check').status, 1);
  console.log('Archives du journal, versions désynchronisées et séparation des caches vérifiées.');
} finally {
  fs.rmSync(dir, {recursive:true, force:true});
}
