'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const {chromium}=require('playwright');
const {summarize,milestoneDefinitions}=require('../assets/skillup-profile.js');
const base='http://127.0.0.1:8765/';
const stamp=new Date(2026,11,31,12).getTime(),prior=new Date(2026,11,30,12).getTime();
function fixtureRows(now,yesterday){
 const done={user_id:'learner-a',completed:true,total_questions:30};
 return [
  {...done,subject:'Mathematics',topic:'Fractions',score:8,quiz_finished_at:yesterday},
  {...done,subject:'maths',topic:'Fractions',score:12,quiz_finished_at:now},
  {user_id:'learner-a',subject:'physics',topic:'units_practice',quiz_state:{v:2,questionIds:[1,2,3,4,5,6,7],score:6,updatedAt:yesterday,index:6,completed:false}},
  {...done,subject:'chemistry',topic:'bonding',score:2,quiz_finished_at:now},
  {...done,subject:'Zoology',topic:'zoo-id',concept_id:'zoo-id',score:5,quiz_finished_at:now},
  {...done,subject:'TestCentre',topic:'test',score:80,total_questions:60,quiz_finished_at:now},
  {...done,subject:'Mathematics',topic:'invalid',score:99,quiz_finished_at:now},
  {...done,user_id:'learner-b',subject:'Zoology',topic:'other-topic',score:30,quiz_finished_at:now},
  {user_id:'learner-a'}
 ];
}
const summary=summarize(fixtureRows(stamp,prior),'learner-a',stamp);
assert.deepEqual({records:summary.records,topics:summary.topics,subjects:summary.subjectsCount,xp:summary.xp,streak:summary.streak,week:summary.weekCount},{records:7,topics:4,subjects:4,xp:250,streak:2,week:2});
assert.equal(summary.subjects.find(s=>s.key==='botany').topics,0);
assert.equal(summary.subjects.find(s=>s.key==='physics').xp,60);
assert.equal(milestoneDefinitions(summary).filter(m=>m.value>=m.target).length,2);
assert.equal(summarize(fixtureRows(stamp,prior),'learner-b',stamp).xp,300);
assert.equal(summarize(fixtureRows(stamp,prior),'unknown',stamp).xp,0);
assert.equal(summarize([{user_id:'learner-a',subject:'physics',topic:'untouched_practice',quiz_state:{v:2,questionIds:[1],score:0,updatedAt:stamp,index:0,completed:false}}],'learner-a',stamp).topics,0);
const rules=fs.readFileSync('firestore.rules','utf8');
for(const field of ['name','email','class_level','college','target'])assert.ok(rules.includes("'"+field+"'"));
const html=fs.readFileSync('profile.html','utf8');
assert.ok(html.includes('data-unit-design="profile"'));
const now=Date.now()-1000,d=new Date(now);d.setDate(d.getDate()-1);const rows=fixtureRows(now,d.getTime());
const fixture=`
const rows=${JSON.stringify(rows)};
const profiles={
 'learner-a':{name:'SkillUp Test Learner',display_name:'Legacy name',class_level:'Class 11',college:'Test School',target:'NEET'},
 'learner-b':{name:'Second Account',class_level:'Class 12',college:'Other School',target:'JEE'}
};
function createUser(uid){return {uid,email:uid+'@example.test',displayName:profiles[uid].name,metadata:{creationTime:'2025-01-01T12:00:00Z'},async updateProfile(v){this.displayName=v.displayName}}}
let listener,delay=false,delayed=[],progressFailure=false,saveFailure=false;
let user=createUser('learner-a');
const api=window.SkillUpAuth={
 configured:true,auth:{currentUser:user,onAuthStateChanged(fn){listener=fn;queueMicrotask(()=>fn(this.currentUser));}},
 requireAuth:async()=>({user:api.auth.currentUser}),
 getProfile:async uid=>{const value={...profiles[uid]};if(delay)return await new Promise(resolve=>delayed.push(()=>resolve(value)));return value;},
 getProgress:async()=>{if(progressFailure)throw Error('offline');if(delay)return await new Promise(resolve=>delayed.push(()=>resolve(rows)));return rows;},
 saveProfile:async value=>{window.lastPayload={...value};if(saveFailure)throw Error('denied');if(Object.keys(value).sort().join(',')!=='class_level,college,email,name,target')throw Error('rules');profiles[api.auth.currentUser.uid]={...profiles[api.auth.currentUser.uid],...value};return value;},
 signOut:async()=>{api.auth.currentUser=null;listener(null);}
};
window.fixtureDelay=()=>{delay=true;};
window.fixtureSwitch=()=>{delay=false;api.auth.currentUser=createUser('learner-b');listener(api.auth.currentUser);};
window.fixtureRelease=()=>{delayed.forEach(fn=>fn());delayed=[];};
window.fixtureProgressFailure=v=>progressFailure=v;
window.fixtureSaveFailure=v=>saveFailure=v;
`;
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
  for(const width of [320,360,390,768,1440]){
   const page=await browser.newPage({viewport:{width,height:900},serviceWorkers:'block'});
   try{
    await page.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
    await page.route('**/central-auth.js',r=>r.fulfill({contentType:'application/javascript',body:fixture}));
    await page.goto(base+'profile.html');
    await page.waitForSelector('#skillup-footer-navigation');
    await page.waitForFunction(()=>document.getElementById('savedXp').textContent==='250'&&document.getElementById('heroName').textContent==='SkillUp Test Learner');
    assert.equal(await page.locator('#heroName').textContent(),'SkillUp Test Learner');
    assert.equal(await page.locator('#viewClass').textContent(),'Class 11');
    assert.equal(await page.locator('#viewCollege').textContent(),'Test School');
    assert.equal(await page.locator('#viewTarget').textContent(),'NEET');
    assert.equal(await page.locator('#savedXp').textContent(),'250');
    assert.equal(await page.locator('#dayStreak').textContent(),'2');
    assert.equal(await page.locator('#topics').textContent(),'4');
    assert.equal(await page.locator('#subjectsCount').textContent(),'4');
    assert.equal(await page.locator('#records').textContent(),'7');
    assert.equal(await page.locator('#weekDays .profile-day').count(),7);
    assert.equal(await page.locator('#milestoneCount').textContent(),'2 / 4 earned');
    assert.equal(await page.locator('#milestones [data-earned=true]').count(),2);
    assert.deepEqual(await page.locator('#subjects a').evaluateAll(x=>x.map(a=>a.getAttribute('href'))),['/maths-home.html','/physics-home-fast.html?v=12','/chemistry-home.html','/botany-home.html','/zoology-home.html']);
    assert.deepEqual(await page.locator('.profile-account-links a').evaluateAll(x=>x.map(a=>a.getAttribute('href'))),['/privacy-policy.html','/site-map.html','/delete-account.html']);
    assert.equal(await page.locator('#skillup-footer-navigation .su-footer-tab').count(),5);
    assert.equal(await page.locator('#skillup-footer-navigation [aria-current=page]').innerText(),'Profile');
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'horizontal overflow at '+width);
    await page.getByRole('button',{name:'Edit profile',exact:true}).click();
    assert.ok(await page.locator('#editForm').isVisible());
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'form overflow at '+width);
    if(width===390){
     await page.getByLabel('Name',{exact:true}).fill('Revised Learner');
     await page.getByLabel('School / College',{exact:true}).fill('Updated School');
     await page.evaluate(()=>window.fixtureSaveFailure(true));
     await page.getByRole('button',{name:'Save changes'}).click();
     await page.waitForFunction(()=>document.getElementById('notice').textContent.includes('Unable to save'));
     assert.ok(await page.locator('#editForm').isVisible());
     await page.evaluate(()=>window.fixtureSaveFailure(false));
     await page.getByRole('button',{name:'Save changes'}).click();
     await page.waitForFunction(()=>document.getElementById('notice').textContent==='Profile details saved.');
     assert.equal(await page.locator('#heroName').textContent(),'Revised Learner');
     assert.deepEqual(await page.evaluate(()=>window.lastPayload),{name:'Revised Learner',email:'learner-a@example.test',class_level:'Class 11',college:'Updated School',target:'NEET'});
     assert.ok(await page.locator('#editForm').isHidden());
     await page.evaluate(()=>window.fixtureProgressFailure(true));
     await page.getByRole('button',{name:'Refresh profile and statistics'}).click();
     await page.waitForFunction(()=>document.getElementById('progressStatus').textContent.includes('Unable to load saved progress'));
     assert.equal(await page.locator('#savedXp').textContent(),'—');
     await page.evaluate(()=>window.fixtureProgressFailure(false));
     await page.getByRole('button',{name:'Refresh profile and statistics'}).click();
     await page.waitForFunction(()=>document.getElementById('savedXp').textContent==='250');
     await page.evaluate(()=>window.fixtureDelay());
     await page.getByRole('button',{name:'Refresh profile and statistics'}).click();
     await page.waitForFunction(()=>document.getElementById('refreshBtn').disabled);
     await page.evaluate(()=>window.fixtureSwitch());
     await page.waitForFunction(()=>document.getElementById('heroName').textContent==='Second Account'&&document.getElementById('savedXp').textContent==='300');
     await page.evaluate(()=>window.fixtureRelease());
     await page.waitForTimeout(150);
     assert.equal(await page.locator('#heroName').textContent(),'Second Account');
     assert.equal(await page.locator('#emailText').textContent(),'learner-b@example.test');
     assert.equal(await page.locator('#savedXp').textContent(),'300');
     assert.equal(await page.locator('#topics').textContent(),'1');
     assert.ok(!((await page.locator('main').innerText()).includes('Updated School')));
     await page.getByRole('button',{name:'Log out',exact:true}).click();
     await page.waitForURL('**/central-login.html');
    }else{
     await page.getByRole('button',{name:'Cancel',exact:true}).click();
     assert.ok(await page.locator('#editForm').isHidden());
     await page.evaluate(()=>window.scrollTo(0,9999));
     assert.ok(await page.evaluate(()=>Math.abs(document.querySelector('.profile-header').getBoundingClientRect().top)<=1),'sticky header');
    }
    console.log('PASS profile '+width+'px — owner-scoped saved stats, milestones, account controls and navigation');
   }finally{await page.close();}
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
