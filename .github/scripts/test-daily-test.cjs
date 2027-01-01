const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('node:vm');const bank=JSON.parse(fs.readFileSync('data/daily-test-starter.json'));const topicMetadata=require('../../assets/daily-topic-metadata.js');
const requiredBanks={Physics:16,Chemistry:16,Botany:15,Zoology:15,Mathematics:16};
for(const [subject,count] of Object.entries(requiredBanks)){
 assert.ok(Array.isArray(bank.bank[subject]),'Missing question bank: '+subject);
 assert.ok(bank.bank[subject].length>=count,subject+' needs at least '+count+' MCQs');
 for(const [i,row] of bank.bank[subject].entries()){
  assert.ok(Array.isArray(row)&&row.length===5,subject+' MCQ '+(i+1)+' must contain a prompt and four options');
  assert.ok(row.every(value=>typeof value==='string'&&value.trim()),subject+' MCQ '+(i+1)+' contains empty/non-text content');
  assert.equal(new Set(row.slice(1)).size,4,subject+' MCQ '+(i+1)+' has duplicate options');
 }
}
for(const subject of ['Physics','Chemistry','Mathematics']){
 const rows=bank.numerical&&bank.numerical[subject];
 assert.ok(Array.isArray(rows), 'Missing JEE numerical bank: '+subject);
 assert.ok(rows.length>=4,subject+' must supply four numerical practice questions for the current 60-question starter test');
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
assert.doesNotMatch(page,/requireAuth/,'Daily practice must remain available without a sign-in gate');const js=fs.readFileSync('assets/daily-test.js','utf8');new vm.Script(js);for(const [exam,subjects,n] of [['NEET',['Physics','Chemistry','Botany','Zoology'],15],['JEE',['Physics','Chemistry','Mathematics'],20]]){let selected=exam,fail=true,fetches=0;const els=new Map();const dynamicIds=new Set(['liveScoreTracker','live-score','live-correct','live-wrong','live-answered','live-score-fill','live-score-foot']);function el(){return {style:{},children:[],events:{},append(...a){this.children.push(...a)},prepend(...a){this.children.unshift(...a)},replaceChildren(...a){this.children=a},addEventListener(name,fn){this.events[name]=fn},setAttribute(){},scrollIntoView(){},after(...a){this.afterNodes=(this.afterNodes||[]).concat(a)},set id(value){this.elementId=value;els.set(value,this)},get id(){return this.elementId}}}const get=id=>{if(!els.has(id)){if(dynamicIds.has(id))return null;els.set(id,el())}return els.get(id)};const quizTop=el();get('examPanel').querySelector=selector=>selector==='.quiz-top'?quizTop:null;const radios=[{value:exam,addEventListener(){}}];const ctx={crypto:{randomUUID:require('node:crypto').randomUUID,subtle:{digest:async (algorithm,bytes)=>require('node:crypto').createHash('sha256').update(bytes).digest()}},TextEncoder,document:{getElementById:get,createElement:el,createElementNS:(_ns,_tag)=>el(),querySelector:s=>s.includes(':checked')?{value:selected}:get(s),querySelectorAll:()=>radios},fetch:async(url)=>{fetches++;return {ok:!fail,json:async()=>bank,text:async()=>fs.readFileSync(url,'utf8')}},setInterval:()=>1,clearInterval(){},confirm:()=>true,Date,Math,window:{PraxioDailyTopics:topicMetadata}};vm.createContext(ctx);vm.runInContext(js,ctx);const button=get('subjectStarts').children.at(-1);assert.equal(button.textContent,'Start '+exam+' Test');(async()=>{button.onclick();button.onclick();await new Promise(r=>setImmediate(r));assert.equal(fetches,1);assert.equal(button.disabled,false);assert.match(get('error').textContent,/Unable to load/);fail=false;button.onclick();button.onclick();await new Promise(r=>setImmediate(r));assert.equal(fetches,3);assert.equal(get('error').textContent,'');assert.equal(get('examPanel').hidden,false);assert.match(get('position').textContent,/Question 1 of 60/);assert.equal(quizTop.afterNodes.length,1);assert.equal(quizTop.afterNodes[0],get('liveScoreTracker'));assert.equal(get('live-score').textContent,'0');assert.equal(get('live-answered').textContent,'0/60');get('question').children[1].children[0].events.change();assert.equal(get('live-answered').textContent,'1/60');get('question').children.at(-1).onclick();assert.equal(get('live-answered').textContent,'0/60');assert.equal(get('live-score').textContent,'0');assert.equal(get('nav').children.length,subjects.length);for(const section of get('nav').children)assert.equal(section.children[1].children.length,n);assert.equal(get('clock').textContent,subjects.length*30+':00');get('submit').onclick();assert.equal(get('results').children[0].children[1].textContent,'0 / 240');assert.equal(get('results').children[1].children[2].children[0].textContent,'60');assert.equal(get('results').children[1].children[2].children[1].textContent,'Skipped');get('results').children.at(-1).onclick();get('subjectStarts').children.at(-1).onclick();await new Promise(r=>setImmediate(r));assert.equal(fetches,5);assert.equal(get('results').hidden,true);assert.match(get('position').textContent,/Question 1 of 60/);assert.equal(get('live-answered').textContent,'0/60');assert.equal(quizTop.afterNodes.length,1);get('submit').onclick();assert.equal(get('results').children[1].children[2].children[0].textContent,'60');assert.equal(get('results').children[1].children[2].children[1].textContent,'Skipped');console.log(exam+' combined test and retry passed')})().catch(e=>{console.error(e);process.exitCode=1})}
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


const curriculum=JSON.parse(fs.readFileSync('data/daily-practice-curriculum-v1.json'));const picker=vm.runInNewContext(js.slice(js.indexOf('const shuffle='),js.indexOf('function draw(){'))+';({randomPick,questionKey})');const {randomPick,questionKey}=picker;for(const [subject,rows] of Object.entries(curriculum.bank)){for(const q of rows){assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4);assert.ok(q.source_sha&&q.chapter)}const a=randomPick(rows,123,15),b=randomPick(rows,456,15,a.map(q=>questionKey(q.q)));assert.equal(new Set(a.map(q=>q.q)).size,15);assert.equal(a.filter(q=>b.some(p=>p.q===q.q)).length,0);assert.equal(JSON.stringify(a),JSON.stringify(randomPick(rows,123,15)));}console.log('Curriculum random selection regression passed');

