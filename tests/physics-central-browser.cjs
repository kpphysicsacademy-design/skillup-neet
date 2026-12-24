/* Browser qualification against the exact assembled public HTML. */
'use strict';
const {chromium}=require('playwright');
const assert=require('node:assert/strict'),fs=require('node:fs');
const report=JSON.parse(fs.readFileSync(process.argv[2]||'/tmp/physics-central-routes.json','utf8'));
const base='http://127.0.0.1:8765/';
const failures=[],passed=[],reviews=[];
const relevant=report.pages.filter(p=>p.canonical||p.already||Object.keys(p.alternatives).length===2||p.kind==='combined');
async function configure(page){
 await page.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
 await page.route('**/central-auth.js',r=>r.fulfill({contentType:'application/javascript',body:`const user={uid:'physics-layout-test'};window.SkillUpAuth={auth:{currentUser:user,onAuthStateChanged(fn){queueMicrotask(()=>fn(user));return()=>{};}},requireAuth:async()=>({user})};`}));
}
async function verify(page,record){
 await page.goto(base+record.file,{waitUntil:'domcontentloaded',timeout:20000});
 await page.locator('[data-unit-heading]:visible').first().waitFor({timeout:4000});
 const mode=await page.locator('body').getAttribute('data-unit-design');
 assert.ok(mode, 'design marker missing');
 if(record.kind==='combined'||record.already||Object.keys(record.alternatives).length===2){
  const nav=page.locator('[data-unit-nav]:visible').first();
  await nav.waitFor({timeout:4000});
  await page.waitForFunction(()=>{const n=[...document.querySelectorAll('[data-unit-nav]')].find(e=>e.getClientRects().length);return n&&[...n.querySelectorAll('a,button')].filter(e=>e.getClientRects().length).length>=2;},null,{timeout:4000});
  const count=await nav.locator('a:visible,button:visible').count();
  assert.equal(count,2,'expected exactly two alternate learning modes');
 }
 const bg=await page.locator('body').evaluate(e=>getComputedStyle(e).backgroundColor);
 assert.equal(bg,'rgb(245, 248, 252)','shared background');
 const overflow=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,wide:[...document.querySelectorAll('body *')].map(e=>({e,r:e.getBoundingClientRect()})).filter(({e,r})=>r.width>0&&r.right>innerWidth+1&&e.closest('main')).sort((a,b)=>b.r.right-a.r.right).slice(0,3).map(({e,r})=>({tag:e.tagName,id:e.id,cls:String(e.className).slice(0,44),right:Math.round(r.right),width:Math.round(r.width)}))}));
 assert.ok(overflow.scroll<=overflow.width+1,'horizontal page overflow '+JSON.stringify(overflow));
 if(record.kind==='practice'||record.kind==='combined'){
  const question=page.locator('#question');
  if(await question.count()){
   // Combined pages may intentionally default to Learn; never force a hidden panel open.
   if(record.kind==='practice')await question.waitFor({timeout:4000});
   if(await question.isVisible()){
    await page.waitForFunction(()=>document.querySelector('#question')?.textContent.trim().length>0,null,{timeout:4000});
    if(record.file==='physics-dimensional-analysis-legacy-practice.html'){
     assert.equal(await page.locator('#options button').count(),4,'legacy quiz options');
     await page.locator('#options button').first().click();
     await page.locator('#check').click();
     await page.locator('#next').click();
     assert.match(await question.textContent(),/velocity/i,'legacy quiz advances');
    }
    const color=await question.evaluate(e=>getComputedStyle(e).color);
    assert.equal(color,'rgb(23, 43, 77)','question contrast');
   }
  }
 }
}
(async()=>{
 const browser=await chromium.launch();
 try{
  let cursor=0;
  await Promise.all(Array.from({length:6},async()=>{
   const page=await browser.newPage({viewport:{width:360,height:800},reducedMotion:'reduce',serviceWorkers:'block'});
   await configure(page);
   while(cursor<relevant.length){
    const record=relevant[cursor++];
    try{await verify(page,record);passed.push(record.file);}
    catch(error){failures.push({file:record.file,kind:record.kind,canonical:record.canonical,error:String(error.message).slice(0,350)});}
   }
   await page.close();
  }));
  for(const p of report.pages.filter(p=>!relevant.includes(p)))reviews.push(p.file);
  // Exercise native mode switching on one combined engine from each major template.
  for(const file of ['physics-elasticity.html','physics-thermodynamic-system.html','physics-thermal-conductivity.html','physics-wave-motion.html','physics-electric-current.html','physics-bohr-model.html']){
   const page=await browser.newPage({viewport:{width:320,height:700},reducedMotion:'reduce',serviceWorkers:'block'});
   await configure(page);
   try{
    await page.goto(base+file,{waitUntil:'domcontentloaded'});
    for(const mode of ['Learn','Simulator','Practice']){
     const nav=page.locator('[data-unit-nav]:visible').first();
     const button=nav.getByRole('button',{name:new RegExp(mode,'i')});
     if(await button.count())await button.first().click();
     await page.waitForFunction(m=>[...document.querySelectorAll('[data-unit-heading]')].some(h=>h.getClientRects().length&&h.textContent.includes(m)),mode,{timeout:4000});
     assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    }
    console.log('MODES PASS',file);
   }catch(error){failures.push({file,canonical:true,error:'mode switch: '+String(error.message).slice(0,350)});}
   await page.close();
  }
  console.log('PHYSICS CENTRAL BROWSER',JSON.stringify({tested:relevant.length,passed:passed.length,failed:failures.length,legacyWithoutCompleteModeLinks:reviews.length},null,2));
  console.log('FAILURES',JSON.stringify(failures,null,2));
  fs.writeFileSync('/tmp/physics-central-browser-report.json',JSON.stringify({passed,failures,reviews},null,2));
  assert.equal(failures.length,0,'Physics route browser regressions');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
