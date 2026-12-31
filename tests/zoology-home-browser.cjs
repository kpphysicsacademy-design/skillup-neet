'use strict';
const {chromium}=require('playwright');
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const base='http://127.0.0.1:8765/';
const src=fs.readFileSync('zoology-home.html','utf8');
const units=vm.runInNewContext(src.match(/var units=([\s\S]*?);\s*var a=/)[1]);
const entries=Array.from(units).flatMap(([unit,topics],i)=>Array.from(topics).map(([concept])=>({u:i+1,unit,concept,id:'zoo-'+encodeURIComponent(unit)+'--'+encodeURIComponent(concept)})));
const expected=entries.map(x=>'zoology-mcq.html?concept='+encodeURIComponent(x.concept)+'&conceptId='+encodeURIComponent(x.id));
assert.equal(entries.length,282);
assert.equal(new Set(entries.map(x=>x.id)).size,282);
const manifest=JSON.parse(fs.readFileSync('assets/zoology-cheat-route.js','utf8').match(/const curriculum = (\[.*?\]);/s)[1]);
assert.deepEqual(JSON.parse(JSON.stringify(units.map(([u,ts])=>[u,ts.map(t=>t[0])]))),manifest);
const firstBio=entries.find(x=>x.concept==='Biodiversity'&&x.u===1),secondBio=entries.find(x=>x.concept==='Biodiversity'&&x.u===14);
const fixtureUser={uid:'zoo-layout-fixture'};
const completed={user_id:fixtureUser.uid,subject:'Zoology',completed:true,total_questions:30};
const rows=[
 {...completed,concept_id:firstBio.id,score:1,quiz_finished_at:1},
 {...completed,topic:'Biodiversity',score:2,quiz_finished_at:2},
 {...completed,concept_id:firstBio.id,score:4,quiz_finished_at:3},
 {...completed,concept_id:secondBio.id,score:3,quiz_finished_at:4},
 {...completed,user_id:'another-user',concept_id:secondBio.id,score:30,quiz_finished_at:5},
 {...completed,subject:'Physics',concept_id:firstBio.id,score:30,quiz_finished_at:6},
 {...completed,completed:false,concept_id:secondBio.id,score:30,quiz_finished_at:7},
 {...completed,total_questions:99,concept_id:secondBio.id,score:99,quiz_finished_at:8}
];
const authFixture='const user='+JSON.stringify(fixtureUser)+';const rows='+JSON.stringify(rows)+';let listener;window.SkillUpAuth={auth:{currentUser:user,onAuthStateChanged(fn){listener=fn;queueMicrotask(()=>fn(user));}},getProgress:async()=>rows,requireAuth:async href=>{window.authRequest=href;return {user};}};window.testSignOut=()=>{window.SkillUpAuth.auth.currentUser=null;listener(null);};';
(async()=>{
 const browser=await chromium.launch();
 try{
  for(const width of [320,360,390,768,1440]){
   const page=await browser.newPage({viewport:{width,height:850},serviceWorkers:'block'});
   await page.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
   await page.route('**/central-auth.js',r=>r.fulfill({contentType:'application/javascript',body:authFixture}));
   await page.goto(base+'zoology-home.html');
   await page.waitForSelector('#skillup-footer-navigation');
   await page.locator('#zoology-path-xp[data-status="ready"]').waitFor();
   assert.equal(await page.locator('#zoology-path-xp-value').textContent(),'70','latest valid owner-scoped score for each canonical ID');
   assert.equal(await page.locator('#zooUnitCount').textContent(),'14');
   assert.equal(await page.locator('#zooConceptCount').textContent(),'282');
   assert.equal(await page.locator('.unit').count(),14);
   assert.equal(await page.locator('.unit[open]').count(),1);
   assert.equal(await page.locator('#unitPicker option').count(),15);
   assert.deepEqual(await page.locator('.concept-card-link').evaluateAll(xs=>xs.map(x=>x.getAttribute('href'))),expected);
   assert.equal(await page.locator('.concept-card-link').first().evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(255, 255, 255)');
   const checkHeader=()=>page.evaluate(()=>{
     const h=document.querySelector('.su-subject-header').getBoundingClientRect();
     const parts=['.su-subject-brand','#zoology-path-xp','.home-menu-toggle'].map(s=>document.querySelector(s).getBoundingClientRect());
     return Math.abs(h.top)<=1&&parts.every(r=>r.left>=0&&r.right<=innerWidth+1&&Math.abs((r.top+r.bottom)/2-(h.top+h.bottom)/2)<=2)&&parts.every((r,i)=>!i||r.left>=parts[i-1].right-1);
   });
   assert.ok(await checkHeader(),'brand, XP, menu share the sticky header row');
   assert.equal(await page.locator('#skillup-footer-navigation .su-footer-tab').count(),5);
   assert.equal(await page.locator('#skillup-footer-navigation [aria-current=page]').innerText(),'Learn');
   assert.deepEqual(await page.locator('#home-menu-panel a').evaluateAll(xs=>xs.map(x=>x.getAttribute('href'))),['physics-home.html','chemistry-home.html','botany-home.html','zoology-home.html','maths-home.html','profile.html','plan-upgrade.html','community.html']);
   await page.getByRole('button',{name:'Subject menu'}).click();
   assert.ok(await page.locator('#home-menu-panel').isVisible());
   await page.keyboard.press('Escape');
   assert.ok(await page.locator('#home-menu-panel').isHidden());
   await page.evaluate(()=>window.scrollTo(0,900));
   await page.waitForFunction(()=>scrollY>200);
   assert.ok(await checkHeader());
   await page.evaluate(()=>window.testSignOut());
   assert.equal(await page.locator('#zoology-path-xp-value').textContent(),'—');
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await page.getByRole('button',{name:'Expand all',exact:true}).click();
   assert.equal(await page.locator('.unit[open]').count(),14);
   await page.getByRole('button',{name:'Collapse all',exact:true}).click();
   assert.equal(await page.locator('.unit[open]').count(),0);
   await page.locator('#unit-1 summary').focus();
   await page.keyboard.press('Enter');
   assert.equal(await page.locator('.unit[open]').count(),1);
   await page.getByLabel('Search concepts or units').fill('Darwins natural selection');
   assert.equal(await page.locator('.concept-card-link').count(),1);
   assert.equal(await page.locator('.unit[open]').count(),1);
   await page.getByLabel('Search concepts or units').fill('Ascariasis');
   assert.equal(await page.locator('.concept-card-link').count(),1);
   assert.equal(await page.locator('.concept-card-link').getAttribute('href'),expected[entries.findIndex(x=>x.concept==='Ascariasis')]);
   await page.getByLabel('Search concepts or units').fill('zzzz-no-topic');
   assert.ok(await page.locator('#empty').isVisible());
   assert.ok(await page.locator('#toggleUnits').isDisabled());
   await page.getByRole('button',{name:'Reset',exact:true}).click();
   assert.equal(await page.locator('.concept-card-link').count(),282);
   await page.getByLabel('Unit',{exact:true}).selectOption('14');
   assert.equal(await page.locator('.concept-card-link').count(),24);
   assert.equal(await page.locator('#unit-14[open]').count(),1);
   await page.getByLabel('Search concepts or units').fill('Biodiversity');
   assert.equal(await page.getByRole('link',{name:'Open Biodiversity in Ecology and Environment',exact:true}).count(),1);
   assert.equal(await page.getByRole('link',{name:'Open Biodiversity in Diversity in Living World',exact:true}).count(),0);
   await page.getByLabel('Search concepts or units').fill('');
   await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));
   const last=await page.locator('.concept-card-link').last().boundingBox(),footer=await page.locator('#skillup-footer-navigation').boundingBox();
   assert.ok(last.y+last.height<=footer.y,'last topic visible above footer');
   await page.goto(base+'zoology-home.html?v=existing&resumeId='+encodeURIComponent(secondBio.id)+'&resumeConcept=Biodiversity');
   const highlight=page.locator('a.resume-highlight');
   await highlight.waitFor();
   assert.equal(await highlight.getAttribute('href'),expected[entries.indexOf(secondBio)]);
   assert.equal(await page.locator('#unit-14[open]').count(),1);
   assert.equal(new URL(page.url()).searchParams.get('v'),'existing');
   if(width===390){
     await page.goto(base+'zoology-home.html?resumeConcept=Biodiversity');
     await page.locator('a.resume-highlight').waitFor();
     assert.equal(await page.locator('a.resume-highlight').getAttribute('href'),expected[entries.indexOf(firstBio)]);
     assert.equal(await page.locator('#unit-1[open]').count(),1);
     await page.goto(base+'zoology-home.html?conceptId='+encodeURIComponent(secondBio.id));
     await page.locator('a.resume-highlight').waitFor();
     assert.equal(await page.locator('a.resume-highlight').getAttribute('href'),expected[entries.indexOf(secondBio)]);
   }
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   console.log(width+'px: 282 preserved Zoology routes, 14 units, owner XP, menu, search, footer, keyboard and duplicate-title resume passed');
   await page.close();
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
