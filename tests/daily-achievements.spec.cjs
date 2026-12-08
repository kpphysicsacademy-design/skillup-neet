const {test,expect}=require('@playwright/test');
for(const width of [320,360,390,768,1440])test('achievements '+width,async({page})=>{
 await page.setViewportSize({width,height:900});
 await page.route('**/*',async r=>{const u=new URL(r.request().url());if(u.origin!=='http://127.0.0.1:8765')return r.abort();if(u.pathname==='/central-auth.js')return r.fulfill({contentType:'application/javascript',body:`
 const now=Date.now(),day=86400000;
 const row=(exam,i,t)=>({exam,topic:exam+'-'+i,completed:true,test_date:'2020-01-0'+(i+1),quiz_finished_at:t,correct_answers:20,incorrect_answers:5,total_questions:60});
 const rows=[...Array.from({length:7},(_,i)=>row('NEET',i,now)),...Array.from({length:7},(_,i)=>row('JEE',i,now-i*day))];
 const auth={currentUser:null,onAuthStateChanged(fn){window.emitUser=(uid,stale=false)=>{const user=uid?{uid}:null;if(!stale)auth.currentUser=user;fn(user);};window.emitUser('a');}};
 window.SkillUpAuth={auth,getProgress:async()=>{const uid=auth.currentUser.uid;await new Promise(r=>setTimeout(r,30));return uid==='a'?rows:[];},saveProgress(){throw Error('Unexpected write');}};
 `});return r.continue();});
 await page.goto('http://127.0.0.1:8765/daily-progress.html?view=progress');
 const cards=page.locator('.achievement');await expect(cards).toHaveCount(6);
 const picker=page.getByLabel('Select exam');await picker.selectOption('NEET');
 await expect(page.locator('.achievement.earned')).toHaveCount(3);
 await expect(page.getByLabel('Consistent learner progress')).toHaveJSProperty('value',1);
 await expect(page.getByLabel('On a roll progress')).toHaveJSProperty('value',1);
 await picker.selectOption('JEE');await expect(page.locator('.achievement.earned')).toHaveCount(6);
 await expect(page.getByLabel('Week warrior progress')).toHaveJSProperty('value',7);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 await page.evaluate(()=>{window.emitUser('a');window.emitUser('b');window.emitUser('a',true);});
 await expect(cards).toHaveCount(6);await expect(page.locator('.achievement.earned')).toHaveCount(0);
 await expect(page.getByLabel('First step progress')).toHaveJSProperty('value',0);
 await page.evaluate(()=>window.emitUser(null));await expect(cards).toHaveCount(0);
 await expect(page.locator('#status')).toContainText('Sign in');
});
