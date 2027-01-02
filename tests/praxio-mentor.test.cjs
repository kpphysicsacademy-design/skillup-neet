const {test}=require('node:test');
const assert=require('node:assert/strict');
const {allowedPage,recentTrend,guidance,safeLink,positionFraction,positionWithin,isDrag,pageContext,contextualAdvice}=require('../assets/praxio-mentor.js');
const model=require('../assets/study-academic.js');
const row=(uid,correct,wrong,time,exam='NEET',topic='Bohr Energy Levels')=>({user_id:uid,subject:'TestCentre',exam,completed:true,correct_answers:correct,incorrect_answers:wrong,quiz_finished_at:time,responses:[{subject:'Physics',concept:topic,outcome:'incorrect'}]});
test('mentor appears on learning surfaces and never on assessment, auth, rooms or admin routes',()=>{
 for(const p of ['/','/index.html','/learn.html','/profile.html','/daily-progress.html','/physics-home-fast.html','/chemistry-home.html','/zoology-topic-cheat-sheet.html','/physics-force-learn.html','/study-topic.html','/maths-class11-basic-derivatives-class11-learn.html'])assert.equal(allowedPage(p,''),true,p);
 for(const p of ['/take-a-test.html','/physics-si-prefixes-practice.html','/chemistry-mcq.html','/zoology-chapter-test.html','/maths-class11-quiz.html','/central-login.html','/central-register.html','/study-rooms.html','/admin/index.html','/teacher/','/community.html','/physics-bohr-model.html','/physics-si-prefixes-simulator.html','/unknown.html'])assert.equal(allowedPage(p,''),false,p);
 assert.equal(allowedPage('/learn.html','?view=practice'),false);
});
test('personalised guide only considers the signed-in owner, prioritises due reviews and uses real topic evidence',()=>{
 const rows=[row('a',10,10,1000),row('a',15,5,2000),row('b',0,20,3000,'NEET','Other student topic')];
 const reviews=[{topic:'Motion',step:0,due:'2027-01-02'},{topic:'Later',step:1,due:'2027-01-04'},{topic:'Done',step:4,due:'2027-01-01'}];
 const g=guidance(model,rows,reviews,'2027-01-02','a');
 assert.equal(g.stats.attempts,2);assert.equal(g.weak.topic,'Bohr Energy Levels');assert.equal(g.task.action,'review');assert.deepEqual(g.due.map(r=>r.topic),['Motion']);assert.equal(g.trend.delta,25);
 const guest=guidance(model,rows,reviews,'2027-01-02',null);assert.equal(guest.stats.attempts,0);assert.equal(guest.weak,undefined);assert.equal(guest.due.length,0);assert.equal(guest.trend,null);
 const b=guidance(model,rows,[],'2027-01-02','b');assert.equal(b.stats.attempts,1);assert.equal(b.weak.topic,'Other student topic');assert.equal(b.trend,null);
});
test('trend compares only eligible dated tests of the same exam; invalid and undersized histories do not fabricate improvements',()=>{
 assert.equal(recentTrend([row('a',3,2,1000),row('a',4,2,2000)]),null);
 assert.equal(recentTrend([row('a',10,10,1000),row('a',15,5,2000,'JEE')]),null);
 assert.equal(recentTrend([{...row('a',10,10,1000),correct_answers:undefined},row('a',15,5,2000)]),null);
 assert.deepEqual(recentTrend([row('a',15,5,1000),row('a',5,15,2000)]),{exam:'NEET',before:75,now:25,delta:-50});
 assert.equal(recentTrend([row('a',10,10,1000),row('a',15,5,1000)]),null);
});
test('internal-only routes prevent data-driven external navigation',()=>{
 assert.equal(safeLink('physics-bohr-model.html?view=learn'),'/physics-bohr-model.html?view=learn');
 for(const t of ['https://example.org/learn.html','//example.org/test.html','javascript:alert(1)','https://skillupedu.in.evil.example/learn.html','/admin/secret.html'])assert.equal(safeLink(t),'/daily-progress.html?view=study-buddy',t);
});

