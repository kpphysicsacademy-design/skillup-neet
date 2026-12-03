/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-integration-as-the-inverse-of-differentiation","title":"Integration as the Inverse of Differentiation","chapter":"Integrals","cards":[["Antiderivatives","F is an antiderivative of f when F′=f. On a connected interval all antiderivatives differ by a constant C."],["Power and linearity rules","Integrate xⁿ as xⁿ⁺¹/(n+1)+C for n≠−1. Integrate sums term by term and retain constant multipliers."],["Standard integrals","∫sin x dx=−cos x+C; ∫cos x dx=sin x+C; ∫eˣ dx=eˣ+C; ∫aˣ dx=aˣ/ln a+C for a>0, a≠1; ∫dx/x=ln|x|+C on intervals excluding zero."]]}];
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
function build(id){if(id!=="class12-integration-as-the-inverse-of-differentiation")throw Error('Unknown topic');return [{"q":"Integrate x^2 with respect to x.","o":["x^3/3+C","x^2/2+C","x^3/2+C","x^1+C"],"a":0,"why":"Increase the exponent by one and divide by the new exponent."},{"q":"Integrate 2 cos x.","o":["2 cos x+C","2 sin x+C","−2 sin x+C","−2 cos x+C"],"a":1,"why":"Differentiate sin x to obtain cos x."},{"q":"Integrate 2 sin x.","o":["2 cos x+C","2 sin x+C","−2 cos x+C","−2 sin x+C"],"a":2,"why":"Differentiate −cos x to obtain sin x."},{"q":"Integrate e^(2x).","o":["e^(2x)+C","2e^(2x)+C","−e^(2x)/2+C","e^(2x)/2+C"],"a":3,"why":"The chain rule introduces the factor 2."},{"q":"Integrate 2/x on x>0.","o":["2 ln x+C","2/x²+C","2x+C","−2 ln x+C"],"a":0,"why":"The derivative of ln x is 1/x."},{"q":"Integrate 2^x.","o":["2^x+C","2^x/ln 2+C","2^x ln 2+C","x·2^x+C"],"a":1,"why":"The derivative of a^x is a^x ln a."},{"q":"Integrate x^3 with respect to x.","o":["x^3/3+C","x^4/3+C","x^4/4+C","x^2+C"],"a":2,"why":"Increase the exponent by one and divide by the new exponent."},{"q":"Integrate 3 cos x.","o":["3 cos x+C","−3 sin x+C","−3 cos x+C","3 sin x+C"],"a":3,"why":"Differentiate sin x to obtain cos x."},{"q":"Integrate 3 sin x.","o":["−3 cos x+C","3 cos x+C","3 sin x+C","−3 sin x+C"],"a":0,"why":"Differentiate −cos x to obtain sin x."},{"q":"Integrate e^(3x).","o":["e^(3x)+C","e^(3x)/3+C","3e^(3x)+C","−e^(3x)/3+C"],"a":1,"why":"The chain rule introduces the factor 3."},{"q":"Integrate 3/x on x>0.","o":["3/x²+C","3x+C","3 ln x+C","−3 ln x+C"],"a":2,"why":"The derivative of ln x is 1/x."},{"q":"Integrate 3^x.","o":["3^x+C","3^x ln 3+C","x·3^x+C","3^x/ln 3+C"],"a":3,"why":"The derivative of a^x is a^x ln a."},{"q":"Integrate x^4 with respect to x.","o":["x^5/5+C","x^4/4+C","x^5/4+C","x^3+C"],"a":0,"why":"Increase the exponent by one and divide by the new exponent."},{"q":"Integrate 4 cos x.","o":["4 cos x+C","4 sin x+C","−4 sin x+C","−4 cos x+C"],"a":1,"why":"Differentiate sin x to obtain cos x."},{"q":"Integrate 4 sin x.","o":["4 cos x+C","4 sin x+C","−4 cos x+C","−4 sin x+C"],"a":2,"why":"Differentiate −cos x to obtain sin x."},{"q":"Integrate e^(4x).","o":["e^(4x)+C","4e^(4x)+C","−e^(4x)/4+C","e^(4x)/4+C"],"a":3,"why":"The chain rule introduces the factor 4."},{"q":"Integrate 4/x on x>0.","o":["4 ln x+C","4/x²+C","4x+C","−4 ln x+C"],"a":0,"why":"The derivative of ln x is 1/x."},{"q":"Integrate 4^x.","o":["4^x+C","4^x/ln 4+C","4^x ln 4+C","x·4^x+C"],"a":1,"why":"The derivative of a^x is a^x ln a."},{"q":"Integrate x^5 with respect to x.","o":["x^5/5+C","x^6/5+C","x^6/6+C","x^4+C"],"a":2,"why":"Increase the exponent by one and divide by the new exponent."},{"q":"Integrate 5 cos x.","o":["5 cos x+C","−5 sin x+C","−5 cos x+C","5 sin x+C"],"a":3,"why":"Differentiate sin x to obtain cos x."},{"q":"Integrate 5 sin x.","o":["−5 cos x+C","5 cos x+C","5 sin x+C","−5 sin x+C"],"a":0,"why":"Differentiate −cos x to obtain sin x."},{"q":"Integrate e^(5x).","o":["e^(5x)+C","e^(5x)/5+C","5e^(5x)+C","−e^(5x)/5+C"],"a":1,"why":"The chain rule introduces the factor 5."},{"q":"Integrate 5/x on x>0.","o":["5/x²+C","5x+C","5 ln x+C","−5 ln x+C"],"a":2,"why":"The derivative of ln x is 1/x."},{"q":"Integrate 5^x.","o":["5^x+C","5^x ln 5+C","x·5^x+C","5^x/ln 5+C"],"a":3,"why":"The derivative of a^x is a^x ln a."},{"q":"Integrate x^6 with respect to x.","o":["x^7/7+C","x^6/6+C","x^7/6+C","x^5+C"],"a":0,"why":"Increase the exponent by one and divide by the new exponent."},{"q":"Integrate 6 cos x.","o":["6 cos x+C","6 sin x+C","−6 sin x+C","−6 cos x+C"],"a":1,"why":"Differentiate sin x to obtain cos x."},{"q":"Integrate 6 sin x.","o":["6 cos x+C","6 sin x+C","−6 cos x+C","−6 sin x+C"],"a":2,"why":"Differentiate −cos x to obtain sin x."},{"q":"Integrate e^(6x).","o":["e^(6x)+C","6e^(6x)+C","−e^(6x)/6+C","e^(6x)/6+C"],"a":3,"why":"The chain rule introduces the factor 6."},{"q":"Integrate 6/x on x>0.","o":["6 ln x+C","6/x²+C","6x+C","−6 ln x+C"],"a":0,"why":"The derivative of ln x is 1/x."},{"q":"Integrate 6^x.","o":["6^x+C","6^x/ln 6+C","6^x ln 6+C","x·6^x+C"],"a":1,"why":"The derivative of a^x is a^x ln a."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Polynomial kxⁿ+b','Sine k sin x','Cosine k cos x','Exponential k eˣ','Arbitrary base k aˣ','Reciprocal k/x'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const m=Number(mode.value),defs=[['Multiplier k',2],['Constant C',1],['Evaluate at x',1],...(m===0?[['Integer power n',2],['Constant term b',1]]:m===4?[['Base a',2]]:[])];fields=defs.map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=v;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const m=Number(mode.value),v=fields.map(i=>Number(i.value)),[k,C,x,n,b]=v;if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isFinite(z)&&Math.abs(z)<=20)||(m===0&&(!Number.isInteger(n)||n<0||n>8))||(m===4&&(n<=0||n===1))||(m===5&&x===0)){line('Use finite values within ±20, integer polynomial power 0–8, positive exponential base other than 1, and nonzero reciprocal input.');return}const f=u=>m===0?k*u**n+b:m===1?k*Math.sin(u):m===2?k*Math.cos(u):m===3?k*Math.exp(u):m===4?k*n**u:k/u,F=u=>C+(m===0?k*u**(n+1)/(n+1)+b*u:m===1?-k*Math.cos(u):m===2?k*Math.sin(u):m===3?k*Math.exp(u):m===4?k*n**u/Math.log(n):k*Math.log(Math.abs(u))),fmt=z=>Number(z.toPrecision(9)).toString();line('Step 1: apply '+['power rule and linearity','sine integral','cosine integral','exponential integral','arbitrary-base exponential rule','logarithmic integral'][m]);line('Step 2: F(x) = '+[k+'x^'+(n+1)+'/'+(n+1)+' + '+b+'x', '-('+k+') cos x',k+' sin x',k+' e^x',k+' × '+n+'^x / ln('+n+')',k+' ln|x|'][m]+' + ('+C+')');line('Step 3: F('+x+') = '+fmt(F(x)));line('Analytic differentiation: F′(x)=f(x)='+fmt(f(x)));const h=m===5?Math.min(1e-5,Math.abs(x)/4):1e-5,num=(F(x+h)-F(x-h))/(2*h);line('Numerical derivative = '+fmt(num)+'; absolute difference = '+fmt(Math.abs(num-f(x))));let lo=x-3,hi=x+3;if(m===5){if(x>0)lo=Math.max(x/10,lo);else hi=Math.min(x/10,hi)}const pts=Array.from({length:401},(_,i)=>lo+(hi-lo)*i/400),ns='http://www.w3.org/2000/svg';for(const [fn,label,color] of [[f,'Integrand f(x)','#2563eb'],[F,'Antiderivative F(x)','#15803d']]){line(label);const ys=pts.map(fn),mn=Math.min(...ys),mx=Math.max(...ys),pad=Math.max((mx-mn)*.1,1e-12),X=u=>20+280*(u-lo)/(hi-lo),Y=z=>160-140*(z-mn+pad)/(mx-mn+2*pad),svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label',label);function el(tag,attrs){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));svg.append(z)}el('polyline',{points:pts.map(u=>X(u)+','+Y(fn(u))).join(' '),fill:'none',stroke:color,'stroke-width':2});el('circle',{cx:X(x),cy:Y(fn(x)),r:4,fill:'#dc2626'});out.append(svg)}line('Changing C shifts the antiderivative without changing its derivative. Angles in radians.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12Integration={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
