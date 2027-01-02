(function(){
"use strict";
const day=(t=Date.now())=>new Date(t+19800000).toISOString().slice(0,10);
const plus=(d,n)=>new Date(Date.parse(d+"T00:00:00Z")+n*86400000).toISOString().slice(0,10);
const count=x=>Number.isInteger(x)&&x>=0?x:0;
const label=x=>typeof x==="string"?x.trim().slice(0,120):"";
const keyOf=(s,t)=>JSON.stringify([s.toLowerCase(),t.toLowerCase()]);
const exams=new Set(["testcentre","mathsolympiad"]);
const topics=typeof module==="object"&&module.exports?require("./daily-topic-metadata.js"):window.PraxioDailyTopics;
const notebook=typeof module==="object"&&module.exports?require("./mistake-notebook.js"):window.PraxioMistakeNotebook;
function analyse(rows,owner){
 if(owner)rows=Array.isArray(rows)?rows.filter(r=>r&&r.user_id===owner):[];
 const groups=new Map();let correct=0,wrong=0,skipped=0,attempts=0;
 const add=(subject,topic,c,w,k,level,conceptId="")=>{subject=label(subject);topic=label(topic);if(!subject||!topic||!(c+w+k))return;const key=keyOf(subject,topic)+(level==="Subject only"?":subject":""),g=groups.get(key)||{key,subject,topic,correct:0,wrong:0,skipped:0,level,conceptId};if(!g.conceptId&&conceptId)g.conceptId=conceptId;g.correct+=c;g.wrong+=w;g.skipped+=k;groups.set(key,g)};
 for(const r of Array.isArray(rows)?rows:[]){
  if(!r||typeof r!=="object")continue;
  const subject=label(r.subject),type=subject.toLowerCase(),c=count(r.correct_answers),w=count(r.incorrect_answers),k=count(r.skipped_answers);
  if(exams.has(type)){
   if(c+w+k){attempts++;correct+=c;wrong+=w;skipped+=k}
   if(Array.isArray(r.responses)&&r.responses.length)for(const q of r.responses){
    if(!q||typeof q!=="object")continue;
    const meta=topics?.savedFields(q)||{};
    const concept=label(q.concept)||label(q.topic)||label(meta.concept),chapter=label(q.chapter_title)||label(meta.chapter_title)||label(q.chapter)||label(meta.chapter),topic=concept||chapter||label(q.subject),o=String(q.outcome||"").toLowerCase();
    add(q.subject,topic,+(o==="correct"),+(o==="wrong"||o==="incorrect"),+(o==="skipped"),concept?"Concept":chapter?"Chapter":"Subject only",label(q.concept_id)||label(meta.concept_id));
   }
   else if(r.subject_breakdown&&typeof r.subject_breakdown==="object")for(const [s,v] of Object.entries(r.subject_breakdown)){if(v&&typeof v==="object")add(s,s,count(v.correct),count(v.wrong),count(v.skip),"Subject only");}
  }
 }
 const priorities=[...groups.values()].filter(g=>g.wrong+g.skipped>0).sort((a,b)=>b.wrong-a.wrong||b.skipped-a.skipped||a.correct-b.correct||a.topic.localeCompare(b.topic));
 return {attempts,correct,wrong,skipped,accuracy:correct+wrong?Math.round(100*correct/(correct+wrong)):null,priorities,notebook:notebook?.build(rows,owner)||{entries:[],groups:[],total:0,pending:0,corrected:0,incorrect:0,skipped:0}};
}
const steps=[1,2,4,8];
function advance(review,today){
 if(!review||review.step>=steps.length||review.due>today)return review;
 const step=review.step+1;
 return {...review,step,due:step===steps.length?null:plus(today,steps[step])};
}
function planFor(stats,reviews,today){
 const tasks=[];
 const due=reviews.filter(r=>r.step<steps.length&&r.due<=today);
 if(due.length)tasks.push({id:"review",title:"Complete due reviews",detail:due.length+" topic(s) ready",action:"review"});
 const mistakes=stats.notebook;
 if(mistakes?.pending){const g=mistakes.groups[0];tasks.push({id:"mistakes",title:"Correct "+mistakes.pending+" saved question"+(mistakes.pending===1?"":"s"),detail:g?("Start with "+g.topic+" · "+g.pending+" pending"):"Open your Mistake Notebook",action:"mistakes",target:notebook.url(g),requiresCorrection:true});}
 if(stats.priorities.length){const g=stats.priorities.find(x=>x.level==="Concept"&&x.wrong>0)||stats.priorities.find(x=>x.level==="Chapter"&&x.wrong>0)||stats.priorities.find(x=>x.level==="Concept")||stats.priorities.find(x=>x.level==="Chapter")||stats.priorities[0];tasks.push({id:"learn:"+g.key,title:"Revise "+g.topic,detail:g.subject+" · "+g.level+" · "+g.wrong+" incorrect, "+g.skipped+" skipped",action:"learn",target:topics?.routeFor(g.subject,g.conceptId,g.topic,g.level)});}
 else tasks.push({id:"learn",title:"Choose a concept to learn",detail:"Start with your current syllabus",action:"learn"});
 tasks.push({id:"practice",title:"Practice questions",detail:"Use a daily test to check understanding",action:"practice"});
 if(!mistakes?.pending)tasks.push({id:"mistakes",title:mistakes?.total?"Review corrected questions":"Review mistakes",detail:mistakes?.total?"All saved notebook questions have been corrected":"Understand the reason before retrying",action:"mistakes",target:notebook?.url(null,"all")});
 return tasks;
}
if(typeof module==="object"&&module.exports){module.exports={day,plus,analyse,advance,planFor};return}
window.PraxioAcademicModel=Object.freeze({day,plus,analyse,advance,planFor});
const root=document.getElementById("study-buddy"),panel=document.getElementById("academic-dashboard");if(!root||root.hidden||!panel)return;
const $=id=>document.getElementById(id);
const empty=()=>({reviews:[],done:{}});
let data=empty(),stats=analyse([]),owner=null,ready=false,generation=0,status="Checking saved progress…";
const prefix="skillup.studyBuddy.academic.v1.";
const storageKey=()=>owner?prefix+"user."+owner:null;
const ownsWorkspace=()=>ready&&owner===(api?.auth?.currentUser?.uid||null);
function read(){const key=storageKey();if(!key)return empty();try{const x=JSON.parse(localStorage.getItem(key)||"null");if(!x||!Array.isArray(x.reviews)||!x.done||typeof x.done!=="object")return empty();return {reviews:x.reviews.filter(r=>r&&typeof r.key==="string"&&typeof r.topic==="string"&&Number.isInteger(r.step)&&r.step>=0&&r.step<=4&&(r.step===4||/^\d{4}-\d{2}-\d{2}$/.test(r.due))),done:x.done}}catch{return empty()}}
function save(){if(!ownsWorkspace())return;const key=storageKey();if(!key)return;try{localStorage.setItem(key,JSON.stringify(data));$("pa-feedback").textContent=""}catch{$("pa-feedback").textContent="Browser storage unavailable; changes are temporary."}}
function el(tag,txt,cls){const n=document.createElement(tag);if(txt!=null)n.textContent=txt;if(cls)n.className=cls;return n}
function button(txt,action){const n=el("button",txt,"pa-button");n.type="button";n.addEventListener("click",action);return n}
function go(action,target){if(action==="review"){$("pa-review").scrollIntoView({block:"start"});return}if(action==="focus"){$("praxioFocusJump").click();return}if(action==="notes"){root.querySelector('[data-view="feed"]').click();return}if(action==="goals"){root.querySelector('[data-view="goals"]').click();return}location.href=(action==="learn"||action==="mistakes")&&target?target:{learn:"learn.html",practice:"take-a-test.html",mistakes:"daily-progress.html?view=mistakes"}[action]}
function addReview(subject,topic,conceptId="",level=""){if(!ownsWorkspace())return;topic=label(topic);subject=label(subject)||"Personal";if(!topic)return;const key=keyOf(subject,topic);if(data.reviews.some(r=>r.key===key)){$("pa-feedback").textContent="This topic is already on your review list.";return}data.reviews.push({key,subject,topic,conceptId:label(conceptId),level:label(level),step:0,due:plus(day(),1)});save();render()}
function render(){
 const today=day();$("pa-date").textContent=new Intl.DateTimeFormat("en-IN",{dateStyle:"full",timeZone:"Asia/Kolkata"}).format(new Date());
 $("pa-source").textContent=status;$("pa-login").hidden=!!owner;
 $("pa-attempts").textContent=owner&&status.startsWith("Saved")?String(stats.attempts):"—";
 $("pa-accuracy").textContent=stats.accuracy===null?"—":stats.accuracy+"%";
 $("pa-answers").textContent=owner&&status.startsWith("Saved")?String(stats.correct+stats.wrong):"—";
 const tasks=planFor(stats,data.reviews,today),done=data.done[today]||{},list=$("pa-plan-list");list.replaceChildren();
 $("pa-plan-count").textContent=tasks.filter(t=>!t.requiresCorrection&&done[t.id]).length+" / "+tasks.length+" done";
 for(const t of tasks){const row=el("div",null,"pa-row");const check=el("input");check.type="checkbox";check.checked=!t.requiresCorrection&&!!done[t.id];check.disabled=!!t.requiresCorrection;check.setAttribute("aria-label",t.requiresCorrection?"Complete questions in the Mistake Notebook":"Mark "+t.title+" complete");check.addEventListener("change",()=>{if(!ownsWorkspace()||t.requiresCorrection)return;data.done={[today]:{...done,[t.id]:check.checked}};save();render()});const copy=el("div",null,"pa-copy");copy.append(el("strong",t.title),el("small",t.detail));row.append(check,copy,button("Open",()=>go(t.action,t.target)));list.append(row)}
 const nb=stats.notebook,nbReady=!!owner&&status.startsWith("Saved"),nbList=$("pa-mistake-list");
 $("pa-mistake-pending").textContent=nbReady?String(nb.pending):"—";
 $("pa-mistake-corrected").textContent=nbReady?String(nb.corrected):"—";
 $("pa-mistake-total").textContent=nbReady?String(nb.total):"—";
 $("pa-mistake-source").textContent=!owner?"Sign in to use your personal Mistake Notebook.":!nbReady?(status.includes("unavailable")?"Saved questions unavailable. Refresh to retry.":"Checking saved questions and correction records…"):nb.total?nb.incorrect+" incorrect and "+nb.skipped+" skipped questions still to review.": "No saved question-level mistakes yet. Complete a Test Centre test to build your notebook.";
 nbList.replaceChildren();
 for(const g of nbReady?nb.groups.slice(0,3):[]){
  const row=el("div",null,"pa-row pa-review-row"),copy=el("div",null,"pa-copy"),actions=el("div",null,"pa-review-actions");
  copy.append(el("strong",g.topic),el("small",g.subject+" · "+g.level+" · "+g.pending+" pending"));
  const open=button("Correct",()=>{if(ownsWorkspace())go("mistakes",notebook.url(g))});open.setAttribute("aria-label","Correct saved questions for "+g.topic);
  const schedule=button("Schedule",()=>addReview(g.subject,g.topic,g.conceptId,g.level));if(data.reviews.some(r=>r.key===keyOf(g.subject,g.topic))){schedule.disabled=true;schedule.textContent="Scheduled"}
  actions.append(open,schedule);row.append(copy,actions);nbList.append(row);
 }
 const priorities=$("pa-priority-list");priorities.replaceChildren();
 if(!stats.priorities.length)priorities.append(el("p",owner&&status.startsWith("Saved")?"No recorded topic or subject with incorrect or skipped answers yet. Complete a test to build a revision history.":"Sign in and complete tests to see priorities based on recorded answers.","pa-muted"));
 for(const g of [...stats.priorities].sort((a,b)=>({"Concept":0,"Chapter":1,"Subject only":2}[a.level]-{"Concept":0,"Chapter":1,"Subject only":2}[b.level])).slice(0,8)){const row=el("div",null,"pa-row");const copy=el("div",null,"pa-copy");copy.append(el("strong",g.topic),el("small",g.subject+" · "+g.level+" · "+g.correct+" correct · "+g.wrong+" incorrect · "+g.skipped+" skipped"));const add=button("Schedule",()=>addReview(g.subject,g.topic,g.conceptId,g.level));if(data.reviews.some(r=>r.key===keyOf(g.subject,g.topic))){add.disabled=true;add.textContent="Scheduled"}const route=topics?.routeDetails(g.subject,g.conceptId,g.topic,g.level);const actions=el("div",null,"pa-review-actions");const open=button(route?.exact?"Learn":"Open subject",()=>go("learn",route?.target));open.setAttribute("aria-label",(route?.exact?"Learn ":"Open subject for ")+g.topic);actions.append(open,add);row.classList.add("pa-review-row");row.append(copy,actions);priorities.append(row)}
 const reviews=$("pa-review-list");reviews.replaceChildren();const due=data.reviews.filter(r=>r.step<4&&r.due<=today).length;$("pa-review-count").textContent=due+" due";
 if(!data.reviews.length)reviews.append(el("p","Add a topic manually or schedule a priority above.","pa-muted"));
 for(const r of [...data.reviews].sort((a,b)=>(a.due||"9999").localeCompare(b.due||"9999"))){const row=el("div",null,"pa-row pa-review-row");const copy=el("div",null,"pa-copy");copy.append(el("strong",r.topic),el("small",r.subject+" · "+(r.step===4?"All 4 reviews complete":"Review "+(r.step+1)+" of 4 · "+(r.due<=today?"Due now":r.due))));const actions=el("div",null,"pa-review-actions");const complete=button("Reviewed",()=>{data.reviews=data.reviews.map(x=>x.key===r.key?advance(x,day()):x);save();render()});complete.disabled=r.step===4||r.due>today;const remove=button("Remove",()=>{data.reviews=data.reviews.filter(x=>x.key!==r.key);save();render()});remove.setAttribute("aria-label","Remove "+r.topic+" from reviews");const route=topics?.routeDetails(r.subject,r.conceptId||"",r.topic,r.level||undefined);if(route?.exact){const learn=button("Learn",()=>go("learn",route.target));learn.setAttribute("aria-label","Learn "+r.topic);actions.append(learn)}actions.append(complete,remove);row.append(copy,actions);reviews.append(row)}
}
$("pa-add-review").addEventListener("submit",e=>{e.preventDefault();const input=$("pa-topic");addReview("Personal",input.value);input.value=""});
panel.querySelectorAll("[data-pa-action]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.paAction)));
root.addEventListener("praxio:clear-academic",()=>{if(!ownsWorkspace())return;try{const key=storageKey();if(key)localStorage.removeItem(key);data=empty();render()}catch{$("pa-feedback").textContent="Could not clear planner storage."}});
const api=window.SkillUpAuth;
$("pa-login").href="central-login.html?next="+encodeURIComponent(location.pathname+location.search);
async function account(user){
 const next=user?.uid||null;if(next!==(api?.auth?.currentUser?.uid||null))return;
 const ticket=++generation;ready=false;owner=next;stats=analyse([]);data=read();
 $("pa-topic").value="";$("pa-feedback").textContent="";
 status=owner?"Loading saved test progress…":"Sign in for personalized test priorities. Guest plans are temporary.";
 ready=true;render();if(!owner)return;
 try{const uid=owner,rows=await api.getProgress();if(ticket!==generation||api.auth.currentUser?.uid!==uid)return;stats=analyse(rows,uid);status="Saved test results · "+stats.correct+" correct · "+stats.wrong+" incorrect · "+stats.skipped+" skipped";render()}
 catch{if(ticket===generation){status="Saved progress unavailable. Try again later; your local planner still works.";render()}}
}
window.addEventListener("pageshow",e=>{if(e.persisted&&api?.auth)account(api.auth.currentUser)});
render();if(api?.auth&&typeof api.getProgress==="function")api.auth.onAuthStateChanged(account,()=>{generation++;ready=false;owner=null;data=empty();stats=analyse([]);status="Account unavailable. Reload to try again.";render()});else account(null);
})();
