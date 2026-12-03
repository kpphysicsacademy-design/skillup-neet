/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-variable-separable-differential-equations","title":"Variable Separable Differential Equations","chapter":"Differential Equations","cards":[["Separate variables","For y′=g(x)h(y), write dy/h(y)=g(x)dx wherever h(y)≠0, then integrate."],["Initial conditions","Use the given point to determine the arbitrary constant. Retain equilibrium solutions h(y)=0 separately."],["Domain and verification","Restrict solutions to connected intervals where they are defined; differentiate and substitute into the original equation."]]}];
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
function build(id){if(id!=="class12-variable-separable-differential-equations")throw Error('Unknown topic');return [{"q":"Separate y′=2xy for y≠0.","o":["dy/y=2x dx","y dy=2x dx","dy=2y dx","dy/x=2y dx"],"a":0,"why":"Divide by y and multiply by dx."},{"q":"Solve y′=2y with y(0)=1.","o":["e^(−2x)","e^(2x)","1+2x","x^2"],"a":1,"why":"Integrate dy/y and apply the initial condition."},{"q":"Solve y′=2x with y(0)=2.","o":["2x+2","2x²+2","2x²/2+2","2x²/2−2"],"a":2,"why":"Integrate x."},{"q":"Equilibrium of y′=2y?","o":["y=2","y=x","y=1","y=0"],"a":3,"why":"The right side vanishes at zero."},{"q":"Solve y′=2 cos x with y(0)=0.","o":["2 sin x","2 cos x","−2 sin x","2x"],"a":0,"why":"Integrate cosine."},{"q":"For y′=2y², y(0)=1, where is the pole?","o":["−1/2","1/2","2","0"],"a":1,"why":"The solution is 1/(1−nx)."},{"q":"Separate y′=3xy for y≠0.","o":["y dy=3x dx","dy=3y dx","dy/y=3x dx","dy/x=3y dx"],"a":2,"why":"Divide by y and multiply by dx."},{"q":"Solve y′=3y with y(0)=1.","o":["e^(−3x)","1+3x","x^3","e^(3x)"],"a":3,"why":"Integrate dy/y and apply the initial condition."},{"q":"Solve y′=3x with y(0)=2.","o":["3x²/2+2","3x+2","3x²+2","3x²/2−2"],"a":0,"why":"Integrate x."},{"q":"Equilibrium of y′=3y?","o":["y=3","y=0","y=x","y=1"],"a":1,"why":"The right side vanishes at zero."},{"q":"Solve y′=3 cos x with y(0)=0.","o":["3 cos x","−3 sin x","3 sin x","3x"],"a":2,"why":"Integrate cosine."},{"q":"For y′=3y², y(0)=1, where is the pole?","o":["−1/3","3","0","1/3"],"a":3,"why":"The solution is 1/(1−nx)."},{"q":"Separate y′=4xy for y≠0.","o":["dy/y=4x dx","y dy=4x dx","dy=4y dx","dy/x=4y dx"],"a":0,"why":"Divide by y and multiply by dx."},{"q":"Solve y′=4y with y(0)=1.","o":["e^(−4x)","e^(4x)","1+4x","x^4"],"a":1,"why":"Integrate dy/y and apply the initial condition."},{"q":"Solve y′=4x with y(0)=2.","o":["4x+2","4x²+2","4x²/2+2","4x²/2−2"],"a":2,"why":"Integrate x."},{"q":"Equilibrium of y′=4y?","o":["y=4","y=x","y=1","y=0"],"a":3,"why":"The right side vanishes at zero."},{"q":"Solve y′=4 cos x with y(0)=0.","o":["4 sin x","4 cos x","−4 sin x","4x"],"a":0,"why":"Integrate cosine."},{"q":"For y′=4y², y(0)=1, where is the pole?","o":["−1/4","1/4","4","0"],"a":1,"why":"The solution is 1/(1−nx)."},{"q":"Separate y′=5xy for y≠0.","o":["y dy=5x dx","dy=5y dx","dy/y=5x dx","dy/x=5y dx"],"a":2,"why":"Divide by y and multiply by dx."},{"q":"Solve y′=5y with y(0)=1.","o":["e^(−5x)","1+5x","x^5","e^(5x)"],"a":3,"why":"Integrate dy/y and apply the initial condition."},{"q":"Solve y′=5x with y(0)=2.","o":["5x²/2+2","5x+2","5x²+2","5x²/2−2"],"a":0,"why":"Integrate x."},{"q":"Equilibrium of y′=5y?","o":["y=5","y=0","y=x","y=1"],"a":1,"why":"The right side vanishes at zero."},{"q":"Solve y′=5 cos x with y(0)=0.","o":["5 cos x","−5 sin x","5 sin x","5x"],"a":2,"why":"Integrate cosine."},{"q":"For y′=5y², y(0)=1, where is the pole?","o":["−1/5","5","0","1/5"],"a":3,"why":"The solution is 1/(1−nx)."},{"q":"Separate y′=6xy for y≠0.","o":["dy/y=6x dx","y dy=6x dx","dy=6y dx","dy/x=6y dx"],"a":0,"why":"Divide by y and multiply by dx."},{"q":"Solve y′=6y with y(0)=1.","o":["e^(−6x)","e^(6x)","1+6x","x^6"],"a":1,"why":"Integrate dy/y and apply the initial condition."},{"q":"Solve y′=6x with y(0)=2.","o":["6x+2","6x²+2","6x²/2+2","6x²/2−2"],"a":2,"why":"Integrate x."},{"q":"Equilibrium of y′=6y?","o":["y=6","y=x","y=1","y=0"],"a":3,"why":"The right side vanishes at zero."},{"q":"Solve y′=6 cos x with y(0)=0.","o":["6 sin x","6 cos x","−6 sin x","6x"],"a":0,"why":"Integrate cosine."},{"q":"For y′=6y², y(0)=1, where is the pole?","o":["−1/6","1/6","6","0"],"a":1,"why":"The solution is 1/(1−nx)."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Exponential growth / decay','Polynomial forcing','Trigonometric forcing','Quadratic separable'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();fields=[['Coefficient k',2],['Initial value A=y(0)',1],['Evaluation x',0.2]].map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=v;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const m=Number(mode.value),v=fields.map(i=>Number(i.value)),[k,A,x]=v;if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isFinite(z)&&Math.abs(z)<=5)){line('Use finite values within ±5.');return}const valid=t=>m!==3||1-k*A*t>0,y=t=>m===0?A*Math.exp(k*t):m===1?A+k*t*t/2:m===2?A+k*Math.sin(t):A/(1-k*A*t),rhs=(t,z)=>m===0?k*z:m===1?k*t:m===2?k*Math.cos(t):k*z*z,fmt=z=>Number(z.toPrecision(9)).toString();line('Step 1: '+['dy/y=k dx (y≠0)','dy=kx dx','dy=k cos x dx','dy/y²=k dx (y≠0)'][m]);line('Step 2: '+['ln|y|=kx+C','y=kx²/2+C','y=k sin x+C','−1/y=kx+C'][m]);line('Step 3: apply y(0)=A: '+['y=A exp(kx)','y=A+kx²/2','y=A+k sin x','y=A/(1−kAx)'][m]);if((m===0||m===3)&&A===0)line('Equilibrium solution y=0, retained separately.');if(m===3&&k*A!==0)line('Pole at x='+fmt(1/(k*A))+'; use only the connected interval containing zero.');if(!valid(x)){line('Evaluation point outside the initial solution interval.');return}const z=y(x),h=1e-5;line('y(x)='+fmt(z)+'; analytical derivative='+fmt(rhs(x,z)));if(valid(x-h)&&valid(x+h)){const d=(y(x+h)-y(x-h))/(2*h);line('Numerical derivative='+fmt(d)+'; residual='+fmt(d-rhs(x,z)))}const pts=Array.from({length:401},(_,i)=>-5+10*i/400).filter(t=>valid(t)&&Math.abs(y(t))<=1e5);if(!pts.length)return;const ys=pts.map(y),mn=Math.min(0,...ys),mx=Math.max(0,...ys),pad=Math.max((mx-mn)*.1,1e-9),X=t=>20+280*(t+5)/10,Y=z=>160-140*(z-mn+pad)/(mx-mn+2*pad),ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label','Solution curve on initial condition domain');function el(tag,attrs){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));svg.append(z)}el('line',{x1:20,x2:300,y1:Y(0),y2:Y(0),stroke:'#64748b'});el('polyline',{points:pts.map(t=>X(t)+','+Y(y(t))).join(' '),fill:'none',stroke:'#2563eb','stroke-width':2});out.append(svg)}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12Separable={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
