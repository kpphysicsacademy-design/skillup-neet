/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-linear-differential-equations","title":"Linear Differential Equations","chapter":"Differential Equations","cards":[["Standard form","Write y′+P(x)y=Q(x). The integrating factor I=exp(∫P dx) converts the left side to (Iy)′."],["General and particular solutions","Integrate (Iy)′=IQ to obtain y=(∫IQ dx+C)/I. Use an initial condition to determine C."],["Linear in x","If dx/dy+P(y)x=Q(y), treat y as independent variable. Work on connected intervals where coefficients are continuous."]]}];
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
function build(id){if(id!=="class12-linear-differential-equations")throw Error('Unknown topic');return [{"q":"Integrating factor of y′+2y=x?","o":["e^(2x)","e^(−2x)","x^2","2x"],"a":0,"why":"Integrate the coefficient of y."},{"q":"Integrating factor of y′+(2/x)y=1 on x>0?","o":["x^(−2)","x^2","e^(2x)","2x"],"a":1,"why":"Exponentiate n ln x."},{"q":"Solve y′+2y=0, y(0)=2.","o":["2e^(2x)","2−2x","2e^(−2x)","2x^2"],"a":2,"why":"Multiply by the integrating factor; the product is constant."},{"q":"Constant particular solution of y′+2y=6?","o":["0","1","4","3"],"a":3,"why":"Set y′=0 and divide by the coefficient."},{"q":"Integrating factor of dx/dy+2x=y?","o":["e^(2y)","e^(−2y)","e^(2x)","y^2"],"a":0,"why":"Here y is the independent variable."},{"q":"General solution of y′+2y=2e^x+e^x?","o":["e^x+Ce^(2x)","e^x+Ce^(−2x)","Ce^x","e^(−x)+C"],"a":1,"why":"Substitution gives the particular solution e^x and the complementary solution Ce^(−nx)."},{"q":"Integrating factor of y′+3y=x?","o":["e^(−3x)","x^3","e^(3x)","3x"],"a":2,"why":"Integrate the coefficient of y."},{"q":"Integrating factor of y′+(3/x)y=1 on x>0?","o":["x^(−3)","e^(3x)","3x","x^3"],"a":3,"why":"Exponentiate n ln x."},{"q":"Solve y′+3y=0, y(0)=2.","o":["2e^(−3x)","2e^(3x)","2−3x","2x^3"],"a":0,"why":"Multiply by the integrating factor; the product is constant."},{"q":"Constant particular solution of y′+3y=9?","o":["0","3","1","4"],"a":1,"why":"Set y′=0 and divide by the coefficient."},{"q":"Integrating factor of dx/dy+3x=y?","o":["e^(−3y)","e^(3x)","e^(3y)","y^3"],"a":2,"why":"Here y is the independent variable."},{"q":"General solution of y′+3y=3e^x+e^x?","o":["e^x+Ce^(3x)","Ce^x","e^(−x)+C","e^x+Ce^(−3x)"],"a":3,"why":"Substitution gives the particular solution e^x and the complementary solution Ce^(−nx)."},{"q":"Integrating factor of y′+4y=x?","o":["e^(4x)","e^(−4x)","x^4","4x"],"a":0,"why":"Integrate the coefficient of y."},{"q":"Integrating factor of y′+(4/x)y=1 on x>0?","o":["x^(−4)","x^4","e^(4x)","4x"],"a":1,"why":"Exponentiate n ln x."},{"q":"Solve y′+4y=0, y(0)=2.","o":["2e^(4x)","2−4x","2e^(−4x)","2x^4"],"a":2,"why":"Multiply by the integrating factor; the product is constant."},{"q":"Constant particular solution of y′+4y=12?","o":["0","1","4","3"],"a":3,"why":"Set y′=0 and divide by the coefficient."},{"q":"Integrating factor of dx/dy+4x=y?","o":["e^(4y)","e^(−4y)","e^(4x)","y^4"],"a":0,"why":"Here y is the independent variable."},{"q":"General solution of y′+4y=4e^x+e^x?","o":["e^x+Ce^(4x)","e^x+Ce^(−4x)","Ce^x","e^(−x)+C"],"a":1,"why":"Substitution gives the particular solution e^x and the complementary solution Ce^(−nx)."},{"q":"Integrating factor of y′+5y=x?","o":["e^(−5x)","x^5","e^(5x)","5x"],"a":2,"why":"Integrate the coefficient of y."},{"q":"Integrating factor of y′+(5/x)y=1 on x>0?","o":["x^(−5)","e^(5x)","5x","x^5"],"a":3,"why":"Exponentiate n ln x."},{"q":"Solve y′+5y=0, y(0)=2.","o":["2e^(−5x)","2e^(5x)","2−5x","2x^5"],"a":0,"why":"Multiply by the integrating factor; the product is constant."},{"q":"Constant particular solution of y′+5y=15?","o":["0","3","1","4"],"a":1,"why":"Set y′=0 and divide by the coefficient."},{"q":"Integrating factor of dx/dy+5x=y?","o":["e^(−5y)","e^(5x)","e^(5y)","y^5"],"a":2,"why":"Here y is the independent variable."},{"q":"General solution of y′+5y=5e^x+e^x?","o":["e^x+Ce^(5x)","Ce^x","e^(−x)+C","e^x+Ce^(−5x)"],"a":3,"why":"Substitution gives the particular solution e^x and the complementary solution Ce^(−nx)."},{"q":"Integrating factor of y′+6y=x?","o":["e^(6x)","e^(−6x)","x^6","6x"],"a":0,"why":"Integrate the coefficient of y."},{"q":"Integrating factor of y′+(6/x)y=1 on x>0?","o":["x^(−6)","x^6","e^(6x)","6x"],"a":1,"why":"Exponentiate n ln x."},{"q":"Solve y′+6y=0, y(0)=2.","o":["2e^(6x)","2−6x","2e^(−6x)","2x^6"],"a":2,"why":"Multiply by the integrating factor; the product is constant."},{"q":"Constant particular solution of y′+6y=18?","o":["0","1","4","3"],"a":3,"why":"Set y′=0 and divide by the coefficient."},{"q":"Integrating factor of dx/dy+6x=y?","o":["e^(6y)","e^(−6y)","e^(6x)","y^6"],"a":0,"why":"Here y is the independent variable."},{"q":"General solution of y′+6y=6e^x+e^x?","o":["e^x+Ce^(6x)","e^x+Ce^(−6x)","Ce^x","e^(−x)+C"],"a":1,"why":"Substitution gives the particular solution e^x and the complementary solution Ce^(−nx)."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Constant coefficient: y′+ky=b','Reciprocal coefficient: y′+(k/x)y=(k+1)b','Polynomial coefficient: y′+kx y=kxb','Exponential coefficient: y′+k exp(x)y=k b exp(x)','Linear in x: dx/dy+kx=b'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const m=Number(mode.value);fields=[['Coefficient k',2],['Forcing parameter b',1],['Initial dependent value A',3],['Evaluation independent variable',m===1?2:1]].map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=v;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const m=Number(mode.value),v=fields.map(i=>Number(i.value)),[k,b,A,x]=v;if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isFinite(z)&&Math.abs(z)<=5)){line('Use finite values within ±5.');return}const valid=t=>m!==1||t>0,base=m===1?1:0,part=t=>m===1?b*t:m===0||m===4?(k===0?b*t:b/k):b,H=t=>m===1?k*Math.log(t):m===2?k*t*t/2:m===3?k*Math.expm1(t):k*t,y=t=>part(t)+(A-part(base))*Math.exp(-H(t)),P=t=>m===1?k/t:m===2?k*t:m===3?k*Math.exp(t):k,Q=t=>m===1?(k+1)*b:m===2?k*t*b:m===3?k*b*Math.exp(t):b,fmt=z=>Number.isFinite(z)?Number(z.toPrecision(9)).toString():'outside numerical range';line('Step 1: standard form '+(m===4?'dx/dy+P(y)x=Q(y)':'dy/dx+P(x)y=Q(x)'));line('Step 2: integrating factor '+['exp(kt)','t^k (t>0)','exp(kt²/2)','exp(k(exp(t)−1))','exp(kt)'][m]);line('Step 3: multiply by integrating factor, integrate, and apply initial value at t='+base+'.');line('Solution: '+[(k===0?'A+bt':'b/k+(A−b/k)exp(−kt)'),'bt+(A−b)t^(−k)','b+(A−b)exp(−kt²/2)','b+(A−b)exp(−k(exp(t)−1))',(k===0?'A+bt':'b/k+(A−b/k)exp(−kt)')][m]);if(!valid(x)){line('Domain restriction: independent variable must be positive.');return}const z=y(x),h=1e-5;line('Dependent value='+fmt(z)+'; expected derivative='+fmt(Q(x)-P(x)*z));if(valid(x-h)&&valid(x+h)){const d=(y(x+h)-y(x-h))/(2*h);line('Numerical derivative='+fmt(d)+'; residual='+fmt(d+P(x)*z-Q(x)))}const lo=m===1?.05:-3,hi=3,pts=Array.from({length:401},(_,i)=>lo+(hi-lo)*i/400).filter(t=>Number.isFinite(y(t))&&Math.abs(y(t))<=1e5);if(!pts.length)return;const ys=pts.map(y),mn=Math.min(0,...ys),mx=Math.max(0,...ys),pad=Math.max((mx-mn)*.1,1e-9),X=t=>20+280*(t-lo)/(hi-lo),Y=z=>160-140*(z-mn+pad)/(mx-mn+2*pad),ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label',m===4?'x as a function of y':'y as a function of x');function el(tag,attrs){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));svg.append(z)}el('line',{x1:20,x2:300,y1:Y(0),y2:Y(0),stroke:'#64748b'});el('polyline',{points:pts.map(t=>X(t)+','+Y(y(t))).join(' '),fill:'none',stroke:'#2563eb','stroke-width':2});out.append(svg);line(m===4?'Horizontal axis: y; vertical axis: x.':'Horizontal axis: x; vertical axis: y.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12LinearDE={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
