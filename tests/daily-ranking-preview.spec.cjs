const {test,expect}=require('@playwright/test');
for(const width of [320,360,390,768,1440])test('daily quiz without ranking preview '+width,async({page})=>{
 await page.setViewportSize({width,height:900});
 const requests=[];
 await page.route('**/*',async route=>{
 const url=new URL(route.request().url());requests.push(url.pathname);
 if(url.origin!=='http://127.0.0.1:8765')return route.abort();
 if(['/central-auth.js','/assets/daily-test.js','/shared-nav.js'].includes(url.pathname))return route.fulfill({contentType:'application/javascript',body:''});
 return route.continue();
 });
 await page.goto('http://127.0.0.1:8765/take-a-test.html');
 await expect(page.locator('.daily-ranking')).toHaveCount(0);
 await expect(page.getByRole('heading',{name:'Leaderboard'})).toHaveCount(0);
 await expect(page.locator('a.olympiad-link')).toHaveAttribute('href','maths-olympiad.html');
 await expect(page.locator('.test-aside > a.olympiad-link')).toHaveCount(1);
 await expect(page.locator('.test-setup > section[aria-labelledby="daily"]')).toHaveCount(1);
 await expect(page.locator('.test-setup > section[aria-labelledby="daily"]')).toBeVisible();
 await expect(page.locator('#daily')).toBeVisible();
 await expect(page.locator('input[name=exam]')).toHaveCount(2);
 expect(requests).not.toContain('/assets/daily-ranking-preview.js');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
