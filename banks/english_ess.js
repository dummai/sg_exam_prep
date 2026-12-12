/* Essential English IEP (อ11101) – midterm Units 6–7: There is / There are, Is there / Are there,
   verb to be, Let's + verb, present continuous, animal cloze texts, zoo reading passages,
   activity clues. Items follow the class review sheets. */
(function () {
  const { rnd, pick, options, shuffle, sample } = SG;
  const Q = [];
  const add = q => Q.push(Object.assign({ lang: 'en' }, q));

  /* ---- picture scenes for There is / Is there ---- */
  const THINGS = [ // emoji, singular, plural, article
    ['🍎', 'apple', 'apples', 'an'], ['🐱', 'cat', 'cats', 'a'], ['🐶', 'dog', 'dogs', 'a'], ['⚽', 'ball', 'balls', 'a'],
    ['📚', 'book', 'books', 'a'], ['🥚', 'egg', 'eggs', 'an'], ['🧸', 'teddy bear', 'teddy bears', 'a'], ['🌷', 'flower', 'flowers', 'a'],
    ['✏️', 'pencil', 'pencils', 'a'], ['🍌', 'banana', 'bananas', 'a'], ['🤖', 'robot', 'robots', 'a'], ['🐰', 'bunny', 'bunnies', 'a'],
    ['🍅', 'tomato', 'tomatoes', 'a'], ['🐟', 'fish', 'fish', 'a'], ['⭐', 'star', 'stars', 'a'], ['🚗', 'car', 'cars', 'a']];
  const PLACES = ['in the box', 'on the table', 'in the fridge', 'on the bed', 'in the basket', 'in the classroom', 'in the garden'];
  const NUM = ['no', 'one', 'two', 'three', 'four', 'five'];

  function scene() {
    const things = sample(THINGS, 3), place = pick(PLACES);
    const counts = things.map(() => pick([1, 1, 2, 3, 4]));
    const pic = `<div class="scene">${things.map((t, i) => t[0].repeat(counts[i])).join(' &nbsp; ')}</div><div style="font-size:24px">(${place})</div>`;
    const absent = pick(THINGS.filter(t => !things.includes(t)));
    return { things, counts, place, pic, absent };
  }

  function thereIsAre() {
    const s = scene();
    const i = rnd(0, 2), t = s.things[i], c = s.counts[i];
    const noun = c === 1 ? `${t[3]} ${t[1]}` : `${NUM[c]} ${t[2]}`;
    add({ id: 'tia' + t[1] + c + s.place, topic: 'There is / There are', type: 'choice', pic: s.pic,
      prompt: `<span class="blank"></span> ${noun} ${s.place}.`, say: `blank, ${noun} ${s.place}`,
      choices: ['There is', 'There are'], answer: c === 1 ? 'There is' : 'There are',
      explain: 'There is + one thing (a / an). There are + two or more things.' });
    // Is there / Are there question word
    const sing = Math.random() < 0.5;
    const t2 = pick(THINGS);
    const q2 = sing ? `${t2[3]} ${t2[1]}` : pick(['any', 'many', 'two', 'three']) + ' ' + t2[2];
    add({ id: 'isare' + q2 + s.place, topic: 'Is there / Are there', type: 'choice',
      prompt: `<span class="blank"></span> ${q2} ${s.place}?`, say: `blank, ${q2} ${s.place}?`,
      choices: ['Is there', 'Are there'], answer: sing ? 'Is there' : 'Are there', explain: 'Is there + a / an. Are there + any / many / two …' });
    // short answer from the picture
    const ask = pick([0, 1, 2, 3]);
    let prompt, ans;
    if (ask === 0) { prompt = `Is there ${t[3]} ${t[1]} ${s.place}?`; ans = c >= 1 ? 'Yes, there is.' : "No, there isn't."; if (c > 1) ans = 'Yes, there is.'; }
    if (ask === 1) { prompt = `Is there ${s.absent[3]} ${s.absent[1]} ${s.place}?`; ans = "No, there isn't."; }
    if (ask === 2) { prompt = `Are there any ${t[2]} ${s.place}?`; ans = 'Yes, there are.'; }
    if (ask === 3) { prompt = `Are there any ${s.absent[2]} ${s.place}?`; ans = "No, there aren't."; }
    add({ id: 'sa' + prompt, topic: 'Short answers', type: 'choice', pic: s.pic, prompt: 'Look at the picture.<br>' + prompt, say: prompt,
      choices: ['Yes, there is.', 'Yes, there are.', "No, there isn't.", "No, there aren't."], answer: ans,
      explain: "Is there …? → Yes, there is. / No, there isn't.   Are there …? → Yes, there are. / No, there aren't." });
    // counting check: "Are there three ...?"
    const guess = pick([c, c + 1, Math.max(2, c - 1)]);
    if (guess >= 2) {
      const p3 = `Are there ${NUM[guess]} ${t[2]} ${s.place}?`;
      add({ id: 'cnt' + p3 + c, topic: 'Short answers', type: 'choice', pic: s.pic, prompt: 'Count and answer.<br>' + p3, say: p3,
        choices: ['Yes, there are.', "No, there aren't."], answer: guess === c ? 'Yes, there are.' : "No, there aren't." });
    }
  }
  const TIA_FIXED = [
    ['a knife in the kitchen?', 'Is there'], ['many trees in the garden?', 'Are there'], ['a playground in your community?', 'Is there'],
    ['an apple on the tray?', 'Is there'], ['any students in the classroom?', 'Are there'], ['a robot in the box?', 'Is there'],
    ['two long rulers in the pencil case?', 'Are there'], ['many wild animals in the picture?', 'Are there'], ['a baby on the bed?', 'Is there']];

  /* ---- verb to be ---- */
  const BE = [
    ['I ___ late.', 'am'], ['Jack and Harry ___ friends.', 'are'], ['He wants to sleep. He ___ tired.', 'is'], ['They ___ in the garden.', 'are'],
    ['You ___ a clever boy.', 'are'], ['Rabbits have got long ears. They ___ cute.', 'are'], ['He ___ a good football player.', 'is'],
    ['The dogs are cute. They ___ hungry.', 'are'], ['She ___ my sister.', 'is'], ['We ___ in Primary 1.', 'are'], ['It ___ a big elephant.', 'is'],
    ['I ___ happy today.', 'am'], ['You and I ___ friends.', 'are'], ['My mother ___ a doctor.', 'is'], ['The cat ___ on the sofa.', 'is'],
    ['You ___ my best friend.', 'are'], ['The monkeys ___ funny.', 'are'], ['I ___ seven years old.', 'am']];
  const BE2 = [['___ he a teacher? Yes, he ___.', 'Is, is', ['Am, am', 'Are, are']], ['There ___ a mouse. It ___ in the box.', 'is, is', ['are, is', 'is, am']],
    ['___ you a student? Yes, I ___.', 'Are, am', ['Is, is', 'Are, are']], ['There ___ two cats. They ___ sleeping.', 'are, are', ['is, are', 'are, is']],
    ['___ she your mother? Yes, she ___.', 'Is, is', ['Are, are', 'Am, is']]];

  /* ---- Let's + verb ---- */
  const LETS = [
    ['It is hot today. Let\'s ___ some water.', 'drink', '💧'], ['We have a ball. Let\'s ___ football.', 'play', '⚽'],
    ['I have a storybook. Let\'s ___ a story.', 'read', '📖'], ['It is a birthday party. Let\'s ___ a song.', 'sing', '🎂'],
    ['I am hungry. Let\'s ___ some sandwiches.', 'eat', '🥪'], ['Rossie is hungry. Let\'s ___ a sandwich for her.', 'make', '🥪'],
    ['It is summer. The weather is too hot. Let\'s ___ to the beach.', 'go', '🏖️'], ['You have an exam next week. Let\'s ___ your homework.', 'do', '📝'],
    ['It\'s so sunny today! Let\'s ___ in the pool together.', 'swim', '🏊'], ['Be quiet, please. Let\'s ___ to the teacher carefully.', 'listen', '👩‍🏫'],
    ['It is daddy\'s birthday. Let\'s ___ a nice present for him.', 'buy', '🎁'], ['It is raining outside. Let\'s ___ an umbrella.', 'take', '☔'],
    ['We are on the beach. Let\'s ___ a sandcastle.', 'make', '🏰'], ['I want to be fit and strong. Let\'s ___ some exercise.', 'do', '🤸'],
    ['Shall we go to the cinema? Let\'s ___ an action movie.', 'watch', '🎬'], ['The weather is very hot. Let\'s ___ a glass of orange juice.', 'drink', '🧃'],
    ['The food is ready. Let\'s ___!', 'eat', '🍜'], ['Let\'s ___ a tuna sandwich.', 'make', '🥪'], ['It is snowing! Let\'s ___ a snowman.', 'make', '☃️']];
  const VERBS = ['eat', 'drink', 'play', 'read', 'sing', 'make', 'go', 'do', 'swim', 'listen', 'buy', 'take', 'watch'];

  /* ---- present continuous ---- */
  const PC = [ // subject, verb, rest, emoji
    ['They', 'play', 'football.', '⚽'], ['I', 'read', 'a book.', '📖'], ['She', 'run', 'in the park.', '🏃‍♀️'], ['You', 'dance', 'on the stage.', '💃'],
    ['We', 'make', 'a Christmas cake.', '🎂'], ['He', 'eat', 'an apple.', '🍎'], ['I', 'swim', 'in the pool.', '🏊'], ['He', 'study', 'English now.', '📚'],
    ['He', 'play', 'basketball.', '🏀'], ['They', 'fly', 'in the sky.', '🐦'], ['It', 'sleep', 'under the tree.', '😴'], ['I', 'cook', 'in the kitchen.', '🍳'],
    ['She', 'cry', '.', '😢'], ['We', 'make', 'a snowman.', '☃️'], ['It', 'run', 'very fast.', '🐕'], ['They', 'watch', 'a movie.', '🎬'],
    ['I', 'go', 'to the zoo with my friends.', '🦒'], ['She', 'ride', 'her new bicycle.', '🚲'], ['It', 'eat', 'the green grass.', '🐴'],
    ['You', 'swim', 'in the pool.', '🏊'], ['He', 'watch', 'an action movie.', '📺'], ['They', 'draw', 'beautiful pictures.', '🎨']];
  const be = s => s === 'I' ? 'am' : ['He', 'She', 'It'].includes(s) ? 'is' : 'are';
  function ing(v) {
    if (['run', 'swim'].includes(v)) return v + v.slice(-1) + 'ing';
    if (v.endsWith('e') && v !== 'see') return v.slice(0, -1) + 'ing';
    return v + 'ing';
  }

  const ACTS = [['riding a bike in the park', 'cycling', '🚴'], ['moving her body to music', 'dancing', '💃'], ['playing music with a guitar', 'playing the guitar', '🎸'],
    ['kicking a ball with his friends', 'playing football', '⚽'], ['moving through the water in a pool', 'swimming', '🏊'], ['moving his legs fast', 'running', '🏃'],
    ['going up a mountain', 'climbing', '🧗'], ['using a camera to take pictures', 'taking photos', '📷']];
  const KIDS = ['Hugo', 'Anna', 'Jack', 'Tom', 'Ben', 'Bob', 'Lily', 'Amy'];

  /* ---- animal cloze texts ---- */
  const CLOZE = [
    { t: 'A tiger', text: 'A [tiger] is a big wild animal. It lives in the [jungle]. It is [orange] with black [stripes]. It has sharp teeth and strong legs. It likes to eat [meat].' },
    { t: 'A lion', text: 'A [lion] is a wild animal. It lives in the [savanna]. It is [yellow] and has a big brown [mane]. It likes to eat [meat].' },
    { t: 'A bear', text: 'A [bear] is a wild animal. It can be black, [brown] and white. It has got [sharp] teeth and a lot of fur. It loves to eat fish and [honey]. Bears can stand on two [legs] like people.' },
    { t: 'A giraffe', text: 'A [giraffe] lives in the [grassland]. It is [yellow] with brown spots. It has got a long [neck] and four long legs. It likes to eat [leaves] from tall trees.' },
    { t: 'A zebra', text: 'A [zebra] looks like a horse. It is black and white. It has [stripes] on its body. It lives in the [grassland]. It eats [grass].' },
    { t: 'An elephant', text: 'An [elephant] is very big. It is [grey]. It has a long [trunk] and big [ears]. It likes to eat [bananas] and leaves.' }];

  /* ---- reading passages ---- */
  const READ = [
    { t: 'At the Zoo', p: 'Sam and Kim go to the zoo on Sunday. They see a big elephant. It is grey. The elephant has a long trunk. Next, they see a funny monkey. It is eating a banana. They also see two lions. The lions are sleeping. Sam and Kim are happy.',
      qs: [['Where do Sam and Kim go?', 'the zoo', ['the park', 'the beach']], ['What colour is the elephant?', 'grey', ['brown', 'pink']],
        ['What animal has a long trunk?', 'the elephant', ['the monkey', 'the lion']], ['What is the monkey eating?', 'a banana', ['an apple', 'meat']],
        ['What are the lions doing?', 'sleeping', ['eating', 'running']], ['When do they go to the zoo?', 'on Sunday', ['on Monday', 'on Saturday']]] },
    { t: 'Anna and Amy at the Zoo', p: 'Anna and Amy visited the zoo on Sunday. First, they saw a large brown bear. It was walking near the trees. Next, they saw a green crocodile in the water. It had a long tail. Then, they saw a funny kangaroo. It was jumping around. Finally, they saw a big hippo. The girls took many photos.',
      qs: [['When did Anna and Amy visit the zoo?', 'on Sunday', ['on Friday', 'on Saturday']], ['What colour was the bear?', 'brown', ['green', 'white']],
        ['Where was the crocodile?', 'in the water', ['in a tree', 'near the trees']], ['Which animal was jumping around?', 'a kangaroo', ['a hippo', 'a bear']],
        ['What did the girls take?', 'many photos', ['many bananas', 'a hippo']]] },
    { t: 'Go to the zoo!', p: 'Jim and his friends go to the zoo. First, they see a lion. It can roar loudly. Next, they see a big grey elephant. It can use its long trunk to swing. Then, they see black and white penguins in the pool. They can swim very fast. They are happy to see many animals.',
      qs: [['Who are in the story?', 'Jim and his friends', ['Sam and Kim', 'Tom and Lily']], ['What animal can roar loudly?', 'a lion', ['a penguin', 'an elephant']],
        ['What colour is the elephant?', 'grey', ['black and white', 'brown']], ['What does the elephant use to swing?', 'its long trunk', ['its tail', 'its legs']],
        ['Where are the penguins?', 'in the pool', ['in a tree', 'in the sky']], ['How do they feel?', 'happy', ['sad', 'angry']]] },
    { t: 'A Fun Day at the Zoo', p: 'Tom and Lily visit the zoo on Saturday. First, they see a giraffe. It has a long neck and brown spots. Next, they see an elephant. It is drinking water with its long trunk. Then, they see three monkeys. The monkeys are climbing trees and eating bananas. They also see a beautiful zebra. It has black and white stripes.',
      qs: [['Where do Tom and Lily go on Saturday?', 'the zoo', ['the school', 'the beach']], ['What animal has a long neck and brown spots?', 'a giraffe', ['a zebra', 'a monkey']],
        ['What is the elephant doing?', 'drinking water', ['eating bananas', 'sleeping']], ['How many monkeys do they see?', 'three', ['two', 'five']],
        ['What colour are the zebra\'s stripes?', 'black and white', ['white', 'brown and white']]] }];

  const READALOUD = ['There is a cat under the table.', 'Are there any eggs in the fridge? Yes, there are.', 'Let\'s play football this afternoon.',
    'She is riding her new bicycle.', 'The monkeys are climbing trees and eating bananas.', 'A tiger is orange with black stripes.',
    'It is raining outside. Let\'s take an umbrella.', 'They are drawing beautiful pictures.', 'The elephant has a long trunk.',
    'Tom and Lily are very happy.', 'Is there a robot in the box? No, there isn\'t.', 'I am reading a book.'];

  function build() {
    for (let i = 0; i < 10; i++) thereIsAre();
    TIA_FIXED.forEach(([s, a]) => add({ id: 'tif' + s, topic: 'Is there / Are there', type: 'choice', prompt: `<span class="blank"></span> ${s}`, say: 'blank ' + s,
      choices: ['Is there', 'Are there'], answer: a }));
    BE.forEach(([s, a]) => add({ id: 'be' + s, topic: 'Verb to be (is / am / are)', type: 'choice', prompt: s.replace('___', '<span class="blank"></span>'),
      say: s.replace('___', 'blank'), choices: shuffle(['is', 'am', 'are']), answer: a, explain: 'I → am · He / She / It / one thing → is · You / We / They / many → are' }));
    BE2.forEach(([s, a, w]) => add({ id: 'be2' + s, topic: 'Verb to be (is / am / are)', type: 'choice', prompt: s.replace(/___/g, '<span class="blank"></span>'),
      say: s.replace(/___/g, 'blank'), choices: shuffle([a, ...w]), answer: a }));
    LETS.forEach(([s, v, em]) => add({ id: 'lets' + s, topic: "Let's + verb", type: 'choice', pic: em, prompt: s.replace('___', '<span class="blank"></span>'),
      say: s.replace('___', 'blank'), choices: options(v, VERBS), answer: v, explain: "Let's + verb (no -ing): Let's eat! Let's play!" }));
    sample(LETS, 4).forEach(([s, v, em]) => add({ id: 'letsw' + s, topic: "Let's + verb (writing)", type: 'write', lines: 'four', pic: em,
      prompt: 'Write the verb.<br>' + s.replace('___', '<span class="blank"></span>'), say: s.replace('___', 'blank'), answer: v, answerSay: v }));
    PC.forEach(([sj, v, r, em]) => {
      const right = `${be(sj)} ${ing(v)}`;
      add({ id: 'pc' + sj + v + r, topic: 'Present continuous', type: 'choice', pic: em, prompt: `${sj} <span class="blank"></span> ${r} <i>(${v})</i>`,
        say: `${sj} blank ${r}`, choices: options(right, [`${be(sj) === 'is' ? 'are' : 'is'} ${ing(v)}`, `${be(sj)} ${v}`, `${be(sj) === 'am' ? 'are' : 'am'} ${ing(v)}`, `${be(sj)} ${v}ing`]),
        answer: right, explain: `${sj} + ${be(sj)} + verb-ing → ${sj} ${right}` });
    });
    sample(PC, 5).forEach(([sj, v, r, em]) => add({ id: 'pcw' + sj + v, topic: 'Present continuous (writing)', type: 'write', lines: 'four', pic: em,
      prompt: `Write: ${sj} <span class="blank"></span> ${r} <i>(${v})</i>`, answer: `${be(sj)} ${ing(v)}`, answerSay: `${sj} ${be(sj)} ${ing(v)} ${r}`, secs: 80,
      explain: 'run → running, swim → swimming, make → making, ride → riding' }));
    ACTS.forEach(([clue, word, em]) => {
      const k = pick(KIDS);
      add({ id: 'act' + word, topic: 'Activity words', type: 'choice', prompt: `${k} is ${clue}. What is ${k} doing?`,
        choices: options(word, ACTS.map(a => a[1])), answer: word, explain: em });
    });
    add({ id: 'actm', topic: 'Activity words', type: 'match', prompt: 'Match the picture with the word.', sayLeft: false,
      pairs: sample(ACTS, 4).map(a => [a[2], a[1]]) });
    CLOZE.forEach(c => {
      const blanks = [...c.text.matchAll(/\[(.+?)\]/g)].map(m => m[1]);
      blanks.forEach((b, i) => {
        let n = 0;
        const shown = c.text.replace(/\[(.+?)\]/g, (m, w) => (n++ === i ? '<span class="blank"></span>' : w));
        add({ id: 'cz' + c.t + i, topic: 'Animal texts', type: 'choice', prompt: `<b>${c.t}</b><br>${shown}`, say: shown.replace(/<[^>]+>/g, ' blank '),
          choices: options(b, blanks.concat(['meat', 'grey', 'grass', 'stripes', 'neck'])), answer: b });
      });
    });
    READ.forEach(r => r.qs.forEach((q, i) => add({ id: 'rd' + r.t + i, topic: 'Reading', type: 'choice', secs: 50,
      prompt: `<div class="passage"><b>${r.t}</b><br>${r.p}</div><b>${q[0]}</b>`, say: q[0], choices: shuffle([q[1], ...q[2]]), answer: q[1] })));
    READALOUD.forEach((s, i) => add({ id: 'ra' + i, topic: 'Reading aloud', type: 'read', prompt: s, say: s }));
  }

  SG.register({
    id: 'eng_ess', name: 'Essential English', icon: '📘', color: '#ef476f', exam: '2026-12-14', lang: 'en',
    pool() { Q.length = 0; build(); const s = new Set(); return Q.filter(q => !s.has(q.id) && s.add(q.id)); }
  });
})();
