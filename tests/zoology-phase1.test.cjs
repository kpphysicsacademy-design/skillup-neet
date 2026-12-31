const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const pathModule=path;
const home=fs.readFileSync(path.join(__dirname,'../zoology-home.html'),'utf8');
const quiz=fs.readFileSync(path.join(__dirname,'../zoology-mcq.html'),'utf8');
const quickLearn=fs.readFileSync(path.join(__dirname,'../zoology-quicklearn.html'),'utf8');
const cheatSheet=fs.readFileSync(path.join(__dirname,'../zoology-topic-cheat-sheet.html'),'utf8');
const start=home.indexOf('var units='),end=home.indexOf('var p=document',start);
assert.ok(start>=0&&end>start);
const ctx={};vm.createContext(ctx);vm.runInContext(home.slice(start,end),ctx);
test('all catalog IDs unique',()=>{assert.equal(new Set(ctx.a.map(x=>x.id)).size,ctx.a.length);assert.equal(ctx.units.length,14);});
test('Biodiversity titles have distinct IDs',()=>{const rows=ctx.a.filter(x=>x.c==='Biodiversity');assert.equal(rows.length,2);assert.notEqual(rows[0].id,rows[1].id);});
test('resume uses the full catalog and resolves duplicate legacy Biodiversity records deterministically',()=>{
 assert.match(home,/render\(target\?target\.u:null\)/,'resume must render and open the resolved unit, including late catalogue concepts');
 assert.ok(ctx.a.at(-1).ix>20);
 const start=home.indexOf('function resolveResumeTarget('),end=home.indexOf('var target=resolveResumeTarget',start);
 assert.ok(start>=0&&end>start);
 const c={};vm.createContext(c);vm.runInContext(home.slice(start,end),c);
 const rows=ctx.a.filter(x=>x.c==='Biodiversity');
 assert.equal(rows.length,2);
 const legacy=c.resolveResumeTarget(ctx.a,'','biodiversity');
 assert.equal(legacy.n,'Diversity in Living World');
 assert.equal(c.resolveResumeTarget(ctx.a,rows[1].id,'biodiversity').id,rows[1].id);
});
test('quiz loader does not fall back to unrelated global array',()=>{assert.doesNotMatch(quiz,/\|\|arrays\[0\]/);});

