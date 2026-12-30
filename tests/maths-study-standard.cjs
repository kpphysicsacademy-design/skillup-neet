/* Validate all standalone study destinations and representative interactive journeys. */
'use strict';
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..');
const routes=JSON.parse(fs.readFileSync(path.join(root,'assets/maths-study-routes.json'),'utf8'));
const quizzes=JSON.parse(fs.readFileSync(path.join(root,'assets/maths-practice-routes.json'),'utf8'));
const files=fs.readdirSync(root).filter(f=>/^maths-.+-(learn|simulator)\.html$/i.test(f)).sort();
assert.deepEqual(Object.keys(routes).sort(),files);
assert.ok(files.length>=278);
const bare=href=>href.split(/[?#]/)[0].replace(/^\.?\//,'');
const archive='maths-chord-properties-class9-quiz-archive.html';
for(const file of files){
 const route=routes[file],html=fs.readFileSync(path.join(root,file),'utf8');
 assert.equal((html.match(/maths-study-standard:start/g)||[]).length,1,file+' build injection');
 assert.match(html,/assets\/maths-study\.css\?v=/);assert.match(html,/assets\/maths-study\.js\?v=/);
 assert.ok(route.quiz&&quizzes[bare(route.quiz)],file+' correct quiz exists');
 const other=route.mode==='learn'?'simulator':'learn';
 for(const r of [route,...Object.values(route.contexts||{})]){
  assert.ok(quizzes[bare(r.quiz)],file+' valid quiz context');
  if(r[other])assert.ok(routes[bare(r[other])]?.mode===other,file+' verified other mode');
 }
}
assert.equal(bare(routes['maths-chord-properties-learn.html'].quiz),archive);
assert.equal(bare(routes['maths-chord-properties-simulator.html'].quiz),archive);
assert.doesNotMatch(fs.readFileSync(path.join(root,'maths-large-numbers-learn.html'),'utf8'),/location\.replace/);
console.log('PASS study registry and deployment injection',files.length);
const origin='http://127.0.0.1:8765/';
const examples=[
 'maths-large-numbers-learn.html','maths-large-numbers-simulator.html','maths-comparing-numbers-simulator.html',
 'maths-direct-proportion-learn.html','maths-direct-proportion-simulator.html',
 'maths-inverse-proportion-learn.html','maths-inverse-proportion-simulator.html',
 'maths-angle-subtended-chord-class9-learn.html','maths-angle-subtended-chord-class9-simulator.html',
 'maths-class7-line-symmetry-learn.html','maths-class7-line-symmetry-simulator.html',
 'maths-fractions-simulator.html','maths-chord-properties-learn.html','maths-chord-properties-simulator.html',
 'maths-ax-by-c-simulator.html','maths-successor-predecessor-simulator.html'
];
async function prepare(browser,width){
 const page=await browser.newPage({viewport:{width,height:900},serviceWorkers:'block'});
 await page.route('**/*',r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.abort());
 await page.route('**/central-auth.js',r=>r.fulfill({contentType:'application/javascript',body:'window.SkillUpAuth={requireAuth:async()=>({user:{uid:"layout-fixture"}})};'}));
 return page;
}
async function check(page,file,width,fullWidth){
 const route=routes[file],other=route.mode==='learn'?'simulator':'learn', label=other==='learn'?'Learn':'Simulator';
 await page.goto(origin+file,{waitUntil:'domcontentloaded'});
 await page.waitForSelector('html[data-maths-study-ready="true"]',{timeout:10000});
 const nav=page.locator('.su-ms-modes');
 assert.equal(await nav.count(),1,file+' one topic navigation');
 assert.deepEqual(await nav.locator(':scope > :visible').allTextContents(),['Quiz',label],file+' other two only');
 assert.equal(await nav.getByRole('link',{name:'Quiz',exact:true}).getAttribute('href'),route.quiz,file+' quiz destination');
 if(route[other])assert.equal(await nav.getByRole('link',{name:label,exact:true}).getAttribute('href'),route[other],file+' study destination');
 else assert.equal(await nav.locator('[aria-disabled=true]').count(),1,file+' missing destination');
 const bounds=await nav.locator(':scope > :visible').evaluateAll(nodes=>nodes.map(n=>{const r=n.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,right:r.right}}));
 assert.equal(bounds.length,2,file);
 assert.ok(bounds.every(x=>x.h>=44&&x.w>0&&x.x>=-1&&x.right<=width+1),file+' touch target bounds '+width);
 assert.ok(Math.abs(bounds[0].y-bounds[1].y)<1&&Math.abs(bounds[0].w-bounds[1].w)<2,file+' equal side-by-side buttons '+width);
 assert.equal(await page.locator('.su-mp-header .su-mp-back').count(),1,file+' back button');
 assert.equal(await page.locator('.su-mp-header .brand').innerText(),'SkillUp Maths',file+' brand');
 assert.ok(await page.locator('.su-ms-hero h1').isVisible(),file+' visible topic heading');
 assert.equal(await page.locator('#skillup-unified-learning-theme,.su-maths-standard-header').count(),0,file+' no competing themes');
 if(fullWidth)assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),file+' horizontal overflow '+width);
}
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
  for(const width of [320,360,390,768,1440]){
   const page=await prepare(browser,width);
   for(const f of examples)await check(page,f,width,true);
   console.log('PASS representative study layouts',width);
   await page.close();
  }
  // Every existing study route: verified two-mode navigation and touch targets.
  let i=0;const warnings=[],errors=[];
  await Promise.all(Array.from({length:4},async()=>{
   const page=await prepare(browser,390);
   try{while(i<files.length){const f=files[i++];try{await check(page,f,390,false);const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(overflow>1)warnings.push([f,overflow]);}catch(e){errors.push([f,e.message]);}}}finally{await page.close()}
  }));
  if(errors.length)throw Error('Study navigation audit failures: '+JSON.stringify(errors));
  console.log('PASS all standalone study navigation at 390px',files.length);
  if(warnings.length)console.warn('Existing study content overflow outside the standard navigation:',JSON.stringify(warnings));
  const page=await prepare(browser,390);
  await page.goto(origin+'maths-large-numbers-learn.html');
  await page.waitForSelector('html[data-maths-study-ready=true]');
  assert.match(await page.locator('h1').innerText(),/Large Numbers/);
  await page.locator('details summary').first().click();
  assert.ok(await page.locator('details[open]').count());
  await page.locator('.su-ms-modes').getByRole('link',{name:'Simulator',exact:true}).click();
  await page.waitForSelector('html[data-maths-study-ready=true]');
  await page.locator('#number').fill('235480');await page.locator('#placeBtn').click();
  assert.match(await page.locator('#placeResult').innerText(),/30,000|30000|30\s*000/);
  await page.goto(origin+'maths-comparing-rational-numbers-quiz.html');
  await page.waitForSelector('html[data-maths-practice-ready=true]');
  const href=await page.locator('.su-mp-modes').getByRole('link',{name:'Learn',exact:true}).getAttribute('href');
  assert.match(href,/fromQuiz=maths-comparing-rational-numbers-quiz\.html/);
  await page.locator('.su-mp-modes').getByRole('link',{name:'Learn',exact:true}).click();
  await page.waitForSelector('html[data-maths-study-ready=true]');
  assert.match(await page.locator('.su-ms-modes').getByRole('link',{name:'Quiz',exact:true}).getAttribute('href'),/maths-comparing-rational-numbers-quiz\.html/);
  await page.locator('.su-ms-modes').getByRole('link',{name:'Simulator',exact:true}).click();
  await page.waitForSelector('html[data-maths-study-ready=true]');
  assert.match(await page.locator('.su-ms-modes').getByRole('link',{name:'Quiz',exact:true}).getAttribute('href'),/maths-comparing-rational-numbers-quiz\.html/);
  await page.locator('.su-ms-modes').getByRole('link',{name:'Quiz',exact:true}).click();
  await page.waitForURL('**/maths-comparing-rational-numbers-quiz.html*');
  await page.goto(origin+'maths-chord-properties-learn.html');
  await page.waitForSelector('html[data-maths-study-ready=true]');
  await page.locator('.su-ms-modes').getByRole('link',{name:'Quiz',exact:true}).click();
  await page.waitForSelector('html[data-maths-practice-ready=true]');
  assert.equal(await page.locator('.su-mp-hero h1').innerText(),'Chord Properties');
  console.log('PASS real Large Numbers lesson, simulator calculation, shared-route round trip and Chord quiz');
  await page.close();
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1;});