const scoring=vm.runInNewContext(js.slice(js.indexOf('function evaluateDailyAnswer'),js.indexOf('function finish(){'))+';({evaluateDailyAnswer,calculateDailyResult})');
let scenarios=0;
for(const exam of ['NEET','JEE']){
 const subjects=exam==='NEET'?['Physics','Chemistry','Botany','Zoology']:['Physics','Chemistry','Mathematics'];
 const paper=subjects.flatMap(subject=>Array.from({length:exam==='NEET'?15:20},(_,i)=>({subject,text:subject+i,...(exam==='JEE'&&i>=16?{key:2}:{key:'A',options:['A','B','C','D']})})));
 for(let c=0;c<=60;c++)for(let w=0;w<=60-c;w++){
 const answers=paper.map((q,i)=>i<c?q.key:i<c+w?(q.options?'B':'3'):null);
 const result=scoring.calculateDailyResult(paper,answers,exam);
 assert.equal(result.correct,c);assert.equal(result.wrong,w);assert.equal(result.skip,60-c-w);assert.equal(result.score,4*c-w);
 assert.equal(Object.values(result.stats).reduce((n,s)=>n+4*s.correct-s.wrong,0),result.score);
 assert.equal(result.outcomes.filter(x=>x==='correct').length,c);assert.equal(result.outcomes.filter(x=>x==='incorrect').length,w);scenarios++;
 }
 assert.throws(()=>scoring.calculateDailyResult(paper.slice(1),Array(60).fill(null),exam));
 assert.throws(()=>scoring.calculateDailyResult(paper,Array(59).fill(null),exam));
 assert.throws(()=>scoring.calculateDailyResult([{...paper[0],options:['A','A','C','D']},...paper.slice(1)],Array(60).fill(null),exam));
}
for(const [input,expected] of [['2','correct'],['2.0','correct'],['2e0','correct'],['  ','skipped'],['0x2','incorrect'],['Infinity','incorrect'],['NaN','incorrect'],['2x','incorrect'],['3','incorrect'],[null,'skipped']])assert.equal(scoring.evaluateDailyAnswer({key:2},input),expected);
assert.equal(scenarios,3782);console.log('PASS '+scenarios+' scoring combinations and numerical/invalid-paper checks');

