'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const registry=require('../assets/skillup-physics-routes.js');
const {inventory,render,inspect,stem}=require('../scripts/standardize-physics-topics.cjs');
test('all 400 curriculum entries resolve to real, local files through one registry',()=>{
 const report=inventory(root);
 assert.equal(report.curriculum.length,400);
 const unique=new Set(report.curriculum.map(x=>x.entry));
 assert.equal(unique.size,397);
 assert.equal(report.duplicates.length,3);
 assert.equal(registry.resolve('Newton’s first law'),'physics-newtons-first-law.html');
 assert.equal(registry.resolve('Physical quantities'),'physics-physical-quantities-practice.html');
 assert.equal(registry.resolve('https://evil.example'),null);
 assert.equal(registry.resolve('__proto__'),null);
 for(const [alias,file] of Object.entries(registry.routes)){
  assert.match(file,/^physics-[a-z0-9-]+\.html$/);
  assert.ok(fs.existsSync(path.join(root,file)),alias+' -> '+file);
 }
 console.log('central route inventory',report.pages.length,'topic routes',report.review.length,'legacy reviews');
});
test('every canonical learning destination receives the central design contract',()=>{
 const report=inventory(root);
 const byFile=new Map(report.pages.map(p=>[p.file,p]));
 const incomplete=[];
 for(const row of report.curriculum){
  const page=byFile.get(row.entry);
  if(!page){incomplete.push({file:row.entry,reason:'unsupported markup'});continue}
  if(!page.already&&page.kind!=='combined'&&Object.keys(page.alternatives).length!==2)incomplete.push({file:row.entry,kind:page.kind,links:page.alternatives});
 }
 assert.deepEqual(incomplete,[]);
 for(const page of report.pages){
  const html=render(page);
  if(page.already){assert.equal(html,page.raw);continue}
  assert.match(html,/data-unit-design="(?:learn|simulator|practice|combined)"/,page.file);
  assert.match(html,/assets\/skillup-physics-topic\.css\?v=20261224-physics-central-v1/,page.file);
  assert.match(html,/assets\/skillup-physics-shell\.js\?v=20261224-physics-central-v1/,page.file);
  const before=[...page.raw.matchAll(/<script\b[^>]*>[\s\S]*?<\/script>/gi)].map(x=>x[0]);
  const after=[...html.matchAll(/<script\b[^>]*>[\s\S]*?<\/script>/gi)].map(x=>x[0]).filter(x=>!x.includes('assets/skillup-physics-shell.js?v='));
  assert.deepEqual(after,before,page.file+' changed educational scripts');
  if(page.kind!=='combined'&&Object.keys(page.alternatives).length===2&&page.main){
   assert.equal((html.match(/data-physics-generated="navigation"/g)||[]).length,1,page.file);
   assert.match(html,/data-physics-generated="title"/,page.file);
  }
 }
});
test('combined route retains native controls and split route preserves the bank',()=>{
 const files=new Set(['physics-fixture.html','physics-fixture-learn.html','physics-fixture-simulator.html']);
 const combined=inspect('physics-fixture.html','<html><head></head><body><main><h1 id="moduleTitle">Fixture · Practice</h1><nav id="moduleNav"></nav><section id="quiz"><h2 id="question">Question</h2><div id="options"></div></section></main><script>const bank=[1,2];</script></body></html>',files);
 assert.equal(combined.kind,'combined');
 const compiled=render({...combined,title:'Fixture',alternatives:{}});
 assert.ok(compiled.includes('<nav id="moduleNav"></nav>'));
 assert.ok(compiled.includes('const bank=[1,2]'));
 assert.ok(!compiled.includes('data-physics-generated="navigation"'));
 const split=inspect('physics-fixture-learn.html','<html><head></head><body><main><h1>Fixture</h1><nav><a href="physics-fixture.html">Practice</a><a href="physics-fixture-simulator.html">Simulator</a></nav><p>Lesson</p></main><script>let savedProgress=42;</script></body></html>',files);
 assert.equal(split.kind,'learn');
 const out=render({...split,title:'Fixture',alternatives:split.links});
 assert.ok(out.includes('data-unit-mode="practice" href="physics-fixture.html"'));
 assert.ok(out.includes('data-unit-mode="simulator" href="physics-fixture-simulator.html"'));
 assert.ok(out.includes('let savedProgress=42;'));
 assert.equal(stem('physics-fixture-legacy-practice.html'),'physics-fixture');
});
