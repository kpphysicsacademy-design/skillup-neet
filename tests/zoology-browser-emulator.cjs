const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch();try{
 for(const width of [320,360,390,768,1440]){
 const ctx=await browser.newContext({viewport:{width,height:900},serviceWorkers:'block'});
 await ctx.route('**/firebasejs/10.12.2/*',async route=>{const name=route.request().url().split('/').pop();await route.fulfill({path:require('node:path').join(process.cwd(),'node_modules/firebase',name),contentType:'application/javascript'});});
 await ctx.route('**/central-config.js*',route=>route.fulfill({contentType:'application/javascript',body:"window.SKILLUP_FIREBASE_CONFIG={apiKey:'demo-key',authDomain:'demo-skillup-zoology.firebaseapp.com',projectId:'demo-skillup-zoology'};firebase.initializeApp(window.SKILLUP_FIREBASE_CONFIG);firebase.auth().useEmulator('http://127.0.0.1:9099');firebase.firestore().useEmulator('127.0.0.1',8080);"}));
 await ctx.route(url=>url.hostname==='identitytoolkit.googleapis.com'||url.hostname==='securetoken.googleapis.com'||url.hostname==='firestore.googleapis.com',r=>r.abort());
 if(process.env.MATHS_NATIVE_AUTH!=='1') await ctx.route(url=>url.hostname==='127.0.0.1'&&url.port==='9099',async route=>{
   const response=await route.fetch({maxRedirects:0});
   await route.fulfill({response,headers:{...response.headers(),'access-control-allow-origin':'http://127.0.0.1:8765','access-control-allow-methods':'GET, POST, OPTIONS','access-control-allow-headers':route.request().headers()['access-control-request-headers']||'content-type, authorization'}}); 
 });
 const page=await ctx.newPage();

 const origin='http://127.0.0.1:8765';
 const email='zoology-'+width+'@example.test';
 const password='SyntheticPass123!';
 await page.goto(origin+'/tests/maths-auth-test-fixture.html');
 await page.waitForFunction(()=>window.SkillUpAuth?.auth);
 assert.equal(await page.evaluate(()=>SkillUpAuth.auth.app.options.projectId),'demo-skillup-zoology');
 assert.ok(await page.evaluate(()=>!!SkillUpAuth.auth.emulatorConfig));
 await page.evaluate(async ({email,password})=>{await SkillUpAuth.auth.createUserWithEmailAndPassword(email,password);},{email,password});
 await page.goto(origin+'/zoology-mcq.html?concept=What%20is%20Living%3F');
 await page.locator('.option').first().waitFor();
 assert.equal(await page.locator('.option').count(),4);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'viewport overflow '+width);
 const answer=async index=>{await page.locator('.option[data-original-index="'+index+'"]').click();await page.locator('#next').click();await page.locator('#next').click();};
 await answer(1);
 const before=await page.locator('#question').textContent();
 for(const id of ['quickLearn','cheatSheet']){
 assert.equal(await page.locator('#'+id).getAttribute('target'),'_blank');
 const [popup]=await Promise.all([ctx.waitForEvent('page'),page.locator('#'+id).click()]);
 await popup.waitForLoadState('domcontentloaded');
 assert.equal(new URL(popup.url()).searchParams.get('concept'),'What is Living?');
 await popup.close();
 assert.equal(await page.locator('#question').textContent(),before);
 }
 if(width===390){
 for(let i=1;i<30;i++)await answer(0);
 await page.getByText('Progress saved to your account.',{exact:true}).waitFor({timeout:30000});
 const owner=await page.evaluate(()=>SkillUpAuth.auth.currentUser.uid);
 const read=()=>page.evaluate(async()=>{const a=SkillUpAuth;const q=await a.db.collection('skillup_progress').where('user_id','==',a.auth.currentUser.uid).get({source:'server'});return q.docs.map(d=>({id:d.id,...d.data()})).find(d=>d.subject==='Zoology');});
 const prior=await read();assert.equal(prior.total_questions,30);assert.equal(prior.xp,prior.score*10);
 await page.locator('#retryWrong').click();
 for(let i=0;i<30;i++){await answer(0);if(await page.locator('#quiz').isHidden())break;}
 await page.getByText('Mistake practice only. Your full quiz record is unchanged.',{exact:true}).waitFor();
 assert.deepEqual(await read(),prior);
 await page.evaluate(async ({owner,prior})=>{await SkillUpZoologyProgress(prior.score,30,prior.percentage,owner,prior.quiz_finished_at);},{owner,prior});
 assert.deepEqual(await read(),prior);
 // Recover a pending full result from session storage after reload.
 await page.evaluate(({owner,prior})=>{sessionStorage.setItem('skillup.zoology.pending.v1:'+encodeURIComponent(owner)+':'+encodeURIComponent('What is Living?'),JSON.stringify({owner,score:prior.score,total:30,pct:prior.percentage,finishedAt:prior.quiz_finished_at}));},{owner,prior});
 await page.reload();
 await page.getByText('Unsaved result recovered. Retry saving with the same account.',{exact:true}).waitFor();
 await page.getByRole('button',{name:'Retry saving'}).click();
 await page.getByText('Progress saved to your account.',{exact:true}).waitFor();
 assert.deepEqual(await read(),prior);
 const denied=await page.evaluate(async ({email,password,id})=>{const a=SkillUpAuth;await a.auth.signOut();await a.auth.createUserWithEmailAndPassword('other-'+email,password);try{await a.db.collection('skillup_progress').doc(id).get({source:'server'});return false;}catch(e){return e.code==='permission-denied';}},{email,password,id:prior.id});
 assert.ok(denied,'cross-account read must be denied');
 assert.equal(await read(),undefined);
 }
 for(const [unit,file,global] of [['Ecology and Environment','biodiversity-patterns-question-bank.js','skillUpBiodiversityPatternsQuestions']]){
 const id='zoo-'+encodeURIComponent(unit)+'--Biodiversity';
 const url=origin+'/zoology-mcq.html?'+new URLSearchParams({concept:'Biodiversity',conceptId:id});
 const requested=[];
 const listener=req=>{if(req.url().includes('/question-banks/'))requested.push(new URL(req.url()).pathname);};
 page.on('request',listener);
 await page.goto(url);
 await page.locator('.option').first().waitFor();
 assert.equal(await page.locator('#counter').textContent(),'Question 1 of 30');
 assert.equal(await page.evaluate(g=>window[g].length,global),30);
 assert.ok(requested.length&&requested.every(p=>p.endsWith('/'+file)));
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 page.off('request',listener);
 }
 // The introductory Biodiversity route is restored and must load a distinct bank.
 const introId='zoo-'+encodeURIComponent('Diversity in Living World')+'--Biodiversity';
 await page.goto(origin+'/zoology-mcq.html?'+new URLSearchParams({concept:'Biodiversity',conceptId:introId}));
 await page.locator('.option').first().waitFor();
 assert.equal(await page.locator('#counter').textContent(),'Question 1 of 30');
 assert.equal(await page.evaluate(()=>window.skillUpBiodiversityQuestions.length),30);
 assert.equal(await page.evaluate(()=>typeof window.skillUpBiodiversityPatternsQuestions),'undefined');
 console.log('PASS restored introductory Biodiversity bank isolation',width);
 const cockroachBank='**/question-banks/cockroach-morphology-and-anatomy-question-bank.js*';
 await ctx.route(cockroachBank,r=>r.abort());
 const cockroachConcept='Cockroach: Morphology and Anatomy';
 const cockroachId='zoo-'+encodeURIComponent('Structural Organisation in Animals')+'--'+encodeURIComponent(cockroachConcept);
 await page.goto(origin+'/zoology-mcq.html?'+new URLSearchParams({concept:cockroachConcept,conceptId:cockroachId}));
 await page.locator('.option').first().waitFor();
 assert.equal(await page.locator('#counter').textContent(),'Question 1 of 30');
 assert.equal(await page.locator('#notice').isVisible(),false);
 for(const id of ['quickLearn','cheatSheet']){
 const href=await page.locator('#'+id).getAttribute('href');
 assert.equal(new URL(href,page.url()).searchParams.get('conceptId'),cockroachId);
 }
 await ctx.unroute(cockroachBank);
 console.log('PASS Cockroach blocked-bank fallback',width);
 for(const [concept,filename] of [["Diploblastic and Triploblastic Organisation","zoology-diploblastic-and-triploblastic-organisation.html"],["Coelom and Body Cavity","zoology-coelom-and-body-cavity.html"]]){
 const id='zoo-'+encodeURIComponent('Diversity in Living World')+'--'+encodeURIComponent(concept);
 const pattern='**/question-banks/**';
 await ctx.route(pattern,r=>r.abort());
 await page.goto(origin+'/zoology-mcq.html?'+new URLSearchParams({concept,conceptId:id}));
 await page.waitForURL('**/'+filename+'?*');
 await page.locator('.option').first().waitFor();
 assert.equal(await page.locator('#counter').textContent(),'Question 1 of 30');
 assert.equal(await page.locator('#notice').isVisible(),false);
 for(const link of ['quickLearn','cheatSheet'])assert.equal(new URL(await page.locator('#'+link).getAttribute('href'),page.url()).searchParams.get('conceptId'),id);
 if(width===390){
 const owner=await page.evaluate(()=>SkillUpAuth.auth.currentUser.uid);
 const readDedicated=()=>page.evaluate(async id=>{const a=SkillUpAuth;const q=await a.db.collection('skillup_progress').where('user_id','==',a.auth.currentUser.uid).get({source:'server'});return q.docs.map(d=>({id:d.id,...d.data()})).find(d=>d.subject==='Zoology'&&d.concept_id===id);},id);
 assert.equal(await readDedicated(),undefined);
 for(let i=0;i<30;i++)await answer(0);
 await page.getByText('Progress saved to your account.',{exact:true}).waitFor({timeout:30000});
 const saved=await readDedicated();assert.ok(saved);assert.equal(saved.user_id,owner);assert.equal(saved.concept_id,id);assert.equal(saved.total_questions,30);assert.equal(saved.xp,saved.score*10);
 await page.reload();await page.locator('.option').first().waitFor();assert.deepEqual(await readDedicated(),saved);
 console.log('PASS dedicated authenticated completion and persistence',concept,width);
 }
 await ctx.unroute(pattern);
 console.log('PASS dedicated inline quiz',concept,width);
 }
 console.log('PASS Zoology viewport and learning navigation',width);
 await ctx.close();
 }
 }finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
