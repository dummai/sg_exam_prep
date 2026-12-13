/* ภาษาจีน (จ11201) – midterm บทที่ 7 那是我弟弟 (family) and บทที่ 8 我吃面包 (food, 吃).
   Styles follow the class sheets (IMG_1157-1158, 1207-1208, 1283-1284): pinyin <-> Thai,
   character meaning, ✓/✗ translations, food circling, who-eats-what table, 这是/那是/我的/谁,
   吃 sentences, dialogues, and character tracing. */
(function () {
  const { pick, options, shuffle, sample, rnd } = SG;
  const Q = [];
  const add = q => Q.push(Object.assign({ lang: 'th' }, q));

  const FAMILY = [
    ['爸爸', 'bàba', 'คุณพ่อ', '👨'], ['妈妈', 'māma', 'คุณแม่', '👩'], ['哥哥', 'gēge', 'พี่ชาย', '👦'],
    ['姐姐', 'jiějie', 'พี่สาว', '👧'], ['弟弟', 'dìdi', 'น้องชาย', '👶🏻'], ['妹妹', 'mèimei', 'น้องสาว', '👧🏻']];
  const FOOD = [
    ['面包', 'miànbāo', 'ขนมปัง', '🍞'], ['包子', 'bāozi', 'ซาลาเปา', '🥟'], ['面条', 'miàntiáo', 'บะหมี่', '🍜'],
    ['西瓜', 'xīguā', 'แตงโม', '🍉'], ['鸡蛋', 'jīdàn', 'ไข่ไก่', '🥚'], ['蛋糕', 'dàngāo', 'เค้ก', '🍰'], ['米饭', 'mǐfàn', 'ข้าวสวย', '🍚']];
  const OTHER = [
    ['这', 'zhè', 'นี่', '👇'], ['那', 'nà', 'นั่น', '👉'], ['是', 'shì', 'คือ / เป็น', ''], ['谁', 'shéi', 'ใคร', '❓'],
    ['什么', 'shénme', 'อะไร', '❓'], ['吃', 'chī', 'กิน', '😋'], ['我', 'wǒ', 'ฉัน', '🙋'], ['你', 'nǐ', 'เธอ', '🫵'], ['他', 'tā', 'เขา', '🧑'],
    ['口', 'kǒu', 'ปาก', '👄'], ['女', 'nǚ', 'ผู้หญิง', '👩'], ['气球', 'qìqiú', 'ลูกโป่ง', '🎈'], ['橡皮', 'xiàngpí', 'ยางลบ', '🧽'],
    ['再见', 'zàijiàn', 'แล้วพบกันใหม่', '👋']];
  const ALL = FAMILY.concat(FOOD, OTHER);
  const NAMES = [['娜林', 'Nàlín', 'ณลิน'], ['泰坤', 'Tàikūn', 'แทนคุณ']];
  const zh = h => `<span class="zh big">${h}</span>`;

  function build() {
    // 1. ความหมายคำศัพท์ (Hanzi -> Thai, Thai -> Hanzi)
    ALL.forEach(([h, p, t, em]) => {
      add({ id: 'h2t' + h, topic: 'ความหมายคำศัพท์', type: 'choice', prompt: `${zh(h)}<br>แปลว่าอะไร?`, say: h, sayLang: 'zh', pic: '',
        choices: options(t, ALL.filter(x => x[0] !== h).map(x => x[2])), answer: t, explain: `${h} (${p}) = ${t} ${em}` });
    });
    FAMILY.concat(FOOD).forEach(([h, p, t, em]) => {
      add({ id: 't2h' + h, topic: 'ความหมายคำศัพท์', type: 'choice', prompt: `${em} <b>${t}</b><br>ภาษาจีนคือข้อใด?`, say: t,
        choices: options(h, (FAMILY.some(f => f[0] === h) ? FAMILY : FOOD).map(x => x[0])), answer: h, explain: `${t} = ${h} (${p})` });
    });

    // 2. พินอิน (Hanzi -> Pinyin, Pinyin -> Thai, Thai -> Pinyin, Pinyin <-> Thai match as in IMG_1157)
    ALL.forEach(([h, p, t, em]) => {
      add({ id: 'h2p' + h, topic: 'พินอิน', type: 'choice', prompt: `${zh(h)}<br>อ่านเป็นพินอินว่าอะไร?`, say: false,
        choices: options(p, ALL.filter(x => x[0] !== h).map(x => x[1])), answer: p, explain: `${h} อ่านว่า ${p} (${t})` });
    });
    FAMILY.concat(FOOD).forEach(([h, p, t, em]) => {
      add({ id: 'p2t' + p, topic: 'พินอิน', type: 'choice', prompt: `<span class="big">${p}</span><br>แปลว่าอะไร?`, say: h, sayLang: 'zh',
        choices: options(t, (FAMILY.some(f => f[0] === h) ? FAMILY : FOOD).map(x => x[2])), answer: t, explain: `${p} (${h}) = ${t} ${em}` });
      add({ id: 't2p' + p, topic: 'พินอิน', type: 'choice', prompt: `${em} <b>${t}</b><br>พินอินคือข้อใด?`, say: t,
        choices: options(p, (FAMILY.some(f => f[0] === h) ? FAMILY : FOOD).map(x => x[1])), answer: p, explain: `${t} = ${p} (${h})` });
    });
    add({ id: 'pmf' + rnd(1, 9999), topic: 'พินอิน', type: 'match', prompt: 'จับคู่พินอินกับคำแปล (ครอบครัว)',
      pairs: sample(FAMILY, 4).map(f => [f[1], f[2]]), sayLeft: false });
    add({ id: 'pmfd' + rnd(1, 9999), topic: 'พินอิน', type: 'match', prompt: 'จับคู่พินอินกับคำแปล (อาหาร)',
      pairs: sample(FOOD, 4).map(f => [f[1], f[3] + ' ' + f[2]]), sayLeft: false });

    // 3. ฟังแล้วเลือก (Audio -> Hanzi AND Audio -> Thai)
    FAMILY.concat(FOOD).forEach(([h, p, t, em]) => {
      add({ id: 'lis' + h, topic: 'ฟังแล้วเลือก', type: 'choice', listen: true, prompt: '🎧 ฟังแล้วเลือกตัวอักษรจีนที่ได้ยิน', say: h, sayLang: 'zh',
        choices: options(h, (FAMILY.some(f => f[0] === h) ? FAMILY : FOOD).map(x => x[0])), answer: h, explain: `${h} (${p}) = ${t} ${em}` });
      add({ id: 'list' + h, topic: 'ฟังแล้วเลือก', type: 'choice', listen: true, prompt: '🎧 ฟังแล้วเลือกคำแปลที่ได้ยิน', say: h, sayLang: 'zh',
        choices: options(t, (FAMILY.some(f => f[0] === h) ? FAMILY : FOOD).map(x => x[2])), answer: t, explain: `${h} (${p}) = ${t} ${em}` });
    });

    // 4. คำแปลถูกหรือผิด (✓ / ✗ translation)
    for (let i = 0; i < 10; i++) {
      const w = pick(FAMILY.concat(FOOD)), right = Math.random() < 0.5;
      const group = FAMILY.includes(w) ? FAMILY : FOOD;
      const t = right ? w[2] : pick(group.filter(x => x !== w))[2];
      add({ id: 'tf' + w[0] + t, topic: 'คำแปลถูกหรือผิด', type: 'choice', prompt: `${zh(w[0])} = <b>${t}</b><br>ถูกหรือผิด?`, say: false,
        choices: ['✓ ถูก', '✗ ผิด'], answer: right ? '✓ ถูก' : '✗ ผิด', explain: `${w[0]} (${w[1]}) = ${w[2]} ${w[3]}` });
    }

    // 5. ครอบครัวและอาหาร (rebalanced topic: matching + food/family classification + 西瓜 reinforcement from IMG_1208)
    for (let i = 0; i < 3; i++) {
      const mix = shuffle(sample(FOOD, 3).concat(sample(FAMILY, 1)));
      const notFood = mix.find(x => FAMILY.includes(x));
      add({ id: 'nf' + mix.map(x => x[0]).join(), topic: 'ครอบครัวและอาหาร', type: 'choice', prompt: 'คำใด<b>ไม่ใช่</b>ชื่ออาหาร?', say: 'คำใดไม่ใช่ชื่ออาหาร',
        choices: mix.map(x => x[0]), answer: notFood[0], explain: `${notFood[0]} (${notFood[1]}) = ${notFood[2]} เป็นคนในครอบครัว ไม่ใช่อาหาร` });
      const mix2 = shuffle(sample(FAMILY, 2).concat([pick(FOOD)]));
      const isFood = mix2.find(x => FOOD.includes(x));
      add({ id: 'isf' + mix2.map(x => x[0]).join(), topic: 'ครอบครัวและอาหาร', type: 'choice', prompt: 'ข้อใดเป็น<b>ชื่ออาหาร</b>ในบทที่ 8?', say: 'ข้อใดเป็นชื่ออาหารในบทที่ 8',
        choices: mix2.map(x => x[0]), answer: isFood[0], explain: `${isFood[0]} (${isFood[1]}) = ${isFood[2]} ${isFood[3]} เป็นชื่ออาหาร` });
    }
    // Extra reinforcement for 西瓜 (IMG_1208: child missed circling 西瓜 among foods)
    add({ id: 'xg1', topic: 'ครอบครัวและอาหาร', type: 'choice', prompt: `${zh('西瓜')} (xīguā) จัดเป็นหมวดใดในบทเรียน?`, say: '西瓜', sayLang: 'zh', pic: '🍉',
      choices: shuffle(['ชื่ออาหาร / ผลไม้ (บทที่ 8)', 'สมาชิกในครอบครัว (บทที่ 7)', 'อุปกรณ์การเรียน']),
      answer: 'ชื่ออาหาร / ผลไม้ (บทที่ 8)', explain: 'อย่าลืมนะ! 西瓜 (แตงโม) อยู่ในคำศัพท์อาหาร บทที่ 8 ด้วย' });
    add({ id: 'xg2', topic: 'ครอบครัวและอาหาร', type: 'choice', prompt: 'ข้อใดเป็นชื่ออาหารที่ต้องวงกลม (บทที่ 8)?', say: false,
      choices: shuffle(['西瓜', '爸爸', '姐姐']), answer: '西瓜', explain: '西瓜 = แตงโม 🍉 เป็นอาหาร ส่วน 爸爸 (พ่อ) และ 姐姐 (พี่สาว) เป็นคนในครอบครัว' });
    for (let i = 0; i < 2; i++) {
      add({ id: 'fm' + i + rnd(1, 9999), topic: 'ครอบครัวและอาหาร', type: 'match', prompt: 'จับคู่คำศัพท์อาหารกับรูปภาพ',
        pairs: sample(FOOD, 4).map(f => [f[0], f[3] + ' ' + f[2]]), sayLeft: 'zh' });
      add({ id: 'fam' + i + rnd(1, 9999), topic: 'ครอบครัวและอาหาร', type: 'match', prompt: 'จับคู่คำศัพท์ครอบครัวกับคำแปล',
        pairs: sample(FAMILY, 4).map(f => [f[0], f[3] + ' ' + f[2]]), sayLeft: 'zh' });
    }

    // 6. ประโยค 这是 / 那是 / 我的 / 谁 (mirrors IMG_1158)
    FAMILY.forEach(([h, p, t, em]) => {
      const d = pick([['这', 'zhè', 'นี่'], ['那', 'nà', 'นั่น']]);
      const useDe = Math.random() < 0.5;
      const s = useDe ? `${d[0]}是我的${h}。` : `${d[0]}是我${h}。`;
      const py = useDe ? `${d[1]} shì wǒ de ${p}` : `${d[1]} shì wǒ ${p}`;
      add({ id: 'sen' + s, topic: 'ประโยค 这是 / 那是', type: 'choice', prompt: `${zh(s)}<br><small>${py}</small><br>แปลว่าอะไร?`, say: s, sayLang: 'zh',
        choices: options(`${d[2]}คือ${t}ของฉัน`, FAMILY.filter(f => f[0] !== h).map(f => `${d[2]}คือ${f[2]}ของฉัน`).concat([`${d[2] === 'นี่' ? 'นั่น' : 'นี่'}คือ${t}ของฉัน`])),
        answer: `${d[2]}คือ${t}ของฉัน`, pic: em, explain: `${d[0]} = ${d[2]} · 是 = คือ · 我(的) = ของฉัน · ${h} = ${t}` });
    });
    sample(FAMILY, 4).forEach(([h, p, t, em]) => {
      const s = `谁是我${h}？`;
      add({ id: 'who' + h, topic: 'ประโยค 这是 / 那是', type: 'choice', prompt: `${zh(s)}<br><small>shéi shì wǒ ${p}</small><br>แปลว่าอะไร?`, say: s, sayLang: 'zh', pic: em,
        choices: options(`ใครคือ${t}ของฉัน`, [`นี่คือ${t}ของฉัน`, `นั่นคือ${t}ของฉัน`, `ใครคือ${pick(FAMILY.filter(x => x[0] !== h))[2]}ของฉัน`]),
        answer: `ใครคือ${t}ของฉัน`, explain: `谁 (shéi) = ใคร · ${h} = ${t}` });
    });

    // 7. ประโยค 吃 และตารางใครกินอะไร (mirrors IMG_1208 & IMG_1284)
    for (let i = 0; i < 10; i++) {
      const who = pick(FAMILY.concat(NAMES.map(n => [n[0], n[1], n[2], '🧒']))), f = pick(FOOD);
      const s = `${who[0]}吃${f[0]}。`;
      const right = `${who[2]}กิน${f[2]}`;
      add({ id: 'chi' + s, topic: 'ประโยค 吃 และตาราง', type: 'choice', prompt: `${zh(s)}<br>แปลว่าอะไร?`, say: s, sayLang: 'zh',
        choices: options(right, [`${who[2]}กิน${pick(FOOD.filter(x => x !== f))[2]}`, `${pick(FAMILY.filter(x => x[0] !== who[0]))[2]}กิน${f[2]}`]),
        answer: right, explain: `${who[0]} (${who[2]}) + 吃 (กิน) + ${f[0]} (${f[2]} ${f[3]})` });
    }
    for (let i = 0; i < 6; i++) {
      const people = sample(FAMILY, 3), foods = sample(FOOD, 3);
      const table = `<table class="ztab"><tr>${people.map(p => `<th>${p[3]}<br>${p[0]}</th>`).join('')}</tr><tr>${foods.map(f => `<td>${f[3]}</td>`).join('')}</tr></table>`;
      const k = rnd(0, 2), right = Math.random() < 0.5;
      const food = right ? foods[k] : foods[(k + 1) % 3];
      const s = `${people[k][0]}吃${food[0]}。`;
      add({ id: 'tab' + people.map(p => p[0]).join() + foods.map(f => f[0]).join() + k, topic: 'ประโยค 吃 และตาราง', type: 'choice', pic: table,
        prompt: `ดูตาราง แล้วตอบว่า ${zh(s)} ถูกหรือผิด?`, say: s, sayLang: 'zh', choices: ['✓ ถูก', '✗ ผิด'], answer: right ? '✓ ถูก' : '✗ ผิด',
        explain: `ในตาราง ${people[k][0]} (${people[k][2]}) กิน ${foods[k][0]} (${foods[k][2]} ${foods[k][3]})` });
    }

    // 8. บทสนทนา (mirrors IMG_1284 ตอนที่ 4)
    const DIA = [
      ['那是谁？', '那是妹妹。', '问: นั่นคือใคร? → ตอบ: นั่นคือน้องสาว'],
      ['他吃什么？', '他吃米饭。', '问: เขากินอะไร? → ตอบ: เขากินข้าวสวย'],
      ['泰坤吃什么？', '泰坤吃蛋糕。', '问: แทนคุณกินอะไร? → ตอบ: แทนคุณกินเค้ก'],
      ['你吃什么？', '我吃鸡蛋。', '问: เธอกินอะไร? → ตอบ: ฉันกินไข่ไก่ (ถาม 你 ตอบ 我)'],
      ['这是谁？', '这是我爸爸。', '问: นี่คือใคร? → ตอบ: นี่คือคุณพ่อของฉัน'],
      ['那是什么？', '那是西瓜。', '问: นั่นคืออะไร? → ตอบ: นั่นคือแตงโม'],
      ['谁是你哥哥？', '他是我哥哥。', '问: ใครคือพี่ชายของเธอ? → ตอบ: เขาคือพี่ชายของฉัน'],
      ['娜林吃什么？', '娜林吃面包。', '问: ณลินกินอะไร? → ตอบ: ณลินกินขนมปัง']];
    DIA.forEach(([a, b, ex]) => add({ id: 'dia' + a, topic: 'บทสนทนา', type: 'choice', prompt: `${zh(a)}<br>ตอบว่าอะไร?`, say: a, sayLang: 'zh',
      choices: options(b, DIA.map(d => d[1])), answer: b, explain: ex }));
    add({ id: 'qw1', topic: 'บทสนทนา', type: 'choice', prompt: `${zh('这是谁？')}<br>แปลว่าอะไร?`, say: '这是谁？', sayLang: 'zh',
      choices: shuffle(['นี่คือใคร', 'นั่นคืออะไร', 'นี่คืออะไร']), answer: 'นี่คือใคร', explain: '这 = นี่ · 谁 = ใคร' });
    add({ id: 'qw2', topic: 'บทสนทนา', type: 'choice', prompt: `${zh('那是什么？')}<br>แปลว่าอะไร?`, say: '那是什么？', sayLang: 'zh',
      choices: shuffle(['นั่นคืออะไร', 'นั่นคือใคร', 'นี่คืออะไร']), answer: 'นั่นคืออะไร', explain: '那 = นั่น · 什么 = อะไร' });
    add({ id: 'qw3', topic: 'บทสนทนา', type: 'choice', prompt: `${zh('你吃什么？')}<br>แปลว่าอะไร?`, say: '你吃什么？', sayLang: 'zh',
      choices: shuffle(['เธอกินอะไร', 'ฉันกินข้าว', 'เขากินอะไร']), answer: 'เธอกินอะไร', explain: '你 = เธอ · 吃 = กิน · 什么 = อะไร' });

    // 9. คัดตัวอักษรจีน (Apple Pencil tracing: 1-2 chars fit .padwrap.box cleanly)
    ['吃', '口', '女', '我', '这', '那', '是', '爸爸', '妈妈', '哥哥', '姐姐', '弟弟', '妹妹', '西瓜', '面包', '米饭'].forEach(h => {
      const w = ALL.find(x => x[0] === h);
      add({ id: 'tr' + h, topic: 'คัดตัวอักษรจีน', type: 'write', lines: 'box', guide: h, prompt: `เขียนตามรอย: <b>${w[2]}</b> (${w[1]}) ${w[3]}`,
        say: h, sayLang: 'zh', answer: h, answerSay: h, answerLang: 'zh', secs: 60, explain: `${h} (${w[1]}) = ${w[2]}` });
    });
  }

  SG.register({
    id: 'chinese', name: 'ภาษาจีน', icon: '🏮', color: '#e63946', exam: '2026-12-14', lang: 'th',
    pool() { Q.length = 0; build(); const s = new Set(); return Q.filter(q => !s.has(q.id) && s.add(q.id)); }
  });
})();
