/* Browser qualification for the actual mentor script, isolated from production student data. */
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const assets=Object.fromEntries(['praxio-mentor','daily-topic-metadata','study-academic'].map(name=>['/assets/'+name+'.js',fs.readFileSync('assets/'+name+'.js','utf8')]));
const origin='https://skillupedu.in';
const position=async loc=>{const b=await loc.boundingBox();assert.ok(b,'element visible');return b};
const centre=b=>({x:b.x+b.width/2,y:b.y+b.height/2});
async function drag(page,session,from,to){
 if(session){
  await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[from]});
  for(let i=1;i<=8;i++)await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:from.x+(to.x-from.x)*i/8,y:from.y+(to.y-from.y)*i/8}]});
  await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 }else{await page.mouse.move(from.x,from.y);await page.mouse.down();await page.mouse.move(to.x,to.y,{steps:8});await page.mouse.up()}
}
function html(path){
 const heading=path.includes('speed')?'Speed · Learn':path.includes('home')?'Physics learning path':'Force · Learn';
 return `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><main><h1>${heading}</h1><p>Learning content</p><div style="height:1200px"></div></main>
 <script>
 window.SkillUpAuth={configured:true,auth:{currentUser:{uid:'student-a'},onAuthStateChanged(fn){queueMicrotask(()=>fn(this.currentUser));return ()=>{};}},async getProgress(){return [
 {user_id:'student-a',subject:'TestCentre',exam:'NEET',completed:true,correct_answers:10,incorrect_answers:10,quiz_finished_at:100,responses:[{subject:'Physics',concept:'Force',outcome:'incorrect'},{subject:'Physics',concept:'Speed',outcome:'skipped'}]},
 {user_id:'student-b',subject:'TestCentre',exam:'NEET',correct_answers:0,incorrect_answers:20,responses:[{subject:'Physics',concept:'PrivateOtherStudent',outcome:'incorrect'}]}
 ]}};
 </script><script defer src="/assets/praxio-mentor.js"></script>
 <script>setTimeout(()=>{const nav=document.createElement('nav');nav.id='skillup-footer-navigation';nav.style.cssText='position:fixed;bottom:0;left:0;right:0;height:60px;background:white';nav.textContent='Navigation';document.body.append(nav)},200)</script>`;
}
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
 for(const [width,height,touch] of [[320,568,true],[360,640,true],[390,844,true],[768,1024,true],[844,390,true],[1280,800,false]]){
  const context=await browser.newContext({viewport:{width,height},isMobile:touch,hasTouch:touch,serviceWorkers:'block'});
  await context.route('**/*',r=>{
   const url=new URL(r.request().url());
   if(url.origin!==origin)return r.abort();
   if(assets[url.pathname])return r.fulfill({contentType:'application/javascript; charset=utf-8',body:assets[url.pathname]});
   if(r.request().resourceType()==='document')return r.fulfill({contentType:'text/html; charset=utf-8',body:html(url.pathname)});
   return r.abort();
  });
  const page=await context.newPage();page.setDefaultTimeout(8000);page.on('pageerror',e=>console.log('PAGE ERROR',e.message));page.on('console',m=>{if(m.type()==='error')console.log('PAGE CONSOLE',m.text())});console.log('START',width,height);const session=touch?await context.newCDPSession(page):null;
  await page.goto(origin+'/physics-force-learn.html');
  const button=page.getByRole('button',{name:'Open Study Buddy academic guide'}),panel=page.getByRole('dialog',{name:'Study Buddy academic guide'}),head=page.locator('#praxio-mentor-host .head');
  await button.waitFor();await page.locator('#skillup-footer-navigation').waitFor();await page.waitForFunction(()=>document.querySelector('#praxio-mentor-host').getBoundingClientRect().bottom<=document.querySelector('#skillup-footer-navigation').getBoundingClientRect().top-7);
  const start=await position(button);
  await drag(page,session,centre(start),{x:25,y:36});
  await page.waitForFunction(()=>document.querySelector('#praxio-mentor-host').getBoundingClientRect().top<80);
  assert.ok(await panel.isHidden(),'drag must not open mentor');
  const saved=await position(button);assert.ok(saved.x>=7&&saved.y>=7&&saved.y<start.y-10);
  await page.reload();await button.waitFor();await page.locator('#skillup-footer-navigation').waitFor();
  await page.waitForFunction(()=>document.querySelector('#praxio-mentor-host').getBoundingClientRect().top<80);
  const restored=await position(button);assert.ok(Math.abs(saved.x-restored.x)<3&&Math.abs(saved.y-restored.y)<3,'saved position');
  if(touch)await button.tap();else await button.click();
  await panel.waitFor();try{await panel.getByText(/1 incorrect, 0 skipped recorded for this concept/).waitFor()}catch(e){console.log('PANEL TEXT',await panel.innerText());console.log('MODEL STATE',await page.evaluate(()=>({model:!!window.PraxioAcademicModel,metadata:!!window.PraxioDailyTopics,heading:document.querySelector('h1')?.textContent})));throw e}
  const contextCard=panel.locator('[data-mentor-context]');assert.match(await contextCard.innerText(),/Force/);assert.doesNotMatch(await panel.innerText(),/PrivateOtherStudent/);
  const opened=await position(panel),nav=await position(page.locator('#skillup-footer-navigation'));
  assert.ok(opened.x>=7&&opened.y>=7&&opened.x+opened.width<=width-7&&opened.y+opened.height<=nav.y-7,'panel within visible viewport');
  const header=await position(head);await drag(page,session,{x:header.x+Math.min(100,header.width/2),y:header.y+20},{x:width-40,y:height-90});
  const moved=await position(panel);assert.ok(moved.y>=opened.y+5||moved.x>=opened.x+5,'expanded panel moved');
  assert.ok(moved.y+moved.height<=nav.y-7,'dragged panel stays above footer');
  const body=panel.locator('.body');assert.ok(await body.evaluate(e=>e.scrollHeight>e.clientHeight),'long panel scrolls');
  const beforeScroll=await position(panel);await body.evaluate(e=>e.scrollTop=e.scrollHeight);assert.ok(await body.evaluate(e=>e.scrollTop)>0,'scrollable panel body');const afterScroll=await position(panel);assert.ok(Math.abs(beforeScroll.y-afterScroll.y)<2,'scroll must not drag panel');
  await panel.getByRole('button',{name:'Close Study Buddy'}).click();await button.waitFor();
  const prior=await position(button);
  await page.goto(origin+'/physics-speed-learn.html');await button.waitFor();await page.locator('#skillup-footer-navigation').waitFor();
  await page.waitForFunction(()=>document.querySelector('#praxio-mentor-host').getBoundingClientRect().bottom<=document.querySelector('#skillup-footer-navigation').getBoundingClientRect().top-7);
  const onSpeed=await position(button);assert.ok(Math.abs(prior.x-onSpeed.x)<4&&Math.abs(prior.y-onSpeed.y)<4,'position across pages');
  if(touch)await button.tap();else await button.click();
  await panel.getByText(/0 incorrect, 1 skipped recorded for this concept/).waitFor();assert.match(await panel.locator('[data-mentor-context]').innerText(),/Speed/);
  await panel.getByRole('button',{name:'Close Study Buddy'}).click();
  await page.setViewportSize({width:height,height:width});await page.waitForFunction(()=>{const b=document.querySelector('#praxio-mentor-host').getBoundingClientRect();return b.left>=7&&b.top>=7&&b.right<=innerWidth-7&&b.bottom<=innerHeight-7});
  await page.goto(origin+'/physics-force-practice.html');assert.equal(await page.locator('#praxio-mentor-host').count(),0,'no mentor during practice');
  console.log('PASS',width+'x'+height,touch?'touch':'mouse');await context.close();
 }
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
