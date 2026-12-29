// Checks that every internal link, script, stylesheet and image in the pages exists.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const pages = [...fs.readdirSync(root), ...fs.readdirSync(path.join(root, 'work')).map(f => 'work/' + f)].filter(f => f.endsWith('.html') && f !== 'admin.html');
let count = 0, bad = 0;
for (const page of pages) {
  const html = fs.readFileSync(path.join(root, page), 'utf8');
  for (const [, link] of html.matchAll(/\s(?:href|src|action)="(\/[^"]*|#[^"]+)"/g)) {
    const [target, hash] = link.split(/[?]/)[0].split('#'); count++;
    const file = target === '' ? page : target === '/' ? 'index.html' : [target.slice(1), target.slice(1) + '.html'].find(f => { const p = path.join(root, f); return fs.existsSync(p) && fs.statSync(p).isFile(); });
    if (!file) { bad++; console.error(`✗ ${page}: ${link}`); continue; }
    if (hash && !fs.readFileSync(path.join(root, file), 'utf8').includes(`id="${hash}"`)) { bad++; console.error(`✗ ${page}: no element for ${link}`); }
  }
}
if (bad) process.exit(1);
console.log(`✓ ${count} internal links and files OK across ${pages.length} pages`);
