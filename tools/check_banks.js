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
for (const subj of ctx.SG.subjects) {
  if (!languages.has(subj.lang)) { bad++; console.log(subj.id, 'invalid subject language', subj.lang); }
  const topics = {}; let total = 0;
  for (let run = 0; run < 40; run++) {
    const pool = subj.pool();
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
      if (err.length) { bad++; if (bad < 40) console.log(subj.id, q.id, err.join(', '), '|', strip(q.prompt).slice(0, 80), '| ans:', q.answer); }
    }
  }
  console.log(`${subj.id}: ~${total} questions per pool; topics: ${Object.keys(topics).join(' · ')}`);
}
console.log(bad ? `${bad} problems` : 'all questions OK');
process.exit(bad ? 1 : 0);
