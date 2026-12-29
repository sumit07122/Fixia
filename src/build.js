// Writes every page from src/. Run: node src/build.js   Check only: node src/build.js --check
const fs = require('fs'), path = require('path');
const { page } = require('./layout'), { site } = require('./data');
const root = path.join(__dirname, '..'), check = process.argv.includes('--check');
const pages = fs.readdirSync(path.join(__dirname, 'pages')).filter(f => f.endsWith('.js')).sort().flatMap(f => require('./pages/' + f));
const out = new Map(pages.map(p => [(p.file || (p.path === '/' ? 'index' : p.path.slice(1))) + '.html', page(p)]));
out.set('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.filter(p => !p.noindex).map(p => `  <url><loc>${site.url}${p.path}</loc></url>`).join('\n')}
</urlset>
`);
let stale = 0;
for (const [file, text] of out) {
  const at = path.join(root, file);
  if (check) { if (!fs.existsSync(at) || fs.readFileSync(at, 'utf8') !== text) { stale++; console.error('✗ out of date: ' + file); } continue; }
  fs.mkdirSync(path.dirname(at), { recursive: true }); fs.writeFileSync(at, text);
}
if (stale) { console.error('Run: node src/build.js'); process.exit(1); }
console.log(`✓ ${out.size} files ${check ? 'up to date' : 'written'}`);
