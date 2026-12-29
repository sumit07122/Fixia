// Syntax-checks every inline <script> in the root HTML pages without running it.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const pages = [...fs.readdirSync(root), ...fs.readdirSync(path.join(root, 'work')).map((f) => 'work/' + f)].filter((f) => f.endsWith('.html'));
const scriptTag = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;

let checked = 0;
let failed = 0;

for (const page of pages) {
  const html = fs.readFileSync(path.join(root, page), 'utf8');
  for (const match of html.matchAll(scriptTag)) {
    const [, attrs, code] = match;
    const type = (attrs.match(/\btype\s*=\s*["']?([^"'\s>]+)/i) || [])[1];
    const isClassicJs = !type || /^(text|application)\/javascript$/i.test(type);
    if (/\bsrc\s*=/i.test(attrs) || !isClassicJs) continue;

    checked += 1;
    const codeStart = match.index + match[0].indexOf('>') + 1;
    const lineOffset = html.slice(0, codeStart).split('\n').length - 1;
    try {
      new vm.Script(code, { filename: page, lineOffset });
    } catch (err) {
      failed += 1;
      console.error(`✗ ${err.stack.split('\n').slice(0, 5).join('\n')}\n`);
    }
  }
}

if (failed) {
  console.error(`✗ ${failed} of ${checked} inline scripts have syntax errors`);
  process.exit(1);
}
console.log(`✓ ${checked} inline scripts OK across ${pages.length} pages`);
