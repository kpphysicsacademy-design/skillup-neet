/* Private SkillUp profile dashboard. Derived views only; no new storage or public profile reads. */
(function(){
'use strict';
const SUBJECTS=[
 {key:'maths',name:'Mathematics',icon:'∑',href:'/maths-home.html'},
 {key:'physics',name:'Physics',icon:'φ',href:'/physics-home-fast.html?v=12'},
 {key:'chemistry',name:'Chemistry',icon:'⚗',href:'/chemistry-home.html'},
 {key:'botany',name:'Botany',icon:'❋',href:'/botany-home.html'},
 {key:'zoology',name:'Zoology',icon:'◉',href:'/zoology-home.html'}
];
const subjectKey=s=>{const key=String(s||'').trim().toLowerCase();return ['mathematics','maths','math'].includes(key)?'maths':key;};
function milliseconds(value){
 if(value==null||value==='')return NaN;
 if(typeof value==='number')return value;
 if(typeof value==='string')return Date.parse(value);
 if(value instanceof Date)return value.getTime();
 try{if(typeof value.toMillis==='function')return value.toMillis();if(typeof value.toDate==='function')return value.toDate().getTime();if(Number.isFinite(value.seconds))return value.seconds*1000;}catch(_){}
 return NaN;
}
function recordTime(row,now){
 for(const value of [row.quiz_finished_at,row.quiz_state?.updatedAt,row.completed_at,row.updated_at,row.created_at]){
  const t=milliseconds(value);if(Number.isFinite(t)&&t>0&&t<=now)return t;
 }
 return null;
}
function localDay(value){
 const d=new Date(value);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
}
function moveDay(value,back){
 const d=new Date(value);d.setDate(d.getDate()+back);return d;
}
const isScore=(score,total)=>Number.isSafeInteger(total)&&total>0&&Number.isSafeInteger(score)&&score>=0&&score<=total;
function practiceScore(row,key){
 if(key==='physics'){
  // Physics uses the same persisted v2 practice-state format as its home XP badge.
  const q=row.quiz_state,ids=q?.questionIds||q?.ids;
  if(typeof row.topic==='string'&&row.topic.endsWith('_practice')&&q?.v===2&&Array.isArray(ids)&&isScore(q.score,ids.length)&&Number.isFinite(q.updatedAt)){
   if(q.completed===true||q.locked===true||Number(q.index)>0||q.score>0)return {score:q.score,total:ids.length,completed:q.completed===true};
   return null; // An untouched quiz is not a practised topic.
  }
 }
 if(row.completed===true&&isScore(row.score,row.total_questions))return {score:row.score,total:row.total_questions,completed:true};
 return null;
}
function summarize(rows,uid,now=Date.now()){
 const saved=(Array.isArray(rows)?rows:[]).filter(r=>r&&r.user_id===uid&&typeof r.subject==='string'&&r.subject.trim()&&typeof r.topic==='string'&&r.topic.trim());
 const byTopic=new Map(),dates=new Set();let latest=null;
 for(const row of saved){
  const time=recordTime(row,now);
  if(time!==null){dates.add(localDay(time));if(latest===null||time>latest)latest=time;}
  const subject=subjectKey(row.subject);
  if(!SUBJECTS.some(s=>s.key===subject))continue; // Test marks are not practice XP.
  const score=practiceScore(row,subject);
  if(!score)continue;
  const id=typeof row.concept_id==='string'&&row.concept_id.trim()?row.concept_id:row.topic.trim();
  const key=subject+'\u0000'+id;
  const prev=byTopic.get(key);
  if(!prev||(time??0)>prev.time)byTopic.set(key,{subject,id,time:time??0,...score});
 }
 const summaries=SUBJECTS.map(subject=>{const own=[...byTopic.values()].filter(r=>r.subject===subject.key);return {...subject,topics:own.length,completed:own.filter(r=>r.completed).length,xp:own.reduce((n,r)=>n+r.score*10,0)};});
 const total=summaries.reduce((n,s)=>n+s.topics,0),xp=summaries.reduce((n,s)=>n+s.xp,0),active=summaries.filter(s=>s.topics>0).length;
 let streak=0,day=dates.has(localDay(now))?new Date(now):moveDay(now,-1);
 while(dates.has(localDay(day))){streak++;day=moveDay(day,-1);}
 const monday=moveDay(now,-((new Date(now).getDay()+6)%7));
 const week=Array.from({length:7},(_,i)=>{const day=moveDay(monday,i),key=localDay(day);return {key,date:day.getDate(),day:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i],active:dates.has(key),today:key===localDay(now),future:key>localDay(now)};});
 return {records:saved.length,topics:total,subjectsCount:active,xp,streak,lastActivity:latest,week,weekCount:week.filter(x=>x.active).length,subjects:summaries};
}
function milestoneDefinitions(summary){
 return [
  {name:'First step',description:'Practise your first topic',icon:'✓',value:summary?.topics??null,target:1},
  {name:'Topic explorer',description:'Practise 10 different topics',icon:'10',value:summary?.topics??null,target:10},
  {name:'Subject explorer',description:'Practise across 3 subjects',icon:'3',value:summary?.subjectsCount??null,target:3},
  {name:'XP milestone',description:'Reach 1,000 saved practice XP',icon:'⚡',value:summary?.xp??null,target:1000}
 ];
}
if(typeof module==='object'&&module.exports){module.exports={summarize,milestoneDefinitions,milliseconds,localDay};return;}
const A=window.SkillUpAuth,$=id=>document.getElementById(id);
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=String(txt);return n;};
const fmt=new Intl.NumberFormat(undefined,{maximumFractionDigits:0});
const dateFmt=new Intl.DateTimeFormat(undefined,{day:'numeric',month:'short',year:'numeric'});
const monthFmt=new Intl.DateTimeFormat(undefined,{month:'long',year:'numeric'});
let activeUser=null,owner=null,version=0,profile=null,profileReady=false,saving=false,manualLogout=false;
const own=(uid,ticket)=>owner===uid&&version===ticket&&A?.auth?.currentUser?.uid===uid;
const set=(id,value)=>{$(id).textContent=value;};
function status(id,message,kind=''){
 const p=$(id);p.textContent=message||'';p.hidden=!message;
 p.classList.toggle('bad',kind==='bad');p.classList.toggle('ok',kind==='ok');
}
function shortName(value){
 const str=String(value||'SkillUp Learner').trim();
 return str.split(/\s+/).slice(0,2).map(x=>Array.from(x)[0]?.toUpperCase()||'').join('')||'S';
}
function renderIdentity(p,user,fill=true){
 const name=String(p?.name||p?.display_name||user?.displayName||'SkillUp Learner').trim()||'SkillUp Learner';
 set('heroName',name);set('avatar',shortName(name));
 set('viewClass',String(p?.class_level||'').trim()||'Not set');
 set('viewCollege',String(p?.college||p?.institution||'').trim()||'Not set');
 set('viewTarget',String(p?.target||p?.target_exam||p?.target_exam_year||'').trim()||'Not set');
 set('emailText',user?.email||'Signed-in learner');
 const joined=milliseconds(user?.metadata?.creationTime);
 $('memberSince').hidden=!(Number.isFinite(joined)&&joined>0&&joined<=Date.now());
 set('memberSince',$('memberSince').hidden?'':'Joined '+monthFmt.format(new Date(joined)));
 if(fill){
  $('name').value=String(p?.name||p?.display_name||user?.displayName||'');
  $('classLevel').value=String(p?.class_level||'');
  $('college').value=String(p?.college||p?.institution||'');
  $('target').value=String(p?.target||p?.target_exam||'');
 }
}
function renderWeek(summary){
 const list=summary?.week||summarize([],'' ).week;
 const week=$('weekDays');week.replaceChildren();
 for(const d of list){
  const item=el('div','profile-day'+(summary&&d.active?' is-active':'')+(d.today?' is-today':'')+(d.future?' is-future':''));
  item.setAttribute('aria-label',d.day+' '+d.date+(summary?(d.active?', recorded activity':d.future?', upcoming':', no recorded activity'):', activity unavailable'));
  item.append(el('span','',d.day),el('b','',String(d.date)));week.append(item);
 }
 set('weekCount',summary?summary.weekCount+' / 7 active days':'—');
}
function renderSubjects(summary){
 const root=$('subjects');root.replaceChildren();
 for(const s of summary?.subjects||SUBJECTS){
  const a=el('a','profile-subject');a.href=s.href;
  const icon=el('span','profile-subject-icon',s.icon);icon.dataset.subject=s.key;icon.setAttribute('aria-hidden','true');
  const info=el('span','profile-subject-info');
  const caption=summary?(s.topics?s.topics+' '+(s.topics===1?'topic':'topics')+' · '+fmt.format(s.xp)+' XP':'No saved topics'):'Saved progress not loaded';
  info.append(el('strong','',s.name),el('small','',caption));
  const arrow=el('span','profile-subject-arrow','›');arrow.setAttribute('aria-hidden','true');a.append(icon,info,arrow);root.append(a);
 }
}
function renderMilestones(summary){
 const root=$('milestones');root.replaceChildren();let unlocked=0;
 for(const m of milestoneDefinitions(summary)){
  const earned=m.value!==null&&m.value>=m.target;if(earned)unlocked++;
  const tile=el('article','profile-milestone');tile.dataset.earned=String(earned);
  const icon=el('span','profile-milestone-icon',earned?'✓':m.icon);icon.setAttribute('aria-hidden','true');
  const info=el('div','profile-milestone-info');info.append(el('strong','',m.name),el('small','',m.description));
  if(m.value!==null){
   const bar=el('div','profile-milestone-track');bar.setAttribute('role','progressbar');bar.setAttribute('aria-label',m.name);bar.setAttribute('aria-valuemin','0');bar.setAttribute('aria-valuemax',String(m.target));bar.setAttribute('aria-valuenow',String(Math.min(m.value,m.target)));
   const fill=el('i','');fill.style.width=String(Math.min(100,100*m.value/m.target))+'%';bar.append(fill);info.append(bar);
  }
  const value=el('span','profile-milestone-status',m.value===null?'—':earned?'Earned':fmt.format(Math.min(m.value,m.target))+'/'+fmt.format(m.target));
  tile.append(icon,info,value);root.append(tile);
 }
 set('milestoneCount',summary?unlocked+' / 4 earned':'—');
}
function renderSummary(summary){
 for(const [id,value] of Object.entries({savedXp:summary?.xp,dayStreak:summary?.streak,topics:summary?.topics,subjectsCount:summary?.subjectsCount,records:summary?.records}))set(id,value==null?'—':fmt.format(value));
 set('lastActivity',summary?.lastActivity?dateFmt.format(new Date(summary.lastActivity)):'—');
 renderWeek(summary);renderSubjects(summary);renderMilestones(summary);
}
function closeEdit(focus=false){$('editForm').hidden=true;$('editBtn').setAttribute('aria-expanded','false');$('editBtn').textContent='Edit profile';if(focus)$('editBtn').focus();}
function resetPrivate(){
 profile=null;profileReady=false;saving=false;closeEdit();set('heroName','My Profile');set('avatar','S');$('memberSince').hidden=true;set('memberSince','');
 for(const id of ['viewClass','viewCollege','viewTarget','emailText'])set(id,'—');
 for(const id of ['name','classLevel','college','target'])$(id).value='';
 $('editBtn').disabled=true;$('logout').disabled=true;$('save').disabled=false;$('cancel').disabled=false;$('save').textContent='Save changes';$('refreshBtn').disabled=false;
 status('notice','');status('accountNotice','');status('progressStatus','Loading saved learning records…');renderSummary(null);
}
async function load(user){
 const uid=user?.uid;if(!uid||uid!==owner||A.auth?.currentUser?.uid!==uid)return;
 const ticket=++version;
 $('refreshBtn').disabled=true;$('editBtn').disabled=true;$('save').disabled=true;status('pageStatus','Loading your profile…');status('progressStatus','Loading saved learning records…');
 const profileJob=Promise.resolve().then(()=>A.getProfile(uid)).then(p=>{
  if(!own(uid,ticket))return;
  profile=p||{};profileReady=true;renderIdentity(profile,user,$('editForm').hidden);status('pageStatus','');
 },()=>{if(own(uid,ticket)){profileReady=false;$('editBtn').disabled=true;status('pageStatus','Unable to load learner details. Refresh to try again.','bad');}});
 const progressJob=Promise.resolve().then(()=>A.getProgress()).then(rows=>{
  if(!own(uid,ticket))return;
  const summary=summarize(rows,uid);renderSummary(summary);status('progressStatus',summary.records?'':'No saved learning records yet. Start a subject to build your progress.');
 },()=>{if(own(uid,ticket)){renderSummary(null);status('progressStatus','Unable to load saved progress. Refresh to try again.','bad');}});
 await Promise.all([profileJob,progressJob]);if(own(uid,ticket)){$('refreshBtn').disabled=saving;$('editBtn').disabled=!profileReady||saving;$('save').disabled=!profileReady||saving;}
}
function begin(user){
 if((user?.uid||null)!==(A.auth?.currentUser?.uid||null))return;
 const uid=user?.uid||null;if(uid===owner&&uid!==null)return;
 version++;owner=uid;activeUser=user||null;resetPrivate();
 if(!uid){
  status('pageStatus','Sign in to view your private profile.');
  if(!manualLogout)A.requireAuth(location.href).catch(()=>status('pageStatus','Unable to open sign-in. Refresh to try again.','bad'));
  return;
 }
 renderIdentity({},user);$('logout').disabled=false;load(user);
}
$('editBtn').addEventListener('click',()=>{
 if(!profileReady||saving)return;
 if(!$('editForm').hidden){closeEdit(true);return;}
 renderIdentity(profile,activeUser);$('editForm').hidden=false;$('editBtn').setAttribute('aria-expanded','true');$('editBtn').textContent='Close edit';status('notice','');$('name').focus();
});
$('cancel').addEventListener('click',()=>{if(!saving){closeEdit(true);status('notice','');}});
$('refreshBtn').addEventListener('click',()=>{if(activeUser&&!saving)load(activeUser);else if(!activeUser)location.reload();});
$('editForm').addEventListener('submit',async e=>{
 e.preventDefault();if(saving||$('save').disabled||!activeUser||activeUser.uid!==owner||!profileReady)return;
 const uid=owner,ticket=version,user=activeUser;if(!own(uid,ticket))return;
 const payload={name:$('name').value.trim(),email:String(user.email||'').trim(),class_level:$('classLevel').value,college:$('college').value.trim(),target:$('target').value};
 if(!payload.name||!payload.college||!payload.class_level||!payload.target||!payload.email){status('notice','Complete the required details before saving.','bad');return;}
 saving=true;$('save').disabled=true;$('cancel').disabled=true;$('editBtn').disabled=true;$('refreshBtn').disabled=true;status('notice','Saving changes…');
 try{
  // Match the canonical registration payload and existing Firestore allowlist.
  // Legacy display_name is read-only; writing it is rejected by deployed rules.
  await A.saveProfile(payload);
  if(!own(uid,ticket))return;
  if(user.displayName!==payload.name&&typeof user.updateProfile==='function'){try{await user.updateProfile({displayName:payload.name});}catch(_){/* The private Firestore record was saved. */}}
  if(!own(uid,ticket))return;
  profile=Object.assign({},profile,payload);renderIdentity(profile,user);closeEdit();status('notice','Profile details saved.','ok');
 }catch(_){if(own(uid,ticket))status('notice','Unable to save details. Please try again.','bad');}
 finally{if(own(uid,ticket)){saving=false;$('save').disabled=false;$('cancel').disabled=false;$('editBtn').disabled=false;$('refreshBtn').disabled=false;}}
});
$('logout').addEventListener('click',async()=>{
 if(!activeUser||manualLogout)return;manualLogout=true;$('logout').disabled=true;status('accountNotice','Signing out…');
 try{await A.signOut();version++;owner=null;activeUser=null;resetPrivate();location.replace('central-login.html');}
 catch(_){manualLogout=false;$('logout').disabled=false;status('accountNotice','Unable to log out. Please try again.','bad');}
});
resetPrivate();
(async()=>{
 if(!A?.configured||!A.auth||typeof A.requireAuth!=='function'){
  status('pageStatus','Account service unavailable. Refresh to try again.','bad');status('progressStatus','Saved progress is unavailable.','bad');return;
 }
 try{
  const session=await A.requireAuth(location.href);if(!session){status('pageStatus','Sign in to view your private profile.');return;}
  // Reset all private values on identity changes; stale reads never paint a new account.
  if(typeof A.auth.onAuthStateChanged==='function')A.auth.onAuthStateChanged(begin);
  begin(A.auth.currentUser||session.user);
  window.addEventListener('pageshow',e=>{if(e.persisted){const user=A.auth.currentUser;if(user?.uid!==owner)begin(user);else if(user&&!saving)load(user);}});
 }catch(_){status('pageStatus','Unable to load your account. Refresh to try again.','bad');status('progressStatus','Saved progress is unavailable.','bad');}
})();
})();
