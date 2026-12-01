/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-rate-of-change","title":"Rate of Change","chapter":"Limits and Derivatives","cards":[["Average and instantaneous rates","Average rate is [f(t+h)−f(t)]/h; instantaneous rate is f′(t). Positive derivatives indicate local increase, negative derivatives local decrease."],["Motion","Velocity is ds/dt; acceleration is dv/dt. Displacement, velocity and acceleration have different units."],["Changing quantities","For a square A=l², A′=2ll′; for a cube V=l³, V′=3l²l′. Exponential population P=P₀e^(rt) has rate rP."]]}];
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
function build(id){if(id!=="class11-rate-of-change")throw Error('Unknown topic');return [{"q":"Find average rate of s=t² from t=1 to t=3.","o":["5","4","6","7"],"a":1,"why":"Divide change in displacement by elapsed time."},{"q":"For s=3t², find velocity at t=1.","o":["7","8","6","9"],"a":2,"why":"Differentiate displacement."},{"q":"For s=1t³, find acceleration at t=2.","o":["13","14","15","12"],"a":3,"why":"Differentiate twice."},{"q":"A square has side 1 cm growing at 2 cm/s. Find area rate in cm²/s.","o":["4","5","6","7"],"a":0,"why":"dA/dt=2s ds/dt."},{"q":"A cube has side 1 cm growing at 2 cm/s. Find volume rate in cm³/s.","o":["7","6","8","9"],"a":1,"why":"dV/dt=3s² ds/dt."},{"q":"Population P=100e^(1t). Find growth rate at t=0.","o":["101","102","100","103"],"a":2,"why":"Differentiate exponential growth."},{"q":"Find average rate of s=t² from t=2 to t=4.","o":["7","8","6","9"],"a":2,"why":"Divide change in displacement by elapsed time."},{"q":"For s=3t², find velocity at t=2.","o":["13","14","15","12"],"a":3,"why":"Differentiate displacement."},{"q":"For s=2t³, find acceleration at t=2.","o":["24","25","26","27"],"a":0,"why":"Differentiate twice."},{"q":"A square has side 2 cm growing at 2 cm/s. Find area rate in cm²/s.","o":["9","8","10","11"],"a":1,"why":"dA/dt=2s ds/dt."},{"q":"A cube has side 2 cm growing at 2 cm/s. Find volume rate in cm³/s.","o":["25","26","24","27"],"a":2,"why":"dV/dt=3s² ds/dt."},{"q":"Population P=100e^(2t). Find growth rate at t=0.","o":["201","202","203","200"],"a":3,"why":"Differentiate exponential growth."},{"q":"Find average rate of s=t² from t=3 to t=5.","o":["9","10","11","8"],"a":3,"why":"Divide change in displacement by elapsed time."},{"q":"For s=3t², find velocity at t=3.","o":["18","19","20","21"],"a":0,"why":"Differentiate displacement."},{"q":"For s=3t³, find acceleration at t=2.","o":["37","36","38","39"],"a":1,"why":"Differentiate twice."},{"q":"A square has side 3 cm growing at 2 cm/s. Find area rate in cm²/s.","o":["13","14","12","15"],"a":2,"why":"dA/dt=2s ds/dt."},{"q":"A cube has side 3 cm growing at 2 cm/s. Find volume rate in cm³/s.","o":["55","56","57","54"],"a":3,"why":"dV/dt=3s² ds/dt."},{"q":"Population P=100e^(3t). Find growth rate at t=0.","o":["300","301","302","303"],"a":0,"why":"Differentiate exponential growth."},{"q":"Find average rate of s=t² from t=4 to t=6.","o":["10","11","12","13"],"a":0,"why":"Divide change in displacement by elapsed time."},{"q":"For s=3t², find velocity at t=4.","o":["25","24","26","27"],"a":1,"why":"Differentiate displacement."},{"q":"For s=4t³, find acceleration at t=2.","o":["49","50","48","51"],"a":2,"why":"Differentiate twice."},{"q":"A square has side 4 cm growing at 2 cm/s. Find area rate in cm²/s.","o":["17","18","19","16"],"a":3,"why":"dA/dt=2s ds/dt."},{"q":"A cube has side 4 cm growing at 2 cm/s. Find volume rate in cm³/s.","o":["96","97","98","99"],"a":0,"why":"dV/dt=3s² ds/dt."},{"q":"Population P=100e^(4t). Find growth rate at t=0.","o":["401","400","402","403"],"a":1,"why":"Differentiate exponential growth."},{"q":"Find average rate of s=t² from t=5 to t=7.","o":["13","12","14","15"],"a":1,"why":"Divide change in displacement by elapsed time."},{"q":"For s=3t², find velocity at t=5.","o":["31","32","30","33"],"a":2,"why":"Differentiate displacement."},{"q":"For s=5t³, find acceleration at t=2.","o":["61","62","63","60"],"a":3,"why":"Differentiate twice."},{"q":"A square has side 5 cm growing at 2 cm/s. Find area rate in cm²/s.","o":["20","21","22","23"],"a":0,"why":"dA/dt=2s ds/dt."},{"q":"A cube has side 5 cm growing at 2 cm/s. Find volume rate in cm³/s.","o":["151","150","152","153"],"a":1,"why":"dV/dt=3s² ds/dt."},{"q":"Population P=100e^(5t). Find growth rate at t=0.","o":["501","502","500","503"],"a":2,"why":"Differentiate exponential growth."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();const names=['Average and instantaneous rate','Increasing/decreasing quantity','Displacement and velocity','Velocity and acceleration','Square area','Cube volume','Population growth'];names.forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});for(const [name,value,min,max,step] of [['Time t',2,0,10,.1],['Interval h',1,.1,3,.1],['Initial value / coefficient k',3,1,10,1],['Rate parameter r',1,-2,2,.1]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.min=min;input.max=max;input.step=step;input.value=value;label.append(input);root.append(label)}const inputs=[...root.querySelectorAll('input')],fmt=v=>Number(v.toPrecision(7)).toString();function calculate(){out.replaceChildren();const [t,h,k,r]=inputs.map(x=>Number(x.value)),m=Number(modes.value),add=s=>{const q=document.createElement('p');q.textContent=s;q.style.overflowWrap='anywhere';out.append(q)};if(inputs.some(x=>!x.value.trim())||[t,h,k,r].some((v,i)=>!Number.isFinite(v)||v<Number(inputs[i].min)||v>Number(inputs[i].max))){add('Enter values within indicated ranges.');return}const f=[u=>k*u*u,u=>k+r*u,u=>k*u+.5*r*u*u,u=>k+r*u,u=>(k+r*u)**2,u=>(k+r*u)**3,u=>100*k*Math.exp(r*u)][m],d=[u=>2*k*u,u=>r,u=>k+r*u,u=>r,u=>2*r*(k+r*u),u=>3*r*(k+r*u)**2,u=>r*100*k*Math.exp(r*u)][m],expr=['kt²','k+rt','kt+rt²/2','k+rt','(k+rt)²','(k+rt)³','100k exp(rt)'][m],der=['2kt','r','k+rt','r','2r(k+rt)','3r(k+rt)²','r × 100k exp(rt)'][m],units=['units/s','units/s','m/s','m/s²','cm²/s','cm³/s','people/year'][m];if((m===4||m===5)&&Math.min(k+r*t,k+r*(t+h))<0){add('Side length must be nonnegative throughout the interval.');return}const y=f(t),D=d(t),avg=(f(t+h)-y)/h;add('Quantity = '+expr+'; k = '+k+'; r = '+r);add('At t = '+t+', quantity = '+fmt(y));add('Average rate = ('+fmt(f(t+h))+' − '+fmt(y)+') / '+h+' = '+fmt(avg)+' '+units);add('Differentiate: rate = '+der);add('Instantaneous rate = '+fmt(D)+' '+units);add(D>0?'Positive rate: increasing locally.':D<0?'Negative rate: decreasing locally.':'Zero instantaneous rate.');if(m===2)add('Acceleration = '+r+' m/s²');const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 330');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Quantity and rate graphs');const el=(tag,attrs)=>{const q=document.createElementNS(ns,tag);for(const [key,v] of Object.entries(attrs))q.setAttribute(key,v);svg.append(q);return q},T=t+h+1,X=u=>35+285*u/T;for(const [fn,color,top,label] of [[f,'#2563eb',15,'Quantity'],[d,'#16a34a',175,'Rate']]){const samples=Array.from({length:151},(_,i)=>T*i/150).filter(u=>!((m===4||m===5)&&k+r*u<0)),values=samples.map(fn),lo=Math.min(0,...values),hi=Math.max(1,...values),Y=v=>top+125-110*(v-lo)/(hi-lo);el('text',{x:35,y:top+10,fill:color,'font-size':12}).textContent=label;el('line',{x1:35,x2:320,y1:Y(0),y2:Y(0),stroke:'#94a3b8'});el('polyline',{points:samples.map(u=>X(u)+','+Y(fn(u))).join(' '),fill:'none',stroke:color,'stroke-width':2});el('line',{x1:X(t),x2:X(t),y1:top+15,y2:top+125,stroke:'#64748b','stroke-dasharray':'4 3'});el('circle',{cx:X(t),cy:Y(fn(t)),r:4,fill:color});if(fn===f)el('line',{x1:X(t),x2:X(t+h),y1:Y(y),y2:Y(f(t+h)),stroke:'#9333ea','stroke-width':2,'stroke-dasharray':'4 3'});el('text',{x:35,y:top+145,fill:'currentColor','font-size':10}).textContent='0';el('text',{x:290,y:top+145,fill:'currentColor','font-size':10}).textContent='t='+fmt(T)}out.append(svg);add('Separate vertical scales for quantity and rate; dashed purple segment is the average-rate secant.');}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11RateChange={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
