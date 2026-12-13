/* Mathematics IEP (ค11201) – midterm: numbers to 100, addition and subtraction within 100,
   time, multiplication. Question styles follow the class review sheets (a/b/c choices,
   "difference between", "Write 54 in words", word problems with units, and the 5-pt Listening test). */
(function () {
  const { rnd, pick, options, nearNums, numWord, clockSVG, groupsHTML, shuffle } = SG;

  const ITEMS = [
    ['apple', 'apples'], ['pencil', 'pencils'], ['candy', 'candies'], ['book', 'books'],
    ['mango', 'mangoes'], ['sticker', 'stickers'], ['ball', 'balls'], ['flower', 'flowers'],
    ['bird', 'birds'], ['watermelon', 'watermelons'], ['durian', 'durians']];
  const NAMES = ['Anna', 'Bene', 'Theme', 'Phupha', 'Nont', 'Ploy', 'Kim', 'Sam', 'Makin', 'Bonus'];
  const LEGS = [
    ['giraffe', 'eyes', 2, '🦒'], ['elephant', 'ears', 2, '🐘'], ['dog', 'legs', 4, '🐕'], ['bird', 'wings', 2, '🐦'],
    ['ladybird', 'legs', 6, '🐞'], ['cat', 'legs', 4, '🐈'], ['duck', 'legs', 2, '🦆'], ['spider', 'legs', 8, '🕷️'],
    ['rabbit', 'ears', 2, '🐇'], ['cow', 'legs', 4, '🐄'], ['shiba inu', 'ears', 2, '🐕']];
  const PACKS = [
    ['box', 'pencils', '✏️'], ['bag', 'candies', '🍬'], ['basket', 'apples', '🍎'], ['pack', 'bottles of water', '💧'],
    ['team', 'students', '🧒'], ['plate', 'cookies', '🍪'], ['vase', 'flowers', '🌷'], ['basket', 'watermelons', '🍉']];

  const Q = [];
  const add = q => Q.push(Object.assign({ lang: 'en' }, q));

  function wordDistractors(w) {
    const t = Math.floor(w / 10), o = w % 10;
    const cands = [];
    if (o > 0 && o !== t) cands.push(o * 10 + t);
    if (o === 0 && t >= 2 && t <= 9) cands.push(10 + t); // 30 vs 13, 50 vs 15
    cands.push(w + 10 <= 99 ? w + 10 : w - 10);
    cands.push(w - 10 >= 11 ? w - 10 : w + 20);
    cands.push(o === 9 ? w - 1 : w + 1);
    cands.push(o === 0 ? w + 2 : w - 1);
    return [...new Set(cands)].filter(v => v >= 10 && v <= 99 && v !== w).map(numWord);
  }

  function numbers() {
    const n = rnd(21, 99);
    const t = Math.floor(n / 10), o = n % 10;
    if (o !== t && o !== 0) {
      add({ id: 'tens' + n, topic: 'Place value', type: 'choice', prompt: `In <span class="big">${n}</span>, what <b>digit</b> is in the <b>tens</b> place?`,
        choices: options(t, [o, t * 10]), answer: t,
        explain: `${n} = ${t} tens and ${o} ones. The tens DIGIT is ${t} (its value is ${t * 10}).` });
      add({ id: 'ones' + n, topic: 'Place value', type: 'choice', prompt: `In <span class="big">${n}</span>, what <b>digit</b> is in the <b>ones</b> place?`,
        choices: options(o, [t, o * 10, t * 10]), answer: o,
        explain: `${n} = ${t * 10} + ${o}. The ones DIGIT is ${o}.` });
      add({ id: 'valt' + n, topic: 'Place value', type: 'choice', prompt: `In <span class="big">${n}</span>, what is the <b>value</b> of the digit <b>${t}</b>?`,
        choices: options(t * 10, [t, o * 10, o]), answer: t * 10,
        explain: `The digit ${t} is in the tens place, so its VALUE is ${t * 10} (not ${t}).` });
      add({ id: 'valo' + n, topic: 'Place value', type: 'choice', prompt: `In <span class="big">${n}</span>, what is the <b>value</b> of the digit <b>${o}</b>?`,
        choices: options(o, [o * 10, t * 10, t]), answer: o,
        explain: `The digit ${o} is in the ones place, so its VALUE is ${o}.` });
    }
    const z0 = rnd(2, 9) * 10;
    add({ id: 'zero' + z0, topic: 'Place value', type: 'choice', prompt: `In <span class="big">${z0}</span>, what digit is in the <b>ones</b> place?`,
      choices: options(0, [z0 / 10, 10]), answer: 0, explain: `${z0} = ${z0 / 10} tens and 0 ones. The ones digit is 0.` });
    add({ id: 'hund', topic: 'Place value', type: 'choice', prompt: 'In <span class="big">100</span>, what is the <b>digit</b> in the <b>hundreds</b> place?',
      choices: options(1, [10, 100, 0]), answer: 1, explain: '100 = 1 hundred, 0 tens, 0 ones. The digit is 1 (not 10 or 100).' });
    add({ id: 'hundv', topic: 'Place value', type: 'choice', prompt: 'In <span class="big">100</span>, what is the <b>value</b> of the digit <b>1</b>?',
      choices: options(100, [1, 10]), answer: 100, explain: '1 in the hundreds place has a value of 100.' });

    // expanded form (forward + reverse)
    const m = rnd(12, 99), mt = Math.floor(m / 10), mo = m % 10;
    const expWrong = [`${mo * 10} + ${mt}`, `${mt} + ${mo}`, `${mt * 10 + (mt === 9 ? -10 : 10)} + ${mo}`, `${mt * 10} + ${(mo + 1) % 10}`];
    add({ id: 'exp' + m, topic: 'Expanded form', type: 'choice', prompt: `Write <span class="big">${m}</span> in expanded form.`,
      choices: options(`${mt * 10} + ${mo}`, expWrong), answer: `${mt * 10} + ${mo}`,
      explain: `${m} has ${mt} tens (${mt * 10}) and ${mo} ones (${mo}) → ${mt * 10} + ${mo}.` });
    const mr = rnd(21, 99), mrt = Math.floor(mr / 10), mro = mr % 10;
    add({ id: 'expr' + mr, topic: 'Expanded form', type: 'number', prompt: `What number is <span class="big">${mrt * 10} + ${mro}</span>?`,
      answer: mr, explain: `${mrt * 10} + ${mro} = ${mr}.` });

    // before / after / between
    const b = rnd(11, 99);
    add({ id: 'bef' + b, topic: 'Before / after', type: 'choice', prompt: `What number comes <b>before</b> ${b}?`,
      choices: options(b - 1, [b + 1, b - 10, b + 2]), answer: b - 1, explain: `Before means 1 less: ${b} − 1 = ${b - 1}.` });
    const a2 = rnd(10, 98);
    add({ id: 'aft' + a2, topic: 'Before / after', type: 'number', prompt: `What number comes <b>after</b> ${a2}?`,
      answer: a2 + 1, explain: `After means 1 more: ${a2} + 1 = ${a2 + 1}.` });
    const bt = rnd(11, 98);
    add({ id: 'betw' + bt, topic: 'Before / after', type: 'number', prompt: `What number is <b>between</b> ${bt - 1} and ${bt + 1}?`,
      answer: bt, explain: `${bt - 1}, ${bt}, ${bt + 1} → ${bt} is in the middle.` });

    // greatest / fewest
    const three = shuffle([rnd(20, 99), rnd(20, 99), rnd(20, 99)]).filter((v, i, a) => a.indexOf(v) === i);
    if (three.length === 3) {
      const big = Math.max(...three), small = Math.min(...three);
      add({ id: 'gr' + three, topic: 'Compare numbers', type: 'choice', prompt: `${three.join('&nbsp;&nbsp;&nbsp;')}<br>Which number is the <b>greatest</b>?`,
        choices: three.map(String), answer: big, say: `${three.join(', ')}. Which number is the greatest?`,
        explain: `Greatest = biggest number. Compare the tens digit first: ${big}.` });
      add({ id: 'fw' + three, topic: 'Compare numbers', type: 'choice', prompt: `${three.join('&nbsp;&nbsp;&nbsp;')}<br>Which number is the <b>fewest</b>?`,
        choices: three.map(String), answer: small, say: `${three.join(', ')}. Which number is the fewest?`,
        explain: `Fewest = smallest number. Compare the tens digit first: ${small}.` });
    }

    // order lists: BOTH greatest->fewest AND fewest->greatest, plus same-number permutation style
    const mk = (len = 3) => { const s = new Set(); while (s.size < len) s.add(rnd(12, 98)); return [...s]; };
    const asc = Math.random() < 0.5;
    const nums3 = mk(3);
    const sorted3 = [...nums3].sort((x, y) => asc ? x - y : y - x);
    const rev3 = [...sorted3].reverse();
    const mix3 = [sorted3[1], sorted3[0], sorted3[2]];
    add({ id: 'ordp' + asc + sorted3, topic: 'Order numbers', type: 'choice',
      prompt: `Arrange <b>${nums3.join(', ')}</b> from the <b>${asc ? 'fewest to the greatest' : 'greatest to the fewest'}</b>.`,
      choices: shuffle([sorted3.join(', '), rev3.join(', '), mix3.join(', ')]), answer: sorted3.join(', '),
      explain: asc ? `Fewest to greatest = smallest first: ${sorted3.join(', ')}.` : `Greatest to fewest = biggest first: ${sorted3.join(', ')}.` });
    const good = mk(3).sort((x, y) => y - x);
    const bad1 = mk(3), bad2 = mk(3);
    if (bad1.join() !== [...bad1].sort((x, y) => y - x).join() && bad2.join() !== [...bad2].sort((x, y) => y - x).join()) {
      add({ id: 'ord' + good, topic: 'Order numbers', type: 'choice', prompt: 'Arrange the numbers from the <b>greatest</b> to the <b>fewest</b>. Which one is correct?',
        choices: options(good.join(', '), [bad1.join(', '), bad2.join(', ')]), answer: good.join(', '),
        explain: 'Start with the biggest tens digit and go down.' });
    }

    // compare with symbols (include = sometimes)
    const x = rnd(10, 99), y = Math.random() < 0.15 ? x : rnd(10, 99);
    add({ id: 'cmp' + x + '-' + y, topic: 'Compare numbers', type: 'choice', prompt: `${x} <span class="blank"></span> ${y}`,
      choices: ['>', '<', '='], answer: x > y ? '>' : x < y ? '<' : '=', say: `Which sign goes between ${x} and ${y}?`,
      explain: x === y ? 'Both numbers are the same → =' : 'The mouth opens to the bigger number.' });

    // number words (written reading + numeral)
    const w = rnd(21, 99);
    add({ id: 'wd' + w, topic: 'Number words', type: 'choice', prompt: `What is number <span class="big">${w}</span> in words?`,
      choices: options(numWord(w), wordDistractors(w)), answer: numWord(w), say: false,
      explain: `${w} = ${numWord(w)}.` });
    const w2 = rnd(21, 99);
    add({ id: 'num' + w2, topic: 'Number words', type: 'number', prompt: `Write <b>${numWord(w2)}</b> in numeral.`,
      answer: w2, explain: `${numWord(w2)} = ${w2}.` });
    const w3 = pick([12, 14, 15, 18, 20, 30, 33, 40, 45, 50, 54, 55, 58, 72, 80, 88, 90, 99]);
    add({ id: 'ww' + w3, topic: 'Spell number words', type: 'write', lines: 'four', prompt: `Write <span class="big">${w3}</span> in words.`,
      answer: numWord(w3), answerSay: numWord(w3), secs: 70, explain: 'Watch out: fifty (not fivety), forty (no u), fifteen, eighty.' });
  }

  function spellTraps() {
    const TRAPS = [
      [54, 'fifty-four', ['fivety-four', 'fifty-for'], '50 is spelled fifty (not fivety!).'],
      [50, 'fifty', ['fivety', 'fifteen'], '50 = fifty · 15 = fifteen.'],
      [40, 'forty', ['fourty', 'fourteen'], '40 = forty (no u!) · 14 = fourteen.'],
      [48, 'forty-eight', ['fourty-eight', 'forty-ate'], '40 is spelled forty (no u).'],
      [15, 'fifteen', ['fiveteen', 'fifty'], '15 = fifteen (not fiveteen).'],
      [80, 'eighty', ['eightty', 'eighteen'], '80 = eighty (only one t).'],
      [72, 'seventy-two', ['seventy-too', 'seventeen-two'], '70 = seventy · 2 = two → seventy-two.'],
      [12, 'twelve', ['twelf', 'twenty'], '12 = twelve · 20 = twenty.']];
    TRAPS.forEach(([n, ok, bad, ex]) => add({ id: 'spt' + n, topic: 'Spell number words', type: 'choice',
      prompt: `How do you spell <span class="big">${n}</span> correctly?`, say: false,
      choices: shuffle([ok, ...bad]), answer: ok, explain: ex }));
  }

  function addition() {
    const a = rnd(11, 69), b = rnd(11, 99 - a);
    const s = a + b;
    add({ id: 'sum' + a + '+' + b, topic: 'Addition', type: 'choice', prompt: `What is <span class="big">${a} + ${b}</span>?`, choices: options(s, nearNums(s)), answer: s,
      explain: a % 10 + b % 10 >= 10 ? `Ones: ${a % 10} + ${b % 10} = ${a % 10 + b % 10}, carry 1 ten → ${s}.` : `${a} + ${b} = ${s}.` });
    const c = rnd(10, 60), d = rnd(10, 99 - c);
    add({ id: 'sumw' + c + '+' + d, topic: 'Addition', type: 'choice', prompt: `What is the sum of ${c} and ${d}?`,
      choices: options(numWord(c + d), wordDistractors(c + d)), answer: numWord(c + d),
      explain: `${c} + ${d} = ${c + d} (${numWord(c + d)}).` });
    const e = rnd(10, 60), f = rnd(10, 99 - e);
    add({ id: 'sumn' + e + '+' + f, topic: 'Addition', type: 'number', prompt: `<span class="big">${e} + ${f} = ?</span>`, answer: e + f, say: `${e} plus ${f}`,
      explain: e % 10 + f % 10 >= 10 ? `Ones: ${e % 10} + ${f % 10} = ${e % 10 + f % 10}, carry 1 ten → ${e + f}.` : `${e} + ${f} = ${e + f}.` });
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
      explain: '"more than" means ADD (+).' });
  }

  function subtraction() {
    // Guarantee borrowing in half the subtraction questions (targets IMG_1222 Q5: 71 - 35 = 36)
    const borrow = Math.random() < 0.6;
    let a = rnd(31, 98), b = rnd(12, a - 6);
    if (borrow && a % 10 >= b % 10) {
      const ao = rnd(0, 5), bo = rnd(ao + 1, 9);
      const at = rnd(4, 9), bt = rnd(1, at - 2);
      a = at * 10 + ao; b = bt * 10 + bo;
    }
    add({ id: 'diff' + a + '-' + b, topic: 'Subtraction', type: 'choice', prompt: `What is the difference between ${a} and ${b}?`,
      choices: options(a - b, nearNums(a - b)), answer: a - b,
      explain: a % 10 < b % 10 ? `Borrow 1 ten: ${a} − ${b} = ${a - b} (don't forget you borrowed 1 ten!).` : `${a} − ${b} = ${a - b}.` });
    const c = rnd(30, 99), d = rnd(11, c - 5);
    add({ id: 'diffn' + c + '-' + d, topic: 'Subtraction', type: 'number', prompt: `<span class="big">${c} − ${d} = ?</span>`, answer: c - d, say: `${c} minus ${d}`,
      explain: c % 10 < d % 10 ? `Remember to borrow 1 ten! ${c} − ${d} = ${c - d}.` : `${c} − ${d} = ${c - d}.` });
    const e = rnd(40, 99), f = rnd(11, e - 10);
    add({ id: 'diffw' + e + '-' + f, topic: 'Subtraction', type: 'choice', prompt: `What is the difference between ${e} and ${f}?`,
      choices: options(numWord(e - f), wordDistractors(e - f)), answer: numWord(e - f),
      explain: `Difference means SUBTRACT (−): ${e} − ${f} = ${e - f} (${numWord(e - f)}).` });
    const [it, its] = pick(ITEMS), n1 = pick(NAMES), n2 = pick(NAMES.filter(z => z !== n1));
    const g = rnd(40, 99), h = rnd(11, g - 10);
    add({ id: 'wps1' + g + it, topic: 'Word problems (+ / −)', type: 'choice', secs: 60,
      prompt: `${n1} has ${g} ${its}. ${n2} has ${h} <b>fewer</b> ${its} than ${n1}. How many ${its} does ${n2} have?`,
      choices: options(`${g} − ${h} = ${g - h}`, [`${g} + ${h} = ${g + h}`, `${g} − ${h} = ${g - h + 10}`]), answer: `${g} − ${h} = ${g - h}`,
      explain: '"fewer than" means SUBTRACT (−).' });
    const S = pick([['students in a school', 'students go home', 'students'], ['birds in a tree', 'birds fly away', 'birds'],
      ['fish in a pond', 'fish swim away', 'fish'], ['cars in a car park', 'cars drive away', 'cars'], ['cookies on a plate', 'cookies are eaten', 'cookies']]);
    const k = rnd(40, 99), l = rnd(11, k - 10);
    add({ id: 'wps2' + k + S[2], topic: 'Word problems (+ / −)', type: 'number', secs: 70,
      prompt: `There are ${k} ${S[0]}. ${l} ${S[1]}. How many ${S[2]} are left?`, answer: k - l, show: `${k} − ${l} = ${k - l} ${S[2]}`,
      explain: '"left" means SUBTRACT (−).' });
    // add or subtract?
    const p = rnd(20, 60), q = rnd(5, Math.min(30, p - 5));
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
      explain: half ? `Long hand on 6 = half past. Short hand is just past ${h} → half past ${h}.` : `Long hand on 12 = o'clock. Short hand points to ${h} → ${h} o'clock.` });
    const h2 = rnd(1, 12), half2 = Math.random() < 0.5;
    const label = half2 ? `half past ${h2}` : `${h2} o'clock`;
    const alts = shuffle([[h2, half2], [h2 % 12 + 1, half2], [h2, !half2]]);
    add({ id: 'clkp' + h2 + half2, topic: 'Telling time', type: 'choice', optHTML: true, prompt: `Which clock shows <b>${label}</b>?`,
      choices: alts.map(([x, y]) => clockSVG(x, y ? 30 : 0)), answer: clockSVG(h2, half2 ? 30 : 0), show: label,
      explain: half2 ? `Half past ${h2}: long hand on 6, short hand between ${h2} and ${h2 % 12 + 1}.` : `${h2} o'clock: long hand on 12, short hand on ${h2}.` });
  }

  function timeRules() {
    add({ id: 'tr12', topic: 'Telling time', type: 'choice', prompt: 'When the long minute hand points to <b>12</b>, we say <span class="blank"></span>.',
      choices: shuffle(["o'clock", 'half past', 'quarter']), answer: "o'clock", explain: "Long hand on 12 = o'clock." });
    add({ id: 'tr6', topic: 'Telling time', type: 'choice', prompt: 'When the long minute hand points to <b>6</b>, we say <span class="blank"></span>.',
      choices: shuffle(['half past', "o'clock", 'zero']), answer: 'half past', explain: 'Long hand on 6 = half past (30 minutes).' });
    add({ id: 'trsh', topic: 'Telling time', type: 'choice', prompt: 'Which hand on a clock shows the <b>hour</b>?',
      choices: shuffle(['the short hand', 'the long hand', 'both hands']), answer: 'the short hand', explain: 'Short hand = hour · Long hand = minutes.' });
  }

  function multiplication() {
    const a = rnd(2, 5), b = rnd(2, 9);
    add({ id: 'prod' + a + 'x' + b, topic: 'Multiplication', type: 'choice', prompt: `What is the product of <span class="big">${a} × ${b}</span>?`,
      choices: options(a * b, [a + b, a * b + a, a * b - b, a * (b + 1)]), answer: a * b, say: `What is the product of ${a} multiply by ${b}?`,
      explain: `Product means MULTIPLY (×): ${a} × ${b} = ${a * b} (not ${a} + ${b} = ${a + b}).` });
    const c = rnd(2, 5), d = rnd(2, 9);
    add({ id: 'prodn' + c + 'x' + d, topic: 'Multiplication', type: 'number', prompt: `<span class="big">${c} × ${d} = ?</span>`, answer: c * d, say: `${c} times ${d}`,
      explain: `${c} × ${d} = ${c * d}.` });
    const e = rnd(2, 5), f = rnd(2, 6);
    const rep = (x, y) => Array(x).fill(y).join(' + ');
    add({ id: 'rep' + e + 'x' + f, topic: 'Multiplication', type: 'choice', prompt: `Which addition sentence shows <b>${e} × ${f}</b>?`,
      choices: options(rep(e, f), [rep(f, e === f ? e + 1 : e), rep(e, f + 1), rep(e + 1, f)]), answer: rep(e, f),
      explain: `${e} × ${f} means ${e} groups of ${f}: ${rep(e, f)}.` });
    const [cont, things, em] = pick(PACKS); const g = rnd(2, 5), each = rnd(2, 6);
    add({ id: 'grp' + g + 'x' + each + cont, topic: 'Multiplication', type: 'number', prompt: `${g} groups of ${each}. How many altogether?`,
      pic: groupsHTML(g, each, em), answer: g * each, show: `${g} × ${each} = ${g * each}`,
      explain: `${g} groups of ${each} = ${g} × ${each} = ${g * each}.` });
    const [an, part, cnt, aem] = pick(LEGS); const nA = rnd(2, cnt >= 6 ? 4 : 9);
    const ans = `${nA * cnt} ${part}`;
    add({ id: 'leg' + an + nA, topic: 'Multiplication word problems', type: 'choice',
      prompt: `There are ${nA} ${an}s. Each ${an} has ${cnt} ${part}. How many ${part} are there altogether?`, pic: aem.repeat(nA),
      choices: options(ans, [`${nA * cnt} ${an}s`, `${nA + cnt} ${part}`, `${nA * cnt + cnt} ${part}`]), answer: ans,
      explain: `${nA} × ${cnt} = ${nA * cnt}. Watch the unit: it asks for ${part}, NOT ${an}s!` });
    const [cont2, things2] = pick(PACKS); const g2 = rnd(2, 5), e2 = rnd(3, 9);
    const pluralCont = cont2 === 'box' ? 'boxes' : cont2 + 's';
    add({ id: 'pack' + cont2 + g2 + e2, topic: 'Multiplication word problems', type: 'choice',
      prompt: `There are ${g2} ${pluralCont}. Each ${cont2} has ${e2} ${things2}. How many ${things2} are there altogether?`,
      choices: options(`${g2 * e2} ${things2}`, [`${g2 + e2} ${things2}`, `${g2 * e2} ${pluralCont}`, `${g2 * e2 + e2} ${things2}`]), answer: `${g2 * e2} ${things2}`,
      explain: `Each ${cont2} has ${e2} → MULTIPLY: ${g2} × ${e2} = ${g2 * e2} ${things2} (not ${g2} + ${e2}!).` });
  }

  /* ---- Dedicated Listening Test (mirrors IMG_1272-1273: 5-pt Listening Exam) ---- */
  function listening() {
    // 1. Repeated addition
    const e = rnd(2, 5), f = rnd(2, 5);
    const rep = (x, y) => Array(x).fill(y).join(' + ');
    add({ id: 'lsrep' + e + 'x' + f, topic: 'Listening test', type: 'choice', listen: true, pic: '🎧',
      prompt: '🎧 Listen and choose the addition sentence.', say: `Which addition sentence shows ${e} times ${f}?`,
      choices: options(rep(e, f), [rep(f, e === f ? e + 1 : e), rep(e, f + 1), rep(e + 1, f)]), answer: rep(e, f),
      explain: `The question was "${e} × ${f}" = ${e} groups of ${f} = ${rep(e, f)}.` });
    // 2. Difference (subtraction)
    const a = rnd(40, 95), b = rnd(11, a - 12);
    add({ id: 'lsdif' + a + '-' + b, topic: 'Listening test', type: 'choice', listen: true, pic: '🎧',
      prompt: '🎧 Listen and choose the answer.', say: `What is the difference between ${a} and ${b}?`,
      choices: options(a - b, nearNums(a - b)), answer: a - b,
      explain: `The question was: difference between ${a} and ${b} → ${a} − ${b} = ${a - b}.` });
    // 3. Addition sum
    const c = rnd(15, 55), d = rnd(12, 95 - c);
    add({ id: 'lssum' + c + '+' + d, topic: 'Listening test', type: 'choice', listen: true, pic: '🎧',
      prompt: '🎧 Listen and choose the answer.', say: `What is the sum of ${c} and ${d}?`,
      choices: options(c + d, nearNums(c + d)), answer: c + d,
      explain: `The question was: ${c} + ${d} = ${c + d}.` });
    // 4. Number in words (audio-only, numeral hidden!)
    const w = rnd(21, 98);
    add({ id: 'lswd' + w, topic: 'Listening test', type: 'choice', listen: true, pic: '🎧',
      prompt: '🎧 Listen and choose the number in words.', say: `What is number ${w} in words?`,
      choices: options(numWord(w), wordDistractors(w)), answer: numWord(w),
      explain: `The number spoken was ${w} = ${numWord(w)}.` });
    // 5. Product
    const p = rnd(2, 5), q = rnd(3, 9);
    add({ id: 'lspr' + p + 'x' + q, topic: 'Listening test', type: 'choice', listen: true, pic: '🎧',
      prompt: '🎧 Listen and choose the answer.', say: `What is the product of ${p} multiply by ${q}?`,
      choices: options(p * q, [p + q, p * q + p, p * q - q, p * (q + 1)]), answer: p * q,
      explain: `The question was: ${p} × ${q} = ${p * q}.` });
    // 6. Spoken multiplication word problem
    const st = rnd(2, 5), kids = rnd(3, 9);
    add({ id: 'lsstk' + st + kids, topic: 'Listening test', type: 'choice', listen: true, pic: '🎧',
      prompt: '🎧 Listen and choose the answer.', say: `A teacher gives ${st} stickers to each of her ${kids} students. How many stickers does she give altogether?`,
      choices: options(`${st * kids} stickers`, [`${st + kids} stickers`, `${st * kids + st} stickers`, `${st * kids} students`]),
      answer: `${st * kids} stickers`, explain: `${kids} × ${st} = ${st * kids} stickers.` });
    const [an, part, cnt] = pick(LEGS); const nA = rnd(2, cnt >= 6 ? 4 : 6);
    add({ id: 'lsleg' + an + nA, topic: 'Listening test', type: 'choice', listen: true, pic: '🎧',
      prompt: '🎧 Listen and choose the answer.', say: `There are ${nA} ${an}s. Each ${an} has ${cnt} ${part}. How many ${part} are there altogether?`,
      choices: options(`${nA * cnt} ${part}`, [`${nA + cnt} ${part}`, `${nA * cnt} ${an}s`, `${nA * cnt + cnt} ${part}`]),
      answer: `${nA * cnt} ${part}`, explain: `${nA} × ${cnt} = ${nA * cnt} ${part}.` });
  }

  const VOCAB = [['equal', 'เท่ากัน'], ['time', 'เวลา'], ['hour', 'ชั่วโมง'], ['product', 'ผลคูณ'], ['ones', 'หลักหน่วย'], ['tens', 'หลักสิบ'],
    ['coin', 'เหรียญ'], ['banknote', 'ธนบัตร'], ['group', 'กลุ่ม'], ['share', 'แบ่งปัน'], ['difference', 'ผลต่าง'], ['sum', 'ผลบวก'],
    ['greatest', 'มากที่สุด'], ['fewest', 'น้อยที่สุด'], ['altogether', 'ทั้งหมด'], ['half past', 'สามสิบนาที (ครึ่ง)'], ["o'clock", 'นาฬิกา (ตรง)'],
    ['before', 'ก่อนหน้า'], ['after', 'ถัดไป'], ['expanded form', 'รูปกระจาย']];
  function vocab() {
    const set = SG.sample(VOCAB, 4);
    add({ id: 'voc' + set.map(v => v[0]).join(), topic: 'Math words', type: 'match', pairs: set, prompt: 'Match the English word with its Thai meaning.', sayLeft: 'en' });
    const v = pick(VOCAB);
    add({ id: 'voc1' + v[0], topic: 'Math words', type: 'choice', prompt: `<span class="big">${v[1]}</span><br>in English is …`, sayLang: 'th', say: v[1],
      choices: options(v[0], VOCAB.map(z => z[0])), answer: v[0], explain: `${v[1]} = ${v[0]}` });
  }

  SG.register({
    id: 'math_iep', name: 'Math IEP', icon: '🔢', color: '#118ab2', exam: '2026-12-14', lang: 'en',
    pool() {
      Q.length = 0;
      for (let i = 0; i < 6; i++) { numbers(); addition(); subtraction(); time(); multiplication(); }
      for (let i = 0; i < 4; i++) listening();
      spellTraps(); timeRules();
      vocab(); vocab(); vocab();
      const seenIds = new Set();
      return Q.filter(q => !seenIds.has(q.id) && seenIds.add(q.id));
    }
  });
})();