test('position persists proportionally across screen sizes and clamps off-screen coordinates',()=>{
 const phone={minX:8,minY:8,maxX:262,maxY:460};
 const desktop={minX:8,minY:8,maxX:1160,maxY:680};
 assert.deepEqual(positionFraction(phone,135,234),{x:.5,y:.5});
 assert.deepEqual(positionWithin(desktop,{x:.5,y:.5}),{x:584,y:344});
 assert.deepEqual(positionFraction(phone,-100,2000),{x:0,y:1});
 assert.deepEqual(positionWithin(phone,{x:0,y:1}),{x:8,y:460});
 assert.deepEqual(positionFraction({minX:8,maxX:8,minY:8,maxY:8},8,8),{x:0,y:0});
});
test('small pointer gestures remain taps while intentional movement starts a drag',()=>{
 assert.equal(isDrag(0,0),false);assert.equal(isDrag(4,4),false);
 assert.equal(isDrag(7,0),true);assert.equal(isDrag(-5,-5),true);
});

test('context is grounded in allowed routes, rendered headings and verified revision metadata',()=>{
 const metadata=require('../assets/daily-topic-metadata.js');
 assert.deepEqual(pageContext('/physics-force-learn.html','',{heading:'Force · Learn'}),{subject:'Physics',topic:'Force',kind:'topic'});
 assert.deepEqual(pageContext('/chemistry-home.html','',{heading:'Chemistry learning path'}),{subject:'Chemistry',kind:'subject'});
 assert.deepEqual(pageContext('/zoology-topic-cheat-sheet.html','?concept=Adrenal%20Gland',{heading:'Adrenal Gland'}),{subject:'Zoology',topic:'Adrenal Gland',kind:'topic'});
 assert.deepEqual(pageContext('/botany-quick-learn.html','?concept=Algae',{heading:'ALGAE'}),{subject:'Botany',topic:'ALGAE',kind:'topic'});
 assert.deepEqual(pageContext('/zoology-topic-cheat-sheet.html','?concept=Fake',{heading:'Adrenal Gland'}),{subject:'Zoology',kind:'subject'});
 assert.equal(pageContext('/physics-force-learn.html','?mode=practice',{heading:'Force'}),null);
 assert.equal(pageContext('/physics-path-concept-3.html','',{heading:'Physics learning path'}),null);
 assert.equal(pageContext('/study-topic.html','?topic=mathematics:absolute-value-function',{heading:'Absolute Value Function',revisionReady:false},metadata),null);
 assert.deepEqual(pageContext('/study-topic.html','?topic=mathematics:absolute-value-function',{heading:'Absolute Value Function',revisionReady:true},metadata),{subject:'Mathematics',topic:'Absolute Value Function',id:'mathematics:absolute-value-function',kind:'topic'});
 assert.equal(pageContext('/index.html','',{heading:'Fake topic'}),null);
});
test('contextual advice uses exact owned concept evidence, never cross-subject or another account',()=>{
 const rows=[row('a',10,10,1000,'NEET','Force'),row('b',0,20,2000,'NEET','Force'),row('a',10,10,3000,'NEET','Speed')];
 const g=guidance(model,rows,[{subject:'Physics',topic:'Force',step:0,due:'2027-01-02'}],'2027-01-02','a');
 const c=contextualAdvice({subject:'Physics',topic:'Force',kind:'topic'},g);
 assert.match(c.detail,/1 incorrect, 0 skipped/);assert.match(c.detail,/Review due today/);
 assert.doesNotMatch(c.detail,/2 incorrect/);
 assert.match(contextualAdvice({subject:'Chemistry',topic:'Force',kind:'topic'},g).detail,/No matching/);
 assert.doesNotMatch(contextualAdvice({subject:'Physics',topic:'Force',kind:'topic'},null).detail,/incorrect/);
 assert.equal(contextualAdvice({subject:'Botany',kind:'subject'},g).title,'Botany learning path');
});
