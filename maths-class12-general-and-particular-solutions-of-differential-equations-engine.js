/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-general-and-particular-solutions-of-differential-equations","title":"General and Particular Solutions of Differential Equations","chapter":"Differential Equations","cards":[["General solution","A family of solutions contains arbitrary constants."],["Particular solution","Use initial conditions to determine constants."],["Verification","Differentiate the candidate and substitute into the differential equation."]]}];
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
function build(id){if(id!=="class12-general-and-particular-solutions-of-differential-equations")throw Error('Unknown topic');return [{"q":"For y′=2, y(0)=3, find y(2).","o":["7","4","5","8"],"a":0,"why":"y=nx+3."},{"q":"For y=2x+C and y(1)=10, find C.","o":["12","8","10","9"],"a":1,"why":"Substitute x=1."},{"q":"For y″=4, y(0)=1 and y′(0)=0, find y(2).","o":["8","5","9","10"],"a":2,"why":"Integrate twice: y=nx²+1."},{"q":"Which solves y′=2y?","o":["Cx^2","C+2x","Ce^(−2x)","Ce^(2x)"],"a":3,"why":"Differentiate exponential."},{"q":"For y=2x²+C, what is y′?","o":["4x","2x","4","2x²"],"a":0,"why":"Constant derivative is zero."},{"q":"For y″=0 and y(0)=2, y′(0)=3, find y(1).","o":["2","5","3","6"],"a":1,"why":"y=3x+n."},{"q":"For y′=3, y(0)=3, find y(2).","o":["6","7","9","10"],"a":2,"why":"y=nx+3."},{"q":"For y=3x+C and y(1)=10, find C.","o":["13","10","8","7"],"a":3,"why":"Substitute x=1."},{"q":"For y″=6, y(0)=1 and y′(0)=0, find y(2).","o":["13","12","7","14"],"a":0,"why":"Integrate twice: y=nx²+1."},{"q":"Which solves y′=3y?","o":["Cx^3","Ce^(3x)","C+3x","Ce^(−3x)"],"a":1,"why":"Differentiate exponential."},{"q":"For y=3x²+C, what is y′?","o":["3x","6","6x","3x²"],"a":2,"why":"Constant derivative is zero."},{"q":"For y″=0 and y(0)=3, y′(0)=3, find y(1).","o":["3","4","7","6"],"a":3,"why":"y=3x+n."},{"q":"For y′=4, y(0)=3, find y(2).","o":["11","8","9","12"],"a":0,"why":"y=nx+3."},{"q":"For y=4x+C and y(1)=10, find C.","o":["14","6","10","7"],"a":1,"why":"Substitute x=1."},{"q":"For y″=8, y(0)=1 and y′(0)=0, find y(2).","o":["16","9","17","18"],"a":2,"why":"Integrate twice: y=nx²+1."},{"q":"Which solves y′=4y?","o":["Cx^4","C+4x","Ce^(−4x)","Ce^(4x)"],"a":3,"why":"Differentiate exponential."},{"q":"For y=4x²+C, what is y′?","o":["8x","4x","8","4x²"],"a":0,"why":"Constant derivative is zero."},{"q":"For y″=0 and y(0)=4, y′(0)=3, find y(1).","o":["4","7","5","8"],"a":1,"why":"y=3x+n."},{"q":"For y′=5, y(0)=3, find y(2).","o":["10","11","13","14"],"a":2,"why":"y=nx+3."},{"q":"For y=5x+C and y(1)=10, find C.","o":["15","10","6","5"],"a":3,"why":"Substitute x=1."},{"q":"For y″=10, y(0)=1 and y′(0)=0, find y(2).","o":["21","20","11","22"],"a":0,"why":"Integrate twice: y=nx²+1."},{"q":"Which solves y′=5y?","o":["Cx^5","Ce^(5x)","C+5x","Ce^(−5x)"],"a":1,"why":"Differentiate exponential."},{"q":"For y=5x²+C, what is y′?","o":["5x","10","10x","5x²"],"a":2,"why":"Constant derivative is zero."},{"q":"For y″=0 and y(0)=5, y′(0)=3, find y(1).","o":["5","6","9","8"],"a":3,"why":"y=3x+n."},{"q":"For y′=6, y(0)=3, find y(2).","o":["15","12","13","16"],"a":0,"why":"y=nx+3."},{"q":"For y=6x+C and y(1)=10, find C.","o":["16","4","10","5"],"a":1,"why":"Substitute x=1."},{"q":"For y″=12, y(0)=1 and y′(0)=0, find y(2).","o":["24","13","25","26"],"a":2,"why":"Integrate twice: y=nx²+1."},{"q":"Which solves y′=6y?","o":["Cx^6","C+6x","Ce^(−6x)","Ce^(6x)"],"a":3,"why":"Differentiate exponential."},{"q":"For y=6x²+C, what is y′?","o":["12x","6x","12","6x²"],"a":0,"why":"Constant derivative is zero."},{"q":"For y″=0 and y(0)=6, y′(0)=3, find y(1).","o":["6","9","7","10"],"a":1,"why":"y=3x+n."}];}
function boot(){
 const id=document.body.dataset.topic,cfg=byId[id];
 if(!cfg)throw Error('Unknown topic '+id);
 const questions=build(id),$=x=>document.getElementById(x);
 document.title=cfg.title+' | SkillUp Maths';
 $('title').textContent=cfg.title;$('chapter').textContent='CLASS 12 · '+cfg.chapter;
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Linear family','Quadratic family','Exponential family','Trigonometric family'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();fields=[['Equation coefficient k',2],['Initial value y(0)',1],['Initial slope / constant',3],['Evaluation x',1]].map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=v;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const m=Number(mode.value),v=fields.map(i=>Number(i.value)),[k,A,B,x]=v;if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isFinite(z)&&Math.abs(z)<=5)){line('Use finite values within ±5.');return}const f=(t,a=A,b=B)=>m===0?k*t+a:m===1?k*t*t+b*t+a:m===2?a*Math.exp(k*t):a*Math.cos(k*t)+b*t*(k===0?1:Math.sin(k*t)/(k*t||1));const y=t=>m===3?(k===0?A+B*t:A*Math.cos(k*t)+B*Math.sin(k*t)/k):f(t),d=m===0?k:m===1?2*k*x+B:m===2?k*y(x):k===0?B:-A*k*Math.sin(k*x)+B*Math.cos(k*x),dd=m===0?0:m===1?2*k:m===2?k*k*y(x):-k*k*y(x),fmt=z=>Number(z.toPrecision(9)).toString();line('Step 1: family '+['y=kx+C','y=kx²+Bx+A','y=A exp(kx)','y=A cos(kx)+B sin(kx)/k (k=0: A+Bx)'][m]);line('Step 2: '+['Differentiate: y′=k','Differentiate twice: y″=2k','Differentiate: y′=ky','Differentiate twice: y″=−k²y'][m]);line('Step 3: y(0)='+A+'; y′(0)='+fmt(m===0?k:m===2?k*A:B)+'; y('+x+')='+fmt(y(x))+'; y′='+fmt(d)+'; y″='+fmt(dd));const residual=m===0?d-k:m===1?dd-2*k:m===2?d-k*y(x):dd+k*k*y(x);line('Equation residual='+fmt(residual)+'; numerical first derivative='+fmt((y(x+1e-5)-y(x-1e-5))/2e-5));const pts=Array.from({length:201},(_,i)=>-3+6*i/200),family=(t,j)=>m===3?(k===0?A+j+B*t:(A+j)*Math.cos(k*t)+B*Math.sin(k*t)/k):f(t,A+j,B),ys=pts.flatMap(t=>[-1,0,1].map(j=>family(t,j))),mn=Math.min(0,...ys),mx=Math.max(0,...ys),pad=Math.max((mx-mn)*.1,1e-9),X=t=>20+280*(t+3)/6,Y=z=>160-140*(z-mn+pad)/(mx-mn+2*pad),ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label','Family of solution curves');function el(tag,attrs){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));svg.append(z)}el('line',{x1:20,x2:300,y1:Y(0),y2:Y(0),stroke:'#64748b'});for(const j of [-1,0,1])el('polyline',{points:pts.map(t=>X(t)+','+Y(family(t,j))).join(' '),fill:'none',stroke:j===0?'#2563eb':'#94a3b8','stroke-width':j===0?2:1});out.append(svg);line('Blue: selected solution; grey: nearby family members.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12Solutions={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
