const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch();
 try{
 const context=await browser.newContext();
 const page=await context.newPage();
 await page.goto('http://127.0.0.1:8765/maths-home.html');
 await page.evaluate(async()=>{
 const old=await caches.open('skillup-offline-v30-zoology-quiz-learn-navigation');
 await old.put('/maths-standard-header.js',new Response('obsolete'));
 await navigator.serviceWorker.register('/service-worker.js');
 await navigator.serviceWorker.ready;
 });
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 assert.ok(!(await page.evaluate(()=>caches.keys())).includes('skillup-offline-v30-zoology-quiz-learn-navigation'));
 const url='/maths-standard-header.js?v=20261129-no-menu-v2';
 const online=await page.evaluate(async u=>(await fetch(u)).text(),url);
 assert.ok(online.includes('su-maths-standard-header'));
 assert.ok(!online.includes('menuWrap'));
 await page.waitForFunction(async u=>!!(await caches.match(u)),url);
 await context.setOffline(true);
 assert.equal(await page.evaluate(async u=>(await fetch(u)).text(),url),online);
 await context.setOffline(false);
 await context.close();
 console.log('PASS cache upgrade and offline recovery');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
