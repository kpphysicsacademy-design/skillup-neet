const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const crypto=require('node:crypto');
const base='https://skillupedu.in/';
const sha=process.env.EXPECTED_RELEASE;
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
(async()=>{
 const browser=await chromium.launch();
 try{
 const release=await fetch(base+'release-version.json',{cache:'no-store'}).then(r=>r.json());
 assert.equal(release.commit,sha);
 for(const kind of ['quiz','learn','simulator']){
 const url=base+'maths-direct-proportion-'+kind+'.html';
 const responses=await Promise.all([url,url+'?release='+sha].map(u=>fetch(u,{headers:{'Cache-Control':'no-cache'}})));
 assert.ok(responses.every(r=>r.ok));
 const bodies=await Promise.all(responses.map(r=>r.text()));
 assert.equal(hash(bodies[0]),hash(bodies[1]));assert.ok(bodies[0].includes('direct-design-capa'));
 console.log('PASS live cache',kind);
 }
 for(const width of [320,360,390,768,1440]){
 const page=await browser.newPage({viewport:{width,height:900},serviceWorkers:'block'});
 // Read-only layout fixture: no real student credentials or Firebase requests.
 await page.route('**/*',r=>{const u=new URL(r.request().url());if(u.origin!==new URL(base).origin)return r.abort();if(u.pathname==='/central-auth.js')return r.fulfill({contentType:'application/javascript',body:'window.SkillUpAuth={requireAuth:async()=>({user:{uid:"layout-fixture"}})};'});return ['GET','HEAD'].includes(r.request().method())?r.continue():r.abort();});
 await page.goto(base+'maths-direct-proportion-quiz.html');
 for(const kind of ['quiz','learn','simulator']){
 await page.waitForURL('**/maths-direct-proportion-'+kind+'.html');
 assert.equal(await page.locator('main h1').innerText(),'Direct Proportion');
 assert.equal(await page.locator('header .brand').innerText(),'SkillUp Maths');
 assert.equal(await page.locator('header a.back').count(),1);
 const cards=await page.locator('main section.hero,main section.quiz,main section.study-card').evaluateAll(xs=>xs.map(e=>{const c=getComputedStyle(e);return [c.paddingTop,c.paddingRight,c.paddingBottom,c.paddingLeft,c.marginBottom]}));
 assert.ok(cards.length>=2);assert.ok(cards.every(c=>c.join(',')==='12px,12px,12px,12px,10px'));
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&['::before','::after'].every(p=>getComputedStyle(document.body,p).display==='none')));
 const nav=await page.locator('.topic-actions>a').evaluateAll(xs=>xs.map(e=>({w:e.getBoundingClientRect().width,y:e.getBoundingClientRect().y,h:e.getBoundingClientRect().height,bg:getComputedStyle(e).backgroundColor,weight:getComputedStyle(e).fontWeight})));
 assert.equal(nav.length,2);assert.ok(Math.abs(nav[0].w-nav[1].w)<1&&Math.abs(nav[0].y-nav[1].y)<1&&nav.every(x=>x.h>=44&&x.bg==='rgb(255, 255, 255)'&&x.weight==='800'));
 if(kind==='quiz'){await page.waitForSelector('#options .option');assert.equal(await page.locator('#percent').textContent(),'0 / 30');}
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
 console.log('PASS live',kind,width);
 }
 await page.waitForURL('**/maths-direct-proportion-quiz.html');await page.close();
 }
 assert.equal((await fetch(base+'release-version.json',{cache:'no-store'}).then(r=>r.json())).commit,sha);
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
