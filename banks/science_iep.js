/* Science IEP (ว11201) – midterm Unit 4 Colours + Unit 5 Staying Healthy (keeping the body clean,
   exercise, rest, healthy habits). Formats follow the class review sheets (IMG_1155-1156, 1183,
   1211-1214, 1229-1230, 1234-1238, 1285-1288, 1299-1300, 1315-1318) and 5-pt Listening test. */
(function () {
  const { rnd, pick, shuffle, sample, options } = SG;
  const Q = [];
  const add = q => Q.push(Object.assign({ lang: 'en' }, q));
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const LTXT = '🎧 Listen to the question. Choose the correct answer.';
  const NEG_EX = '⚠️ EXCEPT / NOT แปลว่า "ยกเว้น / ไม่ใช่" — ต้องเลือกข้อที่ไม่ใช่สีนี้!';

  /* ------------------------------------------------------------------ Unit 4: Colours */
  // [emoji, name, colour, colours it is clearly NOT, safeForFreeWriteAndAudio (1 = unambiguous single colour)]
  const OBJ = [
    ['🍓', 'strawberry', 'red', ['blue', 'black', 'purple'], 1],
    ['🍅', 'tomato', 'red', ['blue', 'purple', 'black'], 1],
    ['🍒', 'cherry', 'red', ['blue', 'white', 'orange'], 1],
    ['🍌', 'banana', 'yellow', ['blue', 'purple', 'pink'], 1],
    ['🍋', 'lemon', 'yellow', ['blue', 'purple', 'red'], 1],
    ['🌻', 'sunflower', 'yellow', ['blue', 'black', 'purple'], 1],
    ['🌽', 'corn', 'yellow', ['blue', 'pink', 'red'], 0],
    ['☀️', 'sun', 'yellow', ['blue', 'green', 'purple'], 1],
    ['🧀', 'cheese', 'yellow', ['pink', 'green', 'purple'], 0],
    ['🥦', 'broccoli', 'green', ['red', 'blue', 'purple'], 1],
    ['🐸', 'frog', 'green', ['red', 'pink', 'purple'], 0],
    ['🥒', 'cucumber', 'green', ['red', 'blue', 'purple'], 1],
    ['🥑', 'avocado', 'green', ['red', 'blue', 'pink'], 1],
    ['🍃', 'leaf', 'green', ['pink', 'blue', 'purple'], 1],
    ['🌿', 'grass', 'green', ['pink', 'blue', 'purple'], 1],
    ['🔷', 'diamond', 'blue', ['green', 'brown', 'pink'], 0],
    ['🫐', 'blueberry', 'blue', ['red', 'orange', 'yellow'], 0], // name contains 'blue'
    ['🥕', 'carrot', 'orange', ['blue', 'black', 'pink'], 1],
    ['🎃', 'pumpkin', 'orange', ['blue', 'pink', 'purple'], 1],
    ['🍊', 'orange fruit', 'orange', ['blue', 'purple', 'black'], 0], // name contains 'orange'
    ['🍆', 'eggplant', 'purple', ['yellow', 'orange', 'pink'], 1],
    ['⚫', 'circle', 'black', ['yellow', 'pink', 'orange'], 0],
    ['🍫', 'chocolate', 'brown', ['blue', 'pink', 'green'], 1],
    ['🐻', 'brown bear', 'brown', ['blue', 'green', 'pink'], 0], // name contains 'brown'
    ['🐘', 'elephant', 'grey', ['pink', 'green', 'yellow'], 1],
    ['🐖', 'pig', 'pink', ['blue', 'green', 'purple'], 0],
    ['🥛', 'milk', 'white', ['blue', 'red', 'green'], 0],
    ['📄', 'white paper', 'white', ['purple', 'orange', 'green'], 0]];

  const UNCOUNT = new Set(['grass', 'milk', 'chocolate', 'cheese', 'corn', 'white paper']);
  const THE_ONLY = new Set(['sky', 'sun']);
  function np(n, withPic) {
    if (THE_ONLY.has(n)) return 'the ' + n;
    if (UNCOUNT.has(n)) return n;
    if (withPic) return 'the ' + n;
    return (/^[aeiou]/i.test(n) ? 'an ' : 'a ') + n;
  }

  const COLOURS = ['red', 'blue', 'yellow', 'orange', 'purple', 'green'];
  const EMO = { red: '🔴', blue: '🔵', yellow: '🟡', orange: '🟠', purple: '🟣', green: '🟢',
    black: '⚫', white: '⚪', brown: '🟤', pink: '🩷', grey: '<span style="display:inline-block;width:58px;height:58px;border-radius:50%;background:#8e9aaf;border:3px solid #555;vertical-align:middle"></span>' };
  const MIX = [['red', 'yellow', 'orange'], ['red', 'blue', 'purple'], ['blue', 'yellow', 'green']];
  const pairText = m => `${m[0]} and ${m[1]}`;

  function objectColours() {
    OBJ.forEach(o => {
      const [e, n, c, bad, safe] = o;
      const txt = x => x[0] + ' ' + x[1];
      const nameLeaks = n.toLowerCase().includes(c);
      if (!nameLeaks) {
        add({ id: 'oc' + n, topic: 'Colours around us', type: 'choice', pic: e, prompt: `What colour is ${np(n, true)} in this picture?`,
          choices: shuffle([c, ...sample(bad, 2)]), answer: c, say: `What colour is ${np(n, true)} in this picture?`, explain: `${cap(np(n, true))} is ${c}.` });
      }
      if (safe) {
        add({ id: 'ow' + n, topic: 'Colours around us', type: 'write', lines: 'four', pic: e, prompt: `Write the colour of ${np(n, true)}.`,
          answer: c, answerSay: c, say: false, explain: `${cap(np(n, true))} is ${c}.` });
      }
      // Which picture mainly shows the colour <colour>?
      const others = OBJ.filter(x => x[2] !== c && x[3].includes(c) && !x[1].toLowerCase().includes(x[2]));
      if (others.length >= 2 && !nameLeaks) {
        const d = sample(others, 2);
        add({ id: 'wt' + n, topic: 'Colours around us', type: 'choice', prompt: `Which picture mainly shows the colour <b>${c}</b>?`,
          choices: shuffle([txt(o), txt(d[0]), txt(d[1])]), answer: txt(o), say: `Which picture mainly shows the colour ${c}?`, explain: `Here, ${np(n, true)} is ${c}.` });
      }
      // EXCEPT and "is not usually" (targets IMG_1156 Q7 & IMG_1213 Q10 mistakes!)
      const same = OBJ.filter(x => x[2] === c && x[1] !== n);
      if (same.length >= 1 && others.length >= 1) {
        const o2 = sample(same, 1)[0], odd = pick(others);
        add({ id: 'ex' + n + odd[1], topic: 'Colours around us', type: 'choice', prompt: `All of these pictures mainly show the colour ${c} <b>EXCEPT</b> <span class="blank"></span>.`,
          choices: shuffle([txt(o), txt(o2), txt(odd)]), answer: txt(odd), say: `All of these pictures mainly show the colour ${c}, except what?`,
          explain: `${NEG_EX} ${cap(o[1])} and ${o2[1]} are ${c}, but ${odd[1]} is ${odd[2]}.` });
        if (Math.random() < 0.45) {
          add({ id: 'cb' + n + odd[1], topic: 'Colours around us', type: 'choice', prompt: `Which picture does <b>not</b> mainly show the colour ${c}?`,
            choices: shuffle([txt(o), txt(o2), txt(odd)]), answer: txt(odd), say: `Which picture does not mainly show the colour ${c}?`,
            explain: `${NEG_EX} ${cap(odd[1])} is ${odd[2]}, so here it is not ${c}.` });
        }
      }
    });
  }

  function mixing() {
    MIX.forEach(m => {
      const [a, b, r] = m;
      [[a, b], [b, a]].forEach(([x, y]) => {
        add({ id: 'mx' + x + y, topic: 'Mixing colours', type: 'choice', pic: `<span class="big">${EMO[x]} + ${EMO[y]} = ?</span>`,
          prompt: `What colour do you get if you mix ${x} and ${y} paint?`, choices: shuffle(['orange', 'purple', 'green']), answer: r,
          say: `What colour do you get if you mix ${x} and ${y} paint?`, explain: `${a} + ${b} = ${r}.` });
      });
      add({ id: 'mp' + r, topic: 'Mixing colours', type: 'choice', pic: `<span class="big">${EMO[r]}</span>`,
        prompt: `Which two colours do you mix to get ${r}?`, choices: shuffle(MIX.map(pairText)), answer: pairText(m),
        say: `Which two colours do you mix to get ${r}?`, explain: `${a} + ${b} = ${r}.` });
      add({ id: 'mw' + r, topic: 'Mixing colours', type: 'write', lines: 'four', prompt: `${a} + ${b} = <span class="blank"></span>`, pic: `<span class="big">${EMO[a]} + ${EMO[b]}</span>`,
        answer: r, answerSay: r, say: false, explain: `${a} + ${b} = ${r}.` });
      add({ id: 'mw2' + r, topic: 'Mixing colours', type: 'write', lines: 'four', prompt: `What two colours do you mix to get ${r}?`, pic: `<span class="big">${EMO[r]}</span>`,
        answer: pairText(m), show: `${a} + ${b}  (or ${b} + ${a})`, say: false, explain: `${a} + ${b} = ${r}.` });
    });
    [['purple', 'Mos'], ['orange', 'Jerry'], ['green', 'Mia'], ['purple', 'Bob'], ['orange', 'Jack'], ['green', 'Sam']].forEach(([r, k]) => {
      const m = MIX.find(x => x[2] === r);
      add({ id: 'fp' + k + r, topic: 'Mixing colours', type: 'choice', pic: '✏️',
        prompt: `${k} forgot the ${r} colour pencil. Which two colours can ${k} mix to make ${r}?`, choices: shuffle(MIX.map(pairText)), answer: pairText(m),
        say: `${k} forgot the ${r} colour pencil. Which two colours can ${k} mix to make ${r}?`, explain: `${m[0]} + ${m[1]} = ${r}.` });
    });
    add({ id: 'chart1', topic: 'Mixing colours', type: 'match', prompt: 'Match the two colours to the colour they make.',
      pairs: [['red + yellow', 'orange'], ['red + blue', 'purple'], ['blue + yellow', 'green']] });
    add({ id: 'chart2', topic: 'Mixing colours', type: 'match', prompt: 'Match the colour to the two colours that make it.',
      pairs: [['orange', 'red + yellow'], ['purple', 'red + blue'], ['green', 'blue + yellow']] });
    [['Jenny', 'her white shirt', 'ketchup', 'red'], ['Kendo', 'his white shirt', 'strawberry jam', 'red'], ['The boy', 'his white shirt', 'tomato sauce', 'red']].forEach(([k, s, t, c]) => {
      const pron = k === 'Jenny' ? 'she' : 'he';
      add({ id: 'sp' + k + t, topic: 'Colours around us', type: 'choice', pic: '👕',
        prompt: `${k} is wearing ${s}. But ${pron} spills ${t} on it. What colour is the shirt now?`,
        choices: shuffle(['red', 'blue', 'green']), answer: c,
        say: `${k} is wearing ${s}. But ${pron} spills ${t} on it. What colour is the shirt now?`, explain: `${cap(t)} is red, so the shirt turns red.` });
    });
  }

  function primarySecondary() {
    const P = ['red', 'blue', 'yellow'], S = ['orange', 'purple', 'green'];
    COLOURS.forEach(c => {
      const prim = P.includes(c);
      add({ id: 'ps' + c, topic: 'Primary and secondary colours', type: 'choice', pic: `<span class="big">${EMO[c]}</span>`,
        prompt: `Is ${c} a primary colour or a secondary colour?`, choices: ['primary colour', 'secondary colour'], answer: prim ? 'primary colour' : 'secondary colour',
        say: `Is ${c} a primary colour or a secondary colour?`, explain: 'Primary colours: red, blue, yellow. Secondary colours: orange, purple, green.' });
    });
    for (let i = 0; i < 4; i++) {
      const p1 = pick(P), s2 = sample(S, 2);
      add({ id: 'pp' + p1 + s2.join(''), topic: 'Primary and secondary colours', type: 'choice', prompt: 'Which one is a <b>primary</b> colour?',
        choices: shuffle([p1, ...s2]), answer: p1, say: 'Which one is a primary colour?', explain: 'Primary colours: red, blue, yellow.' });
      const s1 = pick(S), p2 = sample(P, 2);
      add({ id: 'sc' + s1 + p2.join(''), topic: 'Primary and secondary colours', type: 'choice', prompt: 'Which one is a <b>secondary</b> colour?',
        choices: shuffle([s1, ...p2]), answer: s1, say: 'Which one is a secondary colour?', explain: 'Secondary colours: orange, purple, green.' });
    }
    // 2-step: Which object has a primary / secondary colour? (reinforces IMG_1288 Q2!)
    const P_OBJ = [['🔷 diamond', 'blue'], ['🍓 strawberry', 'red'], ['🍌 banana', 'yellow'], ['🌻 sunflower', 'yellow'], ['🍅 tomato', 'red']];
    const S_OBJ = [['🥕 carrot', 'orange'], ['🍆 eggplant', 'purple'], ['🥦 broccoli', 'green'], ['🎃 pumpkin', 'orange'], ['🍃 leaf', 'green']];
    for (let i = 0; i < 4; i++) {
      const p = pick(P_OBJ), ss = sample(S_OBJ, 2);
      add({ id: 'pso' + p[0] + ss[0][0], topic: 'Primary and secondary colours', type: 'choice', prompt: 'Which object has a <b>primary</b> colour?',
        choices: shuffle([p[0], ss[0][0], ss[1][0]]), answer: p[0], say: 'Which object has a primary colour?',
        explain: `Step 1: Primary colours are red, blue, yellow. Step 2: ${p[0]} is ${p[1]}!` });
      const s = pick(S_OBJ), pp = sample(P_OBJ, 2);
      add({ id: 'sso' + s[0] + pp[0][0], topic: 'Primary and secondary colours', type: 'choice', prompt: 'Which object has a <b>secondary</b> colour?',
        choices: shuffle([s[0], pp[0][0], pp[1][0]]), answer: s[0], say: 'Which object has a secondary colour?',
        explain: `Step 1: Secondary colours are orange, purple, green. Step 2: ${s[0]} is ${s[1]}!` });
    }
    add({ id: 'wp3', topic: 'Primary and secondary colours', type: 'write', lines: 'four', prompt: 'Write the three primary colours.', answer: 'red, blue, yellow', say: false, explain: 'Primary colours: red, blue, yellow.' });
    add({ id: 'ws3', topic: 'Primary and secondary colours', type: 'write', lines: 'four', prompt: 'Write the three secondary colours.', answer: 'orange, purple, green', say: false, explain: 'Secondary colours: orange, purple, green.' });
    add({ id: 'np', topic: 'Primary and secondary colours', type: 'number', prompt: 'How many primary colours are there?', answer: 3, explain: 'Red, blue and yellow = 3 primary colours.' });
    add({ id: 'ns', topic: 'Primary and secondary colours', type: 'number', prompt: 'How many secondary colours are there?', answer: 3, explain: 'Orange, purple and green = 3 secondary colours.' });
    add({ id: 'what-red-yellow-blue', topic: 'Primary and secondary colours', type: 'choice', prompt: 'What are red, yellow and blue?',
      choices: ['primary colours', 'secondary colours'], answer: 'primary colours', explain: 'Red, yellow and blue are primary colours.' });
    add({ id: 'what-orange-purple-green', topic: 'Primary and secondary colours', type: 'choice', prompt: 'What are orange, purple and green?',
      choices: ['primary colours', 'secondary colours'], answer: 'secondary colours', explain: 'Orange, purple and green are secondary colours.' });
    add({ id: 'howsec', topic: 'Primary and secondary colours', type: 'choice', prompt: 'How do we make secondary colours?',
      choices: shuffle(['By mixing primary colours', 'By cutting colours', 'By jumping on them']), answer: 'By mixing primary colours', explain: 'Mixing two primary colours makes a secondary colour.' });
    add({ id: 'psm', topic: 'Primary and secondary colours', type: 'match', prompt: 'Match each colour to what it is made from.',
      pairs: [['orange', 'red + yellow'], ['green', 'blue + yellow'], ['purple', 'red + blue']] });
  }

  const FILL_COL = [
    ['Dad stops the car when the traffic light is ____.', 'red', ['blue', 'green'], '🚦'],
    ['A ripe mango is ____.', 'yellow', ['blue', 'purple'], '🥭'],
    ['Today is a sunny day. You can see the ____ sky.', 'blue', ['red', 'black'], '🌤️'],
    ['A farmer grows strawberries. The strawberry is ____.', 'red', ['blue', 'green'], '🍓'],
    ['Cars go when the traffic light is ____.', 'green', ['red', 'purple'], '🚦'],
    ['Cars slow down and get ready to stop when the traffic light is ____.', 'yellow', ['blue', 'purple'], '🚦'],
    ['Tom has a big pumpkin. The pumpkin is ____.', 'orange', ['blue', 'pink'], '🎃'],
    ['The leaf on the tree is ____.', 'green', ['pink', 'purple'], '🍃'],
    ['A carrot is ____.', 'orange', ['blue', 'purple'], '🥕'],
    ['Milk is ____.', 'white', ['blue', 'green'], '🥛'],
    ['An eggplant is ____.', 'purple', ['yellow', 'orange'], '🍆'],
    ['A cherry is ____.', 'red', ['blue', 'white'], '🍒'],
    ['A lemon is ____.', 'yellow', ['blue', 'purple'], '🍋'],
    ['A ripe papaya is ____.', 'yellow', ['blue', 'purple'], '🍈'],
    ['A watermelon is green outside and ____ inside.', 'red', ['blue', 'purple'], '🍉']];

  const STORIES = [
    { t: 'A Colourful Day at the Zoo', p: 'Today, Tom is going to the zoo with his father. He is wearing a blue T-shirt and an orange hat. Tom sees a grey elephant and a blue bird sitting in a green tree. It is a fun and colourful day at the zoo!',
      qs: [['What colour is Tom\'s T-shirt?', 'blue', ['red', 'green']], ['What colour is Tom\'s hat?', 'orange', ['purple', 'yellow']], ['What colour is the elephant?', 'grey', ['pink', 'green']],
        ['What colour is the bird?', 'blue', ['red', 'yellow']], ['What colour is the tree?', 'green', ['blue', 'purple']]] },
    { t: 'Oliver Goes Shopping', p: 'Today, Oliver goes to the toy shop with his family. He sees a green toy car. He likes a brown teddy bear. His brother likes a blue robot. His sister buys a pink bow. His father puts the toys in a black bag. Oliver is very happy.',
      qs: [['What colour is the toy car?', 'green', ['red', 'blue']], ['What colour is the teddy bear?', 'brown', ['pink', 'green']], ['What colour is the robot?', 'blue', ['black', 'brown']],
        ['What colour is the bow?', 'pink', ['green', 'orange']], ['What colour is the bag?', 'black', ['white', 'pink']]] },
    { t: 'Mia in the Garden', p: 'Mia plays in the garden. She sees a red flower. A yellow bee sits on the flower. A green frog jumps on the grass. The sky is blue and the sun is bright.',
      qs: [['What colour is the flower?', 'red', ['blue', 'purple']], ['What colour is the bee?', 'yellow', ['pink', 'black']], ['What colour is the frog?', 'green', ['orange', 'red']],
        ['What colour is the sky?', 'blue', ['green', 'pink']]] },
    { t: 'The Fruit Basket', p: 'There is a basket on the table. The pineapple is yellow. The raspberry is red. The grape is green. The orange is orange. Ben likes the red fruit best.',
      qs: [['What colour is the pineapple?', 'yellow', ['red', 'blue']], ['Which one is red?', 'the raspberry', ['the grape', 'the pineapple']], ['What colour is the grape?', 'green', ['purple', 'red']],
        ['Which fruit does Ben like best?', 'the raspberry', ['the grape', 'the pineapple']]] },
    { t: 'A Birthday Party', p: 'Job is at a birthday party. He sees pink balloons, a blue cake and a black toy car. He is very happy.',
      qs: [['What colour are the balloons?', 'pink', ['blue', 'black']], ['What colour is the cake?', 'blue', ['pink', 'black']], ['What colour is the toy car?', 'black', ['pink', 'blue']]] }];

  function colourFixed() {
    FILL_COL.forEach(([t, a, w, e]) => add({ id: 'fc' + t, topic: 'Colours around us', type: 'choice', pic: e, prompt: t.replace('____', '<span class="blank"></span>'),
      choices: shuffle([a, ...w]), answer: a, say: t.replace('____', 'blank'), explain: `The answer is ${a}.` }));
    STORIES.forEach(s => s.qs.forEach(([q, a, w]) => add({ id: 'st' + s.t + q, topic: 'Reading about colours', type: 'choice', secs: 50,
      prompt: `<div class="passage"><b>${s.t}</b><br>${s.p}</div><b>${q}</b>`, choices: shuffle([a, ...w]), answer: a, say: q,
      explain: `Check "${s.t}" again → ${a}.` })));
    add({ id: 'tl3', topic: 'Colours around us', type: 'choice', pic: '🚦', prompt: 'What are the three colours of a traffic light?',
      choices: shuffle(['Green, red, yellow', 'Red, white, blue', 'Black, white, yellow']), answer: 'Green, red, yellow', say: 'What are the three colours of a traffic light?',
      explain: 'Traffic lights have red, yellow and green.' });
    add({ id: 'tlstop', topic: 'Colours around us', type: 'choice', pic: '🚦', prompt: 'What colour traffic light tells cars to stop?',
      choices: shuffle(['green', 'red', 'blue']), answer: 'red', say: 'What colour traffic light tells cars to stop?', explain: 'Red means stop.' });
    add({ id: 'tlgo', topic: 'Colours around us', type: 'choice', pic: '🚦', prompt: 'What colour traffic light tells cars to go?',
      choices: shuffle(['green', 'red', 'blue']), answer: 'green', say: 'What colour traffic light tells cars to go?', explain: 'Green means go.' });
    add({ id: 'ntl', topic: 'Colours around us', type: 'number', pic: '🚦', prompt: 'How many colours does a traffic light have?', answer: 3, explain: 'Red, yellow and green = 3 colours.' });
    add({ id: 'cw1', topic: 'Colours around us', type: 'write', lines: 'four', pic: '🚦', prompt: 'Write the colour of the traffic light that tells cars to stop.', answer: 'red', answerSay: 'red', say: false, explain: 'Red tells cars to stop.' });
    add({ id: 'cw2', topic: 'Colours around us', type: 'write', lines: 'four', pic: '🇹🇭', prompt: 'Write the three colours of the Thai flag.', answer: 'red, white, blue', say: false, explain: 'The Thai flag has red, white and blue.' });
    add({ id: 'cw3', topic: 'Colours around us', type: 'choice', pic: '🇹🇭', prompt: 'Which colours are in the Thai flag?', choices: shuffle(['red, white, blue', 'green, yellow, black', 'pink, orange, purple']), answer: 'red, white, blue', explain: 'Red, white and blue.' });
    // Audio + swatch colour spelling (no text giveaway!)
    ['red', 'blue', 'yellow', 'orange', 'purple', 'green', 'black', 'white', 'brown', 'pink', 'grey'].forEach(c => add({ id: 'sp' + c, topic: 'Colour words', type: 'write', lines: 'four',
      listen: true, pic: `<span class="big">${EMO[c]}</span>`, prompt: '🎧 Listen and write the colour word.', answer: c, answerSay: c, say: c, explain: `Spell it: ${c.split('').join(' - ')}` }));
    [['What colour do you get when you mix yellow and red?', 'orange'], ['The colour of a ripe banana', 'yellow'], ['The colour of snow', 'white'], ['The colour of the circle ⚫', 'black']].forEach(([q, a]) => {
      add({ id: 'cwq' + q, topic: 'Colour words', type: 'choice', prompt: q, choices: options(a, ['red', 'green', 'purple', 'pink', 'blue'].filter(x => x !== a)), answer: a, say: q, explain: `The answer is ${a}.` });
    });
  }

  /* ------------------------------------------------------------------ Unit 5: Staying Healthy */
  const USE = [
    ['brush my teeth', 'a toothbrush', ['a comb', 'a towel', 'shampoo'], '🦷'],
    ['clean my hair', 'shampoo', ['detergent', 'toothpaste', 'tomato sauce'], '💇'],
    ['tidy my hair', 'a comb', ['a toothbrush', 'soap', 'a nail clipper'], '💇'],
    ['wash my dirty clothes', 'detergent', ['toothpaste', 'shampoo', 'a comb'], '👕'],
    ['wash my dirty clothes', 'a washing machine', ['a dishwasher', 'a bathtub', 'a sponge'], '👕'],
    ['clean my body when I take a bath', 'soap', ['detergent', 'toothpaste', 'a comb'], '🛁'],
    ['dry my body after a bath', 'a towel', ['soap', 'toothpaste', 'a comb'], '🛁'],
    ['cut my fingernails', 'a nail clipper', ['a towel', 'a comb', 'a toothbrush'], '💅'],
    ['clean my teeth', 'toothpaste', ['soap', 'detergent', 'shampoo'], '🦷'],
    ['scrub my body gently', 'a sponge', ['a toothbrush', 'a mirror', 'a comb'], '🛁'],
    ['cover my nose when I sneeze', 'a tissue', ['a sponge', 'a comb', 'soap'], '🤧'],
    ['wash my hands', 'soap and water', ['toothpaste', 'detergent', 'a comb'], '🖐️']];

  function uses() {
    USE.forEach(([act, tool, w, e]) => {
      add({ id: 'u1' + act + tool, topic: 'Things we use to keep clean', type: 'choice', pic: e,
        prompt: `I use <span class="blank"></span> to ${act}.`,
        choices: shuffle([tool, ...sample(w, 2)]), answer: tool, say: `I use blank to ${act}.`, explain: `We use ${tool} to ${act}.` });
      add({ id: 'u2' + act + tool, topic: 'Things we use to keep clean', type: 'choice', pic: e, prompt: `What do you need to ${act.replace(/\bmy\b/, 'your').replace(/\bI\b/, 'you')}?`,
        choices: shuffle([tool, ...sample(w, 2)]), answer: tool, say: `What do you need to ${act.replace(/\bmy\b/, 'your').replace(/\bI\b/, 'you')}?`, explain: `We use ${tool} to ${act}.` });
    });
    const J = [['🪥 toothbrush', 'brush my teeth'], ['🧴 shampoo', 'wash my hair'], ['🧼 soap', 'take a bath'], ['🧺 detergent', 'wash my clothes'],
      ['💅 nail clipper', 'cut my fingernails'], ['🧻 tissue', 'cover my nose when I sneeze'], ['🧽 sponge', 'scrub my body']];
    for (let i = 0; i < 5; i++) { const ps = sample(J, 4); add({ id: 'jm' + ps.map(p => p[0]).sort().join(''), topic: 'Things we use to keep clean', type: 'match', prompt: 'Match the thing to what we use it for.', pairs: ps }); }
    add({ id: 'jm-a', topic: 'Things we use to keep clean', type: 'match', prompt: 'Match the thing to what we use it for.',
      pairs: [['towel', 'dry my body'], ['comb', 'make my hair tidy'], ['toothpaste', 'clean my teeth'], ['detergent', 'wash my clothes']] });
    // Match hygiene tools to body part / clothes (IMG_1286 Part 5)
    add({ id: 'jm-body', topic: 'Things we use to keep clean', type: 'match', prompt: 'Match the cleaning things to the right part.',
      pairs: [['shampoo & comb', 'hair'], ['toothbrush & toothpaste', 'teeth'], ['soap & sponge', 'body'], ['detergent & washing machine', 'clothes']] });
    [['toothbrush and toothpaste', 'I use them to brush my teeth.'], ['shampoo', 'I use it to clean my hair.'], ['a washing machine', 'I use it to wash my dirty clothes.'],
      ['soap', 'I use it to take a bath and clean my body.'], ['a nail clipper', 'I use it to keep my fingernails short and clean.']].forEach(([a, q]) => {
      add({ id: 'iu' + a, topic: 'Things we use to keep clean', type: 'choice', prompt: q + '<br>What is it?',
        choices: options(a, ['toothbrush and toothpaste', 'shampoo', 'a washing machine', 'soap', 'a nail clipper', 'a comb', 'a towel']), answer: a, say: q + ' What is it?',
        explain: `${q} → ${a}.` });
    });
  }

  const FILLB = [
    ['Wash your ____ before eating food.', 'hands', ['face', 'clothes'], '🖐️'], ['Brush your ____ two times a day.', 'teeth', ['hair', 'hands'], '🦷'],
    ['Take a ____ every day.', 'bath', ['nap', 'walk'], '🛁'], ['Wash your hair with ____.', 'shampoo', ['detergent', 'toothpaste'], '💇'],
    ['Keep your ____ clean and short.', 'fingernails', ['shoes', 'books'], '💅'], ['Wear ____ clothes every day.', 'clean', ['dirty', 'wet'], '👕'],
    ['Brush your teeth ____ a day.', 'two times', ['one time only', 'five times'], '🦷'], ['Kendo uses a ____ to dry his body after a bath.', 'towel', ['carpet', 'tissue'], '🛁'],
    ['Keep your fingernails ____ and ____.', 'clean, short', ['dirty, long', 'dirty, short'], '💅'], ['I use ____ to wash my dirty clothes.', 'detergent', ['shampoo', 'toothpaste'], '👕'],
    ['I use a ____ to make my hair tidy.', 'comb', ['sponge', 'nail clipper'], '💇'], ['Cover your nose with a ____ when you sneeze.', 'tissue', ['sponge', 'comb'], '🤧'],
    ['Wash your hands with soap and ____.', 'water', ['toothpaste', 'sand'], '🖐️'], ['We wash our hands after using the ____.', 'toilet', ['television', 'bicycle'], '🚽'],
    ['Scrub your body gently with a ____.', 'sponge', ['toothbrush', 'mirror'], '🛁']];

  const TF = [
    ['Wash your hands with soap and water after using the toilet.', true], ['Take a bath every day to wash away dirt from our skin.', true],
    ['Use soap and water to clean your body.', true], ['Brush your teeth twice a day: once in the morning and once before bedtime.', true],
    ['Use shampoo and soap to keep your teeth clean.', false, 'We use a toothbrush and toothpaste to clean our teeth.'], ['Wear dirty clothes every day.', false, 'We should wear clean clothes every day.'],
    ['Keep your nails short to avoid germs and bacteria.', true], ['Cover your nose with a tissue when you sneeze or cough.', true],
    ['Wash your hair with detergent to keep it clean.', false, 'We wash our hair with shampoo. Detergent is for clothes.'], ['Wash your clothes with detergent and a washing machine.', true],
    ['We should wash our hands before eating.', true], ['You should brush your teeth with detergent.', false, 'We brush our teeth with toothpaste.'],
    ['I use a comb to make my hair tidy.', true], ['Cutting our fingernails keeps them clean and short.', true],
    ['I clip my fingernails with a comb.', false, 'We use nail clippers (not a comb) to cut fingernails safely.'],
    ['Tom brushes his teeth only once a day.', false, 'We should brush our teeth at least twice a day.'],
    ['Use a sponge to cover your nose when you sneeze or cough.', false, 'We cover our nose with a tissue.'], ['Brush your teeth twice a month to keep them clean.', false, 'We brush our teeth twice a day.'],
    ['Not washing your body can make your body itchy.', true], ['Not washing your hair can make your head itchy.', true],
    ['Mom uses tomato sauce to wash our dirty clothes.', false, 'Mom uses detergent to wash our dirty clothes.'], ['I use shampoo to wash my hair.', true],
    ['We should brush our teeth only once a week.', false, 'We brush our teeth at least twice a day.'], ['You use a toothbrush to wash your clothes.', false, 'We wash clothes with detergent.'],
    ['We should not wash our hands before eating.', false, 'We should wash our hands before eating.'], ['Dirty hands can have germs.', true],
    ['We use a towel to dry our body after a bath.', true], ['Dirty fingernails can give us an upset stomach.', true],
    ['If we do not brush our teeth, we can get a toothache.', true], ['We use detergent to take a bath.', false, 'We use soap to take a bath.']];

  const HEALTHY = [ // Indicator 7: Staying healthy (exercise, rest, healthy food, water)
    ['Exercise helps us stay strong and active.', 'True', ['False'], '🏃', 'Exercise makes our body strong and active.'],
    ['We need enough rest and sleep to stay healthy.', 'True', ['False'], '😴', 'Sleeping enough helps our body rest and grow.'],
    ['Eating healthy food helps keep us healthy.', 'True', ['False'], '🥦', 'Healthy food gives our body energy and helps us grow.'],
    ['Drinking clean water every day helps us stay healthy.', 'True', ['False'], '💧', 'Our body needs clean water every day.'],
    ['Staying up very late every night is good for our health.', 'False', ['True'], '😴', 'Children need enough sleep every night to stay healthy.'],
    ['Why should we exercise regularly?', 'To stay strong and active', ['To make our clothes dirty', 'To feel sleepy all day'], '⚽', 'Regular exercise keeps our body strong and active.'],
    ['What does our body need at night to rest and grow?', 'Enough sleep', ['Lots of candy', 'Dirty clothes'], '😴', 'Our body needs enough sleep and rest every night.'],
    ['Which habit helps you stay healthy?', 'Eating healthy food and exercising', ['Never washing your hands', 'Never sleeping at night'], '💪', 'Healthy food, clean habits, exercise and rest keep us healthy.'],
    ['Fix the false sentence: "Brush your teeth twice a <u>month</u>." Which word makes it true?', 'day', ['year', 'week'], '🦷', 'We brush our teeth twice a DAY.'],
    ['Fix the false sentence: "Use a <u>sponge</u> to cover your nose when you sneeze." Which word makes it true?', 'tissue', ['comb', 'detergent'], '🤧', 'We use a TISSUE when we sneeze or cough.'],
    ['Fix the false sentence: "Wash your hair with <u>detergent</u>." Which word makes it true?', 'shampoo', ['toothpaste', 'towel'], '🧴', 'We wash our hair with SHAMPOO.']];

  const CAUSE = [['Dirty fingernails', 'Upset stomach'], ['Dirty teeth', 'Toothache'], ['Dirty body', 'Itchy body'], ['Dirty hair', 'Itchy head']];

  function hygiene() {
    FILLB.forEach(([t, a, w, e]) => add({ id: 'fb' + t, topic: 'Keeping our body clean', type: 'choice', pic: e, prompt: t.replace(/____/g, '<span class="blank"></span>'),
      choices: shuffle([a, ...w]), answer: a, say: t.replace(/____/g, 'blank'), explain: t.replace(/____( and ____)?/, a.replace(', ', ' and ')) }));
    TF.forEach(([s, v, ex]) => {
      add({ id: 'tf' + s, topic: 'True or False', type: 'choice',
        prompt: `True or False?<br>${s}`, choices: ['True', 'False'], answer: v ? 'True' : 'False', say: s, explain: ex || 'This is true. It helps keep our body clean and healthy.' });
    });
    HEALTHY.forEach(([q, a, w, e, ex]) => {
      const isTF = a === 'True' || a === 'False';
      add({ id: 'hlth' + q, topic: 'Staying healthy', type: 'choice', pic: e, prompt: isTF ? `True or False?<br>${q}` : q,
        choices: isTF ? ['True', 'False'] : shuffle([a, ...w]), answer: a, say: q.replace(/<[^>]+>/g, ''), explain: ex });
    });
    // cause and effect
    add({ id: 'ce-all', topic: 'Cause and effect', type: 'match', prompt: 'If we do not keep clean, what can happen? Match.', pairs: CAUSE });
    add({ id: 'ce-rev', topic: 'Cause and effect', type: 'match', prompt: 'Match the problem to the cause.', pairs: CAUSE.map(p => [p[1], p[0]]) });
    CAUSE.forEach(([c, e]) => {
      add({ id: 'ce' + c, topic: 'Cause and effect', type: 'choice', prompt: `${c} can cause <span class="blank"></span>.`,
        choices: options(e, CAUSE.map(p => p[1]).filter(x => x !== e)), answer: e, say: `${c} can cause blank.`, explain: `${c} → ${e}.` });
    });
    add({ id: 'ce-bo', topic: 'Cause and effect', type: 'choice', prompt: 'Which one could cause bad body odour?', choices: shuffle(['Clean clothes', 'Soap and water', 'Germs and bacteria']), answer: 'Germs and bacteria', explain: 'Germs and bacteria on dirty skin cause bad body odour.' });
    add({ id: 'ce-ts', topic: 'Cause and effect', type: 'choice', prompt: 'What problem might Tom have with his teeth if he does not brush them?', choices: shuffle(['He may have a toothache.', 'He will have a headache.', 'He will grow taller.']), answer: 'He may have a toothache.', explain: 'Dirty teeth can cause a toothache.' });
    add({ id: 'ce-soap', topic: 'Why we keep clean', type: 'choice', prompt: 'Why do we use soap to clean our bodies?', choices: shuffle(['To remove dirt and germs', 'To make our hair longer', 'To make our teeth white']), answer: 'To remove dirt and germs', explain: 'Soap removes dirt, germs and bacteria.' });
    add({ id: 'ce-hair', topic: 'Why we keep clean', type: 'choice', prompt: 'Why do we need to wash our hair?', choices: shuffle(['To have healthy and shiny hair', 'To grow taller', 'To feel less hungry']), answer: 'To have healthy and shiny hair', explain: 'Washing hair keeps it clean, healthy and shiny.' });
    add({ id: 'ce-nails', topic: 'Why we keep clean', type: 'choice', prompt: 'Why should we keep our fingernails short?', choices: shuffle(['To keep germs away', 'To make them colourful', 'To make our hands bigger']), answer: 'To keep germs away', explain: 'Short nails keep dirt and germs away.' });
    add({ id: 'ce-hands', topic: 'Why we keep clean', type: 'choice', prompt: 'When should we wash our hands?', choices: shuffle(['After using the toilet', 'After watching TV', 'Only before going to bed']), answer: 'After using the toilet', explain: 'Always wash hands after using the toilet and before eating.' });
    add({ id: 'ce-hands2', topic: 'Why we keep clean', type: 'choice', prompt: 'Tyme is playing football. His mom calls him for dinner. What should he do first?', choices: shuffle(['Wash his hands', 'Wash his clothes', 'Wear dirty shoes at the table']), answer: 'Wash his hands', explain: 'Always wash your hands before eating.' });
    add({ id: 'ce-teeth', topic: 'Why we keep clean', type: 'choice', prompt: 'Arty has a toothache. Who should he see?', pic: '🦷', choices: shuffle(['A dentist', 'A farmer', 'A fire fighter']), answer: 'A dentist', explain: 'A dentist looks after our teeth.' });
    add({ id: 'ce-sweat', topic: 'Why we keep clean', type: 'choice', prompt: 'Nava played outside and is sweating. He wants to wash his clothes. What does he need?', choices: shuffle(['Detergent', 'Toothpaste', 'Shampoo']), answer: 'Detergent', explain: 'We use detergent to wash clothes.' });
    add({ id: 'ce-hair2', topic: 'Why we keep clean', type: 'choice', prompt: 'Tim played outside and sweats. He wants to wash his hair. What does he need?', choices: shuffle(['Shampoo', 'A sponge', 'Detergent']), answer: 'Shampoo', explain: 'We use shampoo to wash our hair.' });
    add({ id: 'ce-nail2', topic: 'Why we keep clean', type: 'choice', prompt: 'Tom has long fingernails. What should he use to cut them?', choices: shuffle(['A comb', 'A toothbrush', 'Nail clippers']), answer: 'Nail clippers', explain: 'Use nail clippers (not a comb) to cut fingernails.' });
    add({ id: 'n-teeth', topic: 'Why we keep clean', type: 'number', prompt: 'How many times a day should we brush our teeth? (at least)', answer: 2, explain: 'Brush in the morning and before bedtime: at least 2 times.' });
    add({ id: 'ex-clothes', topic: 'Things we use to keep clean', type: 'choice', prompt: 'These are things to clean your clothes, <b>EXCEPT</b> <span class="blank"></span>.', choices: shuffle(['chocolate', 'detergent', 'washing machine']), answer: 'chocolate', say: 'These are things to clean your clothes, except what?', explain: `${NEG_EX} Chocolate is food, not for cleaning clothes.` });
    add({ id: 'ex-bath', topic: 'Things we use to keep clean', type: 'choice', prompt: 'We need these things to take a bath, <b>EXCEPT</b> <span class="blank"></span>.', choices: shuffle(['soap', 'towel', 'toothpaste']), answer: 'toothpaste', say: 'We need these things to take a bath, except what?', explain: `${NEG_EX} Toothpaste is for teeth, not taking a bath.` });
    add({ id: 'ex-teeth', topic: 'Things we use to keep clean', type: 'choice', prompt: 'We need these things to brush our teeth, <b>EXCEPT</b> <span class="blank"></span>.', choices: shuffle(['toothbrush', 'toothpaste', 'detergent']), answer: 'detergent', say: 'We need these things to brush our teeth, except what?', explain: `${NEG_EX} Detergent is for clothes.` });
    add({ id: 'ex-hair', topic: 'Things we use to keep clean', type: 'choice', prompt: 'We need these things to clean our hair, <b>EXCEPT</b> <span class="blank"></span>.', choices: shuffle(['shampoo', 'water', 'nail clipper']), answer: 'nail clipper', say: 'We need these things to clean our hair, except what?', explain: `${NEG_EX} A nail clipper is for fingernails.` });

    // Vocabulary (English <-> Thai) expanded with key review sheet words
    const V = [['clean', 'สะอาด'], ['dirty', 'สกปรก'], ['wash', 'ทำความสะอาด'], ['healthy', 'มีสุขภาพดี'], ['toothpaste', 'ยาสีฟัน'], ['soap', 'สบู่'], ['shampoo', 'แชมพู'],
      ['towel', 'ผ้าเช็ดตัว'], ['toothbrush', 'แปรงสีฟัน'], ['nail clipper', 'ที่ตัดเล็บ'], ['detergent', 'ผงซักฟอก'], ['washing machine', 'เครื่องซักผ้า'],
      ['sponge', 'ฟองน้ำ'], ['comb', 'หวี'], ['tissue', 'กระดาษทิชชู'], ['germs', 'เชื้อโรค'], ['toothache', 'ปวดฟัน'], ['dentist', 'หมอฟัน']];
    for (let i = 0; i < 6; i++) { const ps = sample(V, 4); add({ id: 'vm' + ps.map(p => p[0]).sort().join(''), topic: 'Vocabulary', type: 'match', prompt: 'Match the English word to the Thai meaning.', pairs: ps, sayLeft: 'en' }); }
    V.forEach(([w, th]) => add({ id: 'vc' + w, topic: 'Vocabulary', type: 'choice', prompt: `<span class="big">${th}</span><br>Choose the English word.`,
      choices: options(w, V.map(x => x[0]).filter(x => x !== w)), answer: w, say: th, sayLang: 'th', explain: `${th} = ${w}` }));

    // Spelling: write the word from a clue + MC spelling traps (reinforces IMG_1236: comb, toothpaste, washing machine)
    [['toothbrush', 'I use it to brush my teeth.', '🪥', 'tooth + brush'],
      ['toothpaste', 'I put it on my toothbrush.', '🦷', 'tooth + paste (watch the h!)'],
      ['shampoo', 'I use it to wash my hair.', '🧴', 's - h - a - m - p - o - o'],
      ['towel', 'I use it to dry my body after a bath.', '🛁', 't - o - w - e - l'],
      ['soap', 'I use it with water to take a bath.', '🧼', 's - o - a - p'],
      ['comb', 'I use it to make my hair tidy.', '💇', 'Don\'t forget the silent b at the end: c - o - m - b!'],
      ['nail clipper', 'I use it to cut my fingernails.', '💅', 'n-a-i-l  c-l-i-p-p-e-r'],
      ['washing machine', 'It washes our dirty clothes.', '🧺', 'wash-ing  ma-chine'],
      ['detergent', 'We use it to wash clothes.', '👕', 'd - e - t - e - r - g - e - n - t'],
      ['sponge', 'I use it to scrub my body.', '🧽', 's - p - o - n - g - e'],
      ['tissue', 'I use it to cover my nose when I sneeze.', '🤧', 't - i - s - s - u - e'],
      ['dentist', 'I see this doctor when I have a toothache.', '🦷', 'd - e - n - t - i - s - t'],
      ['hands', 'I wash these before eating food.', '🖐️', 'h - a - n - d - s'],
      ['teeth', 'I brush these two times a day.', '🦷', 't - e - e - t - h'],
      ['clean', 'The opposite of dirty.', '✨', 'c - l - e - a - n'],
      ['dirty', 'The opposite of clean.', '🟤', 'd - i - r - t - y']].forEach(([w, clue, e, ex]) => add({ id: 'wr' + w, topic: 'Spelling', type: 'write', lines: 'four', pic: e,
      prompt: `${clue}<br>Write the word.`, answer: w, answerSay: w, say: clue, explain: ex }));
    [['comb', ['com', 'conb'], '💇', 'Remember the silent b: c-o-m-b!'],
      ['toothpaste', ['tootnpaste', 'toothpast'], '🦷', 'tooth + paste = toothpaste.'],
      ['washing machine', ['washin machine', 'wahsing machine'], '🧺', 'wash-ing ma-chine.'],
      ['detergent', ['detargent', 'detegent'], '👕', 'd-e-t-e-r-g-e-n-t.']].forEach(([ok, bad, e, ex]) => {
      add({ id: 'spmc' + ok, topic: 'Spelling', type: 'choice', pic: e, prompt: 'Which word is spelled <b>correctly</b>?', say: ok,
        choices: shuffle([ok, ...bad]), answer: ok, explain: ex });
    });
  }

  /* ------------------------------------------------------------------ Listening test (split into Colours + Staying healthy!) */
  function LQ(topic, q, a, wrong, ex) {
    add({ id: 'ls' + q, topic, type: 'choice', listen: true, prompt: LTXT, say: q, choices: shuffle([a, ...wrong]), answer: a,
      explain: `Question: "${q}" → ${a}` + (ex ? '. ' + ex : '.') });
  }
  const LISTEN_COL = [
    ['What do you call orange, purple and green?', 'secondary colours', ['primary colours']],
    ['What are red, yellow and blue?', 'primary colours', ['secondary colours']],
    ['Mos forgot his purple colour pencil. Which two colours can he mix to make purple?', 'red and blue', ['red and yellow', 'blue and yellow']],
    ['In the basket, the pineapple is yellow, the raspberry is red and the grape is green. Which one is red?', 'the raspberry', ['the pineapple', 'the grape']],
    ['All of these are usually orange, EXCEPT which one?', 'raspberry', ['pumpkin', 'orange fruit'], NEG_EX + ' A raspberry is red.'],
    ['The sky and a blueberry are blue. A strawberry is red. Which is not blue?', 'strawberry', ['sky', 'blueberry'], NEG_EX + ' A strawberry is red.'],
    ['Job is at a birthday party. He sees pink balloons, a blue cake and a black toy car. What colour are the balloons?', 'pink', ['blue', 'black']],
    ['What colour traffic light tells cars to stop?', 'red', ['green', 'yellow']],
    ['How do we make secondary colours?', 'by mixing primary colours', ['by cutting colours', 'by jumping on them']],
    ['Bob forgot his purple colour pencil. Which colours does he need to make purple?', 'blue and red', ['red and yellow', 'yellow and blue']],
    ['The boy is wearing a white shirt. But he spills tomato sauce on it. What colour is his shirt now?', 'red', ['blue', 'yellow']],
    ['Ben is at the shop. It has a brown teddy, a pink squishy and a black robot. Which thing is black?', 'the robot', ['the squishy', 'the teddy']],
    ['What are the three colours of a traffic light?', 'green, red, yellow', ['red, white, blue', 'black, white, yellow']],
    ['What are the three secondary colours?', 'purple, orange, green', ['brown, pink, blue', 'yellow, red, blue']],
    ['Which object has a primary colour?', 'the sky', ['the orange fruit', 'the eggplant'], 'Sky is blue (a primary colour).'],
    ['Which object has a primary colour?', 'a strawberry', ['a carrot', 'broccoli'], 'A strawberry is red (a primary colour).'],
    ['Which object has a secondary colour?', 'an eggplant', ['the sun', 'a cherry'], 'An eggplant is purple (a secondary colour).'],
    ['Which colours make orange?', 'yellow and red', ['red and blue', 'green and yellow']],
    ['Which colours make purple?', 'red and blue', ['yellow and red', 'green and yellow']],
    ['What colour do you need to paint a strawberry?', 'red', ['blue', 'purple']],
    ['Jack forgot his orange colour pencil. Which colours does he need to make orange?', 'red and yellow', ['blue and red', 'yellow and blue']],
    ['Which one is a primary colour?', 'red', ['green', 'purple']],
    ['What will happen if we mix blue and red?', 'we get purple', ['we get green', 'we get orange']],
    ['All of these are green, EXCEPT which one?', 'raspberry', ['avocado', 'leaves'], NEG_EX + ' A raspberry is red.'],
    ['Judy is at the supermarket. It has an orange pumpkin, green broccoli and purple grapes. What is the colour of the broccoli?', 'green', ['orange', 'blue']],
    ['Kendo is wearing a white shirt. But he spills strawberry jam on it. What colour is his shirt now?', 'red', ['green', 'blue']],
    ['What colour traffic light tells drivers to stop?', 'red', ['yellow', 'green']]];

  const LISTEN_HYG = [
    ['Thankhun wants to brush his teeth. What does he need?', 'toothbrush and toothpaste', ['a bar of soap', 'a comb']],
    ['Arty has a toothache. Who should he see?', 'a dentist', ['a farmer', 'a fire fighter']],
    ['Nava played outside and is sweating. He wants to wash his clothes. What does he need?', 'detergent', ['toothpaste', 'shampoo']],
    ['Tyme is playing football outside. His mom calls him to have dinner. What should he do?', 'wash his hands before eating', ['wash his hair', 'wear dirty clothes']],
    ['Why do we use soap to clean our bodies?', 'to remove dirt and germs', ['to make our hair longer', 'to make our teeth white']],
    ['Tom has long fingernails. What should he use to cut them?', 'nail clippers', ['a comb', 'a toothbrush']],
    ['Cinderella wakes up early in the morning. She wants to clean her teeth. What does she use?', 'toothpaste and a toothbrush', ['a laundry basket', 'a towel and comb']],
    ['Tim played outside and sweats. He wants to wash his hair. What does he need?', 'shampoo', ['a sponge', 'detergent']],
    ['Bella is playing football outside. Mom calls her for dinner. Which one is correct?', 'wash her hands', ['brush her teeth', 'wash her hair']],
    ['Mom is going to wash our dirty clothes. What does she use to clean the dirty clothes?', 'detergent', ['a toothbrush', 'shampoo']],
    ['Why do we need to use soap to clean our body?', 'remove germs and bacteria', ['keep germs and bacteria', 'make us stronger']],
    ['What is the best thing to do after using the toilet?', 'wash your hands', ['cut your hair', 'look at the mirror']],
    ['These are things to clean your clothes, EXCEPT which one?', 'chocolate', ['detergent', 'washing machine'], NEG_EX],
    ['How often do we brush our teeth?', 'at least twice a day', ['once a month only', 'three times a week']],
    ['Which one could cause bad body odour?', 'germs and bacteria', ['clean clothes', 'soap and water']],
    ['Why do we need to wash our hair?', 'to have healthy and shiny hair', ['to grow taller', 'to not feel hungry']],
    ['What do we use to wash our hands?', 'soap', ['a washing machine', 'a toothbrush']],
    ['What do you use to comb your hair?', 'a comb', ['pliers', 'a nail clipper']],
    ['How many times should we brush our teeth each day?', 'twice a day', ['once a day', 'twice a week']],
    ['What problem might Tom have with his teeth if he does not brush them?', 'he will have a toothache', ['he will have a headache', 'he will have a stomachache']],
    ['Rosie needs these things to take a bath, EXCEPT which one?', 'toothpaste', ['soap', 'a towel'], NEG_EX],
    ['When should we wash our hands?', 'after using the toilet', ['after watching TV', 'before going to bed only']],
    ['What do we use to dry our body?', 'a towel', ['a tissue', 'a carpet']],
    ['Why should we keep our fingernails short?', 'to keep germs away', ['to make them colourful', 'to help germs grow']],
    ['What do you use to brush your teeth?', 'a toothbrush', ['a comb', 'a towel']],
    ['What do we put on a toothbrush?', 'toothpaste', ['soap', 'detergent']],
    ['What do we use to wash our hair?', 'shampoo', ['detergent', 'toothpaste']],
    ['Mom cuts Lily\'s fingernails. What does Mom use?', 'a nail clipper', ['a comb', 'a towel']]];

  function listening() {
    LISTEN_COL.forEach(l => LQ('Listening: Colours', l[0], l[1], l[2], l[3]));
    LISTEN_HYG.forEach(l => LQ('Listening: Staying healthy', l[0], l[1], l[2], l[3]));
    // Only unambiguous single-colour objects in no-picture listening!
    OBJ.filter(o => o[4] === 1).forEach(o => add({ id: 'lo' + o[1], topic: 'Listening: Colours', type: 'choice', listen: true, prompt: LTXT,
      say: `What colour is ${np(o[1], false)} usually?`, choices: shuffle([o[2], ...sample(o[3], 2)]), answer: o[2],
      explain: `Question: "What colour is ${np(o[1], false)} usually?" → ${o[2]}.` }));
    MIX.forEach(m => {
      add({ id: 'lm' + m[2], topic: 'Listening: Colours', type: 'choice', listen: true, prompt: LTXT, say: `What colour do you get if you mix ${m[0]} and ${m[1]}?`,
        choices: shuffle(['orange', 'purple', 'green']), answer: m[2], explain: `${m[0]} + ${m[1]} = ${m[2]}.` });
      add({ id: 'lmp' + m[2], topic: 'Listening: Colours', type: 'choice', listen: true, prompt: LTXT, say: `Which two colours do you mix to get ${m[2]}?`,
        choices: shuffle(MIX.map(pairText)), answer: pairText(m), explain: `${m[0]} + ${m[1]} = ${m[2]}.` });
    });
    USE.forEach(([act, tool, w]) => add({ id: 'lu' + act + tool, topic: 'Listening: Staying healthy', type: 'choice', listen: true, prompt: LTXT,
      say: `What do you need to ${act.replace(/\bmy\b/, 'your').replace(/\bI\b/, 'you')}?`,
      choices: shuffle([tool, ...sample(w, 2)]), answer: tool, explain: `We use ${tool} to ${act}.` }));
    TF.slice(0, 20).forEach(([s, v, ex]) => add({ id: 'ltf' + s, topic: 'Listening: Staying healthy', type: 'choice', listen: true, prompt: '🎧 Listen. Is it true or false?', say: s,
      choices: ['True', 'False'], answer: v ? 'True' : 'False', explain: `"${s}" is ${v ? 'true' : 'false'}.` + (ex ? ' ' + ex : '') }));
  }

  function build() { objectColours(); mixing(); primarySecondary(); colourFixed(); uses(); hygiene(); listening(); }

  SG.register({ id: 'science_iep', name: 'Science IEP', icon: '🔬', color: '#2e9e6b', exam: '2026-12-17', lang: 'en',
    pool() { Q.length = 0; build(); const s = new Set(); return Q.filter(q => !s.has(q.id) && s.add(q.id)); } });
})();
