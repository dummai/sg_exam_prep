/* Social Studies IEP (ส11201) – midterm: Topic 1 Goods and Services, Topic 2 Spending and Saving money.
   Definitions, goods vs services, needs vs wants, choosing by need/age/usefulness/quality/price,
   spending vs saving, saving habits, vocabulary spelling, listening items. Follows IMG_1167-1168, 1180-1182,
   1197-1198, 1209-1210, 1297-1298, 1324-1327. */
(function () {
  const { rnd, pick, options, shuffle, sample } = SG;
  const Q = [];
  const add = q => Q.push(Object.assign({ lang: 'en' }, q));

  /* ---------- word lists: [emoji, word, article, isPlural] ---------- */
  const GOODS = [
    ['🏠', 'house', 'a', 0], ['💊', 'medicine', '', 0], ['🥑', 'avocado', 'an', 0], ['📚', 'books', '', 1], ['💻', 'computer', 'a', 0], ['📱', 'mobile phone', 'a', 0],
    ['👕', 'T-shirt', 'a', 0], ['👟', 'shoes', '', 1], ['✏️', 'pencil', 'a', 0], ['🛏️', 'bed', 'a', 0], ['🚗', 'car', 'a', 0], ['🍕', 'pizza', '', 0],
    ['🧸', 'toys', '', 1], ['🍚', 'rice', '', 0], ['🍦', 'ice cream', '', 0], ['🍎', 'apple', 'an', 0], ['🍞', 'bread', '', 0], ['🎒', 'school bag', 'a', 0],
    ['🧥', 'coat', 'a', 0], ['📺', 'television', 'a', 0], ['🍬', 'candy', '', 0], ['🥛', 'milk', '', 0], ['🍌', 'banana', 'a', 0], ['⚽', 'ball', 'a', 0],
    ['🚲', 'bicycle', 'a', 0], ['🛋️', 'sofa', 'a', 0], ['🍪', 'cookie', 'a', 0], ['🧃', 'juice', '', 0], ['👖', 'trousers', '', 1], ['🖍️', 'colored pencils', '', 1]];
  const SERVS = [ // emoji, person, what they do (3rd person)
    ['👨‍⚕️', 'doctor', 'helps sick people'], ['👩‍🏫', 'teacher', 'teaches students'], ['💈', 'barber', 'cuts hair'], ['👷', 'builder', 'builds houses'],
    ['👮', 'police officer', 'keeps people safe'], ['🧑‍🍳', 'chef', 'cooks food'], ['🎤', 'singer', 'sings songs'],
    ['🚕', 'taxi driver', 'drives people'], ['✉️', 'mailman', 'delivers letters'], ['🦷', 'dentist', 'looks after teeth'], ['🧑‍✈️', 'pilot', 'flies planes'],
    ['👩‍🔧', 'mechanic', 'fixes cars'], ['🧑‍🚒', 'firefighter', 'puts out fires'], ['💇', 'hairdresser', "cuts people's hair"], ['🛒', 'cashier', 'takes money at the shop'],
    ['🏦', 'banker', 'helps people keep money at a bank'], ['🔨', 'carpenter', 'makes wooden furniture'], ['🧑‍🌾', 'farmer', 'grows food on a farm']];
  const NEEDS = [ // emoji, word, isPlural
    ['💧', 'water', 0], ['🍚', 'food', 0], ['🏠', 'a house', 0], ['👕', 'clothes', 1], ['💊', 'medicine', 0], ['🧥', 'a warm coat', 0], ['☀️', 'sunlight', 0],
    ['👟', 'shoes', 1], ['🥛', 'milk', 0], ['🥦', 'green vegetables', 1], ['🍞', 'bread', 0], ['🧥', 'a sweater', 0]];
  const WANTS = [ // emoji, word, isPlural
    ['🚗', 'a toy car', 0], ['🍬', 'candy', 0], ['🍦', 'ice cream', 0], ['🎮', 'a video game', 0], ['📺', 'a television', 0], ['💻', 'a laptop', 0], ['📱', 'a smartphone', 0],
    ['🎈', 'a balloon', 0], ['⚽', 'a football', 0], ['🍕', 'pizza', 0], ['🧸', 'a big teddy bear', 0], ['🚲', 'a bicycle', 0], ['⌚', 'a smart watch', 0], ['🤖', 'a robot toy', 0],
    ['🍩', 'a donut', 0], ['🥤', 'a bottle of soda', 0]];

  const GS_EXPL = 'Goods are things we can buy and use (สินค้า). Services are jobs people do to help others (บริการ).';
  const NW_EXPL = 'Needs are things we must have to live (ความจำเป็น). Wants are things we would like to have but can live without (ความต้องการ).';
  const SS_EXPL = 'Saving = keeping money for later (การออม). Spending = using money to buy things (การใช้จ่ายเงิน).';
  const gPhrase = g => (g[2] ? g[2] + ' ' : '') + g[1];

  /* ---------- Goods and Services ---------- */
  function goodsServices() {
    GOODS.forEach(g => {
      const ph = gPhrase(g), plur = g[3] === 1;
      add({ id: 'gs-g-' + g[1], topic: 'Goods or Services', type: 'choice', pic: g[0],
        prompt: plur ? `Are <b>${ph}</b> goods or services?` : `Is <b>${ph}</b> a good or a service?`,
        say: plur ? `Are ${ph} goods or services?` : `Is ${ph} a good or a service?`,
        choices: plur ? ['goods', 'services'] : ['a good', 'a service'], answer: plur ? 'goods' : 'a good', explain: GS_EXPL });
    });
    SERVS.forEach(s => {
      add({ id: 'gs-s-' + s[1], topic: 'Goods or Services', type: 'choice', pic: s[0],
        prompt: `A <b>${s[1]}</b>. Is this a good or a service?`, say: `A ${s[1]}. Is this a good or a service?`,
        choices: ['a good', 'a service'], answer: 'a service', explain: GS_EXPL });
      add({ id: 'gs-who-' + s[1], topic: 'Goods or Services', type: 'choice', pic: s[0],
        prompt: `A ${s[1]} ${s[2]}.<br>Is this a good or a service?`, say: `A ${s[1]} ${s[2]}. Is this a good or a service?`,
        choices: ['a good', 'a service'], answer: 'a service', explain: GS_EXPL });
    });
    for (let i = 0; i < 14; i++) {
      const g = pick(GOODS), ss = sample(SERVS, 2);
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
    ['Paying a bill at the bank or shop is a ___.', 'service', ['good', 'toy']],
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
    NEEDS.forEach(([em, w, plur]) => add({ id: 'nw-n-' + w, topic: 'Needs and Wants', type: 'choice', pic: em,
      prompt: plur ? `Are <b>${w}</b> needs or wants?` : `Is <b>${w}</b> a need or a want?`,
      say: plur ? `Are ${w} needs or wants?` : `Is ${w} a need or a want?`,
      choices: plur ? ['needs', 'wants'] : ['a need', 'a want'], answer: plur ? 'needs' : 'a need', explain: NW_EXPL }));
    WANTS.forEach(([em, w, plur]) => add({ id: 'nw-w-' + w, topic: 'Needs and Wants', type: 'choice', pic: em,
      prompt: plur ? `Are <b>${w}</b> needs or wants?` : `Is <b>${w}</b> a need or a want?`,
      say: plur ? `Are ${w} needs or wants?` : `Is ${w} a need or a want?`,
      choices: plur ? ['needs', 'wants'] : ['a need', 'a want'], answer: plur ? 'wants' : 'a want', explain: NW_EXPL }));
    const S = [
      ['I ___ water to drink every day.', 'need'], ['I ___ a new toy car to play with.', 'want'], ['I ___ food when I am hungry.', 'need'],
      ['I ___ a big teddy bear.', 'want'], ['I ___ clothes to wear.', 'need'], ['I ___ a new video game.', 'want'],
      ['I ___ a safe house to live in.', 'need'], ['I ___ an ice cream after school.', 'want'], ['I ___ medicine when I am sick.', 'need'],
      ['I ___ a new bicycle for fun.', 'want'], ['I ___ a warm coat when it is cold.', 'need'], ['I ___ a balloon for my party.', 'want'],
      ['She ___ water when she is thirsty.', 'needs'], ['He ___ an ice cream.', 'wants'], ['They ___ to watch a cartoon.', 'want'],
      ['We ___ food to stay healthy.', 'need'], ['We ___ clothes to keep us warm.', 'need']];
    S.forEach(([s, a]) => add({ id: 'nw-s-' + s, topic: 'Needs and Wants', type: 'choice', prompt: s.replace('___', '<span class="blank"></span>'),
      say: s.replace('___', 'blank'), choices: a.endsWith('s') ? ['needs', 'wants'] : ['need', 'want'], answer: a, explain: NW_EXPL }));
    for (let i = 0; i < 16; i++) {
      const n = pick(NEEDS), w = sample(WANTS, 2);
      add({ id: 'nw-q-n-' + n[1] + w[0][1] + w[1][1], topic: 'Needs and Wants', type: 'choice', prompt: 'Which one is a <b>need</b>?', say: false,
        choices: shuffle([n[0] + ' ' + n[1], w[0][0] + ' ' + w[0][1], w[1][0] + ' ' + w[1][1]]), answer: n[0] + ' ' + n[1], explain: NW_EXPL });
      const w1 = pick(WANTS), n2 = sample(NEEDS, 2);
      add({ id: 'nw-q-w-' + w1[1] + n2[0][1] + n2[1][1], topic: 'Needs and Wants', type: 'choice', prompt: 'Which one is a <b>want</b>?', say: false,
        choices: shuffle([w1[0] + ' ' + w1[1], n2[0][0] + ' ' + n2[0][1], n2[1][0] + ' ' + n2[1][1]]), answer: w1[0] + ' ' + w1[1], explain: NW_EXPL });
    }
    const NW = [
      ['Drinking clean water', 'N'], ['Buying a new robot toy', 'W'], ['Eating healthy food', 'N'], ['Buying a video game', 'W'], ['Having a safe home', 'N'],
      ['Eating candy', 'W'], ['Wearing clothes', 'N'], ['Playing a game on a phone', 'W'], ['Taking medicine when you are sick', 'N'],
      ['Getting a new balloon', 'W']];
    NW.forEach(([s, a]) => add({ id: 'nw-nw-' + s, topic: 'Needs and Wants', type: 'choice', prompt: `${s}.<br>Is it a need (N) or a want (W)?`, say: `${s}. Is it a need or a want?`,
      choices: ['N (need)', 'W (want)'], answer: a === 'N' ? 'N (need)' : 'W (want)', explain: NW_EXPL }));
    const FX = [
      ['Which of these is important for living?', 'water', ['toy car', 'candy']], ['Which of these is a want?', 'ice cream', ['food', 'clothes']],
      ['Which item is a need?', 'medicine', ['comic book', 'chocolate']], ['Which pair shows needs?', 'bread and milk', ['candy and donut', 'toys and games']],
      ['Which of these is an example of a need?', 'a warm coat', ['a bicycle', 'a television']], ['Why do we need food?', 'to keep us healthy', ['to play outside', 'to become fat']],
      ['What is a need?', 'something important for living', ['something we only like', 'things for fun']], ['What is a want?', 'something we would like to have', ['something we must have to live', 'water and food']],
      ['Which of these is healthy for our body?', 'green vegetables', ['a box of candies', 'a bottle of soda']],
      ['Needs are things we ___.', 'must have to live', ['only like', 'can live without']], ['Wants are things we ___.', 'would like to have but can live without', ['must have to live', 'need every day']]];
    FX.forEach(([p, a, d]) => add({ id: 'nw-fx-' + p + a, topic: 'Needs and Wants', type: 'choice', prompt: p.replace('___', '<span class="blank"></span>'), say: p.replace('___', 'blank'),
      choices: options(a, d), answer: a, explain: NW_EXPL }));
    NW_WRITE_ITEMS.forEach(([em, w, a, plur]) => add({ id: 'nw-wr-' + w, topic: 'Needs and Wants', type: 'write', lines: 'four', pic: em,
      prompt: `${plur ? `Are <b>${w}</b> needs or wants?` : `Is <b>${w}</b> a need or a want?`}<br>Write <span class="big">need</span> or <span class="big">want</span>.`,
      say: plur ? `Are ${w} needs or wants?` : `Is ${w} a need or a want?`, answer: a, answerSay: a, explain: NW_EXPL }));
  }
  const NW_WRITE_ITEMS = [['🏠', 'a house', 'need', 0], ['🎮', 'a game controller', 'want', 0], ['📱', 'a smartphone', 'want', 0], ['🚰', 'clean water', 'need', 0],
    ['🍚', 'food', 'need', 0], ['📺', 'a television', 'want', 0], ['👕', 'clothes', 'need', 1], ['⌚', 'a smart watch', 'want', 0], ['💻', 'a laptop', 'want', 0], ['👟', 'shoes', 'need', 1]];

  /* ---------- Choosing: need, age, usefulness, quality, price ---------- */
  const CHOOSE = [
    ['It is very hot and Ben is thirsty. What does he need most?', 'a bottle of water', ['a toy robot', 'a video game'], 'need'],
    ['Mai has no coat and it is cold. What does she need?', 'a warm coat', ['a balloon', 'a toy car'], 'need'],
    ['Tom is sick. What does he need?', 'medicine', ['candy', 'a comic book'], 'need'],
    ['It is raining and Kim has no umbrella. What does Kim need?', 'an umbrella', ['a ball', 'ice cream'], 'need'],
    ['Pam goes to school. What does she need for writing?', 'a pencil', ['a toy', 'a balloon'], 'need'],
    ['Dan is very hungry. What does he need?', 'food', ['a video game', 'stickers'], 'need'],
    ['Nok is 6 years old. Which book is right for her age?', 'a picture book with short words', ['a book for adults', 'a book with very small words only'], 'age'],
    ['A baby is 1 year old. Which is right for the baby?', 'a soft rattle', ['a sharp knife', 'a heavy hammer'], 'age'],
    ['Beam is 6 years old. Which is right for his age?', 'a small bicycle', ['a big motorbike', 'a big truck'], 'age'],
    ['Which one is right for a 6-year-old child?', "a children's story book", ['a business newspaper', 'a car engine manual'], 'age'],
    ['Which shoes should a 6-year-old child buy?', 'shoes that fit the child', ['shoes that are far too big', 'shoes that are far too small'], 'age'],
    ['Which is more useful for school?', 'a school bag', ['a balloon', 'a toy robot'], 'useful'],
    ['Which is more useful when we are cooking?', 'a pot', ['a teddy bear', 'a balloon'], 'useful'],
    ['Which is more useful for drawing?', 'colored pencils', ['a pillow', 'a ball'], 'useful'],
    ['Which is useful for brushing our teeth?', 'a toothbrush', ['a toy car', 'a sticker'], 'useful'],
    ['Which one is useful in the rain?', 'an umbrella', ['sunglasses', 'a kite'], 'useful'],
    ['Which bag has better quality?', 'a strong bag with good zips', ['a bag with a big hole', 'a bag with a broken strap'], 'quality'],
    ['Which shoes have better quality?', 'strong shoes that last a long time', ['shoes with a hole in them', 'shoes that break in one day'], 'quality'],
    ['Which pencil has better quality?', 'a pencil that writes well', ['a pencil that always breaks', 'a pencil with no lead'], 'quality'],
    ['Which apple should we buy?', 'a fresh apple', ['a rotten apple', 'an apple with bad spots'], 'quality'],
    ['Quality means how ___ a thing is.', 'good', ['cheap', 'big'], 'quality'],
    ['Mia has 20 baht. Which can she buy?', 'a pencil for 10 baht', ['a toy for 50 baht', 'a ball for 100 baht'], 'price'],
    ['Leo has 30 baht. Which can he buy?', 'bread for 15 baht', ['a toy car for 80 baht', 'a book for 90 baht'], 'price'],
    ['Two pens are the same. Pen A costs 10 baht. Pen B costs 20 baht. Which is cheaper?', 'Pen A', ['Pen B', 'They cost the same'], 'price'],
    ['Two pens are the same. Pen A costs 10 baht. Pen B costs 20 baht. Which costs more?', 'Pen B', ['Pen A', 'They cost the same'], 'price'],
    ['The price of a thing is ___.', 'how much money it costs', ['how heavy it is', 'how tall it is'], 'price'],
    ['Ice cream costs 15 baht. Fan has 10 baht. Can Fan buy it now?', 'No, she needs more money', ['Yes, she has enough', 'Yes, it is free'], 'price'],
    ['Before we buy something, we should think about ___.', 'whether we need it and its price', ['only the color', 'only what friends have'], 'think']];

  function choosing() {
    CHOOSE.forEach(([p, a, d]) => add({ id: 'ch-' + p, topic: 'Choosing Goods and Services', type: 'choice', prompt: p.replace('___', '<span class="blank"></span>'), say: p.replace('___', 'blank'),
      choices: options(a, d), answer: a,
      explain: 'Choose by need, age, usefulness, quality and price. Think before you buy! (คิดก่อนซื้อ)' }));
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
      ['Which is a good way to save money?', 'Put some coins in a piggy bank every day', ['Spend all the money on the first day', 'Lose the money']],
      ['Which child is saving?', 'Nok keeps 5 baht every day', ['Boy buys candy every day', 'Girl buys a new toy every day']],
      ['Why do we save money?', 'To buy something important later', ['To lose it', 'To throw it away']]];
    FX.forEach(([p, a, d]) => add({ id: 'ss-fx-' + p + a, topic: 'Spending and Saving', type: 'choice', prompt: p.replace('___', '<span class="blank"></span>'), say: p.replace('___', 'blank'),
      choices: options(a, d), answer: a, explain: SS_EXPL }));
    for (let i = 0; i < 12; i++) {
      const per = pick([1, 2, 3, 5]), days = pick([2, 3, 4]);
      add({ id: 'ss-sum-' + per + '-' + days, topic: 'Saving Goals and Records', type: 'number', pic: '🐷',
        prompt: `Mai saves ${per} baht every day.<br>How many baht does she save in ${days} days?`, say: `Mai saves ${per} baht every day. How many baht does she save in ${days} days?`,
        answer: per * days, explain: `${per} baht each day for ${days} days = ${per * days} baht.` });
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
  const DEFS = [
    ['goods', 'สินค้า', 'Things we can buy and use'],
    ['services', 'บริการ', 'Jobs people do to help others'],
    ['needs', 'ความจำเป็น', 'Things we must have to live'],
    ['wants', 'ความต้องการ', 'Things we would like to have but do not need to live'],
    ['saving', 'การออมเงิน', 'Keeping money to use in the future'],
    ['spending', 'การใช้จ่ายเงิน', 'Using money to buy goods or services'],
    ['producer', 'ผู้ผลิต', 'A person who makes goods or provides services for others'],
    ['consumer', 'ผู้บริโภค', 'A person who buys or uses goods and services']];

  function vocab() {
    DEFS.forEach(([w, th, d]) => {
      add({ id: 'v-def-' + w, topic: 'Vocabulary and Definitions', type: 'choice', prompt: `<b>${d}.</b><br>What is this?`, say: `${d}. What is this?`,
        choices: options(w, DEFS.map(x => x[0]).filter(x => x !== w)), answer: w, explain: `${w} (${th}) = ${d}` });
      add({ id: 'v-mean-' + w, topic: 'Vocabulary and Definitions', type: 'choice', prompt: `What does <b>${w}</b> mean?`, say: `What does ${w} mean?`,
        choices: options(d, DEFS.map(x => x[2]).filter(x => x !== d)), answer: d, explain: `${w} (${th}) = ${d}` });
      add({ id: 'v-th-' + w, topic: 'Vocabulary and Definitions', type: 'choice', prompt: `<span class="big">${th}</span><br>Which English word?`, say: th, sayLang: 'th',
        choices: options(w, DEFS.map(x => x[0]).filter(x => x !== w)), answer: w, explain: `${th} = ${w}` });
    });
    for (let i = 0; i < 4; i++) {
      const d = sample(DEFS, 4);
      add({ id: 'v-match-' + d.map(x => x[0]).join(''), topic: 'Vocabulary and Definitions', type: 'match', prompt: 'Match each word to its meaning.', say: false,
        pairs: d.map(x => [x[0], x[2]]), sayLeft: 'en' });
    }
    const BANK = [['I put 20 baht in my piggy bank. I am ___.', 'saving'], ['I buy a toy with my money. I am ___.', 'spending'],
      ['A farmer is a ___. He grows rice.', 'producer'], ['A boy buys bread. He is a ___.', 'consumer'],
      ['Something we must have to live is a ___.', 'need'], ['Something we would like to have is a ___.', 'want'],
      ['Things we buy and use every day are ___.', 'goods'], ['Work someone does for others is a ___.', 'service'],
      ['A shoemaker makes new shoes. He is a ___.', 'producer'], ['A girl gets a haircut. She is a ___.', 'consumer']];
    BANK.forEach(([p, a]) => add({ id: 'v-cloze-' + p, topic: 'Vocabulary and Definitions', type: 'choice', prompt: p.replace('___', '<span class="blank"></span>'), say: p.replace('___', 'blank'),
      choices: options(a, ['saving', 'spending', 'producer', 'consumer', 'need', 'want', 'goods', 'service'].filter(x => x !== a)), answer: a,
      explain: `The answer is "${a}".` }));
    ['buy', 'sell'].forEach(w => add({ id: 'v-bs-' + w, topic: 'Vocabulary and Definitions', type: 'choice',
      prompt: w === 'buy' ? 'A <b>buyer</b> will <span class="blank"></span> things with money.' : 'A <b>seller</b> will <span class="blank"></span> things in a shop.',
      say: w === 'buy' ? 'A buyer will blank things with money.' : 'A seller will blank things in a shop.',
      choices: ['buy', 'sell'], answer: w, explain: 'Buy = pay money to get something. Sell = give something and get money.' }));
  }

  /* ---------- Spelling / writing (clear clues so pictures like pillow/cinema/building are never ambiguous!) ---------- */
  const SPELL = [
    ['🍱', 'food', 'We eat this when we are hungry.'], ['💊', 'medicine', 'We take this when we are sick.'],
    ['👕', 'clothes', 'We wear these on our body.'], ['💧', 'water', 'We drink this when we are thirsty.'],
    ['🏠', 'house', 'A home where a family lives.'], ['💻', 'computer', 'A machine we use for typing and studying.'],
    ['📺', 'television', 'We watch cartoons and news on it.'], ['🥦', 'vegetables', 'Healthy green food from plants.'],
    ['🧸', 'toys', 'Things children play with.'], ['🍬', 'candy', 'A sweet treat (a want).'],
    ['👟', 'shoes', 'We wear these on our feet.'], ['🛌', 'pillow', 'A soft thing we rest our head on in bed. (p _ _ _ _ _)'],
    ['🎬', 'cinema', 'A place where we watch movies. (c _ _ _ _ _)'], ['🏢', 'building', 'A tall place with many floors. (b _ _ _ _ _ _ _)'],
    ['🧥', 'sweater', 'Warm clothing we wear when it is cold. (s _ _ _ _ _ _)'], ['💰', 'money', 'Coins and banknotes we use to buy things.'],
    ['🧑‍✈️', 'pilot', 'A person who flies an airplane.'], ['👨‍⚕️', 'doctor', 'A person who helps sick people.'],
    ['👩‍🏫', 'teacher', 'A person who teaches students at school.'], ['🚗', 'car', 'A vehicle with four wheels.']];

  function spelling() {
    SPELL.forEach(([em, w, clue]) => add({ id: 'sp-' + w, topic: 'Spelling and Writing Words', type: 'write', lines: 'four', pic: em,
      prompt: `${clue}<br>Write the word.`, say: clue.replace(/\([^)]+\)/, ''), answer: w, answerSay: w, explain: `Spelling: ${w.split('').join(' - ')}` }));
    // Spelling-trap MC targeting child's exact worksheet slips (IMG_1182, 1197, 1209)
    [['service', ['sevice', 'servise'], 's-e-r-v-i-c-e (don\'t miss the "r"!)'],
      ['computer', ['coputer', 'computor'], 'c-o-m-p-u-t-e-r (don\'t miss the "m"!)'],
      ['television', ['televission', 'televison'], 't-e-l-e-v-i-s-i-o-n (only ONE "s"!)'],
      ['house', ['hous', 'houes'], 'h-o-u-s-e (don\'t forget the silent "e"!)']].forEach(([ok, bad, ex]) => {
      add({ id: 'sp-mc-' + ok, topic: 'Spelling and Writing Words', type: 'choice', prompt: 'Which word is spelled <b>correctly</b>?', say: ok,
        choices: shuffle([ok, ...bad]), answer: ok, explain: ex });
    });
    ['goods', 'services', 'needs', 'wants', 'saving', 'spending', 'producer', 'consumer'].forEach(w => add({ id: 'sp-hear-' + w, topic: 'Spelling and Writing Words', type: 'write', lines: 'four',
      prompt: '🎧 Listen and write the word.', say: w, listen: true, answer: w, answerSay: w, explain: `Spelling: ${w.split('').join(' - ')}` }));
    ['food', 'shelter', 'buy', 'sell', 'producer', 'buyer', 'condominium', 'banker', 'pilot', 'consumer', 'goods', 'wants', 'needs', 'saving', 'spending', 'service']
      .forEach(w => {
        let s = w;
        for (let k = 0; k < 20 && s === w; k++) s = shuffle(w.split('')).join('');
        if (s === w) return;
        add({ id: 'sp-un-' + w, topic: 'Spelling and Writing Words', type: 'write', lines: 'four',
          prompt: `Unscramble the word.<br><span class="big">${s.toUpperCase()}</span>`, say: false, answer: w, answerSay: w, explain: `The word is ${w}.` });
      });
    const WS = [['🧑‍🏫', 'A teacher teaches students.'], ['🐷', 'I save money.'], ['💧', 'I need water.'], ['🎮', 'I want a video game.'],
      ['👨‍⚕️', 'A doctor helps sick people.'], ['🍎', 'An apple is a good.'], ['💈', 'A haircut is a service.'], ['🛒', 'I spend money to buy food.']];
    WS.forEach(([em, s]) => add({ id: 'ws-' + s, topic: 'Spelling and Writing Words', type: 'write', lines: 'four', pic: em,
      prompt: `Copy the sentence:<br><span class="big">${s}</span>`, say: s, answer: s, explain: 'Start with a capital letter and end with a full stop.' }));
    const FW = [['Food and water are our ___.', 'needs'], ['Toys and video games are our ___.', 'wants'], ['A doctor provides ___.', 'services'], ['A bicycle is an example of ___.', 'goods'],
      ['Keeping money for the future is called ___.', 'saving'], ['Using money to buy a toy is called ___.', 'spending'], ['Teaching and haircuts are ___.', 'services'], ['Books, pencils and bags are ___.', 'goods']];
    FW.forEach(([p, a]) => add({ id: 'fw-' + p, topic: 'Spelling and Writing Words', type: 'write', lines: 'four',
      prompt: p.replace('___', '<span class="blank"></span>') + '<br><small>(needs / wants / goods / services / saving / spending)</small>',
      say: p.replace('___', 'blank'), answer: a, answerSay: a, explain: `The correct word is "${a}".` }));
  }

  /* ---------- Listening test ---------- */
  function listening() {
    GOODS.forEach(g => {
      const ph = gPhrase(g), plur = g[3] === 1;
      add({ id: 'L-g-' + g[1], topic: 'Listening', type: 'choice', listen: true, pic: '🎧',
        prompt: plur ? '🎧 Listen. Are they goods or services?' : '🎧 Listen. Is it a good or a service?',
        say: plur ? `${ph}. Are they goods or services?` : `${ph}. Is it a good or a service?`,
        choices: plur ? ['goods', 'services'] : ['a good', 'a service'], answer: plur ? 'goods' : 'a good', explain: `${ph} → ${plur ? 'goods' : 'a good'}. ${GS_EXPL}` });
    });
    SERVS.forEach(s => add({ id: 'L-s-' + s[1], topic: 'Listening', type: 'choice', listen: true, pic: '🎧',
      prompt: '🎧 Listen. Is it a good or a service?', say: `A ${s[1]} ${s[2]}. Is this a good or a service?`,
      choices: ['a good', 'a service'], answer: 'a service', explain: `A ${s[1]} provides a service. ${GS_EXPL}` }));
    NEEDS.forEach(([em, w, plur]) => add({ id: 'L-n-' + w, topic: 'Listening', type: 'choice', listen: true, pic: '🎧',
      prompt: plur ? '🎧 Listen. Are they needs or wants?' : '🎧 Listen. Is it a need or a want?',
      say: plur ? `${w}. Are they needs or wants?` : `${w}. Is it a need or a want?`,
      choices: plur ? ['needs', 'wants'] : ['a need', 'a want'], answer: plur ? 'needs' : 'a need', explain: `${w} → ${plur ? 'needs' : 'a need'}. ${NW_EXPL}` }));
    WANTS.forEach(([em, w, plur]) => add({ id: 'L-w-' + w, topic: 'Listening', type: 'choice', listen: true, pic: '🎧',
      prompt: plur ? '🎧 Listen. Are they needs or wants?' : '🎧 Listen. Is it a need or a want?',
      say: plur ? `${w}. Are they needs or wants?` : `${w}. Is it a need or a want?`,
      choices: plur ? ['needs', 'wants'] : ['a need', 'a want'], answer: plur ? 'wants' : 'a want', explain: `${w} → ${plur ? 'wants' : 'a want'}. ${NW_EXPL}` }));
    SAVE_S.concat(SPEND_S).forEach(s => add({ id: 'L-ss-' + s, topic: 'Listening', type: 'choice', listen: true, pic: '🎧',
      prompt: '🎧 Listen. Saving or spending?', say: `${s} Is this saving or spending?`, choices: ['saving', 'spending'],
      answer: SAVE_S.includes(s) ? 'saving' : 'spending', explain: `"${s}" → ${SAVE_S.includes(s) ? 'saving' : 'spending'}.` }));
    const LQ = [
      ['Which one is a service?', 'a haircut', ['a shirt', 'an apple']], ['Which one is a good?', 'a pencil', ['a doctor', 'teaching']],
      ['Which one is a need?', 'water', ['candy', 'a toy car']], ['Which one is a want?', 'a video game', ['food', 'medicine']],
      ['Which one is a service?', 'teaching', ['a book', 'a bag']], ['Which one is a good?', 'shoes', ['a haircut', 'a barber']],
      ['Which one do we need to live?', 'food', ['a balloon', 'a sticker']], ['Where can we save money?', 'in a piggy bank', ['in a toy shop', 'in a restaurant']]];
    LQ.forEach(([q, a, d]) => {
      const ch = options(a, d);
      add({ id: 'L-q-' + q + a, topic: 'Listening', type: 'choice', listen: true, pic: '🎧', prompt: '🎧 Listen and choose the answer.',
        say: `${q} ${ch.join(', or ')}?`, choices: ch, answer: a, explain: `Question: "${q}" → ${a}.` });
    });
    for (let i = 0; i < 6; i++) {
      const per = pick([2, 3, 5]), days = pick([2, 3, 4]);
      add({ id: 'L-n-sum-' + per + days, topic: 'Listening', type: 'number', listen: true, pic: '🎧', prompt: '🎧 Listen and type the number.',
        say: `Nok saves ${per} baht every day. How many baht does she save in ${days} days?`, answer: per * days, explain: `${per} × ${days} days = ${per * days} baht.` });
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
