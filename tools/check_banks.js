// Sanity-check every bank: run pool() many times and verify each question is well formed.
// Usage: node tools/check_banks.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = { window: {}, console, Math, Array, Set, String, Number, Object, JSON };
ctx.window = ctx; vm.createContext(ctx);
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
let scripts = ['engine/util.js', ...[...html.matchAll(/<script src="(banks\/[^"]+)"/g)].map(m => m[1])];
// Optional: node tools/check_banks.js banks/foo.js  -> check only util.js + the given bank files
if (process.argv.length > 2) scripts = ['engine/util.js', ...process.argv.slice(2)];
scripts.forEach(s => vm.runInContext(fs.readFileSync(path.join(root, s), 'utf8'), ctx, { filename: s }));
let bad = 0;
const languages = new Set(['en', 'th', 'zh']);
const strip = s => String(s).replace(/<[^>]+>/g, '');
// Additional checks independent of the generators. Only plain-final word lists
// are covered by this spelling rule (not silent letters or vowel signs).
const endings = ['กขคฆ','ดจชซฎฏฐฑฒตถทธศษส','บปพฟภ','นญณรลฬ','ง','ม','ย','ว'];
function group(w) {
  const letters = endings.find(set => set.includes(w.slice(-1)));
  if (!letters) throw Error('Unknown final in ' + w);
  if (letters === 'ว') return 'แม่เกอว';
  if (letters === 'ย') return 'แม่เกย';
  return 'แม่ก' + letters[0];
}
const storyAnswers = {
  xmas: ['Christmas','His mother','In the box','A car','Blue','He hugs and kisses her','She smiles'],
  forest: ['Grace','To the forest','T-shirt and jeans','Her father and brother','A tent and campfire','Branches'],
  outside: ['On Sunday','In the playground','Swings, sand and the slide','Vitamin D','Your bones','Sun cream']
};
const zhWords = {
  爸爸:'คุณพ่อ', 妈妈:'คุณแม่', 哥哥:'พี่ชาย', 姐姐:'พี่สาว', 弟弟:'น้องชาย', 妹妹:'น้องสาว',
  面包:'ขนมปัง', 包子:'ซาลาเปา', 面条:'บะหมี่', 西瓜:'แตงโม', 鸡蛋:'ไข่ไก่', 蛋糕:'เค้ก', 米饭:'ข้าวสวย',
  这:'นี่', 那:'นั่น', 是:'คือ / เป็น', 谁:'ใคร', 什么:'อะไร', 吃:'กิน', 我:'ฉัน', 你:'เธอ', 他:'เขา',
  口:'ปาก', 女:'ผู้หญิง', 气球:'ลูกโป่ง', 橡皮:'ยางลบ', 再见:'แล้วพบกันใหม่'
};
const materials = {ไม้:/ไม้|ซุง/, ผ้า:/ผ้า/, โลหะ:/เหล็ก|สเตนเลส|ทองแดง|อะลูมิเนียม/, ยาง:/ยาง/, แก้ว:/แก้ว/, พลาสติก:/พลาสติก/};
const foodGroups = [
  'ไข่ นม ปลา เนื้อไก่ เนื้อหมู ถั่วเหลือง', 'ข้าวสวย ขนมปัง เส้นก๋วยเตี๋ยว มันเทศ เผือก ข้าวเหนียว',
  'ผักกาด บร็อกโคลี แตงกวา แครอท คะน้า กะหล่ำปลี', 'กล้วย ส้ม แตงโม องุ่น แอปเปิล สตรอว์เบอร์รี',
  'น้ำมันพืช น้ำมันหมู ไขมันสัตว์'
].map(s => s.split(' '));
let checked = 0, solved = 0;
function audit(subject, q, err, keys) {
  checked++;
  const {id, choices, answer} = q;
  const prompt = strip(q.listen ? q.say : q.prompt);
  const nums = (prompt.match(/\d+/g) || []).map(Number);
  const [a,b] = nums;
  function expect(x) {
    solved++;
    if (String(x) !== String(answer)) err.push('expected ' + x);
  }
  function unique(test) {
    const possible = choices.filter(test);
    if (possible.length !== 1) err.push('valid choices: ' + possible.join('/'));
    else expect(possible[0]);
  }
  if (choices) {
    const key = JSON.stringify([q.prompt, q.pic, q.listen && q.say, [...choices].sort()]);
    if (keys.has(key) && keys.get(key) !== String(answer)) err.push('conflicting keys');
    keys.set(key, String(answer));
  }
  if (subject === 'thai') {
    if (/^ข้อใดสะกด(ไม่)?ตรงมาตรา$/.test(prompt)) {
      unique(w => group(w).endsWith(w.slice(-1)) !== prompt.includes('ไม่'));
    }
    if (id.startsWith('g1') && answer !== 'แม่ ก กา') expect(group(id.slice(2)));
    if (id.startsWith('g2')) unique(w => prompt.endsWith(group(w)));
    if (id.startsWith('g3')) unique(w => choices.filter(v => group(v) === group(w)).length === 1);
    if (id.startsWith('g5')) {
      const words = prompt.split('”')[0].slice(1).split(' ');
      expect('๐๑๒๓๔'[words.filter(w => prompt.includes(group(w))).length] + ' คำ');
    }
    if (id.startsWith('g7')) unique(pair => pair.split(' - ')[1] === group(pair.split(' - ')[0]));
    if (id.startsWith('mt') && q.pairs.some(([w,c]) => group(w) !== c)) err.push('wrong final match');
  }
  if (subject.startsWith('math_')) {
    const sum = s => s.split('+').reduce((n,t) => n + Number(t), 0);
    if ((/^exp\d+$/.test(id) && id !== 'exp100') || id === 'exp100f') unique(x => sum(x) === a);
    if (/^expr\d+/.test(id)) expect(a+b);
    if (subject === 'math_iep' && /^(ls)?rep\d/.test(id)) unique(x => sum(x) === a*b && x.split('+').length === a);
    if (/^prodn?\d/.test(id)) expect(a*b);
    if (/^(tens|ones|zero|valt|valo)\d/.test(id)) expect(id.startsWith('tens') ? Math.floor(a/10) : id.startsWith('valt') ? a-a%10 : a%10);
    if (/^dif\d/.test(id)) expect(a-2*(a%10));
    if (/^(pa|p2(?!s))/.test(id) && q.show) {
      const terms = q.show.split('=')[0].replace(/[()\s]/g,'').replace(/−/g,'-').match(/[+-]?\d+/g);
      expect(terms.reduce((n,t) => n+Number(t),0));
    }
  }
  if (subject === 'social_iep' && /^(ss-sum-|L-n-sum-)/.test(id)) expect(a*b);
  if (subject === 'math_th' && /^rep/.test(id)) expect(a);
  if (subject === 'math_th' && /^ord\d/.test(id)) {
    expect(nums.sort((x,y) => prompt.includes('น้อยไปมาก') ? x-y : y-x).join(', '));
  }
  if (subject.startsWith('math_')) {
    if (/^(add|sumn?|wpa1)\d/.test(id)) expect(a+b);
    if (/^(sub|diffn?)\d/.test(id)) expect(a-b);
    if (id.startsWith('wsum')) {
      const values = choices.map(x => x.split('+').reduce((n,t) => n+Number(t),0));
      expect(choices[values.indexOf((prompt.includes('greatest') ? Math.max : Math.min)(...values))]);
    }
    if (id.startsWith('unk')) {
      const [left,op,right,,result] = id.slice(3).replace('☐',answer).split(' ');
      if ((op === '+' ? +left + +right : left-right) !== Number(result)) err.push('bad missing number');
      solved++;
    }
  }
  if (subject === 'reading_aloud' && /^o?q-/.test(id)) {
    const [,story,index] = id.split('-');
    expect(storyAnswers[story][index]);
  }
  if (subject === 'chinese') {
    if (id.startsWith('h2t') || id.startsWith('list')) expect(zhWords[q.say]);
    if (/^lis[^t]/.test(id)) expect(q.say);
    if (id.startsWith('tf')) {
      const [word,thai] = prompt.split('ถูกหรือผิด')[0].trim().split(' = ');
      expect(zhWords[word] === thai ? '✓ ถูก' : '✗ ผิด');
    }
  }
  if (subject === 'eng_ess' && choices?.includes('There is')) expect(/^\s*(a|an) /.test(prompt) ? 'There is' : 'There are');
  if (subject === 'eng_int' && id.startsWith('vls')) expect(q.say);
  if (subject === 'science_iep' && /^(mx|lm(?!p))/.test(id)) {
    const colours = prompt.match(/red|blue|yellow/g).sort().join(' ');
    expect({'blue red':'purple','red yellow':'orange','blue yellow':'green'}[colours]);
  }
  if (subject === 'science_th' && prompt.startsWith('ในรูปมีวัตถุที่ทำจาก')) {
    const material = prompt.match(/ทำจาก(.+?)กี่ชิ้น/)[1];
    const names = prompt.split('(')[1].split(')')[0].split(', ');
    expect(names.filter(name => materials[material].test(name)).length);
  }
  if (subject === 'health' && id.startsWith('f-food')) {
    const index = foodGroups.findIndex(items => items.includes(id.slice(6)));
    expect('หมู่ ' + (index + 1));
  }
  if (subject === 'social_th' && prompt.startsWith('ส่วนที่ขายได้เกินต้นทุน')) expect('กำไร');
  if (subject === 'history' && prompt.includes('ในธงชาติไทย หมายถึงอะไร')) {
    expect({'สีแดง':'ชาติ','สีขาว':'ศาสนา','สีน้ำเงิน':'พระมหากษัตริย์'}[prompt.split('ใน')[0]]);
  }
  if (subject === 'social_iep' && id.startsWith('ss-left-')) expect(a-b);
}
for (const subj of ctx.SG.subjects) {
  const keys = new Map();
  if (!languages.has(subj.lang)) { bad++; console.log(subj.id, 'invalid subject language', subj.lang); }
  const topics = {}; let total = 0;
  for (let run = 0; run < 40; run++) {
    const pool = subj.pool();
    if (subj.id === 'thai' && !pool.some(q => q.answer === 'เมฆ' && q.choices?.includes('แยก') && q.choices.includes('เปรี้ยว') && q.prompt.includes('ไม่ตรงมาตรา'))) {
      throw Error('Missing Thai spelling regression example');
    }
    total = Math.max(total, pool.length);
    for (const q of pool) {
      topics[q.topic] = (topics[q.topic] || 0) + 1;
      const err = [];
      if (!q.id || !q.topic || !q.type || !q.prompt) err.push('missing field');
      if (!['choice', 'tf', 'number', 'write', 'match', 'read'].includes(q.type)) err.push('bad type ' + q.type);
      const blob = [q.prompt, q.answer ?? '', (q.choices || []).join('|'), q.show || '', q.explain || '', q.say || '', q.pic || ''].join(' ');
      if (/\bNaN\b|\bundefined\b/.test(blob)) err.push('NaN/undefined');
      if (q.say && (/blank\s+blank/i.test(q.say) || /&nbsp;|<[a-z]/i.test(q.say))) err.push('bad say: ' + q.say);
      if (q.listen && (typeof q.say !== 'string' || !q.say.trim())) err.push('listening question needs a script');
      for (const field of ['lang', 'sayLang', 'answerLang', 'sayLeft']) {
        if (q[field] != null && !(field === 'sayLeft' && q[field] === false) && !languages.has(q[field])) {
          err.push('invalid ' + field);
        }
      }
      if (q.type === 'choice') {
        if (!q.choices || q.choices.length < 2) err.push('few choices');
        if (!q.choices.map(String).includes(String(q.answer))) err.push('answer not in choices');
        if (new Set(q.choices.map(String)).size !== q.choices.length) err.push('duplicate choices');
        if (!q.optHTML && q.choices.some(c => /<[a-z][\s\S]*>/i.test(String(c)))) err.push('HTML in non-optHTML choice');
      }
      if (q.type === 'tf' && !['True', 'False'].includes(String(q.answer))) err.push('bad tf answer ' + q.answer);
      if (q.type === 'write' && (!q.answer || !String(q.answer).trim())) err.push('missing write answer');
      if (q.type === 'number' && (!Number.isInteger(Number(q.answer)) || Number(q.answer) < 0 || Number(q.answer) > 9999)) err.push('bad number answer ' + q.answer);
      if (q.type === 'match' && (!q.pairs || q.pairs.length < 3 || new Set(q.pairs.map(p => p[1])).size !== q.pairs.length || new Set(q.pairs.map(p => p[0])).size !== q.pairs.length)) err.push('bad pairs');
      audit(subj.id, q, err, keys);
      if (err.length) { bad++; if (bad < 40) console.log(subj.id, q.id, err.join(', '), '|', strip(q.prompt).slice(0, 80), '| ans:', q.answer); }
    }
  }
  console.log(`${subj.id}: ~${total} questions per pool; topics: ${Object.keys(topics).join(' · ')}`);
}
console.log(checked, 'generated items checked,', solved, 'answer checks');
console.log(bad ? `${bad} problems` : 'all checks passed');
process.exit(bad ? 1 : 0);
