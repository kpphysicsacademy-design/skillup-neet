/* Local isolated browser qualification. All records are synthetic; no Firebase network calls. */
const {chromium}=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const server=http.createServer((req,res)=>{
 const pathname=new URL(req.url,'http://localhost').pathname;
 const file=path.resolve(root,'.'+pathname);
 if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.statusCode=404;return res.end('Not found')}
 const types={'.html':'text/html','.css':'text/css','.js':'application/javascript','.webp':'image/webp'};
 res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream');fs.createReadStream(file).pipe(res);
});
const fakeAuth=`
 const a={uid:'synthetic-A'},b={uid:'synthetic-B'};
 const question={subject:'Physics',concept:'Bohr Energy Levels',concept_id:'physics:bohr-energy-levels',question:'Synthetic question A',selected:'A',correct:'B',options:['A','B','C','D']};
 const skip={subject:'Chemistry',concept:'Stoichiometry',question:'Synthetic question S',selected:null,correct:2,options:null};
 const other={...question,subject:'Chemistry',concept:'Other student concept',question:'Synthetic question B'};
 const attempt=(uid,ms)=>({user_id:uid,subject:'TestCentre',topic:'NEET-2027-01-02-'+uid,exam:'NEET',completed:true,correct_answers:3,incorrect_answers:1,skipped_answers:ms.length-1,mistake_review:ms,responses:ms.map(m=>({...m,outcome:m.selected==null?'skipped':'incorrect'}))});
 const records=[attempt(a.uid,[question,skip]),attempt(b.uid,[other])],listeners=[];
 const uid=sessionStorage.getItem('test-owner')||a.uid;
 const auth={currentUser:uid==='guest'?null:{uid},onAuthStateChanged(fn){listeners.push(fn);Promise.resolve().then(()=>fn(auth.currentUser));return ()=>{}}};
 window.switchSynthetic=uid=>{sessionStorage.setItem('test-owner',uid||'guest');auth.currentUser=uid?{uid}:null;listeners.forEach(fn=>fn(auth.currentUser))};
 const getCorrections=()=>JSON.parse(sessionStorage.getItem('synthetic-corrections')||'[]');
 window.SkillUpAuth={configured:true,auth,getProgress:async subject=>[...records,...getCorrections()].filter(r=>r.user_id===auth.currentUser?.uid&&(!subject||r.subject===subject)),
 saveProgress:async row=>{if(window.failCorrection)throw Error('Synthetic write failure');const uid=auth.currentUser?.uid;if(!uid)throw Error('Missing owner');const all=getCorrections();all.push({...row,user_id:uid});sessionStorage.setItem('synthetic-corrections',JSON.stringify(all))}};
`;
async function text(p,selector,expected){await p.waitForFunction(({selector,expected})=>document.querySelector(selector)?.textContent.includes(expected),{selector,expected})}
async function noOverflow(p){const x=await p.evaluate(()=>({viewport:innerWidth,page:document.documentElement.scrollWidth}));assert.ok(x.page<=x.viewport+1,JSON.stringify(x))}
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({headless:true,...(process.env.PRAXIO_CHROMIUM?{executablePath:process.env.PRAXIO_CHROMIUM}:{}),args:['--no-sandbox']});
 try{
  const context=await browser.newContext({serviceWorkers:'block'});
  await context.route('**/*',route=>{const u=new URL(route.request().url());if(u.origin!==base)return route.abort();if(u.pathname==='/central-config.js')return route.fulfill({contentType:'application/javascript',body:''});if(u.pathname==='/central-auth.js')return route.fulfill({contentType:'application/javascript',body:fakeAuth});return route.continue()});
  const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  for(const width of [320,360,390,768,1440]){
   await page.setViewportSize({width,height:900});await page.goto(base+'/daily-progress.html?view=study-buddy');
   await text(page,'#pa-mistake-pending','2');await text(page,'#pa-mistake-corrected','0');await noOverflow(page);
   assert.match(await page.locator('#pa-mistake-list').innerText(),/Bohr Energy Levels/);
   assert.doesNotMatch(await page.locator('#pa-mistake-list').innerText(),/Other student concept/);
  }
  await page.setViewportSize({width:360,height:900});
  await page.getByRole('button',{name:'Correct saved questions for Bohr Energy Levels'}).click();
  await page.getByText('Synthetic question A',{exact:true}).waitFor();await noOverflow(page);
  assert.equal(await page.locator('#content article').count(),1);
  assert.equal(await page.getByLabel('Filter mistakes by subject').inputValue(),'Physics');
  await page.getByRole('button',{name:'Retry question'}).click();
  assert.equal(await page.locator('.revision-right').isVisible(),false);
  await page.getByRole('button',{name:'A',exact:true}).click();await page.getByText('Not quite.',{exact:false}).waitFor();
  await page.evaluate(()=>window.failCorrection=true);await page.getByRole('button',{name:'B',exact:true}).click();await page.getByText('Correct answer, but the correction could not be saved.',{exact:false}).waitFor();
  await page.evaluate(()=>window.failCorrection=false);await page.getByRole('button',{name:'B',exact:true}).click();await page.getByText('Correction saved.',{exact:false}).waitFor();
  await page.getByRole('link',{name:'← Study Buddy'}).click();await text(page,'#pa-mistake-pending','1');await text(page,'#pa-mistake-corrected','1');
  await page.getByRole('button',{name:'Correct saved questions for Stoichiometry'}).click();
  await page.getByText('Synthetic question S',{exact:true}).waitFor();await page.getByRole('button',{name:'Retry question'}).click();await page.getByLabel('Retry answer').fill('2.0');await page.getByRole('button',{name:'Check answer'}).click();
  await page.getByText('Correction saved.',{exact:false}).waitFor();await page.getByRole('link',{name:'← Study Buddy'}).click();
  await text(page,'#pa-mistake-pending','0');await text(page,'#pa-mistake-corrected','2');
  await page.reload();await text(page,'#pa-mistake-corrected','2');
  await page.evaluate(()=>window.switchSynthetic('synthetic-B'));await text(page,'#pa-mistake-pending','1');await text(page,'#pa-mistake-list','Other student concept');assert.doesNotMatch(await page.locator('#pa-mistake-list').innerText(),/Bohr Energy Levels/);
  await page.evaluate(()=>window.switchSynthetic(null));await text(page,'#pa-mistake-pending','—');assert.equal(await page.locator('#pa-mistake-list').innerText(),'');
  assert.deepEqual(errors,[]);await context.close();console.log('PASS: 5 responsive widths, filtered notebook, incorrect answer, failed save, MCQ/numeric correction, dashboard reload, two-student and guest isolation');
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
