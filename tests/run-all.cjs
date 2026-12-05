const { readdirSync } = require('node:fs');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const { resolve } = require('node:path');
const root = resolve(__dirname, '..');
const args = process.argv.slice(2);
const groups = args.filter(arg => arg === '--static' || arg === '--browser');
const patterns = args.filter(arg => arg.startsWith('--match='));
if (groups.length > 1 || patterns.length > 1 ||
    args.some(arg => arg !== '--list' && !groups.includes(arg) && !patterns.includes(arg))) {
  console.error('Usage : npm test -- [--static|--browser] [--match=fragment] [--list]');
  process.exit(2);
}
// Legacy filenames are kept so older documentation and commands remain usable.
const browserNames = new Set(['browser.cjs', 'catalog-layout.cjs', 'mobile-lesson-layout.cjs', 'pwa-precache.cjs', 'pwa-upgrade.cjs']);
const needsBrowser = file => file.endsWith('-browser.cjs') || browserNames.has(file);
const tests = readdirSync(__dirname, {withFileTypes: true})
  .filter(entry => entry.isFile() && entry.name.endsWith('.cjs') && entry.name !== 'run-all.cjs')
  .map(entry => entry.name).sort()
  .filter(file => (!groups.length || needsBrowser(file) === (groups[0] === '--browser')) &&
    (!patterns.length || file.includes(patterns[0].slice('--match='.length))));
if (!tests.length) throw new Error('Aucun test sélectionné.');
if (args.includes('--list')) {
  for (const test of tests) console.log(test);
  process.exit(0);
}

async function startServer() {
  const child = spawn('python3', ['-u', '-m', 'http.server', '0', '--bind', '127.0.0.1'], {
    cwd: root, stdio: ['ignore', 'pipe', 'pipe']
  });
  const url = await new Promise((ok, fail) => {
    const timer = setTimeout(() => fail(new Error('Le serveur de test ne démarre pas.')), 10000);
    let output = '';
    child.stdout.on('data', data => {
      output += data;
      const match = output.match(/port (\d+)/);
      if (match) { clearTimeout(timer); ok('http://127.0.0.1:' + match[1] + '/'); }
    });
    child.stderr.on('data', data => {
      // Ignore HTTP access logs after startup, but keep startup diagnostics.
      if (!/Serving HTTP.*port \d+/.test(output)) process.stderr.write(data);
    });
    child.once('error', error => { clearTimeout(timer); fail(error); });
    child.once('close', code => { clearTimeout(timer); fail(new Error('Serveur de test arrêté : ' + code)); });
  }).catch(error => { child.kill(); throw error; });
  return { child, url };
}

function run(script, env, flags = []) {
  return new Promise(ok => {
    const child = spawn(process.execPath, [script, ...flags], {cwd: root, stdio: 'inherit', env});
    child.once('error', error => { console.error(error.message); ok(false); });
    child.once('close', (status, signal) => {
      if (signal) console.error('Processus interrompu : ' + signal);
      ok(status === 0);
    });
  });
}

(async () => {
  if (!await run('scripts/compile-maths-pilot.cjs', process.env, ['--check']) ||
      !await run('scripts/compile-literature-pilot.cjs', process.env, ['--check']) ||
      !await run('scripts/compile-vector-dossier.cjs', process.env, ['--check']) ||
      !await run('scripts/generate-release.cjs', process.env, ['--check']) ||
      !await run('scripts/update-csp-hashes.cjs', process.env, ['--check'])) {
    process.exitCode = 1;
    return;
  }
  const server = tests.some(needsBrowser) ? await startServer() : null;
  const env = server ? {...process.env, CAMPUS_URL: server.url, ACADEMIA_TEST_URL: server.url} : process.env;
  const failed = [];
  try {
    for (const test of tests) {
      console.log('\n=== ' + test + ' ===');
      if (!await run('tests/' + test, env)) failed.push(test);
    }
  } finally {
    if (server && server.child.exitCode === null) {
      const closed = once(server.child, 'close');
      server.child.kill();
      await closed;
    }
  }
  console.log('\n' + (tests.length - failed.length) + '/' + tests.length + ' suites réussies.');
  if (failed.length) { console.error('Échecs : ' + failed.join(', ')); process.exitCode = 1; }
})().catch(error => { console.error(error); process.exitCode = 1; });
