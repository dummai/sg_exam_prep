/* Mathematics IEP (ค11201) – midterm: numbers to 100, addition and subtraction within 100,
   time, multiplication. Question styles follow the class review sheets (a/b/c choices,
   "difference between", "Write 54 in words", word problems with units, listening part). */
(function () {
  const { rnd, pick, options, nearNums, numWord, clockSVG, groupsHTML, shuffle } = SG;

  const ITEMS = [ // [singular, plural, per-item count noun for "each X has N Y"]
    ['apple', 'apples'], ['pencil', 'pencils'], ['candy', 'candies'], ['book', 'books'],
    ['mango', 'mangoes'], ['sticker', 'stickers'], ['ball', 'balls'], ['flower', 'flowers'], ['bird', 'birds']];
  const NAMES = ['Anna', 'Bene', 'Theme', 'Phupha', 'Nont', 'Ploy', 'Kim', 'Sam', 'Makin', 'Bonus'];
  const LEGS = [ // animal, part, count, emoji
    ['giraffe', 'eyes', 2, '🦒'], ['elephant', 'ears', 2, '🐘'], ['dog', 'legs', 4, '🐕'], ['bird', 'wings', 2, '🐦'],
    ['ladybird', 'legs', 6, '🐞'], ['cat', 'legs', 4, '🐈'], ['duck', 'legs', 2, '🦆'], ['spider', 'legs', 8, '🕷️'],
    ['rabbit', 'ears', 2, '🐇'], ['cow', 'legs', 4, '🐄']];
  const PACKS = [ // container, things, emoji
    ['box', 'pencils', '✏️'], ['bag', 'candies', '🍬'], ['basket', 'apples', '🍎'], ['pack', 'bottles of water', '💧'],
    ['team', 'students', '🧒'], ['plate', 'cookies', '🍪'], ['vase', 'flowers', '🌷']];

  const Q = [];
  const add = q => Q.push(Object.assign({ lang: 'en' }, q));

  function numbers() {
    const n = rnd(21, 99);
    const t = Math.floor(n / 10), o = n % 10;
    if (o !== t && o !== 0) {
      add({ id: 'tens' + n, topic: 'Place value', type: 'choice', prompt: `In <span class="big">${n}</span>, what digit is in the <b>tens</b> place?`,
        choices: options(t, [o, t * 10]), answer: t, explain: `${n} = ${t} tens and ${o} ones. The tens digit is ${t} (not ${t * 10}).` });
      add({ id: 'ones' + n, topic: 'Place value', type: 'choice', prompt: `In <span class="big">${n}</span>, what digit is in the <b>ones</b> place?`,
        choices: options(o, [t, o * 10, t * 10]), answer: o, explain: `${n} = ${t * 10} + ${o}. The ones digit is ${o}.` });
    }
    add({ id: 'hund', topic: 'Place value', type: 'choice', prompt: 'In <span class="big">100</span>, what is the digit in the <b>hundreds</b> place?',
      choices: options(1, [10, 100, 0]), answer: 1, explain: '100 = 1 hundred, 0 tens, 0 ones. The digit is 1.' });
    const m = rnd(12, 99);
    add({ id: 'exp' + m, topic: 'Expanded form', type: 'choice', prompt: `Write <span class="big">${m}</span> in expanded form.`,
      choices: options(`${m - m % 10} + ${m % 10}`, [`${m % 10 * 10} + ${Math.floor(m / 10)}`, `${Math.floor(m / 10)} + ${m % 10}`, `${m - m % 10 + 10} + ${m % 10}`]),
      answer: `${m - m % 10} + ${m % 10}` });
    const b = rnd(11, 99);
    add({ id: 'bef' + b, topic: 'Before / after', type: 'choice', prompt: `What number comes <b>before</b> ${b}?`,
      choices: options(b - 1, [b + 1, b - 10, b + 2]), answer: b - 1 });
    const a2 = rnd(10, 98);
    add({ id: 'aft' + a2, topic: 'Before / after', type: 'number', prompt: `What number comes <b>after</b> ${a2}?`, answer: a2 + 1 });
    const bt = rnd(11, 98);
    add({ id: 'betw' + bt, topic: 'Before / after', type: 'number', prompt: `What number is <b>between</b> ${bt - 1} and ${bt + 1}?`, answer: bt });
    // greatest / fewest
    const three = shuffle([rnd(20, 99), rnd(20, 99), rnd(20, 99)]).filter((v, i, a) => a.indexOf(v) === i);
    if (three.length === 3) {
      const big = Math.max(...three), small = Math.min(...three);
      add({ id: 'gr' + three, topic: 'Compare numbers', type: 'choice', prompt: `${three.join('&nbsp;&nbsp;&nbsp;')}<br>Which number is the <b>greatest</b>?`,
        choices: three.map(String), answer: big, say: `${three.join(', ')}. Which number is the greatest?` });
      add({ id: 'fw' + three, topic: 'Compare numbers', type: 'choice', prompt: `${three.join('&nbsp;&nbsp;&nbsp;')}<br>Which number is the <b>fewest</b>?`,
        choices: three.map(String), answer: small, say: `${three.join(', ')}. Which number is the fewest?` });
    }
    // order lists
    const mk = () => { const s = new Set(); while (s.size < 3) s.add(rnd(10, 99)); return [...s]; };
    const good = mk().sort((x, y) => y - x);
    const bad1 = mk(), bad2 = mk();
    if (bad1.join() !== [...bad1].sort((x, y) => y - x).join() && bad2.join() !== [...bad2].sort((x, y) => y - x).join()) {
      add({ id: 'ord' + good, topic: 'Order numbers', type: 'choice', prompt: 'Arrange the numbers from the <b>greatest</b> to the <b>fewest</b>. Which one is correct?',
        choices: options(good.join(', '), [bad1.join(', '), bad2.join(', ')]), answer: good.join(', '),
        explain: 'Start with the biggest tens digit.' });
    }
    // compare with symbols
    const x = rnd(10, 99), y = rnd(10, 99);
    add({ id: 'cmp' + x + '-' + y, topic: 'Compare numbers', type: 'choice', prompt: `${x} <span class="blank"></span> ${y}`,
      choices: ['>', '<', '='], answer: x > y ? '>' : x < y ? '<' : '=', say: `Which sign goes between ${x} and ${y}?`,
      explain: 'The mouth opens to the bigger number.' });
    // number words
    const w = rnd(21, 99);
    add({ id: 'wd' + w, topic: 'Number words', type: 'choice', prompt: `What is number <span class="big">${w}</span> in words?`,
      choices: options(numWord(w), [numWord((w % 10) * 10 + Math.floor(w / 10) || 11), numWord(w + 10 > 99 ? w - 10 : w + 10), numWord(w % 10 === 9 ? w - 1 : w + 1)]),
      answer: numWord(w), listen: true, say: `What is number ${w} in words?` });
    const w2 = rnd(21, 99);
    add({ id: 'num' + w2, topic: 'Number words', type: 'number', prompt: `Write <b>${numWord(w2)}</b> in numeral.`, answer: w2 });
    const w3 = pick([14, 15, 18, 40, 50, 54, 55, 58, 15, 30, 33, 45, 72, 80, 88, 90, 99, 12, 20]);
    add({ id: 'ww' + w3, topic: 'Spell number words', type: 'write', lines: 'four', prompt: `Write <span class="big">${w3}</span> in words.`,
      answer: numWord(w3), answerSay: numWord(w3), secs: 70, explain: 'Watch out: fifty (not fivety), forty (no u), fifteen.' });
  }

  function addition() {
    const a = rnd(11, 69), b = rnd(11, 99 - a);
    const s = a + b;
    add({ id: 'sum' + a + '+' + b, topic: 'Addition', type: 'choice', prompt: `What is <span class="big">${a} + ${b}</span>?`, choices: options(s, nearNums(s)), answer: s,
      explain: a % 10 + b % 10 >= 10 ? `Ones: ${a % 10} + ${b % 10} = ${a % 10 + b % 10}, carry 1 ten.` : '' });
    const c = rnd(10, 60), d = rnd(10, 99 - c);
    add({ id: 'sumw' + c + '+' + d, topic: 'Addition', type: 'choice', prompt: `What is the sum of ${c} + ${d}?`,
      choices: options(numWord(c + d), nearNums(c + d, 11, 99).map(numWord)), answer: numWord(c + d) });
    const e = rnd(10, 60), f = rnd(10, 99 - e);
    add({ id: 'sumn' + e + '+' + f, topic: 'Addition', type: 'number', prompt: `<span class="big">${e} + ${f} = ?</span>`, answer: e + f, say: `${e} plus ${f}` });
    // which sum is greatest / fewest
    const sums = []; while (sums.length < 3) { const p = rnd(10, 60), r = rnd(5, 99 - p); if (!sums.some(z => z[0] + z[1] === p + r)) sums.push([p, r]); }
    const kind = pick(['greatest', 'fewest']);
    const val = z => z[0] + z[1];
    const best = sums.reduce((m2, z) => (kind === 'greatest' ? val(z) > val(m2) : val(z) < val(m2)) ? z : m2);
    add({ id: 'wsum' + sums, topic: 'Addition', type: 'choice', prompt: `Which is the <b>${kind}</b> number?`,
      choices: sums.map(z => `${z[0]} + ${z[1]}`), answer: `${best[0]} + ${best[1]}`,
      explain: sums.map(z => `${z[0]} + ${z[1]} = ${val(z)}`).join(', ') });
    // word problems
    const [it, its] = pick(ITEMS), n1 = pick(NAMES), n2 = pick(NAMES.filter(z => z !== n1));
    const g = rnd(15, 60), h = rnd(5, 99 - g);
    add({ id: 'wpa1' + g + it, topic: 'Word problems (+ / −)', type: 'number', secs: 70,
      prompt: `${n1} has ${g} ${its}. ${n2} gives ${n1} ${h} more ${its}. How many ${its} does ${n1} have now?`,
      answer: g + h, show: `${g} + ${h} = ${g + h} ${its}`, explain: '"gives more" means ADD (+).' });
    const k = rnd(20, 70), l = rnd(3, 99 - k);
    add({ id: 'wpa2' + k + it, topic: 'Word problems (+ / −)', type: 'choice', secs: 60,
      prompt: `${n1} has ${k} ${its}. ${n2} has ${l} <b>more</b> ${its} than ${n1}. How many ${its} does ${n2} have?`,
      choices: options(`${k} + ${l} = ${k + l}`, [`${k} − ${l} = ${k - l}`, `${k} + ${l} = ${k + l + 10}`]), answer: `${k} + ${l} = ${k + l}`,
      explain: '"more than" means ADD.' });
  }

  function subtraction() {
    const a = rnd(30, 99), b = rnd(11, a - 5);
    add({ id: 'diff' + a + '-' + b, topic: 'Subtraction', type: 'choice', prompt: `What is the difference between ${a} and ${b}?`,
      choices: options(a - b, nearNums(a - b)), answer: a - b, explain: a % 10 < b % 10 ? `Borrow: ${a % 10} is smaller than ${b % 10}, so take 1 ten.` : `${a} − ${b} = ${a - b}` });
    const c = rnd(30, 99), d = rnd(11, c - 5);
    add({ id: 'diffn' + c + '-' + d, topic: 'Subtraction', type: 'number', prompt: `<span class="big">${c} − ${d} = ?</span>`, answer: c - d, say: `${c} minus ${d}`,
      explain: c % 10 < d % 10 ? 'Remember to borrow 1 ten!' : '' });
    const e = rnd(40, 99), f = rnd(11, e - 10);
    add({ id: 'diffw' + e + '-' + f, topic: 'Subtraction', type: 'choice', prompt: `What is the difference between ${e} − ${f}?`,
      choices: options(numWord(e - f), nearNums(e - f, 1, 99).map(numWord)), answer: numWord(e - f) });
    const [it, its] = pick(ITEMS), n1 = pick(NAMES), n2 = pick(NAMES.filter(z => z !== n1));
    const g = rnd(40, 99), h = rnd(11, g - 10);
    add({ id: 'wps1' + g + it, topic: 'Word problems (+ / −)', type: 'choice', secs: 60,
      prompt: `${n1} eats ${g} ${its}. ${n2} eats ${h} <b>fewer</b> ${its} than ${n1}. How many ${its} does ${n2} eat?`,
      choices: options(`${g} − ${h} = ${g - h}`, [`${g} + ${h} = ${g + h}`, `${g} − ${h} = ${g - h + 10}`]), answer: `${g} − ${h} = ${g - h}`,
      explain: '"fewer than" means SUBTRACT (−).' });
    const S = pick([['students in a school', 'students go home', 'students'], ['birds in a tree', 'birds fly away', 'birds'],
      ['fish in a pond', 'fish swim away', 'fish'], ['cars in a car park', 'cars drive away', 'cars'], ['cookies on a plate', 'cookies are eaten', 'cookies']]);
    const k = rnd(40, 99), l = rnd(11, k - 10);
    add({ id: 'wps2' + k + S[2], topic: 'Word problems (+ / −)', type: 'number', secs: 70,
      prompt: `There are ${k} ${S[0]}. ${l} ${S[1]}. How many ${S[2]} are left?`, answer: k - l, show: `${k} − ${l} = ${k - l} ${S[2]}`,
      explain: '"left" means SUBTRACT.' });
    // add or subtract?
    const p = rnd(20, 60), q = rnd(5, 30);
    const story = pick([
      [`There are ${p} boys. There are ${q} fewer girls than boys. How many girls are there?`, '−'],
      [`A seller sold ${p} watermelons. She sold ${q} more durians than watermelons. How many durians did she sell?`, '+'],
      [`${pick(NAMES)} has ${p} stickers. He gives away ${q} stickers. How many stickers are left?`, '−'],
      [`There are ${p} red balls and ${q} blue balls. How many balls are there altogether?`, '+']]);
    add({ id: 'op' + story[0].slice(0, 30) + p, topic: 'Word problems (+ / −)', type: 'choice', prompt: story[0] + '<br><b>Which number sentence is correct?</b>',
      choices: shuffle([`${p} + ${q}`, `${p} − ${q}`]), answer: `${p} ${story[1]} ${q}`,
      explain: 'more / altogether / gives more → +   ·   fewer / left / gives away / fly away → −' });
  }

  function time() {
    const h = rnd(1, 12), half = Math.random() < 0.5;
    const name = hh => half ? `half past ${hh}` : `${hh} o'clock`;
    const wrongs = [name(h % 12 + 1), name(h === 1 ? 12 : h - 1), half ? `${h} o'clock` : `half past ${h}`, name((h + 5) % 12 + 1)];
    add({ id: 'clk' + h + half, topic: 'Telling time', type: 'choice', prompt: 'What time is it?', pic: clockSVG(h, half ? 30 : 0),
      choices: options(name(h), wrongs), answer: name(h),
      explain: half ? 'Long hand on 6 = half past. Short hand is just after the hour.' : 'Long hand on 12 = o\'clock. Short hand shows the hour.' });
    const h2 = rnd(1, 12), half2 = Math.random() < 0.5;
    const label = half2 ? `half past ${h2}` : `${h2} o'clock`;
    const alts = shuffle([[h2, half2], [h2 % 12 + 1, half2], [h2, !half2]]);
    add({ id: 'clkp' + h2 + half2, topic: 'Telling time', type: 'choice', optHTML: true, prompt: `Which clock shows <b>${label}</b>?`,
      choices: alts.map(([x, y]) => clockSVG(x, y ? 30 : 0)), answer: clockSVG(h2, half2 ? 30 : 0), show: label });
  }

  function multiplication() {
    const a = rnd(2, 5), b = rnd(2, 9);
    add({ id: 'prod' + a + 'x' + b, topic: 'Multiplication', type: 'choice', prompt: `What is the product of <span class="big">${a} × ${b}</span>?`,
      choices: options(a * b, [a + b, a * b + a, a * b - b, a * (b + 1)]), answer: a * b, say: `What is the product of ${a} multiply by ${b}?`, listen: Math.random() < 0.4 });
    const c = rnd(2, 5), d = rnd(2, 9);
    add({ id: 'prodn' + c + 'x' + d, topic: 'Multiplication', type: 'number', prompt: `<span class="big">${c} × ${d} = ?</span>`, answer: c * d, say: `${c} times ${d}` });
    const e = rnd(2, 5), f = rnd(2, 6);
    const rep = (x, y) => Array(x).fill(y).join(' + ');
    add({ id: 'rep' + e + 'x' + f, topic: 'Multiplication', type: 'choice', prompt: `Which addition sentence shows <b>${e} × ${f}</b>?`,
      choices: options(rep(e, f), [rep(f, e === f ? e + 1 : e), rep(e, f + 1), rep(e + 1, f)]), answer: rep(e, f),
      explain: `${e} × ${f} means ${e} groups of ${f}.` });
    const [cont, things, em] = pick(PACKS); const g = rnd(2, 5), each = rnd(2, 6);
    add({ id: 'grp' + g + 'x' + each + cont, topic: 'Multiplication', type: 'number', prompt: `${g} groups of ${each}. How many altogether?`,
      pic: groupsHTML(g, each, em), answer: g * each, show: `${g} × ${each} = ${g * each}` });
    const [an, part, cnt, aem] = pick(LEGS); const nA = rnd(2, cnt >= 6 ? 3 : 9);
    const ans = `${nA * cnt} ${part}`;
    add({ id: 'leg' + an + nA, topic: 'Multiplication word problems', type: 'choice',
      prompt: `There are ${nA} ${an}s. Each ${an} has ${cnt} ${part}. How many ${part} are there altogether?`, pic: aem.repeat(nA),
      choices: options(ans, [`${nA * cnt} ${an}s`, `${nA + cnt} ${part}`, `${nA * cnt + cnt} ${part}`]), answer: ans,
      explain: `${nA} × ${cnt} = ${nA * cnt}. The answer counts ${part}, not ${an}s!` });
    const [cont2, things2] = pick(PACKS); const g2 = rnd(2, 5), e2 = rnd(3, 9);
    add({ id: 'pack' + cont2 + g2 + e2, topic: 'Multiplication word problems', type: 'choice',
      prompt: `There are ${g2} ${cont2 === 'box' ? 'boxes' : cont2 + 's'}. Each ${cont2} has ${e2} ${things2}. How many ${things2} are there altogether?`,
      choices: options(`${g2 * e2} ${things2}`, [`${g2 + e2} ${things2}`, `${g2 * e2 + e2} ${things2}`, `${g2 * e2 - g2} ${things2}`]), answer: `${g2 * e2} ${things2}`,
      explain: `${g2} × ${e2} = ${g2 * e2}` });
    const st = rnd(2, 5), kids = rnd(3, 9);
    add({ id: 'stk' + st + kids, topic: 'Multiplication word problems', type: 'number', listen: true,
      prompt: '🎧 Listen and answer.', say: `A teacher gives ${st} stickers to each of her ${kids} students. How many stickers does she give altogether?`,
      answer: st * kids, show: `${kids} × ${st} = ${st * kids} stickers` });
  }

  const VOCAB = [['equal', 'เท่ากัน'], ['time', 'เวลา'], ['hour', 'ชั่วโมง'], ['product', 'ผลคูณ'], ['ones', 'หลักหน่วย'], ['tens', 'หลักสิบ'],
    ['coin', 'เหรียญ'], ['banknote', 'ธนบัตร'], ['group', 'กลุ่ม'], ['share', 'แบ่งปัน'], ['difference', 'ผลต่าง'], ['sum', 'ผลบวก'],
    ['greatest', 'มากที่สุด'], ['fewest', 'น้อยที่สุด'], ['altogether', 'ทั้งหมด'], ['half past', 'สามสิบนาที (ครึ่ง)'], ["o'clock", 'นาฬิกา (ตรง)']];
  function vocab() {
    const set = SG.sample(VOCAB, 4);
    add({ id: 'voc' + set.map(v => v[0]).join(), topic: 'Math words', type: 'match', pairs: set, prompt: 'Match the English word with its Thai meaning.', sayLeft: 'en' });
    const v = pick(VOCAB);
    add({ id: 'voc1' + v[0], topic: 'Math words', type: 'choice', prompt: `<span class="big">${v[1]}</span><br>in English is …`, sayLang: 'th', say: v[1],
      choices: options(v[0], VOCAB.map(z => z[0])), answer: v[0] });
  }

  SG.register({
    id: 'math_iep', name: 'Math IEP', icon: '🔢', color: '#118ab2', exam: '2026-12-14', lang: 'en',
    pool() {
      Q.length = 0;
      for (let i = 0; i < 6; i++) { numbers(); addition(); subtraction(); time(); multiplication(); }
      vocab(); vocab(); vocab();
      const seenIds = new Set(); // drop accidental duplicates from random generation
      return Q.filter(q => !seenIds.has(q.id) && seenIds.add(q.id));
    }
  });
})();
