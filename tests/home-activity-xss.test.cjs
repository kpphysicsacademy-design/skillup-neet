const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
test('removed activity cannot render stored markup or query student progress',()=>{
 for(const marker of ['homeActivity','activity-heading','RECENT ACTIVITY','Explore Community','skillup_progress','resumeConcept','createDocumentFragment']) assert.ok(!html.includes(marker),marker);
});
test('homepage external scripts defer in dependency order and personalization waits',()=>{
 const scripts=[...html.matchAll(/<script\b([^>]*)>/gi)].map(m=>m[1]);
 const external=scripts.filter(s=>/\bsrc=/.test(s));
 assert.equal(external.length,6);
 assert.ok(external.every(s=>/\bdefer\b/.test(s)&&!/\basync\b/.test(s)));
 const order=['firebase-app-compat.js','firebase-auth-compat.js','firebase-firestore-compat.js','central-config.js','central-auth.js','shared-nav.js'];
 order.forEach((name,i)=>assert.ok(external[i].includes(name)));
 assert.ok(html.includes("document.addEventListener('DOMContentLoaded',async function(){"));
 assert.ok(html.includes("},{once:true});"));
 for(const m of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi))if(m[1].trim())assert.doesNotThrow(()=>new vm.Script(m[1]));
});

test('homepage branding reflects both exams without claiming full syllabus coverage',()=>{
 assert.ok(html.includes('<title>SkillUp | NEET &amp; JEE Main Practice</title>'));
 assert.ok(html.includes('NEET UG and JEE Main daily starter tests'));
 assert.ok(html.includes('Your daily learning'));
 for(const name of ['Physics','Chemistry','Mathematics','Botany','Zoology'])assert.ok(html.includes('<span class="name">'+name+'</span>'));
 const centre=fs.readFileSync(require('node:path').join(__dirname,'../take-a-test.html'),'utf8');
 assert.ok(centre.includes('not a full-length official NEET or JEE mock examination'));
 const bank=JSON.parse(fs.readFileSync(require('node:path').join(__dirname,'../data/daily-test-starter.json'),'utf8'));
 for(const s of ['Physics','Chemistry','Mathematics']){assert.ok(bank.bank[s].length>=16);assert.ok(bank.numerical[s].length>=4);for(const row of bank.numerical[s]){assert.ok(Array.isArray(row)&&row.length===2&&typeof row[0]==='string'&&row[0].trim()&&Number.isFinite(Number(row[1])));}}
 for(const s of ['Physics','Chemistry','Botany','Zoology'])assert.ok(bank.bank[s].length>=15);
});

test('homepage navigation disclosure supports keyboard and focus exit',()=>{
 const handlers={},attrs={},links=Array.from({length:3},()=>({focus(){doc.activeElement=this;}}));
 const toggle={setAttribute(k,v){attrs[k]=v;},focus(){doc.activeElement=this;},addEventListener(k,v){handlers['toggle:'+k]=v;}};
 const panel={hidden:true,contains:e=>links.includes(e),querySelector:()=>links[0],querySelectorAll:()=>links,addEventListener(){}};
 const doc={activeElement:toggle,getElementById:id=>id==='home-menu-toggle'?toggle:panel,addEventListener(k,v){handlers[k]=v;}};
 const start=html.indexOf('(function(){\n  const toggle=document.getElementById'),end=html.indexOf('</script>',start);
 vm.runInNewContext(html.slice(start,end),{document:doc});
 const key=k=>handlers.keydown({key:k,preventDefault(){}});
 key('ArrowDown');assert.equal(panel.hidden,false);assert.equal(doc.activeElement,links[0]);
 key('End');assert.equal(doc.activeElement,links[2]);
 key('ArrowDown');assert.equal(doc.activeElement,links[0]);
 key('Escape');assert.equal(panel.hidden,true);assert.equal(doc.activeElement,toggle);
 key('ArrowUp');assert.equal(doc.activeElement,links[2]);
 handlers.focusin({target:{}});assert.equal(panel.hidden,true);assert.equal(attrs['aria-expanded'],'false');
 assert.ok(html.includes('role="navigation" aria-label="Main navigation" hidden'));
 assert.ok(!html.includes('role="menuitem"'));
});

test('learning actions preserve public destinations',()=>{assert.ok(html.includes('id="home-resume" href="#subjects"'));assert.ok(html.includes('href="take-a-test.html"'));assert.ok(html.includes('id="subjects"'));assert.ok(!html.includes('<section class="hero">'));assert.ok(fs.existsSync(require('node:path').join(__dirname,'../take-a-test.html')));});

test('homepage has a single h1 and named subject section',()=>{assert.equal((html.match(/<h1\b/g)||[]).length,1);for(const id of ['subjects-heading']){assert.ok(new RegExp('<h2[^>]*id="'+id+'"').test(html));assert.ok(new RegExp('<section[^>]*aria-labelledby="'+id+'"').test(html));}assert.equal((html.match(/<h2\b/g)||[]).length,3);});

test('homepage clears prior account greeting and ignores delayed profile response',async()=>{let observer,ready,resolve;const pending=new Promise(r=>resolve=r);const nodes=Object.fromEntries(['welcomeName','home-xp','home-streak','home-goal','home-resume-status','home-resume'].map(id=>[id,{textContent:'OLD'}]));const auth={currentUser:{uid:'A'},onAuthStateChanged(fn){observer=fn;}};const document={documentElement:{dataset:{}},getElementById:id=>nodes[id],addEventListener(k,fn){ready=fn;}};const start=html.indexOf("document.addEventListener('DOMContentLoaded',async function(){"),end=html.indexOf('</script>',start);vm.runInNewContext(html.slice(start,end),{document,window:{SkillUpAuth:{auth,getProfile:()=>pending}},console});await ready();const old=observer(auth.currentUser);auth.currentUser=null;await observer(null);resolve({name:'OLD'});await old;assert.equal(nodes.welcomeName.textContent,'Your daily learning');for(const id of ['home-xp','home-streak','home-goal'])assert.equal(nodes[id].textContent,'—');assert.equal(document.documentElement.dataset.authenticated,undefined);});
