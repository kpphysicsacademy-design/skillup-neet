/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-chain-rule","title":"Chain Rule","chapter":"Continuity and Differentiability","cards":[["Inner and outer functions","For y=f(g(x)), differentiate the outer function at u=g(x), then multiply by g′(x)."],["Standard compositions","For u=u(x), derivatives of sin u, cos u, exp u and ln u are cos(u)u′, −sin(u)u′, exp(u)u′ and u′/u respectively; ln u requires u>0."],["Nested chain rule","For f(g(h(x))), multiply all three derivative factors at their corresponding inputs. For example, d sin((2x+1)²)/dx = 4(2x+1)cos((2x+1)²)."]]}];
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
function build(id){if(id!=="class12-chain-rule")throw Error('Unknown topic');return [{"q":"Differentiate (2x+1)².","o":["4(2x+1)","2(2x+1)","2(2x+1)","2x"],"a":0,"why":"Outer derivative 2u times inner derivative 2."},{"q":"Differentiate sin(2x).","o":["cos(2x)","2 cos(2x)","−2 sin(2x)","2 sin(2x)"],"a":1,"why":"Multiply cos(u) by u′."},{"q":"Differentiate exp(2x).","o":["exp(2x)","−2 exp(2x)","2 exp(2x)","exp(x)"],"a":2,"why":"The inner derivative is 2."},{"q":"Differentiate ln(x+2).","o":["1/x","ln(x+2)","x+2","1/(x+2)"],"a":3,"why":"Use u′/u."},{"q":"Find the real domain of ln(2x).","o":["x > 0","All real x","x < 0","x = 0"],"a":0,"why":"The logarithm argument must be positive."},{"q":"Differentiate sin((x+2)²).","o":["cos((x+2)²)","2(x+2) cos((x+2)²)","2 cos((x+2)²)","2(x+2) sin((x+2)²)"],"a":1,"why":"Multiply the cosine factor by the derivative of the square."},{"q":"Differentiate (3x+1)².","o":["2(3x+1)","3(3x+1)","6(3x+1)","2x"],"a":2,"why":"Outer derivative 2u times inner derivative 3."},{"q":"Differentiate sin(3x).","o":["cos(3x)","−3 sin(3x)","3 sin(3x)","3 cos(3x)"],"a":3,"why":"Multiply cos(u) by u′."},{"q":"Differentiate exp(3x).","o":["3 exp(3x)","exp(3x)","−3 exp(3x)","exp(x)"],"a":0,"why":"The inner derivative is 3."},{"q":"Differentiate ln(x+3).","o":["1/x","1/(x+3)","ln(x+3)","x+3"],"a":1,"why":"Use u′/u."},{"q":"Find the real domain of ln(3x).","o":["All real x","x < 0","x > 0","x = 0"],"a":2,"why":"The logarithm argument must be positive."},{"q":"Differentiate sin((x+3)²).","o":["cos((x+3)²)","2 cos((x+3)²)","2(x+3) sin((x+3)²)","2(x+3) cos((x+3)²)"],"a":3,"why":"Multiply the cosine factor by the derivative of the square."},{"q":"Differentiate (4x+1)².","o":["8(4x+1)","2(4x+1)","4(4x+1)","2x"],"a":0,"why":"Outer derivative 2u times inner derivative 4."},{"q":"Differentiate sin(4x).","o":["cos(4x)","4 cos(4x)","−4 sin(4x)","4 sin(4x)"],"a":1,"why":"Multiply cos(u) by u′."},{"q":"Differentiate exp(4x).","o":["exp(4x)","−4 exp(4x)","4 exp(4x)","exp(x)"],"a":2,"why":"The inner derivative is 4."},{"q":"Differentiate ln(x+4).","o":["1/x","ln(x+4)","x+4","1/(x+4)"],"a":3,"why":"Use u′/u."},{"q":"Find the real domain of ln(4x).","o":["x > 0","All real x","x < 0","x = 0"],"a":0,"why":"The logarithm argument must be positive."},{"q":"Differentiate sin((x+4)²).","o":["cos((x+4)²)","2(x+4) cos((x+4)²)","2 cos((x+4)²)","2(x+4) sin((x+4)²)"],"a":1,"why":"Multiply the cosine factor by the derivative of the square."},{"q":"Differentiate (5x+1)².","o":["2(5x+1)","5(5x+1)","10(5x+1)","2x"],"a":2,"why":"Outer derivative 2u times inner derivative 5."},{"q":"Differentiate sin(5x).","o":["cos(5x)","−5 sin(5x)","5 sin(5x)","5 cos(5x)"],"a":3,"why":"Multiply cos(u) by u′."},{"q":"Differentiate exp(5x).","o":["5 exp(5x)","exp(5x)","−5 exp(5x)","exp(x)"],"a":0,"why":"The inner derivative is 5."},{"q":"Differentiate ln(x+5).","o":["1/x","1/(x+5)","ln(x+5)","x+5"],"a":1,"why":"Use u′/u."},{"q":"Find the real domain of ln(5x).","o":["All real x","x < 0","x > 0","x = 0"],"a":2,"why":"The logarithm argument must be positive."},{"q":"Differentiate sin((x+5)²).","o":["cos((x+5)²)","2 cos((x+5)²)","2(x+5) sin((x+5)²)","2(x+5) cos((x+5)²)"],"a":3,"why":"Multiply the cosine factor by the derivative of the square."},{"q":"Differentiate (6x+1)².","o":["12(6x+1)","2(6x+1)","6(6x+1)","2x"],"a":0,"why":"Outer derivative 2u times inner derivative 6."},{"q":"Differentiate sin(6x).","o":["cos(6x)","6 cos(6x)","−6 sin(6x)","6 sin(6x)"],"a":1,"why":"Multiply cos(u) by u′."},{"q":"Differentiate exp(6x).","o":["exp(6x)","−6 exp(6x)","6 exp(6x)","exp(x)"],"a":2,"why":"The inner derivative is 6."},{"q":"Differentiate ln(x+6).","o":["1/x","ln(x+6)","x+6","1/(x+6)"],"a":3,"why":"Use u′/u."},{"q":"Find the real domain of ln(6x).","o":["x > 0","All real x","x < 0","x = 0"],"a":0,"why":"The logarithm argument must be positive."},{"q":"Differentiate sin((x+6)²).","o":["cos((x+6)²)","2(x+6) cos((x+6)²)","2 cos((x+6)²)","2(x+6) sin((x+6)²)"],"a":1,"why":"Multiply the cosine factor by the derivative of the square."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Power of affine function','Sine composition','Cosine composition','Exponential composition','Logarithmic composition','Nested sine of square'].forEach((v,i)=>{const o=document.createElement('option');o.value=i;o.textContent=v;mode.append(o)});const fields=[];for(const [name,v,min,max] of [['Inner slope a',2,-5,5],['Inner intercept b',1,-5,5],['x numerator',1,-20,20],['x denominator',2,1,20],['Power n',3,2,6]]){const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.min=min;i.max=max;i.step=1;i.value=v;l.append(i);root.append(l);fields.push(i)}const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t}return a},fmt=(a,b)=>{const g=gcd(a,b);return b/g===1n?String(a/g):a/g+'/'+b/g},choose=(n,k)=>{let z=1n;for(let j=1n;j<=k;j++)z=z*(n-j+1n)/j;return z};function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};if(!fields.every(f=>/^-?\\d+$/.test(f.value)&&Number(f.value)>=Number(f.min)&&Number(f.value)<=Number(f.max))){line('Enter integers within the displayed ranges.');return}const [A,B,P,Q,N]=fields.map(f=>BigInt(f.value)),a=Number(A),b=Number(B),x=Number(P)/Number(Q),n=Number(N),U=A*P+B*Q,u=Number(U)/Number(Q),k=Number(mode.value),g=z=>a*z+b,outer=[z=>z**n,Math.sin,Math.cos,Math.exp,Math.log,z=>Math.sin(z*z)][k],outerD=[z=>n*z**(n-1),Math.cos,z=>-Math.sin(z),Math.exp,z=>1/z,z=>2*z*Math.cos(z*z)][k],fn=z=>outer(g(z)),names=['u^'+n,'sin(u)','cos(u)','exp(u)','ln(u)','sin(u²)'],ds=[n+'u^'+(n-1),'cos(u)','−sin(u)','exp(u)','1/u','cos(u²) × 2u'];line('Inner function u = '+a+'x + ('+b+')');line('Outer function = '+names[k]);line('At x = '+fmt(P,Q)+', u = '+fmt(U,Q));if(k===4&&U<=0n){line('Outside real domain: logarithm requires u > 0.');return}line(k===4?'Domain: '+a+'x + ('+b+') > 0':'Domain: all real x');line('Inner derivative du/dx = '+a);line('Outer derivative = '+ds[k]);if(k===5)line('Nested factors: cos(u²) × 2u × a');const d=outerD(u)*a;line('Chain rule derivative = ('+ds[k]+') × '+a+' = '+d.toPrecision(10));if(k===0){const den=Q**(N-1n),num=N*A*U**(N-1n);let independent=0n;for(let j=1n;j<=N;j++)independent+=choose(N,j)*A**j*B**(N-j)*j*P**(j-1n)*Q**(N-j);line('Exact rational derivative = '+fmt(num,den));line('Independent binomial expansion derivative = '+fmt(independent,den));line('Exact BigInt agreement: '+(num===independent));}else{const step=k===4&&a!==0?Math.min(0.00001,u/(2*Math.abs(a))):0.00001,approx=(fn(x+step)-fn(x-step))/(2*step);line('Central numerical difference = '+approx.toPrecision(10));line('Absolute difference = '+Math.abs(approx-d).toExponential(4));line('Numerical agreement is approximate, not an exact proof.')}const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 250');svg.style.width='100%';svg.setAttribute('role','img');svg.setAttribute('aria-label','Composite function and tangent graph');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [key,val] of Object.entries(attrs))z.setAttribute(key,val);svg.append(z);return z},y=fn(x),span=k===3?0.8:2,pts=Array.from({length:201},(_,i)=>{const z=x-span+2*span*i/200;return [z,fn(z)]}).filter(p=>Number.isFinite(p[1])),Y=Math.max(1,...pts.map(p=>Math.abs(p[1]-y))),X=z=>160+(z-x)*140/span,V=z=>125-(z-y)*105/Y;el('line',{x1:160,y1:8,x2:160,y2:242,stroke:'#64748b','stroke-dasharray':'4 3'});el('polyline',{points:pts.map(p=>X(p[0])+','+V(p[1])).join(' '),fill:'none',stroke:'#2563eb','stroke-width':2.5});const dx=Math.min(span,Y/Math.max(1,Math.abs(d)));el('line',{x1:X(x-dx),y1:V(y-d*dx),x2:X(x+dx),y2:V(y+d*dx),stroke:'#16a34a','stroke-width':2});el('circle',{cx:160,cy:125,r:5,fill:'#dc2626'});out.append(svg);line('Blue: composite function; green: tangent; red: evaluation point. Graph is illustrative and locally scaled.')}mode.onchange=draw;root.onchange=draw;$('simCalculate').onclick=draw;draw()}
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
w.SkillUpClass12ChainRule={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
