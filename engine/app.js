/* SG Exam Prep – main app. Plain JS, no build step, works offline as a PWA. */
(function () {
  const $app = document.getElementById('app');
  const LS = {
    get(k, d) { try { return JSON.parse(localStorage.getItem('sg_' + k)) ?? d; } catch { return d; } },
    set(k, v) { localStorage.setItem('sg_' + k, JSON.stringify(v)); }
  };
  const LANG = { en: 'en-US', th: 'th-TH', zh: 'zh-CN' };
  const SECONDS = { choice: 35, tf: 25, number: 55, write: 80, match: 90, read: 30 };
  const ROUND_MIN = 15 * 60, ROUND_MAX = 19 * 60, MAX_Q = 20;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const plain = (h, bl = '___') => String(h)
    .replace(/<span class="blank"><\/span>/g, ` ${bl} `)
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ').trim();

  /* ---------- sound + speech ---------- */
  let actx;
  function tone(freqs, dur = 0.12) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      freqs.forEach((f, i) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0.18, actx.currentTime + i * dur);
        g.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + (i + 1) * dur + 0.1);
        o.connect(g); g.connect(actx.destination);
        o.start(actx.currentTime + i * dur); o.stop(actx.currentTime + (i + 1) * dur + 0.1);
      });
    } catch (e) { /* no audio */ }
  }
  const good = () => tone([660, 880, 1320]);
  const bad = () => tone([330, 247], 0.18);

  function speak(text, lang) {
    if (!('speechSynthesis' in window) || !text) return;
    speechSynthesis.cancel();
    const bl = lang === 'th' ? ' จุด จุด จุด ' : lang === 'zh' ? ' 什么 ' : ' blank ';
    const u = new SpeechSynthesisUtterance(text.replace(/_+/g, bl));
    u.lang = LANG[lang] || 'th-TH';
    const v = speechSynthesis.getVoices().find(v => v.lang.replace('_', '-').startsWith(u.lang.slice(0, 2)));
    if (v) u.voice = v;
    u.rate = lang === 'th' ? 0.9 : 0.8;
    speechSynthesis.speak(u);
  }

  function confetti() {
    const box = document.getElementById('confetti');
    const em = ['⭐', '🌟', '🎉', '✨', '🎈'];
    for (let i = 0; i < 24; i++) {
      const s = document.createElement('span');
      s.textContent = SG.pick(em);
      s.style.left = Math.random() * 100 + 'vw';
      s.style.animationDelay = Math.random() * 0.6 + 's';
      s.style.fontSize = 24 + Math.random() * 30 + 'px';
      box.appendChild(s);
      setTimeout(() => s.remove(), 2600);
    }
  }

  /* ---------- round building ---------- */
  function buildRound(subj) {
    const pool = subj.pool();
    const seen = new Set(LS.get('seen_' + subj.id, []));
    let fresh = pool.filter(q => !seen.has(q.id));
    if (fresh.length < 12) {            // bank used up: start over, keep only last round's items out
      const last = new Set(LS.get('last_' + subj.id, []));
      LS.set('seen_' + subj.id, []);
      fresh = pool.filter(q => !last.has(q.id));
      if (fresh.length < 8) fresh = pool;
    }
    // weight topics the child got wrong before
    const wrongTopics = LS.get('wrong_' + subj.id, {});
    const byTopic = {};
    SG.shuffle(fresh).forEach(q => (byTopic[q.topic] = byTopic[q.topic] || []).push(q));
    const topics = SG.shuffle(Object.keys(byTopic))
      .sort((a, b) => (wrongTopics[b] || 0) - (wrongTopics[a] || 0));
    const chosen = []; let secs = 0, i = 0;
    while (secs < ROUND_MIN && chosen.length < MAX_Q) {
      const t = topics[i % topics.length]; i++;
      const q = byTopic[t].shift();
      if (q) { chosen.push(q); secs += q.secs || SECONDS[q.type] || 40; }
      if (topics.every(t2 => !byTopic[t2].length)) break;
      if (secs > ROUND_MAX) break;
    }
    return { subj, qs: chosen, idx: 0, results: [], secs };
  }

  /* ---------- screens ---------- */
  const DAY = { '2026-12-14': 'จันทร์ 14 ธ.ค.', '2026-12-17': 'พฤหัสฯ 17 ธ.ค.', '2026-12-21': 'จันทร์ 21 ธ.ค.' };

  function home() {
    const stars = LS.get('stars', {});
    const total = Object.values(stars).reduce((a, b) => a + b, 0);
    const groups = {};
    SG.subjects.forEach(s => (groups[s.exam] = groups[s.exam] || []).push(s));
    const kid = LS.get('name', '');
    if (!kid) return askName();
    let h = `<header class="top"><button class="hello" id="rename" title="เปลี่ยนชื่อ">สวัสดีจ้า ${esc(kid)}! 👋</button>
      <div class="starbox">⭐ ${total}</div></header>
      <h1 class="title">วันนี้ฝึกวิชาอะไรดี?</h1>`;
    Object.keys(groups).sort().forEach(d => {
      h += `<h2 class="day">📅 สอบ${DAY[d] || d}</h2><div class="grid">`;
      groups[d].forEach(s => {
        h += `<button class="card" style="--c:${s.color}" data-s="${s.id}">
          <div class="icon">${s.icon}</div><div class="nm">${s.name}</div>
          <div class="st">⭐ ${stars[s.id] || 0}</div></button>`;
      });
      h += '</div>';
    });
    h += `<button class="parent-link" id="parent">👨‍👩‍👦 สำหรับผู้ปกครอง</button>`;
    $app.innerHTML = h;
    $app.querySelectorAll('.card').forEach(b => b.onclick = () => {
      const s = SG.subjects.find(x => x.id === b.dataset.s);
      startRound(s);
    });
    document.getElementById('parent').onclick = parent;
    document.getElementById('rename').onclick = askName;
  }

  /* First-run name box. The name stays on this device only (localStorage). */
  function askName() {
    const cur = LS.get('name', '');
    $app.innerHTML = `<div class="namebox"><div class="big">👋</div><h1>หนูชื่ออะไรจ๊ะ?</h1>
      <p>What's your name?</p>
      <input id="nm" maxlength="20" autocomplete="off" autocapitalize="words" value="${esc(cur)}" placeholder="พิมพ์ชื่อเล่น">
      <button id="ok" class="next">เริ่มเลย ➜</button></div>`;
    const inp = document.getElementById('nm');
    const save = () => { const v = inp.value.trim(); if (!v) { inp.focus(); return; } LS.set('name', v); home(); };
    document.getElementById('ok').onclick = save;
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') save(); });
    setTimeout(() => inp.focus(), 100);
  }

  let R = null;
  function startRound(s) {
    R = buildRound(s);
    LS.set('last_' + s.id, R.qs.map(q => q.id));
    showQ();
  }

  function header() {
    const n = R.qs.length, k = R.idx;
    return `<header class="qtop"><button class="home-btn" id="quit">🏠</button>
      <div class="bar"><div style="width:${(k / n) * 100}%"></div></div>
      <div class="count">${k + 1}/${n}</div></header>`;
  }

  function showQ() {
    const q = R.qs[R.idx];
    const lang = q.lang || R.subj.lang;
    let body = `<div class="q ${lang}">`;
    if (q.say !== false) body += `<button class="speak" id="say">🔊</button>`;
    body += `<div class="topic">${esc(q.topicName || q.topic)}</div>`;
    body += `<div class="prompt">${q.prompt}</div>`;
    if (q.pic) body += `<div class="pic">${q.pic}</div>`;
    body += `<div id="ans"></div><div id="fb"></div></div>`;
    $app.innerHTML = header() + body;
    document.getElementById('quit').onclick = () => { if (confirm('ออกจากรอบนี้?')) home(); };
    const sayText = q.say || plain(q.prompt, '___');
    const sb = document.getElementById('say'); if (sb) sb.onclick = () => speak(sayText, q.sayLang || lang);
    if (R.subj.autoSpeak || q.listen) setTimeout(() => speak(sayText, q.sayLang || lang), 300);
    ({ choice: renderChoice, tf: renderChoice, number: renderNumber, write: renderWrite, match: renderMatch, read: renderRead })[q.type](q);
  }

  function finish(q, ok, given) {
    R.results.push({ q, ok, given });
    const wrong = LS.get('wrong_' + R.subj.id, {});
    const log = LS.get('log', []);
    if (!ok) {
      wrong[q.topic] = (wrong[q.topic] || 0) + 1;
      log.unshift({ s: R.subj.id, t: q.topicName || q.topic, p: plain(q.prompt).slice(0, 120), a: String(q.show || q.answer), g: String(given ?? ''), d: Date.now() });
    } else if (wrong[q.topic]) wrong[q.topic] = Math.max(0, wrong[q.topic] - 0.5);
    LS.set('wrong_' + R.subj.id, wrong); LS.set('log', log.slice(0, 300));
    const seen = LS.get('seen_' + R.subj.id, []); seen.push(q.id); LS.set('seen_' + R.subj.id, seen.slice(-2000));

    const fb = document.getElementById('fb');
    const ansTxt = q.show || q.answer;
    fb.innerHTML = ok
      ? `<div class="fb ok">${SG.pick(['เก่งมาก!', 'ถูกต้อง!', 'สุดยอด!', 'Great job!', 'Excellent!'])} ⭐</div>`
      : `<div class="fb no">ไม่เป็นไรนะ 💪 คำตอบคือ <b>${esc(ansTxt)}</b>${q.explain ? `<div class="ex">${q.explain}</div>` : ''}</div>`;
    fb.innerHTML += `<button class="next" id="next">${R.idx + 1 < R.qs.length ? 'ข้อต่อไป ➜' : 'ดูผล 🏆'}</button>`;
    ok ? (good(), confetti()) : bad();
    document.getElementById('next').onclick = () => { R.idx++; R.idx < R.qs.length ? showQ() : results(); };
    fb.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }

  function renderChoice(q) {
    const opts = q.type === 'tf' ? ['True', 'False'] : q.choices;
    const box = document.getElementById('ans');
    box.className = 'choices' + (opts.some(o => String(o).length > 14) ? ' long' : '');
    box.innerHTML = opts.map((o, i) => `<button class="opt" data-i="${i}">${q.optHTML ? o : esc(o)}</button>`).join('');
    box.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      if (box.dataset.done) return; box.dataset.done = 1;
      const val = opts[b.dataset.i];
      const ok = String(val) === String(q.answer);
      b.classList.add(ok ? 'right' : 'wrong');
      if (!ok) box.querySelectorAll('.opt').forEach(x => { if (String(opts[x.dataset.i]) === String(q.answer)) x.classList.add('right'); });
      finish(q, ok, q.optHTML ? '' : val);
    });
  }

  function renderNumber(q) {
    const box = document.getElementById('ans');
    box.innerHTML = `<div class="numshow" id="ns">&nbsp;</div><div class="pad">
      ${[1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0, '✔'].map(k => `<button class="key${k === '✔' ? ' ok' : ''}">${k}</button>`).join('')}</div>`;
    let v = '';
    const ns = document.getElementById('ns');
    box.querySelectorAll('.key').forEach(b => b.onclick = () => {
      if (box.dataset.done) return;
      const k = b.textContent;
      if (k === '⌫') v = v.slice(0, -1);
      else if (k === '✔') { if (!v) return; box.dataset.done = 1; finish(q, Number(v) === Number(q.answer), v); return; }
      else if (v.length < 4) v += k;
      ns.innerHTML = v || '&nbsp;';
    });
  }

  /* Handwriting with Apple Pencil: pen input preferred, finger works if no pen used yet. */
  function renderWrite(q) {
    const box = document.getElementById('ans');
    box.innerHTML = `<div class="padwrap ${q.lines || 'line'}"><canvas id="cv"></canvas>
      ${q.guide ? `<div class="guide">${esc(q.guide)}</div>` : ''}</div>
      <div class="wbtns"><button id="clr">🧽 ลบ</button><button id="done" class="ok">✔ เสร็จแล้ว</button></div>`;
    const cv = document.getElementById('cv'), wrap = cv.parentElement;
    const dpr = window.devicePixelRatio || 1;
    const size = () => { cv.width = wrap.clientWidth * dpr; cv.height = wrap.clientHeight * dpr; };
    size();
    const ctx = cv.getContext('2d');
    let drawing = false, penSeen = LS.get('penSeen', false), last = null;
    cv.style.touchAction = 'none';
    const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * dpr, (e.clientY - r.top) * dpr]; };
    cv.addEventListener('pointerdown', e => {
      if (e.pointerType === 'pen' && !penSeen) { penSeen = true; LS.set('penSeen', true); }
      if (penSeen && e.pointerType === 'touch') return;      // palm rejection
      drawing = true; last = pos(e); cv.setPointerCapture(e.pointerId);
    });
    cv.addEventListener('pointermove', e => {
      if (!drawing) return;
      const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      evs.forEach(ev => {
        const p = pos(ev);
        ctx.strokeStyle = '#1d3557'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.lineWidth = (ev.pointerType === 'pen' ? 2 + (ev.pressure || 0.5) * 5 : 5) * dpr;
        ctx.beginPath(); ctx.moveTo(last[0], last[1]); ctx.lineTo(p[0], p[1]); ctx.stroke();
        last = p;
      });
    });
    ['pointerup', 'pointercancel'].forEach(t => cv.addEventListener(t, () => drawing = false));
    document.getElementById('clr').onclick = () => ctx.clearRect(0, 0, cv.width, cv.height);
    document.getElementById('done').onclick = () => {
      if (box.dataset.done) return; box.dataset.done = 1;
      const ex = document.createElement('div');
      ex.className = 'selfcheck';
      ex.innerHTML = `<div class="model">คำตอบ: <b>${esc(q.answer)}</b></div>
        <div>เขียนเหมือนไหม?</div><button class="yes">✓ ถูก</button><button class="nope">✗ ยังไม่ถูก</button>`;
      box.appendChild(ex);
      if (q.answerSay) speak(q.answerSay, q.answerLang || q.lang || R.subj.lang);
      ex.querySelector('.yes').onclick = () => { ex.remove(); finish(q, true); };
      ex.querySelector('.nope').onclick = () => { ex.remove(); finish(q, false, '(เขียน)'); };
    };
  }

  /* Reading aloud: child reads, can listen to the model, then a grown-up or the child marks it. */
  function renderRead(q) {
    document.querySelector('.prompt').classList.add('readtext');
    const box = document.getElementById('ans');
    box.innerHTML = `<div class="selfcheck"><div>อ่านออกเสียงให้คุณพ่อคุณแม่ฟัง แล้วกด 🔊 ฟังเทียบ</div>
      <button class="yes">✓ อ่านได้คล่อง</button><button class="nope">✗ ยังไม่คล่อง</button></div>`;
    box.querySelector('.yes').onclick = () => { if (box.dataset.done) return; box.dataset.done = 1; finish(q, true); };
    box.querySelector('.nope').onclick = () => { if (box.dataset.done) return; box.dataset.done = 1; finish(q, false, '(อ่าน)'); };
    q.show = q.show || q.prompt;
  }

  function renderMatch(q) {
    const box = document.getElementById('ans');
    const left = q.pairs.map((p, i) => ({ t: p[0], i })), right = SG.shuffle(q.pairs.map((p, i) => ({ t: p[1], i })));
    box.innerHTML = `<div class="match"><div class="col">${left.map(l => `<button class="m L" data-i="${l.i}">${l.t}</button>`).join('')}</div>
      <div class="col">${right.map(r => `<button class="m R" data-i="${r.i}">${r.t}</button>`).join('')}</div></div>`;
    let sel = null, errors = 0, done = 0;
    box.querySelectorAll('.m').forEach(b => b.onclick = () => {
      if (b.classList.contains('paired') || box.dataset.done) return;
      if (b.classList.contains('L')) { box.querySelectorAll('.L').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = b; if (q.sayLeft) speak(b.textContent, q.sayLeft); return; }
      if (!sel) return;
      if (sel.dataset.i === b.dataset.i) {
        sel.classList.remove('sel'); sel.classList.add('paired'); b.classList.add('paired');
        const hue = 40 * done; sel.style.background = b.style.background = `hsl(${hue + 100},70%,80%)`;
        done++; tone([700], 0.08); sel = null;
        if (done === q.pairs.length) { box.dataset.done = 1; finish(q, errors === 0, errors ? `ผิด ${errors} ครั้ง` : ''); }
      } else { errors++; b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); bad(); }
    });
    q.show = q.show || 'จับคู่ให้ถูกทุกคู่';
  }

  function results() {
    const n = R.results.length, k = R.results.filter(r => r.ok).length;
    const stars = LS.get('stars', {}); stars[R.subj.id] = (stars[R.subj.id] || 0) + k; LS.set('stars', stars);
    const hist = LS.get('hist', []); hist.unshift({ s: R.subj.id, k, n, d: Date.now() }); LS.set('hist', hist.slice(0, 200));
    const pct = k / n;
    const face = pct >= 0.9 ? '🏆' : pct >= 0.7 ? '🥳' : pct >= 0.5 ? '😊' : '💪';
    let h = `<div class="result"><div class="big">${face}</div>
      <h1>ได้ ${k} จาก ${n} ข้อ</h1><div class="stars">${'⭐'.repeat(k)}</div>
      <p>${pct >= 0.9 ? 'เก่งที่สุดเลย!' : pct >= 0.7 ? 'เก่งมาก! ฝึกอีกนิดนะ' : 'ฝึกอีกรอบ จะเก่งขึ้นแน่นอน!'}</p>`;
    const wrong = R.results.filter(r => !r.ok);
    if (wrong.length) {
      h += `<h3>ข้อที่ควรทบทวน</h3><ul class="review">` + wrong.map(r =>
        `<li><span class="rt">${esc(r.q.topicName || r.q.topic)}</span> ${esc(plain(r.q.prompt).slice(0, 90))} → <b>${esc(r.q.show || r.q.answer)}</b></li>`).join('') + '</ul>';
    }
    h += `<div class="rbtns"><button id="again" class="ok">🔁 เล่นอีกรอบ (ข้อใหม่)</button><button id="gohome">🏠 หน้าแรก</button></div></div>`;
    $app.innerHTML = h;
    if (pct >= 0.7) { confetti(); setTimeout(confetti, 700); }
    document.getElementById('again').onclick = () => startRound(R.subj);
    document.getElementById('gohome').onclick = home;
  }

  function parent() {
    const hist = LS.get('hist', []), log = LS.get('log', []);
    const name = id => (SG.subjects.find(s => s.id === id) || { name: id }).name;
    let h = `<header class="qtop"><button class="home-btn" id="back">🏠</button><h2>สำหรับผู้ปกครอง</h2></header><div class="parentp">`;
    h += '<h3>หัวข้อที่ผิดบ่อย</h3><table><tr><th>วิชา</th><th>หัวข้อ</th><th>ผิด (ครั้ง)</th></tr>';
    const rows = [];
    SG.subjects.forEach(s => {
      const w = LS.get('wrong_' + s.id, {});
      const all = {}; log.filter(l => l.s === s.id).forEach(l => all[l.t] = (all[l.t] || 0) + 1);
      Object.entries(all).forEach(([t, c]) => rows.push([s.name, t, c]));
      void w;
    });
    rows.sort((a, b) => b[2] - a[2]).slice(0, 25).forEach(r => h += `<tr><td>${r[0]}</td><td>${esc(r[1])}</td><td>${r[2]}</td></tr>`);
    if (!rows.length) h += '<tr><td colspan="3">ยังไม่มีข้อมูล</td></tr>';
    h += '</table><h3>รอบที่ทำล่าสุด</h3><table><tr><th>วันเวลา</th><th>วิชา</th><th>คะแนน</th></tr>';
    hist.slice(0, 30).forEach(x => h += `<tr><td>${new Date(x.d).toLocaleString('th-TH', { dateStyle: 'short', timeStyle: 'short' })}</td><td>${name(x.s)}</td><td>${x.k}/${x.n}</td></tr>`);
    h += '</table><h3>ข้อที่ผิดล่าสุด</h3><ul class="review">';
    log.slice(0, 40).forEach(l => h += `<li><span class="rt">${name(l.s)} · ${esc(l.t)}</span> ${esc(l.p)} → ตอบ <i>${esc(l.g)}</i>, ที่ถูก <b>${esc(l.a)}</b></li>`);
    h += `</ul><button id="reset" class="danger">ลบประวัติทั้งหมด</button></div>`;
    $app.innerHTML = h;
    document.getElementById('back').onclick = home;
    document.getElementById('reset').onclick = () => {
      if (confirm('ลบดาวและประวัติทั้งหมดในเครื่องนี้?')) { Object.keys(localStorage).filter(k => k.startsWith('sg_')).forEach(k => localStorage.removeItem(k)); home(); }
    };
  }

  if ('speechSynthesis' in window) speechSynthesis.getVoices();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  home();
})();
