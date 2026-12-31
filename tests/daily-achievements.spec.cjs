const {test,expect}=require('@playwright/test');
for(const width of [320,360,390,768,1440])test('legacy Daily Track achievements '+width,async({page})=>{
 await page.setViewportSize({width,height:900});
 await page.route('**/*',async r=>{const u=new URL(r.request().url());if(u.origin!=='http://127.0.0.1:8765')return r.abort();if(u.pathname==='/central-auth.js')return r.fulfill({contentType:'application/javascript',body:`
 const now=Date.now(),day=86400000;
 const row=(exam,i,t)=>({exam,topic:exam+'-'+i,completed:true,test_date:'2020-01-0'+(i+1),quiz_finished_at:t,correct_answers:20,incorrect_answers:5,total_questions:60});
 const colors=Array.from([[3,1],[1,3],[0,1],[0,0]],([c,w],i)=>({...row('NEET',i,now),correct_answers:c,incorrect_answers:w}));
 const rows=[...Array.from({length:7},(_,i)=>row('NEET',i,now)),...Array.from({length:7},(_,i)=>row('JEE',i,now-i*day))];
 const auth={currentUser:null,onAuthStateChanged(fn){window.emitUser=(uid,stale=false)=>{const user=uid?{uid}:null;if(!stale)auth.currentUser=user;fn(user);};window.emitUser('a');}};
 window.SkillUpAuth={auth,getProgress:async()=>{const uid=auth.currentUser.uid;await new Promise(r=>setTimeout(r,30));return uid==='a'?rows:uid==='colors'?colors:[];},saveProgress(){throw Error('Unexpected write');}};
 `});return r.continue();});
 await page.goto('http://127.0.0.1:8765/daily-progress.html?view=progress&legacy=1');
 const tab=name=>page.getByRole('button',{name,exact:true});
 await tab('NEET').click();await tab('Achievements').click();
 const cards=page.locator('.dt-achievement');await expect(cards).toHaveCount(6);
 await expect(page.locator('.dt-achievement.earned')).toHaveCount(3);
 await expect(page.getByLabel('Consistent learner progress')).toHaveJSProperty('value',1);
 await expect(page.getByLabel('On a roll progress')).toHaveJSProperty('value',1);
 await expect(page.locator('.dt-note.positive')).toContainText('Next goal:');
 expect(await page.locator('.dt-achievements').evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(' ').length)).toBe(width>=650?3:2);
 await tab('History').click();
 const table=page.getByRole('table',{name:'Saved daily test attempts'});
 await expect(table.getByRole('columnheader')).toHaveText(['Date','Marks','Accuracy']);
 await expect(table.locator('tbody tr')).toHaveCount(7);
 await expect(table.locator('tbody tr .dt-result.good')).toHaveCount(7);
 await expect(table.locator('tbody tr').first().locator('td')).toHaveText(['07 Jan 2020','75/240','80%']);
 expect(await table.evaluate(e=>e.scrollWidth<=e.clientWidth)).toBeTruthy();
 await tab('JEE').click();await tab('Achievements').click();
 await expect(page.locator('.dt-achievement.earned')).toHaveCount(6);await expect(page.locator('.dt-note.positive')).toHaveText('All six achievements earned!');
 await expect(page.getByLabel('Week warrior progress')).toHaveJSProperty('value',7);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 await page.evaluate(()=>window.emitUser('colors'));
 await tab('NEET').click();await tab('History').click();
 for(const [cls,value] of [['good','75%'],['practice','25%'],['low','0%'],['neutral','—']]){
   const result=table.locator('.dt-result.'+cls);await expect(result).toHaveCount(1);await expect(result).toHaveText(value);
 }
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 await page.evaluate(()=>{window.emitUser('a');window.emitUser('b');window.emitUser('a',true);});
 await tab('Achievements').click();await expect(cards).toHaveCount(6);await expect(page.locator('.dt-achievement.earned')).toHaveCount(0);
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
 const overflow=await frame.locator('html').evaluate(e=>({width:e.clientWidth,scroll:e.scrollWidth,culprits:[...document.body.querySelectorAll('*')].filter(n=>n.getBoundingClientRect().right>e.clientWidth+1&&getComputedStyle(n).position!=='fixed').slice(0,10).map(n=>n.tagName+'.'+n.className)}));expect(overflow.scroll,JSON.stringify(overflow)).toBeLessThanOrEqual(overflow.width+1);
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
