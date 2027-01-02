/* Run against the checkout using synthetic identities; no production requests. */
const {chromium}=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const server=http.createServer((req,res)=>{
 const pathname=new URL(req.url,'http://localhost').pathname;
 const file=path.resolve(root,'.'+pathname);
 if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.statusCode=404;return res.end('Not found')}
 const types={'.html':'text/html','.css':'text/css','.js':'application/javascript','.webp':'image/webp'};
 res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream');fs.createReadStream(file).pipe(res);
});
const authScript=`
const records={'skillup_communities/skillup-main/members/A':{user_id:'A',role:'member'},'skillup_community_moderators/B':{enabled:true,role:'mentor'},'skillup_study_config/live':{enabled:false}};
const current=sessionStorage.getItem('hub-test-user')||'A',listeners=[];
const auth={currentUser:current==='guest'?null:{uid:current},onAuthStateChanged(fn){listeners.push(fn);Promise.resolve().then(()=>fn(auth.currentUser));return ()=>{}}};
window.hubReads=[];window.switchHubUser=uid=>{sessionStorage.setItem('hub-test-user',uid||'guest');auth.currentUser=uid?{uid}:null;listeners.forEach(fn=>fn(auth.currentUser))};
window.SkillUpAuth={auth,configured:true,db:{doc(path){return {async get(opts){window.hubReads.push(path);if(opts.source!=='server')throw Error('Expected server read');await new Promise(r=>setTimeout(r,40));return {exists:Object.hasOwn(records,path),data:()=>records[path]}}}}},getProgress:async()=>[],saveProgress:async()=>{throw Error('Unexpected progress write')}};
`;
async function waitText(p,selector,value){await p.waitForFunction(({selector,value})=>document.querySelector(selector)?.textContent===value,{selector,value})}
async function noOverflow(p){let x=await p.evaluate(()=>({w:innerWidth,scroll:document.documentElement.scrollWidth}));assert.ok(x.scroll<=x.w+1,JSON.stringify(x))}
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({headless:true,...(process.env.PRAXIO_CHROMIUM?{executablePath:process.env.PRAXIO_CHROMIUM}:{}),args:['--no-sandbox']});
 try{
  const context=await browser.newContext({serviceWorkers:'block'});
  await context.route('**/*',r=>{let u=new URL(r.request().url());if(u.origin!==base)return r.abort();if(u.pathname==='/central-config.js')return r.fulfill({contentType:'application/javascript',body:''});if(u.pathname==='/central-auth.js')return r.fulfill({contentType:'application/javascript',body:authScript});return r.continue()});
  const p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
  for(const width of [320,360,390,768,1440]){
   await p.setViewportSize({width,height:900});
   await p.goto(base+'/daily-progress.html');await waitText(p,'#heading','Praxio Study Buddy');await p.locator('#pa-mistake-pending').waitFor({state:'visible'});
   const footer=p.locator('#skillup-footer-navigation');await footer.waitFor({state:'visible'});
   assert.deepEqual(await footer.locator('a span').allTextContents(),['Home','Learn','Study Buddy','Tests','Profile']);
   assert.equal(await footer.locator('[aria-current=page]').getAttribute('data-tab'),'buddy');
   assert.equal(await footer.locator('[data-tab=tests]').getAttribute('href'),'/take-a-test.html');
   await noOverflow(p);
   await p.locator('.workspace-tabs [data-progress-view=community]').click();
   await waitText(p,'#hub-membership','Member');await waitText(p,'#hub-mentor','Not approved');
   assert.equal(await p.locator('#hub-teacher').innerText(),'Service disabled');
   assert.equal(await p.locator('#hub-moderator-link').isVisible(),false);
   assert.equal(await p.locator('#hub-mentor-link').isVisible(),false);
   assert.equal(await p.locator('#study-buddy').isVisible(),false);
   assert.deepEqual(await p.evaluate(()=>window.hubReads),['skillup_communities/skillup-main/members/A','skillup_community_moderators/A','skillup_study_config/live']);
   assert.equal(await p.locator('.workspace-tabs [aria-current=page]').innerText(),'Community');await noOverflow(p);
   await p.locator('.workspace-tabs [data-progress-view=progress]').click();
   await waitText(p,'#heading','Daily Progress');assert.equal(await p.locator('.workspace-tabs [aria-current=page]').innerText(),'Progress');await noOverflow(p);
  }
  await p.goto(base+'/daily-progress.html?view=community');await waitText(p,'#hub-membership','Member');
  await p.evaluate(()=>window.switchHubUser('B'));await waitText(p,'#hub-mentor','Approved mentor');
  assert.equal(await p.locator('#hub-membership').innerText(),'Not joined');assert.equal(await p.locator('#hub-mentor-link').isVisible(),true);assert.equal(await p.locator('#hub-moderator-link').isVisible(),true);
  await p.evaluate(()=>{window.switchHubUser('B');window.switchHubUser('A')});await waitText(p,'#hub-membership','Member');assert.equal(await p.locator('#hub-mentor-link').isVisible(),false);
  await p.evaluate(()=>window.switchHubUser(null));await waitText(p,'#hub-membership','—');
  assert.equal(await p.locator('#hub-signin').isVisible(),true);assert.equal(await p.locator('#hub-moderator-link').isVisible(),false);
  await p.goto(base+'/progress.html');await p.waitForURL('**/daily-progress.html?view=study-buddy');await waitText(p,'#heading','Praxio Study Buddy');
  assert.deepEqual(errors,[]);await context.close();
  console.log('PASS: 5 responsive widths, Study Buddy center footer, community access portal, separate progress and account/role isolation, legacy redirect');
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
