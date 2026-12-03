/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-homogeneous-differential-equations","title":"Homogeneous Differential Equations","chapter":"Differential Equations","cards":[["Homogeneous functions","F(tx,ty)=tⁿF(x,y) defines homogeneity of degree n. A first-order equation y′=F(y/x) is homogeneous."],["Substitute y=vx","For x≠0, y′=v+xv′. Thus xv′=F(v)−v; separate variables where F(v)−v≠0."],["Special solutions and domains","Roots of F(v)−v=0 give straight-line solutions y=vx. Apply initial conditions on an interval not crossing x=0 or a singularity."]]}];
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
function build(id){if(id!=="class12-homogeneous-differential-equations")throw Error('Unknown topic');return [{"q":"Degree of x^2+y^2?","o":["2","1","3","0"],"a":0,"why":"Scaling both variables by t multiplies the expression by t to this power."},{"q":"For y′=2+y/x, substitute y=vx. What is xv′?","o":["3","2","1","0"],"a":1,"why":"Subtract v from both sides."},{"q":"Solve y′=y/x+2, x>0.","o":["y=Cx+2","y=C+2 ln x","y=x(C+2 ln x)","y=x(C−2 ln x)"],"a":2,"why":"Integrate v′=n/x."},{"q":"For y′=2y/x, x>0, y(1)=2, find y(2).","o":["4","9","7","8"],"a":3,"why":"Separate to obtain y=2xⁿ."},{"q":"For y′=y/x+(y/x−2)², which straight line solves the equation?","o":["y=2x","y=−2x","y=3x","y=1x"],"a":0,"why":"A constant v requires (v−n)²=0."},{"q":"For y′=y/x+2, y(1)=3, find y(e).","o":["e(6)","e(5)","e(1)","5"],"a":1,"why":"Use v=3+n ln x."},{"q":"Degree of x^3+y^3?","o":["2","4","3","0"],"a":2,"why":"Scaling both variables by t multiplies the expression by t to this power."},{"q":"For y′=3+y/x, substitute y=vx. What is xv′?","o":["4","2","0","3"],"a":3,"why":"Subtract v from both sides."},{"q":"Solve y′=y/x+3, x>0.","o":["y=x(C+3 ln x)","y=Cx+3","y=C+3 ln x","y=x(C−3 ln x)"],"a":0,"why":"Integrate v′=n/x."},{"q":"For y′=3y/x, x>0, y(1)=2, find y(2).","o":["8","16","17","15"],"a":1,"why":"Separate to obtain y=2xⁿ."},{"q":"For y′=y/x+(y/x−3)², which straight line solves the equation?","o":["y=−3x","y=4x","y=3x","y=2x"],"a":2,"why":"A constant v requires (v−n)²=0."},{"q":"For y′=y/x+3, y(1)=3, find y(e).","o":["e(7)","e(0)","6","e(6)"],"a":3,"why":"Use v=3+n ln x."},{"q":"Degree of x^4+y^4?","o":["4","3","5","0"],"a":0,"why":"Scaling both variables by t multiplies the expression by t to this power."},{"q":"For y′=4+y/x, substitute y=vx. What is xv′?","o":["5","4","3","0"],"a":1,"why":"Subtract v from both sides."},{"q":"Solve y′=y/x+4, x>0.","o":["y=Cx+4","y=C+4 ln x","y=x(C+4 ln x)","y=x(C−4 ln x)"],"a":2,"why":"Integrate v′=n/x."},{"q":"For y′=4y/x, x>0, y(1)=2, find y(2).","o":["16","33","31","32"],"a":3,"why":"Separate to obtain y=2xⁿ."},{"q":"For y′=y/x+(y/x−4)², which straight line solves the equation?","o":["y=4x","y=−4x","y=5x","y=3x"],"a":0,"why":"A constant v requires (v−n)²=0."},{"q":"For y′=y/x+4, y(1)=3, find y(e).","o":["e(8)","e(7)","e(-1)","7"],"a":1,"why":"Use v=3+n ln x."},{"q":"Degree of x^5+y^5?","o":["4","6","5","0"],"a":2,"why":"Scaling both variables by t multiplies the expression by t to this power."},{"q":"For y′=5+y/x, substitute y=vx. What is xv′?","o":["6","4","0","5"],"a":3,"why":"Subtract v from both sides."},{"q":"Solve y′=y/x+5, x>0.","o":["y=x(C+5 ln x)","y=Cx+5","y=C+5 ln x","y=x(C−5 ln x)"],"a":0,"why":"Integrate v′=n/x."},{"q":"For y′=5y/x, x>0, y(1)=2, find y(2).","o":["32","64","65","63"],"a":1,"why":"Separate to obtain y=2xⁿ."},{"q":"For y′=y/x+(y/x−5)², which straight line solves the equation?","o":["y=−5x","y=6x","y=5x","y=4x"],"a":2,"why":"A constant v requires (v−n)²=0."},{"q":"For y′=y/x+5, y(1)=3, find y(e).","o":["e(9)","e(-2)","8","e(8)"],"a":3,"why":"Use v=3+n ln x."},{"q":"Degree of x^6+y^6?","o":["6","5","7","0"],"a":0,"why":"Scaling both variables by t multiplies the expression by t to this power."},{"q":"For y′=6+y/x, substitute y=vx. What is xv′?","o":["7","6","5","0"],"a":1,"why":"Subtract v from both sides."},{"q":"Solve y′=y/x+6, x>0.","o":["y=Cx+6","y=C+6 ln x","y=x(C+6 ln x)","y=x(C−6 ln x)"],"a":2,"why":"Integrate v′=n/x."},{"q":"For y′=6y/x, x>0, y(1)=2, find y(2).","o":["64","129","127","128"],"a":3,"why":"Separate to obtain y=2xⁿ."},{"q":"For y′=y/x+(y/x−6)², which straight line solves the equation?","o":["y=6x","y=−6x","y=7x","y=5x"],"a":0,"why":"A constant v requires (v−n)²=0."},{"q":"For y′=y/x+6, y(1)=3, find y(e).","o":["e(10)","e(9)","e(-3)","9"],"a":1,"why":"Use v=3+n ln x."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Power family: F(v)=kv','Logarithmic family: F(v)=v+k','Shifted square: F(v)=v+(v−k)²','Shifted linear: F(v)=v+k(v−1)'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();fields=[['Coefficient k',2],['Initial y(1)=A',1],['Evaluation x',2]].map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=v;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const m=Number(mode.value),v=fields.map(i=>Number(i.value)),[k,A,x]=v;if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isFinite(z)&&Math.abs(z)<=5)){line('Use finite values within ±5.');return}const B=A-k,valid=t=>t>0&&(m!==2||1-B*Math.log(t)>0),V=t=>m===0?A*Math.pow(t,k-1):m===1?A+k*Math.log(t):m===2?k+B/(1-B*Math.log(t)):1+(A-1)*Math.pow(t,k),y=t=>t*V(t),F=z=>m===0?k*z:m===1?z+k:m===2?z+(z-k)**2:z+k*(z-1),fmt=z=>Number(z.toPrecision(9)).toString();line('Step 1: y=vx; y′=v+xv′.');line('Step 2: '+['xv′=(k−1)v','xv′=k','xv′=(v−k)²','xv′=k(v−1)'][m]);line('Step 3: integrate and apply v(1)=A: '+['v=A x^(k−1)','v=A+k ln x','v=k+(A−k)/(1−(A−k) ln x)','v=1+(A−1)x^k'][m]);line('Special solutions: '+['v=0; any constant v if k=1','any constant v if k=0; none otherwise','v=k','v=1; any constant v if k=0'][m]);line('Domain x>0'+(m===2&&B!==0?'; pole at x='+fmt(Math.exp(1/B))+'; stay on interval containing x=1.':'.'));if(!valid(x)){line('Evaluation outside the initial solution interval.');return}const z=y(x),h=1e-5;line('y(x)='+fmt(z)+'; equation slope='+fmt(F(V(x))));if(valid(x-h)&&valid(x+h)){const d=(y(x+h)-y(x-h))/(2*h);line('Numerical derivative='+fmt(d)+'; residual='+fmt(d-F(V(x))))}const pts=Array.from({length:401},(_,i)=>.05+4.95*i/400).filter(t=>valid(t)&&Math.abs(y(t))<=1e5);if(!pts.length)return;const ys=pts.map(y),mn=Math.min(0,...ys),mx=Math.max(0,...ys),pad=Math.max((mx-mn)*.1,1e-9),X=t=>20+280*t/5,Y=z=>160-140*(z-mn+pad)/(mx-mn+2*pad),ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label','Homogeneous equation solution curve');function el(tag,attrs){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));svg.append(z)}el('line',{x1:20,x2:300,y1:Y(0),y2:Y(0),stroke:'#64748b'});el('polyline',{points:pts.map(t=>X(t)+','+Y(y(t))).join(' '),fill:'none',stroke:'#2563eb','stroke-width':2});el('circle',{cx:X(1),cy:Y(A),r:3,fill:'#16a34a'});out.append(svg)}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12Homogeneous={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
