const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try {
 for(const width of [320,360,390,768,1440]){
 const page=await browser.newPage({viewport:{width,height:900},serviceWorkers:'block'});
 await page.route('**/*',r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.abort());
 await page.goto('http://127.0.0.1:8765/maths-home.html');
 await page.waitForFunction(()=>document.querySelectorAll('#content .concept').length===424);
 assert.equal(await page.locator('#home-menu-toggle,.su-maths-menu-btn').count(),0);
 // Layout-only fixture: replace auth helper in this isolated browser, never production.
 await page.route('**/central-auth.js',r=>r.fulfill({contentType:'application/javascript',body:'window.SkillUpAuth={requireAuth:async()=>({user:{uid:"layout-fixture"}})};'}));
 await page.goto('http://127.0.0.1:8765/maths-comparing-numbers-quiz.html');
 await page.waitForSelector('header .nav');
 await page.waitForSelector('#options .option');
 assert.equal(await page.locator('.su-maths-standard-header').count(),0);
 assert.equal(await page.locator('#options .option').count(),4);
 assert.equal(await page.locator('#percent').textContent(),'0 / 30');
 assert.equal(await page.locator('.su-maths-menu-btn,#home-menu-toggle').count(),0);
 assert.equal(await page.locator('#xp').count(),1);
 assert.equal(await page.locator('#streak').count(),1);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 const back=page.locator('header a.back,header a.su-maths-back').first();
 await back.click();
 await page.waitForURL('**/maths-home.html*');
 console.log('PASS',width);
 await page.close();
 }
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
