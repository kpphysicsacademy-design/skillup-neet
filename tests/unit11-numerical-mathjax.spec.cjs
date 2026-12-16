const {test,expect}=require('@playwright/test');
const names=["molecular-nature-of-matter","ideal-gas","gas-laws","equation-of-state","molecular-speed","root-mean-square-speed","average-speed","most-probable-speed","kinetic-interpretation-of-temperature","pressure-of-an-ideal-gas","kinetic-energy-of-gas-molecules","degrees-of-freedom","law-of-equipartition","specific-heat-of-gases","mean-free-path","avogadro-number","boltzmann-constant","internal-energy-of-ideal-gas","monatomic-gas","diatomic-gas"],R=8.314462618,k=1.380649e-23;
async function start(page,slug){await page.route('**/*',r=>{const u=new URL(r.request().url());return ['127.0.0.1','cdn.jsdelivr.net'].includes(u.hostname)?r.continue():r.abort()});await page.route('**/central-auth.js',r=>r.fulfill({contentType:'application/javascript',body:'window.SkillUpAuth={requireAuth:async()=>{},auth:{currentUser:{uid:"test-a"},onAuthStateChanged(cb){queueMicrotask(()=>cb(this.currentUser))}}}'}));await page.goto('http://127.0.0.1:8000/physics-'+slug+'.html');}
for(const slug of names)test('MathJax runtime '+slug,async({page})=>{await start(page,slug);await page.waitForFunction(()=>typeof window.MathJax?.typesetPromise==='function',{},{timeout:20000});await page.evaluate(async()=>{await MathJax.startup.promise;if(MathJax.version!=='3.2.2')throw Error('Unexpected MathJax version '+MathJax.version);const e=document.createElement('div');e.id='mathjax-probe';e.textContent='\\(x^2+1\\)';document.body.append(e);await MathJax.typesetPromise([e])});await expect(page.locator('#mathjax-probe mjx-container')).toBeVisible();await expect(page.locator('script[src*="mathjax@"]')).toHaveCount(1);await page.locator('#moduleNav,#elasticNav').getByRole('button',{name:/Learn/i}).click();const eq=page.locator('#learnPanel [class*="equation"],#elasticLearn .unit11-static-equation,#mfpEquation');expect(await eq.count()).toBeGreaterThan(0);for(const e of await eq.all())await expect(e).toBeVisible()});
const cases=[
[0,{elasticForce:600,gasType:.004},'elasticRead',Math.sqrt(3*8.314*600/.004).toFixed(2)],
[1,{elasticForce:400,elasticK:20,ambient:2},'elasticRead',(2*8.314*400/20).toFixed(2)],
[2,{lawType:'boyle',elasticForce:40},'elasticRead','50.00 kPa'],
[2,{lawType:'charles',elasticForce:600},'elasticRead','40.00 L'],
[2,{lawType:'pressure',elasticForce:600},'elasticRead','200.00 kPa'],
[3,{elasticForce:400,elasticK:20,ambient:2},'elasticRead',(2*8.314*400/20).toFixed(2)],
[4,{elasticForce:600,gasType:.004},'elasticRead',Math.sqrt(8*8.314*600/(Math.PI*.004)).toFixed(2)],
[5,{elasticForce:600,gasType:.004},'elasticRead',Math.sqrt(3*8.314*600/.004).toFixed(2)],
[6,{elasticForce:600,gasType:.004},'elasticRead',Math.sqrt(8*8.314*600/(Math.PI*.004)).toFixed(2)],
[10,{energyT:600,energyM:4},'energyResults',(1.5*k*600).toExponential(3)],
[11,{dofGas:5,dofT:600},'dofResults',(2.5*R*600).toFixed(2)],
[12,{eqGas:7,eqT:600},'eqResults',(3.5*R*600).toFixed(2)],
[13,{heatGas:5,heatDT:100},'heatResults',(3.5*R*100).toFixed(2)],
[14,{mfpT:600,mfpP:100,mfpD:.4},'mfpResults',(k*600/(Math.SQRT2*Math.PI*(.4e-9)**2*100000)*1e9).toFixed(2)],
[15,{avGas:4,avMass:8},'avResults',(2*6.02214076e23).toExponential(4)],
[16,{bkTemp:600},'bkResults',(k*600).toExponential(4)],
[17,{ieTemp:600,ieMoles:2,ieFreedom:5},'ieResults',(5*R*600).toFixed(2)],
[18,{mgTemp:600,mgMoles:2},'mgResults',(3*R*600).toFixed(2)],
[19,{energyT:600,energyN:2},'energyResults',(5*R*600).toFixed(2)]
];
for(const [i,inputs,out,expected] of cases)test('independent numerical '+names[i]+' '+JSON.stringify(inputs),async({page})=>{await start(page,names[i]);await page.locator('#moduleNav,#elasticNav').getByRole('button',{name:/Simulator/i}).click();for(const [id,value] of Object.entries(inputs))await page.locator('#'+id).evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))},String(value));await expect(page.locator('#'+out)).toContainText(expected)});
