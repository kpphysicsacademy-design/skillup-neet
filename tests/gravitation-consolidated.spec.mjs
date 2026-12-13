import {test,expect} from '@playwright/test';
import fs from 'node:fs';
import vm from 'node:vm';
const context={window:{}};vm.runInNewContext(fs.readFileSync('physics-400-concepts-base.js','utf8'),context);
const concepts=context.window.SKILLUP_PHYSICS_400.find(u=>u[1]==='Gravitation')[2];
const slug=n=>'physics-'+n.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,'-');
const widths=[320,360,390,768,1440];
test('curriculum count',()=>expect(concepts.length).toBe(20));
for(const name of concepts){
 const base=slug(name);
 test(base+' original bank structure',()=>{
 const html=fs.readFileSync(base+'.html','utf8');
 const match=html.match(/const questions\s*=\s*(\[[\s\S]*?\]);/);
 expect(match).not.toBeNull();
 const bank=vm.runInNewContext(match[1]);expect(bank.length).toBe(30);
 for(const q of bank){expect(q.q).toBeTruthy();expect(q.o.length).toBe(4);expect(q.a).toBeGreaterThanOrEqual(0);expect(q.a).toBeLessThan(4);expect(q.e).toBeTruthy();}
 });
 for(const width of widths){
 for(const suffix of ['','-learn','-simulator'])test(base+suffix+' viewport '+width,async({page})=>{
 await page.setViewportSize({width,height:900});
 await page.route('**/central-auth.js',r=>r.fulfill({contentType:'application/javascript',body:'window.SkillUpAuth={requireAuth:async()=>true};'}));
 const response=await page.goto('http://127.0.0.1:8765/'+base+suffix+'.html');expect(response.status()).toBe(200);
 await expect(page.locator('main')).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
 if(!suffix){await expect(page.locator('#check')).toBeVisible();expect((await page.locator('#check').boundingBox()).height).toBeCloseTo(48,0);}
 });
 test(base+' answer states '+width,async({page})=>{
 await page.setViewportSize({width,height:900});
 await page.route('**/central-auth.js',r=>r.fulfill({contentType:'application/javascript',body:'window.SkillUpAuth={requireAuth:async()=>true};'}));
 await page.goto('http://127.0.0.1:8765/'+base+'.html');
 const html=fs.readFileSync(base+'.html','utf8'),bank=vm.runInNewContext(html.match(/const questions\s*=\s*(\[[\s\S]*?\]);/)[1]);
 const check=page.locator('#check'),opts=page.locator('#options .option');
 await expect(check).toBeDisabled();await opts.nth(bank[0].a).click();await expect(opts.nth(bank[0].a)).toHaveClass(/selected/);await check.click();await expect(opts.nth(bank[0].a)).toHaveClass(/correct/);
 await page.reload();await opts.nth((bank[0].a+1)%4).click();await check.click();await expect(opts.nth((bank[0].a+1)%4)).toHaveClass(/wrong/);await expect(opts.nth(bank[0].a)).toHaveClass(/correct/);
 });
 }
}

for(const name of concepts){
 const base=slug(name);
 test(base+' navigation and math rendering',async({page})=>{
 await page.route('**/central-auth.js',r=>r.fulfill({contentType:'application/javascript',body:'window.SkillUpAuth={requireAuth:async()=>true};'}));
 for(const suffix of ['','-learn','-simulator']){
 await page.goto('http://127.0.0.1:8765/'+base+suffix+'.html');
 for(const other of ['','-learn','-simulator'].filter(x=>x!==suffix))await expect(page.locator('main a[href="'+base+other+'.html"]').first()).toBeVisible();
 if(suffix==='-learn'){await expect(page.locator('mjx-container').first()).toBeVisible({timeout:20000});}
 }
 });
}
test('Kepler third law numerical controls',async({page})=>{
 await page.route('**/central-auth.js',r=>r.fulfill({contentType:'application/javascript',body:'window.SkillUpAuth={requireAuth:async()=>true};'}));
 await page.goto('http://127.0.0.1:8765/physics-keplers-third-law-simulator.html');
 await page.locator('#axis').evaluate(el=>{el.value='4';el.dispatchEvent(new Event('input'));});
 await expect(page.locator('#readout')).toContainText('T = 8.000 years');
 await page.locator('#period').evaluate(el=>{el.value='27';el.dispatchEvent(new Event('input'));});
 await expect(page.locator('#readout')).toContainText('a = 9.000 AU');
});
