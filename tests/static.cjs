const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const html=read('index.html'),css=read('assets/style.css'),app=read('assets/app.js'),content=read('assets/content.js');
const {catalog,tools}=vm.runInNewContext(content+';({catalog:CATALOG,tools:TOOLS})');
assert.equal(catalog.length,6);assert.equal(catalog.flatMap(j=>j.modules).length,18);assert.equal(tools.length,8);
const ids=catalog.flatMap(j=>j.modules).map(m=>m.id);assert.equal(new Set(ids).size,18);
for(const j of catalog){assert.equal(j.modules.length,3);for(const m of j.modules){assert.ok(m.goal&&m.text.length>=2&&m.practice&&m.source);assert.ok(tools.some(t=>t.id===m.tool));}}
assert.ok(!html.includes('forms.gle'));assert.ok(!html.includes('pinimg.com'));assert.ok(!app.includes('fetch('));assert.ok(!app.includes('XMLHttpRequest'));assert.ok(!app.includes('innerHTML'));assert.ok(html.includes("form-action 'none'"));
assert.ok(app.includes('localStorage.removeItem(NS)'));assert.ok(app.includes('done:[...state.done]'));assert.ok(html.includes('CRP 04/54.383'));assert.ok(html.includes('aria-labelledby="dialog-title"'));assert.ok(css.includes('prefers-reduced-motion'));assert.ok(css.includes('focus-visible'));assert.ok(html.includes('name="viewport"'));
const anchors=[...html.matchAll(/href="#([^"]+)"/g)].map(m=>m[1]);for(const a of anchors)assert.ok(html.includes('id="'+a+'"'),a);
const htmlIds=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(htmlIds).size,htmlIds.length);
const files=['hero.webp',...Array.from({length:6},(_,i)=>'journey-'+i+'.webp')];let bytes=0;for(const f of files){const b=fs.statSync(path.join(root,'assets',f)).size;assert.ok(b>100&&b<150000,f);bytes+=b;}assert.ok(bytes<350000);
console.log('PASS: catálogo 6/18/8, referências, ids, âncoras, privacidade, sintaxe, acessibilidade estrutural e orçamento de imagens ('+bytes+' bytes).');
