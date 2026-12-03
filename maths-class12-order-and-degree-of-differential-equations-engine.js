/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-order-and-degree-of-differential-equations","title":"Order and Degree of Differential Equations","chapter":"Differential Equations","cards":[["Order","The order is the highest derivative present with a nonzero coefficient. An ordinary differential equation has one independent variable."],["Degree","When the equation is polynomial in derivatives, degree is the exponent of the highest-order derivative. If it cannot be expressed in that form, degree is undefined."],["Linearity","A linear ODE contains y and its derivatives only to the first power, with no products between them and coefficients depending only on the independent variable. Degree one alone does not imply linearity."]]}];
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
function build(id){if(id!=="class12-order-and-degree-of-differential-equations")throw Error('Unknown topic');return [{"q":"Find the order of d^2y/dx^2 + y′ = x.","o":["2","1","3","0"],"a":0,"why":"The highest derivative determines order."},{"q":"Find the degree of (y″)^2 + y′ = x.","o":["1","2","3","Undefined"],"a":1,"why":"The highest derivative is y″, raised to power 2."},{"q":"Find the degree of sin(y′) = 2x.","o":["1","2","Undefined","0"],"a":2,"why":"The sine of a derivative is not polynomial in derivatives."},{"q":"Classify y″ + 2xy′ + y = 0.","o":["Nonlinear ODE","Partial differential equation","Algebraic equation","Linear ODE"],"a":3,"why":"Coefficients depend on x only and derivatives appear linearly."},{"q":"Classify y″ + y^2 = x.","o":["Nonlinear ODE","Linear ODE","Partial differential equation","Not a differential equation"],"a":0,"why":"A nonlinear power of y prevents linearity."},{"q":"Find the degree of y″ + (y′)^2 = 0.","o":["2","1","3","Undefined"],"a":1,"why":"Degree concerns the highest-order derivative, not the largest exponent anywhere."},{"q":"Find the order of d^3y/dx^3 + y′ = x.","o":["2","4","3","0"],"a":2,"why":"The highest derivative determines order."},{"q":"Find the degree of (y″)^3 + y′ = x.","o":["1","4","Undefined","3"],"a":3,"why":"The highest derivative is y″, raised to power 3."},{"q":"Find the degree of sin(y′) = 3x.","o":["Undefined","1","3","0"],"a":0,"why":"The sine of a derivative is not polynomial in derivatives."},{"q":"Classify y″ + 3xy′ + y = 0.","o":["Nonlinear ODE","Linear ODE","Partial differential equation","Algebraic equation"],"a":1,"why":"Coefficients depend on x only and derivatives appear linearly."},{"q":"Classify y″ + y^3 = x.","o":["Linear ODE","Partial differential equation","Nonlinear ODE","Not a differential equation"],"a":2,"why":"A nonlinear power of y prevents linearity."},{"q":"Find the degree of y″ + (y′)^3 = 0.","o":["3","4","Undefined","1"],"a":3,"why":"Degree concerns the highest-order derivative, not the largest exponent anywhere."},{"q":"Find the order of d^4y/dx^4 + y′ = x.","o":["4","3","5","0"],"a":0,"why":"The highest derivative determines order."},{"q":"Find the degree of (y″)^4 + y′ = x.","o":["1","4","5","Undefined"],"a":1,"why":"The highest derivative is y″, raised to power 4."},{"q":"Find the degree of sin(y′) = 4x.","o":["1","4","Undefined","0"],"a":2,"why":"The sine of a derivative is not polynomial in derivatives."},{"q":"Classify y″ + 4xy′ + y = 0.","o":["Nonlinear ODE","Partial differential equation","Algebraic equation","Linear ODE"],"a":3,"why":"Coefficients depend on x only and derivatives appear linearly."},{"q":"Classify y″ + y^4 = x.","o":["Nonlinear ODE","Linear ODE","Partial differential equation","Not a differential equation"],"a":0,"why":"A nonlinear power of y prevents linearity."},{"q":"Find the degree of y″ + (y′)^4 = 0.","o":["4","1","5","Undefined"],"a":1,"why":"Degree concerns the highest-order derivative, not the largest exponent anywhere."},{"q":"Find the order of d^5y/dx^5 + y′ = x.","o":["4","6","5","0"],"a":2,"why":"The highest derivative determines order."},{"q":"Find the degree of (y″)^5 + y′ = x.","o":["1","6","Undefined","5"],"a":3,"why":"The highest derivative is y″, raised to power 5."},{"q":"Find the degree of sin(y′) = 5x.","o":["Undefined","1","5","0"],"a":0,"why":"The sine of a derivative is not polynomial in derivatives."},{"q":"Classify y″ + 5xy′ + y = 0.","o":["Nonlinear ODE","Linear ODE","Partial differential equation","Algebraic equation"],"a":1,"why":"Coefficients depend on x only and derivatives appear linearly."},{"q":"Classify y″ + y^5 = x.","o":["Linear ODE","Partial differential equation","Nonlinear ODE","Not a differential equation"],"a":2,"why":"A nonlinear power of y prevents linearity."},{"q":"Find the degree of y″ + (y′)^5 = 0.","o":["5","6","Undefined","1"],"a":3,"why":"Degree concerns the highest-order derivative, not the largest exponent anywhere."},{"q":"Find the order of d^6y/dx^6 + y′ = x.","o":["6","5","7","0"],"a":0,"why":"The highest derivative determines order."},{"q":"Find the degree of (y″)^6 + y′ = x.","o":["1","6","7","Undefined"],"a":1,"why":"The highest derivative is y″, raised to power 6."},{"q":"Find the degree of sin(y′) = 6x.","o":["1","6","Undefined","0"],"a":2,"why":"The sine of a derivative is not polynomial in derivatives."},{"q":"Classify y″ + 6xy′ + y = 0.","o":["Nonlinear ODE","Partial differential equation","Algebraic equation","Linear ODE"],"a":3,"why":"Coefficients depend on x only and derivatives appear linearly."},{"q":"Classify y″ + y^6 = x.","o":["Nonlinear ODE","Linear ODE","Partial differential equation","Not a differential equation"],"a":0,"why":"A nonlinear power of y prevents linearity."},{"q":"Find the degree of y″ + (y′)^6 = 0.","o":["6","1","7","Undefined"],"a":1,"why":"Degree concerns the highest-order derivative, not the largest exponent anywhere."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Linear ODE','Powered highest derivative','Nonlinear dependent variable','Nonpolynomial derivative','Product of derivatives','Powered lower derivative'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const m=Number(mode.value);fields=[['Highest derivative order n',2],['Nonzero coefficient a',2],...(m===1||m===2||m===5?[['Integer exponent p',3]]:[]),['Right-hand constant k',1]].map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=v;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const m=Number(mode.value),v=fields.map(i=>Number(i.value)),[n,a]=v,p=m===1||m===2||m===5?v[2]:1,k=v[v.length-1];if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isFinite(z)&&Math.abs(z)<=100)||!Number.isInteger(n)||n<1||n>8||a===0||!Number.isInteger(p)||p<1||p>8||(m===5&&n<2)){line('Use order 1–8, nonzero coefficient, integer exponent 1–8, and order at least 2 for a powered lower derivative.');return}const D=n===1?'y′':'d^'+n+'y/dx^'+n,eq=[a+'('+D+') + y = '+k,a+'('+D+')^'+p+' + y = '+k,a+'('+D+') + y^'+p+' = '+k,a+' sin('+D+') = '+k,a+'('+D+')y′ + y = '+k,a+'('+D+') + (y′)^'+p+' = '+k][m],degree=m===3?'Undefined':m===1?p:m===4&&n===1?2:1,linear=m===0||((m===1||m===2||m===5)&&p===1);line('Equation: '+eq);line('Step 1: ordinary differential equation (one independent variable x).');line('Step 2: highest derivative '+D+'; order = '+n);line('Step 3: '+(m===3?'Derivative inside sine; not polynomial in derivatives.':'Polynomial in derivatives; exponent of highest derivative = '+degree));line('Degree: '+degree);line('Step 4: '+(linear?'All dependent-variable terms and derivatives are first power, with no products.':'Nonlinear term: '+['','powered derivative','powered dependent variable','sine of derivative','product of derivatives','powered lower derivative'][m]));line('Classification: '+(linear?'Linear ODE':'Nonlinear ODE'));}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12OrderDegree={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
