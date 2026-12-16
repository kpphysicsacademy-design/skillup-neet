const {test,expect}=require('@playwright/test');
const fs=require('node:fs'),vm=require('node:vm');
const names=["wave-motion","transverse-waves","longitudinal-waves","wave-parameters","wavelength","wave-frequency","wave-speed","progressive-wave","wave-equation","phase-difference","superposition-principle","interference","standing-waves","nodes","antinodes","string-waves","speed-of-transverse-wave-on-string","sound-waves","beats","doppler-effect"];
for(const n of names)for(const width of [320,360,390,768,1440])for(const online of [false,true])test(n+' '+width+' '+(online?'MathJax':'fallback'),async({page})=>{
 const path='physics-'+n+'.html',bank=vm.runInNewContext('('+fs.readFileSync(path,'utf8').match(/const questions\s*=\s*(\[[\s\S]*?\])\s*;/)[1]+')');
 expect(bank.length).toBe(['nodes','antinodes'].includes(n)?15:30);
 await page.setViewportSize({width,height:900});
 await page.route('**/*',r=>{const h=new URL(r.request().url()).hostname;return h==='127.0.0.1'||(online&&h==='cdn.jsdelivr.net')?r.continue():r.abort()});
 if(online)await page.route('https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/**',r=>{const p=new URL(r.request().url()).pathname.split('/es5/')[1];return r.fulfill({path:'node_modules/mathjax-full/es5/'+p});});
 await page.route('**/central-auth.js',r=>r.fulfill({contentType:'application/javascript',body:'window.SkillUpAuth={requireAuth:async()=>{},auth:{currentUser:{uid:"unit12-test"},onAuthStateChanged(cb){queueMicrotask(()=>cb(this.currentUser))}}}'}));
 await page.goto('http://127.0.0.1:8000/'+path); await expect(page.locator('html')).toHaveAttribute('data-physics-quiz-ready','true');
 async function layout(){const b=page.locator('#moduleNav button');await expect(b).toHaveCount(2);await expect(b.locator('svg')).toHaveCount(2);const a=await b.nth(0).boundingBox(),c=await b.nth(1).boundingBox();expect(Math.abs(a.width-c.width)).toBeLessThan(2);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();}
 await layout();await expect(page.locator('#moduleTitle')).toContainText('1/3');
 await expect(page.locator('.option.selected,.option.correct,.option.wrong')).toHaveCount(0);
 await page.locator('#options button').nth(bank[0].a).click();await expect(page.locator('.option.selected')).toHaveCount(1);await page.locator('#check').click();await expect(page.locator('.option.correct')).toHaveCount(1);await page.locator('#continue').click();
 await page.locator('#options button').nth((bank[1].a+1)%4).click();await page.locator('#check').click();await expect(page.locator('.option.wrong')).toHaveCount(1);
 if(online)await page.waitForFunction(()=>window.MathJax?.version==='3.2.2'&&typeof window.MathJax?.tex2chtmlPromise==='function');
 await page.locator('#moduleNav button').filter({hasText:'Learn'}).click();await layout();await expect(page.locator('#moduleTitle')).toContainText('2/3');
 const formulas=page.locator('#learnPanel [data-tex]');expect(await formulas.count()).toBeGreaterThan(0);
 for(const f of await formulas.all()){if(online)await expect(f.locator('mjx-container')).toBeVisible({timeout:30000});else await expect(f.locator('.formula-fallback')).toBeVisible();}
 await page.locator('#moduleNav button').filter({hasText:'Simulator'}).click();await layout();await expect(page.locator('#moduleTitle')).toContainText('3/3');await expect(page.locator('#energyResults')).not.toBeEmpty();
 const sliders=page.locator('#simPanel input[type=range]');for(const slider of await sliders.all()){await slider.evaluate(e=>{e.value=e.max;e.dispatchEvent(new Event('input',{bubbles:true}))});await expect(page.locator('#energyResults')).not.toContainText(/NaN|Infinity|undefined/);}
 await page.locator('#energyReset').click();await expect(page.locator('#energyResults')).not.toContainText(/NaN|Infinity|undefined/);
 await page.locator('#moduleNav button').filter({hasText:'Practice'}).click();await layout();await expect(page.locator('.option.wrong')).toHaveCount(1);
 await page.reload();await expect(page.locator('html')).toHaveAttribute('data-physics-quiz-ready','true');await expect(page.locator('.option.wrong')).toHaveCount(1);await expect(page.locator('#xp')).toHaveText('10');
});
