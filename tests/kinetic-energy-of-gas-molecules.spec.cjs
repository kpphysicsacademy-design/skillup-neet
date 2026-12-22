const {test,expect}=require('@playwright/test');
for(const width of [320,360,390,768,1440])test('kinetic energy '+width,async({page})=>{
 await page.setViewportSize({width,height:900});
 await page.route('**/*',r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.abort());
 await page.route('**/central-auth.js',r=>r.fulfill({contentType:'application/javascript',body:'window.SkillUpAuth={requireAuth:async()=>{},auth:{currentUser:{uid:"test-a"},onAuthStateChanged(cb){queueMicrotask(()=>cb(this.currentUser))}}}'}));
 await page.goto('http://127.0.0.1:8000/physics-kinetic-energy-of-gas-molecules.html');
 async function layout(){const b=page.locator('#moduleNav button');await expect(b).toHaveCount(2);const a=await b.nth(0).boundingBox(),c=await b.nth(1).boundingBox();expect(Math.abs(a.width-c.width)).toBeLessThan(2);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();}
 await layout();await expect(page.locator('#moduleTitle')).toContainText('1/3');
 await expect(page.locator('#options button')).toHaveCount(4);
 await page.locator('#options button').nth(0).click();await expect(page.locator('.option.selected')).toHaveCount(1);await page.locator('#check').click();await expect(page.locator('.option.correct')).toHaveCount(1);await expect(page.locator('#feedback')).toBeVisible();
 await page.locator('#moduleNav button').filter({hasText:'Learn'}).click();await layout();await expect(page.locator('#moduleTitle')).toContainText('2/3');await expect(page.locator('.formula').first()).toContainText('½mv²');
 await page.locator('#moduleNav button').filter({hasText:'Simulator'}).click();await layout();await expect(page.locator('#moduleTitle')).toContainText('3/3');
 for(const T of [100,300,1000])for(const M of [2,4,28,32]){await page.locator('#energyT').evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))},T);await page.locator('#energyM').selectOption(String(M));expect(await page.locator('#energyResults strong').allTextContents()).toEqual([T+' K',(1.5*1.380649e-23*T).toExponential(3)+' J',(1.5*8.314462618*T).toFixed(2)+' J/mol',Math.sqrt(3*8.314462618*T/(M/1000)).toFixed(2)+' m/s']);}
 await page.locator('#energyReset').click();await expect(page.locator('#energyT')).toHaveValue('300');await expect(page.locator('#energyM')).toHaveValue('28');
 await page.locator('#moduleNav button').filter({hasText:'Practice'}).click();await layout();await expect(page.locator('.option.correct')).toHaveCount(1);
});
const fs=require('node:fs');
const bank=JSON.parse(fs.readFileSync('physics-kinetic-energy-of-gas-molecules.html','utf8').match(/const questions\s*=\s*(\[[\s\S]*?\]);/)[1]);
for(const width of [320,360,390,768,1440])test('four answer states and MathJax '+width,async({page})=>{
 await page.setViewportSize({width,height:900});
 await page.route('**/*',r=>{const h=new URL(r.request().url()).hostname;return ['127.0.0.1','cdn.jsdelivr.net'].includes(h)?r.continue():r.abort()});
 await page.route('**/central-auth.js',r=>r.fulfill({contentType:'application/javascript',body:'window.SkillUpAuth={requireAuth:async()=>{},auth:{currentUser:{uid:"states"},onAuthStateChanged(cb){queueMicrotask(()=>cb(this.currentUser))}}}'}));
 await page.goto('http://127.0.0.1:8000/physics-kinetic-energy-of-gas-molecules.html');
 await expect(page.locator('html')).toHaveAttribute('data-physics-quiz-ready','true');
 await expect(page.locator('.option.selected,.option.correct,.option.wrong')).toHaveCount(0);
 await page.locator('#options button').nth(bank[0].a).click();await expect(page.locator('.option.selected')).toHaveCount(1);
 await page.locator('#check').click();await expect(page.locator('.option.correct')).toHaveCount(1);await expect(page.locator('#xp')).toHaveText('10');await page.locator('#continue').click();
 await page.locator('#options button').nth((bank[1].a+1)%4).click();await page.locator('#check').click();await expect(page.locator('.option.wrong')).toHaveCount(1);await expect(page.locator('.option.correct')).toHaveCount(1);await expect(page.locator('#xp')).toHaveText('10');
 await page.locator('#moduleNav button').filter({hasText:'Learn'}).click();await expect(page.locator('#learnPanel mjx-container').first()).toBeVisible({timeout:30000});
});

for(const width of [320,360,390,768,1440])test('white surface regression '+width,async({page})=>{
 await page.setViewportSize({width,height:900});
 await page.route('**/*',r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.abort());
 await page.route('**/central-auth.js',r=>r.fulfill({contentType:'application/javascript',body:'window.SkillUpAuth={requireAuth:async()=>{},auth:{currentUser:{uid:"white-test"},onAuthStateChanged(cb){queueMicrotask(()=>cb(this.currentUser))}}}'}));
 await page.goto('http://127.0.0.1:8000/physics-kinetic-energy-of-gas-molecules.html');
 for(const selector of ['body','header','.nav','.hero','.quiz','.back','.xp','.streak','#options button.option']){const el=page.locator(selector).first();await expect(el).toBeVisible();await expect(el).toHaveCSS('background-color','rgb(255, 255, 255)');}
 await expect(page.locator('.hero .track')).toHaveCSS('background-color','rgb(238, 238, 238)');
 await page.locator('#options button').first().click();await expect(page.locator('.option.selected')).toHaveCSS('background-color','rgb(238, 244, 250)');
});
