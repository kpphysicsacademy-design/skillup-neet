/* Dedicated practice design contract: route coverage and representative browser journeys. */
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..');
const registry=JSON.parse(fs.readFileSync(path.join(root,'assets/maths-practice-routes.json'),'utf8'));
const files=fs.readdirSync(root).filter(f=>/^maths-.+-(quiz|practice)\.html$/i.test(f)||f==='maths-chord-properties-class9-quiz-archive.html').sort();
assert.deepEqual(Object.keys(registry).sort(),files);
assert.ok(files.length>=430);
for(const file of files){
  const html=fs.readFileSync(path.join(root,file),'utf8');
  assert.equal((html.match(/maths-practice-standard:start/g)||[]).length,1,file+' stylesheet/script injection');
  assert.match(html,/assets\/maths-practice\.css\?v=/);
  assert.match(html,/assets\/maths-practice\.js\?v=/);
  for(const kind of ['learn','simulator']){
    const href=registry[file][kind];
    if(href) assert.ok(fs.existsSync(path.join(root,href.split(/[?#]/)[0].replace(/^\.?\//,''))),file+' '+kind);
  }
}
console.log('PASS registry and deployment injection:',files.length,'quiz/practice routes');
const representative=[
 'maths-large-numbers-quiz.html','maths-comparing-numbers-quiz.html',
 'maths-complementary-angles-class10-quiz.html','maths-angle-subtended-chord-class9-quiz.html',
 'maths-area-of-parallelogram-class9-quiz.html','maths-area-of-plane-figures-quiz.html',
 'maths-perimeter-of-plane-figures-quiz.html','maths-class11-addition-rule-class11-quiz.html',
 'maths-class12-addition-and-subtraction-of-vectors-class12-quiz.html',
 'maths-jee-multiple-correct-questions-quiz.html','maths-jee-numerical-value-questions-quiz.html'
];
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
  for(const width of [320,360,390,768,1440]){
    const page=await browser.newPage({viewport:{width,height:900},serviceWorkers:'block'});
    await page.route('**/*',r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.abort());
    await page.route('**/central-auth.js',r=>r.fulfill({contentType:'application/javascript',body:'window.SkillUpAuth={requireAuth:async()=>({user:{uid:"layout-fixture"}})};'}));
    for(const name of representative){
      await page.goto('http://127.0.0.1:8765/'+name);
      await page.waitForSelector('html[data-maths-practice-ready="true"]');
      const nav=page.locator('.su-mp-modes');
      assert.equal(await nav.count(),1,name+' navigation');
      assert.deepEqual(await nav.locator(':scope > :visible').allTextContents(),['Learn','Simulator'],name+' labels');
      const rects=await nav.locator(':scope > :visible').evaluateAll(xs=>xs.map(x=>{const r=x.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height}}));
      assert.ok(rects.every(r=>r.h>=44&&r.w>0&&Math.abs(r.y-rects[0].y)<1),name+' touch targets');
      assert.ok(Math.abs(rects[0].w-rects[1].w)<2,name+' equal navigation widths');
      assert.equal(await page.locator('.su-mp-header .su-mp-back').count(),1,name+' single Back');
      assert.equal(await page.locator('.su-mp-header .brand').innerText(),'SkillUp Maths');
      assert.equal(await page.locator('#skillup-unified-learning-theme,#skillup-chemistry-quiz-theme,.su-maths-standard-header').count(),0,name+' competing themes');
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),name+' horizontal overflow '+width);
      if(!registry[name].integrated){
        for(const [mode,label] of [['learn','Learn'],['simulator','Simulator']]){
          if(registry[name][mode]) {
            const href=await nav.getByRole('link',{name:label,exact:true}).getAttribute('href');
            if(registry[name].contextModes?.includes(mode)) assert.equal(new URL(href,'http://127.0.0.1:8765').searchParams.get('fromQuiz'),name);
            else assert.equal(href,registry[name][mode]);
          }
          else assert.equal(await nav.locator('[aria-disabled="true"]').filter({hasText:label}).count(),1);
        }
      }else{
        assert.ok(!(await page.locator('#tabquiz').isVisible()),name+' current Quiz must be hidden');
        assert.ok(await page.locator('#tablearn').isVisible());
        assert.ok(await page.locator('#tabsimulator').isVisible());
      }
    }
    console.log('PASS representative mobile/desktop layouts',width);
    await page.close();
  }
  const page=await browser.newPage({viewport:{width:390,height:900},serviceWorkers:'block'});
  await page.route('**/*',r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.abort());
  await page.route('**/central-auth.js',r=>r.fulfill({contentType:'application/javascript',body:'window.SkillUpAuth={requireAuth:async()=>({user:{uid:"layout-fixture"}})};'}));
  await page.goto('http://127.0.0.1:8765/maths-large-numbers-quiz.html');
  await page.waitForSelector('html[data-maths-practice-ready="true"]');
  await page.waitForSelector('#options .option');
  assert.equal(await page.locator('#options .option').count(),4);
  await page.locator('#options .option').first().click();
  assert.ok(await page.locator('#check').isEnabled());
  await page.locator('#check').click();
  assert.ok(await page.locator('#feedback').isVisible());
  await page.locator('#continue').click();
  assert.match(await page.locator('#progressText').textContent(),/Question 2/);
  await page.goto('http://127.0.0.1:8765/maths-complementary-angles-class10-quiz.html');
  await page.waitForSelector('#options .option');
  const question=await page.locator('#question').textContent();
  await page.locator('#tablearn').click();
  assert.ok(await page.locator('#learnPanel').isVisible());
  assert.deepEqual(await page.locator('.su-mp-modes > :visible').allTextContents(),['Quiz','Simulator']);
  await page.locator('#tabsimulator').click();
  assert.ok(await page.locator('#simulatorPanel').isVisible());
  assert.deepEqual(await page.locator('.su-mp-modes > :visible').allTextContents(),['Quiz','Learn']);
  await page.locator('#tabquiz').click();
  assert.ok(await page.locator('#quizPanel').isVisible());
  assert.deepEqual(await page.locator('.su-mp-modes > :visible').allTextContents(),['Learn','Simulator']);
  assert.equal(await page.locator('#question').textContent(),question);
  console.log('PASS standalone question flow and integrated learning-mode round trip');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
