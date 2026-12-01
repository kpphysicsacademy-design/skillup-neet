/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-trigonometric-equations","title":"Trigonometric Equations","chapter":"Trigonometric Functions","cards":[["Sine equations","For |a| ≤ 1, let α = arcsin a. General solutions: x = α + 2nπ or x = π − α + 2nπ, n an integer."],["Cosine equations","For |a| ≤ 1, let α = arccos a. General solutions: x = 2nπ ± α, n an integer."],["Tangent equations","For any real a, let α = arctan a. General solutions: x = α + nπ. Graphically, solutions are intersections of y = tan x and y = a."]]}];
const byId=Object.fromEntries(configs.map(x=>[x.id,x]));
const triples=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[9,12,15]];
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const frac=(a,b)=>{const g=gcd(a,b);return b/g===1?String(a/g):(a/g)+'/'+(b/g)};
function question(q,correct,wrong,why,seed){
  const answer=String(correct);
  const opts=[answer,...wrong.map(String)].filter((x,i,a)=>a.indexOf(x)===i);
  if(opts.length!==4)throw Error('Non-distinct options: '+q);
  const position=seed%4;const ordered=opts.slice(1);ordered.splice(position,0,answer);
  return {q:q,o:ordered,a:position,why:why};
}
function build(id){if(id!=="class11-trigonometric-equations")throw Error('Unknown topic');return [{"q":"Find the principal inverse value of sin x = -0.9375 in degrees, rounded to two decimal places.","o":["-69.64°","-59.64°","-79.64°","-49.64°"],"a":0,"why":"Use the principal arcsine (−90° to 90°) value."},{"q":"Find the principal inverse value of cos x = -0.875 in degrees, rounded to two decimal places.","o":["161.04°","151.04°","141.04°","171.04°"],"a":1,"why":"Use the principal arccosine (0° to 180°) value."},{"q":"Find the principal inverse value of tan x = 0.6 in degrees, rounded to two decimal places.","o":["40.96°","20.96°","30.96°","50.96°"],"a":2,"why":"Use the principal arctangent (−90° to 90°, endpoints excluded) value."},{"q":"Find the principal inverse value of sin x = -0.75 in degrees, rounded to two decimal places.","o":["-38.59°","-58.59°","-28.59°","-48.59°"],"a":3,"why":"Use the principal arcsine (−90° to 90°) value."},{"q":"Find the principal inverse value of cos x = -0.6875 in degrees, rounded to two decimal places.","o":["133.43°","143.43°","123.43°","153.43°"],"a":0,"why":"Use the principal arccosine (0° to 180°) value."},{"q":"Find the principal inverse value of tan x = 1.2 in degrees, rounded to two decimal places.","o":["60.19°","50.19°","40.19°","70.19°"],"a":1,"why":"Use the principal arctangent (−90° to 90°, endpoints excluded) value."},{"q":"Find the principal inverse value of sin x = -0.5625 in degrees, rounded to two decimal places.","o":["-24.23°","-44.23°","-34.23°","-14.23°"],"a":2,"why":"Use the principal arcsine (−90° to 90°) value."},{"q":"Find the principal inverse value of cos x = -0.5 in degrees, rounded to two decimal places.","o":["130.00°","110.00°","140.00°","120.00°"],"a":3,"why":"Use the principal arccosine (0° to 180°) value."},{"q":"Find the principal inverse value of tan x = 1.8 in degrees, rounded to two decimal places.","o":["60.95°","70.95°","50.95°","80.95°"],"a":0,"why":"Use the principal arctangent (−90° to 90°, endpoints excluded) value."},{"q":"Find the principal inverse value of sin x = -0.375 in degrees, rounded to two decimal places.","o":["-12.02°","-22.02°","-32.02°","-2.02°"],"a":1,"why":"Use the principal arcsine (−90° to 90°) value."},{"q":"Find the principal inverse value of cos x = -0.3125 in degrees, rounded to two decimal places.","o":["118.21°","98.21°","108.21°","128.21°"],"a":2,"why":"Use the principal arccosine (0° to 180°) value."},{"q":"Find the principal inverse value of tan x = 2.4 in degrees, rounded to two decimal places.","o":["77.38°","57.38°","87.38°","67.38°"],"a":3,"why":"Use the principal arctangent (−90° to 90°, endpoints excluded) value."},{"q":"Find the principal inverse value of sin x = -0.1875 in degrees, rounded to two decimal places.","o":["-10.81°","-0.81°","-20.81°","9.19°"],"a":0,"why":"Use the principal arcsine (−90° to 90°) value."},{"q":"Find the principal inverse value of cos x = -0.125 in degrees, rounded to two decimal places.","o":["107.18°","97.18°","87.18°","117.18°"],"a":1,"why":"Use the principal arccosine (0° to 180°) value."},{"q":"Find the principal inverse value of tan x = 3 in degrees, rounded to two decimal places.","o":["81.57°","61.57°","71.57°","91.57°"],"a":2,"why":"Use the principal arctangent (−90° to 90°, endpoints excluded) value."},{"q":"Find the principal inverse value of sin x = 0 in degrees, rounded to two decimal places.","o":["10.00°","-10.00°","20.00°","0.00°"],"a":3,"why":"Use the principal arcsine (−90° to 90°) value."},{"q":"Find the principal inverse value of cos x = 0.0625 in degrees, rounded to two decimal places.","o":["86.42°","96.42°","76.42°","106.42°"],"a":0,"why":"Use the principal arccosine (0° to 180°) value."},{"q":"Find the principal inverse value of tan x = 3.6 in degrees, rounded to two decimal places.","o":["84.48°","74.48°","64.48°","94.48°"],"a":1,"why":"Use the principal arctangent (−90° to 90°, endpoints excluded) value."},{"q":"Find the principal inverse value of sin x = 0.1875 in degrees, rounded to two decimal places.","o":["20.81°","0.81°","10.81°","30.81°"],"a":2,"why":"Use the principal arcsine (−90° to 90°) value."},{"q":"Find the principal inverse value of cos x = 0.25 in degrees, rounded to two decimal places.","o":["85.52°","65.52°","95.52°","75.52°"],"a":3,"why":"Use the principal arccosine (0° to 180°) value."},{"q":"Find the principal inverse value of tan x = 4.2 in degrees, rounded to two decimal places.","o":["76.61°","86.61°","66.61°","96.61°"],"a":0,"why":"Use the principal arctangent (−90° to 90°, endpoints excluded) value."},{"q":"Find the principal inverse value of sin x = 0.375 in degrees, rounded to two decimal places.","o":["32.02°","22.02°","12.02°","42.02°"],"a":1,"why":"Use the principal arcsine (−90° to 90°) value."},{"q":"Find the principal inverse value of cos x = 0.4375 in degrees, rounded to two decimal places.","o":["74.06°","54.06°","64.06°","84.06°"],"a":2,"why":"Use the principal arccosine (0° to 180°) value."},{"q":"Find the principal inverse value of tan x = 4.8 in degrees, rounded to two decimal places.","o":["88.23°","68.23°","98.23°","78.23°"],"a":3,"why":"Use the principal arctangent (−90° to 90°, endpoints excluded) value."},{"q":"Find the principal inverse value of sin x = 0.5625 in degrees, rounded to two decimal places.","o":["34.23°","44.23°","24.23°","54.23°"],"a":0,"why":"Use the principal arcsine (−90° to 90°) value."},{"q":"Find the principal inverse value of cos x = 0.625 in degrees, rounded to two decimal places.","o":["61.32°","51.32°","41.32°","71.32°"],"a":1,"why":"Use the principal arccosine (0° to 180°) value."},{"q":"Find the principal inverse value of tan x = 5.4 in degrees, rounded to two decimal places.","o":["89.51°","69.51°","79.51°","99.51°"],"a":2,"why":"Use the principal arctangent (−90° to 90°, endpoints excluded) value."},{"q":"Find the principal inverse value of sin x = 0.75 in degrees, rounded to two decimal places.","o":["58.59°","38.59°","68.59°","48.59°"],"a":3,"why":"Use the principal arcsine (−90° to 90°) value."},{"q":"Find the principal inverse value of cos x = 0.8125 in degrees, rounded to two decimal places.","o":["35.66°","45.66°","25.66°","55.66°"],"a":0,"why":"Use the principal arccosine (0° to 180°) value."},{"q":"Find the principal inverse value of tan x = 6 in degrees, rounded to two decimal places.","o":["90.54°","80.54°","70.54°","100.54°"],"a":1,"why":"Use the principal arctangent (−90° to 90°, endpoints excluded) value."}];}
function boot(){
 const id=document.body.dataset.topic,cfg=byId[id];
 if(!cfg)throw Error('Unknown topic '+id);
 const questions=build(id),$=x=>document.getElementById(x);
 document.title=cfg.title+' | SkillUp Maths';
 $('title').textContent=cfg.title;$('chapter').textContent='CLASS 11 · '+cfg.chapter;
 const state={index:0,chosen:null,locked:false,answers:[],wrong:[],score:0,streak:0,partial:false,finished:false,owner:null,sessionValid:false,epoch:0,mode:'quiz'};
 const original=questions.slice();let active=original.slice();let adapter=null,auth=null;
 function key(){return 'skillup.maths.attempt.v1:'+encodeURIComponent(state.owner)+':'+id}
 function authOk(){return state.sessionValid&&auth?.auth?.currentUser?.uid===state.owner&&state.epoch===0}
 function saveAttempt(){if(!authOk()||state.partial)return;try{sessionStorage.setItem(key(),JSON.stringify({index:state.index,answers:state.answers.slice()}))}catch(_){}}
 function clearAttempt(){if(!authOk())return;try{sessionStorage.removeItem(key())}catch(_){}}
 function mode(name){state.mode=name;for(const key of ['quiz','learn','simulator']){$(key+'Panel').hidden=key!==name;$('tab'+key).setAttribute('aria-pressed',String(key===name));$('tab'+key).hidden=key===name}if(name==='learn')makeLearn();if(name==='simulator')makeSimulator()}
 for(const name of ['quiz','learn','simulator'])$('tab'+name).addEventListener('click',()=>mode(name));
 function makeLearn(){const root=$('learnCards');root.replaceChildren();cfg.cards.forEach(([heading,content])=>{const card=document.createElement('article');card.className='card';const h=document.createElement('h2');h.textContent=heading;const p=document.createElement('p');p.textContent=content;card.append(h,p);root.append(card)})}
 function render(){
  if(state.finished)return;
  const item=active[state.index];state.chosen=null;state.locked=false;
  $('questionCount').textContent='Question '+(state.index+1)+' of '+active.length;
  $('numericProgress').textContent=state.index+' / '+active.length;
  $('bar').style.width=(state.index/active.length*100)+'%';
  $('progress').setAttribute('aria-valuenow',String(Math.round(state.index/active.length*100)));
  $('question').textContent=item.q;$('options').replaceChildren();
  $('feedback').textContent='';$('feedback').hidden=true;$('check').hidden=false;$('check').disabled=true;$('next').hidden=true;
  item.o.forEach((v,j)=>{const b=document.createElement('button');b.type='button';b.className='option';const a=document.createElement('span');a.className='letter';a.textContent='ABCD'[j];const label=document.createElement('span');label.textContent=v;b.append(a,label);
   b.addEventListener('click',()=>{if(state.locked||(state.owner&&!authOk()))return;state.chosen=j;[...$('options').children].forEach(x=>x.classList.remove('selected'));b.classList.add('selected');$('check').disabled=false;});
   $('options').append(b)});
  $('xp').textContent=String(state.score*10);$('streak').textContent=String(state.streak);
 }
 function check(){
  if(state.chosen===null||state.locked||(state.owner&&!authOk()))return;
  state.locked=true;const item=active[state.index],correct=state.chosen===item.a;
  state.answers[state.index]=state.chosen;saveAttempt();
  [...$('options').children].forEach((b,j)=>{b.disabled=true;if(j===item.a)b.classList.add('correct');if(j===state.chosen&&!correct)b.classList.add('wrong')});
  if(correct){state.score++;state.streak++}else{state.streak=0;state.wrong.push(item)}
  $('feedback').textContent=(correct?'Correct. ':'Not quite. Correct answer: '+item.o[item.a]+'. ')+item.why;
  $('feedback').hidden=false;$('check').hidden=true;$('next').hidden=false;$('xp').textContent=String(state.score*10);$('streak').textContent=String(state.streak);
 }
 $('check').addEventListener('click',check);
 $('next').addEventListener('click',()=>{
  if(!state.locked||(state.owner&&!authOk()))return;
  state.index++;saveAttempt();
  if(state.index<active.length){render();return}
  state.finished=true;clearAttempt();$('quizQuestions').hidden=true;$('completion').hidden=false;$('bar').style.width='100%';$('progress').setAttribute('aria-valuenow','100');
  $('questionCount').textContent='Quiz complete';$('numericProgress').textContent=active.length+' / '+active.length;
  $('score').textContent=state.score+' / '+active.length;
  $('completionNote').textContent=state.partial?'Practice only — full quiz progress unchanged.':'Full attempt completed. Sign in to save your result.';
  $('retryWrong').hidden=state.wrong.length===0;
  if(!state.partial){if(authOk()&&adapter){adapter($('completion'),state.score,active.length,false)}else $('completionNote').textContent='Progress service unavailable; result not confirmed saved.'}
 });
 function restart(onlyWrong){if(state.owner&&!authOk())return;
  const previous=state.wrong.slice();state.partial=onlyWrong;state.finished=false;state.answers=[];state.index=0;state.chosen=null;state.locked=false;state.score=0;state.streak=0;state.wrong=[];active=onlyWrong?previous:original.slice();
  $('completion').hidden=true;$('quizQuestions').hidden=false;render();saveAttempt();mode('quiz')
 }
 $('retryAll').addEventListener('click',()=>restart(false));$('retryWrong').addEventListener('click',()=>restart(true));
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();const label=document.createElement('label'),input=document.createElement('input');label.textContent='Target value a';input.type='number';input.step='any';input.value=.5;label.append(input);root.append(label);['sin x = a','cos x = a','tan x = a'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});function calculate(){out.replaceChildren();const a=Number(input.value),m=Number(modes.value);if(!input.value.trim()||!Number.isFinite(a)||Math.abs(a)>1000){out.textContent='Enter a finite target between −1000 and 1000.';return}const valid=m===2||Math.abs(a)<=1,alpha=valid?Math[['asin','acos','atan'][m]](a):null,fmt=x=>Number(x.toFixed(6)),roots=[],p=document.createElement('p');if(valid){p.textContent='Principal inverse value α = '+fmt(alpha)+' rad ('+fmt(alpha*180/Math.PI)+'°). General solutions: '+['α + 2nπ or π − α + 2nπ','2nπ ± α','α + nπ'][m]+', n an integer.';for(let n=-4;n<=4;n++){const rr=m===0?[alpha+2*n*Math.PI,Math.PI-alpha+2*n*Math.PI]:m===1?[2*n*Math.PI+alpha,2*n*Math.PI-alpha]:[alpha+n*Math.PI];for(const x of rr)if(x>=-2*Math.PI-1e-9&&x<=2*Math.PI+1e-9&&!roots.some(y=>Math.abs(x-y)<1e-8))roots.push(x)}}else p.textContent='No real solutions: sine and cosine have range [−1,1].';out.append(p);const list=document.createElement('p');list.textContent='Solutions in [0, 2π): '+(roots.filter(x=>x>=-1e-9&&x<2*Math.PI-1e-9).sort((a,b)=>a-b).map(x=>fmt(x)+' rad').join(', ')||'None');out.append(list);const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),lim=Math.max(m===2?3:1.2,Math.abs(a)*1.1),X=x=>35+(x+2*Math.PI)/(4*Math.PI)*250,Y=y=>115-y/lim*90;svg.setAttribute('viewBox','0 0 320 230');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Trigonometric function and target line with solution intersections');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))z.setAttribute(k,v);svg.append(z);return z};el('rect',{x:35,y:25,width:250,height:180,fill:'#fff',stroke:'#cbd5e1'});el('line',{x1:35,y1:Y(0),x2:285,y2:Y(0),stroke:'#64748b'});el('line',{x1:X(0),y1:25,x2:X(0),y2:205,stroke:'#64748b'});el('line',{x1:35,y1:Y(a),x2:285,y2:Y(a),stroke:'#2563eb','stroke-dasharray':'5 3'});let points=[],prev=null;const flush=()=>{if(points.length>1)el('polyline',{points:points.join(' '),fill:'none',stroke:'#15803d','stroke-width':2});points=[]};for(let i=0;i<=1000;i++){const x=-2*Math.PI+i*Math.PI/250,y=Math[['sin','cos','tan'][m]](x),b=Math.floor((x+Math.PI/2)/Math.PI);if(!Number.isFinite(y)||Math.abs(y)>lim||(m===2&&prev!==null&&b!==prev))flush();if(Number.isFinite(y)&&Math.abs(y)<=lim)points.push(X(x)+','+Y(y));prev=b}flush();for(const x of roots)el('circle',{cx:X(x),cy:Y(a),r:3,fill:'#dc2626'});for(let i=-2;i<=2;i++)el('text',{x:X(i*Math.PI),y:222,'text-anchor':'middle','font-size':11,fill:'currentColor'}).textContent=i===0?'0':i+'π';out.append(svg);const legend=document.createElement('p');legend.textContent='Green: function; blue: target y = a; red: solution intersections.';out.append(legend);}modes.onchange=calculate;input.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
 async function initialize(){
  auth=w.SkillUpAuth;
  if(!auth?.getSession||!auth?.auth){$('saveInfo').textContent='Practice mode; authenticated progress service unavailable.';render();return}
  try{
   const session=await auth.getSession();state.owner=session?.user?.uid||null;state.sessionValid=!!state.owner&&auth.auth.currentUser?.uid===state.owner;
   if(state.sessionValid){adapter=typeof w.bindMathsQuizProgress==='function'?w.bindMathsQuizProgress(id):null;$('saveInfo').textContent='Signed in — full attempts can be saved.';auth.auth.onAuthStateChanged(u=>{if(u?.uid!==state.owner){state.epoch++;state.sessionValid=false;$('saveInfo').textContent='Account changed. Reload before continuing.';[...$('quizPanel').querySelectorAll('button')].forEach(b=>b.disabled=true)}});
    const raw=sessionStorage.getItem(key());if(raw){const a=JSON.parse(raw);if(Number.isInteger(a.index)&&a.index>=0&&a.index<active.length&&Array.isArray(a.answers)&&a.answers.length>=a.index&&a.answers.length<=a.index+1&&a.answers.every(x=>Number.isInteger(x)&&x>=0&&x<4)){
     state.index=a.index;state.answers=a.answers.slice();
     for(let j=0;j<a.index;j++){const item=active[j];if(a.answers[j]===item.a){state.score++;state.streak++}else{state.streak=0;state.wrong.push(item)}}
    }}
   }else $('saveInfo').textContent='Practice mode; sign in before starting to save progress.';
  }catch(e){$('saveInfo').textContent='Sign-in unavailable. Practice continues without saving.'}
  render();
  if(state.answers.length===state.index+1){const btn=$('options').children[state.answers[state.index]];if(btn){btn.click();check()}}
 }
 mode('quiz');initialize();
}
w.SkillUpClass11TrigEquations={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
