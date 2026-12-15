// Check that a Pages release can precache all of its app files.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const html = read('index.html');
const { FILES, VERSION } = vm.runInNewContext(read('sw.js') + '\n({ FILES, VERSION })', {
  URL, self: { registration: { scope: 'https://example.test/sg_exam_prep/' }, addEventListener() {} }
});
assert.equal(html.match(/name="sg-version" content="([^"]+)"/)?.[1], VERSION);
const required = ['index.html', ...Array.from(html.matchAll(/(?:src|href)="([^"]+)"/g), match => match[1])];
for (const { src } of JSON.parse(read('manifest.webmanifest')).icons) required.push(src);
for (const [, file] of read('fonts/fonts.css').matchAll(/url\(['"]?([^)'"]+)/g)) required.push('fonts/' + file);
for (const file of required) assert(FILES.includes(file), `Missing from the offline cache: ${file}`);
for (const file of FILES) assert(fs.statSync(path.join(root, file)).isFile(), `Missing app file: ${file}`);
assert.equal(new Set(FILES).size, FILES.length, 'Duplicate cache entries');
console.log(`${VERSION}: all ${FILES.length} offline resources verified`);
