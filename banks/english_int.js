/* Interactive English IEP (อ11201) – midterm Listening test (10 pts) + Writing test (10 pts), Units 6–7:
   review vocabulary sheet (living room, holiday, photo, treehouse, grassland, lorry, jellyfish, mirror,
   pineapple, volcano), rooms & toilet, household verbs, sports & hobbies, has / doesn't have,
   favourite room writing, conversations, and reading aloud (IMG_1185, 1295-1296). */
(function () {
  const { rnd, pick, options, shuffle, sample } = SG;
  const Q = [];
  const add = q => Q.push(Object.assign({ lang: 'en' }, q));
  const BL = '<span class="blank"></span>';
  const cap = s => s[0].toUpperCase() + s.slice(1);

  // 10 balanced topics (Listening ~40%, Reading/Grammar/Vocab ~40%, Writing/Reading Aloud ~20%)
  const T_VOC = 'Review vocabulary';
  const T_ROOM = 'Rooms & household';
  const T_SP = 'Sports & hobbies';
  const T_HAVE = "Has / doesn't have";
  const T_L_VOC = 'Listening: words & rooms';
  const T_L_SP = 'Listening: sports & conversations';
  const T_L_TF = 'Listening: true or false';
  const T_L_HV = "Listening: has / doesn't have";
  const T_WR = 'Writing & spelling';
  const T_RA = 'Reading aloud';

  /* ---- vocabulary sheet words: [word, Thai, emoji or ''] ---- */
  const VOC = [
    ['living room', 'ห้องนั่งเล่น', '🛋️'], ['holiday', 'วันหยุด', '🏖️'], ['photo', 'รูปถ่าย', '📷'], ['treehouse', 'บ้านต้นไม้', '🌳'],
    ['grassland', 'ทุ่งหญ้า', '🌾'], ['lorry', 'รถบรรทุก', '🚚'], ['jellyfish', 'แมงกะพรุน', ''], ['mirror', 'กระจก', '🪞'],
    ['pineapple', 'สับปะรด', '🍍'], ['volcano', 'ภูเขาไฟ', '🌋']];
  const VW = VOC.map(v => v[0]);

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

  /* ---- rooms and things inside (includes toilet from IMG_1296 Q8 & Thai for bathroom!) ---- */
  const ROOMS = [
    ['kitchen', '🍳', 'ห้องครัว'], ['bedroom', '🛏️', 'ห้องนอน'], ['bathroom', '🛁', 'ห้องน้ำ'],
    ['living room', '🛋️', 'ห้องนั่งเล่น'], ['garage', '🚗', 'โรงรถ'], ['toilet', '🚽', 'ห้องส้วม']];
  const RW = ROOMS.map(r => r[0]);
  const IN_ROOM = [
    ['fridge', '🧊', 'kitchen'], ['cooker', '🍳', 'kitchen'], ['bed', '🛏️', 'bedroom'], ['pillow', '😴', 'bedroom'], ['sofa', '🛋️', 'living room'],
    ['bath', '🛁', 'bathroom'], ['shower', '🚿', 'bathroom'], ['car', '🚗', 'garage'], ['toothbrush', '🪥', 'bathroom'], ['plate', '🍽️', 'kitchen']];
  const DO_ROOM = [
    ['You cook food in me.', 'kitchen'], ['You sleep in me at night.', 'bedroom'], ['You take a bath in me.', 'bathroom'],
    ['You watch TV and sit on the sofa in me.', 'living room'], ['You park the car in me.', 'garage'], ['You wash the dishes in me.', 'kitchen'],
    ['You brush your teeth in me.', 'bathroom'], ['When you have to go, you have to go! Wash your hands after me.', 'toilet'],
    ['I have a fridge and a cooker.', 'kitchen'], ['I have a bed and a pillow.', 'bedroom'], ['I have a bath and a shower.', 'bathroom'],
    ['I have a sofa and a TV.', 'living room'], ['I keep the car and the tools.', 'garage']];
  const RIDDLES = [
    ['You can find food and a fridge inside of me. Mum cooks here!', 'kitchen', ['Bedroom', 'Garage']],
    ['I am a room for sleeping. You rest in me when you are tired!', 'bedroom', ['Kitchen', 'Bathroom']],
    ['You can take a bath inside of me. You use water and soap!', 'bathroom', ['Garage', 'Living room']],
    ['I am a room for relaxing, talking and watching TV. Everyone sits in me!', 'living room', ['Kitchen', 'Bathroom']],
    ['When you have to go, you have to go! Just wash your hands after me!', 'toilet', ['Bedroom', 'Shop']],
    ['A car sleeps inside of me, and you can find tools here!', 'garage', ['Bedroom', 'Kitchen']]];

  /* ---- household verbs ---- */
  const HV = [
    ['Mum ___ dinner in the kitchen.', 'cooks', ['sleeps', 'drives'], '🍳'], ['The baby ___ in the bedroom.', 'sleeps', ['cooks', 'swims'], '😴'],
    ['I ___ my teeth in the bathroom.', 'brush', ['cook', 'park'], '🪥'], ['We ___ TV in the living room.', 'watch', ['cook', 'brush'], '📺'],
    ['Dad ___ the car in the garage.', 'parks', ['cooks', 'sleeps'], '🚗'], ['I ___ my hands with soap.', 'wash', ['park', 'sleep'], '🧼'],
    ['She ___ a bath at night.', 'takes', ['cooks', 'parks'], '🛁'], ['They ___ lunch at the table.', 'eat', ['sleep', 'brush'], '🍽️'],
    ['I ___ a book on the sofa.', 'read', ['cook', 'park'], '📖'], ['Grandma ___ the floor.', 'cleans', ['sleeps', 'eats'], '🧹']];

  /* ---- sports and hobbies ---- */
  const SP = [
    ['football', '⚽'], ['basketball', '🏀'], ['tennis', '🎾'], ['volleyball', '🏐'], ['baseball', '⚾'], ['rugby', '🏉'], ['golf', '⛳'], ['bowling', '🎳']];
  const SPW = SP.map(s => s[0]);
  const HOB = [['painting', '🎨'], ['reading', '📖'], ['chess', '♟️'], ['dancing', '💃'], ['swimming', '🏊'], ['singing', '🎤']];
  const HOBW = HOB.map(s => s[0]);
  const KIDS = ['Ben', 'Amy', 'Tom', 'Lily', 'Sam', 'Anna', 'Jack', 'Kim'];
  const isGirl = k => /^(Amy|Lily|Anna|Kim)$/.test(k);

  /* ---- has / doesn't have ---- */
  const HAVE = [['sofa', '🛋️'], ['TV', '📺'], ['bed', '🛏️'], ['fridge', '🧊'], ['car', '🚗'], ['mirror', '🪞'], ['bath', '🛁'], ['lamp', '💡'], ['clock', '🕒'], ['plant', '🪴']];
  const art = w => (/^[aeiou]/i.test(w) ? 'an ' : 'a ') + w;

  function vocab() {
    VOC.forEach(([w, th, em]) => {
      add({ id: 'vth' + w, topic: T_VOC, type: 'choice', prompt: `<span class="big">${th}</span><br>= ${BL}`, say: th, sayLang: 'th',
        choices: options(w, VW), answer: w, explain: `${th} = ${w}` });
      add({ id: 'vsp' + w, topic: T_WR, type: 'write', lines: 'four', prompt: `Write the English word.<br><span class="big">${th}</span>`, say: th, sayLang: 'th',
        answer: w, answerSay: w, secs: 70, explain: `${th} = ${w} (${w.split('').join(' - ')})` });
      add({ id: 'vls' + w, topic: T_L_VOC, type: 'choice', listen: true, pic: '🎧', prompt: '🎧 Listen. Choose the word you hear.', say: w,
        choices: options(w, VW), answer: w, explain: `The word was "${w}" (${th}).` });
      add({ id: 'vlt' + w, topic: T_L_VOC, type: 'choice', listen: true, pic: '🎧', prompt: '🎧 Listen. What does it mean in Thai?', say: w,
        choices: options(th, VOC.map(v => v[1])), answer: th, explain: `${w} = ${th}` });
      if (em) add({ id: 'vpic' + w, topic: T_VOC, type: 'choice', pic: `<span style="font-size:90px">${em}</span>`, prompt: 'What is it?', say: false,
        choices: options(w, VOC.filter(v => v[2]).map(v => v[0])), answer: w, explain: `${em} = ${w} (${th})` });
    });
    // Spelling traps from IMG_1185 (treehouse, holiday, pineapple)
    [['treehouse', ['trehouse', 'treehous'], '🌳', 'tree + house = treehouse'],
      ['holiday', ['holidy', 'holliday'], '🏖️', 'h-o-l-i-d-a-y (watch the "a"!)'],
      ['pineapple', ['pinepple', 'pinapple'], '🍍', 'pine + apple = pineapple'],
      ['jellyfish', ['jelyfish', 'jellyfsh'], '🌊', 'jelly + fish = jellyfish']].forEach(([ok, bad, em, ex]) => {
      add({ id: 'vtr' + ok, topic: T_VOC, type: 'choice', pic: em, prompt: 'Which word is spelled <b>correctly</b>?', say: ok,
        choices: shuffle([ok, ...bad]), answer: ok, explain: ex });
    });
    const withPic = VOC.filter(v => v[2]);
    add({ id: 'vm1', topic: T_VOC, type: 'match', prompt: 'Match the picture with the word.', pairs: sample(withPic, 4).map(v => [v[2], v[0]]) });
    add({ id: 'vm2', topic: T_VOC, type: 'match', prompt: 'Match the Thai with the English.', pairs: sample(VOC, 4).map(v => [v[1], v[0]]), sayLeft: 'th' });
    VCLUE.forEach(([w, s], i) => add({ id: 'vcl' + i + w, topic: T_VOC, type: 'choice', prompt: s.replace('___', BL), say: s.replace('___', 'blank'),
      choices: options(w, VW), answer: w, explain: `${w} = ${VOC.find(v => v[0] === w)[1]}` }));
    sample(VCLUE, 5).forEach(([w, s], i) => add({ id: 'vcw' + i + w, topic: T_WR, type: 'write', lines: 'four',
      prompt: 'Write the missing word.<br>' + s.replace('___', BL), say: s.replace('___', 'blank'), answer: w, answerSay: w, secs: 80,
      explain: `The missing word is "${w}".` }));
  }

  function rooms() {
    ROOMS.forEach(([r, em, th]) => {
      add({ id: 'rmp' + r, topic: T_ROOM, type: 'choice', pic: `<span style="font-size:90px">${em}</span>`, prompt: 'Which room is it?', say: false,
        choices: options(r, RW), answer: r, explain: `${em} = ${r} (${th})` });
      add({ id: 'rml' + r, topic: T_L_VOC, type: 'choice', listen: true, pic: '🎧', prompt: '🎧 Listen. Choose the room.', say: r,
        choices: options(r, RW), answer: r, explain: `The room was "${r}" (${th}).` });
      add({ id: 'rmw' + r, topic: T_WR, type: 'write', lines: 'four', pic: `<span style="font-size:70px">${em}</span>`,
        prompt: `Write the name of the room.<br><small>(${th})</small>`, say: th, sayLang: 'th', answer: r, answerSay: r, secs: 70, explain: `${th} = ${r}` });
      add({ id: 'rmt' + r, topic: T_ROOM, type: 'choice', prompt: `<span class="big">${th}</span><br>= ${BL}`, say: th, sayLang: 'th',
        choices: options(r, RW), answer: r, explain: `${th} = ${r}` });
    });
    add({ id: 'rmm1', topic: T_ROOM, type: 'match', prompt: 'Match the picture with the room.', pairs: sample(ROOMS, 4).map(r => [r[1], r[0]]) });
    IN_ROOM.forEach(([t, em, r]) => {
      add({ id: 'inr' + t, topic: T_ROOM, type: 'choice', pic: `<span style="font-size:80px">${em}</span>`, prompt: `Where would you usually find a ${t} at home?`, say: `Where would you usually find a ${t} at home?`,
        choices: options(r, RW), answer: r, explain: `You can find a ${t} in the ${r}.` });
    });
    DO_ROOM.forEach(([s, r], i) => {
      if (i % 2 === 0) {
        add({ id: 'dor' + i, topic: T_L_VOC, type: 'choice', listen: true, pic: '🎧', prompt: '🎧 Listen to the clue. Which room is it?', say: s + ' Which room am I?',
          choices: options(r, RW), answer: r, explain: `Clue: "${s}" → ${r}.` });
      } else {
        add({ id: 'dor' + i, topic: T_ROOM, type: 'choice', prompt: `${s}<br>Which room am I?`, say: s + ' Which room am I?',
          choices: options(r, RW), answer: r, explain: `${s} → ${r}.` });
      }
    });
    RIDDLES.forEach(([s, r, w], i) => add({ id: 'rid' + i, topic: T_ROOM, type: 'choice', secs: 45, prompt: `Read and choose the room.<br>${s}`, say: s,
      choices: shuffle([cap(r), ...w]), answer: cap(r), explain: `${s} → ${cap(r)}.` }));
    HV.forEach(([s, a, w, em]) => add({ id: 'hv' + s, topic: T_ROOM, type: 'choice', pic: em, prompt: s.replace('___', BL), say: s.replace('___', 'blank'),
      choices: options(a, w), answer: a, explain: s.replace('___', a) }));
    sample(HV, 4).forEach(([s, a, w, em]) => add({ id: 'hvw' + s, topic: T_WR, type: 'write', lines: 'four', pic: em,
      prompt: 'Write the verb.<br>' + s.replace('___', BL), say: s.replace('___', 'blank'), answer: a, answerSay: a, secs: 80, explain: s.replace('___', a) }));

    // Guided "My Favourite Room" writing practice (IMG_1296 Part 03 — 5 points!)
    const FAV = [
      ['My favourite room is the bedroom.', '🛏️', 'Write about your favourite room: bedroom'],
      ['I sleep and read books in my bedroom.', '🛏️', 'Write what you do in your bedroom'],
      ['My favourite room is the living room.', '🛋️', 'Write about your favourite room: living room'],
      ['It has a big sofa and a TV.', '🛋️', 'Write what is in the living room'],
      ['I like to watch TV with my family.', '📺', 'Write why you like the living room']];
    FAV.forEach(([sent, em, hint], i) => add({ id: 'fav' + i, topic: T_WR, type: 'write', lines: 'four', pic: em, secs: 90,
      prompt: `<b>My Favourite Room</b> (practice sentence)<br>🎧 Listen and write:<br><small>${hint}</small>`,
      say: sent, listen: true, answer: sent, answerSay: sent, explain: `Model sentence: "${sent}"` }));
  }

  function sports() {
    SP.forEach(([w, em]) => {
      add({ id: 'spp' + w, topic: T_SP, type: 'choice', pic: `<span style="font-size:90px">${em}</span>`, prompt: 'What sport is it?', say: false,
        choices: options(w, SPW), answer: w, explain: `${em} = ${w}` });
      add({ id: 'spl' + w, topic: T_L_SP, type: 'choice', listen: true, pic: '🎧', prompt: '🎧 Listen. Choose the sport.', say: w === 'bowling' ? "Let's go bowling!" : `Let's play ${w}!`,
        choices: options(em, SP.map(s => s[1])), answer: em, show: w, explain: `The sport was "${w}" (${em}).` });
      add({ id: 'spw' + w, topic: T_WR, type: 'write', lines: 'four', pic: `<span style="font-size:80px">${em}</span>`, prompt: 'Write the sport.', say: false,
        answer: w, answerSay: w, secs: 70, explain: `${em} = ${w}` });
    });
    HOB.forEach(([w, em]) => {
      add({ id: 'hbp' + w, topic: T_SP, type: 'choice', pic: `<span style="font-size:90px">${em}</span>`, prompt: 'What is the hobby?', say: false,
        choices: options(w, HOBW), answer: w, explain: `${em} = ${w}` });
      add({ id: 'hbl' + w, topic: T_L_SP, type: 'choice', listen: true, pic: '🎧', prompt: '🎧 Listen. Choose the hobby.', say: `I like ${w}.`,
        choices: options(em, HOB.map(s => s[1])), answer: em, show: w, explain: `The hobby was "${w}" (${em}).` });
    });
    add({ id: 'spm1', topic: T_SP, type: 'match', prompt: 'Match the picture with the sport.', pairs: sample(SP, 4).map(s => [s[1], s[0]]) });
    add({ id: 'hbm1', topic: T_SP, type: 'match', prompt: 'Match the picture with the hobby.', pairs: sample(HOB, 4).map(s => [s[1], s[0]]) });

    // Short conversations (IMG_1295 Part 01 Listening style!)
    SP.concat(HOB).forEach(([w, em]) => {
      const k1 = pick(KIDS), k2 = pick(KIDS.filter(k => k !== k1)), isSport = SPW.includes(w);
      const talk = w === 'chess' ? `${k1} asks: What do you like to do? ${k2} says: I like to play chess.`
        : isSport ? `${k1} asks: What sport do you like? ${k2} says: ${w === 'bowling' ? 'I like bowling.' : 'I like to play ' + w + '.'}`
        : `${k1} asks: What do you like to do? ${k2} says: I like ${w}.`;
      const pool = isSport ? SP : HOB;
      add({ id: 'cv' + w, topic: T_L_SP, type: 'choice', listen: true, secs: 45, pic: '🎧',
        prompt: `🎧 Listen to the conversation. What does <b>${k2}</b> like?`,
        say: talk, choices: options(em, pool.map(s => s[1])), answer: em, show: w, explain: `${k2} likes ${w} (${em}).` });
    });
    SP.filter(x => x[0] !== 'bowling').forEach(([w, em]) => add({ id: 'spf' + w, topic: T_SP, type: 'choice', pic: em, prompt: `I like to play ${BL}.`, say: false,
      choices: options(w, SPW), answer: w, explain: `I like to play ${w}.` }));

    // True / False: picture T/F (written) + audio-only Listening T/F!
    SP.forEach(([w, em]) => {
      const other = pick(SPW.filter(x => x !== w));
      const t = Math.random() < 0.5;
      add({ id: 'tf' + w, topic: T_SP, type: 'choice', pic: `<span style="font-size:80px">${em}</span>`, prompt: `This is ${t ? w : other}.`, say: `This is ${t ? w : other}.`,
        choices: ['True ✓', 'False ✗'], answer: t ? 'True ✓' : 'False ✗', explain: `This picture is ${w}.` });
    });
    [['A volcano is a mountain.', true], ['A jellyfish lives in a tree.', false, 'A jellyfish lives in the sea.'],
      ['We sleep in the kitchen.', false, 'We sleep in the bedroom.'], ['We cook in the kitchen.', true],
      ['A pineapple is a fruit.', true], ['A lorry is a big truck.', true],
      ['We park the car in the bathroom.', false, 'We park the car in the garage.'], ['We take a bath in the bathroom.', true],
      ['A mirror is for looking at your face.', true], ['A treehouse is in the sea.', false, 'A treehouse is in a tree.'],
      ['Zebras live in the grassland.', true], ['We watch TV in the garage.', false, 'We watch TV in the living room.'],
      ['A photo is a picture from a camera.', true], ['We play football with a bat.', false, 'We kick a football; we use a bat for baseball.']]
      .forEach(([s, t, why]) => add({ id: 'tfs' + s, topic: T_L_TF, type: 'choice', listen: true, pic: '🎧', prompt: '🎧 Listen carefully. Is it True or False?', say: s,
        choices: ['True ✓', 'False ✗'], answer: t ? 'True ✓' : 'False ✗', explain: `Sentence: "${s}" → ${t ? 'True' : 'False'}.` + (why ? ' ' + why : '') }));
  }

  function haveItems() {
    for (let i = 0; i < 14; i++) {
      const k = pick(KIDS), has = sample(HAVE, 3), no = pick(HAVE.filter(h => !has.includes(h)));
      const pic = `<div class="scene">${has.map(h => h[1]).join(' &nbsp; ')}</div><div style="font-size:22px">${k}'s house</div>`;
      const yes = Math.random() < 0.5, item = yes ? pick(has) : no, p = isGirl(k) ? 'she' : 'he';
      add({ id: 'hv1' + k + item[0] + yes + has.map(h => h[0]).join(), topic: T_HAVE, type: 'choice', pic,
        prompt: `Look at the picture.<br>${k} ${BL} ${art(item[0])}.`, say: `${k} blank ${art(item[0])}.`,
        choices: ['has', "doesn't have"], answer: yes ? 'has' : "doesn't have",
        explain: 'In the picture → has. Not in the picture → doesn\'t have.' });
      const item2 = pick(Math.random() < 0.5 ? has : [no]);
      const y2 = has.includes(item2);
      add({ id: 'hv2' + k + item2[0] + has.map(h => h[0]).join(), topic: T_HAVE, type: 'choice', pic,
        prompt: `Look at the picture.<br>Does ${k} have ${art(item2[0])}?`, say: `Does ${k} have ${art(item2[0])}?`,
        choices: [`Yes, ${p} does.`, `No, ${p} doesn't.`],
        answer: y2 ? `Yes, ${p} does.` : `No, ${p} doesn't.`, secs: 40,
        explain: y2 ? `${k} has ${art(item2[0])} → Yes, ${p} does.` : `${k} doesn't have ${art(item2[0])} → No, ${p} doesn't.` });
    }
    ['has', "doesn't have"].forEach(a => HAVE.slice(0, 6).forEach(([w, em]) => {
      const k = pick(KIDS), p = isGirl(k) ? 'she' : 'he';
      const s = a === 'has' ? `${k} has ${art(w)} in the house.` : `${k} doesn't have ${art(w)} in the house.`;
      add({ id: 'hl' + a + w, topic: T_L_HV, type: 'choice', listen: true, pic: `<span style="font-size:80px">${em}</span>`,
        prompt: `🎧 Listen. Does <b>${k}</b> have ${art(w)}?`, say: s,
        choices: [`Yes, ${p} does.`, `No, ${p} doesn't.`], answer: a === 'has' ? `Yes, ${p} does.` : `No, ${p} doesn't.`,
        explain: `You heard: "${s}"` });
    }));
  }

  const READALOUD = ['This is my living room.', 'We watch TV in the living room.', 'I look in the mirror.', 'Look at the photo.', 'I live in a treehouse.',
    'Zebras live in the grassland.', 'The lorry is big.', 'I like pineapple.', 'The jellyfish is in the sea.', 'The volcano is a big mountain.',
    'Today is a holiday.', 'I cook in the kitchen.', 'I sleep in the bedroom.', 'Dad parks the car in the garage.', 'I like to play football.',
    'She likes painting.', 'He has a sofa in his house.', "She doesn't have a car.", 'My favourite room is the bedroom.', 'Wash your hands after the toilet.'];

  function build() {
    vocab(); rooms(); sports(); haveItems();
    READALOUD.forEach((s, i) => add({ id: 'ra' + i, topic: T_RA, type: 'read', prompt: s, say: s }));
  }

  SG.register({
    id: 'eng_int', name: 'Interactive English', icon: '🗣️', color: '#06a77d', exam: '2026-12-21', lang: 'en',
    pool() { Q.length = 0; build(); const s = new Set(); return Q.filter(q => !s.has(q.id) && s.add(q.id)); }
  });
})();
