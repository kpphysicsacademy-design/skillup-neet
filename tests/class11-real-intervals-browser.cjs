'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {spawn}=require('node:child_process');
const topics=['class11-intervals-of-real-numbers'];
const widths=[320,360,390,768,1440];
const port=17683;
const server=spawn('python3',['-m','http.server',String(port),'--bind','127.0.0.1'],{stdio:'ignore'});
async function main(){
 let browser;
 try{
  browser=await chromium.launch({headless:true});
  for(const topic of topics){
   for(const width of widths){
    const page=await browser.newPage({viewport:{width,height:800}});
    await page.route('https://www.gstatic.com/**',route=>route.abort());
    await page.goto('http://127.0.0.1:'+port+'/maths-'+topic+'-class11-quiz.html',{waitUntil:'domcontentloaded',timeout:15000});
    await page.locator('#question').waitFor({timeout:12000});
    assert.ok((await page.locator('#question').textContent()).length>20);
    assert.equal(await page.locator('#options .option').count(),4);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal overflow: '+topic+' @'+width);
    const first=await page.locator('#question').textContent();
    await page.locator('#tablearn').click();
    assert.equal(await page.locator('#learnCards .card').count(),3);
    await page.locator('#tabsimulator').click();
    const expected=['[-2, 3]; 1 ∈ [-2, 3]','(-2, 3); 1 ∈ (-2, 3)','[-2, 3); 1 ∈ [-2, 3)','(-2, 3]; 1 ∈ (-2, 3]','[-2, ∞); 1 ∈ [-2, ∞)','(-2, ∞); 1 ∈ (-2, ∞)','(−∞, 3]; 1 ∈ (−∞, 3]','(−∞, 3); 1 ∈ (−∞, 3)'];
    for(let i=0;i<8;i++){await page.locator('#simMode').selectOption(String(i));await page.locator('#simCalculate').click();assert.ok((await page.locator('#simOutput').textContent()).startsWith(expected[i]));assert.equal(await page.locator('#simOutput svg').count(),1);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));}
    await page.locator('#tabquiz').click();assert.ok(await page.locator('#tabquiz').isHidden());assert.ok(await page.locator('#tablearn').isVisible());assert.ok(await page.locator('#tabsimulator').isVisible());assert.ok(await page.evaluate(()=>{const a=document.querySelector('#tablearn').getBoundingClientRect(),b=document.querySelector('#tabsimulator').getBoundingClientRect();return Math.abs(a.y-b.y)<1&&Math.abs(a.width-b.width)<1}));
    assert.equal(await page.locator('#question').textContent(),first);
    await page.locator('#options .option').first().click();
    await page.locator('#check').click();
    assert.equal(await page.locator('#feedback').isVisible(),true);
    await page.locator('#tablearn').click();
    await page.locator('#tabquiz').click();
    assert.equal(await page.locator('#feedback').isVisible(),true,'Quiz state lost: '+topic);
    await page.locator('#next').click();
    assert.notEqual(await page.locator('#question').textContent(),first);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Overflow after quiz: '+topic);
    await page.close();
   }
  }
  console.log('PASS 5 browser viewport sessions; 40 simulator checks; 5 quiz-state round trips');
 }finally{if(browser)await browser.close();server.kill('SIGTERM')}
}
main().catch(e=>{console.error(e);process.exitCode=1;server.kill('SIGTERM')});
