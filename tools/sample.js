// Print N random questions with answers from given bank files: node tools/sample.js N banks/a.js ...
const fs=require('fs'),vm=require('vm'),path=require('path');const root=path.join(__dirname,'..');
const ctx={console,Math};ctx.window=ctx;vm.createContext(ctx);
const [n,...files]=process.argv.slice(2);
['engine/util.js',...files].forEach(f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx));
const st=s=>String(s).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
for(const s of ctx.SG.subjects){const p=ctx.SG.shuffle(s.pool()).slice(0,+n);console.log('=== '+s.id);
p.forEach(q=>console.log(`[${q.type}] ${st(q.prompt).slice(0,150)} | ${q.choices?q.choices.map(st).join(' / ')+' | ':''}${q.pairs?q.pairs.map(x=>x.join('=')).join('; '):''} => ${st(q.show||q.answer||'')}`));}
