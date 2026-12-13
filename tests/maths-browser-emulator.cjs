const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const paths=['maths-large-numbers-quiz.html','maths-comparing-numbers-quiz.html','maths-solutions-of-equations-class9-quiz.html','maths-graph-linear-equation-class9-quiz.html','maths-complementary-events-class10-quiz.html','maths-similarity-criteria-class10-quiz.html','maths-inverse-proportion-quiz.html','maths-direct-proportion-quiz.html'];
(async()=>{const browser=await chromium.launch();try{
 for(const path of paths)for(const width of [320,360,390,768,1440]){
 const ctx=await browser.newContext({viewport:{width,height:900},serviceWorkers:'block'});
 await ctx.route('**/firebasejs/10.12.2/*',async route=>{const name=route.request().url().split('/').pop();await route.fulfill({path:require('node:path').join(process.cwd(),'node_modules/firebase',name),contentType:'application/javascript'});});
 await ctx.route('**/central-config.js*',route=>route.fulfill({contentType:'application/javascript',body:"window.SKILLUP_FIREBASE_CONFIG={apiKey:'demo-key',authDomain:'demo-skillup-maths.firebaseapp.com',projectId:'demo-skillup-maths'};firebase.initializeApp(window.SKILLUP_FIREBASE_CONFIG);firebase.auth().useEmulator('http://127.0.0.1:9099');firebase.firestore().useEmulator('127.0.0.1',8080);"}));
 await ctx.route(url=>url.hostname==='identitytoolkit.googleapis.com'||url.hostname==='securetoken.googleapis.com'||url.hostname==='firestore.googleapis.com',r=>r.abort());
 if(process.env.MATHS_NATIVE_AUTH!=='1') await ctx.route(url=>url.hostname==='127.0.0.1'&&url.port==='9099',async route=>{
   const response=await route.fetch({maxRedirects:0});
   await route.fulfill({response,headers:{...response.headers(),'access-control-allow-origin':'http://127.0.0.1:8765','access-control-allow-methods':'GET, POST, OPTIONS','access-control-allow-headers':route.request().headers()['access-control-request-headers']||'content-type, authorization'}}); 
 });
 const page=await ctx.newPage();
 if(process.env.MATHS_NATIVE_AUTH==='1'){
 const cdp=await ctx.newCDPSession(page);
 await cdp.send('Network.enable');
 const browserCDP=await browser.newBrowserCDPSession();
 const {targetInfo}=await cdp.send('Target.getTargetInfo');
 assert.ok(targetInfo.browserContextId,'isolated browser context required');
 await browserCDP.send('Browser.setPermission',{permission:{name:'local-network-access'},setting:'granted',origin:'http://127.0.0.1:8765',browserContextId:targetInfo.browserContextId});
 await browserCDP.detach();
 cdp.on('Network.loadingFailed',e=>console.error('Native transport diagnostic',JSON.stringify({errorText:e.errorText,blockedReason:e.blockedReason,corsErrorStatus:e.corsErrorStatus})));
 const response=await ctx.request.fetch('http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:signUp?key=demo-key',{method:'OPTIONS',headers:{Origin:'http://127.0.0.1:8765','Access-Control-Request-Method':'POST','Access-Control-Request-Headers':'content-type,x-client-version,x-firebase-gmpid'}});
 console.log('Native Auth preflight',response.status(),JSON.stringify(response.headers()));
 }
 page.on('requestfailed',r=>console.error('Browser request failed',r.url(),r.failure()?.errorText));
 page.on('pageerror',e=>console.error('Browser page error',e.message));
 await page.goto('http://127.0.0.1:8765/tests/maths-auth-test-fixture.html');
 await page.waitForFunction(()=>window.SkillUpAuth?.auth);
 assert.ok(await page.evaluate(()=>isSecureContext&&location.origin==='http://127.0.0.1:8765'));
 console.log('Auth fixture origin',await page.evaluate(()=>({origin:location.origin,secure:isSecureContext})));
 assert.equal(await page.evaluate(()=>SkillUpAuth.auth.app.options.projectId),'demo-skillup-maths');
 assert.ok(await page.evaluate(()=>!!SkillUpAuth.auth.emulatorConfig),'Auth emulator must be connected before sign-in');
 // Comparing Numbers retains its existing login gate; seed auth on same origin then reload.
 await page.evaluate(async email=>{await SkillUpAuth.auth.createUserWithEmailAndPassword(email,'SyntheticPass123!');},'math-'+(process.env.MATHS_NATIVE_AUTH==='1'?'native':'mediated')+'-'+width+'-'+paths.indexOf(path)+'@example.test');
 await page.goto('http://127.0.0.1:8765/'+path);
 await page.locator('.option').first().waitFor();
 assert.equal(await page.locator('.option').count(),4);
 assert.equal(await page.locator('#percent').textContent(),'0 / 30');
 assert.equal(await page.locator('.su-maths-standard-header').count(),0);
 const visual=await page.evaluate(()=>{const h=getComputedStyle(document.querySelector('.hero')),q=getComputedStyle(document.querySelector('.quiz'));return [h.backgroundColor,h.backgroundImage,parseFloat(q.paddingLeft)];});
 assert.equal(visual[0],'rgb(255, 255, 255)');assert.equal(visual[1],'none');assert.ok(visual[2]>=12);
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),path+' '+width+' overflow');
 await page.locator('.option').first().click();await page.locator('#check').click();await page.locator('#continue').click();
 if(['maths-inverse-proportion-quiz.html','maths-direct-proportion-quiz.html'].includes(path)){
 await page.getByRole('link',{name:'Learn',exact:true}).click();
 await page.getByRole('link',{name:'Simulator',exact:true}).click();
 await page.getByRole('link',{name:'Quiz',exact:true}).click();
 await page.waitForFunction(()=>document.querySelector('#percent')?.textContent==='1 / 30');
 await page.reload();
 await page.waitForFunction(()=>document.querySelector('#percent')?.textContent==='1 / 30');
 console.log('PASS proportion attempt navigation and refresh',path,width);
 }
 if(width===390){
 for(let i=1;i<30;i++){await page.locator('.option').first().click();await page.locator('#check').click();await page.locator('#continue').click();}
 await page.getByText('Progress saved.',{exact:true}).waitFor({timeout:20000});
 const topic=path.replace(/^maths-/,'').replace(/-quiz.html$/,'');
 const owner=await page.evaluate(()=>SkillUpAuth.auth.currentUser.uid);
  const read=async()=>{for(let attempt=0;attempt<2;attempt++){try{await page.waitForFunction(uid=>window.SkillUpAuth?.auth?.currentUser?.uid===uid,owner,{timeout:15000});assert.equal(new URL(page.url()).pathname,'/'+path,'Unexpected quiz navigation');return await page.evaluate(async ({topic,owner})=>{const a=SkillUpAuth;if(a.auth.currentUser?.uid!==owner)throw Error('Owner changed');return (await a.db.collection('skillup_progress').doc(owner+'_Mathematics_'+topic).get({source:'server'})).data();},{topic,owner});}catch(e){if(attempt!==0||!String(e).includes('Execution context was destroyed'))throw e;await page.waitForLoadState('domcontentloaded');}}};
 const prior=await read();assert.equal(prior.total_questions,30);assert.equal(prior.xp,prior.score*10);
 assert.ok(await page.locator('#retryWrong').isVisible(), 'Partial practice must be exercised');
 {
 await page.locator('#retryWrong').click();
 for(let i=0;i<30;i++){await page.locator('.option').first().click();await page.locator('#check').click();await page.locator('#continue').click();if(await page.locator('#quiz').isHidden())break;}
 await page.getByText('Practice only — full quiz progress unchanged.',{exact:true}).waitFor();
 assert.deepEqual(await read(),prior);
 // Replay the actual central transaction with identical and older completion timestamps.
 await page.evaluate(async ({topic,prior})=>{
 const a=SkillUpAuth;
 const row={subject:'Mathematics',topic,completed:true,score:prior.score,total_questions:prior.total_questions,percentage:prior.percentage,xp:prior.xp};
 const guard={owner:a.auth.currentUser.uid,finishedAt:prior.quiz_finished_at};
 await Promise.all([a.saveProgress(row,guard),a.saveProgress(row,guard)]);
 await a.saveProgress({...row,xp:9999},{...guard,finishedAt:guard.finishedAt-1});
 },{topic,prior});
 assert.deepEqual(await read(),prior,'Replay must not change saved progress');
 console.log('PASS duplicate result replay',path);
 const isolation=await page.evaluate(async ({topic,prior,email})=>{
 const a=SkillUpAuth;
 const owner=a.auth.currentUser.uid;
 const doc=uid=>a.db.collection('skillup_progress').doc(uid+'_Mathematics_'+topic);
 await a.auth.signOut();
 await a.auth.createUserWithEmailAndPassword(email,'SyntheticPass123!');
 const other=a.auth.currentUser.uid;
 const empty=(await a.db.collection('skillup_progress').where('user_id','==',other).get({source:'server'})).empty;
 let denied=false;
 try{await doc(owner).get();}catch(e){denied=e.code==='permission-denied';}
 const adapter=SkillUpMathsProgress.create(topic,a,sessionStorage);
 try{await adapter.complete(1,30);}finally{adapter.dispose();}
 const otherRow=(await doc(other).get({source:'server'})).data();
 await a.auth.signOut();
 await a.auth.signInWithEmailAndPassword(email.replace('isolation-',''),'SyntheticPass123!');
 return {distinct:owner!==other,empty,denied,otherScore:otherRow?.score,ownerRow:(await doc(owner).get({source:'server'})).data()};
 },{topic,prior,email:'isolation-math-'+(process.env.MATHS_NATIVE_AUTH==='1'?'native':'mediated')+'-'+width+'-'+paths.indexOf(path)+'@example.test'});
 assert.ok(isolation.distinct&&isolation.empty&&isolation.denied,'Cross-account read isolation failed');
 assert.equal(isolation.otherScore,1);
 assert.deepEqual(isolation.ownerRow,prior,'Account switch must preserve original result');
 console.log('PASS browser cross-account isolation',path);
 }
 }
 console.log('PASS',path,width);
 await ctx.close();
 }
 }finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
