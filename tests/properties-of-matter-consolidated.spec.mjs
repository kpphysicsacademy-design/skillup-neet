import {test,expect} from '@playwright/test';
const names=["elasticity","plasticity","stress","strain","youngs-modulus","bulk-modulus","shear-modulus","poissons-ratio","hookes-law","elastic-limit","stress-strain-curve","elastic-potential-energy","pressure","pascals-law","buoyant-force","archimedes-principle","streamline-flow","equation-of-continuity","bernoulli-theorem","viscosity"];
test.describe.configure({mode:'parallel'});
test.use({trace:'retain-on-failure',screenshot:'only-on-failure'});
test.beforeEach(async({page})=>{await page.route('**/central-auth.js*',r=>r.fulfill({contentType:'application/javascript',body:'window.SkillUpAuth={requireAuth:async()=>true};'}));});
const widths=[320,360,390,768,1440];
const root=process.env.UNIT8_BASE_URL||'http://127.0.0.1:8765';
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
const cases=[
 ['pressure',100,100,10],['pascals-law',100,100,1000],['buoyant-force',1000,2,19.6],['archimedes-principle',600,1000,5.88],['streamline-flow',0.1,10,1000],['equation-of-continuity',2,10,4],['bernoulli-theorem',20,10,94],['viscosity',1,1,3.2667]
];
for(const [name,a,b,expected] of cases)test(name+' numerical baseline and reset',async({page})=>{
 await page.goto(root+'/physics-'+name+'.html',{waitUntil:'domcontentloaded'});
 await page.locator('#elasticNav [data-page="sim"]').click();
 for(const [id,value] of [['strainL',a],['strainX',b]])await page.locator('#'+id).evaluate((el,v)=>{el.value=String(v);el.dispatchEvent(new Event('input',{bubbles:true}));},value);
 expect(parseFloat(await page.locator('#strainResult').innerText())).toBeCloseTo(expected,3);
 await page.locator('#strainReset').click();
 expect(parseFloat(await page.locator('#strainResult').innerText())).toBeCloseTo(expected,3);
});

const remaining=[
 ['elasticity',{elasticForce:6,elasticK:100},'#elasticRead','6.00 cm'],
 ['plasticity',{elasticForce:6,elasticK:2},'#elasticRead','4.0%'],
 ['stress',{stressF:200,stressA:2},'#elasticRead','10,00,000 Pa'],
 ['strain',{strainL:2,strainX:4},'#strainResult','0.002'],
 ['youngs-modulus',{youngF:100,youngY:200},'#elasticRead','1.000 mm'],
 ['bulk-modulus',{strainL:4,strainX:2},'#strainResult','0.2%'],
 ['shear-modulus',{strainL:4,strainX:20},'#strainResult','0.0002'],
 ['poissons-ratio',{strainL:0.4,strainX:0.3},'#strainResult','-0.12%'],
 ['hookes-law',{strainL:20,strainX:200},'#strainResult','10 cm'],
 ['elastic-limit',{strainL:15},'#limitResidual','5 cm'],
 ['stress-strain-curve',{strainL:15},'#strainResult','500 MPa'],
 ['elastic-potential-energy',{strainL:20,strainX:200},'#strainResult','4 J']
];
for(const [name,inputs,selector,expected] of remaining)test(name+' additional numerical',async({page})=>{
 await page.goto(root+'/physics-'+name+'.html',{waitUntil:'domcontentloaded'});
 await page.locator('#elasticNav [data-page="sim"]').click();
 for(const [id,value] of Object.entries(inputs))await page.locator('#'+id).evaluate((el,v)=>{el.value=String(v);el.dispatchEvent(new Event('input',{bubbles:true}));},value);
 await expect(page.locator(selector)).toContainText(expected);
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
