/* Qualify both the original compact revision and newer custom topic layouts.
 * Compare actual visible content against the PR base rather than stale DOM IDs.
 * The new map is checked independently; all existing study modes remain tested.
 */
'use strict';
const fs=require('node:fs');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const origin='http://127.0.0.1:8765';
const baseline=fs.readFileSync(process.argv[2] || '/tmp/skillup-zoology-before.html','utf8');
const groups=[
 ['Diversity in Living World',['What is Living?','Biodiversity','Taxonomy and Systematics','Taxonomic Categories','Binomial Nomenclature']],
 ['Structural Organisation in Animals',['Animal Tissues','Epithelial Tissue','Connective Tissue','Muscular Tissue','Neural Tissue','Cockroach: Morphology and Anatomy','Cockroach: Digestive System','Cockroach: Circulatory System','Cockroach: Respiratory System','Cockroach: Excretory System','Cockroach: Nervous System','Cockroach: Reproductive System','Frog: Morphology and Anatomy','Frog: Digestive System','Frog: Circulatory System','Frog: Respiratory System','Frog: Nervous System','Frog: Reproductive System','Cartilage and Bone','Smooth, Skeletal and Cardiac Muscle']],
 ['Cell: Structure and Function',['Cell Theory','Prokaryotic Cell','Eukaryotic Cell','Animal Cell','Plasma Membrane']],
 ['Ecology and Environment',['Biodiversity']]
];
const routes=groups.flatMap(([unit,topics])=>topics.map(topic=>({unit,topic,id:'zoo-'+encodeURIComponent(unit)+'--'+encodeURIComponent(topic)})));
const widths=[320,360,390,768,1440];
const query=r=>new URLSearchParams({concept:r.topic,conceptId:r.id}).toString();
const href=(file,r)=>origin+'/'+file+'?'+query(r);
const normalize=s=>String(s||'').replace(/\s+/g,' ').trim();
const failures=[];
const fallbackOwners=JSON.parse(fs.readFileSync('assets/zoology-cheat-route.js','utf8').match(/const fallbackOwners = (\{.*?\});/s)[1]);
const attempt=async(label,fn)=>{try{await fn();console.log('PASS',label)}catch(e){failures.push(label+': '+e.message);console.error('FAIL',failures.at(-1))}};
async function configure(page,useBaseline){
 await page.route('**/*',route=>{
  const url=new URL(route.request().url());
  if(url.origin!==origin)return route.abort();
  if(/central-(auth|config)[.]js$/.test(url.pathname))return route.fulfill({contentType:'application/javascript',body:''});
  if(useBaseline&&url.pathname==='/zoology-topic-cheat-sheet.html')return route.fulfill({contentType:'text/html; charset=utf-8',body:baseline});
  return route.continue();
 });
}
async function ready(page,url){
 await page.goto(url,{waitUntil:'load',timeout:30000});
 await page.waitForFunction(()=>document.querySelector('main')?.innerText.trim().length>20,{}, {timeout:8000});
}
async function snapshot(page,r,baseline=false) {
 return page.evaluate(({r,baseline,fallbackOwners})=>{
  if(baseline){
   // Exclude only the confirmed wrong-topic leakage and normalize only the study links repaired by this PR.
   for(const [id,topic] of Object.entries(fallbackOwners))if(topic!==r.topic)document.getElementById(id)?.style.setProperty('display','none','important');
   for(const a of document.querySelectorAll('main a[href]')){
    const u=new URL(a.href,location.href);
    if(!/\/zoology-(?:mcq|quicklearn)\.html$/.test(u.pathname))continue;
    if(u.searchParams.get('concept')===r.topic&&u.searchParams.get('conceptId')===r.id)continue;
    u.searchParams.set('concept',r.topic);u.searchParams.set('conceptId',r.id);a.setAttribute('href',u.pathname+u.search+u.hash);
   }
  }
  const main=document.querySelector('main');
  const map=main.querySelector('.sum-map');
  const previous=map?.getAttribute('style');
  if(map)map.style.setProperty('display','none','important');
  const visible=e=>!!e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden';
  const clean=s=>String(s||'').replace(/\s+/g,' ').trim();
  const collect=(selector,read)=>[...main.querySelectorAll(selector)].filter(visible).map(read);
  // Text includes all currently visible notes, labels, revision bytes, examples,
  // exam traps and controls, regardless of how the topic was originally built.
  const data={
   text:clean(main.innerText),
   headings:collect('h1,h2,h3,h4',e=>clean(e.innerText)),
   diagrams:collect('svg,img',e=>[e.tagName,e.getAttribute('aria-label'),e.getAttribute('alt'),e.getAttribute('viewBox'),e.getAttribute('src')]),
   links:collect('a[href]',e=>[clean(e.innerText),e.getAttribute('href')]),
   controls:collect('button,input,select,summary',e=>[e.tagName,e.id,e.getAttribute('type'),e.getAttribute('aria-label'),clean(e.innerText||e.value)]),
   legacyCards:collect('.living-card',e=>clean(e.innerText)),
   bytes:collect('.living-bytes li',e=>clean(e.innerText)),
   traps:collect('.living-traps li',e=>clean(e.innerText)),
   width:document.documentElement.scrollWidth,
   header:document.querySelector('.top')?.innerText.trim()||''
  };
  if(map){if(previous===null)map.removeAttribute('style');else map.setAttribute('style',previous);}
  return data;
 },{r,baseline,fallbackOwners});
}
async function revision(before,after,r,width){
 const url=href('zoology-topic-cheat-sheet.html',r);
 await ready(before,url);
 await ready(after,url);
 const map=after.locator('.sum-map:visible');
 await map.waitFor({timeout:7000});
 assert.equal(await map.count(),1,'one visible common mind map');
 assert.equal(normalize(await map.locator('.sum-map-title').innerText()).toLowerCase(),r.topic.toLowerCase(),'topic-specific map title');
 assert.ok(await map.locator('.sum-map-node').count()>=2,'at least two useful branches');
 const facts=await map.locator('.sum-map-fact').allInnerTexts();
 assert.ok(facts.every(t=>normalize(t).length>9),'non-empty branch facts');
 const a=await snapshot(before,r,true),b=await snapshot(after,r);
 assert.ok(a.text.length>80,'baseline lesson has substantive content');
 for(const name of ['text','headings','diagrams','links','controls','legacyCards','bytes','traps','header']){
  assert.deepEqual(b[name],a[name],name+' changed from the prior published topic');
 }
 assert.ok(b.width<=Math.max(width+1,a.width+1),'existing page widened: '+b.width+' > '+a.width);
 const rect=await map.boundingBox();
 assert.ok(rect&&rect.x>=-1&&rect.x+rect.width<=width+1,'mind map exceeds viewport');
 for(const target of ['zoology-mcq.html','zoology-quicklearn.html']){
  assert.ok(b.links.some(([,link])=>link?.includes(target)),target+' link missing');
 }
 const first=map.locator('summary').first();
 await first.focus();await after.keyboard.press('Enter');
 assert.equal(await first.locator('..').getAttribute('open'),null,'keyboard collapses node');
 await after.keyboard.press('Enter');
 assert.notEqual(await first.locator('..').getAttribute('open'),null,'keyboard expands node');
}
async function quickLearn(page,r,width){
 await ready(page,href('zoology-quicklearn.html',r));
 await page.locator('#cardLabel').waitFor({state:'visible',timeout:10000});
 const ecology=r.unit==='Ecology and Environment'&&r.topic==='Biodiversity';
 const firstLabel=ecology?'QUESTION 1 OF 30':'RECALL CARD 1 OF 24';
 const secondLabel=ecology?'QUESTION 2 OF 30':'RECALL CARD 2 OF 24';
 await page.waitForFunction(expected=>document.getElementById('cardLabel')?.textContent===expected||document.getElementById('cardLabel')?.textContent==='CONTENT UNAVAILABLE',firstLabel,{timeout:10000});
 assert.equal(await page.locator('#cardLabel').innerText(),firstLabel,'correct topic review mode');
 await page.locator('#reveal').click();
 assert.ok(await page.locator('#explanation').isVisible(),'show explanation');
 await page.locator('#next').click();
 assert.equal(await page.locator('#cardLabel').innerText(),secondLabel,'advance review');
 for(const [selector,path] of [['#quizNavLink','/zoology-mcq.html'],['#cheatSheetNavLink','/zoology-topic-cheat-sheet.html']]){
  const link=page.locator(selector);
  assert.ok(await link.isVisible(),selector+' visible');
  const url=new URL(await link.getAttribute('href'),page.url());
  assert.equal(url.pathname,path);
  assert.equal(url.searchParams.get('conceptId'),r.id,'concept ID retained');
  assert.equal(url.searchParams.get('concept'),r.topic,'concept retained');
 }
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Quick Learn overflow '+width);
}
async function practice(page,r,width){
 const duplicatePaths=[];
 const watch=req=>{if(req.url().includes('/question-banks/question-banks/'))duplicatePaths.push(req.url());};
 page.on('request',watch);
 try{
  await ready(page,href('zoology-mcq.html',r));
  await page.waitForFunction(()=>['Question 1 of 30','Question bank unavailable'].includes(document.getElementById('counter')?.textContent),{}, {timeout:10000});
  assert.equal(await page.locator('#counter').innerText(),'Question 1 of 30');
  assert.equal(await page.locator('#notice').isVisible(),false);
  assert.equal(await page.locator('#options .option').count(),4);
  assert.equal(duplicatePaths.length,0,'duplicate bank path');
  await page.locator('#options .option').first().click();
  await page.locator('#next').click();
  assert.ok(await page.locator('#explain').isVisible(),'answer explanation');
  await page.locator('#next').click();
  assert.equal(await page.locator('#counter').innerText(),'Question 2 of 30');
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Practice overflow '+width);
 }finally{page.off('request',watch)}
}
async function redirects(page,width){
 for(const [slug,topic] of [['animal-tissues','Animal Tissues'],['epithelial-tissue','Epithelial Tissue'],['connective-tissue','Connective Tissue']]){
  await page.goto(origin+'/zoology-'+slug+'-cheat-sheet.html');
  await page.waitForURL('**/zoology-topic-cheat-sheet.html?*');
  const final=new URL(page.url());
  assert.equal(final.searchParams.get('concept'),topic);
  assert.equal(final.searchParams.get('conceptId'),routes.find(r=>r.topic===topic).id);
  await page.locator('.sum-map:visible').waitFor({timeout:7000});
 }
}
(async()=>{
 const browser=await chromium.launch();
 try{
  const checkWidth=async width=>{
   const before=await browser.newPage({viewport:{width,height:900}});
   const after=await browser.newPage({viewport:{width,height:900}});
   await configure(before,true);await configure(after,false);
   try {
    for(const r of routes){
     const label=width+' '+r.unit+' / '+r.topic;
     await attempt('revision '+label,()=>revision(before,after,r,width));
     await attempt('recall '+label,()=>quickLearn(after,r,width));
     await attempt('practice '+label,()=>practice(after,r,width));
    }
    await attempt('legacy redirects '+width,()=>redirects(after,width));
   }finally{await before.close();await after.close()}
  };
  for(let i=0;i<widths.length;i+=2)await Promise.all(widths.slice(i,i+2).map(checkWidth));
 }finally{await browser.close()}
 if(failures.length)throw new Error(failures.join('\n'));
})().catch(e=>{console.error(e);process.exitCode=1});
