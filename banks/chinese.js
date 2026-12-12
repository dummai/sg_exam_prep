/* ภาษาจีน (จ11201) – midterm บทที่ 7 那是我弟弟 (family) and บทที่ 8 我吃面包 (food, 吃).
   Styles follow the class sheets: pinyin, Thai meaning, ✓/✗ translations, food circling,
   who-eats-what table, sentence meaning, dialogue matching. */
(function () {
  const { pick, options, shuffle, sample, rnd } = SG;
  const Q = [];
  const add = q => Q.push(Object.assign({ lang: 'th' }, q));

  const FAMILY = [['爸爸', 'bàba', 'คุณพ่อ', '👨'], ['妈妈', 'māma', 'คุณแม่', '👩'], ['哥哥', 'gēge', 'พี่ชาย', '👦'],
    ['姐姐', 'jiějie', 'พี่สาว', '👧'], ['弟弟', 'dìdi', 'น้องชาย', '👶🏻'], ['妹妹', 'mèimei', 'น้องสาว', '👧🏻']];
  const FOOD = [['面包', 'miànbāo', 'ขนมปัง', '🍞'], ['包子', 'bāozi', 'ซาลาเปา', '🥟'], ['面条', 'miàntiáo', 'บะหมี่', '🍜'],
    ['西瓜', 'xīguā', 'แตงโม', '🍉'], ['鸡蛋', 'jīdàn', 'ไข่ไก่', '🥚'], ['蛋糕', 'dàngāo', 'เค้ก', '🍰'], ['米饭', 'mǐfàn', 'ข้าวสวย', '🍚']];
  const OTHER = [['这', 'zhè', 'นี่', '👇'], ['那', 'nà', 'นั่น', '👉'], ['是', 'shì', 'คือ / เป็น', ''], ['谁', 'shéi', 'ใคร', '❓'],
    ['什么', 'shénme', 'อะไร', '❓'], ['吃', 'chī', 'กิน', '😋'], ['我', 'wǒ', 'ฉัน', '🙋'], ['你', 'nǐ', 'เธอ', '🫵'], ['他', 'tā', 'เขา', '🧑'],
    ['口', 'kǒu', 'ปาก', '👄'], ['女', 'nǚ', 'ผู้หญิง', '👩'], ['气球', 'qìqiú', 'ลูกโป่ง', '🎈'], ['橡皮', 'xiàngpí', 'ยางลบ', '🧽'], ['再见', 'zàijiàn', 'แล้วพบกันใหม่', '👋']];
  const ALL = FAMILY.concat(FOOD, OTHER);
  const NAMES = [['娜林', 'Nàlín', 'ณลิน'], ['泰坤', 'Tàikūn', 'แทนคุณ']];
  const zh = h => `<span class="zh big">${h}</span>`;

  function build() {
    ALL.forEach(([h, p, t, em]) => {
      add({ id: 'h2t' + h, topic: 'ความหมายคำศัพท์', type: 'choice', prompt: `${zh(h)}<br>แปลว่าอะไร?`, say: h, sayLang: 'zh', pic: '',
        choices: options(t, ALL.filter(x => x[0] !== h).map(x => x[2])), answer: t, explain: `${h} (${p}) = ${t} ${em}` });
      add({ id: 'h2p' + h, topic: 'พินอิน', type: 'choice', prompt: `${zh(h)}<br>อ่านว่าอะไร?`, say: false,
        choices: options(p, ALL.filter(x => x[0] !== h).map(x => x[1])), answer: p, explain: `${h} = ${p}` });
    });
    FAMILY.concat(FOOD).forEach(([h, p, t, em]) => {
      add({ id: 't2h' + h, topic: 'ความหมายคำศัพท์', type: 'choice', prompt: `${em} <b>${t}</b><br>ภาษาจีนคือข้อใด?`, say: t,
        choices: options(h, (FAMILY.some(f => f[0] === h) ? FAMILY : FOOD).map(x => x[0])), answer: h, optHTML: false });
      add({ id: 'lis' + h, topic: 'ฟังแล้วเลือก', type: 'choice', listen: true, prompt: '🎧 ฟังแล้วเลือกคำที่ได้ยิน', say: h, sayLang: 'zh',
        choices: options(h, (FAMILY.some(f => f[0] === h) ? FAMILY : FOOD).map(x => x[0])), answer: h, explain: `${h} (${p}) = ${t}` });
    });
    // ✓ / ✗ translation
    for (let i = 0; i < 8; i++) {
      const w = pick(FAMILY.concat(FOOD)), right = Math.random() < 0.5;
      const t = right ? w[2] : pick(FAMILY.concat(FOOD).filter(x => x !== w && (FAMILY.includes(w) ? FAMILY : FOOD).includes(x)))[2];
      add({ id: 'tf' + w[0] + t, topic: 'คำแปลถูกหรือผิด', type: 'choice', prompt: `${zh(w[0])} = <b>${t}</b><br>ถูกหรือผิด?`, say: false,
        choices: ['✓ ถูก', '✗ ผิด'], answer: right ? '✓ ถูก' : '✗ ผิด', explain: `${w[0]} = ${w[2]}` });
    }
    // is it food?
    const mix = shuffle(sample(FOOD, 3).concat(sample(FAMILY, 1)));
    const notFood = mix.find(x => FAMILY.includes(x));
    add({ id: 'nf' + mix.map(x => x[0]).join(), topic: 'อาหาร', type: 'choice', prompt: 'คำใด<b>ไม่ใช่</b>ชื่ออาหาร?', say: 'คำใดไม่ใช่ชื่ออาหาร',
      choices: mix.map(x => x[0]), answer: notFood[0], explain: `${notFood[0]} = ${notFood[2]}` });
    add({ id: 'fm' + rnd(1, 9999), topic: 'อาหาร', type: 'match', prompt: 'จับคู่คำศัพท์กับรูปภาพ', pairs: sample(FOOD, 4).map(f => [f[0], f[3] + ' ' + f[2]]), sayLeft: 'zh' });
    add({ id: 'fam' + rnd(1, 9999), topic: 'ครอบครัว', type: 'match', prompt: 'จับคู่คำศัพท์กับคำแปล', pairs: sample(FAMILY, 4).map(f => [f[0], f[2]]), sayLeft: 'zh' });
    // sentences: 这是我X / 那是我X
    FAMILY.forEach(([h, p, t, em]) => {
      const d = pick([['这', 'zhè', 'นี่'], ['那', 'nà', 'นั่น']]);
      const s = `${d[0]}是我${h}。`;
      add({ id: 'sen' + s, topic: 'ประโยค 这是 / 那是', type: 'choice', prompt: `${zh(s)}<br><small>${d[1]} shì wǒ ${p}</small><br>แปลว่าอะไร?`, say: s, sayLang: 'zh',
        choices: options(`${d[2]}คือ${t}ของฉัน`, FAMILY.filter(f => f[0] !== h).map(f => `${d[2]}คือ${f[2]}ของฉัน`).concat([`${d[2] === 'นี่' ? 'นั่น' : 'นี่'}คือ${t}ของฉัน`])),
        answer: `${d[2]}คือ${t}ของฉัน`, pic: em });
    });
    // X 吃 Y sentences
    for (let i = 0; i < 10; i++) {
      const who = pick(FAMILY.concat(NAMES.map(n => [n[0], n[1], n[2], '🧒']))), f = pick(FOOD);
      const s = `${who[0]}吃${f[0]}。`;
      const right = `${who[2]}กิน${f[2]}`;
      add({ id: 'chi' + s, topic: 'ประโยค 吃', type: 'choice', prompt: `${zh(s)}<br>แปลว่าอะไร?`, say: s, sayLang: 'zh',
        choices: options(right, [`${who[2]}กิน${pick(FOOD.filter(x => x !== f))[2]}`, `${pick(FAMILY.filter(x => x !== who))[2]}กิน${f[2]}`]), answer: right });
    }
    // who-eats-what table, true/false like the class sheet
    for (let i = 0; i < 4; i++) {
      const people = sample(FAMILY, 3), foods = sample(FOOD, 3);
      const table = `<table class="ztab"><tr>${people.map(p => `<th>${p[3]}<br>${p[0]}</th>`).join('')}</tr><tr>${foods.map(f => `<td>${f[3]}</td>`).join('')}</tr></table>`;
      const k = rnd(0, 2), right = Math.random() < 0.5;
      const food = right ? foods[k] : foods[(k + 1) % 3];
      const s = `${people[k][0]}吃${food[0]}。`;
      add({ id: 'tab' + people.map(p => p[0]).join() + foods.map(f => f[0]).join() + k, topic: 'ตารางใครกินอะไร', type: 'choice', pic: table,
        prompt: `ดูตาราง แล้วตอบว่า ${zh(s)} ถูกหรือผิด?`, say: s, sayLang: 'zh', choices: ['✓ ถูก', '✗ ผิด'], answer: right ? '✓ ถูก' : '✗ ผิด',
        explain: `${people[k][0]} (${people[k][2]}) กิน ${foods[k][0]} (${foods[k][2]})` });
    }
    // dialogue
    const DIA = [['那是谁？', '那是妹妹。'], ['他吃什么？', '他吃米饭。'], ['泰坤吃什么？', '泰坤吃蛋糕。'], ['你吃什么？', '我吃鸡蛋。'],
      ['这是谁？', '这是我爸爸。'], ['那是什么？', '那是西瓜。'], ['谁是你哥哥？', '他是我哥哥。']];
    DIA.forEach(([a, b]) => add({ id: 'dia' + a, topic: 'บทสนทนา', type: 'choice', prompt: `${zh(a)}<br>ตอบว่าอะไร?`, say: a, sayLang: 'zh',
      choices: options(b, DIA.map(d => d[1])), answer: b, explain: '谁 = ใคร · 什么 = อะไร' }));
    add({ id: 'qw1', topic: 'บทสนทนา', type: 'choice', prompt: `${zh('这是谁？')}<br>แปลว่าอะไร?`, say: '这是谁？', sayLang: 'zh', choices: ['นี่คือใคร', 'นั่นคืออะไร', 'นี่คืออะไร'], answer: 'นี่คือใคร' });
    add({ id: 'qw2', topic: 'บทสนทนา', type: 'choice', prompt: `${zh('那是什么？')}<br>แปลว่าอะไร?`, say: '那是什么？', sayLang: 'zh', choices: ['นั่นคืออะไร', 'นั่นคือใคร', 'นี่คืออะไร'], answer: 'นั่นคืออะไร' });
    // tracing characters with Apple Pencil
    ['吃', '口', '女', '爸爸', '妈妈', '我'].forEach(h => {
      const w = ALL.find(x => x[0] === h);
      add({ id: 'tr' + h, topic: 'คัดตัวอักษรจีน', type: 'write', lines: 'box', guide: h, prompt: `เขียนตามรอย: <b>${w[2]}</b> (${w[1]})`, say: h, sayLang: 'zh',
        answer: h, answerSay: h, answerLang: 'zh', secs: 60 });
    });
  }

  SG.register({
    id: 'chinese', name: 'ภาษาจีน', icon: '🏮', color: '#e63946', exam: '2026-12-14', lang: 'th',
    pool() { Q.length = 0; build(); const s = new Set(); return Q.filter(q => !s.has(q.id) && s.add(q.id)); }
  });
})();
