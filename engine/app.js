/* SG Exam Prep – main app. Plain JS, no build step, works offline as a PWA. */
(function () {
  const $app = document.getElementById('app');
  const LS = {
    get(k, d) { try { return JSON.parse(localStorage.getItem('sg_' + k)) ?? d; } catch { return d; } },
    set(k, v) { localStorage.setItem('sg_' + k, JSON.stringify(v)); }
  };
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

  const speechSettings = () => LS.get('speech', {});
  const speak = (text, lang, report) => SGSpeech.play(text, lang, speechSettings(), report);
  const speechStatus = {
    starting: 'กำลังเตรียมเสียง…', playing: 'กำลังเล่นเสียง', ended: 'ฟังซ้ำได้',
    stopped: 'หยุดเสียงแล้ว', unavailable: 'ยังไม่มีเสียงภาษานี้ในเครื่อง', failed: 'เล่นเสียงไม่ได้'
  };

  let confettiTimer;
  function stopConfetti() {
    clearTimeout(confettiTimer);
    document.getElementById('confetti').replaceChildren();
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
    const resetSeen = fresh.length < 12;
    if (resetSeen) {                     // bank used up: start over, except for the last round
      const last = new Set(LS.get('last_' + subj.id, []));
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
    return { subj, qs: chosen, idx: 0, results: [], skipped: 0, resetSeen, secs };
  }

  /* ---------- screens ---------- */
  const DAY = { '2026-12-14': 'จันทร์ 14 ธ.ค.', '2026-12-17': 'พฤหัสฯ 17 ธ.ค.', '2026-12-21': 'จันทร์ 21 ธ.ค.' };
  const bangkokDate = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Bangkok', year: 'numeric', month: '2-digit', day: '2-digit'
  });
  let leaveScreen, R = null, homeDate;

  function clearScreen() {
    SGSpeech.stop();
    stopConfetti();
    leaveScreen?.();
    leaveScreen = undefined;
    window.scrollTo(0, 0);
  }

  function todayInBangkok() {
    const parts = Object.fromEntries(bangkokDate.formatToParts(new Date()).map(p => [p.type, p.value]));
    return `${parts.year}-${parts.month}-${parts.day}`;
  }

  function home() {
    clearScreen();
    SGOffline.setRoundActive(false);
    R = null;
    const stars = LS.get('stars', {});
    const total = Object.values(stars).reduce((a, b) => a + b, 0);
    const groups = {};
    SG.subjects.forEach(s => (groups[s.exam] = groups[s.exam] || []).push(s));
    const kid = LS.get('name', '');
    if (!kid) return askName();
    let h = `<header class="top"><button class="hello" id="rename" title="เปลี่ยนชื่อ">สวัสดีจ้า ${esc(kid)}! 👋</button>
      <div class="starbox">⭐ ${total}</div></header>
      <h1 class="title">วันนี้ฝึกวิชาอะไรดี?</h1>`;
    homeDate = todayInBangkok();
    const days = Object.keys(groups).sort();
    const group = d => `<h2 class="day">📅 สอบ${DAY[d] || d}</h2><div class="grid">
      ${groups[d].map(s => `<button class="card" style="--c:${s.color}" data-s="${s.id}">
          <div class="icon">${s.icon}</div><div class="nm">${s.name}</div>
          <div class="st">⭐ ${stars[s.id] || 0}</div></button>`).join('')}</div>`;
    h += days.filter(d => d >= homeDate).map(group).join('');
    const past = days.filter(d => d < homeDate);
    if (past.length) {
      h += `<details class="past-exams"><summary>วิชาที่สอบไปแล้ว</summary>${past.map(group).join('')}</details>`;
    }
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
    clearScreen();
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

  function startRound(s) {
    if (SGOffline.applying()) return;
    R = buildRound(s);
    if (!R.qs.length) return results();
    SGOffline.setRoundActive(true);
    showQ();
  }

  function header() {
    const n = R.qs.length, k = R.idx;
    return `<header class="qtop"><button class="home-btn" id="quit">🏠</button>
      <div class="bar"><div style="width:${(k / n) * 100}%"></div></div>
      <div class="count">${k + 1}/${n}</div></header>`;
  }

  function showQ() {
    clearScreen();
    const q = R.qs[R.idx];
    const lang = q.lang || R.subj.lang;
    let body = `<div class="q ${lang}">`;
    if (!q.listen && q.say !== false) body += `<button class="speak" id="say" aria-label="ฟังโจทย์">🔊</button>`;
    body += `<div class="topic">${esc(q.topicName || q.topic)}</div>`;
    body += `<div class="prompt">${q.prompt}</div>`;
    if (q.listen) body += `<div id="listen" class="listen-controls">
      <button id="say" type="button">▶ กดเพื่อฟัง</button>
      <button id="stop-speech" type="button" hidden>■ หยุด</button>
      <p id="speech-status" role="status"></p>
      <button id="listen-help" class="listen-help" type="button" hidden>ไม่ได้ยินเสียง?</button>
      <div id="listen-fallback" hidden>
        <button id="parent-read" type="button">ให้ผู้ปกครองอ่าน</button>
        <button id="skip-listening" type="button">ข้ามข้อนี้</button>
        <p id="parent-script" class="parent-script" hidden></p>
      </div>
    </div>`;
    if (q.pic) body += `<div class="pic">${q.pic}</div>`;
    body += `<div id="ans"></div><div id="fb"></div></div>`;
    $app.innerHTML = header() + body;
    document.getElementById('quit').onclick = () => {
      SGSpeech.stop();
      if (confirm('ออกจากรอบนี้?')) home();
    };
    ({ choice: renderChoice, tf: renderChoice, number: renderNumber, write: renderWrite, match: renderMatch, read: renderRead })[q.type](q);
    const sayText = q.say || plain(q.prompt, '___');
    const sayLang = q.sayLang || lang;
    if (q.listen) bindListening(sayText, sayLang);
    else {
      const button = document.getElementById('say');
      if (button) button.onclick = () => speak(sayText, sayLang);
    }
    window.scrollTo(0, 0);
  }

  function bindListening(text, lang) {
    const play = document.getElementById('say');
    const stop = document.getElementById('stop-speech');
    const status = document.getElementById('speech-status');
    const help = document.getElementById('listen-help');
    const fallback = document.getElementById('listen-fallback');
    const script = document.getElementById('parent-script');
    const reveal = document.getElementById('parent-read');
    const showFallback = () => { help.hidden = true; fallback.hidden = false; };
    play.onclick = () => {
      fallback.hidden = true;
      script.hidden = true;
      script.textContent = '';
      reveal.textContent = 'ให้ผู้ปกครองอ่าน';
      help.hidden = true;
      speak(text, lang, state => {
        const playing = state === 'starting' || state === 'playing';
        const failed = state === 'failed' || state === 'unavailable';
        play.hidden = playing;
        stop.hidden = !playing;
        status.textContent = speechStatus[state];
        if (playing) return;
        play.textContent = failed ? '▶ ลองฟังอีกครั้ง' : '↻ ฟังอีกครั้ง';
        if (failed) showFallback();
        else help.hidden = false;
      });
    };
    stop.onclick = SGSpeech.stop;
    help.onclick = showFallback;
    reveal.onclick = () => {
      if (!script.hidden) {
        script.hidden = true;
        script.textContent = '';
        reveal.textContent = 'ให้ผู้ปกครองอ่าน';
        return;
      }
      if (!confirm('สำหรับผู้ปกครอง เปิดข้อความเพื่ออ่านโจทย์ให้เด็กฟังหรือไม่?')) return;
      SGSpeech.stop();
      script.textContent = SGSpeech.script(text, lang);
      script.lang = lang === 'zh' ? 'zh-CN' : lang;
      script.hidden = false;
      reveal.textContent = 'ซ่อนข้อความ';
    };
    document.getElementById('skip-listening').onclick = () => {
      if (document.getElementById('ans').dataset.done) return;
      R.skipped++;
      nextQuestion();
    };
  }

  function nextQuestion() {
    R.idx++;
    if (R.idx < R.qs.length) showQ();
    else results();
  }

  function stopQuestionSpeech() {
    SGSpeech.stop();
    const listen = document.getElementById('listen');
    if (listen) listen.hidden = true;
    const speakButton = document.getElementById('say');
    if (speakButton) speakButton.hidden = true;
  }

  function finish(q, ok, given) {
    stopQuestionSpeech();
    if (R.resetSeen && R.results.length === 0) LS.set('seen_' + R.subj.id, []);
    R.results.push({ q, ok, given });
    LS.set('last_' + R.subj.id, R.results.map(r => r.q.id));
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
    document.getElementById('next').onclick = nextQuestion;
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

  function renderWrite(q) {
    const box = document.getElementById('ans');
    const long = q.lines === 'four' && String(q.answer).length >= 24 ? ' long-writing' : '';
    box.innerHTML = `<label class="writing-input">เขียนด้วย
        <select id="writing-mode">
          <option value="auto">ปากกาหรือนิ้ว</option>
          <option value="pen">ปากกา</option>
          <option value="finger">นิ้ว</option>
        </select>
      </label>
      <div class="padwrap ${q.lines || 'line'}${long}"><canvas id="cv" aria-label="พื้นที่เขียนคำตอบ"></canvas>
      ${q.guide ? `<div class="guide">${esc(q.guide)}</div>` : ''}</div>
      <div class="wbtns">
        <button id="undo">↶ ย้อนเส้น</button><button id="clr">ลบทั้งหมด</button>
        <button id="done" class="ok">✔ เสร็จแล้ว</button>
      </div>`;
    const pad = SGHandwriting(
      document.getElementById('cv'), document.getElementById('writing-mode'),
      document.getElementById('undo'), document.getElementById('clr'),
      LS.get('writingMode', 'auto'), mode => LS.set('writingMode', mode)
    );
    leaveScreen = pad.dispose;
    const done = document.getElementById('done');
    done.onclick = () => {
      if (box.dataset.done) return; box.dataset.done = 1;
      pad.lock();
      done.disabled = true;
      stopQuestionSpeech();
      const ex = document.createElement('div');
      ex.className = 'selfcheck';
      ex.innerHTML = `<div class="model">คำตอบ: <b>${esc(q.show || q.answer)}</b></div>
        ${q.answerSay ? '<button class="answer-audio">🔊 ฟังคำตอบ</button>' : ''}
        <div>เขียนเหมือนไหม?</div><button class="yes">✓ ถูก</button><button class="nope">✗ ยังไม่ถูก</button>`;
      box.appendChild(ex);
      const audio = ex.querySelector('.answer-audio');
      if (audio) audio.onclick = () => speak(q.answerSay, q.answerLang || q.lang || R.subj.lang);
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
      SGSpeech.stop();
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
    clearScreen();
    SGOffline.setRoundActive(false);
    const n = R.results.length, k = R.results.filter(r => r.ok).length;
    if (n) {
      const stars = LS.get('stars', {}); stars[R.subj.id] = (stars[R.subj.id] || 0) + k; LS.set('stars', stars);
      const hist = LS.get('hist', []); hist.unshift({ s: R.subj.id, k, n, d: Date.now() }); LS.set('hist', hist.slice(0, 200));
    }
    const pct = n ? k / n : 0;
    const face = pct >= 0.9 ? '🏆' : pct >= 0.7 ? '🥳' : pct >= 0.5 ? '😊' : '💪';
    let h = n ? `<div class="result"><div class="big">${face}</div>
      <h1>ได้ ${k} จาก ${n} ข้อ</h1><div class="stars">${'⭐'.repeat(k)}</div>
      <p>${pct >= 0.9 ? 'เก่งที่สุดเลย!' : pct >= 0.7 ? 'เก่งมาก! ฝึกอีกนิดนะ' : 'ฝึกอีกรอบ จะเก่งขึ้นแน่นอน!'}</p>`
      : '<div class="result"><h1>จบรอบแล้ว</h1><p>รอบนี้ยังไม่มีข้อที่นับคะแนน</p>';
    if (R.skipped) h += `<p>ข้าม ${R.skipped} ข้อ</p>`;
    const wrong = R.results.filter(r => !r.ok);
    if (wrong.length) {
      h += `<h3>ข้อที่ควรทบทวน</h3><ul class="review">` + wrong.map(r =>
        `<li><span class="rt">${esc(r.q.topicName || r.q.topic)}</span> ${esc(plain(r.q.prompt).slice(0, 90))} → <b>${esc(r.q.show || r.q.answer)}</b></li>`).join('') + '</ul>';
    }
    h += `<div class="rbtns"><button id="again" class="ok">🔁 เล่นอีกรอบ (ข้อใหม่)</button><button id="gohome">🏠 หน้าแรก</button></div></div>`;
    $app.innerHTML = h;
    if (pct >= 0.7) { confetti(); confettiTimer = setTimeout(confetti, 700); }
    document.getElementById('again').onclick = () => startRound(R.subj);
    document.getElementById('gohome').onclick = home;
  }

  function parent() {
    clearScreen();
    const hist = LS.get('hist', []), log = LS.get('log', []);
    const name = id => (SG.subjects.find(s => s.id === id) || { name: id }).name;
    let h = `<header class="qtop"><button class="home-btn" id="back">🏠</button><h2>สำหรับผู้ปกครอง</h2></header><div class="parentp">`;
    h += `<section class="parent-settings" aria-label="การตั้งค่า">
      <h3>การใช้งานออฟไลน์</h3><p id="offline-status" role="status"></p>
      <h3>เสียงในเครื่อง</h3>
      ${[['en', 'ภาษาอังกฤษ'], ['th', 'ภาษาไทย']].map(([lang, label]) => `
        <div class="voice-row">
          <label>${label} <select id="voice-${lang}"></select></label>
          <button id="test-${lang}" type="button">▶ ทดสอบเสียง</button>
          <span id="status-${lang}" role="status"></span>
        </div>`).join('')}
      <label>ความเร็ว <select id="speech-speed"><option value="normal">ปกติ</option><option value="slow">ช้า</option></select></label>
      <details class="parent-help">
        <summary>วิธีแก้ปัญหาบนแท็บเล็ต Android</summary>
        <dl>
          <dt>เปิดแอปออฟไลน์ไม่ได้</dt>
          <dd>เปิดแอปใน Chrome ขณะต่ออินเทอร์เน็ต แล้วรอให้หน้านี้แสดง <strong>พร้อมใช้งานออฟไลน์</strong> ก่อนลองปิดอินเทอร์เน็ต หากต้องการไอคอนบนหน้าจอหลัก ให้แตะเมนู <strong>⋮</strong> ใน Chrome แล้วเลือก <strong>ติดตั้ง</strong> หรือ <strong>เพิ่มลงในหน้าจอหลัก</strong>
            <a href="https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid&amp;hl=th" target="_blank" rel="noopener noreferrer">คู่มือติดตั้งเว็บแอปของ Chrome</a></dd>
          <dt>เขียนคำตอบไม่ได้</dt>
          <dd>ในข้อที่ให้เขียน แตะช่อง <strong>เขียนด้วย</strong> แล้วเลือก <strong>นิ้ว</strong> ลองลากนิ้วในช่องเขียนคำตอบ หากใช้ปากกาสไตลัส ให้เลือก <strong>ปากกาหรือนิ้ว</strong> ถ้าปากกาใช้ไม่ได้ ให้สลับกลับมาใช้นิ้ว</dd>
          <dt>ไม่ได้ยินเสียงในข้อฟัง</dt>
          <dd>แตะ <strong>ทดสอบเสียง</strong> ของภาษาอังกฤษและภาษาไทยด้านบน ถ้าปุ่มกดไม่ได้ ให้ค้นหา <strong>Text-to-speech output</strong> หรือ <strong>การอ่านออกเสียงข้อความ</strong> ในการตั้งค่า Android แล้วติดตั้งข้อมูลเสียงทั้งสองภาษา จากนั้นเปิด Chrome ใหม่แล้วลองทดสอบอีกครั้ง
            <a href="https://support.google.com/accessibility/android/answer/6006983?hl=th" target="_blank" rel="noopener noreferrer">คู่มือตั้งค่าเสียงของ Android</a>
            <p>ถ้ายังไม่ได้ยินเสียง ให้แตะ <strong>ไม่ได้ยินเสียง?</strong> ในข้อฟังถ้ามี แล้วเลือก <strong>ให้ผู้ปกครองอ่าน</strong> หรือ <strong>ข้ามข้อนี้</strong> ได้โดยไม่เสียคะแนน</p>
          </dd>
        </dl>
      </details>
      <details class="parent-help">
        <summary>วิธีแก้ปัญหาบน iPad</summary>
        <dl>
          <dt>เปิดแอปออฟไลน์ไม่ได้</dt>
          <dd>เปิดแอปใน Safari ขณะต่ออินเทอร์เน็ต หากต้องการไอคอนบนหน้าจอโฮม ให้แตะ <strong>แชร์</strong> แล้วเลือก <strong>เพิ่มไปยังหน้าจอโฮม</strong> (อาจอยู่ในเมนู <strong>ดูเพิ่มเติม</strong>) ถ้ามีตัวเลือก <strong>เปิดเป็นแอปหน้าเว็บ</strong> ให้เปิดไว้ก่อนแตะ <strong>เพิ่ม</strong>
            <p>ถ้าเพิ่มไอคอนแล้ว ให้เปิดแอปจากไอคอนนั้น แตะ <strong>อัปเดตตอนนี้</strong> หากมีปุ่มนี้ แล้วเข้า <strong>สำหรับผู้ปกครอง</strong> เพื่อเช็กว่าขึ้น <strong>พร้อมใช้งานออฟไลน์</strong> ก่อนปิดอินเทอร์เน็ต</p>
            <a href="https://support.apple.com/th-th/guide/ipad/ipad8f1f7a29/ipados" target="_blank" rel="noopener noreferrer">คู่มือเพิ่มเว็บแอปบน iPad</a></dd>
          <dt>เขียนด้วย Apple Pencil ไม่ได้</dt>
          <dd>ในข้อที่ให้เขียน แตะช่อง <strong>เขียนด้วย</strong> แล้วเลือก <strong>ปากกาหรือนิ้ว</strong> ลองเขียนด้วย Apple Pencil ในช่องคำตอบ ถ้ายังเขียนไม่ได้ ให้เลือก <strong>นิ้ว</strong> เพื่อทำข้อต่อได้เลย</dd>
          <dt>ไม่ได้ยินเสียงในข้อฟัง</dt>
          <dd>แตะ <strong>ทดสอบเสียง</strong> ของภาษาอังกฤษและภาษาไทยด้านบน ถ้าปุ่มกดไม่ได้ ให้ไปที่ <strong>การตั้งค่า → การช่วยการเข้าถึง → อ่านและพูด → เสียง</strong> ใน iPadOS บางรุ่น เมนู <strong>อ่านและพูด</strong> ใช้ชื่อ <strong>การอ่านเนื้อหา</strong> เลือกเสียงภาษาอังกฤษและภาษาไทย แล้วดาวน์โหลดหากมีปุ่มให้ดาวน์โหลด จากนั้นเปิดแอปใหม่แล้วลองทดสอบอีกครั้ง
            <a href="https://support.apple.com/th-th/guide/ipad/ipad9a247097/ipados" target="_blank" rel="noopener noreferrer">คู่มือตั้งค่าเสียงของ iPad</a>
            <p>ถ้ายังไม่ได้ยินเสียง ให้แตะ <strong>ไม่ได้ยินเสียง?</strong> ในข้อฟังถ้ามี แล้วเลือก <strong>ให้ผู้ปกครองอ่าน</strong> หรือ <strong>ข้ามข้อนี้</strong> ได้โดยไม่เสียคะแนน</p>
          </dd>
        </dl>
      </details>
    </section>`;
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
    SGOffline.render();
    SGOffline.checkStatus();
    bindVoiceSettings();
    document.getElementById('back').onclick = home;
    document.getElementById('reset').onclick = () => {
      if (confirm('ลบดาวและประวัติทั้งหมดในเครื่องนี้?')) { Object.keys(localStorage).filter(k => k.startsWith('sg_')).forEach(k => localStorage.removeItem(k)); home(); }
    };
  }

  function bindVoiceSettings() {
    const samples = { en: 'Listen carefully. What colour is the ball?', th: 'ฟังให้ดีนะ ลูกบอลสีอะไร' };
    const speed = document.getElementById('speech-speed');
    speed.value = speechSettings().slow ? 'slow' : 'normal';
    speed.onchange = () => {
      SGSpeech.stop();
      LS.set('speech', { ...speechSettings(), slow: speed.value === 'slow' });
    };
    for (const lang of Object.keys(samples)) {
      const select = document.getElementById('voice-' + lang);
      const test = document.getElementById('test-' + lang);
      const status = document.getElementById('status-' + lang);
      select.onchange = () => {
        SGSpeech.stop();
        const settings = speechSettings();
        LS.set('speech', { ...settings, voices: { ...settings.voices, [lang]: select.value } });
        status.textContent = 'พร้อมทดสอบเสียง';
      };
      test.onclick = () => {
        if (test.dataset.playing) return SGSpeech.stop();
        speak(samples[lang], lang, state => {
          const playing = state === 'starting' || state === 'playing';
          test.dataset.playing = playing ? 'true' : '';
          test.textContent = playing ? '■ หยุด' : '▶ ทดสอบเสียง';
          status.textContent = speechStatus[state];
        });
      };
    }
    const renderVoices = () => {
      for (const lang of Object.keys(samples)) {
        const select = document.getElementById('voice-' + lang);
        const voices = SGSpeech.voices(lang);
        const saved = speechSettings().voices?.[lang];
        select.replaceChildren(new Option('เลือกอัตโนมัติ', ''),
          ...voices.map(v => new Option(`${v.name} (${v.lang})`, v.voiceURI)));
        select.value = voices.some(v => v.voiceURI === saved) ? saved : '';
        select.disabled = !voices.length;
        document.getElementById('test-' + lang).disabled = !voices.length;
        document.getElementById('status-' + lang).textContent = voices.length ? 'มีเสียงในเครื่อง'
          : 'ยังไม่มีเสียงภาษานี้ในเครื่อง';
      }
    };
    renderVoices();
    leaveScreen = SGSpeech.onVoicesChanged(renderVoices);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && document.getElementById('parent') && homeDate !== todayInBangkok()) home();
  });
  home();
})();
