import {test,expect} from '@playwright/test';
const names=["thermodynamic-system","state-variables","thermodynamic-equilibrium","thermodynamic-process","quasi-static-process","isothermal-process","adiabatic-process","isochoric-process","isobaric-process","work-done-by-gas","internal-energy","first-law-of-thermodynamics","heat-capacity","specific-heat-at-constant-volume","specific-heat-at-constant-pressure","second-law-of-thermodynamics","heat-engine","refrigerator","carnot-engine","thermodynamic-cycles"];
test.describe.configure({mode:'parallel'});
test.use({trace:'retain-on-failure',screenshot:'only-on-failure'});
test.beforeEach(async({page})=>{await page.route('**/central-auth.js*',r=>r.fulfill({contentType:'application/javascript',body:'window.SkillUpAuth={requireAuth:async()=>true};'}));});
const widths=[320,360,390,768,1440];
const root=process.env.UNIT10_BASE_URL||'http://127.0.0.1:8765';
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


const cases=[[[{"material":"isolated"},"System energy change: 0"],[{"material":"closed","elasticForce":100,"elasticK":40},"60 J"],[{"material":"open","elasticForce":100,"elasticK":40,"ambient":20},"80 J"],[{"material":"closed","elasticForce":0,"elasticK":0},"0 J"]],[[{"elasticForce":1,"elasticK":300,"ambient":20},"124.71"],[{"elasticForce":2,"elasticK":300,"ambient":20},"249.42"],[{"elasticForce":1,"elasticK":600,"ambient":20},"249.42"],[{"elasticForce":1,"elasticK":300,"ambient":10},"249.42"]],[[{"elasticForce":300,"elasticK":100,"ambient":1},"All three conditions matched"],[{"elasticForce":350,"elasticK":100,"ambient":1},"Not all conditions matched"],[{"elasticForce":300,"elasticK":150,"ambient":1},"Not all conditions matched"],[{"elasticForce":300,"elasticK":100,"ambient":2},"Not all conditions matched"]],[[{"processType":"isoT","elasticForce":20},"693.15"],[{"processType":"isoP","elasticForce":20},"1000"],[{"processType":"isoV","elasticForce":20},"0.00"],[{"processType":"isoT","elasticForce":10},"0.00"]],[[{"elasticForce":1,"elasticK":20},"500.00"],[{"elasticForce":2,"elasticK":20},"583.33"],[{"elasticForce":5,"elasticK":20},"693.15"],[{"elasticForce":5,"elasticK":10},"0.00"]],[[{"elasticForce":300,"elasticK":20},"1728.85"],[{"elasticForce":300,"elasticK":10},"0.00"],[{"elasticForce":600,"elasticK":20},"3457.70"],[{"elasticForce":300,"elasticK":5},"-1728.85"]],[[{"elasticForce":300,"elasticK":20,"gamma":1.4},"227.36"],[{"elasticForce":300,"elasticK":10},"0.00"],[{"elasticForce":300,"elasticK":5,"gamma":1.4},"395.85"],[{"elasticForce":600,"elasticK":20,"gamma":1.4},"454.71"]],[[{"elasticForce":400,"gasType":1.5},"1247.10"],[{"elasticForce":300},"0.00"],[{"elasticForce":200,"gasType":1.5},"-1247.10"],[{"elasticForce":400,"gasType":2.5},"2078.50"]],[[{"elasticForce":400,"gasType":1.5},"2078.50"],[{"elasticForce":300},"0.00"],[{"elasticForce":200,"gasType":1.5},"-2078.50"],[{"elasticForce":400,"gasType":2.5},"2909.90"]],[[{"elasticForce":100,"elasticK":50,"ambient":20},"750.00"],[{"elasticForce":100,"elasticK":50,"ambient":10},"0.00"],[{"elasticForce":100,"elasticK":50,"ambient":5},"-375.00"],[{"elasticForce":100,"elasticK":100,"ambient":20},"1000.00"]],[[{"elasticForce":400,"elasticK":1,"gasType":1.5},"1247.10"],[{"elasticForce":300},"0.00"],[{"elasticForce":200,"elasticK":1,"gasType":1.5},"-1247.10"],[{"elasticForce":400,"elasticK":2,"gasType":1.5},"2494.20"]],[[{"elasticForce":500,"elasticK":200},"300"],[{"elasticForce":0,"elasticK":200},"-200"],[{"elasticForce":500,"elasticK":500},"0"],[{"elasticForce":0,"elasticK":-200},"200"]],[[{"elasticForce":2000,"elasticK":100,"ambient":400},"20.00 K"],[{"elasticForce":0},"0.00 K"],[{"elasticForce":1000,"elasticK":100,"ambient":400},"10.00 K"],[{"elasticForce":2000,"elasticK":200,"ambient":400},"10.00 K"]],[[{"material":1.5,"elasticForce":1,"elasticK":400},"1247.10"],[{"elasticK":300},"0.00"],[{"material":1.5,"elasticForce":2,"elasticK":400},"2494.20"],[{"material":2.5,"elasticForce":1,"elasticK":400},"2078.50"]],[[{"material":1.5,"elasticForce":1,"elasticK":400},"2078.50"],[{"elasticK":300},"0.00"],[{"material":1.5,"elasticForce":2,"elasticK":400},"4157.00"],[{"material":2.5,"elasticForce":1,"elasticK":400},"2909.90"]],[[{"elasticForce":400,"elasticK":300,"ambient":600},"0.500"],[{"elasticForce":300,"elasticK":300},"0.000"],[{"elasticForce":300,"elasticK":400,"ambient":600},"0.500"],[{"ambient":0},"0.000"]],[[{"elasticForce":600,"elasticK":300,"ambient":1000,"engineFraction":80},"Work: 400.00 J"],[{"engineFraction":100},"Efficiency: 50.00%"],[{"engineFraction":0},"Work: 0.00 J"],[{"elasticForce":400,"elasticK":400},"Carnot limit: 0.00%"]],[[{"elasticForce":300,"elasticK":270,"ambient":100,"engineFraction":50},"COP: 4.50"],[{"engineFraction":100},"COP: 9.00"],[{"engineFraction":0},"Heat extracted: 0.00 J"],[{"elasticForce":400,"elasticK":200,"engineFraction":100},"COP: 1.00"]],[[{"elasticForce":600,"elasticK":300},"Efficiency: 50.00%"],[{"elasticForce":800,"elasticK":300},"Efficiency: 62.50%"],[{"elasticForce":400,"elasticK":300},"Efficiency: 25.00%"],[{"elasticForce":600,"elasticK":250},"Efficiency: 58.33%"]],[[{"elasticForce":200,"elasticK":20,"cycleDirection":1},"Net work: 1000.00 J"],[{"cycleDirection":-1},"Net work: -1000.00 J"],[{"elasticForce":300,"elasticK":20},"Net work: 2000.00 J"],[{"elasticForce":200,"elasticK":30},"Net work: 2000.00 J"]]];
for(const [i,name] of names.entries()){for(const [j,[inputs,expected]] of cases[i].entries())test(name+' numerical '+(j+1),async({page})=>{await page.goto(root+'/physics-'+name+'.html');await page.locator('#elasticNav [data-page="sim"]').click();for(const [id,value] of Object.entries(inputs))await page.locator('#'+id).evaluate((el,v)=>{el.value=String(v);el.dispatchEvent(new Event('input',{bubbles:true}));},value);await expect(page.locator('#elasticRead')).toContainText(expected);});test(name+' reset',async({page})=>{await page.goto(root+'/physics-'+name+'.html');await page.locator('#elasticNav [data-page="sim"]').click();const out=page.locator('#elasticRead');await expect(out).not.toBeEmpty();const initial=await out.textContent();await page.locator('#elasticForce').evaluate(el=>{el.value=el.min;el.dispatchEvent(new Event('input',{bubbles:true}));});await page.locator('#elasticRelease').click();await expect(out).toHaveText(initial);});}
