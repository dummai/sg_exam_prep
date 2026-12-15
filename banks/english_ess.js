/* Essential English IEP (อ11101) – midterm Units 6–7: There is / There are, Is there / Are there,
   prepositions of place, verb to be, Let's + verb, present continuous, animal cloze texts,
   zoo reading passages, activity clues, and Reading Aloud. Items follow the class review sheets. */
(function () {
  const { rnd, pick, options, shuffle, sample } = SG;
  const Q = [];
  const add = q => Q.push(Object.assign({ lang: 'en' }, q));

  /* ---- picture scenes for There is / Is there ---- */
  const THINGS = [ // emoji, singular, plural, article
    ['🍎', 'apple', 'apples', 'an'], ['🐱', 'cat', 'cats', 'a'], ['🐶', 'dog', 'dogs', 'a'], ['⚽', 'ball', 'balls', 'a'],
    ['📕', 'book', 'books', 'a'], ['🥚', 'egg', 'eggs', 'an'], ['🧸', 'teddy bear', 'teddy bears', 'a'], ['🌷', 'flower', 'flowers', 'a'],
    ['✏️', 'pencil', 'pencils', 'a'], ['🍌', 'banana', 'bananas', 'a'], ['🤖', 'robot', 'robots', 'a'], ['🐰', 'bunny', 'bunnies', 'a'],
    ['🍅', 'tomato', 'tomatoes', 'a'], ['🐟', 'fish', 'fish', 'a'], ['⭐', 'star', 'stars', 'a'], ['🚗', 'car', 'cars', 'a'],
    ['🥕', 'carrot', 'carrots', 'a'], ['🍍', 'pineapple', 'pineapples', 'a']];
  const PLACES = ['in the box', 'on the table', 'in the fridge', 'on the bed', 'in the basket', 'in the classroom', 'in the garden', 'on the armchair'];
  const NUM = ['no', 'one', 'two', 'three', 'four', 'five'];

  function scene() {
    const things = sample(THINGS, 3), place = pick(PLACES);
    // Guarantee at least one singular (1) and one plural (2..4) in every scene!
    const counts = shuffle([1, pick([2, 3, 4]), pick([1, 2, 3])]);
    const pic = `<div class="scene">${things.map((t, i) => t[0].repeat(counts[i])).join(' &nbsp; ')}</div><div style="font-size:24px">(${place})</div>`;
    const absent = pick(THINGS.filter(t => !things.includes(t)));
    return { things, counts, place, pic, absent };
  }

  function thereIsAre() {
    const s = scene();
    const singIdx = s.counts.findIndex(c => c === 1);
    const plurIdx = s.counts.findIndex(c => c >= 2);
    const i = Math.random() < 0.5 ? singIdx : plurIdx;
    const t = s.things[i], c = s.counts[i];
    const noun = c === 1 ? `${t[3]} ${t[1]}` : `${NUM[c]} ${t[2]}`;
    add({ id: 'tia' + t[1] + c + s.place, topic: 'There is / There are', type: 'choice', pic: s.pic,
      prompt: `<span class="blank"></span> ${noun} ${s.place}.`, say: `blank, ${noun} ${s.place}`,
      choices: ['There is', 'There are'], answer: c === 1 ? 'There is' : 'There are',
      explain: 'There is + 1 thing (a / an). There are + 2 or more things.' });

    // Is there / Are there question word
    const sing = Math.random() < 0.5;
    const t2 = pick(THINGS);
    const q2 = sing ? `${t2[3]} ${t2[1]}` : pick(['any', 'many', 'two', 'three']) + ' ' + t2[2];
    add({ id: 'isare' + q2 + s.place, topic: 'Is there / Are there', type: 'choice',
      prompt: `<span class="blank"></span> ${q2} ${s.place}?`, say: `blank, ${q2} ${s.place}?`,
      choices: ['Is there', 'Are there'], answer: sing ? 'Is there' : 'Are there',
      explain: 'Is there + a / an (1 thing). Are there + any / many / two … (more than 1).' });

    // Short answer from the picture — strictly match singular with c === 1 and plural with c >= 2!
    const ask = pick([0, 1, 2, 3]);
    let prompt, ans;
    if (ask === 0) { const ts = s.things[singIdx]; prompt = `Is there ${ts[3]} ${ts[1]} ${s.place}?`; ans = 'Yes, there is.'; }
    if (ask === 1) { prompt = `Is there ${s.absent[3]} ${s.absent[1]} ${s.place}?`; ans = "No, there isn't."; }
    if (ask === 2) { const tp = s.things[plurIdx]; prompt = `Are there any ${tp[2]} ${s.place}?`; ans = 'Yes, there are.'; }
    if (ask === 3) { prompt = `Are there any ${s.absent[2]} ${s.place}?`; ans = "No, there aren't."; }
    add({ id: 'sa' + prompt + ans, topic: 'Short answers', type: 'choice', pic: s.pic, prompt: 'Look at the picture.<br>' + prompt, say: prompt,
      choices: ['Yes, there is.', 'Yes, there are.', "No, there isn't.", "No, there aren't."], answer: ans,
      explain: "Is there …? → Yes, there is. / No, there isn't. · Are there …? → Yes, there are. / No, there aren't." });

    // Counting check: "Are there three ...?"
    const tp = s.things[plurIdx], cp = s.counts[plurIdx];
    const guess = pick([cp, cp + 1, Math.max(2, cp - 1)]);
    const p3 = `Are there ${NUM[guess]} ${tp[2]} ${s.place}?`;
    add({ id: 'cnt' + p3 + cp, topic: 'Short answers', type: 'choice', pic: s.pic, prompt: 'Count and answer.<br>' + p3, say: p3,
      choices: ['Yes, there are.', "No, there aren't."], answer: guess === cp ? 'Yes, there are.' : "No, there aren't.",
      explain: `Count the ${tp[2]}: there are ${NUM[cp]} (${cp}).` });
  }

  const TIA_FIXED = [
    ['a knife in the kitchen?', 'Is there', 'a knife = 1 thing → Is there'],
    ['many trees in the garden?', 'Are there', 'many trees = plural → Are there'],
    ['a playground in your community?', 'Is there', 'a playground = 1 thing → Is there'],
    ['an apple on the tray?', 'Is there', 'an apple = 1 thing → Is there'],
    ['any students in the classroom?', 'Are there', 'any students = plural → Are there'],
    ['a robot in the box?', 'Is there', 'a robot = 1 thing → Is there'],
    ['two long rulers in the pencil case?', 'Are there', 'two long rulers = plural → Are there'],
    ['many wild animals in the picture?', 'Are there', 'many wild animals = plural → Are there'],
    ['a baby on the bed?', 'Is there', 'a baby = 1 thing → Is there'],
    ['pretty flowers in the vase?', 'Are there', 'flowers (plural) → Are there'],
    ['slippers in the basket?', 'Are there', 'slippers (plural) → Are there'],
    ['a cat on the armchair?', 'Is there', 'a cat = 1 thing → Is there'],
    ['any fruits in the box?', 'Are there', 'any fruits = plural → Are there']];

  // Apostrophe + short-answer writing practice (reinforces IMG_1166 Part 3 & IMG_1186 Q5)
  const SA_SPELLING = [
    ['Is there a dog in the box? (No ✗)', "No, there isn't.", ['No, there isnt.', "No, there aren't."], "Don't forget the apostrophe (') in isn't!"],
    ['Are there any eggs in the fridge? (No ✗)', "No, there aren't.", ['No, there arent.', "No, there isn't."], "Don't forget the apostrophe (') in aren't!"],
    ['Are there two books on the bed? (Yes ✓)', 'Yes, there are.', ['Yes, there is.', "No, there aren't."], 'Are there …? → Yes, there are.'],
    ['Is there a pineapple in the basket? (Yes ✓)', 'Yes, there is.', ['Yes, there are.', "No, there isn't."], 'Is there …? → Yes, there is.']];

  /* ---- verb to be (extra reinforcement on You / They / There is ... It is from IMG_1194) ---- */
  const BE = [
    ['I ___ late.', 'am'], ['Jack and Harry ___ friends.', 'are'], ['He wants to sleep. He ___ tired.', 'is'], ['They ___ in the garden.', 'are'],
    ['You ___ a clever boy.', 'are'], ['Rabbits have got long ears. They ___ cute.', 'are'], ['He ___ a good football player.', 'is'],
    ['The dogs are cute. Let\'s feed them! They ___ hungry.', 'are'], ['She ___ my sister.', 'is'], ['We ___ in Primary 1.', 'are'], ['It ___ a big elephant.', 'is'],
    ['I ___ happy today.', 'am'], ['You and I ___ friends.', 'are'], ['My mother ___ a doctor.', 'is'], ['The cat ___ on the sofa.', 'is'],
    ['You ___ my best friend.', 'are'], ['You ___ very kind.', 'are'], ['The monkeys ___ funny.', 'are'], ['They ___ playing football.', 'are'],
    ['They ___ my brothers.', 'are'], ['I ___ seven years old.', 'am'], ['There ___ a mouse in the box.', 'is'], ['There ___ three birds in the tree.', 'are']];
  const BE2 = [
    ['___ he a teacher? Yes, he ___.', 'Is, is', ['Am, am', 'Are, are'], 'He → Is / is'],
    ['There ___ a mouse. It ___ in the box.', 'is, is', ['are, is', 'is, am'], 'a mouse (1) → There is · It → is'],
    ['___ you a student? Yes, I ___.', 'Are, am', ['Is, is', 'Are, are'], 'You → Are · I → am'],
    ['There ___ two cats. They ___ sleeping.', 'are, are', ['is, are', 'are, is'], 'two cats (plural) → There are · They → are'],
    ['___ she your mother? Yes, she ___.', 'Is, is', ['Are, are', 'Am, is'], 'She → Is / is'],
    ['There ___ a rabbit. It ___ white.', 'is, is', ['are, is', 'is, are'], 'a rabbit (1) → There is · It → is'],
    ['___ they your friends? Yes, they ___.', 'Are, are', ['Is, is', 'Are, is'], 'They → Are / are']];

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
    ['The food is ready. Let\'s ___!', 'eat', '🍜'], ['Let\'s ___ a tuna sandwich.', 'make', '🥪'], ['It is snowing! Let\'s ___ a snowman.', 'make', '☃️'],
    ['There are sharks in the sea. Let\'s not ___ here.', 'swim', '🦈'], ['I am thirsty. Let\'s ___ some milk.', 'drink', '🥛']];
  const VERBS = ['eat', 'drink', 'play', 'read', 'sing', 'make', 'go', 'do', 'swim', 'listen', 'buy', 'take', 'watch'];

  /* ---- present continuous ---- */
  const PC = [ // subject, verb, rest, emoji
    ['They', 'play', 'football.', '⚽'], ['I', 'read', 'a book.', '📖'], ['She', 'run', 'in the park.', '🏃‍♀️'], ['You', 'dance', 'on the stage.', '💃'],
    ['We', 'make', 'a Christmas cake.', '🎂'], ['He', 'eat', 'an apple.', '🍎'], ['I', 'swim', 'in the pool.', '🏊'], ['He', 'study', 'English now.', '📚'],
    ['He', 'play', 'basketball.', '🏀'], ['They', 'fly', 'in the sky.', '🐦'], ['It', 'sleep', 'under the tree.', '😴'], ['I', 'cook', 'in the kitchen.', '🍳'],
    ['She', 'cry', '', '😢'], ['We', 'make', 'a snowman.', '☃️'], ['It', 'run', 'very fast.', '🐕'], ['They', 'watch', 'a movie.', '🎬'],
    ['I', 'go', 'to the zoo with my friends.', '🦒'], ['She', 'ride', 'her new bicycle.', '🚲'], ['It', 'eat', 'the green grass.', '🐴'],
    ['You', 'swim', 'in the pool.', '🏊'], ['He', 'watch', 'an action movie.', '📺'], ['They', 'draw', 'beautiful pictures.', '🎨'],
    ['It', 'rain', 'outside.', '🌧️'], ['I', 'teach', 'in the classroom.', '👩‍🏫'], ['We', 'play', 'baseball.', '⚾'], ['He', 'dance', 'at the party.', '🕺']];
  const be = s => s === 'I' ? 'am' : ['He', 'She', 'It'].includes(s) ? 'is' : 'are';
  function ing(v) {
    if (['run', 'swim'].includes(v)) return v + v.slice(-1) + 'ing';
    if (v.endsWith('e') && v !== 'see') return v.slice(0, -1) + 'ing';
    return v + 'ing';
  }
  const PC_QA = [
    ['What is she doing?', 'She is reading a book.', ['She reading a book.', 'She are reading a book.'], '📖', 'She + is + verb-ing.'],
    ['What are they doing?', 'They are playing football.', ['They is playing football.', 'They playing football.'], '⚽', 'They + are + verb-ing.'],
    ['What are you doing?', 'I am swimming in the pool.', ['I is swimming in the pool.', 'I are swimming in the pool.'], '🏊', 'I + am + verb-ing.'],
    ['Is he eating an apple? (Yes ✓)', 'Yes, he is.', ['Yes, he are.', "No, he isn't."], '🍎', 'Is he …? → Yes, he is.'],
    ['Are they dancing? (No ✗)', "No, they aren't.", ["No, they isn't.", 'Yes, they are.'], '💃', "Are they …? → No, they aren't."]];

  const ACTS = [['riding a bike in the park', 'cycling', '🚴'], ['moving her body to music', 'dancing', '💃'], ['playing music with a guitar', 'playing the guitar', '🎸'],
    ['kicking a ball with his friends', 'playing football', '⚽'], ['moving through the water in a pool', 'swimming', '🏊'], ['moving his legs fast', 'running', '🏃'],
    ['going up a mountain', 'climbing', '🧗'], ['using a camera to take pictures', 'taking photos', '📷'], ['hitting a ball with a bat', 'playing baseball', '⚾']];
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
        ['What colour are the zebra\'s stripes?', 'black and white', ['white', 'brown and white']]] },
    { t: 'A Day with the Animals', p: 'Bob and Ben went to the zoo on Saturday. First, they saw a tall giraffe. It ate leaves from a tree. Next, they saw two playful monkeys. They were climbing and jumping. Then, they saw a big elephant. It was drinking water with its long trunk. Finally, they saw a beautiful zebra. It was eating grass. The boys were very happy.',
      qs: [['Where did Bob and Ben go on Saturday?', 'the zoo', ['the park', 'the beach']], ['What animal was eating leaves from a tree?', 'a giraffe', ['a zebra', 'an elephant']],
        ['How many monkeys did they see?', 'two monkeys', ['three monkeys', 'four monkeys']], ['What was the elephant doing?', 'drinking water', ['eating grass', 'jumping']],
        ['What animal was eating grass?', 'a zebra', ['a monkey', 'a giraffe']]] }];

  const READALOUD = [
    'There is a cat under the table.', 'Are there any eggs in the fridge? Yes, there are.', 'Let\'s play football this afternoon.',
    'She is riding her new bicycle.', 'The monkeys are climbing trees and eating bananas.', 'A tiger is orange with black stripes.',
    'It is raining outside. Let\'s take an umbrella.', 'They are drawing beautiful pictures.', 'The elephant has a long trunk.',
    'Tom and Lily are very happy.', 'Is there a robot in the box? No, there isn\'t.', 'I am reading a book.',
    'You are a clever boy.', 'Let\'s make a sandcastle on the beach.', 'A giraffe has a long neck and four long legs.',
    'He is playing basketball with his friends.', 'Are there two rulers in the pencil case? No, there aren\'t.',
    'A zebra has black and white stripes.', 'We are making a Christmas cake.', 'It is hot today. Let\'s drink some water.'];

  function build() {
    for (let i = 0; i < 10; i++) thereIsAre();
    TIA_FIXED.forEach(([s, a, ex]) => add({ id: 'tif' + s, topic: 'Is there / Are there', type: 'choice', prompt: `<span class="blank"></span> ${s}`, say: 'blank ' + s,
      choices: ['Is there', 'Are there'], answer: a, explain: ex }));
    // Prepositions of place (in, on, under, next to, between – IMG_1165-1166)
    [['📚 💻 🔊', 'There is a laptop <span class="blank"></span> the books and the speakers.', 'between', ['under', 'in'], 'Between = in the middle of two things.'],
      ['🪑 ⚽', 'There is a ball <span class="blank"></span> the chair.', 'next to', ['in', 'under'], 'Next to = right beside.'],
      ['<span style="display:inline-block;border:4px solid #b07d4f;border-radius:14px;padding:6px 18px">🍎</span>', 'There is an apple <span class="blank"></span> the box.', 'in', ['under', 'behind'], 'In = inside the box.'],
      ['<div style="line-height:0.9">🐱<br>🪑</div>', 'There is a cat <span class="blank"></span> the chair.', 'on', ['in', 'between'], 'On = sitting on top of the chair.'],
      ['<div style="line-height:0.9">🛏️<br>🐶</div>', 'There is a dog <span class="blank"></span> the bed.', 'under', ['on', 'between'], 'Under = below the bed.'],
      ['💐 🏺', 'There are pretty flowers <span class="blank"></span> the vase.', 'in', ['under', 'next to'], 'In = inside the vase.']].forEach(([pic, p, a, w, ex]) => {
      add({ id: 'prep' + a + p.slice(0, 20), topic: 'There is / There are', type: 'choice', pic, prompt: p,
        say: p.replace('<span class="blank"></span>', 'blank'), choices: shuffle([a, ...w]), answer: a, explain: ex });
    });
    SA_SPELLING.forEach(([q, a, w, ex]) => add({ id: 'sas' + q, topic: 'Short answers', type: 'choice', prompt: q, say: q.replace(/\s*\([^)]+\)/, ''),
      choices: shuffle([a, ...w]), answer: a, explain: ex }));
    [['Is there a cat on the bed? (No ✗)', "No, there isn't."], ['Are there any eggs in the fridge? (No ✗)', "No, there aren't."],
      ['Is there an apple in the bowl? (Yes ✓)', 'Yes, there is.'], ['Are there three carrots in the basket? (Yes ✓)', 'Yes, there are.']].forEach(([q, a]) => {
      add({ id: 'saw' + q, topic: 'Short answers', type: 'write', lines: 'four', prompt: `Write the short answer.<br>${q}`,
        say: q.replace(/\s*\([^)]+\)/, ''), answer: a, answerSay: a, secs: 70, explain: `Write carefully: ${a}` });
    });
    BE.forEach(([s, a]) => add({ id: 'be' + s, topic: 'Verb to be (is / am / are)', type: 'choice', prompt: s.replace('___', '<span class="blank"></span>'),
      say: s.replace('___', 'blank'), choices: shuffle(['is', 'am', 'are']), answer: a,
      explain: 'I → am · He / She / It / 1 thing → is · You / We / They / many → are' }));
    BE2.forEach(([s, a, w, ex]) => add({ id: 'be2' + s, topic: 'Verb to be (is / am / are)', type: 'choice', prompt: s.replace(/___/g, '<span class="blank"></span>'),
      say: s.replace(/___/g, 'blank'), choices: shuffle([a, ...w]), answer: a, explain: ex }));
    LETS.forEach(([s, v, em]) => add({ id: 'lets' + s, topic: "Let's + verb", type: 'choice', pic: em, prompt: s.replace('___', '<span class="blank"></span> (' + v[0] + '...)'),
      say: s.replace('___', 'blank') + ' The verb starts with ' + v[0] + '.', choices: options(v, VERBS.filter(word => word[0] !== v[0])), answer: v, explain: "Let's + base verb (no -ing): Let's eat! Let's drink! Let's play!" }));
    sample(LETS, 5).forEach(([s, v, em]) => add({ id: 'letsw' + s, topic: "Let's + verb (writing)", type: 'write', lines: 'four', pic: em,
      prompt: 'Write the whole verb.<br>' + s.replace('___', '<span class="blank"></span> (' + v[0] + '...)'), say: s.replace('___', 'blank') + ' The verb starts with ' + v[0] + '.', answer: v, answerSay: v,
      explain: `The verb is "${v}".` }));
    PC.forEach(([sj, v, r, em]) => {
      const right = `${be(sj)} ${ing(v)}`;
      const rest = r ? ' ' + r : '.';
      const sayRest = r ? ' ' + r : '';
      add({ id: 'pc' + sj + v + r, topic: 'Present continuous', type: 'choice', pic: em, prompt: `${sj} <span class="blank"></span>${rest} <i>(${v})</i>`,
        say: `${sj} blank${sayRest}`, choices: options(right, [`${be(sj) === 'is' ? 'are' : 'is'} ${ing(v)}`, `${be(sj)} ${v}`, `${be(sj) === 'am' ? 'are' : 'am'} ${ing(v)}`, `${be(sj)} ${v}ing`]),
        answer: right, explain: `${sj} + ${be(sj)} + verb-ing → ${sj} ${right}` });
    });
    PC_QA.forEach(([q, a, w, em, ex]) => add({ id: 'pcqa' + q, topic: 'Present continuous', type: 'choice', pic: em, prompt: q,
      say: q.replace(/\s*\([^)]+\)/, ''), choices: shuffle([a, ...w]), answer: a, explain: ex }));
    sample(PC, 5).forEach(([sj, v, r, em]) => {
      const rest = r ? ' ' + r : '.';
      const sayRest = r ? ' ' + r : '';
      add({ id: 'pcw' + sj + v, topic: 'Present continuous (writing)', type: 'write', lines: 'four', pic: em,
        prompt: `Write: ${sj} <span class="blank"></span>${rest} <i>(${v})</i>`, say: `${sj} blank${sayRest}`,
        answer: `${be(sj)} ${ing(v)}`, answerSay: `${sj} ${be(sj)} ${ing(v)}${sayRest}`, secs: 80,
        explain: 'run → running, swim → swimming, make → making, dance → dancing, ride → riding' });
    });
    ACTS.forEach(([clue, word, em]) => {
      const k = pick(KIDS);
      add({ id: 'act' + word, topic: 'Activity words', type: 'choice', prompt: `${k} is ${clue}. What is ${k} doing?`,
        choices: options(word, ACTS.map(a => a[1])), answer: word, explain: `${em} ${clue} → ${word}` });
    });
    add({ id: 'actm', topic: 'Activity words', type: 'match', prompt: 'Match the picture with the word.', sayLeft: false,
      pairs: sample(ACTS, 4).map(a => [a[2], a[1]]) });
    CLOZE.forEach(c => {
      const blanks = [...c.text.matchAll(/\[(.+?)\]/g)].map(m => m[1]);
      blanks.forEach((b, i) => {
        let n = 0;
        const shown = c.text.replace(/\[(.+?)\]/g, (m, w) => (n++ === i ? '<span class="blank"></span>' : w));
        const spoken = shown.replace(/<span class="blank"><\/span>/g, 'blank');
        add({ id: 'cz' + c.t + i, topic: 'Animal texts', type: 'choice', prompt: `<b>${c.t}</b><br>${shown}`, say: spoken,
          choices: options(b, blanks.filter(w => !(b === 'ears' && w === 'trunk'))), answer: b,
          explain: `${c.t}: the missing word is "${b}".` });
      });
    });
    READ.forEach(r => r.qs.forEach((q, i) => add({ id: 'rd' + r.t + i, topic: 'Reading', type: 'choice', secs: 50,
      prompt: `<div class="passage"><b>${r.t}</b><br>${r.p}</div><b>${q[0]}</b>`, say: q[0], choices: shuffle([q[1], ...q[2]]), answer: q[1],
      explain: `Check the story "${r.t}" → ${q[1]}.` })));
    READALOUD.forEach((s, i) => add({ id: 'ra' + i, topic: 'Reading aloud', type: 'read', prompt: s, say: s }));
  }

  SG.register({
    id: 'eng_ess', name: 'Essential English', icon: '📘', color: '#ef476f', exam: '2026-12-14', lang: 'en',
    pool() { Q.length = 0; build(); const s = new Set(); return Q.filter(q => !s.has(q.id) && s.add(q.id)); }
  });
})();
