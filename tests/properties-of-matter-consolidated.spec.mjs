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
