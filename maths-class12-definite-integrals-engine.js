/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-definite-integrals","title":"Definite Integrals","chapter":"Integrals","cards":[["Fundamental theorem","For continuous f and F′=f, the definite integral from a to b is F(b)−F(a). The integration constant cancels."],["Signed area and orientation","Area above the axis contributes positively, below negatively. Reversing limits negates the integral; equal limits give zero."],["Exact and numerical integration","Evaluate antiderivatives for exact results. Composite Simpson integration approximates smooth functions using an even number of subintervals."]]}];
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
function build(id){if(id!=="class12-definite-integrals")throw Error('Unknown topic');return [{"q":"Evaluate ∫₀^2 2x dx.","o":["4","8","2","-4"],"a":0,"why":"Evaluate x² at both limits."},{"q":"Evaluate the integral of 2 from x=3 to x=1.","o":["4","-4","2","0"],"a":1,"why":"Reversed limits give a negative result for a positive constant."},{"q":"Evaluate ∫ from 2 to 2 of e^x dx.","o":["1","e^2","0","2"],"a":2,"why":"Equal limits always give zero for continuous integrands."},{"q":"Evaluate ∫ from 0 to π of 2 sin x dx.","o":["2","-4","0","4"],"a":3,"why":"Evaluate −2 cos x at π and 0."},{"q":"Evaluate ∫ from 0 to 1 of 2e^x dx.","o":["2(e−1)","2e","2(e+1)","2(1−e)"],"a":0,"why":"Evaluate the exponential antiderivative at 1 and 0."},{"q":"Evaluate ∫ from −2 to 2 of x dx.","o":["4","0","8","-4"],"a":1,"why":"The odd integrand has cancelling signed areas on symmetric limits."},{"q":"Evaluate ∫₀^3 2x dx.","o":["18","3","9","-9"],"a":2,"why":"Evaluate x² at both limits."},{"q":"Evaluate the integral of 3 from x=3 to x=1.","o":["6","3","0","-6"],"a":3,"why":"Reversed limits give a negative result for a positive constant."},{"q":"Evaluate ∫ from 3 to 3 of e^x dx.","o":["0","1","e^3","3"],"a":0,"why":"Equal limits always give zero for continuous integrands."},{"q":"Evaluate ∫ from 0 to π of 3 sin x dx.","o":["3","6","-6","0"],"a":1,"why":"Evaluate −3 cos x at π and 0."},{"q":"Evaluate ∫ from 0 to 1 of 3e^x dx.","o":["3e","3(e+1)","3(e−1)","3(1−e)"],"a":2,"why":"Evaluate the exponential antiderivative at 1 and 0."},{"q":"Evaluate ∫ from −3 to 3 of x dx.","o":["9","18","-9","0"],"a":3,"why":"The odd integrand has cancelling signed areas on symmetric limits."},{"q":"Evaluate ∫₀^4 2x dx.","o":["16","32","4","-16"],"a":0,"why":"Evaluate x² at both limits."},{"q":"Evaluate the integral of 4 from x=3 to x=1.","o":["8","-8","4","0"],"a":1,"why":"Reversed limits give a negative result for a positive constant."},{"q":"Evaluate ∫ from 4 to 4 of e^x dx.","o":["1","e^4","0","4"],"a":2,"why":"Equal limits always give zero for continuous integrands."},{"q":"Evaluate ∫ from 0 to π of 4 sin x dx.","o":["4","-8","0","8"],"a":3,"why":"Evaluate −4 cos x at π and 0."},{"q":"Evaluate ∫ from 0 to 1 of 4e^x dx.","o":["4(e−1)","4e","4(e+1)","4(1−e)"],"a":0,"why":"Evaluate the exponential antiderivative at 1 and 0."},{"q":"Evaluate ∫ from −4 to 4 of x dx.","o":["16","0","32","-16"],"a":1,"why":"The odd integrand has cancelling signed areas on symmetric limits."},{"q":"Evaluate ∫₀^5 2x dx.","o":["50","5","25","-25"],"a":2,"why":"Evaluate x² at both limits."},{"q":"Evaluate the integral of 5 from x=3 to x=1.","o":["10","5","0","-10"],"a":3,"why":"Reversed limits give a negative result for a positive constant."},{"q":"Evaluate ∫ from 5 to 5 of e^x dx.","o":["0","1","e^5","5"],"a":0,"why":"Equal limits always give zero for continuous integrands."},{"q":"Evaluate ∫ from 0 to π of 5 sin x dx.","o":["5","10","-10","0"],"a":1,"why":"Evaluate −5 cos x at π and 0."},{"q":"Evaluate ∫ from 0 to 1 of 5e^x dx.","o":["5e","5(e+1)","5(e−1)","5(1−e)"],"a":2,"why":"Evaluate the exponential antiderivative at 1 and 0."},{"q":"Evaluate ∫ from −5 to 5 of x dx.","o":["25","50","-25","0"],"a":3,"why":"The odd integrand has cancelling signed areas on symmetric limits."},{"q":"Evaluate ∫₀^6 2x dx.","o":["36","72","6","-36"],"a":0,"why":"Evaluate x² at both limits."},{"q":"Evaluate the integral of 6 from x=3 to x=1.","o":["12","-12","6","0"],"a":1,"why":"Reversed limits give a negative result for a positive constant."},{"q":"Evaluate ∫ from 6 to 6 of e^x dx.","o":["1","e^6","0","6"],"a":2,"why":"Equal limits always give zero for continuous integrands."},{"q":"Evaluate ∫ from 0 to π of 6 sin x dx.","o":["6","-12","0","12"],"a":3,"why":"Evaluate −6 cos x at π and 0."},{"q":"Evaluate ∫ from 0 to 1 of 6e^x dx.","o":["6(e−1)","6e","6(e+1)","6(1−e)"],"a":0,"why":"Evaluate the exponential antiderivative at 1 and 0."},{"q":"Evaluate ∫ from −6 to 6 of x dx.","o":["36","0","72","-36"],"a":1,"why":"The odd integrand has cancelling signed areas on symmetric limits."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Polynomial kxⁿ+c','Sine k sin x+c','Cosine k cos x+c','Exponential k eˣ+c'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();fields=[['Multiplier k',2],['Offset c',0],['Lower limit a',-1],['Upper limit b',2],...(Number(mode.value)===0?[['Integer power n',2]]:[]),['Simpson subintervals (even)',100]].map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=v;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const m=Number(mode.value),v=fields.map(i=>Number(i.value)),[k,c,a,b]=v,n=m===0?v[4]:0,N=v[v.length-1];if(fields.some(i=>!i.value.trim())||!v.slice(0,-1).every(z=>Number.isFinite(z)&&Math.abs(z)<=10)||!Number.isInteger(N)||N<2||N>2000||N%2||(m===0&&(!Number.isInteger(n)||n<0||n>8))){line('Use finite parameters within ±10, integer power 0–8 and even subinterval count 2–2000.');return}const f=t=>k*[()=>t**n,()=>Math.sin(t),()=>Math.cos(t),()=>Math.exp(t)][m]()+c,F=t=>k*[()=>t**(n+1)/(n+1),()=>-Math.cos(t),()=>Math.sin(t),()=>Math.exp(t)][m]()+c*t,fmt=z=>Number(z.toPrecision(10)).toString(),h=(b-a)/N;let sum=f(a)+f(b);for(let i=1;i<N;i++)sum+=(i%2?4:2)*f(a+i*h);const num=h*sum/3,exact=F(b)-F(a);line('Step 1: F(x) = '+k+' × '+['x^'+(n+1)+'/'+(n+1),'(−cos x)','sin x','e^x'][m]+' + ('+c+')x');line('Step 2: F(b)='+fmt(F(b))+'; F(a)='+fmt(F(a)));line('Step 3: exact antiderivative result F(b)−F(a)='+fmt(exact));line('Composite Simpson approximation ('+N+' subintervals)='+fmt(num)+'; absolute error='+fmt(Math.abs(num-exact)));line(a===b?'Equal limits: zero integral.':b<a?'Reversed limits: negate the forward signed area.':'Above-axis area is positive; below-axis area is negative.');const lo=Math.min(a,b)-1,hi=Math.max(a,b)+1,pts=Array.from({length:401},(_,i)=>lo+(hi-lo)*i/400),ys=pts.map(f),mn=Math.min(0,...ys),mx=Math.max(0,...ys),pad=Math.max((mx-mn)*.1,1e-12),X=t=>20+280*(t-lo)/(hi-lo),Y=z=>160-140*(z-mn+pad)/(mx-mn+2*pad),ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label','Integrand with shaded oriented area');function el(tag,attrs){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));svg.append(z)}const L=Math.min(a,b),U=Math.max(a,b);if(L!==U){for(let i=0;i<400;i++){const l=L+(U-L)*i/400,r=L+(U-L)*(i+1)/400,fl=f(l),fr=f(r);function shade(s,t,fs,ft){el('polygon',{points:[X(s)+','+Y(0),X(s)+','+Y(fs),X(t)+','+Y(ft),X(t)+','+Y(0)].join(' '),fill:(fs+ft)*(b-a)>=0?'#16a34a':'#dc2626','fill-opacity':.25})}if(fl*fr<0){const z=l+(r-l)*Math.abs(fl)/(Math.abs(fl)+Math.abs(fr));shade(l,z,fl,0);shade(z,r,0,fr)}else shade(l,r,fl,fr)}}el('line',{x1:20,x2:300,y1:Y(0),y2:Y(0),stroke:'#64748b'});el('polyline',{points:pts.map(t=>X(t)+','+Y(f(t))).join(' '),fill:'none',stroke:'#2563eb','stroke-width':2});for(const t of [a,b])el('line',{x1:X(t),x2:X(t),y1:Y(0),y2:Y(f(t)),stroke:'#64748b','stroke-dasharray':'3 3'});out.append(svg);line('Green = positive oriented contribution; red = negative. Angles in radians.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12Definite={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
