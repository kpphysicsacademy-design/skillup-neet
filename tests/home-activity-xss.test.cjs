const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
test('removed activity cannot render stored markup or query student progress',()=>{
 for(const marker of ['homeActivity','activity-heading','RECENT ACTIVITY','Explore Community','skillup_progress','resumeConcept','createDocumentFragment']) assert.ok(!html.includes(marker),marker);
});
test('homepage external scripts defer in dependency order and inline scripts parse',()=>{
 const scripts=[...html.matchAll(/<script\b([^>]*)>/gi)].map(m=>m[1]);
 const external=scripts.filter(s=>/\bsrc=/.test(s));
 assert.equal(external.length,9);
 assert.ok(external.every(s=>/\bdefer\b/.test(s)&&!/\basync\b/.test(s)));
 const order=['firebase-app-compat.js','firebase-auth-compat.js','firebase-firestore-compat.js','central-config.js','central-auth.js','shared-nav.js','physics-400-concepts-base.js','assets/home-learning-curriculum.js','assets/home-learning-weekly.js'];
 order.forEach((name,i)=>assert.ok(external[i].includes(name)));
 for(const m of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi))if(m[1].trim())assert.doesNotThrow(()=>new vm.Script(m[1]));
});

test('homepage branding reflects both exams without claiming full syllabus coverage',()=>{
 assert.ok(html.includes('<title>Praxio | Learn, Practise &amp; Master</title>'));
 assert.ok(html.includes('focused practice and daily tests.'));
 assert.ok(html.includes('Choose your subject'));
 for(const name of ['Physics','Chemistry','Mathematics','Botany','Zoology'])assert.ok(new RegExp('<a class="hl-subject-home" href="[^"]+">'+name+'</a>').test(html));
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

test('learning actions preserve public destinations',()=>{for(const route of ['physics','chemistry','botany','zoology','maths'])assert.ok(html.includes('href="'+route+'-home.html"'));assert.ok(html.includes('href="take-a-test.html"'));assert.ok(html.includes('id="subjects"'));assert.ok(!html.includes('<section class="hero">'));assert.ok(fs.existsSync(require('node:path').join(__dirname,'../take-a-test.html')));});

test('homepage has a single h1 and named subject section',()=>{assert.equal((html.match(/<h1\b/g)||[]).length,1);for(const id of ['subjects-heading']){assert.ok(new RegExp('<h2[^>]*id="'+id+'"').test(html));assert.ok(new RegExp('<section[^>]*aria-labelledby="'+id+'"').test(html));}assert.ok(html.includes('<h1 id="home-hero-title">'));assert.ok(html.includes('<h2>Review &amp; progress</h2>'));});

test('homepage markup does not directly read private data; separate learning module is owner scoped',()=>{
 const body=html.slice(html.indexOf('<body>'));
 for(const marker of ['Your daily learning','Continue Learning','welcomeName','home-xp','home-streak','home-goal','getProfile','getProgress','onAuthStateChanged','dataset.authenticated'])assert.ok(!body.includes(marker),marker);
 const weekly=fs.readFileSync(require('node:path').join(__dirname,'../assets/home-learning-weekly.js'),'utf8');
 const auth=fs.readFileSync(require('node:path').join(__dirname,'../central-auth.js'),'utf8');
 assert.match(weekly,/r&&r\.user_id===uid/);
 assert.ok(weekly.includes("api.getProgress('TestCentre')"));
 assert.ok(weekly.includes('ticket===generation&&api.auth.currentUser?.uid===user.uid'));
 assert.ok(weekly.includes("localStorage.getItem('skillup-last-learn:'+enc(uid)"));
 assert.ok(weekly.includes('n.textContent=t'));
 assert.ok(auth.includes(".where('user_id','==',user.uid)"));
 assert.ok(auth.includes('row.user_id===user.uid'));
 assert.ok(auth.includes('sessionEpoch!==epoch||auth.currentUser?.uid!==user.uid'));
 assert.ok(!html.includes('href="community.html"'));
 assert.ok(html.includes('href="daily-progress.html?view=community"'));
});
