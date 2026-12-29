/* Browser regression for the common mind map on all file routes and representative shared topics. */
'use strict';
const fs=require('node:fs');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const base='http://127.0.0.1:8765/';
const widths=[320,390,768,1024,1440];
const direct=fs.readdirSync('.').filter(x=>/^(chemistry|botany|zoology)-.*-cheat-sheet\.html$/.test(x)&&!x.includes('-topic-'));
const route=(name,concept)=>name+'-topic-cheat-sheet.html?concept='+encodeURIComponent(concept);
const botany=['What Is Living?','Biodiversity','Need for Classification','Species Concept','Five Kingdom Classification','Monera','Plastids','Mitochondria','Plasma Membrane','Cell Transport'];
const zoology=['What is Living?','Biodiversity','Animal Tissues','Epithelial Tissue','Connective Tissue','Cockroach: Reproductive System','Frog: Digestive System','Skeletal Muscle','Autonomic Nervous System','Peripheral Nervous System','Adrenal Gland','Urine Formation','Synapse'];
const routes=[...direct,...botany.map(c=>route('botany',c)),...zoology.map(c=>route('zoology',c)),'botany-cell-cheat-sheet.html?concept=Prokaryotic%20Cell','botany-cell-cheat-sheet.html?concept=Eukaryotic%20Cell'];
const responsive=['chemistry-atom-molecule-element-compound-cheat-sheet.html','chemistry-molecular-mass-cheat-sheet.html','botany-cell-cheat-sheet.html',route('botany','Plastids'),route('zoology','Animal Tissues'),route('zoology','Frog: Digestive System'),route('zoology','Autonomic Nervous System')];
(async()=>{
 const browser=await chromium.launch();
 const failures=[];
 async function check(path,width){
  const page=await browser.newPage({viewport:{width,height:900}});
  try{
   await page.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
   await page.goto(base+path,{waitUntil:'domcontentloaded',timeout:25000});
   const map=page.locator('.sum-map:visible');
   await map.waitFor({timeout:7000});
   assert.equal(await map.count(),1,'exactly one visible standard overview');
   const nodes=map.locator('.sum-map-node');
   assert.ok(await nodes.count()>=2,'at least two concept-specific branches');
   const title=await map.locator('.sum-map-title').innerText();
   assert.ok(title.trim() && !/loading|undefined/i.test(title),'topic title');
   const content=await nodes.first().locator('.sum-map-fact').innerText();
   assert.ok(content.trim().length>9,'readable fact');
   const details=nodes.first().locator('details');
   await details.locator('summary').focus();
   await page.keyboard.press('Enter');
   assert.equal(await details.getAttribute('open'),null,'keyboard collapsed node');
   await page.keyboard.press('Enter');
   assert.notEqual(await details.getAttribute('open'),null,'keyboard reopened node');
   const overflow=await map.evaluate(el=>{
     const r=el.getBoundingClientRect();
     return {left:r.left,right:r.right,width:innerWidth,wide:[...el.querySelectorAll('.sum-map-node,.sum-map-hub')].some(n=>{const g=n.getBoundingClientRect();return g.left<r.left-1||g.right>r.right+1||n.scrollWidth>n.clientWidth+1})};
   });
   assert.ok(overflow.left>=-1 && overflow.right<=width+1 && !overflow.wide,'mind-map horizontal overflow '+JSON.stringify(overflow));
   console.log('PASS',width,path,'—',title);
  }catch(err){failures.push(width+' '+path+' '+err.message);console.error('FAIL',failures.at(-1));}
  finally{await page.close();}
 }
 try{
  for(const path of routes)await check(path,390);
  for(const width of widths.filter(x=>x!==390))for(const path of responsive)await check(path,width);
 }finally{await browser.close();}
 if(failures.length)throw new Error(failures.join('\n'));
})().catch(e=>{console.error(e);process.exitCode=1});