const loaderStart=quiz.indexOf('function slug('),loaderEnd=quiz.indexOf('function loadBank(',loaderStart);
assert.ok(loaderStart>=0&&loaderEnd>loaderStart);
const loaderSource=quiz.slice(loaderStart,loaderEnd);
function loaderContext(conceptId=''){const c={conceptId,encodeURIComponent};vm.createContext(c);vm.runInContext(loaderSource,c);return c;}
test('Biodiversity quiz has a validated embedded fallback when the static bank request fails',()=>{
 const marker=quiz.indexOf('// Last-resort embedded copy of the canonical 30-question bank.');
 assert.ok(marker>=0,'embedded fallback marker must exist');
 const start=quiz.indexOf('const fallback=',marker);
 const end=quiz.indexOf(';\n  const rows=resolveBankArray',start);
 assert.ok(start>=0&&end>start,'embedded fallback array must be present');
 const expression=quiz.slice(start+'const fallback='.length,end);
 const c={};vm.createContext(c);
 vm.runInContext('this.rows='+expression,c);
 assert.equal(c.rows.length,30);
 assert.ok(c.rows.every(row=>row&&typeof row.q==='string'&&row.q.trim()&&Array.isArray(row.o)&&row.o.length>=2&&Number.isInteger(row.a)&&row.a>=0&&row.a<row.o.length));
});
test('Biodiversity uses the shared resilient loader with both URL fallbacks',()=>{
 const start=quiz.indexOf('async function loadBiodiversityBank(){');
 const end=quiz.indexOf('\nasync function load(){',start);
 assert.ok(start>=0&&end>start,'dedicated Biodiversity loader must exist');
 const block=quiz.slice(start,end);
 assert.match(block,/return\s+(?:await\s+)?loadBank\(file\)/);
 assert.doesNotMatch(block,/document\.createElement\(['"]script['"]\)/);
 const genericStart=quiz.indexOf('function loadBank(file){');
 const genericEnd=quiz.indexOf('\nasync function persistZoologyProgress',genericStart);
 const generic=quiz.slice(genericStart,genericEnd);
 assert.ok(generic.includes("new URL('/question-banks/'+file,location.origin)"));
 assert.ok(generic.includes("new URL('question-banks/'+file,document.baseURI)"));
});
test('Diversity in Living World Biodiversity route is not redirected away from its dedicated bank',()=>{
 assert.doesNotMatch(quiz,/conceptId===['"]zoo-Diversity%20in%20Living%20World--Biodiversity['"]\)\s*\{\s*location\.replace/);
 const id='zoo-Diversity%20in%20Living%20World--Biodiversity';
 assert.equal(loaderContext(id).candidates('Biodiversity')[0],'biodiversity-question-bank.js');
});
test('dedicated animal-organisation routes preserve concept identity and resolve their exact banks',()=>{
 const routes={
  'zoo-Diversity%20in%20Living%20World--Diploblastic%20and%20Triploblastic%20Organisation':'zoology-diploblastic-and-triploblastic-organisation.html',
  'zoo-Diversity%20in%20Living%20World--Coelom%20and%20Body%20Cavity':'zoology-coelom-and-body-cavity.html'
 };
 const routeBlock=quiz.slice(quiz.indexOf('const dedicated='),quiz.indexOf(';',quiz.indexOf('const dedicated='))+1);
 for(const [id,file] of Object.entries(routes)){
  assert.ok(routeBlock.includes(id+'":"'+file),id+' must retain its dedicated route');
  assert.ok(fs.existsSync(pathModule.join(__dirname,'..',file)),'missing dedicated route '+file);
  const conceptName=decodeURIComponent(id.split('--')[1]);
  const expected=loaderContext(id).candidates(conceptName)[0];
  assert.ok(fs.existsSync(pathModule.join(__dirname,'../question-banks',expected)),'missing dedicated bank '+expected);
  assert.ok(fs.readFileSync(pathModule.join(__dirname,'..',file),'utf8').includes('const conceptId='+JSON.stringify(id)+';'),'dedicated route must preserve concept identity');
 }
});
test('duplicate Biodiversity routes select the correct independent bank',()=>{
 const ecology=ctx.a.find(x=>x.c==='Biodiversity'&&x.n==='Ecology and Environment');
 assert.ok(ecology);
 assert.equal(JSON.stringify(loaderContext(ecology.id).candidates('Biodiversity')),JSON.stringify(['biodiversity-patterns-question-bank.js']));
 assert.equal(JSON.stringify(loaderContext().candidates('Biodiversity')),JSON.stringify(['biodiversity-question-bank.js']));
 assert.equal(JSON.stringify(loaderContext('zoo-Diversity%20in%20Living%20World--Biodiversity').candidates('Biodiversity')),JSON.stringify(['biodiversity-question-bank.js']));
});
test('taxonomy and Darwin aliases point to real canonical files',()=>{
 assert.equal(loaderContext().candidates('Taxonomy and Systematics')[0],'taxonomy-and-systematics-question-bank.js');
 assert.equal(loaderContext().candidates("Darwin's Natural Selection")[0],'darwin-natural-selection-question-bank.js');
});
test('question-bank filenames resolve only their declared global arrays',()=>{
 const fixtures={
  'zoology-enzymes-question-bank.js':'skillUpZoologyEnzymesQuestions',
  'biodiversity-question-bank.js':'skillUpBiodiversityQuestions',
  'biodiversity-patterns-question-bank.js':'skillUpBiodiversityPatternsQuestions',
  'taxonomy-and-systematics-question-bank.js':'skillUpTaxonomySystematicsQuestions',
  'darwin-natural-selection-question-bank.js':'skillUpDarwinsNaturalSelectionQuestions'
 };
 for(const [file,globalName] of Object.entries(fixtures)){
  const source=fs.readFileSync(path.join(__dirname,'../question-banks',file),'utf8');
  assert.ok(source.includes('window.'+globalName),file+' must define '+globalName);
  const row={q:'Q',o:['A','B'],a:0},c=loaderContext();
  const scope={[globalName]:[row]};
  assert.equal(c.resolveBankArray(file,scope)[0],row);
 }
});
test('loader rejects an unrelated question-bank global instead of silently using it',()=>{
 const c=loaderContext(),unrelated=[{q:'wrong',o:['A','B'],a:0}];
 assert.equal(c.resolveBankArray('taxonomy-and-systematics-question-bank.js',{skillUpWrongQuestions:unrelated}),null);
});

test('completed Zoology quiz saves progress through the signed-in account adapter',async()=>{
 const conceptId='zoo-Ecology%20and%20Environment--Biodiversity';
 let saved=null;
 const c={conceptId,requested:'Biodiversity',window:{SkillUpAuth:{saveProgress:async row=>{saved=row;}}}};
 vm.createContext(c);
 const start=quiz.indexOf('async function persistZoologyProgress'),end=quiz.indexOf('function startZoologyQuiz',start);
 assert.ok(start>=0&&end>start);
 vm.runInContext(quiz.slice(start,end),c);
 assert.equal(await c.persistZoologyProgress(24,30,80),true);
 assert.equal(saved.subject,'Zoology');
 assert.equal(saved.topic,conceptId,'duplicate concept titles must be stored with their unit-qualified ID');
 assert.equal(saved.concept,'Biodiversity');
 assert.equal(saved.concept_id,conceptId);
 assert.equal(saved.completed,true);
 assert.equal(saved.score,24);
 assert.equal(saved.total_questions,30);
 assert.equal(saved.percentage,80);
 assert.equal(saved.xp,240);
});
test('progress persistence does not write when the account adapter is unavailable',async()=>{
 const c={conceptId:'',requested:'Aves',window:{}};
 vm.createContext(c);
 const start=quiz.indexOf('async function persistZoologyProgress'),end=quiz.indexOf('function startZoologyQuiz',start);
 vm.runInContext(quiz.slice(start,end),c);
 assert.equal(await c.persistZoologyProgress(10,30,33),false);
});

test('all inline scripts in Zoology entry pages parse before deployment',()=>{
 for(const file of ['zoology-mcq.html','zoology-quicklearn.html','zoology-topic-cheat-sheet.html','zoology-home.html','zoology-chapter-test.html']){
  const source=fs.readFileSync(path.join(__dirname,'..',file),'utf8');
  const scripts=[...source.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(match=>match[1]).filter(code=>code.trim());
  for(const [index,code] of scripts.entries())assert.doesNotThrow(()=>new vm.Script(code,{filename:file+' inline script '+index}),file+' inline script '+index);
 }
});
test('What is Living quiz route resolves its dedicated 30-question bank',()=>{
 const source=fs.readFileSync(path.join(__dirname,'../question-banks/what-is-living-question-bank.js'),'utf8');
 const context={window:{}};vm.createContext(context);vm.runInContext(source,context);
 const bank=context.window.skillUpWhatIsLivingQuestions;
 assert.ok(Array.isArray(bank));
 assert.equal(bank.length,30);
 assert.ok(bank.every(row=>row&&typeof row.q==='string'&&Array.isArray(row.o)&&row.o.length>=2&&Number.isInteger(row.a)&&row.a>=0&&row.a<row.o.length));
});

test('every Zoology catalog concept resolves to an executable dedicated MCQ bank',()=>{
 const catalogContext={};vm.createContext(catalogContext);vm.runInContext(home.slice(start,end),catalogContext);
 const problems=[],bankCache=new Map();let checked=0;
 for(const unit of catalogContext.units){
  for(const concept of unit[1]){
   const conceptName=concept[0];
   const id='zoo-'+encodeURIComponent(unit[0])+'--'+encodeURIComponent(conceptName);
   const file=loaderContext(id).candidates(conceptName)[0];
   const bankPath=pathModule.join(__dirname,'../question-banks',file);
   if(!fs.existsSync(bankPath)){problems.push('Missing bank: '+unit[0]+' / '+conceptName+' -> '+file);continue;}
   if(!bankCache.has(file)){
    let result={valid:false,error:''};
    try{
     const bankContext={window:{}};vm.createContext(bankContext);
     vm.runInContext(fs.readFileSync(bankPath,'utf8'),bankContext);
     const resolver=loaderContext(id);
     const rows=resolver.resolveBankArray(file,bankContext.window);
     const valid=Array.isArray(rows)&&rows.length>=30&&rows.every(row=>
      row&&typeof row==='object'&&typeof row.q==='string'&&row.q.trim()&&Array.isArray(row.o)&&row.o.length>=2&&
      row.o.every(option=>typeof option==='string'&&option.trim())&&new Set(row.o.map(option=>option.trim())).size===row.o.length&&
      resolver.answerIndex(row)>=0
     );
     result={valid,error:valid?'':!Array.isArray(rows)?'loader did not resolve the declared bank global':Array.isArray(rows)&&rows.length<30?'bank contains fewer than 30 valid questions':'resolved bank contains invalid MCQ rows'};
    }catch(error){result={valid:false,error:error.message};}
    bankCache.set(file,result);
   }
   const result=bankCache.get(file);
   if(!result.valid)problems.push(file+': '+result.error);
   checked++;
  }
 }
 assert.equal(checked,catalogContext.units.reduce((sum,unit)=>sum+unit[1].length,0));
 assert.deepEqual(problems,[], 'Zoology bank integrity defects:\n'+problems.join('\\n'));
});

test('answerIndex supports numeric, option-text and letter-coded answer keys',()=>{
 const start=quiz.indexOf('function answerIndex(item){');
 const end=quiz.indexOf('\nfunction resolveBankArray(',start);
 assert.ok(start>=0&&end>start);
 const context={};vm.createContext(context);
 vm.runInContext(quiz.slice(start,end)+';this.answerIndex=answerIndex;',context);
 assert.equal(context.answerIndex({o:['red','blue'],a:1}),1);
 assert.equal(context.answerIndex({o:['red','blue'],a:'blue'}),1);
 assert.equal(context.answerIndex({o:['red','blue'],a:'B'}),1);
 assert.equal(context.answerIndex({o:['red','blue'],a:'A'}),0);
 assert.equal(context.answerIndex({o:['red','blue'],a:'D'}),-1);
 assert.equal(context.answerIndex({o:['red','blue'],a:' BLUE '}),1);
 assert.equal(context.answerIndex({o:['red','blue'],a:0.5}),-1);
 assert.equal(context.answerIndex({o:['red','blue'],a:2}),-1);
 assert.equal(context.answerIndex({o:['AA','Aa','aa','AABB'],a:'Aa'}),1);
 assert.equal(context.answerIndex({o:['AA','Aa','aa','AABB'],a:'aA'}),-1);
});

test('Quick Learn routes duplicate titles and special Zoology banks correctly',()=>{
 const start=quickLearn.indexOf('const slug=s=>');
 const end=quickLearn.indexOf("document.getElementById('topicTitle')",start);
 assert.ok(start>=0&&end>start);
 const c={encodeURIComponent};vm.createContext(c);vm.runInContext(quickLearn.slice(start,end),c);
 assert.equal(c.bankFileForTopic('What is Living?',''),'what-is-living-question-bank.js');
 assert.equal(c.bankFileForTopic('Enzymes',''),'zoology-enzymes-question-bank.js');
 assert.equal(c.bankFileForTopic('Taxonomy and Systematics',''),'taxonomy-and-systematics-question-bank.js');
 assert.equal(c.bankFileForTopic("Darwin's Natural Selection",''),'darwin-natural-selection-question-bank.js');
 assert.equal(c.bankFileForTopic('Biodiversity','zoo-Ecology%20and%20Environment--Biodiversity'),'biodiversity-patterns-question-bank.js');
 assert.equal(c.bankFileForTopic('Biodiversity','zoo-Diversity%20in%20Living%20World--Biodiversity'),'biodiversity-question-bank.js');
});
test('Quick Learn resolves the exact expected bank global, including the Zoology Enzymes bank',()=>{
 const start=quickLearn.indexOf('const slug=s=>');
 const end=quickLearn.indexOf("document.getElementById('topicTitle')",start);
 const c={encodeURIComponent};vm.createContext(c);vm.runInContext(quickLearn.slice(start,end),c);
 const enzymes=Array.from({length:30},(_,i)=>({q:'Enzyme question '+i,o:['A','B'],a:0})),biodiversity=Array.from({length:30},(_,i)=>({q:'Biodiversity question '+i,o:['A','B'],a:1}));
 assert.equal(c.findBank('zoology-enzymes-question-bank.js',{skillUpZoologyEnzymesQuestions:enzymes}),enzymes);
 assert.equal(c.findBank('biodiversity-question-bank.js',{skillUpBiodiversityQuestions:biodiversity}),biodiversity);
 assert.equal(c.findBank('zoology-enzymes-question-bank.js',{skillUpWrongQuestions:enzymes}),null);
});
test('Quick Learn rejects incomplete or malformed question banks before rendering',()=>{
 const start=quickLearn.indexOf('const slug=s=>');
 const end=quickLearn.indexOf("\ndocument.getElementById('topicTitle')",start);
 assert.ok(start>=0&&end>start);
 const c={};vm.createContext(c);
 vm.runInContext(quickLearn.slice(start,end)+';this.findBank=findBank;',c);
 const valid=Array.from({length:30},(_,i)=>({q:'Question '+i,o:['A','B','C','D'],a:0}));
 assert.equal(c.findBank('sample-question-bank.js',{skillUpSampleQuestions:valid}),valid);
 const genetic=valid.slice();genetic[0]={q:'Which is heterozygous?',o:['AA','Aa','aa','AABB'],a:1};
 assert.equal(c.findBank('sample-question-bank.js',{skillUpSampleQuestions:genetic}),genetic,'genotypes differing in case are distinct answers');
 assert.equal(c.findBank('sample-question-bank.js',{skillUpSampleQuestions:valid.slice(0,29)}),null);
 const malformed=valid.slice();malformed[12]={q:'',o:['A','B'],a:0};
 assert.equal(c.findBank('sample-question-bank.js',{skillUpSampleQuestions:malformed}),null);
 const duplicate=valid.slice();duplicate[7]={q:'Duplicate options',o:['A','A','C','D'],a:0};
 assert.equal(c.findBank('sample-question-bank.js',{skillUpSampleQuestions:duplicate}),null);
 const invalidAnswer=valid.slice();invalidAnswer[3]={q:'Bad answer',o:['A','B','C','D'],a:'Z'};
 assert.equal(c.findBank('sample-question-bank.js',{skillUpSampleQuestions:invalidAnswer}),null);
});
test('Quick Learn answerIndex supports numeric, option-text and A-D answer keys',()=>{
 const start=quickLearn.indexOf('function answerIndex(item){');
 const end=quickLearn.indexOf("\ndocument.getElementById('topicTitle')",start);
 assert.ok(start>=0&&end>start);
 const c={};vm.createContext(c);vm.runInContext(quickLearn.slice(start,end)+';this.answerIndex=answerIndex;',c);
 assert.equal(c.answerIndex({o:['red','blue'],a:1}),1);
 assert.equal(c.answerIndex({o:['red','blue'],a:'blue'}),1);
 assert.equal(c.answerIndex({o:['red','blue'],a:'B'}),1);
 assert.equal(c.answerIndex({o:['red','blue'],a:'A'}),0);
 assert.equal(c.answerIndex({o:['red','blue'],a:'D'}),-1);
 assert.equal(c.answerIndex({o:['AA','Aa','aa','AABB'],a:'Aa'}),1);
 assert.equal(c.answerIndex({o:['AA','Aa','aa','AABB'],a:'aA'}),-1);
});
test('Learn, Simulator and Practice navigation preserve the selected concept identity',()=>{
 assert.match(home,/zoology-mcq\.html\?concept='\+encodeURIComponent\(x\.c\)\+'&conceptId='\+encodeURIComponent\(x\.id\)/,'catalogue cards must open the selected concept');
 assert.match(quiz,/quickLearn'\)\.href='zoology-quicklearn\.html\?concept='\+conceptUrl/,'Simulator must pass concept and conceptId to Learn');
 assert.match(quiz,/cheatSheet'\)\.href='zoology-topic-cheat-sheet\.html\?concept='\+conceptUrl/,'Practice must pass concept and conceptId to revision');
 assert.match(quickLearn,/const simulatorUrl='zoology-mcq\.html\?concept='\+conceptUrl/,'Learn must return to the same Simulator/Practice concept');
 assert.match(quickLearn,/backQuiz'\)\.href='zoology-home\.html\?resumeId='\+encodeURIComponent\(conceptId\)\+'&resumeConcept='/,'Learn back navigation must resume the selected catalogue concept');
 assert.match(cheatSheet,/const conceptSuffix=params\.get\('conceptId'\)\?'&conceptId='/,'revision must preserve conceptId');
 assert.match(cheatSheet,/getElementById\('startQuiz'\)\.href='zoology-mcq\.html\?concept='\+enc\+conceptSuffix/,'revision Practice link must reopen the same concept');
 assert.match(home,/function resolveResumeTarget\(list,id,title\)/,'catalogue must resolve resumeId back to the selected concept');
 assert.match(home,/if\(id\)return list\.find\(function\(x\)\{return x\.id===id;\}\)\|\|null/,'resumeId must take precedence over ambiguous concept titles');
});
test('Quick Learn keeps the focused question-and-explanation experience',()=>{
 assert.ok(quickLearn.includes("const conceptUrl=encodeURIComponent(topic)+(conceptId?'&conceptId='+encodeURIComponent(conceptId):'')"));
 assert.ok(quickLearn.includes("'zoology-mcq.html?concept='+conceptUrl"));
 assert.ok(quickLearn.includes('id="question"'));
 assert.ok(quickLearn.includes('id="reveal"'));
 assert.ok(quickLearn.includes('id="explanation"'));
 assert.ok(quickLearn.includes('id="previous"'));
 assert.ok(quickLearn.includes('id="next"'));
 assert.doesNotMatch(quickLearn,/id="(?:options|xp|streak|progress|sheetLink|startQuiz)"/);
 // Revision navigation is now explicitly permitted, without adding quiz controls or scoring.
 assert.match(quickLearn,/id="cheatSheetNavLink" href="zoology-topic-cheat-sheet\.html"/);
 assert.match(quickLearn,/getElementById\('cheatSheetNavLink'\)\.href='zoology-topic-cheat-sheet\.html\?concept='\+conceptUrl/,'Cheat Sheet must preserve topic and conceptId');
 assert.doesNotMatch(quickLearn,/saveQuizProgress|submitQuizResult/);
});
test('Both revision pages share the Practice-style icons and two topic navigation links',()=>{
 for(const page of [quickLearn,cheatSheet]){
  assert.match(page,/⭐ <span class="revision-xp">0<\/span> XP/);
  assert.match(page,/🔥 <span class="revision-streak">0<\/span> streak/);
  assert.match(page,/background:#eaf0ff!important/);
  const nav=page.match(/<nav class="learning-links revision-links"[^>]*>([\s\S]*?)<\/nav>/);
  assert.ok(nav);
  assert.equal((nav[1].match(/<a /g)||[]).length,2);
 }
 assert.match(cheatSheet,/getElementById\('quickLearnLink'\)\.href='zoology-quicklearn\.html\?concept='\+enc\+conceptSuffix/);
});

test('Quick Learn resolves the same dedicated question bank as the main quiz for every Zoology concept',()=>{
 const helperStart=quickLearn.indexOf('const slug=s=>');
 const helperEnd=quickLearn.indexOf("document.getElementById('topicTitle')",helperStart);
 assert.ok(helperStart>=0&&helperEnd>helperStart);
 const quickContext={encodeURIComponent};vm.createContext(quickContext);vm.runInContext(quickLearn.slice(helperStart,helperEnd),quickContext);
 const catalogContext={};vm.createContext(catalogContext);vm.runInContext(home.slice(start,end),catalogContext);
 const loaded=new Map(),problems=[];
 for(const unit of catalogContext.units){
  for(const concept of unit[1]){
   const name=concept[0],id='zoo-'+encodeURIComponent(unit[0])+'--'+encodeURIComponent(name);
   const quickFile=quickContext.bankFileForTopic(name,id);
   const quizFile=loaderContext(id).candidates(name)[0];
   if(quickFile!==quizFile)problems.push(name+' ('+unit[0]+'): Quick Learn '+quickFile+' != quiz '+quizFile);
   if(!loaded.has(quickFile)){
    const filePath=pathModule.join(__dirname,'../question-banks',quickFile);
    if(!fs.existsSync(filePath)){problems.push('Quick Learn bank missing: '+quickFile);loaded.set(quickFile,null);}
    else{
     try{
      const scope={window:{}};vm.createContext(scope);vm.runInContext(fs.readFileSync(filePath,'utf8'),scope);
      const value=quickContext.findBank(quickFile,scope.window);
      loaded.set(quickFile,Array.isArray(value)&&value.length?value:null);
      if(!loaded.get(quickFile))problems.push('Quick Learn cannot resolve bank global: '+quickFile);
     }catch(error){loaded.set(quickFile,null);problems.push(quickFile+': '+error.message);}
    }
   }
  }
 }
 assert.deepEqual(problems,[],'Quick Learn routing defects:\\n'+problems.join('\\n'));
});


test('Quick Learn retries its question-bank path and rejects incomplete banks',()=>{
 assert.ok(quickLearn.includes("new URL('/question-banks/'+file,location.origin)"));
 assert.ok(quickLearn.includes("new URL('question-banks/'+file,document.baseURI)"));
 assert.match(quickLearn,/if\(found&&found\.length>=30\)/,'Quick Learn must require a complete 30-question bank');
 assert.match(quickLearn,/loadBankPath\(pathIndex\+1\)/,'Quick Learn must retry the alternate supported URL after a load failure');
 assert.match(quickLearn,/20261224-zoology-quicklearn-loader-2/,'Quick Learn bank cache key must be refreshed');
});
test('MCQ bank loader retries a relative URL after the root-relative request fails',()=>{
 const start=quiz.indexOf('function loadBank(file){');
 const end=quiz.indexOf('async function persistZoologyProgress',start);
 assert.ok(start>=0&&end>start);
 const loader=quiz.slice(start,end);
 assert.ok(loader.includes("new URL('/question-banks/'+file,location.origin)"));
 assert.ok(loader.includes("new URL('question-banks/'+file,document.baseURI)"));
 assert.ok(loader.includes('script.onerror=()=>{lastError=new Error'));
 assert.ok(loader.includes('tryNext();'));
 assert.match(loader,/\?v=\d{8}-zoology-[a-z0-9-]+/,'cache-busting version must be present');
});

test('retry uses same owner and absolute XP, rejects account switch',async()=>{
 const writes=new Map();let fail=true;
 const auth={auth:{currentUser:{uid:'owner'}},saveProgress:async row=>{
  writes.set(row.topic,row.xp);
  if(fail){fail=false;throw Error('lost acknowledgement');}
 }};
 const c={conceptId:'unique',requested:'Topic',window:{SkillUpAuth:auth}};
 vm.createContext(c);
 vm.runInContext(quiz.slice(quiz.indexOf('async function persistZoologyProgress'),quiz.indexOf('function startZoologyQuiz')),c);
 await assert.rejects(c.persistZoologyProgress(20,30,67,'owner'));
 assert.equal(await c.persistZoologyProgress(20,30,67,'owner'),true);
 assert.equal(writes.size,1);assert.equal(writes.get('unique'),200);
 auth.auth.currentUser={uid:'other'};
 await assert.rejects(c.persistZoologyProgress(20,30,67,'owner'),/Account changed/);
 assert.equal(writes.size,1);
});

test('pending result recovery is scoped to account and concept',()=>{
 const store=new Map();
 const c={conceptId:'unique',requested:'Topic',window:{},sessionStorage:{getItem:k=>store.get(k)||null}};
 vm.createContext(c);
 vm.runInContext(quiz.slice(quiz.indexOf('async function persistZoologyProgress'),quiz.indexOf('function startZoologyQuiz')),c);
 store.set(c.pendingKey('owner'),JSON.stringify({owner:'owner',score:20,total:30,pct:67}));
 assert.equal(c.readPending('owner').score,20);
 assert.equal(c.readPending('other'),null);
 store.set(c.pendingKey('owner'),JSON.stringify({owner:'other',score:20,total:30,pct:67}));
 assert.equal(c.readPending('owner'),null);
});

test('quiz ownership cannot transfer after account switch or logout and relogin',()=>{const start=quiz.indexOf('function bindQuizOwner('),end=quiz.indexOf('function startZoologyQuiz',start);const c={};vm.runInNewContext(quiz.slice(start,end),c);let notify;const auth={currentUser:{uid:'A'},onAuthStateChanged(fn){notify=fn;}};const owner=c.bindQuizOwner(auth);assert.equal(owner.owner(),'A');auth.currentUser={uid:'B'};notify(auth.currentUser);assert.equal(owner.owner(),null);auth.currentUser={uid:'A'};notify(auth.currentUser);assert.equal(owner.owner(),null);const fresh=c.bindQuizOwner(auth);auth.currentUser=null;notify(null);auth.currentUser={uid:'A'};notify(auth.currentUser);assert.equal(fresh.owner(),null);});

test('legacy pending result is retained but not written without completion time',async()=>{const start=quiz.indexOf('function showProgressSync('),end=quiz.indexOf('async function recoverProgress',start);let writes=0,removed=0;const result={owner:'A',score:2,total:3,pct:67};const raw=JSON.stringify(result);const c={window:{SkillUpAuth:{auth:{}}},pendingKey:()=> 'key',bindQuizOwner:()=>({owner:()=> 'A'}),sessionStorage:{getItem:()=>raw,removeItem:()=>removed++},document:{createElement:()=>({setAttribute(){}})},persistZoologyProgress:async()=>{writes++;return true;}};vm.runInNewContext(quiz.slice(start,end),c);let nodes; c.showProgressSync({replaceChildren(...items){nodes=items;}},result,false);await nodes[1].onclick();assert.equal(writes,0);assert.equal(removed,0);assert.match(nodes[0].textContent,/Legacy result/);});

 test('30-question Practice journey preserves scoring, restart and mistake-only retry contracts',()=>{
 const start=quiz.indexOf('function startZoologyQuiz(');
 const end=quiz.indexOf('\nasync function loadBiodiversityBank()',start);
 assert.ok(start>=0&&end>start);
 const journey=quiz.slice(start,end);
 assert.match(journey,/const original=source\.slice\(0,30\)/,'Practice must use the first 30 bank questions');
 assert.match(journey,/questions=onlyWrong\?wrongAttempts\.map\(w=>w\.item\):original\.slice\(\)/,'restart must restore the complete 30-question set');
 assert.match(journey,/if\(sync&&!practiceOnly\)/,'only a full attempt may persist the normal quiz result');
 assert.match(journey,/practiceOnly=onlyWrong/,'mistake retry must remain a practice-only attempt');
 assert.match(journey,/score\*10/,'XP scoring formula must remain unchanged');
 assert.match(journey,/wrongAttempts\.push\(\{item,chosen:/,'incorrect answers must be retained for review and retry');
 assert.match(journey,/document\.getElementById\('restart'\)\.onclick=\(\)=>reset\(false\)/,'restart must reset the full quiz');
 assert.match(journey,/document\.getElementById\('retryWrong'\)\.onclick=\(\)=>reset\(true\)/,'retry must contain only mistakes');
});
test('mistake practice bypasses full-result persistence and learning links retain the quiz tab',()=>{
 assert.match(quiz,/if\(sync&&!practiceOnly\)/);
 assert.match(quiz,/practiceOnly=onlyWrong/);
 assert.match(quiz,/id="quickLearn" target="_blank" rel="noopener"/);
 assert.match(quiz,/id="cheatSheet" target="_blank" rel="noopener"/);
 });

test('catalogue search tolerates punctuation and preserves unit identity',()=>{
 const sourceStart=home.indexOf('function normalizeSearch(');
 const sourceEnd=home.indexOf('function updateCatalogueStatus(',sourceStart);
 assert.ok(sourceStart>=0&&sourceEnd>sourceStart);
 const c={a:ctx.a};vm.runInNewContext(home.slice(sourceStart,sourceEnd),c);
 assert.equal(c.matchingConcepts("Darwins natural selection",'').length,1);
 const duplicates=c.matchingConcepts('Biodiversity','14');
 assert.ok(duplicates.length>0&&duplicates.every(row=>row.u===14));
 assert.ok(c.matchingConcepts('Biodiversity','1').some(row=>row.c==='Biodiversity'));
 assert.equal(c.matchingConcepts('nonexistentxyz','').length,0);
 assert.match(home,/id="unitPicker"/);
 assert.match(home,/id="toggleUnits"/);
 assert.match(home,/id="resetFilters"/);
});
test('Quick Learn cannot navigate or reveal before its bank loads',()=>{
 assert.match(quickLearn,/id="reveal"[^>]*disabled[^>]*aria-expanded="false"/);
 assert.match(quickLearn,/id="next"[^>]*disabled/);
 assert.ok(quickLearn.includes('if(!bank)return;if(index<bank.length-1)'));
 assert.ok(quickLearn.includes("$('reveal').disabled=false;$('next').disabled=false"));
 assert.ok(quickLearn.includes("$('cardLabel').textContent='CONTENT UNAVAILABLE';$('question').textContent=message"));
});
