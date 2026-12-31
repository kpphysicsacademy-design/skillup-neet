'use strict';
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const base='http://127.0.0.1:8765/';
const subjects=[
 {name:'Maths',path:'maths-home.html?v=20261106-class7-line-symmetry-large-numbers-layout-v1',subtitle:'Classes 6–12 and IIT JEE',labels:['Levels','Chapters','Concepts'],counts:['8','102','421']},
 {name:'Physics',path:'physics-home-fast.html?v=12',subtitle:'Classes 11–12 and NEET',labels:['Units','Concepts'],counts:['20','400']},
 {name:'Chemistry',path:'chemistry-home.html',subtitle:'Classes 11–12 and NEET',labels:['Units','Concepts'],counts:['20','515']},
 {name:'Zoology',path:'zoology-home.html',subtitle:'Classes 11–12 and NEET',labels:['Units','Concepts'],counts:['14','282']},
 {name:'Botany',path:'botany-home.html',subtitle:'Classes 11–12 and NEET',labels:['Units','Concepts'],counts:['8','476']}
];
const authFixture='const user={uid:"intro-layout-fixture"};window.SkillUpAuth={auth:{currentUser:user,onAuthStateChanged(fn){queueMicrotask(()=>fn(user));}},requireAuth:async()=>({user}),getProgress:async()=>[]};';
for(const s of subjects){
 const html=fs.readFileSync(s.path.split('?')[0],'utf8');
 assert.ok(html.includes('/assets/skillup-subject-intro.css?v=20261231-subject-intro-v1'),s.name+' must use shared intro styles');
 assert.ok(!new RegExp('^\\s*\\.'+s.name.toLowerCase()+'-home-(?:intro|counts)\\b','m').test(html),s.name+' must not contain competing subject-specific intro rules');
}
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
  for(const width of [320,360,390,768,1440]){
   let reference;
   for(const s of subjects){
    const page=await browser.newPage({viewport:{width,height:900},serviceWorkers:'block'});
    try{
     await page.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
     await page.route('**/central-auth.js',r=>r.fulfill({contentType:'application/javascript',body:authFixture}));
     await page.goto(base+s.path);
     await page.waitForSelector('#skillup-footer-navigation');
     await page.waitForFunction(counts=>Array.from(document.querySelectorAll('.su-path-counts dd')).map(e=>e.textContent.trim()).join('|')===counts.join('|'),s.counts);
     assert.equal(await page.locator('.su-path-intro').count(),1);
     assert.equal(await page.locator('.su-path-intro > h1').innerText(),s.name+' learning path');
     assert.equal(await page.locator('.su-path-intro > p').innerText(),s.subtitle);
     assert.deepEqual(await page.locator('.su-path-counts dt').allTextContents(),s.labels);
     assert.deepEqual(await page.locator('.su-path-counts dd').allTextContents(),s.counts);
     const view=await page.locator('.su-path-intro').evaluate(el=>{
      const style=(node,props)=>Object.fromEntries(props.map(p=>[p,getComputedStyle(node)[p]]));
      const title=el.querySelector('h1'),subtitle=el.querySelector('p'),grid=el.querySelector('dl'),tiles=[...grid.children];
      const asRect=n=>{const r=n.getBoundingClientRect();return {x:r.x,y:r.y,right:r.right,bottom:r.bottom,width:r.width,height:r.height}};
      return {
       design:{
        card:style(el,['backgroundColor','borderColor','borderRadius','padding','boxShadow']),
        title:style(title,['fontFamily','fontSize','fontWeight','lineHeight','color','letterSpacing','margin']),
        subtitle:style(subtitle,['fontSize','lineHeight','color','margin']),
        grid:style(grid,['display','gap','marginTop']),
        tile:style(tiles[0],['backgroundColor','borderColor','borderRadius','padding','display','flexDirection','alignItems','gap']),
        value:style(tiles[0].querySelector('dd'),['fontSize','fontWeight','lineHeight','color']),
        label:style(tiles[0].querySelector('dt'),['fontSize','fontWeight','color'])
       },
       card:asRect(el),title:asRect(title),subtitle:asRect(subtitle),grid:asRect(grid),
       tiles:tiles.map(x=>({rect:asRect(x),value:asRect(x.querySelector('dd')),label:asRect(x.querySelector('dt')),overflow:x.scrollWidth>x.clientWidth+1})),
       overflow:document.documentElement.scrollWidth>innerWidth
      };
     });
     assert.equal(view.design.card.backgroundColor,'rgb(255, 255, 255)',s.name+' white card');
     assert.equal(view.design.tile.flexDirection,'column',s.name+' vertical statistics');
     if(!reference)reference=view.design;
     else assert.deepEqual(view.design,reference,s.name+' must match Maths typography, spacing and tile design at '+width);
     assert.equal(view.tiles.length,s.counts.length);
     assert.ok(view.title.bottom<=view.subtitle.y+1&&view.subtitle.bottom<=view.grid.y+1,s.name+' content order');
     assert.ok(view.tiles.every(t=>!t.overflow&&t.rect.x>=view.card.x&&t.rect.right<=view.card.right+1&&t.value.bottom<=t.label.y+1&&Math.abs(t.value.x-t.label.x)<=1),s.name+' stacked metrics inside intro at '+width);
     assert.ok(view.tiles.every(t=>Math.abs(t.rect.y-view.tiles[0].rect.y)<=1&&Math.abs(t.rect.height-view.tiles[0].rect.height)<=1&&Math.abs(t.rect.width-view.tiles[0].rect.width)<=1),s.name+' equal-size tiles in one row');
     assert.ok(!view.overflow,s.name+' horizontal overflow '+width);
     assert.equal(await page.locator('#skillup-footer-navigation [aria-current=page]').innerText(),'Learn');
     assert.equal(await page.locator('.su-subject-header .su-subject-brand').count(),1);
     console.log('PASS '+s.name+' '+width+'px: '+s.counts.join(' / ')+' — unified intro and existing navigation');
    }finally{await page.close();}
   }
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
