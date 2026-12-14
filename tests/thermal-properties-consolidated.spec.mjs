import {test,expect} from '@playwright/test';
const names=["temperature","thermal-equilibrium","zeroth-law","heat","specific-heat-capacity","molar-heat-capacity","calorimetry","latent-heat","change-of-state","thermal-expansion","linear-expansion","area-expansion","volume-expansion","anomalous-expansion-of-water","conduction","convection","radiation","newtons-law-of-cooling","heat-transfer"];
test.describe.configure({mode:'parallel'});
test.use({trace:'retain-on-failure',screenshot:'only-on-failure'});
test.beforeEach(async({page})=>{await page.route('**/central-auth.js*',r=>r.fulfill({contentType:'application/javascript',body:'window.SkillUpAuth={requireAuth:async()=>true};'}));});
const widths=[320,360,390,768,1440];
const root=process.env.UNIT9_BASE_URL||'http://127.0.0.1:8765';
for(const name of names)for(const width of widths)for(const mode of ['practice','learn','sim'])test(name+' '+width+' '+mode,async({page})=>{
 await page.setViewportSize({width,height:900});
 const response=await page.goto(root+'/physics-'+name+'.html',{waitUntil:'domcontentloaded'});
 expect(response.status()).toBe(200);
 if(mode!=='practice')await page.locator('#elasticNav [data-page="'+mode+'"]').click();
 await expect(page.locator('main')).toHaveAttribute('data-elastic-page',mode);
 await expect(page.locator('#elasticTitle')).toBeVisible();
 await expect(page.locator('#elasticNav button')).toHaveCount(2);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
 if(mode==='learn')await expect(page.locator('#elasticLearn')).toBeVisible();
 if(mode==='sim')await expect(page.locator('#elasticSim')).toBeVisible();
});
for(const name of names)for(const width of widths)test(name+' answer states '+width,async({page})=>{
 await page.setViewportSize({width,height:900});
 await page.goto(root+'/physics-'+name+'.html',{waitUntil:'domcontentloaded'});
 const options=page.locator('#options .option'),check=page.locator('#check');
 await expect(options).toHaveCount(4);
 await expect(check).toBeDisabled();
 await expect(page.locator('#options .selected')).toHaveCount(0);
 await options.first().click();
 await expect(options.first()).toHaveClass(/selected/);
 await expect(check).toBeEnabled();
 await check.click();
 const correct=page.locator('#options .correct');
 await expect(correct).toHaveCount(1);
 const index=await correct.evaluate(el=>Array.from(el.parentElement.children).indexOf(el));
 await page.reload({waitUntil:'domcontentloaded'});
 await options.nth((index+1)%4).click();
 await check.click();
 await expect(options.nth((index+1)%4)).toHaveClass(/wrong/);
 await expect(options.nth(index)).toHaveClass(/correct/);
 await page.reload({waitUntil:'domcontentloaded'});
 await options.nth(index).click();
 await check.click();
 await expect(options.nth(index)).toHaveClass(/correct/);
 await expect(page.locator('#options .wrong')).toHaveCount(0);
});

// Open CAPA: Thermal Conductivity is excluded until its redesign is complete.
