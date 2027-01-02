/* Praxio Study Buddy: voluntary, read-only academic guide. No chat or social matching. */
(function(){
"use strict";
const hub="/daily-progress.html?view=study-buddy", learn="/learn.html", tests="/take-a-test.html", review=hub+"#pa-review", analysis="/daily-progress.html?view=analysis";
const mascot="data:image/webp;base64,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";
function allowedPage(path,search){
 const full=String(path||"/").toLowerCase();
 if(full.split("/").slice(0,-1).some(part=>/^(?:admin|teacher|rooms?|auth|tests?|staging|api|internal)$/.test(part)))return false;
 const name=full.split("/").pop().replace(/\.html$/,"");
 // Explicit educational surfaces only; never overlay authentication, test attempts,
 // simulators, social/room pages or unknown/admin routes.
 if(/(?:^|[-_])(?:login|register|signup|signin|auth|admin|teacher|room|chat|community|share|quiz|mcq|practice|test|exam|mock|assessment|olympiad|simulator)(?:$|[-_])/.test(name))return false;
 if(/^(physics-bohr-model|physics-ohms-law|physics-photoelectric-effect)$/.test(name))return false; // combined learn/practice pages can switch modes without a navigation
 const params=new URLSearchParams(search||"");
 if(["view","mode","tab"].some(k=>/practice|quiz|test|simulat|exam|assessment/i.test(params.get(k)||"")))return false;
 return /^(?:|index|home|learn|profile|progress|daily-progress|study-topic)$/.test(name)||
   /(?:^|[-_])(?:home|learn|quicklearn|cheat-sheet|lesson|revision|concepts|path-concept|curriculum|syllabus|chapter|unit)(?:$|[-_])/.test(name);
}
// Context comes from an explicitly allowed learning route and its rendered lesson
// heading (or a recognized revision record), not notes, answers or arbitrary page text.
const subjectNames={physics:"Physics",chemistry:"Chemistry",botany:"Botany",zoology:"Zoology",maths:"Mathematics",mathematics:"Mathematics"};
const normalize=v=>String(v||"").normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();
function topicLabel(v){
 const t=String(v||"").trim().replace(/\s*[·—–|]\s*(?:learn|quick learn|revision|cheat sheet)(?:\s*[|·—–].*)?$/i,"").trim();
 return t.length>=2&&t.length<=120&&/^[\p{L}\p{N}][\p{L}\p{N}\s.,:;()'’&+×²³−–—/?-]*$/u.test(t)&&!/(?:^|\s)(?:loading|unavailable|select a|learning path|coming soon|not found|invalid)(?:\s|$|…)/i.test(t)?t:"";
}
function pageContext(path,search,rendered={},metadata){
 if(!allowedPage(path,search))return null;
 const name=path.toLowerCase().split("/").pop().replace(/\.html$/,""),params=new URLSearchParams(search||"");
 if(name==="study-topic"){
  const lesson=metadata?.lessonFor(params.get("topic"));
  return lesson&&rendered.revisionReady&&normalize(rendered.heading)===normalize(lesson.title)?{subject:lesson.subject,topic:lesson.title,id:lesson.id,kind:"topic"}:null;
 }
 const subject=subjectNames[name.split("-")[0]];
 if(!subject)return null;
 if(/(?:^|-)home(?:-fast)?$|^maths-class-?\d+$/.test(name))return {subject,kind:"subject"};
 if(/^physics-path-concept-/.test(name))return null; // redirect shell
 let heading=topicLabel(rendered.heading);
 if(/(?:quick-?learn|topic-cheat-sheet)$/.test(name)){
  const selected=topicLabel(params.get("concept"));
  if(!selected||!heading||normalize(selected)!==normalize(heading))return {subject,kind:"subject"};
 }
 if(!heading||normalize(heading)===normalize(subject))return {subject,kind:"subject"};
 return {subject,topic:heading,kind:"topic"};
}
const strategies={
 Physics:"Identify the quantities and units, explain the governing principle, then solve one example without looking.",
 Chemistry:"Recall the definition or equation, explain why it works, then check one example or exception.",
 Botany:"Recall the key structures or steps, draw and label them when relevant, then explain their function.",
 Zoology:"Recall the key structures or process, describe the sequence and function, then check an NCERT-aligned question.",
 Mathematics:"Recall the rule and its conditions, solve one example step by step, then check the result."
};
function contextualAdvice(context,g){
 if(!context)return null;
 const subjects=(g?.stats?.priorities||[]).filter(r=>normalize(r.subject)===normalize(context.subject));
 if(context.kind==="topic"){
  const match=subjects.find(r=>r.level==="Concept"&&normalize(r.topic)===normalize(context.topic));
  const due=(g?.due||[]).find(r=>normalize(r.subject)===normalize(context.subject)&&normalize(r.topic)===normalize(context.topic));
  const evidence=match?match.wrong+" incorrect, "+match.skipped+" skipped recorded for this concept. ":g?"No matching missed-question evidence yet; this is not a mastery score. ":"";
  return {title:context.topic,detail:context.subject+" · "+(due?"Review due today. ":"")+evidence+strategies[context.subject],href:due?review:match?"/daily-progress.html?view=mistakes":review,label:due?"Review due topics":match?"Open mistake notebook":"Open revision planner"};
 }
 const weak=subjects.find(r=>r.level==="Concept")||subjects.find(r=>r.level==="Chapter");
 return {title:weak?"Review "+weak.topic:context.subject+" learning path",detail:weak?weak.wrong+" incorrect, "+weak.skipped+" skipped · "+weak.level+". "+strategies[context.subject]:strategies[context.subject],href:weak?(g.routeFor?.(weak.subject,weak.conceptId,weak.topic,weak.level)||hub):learn,label:weak?"Open recommended topic":"Browse lessons"};
}
const posInt=v=>Number.isSafeInteger(v)&&v>=0?v:0;
function recentTrend(rows){
 const paper=rows.filter(r=>r.subject==="TestCentre"&&["NEET","JEE"].includes(r.exam)&&r.completed===true&&Number.isFinite(r.quiz_finished_at)&&Number.isSafeInteger(r.correct_answers)&&r.correct_answers>=0&&Number.isSafeInteger(r.incorrect_answers)&&r.incorrect_answers>=0&&posInt(r.correct_answers)+posInt(r.incorrect_answers)>=10)
  .slice().sort((a,b)=>b.quiz_finished_at-a.quiz_finished_at);
 const latest=paper[0];if(!latest)return null;
 const previous=paper.find(r=>r.exam===latest.exam&&r.quiz_finished_at<latest.quiz_finished_at);
 if(!previous)return null;
 const accuracy=r=>Math.round(100*r.correct_answers/(r.correct_answers+r.incorrect_answers));
 return {exam:latest.exam,now:accuracy(latest),before:accuracy(previous),delta:accuracy(latest)-accuracy(previous)};
}
function guidance(model,rows,reviews,today,uid){
 const owned=uid&&Array.isArray(rows)?rows.filter(r=>r&&r.user_id===uid):[];
 const stats=model.analyse(owned),valid=Array.isArray(reviews)?reviews.filter(r=>r&&typeof r.topic==="string"&&Number.isInteger(r.step)&&r.step>=0&&r.step<4&&typeof r.due==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(r.due)):[];
 const due=uid?valid.filter(r=>r.due<=today):[],task=model.planFor(stats,due,today)[0];
 const weak=stats.priorities.find(r=>r.level==="Concept"&&r.wrong>0)||stats.priorities.find(r=>r.level==="Chapter"&&r.wrong>0)||stats.priorities[0];
 return {task,weak,stats,due,trend:recentTrend(owned)};
}
function safeLink(target,fallback=hub){
 if(typeof target!=="string"||!target)return fallback;
 try{const url=new URL(target,"https://skillupedu.in/");return url.origin==="https://skillupedu.in"&&/^\/[a-z0-9-]+\.html$/i.test(url.pathname)?url.pathname+url.search+url.hash:fallback}catch{return fallback}
}
const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
function positionWithin(box,position){return {x:box.minX+position.x*(box.maxX-box.minX),y:box.minY+position.y*(box.maxY-box.minY)}}
function positionFraction(box,x,y){return {x:box.maxX===box.minX?0:clamp((x-box.minX)/(box.maxX-box.minX),0,1),y:box.maxY===box.minY?0:clamp((y-box.minY)/(box.maxY-box.minY),0,1)}}
function isDrag(dx,dy){return Math.hypot(dx,dy)>=7}
if(typeof module==="object"&&module.exports){module.exports={allowedPage,recentTrend,guidance,safeLink,positionWithin,positionFraction,isDrag,pageContext,contextualAdvice};return}
if(window!==window.top||!allowedPage(location.pathname,location.search)||document.getElementById("praxio-mentor-host"))return;
const host=document.createElement("div");host.id="praxio-mentor-host";
const shadow=host.attachShadow({mode:"open"});
const style=document.createElement("style");style.textContent=`
:host{all:initial;position:fixed;right:12px;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:900;display:block;font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#12263e}
*,*::before,*::after{box-sizing:border-box}
button,a{font:inherit}button{cursor:pointer}button:focus-visible,a:focus-visible{outline:3px solid #17b69c;outline-offset:3px}
.launch{display:flex;align-items:center;justify-content:center;gap:7px;border:2px solid #d5f5eb;background:#fff;border-radius:999px;padding:4px 12px 4px 4px;box-shadow:0 5px 24px #10243c25;color:#10243c;font-size:13px;font-weight:750;min-height:48px;touch-action:none;user-select:none;cursor:grab}
.launch:active,.head:active{cursor:grabbing}
.mascot{width:42px;height:42px;object-fit:cover;border-radius:50%;display:block;background:#e5eee9;flex:none}
.panel{width:min(362px,calc(100vw - 40px));max-height:min(660px,calc(100dvh - 112px - env(safe-area-inset-bottom,0px)));display:flex;flex-direction:column;background:#f5f8fb;border:1px solid #dce6eb;border-radius:22px;box-shadow:0 16px 56px #12263e35;overflow:hidden}
[hidden]{display:none!important}
.head{flex:none;background:#102b46;color:white;padding:14px 14px 13px;display:flex;gap:10px;align-items:center;touch-action:none;user-select:none;cursor:grab}
.head .mascot{width:50px;height:50px;border:2px solid #66dcc0}.head-copy{flex:1;min-width:0}.head h2{margin:0;font-size:17px;font-weight:750;line-height:1.25}.head p{margin:4px 0 0;font-size:11px;color:#c9e7e4;line-height:1.4}
.close{border:0;background:#ffffff22;color:white;font-size:22px;border-radius:11px;min-width:40px;min-height:40px;line-height:1}
.body{padding:10px 12px;overflow:auto;overscroll-behavior:contain;min-height:0}
.status{font-size:12px;color:#526579;line-height:1.45;margin:2px 2px 9px}
.card{border:1px solid #e0e8ed;background:#fff;border-radius:13px;padding:11px 12px;margin:0 0 8px;display:grid;gap:4px}
.card h3{font-size:12px;margin:0;color:#087966;font-weight:750;line-height:1.4}
.card strong{font-size:15px;line-height:1.32;font-weight:750;overflow-wrap:anywhere}
.card p{font-size:12px;margin:0;line-height:1.45;color:#516377;overflow-wrap:anywhere}
.card a{font-size:13px;font-weight:700;color:#076e5d;text-decoration:none;display:inline-flex;align-items:center;min-height:36px;justify-self:start}
.card a:hover{text-decoration:underline}
.footer{flex:none;background:#fff;border-top:1px solid #e0e8ed;padding:9px 12px}
.primary{background:#087c68;color:#fff;text-decoration:none;border-radius:12px;display:flex;min-height:44px;align-items:center;justify-content:center;text-align:center;font-weight:750;font-size:14px}
@media(max-width:480px){:host{right:10px;bottom:calc(78px + env(safe-area-inset-bottom,0px))}.launch{padding:4px;min-width:50px}.launch span{display:none}.panel{width:min(362px,calc(100vw - 40px));max-height:calc(100dvh - 96px - env(safe-area-inset-bottom,0px))}}
@media(max-height:500px){:host{bottom:8px}.panel{max-height:calc(100dvh - 16px)}}
@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto}}
`;
shadow.append(style);
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
function avatar(){const img=el("img","mascot");img.src=mascot;img.alt="";img.width=50;img.height=50;img.decoding="async";return img}
const launcher=el("button","launch");launcher.type="button";launcher.setAttribute("aria-label","Open Study Buddy academic guide");launcher.title="Tap to open · drag to move";launcher.setAttribute("aria-description","Drag to move, or use arrow keys when focused. Press Home to reset position.");launcher.setAttribute("aria-expanded","false");launcher.setAttribute("aria-controls","mentor-panel");launcher.append(avatar(),el("span","","Study Buddy"));
const panel=el("section","panel");panel.id="mentor-panel";panel.hidden=true;panel.setAttribute("role","dialog");panel.setAttribute("aria-label","Study Buddy academic guide");
const head=el("header","head"),headCopy=el("div","head-copy"),close=el("button","close","×");close.type="button";close.setAttribute("aria-label","Close Study Buddy");headCopy.append(el("h2","","Study Buddy"),el("p","","Academic guide · based on your saved practice"));head.append(avatar(),headCopy,close);head.tabIndex=0;head.title="Drag to move Study Buddy";head.setAttribute("aria-label","Move Study Buddy panel with arrow keys or drag");
const body=el("div","body"),status=el("p","status");status.setAttribute("role","status");const cards=el("div","cards");body.append(status,cards);
const footer=el("div","footer"),all=el("a","primary","Open full Study Buddy");all.href=hub;footer.append(all);
panel.append(head,body,footer);shadow.append(launcher,panel);document.body.append(host);
// Store only a device-local layout preference, never account data.
const positionKey="praxio.mentor.position.v1", margin=8;
let position=null, drag=null, skipClick=false;
try{
 const saved=JSON.parse(localStorage.getItem(positionKey)||"null");
 if(saved&&Number.isFinite(saved.x)&&Number.isFinite(saved.y)&&saved.x>=0&&saved.x<=1&&saved.y>=0&&saved.y<=1)position=saved;
}catch{}
function bounds(){
 const vv=window.visualViewport,left=vv?.offsetLeft||0,top=vv?.offsetTop||0;
 const width=vv?.width||document.documentElement.clientWidth,height=vv?.height||window.innerHeight;
 let bottom=top+height-margin;
 // Reserve actual fixed bottom navigation, not arbitrary lesson controls.
 const nav=document.getElementById("skillup-footer-navigation");
 if(nav&&getComputedStyle(nav).display!=="none"){
  const r=nav.getBoundingClientRect();
  if(r.height>0&&r.bottom>=top+height-4&&r.top>top+100)bottom=Math.min(bottom,r.top-margin);
 }
 const active=panel.hidden?launcher:panel;
 // Fit the opened panel to the visual viewport, including on keyboard resize.
 if(!panel.hidden){
  panel.style.maxHeight=Math.max(80,Math.min(620,(bottom-top-margin)*.82))+"px";
  panel.style.maxWidth=Math.max(50,width-margin*2)+"px";
 }
 const r=active.getBoundingClientRect(),minX=left+margin,minY=top+margin;
 return {minX,minY,maxX:Math.max(minX,left+width-margin-r.width),maxY:Math.max(minY,bottom-r.height)};
}
function place(x,y,b=bounds()){
 host.style.right="auto";host.style.bottom="auto";
 host.style.left=clamp(x,b.minX,b.maxX)+"px";
 host.style.top=clamp(y,b.minY,b.maxY)+"px";
}
function restorePosition(){
 if(drag)return;
 const b=bounds();
 if(position){const p=positionWithin(b,position);place(p.x,p.y,b)}
 else place(b.maxX,Math.max(b.minY,b.maxY-(document.getElementById("skillup-footer-navigation")?0:76)),b);
}
function remember(){
 const b=bounds(),r=host.getBoundingClientRect();
 position=positionFraction(b,r.left,r.top);
 try{localStorage.setItem(positionKey,JSON.stringify(position))}catch{}
}
function dragHandle(handle){
 handle.addEventListener("pointerdown",e=>{
  if(!e.isPrimary||e.button!==0||drag||e.target.closest(".close"))return;
  skipClick=false;
  const r=host.getBoundingClientRect();
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:r.left,top:r.top,moved:false,handle};
  handle.setPointerCapture(e.pointerId);
 });
 handle.addEventListener("pointermove",e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.moved&&!isDrag(dx,dy))return;
  drag.moved=true;
  place(drag.left+dx,drag.top+dy);
  e.preventDefault();
 });
 function finish(e){
  if(!drag||drag.id!==e.pointerId)return;
  const moved=drag.moved;drag=null;
  if(moved){skipClick=true;remember()}
  if(handle.hasPointerCapture(e.pointerId))handle.releasePointerCapture(e.pointerId);
  restorePosition();
  // Mobile browsers may retarget the compatibility click after releasing
  // capture. Activate a stationary touch/pen release explicitly, never a
  // cancelled pointer or a drag. Delay until the current event finishes.
  if(!moved&&e.type==="pointerup"&&handle===launcher&&(e.pointerType==="touch"||e.pointerType==="pen")){
   skipClick=true; e.preventDefault();setTimeout(()=>{if(panel.hidden)open()},0);
  }
 }
 handle.addEventListener("pointerup",finish);
 handle.addEventListener("pointercancel",finish);
 handle.addEventListener("lostpointercapture",finish);
 handle.addEventListener("keydown",e=>{
  if(e.target!==handle||!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home"].includes(e.key))return;
  e.preventDefault();
  if(e.key==="Home"){position=null;try{localStorage.removeItem(positionKey)}catch{}restorePosition();return}
  const r=host.getBoundingClientRect(),step=e.shiftKey?64:16;
  place(r.left+(e.key==="ArrowRight"?step:e.key==="ArrowLeft"?-step:0),r.top+(e.key==="ArrowDown"?step:e.key==="ArrowUp"?-step:0));
  remember();
 });
}
dragHandle(launcher);dragHandle(head);
restorePosition();
window.addEventListener("resize",restorePosition);
window.visualViewport?.addEventListener("resize",restorePosition);
window.visualViewport?.addEventListener("scroll",restorePosition);
window.addEventListener("pageshow",restorePosition);
requestAnimationFrame(restorePosition);
if(window.ResizeObserver){
 const ro=new ResizeObserver(restorePosition);ro.observe(launcher);ro.observe(panel);
 // Shared navigation can mount after the deferred mentor script. Re-clamp
 // immediately when it appears and on later height changes.
 let nav=null;const watchNav=()=>{
  const next=document.getElementById("skillup-footer-navigation");
  if(next===nav)return;
  if(nav)ro.unobserve(nav);nav=next;if(nav)ro.observe(nav);restorePosition();
 };
 watchNav();new MutationObserver(watchNav).observe(document.body,{childList:true});
}
function card(question,title,detail,href,label){
 const section=el("section","card");section.append(el("h3","",question),el("strong","",title),el("p","",detail));const a=el("a","",label+" →");a.href=safeLink(href);section.append(a);cards.append(section);
}
function currentContext(){
 const visible=selector=>{
  const node=document.querySelector(selector);
  return node&&node.getClientRects().length&&getComputedStyle(node).visibility!=="hidden"?node.textContent:"";
 };
 const name=location.pathname.toLowerCase().split("/").pop();
 let heading=visible("#topicTitle")||visible("#topic-title")||visible("main h1")||visible("h1");
 if(name==="botany-quick-learn.html"){
  // qmeta is set only after the selected question bank has matched.
  heading=visible("#qmeta").replace(/^LEARNING CARD \d+\s*·\s*/i,"");
 }
 return pageContext(location.pathname,location.search,{heading,revisionReady:!!visible("#lesson #topic-title")},window.PraxioDailyTopics);
}
let currentGuide=null,contextFingerprint="";
function renderContext(g){
 currentGuide=g;const c=contextualAdvice(currentContext(),g),fingerprint=JSON.stringify(c);
 const previous=cards.querySelector("[data-mentor-context]");
 if(previous&&contextFingerprint===fingerprint)return;
 contextFingerprint=fingerprint;previous?.remove();
 if(c){card("On this page",c.title,c.detail,c.href,c.label);const node=cards.lastElementChild;node.setAttribute("data-mentor-context","");cards.prepend(node)}
}
const contextObserver=new MutationObserver(()=>{if(!panel.hidden)renderContext(currentGuide)});
for(const selector of ["#topicTitle","#topic-title","#qmeta","main h1","h1"]){
 const node=document.querySelector(selector);
 if(node)contextObserver.observe(node,{childList:true,characterData:true,subtree:true});
}
function starter(message){
 status.textContent=message;cards.replaceChildren();renderContext(null);
 card("What should I study today?","Choose a syllabus concept","Open a lesson, then try its practice questions.",learn,"Explore lessons");
 card("Which concepts need work?","Complete a daily practice test","Recommendations use recorded incorrect and skipped answers.",tests,"Take a practice test");
 card("What should I revise?","Schedule a topic","Add topics to your personal review schedule.",review,"Open revision planner");
 card("Am I improving?","Build a test history","Compare results after completing comparable tests.",analysis,"View analysis");
}
function showGuidance(g){
 cards.replaceChildren();renderContext({...g,routeFor:window.PraxioDailyTopics?.routeFor});
 status.textContent=g.stats.attempts?"Based on "+g.stats.attempts+" recorded test attempt"+(g.stats.attempts===1?"":"s")+".":"No saved daily results yet. Start with a practice test.";
 const task=g.task;
 card("What should I study today?",task.title,task.detail,task.action==="review"?review:(task.target||learn),task.action==="review"?"Review due topics":"Open lesson");
 if(g.weak){const w=g.weak;card("Which concepts need work?",w.topic,w.subject+" · "+w.level+" · "+w.wrong+" incorrect, "+w.skipped+" skipped",window.PraxioDailyTopics?.routeFor(w.subject,w.conceptId,w.topic,w.level)||hub,w.level==="Subject only"?"Open subject":"Revise topic")}
 else card("Which concepts need work?",g.stats.attempts?"No recorded weak topic yet":"Not enough evidence yet","Practice to build a useful topic history.",tests,"Take a test");
 card("What should I revise?",g.due.length?g.due.length+" topic"+(g.due.length===1?" is":"s are")+" due":"No reviews due",g.due.length?g.due.slice(0,2).map(r=>r.topic).join(" · "):"Schedule topics from your weak-topic list.",review,"Review planner");
 if(g.trend){const t=g.trend;card("Am I improving?",t.delta===0?"Accuracy unchanged":(t.delta>0?"+":"")+t.delta+" percentage points",t.exam+" · last two comparable attempts: "+t.before+"% → "+t.now+"% accuracy on answered questions.",analysis,"View analysis")}
 else card("Am I improving?",g.stats.accuracy==null?"Not enough evidence yet":g.stats.accuracy+"% recorded accuracy","Two dated tests of the same exam with at least 10 answers each are needed for a trend.",analysis,"View analysis");
}
const loads=new Map();
function script(src){
 if(loads.has(src))return loads.get(src);
 const promise=new Promise((resolve,reject)=>{const s=document.createElement("script");s.src=src;s.async=true;const fail=()=>{clearTimeout(timeout);s.remove();loads.delete(src);reject(Error("Unavailable"))};const timeout=setTimeout(fail,12000);s.onload=()=>{clearTimeout(timeout);resolve()};s.onerror=fail;document.head.append(s)});
 loads.set(src,promise);return promise;
}
async function getModel(){
 if(!window.PraxioDailyTopics)await script("/assets/daily-topic-metadata.js?v=20270102-routes");
 if(!window.PraxioAcademicModel)await script("/assets/study-academic.js?v=20270102-mentor-model");
 return window.PraxioAcademicModel;
}
async function getAuth(){
 if(window.SkillUpAuth?.configured&&window.SkillUpAuth.auth)return window.SkillUpAuth;
 if(window.SkillUpAuth)return null;
 if(!window.SKILLUP_FIREBASE_CONFIG)await script("/central-config.js");
 const cfg=window.SKILLUP_FIREBASE_CONFIG;if(!cfg?.projectId)return null;
 if(!window.firebase)await script("https://www.gstatic.com/firebasejs/10.12.5/firebase-app-compat.js");
 const f=window.firebase,version=f?.SDK_VERSION;if(!/^10\.12\.[25]$/.test(version||""))return null;
 if(f.apps?.length&&f.app().options?.projectId!==cfg.projectId)return null;
 if(typeof f.auth!=="function")await script("https://www.gstatic.com/firebasejs/"+version+"/firebase-auth-compat.js");
 if(typeof f.firestore!=="function")await script("https://www.gstatic.com/firebasejs/"+version+"/firebase-firestore-compat.js");
 if(!window.SkillUpAuth)await script("/central-auth.js");
 return window.SkillUpAuth?.configured?window.SkillUpAuth:null;
}
let generation=0,unsubscribe=null;
function dismiss(restore=true){generation++;if(unsubscribe){unsubscribe();unsubscribe=null}panel.hidden=true;launcher.hidden=false;launcher.setAttribute("aria-expanded","false");cards.replaceChildren();currentGuide=null;contextFingerprint="";status.textContent="";restorePosition();if(restore)launcher.focus()}
async function open(){
 if(!panel.hidden)return;
 panel.hidden=false;launcher.hidden=true;launcher.setAttribute("aria-expanded","true");restorePosition();close.focus();
 starter("Checking your saved study progress…");
 const opened=++generation;
 try{
  const [model,api]=await Promise.all([getModel(),getAuth()]);
  if(opened!==generation||panel.hidden)return;
  if(!model||!api?.auth){starter("Personalised results are unavailable here. Open Study Buddy to continue.");return}
  let sequence=0;
  unsubscribe=api.auth.onAuthStateChanged(async user=>{
   if(opened!==generation||panel.hidden)return;
   const ticket=++sequence,uid=user?.uid;
   starter(uid?"Loading your saved test results…":"Sign in for personalised guidance. Guest practice is available.");
   if(!uid)return;
   try{
    const rows=await api.getProgress();
    if(opened!==generation||ticket!==sequence||panel.hidden||api.auth.currentUser?.uid!==uid)return;
    let reviews=[];try{const data=JSON.parse(localStorage.getItem("skillup.studyBuddy.academic.v1.user."+uid)||"null");reviews=data?.reviews||[]}catch{}
    showGuidance(guidance(model,rows,reviews,model.day(),uid));
   }catch{if(opened===generation&&ticket===sequence&&!panel.hidden)starter("Saved results unavailable. Try again or open Study Buddy.")}
  },()=>{sequence++;if(opened===generation&&!panel.hidden)starter("Sign-in status unavailable. Open Study Buddy to continue.")});
 }catch{if(opened===generation&&!panel.hidden)starter("Personalised guidance is temporarily unavailable. Open Study Buddy to continue.")}
}
launcher.addEventListener("click",e=>{if(skipClick&&e.detail!==0){skipClick=false;e.preventDefault();return}skipClick=false;open()});close.addEventListener("click",()=>dismiss());
shadow.addEventListener("keydown",e=>{if(e.key==="Escape"&&!panel.hidden){e.preventDefault();dismiss()}});
document.addEventListener("visibilitychange",()=>{if(document.hidden&&!panel.hidden)dismiss(false)});
window.addEventListener("pagehide",()=>dismiss(false));
})();
