'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {spawn}=require('node:child_process');
const topics=["class10-similarity-applications","class11-subsets-power-set","class11-addition-rule"];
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
    await page.goto('http://127.0.0.1:'+port+'/maths-'+topic+'-class'+(topic.startsWith('class10')?10:11)+'-quiz.html',{waitUntil:'domcontentloaded',timeout:15000});
    await page.locator('#question').waitFor({timeout:12000});
    assert.ok((await page.locator('#question').textContent()).length>20);
    assert.equal(await page.locator('#options .option').count(),4);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal overflow: '+topic+' @'+width);
    const first=await page.locator('#question').textContent();
    await page.locator('#tablearn').click();
    assert.equal(await page.locator('#learnCards .card').count(),3);
    await page.locator('#tabsimulator').click();
    await page.locator('#simCalculate').click();
    const expected=topic.includes('similarity')?'Result: 10':topic.includes('subsets')?'Result: 8':'Result: 60 of 100 outcomes; probability 0.6';
    assert.equal(await page.locator('#simOutput').textContent(),expected);
    await page.locator('#simFields input').first().fill('1.5');
    assert.equal(await page.locator('#simOutput').textContent(),'Enter valid values.');
    await page.locator('#simFields input').first().fill('4');
    if(topic.includes('addition'))await page.locator('#simFields input').nth(2).fill('2');
    assert.equal(await page.locator('#simOutput').textContent(),topic.includes('similarity')?'Result: 8':topic.includes('subsets')?'Result: 16':'Result: 42 of 100 outcomes; probability 0.42');
    await page.locator('#tabquiz').click();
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
  console.log('PASS 15 browser viewport sessions; 45 simulator checks; 15 quiz-state round trips');
 }finally{if(browser)await browser.close();server.kill('SIGTERM')}
}
main().catch(e=>{console.error(e);process.exitCode=1;server.kill('SIGTERM')});
