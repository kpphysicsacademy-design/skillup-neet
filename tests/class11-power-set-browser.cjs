'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {spawn}=require('node:child_process');
const topics=['class11-subsets-and-power-set'];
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
    await page.locator('#simCalculate').click();
    const firstCalculation=await page.locator('#simOutput').textContent();
    assert.equal(firstCalculation,'Count = 4; {}, {a}, {b}, {a, b}');
    await page.locator('#simMode').selectOption('1');
    await page.locator('#simCalculate').click();
    const secondCalculation=await page.locator('#simOutput').textContent();
    assert.equal(secondCalculation,'Count = 3; {}, {a}, {b}');
    await page.locator('#simMode').selectOption('0');await page.locator('#simFields input').fill('');await page.locator('#simCalculate').click();assert.equal(await page.locator('#simOutput').textContent(),'Count = 1; {}');await page.locator('#simFields input').fill('a,b,c,d,e,f');await page.locator('#simCalculate').click();assert.equal(await page.locator('#simOutput').textContent(),'Enter at most five distinct elements with no empty entries.');await page.locator('#tabquiz').click();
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
  console.log('PASS 5 browser viewport sessions; 20 simulator checks; 5 quiz-state round trips');
 }finally{if(browser)await browser.close();server.kill('SIGTERM')}
}
main().catch(e=>{console.error(e);process.exitCode=1;server.kill('SIGTERM')});
