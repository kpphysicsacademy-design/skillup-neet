const {test,expect}=require('@playwright/test');
for(const width of [320,360,390,768,1440])test('ranking preview '+width,async({page})=>{
 await page.setViewportSize({width,height:900});
 const external=[];
 await page.route('**/*',async route=>{
 const url=new URL(route.request().url());
 if(url.origin!=='http://127.0.0.1:8765'){external.push(url.href);return route.abort();}
 if(url.pathname==='/central-auth.js')return route.fulfill({contentType:'application/javascript',body:"window.SkillUpAuth={auth:{currentUser:null,onAuthStateChanged(fn){window.emitRankingUser=u=>{this.currentUser=u;fn(u)};fn(null)}}};"});
 if(['/assets/daily-test.js','/shared-nav.js'].includes(url.pathname))return route.fulfill({contentType:'application/javascript',body:''});
 return route.continue();
 });
 await page.goto('http://127.0.0.1:8765/take-a-test.html');
 const ranking=page.locator('.daily-ranking');
 await expect(ranking).toBeVisible();
 await expect(page.locator('#ranking-auth')).toContainText('Sign in');
 await page.evaluate(()=>window.emitRankingUser({uid:'first'}));
 await expect(page.locator('#ranking-auth')).toContainText('Signed in');
 for(const period of ['Weekly','Monthly','Daily']){
 const b=ranking.getByRole('button',{name:period,exact:true});await b.focus();await page.keyboard.press('Enter');
 await expect(b).toHaveAttribute('aria-pressed','true');await expect(page.locator('#ranking-period')).toContainText(period);
 }
 await page.evaluate(()=>{window.emitRankingUser(null);window.emitRankingUser({uid:'second'});});
 await expect(page.locator('#ranking-auth')).toContainText('Signed in');
 await page.evaluate(()=>window.emitRankingUser(null));
 await expect(page.locator('#ranking-auth')).toContainText('Sign in');
 await expect(ranking.locator('.ranking-summary strong')).toHaveText(['—','—']);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 await expect(page.locator('a.olympiad-link')).toHaveAttribute('href','maths-olympiad.html');
 await page.evaluate(()=>document.getElementById('examPanel').hidden=false);
 await expect(ranking).toBeHidden();
 expect(external.filter(u=>/firestore\.googleapis|identitytoolkit\.googleapis/.test(u))).toEqual([]);
});
