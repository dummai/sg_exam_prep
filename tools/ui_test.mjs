// Headless UI smoke test over the Chrome DevTools Protocol (no npm packages needed).
// Plays one full round of every subject at iPad size, records JS errors, saves screenshots.
// Usage: node tools/ui_test.mjs <url> <screenshot-dir>
import { spawn } from 'node:child_process';
import fs from 'node:fs';
const [url = 'http://127.0.0.1:8765/', out = '/tmp/sg_shots'] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const port = 9333;
const chrome = spawn('google-chrome', ['--headless=new', `--remote-debugging-port=${port}`, '--no-first-run', '--disable-gpu', '--no-sandbox',
  `--user-data-dir=${out}/profile`, 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws;
for (let i = 0; i < 80 && !ws; i++) {
  await sleep(250);
  try { const t = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); const pg = t.find(x => x.type === 'page'); if (pg) ws = new WebSocket(pg.webSocketDebuggerUrl); } catch { }
}
await new Promise(r => ws.onopen = r);
let id = 0; const pending = {}; const errors = []; const hosts = new Set();
ws.onmessage = m => {
  const d = JSON.parse(m.data);
  if (d.id && pending[d.id]) { pending[d.id](d); delete pending[d.id]; }
  if (d.method === 'Runtime.exceptionThrown') errors.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text);
  if (d.method === 'Network.requestWillBeSent') { try { hosts.add(new URL(d.params.request.url).host); } catch { } }
  if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') errors.push(d.params.args.map(a => a.value).join(' '));
};
const send = (method, params = {}) => new Promise(r => { const i = ++id; pending[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async expr => (await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result?.result?.value;
const shot = async name => { const r = await send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(`${out}/${name}.png`, Buffer.from(r.result.data, 'base64')); };

await send('Runtime.enable'); await send('Page.enable'); await send('Network.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1024, height: 1366, deviceScaleFactor: 1, mobile: true });
await send('Page.navigate', { url }); await sleep(2500);
await ev('window.confirm = () => true; speechSynthesis && (speechSynthesis.speak = () => {}); 1');
await shot('00_namebox');
await ev(`document.getElementById('nm').value = 'Tester'; document.getElementById('ok').click(); 1`); await sleep(300);
await shot('00_home');
const ids = await ev('SG.subjects.map(s => s.id)');
const typesShot = new Set();
for (const sid of ids) {
  await ev(`document.querySelector('.card[data-s="${sid}"]').click()`); await sleep(300);
  for (let step = 0; step < 30; step++) {
    const type = await ev(`(() => { const r = document.querySelector('.result'); if (r) return 'RESULT';
      if (document.querySelector('.match')) return 'match'; if (document.querySelector('#cv')) return 'write';
      if (document.querySelector('.pad')) return 'number'; if (document.querySelector('.readtext')) return 'read'; return 'choice'; })()`);
    if (type === 'RESULT') break;
    const key = sid + '_' + type;
    if (!typesShot.has(key)) { typesShot.add(key); await shot(`${sid}_${type}_q`); }
    if (type === 'choice') await ev(`document.querySelectorAll('.opt')[Math.floor(Math.random()*document.querySelectorAll('.opt').length)].click()`);
    if (type === 'number') await ev(`[...document.querySelectorAll('.key')].find(k=>k.textContent==='4').click(); [...document.querySelectorAll('.key')].find(k=>k.textContent==='✔').click()`);
    if (type === 'read') await ev(`document.querySelector('.selfcheck .yes').click()`);
    if (type === 'write') { await ev(`document.getElementById('done').click()`); await sleep(100); if (!typesShot.has(key + 'c')) { typesShot.add(key + 'c'); await shot(`${sid}_write_check`); } await ev(`document.querySelector('.selfcheck .nope').click()`); }
    if (type === 'match') {
      await ev(`(() => { const L=[...document.querySelectorAll('.m.L')]; for (const l of L) { l.click(); document.querySelector('.m.R[data-i="'+l.dataset.i+'"]').click(); } })()`);
    }
    await sleep(150);
    if (!typesShot.has(key + 'f')) { typesShot.add(key + 'f'); await shot(`${sid}_${type}_feedback`); }
    const nx = await ev(`!!document.getElementById('next')`);
    if (!nx) { errors.push(`${sid}: no next button after ${type}`); break; }
    await ev(`document.getElementById('next').click()`); await sleep(120);
  }
  const res = await ev(`document.querySelector('.result h1')?.textContent`);
  const n = await ev(`document.querySelectorAll('.review li').length`);
  console.log(`${sid}: round finished -> ${res} (review items ${n})`);
  await shot(`${sid}_result`);
  await ev(`document.getElementById('gohome').click()`); await sleep(200);
}
await ev(`document.getElementById('parent').click()`); await sleep(200); await shot('99_parent');
console.log('hosts contacted: ' + [...hosts].join(', '));
console.log(errors.length ? 'JS ERRORS:\n' + errors.join('\n') : 'no JS errors');
ws.close(); chrome.kill();
process.exit(0);
