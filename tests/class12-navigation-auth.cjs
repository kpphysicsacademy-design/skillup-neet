const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const manifest=[{"id":"class12-introduction-to-vectors-and-scalars","aliases":["vectors and scalars"]},{"id":"class12-dot-product-of-vectors","aliases":["dot product"]},{"id":"class12-area-under-simple-curves","aliases":["area under curves"]},{"id":"class12-rate-of-change-of-quantities","aliases":["rate of change","rate of change of quantities"]},{"id":"class12-areas-bounded-by-lines-and-parabolas","aliases":["areas bounded by lines and parabolas"]},{"id":"class12-magnitude-and-direction-of-vectors","aliases":["magnitude and direction"]},{"id":"class12-components-of-vectors","aliases":["components"]},{"id":"class12-projection-of-vectors","aliases":["projection"]}];
(async()=>{const browser=await chromium.launch();try{for(const {id,aliases} of manifest){const path='maths-'+id+'-class12-quiz.html',width=390,paths=manifest.map(x=>'maths-'+x.id+'-class12-quiz.html');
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

 const email='phase2-'+id+'-'+Date.now()+'@example.test',pass='SyntheticPass123!';await page.evaluate(async ({email,pass})=>{await SkillUpAuth.auth.createUserWithEmailAndPassword(email,pass)},{email,pass});
 const home=require('node:fs').readFileSync('maths-home.html','utf8');const urls=aliases.map(a=>{const row=home.split('\n').find(l=>l.includes('"'+a+'|||class 12 • ncert + iit jee main|||'));assert.ok(row,a);return JSON.parse(row.slice(row.indexOf(':')+1).trim().replace(/,$/,''))});assert.ok(urls.every(u=>u===urls[0]&&u.split('?')[0]===path));await page.goto('http://127.0.0.1:8765/'+urls[0]);await page.getByText('Signed in — full attempts can be saved.',{exact:true}).waitFor();await page.locator('#options .option').first().waitFor();
 const owner=await page.evaluate(()=>SkillUpAuth.auth.currentUser.uid);const read=()=>page.evaluate(async id=>(await SkillUpAuth.db.collection('skillup_progress').doc(SkillUpAuth.auth.currentUser.uid+'_Mathematics_'+id).get({source:'server'})).data(),id);
 const answer=async()=>{await page.locator('#options .option').first().click();await page.locator('#check').click();await page.locator('#next').click()};await answer();await page.reload();await page.waitForFunction(()=>document.querySelector('#numericProgress')?.textContent==='1 / 30');
 for(let i=1;i<30;i++)await answer();await page.getByText('Progress saved.',{exact:true}).waitFor({timeout:20000});const prior=await read();assert.equal(prior.total_questions,30);assert.equal(prior.xp,prior.score*10);
 await page.evaluate(async ({id,prior})=>{const a=SkillUpAuth;const row={subject:'Mathematics',topic:id,completed:true,score:prior.score,total_questions:30,percentage:prior.percentage,xp:prior.xp};const guard={owner:a.auth.currentUser.uid,finishedAt:prior.quiz_finished_at};await Promise.all([a.saveProgress(row,guard),a.saveProgress(row,guard)]);},{id,prior});assert.deepEqual(await read(),prior);
 await page.locator('#retryWrong').click();
 for(let i=0;i<30;i++){await answer();if(await page.locator('#quizQuestions').isHidden())break;}
 assert.ok(await page.locator('#completion').isVisible());assert.equal(await page.locator('#completionNote').textContent(),'Practice only — full quiz progress unchanged.');assert.deepEqual(await read(),prior,'Partial retry must not overwrite full result');
 await page.locator('#retryAll').click();await page.locator('#options .option').first().click();await page.locator('#check').click();await page.evaluate(async ({email,pass})=>{await SkillUpAuth.auth.signOut();await SkillUpAuth.auth.createUserWithEmailAndPassword('b-'+email,pass)},{email,pass});const empty=await page.evaluate(async()=>{const a=SkillUpAuth;return (await a.db.collection('skillup_progress').where('user_id','==',a.auth.currentUser.uid).get({source:'server'})).empty});assert.ok(empty,'New account must have no progress');const denied=await page.evaluate(async ({owner,id})=>{try{await SkillUpAuth.db.collection('skillup_progress').doc(owner+'_Mathematics_'+id).get({source:'server'});return false}catch(e){return e.code==='permission-denied'}},{owner,id});assert.ok(denied);await page.evaluate(async ({email,pass})=>{await SkillUpAuth.auth.signOut();await SkillUpAuth.auth.signInWithEmailAndPassword(email,pass)},{email,pass});assert.ok(await page.locator('#next').isDisabled());assert.deepEqual(await read(),prior);await page.goto('http://127.0.0.1:8765/'+(urls[1]||urls[0]));await page.getByText('Signed in — full attempts can be saved.',{exact:true}).waitFor();assert.deepEqual(await read(),prior,'Alias revisit must preserve progress');console.log('PASS authenticated refresh, completion, replay, A-B-A, alias revisit',id);await ctx.close();}}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});