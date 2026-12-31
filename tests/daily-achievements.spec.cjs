const {test,expect}=require('@playwright/test');
for(const width of [320,360,390,768,1440])test('achievements '+width,async({page})=>{
 await page.setViewportSize({width,height:900});
 await page.route('**/*',async r=>{const u=new URL(r.request().url());if(u.origin!=='http://127.0.0.1:8765')return r.abort();if(u.pathname==='/central-auth.js')return r.fulfill({contentType:'application/javascript',body:`
 const now=Date.now(),day=86400000;
 const row=(exam,i,t)=>({exam,topic:exam+'-'+i,completed:true,test_date:'2020-01-0'+(i+1),quiz_finished_at:t,correct_answers:20,incorrect_answers:5,total_questions:60});
 const extra=(i,c,w)=>({...row('COLOUR',i,now),correct_answers:c,incorrect_answers:w});
 const rows=[extra(0,3,1),extra(1,1,3),extra(2,0,1),extra(3,0,0),...Array.from({length:7},(_,i)=>row('NEET',i,now)),...Array.from({length:7},(_,i)=>row('JEE',i,now-i*day))];
 const auth={currentUser:null,onAuthStateChanged(fn){window.emitUser=(uid,stale=false)=>{const user=uid?{uid}:null;if(!stale)auth.currentUser=user;fn(user);};window.emitUser('a');}};
 window.SkillUpAuth={auth,getProgress:async()=>{const uid=auth.currentUser.uid;await new Promise(r=>setTimeout(r,30));return uid==='a'?rows:[];},saveProgress(){throw Error('Unexpected write');}};
 `});return r.continue();});
 await page.goto('http://127.0.0.1:8765/daily-progress.html?view=progress&legacy=1');
 const cards=page.locator('.achievement');await expect(cards).toHaveCount(6);
 const picker=page.getByLabel('Select exam');await picker.selectOption('NEET');
 await expect(page.locator('.achievement.earned')).toHaveCount(3);
 await expect(page.getByLabel('Consistent learner progress')).toHaveJSProperty('value',1);
 await expect(page.getByLabel('On a roll progress')).toHaveJSProperty('value',1);
 await expect(page.locator('.next-goal')).toContainText('Next:');
 expect(await page.locator('.achievement-grid').evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(' ').length)).toBe(3);
 const history=page.locator('details').filter({has:page.getByText('Practice history',{exact:true})});
 await expect(history).toHaveJSProperty('open',false);
 await history.locator('summary').click();await expect(history).toHaveJSProperty('open',true);
 await expect(history.getByRole('heading',{name:'Daily performance history'})).toBeVisible();
 const table=history.getByRole('table',{name:'Exam History'});
 await expect(table.getByRole('columnheader')).toHaveText(['Date','Exam','Marks','Accuracy']);
 await expect(table.locator('tbody tr')).toHaveCount(7);
 await expect(table.locator('tbody tr.good')).toHaveCount(7);
 await expect(table.locator('tbody tr').first().locator('td')).toHaveText(['01 Jan 2020','NEET','75/240','80%']);
 expect(await table.evaluate(e=>e.scrollWidth<=e.clientWidth)).toBeTruthy();
 await history.locator('summary').click();
 await picker.selectOption('JEE');await expect(page.locator('.achievement.earned')).toHaveCount(6);await expect(page.locator('.next-goal')).toHaveText('All six achievements earned!');
 await expect(page.getByLabel('Week warrior progress')).toHaveJSProperty('value',7);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 await picker.selectOption('COLOUR');
 await history.locator('summary').click();
 for(const [cls,colour,value] of [['good','rgb(232, 247, 233)','75%'],['practice','rgb(255, 241, 214)','25%'],['low','rgb(254, 226, 226)','0%'],['unattempted','rgb(241, 245, 249)','—']]){
 const row=table.locator('tbody tr.'+cls);await expect(row).toHaveCount(1);await expect(row).toHaveCSS('background-color',colour);await expect(row.locator('td').last()).toHaveText(value);
 }
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 await page.evaluate(()=>{window.emitUser('a');window.emitUser('b');window.emitUser('a',true);});
 await expect(cards).toHaveCount(6);await expect(page.locator('.achievement.earned')).toHaveCount(0);
 await expect(page.getByLabel('First step progress')).toHaveJSProperty('value',0);
 await page.evaluate(()=>window.emitUser(null));await expect(cards).toHaveCount(0);
 await expect(page.locator('#status')).toContainText('Sign in');
});

for(const width of [320,390,768,1440])test('Study Buddy route '+width,async({page})=>{
 await page.setViewportSize({width,height:900});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/*',async r=>{
   const u=new URL(r.request().url());
   if(u.origin!=='http://127.0.0.1:8765')return r.abort();
   if(u.pathname==='/central-auth.js')return r.fulfill({contentType:'application/javascript',body:'window.SkillUpAuth={auth:{currentUser:{uid:"buddy-test"},onAuthStateChanged(cb){cb(this.currentUser)}}};'});
   return r.continue();
 });
 await page.goto('http://127.0.0.1:8765/daily-progress.html?view=progress');
 const frame=page.frameLocator('#study-buddy-frame');
 await expect(page.locator('#skillup-footer-navigation')).toBeVisible();
 await expect(frame.getByRole('heading',{name:'Find a Study Buddy'})).toBeVisible();
 expect(await frame.locator('html').evaluate(e=>e.scrollWidth<=e.clientWidth+1)).toBeTruthy();
 await frame.getByRole('button',{name:'Choose routine'}).first().click();
 await expect(frame.getByRole('dialog')).toBeVisible();
 await frame.getByRole('button',{name:'Create session'}).click();
 await expect(frame.locator('#activeSession')).toHaveText('NCERT Biology practice');
 await frame.getByRole('button',{name:'Start focus'}).click();
 await expect(frame.getByRole('button',{name:'Pause'})).toBeVisible();
 await frame.getByRole('button',{name:'Pause'}).click();
 await frame.getByRole('button',{name:'Reset',exact:true}).click();
 await expect(frame.locator('#timer')).toHaveText('25:00');
 await expect(frame.getByRole('link',{name:'Daily Track'})).toHaveAttribute('href','/daily-progress.html?view=progress&legacy=1');
 expect(errors).toEqual([]);
});