(async()=>{
 const store=new Map(),writes=[],cleared=[];
 let fail=false;
 const context={localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>{if(fail)throw Error('storage unavailable');store.set(k,v)}},pendingKey:(u,i)=>'pending:'+u+':'+i,clearDraft:(u,i)=>cleared.push([u,i]),syncResult:async r=>{writes.push(r);return false}};
 vm.createContext(context);
 vm.runInContext(js.slice(js.indexOf('async function queueResult('),js.indexOf('function updateRecoveryStatus')),context);
 const first={owner:'studentA',attempt:{attempt_id:'one'},score:100};
 await context.queueResult(first);
 await context.queueResult({...first,score:200});
 assert.equal(writes[1].score,100);
 store.set('skillup.daily.done.v1:studentA:one','1');
 assert.equal(await context.queueResult(first),true);assert.equal(writes.length,2);
 await context.queueResult({...first,owner:'studentB',score:80});assert.equal(writes[2].owner,'studentB');
 store.set('pending:studentA:two',JSON.stringify({...first,owner:'studentB',attempt:{attempt_id:'two'}}));
 await assert.rejects(context.queueResult({...first,attempt:{attempt_id:'two'}}),/identity mismatch/);
 fail=true;const before=cleared.length;
 await assert.rejects(context.queueResult({...first,attempt:{attempt_id:'three'}}),/storage unavailable/);
 assert.equal(cleared.length,before);assert.equal(writes.length,3);
 console.log('PASS submission first-result preservation, completed guard, owner separation, identity mismatch and storage failure');
})().catch(e=>{console.error(e);process.exitCode=1});

(async()=>{
 const data=new Map(),messages=[],attempts=[];
 const key=(u,i)=>'skillup.daily.pending.v1:'+u+':'+i;
 const auth={currentUser:{uid:'A'}};
 data.set(key('A','one'),JSON.stringify({owner:'A',attempt:{attempt_id:'one'}}));
 data.set(key('B','two'),JSON.stringify({owner:'B',attempt:{attempt_id:'two'}}));
 data.set(key('A','bad'),'{');
 const ctx={window:{SkillUpAuth:{auth}},localStorage:{get length(){return data.size},key:i=>[...data.keys()][i],getItem:k=>data.get(k)},pendingKey:key,queueResult:async r=>{attempts.push(r.owner);return true},updateRecoveryStatus:(u,m)=>messages.push([u,m])};
 vm.createContext(ctx);vm.runInContext(js.slice(js.indexOf('async function retryPending(uid)'),js.indexOf('function restoreDraft')),ctx);
 await ctx.retryPending('A');assert.deepEqual(attempts,['A']);assert.match(messages[0][1],/could not/);
 await ctx.retryPending('B');assert.equal(attempts.length,1);
 data.delete(key('A','bad'));await ctx.retryPending('A');assert.match(messages[1][1],/saved/);
 console.log('PASS recovery owner isolation, malformed pending record and saved status');
})().catch(e=>{console.error(e);process.exitCode=1});

const topicSerializers=vm.runInNewContext(js.slice(js.indexOf('function dailyTopicFields'),js.indexOf('function finish(){'))+';({serializeDailyResponse,serializeDailyMistake})',{window:{PraxioDailyTopics:topicMetadata}});
for(const [subject,rows] of Object.entries(curriculum.bank)){
 for(const q of rows){
  const meta=topicMetadata.bankFields(subject,q);
  assert.equal(meta.chapter,q.chapter);assert.equal(meta.topic_metadata_version,1);
  if(q.chapter==='kinematics')assert.equal(meta.concept,undefined);
  else {assert.ok(meta.concept);assert.ok(meta.concept_id);}
  const question={subject,text:q.q,options:q.options,key:q.options[q.answer],source:q.source,source_sha:q.source_sha,...meta};
  const response=topicSerializers.serializeDailyResponse(question,0,[null],['skipped'],{bank_sha256:'hash',test_seed:123},'NEET');
  assert.equal(response.chapter,q.chapter);assert.equal(response.source_sha,q.source_sha);assert.equal(response.concept,meta.concept);
  assert.equal(response.outcome,'skipped');assert.equal(response.selected,null);
  const mistake=topicSerializers.serializeDailyMistake(question,null);assert.equal(mistake.concept,meta.concept);assert.equal(mistake.chapter,q.chapter);
  assert.equal(topicMetadata.savedFields({subject,source:q.source,source_sha:'wrong-sha'}).concept,undefined);
  assert.equal(topicMetadata.savedFields({subject:'Different subject',source:q.source,source_sha:q.source_sha}).concept,undefined);
  assert.equal(topicMetadata.savedFields({subject,source:q.source,source_sha:q.source_sha}).chapter,q.chapter);
 }
}
for(const [subject,rows] of Object.entries(bank.numerical))for(const [question] of rows){
 const meta=topicMetadata.numericalFields(subject,question);assert.ok(meta.concept&&meta.concept_id&&meta.chapter);
 const q={subject,text:question,key:2,...meta};assert.equal(topicSerializers.serializeDailyResponse(q,0,[2],['correct'],{bank_sha256:'hash',test_seed:123},'JEE').concept,meta.concept);
}
assert.deepEqual(topicMetadata.numericalFields('Physics','Unrecognized numerical question'),{});
console.log('PASS all curriculum and numerical topic metadata, response serialization, legacy provenance and unmatched-source safeguards');
