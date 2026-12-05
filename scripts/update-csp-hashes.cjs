const fs = require('node:fs');
const {createHash} = require('node:crypto');

const pages = ['index.html', ...fs.readdirSync('docs')
  .filter(name => name.endsWith('.html')).map(name => 'docs/' + name)];
const check = process.argv.includes('--check');
for (const path of pages) {
  const html = fs.readFileSync(path, 'utf8');
  const hashes = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(([, source]) =>
    "'sha256-" + createHash('sha256').update(source.replace(/\r\n?/g, '\n')).digest('base64') + "'");
  const directive = /(<meta http-equiv="Content-Security-Policy" content="[^"]*?\bscript-src )[^;"]+(;)/;
  if (!directive.test(html)) throw new Error('Directive script-src absente : ' + path);
  const updated = html.replace(directive, (_, start, end) => start + ["'self'", ...hashes].join(' ') + end);
  if (updated === html) continue;
  if (check) {
    console.error('Empreintes CSP à actualiser : ' + path + ' (node scripts/update-csp-hashes.cjs)');
    process.exitCode = 1;
  } else fs.writeFileSync(path, updated);
}
