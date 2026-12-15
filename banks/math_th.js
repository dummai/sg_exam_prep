/* คณิตศาสตร์ พื้นฐาน (ค11101) – midterm: จำนวน 1-100 และ 0 และ โจทย์ปัญหาการบวก การลบ.
   Styles follow the class review sheets (IMG_1163-1164, 1203-1204, 1215-1218, 1267, 1304-1305, 1319-1321):
   อ่านประโยค > <, เขียนจากตัวหนังสือเป็นสัญลักษณ์, เลขไทย, ตัวหนังสือ, หลักและค่า, รูปกระจาย (รวม 100),
   แบบรูป นับเพิ่ม/นับลด ครั้งละ, ตารางร้อย, แบบรูปซ้ำและหาจำนวนที่ N, เรียงลำดับ, มากกว่า/น้อยกว่า…อยู่…,
   ประโยคสัญลักษณ์ (1 และ 2 ขั้นตอน), โจทย์ปัญหา, หาตัวไม่ทราบค่า. */
(function () {
  const { rnd, pick, options, nearNums, thaiDigits, thaiWord, shuffle } = SG;
  const Q = [];
  const add = q => Q.push(Object.assign({ lang: 'th' }, q));
  const N = ['แม่', 'พ่อ', 'พี่', 'น้อง', 'เคน', 'มาวิน', 'ออมสิน', 'จิน', 'ปุ๊ก', 'กล้า', 'พลอย', 'นาวา'];
  const OBJ = [['ลูกแก้ว', 'ลูก'], ['ส้มโอ', 'ผล'], ['ดินสอ', 'แท่ง'], ['ยางลบ', 'ก้อน'], ['ลูกอม', 'เม็ด'], ['ดาว', 'ดวง'], ['ไข่', 'ฟอง'], ['หนังสือ', 'เล่ม']];

  function numbers() {
    const a = rnd(21, 99), b = Math.random() < 0.15 ? a : rnd(21, 99);
    if (a !== b) {
      const sign = a > b ? '>' : '<', word = a > b ? 'มากกว่า' : 'น้อยกว่า';
      add({ id: 'read' + a + b, topic: 'อ่านประโยค > <', type: 'choice', prompt: `<span class="big">${a} ${sign} ${b}</span><br>อ่านว่าอะไร?`, say: false,
        choices: options(`${thaiWord(a)}${word}${thaiWord(b)}`, [`${thaiWord(a)}${a > b ? 'น้อยกว่า' : 'มากกว่า'}${thaiWord(b)}`, `${thaiWord(b)}${word}${thaiWord(a)}`]),
        answer: `${thaiWord(a)}${word}${thaiWord(b)}`, explain: 'ปากเปิดหันไปหาจำนวนที่มากกว่า: > มากกว่า, < น้อยกว่า' });
      // Reverse: words -> symbol sentence (IMG_1319 Q2)
      add({ id: 'w2s' + a + b, topic: 'อ่านประโยค > <', type: 'choice', prompt: `<b>${thaiWord(a)} ${word} ${thaiWord(b)}</b><br>เขียนเป็นตัวเลขและเครื่องหมายได้อย่างไร?`,
        choices: options(`${a} ${sign} ${b}`, [`${a} ${a > b ? '<' : '>'} ${b}`, `${b} ${sign} ${a}`]),
        answer: `${a} ${sign} ${b}`, explain: `${thaiWord(a)} = ${a}, ${word} = ${sign}, ${thaiWord(b)} = ${b}` });
    }
    const signEq = a > b ? '>' : a < b ? '<' : '=';
    add({ id: 'sym' + a + b, topic: 'เปรียบเทียบจำนวน', type: 'choice', prompt: `${a} <span class="blank"></span> ${b}`, say: `${thaiWord(a)} กับ ${thaiWord(b)} ใส่เครื่องหมายอะไร`,
      choices: ['>', '<', '='], answer: signEq, explain: signEq === '=' ? 'จำนวนทั้งสองเท่ากัน จึงใช้ =' : 'ปากเปิดหันไปหาจำนวนที่มากกว่า' });
    // Mixed-form comparison (IMG_1215 Q7)
    const mt = rnd(2, 9), mo = rnd(1, 9), mval = mt * 10 + mo;
    const m2 = Math.random() < 0.2 ? mval : rnd(21, 99);
    const msgn = mval > m2 ? '>' : mval < m2 ? '<' : '=';
    add({ id: 'mxc' + mval + m2, topic: 'เปรียบเทียบจำนวน', type: 'choice',
      prompt: `${mt} สิบ กับ ${mo} หน่วย <span class="blank"></span> ${thaiWord(m2)}`,
      say: `${mt} สิบ กับ ${mo} หน่วย กับ ${thaiWord(m2)} ใส่เครื่องหมายอะไร`,
      choices: ['>', '<', '='], answer: msgn,
      explain: `${mt} สิบ กับ ${mo} หน่วย = ${mval} และ ${thaiWord(m2)} = ${m2} → ${mval} ${msgn} ${m2}` });

    const t = rnd(2, 9), o = rnd(0, 9);
    add({ id: 'tu' + t + o, topic: 'เลขไทย', type: 'choice', prompt: `${t} สิบ กับ ${o} หน่วย เขียนเป็นเลขไทยได้อย่างไร?`,
      choices: options(thaiDigits(t * 10 + o), [thaiDigits(o * 10 + t), thaiDigits(t * 10 + o + 10 > 99 ? t * 10 + o - 10 : t * 10 + o + 10), thaiDigits(t + o)]),
      answer: thaiDigits(t * 10 + o), explain: `${t} สิบ กับ ${o} หน่วย = ${t * 10 + o} = ${thaiDigits(t * 10 + o)}` });
    const w = rnd(21, 99);
    add({ id: 'tw' + w, topic: 'ตัวหนังสือ', type: 'choice', prompt: `<span class="big">${thaiDigits(w)}</span> เขียนเป็นตัวหนังสือได้อย่างไร?`, say: false,
      choices: options(thaiWord(w), nearNums(w, 11, 99).map(thaiWord)), answer: thaiWord(w), explain: 'จำ: ยี่สิบ (ไม่ใช่สองสิบ), ลงท้าย 1 ใช้ เอ็ด' });
    const w2 = rnd(21, 99);
    add({ id: 'wn' + w2, topic: 'ตัวหนังสือ', type: 'number', prompt: `<b>${thaiWord(w2)}</b><br>เขียนเป็นตัวเลขได้เท่าไร?`, answer: w2,
      explain: `${thaiWord(w2)} = ${w2}` });

    // หลักและค่า (fix repdigit bug + test both หลักสิบ/หลักหน่วย + 0 + 100 + combined MC for IMG_1319 Q7!)
    const p = rnd(21, 99), dt = Math.floor(p / 10), dd = p % 10;
    if (dd && dt !== dd) {
      const which = pick(['สิบ', 'หน่วย']), dg = which === 'สิบ' ? dt : dd, val = which === 'สิบ' ? dt * 10 : dd;
      add({ id: 'val' + p + which, topic: 'หลักและค่า', type: 'number', prompt: `<span class="big">${p}</span><br>เลข ${dg} อยู่หลัก${which} <b>มีค่าเท่าไร?</b>`, answer: val,
        explain: `เลข ${dt} ในหลักสิบ มีค่า ${dt * 10} · เลข ${dd} ในหลักหน่วย มีค่า ${dd}` });
      add({ id: 'pos' + p + which, topic: 'หลักและค่า', type: 'choice', prompt: `<span class="big">${p}</span><br>เลข <b>${dg}</b> อยู่ในหลักใด?`,
        choices: ['หลักหน่วย', 'หลักสิบ', 'หลักร้อย'], answer: 'หลัก' + which,
        explain: `ในจำนวน ${p}: เลขข้างหน้า (${dt}) อยู่หลักสิบ · เลขข้างหลัง (${dd}) อยู่หลักหน่วย` });
      add({ id: 'comb' + p + which, topic: 'หลักและค่า', type: 'choice', prompt: `<span class="big">${p}</span><br>เลข <b>${dg}</b> อยู่ในหลักใด และมีค่าเท่าไร?`,
        choices: options(`หลัก${which} มีค่า ${val}`, [
          `หลัก${which === 'สิบ' ? 'หน่วย' : 'สิบ'} มีค่า ${val}`,
          `หลัก${which} มีค่า ${which === 'สิบ' ? dg : dg * 10}`,
          `หลัก${which === 'สิบ' ? 'หน่วย' : 'สิบ'} มีค่า ${dg}`]),
        answer: `หลัก${which} มีค่า ${val}`,
        explain: `เลข ${dt} อยู่หลักสิบ มีค่า ${dt * 10} · เลข ${dd} อยู่หลักหน่วย มีค่า ${dd}` });
      add({ id: 'dif' + p, topic: 'หลักและค่า', type: 'number', prompt: `<span class="big">${p}</span><br>ตัวเลขในหลักสิบกับหลักหน่วย มีค่าต่างกันเท่าไร?`, answer: Math.abs(dt * 10 - dd),
        show: `${dt * 10} − ${dd} = ${dt * 10 - dd}`, explain: 'ต้องใช้ "ค่า" ของตัวเลข (หลักสิบ × 10) ไม่ใช่ตัวเลขเฉยๆ' });
    }
    const z0 = rnd(2, 9) * 10;
    add({ id: 'val0' + z0, topic: 'หลักและค่า', type: 'number', prompt: `<span class="big">${z0}</span><br>เลข 0 อยู่หลักหน่วย มีค่าเท่าไร?`, answer: 0,
      explain: 'เลข 0 ไม่ว่าจะอยู่หลักใด ก็มีค่าเท่ากับ 0' });

    // รูปกระจาย (guard repdigit 2-choice collapse + reverse form + 100 from IMG_1319 Q3)
    const e = rnd(11, 99), et = Math.floor(e / 10), eo = e % 10;
    add({ id: 'exp' + e, topic: 'รูปกระจาย', type: 'choice', prompt: `${e} เขียนในรูปกระจายได้อย่างไร?`,
      choices: options(`${et * 10} + ${eo}`, [`${et} + ${eo}`, `${eo * 10} + ${et}`, `${et * 10 + (et === 9 ? -10 : 10)} + ${eo}`, `${et * 10} + ${(eo + 1) % 10}`]),
      answer: `${et * 10} + ${eo}`, explain: `${e} = ${et * 10} + ${eo}` });
    const er = rnd(21, 99), ert = Math.floor(er / 10), ero = er % 10;
    add({ id: 'expr' + er, topic: 'รูปกระจาย', type: 'number', prompt: `<span class="big">${ert * 10} + ${ero}</span><br>เป็นรูปกระจายของจำนวนใด?`,
      answer: er, explain: `${ert * 10} + ${ero} = ${er}` });

    const m = rnd(20, 80), k = rnd(5, 19), more = Math.random() < 0.5;
    add({ id: 'mk' + m + k + more, topic: 'มากกว่า / น้อยกว่า … อยู่ …', type: 'number', prompt: `จำนวนที่${more ? 'มากกว่า' : 'น้อยกว่า'} ${m} อยู่ ${k} คือจำนวนใด?`,
      answer: more ? m + k : m - k, show: more ? `${m} + ${k} = ${m + k}` : `${m} − ${k} = ${m - k}`, explain: 'มากกว่า…อยู่ → บวก · น้อยกว่า…อยู่ → ลบ' });
    const lo = rnd(20, 90);
    add({ id: 'btw' + lo, topic: 'มากกว่า / น้อยกว่า … อยู่ …', type: 'choice', prompt: `จำนวนที่อยู่ระหว่าง ${lo} กับ ${lo + 4} คือข้อใด?`,
      choices: shuffle([`${lo + 1}, ${lo + 2}, ${lo + 3}`, `${lo}, ${lo + 1}, ${lo + 2}`, `${lo + 2}, ${lo + 3}, ${lo + 4}`]),
      answer: `${lo + 1}, ${lo + 2}, ${lo + 3}`, explain: `อยู่ระหว่าง ${lo} กับ ${lo + 4} ไม่นับหัวท้าย คือ ${lo + 1}, ${lo + 2}, ${lo + 3}` });
  }

  function fixedNumbers() {
    add({ id: 'pos100', topic: 'หลักและค่า', type: 'choice', prompt: '<span class="big">100</span><br>เลข <b>1</b> อยู่ในหลักใด และมีค่าเท่าไร?',
      choices: shuffle(['หลักร้อย มีค่า 100', 'หลักสิบ มีค่า 10', 'หลักหน่วย มีค่า 1']), answer: 'หลักร้อย มีค่า 100',
      explain: '100 มี 3 หลัก: 1 อยู่หลักร้อย มีค่า 100' });
    add({ id: 'exp100', topic: 'รูปกระจาย', type: 'choice', prompt: '<b>100 + 0 + 0</b> เป็นรูปกระจายของจำนวนใด?',
      choices: shuffle(['100', '10', '101']), answer: '100', explain: '100 + 0 + 0 = 100' });
    add({ id: 'exp100f', topic: 'รูปกระจาย', type: 'choice', prompt: '100 เขียนในรูปกระจายได้อย่างไร?',
      choices: shuffle(['100 + 0 + 0', '10 + 0 + 0', '1 + 0 + 0']), answer: '100 + 0 + 0', explain: '1 หลักร้อย (100) + 0 หลักสิบ + 0 หลักหน่วย' });
  }

  function patterns() {
    // Weight step 5 higher (reinforces IMG_1215 Q8 & IMG_1319 Q5 mistakes!)
    const step = pick([1, 2, 5, 5, 10, 10]), up = Math.random() < 0.6;
    const start = up ? rnd(10, 99 - step * 6) : rnd(10 + step * 6, 99);
    const seq = Array.from({ length: 6 }, (_, i) => start + (up ? 1 : -1) * step * i);
    const hide = rnd(2, 5);
    add({ id: 'pat' + seq, topic: 'แบบรูป นับเพิ่ม / นับลด', type: 'number',
      prompt: seq.map((v, i) => i === hide ? '<span class="blank"></span>' : v).join(', ') + '<br>จำนวนที่หายไปคือ?',
      say: seq.map((v, i) => i === hide ? 'อะไร' : v).join(', ') + ' จำนวนที่หายไปคือจำนวนใด',
      answer: seq[hide], explain: `${up ? 'นับเพิ่ม' : 'นับลด'} ครั้งละ ${step} → ${seq[hide]}` });
    const dirWord = pick([['นับเพิ่ม', 'นับลด', 'ครั้งละ'], ['เพิ่มขึ้น', 'ลดลง', 'ทีละ']]);
    const ansDir = `${up ? dirWord[0] : dirWord[1]} ${dirWord[2]} ${step}`;
    const altSteps = [1, 2, 5, 10].filter(s => s !== step);
    add({ id: 'patk' + seq, topic: 'แบบรูป นับเพิ่ม / นับลด', type: 'choice', prompt: `${seq.slice(0, 5).join(', ')}<br>เป็นความสัมพันธ์แบบใด?`,
      choices: options(ansDir, [`${up ? dirWord[1] : dirWord[0]} ${dirWord[2]} ${step}`, `${up ? dirWord[0] : dirWord[1]} ${dirWord[2]} ${pick(altSteps)}`]),
      answer: ansDir, explain: `ดูผลต่าง 2 ตัวที่อยู่ติดกัน: ${seq[0]} ไป ${seq[1]} ต่างกัน ${step} (${ansDir})` });
    add({ id: 'pats' + seq, topic: 'แบบรูป นับเพิ่ม / นับลด', type: 'number',
      prompt: `${seq.slice(0, 5).join(', ')}<br>${up ? 'เพิ่มขึ้น' : 'ลดลง'}ทีละเท่าไร?`,
      answer: step, explain: `${Math.abs(seq[1] - seq[0])} คือระยะห่างในแต่ละขั้น` });

    // hundred-chart piece (allow top row too!)
    const top = rnd(1, 7) * 10 + rnd(1, 6);
    const r = rnd(0, 2), c = rnd(0, 2);
    const cells = [0, 1, 2].map(i => [0, 1, 2].map(j => top + i * 10 + j));
    const grid = `<table class="hgrid">${cells.map((row, i) => `<tr>${row.map((v, j) => `<td>${i === r && j === c ? '?' : (i + j) % 2 && !(i === 0 && j === 0) && Math.random() < 0.35 ? '' : v}</td>`).join('')}</tr>`).join('')}</table>`;
    add({ id: 'grid' + top + r + c, topic: 'ตารางร้อย', type: 'number', prompt: 'ตารางร้อย: ช่อง <b>?</b> คือจำนวนใด?', pic: grid, answer: cells[r][c],
      explain: 'ไปทางขวา เพิ่มทีละ 1 · ลงข้างล่าง เพิ่มทีละ 10' });

    // repeating pattern: BOTH next term AND ordinal term "จำนวนที่ N" (IMG_1215 Q10-11 mistake, IMG_1267 Q6, IMG_1304 Q6!)
    const unit3 = [rnd(10, 30), rnd(31, 60), rnd(61, 99)];
    add({ id: 'rep' + unit3, topic: 'แบบรูปซ้ำ', type: 'choice',
      prompt: `${[...unit3, ...unit3].join(', ')}, <span class="blank"></span><br>จำนวนต่อไปคือจำนวนใด?`,
      say: `${[...unit3, ...unit3].join(', ')} จำนวนต่อไปคือจำนวนใด`,
      choices: shuffle(unit3.map(String)), answer: unit3[0],
      explain: `ซ้ำเป็นชุดละ 3 ตัว: ${unit3.join(', ')} → เริ่มชุดใหม่คือ ${unit3[0]}` });

    const len = pick([3, 4]);
    const s = new Set(); while (s.size < len) s.add(rnd(10, 89));
    const u = [...s];
    const target = pick(len === 3 ? [10, 12, 13, 15, 20] : [12, 16, 17, 20]);
    const ansOrd = u[(target - 1) % len];
    add({ id: 'ordp' + u.join('-') + '-' + target, topic: 'แบบรูปซ้ำ', type: 'choice',
      prompt: `${[...u, ...u].join(' , ')} , …<br><b>จำนวนที่ ${target}</b> คือจำนวนใด?`,
      say: `${[...u, ...u].join(', ')} จำนวนที่ ${target} คือจำนวนใด`,
      choices: options(ansOrd, u.filter(x => x !== ansOrd)), answer: ansOrd,
      explain: `ซ้ำชุดละ ${len} ตัว (${u.join(', ')}): นับวนทีละ ${len} จนถึงตัวที่ ${target} → ได้ ${ansOrd}` });
  }

  function order() {
    const s = new Set(); while (s.size < 5) s.add(rnd(10, 99));
    const arr = [...s], up = Math.random() < 0.5;
    const sorted = [...arr].sort((x, y) => up ? x - y : y - x);
    const bad = [...sorted]; [bad[1], bad[2]] = [bad[2], bad[1]];
    const bad2 = [...sorted].reverse();
    add({ id: 'ord' + arr, topic: 'เรียงลำดับ', type: 'choice', prompt: `${arr.join(', ')}<br>เรียงจาก<b>${up ? 'น้อยไปมาก' : 'มากไปน้อย'}</b> ข้อใดถูก?`,
      choices: shuffle([sorted.join(', '), bad.join(', '), bad2.join(', ')]), answer: sorted.join(', '),
      explain: up ? `น้อยไปมาก ดูหลักสิบน้อยสุดก่อน: ${sorted.join(', ')}` : `มากไปน้อย ดูหลักสิบมากสุดก่อน: ${sorted.join(', ')}` });
  }

  function problems() {
    const [o, u] = pick(OBJ), n1 = pick(N), n2 = pick(N.filter(x => x !== n1));
    const a = rnd(30, 75), b = rnd(11, Math.min(a - 8, 99 - a));
    const p50 = rnd(12, 42), trip = rnd(15, 45);
    const T = pick([
      [`${n1}มี${o} ${a} ${u} ได้มาเพิ่มอีก ${b} ${u} ${n1}มี${o}ทั้งหมดกี่${u}`, '+', `${a} + ${b}`, a + b, 'ได้มาเพิ่ม / ทั้งหมด → บวก (+)'],
      [`${n1}มี${o} ${a} ${u} ให้${n2}ไป ${b} ${u} ${n1}เหลือ${o}กี่${u}`, '−', `${a} − ${b}`, a - b, 'ให้ไป / เหลือ → ลบ (−)'],
      [`${n1}มี${o} ${a} ${u} ${n2}มี${o}น้อยกว่า${n1} ${b} ${u} ${n2}มี${o}กี่${u}`, '−', `${a} − ${b}`, a - b, `${n2}มีน้อยกว่า${n1} → ลบ (−)`],
      [`${n1}มี${o} ${a} ${u} ${n2}มี${o}มากกว่า${n1} ${b} ${u} ${n2}มี${o}กี่${u}`, '+', `${a} + ${b}`, a + b, `${n2}มีมากกว่า${n1} → บวก (+)`],
      [`${n1}สะสม${o}ได้ ${a} ${u} ซึ่งน้อยกว่า${n2} ${b} ${u} ${n2}สะสม${o}ได้กี่${u}`, '+', `${a} + ${b}`, a + b, `${n1}มีน้อยกว่า แปลว่า${n2}มีมากกว่า → บวก (+)`],
      [`${n1}มี${o} ${a} ${u} มีมากกว่า${n2} ${b} ${u} ${n2}มี${o}กี่${u}`, '−', `${a} − ${b}`, a - b, `${n1}มีมากกว่า แปลว่า${n2}มีน้อยกว่า → ลบ (−)`],
      [`พ่อเลี้ยงไก่ ${a} ตัว เลี้ยงเป็ด ${b} ตัว พ่อเลี้ยงเป็ดน้อยกว่าไก่กี่ตัว`, '−', `${a} − ${b}`, a - b, 'ถามว่าน้อยกว่ากี่ตัว (หาผลต่าง) → ลบ (−)'],
      [`${n1}มีเงิน ${a} บาท ${n2}มีเงิน ${b} บาท ${n1}มีเงินมากกว่า${n2}กี่บาท`, '−', `${a} − ${b}`, a - b, 'ถามว่ามากกว่ากี่บาท (หาผลต่าง) → ลบ (−)'],
      [`${n1}ซื้อโกโก้เย็น ${a} บาท ซื้อขนมเค้ก ${b} บาท ต้องจ่ายเงินรวมกันกี่บาท`, '+', `${a} + ${b}`, a + b, 'ซื้อของ 2 อย่างรวมกัน ต้องนำราคามาบวกกัน (+)'],
      [`อาและน้าอายุรวมกัน ${a} ปี อามีอายุ ${b} ปี น้าอายุกี่ปี`, '−', `${a} − ${b}`, a - b, 'รู้ผลรวมและรู้ของคนหนึ่ง หาอีกคน → ลบ (−)'],
      [`${n1}ซื้อดินสอ ${b} บาท ให้ธนบัตรใบละ 100 บาท จะได้เงินทอนกี่บาท`, 'c100', `100 − ${b}`, 100 - b, 'หาเงินทอน → เงินที่ให้ ลบ ราคาสินค้า'],
      [`${n1}ซื้อสมุด ${p50} บาท ให้ธนบัตรใบละ 50 บาท จะได้เงินทอนกี่บาท`, 'c50', `50 − ${p50}`, 50 - p50, 'หาเงินทอน → 50 − ราคาสินค้า'],
      [`${n1}เดินทางมาโรงเรียนใช้เวลา ${trip} นาที ถ้าเดินทางไปและกลับใช้เวลากี่นาที`, 'dup', `${trip} + ${trip}`, trip * 2, 'ไป-กลับ คือ 2 เที่ยว → บวกกัน 2 ครั้ง']]);
    const [text, kind, sentence, ans, why] = T;
    const wrongPS = kind === 'c100' ? [`100 + ${b} = ☐`, `${b} + ${b} = ☐`]
      : kind === 'c50' ? [`50 + ${p50} = ☐`, `100 − ${p50} = ☐`]
      : kind === 'dup' ? [`${trip} − ${trip} = ☐`, `${trip} + 2 = ☐`]
      : kind === '+' ? [`${a} − ${b} = ☐`, `${a} + ${a} = ☐`]
      : [`${a} + ${b} = ☐`, `${b} + ${b} = ☐`];
    add({ id: 'ps' + text, topic: 'ประโยคสัญลักษณ์', type: 'choice', prompt: text + '<br><b>เขียนประโยคสัญลักษณ์ได้อย่างไร?</b>',
      choices: options(`${sentence} = ☐`, wrongPS), answer: `${sentence} = ☐`, explain: why });
    add({ id: 'pa' + text, topic: 'โจทย์ปัญหาการบวก การลบ', type: 'number', secs: 70, prompt: text, answer: ans, show: `${sentence} = ${ans}`, explain: why });

    // two-step (including (+)-(-) from IMG_1218 Q3/1320 Q9 and reverse เดิมมีเงินกี่บาท from IMG_1216 Q8)
    const x = rnd(45, 90), y = rnd(10, 28), z = rnd(10, 28);
    const p1 = rnd(15, 35), p2 = rnd(12, 35), p3 = rnd(10, 25);
    const T2 = pick([
      [`${n1}มีเงิน ${x} บาท ซื้อขนม ${y} บาท ทำบุญ ${z} บาท ${n1}เหลือเงินกี่บาท`, `(${x} − ${y}) − ${z}`, x - y - z, [`(${x} + ${y}) − ${z}`, `(${x} − ${y}) + ${z}`]],
      [`${n1}มีเงิน ${x} บาท ซื้อขนม ${y} บาท แม่ให้เพิ่มอีก ${z} บาท ตอนนี้มีเงินกี่บาท`, `(${x} − ${y}) + ${z}`, x - y + z, [`(${x} − ${y}) − ${z}`, `(${x} + ${y}) + ${z}`]],
      [`${n1}มีเงิน ${p1} บาท แม่ให้เพิ่มอีก ${p2} บาท ซื้อหนังสือไป ${p3} บาท เหลือเงินกี่บาท`, `(${p1} + ${p2}) − ${p3}`, p1 + p2 - p3, [`(${p1} − ${p3}) − ${p2}`, `(${p1} + ${p2}) + ${p3}`]],
      [`${n1}ซื้อน้ำหวาน ${p1} บาท ซื้อขนม ${p2} บาท เหลือเงิน ${p3} บาท เดิม${n1}มีเงินกี่บาท`, `(${p1} + ${p2}) + ${p3}`, p1 + p2 + p3, [`(${p1} + ${p2}) − ${p3}`, `(${p1} − ${p2}) + ${p3}`]],
      [`เลี้ยงปลาไว้ ${x} ตัว ตายไป ${y} ตัว ซื้อมาเพิ่มอีก ${z} ตัว ตอนนี้มีปลากี่ตัว`, `(${x} − ${y}) + ${z}`, x - y + z, [`(${x} − ${y}) − ${z}`, `(${x} + ${y}) − ${z}`]]]);
    if (T2[2] >= 0 && T2[2] <= 100) {
      add({ id: 'p2' + T2[0], topic: 'โจทย์ 2 ขั้นตอน', type: 'number', secs: 90, prompt: T2[0], answer: T2[2], show: `${T2[1]} = ${T2[2]}`,
        explain: `ประโยคสัญลักษณ์: ${T2[1]} = ${T2[2]} (ทำในวงเล็บก่อน)` });
      add({ id: 'p2s' + T2[0], topic: 'ประโยคสัญลักษณ์', type: 'choice', prompt: T2[0] + '<br><b>ประโยคสัญลักษณ์ข้อใดถูกต้อง?</b>',
        choices: options(`${T2[1]} = ☐`, T2[3].map(s => `${s} = ☐`)), answer: `${T2[1]} = ☐`,
        explain: `อ่านทีละขั้นตามเรื่อง → ${T2[1]} = ☐` });
    }

    const c = rnd(20, 70), d = rnd(11, 99 - c);
    add({ id: 'add' + c + d, topic: 'บวก ลบ', type: 'number', prompt: `<span class="big">${c} + ${d} = ?</span>`, answer: c + d, say: `${thaiWord(c)} บวก ${thaiWord(d)}`,
      explain: c % 10 + d % 10 >= 10 ? `หลักหน่วย: ${c % 10} + ${d % 10} = ${c % 10 + d % 10} ทด 1 ในหลักสิบ → ${c + d}` : `${c} + ${d} = ${c + d}` });
    const f = rnd(40, 99), g = rnd(11, f - 5);
    add({ id: 'sub' + f + g, topic: 'บวก ลบ', type: 'number', prompt: `<span class="big">${f} − ${g} = ?</span>`, answer: f - g, say: `${thaiWord(f)} ลบ ${thaiWord(g)}`,
      explain: f % 10 < g % 10 ? `หลักหน่วยลบไม่ได้ ต้องกระจาย (ยืม) 1 สิบ → ${f} − ${g} = ${f - g}` : `${f} − ${g} = ${f - g}` });

    // หาตัวไม่ทราบค่า (all 4 forms!)
    const h = rnd(25, 90), j = rnd(6, h - 6);
    const unkForm = pick([
      [`${j} + ☐ = ${h}`, h - j, `☐ = ${h} − ${j} = ${h - j}`],
      [`☐ + ${j} = ${h}`, h - j, `☐ = ${h} − ${j} = ${h - j}`],
      [`${h} − ☐ = ${j}`, h - j, `☐ = ${h} − ${j} = ${h - j}`],
      [`☐ − ${j} = ${h - j}`, h, `☐ = ${h - j} + ${j} = ${h}`]]);
    add({ id: 'unk' + unkForm[0], topic: 'หาตัวไม่ทราบค่า', type: 'number', prompt: `<span class="big">${unkForm[0]}</span><br>จำนวนใน ☐ คือเท่าไร?`,
      answer: unkForm[1], say: false, explain: unkForm[2] });
  }

  SG.register({
    id: 'math_th', name: 'คณิตศาสตร์', icon: '➕', color: '#ffa62b', exam: '2026-12-17', lang: 'th',
    pool() {
      Q.length = 0;
      fixedNumbers();
      for (let i = 0; i < 6; i++) { numbers(); patterns(); order(); problems(); }
      const s = new Set(); return Q.filter(q => !s.has(q.id) && s.add(q.id));
    }
  });
})();
