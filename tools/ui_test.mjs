// Headless UI smoke test over the Chrome DevTools Protocol (no npm packages needed).
// Plays one full round of every subject at iPad size, records JS errors, saves screenshots.
// Usage: node tools/ui_test.mjs <url> <screenshot-dir>
import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const [url = 'http://127.0.0.1:8765/', out = '/tmp/sg_shots'] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'sg-chrome-'));
const chrome = spawn('google-chrome', ['--headless=new', '--remote-debugging-port=0', '--no-first-run', '--disable-gpu', '--no-sandbox',
  `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
chrome.on('error', error => console.error(error.message));
chrome.on('close', () => fs.rm(profile, { recursive: true, force: true, maxRetries: 6, retryDelay: 100 }, error => {
  if (error) console.warn(`Could not remove the temporary Chrome profile: ${error.message}`);
}));
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws;
try {
  for (let i = 0; i < 80 && !ws; i++) {
    await sleep(100);
    try {
      const port = fs.readFileSync(path.join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0];
      const tabs = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      const page = tabs.find(tab => tab.type === 'page');
      if (page) ws = new WebSocket(page.webSocketDebuggerUrl);
    } catch { /* Chrome is still starting. */ }
  }
  assert(ws, 'Chrome did not expose a page for testing');
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  let id = 0; const pending = {}; const errors = []; const hosts = new Set();
  ws.onmessage = m => {
    const d = JSON.parse(m.data);
    if (d.id && pending[d.id]) { pending[d.id](d); delete pending[d.id]; }
    if (d.method === 'Runtime.exceptionThrown') errors.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text);
    if (d.method === 'Network.requestWillBeSent') { try { hosts.add(new URL(d.params.request.url).host); } catch { } }
    if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') errors.push(d.params.args.map(a => a.value).join(' '));
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const i = ++id;
    const timer = setTimeout(() => { delete pending[i]; reject(new Error(`Timed out: ${method}`)); }, 12000);
    pending[i] = response => {
      clearTimeout(timer);
      if (response.error) reject(new Error(`${method}: ${response.error.message}`));
      else resolve(response);
    };
    ws.send(JSON.stringify({ id: i, method, params }));
  });
  const ev = async expression => {
    const { result } = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
    return result.result?.value;
  };
  const shot = async name => { const r = await send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(`${out}/${name}.png`, Buffer.from(r.result.data, 'base64')); };
  const waitFor = async expression => {
    for (let i = 0; i < 100; i++) {
      if (await ev(expression)) return;
      await sleep(100);
    }
    throw new Error(`Condition did not become true: ${expression}`);
  };

  await send('Runtime.enable'); await send('Page.enable'); await send('Network.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1024, height: 1366, deviceScaleFactor: 1, mobile: true });
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `(${installTestDoubles.toString()})();` });
  await send('Page.navigate', { url });
  await waitFor('!!document.getElementById("nm")');
  await shot('00_namebox');
  await ev(`document.getElementById('nm').value = 'Tester'; document.getElementById('ok').click(); 1`); await sleep(300);
  assert.deepEqual(await ev(`[...document.querySelectorAll('.grid')].map(g => [g.closest('details')?.open ?? null, g.children.length])`),
    [[null, 4], [null, 4], [false, 5]], 'Bangkok home ordering for 15 December');
  await shot('00_home');
  const ids = await ev('SG.subjects.map(s => s.id)');
  await testListeningAndWriting();
  await ev(`document.getElementById('parent').click()`);
  await waitFor(`document.getElementById('offline-status').textContent.startsWith('พร้อมใช้งานออฟไลน์')`);
  await ev(`localStorage.setItem('sg_stars', '{"thai":5}'); localStorage.setItem('sg_hist', '[{"s":"thai","k":5,"n":6,"d":1766000000000}]');`);
  await send('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 });
  await send('Page.reload');
  await waitFor('!!document.getElementById("parent")');
  assert.equal(await ev('JSON.parse(localStorage.sg_stars).thai'), 5);
  assert.equal(await ev('JSON.parse(localStorage.sg_hist)[0].k'), 5);
  assert.match(await ev('document.getElementById("rename").textContent'), /Tester/);
  console.log('Reloaded the installed app offline with existing progress');
  const typesShot = new Set();
  for (const sid of ids) {
    await ev(`(() => {
      const card = document.querySelector('.card[data-s="${sid}"]');
      if (card.closest('details')) card.closest('details').open = true;
      card.click();
    })()`);
    for (let step = 0; step < 30; step++) {
      const type = await ev(`(() => { const r = document.querySelector('.result'); if (r) return 'RESULT';
        if (document.querySelector('.match')) return 'match'; if (document.querySelector('#cv')) return 'write';
        if (document.querySelector('.pad')) return 'number'; if (document.querySelector('.readtext')) return 'read'; return 'choice'; })()`);
      if (type === 'RESULT') break;
      const key = sid + '_' + type;
      if (!typesShot.has(key)) { typesShot.add(key); await shot(`${sid}_${type}_q`); }
      if (type === 'choice') await ev(`document.querySelector('.opt').click()`);
      if (type === 'number') await ev(`[...document.querySelectorAll('.key')].find(k=>k.textContent==='4').click(); [...document.querySelectorAll('.key')].find(k=>k.textContent==='✔').click()`);
      if (type === 'read') await ev(`document.querySelector('.selfcheck .yes').click()`);
      if (type === 'write') { await ev(`document.getElementById('done').click()`); await sleep(100); if (!typesShot.has(key + 'c')) { typesShot.add(key + 'c'); await shot(`${sid}_write_check`); } await ev(`document.querySelector('.selfcheck .nope').click()`); }
      if (type === 'match') {
        await ev(`(() => { const L=[...document.querySelectorAll('.m.L')]; for (const l of L) { l.click(); document.querySelector('.m.R[data-i="'+l.dataset.i+'"]').click(); } })()`);
      }
      if (!typesShot.has(key + 'f')) { typesShot.add(key + 'f'); await shot(`${sid}_${type}_feedback`); }
      const nx = await ev(`!!document.getElementById('next')`);
      assert(nx, `${sid}: no next button after ${type}`);
      await ev(`document.getElementById('next').click()`);
    }
    const res = await ev(`document.querySelector('.result h1')?.textContent`);
    const n = await ev(`document.querySelectorAll('.review li').length`);
    assert(res, `${sid}: round did not reach results`);
    console.log(`${sid}: round finished -> ${res} (review items ${n})`);
    await shot(`${sid}_result`);
    await ev(`document.getElementById('gohome').click()`);
  }
  await ev(`document.getElementById('parent').click()`); await sleep(200); await shot('99_parent');
  console.log('hosts contacted: ' + [...hosts].join(', '));
  assert.deepEqual(errors, [], 'Browser reported JavaScript errors');
  console.log('no JS errors');

  async function testListeningAndWriting() {
    await ev(`(() => {
      SG.register({ id: 'test_listening', name: 'Listening check', icon: '', color: '#fff', exam: '2026-12-17', lang: 'en',
        pool: () => [{ id: 'audio', type: 'choice', topic: 'Listening', prompt: 'Listen', say: 'The fox is under the tree.',
          listen: true, choices: ['True', 'False'], answer: 'True' }] });
      SG.register({ id: 'test_writing', name: 'Writing check', icon: '', color: '#fff', exam: '2026-12-17', lang: 'en',
        pool: () => [{ id: 'ink', type: 'write', topic: 'Writing', prompt: 'Write a sentence', lines: 'four',
          say: false, answer: 'I sleep and read books in my bedroom.' }] });
      localStorage.setItem('sg_seen_test_listening', '["older"]');
      document.getElementById('parent').click();
      document.getElementById('back').click();
      document.querySelector('[data-s=test_listening]').click();
    })()`);
    await sleep(400);
    assert.equal(await ev('audioTest.calls.length'), 0, 'Listening should be silent until Play');
    assert.equal(await ev(`document.body.textContent.includes('The fox is under the tree.')`), false);
    await ev(`document.getElementById('say').click()`);
    assert.deepEqual(await ev('audioTest.calls[0]'), ['The fox is under the tree.', 'en-US', 'local-en']);
    await ev(`document.getElementById('stop-speech').click(); document.getElementById('say').click();
      document.getElementById('quit').click();`);
    assert.equal(await ev('audioTest.cancels'), 2);
    await ev(`audioTest.fail = true; document.querySelector('[data-s=test_listening]').click();
      document.getElementById('say').click();`);
    assert.equal(await ev(`document.getElementById('listen-fallback').hidden`), false);
    assert.equal(await ev(`document.getElementById('parent-script').textContent`), '');
    await ev(`document.getElementById('parent-read').click()`);
    assert.equal(await ev(`document.getElementById('parent-script').textContent`), 'The fox is under the tree.');
    await shot('listening_parent_fallback');
    await ev(`document.getElementById('skip-listening').click()`);
    assert.match(await ev(`document.querySelector('.result').textContent`), /รอบนี้ยังไม่มีข้อที่นับคะแนน/);
    assert.deepEqual(await ev(`[localStorage.sg_hist, localStorage.sg_log, localStorage.sg_stars, localStorage.sg_last_test_listening,
      localStorage.sg_seen_test_listening]`), [null, null, null, null, '["older"]']);
    console.log('Listening controls, local voice selection, parent script and penalty-free skip passed');

    await ev(`document.getElementById('gohome').click(); document.querySelector('[data-s=test_writing]').click();`);
    assert.equal(await ev(`document.getElementById('say') === null`), true);
    const { x, y } = await ev(`(() => {
      const canvas = document.getElementById('cv');
      const rect = canvas.getBoundingClientRect();
      return { x: Math.round(rect.left + 60), y: Math.round(rect.top + 60) };
    })()`);
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', buttons: 1, clickCount: 1, pointerType: 'pen' });
    await ev(`(() => {
      const canvas = document.getElementById('cv');
      for (const type of ['pointerdown', 'pointermove', 'pointerup']) {
        canvas.dispatchEvent(new PointerEvent(type, { pointerId: 100, pointerType: 'touch',
          clientX: ${x + 170}, clientY: ${y}, button: 0 }));
      }
    })()`);
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: x + 100, y, button: 'none', buttons: 1, pointerType: 'pen' });
    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: x + 100, y, button: 'left', buttons: 0, clickCount: 1, pointerType: 'pen' });
    const alpha = (dx, dy) => ev(`(() => { const canvas = document.getElementById('cv');
      const rect = canvas.getBoundingClientRect();
      return canvas.getContext('2d').getImageData(${x + dx} - rect.left, ${y + dy} - rect.top, 1, 1).data[3];
    })()`);
    assert(await alpha(50, 0), 'Pencil stroke should continue after a palm event');
    assert.equal(await alpha(170, 0), 0, 'Palm movement should leave no ink');
    await send('Emulation.setDeviceMetricsOverride', { width: 1366, height: 1024, deviceScaleFactor: 1, mobile: true });
    await sleep(100);
    const ink = () => ev(`(() => {
      const canvas = document.getElementById('cv');
      return canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data.some(Boolean);
    })()`);
    assert(await ink(), 'Rotation should retain ink');
    await ev(`document.getElementById('undo').click()`);
    assert.equal(await ink(), false, 'Undo should remove the only stroke');
    const touchPoint = await ev(`(() => {
      const select = document.getElementById('writing-mode');
      select.value = 'finger';
      select.dispatchEvent(new Event('change'));
      const rect = document.getElementById('cv').getBoundingClientRect();
      return { x: Math.round(rect.left + 60), y: Math.round(rect.top + 60) };
    })()`);
    await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [touchPoint] });
    await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    assert(await ink(), 'Finger mode should accept touch after using the Pencil');
    assert.equal(await ev('JSON.parse(localStorage.sg_writingMode)'), 'finger');
    await ev(`window.confirm = () => false; document.getElementById('clr').click()`);
    assert(await ink(), 'Canceling Clear should preserve the stroke');
    await ev(`window.confirm = () => true; document.getElementById('clr').click()`);
    assert.equal(await ink(), false, 'Confirming Clear should remove the stroke');
    await ev(`document.getElementById('quit').click();`);
    await send('Emulation.setDeviceMetricsOverride', { width: 1024, height: 1366, deviceScaleFactor: 1, mobile: true });
    console.log('Pen and finger input, palm rejection, rotation, Undo and Clear passed');
  }
} finally {
  if (ws?.readyState === WebSocket.OPEN) {
    const killTimer = setTimeout(() => chrome.kill(), 2000);
    chrome.once('close', () => { clearTimeout(killTimer); ws.close(); });
    ws.send(JSON.stringify({ id: 0, method: 'Browser.close' }));
  } else {
    ws?.close();
    chrome.kill();
  }
}

function installTestDoubles() {
  const RealDate = window.Date;
  const testDate = Date.parse('2026-12-14T18:00:00Z');
  window.Date = class extends RealDate {
    constructor(...args) { super(...(args.length ? args : [testDate])); }
    static now() { return testDate; }
  };
  window.confirm = () => true;
  window.audioTest = { calls: [], cancels: 0, fail: false };
  speechSynthesis.getVoices = () => [
    { name: 'Remote', lang: 'en-US', localService: false, voiceURI: 'remote' },
    { name: 'British', lang: 'en-GB', localService: true, voiceURI: 'gb' },
    { name: 'American', lang: 'en-US', localService: true, voiceURI: 'local-en' },
    { name: 'Thai', lang: 'th-TH', localService: true, voiceURI: 'local-th' }
  ];
  window.SpeechSynthesisUtterance = class {
    constructor(text) { this.text = text; }
  };
  speechSynthesis.speak = utterance => {
    audioTest.calls.push([utterance.text, utterance.lang, utterance.voice.voiceURI]);
    if (audioTest.fail) utterance.onerror();
    else utterance.onstart();
  };
  speechSynthesis.cancel = () => { audioTest.cancels++; };
}
