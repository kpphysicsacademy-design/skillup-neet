const {chromium}=require('playwright');
const fs=require('node:fs');
const vm=require('node:vm');
const source=fs.readFileSync('zoology-home.html','utf8');
const match=source.match(/var units=([\s\S]*?);\s*var a=/);
if(!match)throw Error('Catalog missing');
const units=vm.runInNewContext(match[1]);
const catalog=units.flatMap(([unit,topics])=>topics.map(([concept])=>({unit,concept,id:'zoo-'+encodeURIComponent(unit)+'--'+encodeURIComponent(concept)})));
if(catalog.length!==282||new Set(catalog.map(r=>r.id)).size!==282)throw Error('Catalog mismatch');
const sample=new Set(['What is Living?','Biodiversity','Cockroach: Morphology and Anatomy','Cartilage and Bone','Primary and Secondary Immune Response','Taxonomy and Systematics']);
const hidden=source.match(/function card\(x\)\{if\((\[[^\n]+?\])\.includes\(x\.id\)\)return '';/);
if(!hidden)throw Error('Hidden catalog guard missing');
const excluded=new Set(JSON.parse(hidden[1]));
const visible=catalog.filter(r=>!excluded.has(r.id));
const historical=new Set(['Cockroach: Morphology and Anatomy','Cartilage and Bone','Primary and Secondary Immune Response']);
const rows=process.env.HIDDEN_AUDIT==='1'?catalog.filter(r=>historical.has(r.concept)):process.env.FULL_AUDIT==='1'?visible:visible.filter(r=>sample.has(r.concept)||/Diploblastic|Coelom and Body Cavity/.test(r.concept));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const storage=process.env.ZOOLOGY_AUDIT_STORAGE_STATE;
if(!storage)throw Error('Authorized audit session required; no anonymous full audit');
const storageState=JSON.parse(storage);
(async()=>{
 const browser=await chromium.launch();const results=[];let cursor=0;
 async function worker(){
 const context=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block',storageState});
 // No writes to production services, including authentication.
 await context.route('**/*',route=>['GET','HEAD','OPTIONS'].includes(route.request().method())?route.continue():route.abort());
 const page=await context.newPage();
 while(cursor<rows.length){
 const row=rows[cursor++],errors=[],banks=[],network=[];
 const onError=e=>errors.push(String(e));
 const onResponse=r=>{if(r.url().includes('/question-banks/'))banks.push({url:r.url(),status:r.status()});};
 const onFailed=r=>network.push({url:r.url(),error:r.failure()?.errorText});page.on('requestfailed',onFailed);page.on('pageerror',onError);page.on('response',onResponse);
 let status='BLOCKED',reason='',links=[];
 try{
 const url='https://skillupedu.in/zoology-mcq.html?'+new URLSearchParams({concept:row.concept,conceptId:row.id});
 let response;for(let attempt=0;attempt<3;attempt++){response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:25000});if(response?.status()!==429)break;const seconds=Number(response.headers()['retry-after']);await sleep(Math.min(120000,Math.max(15000*(attempt+1),Number.isFinite(seconds)?seconds*1000:0)));}
 if(!response||!response.ok()){status=response?.status()===404?'FAIL':'BLOCKED';throw Error('Page HTTP '+response?.status());}
 await page.waitForFunction(()=>document.querySelectorAll('#options button').length>=2||(()=>{const n=document.querySelector('#notice');return n&&n.getClientRects().length>0&&getComputedStyle(n).visibility!=='hidden'&&getComputedStyle(n).display!=='none'&&!!n.innerText.trim()})()||location.pathname.includes('login'),{},{timeout:15000}).catch(()=>{});
 if(!new URL(page.url()).pathname.startsWith('/zoology-')||new URL(page.url()).pathname==='/zoology-home.html')reason='Authentication or redirect: '+page.url();
 else if(await page.locator('#notice').isVisible()){status='FAIL';reason=await page.locator('#notice').innerText();}
 else if(await page.locator('#options button').count()>1){
 status='PASS';
 for(const id of ['quickLearn','cheatSheet']){
 const href=await page.locator('#'+id).getAttribute('href');
 const target=new URL(href,page.url());
 if(target.origin!=='https://skillupedu.in'||target.searchParams.get('conceptId')!==row.id)throw Error('Learning link mismatch '+id);
 const res=await context.request.get(target.href,{timeout:15000});links.push({id,status:res.status()});if(!res.ok())throw Error('Learning link HTTP '+res.status());
 }
 if(errors.length){status='FAIL';reason='JavaScript error';}
 }else reason='Question rendering or bank response not observed';
 }catch(e){reason=String(e);if(status==='PASS')status='FAIL';}
 finally{const diagnostic=await page.evaluate(()=>({url:location.href,ready:document.readyState,counter:document.querySelector('#counter')?.innerText,options:document.querySelectorAll('#options button').length,notice:document.querySelector('#notice')?.innerText})).catch(()=>null);page.off('requestfailed',onFailed);page.off('pageerror',onError);page.off('response',onResponse);results.push({...row,status,reason,banks,errors,links,network,diagnostic});fs.writeFileSync('zoology-production-audit.json',JSON.stringify(results,null,2));await sleep(2000);}
 }
 await context.close();
 }
 try{await Promise.all(Array.from({length:1},worker));}finally{await browser.close();}
 for(const row of results.filter(r=>r.status!=='PASS'))console.log(JSON.stringify({unit:row.unit,concept:row.concept,status:row.status,reason:row.reason,banks:row.banks,errors:row.errors,network:row.network,diagnostic:row.diagnostic}));
 console.log(JSON.stringify(results.reduce((a,r)=>(a[r.status]=(a[r.status]||0)+1,a),{})));
 if(results.length!==rows.length||results.some(r=>r.status!=='PASS'))process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1;});
