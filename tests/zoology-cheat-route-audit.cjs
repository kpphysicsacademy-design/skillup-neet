/* Audits the canonical path, not just title text. Run against production-equivalent files. */
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const {chromium}=require('playwright');
const origin=process.env.AUDIT_ORIGIN||'http://127.0.0.1:8765';
const home=fs.readFileSync('zoology-home.html','utf8');
const units=vm.runInNewContext(home.match(/var units=(\[.*?\]);/s)[1]);
const routes=units.flatMap(([unit,topics])=>topics.map(([topic])=>({unit,topic,id:'zoo-'+encodeURIComponent(unit)+'--'+encodeURIComponent(topic)})));
const guard=fs.readFileSync('assets/zoology-cheat-route.js','utf8');
const fallbackOwners=JSON.parse(guard.match(/const fallbackOwners = (\{.*?\});/s)[1]);
const published=JSON.parse(guard.match(/const published = (\[.*?\]);/s)[1]);
const manifest=JSON.parse(guard.match(/const curriculum = (\[.*?\]);/s)[1]);
assert.deepEqual(JSON.parse(JSON.stringify(units.map(([u,ts])=>[u,ts.map(t=>t[0])]))),manifest,'Route manifest must match Zoology homepage');
const url=r=>origin+'/zoology-topic-cheat-sheet.html?'+new URLSearchParams({concept:r.topic,conceptId:r.id});
const results=[],failures=[];
async function inspect(page,r) {
  await page.goto(url(r),{waitUntil:'load',timeout:45000});
  await page.waitForFunction(()=>['ready','missing','invalid'].includes(document.documentElement.dataset.zooRevisionState),{},{timeout:10000});
  // Legacy lesson initializers can run in a zero-delay load timer. Audit the settled view too.
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  return page.evaluate(({fallbackOwners})=>{
    const visible=e=>!!e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden';
    const main=document.querySelector('main'),clean=s=>String(s||'').replace(/\s+/g,' ').trim();
    const roots=[...main.children].filter(e=>visible(e)&&e.hasAttribute('data-zoo-revision-content'));
    return {state:document.documentElement.dataset.zooRevisionState,concept:document.documentElement.dataset.zooRevisionConcept,
      title:document.title,body:roots.map(e=>clean(e.innerText)).join('\n'),owners:roots.map(e=>e.dataset.zooRevisionContent),
      sections:roots.map(e=>e.id||e.className),leaked:Object.keys(fallbackOwners).filter(x=>{let e=document.getElementById(x);return e&&visible(e)}),
      map:[...main.querySelectorAll('.sum-map')].filter(visible).map(e=>({topic:e.dataset.topic,branches:[...e.querySelectorAll('.sum-map-label')].map(x=>clean(x.innerText))})),
      notice:!!document.querySelector('#zooRevisionUnavailable')&&visible(document.querySelector('#zooRevisionUnavailable')),
      links:[...main.querySelectorAll('a[href]')].filter(visible).map(e=>e.href),width:document.documentElement.scrollWidth};
  },{fallbackOwners});
}
async function configure(page) {
  await page.route('**/*',r=>{const u=new URL(r.request().url());if(u.origin!==origin||/central-(auth|config)\.js$/.test(u.pathname))return r.abort();if(['image','font','media'].includes(r.request().resourceType()))return r.abort();return r.continue()});
}
(async()=>{
 const browser=await chromium.launch();
 try{
  let index=0;
  await Promise.all(Array.from({length:5},async()=>{
    const page=await browser.newPage({viewport:{width:390,height:900}});await configure(page);
    try{while(index<routes.length){const r=routes[index++];try{
      const d=await inspect(page,r);assert.notEqual(d.state,'invalid');assert.equal(d.concept,r.id);
      assert.deepEqual(d.leaked.filter(id=>fallbackOwners[id]!==r.topic),[],'Unrelated legacy lesson exposed');
      assert.equal(d.state,published.some(([unit,topic])=>unit===r.unit&&topic===r.topic)?'ready':'missing','Published route state mismatch');
      if(d.state==='missing'){assert.ok(d.notice);assert.equal(d.map.length,0);assert.equal(d.body,'');}
      else{assert.ok(d.body.length>=100);assert.ok(d.owners.every(x=>x===r.id));assert.ok(!d.notice);assert.equal(d.map.length,1,'Exactly one visible concept mind map');assert.ok(d.map.every(x=>x.topic.toLowerCase()===r.topic.toLowerCase()));}
      for(const target of ['zoology-mcq.html','zoology-quicklearn.html'])assert.ok(d.links.some(l=>{const u=new URL(l);return u.pathname.endsWith(target)&&u.searchParams.get('concept')===r.topic&&u.searchParams.get('conceptId')===r.id}),target+' route identity');
      results.push({...r,state:d.state,sections:d.sections,mindMap:d.map.length>0,fingerprint:d.body?crypto.createHash('sha256').update(d.body).digest('hex'):null});
    }catch(e){failures.push(r.unit+' / '+r.topic+': '+e.message)}}}finally{await page.close()}
  }));
  const pancreas=routes.find(r=>r.topic==='Pancreas and Islets');
  for(const width of [320,360,390,768,1440]){
    const p=await browser.newPage({viewport:{width,height:900}});await configure(p);
    try{
      const d=await inspect(p,pancreas);
      assert.equal(d.state,'ready');assert.equal(d.map.length,1);assert.ok(d.map[0].branches.length>=5);
      for(const phrase of ['Alpha (α) cells secrete glucagon','Beta (β) cells secrete insulin','somatostatin','glycogenolysis','gluconeogenesis','Negative feedback'])assert.ok(d.body.includes(phrase),phrase);
      assert.equal(await p.locator('#pancreasIsletsSheet article li').count(),15);
      assert.equal(await p.locator('#pancreasIsletsSheet figure').count(),4);
      assert.ok(d.width<=width+1,'Pancreas layout overflow at '+width);
      const branch=p.locator('.sum-map summary').first();await branch.focus();await p.keyboard.press('Enter');assert.equal(await branch.locator('..').getAttribute('open'),null);await p.keyboard.press('Enter');assert.notEqual(await branch.locator('..').getAttribute('open'),null);
      const bad=await inspect(p,{topic:'Pancreas and Islets',id:'zoo-Unknown--Other'});assert.equal(bad.state,'invalid');assert.equal(bad.map.length,0);
      const unknown=await inspect(p,{topic:'Unknown Zoology topic',id:'zoo-Unknown--Unknown'});assert.equal(unknown.state,'invalid');assert.equal(unknown.map.length,0);
    }finally{await p.close()}
  }
  const p=await browser.newPage({viewport:{width:390,height:900}});await configure(p);
  try{
    await p.goto(origin+'/zoology-mcq.html?'+new URLSearchParams({concept:pancreas.topic,conceptId:pancreas.id}));
    await p.waitForFunction(()=>document.getElementById('counter')?.innerText==='Question 1 of 30',{},{timeout:12000});
    assert.equal(await p.locator('#options .option').count(),4);
    await p.goto(origin+'/zoology-quicklearn.html?'+new URLSearchParams({concept:pancreas.topic,conceptId:pancreas.id}));
    await p.waitForFunction(()=>/QUESTION 1 OF 30|RECALL CARD 1 OF 24/.test(document.getElementById('cardLabel')?.innerText||''),{},{timeout:12000});
  }finally{await p.close()}
 }catch(e){failures.push(e.stack)}finally{await browser.close()}
 results.sort((a,b)=>routes.findIndex(r=>r.id===a.id)-routes.findIndex(r=>r.id===b.id));
 const seen=new Map();for(const r of results.filter(r=>r.fingerprint)){if(seen.has(r.fingerprint))failures.push('Identical visible lesson content: '+seen.get(r.fingerprint)+' / '+r.unit+' / '+r.topic);else seen.set(r.fingerprint,r.unit+' / '+r.topic)}
 const missing=results.filter(r=>r.state==='missing'),ready=results.filter(r=>r.state==='ready');
 const report={total:routes.length,checked:results.length,ready:ready.length,missing:missing.length,mindMaps:ready.filter(r=>r.mindMap).length,failures,results};
 fs.writeFileSync('zoology-cheat-route-audit.json',JSON.stringify(report,null,2));
 console.log('AUDIT SUMMARY',JSON.stringify({...report,results:undefined}));
 for(const [unit] of units)console.log('UNIT',unit,JSON.stringify({ready:ready.filter(r=>r.unit===unit).length,missing:missing.filter(r=>r.unit===unit).map(r=>r.topic)}));
 assert.equal(results.length,routes.length,'All homepage routes must be audited');assert.equal(failures.length,0,failures.join('\n'));
})().catch(e=>{console.error(e);process.exitCode=1});
