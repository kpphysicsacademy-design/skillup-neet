/* Regression: existing Evolution lessons must publish and stay interactive. */
'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const origin=process.env.AUDIT_ORIGIN||'http://127.0.0.1:8765';
const topics=[
 ['Speciation','su-speciation','Allopatric speciation'],
 ['Natural Selection and Fitness','su-selection-fitness','Biological fitness'],
 ['Human Evolution','su-human-evolution','Common ancestry']
];
const widths=[320,360,390,768,1440];
const route=(topic,id='zoo-Evolution--'+encodeURIComponent(topic))=>origin+'/zoology-topic-cheat-sheet.html?'+new URLSearchParams({concept:topic,conceptId:id});
(async()=>{
 const browser=await chromium.launch(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE,args:['--no-sandbox']}:{});
 try{
  for(const width of widths){
   const page=await browser.newPage({viewport:{width,height:900}});
   await page.route('**/*',r=>{const u=new URL(r.request().url());return u.origin!==origin||/central-(auth|config)\.js$/.test(u.pathname)||['image','font','media'].includes(r.request().resourceType())?r.abort():r.continue()});
   try{
    for(const [topic,id,branch] of topics){
     const expected='zoo-Evolution--'+encodeURIComponent(topic);
     await page.goto(route(topic),{waitUntil:'domcontentloaded',timeout:45000});
     await page.waitForFunction(()=>['ready','missing','invalid'].includes(document.documentElement.dataset.zooRevisionState),{},{timeout:10000});
     assert.equal(await page.locator('html').getAttribute('data-zoo-revision-state'),'ready',topic);
     const sheet=page.locator('#'+id);
     assert.ok(await sheet.isVisible(),topic+' content must be visible');
     assert.equal(await sheet.getAttribute('data-zoo-revision-content'),expected);
     assert.equal(await sheet.locator('.hero h1').innerText(),topic,'Visible semantic lesson title');
     assert.equal(await page.locator('#zooRevisionUnavailable').count(),0);
     assert.equal(await page.locator('main').count(),1,'No nested main');
     assert.equal(await page.locator('.sum-map:visible').count(),1);
     assert.equal(await sheet.locator('.sum-map').getAttribute('data-topic'),topic);
     assert.equal(await sheet.locator('.sum-map summary').count(),6);
     // Select from the map rather than duplicate lesson headings.
     const summary=sheet.locator('.sum-map summary').filter({hasText:branch}).first();
     await summary.click();assert.equal(await summary.locator('..').getAttribute('open'),null);
     await summary.click();assert.notEqual(await summary.locator('..').getAttribute('open'),null);
     assert.equal(await sheet.locator('.quizq').count(),8);
     await sheet.locator('.quizq').first().locator('button').first().click();
     assert.match(await sheet.locator('.score').innerText(),/Answered: 1 \/ 8/);
     for(const file of ['zoology-mcq.html','zoology-quicklearn.html']){
      const link=sheet.locator('.zoo-evolution-footer a').filter({hasText:file.includes('mcq')?'Practice':'Quick Learn'});
      assert.ok(await link.isVisible());
      const url=new URL(await link.getAttribute('href'),origin);
      assert.ok(url.pathname.endsWith('/'+file));assert.equal(url.searchParams.get('concept'),topic);
      assert.equal(url.searchParams.get('conceptId'),expected);
     }
     assert.ok(await page.locator('header.top').isVisible());
     assert.ok(await page.locator('.revision-xp').isVisible());assert.ok(await page.locator('.revision-streak').isVisible());
     const scroll=await page.evaluate(()=>document.documentElement.scrollWidth);
     assert.ok(scroll<=width+1,topic+' overflows '+width+'px: '+scroll);
     console.log('PASS',width,topic);
    }
   }finally{await page.close()}
  }
  const page=await browser.newPage();
  try{
   await page.route('**/*',r=>new URL(r.request().url()).origin!==origin?r.abort():r.continue());
   await page.goto(route('Speciation','zoo-Evolution--Human%20Evolution'),{waitUntil:'domcontentloaded'});
   await page.waitForFunction(()=>document.documentElement.dataset.zooRevisionState==='invalid');
   assert.ok(await page.locator('#zooRevisionUnavailable').isVisible());
   assert.equal(await page.locator('#su-speciation').isVisible(),false);
   // Legacy decoded IDs must resolve to the canonical doubly encoded URL.
   await page.goto(route('Human Evolution','zoo-Evolution--Human Evolution'),{waitUntil:'domcontentloaded'});
   await page.waitForFunction(()=>document.documentElement.dataset.zooRevisionState==='ready');
   assert.equal(new URL(page.url()).searchParams.get('conceptId'),'zoo-Evolution--Human%20Evolution');
   console.log('PASS invalid and legacy ID routing');
  }finally{await page.close()}
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
