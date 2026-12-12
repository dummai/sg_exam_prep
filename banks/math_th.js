/* คณิตศาสตร์ พื้นฐาน (ค11101) – midterm: จำนวน และ โจทย์ปัญหาการบวก การลบ.
   Styles follow the class review sheets: อ่านว่า, เลขไทย, หลักและค่า, รูปกระจาย, แบบรูป นับเพิ่ม/นับลด ครั้งละ,
   ตารางร้อย, เรียงลำดับ, มากกว่า/น้อยกว่า…อยู่…, ประโยคสัญลักษณ์ (one and two steps). */
(function () {
  const { rnd, pick, options, nearNums, thaiDigits, thaiWord, shuffle } = SG;
  const Q = [];
  const add = q => Q.push(Object.assign({ lang: 'th' }, q));
  const N = ['แม่', 'พ่อ', 'พี่', 'น้อง', 'เคน', 'มาวิน', 'ออมสิน', 'จิน', 'ปุ๊ก', 'กล้า', 'พลอย', 'นาวา'];
  const OBJ = [['ลูกแก้ว', 'ลูก'], ['ส้มโอ', 'ผล'], ['ดินสอ', 'แท่ง'], ['ยางลบ', 'ก้อน'], ['ลูกอม', 'เม็ด'], ['ดาว', 'ดวง'], ['ไข่', 'ฟอง'], ['หนังสือ', 'เล่ม']];

  function numbers() {
    const a = rnd(21, 99), b = rnd(21, 99);
    if (a !== b) {
      const sign = a > b ? '>' : '<', word = a > b ? 'มากกว่า' : 'น้อยกว่า';
      add({ id: 'read' + a + b, topic: 'อ่านประโยค > <', type: 'choice', prompt: `<span class="big">${a} ${sign} ${b}</span><br>อ่านว่าอะไร?`, say: false,
        choices: options(`${thaiWord(a)}${word}${thaiWord(b)}`, [`${thaiWord(a)}${a > b ? 'น้อยกว่า' : 'มากกว่า'}${thaiWord(b)}`, `${thaiWord(b)}${word}${thaiWord(a)}`]),
        answer: `${thaiWord(a)}${word}${thaiWord(b)}`, explain: 'ปากเปิดหันไปหาจำนวนที่มากกว่า: > มากกว่า, < น้อยกว่า' });
      add({ id: 'sym' + a + b, topic: 'เปรียบเทียบจำนวน', type: 'choice', prompt: `${a} <span class="blank"></span> ${b}`, say: `${thaiWord(a)} กับ ${thaiWord(b)}`,
        choices: ['>', '<', '='], answer: sign });
    }
    const t = rnd(2, 9), o = rnd(0, 9);
    add({ id: 'tu' + t + o, topic: 'เลขไทย', type: 'choice', prompt: `${t} สิบ กับ ${o} หน่วย เขียนเป็นเลขไทยได้อย่างไร?`,
      choices: options(thaiDigits(t * 10 + o), [thaiDigits(o * 10 + t), thaiDigits(t * 10 + o + 10 > 99 ? t * 10 + o - 10 : t * 10 + o + 10), thaiDigits(t + o)]),
      answer: thaiDigits(t * 10 + o) });
    const w = rnd(21, 99);
    add({ id: 'tw' + w, topic: 'ตัวหนังสือ', type: 'choice', prompt: `<span class="big">${thaiDigits(w)}</span> เขียนเป็นตัวหนังสือได้อย่างไร?`, say: false,
      choices: options(thaiWord(w), nearNums(w, 11, 99).map(thaiWord)), answer: thaiWord(w), explain: 'จำ: ยี่สิบ (ไม่ใช่สองสิบ), ลงท้าย 1 ใช้ เอ็ด' });
    const w2 = rnd(21, 99);
    add({ id: 'wn' + w2, topic: 'ตัวหนังสือ', type: 'number', prompt: `<b>${thaiWord(w2)}</b><br>เขียนเป็นตัวเลขได้เท่าไร?`, answer: w2 });
    const p = rnd(21, 99), dt = Math.floor(p / 10), dd = p % 10;
    if (dd) {
      const which = pick(['สิบ', 'หน่วย']), dg = which === 'สิบ' ? dt : dd, val = which === 'สิบ' ? dt * 10 : dd;
      add({ id: 'val' + p + which, topic: 'หลักและค่า', type: 'number', prompt: `<span class="big">${p}</span><br>เลข ${dg} อยู่หลัก${which} <b>มีค่าเท่าไร?</b>`, answer: val,
        explain: `เลข ${dt} ในหลักสิบ มีค่า ${dt * 10} · เลข ${dd} ในหลักหน่วย มีค่า ${dd}` });
      add({ id: 'pos' + p, topic: 'หลักและค่า', type: 'choice', prompt: `<span class="big">${p}</span><br>เลข ${dt} อยู่ในหลักใด?`, choices: ['หลักหน่วย', 'หลักสิบ', 'หลักร้อย'], answer: 'หลักสิบ' });
      add({ id: 'dif' + p, topic: 'หลักและค่า', type: 'number', prompt: `<span class="big">${p}</span><br>ตัวเลขในหลักสิบกับหลักหน่วย มีค่าต่างกันเท่าไร?`, answer: Math.abs(dt * 10 - dd),
        show: `${dt * 10} − ${dd} = ${dt * 10 - dd}`, explain: 'ต้องใช้ "ค่า" ของตัวเลข ไม่ใช่ตัวเลขเฉยๆ' });
    }
    const e = rnd(11, 99);
    add({ id: 'exp' + e, topic: 'รูปกระจาย', type: 'choice', prompt: `${e} เขียนในรูปกระจายได้อย่างไร?`,
      choices: options(`${e - e % 10} + ${e % 10}`, [`${Math.floor(e / 10)} + ${e % 10}`, `${(e % 10) * 10} + ${Math.floor(e / 10)}`]), answer: `${e - e % 10} + ${e % 10}` });
    const m = rnd(20, 80), k = rnd(5, 19), more = Math.random() < 0.5;
    add({ id: 'mk' + m + k + more, topic: 'มากกว่า / น้อยกว่า … อยู่ …', type: 'number', prompt: `จำนวนที่${more ? 'มากกว่า' : 'น้อยกว่า'} ${m} อยู่ ${k} คือจำนวนใด?`,
      answer: more ? m + k : m - k, show: more ? `${m} + ${k} = ${m + k}` : `${m} − ${k} = ${m - k}`, explain: 'มากกว่า…อยู่ → บวก · น้อยกว่า…อยู่ → ลบ' });
    const lo = rnd(20, 90);
    add({ id: 'btw' + lo, topic: 'มากกว่า / น้อยกว่า … อยู่ …', type: 'choice', prompt: `จำนวนที่อยู่ระหว่าง ${lo} กับ ${lo + 4} คือข้อใด?`,
      choices: shuffle([`${lo + 1}, ${lo + 2}, ${lo + 3}`, `${lo}, ${lo + 1}, ${lo + 2}`, `${lo + 2}, ${lo + 3}, ${lo + 4}`]), answer: `${lo + 1}, ${lo + 2}, ${lo + 3}` });
  }

  function patterns() {
    const step = pick([1, 1, 10, 10, 2, 5]), up = Math.random() < 0.6;
    const start = up ? rnd(10, 99 - step * 6) : rnd(10 + step * 6, 99);
    const seq = Array.from({ length: 6 }, (_, i) => start + (up ? 1 : -1) * step * i);
    const hide = rnd(2, 5);
    add({ id: 'pat' + seq, topic: 'แบบรูป นับเพิ่ม / นับลด', type: 'number', prompt: seq.map((v, i) => i === hide ? '<span class="blank"></span>' : v).join(', ') + '<br>จำนวนที่หายไปคือ?',
      answer: seq[hide], explain: `${up ? 'นับเพิ่ม' : 'นับลด'} ครั้งละ ${step}` });
    add({ id: 'patk' + seq, topic: 'แบบรูป นับเพิ่ม / นับลด', type: 'choice', prompt: `${seq.slice(0, 5).join(', ')}<br>เป็นความสัมพันธ์แบบใด?`,
      choices: options(`${up ? 'นับเพิ่ม' : 'นับลด'} ครั้งละ ${step}`, [`${up ? 'นับลด' : 'นับเพิ่ม'} ครั้งละ ${step}`, `${up ? 'นับเพิ่ม' : 'นับลด'} ครั้งละ ${step === 10 ? 1 : 10}`]),
      answer: `${up ? 'นับเพิ่ม' : 'นับลด'} ครั้งละ ${step}`, explain: `ดูผลต่างของจำนวนที่อยู่ติดกัน: ${seq[1]} กับ ${seq[0]} ต่างกัน ${step}` });
    // hundred-chart piece
    const top = rnd(1, 7) * 10 + rnd(1, 6);
    const r = rnd(1, 2), c = rnd(0, 2);
    const cells = [0, 1, 2].map(i => [0, 1, 2].map(j => top + i * 10 + j));
    const grid = `<table class="hgrid">${cells.map((row, i) => `<tr>${row.map((v, j) => `<td>${i === r && j === c ? '?' : (i + j) % 2 && !(i === 0 && j === 0) && Math.random() < 0.4 ? '' : v}</td>`).join('')}</tr>`).join('')}</table>`;
    add({ id: 'grid' + top + r + c, topic: 'ตารางร้อย', type: 'number', prompt: 'ตารางร้อย: ช่อง <b>?</b> คือจำนวนใด?', pic: grid, answer: cells[r][c],
      explain: 'ไปทางขวา เพิ่มทีละ 1 · ลงข้างล่าง เพิ่มทีละ 10' });
    // repeating pattern
    const unit = [rnd(10, 30), rnd(31, 60), rnd(61, 99)];
    add({ id: 'rep' + unit, topic: 'แบบรูปซ้ำ', type: 'choice', prompt: `${[...unit, ...unit].join('&nbsp; ')}&nbsp; <span class="blank"></span><br>จำนวนต่อไปคือ?`,
      choices: shuffle(unit.map(String)), answer: unit[0] });
  }

  function order() {
    const s = new Set(); while (s.size < 5) s.add(rnd(10, 99));
    const arr = [...s], up = Math.random() < 0.5;
    const sorted = [...arr].sort((x, y) => up ? x - y : y - x);
    const bad = [...sorted]; [bad[1], bad[2]] = [bad[2], bad[1]];
    const bad2 = [...sorted].reverse();
    add({ id: 'ord' + arr, topic: 'เรียงลำดับ', type: 'choice', prompt: `${arr.join(', ')}<br>เรียงจาก<b>${up ? 'น้อยไปมาก' : 'มากไปน้อย'}</b> ข้อใดถูก?`,
      choices: shuffle([sorted.join(', '), bad.join(', '), bad2.join(', ')]), answer: sorted.join(', ') });
  }

  function problems() {
    const [o, u] = pick(OBJ), n1 = pick(N), n2 = pick(N.filter(x => x !== n1));
    const a = rnd(30, 90), b = rnd(11, a - 8);
    const T = pick([
      [`${n1}มี${o} ${a} ${u} ได้มาเพิ่มอีก ${b} ${u} ${n1}มี${o}ทั้งหมดกี่${u}`, '+'],
      [`${n1}มี${o} ${a} ${u} ให้${n2}ไป ${b} ${u} ${n1}เหลือ${o}กี่${u}`, '−'],
      [`${n1}มี${o} ${a} ${u} ${n2}มี${o}น้อยกว่า${n1} ${b} ${u} ${n2}มี${o}กี่${u}`, '−'],
      [`${n1}มี${o} ${a} ${u} ${n2}มี${o}มากกว่า${n1} ${b} ${u} ${n2}มี${o}กี่${u}`, '+'],
      [`พ่อเลี้ยงไก่ ${a} ตัว เลี้ยงเป็ด ${b} ตัว พ่อเลี้ยงเป็ดน้อยกว่าไก่กี่ตัว`, '−'],
      [`${n1}มีเงิน ${a} บาท ${n2}มีเงิน ${b} บาท ${n1}มีเงินมากกว่า${n2}กี่บาท`, '−'],
      [`${n1}ซื้อดินสอ ${b} บาท ให้ธนบัตรใบละ 100 บาท จะได้เงินทอนกี่บาท`, 'c'],
      [`${n1}มี${o} ${a} ${u} มีมากกว่า${n2} ${b} ${u} ${n2}มี${o}กี่${u}`, '−']]);
    let sentence, ans;
    if (T[1] === 'c') { sentence = `100 − ${b}`; ans = 100 - b; } else { sentence = `${a} ${T[1]} ${b}`; ans = T[1] === '+' ? a + b : a - b; }
    add({ id: 'ps' + T[0], topic: 'ประโยคสัญลักษณ์', type: 'choice', prompt: T[0] + '<br><b>เขียนประโยคสัญลักษณ์ได้อย่างไร?</b>',
      choices: shuffle([`${sentence} = ☐`, `${T[1] === '+' ? `${a} − ${b}` : T[1] === 'c' ? `100 + ${b}` : `${a} + ${b}`} = ☐`]), answer: `${sentence} = ☐`,
      explain: 'ทั้งหมด / เพิ่ม / มากกว่า (หาของคนที่มากกว่า) → บวก · เหลือ / ให้ไป / น้อยกว่า / มากกว่ากี่ / เงินทอน → ลบ. อ่านโจทย์ให้ดีว่าถามหาของใคร' });
    add({ id: 'pa' + T[0], topic: 'โจทย์ปัญหาการบวก การลบ', type: 'number', secs: 70, prompt: T[0], answer: ans, show: `${sentence} = ${ans}` });
    // two-step
    const x = rnd(40, 90), y = rnd(10, 30), z = rnd(10, 30);
    const T2 = pick([
      [`${n1}มีเงิน ${x} บาท ซื้อขนม ${y} บาท ทำบุญ ${z} บาท ${n1}เหลือเงินกี่บาท`, `(${x} − ${y}) − ${z}`, x - y - z],
      [`${n1}มีเงิน ${x} บาท ซื้อขนม ${y} บาท แม่ให้เพิ่มอีก ${z} บาท ตอนนี้มีเงินกี่บาท`, `(${x} − ${y}) + ${z}`, x - y + z],
      [`ในตะกร้ามีส้ม ${y} ผล เงาะ ${z} ผล น้อยหน่า ${rnd(10, 30)} ผล มีผลไม้ทั้งหมดกี่ผล`, null, null],
      [`เลี้ยงปลาไว้ ${x} ตัว ตายไป ${y} ตัว ซื้อมาเพิ่มอีก ${z} ตัว ตอนนี้มีปลากี่ตัว`, `(${x} − ${y}) + ${z}`, x - y + z]]);
    if (T2[1] === null) {
      const nums = T2[0].match(/\d+/g).map(Number);
      T2[1] = `(${nums[0]} + ${nums[1]}) + ${nums[2]}`; T2[2] = nums[0] + nums[1] + nums[2];
    }
    if (T2[2] >= 0 && T2[2] <= 100) {
      add({ id: 'p2' + T2[0], topic: 'โจทย์ 2 ขั้นตอน', type: 'number', secs: 90, prompt: T2[0], answer: T2[2], show: `${T2[1]} = ${T2[2]}`,
        explain: 'ทำในวงเล็บก่อน แล้วค่อยทำขั้นต่อไป' });
    }
    const c = rnd(20, 70), d = rnd(11, 99 - c);
    add({ id: 'add' + c + d, topic: 'บวก ลบ', type: 'number', prompt: `<span class="big">${c} + ${d} = ?</span>`, answer: c + d, say: `${thaiWord(c)} บวก ${thaiWord(d)}` });
    const f = rnd(40, 99), g = rnd(11, f - 5);
    add({ id: 'sub' + f + g, topic: 'บวก ลบ', type: 'number', prompt: `<span class="big">${f} − ${g} = ?</span>`, answer: f - g, say: `${thaiWord(f)} ลบ ${thaiWord(g)}`,
      explain: f % 10 < g % 10 ? 'หลักหน่วยลบไม่ได้ ต้องกระจาย (ยืม) 1 สิบ' : '' });
    const h = rnd(20, 90), j = rnd(5, h - 5);
    add({ id: 'unk' + h + j, topic: 'หาตัวไม่ทราบค่า', type: 'number', prompt: `<span class="big">${j} + ☐ = ${h}</span>`, answer: h - j, say: false, explain: `☐ = ${h} − ${j}` });
  }

  SG.register({
    id: 'math_th', name: 'คณิตศาสตร์', icon: '➕', color: '#ffa62b', exam: '2026-12-17', lang: 'th',
    pool() {
      Q.length = 0;
      for (let i = 0; i < 6; i++) { numbers(); patterns(); order(); problems(); }
      const s = new Set(); return Q.filter(q => !s.has(q.id) && s.add(q.id));
    }
  });
})();
