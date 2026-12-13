const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try {
 for(const width of [320,360,390,768,1440]){
 const page=await browser.newPage({viewport:{width,height:900},serviceWorkers:'block'});
 await page.route('**/*',r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.abort());
 await page.goto('http://127.0.0.1:8765/maths-home.html');
 await page.waitForFunction(()=>Array.isArray(window.SKILLUP_MATH_PATH)&&document.querySelectorAll('#content .concept').length===window.SKILLUP_MATH_PATH.reduce((n,[,chapters])=>n+Object.values(chapters).flat().length,0));
 // Approved removal of three JEE Mixed Practice entries reduces the baseline from 424 to 421.
 assert.ok(await page.locator('#content .concept').count()>=421,'Curriculum must retain approved baseline concept count');
 const mixed=await page.evaluate(()=>window.SKILLUP_MATH_PATH.find(([level])=>level.startsWith('IIT JEE'))[1]['JEE Mixed Practice']);
 assert.deepEqual(mixed,['Single-correct MCQs','Multiple-correct questions','Numerical value questions']);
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
 await page.waitForFunction(()=>!!document.getElementById('skillup-chemistry-quiz-theme'));
 const style=await page.evaluate(()=>{const h=getComputedStyle(document.querySelector('.hero')),q=getComputedStyle(document.querySelector('.quiz')),p=getComputedStyle(document.querySelector('.progress-row span')),t=getComputedStyle(document.querySelector('.hero h1'));return {hero:h.backgroundColor,image:h.backgroundImage,quiz:q.backgroundColor,padding:parseFloat(q.paddingLeft),progress:p.color,title:t.color};});
 assert.equal(style.hero,'rgb(255, 255, 255)');assert.equal(style.image,'none');assert.equal(style.quiz,'rgb(255, 255, 255)');assert.ok(style.padding>=12);assert.equal(style.progress,'rgb(17, 17, 17)');assert.equal(style.title,'rgb(17, 17, 17)');
 assert.ok(await page.locator('.topic-link').getAttribute('href').then(x=>x.includes('maths-comparing-numbers-simulator.html')));
 const back=page.locator('header a.back,header a.su-maths-back').first();
 await back.click();
 await page.waitForURL('**/maths-home.html*');
 await page.goto('http://127.0.0.1:8765/maths-positive-negative-rationals-quiz.html');
 await page.waitForFunction(()=>!!document.getElementById('skillup-chemistry-quiz-theme'));
 const links=page.locator('.topic-actions > a');
 assert.deepEqual(await links.allTextContents(),['Learn','Simulator']);
 const layout=await links.evaluateAll(xs=>xs.map(x=>{const r=x.getBoundingClientRect(),s=getComputedStyle(x);return {x:r.x,y:r.y,w:r.width,h:r.height,bg:s.backgroundColor,color:s.color,href:x.getAttribute('href')};}));
 assert.equal(layout.length,2);assert.ok(Math.abs(layout[0].y-layout[1].y)<1);assert.ok(Math.abs(layout[0].w-layout[1].w)<1);assert.ok(layout[1].x>=layout[0].x+layout[0].w);
 for(const x of layout){assert.equal(x.bg,'rgb(255, 255, 255)');assert.equal(x.color,'rgb(17, 17, 17)');assert.ok(x.h>=44);}
 assert.match(layout[0].href,/maths-positive-negative-rationals-learn\.html/);assert.match(layout[1].href,/maths-positive-negative-rationals-simulator\.html/);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 console.log('PASS rational navigation',width);
 await page.goto('http://127.0.0.1:8765/maths-inverse-proportion-quiz.html');
 await page.waitForSelector('#options .option');
 assert.equal(await page.locator('#percent').textContent(),'0 / 30');
 assert.equal(await page.locator('#options .option').count(),4);
 const nav=await page.locator('.topic-actions>a').evaluateAll(xs=>xs.map(x=>({y:x.getBoundingClientRect().y,w:x.getBoundingClientRect().width,bg:getComputedStyle(x).backgroundColor})));
 assert.equal(nav.length,2);assert.ok(Math.abs(nav[0].y-nav[1].y)<1);assert.ok(Math.abs(nav[0].w-nav[1].w)<1);assert.ok(nav.every(x=>x.bg==='rgb(255, 255, 255)'));
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 const verifyInverseDesign=async()=>{const spacing=await page.locator('main section.hero,main section.quiz,main section.study-card').evaluateAll(xs=>xs.map(e=>{const c=getComputedStyle(e);return {padding:[c.paddingTop,c.paddingRight,c.paddingBottom,c.paddingLeft],margin:c.marginBottom};}));assert.ok(spacing.length>=2);assert.ok(spacing.every(x=>x.padding.every(p=>p==='12px')&&x.margin==='10px'));assert.equal(await page.locator('header .brand').innerText(),'SkillUp Maths');assert.equal(await page.locator('header a.back').count(),1);assert.equal(await page.locator('main h1').innerText(),'Inverse Proportion');assert.ok(await page.evaluate(()=>['::before','::after'].every(p=>getComputedStyle(document.body,p).display==='none')));const a=await page.locator('.topic-actions>a').evaluateAll(xs=>xs.map(x=>({y:x.getBoundingClientRect().y,w:x.getBoundingClientRect().width,h:x.getBoundingClientRect().height,bg:getComputedStyle(x).backgroundColor,weight:getComputedStyle(x).fontWeight})));assert.equal(a.length,2);assert.ok(Math.abs(a[0].y-a[1].y)<1&&Math.abs(a[0].w-a[1].w)<1);assert.ok(a.every(x=>x.h>=44&&x.bg==='rgb(255, 255, 255)'&&x.weight==='800'));};
 await verifyInverseDesign();
 await page.getByRole('link',{name:'Learn',exact:true}).click();
 await page.waitForURL('**/maths-inverse-proportion-learn.html');
 await verifyInverseDesign();
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await page.getByRole('link',{name:'Simulator',exact:true}).click();
 await page.waitForURL('**/maths-inverse-proportion-simulator.html');
 await verifyInverseDesign();
 for(let n=1;n<=24;n++){await page.locator('#workers').fill(String(n));assert.equal(Number(await page.locator('#days').textContent()),Number((48/n).toFixed(2)));const p=await page.locator('#inverse-point').evaluate(e=>({x:Number(e.getAttribute('cx')),y:Number(e.getAttribute('cy')),workers:Number(e.dataset.workers),days:Number(e.dataset.days)}));assert.equal(p.workers,n);assert.equal(p.days,48/n);assert.ok(Math.abs(p.x-(34+(n-1)*272/23))<1e-6);assert.ok(Math.abs(p.y-(146-(48/n)*128/48))<1e-6);}
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await page.getByRole('link',{name:'Quiz',exact:true}).click();
 await page.waitForURL('**/maths-inverse-proportion-quiz.html');
 console.log('PASS inverse proportion three pages and 24 calculations',width);
 await page.goto('http://127.0.0.1:8765/maths-direct-proportion-quiz.html');
 await page.waitForSelector('#options .option');
 assert.equal(await page.locator('#percent').textContent(),'0 / 30');
 for(const kind of ['quiz','learn','simulator']){
 assert.equal(await page.locator('main h1').innerText(),'Direct Proportion');
 assert.equal(await page.locator('.topic-actions>a').count(),2);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 const cards=await page.locator('main section.hero,main section.quiz,main section.study-card').evaluateAll(xs=>xs.map(e=>getComputedStyle(e).padding));
 assert.ok(cards.every(x=>x==='12px'));
 if(kind==='simulator'){
 await page.locator('[data-mode="unit"]').click();
 for(const [q,v,t,a] of [[4,240,7,'₹420'],[3,45,5,'₹75'],[6,54,10,'₹90'],[2.5,10,3,'₹12']]){
 for(const [id,val] of [['qty',q],['total',v],['target',t]])await page.locator('#'+id).fill(String(val));
 assert.equal(await page.locator('#answer').textContent(),a);
 }
 await page.locator('#qty').fill('0');assert.equal(await page.locator('#answer').textContent(),'Check your values');
 await page.locator('[data-mode="equation"]').click();
 for(const [x,y,n,a] of [[4,20,7,35],[2,6,9,27],[2.5,10,3,12]]){
 for(const [id,val] of [['x1',x],['y1',y],['x2',n]])await page.locator('#'+id).fill(String(val));
 assert.equal(await page.locator('#answer').textContent(),'When x = '+n+', y = '+a);
 }
 await page.locator('#x1').fill('0');assert.equal(await page.locator('#answer').textContent(),'Check your values');
 await page.locator('[data-mode="unit"]').click();
 await page.locator('[data-q="3"]').click();assert.equal(await page.locator('#answer').textContent(),'₹75');
 console.log('PASS direct proportion both calculator modes, invalid inputs and preset',width);
 for(let n=0;n<=24;n++){await page.locator('#graph-x').fill(String(n));assert.equal(Number(await page.locator('#graph-y').textContent()),2*n);const p=await page.locator('#direct-point').evaluate(e=>[Number(e.getAttribute('cx')),Number(e.getAttribute('cy'))]);assert.ok(Math.abs(p[0]-(34+n*272/24))<1e-6&&Math.abs(p[1]-(146-2*n*128/48))<1e-6);}}
 await page.getByRole('link',{name:{quiz:'Learn',learn:'Simulator',simulator:'Quiz'}[kind],exact:true}).click();
 await page.waitForURL('**/maths-direct-proportion-'+{quiz:'learn',learn:'simulator',simulator:'quiz'}[kind]+'.html');
 }
 console.log('PASS direct proportion three pages and 25 graph calculations',width);
 await page.goto('http://127.0.0.1:8765/maths-scientific-notation-quiz.html');
 await page.waitForSelector('#options .option');assert.equal(await page.locator('#percent').textContent(),'0 / 30');
 for(const kind of ['quiz','learn','simulator']){
 assert.equal(await page.locator('main h1').innerText(),'Scientific Notation');assert.equal(await page.locator('.topic-actions>a').count(),2);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 if(kind==='learn'){await page.locator('#show').click();assert.ok(await page.locator('#answer').isVisible());}
 if(kind==='simulator'){
 for(const [x,y] of [['4500000','4.5 × 10⁶'],['0.00072','7.2 × 10⁻⁴'],['0.000000000001','1 × 10⁻¹²'],['5','5 × 10⁰'],['0','0']]){await page.locator('#number').fill(x);assert.equal(await page.locator('#standard').textContent(),y);}
 await page.locator('#number').fill('');assert.equal(await page.locator('#ordinary').textContent(),'Check your input');
 await page.locator('[data-mode="toOrdinary"]').click();await page.locator('#coefficient').fill('2');await page.locator('#power').fill('-30');assert.equal(Number(await page.locator('#ordinary').textContent()),2e-30);
 await page.locator('[data-mode="multiply"]').click();await page.locator('#c1').fill('5');await page.locator('#c2').fill('2');await page.locator('#p1').fill('-30');await page.locator('#p2').fill('-30');assert.equal(await page.locator('#standard').textContent(),'1 × 10⁻⁵⁹');
 }
 await page.getByRole('link',{name:{quiz:'Learn',learn:'Simulator',simulator:'Quiz'}[kind],exact:true}).click();
 }
 console.log('PASS scientific notation three pages and simulator',width);
 console.log('PASS',width);
 await page.close();
 }
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
