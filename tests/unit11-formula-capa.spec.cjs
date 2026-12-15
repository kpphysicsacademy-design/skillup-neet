const {test,expect}=require('@playwright/test');
const names=["molecular-nature-of-matter","ideal-gas","gas-laws","equation-of-state","molecular-speed","root-mean-square-speed","average-speed","most-probable-speed","kinetic-interpretation-of-temperature","pressure-of-an-ideal-gas","kinetic-energy-of-gas-molecules","degrees-of-freedom","law-of-equipartition","specific-heat-of-gases","mean-free-path","avogadro-number"];
for(const name of names)for(const width of [320,360,390,768,1440])for(const mode of ['enabled','blocked','delayed'])test(name+' '+width+' '+mode,async({page})=>{
await page.setViewportSize({width,height:900});
await page.route(/mathjax/i,async route=>{if(mode==='blocked')return route.abort();if(mode==='delayed')await new Promise(r=>setTimeout(r,2500));return route.continue()});
await page.goto('http://127.0.0.1:8000/physics-'+name+'.html',{waitUntil:'domcontentloaded'});
const nav=page.locator('#elasticNav,#moduleNav');
for(let i=0;i<2;i++){
await expect(nav.locator('button')).toHaveCount(2);
await nav.getByRole('button',{name:/^Learn$/i}).first().click();
if(i===1)await page.addStyleTag({content:'.formula,.thermal-formula,.avFormula {color:transparent;visibility:hidden}'});
const formulas=page.locator('#elasticLearn .thermal-formula,#learnPanel .unit11-equation,#learnPanel #mfpEquation,#learnPanel .formula,#learnPanel .avFormula,#learnPanel .study p').filter({hasText:/[=λγ]|proportional/i});
expect(await formulas.count()).toBeGreaterThan(0);
for(const f of await formulas.all()){await expect(f).toBeVisible();expect((await f.innerText()).trim().length).toBeGreaterThan(0);expect(await f.evaluate(e=>{const s=getComputedStyle(e);return s.visibility==='visible'&&Number(s.opacity)>0&&e.getBoundingClientRect().height>0})).toBeTruthy();}
await nav.getByRole('button',{name:/^Simulator$/i}).first().click();
await nav.getByRole('button',{name:/^Practice$/i}).first().click();
expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
}
});