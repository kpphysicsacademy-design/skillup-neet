const {test,expect}=require('@playwright/test');
const fs=require('node:fs');
for(const slug of ["wave-motion","transverse-waves","longitudinal-waves","wave-parameters","wavelength","wave-frequency","wave-speed","progressive-wave","wave-equation","phase-difference","superposition-principle","interference","standing-waves","nodes","antinodes","string-waves","speed-of-transverse-wave-on-string","sound-waves","beats","doppler-effect"]){const bank=new Function('return ('+fs.readFileSync('physics-'+slug+'.html','utf8').match(/const questions\s*=\s*(\[[\s\S]*?\])\s*;?\s*(?:const originalQuestions|let index)/)[1]+')')();
test(slug+' authenticated cloud recovery, isolation and complete practice',async({browser})=>{
 test.setTimeout(120000);
 const context=await browser.newContext();
 await context.route('**/*',async route=>{
 const u=new URL(route.request().url());
 if(u.hostname==='www.gstatic.com'&&/firebase-(app|auth|firestore)-compat.js$/.test(u.pathname)){const name=u.pathname.split('/').pop();return route.fulfill({contentType:'application/javascript',body:fs.readFileSync('node_modules/firebase/'+name,'utf8')});}
 if(u.hostname==='127.0.0.1'||u.hostname==='localhost'){
 if(u.pathname==='/central-config.js')return route.fulfill({contentType:'application/javascript',body:''});
 if(u.pathname==='/central-auth.js')return route.fulfill({contentType:'application/javascript',body:`firebase.initializeApp({projectId:'demo-pig',apiKey:'demo-key',authDomain:'demo-pig.firebaseapp.com'});const auth=firebase.auth(),db=firebase.firestore();auth.useEmulator('http://127.0.0.1:9099');db.useEmulator('127.0.0.1',8080);window.SkillUpAuth={auth,db,requireAuth:async()=>{}};`});
 return route.continue();}
 return route.abort();
 });
 const page=await context.newPage(),url='http://127.0.0.1:8000/physics-'+slug+'.html';
 await page.goto(url);await page.waitForFunction(()=>window.SkillUpAuth && !SkillUpAuth.auth.currentUser);await Promise.all([page.waitForEvent('framenavigated',{predicate:f=>f===page.mainFrame()}),page.evaluate(()=>{void SkillUpAuth.auth.signInAnonymously()})]);await page.waitForLoadState('load');await page.waitForFunction(()=>window.SkillUpAuth?.auth.currentUser);
 const ready=()=>expect(page.locator('html')).toHaveAttribute('data-physics-quiz-ready','true');await ready();
 const uid=await page.evaluate(()=>SkillUpAuth.auth.currentUser.uid);
 const doc=uid+'_physics_'+slug.replace(/-/g,'_')+'_practice';
 const cloud=()=>page.evaluate(async id=>(await SkillUpAuth.db.collection('skillup_progress').doc(id).get({source:'server'})).data()?.quiz_state,doc);
 await page.locator('#options button').nth(bank[0].a).click();await page.locator('#check').click();
 await expect.poll(async()=>{try{return (await cloud())?.score}catch{return null}}).toBe(1);
 await page.evaluate(({uid,slug})=>localStorage.removeItem('skillup-physics-'+slug+'-quiz-v2:'+encodeURIComponent(uid)),{uid,slug});await page.reload();await ready();
 await expect(page.locator('#xp')).toHaveText('10');await expect(page.locator('#options .correct')).toHaveCount(1);
 await page.locator('#check').evaluate(e=>e.click());await expect(page.locator('#xp')).toHaveText('10');
 await page.locator('#continue').click();
 for(let i=1;i<bank.length;i++){await page.locator('#options button').nth(bank[i].a).click();await page.locator('#check').click();await page.locator('#continue').click();}
 await expect(page.locator('#finishSlot .score')).toHaveText(`${bank.length} / ${bank.length}`);
 await expect.poll(async()=> (await cloud())?.index).toBe(bank.length);
 await expect.poll(()=>page.evaluate(({uid,slug})=>JSON.parse(localStorage.getItem('skillup-physics-'+slug+'-pages-v2:'+encodeURIComponent(uid)))?.practice,{uid,slug})).toBe(true);
 await page.reload();await ready();await expect(page.locator('#finishSlot .score')).toHaveText(`${bank.length} / ${bank.length}`);await expect(page.locator('#xp')).toHaveText(String(bank.length*10));
 await Promise.all([page.waitForEvent('framenavigated',{predicate:f=>f===page.mainFrame()}),page.evaluate(()=>{void SkillUpAuth.auth.signOut()})]);await page.waitForLoadState('load');await page.waitForFunction(()=>window.SkillUpAuth && !SkillUpAuth.auth.currentUser);await Promise.all([page.waitForEvent('framenavigated',{predicate:f=>f===page.mainFrame()}),page.evaluate(()=>{void SkillUpAuth.auth.signInAnonymously()})]);await page.waitForLoadState('load');await ready();
 expect(await page.evaluate(()=>SkillUpAuth.auth.currentUser.uid)).not.toBe(uid);await expect(page.locator('#xp')).toHaveText('0');await expect(page.locator('#progressText')).toHaveText(`Question 1 of ${bank.length}`);
 expect(await page.evaluate(async id=>{try{await SkillUpAuth.db.collection('skillup_progress').doc(id).get({source:'server'});return 'allowed'}catch(e){return e.code}},doc)).toBe('permission-denied');
 await context.close();
});
}