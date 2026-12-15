const {test,expect}=require('@playwright/test');

for(const width of [320,360,390,768,1440])test('kit monochrome computed styles '+width,async({page})=>{
 await page.setViewportSize({width,height:900});
 await page.route('**/*',route=>new URL(route.request().url()).hostname==='127.0.0.1'?route.continue():route.abort());
 await page.route('**/central-auth.js',route=>route.fulfill({contentType:'application/javascript',body:'window.SkillUpAuth={requireAuth:async()=>{},auth:{currentUser:{uid:"test-a"},onAuthStateChanged(cb){queueMicrotask(()=>cb(this.currentUser))}}}'}));
 await page.goto('http://127.0.0.1:8000/physics-kinetic-interpretation-of-temperature.html');
 await expect(page.locator('html')).toHaveAttribute('data-physics-quiz-ready','true');
 await page.waitForFunction(()=>['physics-duolingo-quiz.css','physics-design-system.css','skillup-design-system.css'].every(n=>Array.from(document.styleSheets).some(s=>s.href?.includes(n))));
 const bg=(sel,color)=>expect(page.locator(sel)).toHaveCSS('background-color',color);
 for(const sel of ['html','body','header','.nav','.xp','.streak','.back','.hero','#options button:first-child','.letter:first-child']){if(sel==='.letter:first-child'){await expect(page.locator('.letter').first()).toHaveCSS('background-color','rgb(255, 255, 255)');}else await bg(sel,'rgb(255, 255, 255)');}
 await bg('#check','rgb(238, 238, 238)');await bg('.track','rgb(232, 234, 237)');
 await page.locator('#options button').nth(1).click();await bg('#options button.selected','rgb(240, 240, 240)');await bg('#check','rgb(34, 34, 34)');await expect(page.locator('#check')).toHaveCSS('color','rgb(255, 255, 255)');
 await page.locator('#check').click();await bg('#options button.wrong','rgb(255, 240, 240)');await bg('#options button.correct','rgb(234, 248, 237)');
 await page.reload();await expect(page.locator('#options button.wrong')).toHaveCount(1);
 for(const module of ['Learn','Simulator','Practice']){await page.locator('#moduleNav button').filter({hasText:module}).click();await expect(page.locator('#moduleNav button')).toHaveCount(2);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();if(module==='Learn')await expect(page.locator('.kit-equation')).toBeVisible();}
});

for(const width of [320,360,390,768,1440])test('pig monochrome computed styles '+width,async({page})=>{
 await page.setViewportSize({width,height:900});
 await page.route('**/*',route=>new URL(route.request().url()).hostname==='127.0.0.1'?route.continue():route.abort());
 await page.route('**/central-auth.js',route=>route.fulfill({contentType:'application/javascript',body:'window.SkillUpAuth={requireAuth:async()=>{},auth:{currentUser:{uid:"test-a"},onAuthStateChanged(cb){queueMicrotask(()=>cb(this.currentUser))}}}'}));
 await page.goto('http://127.0.0.1:8000/physics-pressure-of-an-ideal-gas.html');
 await expect(page.locator('html')).toHaveAttribute('data-physics-quiz-ready','true');
 await page.waitForFunction(()=>['physics-duolingo-quiz.css','physics-design-system.css','skillup-design-system.css'].every(n=>Array.from(document.styleSheets).some(s=>s.href?.includes(n))));
 const bg=(sel,color)=>expect(page.locator(sel)).toHaveCSS('background-color',color);
 for(const sel of ['html','body','header','.nav','.xp','.streak','.back','.hero','#options button:first-child','.letter:first-child']){if(sel==='.letter:first-child'){await expect(page.locator('.letter').first()).toHaveCSS('background-color','rgb(255, 255, 255)');}else await bg(sel,'rgb(255, 255, 255)');}
 await bg('#check','rgb(238, 238, 238)');await bg('.track','rgb(232, 234, 237)');
 await page.locator('#options button').nth(1).click();await bg('#options button.selected','rgb(240, 240, 240)');await bg('#check','rgb(34, 34, 34)');await expect(page.locator('#check')).toHaveCSS('color','rgb(255, 255, 255)');
 await page.locator('#check').click();await bg('#options button.wrong','rgb(255, 240, 240)');await bg('#options button.correct','rgb(234, 248, 237)');
 await page.reload();await expect(page.locator('#options button.wrong')).toHaveCount(1);
 for(const module of ['Learn','Simulator','Practice']){await page.locator('#moduleNav button').filter({hasText:module}).click();await expect(page.locator('#moduleNav button')).toHaveCount(2);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();if(module==='Learn')await expect(page.locator('.pig-equation')).toBeVisible();}
});