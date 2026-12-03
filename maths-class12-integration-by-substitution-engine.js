/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-integration-by-substitution","title":"Integration by Substitution","chapter":"Integrals","cards":[["Choose u","Identify an inner expression u=g(x) whose derivative occurs in the integrand."],["Reverse chain rule","Replace g′(x)dx with du, integrate in u, then substitute g(x) back and add C."],["Common substitutions","For powers, exponentials and trigonometric composites choose the inner expression. For g′/g use ln|g| on intervals where g is nonzero."]]}];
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
function build(id){if(id!=="class12-integration-by-substitution")throw Error('Unknown topic');return [{"q":"Choose u for ∫2x(x²+2)³ dx.","o":["x²+2","2x","x³","(x²+2)³"],"a":0,"why":"du=2x dx."},{"q":"Integrate 2( 2x+1 )².","o":["(2x+1)²/2+C","(2x+1)³/3+C","(2x+1)³+C","(2x+1)³/6+C"],"a":1,"why":"Use u=2x+1 and du=2 dx."},{"q":"Integrate 2 cos(2x).","o":["cos(2x)+C","−sin(2x)+C","sin(2x)+C","−cos(2x)+C"],"a":2,"why":"Use u=2x."},{"q":"Integrate 2e^(2x).","o":["2e^(2x)+C","e^(2x)/2+C","−e^(2x)+C","e^(2x)+C"],"a":3,"why":"du=2 dx."},{"q":"Integrate 2/(2x+1).","o":["ln|2x+1|+C","2 ln|2x+1|+C","1/(2x+1)+C","−ln|2x+1|+C"],"a":0,"why":"Use u=2x+1, excluding u=0."},{"q":"Integrate 2 sin(2x).","o":["cos(2x)+C","−cos(2x)+C","sin(2x)+C","−sin(2x)+C"],"a":1,"why":"The antiderivative of sin u is −cos u."},{"q":"Choose u for ∫2x(x²+3)³ dx.","o":["2x","x³","x²+3","(x²+3)³"],"a":2,"why":"du=2x dx."},{"q":"Integrate 3( 3x+1 )².","o":["(3x+1)²/2+C","(3x+1)³+C","(3x+1)³/9+C","(3x+1)³/3+C"],"a":3,"why":"Use u=3x+1 and du=3 dx."},{"q":"Integrate 3 cos(3x).","o":["sin(3x)+C","cos(3x)+C","−sin(3x)+C","−cos(3x)+C"],"a":0,"why":"Use u=3x."},{"q":"Integrate 3e^(3x).","o":["3e^(3x)+C","e^(3x)+C","e^(3x)/3+C","−e^(3x)+C"],"a":1,"why":"du=3 dx."},{"q":"Integrate 3/(3x+1).","o":["3 ln|3x+1|+C","1/(3x+1)+C","ln|3x+1|+C","−ln|3x+1|+C"],"a":2,"why":"Use u=3x+1, excluding u=0."},{"q":"Integrate 3 sin(3x).","o":["cos(3x)+C","sin(3x)+C","−sin(3x)+C","−cos(3x)+C"],"a":3,"why":"The antiderivative of sin u is −cos u."},{"q":"Choose u for ∫2x(x²+4)³ dx.","o":["x²+4","2x","x³","(x²+4)³"],"a":0,"why":"du=2x dx."},{"q":"Integrate 4( 4x+1 )².","o":["(4x+1)²/2+C","(4x+1)³/3+C","(4x+1)³+C","(4x+1)³/12+C"],"a":1,"why":"Use u=4x+1 and du=4 dx."},{"q":"Integrate 4 cos(4x).","o":["cos(4x)+C","−sin(4x)+C","sin(4x)+C","−cos(4x)+C"],"a":2,"why":"Use u=4x."},{"q":"Integrate 4e^(4x).","o":["4e^(4x)+C","e^(4x)/4+C","−e^(4x)+C","e^(4x)+C"],"a":3,"why":"du=4 dx."},{"q":"Integrate 4/(4x+1).","o":["ln|4x+1|+C","4 ln|4x+1|+C","1/(4x+1)+C","−ln|4x+1|+C"],"a":0,"why":"Use u=4x+1, excluding u=0."},{"q":"Integrate 4 sin(4x).","o":["cos(4x)+C","−cos(4x)+C","sin(4x)+C","−sin(4x)+C"],"a":1,"why":"The antiderivative of sin u is −cos u."},{"q":"Choose u for ∫2x(x²+5)³ dx.","o":["2x","x³","x²+5","(x²+5)³"],"a":2,"why":"du=2x dx."},{"q":"Integrate 5( 5x+1 )².","o":["(5x+1)²/2+C","(5x+1)³+C","(5x+1)³/15+C","(5x+1)³/3+C"],"a":3,"why":"Use u=5x+1 and du=5 dx."},{"q":"Integrate 5 cos(5x).","o":["sin(5x)+C","cos(5x)+C","−sin(5x)+C","−cos(5x)+C"],"a":0,"why":"Use u=5x."},{"q":"Integrate 5e^(5x).","o":["5e^(5x)+C","e^(5x)+C","e^(5x)/5+C","−e^(5x)+C"],"a":1,"why":"du=5 dx."},{"q":"Integrate 5/(5x+1).","o":["5 ln|5x+1|+C","1/(5x+1)+C","ln|5x+1|+C","−ln|5x+1|+C"],"a":2,"why":"Use u=5x+1, excluding u=0."},{"q":"Integrate 5 sin(5x).","o":["cos(5x)+C","sin(5x)+C","−sin(5x)+C","−cos(5x)+C"],"a":3,"why":"The antiderivative of sin u is −cos u."},{"q":"Choose u for ∫2x(x²+6)³ dx.","o":["x²+6","2x","x³","(x²+6)³"],"a":0,"why":"du=2x dx."},{"q":"Integrate 6( 6x+1 )².","o":["(6x+1)²/2+C","(6x+1)³/3+C","(6x+1)³+C","(6x+1)³/18+C"],"a":1,"why":"Use u=6x+1 and du=6 dx."},{"q":"Integrate 6 cos(6x).","o":["cos(6x)+C","−sin(6x)+C","sin(6x)+C","−cos(6x)+C"],"a":2,"why":"Use u=6x."},{"q":"Integrate 6e^(6x).","o":["6e^(6x)+C","e^(6x)/6+C","−e^(6x)+C","e^(6x)+C"],"a":3,"why":"du=6 dx."},{"q":"Integrate 6/(6x+1).","o":["ln|6x+1|+C","6 ln|6x+1|+C","1/(6x+1)+C","−ln|6x+1|+C"],"a":0,"why":"Use u=6x+1, excluding u=0."},{"q":"Integrate 6 sin(6x).","o":["cos(6x)+C","−cos(6x)+C","sin(6x)+C","−sin(6x)+C"],"a":1,"why":"The antiderivative of sin u is −cos u."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Power of quadratic','Cosine composite','Sine composite','Exponential composite','Logarithmic substitution'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();fields=[['Inner coefficient a',2],['Inner constant b',1],['Evaluate at x',1],['Integration constant C',0],...(Number(mode.value)===0?[['Power n',2]]:[])].map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=v;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const m=Number(mode.value),v=fields.map(i=>Number(i.value)),[a,b,x,C,n]=v,g=t=>a*(m===0?t*t:t)+b,dg=t=>m===0?2*a*t:a;if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isFinite(z)&&Math.abs(z)<=10)||a===0||(m===0&&(!Number.isInteger(n)||n<0||n>6))||(m===4&&g(x)===0)){line('Use finite values within ±10, nonzero a, integer power 0–6 and nonzero logarithmic argument.');return}const f=t=>dg(t)*[u=>u**n,Math.cos,Math.sin,Math.exp,u=>1/u][m](g(t)),F=t=>C+[u=>u**(n+1)/(n+1),Math.sin,u=>-Math.cos(u),Math.exp,u=>Math.log(Math.abs(u))][m](g(t)),fmt=z=>Number(z.toPrecision(9)).toString();line('Step 1: u = '+a+(m===0?'x²':'x')+' + ('+b+'); du = '+(m===0?2*a+'x':a)+' dx');line('Step 2: integrate '+['u^'+n,'cos u','sin u','e^u','1/u'][m]+' with respect to u.');line('Step 3: F = '+['u^'+(n+1)+'/'+(n+1),'sin u','−cos u','e^u','ln|u|'][m]+' + C; substitute u back.');line('At x='+x+', u='+fmt(g(x))+', F='+fmt(F(x))+', f='+fmt(f(x)));const h=m===4?Math.min(1e-5,Math.abs(g(x)/a)/4):1e-5,num=(F(x+h)-F(x-h))/(2*h);line('Numerical F′='+fmt(num)+'; absolute difference from f='+fmt(Math.abs(num-f(x))));let lo=x-2,hi=x+2;if(m===4){const pole=-b/a;if(x>pole)lo=Math.max(lo,pole+(x-pole)/10);else hi=Math.min(hi,pole+(x-pole)/10)}const pts=Array.from({length:401},(_,i)=>lo+(hi-lo)*i/400),ns='http://www.w3.org/2000/svg';for(const [fn,label,color] of [[f,'Integrand','#2563eb'],[F,'Antiderivative','#15803d']]){line(label);const ys=pts.map(fn),mn=Math.min(...ys),mx=Math.max(...ys),pad=Math.max((mx-mn)*.1,1e-12),X=t=>20+280*(t-lo)/(hi-lo),Y=z=>160-140*(z-mn+pad)/(mx-mn+2*pad),svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label',label);const p=document.createElementNS(ns,'polyline');p.setAttribute('points',pts.map(t=>X(t)+','+Y(fn(t))).join(' '));p.setAttribute('fill','none');p.setAttribute('stroke',color);p.setAttribute('stroke-width','2');svg.append(p);out.append(svg)}}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12Substitution={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
