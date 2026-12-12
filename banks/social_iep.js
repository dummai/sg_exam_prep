/* Social Studies IEP (ส11201) – midterm: Topic 1 Goods and Services, Topic 2 Spending and Saving money.
   Definitions, goods vs services, needs vs wants, choosing by need/age/usefulness/quality/price,
   spending vs saving, saving habits, vocabulary spelling, listening items. Follows the class worksheets. */
(function () {
  const { rnd, pick, options, shuffle, sample } = SG;
  const Q = [];
  const add = q => Q.push(Object.assign({ lang: 'en' }, q));

  /* ---------- word lists (emoji, word, article) ---------- */
  const GOODS = [
    ['🏠', 'house', 'a'], ['💊', 'medicine', ''], ['🥑', 'avocado', 'an'], ['📚', 'books', ''], ['💻', 'computer', 'a'], ['📱', 'mobile phone', 'a'],
    ['👕', 'T-shirt', 'a'], ['👟', 'shoes', ''], ['✏️', 'pencil', 'a'], ['🛏️', 'bed', 'a'], ['🚗', 'car', 'a'], ['🍕', 'pizza', ''],
    ['🧸', 'toys', ''], ['🍚', 'rice', ''], ['🍦', 'ice cream', ''], ['🍎', 'apple', 'an'], ['🍞', 'bread', ''], ['🎒', 'school bag', 'a'],
    ['🧥', 'coat', 'a'], ['📺', 'television', 'a'], ['🍬', 'candy', ''], ['🥛', 'milk', ''], ['🍌', 'banana', 'a'], ['⚽', 'ball', 'a'],
    ['🚲', 'bicycle', 'a'], ['🛋️', 'sofa', 'a'], ['🍪', 'cookie', 'a'], ['🧃', 'juice', ''], ['👖', 'trousers', ''], ['🖍️', 'colored pencils', '']];
  const SERVS = [ // emoji, person, what they do (3rd person), service name
    ['👨‍⚕️', 'doctor', 'helps sick people'], ['👩‍🏫', 'teacher', 'teaches students'], ['💈', 'barber', 'cuts hair'], ['👷', 'builder', 'builds houses'],
    ['👮', 'police officer', 'keeps people safe'], ['🧑‍🍳', 'chef', 'cooks food'], ['🎤', 'singer', 'sings songs'],
    ['🚕', 'taxi driver', 'drives people'], ['✉️', 'mailman', 'delivers letters'], ['🦷', 'dentist', 'looks after teeth'], ['🧑‍✈️', 'pilot', 'flies planes'],
    ['👩‍🔧', 'mechanic', 'fixes cars'], ['🧑‍🚒', 'firefighter', 'puts out fires'], ['💇', 'hairdresser', 'cuts people\'s hair'], ['🛒', 'cashier', 'takes money at the shop']];
  const NEEDS = [
    ['💧', 'water'], ['🍚', 'food'], ['🏠', 'house'], ['👕', 'clothes'], ['💊', 'medicine'], ['🧥', 'warm coat'], ['☀️', 'sunlight'],
    ['👟', 'shoes'], ['🥛', 'milk'], ['🥦', 'green vegetables'], ['🍞', 'bread'], ['🧥', 'sweater']];
  const WANTS = [
    ['🚗', 'toy car'], ['🍬', 'candy'], ['🍦', 'ice cream'], ['🎮', 'video game'], ['📺', 'television'], ['💻', 'laptop'], ['📱', 'smartphone'],
    ['🎈', 'balloon'], ['⚽', 'football'], ['🍕', 'pizza'], ['🧸', 'big teddy bear'], ['🚲', 'bicycle'], ['⌚', 'smart watch'], ['🤖', 'robot toy'],
    ['🍩', 'donut'], ['🥤', 'bottle of soda']];

  const GS_EXPL = 'Goods are things we can buy and use (สินค้า). Services are jobs people do to help others (บริการ).';
  const NW_EXPL = 'Needs are things we must have to live (ความจำเป็น). Wants are things we would like to have but can live without (ความต้องการ).';
  const SS_EXPL = 'Saving = keeping money for later (การออม). Spending = using money to buy things (การใช้จ่ายเงิน).';

  /* ---------- Goods and Services ---------- */
  function goodsServices() {
    GOODS.forEach(g => add({ id: 'gs-g-' + g[1], topic: 'Goods or Services', type: 'choice', pic: g[0],
      prompt: `Is <b>${g[2] ? g[2] + ' ' : ''}${g[1]}</b> a good or a service?`, say: `Is ${g[2]} ${g[1]} a good or a service?`,
      choices: ['a good', 'a service'], answer: 'a good', explain: GS_EXPL }));
    SERVS.forEach(s => {
      add({ id: 'gs-s-' + s[1], topic: 'Goods or Services', type: 'choice', pic: s[0],
        prompt: `A <b>${s[1]}</b>. Is this a good or a service?`, say: `A ${s[1]}. Is this a good or a service?`,
        choices: ['a good', 'a service'], answer: 'a service', explain: GS_EXPL });
      add({ id: 'gs-who-' + s[1], topic: 'Goods or Services', type: 'choice', pic: s[0],
        prompt: `A ${s[1]} ${s[2]}.<br>Is this a good or a service?`, say: `A ${s[1]} ${s[2]}. Is this a good or a service?`,
        choices: ['a good', 'a service'], answer: 'a service', explain: GS_EXPL });
    });
    // Which one is a good / service (3 options)
    for (let i = 0; i < 14; i++) {
      const g = pick(GOODS), ss = sample(SERVS, 2), gd = sample(GOODS.filter(x => x !== g), 1)[0];
      add({ id: 'gs-wg2-' + g[1] + ss[0][1] + ss[1][1], topic: 'Goods or Services', type: 'choice',
        prompt: 'Which one is a <b>good</b>?', say: false,
        choices: shuffle([g[0] + ' ' + g[1], ss[0][0] + ' ' + ss[0][1], ss[1][0] + ' ' + ss[1][1]]), answer: g[0] + ' ' + g[1], explain: GS_EXPL });
      const s = pick(SERVS), gg = sample(GOODS, 2);
      add({ id: 'gs-ws2-' + s[1] + gg[0][1] + gg[1][1], topic: 'Goods or Services', type: 'choice',
        prompt: 'Which one is a <b>service</b>?', say: false,
        choices: shuffle([s[0] + ' ' + s[1], gg[0][0] + ' ' + gg[0][1], gg[1][0] + ' ' + gg[1][1]]), answer: s[0] + ' ' + s[1], explain: GS_EXPL });
    }
  }

  function jobMatch() {
    for (let i = 0; i < 6; i++) {
      const d = sample(SERVS, 4);
      add({ id: 'gs-match-' + d.map(x => x[1]).join('|'), topic: 'Goods or Services', type: 'match', prompt: 'Match each person to the service they do.', say: false,
        pairs: d.map(x => [x[0] + ' ' + x[1], x[2]]) });
    }
  }
  const GS_FIXED = [
    ['What are goods?', 'Things we can buy', ['Things people do for us', 'Places']],
    ['What are services?', 'Jobs people do for us', ['Things we eat', 'Things we wear']],
    ['Which one is a good?', 'Apple', ['Doctor', 'Teacher']],
    ['Which one is a service?', 'Teaching', ['Pencil', 'Book']],
    ['Which one is a good?', 'Shoes', ['Haircut', 'Teaching']],
    ['Which one is a service?', 'Haircut', ['Banana', 'Shirt']],
    ['Who provides a service?', 'Doctor', ['Apple', 'Bag']],
    ['Which one is NOT a service?', 'Toy', ['Teaching', 'Haircut']],
    ['Which one is NOT a good?', 'Teaching', ['Bread', 'Pencil']],
    ['Food and clothes are ___.', 'goods', ['services', 'teachers']],
    ['Teaching and haircuts are ___.', 'services', ['goods', 'doctors']],
    ['Pencils and erasers are types of ___.', 'goods', ['services', 'jobs']],
    ['A doctor provides a ___.', 'service', ['good', 'toy']],
    ['A teacher teaches students. This is a ___.', 'service', ['good', 'book']],
    ['A shop sells school bags. A school bag is a ___.', 'good', ['service', 'job']],
    ['A child buys a pencil. A pencil is a ___.', 'good', ['service', 'job']],
    ['A hairdresser cuts hair. This is a ___.', 'service', ['good', 'toy']],
    ['Books, pencils, and bags are ___.', 'goods', ['services', 'jobs']]];

  /* ---------- Needs and Wants ---------- */
  function needsWants() {
    NEEDS.forEach(n => add({ id: 'nw-n-' + n[1], topic: 'Needs and Wants', type: 'choice', pic: n[0],
      prompt: `Is <b>${n[1]}</b> a need or a want?`, say: `Is ${n[1]} a need or a want?`, choices: ['a need', 'a want'], answer: 'a need', explain: NW_EXPL }));
    WANTS.forEach(n => add({ id: 'nw-w-' + n[1], topic: 'Needs and Wants', type: 'choice', pic: n[0],
      prompt: `Is <b>${n[1]}</b> a need or a want?`, say: `Is ${n[1]} a need or a want?`, choices: ['a need', 'a want'], answer: 'a want', explain: NW_EXPL }));
    // write NEED / WANT in a sentence (worksheet style)
    const S = [
      ['I ___ water to drink every day.', 'need'], ['I ___ a new toy car to play with.', 'want'], ['I ___ food when I am hungry.', 'need'],
      ['I ___ a big teddy bear.', 'want'], ['I ___ clothes to wear.', 'need'], ['I ___ a new video game.', 'want'],
      ['I ___ a safe house to live in.', 'need'], ['I ___ an ice cream after school.', 'want'], ['I ___ medicine when I am sick.', 'need'],
      ['I ___ a new bicycle for fun.', 'want'], ['I ___ a warm coat when it is cold.', 'need'], ['I ___ a balloon for my party.', 'want'],
      ['She ___ water when she is thirsty.', 'needs'], ['He ___ an ice cream.', 'wants'], ['They ___ to watch a cartoon.', 'want'],
      ['We ___ food to stay healthy.', 'need'], ['We ___ clothes to keep us warm.', 'need']];
    S.forEach(([s, a]) => add({ id: 'nw-s-' + s, topic: 'Needs and Wants', type: 'choice', prompt: s.replace('___', '<span class="blank"></span>'),
      say: s.replace('___', 'blank'), choices: a.endsWith('s') ? ['needs', 'wants'] : ['need', 'want'], answer: a, explain: NW_EXPL }));
    // which one is a need / want (3 options)
    for (let i = 0; i < 16; i++) {
      const n = pick(NEEDS), w = sample(WANTS, 2);
      add({ id: 'nw-q-n-' + n[1] + w[0][1] + w[1][1], topic: 'Needs and Wants', type: 'choice', prompt: 'Which one is a <b>need</b>?', say: false,
        choices: shuffle([n[0] + ' ' + n[1], w[0][0] + ' ' + w[0][1], w[1][0] + ' ' + w[1][1]]), answer: n[0] + ' ' + n[1], explain: NW_EXPL });
      const w1 = pick(WANTS), n2 = sample(NEEDS, 2);
      add({ id: 'nw-q-w-' + w1[1] + n2[0][1] + n2[1][1], topic: 'Needs and Wants', type: 'choice', prompt: 'Which one is a <b>want</b>?', say: false,
        choices: shuffle([w1[0] + ' ' + w1[1], n2[0][0] + ' ' + n2[0][1], n2[1][0] + ' ' + n2[1][1]]), answer: w1[0] + ' ' + w1[1], explain: NW_EXPL });
    }
    // N or W activity statements
    const NW = [
      ['Drinking clean water', 'N'], ['Buying a new robot toy', 'W'], ['Eating healthy food', 'N'], ['Buying a video game', 'W'], ['Having a safe home', 'N'],
      ['Eating candy', 'W'], ['Wearing clothes', 'N'], ['Playing a game on a phone', 'W'], ['Taking medicine when you are sick', 'N'],
      ['Getting a new balloon', 'W']];
    NW.forEach(([s, a]) => add({ id: 'nw-nw-' + s, topic: 'Needs and Wants', type: 'choice', prompt: `${s}.<br>Is it a need (N) or a want (W)?`, say: `${s}. Is it a need or a want?`,
      choices: ['N (need)', 'W (want)'], answer: a === 'N' ? 'N (need)' : 'W (want)', explain: NW_EXPL }));
    const FX = [
      ['Which of these is important for living?', 'water', ['toy car', 'candy']], ['Which of these is a want?', 'ice cream', ['food', 'clothes']],
      ['Which item is a need?', 'medicine', ['comic book', 'chocolate']], ['Which pair shows a need?', 'bread and milk', ['candy and donut', 'toys and games']],
      ['Which of these is an example of a need?', 'a warm coat', ['a bicycle', 'television']], ['Why do we need food?', 'to keep us healthy', ['to play outside', 'to become fat']],
      ['What is a need?', 'something important for living', ['something we only like', 'things for fun']], ['What is a want?', 'something we would like to have', ['something we must have to live', 'water and food']],
      ['Which of these is healthy for our body?', 'green vegetables', ['a box of candies', 'a bottle of soda']],
      ['Needs are things we ___.', 'must have to live', ['only like', 'can live without']], ['Wants are things we ___.', 'would like to have but can live without', ['must have to live', 'need every day']]];
    FX.forEach(([p, a, d]) => add({ id: 'nw-fx-' + p + a, topic: 'Needs and Wants', type: 'choice', prompt: p.replace('___', '<span class="blank"></span>'), say: p.replace('___', 'blank'),
      choices: options(a, d), answer: a, explain: NW_EXPL }));
    NW_WRITE_ITEMS.forEach(([em, w, a]) => add({ id: 'nw-wr-' + w, topic: 'Needs and Wants', type: 'write', lines: 'line', pic: em,
      prompt: `Is <b>${w}</b> a need or a want?<br>Write <span class="big">need</span> or <span class="big">want</span>.`, say: `Is ${w} a need or a want?`, answer: a, explain: NW_EXPL }));
  }
  const NW_WRITE_ITEMS = [['🏠', 'a house', 'need'], ['🎮', 'a game controller', 'want'], ['📱', 'a smartphone', 'want'], ['🚰', 'clean water', 'need'],
    ['🍚', 'food', 'need'], ['📺', 'a television', 'want'], ['👕', 'clothes', 'need'], ['⌚', 'a smart watch', 'want'], ['💻', 'a laptop', 'want'], ['👟', 'shoes', 'need']];

  /* ---------- Choosing: need, age, usefulness, quality, price ---------- */
  const CHOOSE = [
    // need
    ['It is very hot and Ben is thirsty. What does he need most?', 'a bottle of water', ['a toy robot', 'a video game'], 'need'],
    ['Mai has no coat and it is cold. What does she need?', 'a warm coat', ['a balloon', 'a toy car'], 'need'],
    ['Tom is sick. What does he need?', 'medicine', ['candy', 'a comic book'], 'need'],
    ['It is raining and Kim has no umbrella. What does Kim need?', 'an umbrella', ['a ball', 'ice cream'], 'need'],
    ['Pam goes to school. What does she need for writing?', 'a pencil', ['a toy', 'a balloon'], 'need'],
    ['Dan is very hungry. What does he need?', 'food', ['a video game', 'stickers'], 'need'],
    // age
    ['Nok is 6 years old. Which book is right for her age?', 'a picture book with short words', ['a book for adults', 'a book with very small words only'], 'age'],
    ['A baby is 1 year old. Which is right for the baby?', 'a soft rattle', ['a sharp knife', 'a heavy hammer'], 'age'],
    ['Beam is 6 years old. Which is right for his age?', 'a small bicycle', ['a big motorbike', 'a big truck'], 'age'],
    ['Which one is right for a 6-year-old child?', 'a children\'s story book', ['a business newspaper', 'a car engine manual'], 'age'],
    ['Which shoes should a 6-year-old child buy?', 'shoes that fit the child', ['shoes that are far too big', 'shoes that are far too small'], 'age'],
    // usefulness
    ['Which is more useful for school?', 'a school bag', ['a balloon', 'a toy robot'], 'useful'],
    ['Which is more useful when we are cooking?', 'a pot', ['a teddy bear', 'a balloon'], 'useful'],
    ['Which is more useful for drawing?', 'colored pencils', ['a pillow', 'a ball'], 'useful'],
    ['Which is useful for brushing our teeth?', 'a toothbrush', ['a toy car', 'a sticker'], 'useful'],
    ['Which one is useful in the rain?', 'an umbrella', ['sunglasses', 'a kite'], 'useful'],
    // quality
    ['Which bag has better quality?', 'a strong bag with good zips', ['a bag with a big hole', 'a bag with a broken strap'], 'quality'],
    ['Which shoes have better quality?', 'strong shoes that last a long time', ['shoes with a hole in them', 'shoes that break in one day'], 'quality'],
    ['Which pencil has better quality?', 'a pencil that writes well', ['a pencil that always breaks', 'a pencil with no lead'], 'quality'],
    ['Which apple should we buy?', 'a fresh apple', ['a rotten apple', 'an apple with bad spots'], 'quality'],
    ['Quality means how ___ a thing is.', 'good', ['cheap', 'big'], 'quality'],
    // price
    ['Mia has 20 baht. Which can she buy?', 'a pencil for 10 baht', ['a toy for 50 baht', 'a ball for 100 baht'], 'price'],
    ['Leo has 30 baht. Which can he buy?', 'a bread for 15 baht', ['a toy car for 80 baht', 'a book for 90 baht'], 'price'],
    ['Two pens are the same. Pen A costs 10 baht. Pen B costs 20 baht. Which is cheaper?', 'Pen A', ['Pen B', 'They cost the same'], 'price'],
    ['Two pens are the same. Pen A costs 10 baht. Pen B costs 20 baht. Which costs more?', 'Pen B', ['Pen A', 'They cost the same'], 'price'],
    ['The price of a thing is ___.', 'how much money it costs', ['how heavy it is', 'how tall it is'], 'price'],
    ['Ice cream costs 15 baht. Fan has 10 baht. Can Fan buy it now?', 'No, she needs more money', ['Yes, she has enough', 'Yes, it is free'], 'price'],
    ['Before we buy something, we should think about ___.', 'whether we need it and its price', ['only the color', 'only what friends have'], 'think']];
  function choosing() {
    CHOOSE.forEach(([p, a, d, t]) => add({ id: 'ch-' + p, topic: 'Choosing Goods and Services', type: 'choice', prompt: p, say: p,
      choices: options(a, d), answer: a,
      explain: 'Choose by need, age, usefulness, quality and price. Think before you buy! (คิดก่อนซื้อ)' }));
    // price compare numbers
    for (let i = 0; i < 10; i++) {
      const money = pick([10, 20, 30, 40, 50]), cheap = pick([5, 10, 15, 20].filter(x => x < money)), dear = money + pick([10, 20, 30]);
      const item = pick([['✏️', 'pencil case'], ['🍞', 'sandwich'], ['⚽', 'ball'], ['📒', 'notebook'], ['🧃', 'juice']]);
      add({ id: 'ch-aff-' + item[1] + money + cheap + dear, topic: 'Choosing Goods and Services', type: 'choice', pic: item[0],
        prompt: `Pim has ${money} baht.<br>Shop A sells a ${item[1]} for ${cheap} baht.<br>Shop B sells a ${item[1]} for ${dear} baht.<br>Which shop can Pim buy from?`,
        say: `Pim has ${money} baht. Shop A sells a ${item[1]} for ${cheap} baht. Shop B sells it for ${dear} baht. Which shop can Pim buy from?`,
        choices: ['Shop A', 'Shop B'], answer: 'Shop A', explain: 'We can only buy things that cost the same as our money or less.' });
    }
  }

  /* ---------- Spending and Saving ---------- */
  const SAVE_S = ['I put some coins in my piggy bank.', 'I keep my money in a wooden box.', 'I keep money for a new watch.', 'I put 20 baht in my piggy bank.',
    'I keep my birthday money.', 'Mai puts 5 baht in her piggy bank every day.', 'Tom keeps money to buy a bicycle later.', 'Nid puts her money in a bank.',
    'I do not spend my money now. I keep it for the future.'];
  const SPEND_S = ['Mary buys a new skirt.', 'I buy a new pair of shorts.', 'I buy a toy robot.', 'Sam buys some food at the market.', 'I buy a new school bag.',
    'I buy candy at the shop.', 'Pim pays money for a notebook.', 'Ann buys a pencil.', 'Buying a toy with my money.'];
  function spendSave() {
    SAVE_S.forEach(s => add({ id: 'ss-s-' + s, topic: 'Spending and Saving', type: 'choice', prompt: `${s}<br>Is this saving or spending?`, say: `${s} Is this saving or spending?`,
      choices: ['saving', 'spending'], answer: 'saving', explain: SS_EXPL }));
    SPEND_S.forEach(s => add({ id: 'ss-p-' + s, topic: 'Spending and Saving', type: 'choice', prompt: `${s}<br>Is this saving or spending?`, say: `${s} Is this saving or spending?`,
      choices: ['saving', 'spending'], answer: 'spending', explain: SS_EXPL }));
    const FX = [
      ['I ___ money in my piggy bank.', 'save', ['spend', 'buy']], ['I ___ money to buy a toy.', 'spend', ['keep', 'save']],
      ['Saving money helps me buy things in the ___.', 'future', ['school', 'shop']], ['I use ___ to buy food.', 'money', ['books', 'toys']],
      ['I should ___ some money every day.', 'save', ['spend', 'throw']], ['What is saving?', 'Keeping money for later', ['Buying toys', 'Buying food']],
      ['What is spending?', 'Using money to buy things', ['Keeping money', 'Putting money in a piggy bank']],
      ['Where can we save money?', 'In a piggy bank', ['In a toy shop', 'In a restaurant']],
      ['Keeping money for the future is called ___.', 'saving', ['spending', 'selling']], ['Using money to buy a toy is called ___.', 'spending', ['saving', 'selling']],
      ['Buying candy is an example of ___.', 'spending', ['saving', 'goods']], ['Putting money into a piggy bank is called ___.', 'saving', ['spending', 'buying']],
      ['We should ___ money for our future.', 'save', ['waste', 'throw']], ['Money is used to buy ___ and services.', 'goods', ['needs only', 'pets']],
      ['Which is a good way to save money?', 'Put some coins in a piggy bank every day', ['Spend all the money on the first day', 'Lose the money'], ],
      ['Which child is saving?', 'Nok keeps 5 baht every day', ['Boy buys candy every day', 'Girl buys a new toy every day']],
      ['Why do we save money?', 'To buy something important later', ['To lose it', 'To throw it away']]];
    FX.forEach(([p, a, d]) => add({ id: 'ss-fx-' + p + a, topic: 'Spending and Saving', type: 'choice', prompt: p.replace('___', '<span class="blank"></span>'), say: p.replace('___', 'blank'),
      choices: options(a, d), answer: a, explain: SS_EXPL }));
    // saving habit arithmetic
    for (let i = 0; i < 12; i++) {
      const per = pick([1, 2, 3, 5]), days = pick([2, 3, 4]);
      add({ id: 'ss-sum-' + per + '-' + days, topic: 'Saving Goals and Records', type: 'number', pic: '🐷',
        prompt: `Mai saves ${per} baht every day.<br>How many baht does she save in ${days} days?`, say: `Mai saves ${per} baht every day. How many baht does she save in ${days} days?`,
        answer: per * days, explain: `${per} baht each day for ${days} days. Add ${per} again and again.` });
    }
    for (let i = 0; i < 10; i++) {
      const a = rnd(2, 12), b = rnd(2, 9), name = pick(['Tom', 'Ann', 'Beam', 'Pim', 'Nok', 'Ben']);
      add({ id: 'ss-pig-' + name + a + '-' + b, topic: 'Saving Goals and Records', type: 'number', pic: '🐷',
        prompt: `${name} has ${a} baht in a piggy bank.<br>${name} puts in ${b} more baht.<br>How many baht are in the piggy bank now?`,
        say: `${name} has ${a} baht in a piggy bank. ${name} puts in ${b} more baht. How many baht are in the piggy bank now?`,
        answer: a + b, explain: `${a} + ${b} = ${a + b}` });
    }
    for (let i = 0; i < 8; i++) {
      const goal = pick([20, 30, 40, 50]), have = pick([5, 10, 15]), item = pick([['🚲', 'a toy bicycle'], ['🧸', 'a teddy bear'], ['📚', 'a story book'], ['🎒', 'a school bag']]);
      add({ id: 'ss-goal-' + goal + have + item[1], topic: 'Saving Goals and Records', type: 'number', pic: item[0],
        prompt: `Lek wants ${item[1]} that costs ${goal} baht.<br>Lek has saved ${have} baht.<br>How many more baht does Lek need to save?`,
        say: `Lek wants ${item[1]} that costs ${goal} baht. Lek has saved ${have} baht. How many more baht does Lek need to save?`,
        answer: goal - have, explain: `${goal} − ${have} = ${goal - have}` });
    }
    for (let i = 0; i < 8; i++) {
      const money = pick([20, 30, 50]), spent = pick([5, 10, 15]);
      add({ id: 'ss-left-' + money + spent, topic: 'Spending and Saving', type: 'number', pic: '💰',
        prompt: `Dao has ${money} baht.<br>Dao spends ${spent} baht on a snack.<br>How much money is left?`,
        say: `Dao has ${money} baht. Dao spends ${spent} baht on a snack. How much money is left?`,
        answer: money - spent, explain: `${money} − ${spent} = ${money - spent}` });
    }
    const GOAL = [
      ['A saving goal is ___.', 'something we want to buy by saving money', ['spending all the money today', 'a place to play']],
      ['A saving record shows ___.', 'how much money we have saved', ['how tall we are', 'what we ate today']],
      ['We keep a record of money saved. Which is a record?', 'Monday: 5 baht, Tuesday: 5 baht', ['Monday: sunny', 'Tuesday: pizza']],
      ['Which is a good saving goal?', 'Save 50 baht to buy a story book', ['Spend everything today', 'Never save any money']],
      ['Kim wants a toy that costs 40 baht. What should Kim do?', 'Save a little money every day', ['Spend all the money on candy', 'Wait and do nothing']]];
    GOAL.forEach(([p, a, d]) => add({ id: 'sg-' + p, topic: 'Saving Goals and Records', type: 'choice', prompt: p.replace('___', '<span class="blank"></span>'), say: p.replace('___', 'blank'),
      choices: options(a, d), answer: a, explain: 'Set a goal, save a little each day, and write down how much you saved.' }));
    // reflection: spending on things I need
    const REF = [
      ['You have 30 baht. You are hungry. What should you spend your money on first?', 'food', ['a balloon', 'a sticker']],
      ['Mai has 20 baht. She needs a pencil for school. What should she buy first?', 'a pencil', ['candy', 'a toy car']],
      ['Beam has 50 baht. He needs a notebook (20 baht). He wants a toy (80 baht). What should he buy?', 'the notebook', ['the toy', 'nothing, and lose the money']],
      ['You have a little money. Which should you buy first?', 'things you need', ['things you want', 'everything you see']],
      ['Pim has 15 baht. A bottle of water costs 10 baht. A balloon costs 10 baht. She is thirsty. What should she buy?', 'the water', ['the balloon', 'both']],
      ['Tom has 40 baht. He needs a school bag (30 baht). He wants ice cream (20 baht). What can he buy with 40 baht?', 'the school bag', ['the school bag and the ice cream', 'only the ice cream']],
      ['We plan our spending to use money for ___ first.', 'things we need', ['things we want', 'toys only']]];
    REF.forEach(([p, a, d]) => add({ id: 'rf-' + p, topic: 'Spending Money on Needs', type: 'choice', prompt: p.replace('___', '<span class="blank"></span>'), say: p.replace('___', 'blank'),
      choices: options(a, d), answer: a, explain: 'When we have a little money, spend it on needs first (ซื้อสิ่งที่จำเป็นก่อน).' }));
  }

  /* ---------- Vocabulary & definitions ---------- */
  const DEFS = [ // word, thai, definition, example
    ['goods', 'สินค้า', 'Things we can buy and use', 'food, clothes, toys, books'],
    ['services', 'บริการ', 'Jobs people do to help others', 'teaching, haircuts, medical care'],
    ['needs', 'ความจำเป็น', 'Things we must have to live', 'food, water, clothes, shelter'],
    ['wants', 'ความต้องการ', 'Things we would like to have but do not need to live', 'toys, candy, video games'],
    ['saving', 'การออมเงิน', 'Keeping money to use in the future', 'I save money in my piggy bank.'],
    ['spending', 'การใช้จ่ายเงิน', 'Using money to buy goods or services', 'I spend money to buy food.'],
    ['producer', 'ผู้ผลิต', 'A person who makes goods or provides services for others', 'A farmer grows rice.'],
    ['consumer', 'ผู้บริโภค', 'A person who buys or uses goods and services', 'A boy buys bread.']];
  function vocab() {
    DEFS.forEach(([w, th, d]) => {
      add({ id: 'v-def-' + w, topic: 'Vocabulary and Definitions', type: 'choice', prompt: `<b>${d}.</b><br>What is this?`, say: `${d}. What is this?`,
        choices: options(w, DEFS.map(x => x[0]).filter(x => x !== w)), answer: w, explain: `${w} (${th}) = ${d}` });
      add({ id: 'v-mean-' + w, topic: 'Vocabulary and Definitions', type: 'choice', prompt: `What does <b>${w}</b> mean?`, say: `What does ${w} mean?`,
        choices: options(d, DEFS.map(x => x[2]).filter(x => x !== d)), answer: d, explain: `${w} (${th}) = ${d}` });
      add({ id: 'v-th-' + w, topic: 'Vocabulary and Definitions', type: 'choice', prompt: `<span class="big">${th}</span><br>Which English word?`, say: false,
        choices: options(w, DEFS.map(x => x[0]).filter(x => x !== w)), answer: w, explain: `${th} = ${w}` });
    });
    for (let i = 0; i < 4; i++) {
      const d = sample(DEFS, 4);
      add({ id: 'v-match-' + d.map(x => x[0]).join(''), topic: 'Vocabulary and Definitions', type: 'match', prompt: 'Match each word to its meaning.', say: false,
        pairs: d.map(x => [x[0], x[2]]) });
    }
    const BANK = [['I put 20 baht in my piggy bank. I am ___.', 'saving'], ['I buy a toy with my money. I am ___.', 'spending'],
      ['A farmer is a ___. He grows rice.', 'producer'], ['A boy buys bread. He is a ___.', 'consumer'],
      ['Something we must have to live is a ___.', 'need'], ['Something we would like to have is a ___.', 'want'],
      ['Things we buy and use every day are ___.', 'goods'], ['Work someone does for others is a ___.', 'service'],
      ['A shoemaker makes new shoes. He is a ___.', 'producer'], ['A girl gets a haircut. She is a ___.', 'consumer']];
    BANK.forEach(([p, a]) => add({ id: 'v-cloze-' + p, topic: 'Vocabulary and Definitions', type: 'choice', prompt: p.replace('___', '<span class="blank"></span>'), say: p.replace('___', 'blank'),
      choices: options(a, ['saving', 'spending', 'producer', 'consumer', 'need', 'want', 'goods', 'service'].filter(x => x !== a)), answer: a,
      explain: 'Read the sentence again and think about the word meaning.' }));
    ['buy', 'sell'].forEach(w => add({ id: 'v-bs-' + w, topic: 'Vocabulary and Definitions', type: 'choice',
      prompt: w === 'buy' ? 'A <b>buyer</b> will ___ things with money.' : 'A <b>seller</b> will ___ things in a shop.',
      say: w === 'buy' ? 'A buyer will blank things with money.' : 'A seller will blank things in a shop.',
      choices: ['buy', 'sell'], answer: w, explain: 'Buy = pay money to get something. Sell = give something and get money.' }));
  }

  /* ---------- Spelling / writing ---------- */
  const SPELL = [['🍽️', 'food', ''], ['💊', 'medicine', ''],
    ['👕', 'clothes', ''], ['💧', 'water', ''], ['🏠', 'house', ''], ['💻', 'computer', ''], ['📺', 'television', ''], ['🥦', 'vegetables', ''], ['🧸', 'toys', ''],
    ['🍬', 'candy', ''], ['👟', 'shoes', ''], ['🛏️', 'pillow', ''], ['🎦', 'cinema', ''], ['🏢', 'building', ''], ['🧥', 'sweater', ''], ['💰', 'money', ''], ['🧑‍✈️', 'pilot', ''], ['👨‍⚕️', 'doctor', ''],
    ['👩‍🏫', 'teacher', ''], ['🚗', 'car', '']];
  function spelling() {
    SPELL.forEach(([em, w]) => add({ id: 'sp-' + w, topic: 'Spelling and Writing Words', type: 'write', lines: 'line', pic: em,
      prompt: 'Write the word for the picture.', say: false, answer: w, explain: `Spelling: ${w.split('').join(' - ')}` }));
    ['goods', 'services', 'needs', 'wants', 'saving', 'spending', 'producer', 'consumer'].forEach(w => add({ id: 'sp-hear-' + w, topic: 'Spelling and Writing Words', type: 'write', lines: 'line',
      prompt: 'Listen and write the word.', say: w, listen: true, answer: w, explain: `Spelling: ${w.split('').join(' - ')}` }));
    ['food', 'shelter', 'buy', 'sell', 'producer', 'buyer', 'condominium', 'banker', 'pilot', 'consumer', 'goods', 'wants', 'needs', 'saving', 'spending', 'service']
      .forEach(w => {
        let s = w;
        for (let k = 0; k < 20 && s === w; k++) s = shuffle(w.split('')).join('');
        if (s === w) return;
        add({ id: 'sp-un-' + w, topic: 'Spelling and Writing Words', type: 'write', lines: 'line',
          prompt: `Unscramble the word.<br><span class="big">${s.toUpperCase()}</span>`, say: false, answer: w, explain: `The word is ${w}.` });
      });
    // write sentences (writing test)
    const WS = [['🧑‍🏫', 'A teacher teaches students.', 'Write: A teacher teaches students.'], ['🐷', 'I save money.', ''], ['💧', 'I need water.', ''], ['🎮', 'I want a video game.', ''],
      ['👨‍⚕️', 'A doctor helps sick people.', ''], ['🍎', 'An apple is a good.', ''], ['💈', 'A haircut is a service.', ''], ['🛒', 'I spend money to buy food.', '']];
    WS.forEach(([em, s]) => add({ id: 'ws-' + s, topic: 'Spelling and Writing Words', type: 'write', lines: 'four', pic: em,
      prompt: `Copy the sentence:<br><span class="big">${s}</span>`, say: s, answer: s, explain: 'Start with a capital letter and end with a full stop.' }));
    // fill a sentence by writing
    const FW = [['Food and water are our ___.', 'needs'], ['Toys and video games are our ___.', 'wants'], ['A doctor provides ___.', 'services'], ['A bicycle is an example of ___.', 'goods'],
      ['Keeping money for the future is called ___.', 'saving'], ['Using money to buy a toy is called ___.', 'spending'], ['Teaching and haircuts are ___.', 'services'], ['Books, pencils and bags are ___.', 'goods']];
    FW.forEach(([p, a]) => add({ id: 'fw-' + p, topic: 'Spelling and Writing Words', type: 'write', lines: 'line', prompt: p.replace('___', '<span class="blank"></span>') + '<br><small>(needs / wants / goods / services / saving / spending)</small>',
      say: p.replace('___', 'blank'), answer: a, explain: 'Pick the word from the box that fits.' }));
  }

  /* ---------- Listening test ---------- */
  function listening() {
    GOODS.forEach(g => add({ id: 'L-g-' + g[1], topic: 'Listening', type: 'choice', listen: true, pic: '🎧',
      prompt: 'Listen. Is it a good or a service?', say: `${g[2] ? g[2] + ' ' : ''}${g[1]}. Is it a good or a service?`,
      choices: ['a good', 'a service'], answer: 'a good', explain: GS_EXPL }));
    SERVS.forEach(s => add({ id: 'L-s-' + s[1], topic: 'Listening', type: 'choice', listen: true, pic: '🎧',
      prompt: 'Listen. Is it a good or a service?', say: `A ${s[1]} ${s[2]}. Is it a good or a service?`,
      choices: ['a good', 'a service'], answer: 'a service', explain: GS_EXPL }));
    NEEDS.forEach(n => add({ id: 'L-n-' + n[1], topic: 'Listening', type: 'choice', listen: true, pic: '🎧',
      prompt: 'Listen. Is it a need or a want?', say: `${n[1]}. Is it a need or a want?`, choices: ['a need', 'a want'], answer: 'a need', explain: NW_EXPL }));
    WANTS.forEach(n => add({ id: 'L-w-' + n[1], topic: 'Listening', type: 'choice', listen: true, pic: '🎧',
      prompt: 'Listen. Is it a need or a want?', say: `${n[1]}. Is it a need or a want?`, choices: ['a need', 'a want'], answer: 'a want', explain: NW_EXPL }));
    SAVE_S.concat(SPEND_S).forEach(s => add({ id: 'L-ss-' + s, topic: 'Listening', type: 'choice', listen: true, pic: '🎧',
      prompt: 'Listen. Saving or spending?', say: `${s} Is this saving or spending?`, choices: ['saving', 'spending'],
      answer: SAVE_S.includes(s) ? 'saving' : 'spending', explain: SS_EXPL }));
    const LQ = [
      ['Which one is a service?', 'a haircut', ['a shirt', 'an apple']], ['Which one is a good?', 'a pencil', ['a doctor', 'teaching']],
      ['Which one is a need?', 'water', ['candy', 'a toy car']], ['Which one is a want?', 'a video game', ['food', 'medicine']],
      ['Which one is a service?', 'teaching', ['a book', 'a bag']], ['Which one is a good?', 'shoes', ['a haircut', 'a barber']],
      ['Which one do we need to live?', 'food', ['a balloon', 'a sticker']], ['Where can we save money?', 'in a piggy bank', ['in a toy shop', 'in a restaurant']]];
    LQ.forEach(([q, a, d]) => {
      const ch = options(a, d);
      add({ id: 'L-q-' + q + a, topic: 'Listening', type: 'choice', listen: true, pic: '🎧', prompt: 'Listen and choose the answer.',
        say: `${q} ${ch.join(', or ')}?`, choices: ch, answer: a, explain: GS_EXPL + ' ' + NW_EXPL });
    });
    for (let i = 0; i < 6; i++) {
      const per = pick([2, 3, 5]), days = pick([2, 3, 4]);
      add({ id: 'L-n-sum-' + per + days, topic: 'Listening', type: 'number', listen: true, pic: '🎧', prompt: 'Listen and type the number.',
        say: `Nok saves ${per} baht every day. How many baht does she save in ${days} days?`, answer: per * days, explain: `${per} × ${days} days: add ${per} again and again.` });
    }
  }

  function build() {
    goodsServices(); jobMatch();
    GS_FIXED.forEach(([p, a, d]) => add({ id: 'gsx-' + p + a, topic: 'Goods or Services', type: 'choice', prompt: p.replace('___', '<span class="blank"></span>'),
      say: p.replace('___', 'blank'), choices: options(a, d), answer: a, explain: GS_EXPL }));
    needsWants(); choosing(); spendSave(); vocab(); spelling(); listening();
  }

  SG.register({
    id: 'social_iep', name: 'Social Studies IEP', icon: '🛒', color: '#2a9d8f', exam: '2026-12-21', lang: 'en',
    pool() { Q.length = 0; build(); const s = new Set(); return Q.filter(q => !s.has(q.id) && s.add(q.id)); }
  });
})();
