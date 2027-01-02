const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const rootDir=path.resolve(__dirname,'..');
const source=p=>fs.readFileSync(path.join(rootDir,p),'utf8');
const topics=require('../assets/daily-topic-metadata.js');
function node(tag='div'){
 const n={tag,hidden:false,open:false,children:[],style:{},dataset:{},attrs:{},events:{},value:'',textContent:'',classList:{toggle(){},add(){}},append(...x){this.children.push(...x)},replaceChildren(...x){this.children=x;this.textContent=''},setAttribute(k,v){this.attrs[k]=v},getAttribute(k){return this.attrs[k]},removeAttribute(k){delete this.attrs[k]},addEventListener(k,f,capture){(this.events[k]??=[]).push({f,capture})},dispatchEvent(e){for(const x of this.events[e.type]||[])x.f(e)},scrollIntoView(){},focus(){},close(){this.open=false},showModal(){this.open=true},querySelectorAll(){return []}};
 n.click=()=>n.dispatchEvent({type:'click',preventDefault(){},stopImmediatePropagation(){}});
 return n;
}
const texts=n=>[n.textContent,...n.children.map(texts)].join(' ');
const tick=()=>new Promise(r=>setImmediate(r));
function setup(shared=new Map()){
 const els=new Map(),get=id=>{if(!els.has(id))els.set(id,node());return els.get(id)},root=get('study-buddy'),panel=get('academic-dashboard');
 root.querySelector=s=>s.startsWith('#')?get(s.slice(1)):get(s);
 const callbacks=[],windowEvents={},intervals=new Map();let time=Date.parse('2027-01-02T05:00:00Z'),seq=0;
 class Clock extends Date{constructor(...a){super(...(a.length?a:[time]))}static now(){return time}}
 const A={uid:'student-A'},B={uid:'student-B'};
 const rows={A:[{user_id:A.uid,subject:'TestCentre',correct_answers:1,incorrect_answers:1,responses:[{subject:'Physics',concept:'Bohr Energy Levels',outcome:'wrong'}]}],B:[{user_id:B.uid,subject:'TestCentre',correct_answers:3,incorrect_answers:1,responses:[{subject:'Chemistry',concept:'Stoichiometry',outcome:'wrong'}]}]};
 const auth={currentUser:null,onAuthStateChanged(f,err){callbacks.push({f,err})}};
 let deferA=false,resolveA;
 const api={auth,getProgress(){const id=auth.currentUser?.uid;if(id===A.uid&&deferA)return new Promise(r=>{resolveA=r});return Promise.resolve(id===A.uid?rows.A:rows.B)}};
 const doc={getElementById:get,createElement:node,addEventListener(){}};
 const ctx={URLSearchParams,document:doc,window:{SkillUpAuth:api,PraxioDailyTopics:topics,addEventListener:(k,f)=>windowEvents[k]=f},localStorage:{getItem:k=>shared.get(k)||null,setItem:(k,v)=>shared.set(k,v),removeItem:k=>shared.delete(k)},Date:Clock,location:{pathname:'/daily-progress.html',search:'?view=study-buddy',reload(){}},Event:class{constructor(type){this.type=type}},Option:function(t,v){this.textContent=t;this.value=v},confirm:()=>true,setTimeout:()=>++seq,clearTimeout(){},setInterval:f=>{intervals.set(++seq,f);return seq},clearInterval:i=>intervals.delete(i),crypto:{randomUUID:()=> 'audit-'+(++seq)}};
 vm.createContext(ctx);for(const f of ['assets/mistake-notebook.js','assets/study-buddy.js','assets/study-academic.js'])vm.runInContext(source(f),ctx);
 const fire=(id,type='click')=>{const event={type,preventDefault(){},stopImmediatePropagation(){this.stopped=true},target:get(id)};for(const x of root.events[type]||[])if(x.capture)x.f(event);if(!event.stopped&&!root.inert)get(id).dispatchEvent(event)};
 const change=u=>{auth.currentUser=u;for(const x of callbacks)x.f(u)};
 const note=t=>{get('postText').value=t;get('postExam').value='NEET';get('postTag').value='Study Note';fire('postForm','submit')};
 const goal=t=>{get('goalInput').value=t;fire('goalForm','submit')};
 const review=t=>{get('pa-topic').value=t;fire('pa-add-review','submit')};
 const session=t=>{get('sessionName').value=t;get('sessionExam').value='NEET';get('sessionBuddy').value='';fire('sessionForm','submit')};
 return {A,B,auth,callbacks,get,shared,root,change,note,goal,review,session,fire,advance:ms=>{time+=ms;for(const f of [...intervals.values()])f()},defer(){deferA=true},resolve(){resolveA(rows.A)},windowEvents};
}
test('two regular students: notes, goals, sessions, focus XP, planner, and revision are separate; old unowned data never loads',async()=>{
 const legacy='skillup.studyBuddy.local.v1',storage=new Map([[legacy,JSON.stringify({posts:[{id:'p-legacy',content:'Legacy other user data',exam:'NEET',tag:'Study Note'}]})]]);
 const h=setup(storage),{A,B,get,change,note,goal,review,session,fire}=h;
 assert.equal(h.root.inert,true);change(A);await tick();
 assert.match(texts(get('pa-priority-list')),/Bohr Energy Levels/);
 note('A private note');goal('A goal');review('A review');session('A session');
 fire('startTimer');h.advance(1500000);
 assert.equal(get('xp').textContent,'25');assert.match(texts(get('feed')),/A private note/);
 get('postText').value='A unsaved draft';get('goalInput').value='A unsaved goal';get('pa-topic').value='A unsaved review';
 fire('createSession');get('sessionName').value='A unsaved session';fire('startTimer');
 change(B);await tick();
 for(const id of ['feed','goalList','roomList','pa-review-list','pa-priority-list'])assert.doesNotMatch(texts(get(id)),/A private|A goal|A session|A review|Bohr Energy Levels|Legacy other/);
 for(const id of ['postText','goalInput','pa-topic','sessionName'])assert.equal(get(id).value,'');
 assert.equal(get('sessionDialog').open,false);assert.equal(get('xp').textContent,'0');assert.equal(get('timer').textContent,'25:00');
 h.advance(1500000);assert.equal(get('xp').textContent,'0');assert.match(texts(get('pa-priority-list')),/Stoichiometry/);
 note('B private note');goal('B goal');review('B review');session('B session');
 change(null);await tick();assert.doesNotMatch(texts(get('feed')),/A private|B private/);
 note('Guest note');goal('Guest goal');review('Guest review');assert.match(texts(get('feed')),/Guest note/);
 change(A);await tick();assert.match(texts(get('feed')),/A private note/);assert.doesNotMatch(texts(get('feed')),/B private|Guest note|Legacy other/);
 assert.match(texts(get('goalList')),/A goal/);assert.match(texts(get('roomList')),/A session/);assert.match(texts(get('pa-review-list')),/A review/);assert.equal(get('xp').textContent,'25');
 fire('clearStudyData');assert.doesNotMatch(texts(get('feed')),/A private/);assert.doesNotMatch(texts(get('pa-review-list')),/A review/);
 change(B);await tick();assert.match(texts(get('feed')),/B private note/);assert.match(texts(get('pa-review-list')),/B review/);
 assert.ok(storage.has(legacy));assert.ok(![...storage.keys()].some(k=>k.endsWith('guest')));
});
test('late A result and stale callbacks cannot populate B dashboard or write B workspace',async()=>{
 const h=setup();h.defer();h.change(h.A);h.note('A private');h.auth.currentUser=h.B;h.note('Stale note');h.change(h.B);await tick();h.resolve();await tick();
 for(const f of h.callbacks)f.f(h.A);await tick();
 assert.match(texts(h.get('pa-priority-list')),/Stoichiometry/);assert.doesNotMatch(texts(h.get('pa-priority-list')),/Bohr/);assert.doesNotMatch(texts(h.get('feed')),/A private|Stale note/);
 assert.ok(![...h.shared.values()].some(v=>v.includes('Stale note')));
});
async function registration({failFirst=false,existing=false}={}){
 const els=new Map(), get=id=>{if(!els.has(id)){const n=node();n.checkValidity=()=>true;n.closest=()=>node();els.set(id,n)}return els.get(id)};
 const student={uid:'new-student',email:'synthetic@example.invalid',displayName:'Synthetic',updateProfile:async()=>{}};
 let writes=0,creates=0,redirects=0;
 const auth={currentUser:existing?student:null,setPersistence:async()=>{},createUserWithEmailAndPassword:async()=>{creates++;auth.currentUser=student;return {user:student}}};
 const api={configured:true,auth,getSession:async()=>existing?{user:student}:null,getProfile:async()=>null,saveProfile:async p=>{writes++;assert.equal(p.email,student.email);if(failFirst&&writes===1)throw Error('offline')}};
 for(const [k,v] of Object.entries({name:'Synthetic',email:student.email,classLevel:'Class 11',college:'Test school',target:'NEET',password:'TestOnly123',confirm:'TestOnly123'}))get(k).value=v;
 const code=source('central-register.html').match(/<script>\s*(\(async\(\)=>\{[\s\S]*?\}\)\(\);)<\/script>/)[1];
 await vm.runInNewContext(code,{window:{SkillUpAuth:api},document:{getElementById:get,querySelectorAll:()=>[]},firebase:{auth:{Auth:{Persistence:{LOCAL:'LOCAL'}}}},location:{replace:()=>redirects++},setTimeout:f=>f()});
 const submit=()=>get('register').events.submit[0].f({preventDefault(){}});
 if(failFirst){await submit();assert.equal(creates,1);assert.equal(redirects,0);assert.match(get('msg').textContent,/could not be saved/);assert.equal(get('password').disabled,true);assert.match(get('submit').textContent,/Retry/);}
 await submit();assert.equal(creates,existing?0:1);assert.equal(writes,failFirst?2:1);assert.equal(redirects,1);assert.match(get('msg').textContent,/student profile saved/);
}
test('registration success, retry after profile write fails, and resume existing incomplete account',async()=>{await registration();await registration({failFirst:true});await registration({existing:true})});
