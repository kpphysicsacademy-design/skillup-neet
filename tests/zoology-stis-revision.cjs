'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const origin=process.env.AUDIT_ORIGIN||'http://127.0.0.1:8765';
const id='zoo-Human%20Reproduction--STIs';
const url=origin+'/zoology-topic-cheat-sheet.html?concept=STIs&conceptId=zoo-Human%2520Reproduction--STIs';
(async()=>{
  const browser=await chromium.launch();
  try{
    for(const width of [320,360,390,768,1440]){
      const page=await browser.newPage({viewport:{width,height:900}});
      try{
        await page.route('**/*',r=>{
          const u=new URL(r.request().url());
          return u.origin!==origin||/central-(auth|config)\.js$/.test(u.pathname)||['image','font','media'].includes(r.request().resourceType())?r.abort():r.continue();
        });
        await page.goto(url,{waitUntil:'domcontentloaded'});
        await page.waitForFunction(()=>document.documentElement.dataset.zooRevisionState==='ready');
        assert.equal(await page.locator('header.top').count(),1);
        assert.equal(await page.locator('.revision-xp').count(),1);
        assert.equal(await page.locator('.revision-streak').count(),1);
        assert.equal(await page.locator('#topicTitle').innerText(),'STIs');
        assert.equal(await page.locator('#sti-page .sti-byte').count(),15);
        assert.equal(await page.locator('#sti-page .sti-recall-card').count(),24);
        assert.equal(await page.locator('#sti-page .sti-trap').count(),4);
        assert.equal(await page.locator('.sum-map:visible').count(),1);
        assert.equal(await page.locator('#livingSheet:visible').count(),0);
        assert.equal(await page.locator('#zooRevisionUnavailable:visible').count(),0);
        assert.equal(await page.locator('#sti-page').getAttribute('data-concept-id'),id);
        for(const target of ['zoology-quicklearn.html','zoology-mcq.html']){
          const link=page.locator('.sti-footer a[href*="'+target+'"]');
          const parsed=new URL(await link.getAttribute('href'),origin);
          assert.equal(parsed.searchParams.get('concept'),'STIs');
          assert.equal(parsed.searchParams.get('conceptId'),id);
        }
        const node=page.getByRole('button',{name:'Trichomoniasis',exact:true});
        await node.focus();await page.keyboard.press('Enter');
        assert.equal(await node.getAttribute('aria-pressed'),'true');
        assert.match(await page.locator('.sti-map-detail').innerText(),/Trichomonas vaginalis/);
        const card=page.locator('.sti-recall-card').first();
        await card.locator('summary').click();
        assert.notEqual(await card.getAttribute('open'),null);
        await page.waitForFunction(()=>document.querySelector('.sti-count').textContent==='1 / 24 revealed');
        const layout=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,overflow:[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&(r.right>innerWidth+1||r.left< -1)}).slice(0,15).map(e=>({tag:e.tagName,id:e.id,cls:String(e.className).slice(0,100),rect:e.getBoundingClientRect().toJSON()}))}));
        assert.ok(layout.scroll<=width+1,'Horizontal overflow at '+width+': '+JSON.stringify(layout));
        console.log('STIs passed',width);
        const mtpId='zoo-Human%20Reproduction--MTP';
        await page.goto(origin+'/zoology-topic-cheat-sheet.html?concept=MTP&conceptId=zoo-Human%2520Reproduction--MTP',{waitUntil:'domcontentloaded'});
        await page.waitForFunction(()=>document.documentElement.dataset.zooRevisionState==='ready');
        assert.equal(await page.locator('#mtp-sheet').getAttribute('data-concept-id'),mtpId);
        assert.equal(await page.locator('.sum-map:visible').count(),1);
        assert.equal(await page.locator('#mtp-sheet .sum-map-detail').count(),6);
        assert.equal(await page.locator('#livingSheet:visible').count(),0);
        assert.equal(await page.locator('#zooRevisionUnavailable:visible').count(),0);
        assert.equal(await page.locator('.revision-xp').count(),1);
        assert.equal(await page.locator('.revision-streak').count(),1);
        for(const target of ['zoology-quicklearn.html','zoology-mcq.html']){
          const link=page.locator('main > nav a[href*="'+target+'"]:visible').first();
          const parsed=new URL(await link.getAttribute('href'),origin);
          assert.equal(parsed.searchParams.get('concept'),'MTP');
          assert.equal(parsed.searchParams.get('conceptId'),mtpId);
        }
        const branch=page.locator('#mtp-sheet .sum-map-detail').first();
        await branch.locator('summary').click();
        assert.equal(await branch.getAttribute('open'),null);
        await branch.locator('summary').click();
        assert.notEqual(await branch.getAttribute('open'),null);
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'MTP horizontal overflow at '+width);
        console.log('MTP passed',width);

      }finally{await page.close();}
    }
    const p=await browser.newPage();
    try{
      await p.goto(origin+'/zoology-topic-cheat-sheet.html?concept=STIs&conceptId=zoo-Unknown--Other');
      await p.waitForFunction(()=>document.documentElement.dataset.zooRevisionState==='invalid');
      assert.equal(await p.locator('#sti-page').count(),0);
      assert.equal(await p.locator('#zooRevisionUnavailable:visible').count(),1);
    }finally{await p.close();}
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1});
