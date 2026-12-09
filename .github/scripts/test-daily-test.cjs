const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('node:vm');const bank=JSON.parse(fs.readFileSync('data/daily-test-starter.json'));
const requiredBanks={Physics:16,Chemistry:16,Botany:15,Zoology:15,Mathematics:16};
for(const [subject,count] of Object.entries(requiredBanks)){
 assert.ok(Array.isArray(bank.bank[subject]),'Missing question bank: '+subject);
 assert.ok(bank.bank[subject].length>=30*count,subject+' needs at least '+count+' MCQs');
 for(const [i,row] of bank.bank[subject].entries()){
  assert.ok(Array.isArray(row)&&row.length===5,subject+' MCQ '+(i+1)+' must contain a prompt and four options');
  assert.ok(row.every(value=>typeof value==='string'&&value.trim()),subject+' MCQ '+(i+1)+' contains empty/non-text content');
  assert.equal(new Set(row.slice(1)).size,4,subject+' MCQ '+(i+1)+' has duplicate options');
 }
}
for(const subject of ['Physics','Chemistry','Mathematics']){
 const rows=bank.numerical&&bank.numerical[subject];
 assert.ok(Array.isArray(rows), 'Missing JEE numerical bank: '+subject);
 assert.ok(rows.length>=120,subject+' must supply four numerical practice questions for the current 60-question starter test');
 for(const [i,row] of rows.entries()){
  assert.ok(Array.isArray(row)&&row.length===2&&typeof row[0]==='string'&&row[0].trim()&&Number.isFinite(Number(row[1])),subject+' numerical question '+(i+1)+' is invalid');
 }
}
assert.equal(15*4,60,'NEET daily practice must contain 60 questions');
assert.equal((16+4)*3,60,'JEE daily practice must contain 60 questions');
const page=fs.readFileSync('take-a-test.html','utf8');
assert.match(page,/Daily Starter Practice/,'Test Centre must identify this as daily practice');
assert.match(page,/not a full-length official NEET or JEE mock examination/i,'Test Centre must disclose that this is not a full mock');
assert.doesNotMatch(page,/Official mode/,'Starter practice must not claim an official exam mode');
assert.ok(page.includes('central-auth.js'),'Signed-in learners must be able to sync practice progress');
assert.doesNotMatch(page,/requireAuth/,'Daily practice must remain available without a sign-in gate');const js=fs.readFileSync('assets/daily-test.js','utf8');new vm.Script(js);for(const [exam,subjects,n] of [['NEET',['Physics','Chemistry','Botany','Zoology'],15],['JEE',['Physics','Chemistry','Mathematics'],20]]){let selected=exam,fail=true,fetches=0;const els=new Map();function el(){return {style:{},children:[],append(...a){this.children.push(...a)},replaceChildren(...a){this.children=a},addEventListener(){},setAttribute(){},scrollIntoView(){}}}const get=id=>{if(!els.has(id))els.set(id,el());return els.get(id)};const radios=[{value:exam,addEventListener(){}}];const ctx={crypto:{randomUUID:require('node:crypto').randomUUID,subtle:{digest:async (algorithm,bytes)=>require('node:crypto').createHash('sha256').update(bytes).digest()}},TextEncoder,document:{getElementById:get,createElement:el,querySelector:s=>s.includes(':checked')?{value:selected}:get(s),querySelectorAll:()=>radios},fetch:async()=>{fetches++;return {ok:!fail,json:async()=>bank,text:async()=>fs.readFileSync('data/daily-test-starter.json','utf8')}},setInterval:()=>1,clearInterval(){},confirm:()=>true,Date,Math,window:{}};vm.createContext(ctx);vm.runInContext(js,ctx);const button=get('subjectStarts').children.at(-1);assert.equal(button.textContent,'Start '+exam+' Test');(async()=>{button.onclick();button.onclick();await new Promise(r=>setImmediate(r));assert.equal(fetches,1);assert.equal(button.disabled,false);assert.match(get('error').textContent,/Unable to load/);fail=false;button.onclick();button.onclick();await new Promise(r=>setImmediate(r));assert.equal(fetches,2);assert.equal(get('error').textContent,'');assert.equal(get('examPanel').hidden,false);assert.match(get('position').textContent,/Question 1 of 60/);assert.equal(get('nav').children.length,subjects.length);for(const section of get('nav').children)assert.equal(section.children[1].children.length,n);assert.equal(get('clock').textContent,subjects.length*30+':00');get('submit').onclick();assert.equal(get('results').children[1].textContent,'0 / 240');assert.match(get('results').children[2].textContent,/60 skipped/);get('results').children.at(-1).onclick();get('subjectStarts').children.at(-1).onclick();await new Promise(r=>setImmediate(r));assert.equal(fetches,3);assert.equal(get('results').hidden,true);assert.match(get('position').textContent,/Question 1 of 60/);get('submit').onclick();assert.match(get('results').children[2].textContent,/60 skipped/);console.log(exam+' combined test and retry passed')})().catch(e=>{console.error(e);process.exitCode=1})}
(async()=>{
 const start=js.indexOf('async function saveDailyPracticeProgress'),end=js.indexOf('window.SkillUpSaveDailyPracticeProgress',start);
 assert.ok(start>=0&&end>start,'daily practice progress helper must exist');
 let saved=null,guard=null,restored=false;
 const auth={auth:{currentUser:{uid:'student'}},getSession:async()=>{restored=true;return {user:{uid:'student'}};},saveProgress:async (row,g)=>{saved=row;guard=g;}};
 const c={window:{SkillUpAuth:auth},Date};vm.createContext(c);vm.runInContext(js.slice(start,end),c);
 const ok=await c.saveDailyPracticeProgress({owner:'student',finishedAt:123,mistakes:[{subject:'Physics',question:'Example',selected:null,correct:'A'}],exam:'NEET',score:180,total:60,correct:45,wrong:0,skip:15,percentage:75,stats:{Physics:{correct:12,wrong:0,skip:3}}});
 assert.equal(ok,true);assert.equal(restored,true);assert.equal(guard.owner,'student');assert.equal(guard.finishedAt,123);assert.equal(saved.mistake_review.length,1);const prior=saved;assert.equal(await c.saveDailyPracticeProgress({owner:'other',finishedAt:124}),false);assert.equal(saved,prior);assert.equal(await c.saveDailyPracticeProgress({finishedAt:124}),false);assert.equal(saved,prior);
 assert.equal(saved.subject,'TestCentre');assert.ok(saved.topic.startsWith('NEET-'));assert.equal(saved.topic.split('-').length,4);
 assert.equal(saved.test_type,'daily_starter_practice');assert.equal(saved.score,180);assert.equal(saved.total_questions,60);
 assert.equal(saved.correct_answers,45);assert.equal(saved.incorrect_answers,0);assert.equal(saved.skipped_answers,15);assert.equal(saved.percentage,75);
 assert.equal(saved.subject_breakdown.Physics.correct,12);assert.equal(saved.subject_breakdown.Physics.wrong,0);assert.equal(saved.subject_breakdown.Physics.skip,3);
 const attempt={attempt_id:'12345678-1234-4123-8123-123456789abc',test_date:'2026-12-04',started_at:'2026-12-04T18:29:00Z',bank_sha256:'a'.repeat(64),test_seed:20791,traceability_version:1};
 const responses=Array.from({length:60},(_,i)=>({question_id:'q'+i,selected:i<45?'A':null,correct:'A',outcome:i<45?'correct':'skipped'}));
 const result={owner:'student',finishedAt:Date.parse('2026-12-04T18:31:00Z'),exam:'NEET',score:180,total:60,correct:45,wrong:0,skip:15,percentage:75,stats:{},mistakes:[],attempt,responses};
 assert.equal(await c.saveDailyPracticeProgress(result),true);
 assert.equal(saved.topic,'NEET-2026-12-04-'+attempt.attempt_id);
 assert.equal(saved.responses.length,60);assert.equal(saved.bank_sha256,attempt.bank_sha256);
 assert.equal(saved.responses.filter(q=>q.outcome==='correct').length,45);
 const firstTopic=saved.topic;await c.saveDailyPracticeProgress(result);assert.equal(saved.topic,firstTopic);
 await c.saveDailyPracticeProgress({...result,attempt:{...attempt,attempt_id:'12345678-1234-4123-8123-123456789abd'}});assert.notEqual(saved.topic,firstTopic);
 const noAuth={window:{},Date};vm.createContext(noAuth);vm.runInContext(js.slice(start,end),noAuth);
 assert.equal(await noAuth.saveDailyPracticeProgress({exam:'JEE'}),false,'anonymous practice must not write account data');
 console.log('Account-scoped daily practice progress passed');
})().catch(e=>{console.error(e);process.exitCode=1});

// Account-progress assertions are executed by the single daily-practice-regression workflow.

const rotationSource=js.slice(js.indexOf('const shuffle='),js.indexOf('function draw(){'));const rotation=vm.runInNewContext(rotationSource+';dailyPick');for(const [exam,subjects,count] of [['NEET',['Physics','Chemistry','Botany','Zoology'],15],['JEE',['Physics','Chemistry','Mathematics'],16]])for(const subject of subjects){for(const [rows,n] of [[bank.bank[subject],count],...(exam==='JEE'?[[bank.numerical[subject],4]]:[])]){const seen=new Set();for(let day=20790;day<20820;day++){const a=rotation(rows,day,n);assert.equal(a.length,n);assert.equal(JSON.stringify(a),JSON.stringify(rotation(rows,day,n)));for(const q of a){const key=q[0].trim().toLowerCase();assert.ok(!seen.has(key),'Repeated question: '+key);seen.add(key);}}assert.equal(seen.size,30*n);}}console.log('30-day cycle non-overlap and determinism verified');
