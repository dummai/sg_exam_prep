/* Interactive English IEP (อ11201) – midterm Listening test + Writing test, Units 6–7:
   household vocabulary and rooms, what someone has / doesn't have, sports and hobbies,
   review vocabulary sheet (living room, holiday, photo, treehouse, grassland, lorry, jellyfish, mirror, pineapple, volcano). */
(function () {
  const { rnd, pick, options, shuffle, sample } = SG;
  const Q = [];
  const add = q => Q.push(Object.assign({ lang: 'en' }, q));
  const BL = '<span class="blank"></span>';
  const plain = s => s.replace(/<[^>]+>/g, ' ');

  /* ---- vocabulary sheet words: [word, Thai, emoji or '' ] ---- */
  const VOC = [
    ['living room', 'ห้องนั่งเล่น', '🛋'], ['holiday', 'วันหยุด', ''], ['photo', 'รูปถ่าย', ''], ['treehouse', 'บ้านต้นไม้', '🌳'],
    ['grassland', 'ทุ่งหญ้า', '🌾'], ['lorry', 'รถบรรทุก', '🚚'], ['jellyfish', 'แมงกะพรุน', ''], ['mirror', 'กระจก', '🪞'],
    ['pineapple', 'สับปะรด', '🍍'], ['volcano', 'ภูเขาไฟ', '🌋']];
  const VW = VOC.map(v => v[0]);

  /* sentence clues, one per word */
  const VCLUE = [
    ['living room', 'We sit on the sofa and watch TV in the ___.'], ['living room', 'Mum and Dad talk with visitors in the ___.'],
    ['holiday', 'There is no school today. It is a ___.'], ['holiday', 'We go to the beach on our ___.'],
    ['photo', 'I take a ___ with my camera.'], ['photo', 'Look at this ___ of my family.'],
    ['treehouse', 'A ___ is a little house in a big tree.'], ['treehouse', 'We climb up a ladder to the ___.'],
    ['grassland', 'Zebras and giraffes live in the ___.'], ['grassland', 'A ___ has lots of grass and not many trees.'],
    ['lorry', 'A ___ is a big truck. It carries heavy things.'], ['lorry', 'The ___ takes sand to the building site.'],
    ['jellyfish', 'A ___ lives in the sea. It has a soft body.'], ['jellyfish', 'The ___ swims in the water. It has no legs.'],
    ['mirror', 'I look in the ___ to see my face.'], ['mirror', 'She brushes her hair in front of the ___.'],
    ['pineapple', 'A ___ is a fruit. It is yellow and has leaves on top.'], ['pineapple', 'I like to drink ___ juice.'],
    ['volcano', 'A ___ is a mountain. Hot lava comes out of it.'], ['volcano', 'Smoke and fire come out of the ___.']];

  /* ---- rooms and things inside ---- */
  const ROOMS = [['kitchen', '🍳', 'ห้องครัว'], ['bedroom', '🛏', 'ห้องนอน'], ['bathroom', '🛁', ''], ['living room', '🛋', 'ห้องนั่งเล่น'], ['garage', '🚗', 'โรงรถ']];
  const RW = ROOMS.map(r => r[0]);
  const IN_ROOM = [ // thing, emoji, room
    ['fridge', '🧊', 'kitchen'], ['cooker', '🍳', 'kitchen'], ['bed', '🛏', 'bedroom'], ['pillow', '😴', 'bedroom'], ['sofa', '🛋', 'living room'],
    ['bath', '🛁', 'bathroom'], ['shower', '🚿', 'bathroom'], ['car', '🚗', 'garage'], ['toothbrush', '🪥', 'bathroom'], ['plate', '🍽', 'kitchen']];
  const DO_ROOM = [
    ['You cook food in me.', 'kitchen'], ['You sleep in me at night.', 'bedroom'], ['You take a bath in me.', 'bathroom'],
    ['You watch TV and sit on the sofa in me.', 'living room'], ['You park the car in me.', 'garage'], ['You wash the dishes in me.', 'kitchen'],
    ['You brush your teeth in me.', 'bathroom'],
    ['I have a fridge and a cooker.', 'kitchen'], ['I have a bed and a pillow.', 'bedroom'], ['I have a bath and a shower.', 'bathroom'],
    ['I have a sofa and a TV.', 'living room'], ['I keep the car and the tools.', 'garage']];
  const RIDDLES = [ // new riddles in the style of the sheet
    ['You can find food and a fridge inside of me. Mum cooks here!', 'kitchen', ['Bedroom', 'Garage']],
    ['I am a room for sleeping. You rest in me when you are tired!', 'bedroom', ['Kitchen', 'Bathroom']],
    ['You can take a bath inside of me. You use water and soap!', 'bathroom', ['Garage', 'Living room']],
    ['I am a room for talking and watching TV. Everyone sits in me!', 'living room', ['Kitchen', 'Bathroom']],
    ['A car sleeps inside of me!', 'garage', ['Bedroom', 'Kitchen']]];

  /* ---- household verbs ---- */
  const HV = [
    ['Mum ___ dinner in the kitchen.', 'cooks', ['sleeps', 'drives'], '🍳'], ['The baby ___ in the bedroom.', 'sleeps', ['cooks', 'swims'], '😴'],
    ['I ___ my teeth in the bathroom.', 'brush', ['cook', 'park'], '🪥'], ['We ___ TV in the living room.', 'watch', ['cook', 'brush'], '📺'],
    ['Dad ___ the car in the garage.', 'parks', ['cooks', 'sleeps'], '🚗'], ['I ___ my hands with soap.', 'wash', ['park', 'sleep'], '🧼'],
    ['She ___ a bath at night.', 'takes', ['cooks', 'parks'], '🛁'], ['They ___ lunch at the table.', 'eat', ['sleep', 'brush'], '🍽'],
    ['I ___ a book on the sofa.', 'read', ['cook', 'park'], '📖'], ['Grandma ___ the floor.', 'cleans', ['sleeps', 'eats'], '🧹']];

  /* ---- sports and hobbies ---- */
  const SP = [ // word, emoji, play phrase
    ['football', '⚽'], ['basketball', '🏀'], ['tennis', '🎾'], ['volleyball', '🏐'], ['baseball', '⚾'], ['rugby', '🏉'], ['golf', '⛳'], ['bowling', '🎳']];
  const SPW = SP.map(s => s[0]);
  const HOB = [['painting', '🎨'], ['reading', '📖'], ['chess', '♟'], ['dancing', '💃'], ['swimming', '🏊'], ['singing', '🎤']];
  const HOBW = HOB.map(s => s[0]);
  const KIDS = ['Ben', 'Amy', 'Tom', 'Lily', 'Sam', 'Anna', 'Jack', 'Kim'];

  /* ---- has / doesn't have ---- */
  const HAVE = [['sofa', '🛋'], ['TV', '📺'], ['bed', '🛏'], ['fridge', '🧊'], ['car', '🚗'], ['mirror', '🪞'], ['bath', '🛁'], ['lamp', '💡'], ['clock', '🕒'], ['plant', '🪴']];
  const art = w => (/^[aeiou]/.test(w) ? 'an ' : 'a ') + w;

  function vocab() {
    VOC.forEach(([w, th, em]) => {
      add({ id: 'vth' + w, topic: 'Vocabulary: Thai to English', type: 'choice', prompt: `<span class="big">${th}</span><br>= ${BL}`, say: false,
        choices: options(w, VW), answer: w, explain: `${th} = ${w}` });
      add({ id: 'vsp' + w, topic: 'Vocabulary: spelling', type: 'write', lines: 'four', prompt: `Write the English word.<br><span class="big">${th}</span>`, say: false,
        answer: w, answerSay: w, secs: 70, explain: `${th} = ${w}` });
      add({ id: 'vls' + w, topic: 'Listening: words', type: 'choice', listen: true, prompt: 'Listen. Choose the word you hear.', say: w,
        choices: options(w, VW), answer: w });
      add({ id: 'vlt' + w, topic: 'Listening: words', type: 'choice', listen: true, prompt: 'Listen. What does it mean?', say: w,
        choices: options(th, VOC.map(v => v[1])), answer: th, explain: `${w} = ${th}` });
      if (em) add({ id: 'vpic' + w, topic: 'Vocabulary: pictures', type: 'choice', pic: `<span style="font-size:90px">${em}</span>`, prompt: 'What is it?', say: false,
        choices: options(w, VOC.filter(v => v[2]).map(v => v[0])), answer: w });
    });
    const withPic = VOC.filter(v => v[2]);
    add({ id: 'vm1', topic: 'Vocabulary: matching', type: 'match', prompt: 'Match the picture with the word.', pairs: sample(withPic, 4).map(v => [v[2], v[0]]) });
    add({ id: 'vm2', topic: 'Vocabulary: matching', type: 'match', prompt: 'Match the picture with the word.', pairs: sample(withPic, 4).map(v => [v[2], v[0]]) });
    add({ id: 'vm3', topic: 'Vocabulary: matching', type: 'match', prompt: 'Match the Thai with the English.', pairs: sample(VOC, 4).map(v => [v[1], v[0]]) });
    add({ id: 'vm4', topic: 'Vocabulary: matching', type: 'match', prompt: 'Match the Thai with the English.', pairs: sample(VOC, 4).map(v => [v[1], v[0]]) });
    add({ id: 'vm5', topic: 'Vocabulary: matching', type: 'match', prompt: 'Match the Thai with the English.', pairs: sample(VOC, 3).map(v => [v[1], v[0]]) });
    VCLUE.forEach(([w, s], i) => add({ id: 'vcl' + i + w, topic: 'Vocabulary in sentences', type: 'choice', prompt: s.replace('___', BL), say: s.replace('___', 'blank'),
      choices: options(w, VW), answer: w, explain: `${w} = ${VOC.find(v => v[0] === w)[1]}` }));
    sample(VCLUE, 5).forEach(([w, s], i) => add({ id: 'vcw' + i + w, topic: 'Writing words', type: 'write', lines: 'four',
      prompt: 'Write the missing word.<br>' + s.replace('___', BL), say: s.replace('___', 'blank'), answer: w, answerSay: w, secs: 80 }));
  }

  function rooms() {
    ROOMS.forEach(([r, em, th]) => {
      add({ id: 'rmp' + r, topic: 'Rooms in the house', type: 'choice', pic: `<span style="font-size:90px">${em}</span>`, prompt: 'Which room is it?', say: false,
        choices: options(r, RW), answer: r });
      add({ id: 'rml' + r, topic: 'Listening: rooms', type: 'choice', listen: true, prompt: 'Listen. Choose the room.', say: r, choices: options(r, RW), answer: r });
      add({ id: 'rmw' + r, topic: 'Writing words', type: 'write', lines: 'four', pic: `<span style="font-size:70px">${em}</span>`,
        prompt: 'Write the name of the room.', say: false, answer: r, answerSay: r, secs: 70 });
      if (th) add({ id: 'rmt' + r, topic: 'Rooms in the house', type: 'choice', prompt: `<span class="big">${th}</span><br>= ${BL}`, say: false,
        choices: options(r, RW), answer: r });
    });
    add({ id: 'rmm1', topic: 'Rooms in the house', type: 'match', prompt: 'Match the picture with the room.', pairs: sample(ROOMS, 4).map(r => [r[1], r[0]]) });
    add({ id: 'rmm2', topic: 'Rooms in the house', type: 'match', prompt: 'Match the picture with the room.', pairs: sample(ROOMS, 4).map(r => [r[1], r[0]]) });
    IN_ROOM.forEach(([t, em, r]) => {
      add({ id: 'inr' + t, topic: 'Things in the rooms', type: 'choice', pic: `<span style="font-size:80px">${em}</span>`, prompt: `Where can you find a ${t}?`, say: `Where can you find a ${t}?`,
        choices: options(r, RW), answer: r, explain: `${t} → ${r}` });
    });
    DO_ROOM.forEach(([s, r], i) => add({ id: 'dor' + i, topic: 'Rooms and what we do', type: 'choice', listen: i % 2 === 0, prompt: `${s}<br>Which room am I?`, say: s + ' Which room am I?',
      choices: options(r, RW), answer: r }));
    RIDDLES.forEach(([s, r, w], i) => add({ id: 'rid' + i, topic: 'Room riddles', type: 'choice', secs: 45, prompt: `Listen, read and choose.<br>${s}`, say: s,
      choices: shuffle([cap(r), ...w]), answer: cap(r) }));
    HV.forEach(([s, a, w, em]) => add({ id: 'hv' + s, topic: 'Household verbs', type: 'choice', pic: em, prompt: s.replace('___', BL), say: s.replace('___', 'blank'),
      choices: options(a, w), answer: a }));
    sample(HV, 4).forEach(([s, a, w, em]) => add({ id: 'hvw' + s, topic: 'Writing words', type: 'write', lines: 'four', pic: em,
      prompt: 'Write the verb.<br>' + s.replace('___', BL), say: s.replace('___', 'blank'), answer: a, answerSay: a, secs: 80 }));
  }
  const cap = s => s[0].toUpperCase() + s.slice(1);

  function sports() {
    SP.forEach(([w, em]) => {
      add({ id: 'spp' + w, topic: 'Sports', type: 'choice', pic: `<span style="font-size:90px">${em}</span>`, prompt: 'What sport is it?', say: false,
        choices: options(w, SPW), answer: w });
      add({ id: 'spl' + w, topic: 'Listening: sports', type: 'choice', listen: true, prompt: 'Listen. Choose the sport.', say: w === 'bowling' ? "Let's go bowling!" : `Let's play ${w}!`,
        choices: options(em, SP.map(s => s[1])), answer: em, show: w });
      add({ id: 'spw' + w, topic: 'Writing words', type: 'write', lines: 'four', pic: `<span style="font-size:80px">${em}</span>`, prompt: 'Write the sport.', say: false,
        answer: w, answerSay: w, secs: 70 });
    });
    HOB.forEach(([w, em]) => {
      add({ id: 'hbp' + w, topic: 'Hobbies', type: 'choice', pic: `<span style="font-size:90px">${em}</span>`, prompt: 'What is the hobby?', say: false,
        choices: options(w, HOBW), answer: w });
      add({ id: 'hbl' + w, topic: 'Listening: hobbies', type: 'choice', listen: true, prompt: 'Listen. Choose the hobby.', say: `I like ${w}.`,
        choices: options(em, HOB.map(s => s[1])), answer: em, show: w });
    });
    add({ id: 'spm1', topic: 'Sports', type: 'match', prompt: 'Match the picture with the sport.', pairs: sample(SP, 4).map(s => [s[1], s[0]]) });
    add({ id: 'spm2', topic: 'Sports', type: 'match', prompt: 'Match the picture with the sport.', pairs: sample(SP, 4).map(s => [s[1], s[0]]) });
    add({ id: 'hbm1', topic: 'Hobbies', type: 'match', prompt: 'Match the picture with the hobby.', pairs: sample(HOB, 4).map(s => [s[1], s[0]]) });
    // short conversations (listening test style)
    SP.concat(HOB).forEach(([w, em], i) => {
      const k1 = pick(KIDS), k2 = pick(KIDS.filter(k => k !== k1)), isSport = SPW.includes(w);
      const verb = isSport ? `play ${w}` : w === 'chess' ? 'play chess' : w;
      const talk = w === 'chess' ? `${k1}: What do you like to do? ${k2}: I like to play chess.` : isSport ? `${k1}: What sport do you like? ${k2}: ${w === 'bowling' ? 'I like bowling.' : 'I like to play ' + w + '.'}` : `${k1}: What do you like to do? ${k2}: I like ${w}.`;
      const pool = isSport ? SP : HOB;
      add({ id: 'cv' + w, topic: 'Listening: conversations', type: 'choice', listen: true, secs: 45, prompt: `Listen to the conversation. What does ${k2} like?`,
        say: talk.replace(/(\w+): /g, '$1 says: '), choices: options(em, pool.map(s => s[1])), answer: em, show: w });
    });
    // fill in "I like to ___"
    SP.filter(x => x[0] !== 'bowling').forEach(([w, em]) => add({ id: 'spf' + w, topic: 'Sports in sentences', type: 'choice', pic: em, prompt: `I like to play ${BL}.`, say: false,
      choices: options(w, SPW), answer: w }));
    // true / false
    SP.forEach(([w, em]) => {
      const other = pick(SPW.filter(x => x !== w));
      const t = Math.random() < 0.5;
      add({ id: 'tf' + w, topic: 'True or false', type: 'choice', pic: `<span style="font-size:80px">${em}</span>`, prompt: `This is ${t ? w : other}.`, say: `This is ${t ? w : other}.`,
        choices: ['True ✓', 'False ✗'], answer: t ? 'True ✓' : 'False ✗', explain: `This is ${w}.` });
    });
    [['A volcano is a mountain.', true], ['A jellyfish lives in a tree.', false], ['We sleep in the kitchen.', false], ['We cook in the kitchen.', true],
      ['A pineapple is a fruit.', true], ['A lorry is a big truck.', true], ['We park the car in the bathroom.', false], ['We take a bath in the bathroom.', true],
      ['A mirror is for looking at your face.', true], ['A treehouse is in the sea.', false], ['Zebras live in the grassland.', true],
      ['We watch TV in the garage.', false], ['A photo is a picture from a camera.', true], ['We play football with a bat.', false]]
      .forEach(([s, t]) => add({ id: 'tfs' + s, topic: 'True or false', type: 'choice', listen: true, prompt: `Listen. Is it true?<br>${s}`, say: s,
        choices: ['True ✓', 'False ✗'], answer: t ? 'True ✓' : 'False ✗' }));
  }

  function haveItems() {
    for (let i = 0; i < 14; i++) {
      const k = pick(KIDS), has = sample(HAVE, 3), no = pick(HAVE.filter(h => !has.includes(h)));
      const pic = `<div class="scene">${has.map(h => h[1]).join(' &nbsp; ')}</div><div style="font-size:22px">${k}'s house</div>`;
      const yes = Math.random() < 0.5, item = yes ? pick(has) : no, pron = /^(Amy|Lily|Anna|Kim)$/.test(k) ? ['She', 'Her'] : ['He', 'His'];
      add({ id: 'hv1' + k + item[0] + yes + has.map(h => h[0]).join(), topic: 'Has / doesn\'t have', type: 'choice', pic,
        prompt: `Look at the picture.<br>${k} ${BL} ${art(item[0])}.`, say: `${k} blank ${art(item[0])}.`,
        choices: ['has', "doesn't have"], answer: yes ? 'has' : "doesn't have", explain: 'The picture shows what is in the house. In the picture → has. Not in the picture → doesn\'t have.' });
      const item2 = pick(Math.random() < 0.5 ? has : [no]);
      const y2 = has.includes(item2);
      add({ id: 'hv2' + k + item2[0] + has.map(h => h[0]).join(), topic: 'Has / doesn\'t have', type: 'choice', pic,
        prompt: `Look at the picture.<br>Does ${k} have ${art(item2[0])}?`, say: `Does ${k} have ${art(item2[0])}?`,
        choices: pron[0] === 'He' ? ['Yes, he does.', "No, he doesn't."] : ['Yes, she does.', "No, she doesn't."],
        answer: (y2 ? 'Yes, ' : 'No, ') + (pron[0] === 'He' ? 'he ' : 'she ') + (y2 ? 'does.' : "doesn't."), secs: 40 });
    }
    ['has', "doesn't have"].forEach(a => HAVE.slice(0, 5).forEach(([w, em]) => {
      const k = pick(KIDS);
      const s = a === 'has' ? `${k} has ${art(w)} in the house.` : `${k} doesn't have ${art(w)} in the house.`;
      add({ id: 'hl' + a + w, topic: 'Listening: has / doesn\'t have', type: 'choice', listen: true, pic: `<span style="font-size:80px">${em}</span>`,
        prompt: 'Listen. Choose.', say: s, choices: ['Yes, he/she has it.', "No, he/she doesn't have it."], answer: a === 'has' ? 'Yes, he/she has it.' : "No, he/she doesn't have it." });
    }));
  }

  const READALOUD = ['This is my living room.', 'We watch TV in the living room.', 'I look in the mirror.', 'Look at the photo.', 'I live in a treehouse.',
    'Zebras live in the grassland.', 'The lorry is big.', 'I like pineapple.', 'The jellyfish is in the sea.', 'The volcano is a big mountain.',
    'Today is a holiday.', 'I cook in the kitchen.', 'I sleep in the bedroom.', 'Dad parks the car in the garage.', 'I like to play football.',
    'She likes painting.', 'He has a sofa in his house.', "She doesn't have a car."];

  function build() {
    vocab(); rooms(); sports(); haveItems();
    READALOUD.forEach((s, i) => add({ id: 'ra' + i, topic: 'Reading aloud', type: 'read', prompt: s, say: s }));
  }

  SG.register({
    id: 'eng_int', name: 'Interactive English', icon: '🗣', color: '#06a77d', exam: '2026-12-21', lang: 'en',
    pool() { Q.length = 0; build(); const s = new Set(); return Q.filter(q => !s.has(q.id) && s.add(q.id)); }
  });
})();
