/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-exponential-and-logarithmic-derivatives","title":"Exponential and Logarithmic Derivatives","chapter":"Continuity and Differentiability","cards":[["Exponential derivatives","For u=u(x), (eᵘ)′=eᵘu′ and (aᵘ)′=aᵘ ln(a)u′ for a>0."],["Logarithmic derivatives","(ln u)′=u′/u and (logₐ u)′=u′/(u ln a), with u>0, a>0 and a≠1."],["Logarithmic differentiation","For y=uᵛ with u>0, take ln y=v ln u. Then y′=uᵛ(v′ ln u+vu′/u). Product and quotient rules also apply to exponential and logarithmic factors."]]}];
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
function build(id){if(id!=="class12-exponential-and-logarithmic-derivatives")throw Error('Unknown topic');return [{"q":"Differentiate e^(2x).","o":["2e^(2x)","e^(2x)","−2e^(2x)","2x"],"a":0,"why":"Apply the chain rule."},{"q":"Differentiate 2^x.","o":["2^x","2^x ln 2","2^x / ln 2","x^2"],"a":1,"why":"Multiply by the natural logarithm of the base."},{"q":"Differentiate log base 2 of x.","o":["1/x","ln 2/x","1/(x ln 2)","x ln 2"],"a":2,"why":"Use change of base."},{"q":"Differentiate x^(2x), x>0.","o":["x^(2x) ln x","2x^(2x−1)","x^(2x)","x^(2x) × 2(ln x+1)"],"a":3,"why":"Take logarithms and differentiate 2x ln x."},{"q":"Differentiate x e^(2x).","o":["e^(2x)(1+2x)","e^(2x)","2x e^(2x)","x e^(2x)"],"a":0,"why":"Apply the product rule."},{"q":"Differentiate ln(x)/x^2, x>0.","o":["1/x^2","(1−2 ln x)/x^3","(1+2 ln x)/x^3","ln x/x^3"],"a":1,"why":"Apply the quotient rule."},{"q":"Differentiate e^(3x).","o":["e^(3x)","−3e^(3x)","3e^(3x)","3x"],"a":2,"why":"Apply the chain rule."},{"q":"Differentiate 3^x.","o":["3^x","3^x / ln 3","x^3","3^x ln 3"],"a":3,"why":"Multiply by the natural logarithm of the base."},{"q":"Differentiate log base 3 of x.","o":["1/(x ln 3)","1/x","ln 3/x","x ln 3"],"a":0,"why":"Use change of base."},{"q":"Differentiate x^(3x), x>0.","o":["x^(3x) ln x","x^(3x) × 3(ln x+1)","3x^(3x−1)","x^(3x)"],"a":1,"why":"Take logarithms and differentiate 3x ln x."},{"q":"Differentiate x e^(3x).","o":["e^(3x)","3x e^(3x)","e^(3x)(1+3x)","x e^(3x)"],"a":2,"why":"Apply the product rule."},{"q":"Differentiate ln(x)/x^3, x>0.","o":["1/x^3","(1+3 ln x)/x^4","ln x/x^4","(1−3 ln x)/x^4"],"a":3,"why":"Apply the quotient rule."},{"q":"Differentiate e^(4x).","o":["4e^(4x)","e^(4x)","−4e^(4x)","4x"],"a":0,"why":"Apply the chain rule."},{"q":"Differentiate 4^x.","o":["4^x","4^x ln 4","4^x / ln 4","x^4"],"a":1,"why":"Multiply by the natural logarithm of the base."},{"q":"Differentiate log base 4 of x.","o":["1/x","ln 4/x","1/(x ln 4)","x ln 4"],"a":2,"why":"Use change of base."},{"q":"Differentiate x^(4x), x>0.","o":["x^(4x) ln x","4x^(4x−1)","x^(4x)","x^(4x) × 4(ln x+1)"],"a":3,"why":"Take logarithms and differentiate 4x ln x."},{"q":"Differentiate x e^(4x).","o":["e^(4x)(1+4x)","e^(4x)","4x e^(4x)","x e^(4x)"],"a":0,"why":"Apply the product rule."},{"q":"Differentiate ln(x)/x^4, x>0.","o":["1/x^4","(1−4 ln x)/x^5","(1+4 ln x)/x^5","ln x/x^5"],"a":1,"why":"Apply the quotient rule."},{"q":"Differentiate e^(5x).","o":["e^(5x)","−5e^(5x)","5e^(5x)","5x"],"a":2,"why":"Apply the chain rule."},{"q":"Differentiate 5^x.","o":["5^x","5^x / ln 5","x^5","5^x ln 5"],"a":3,"why":"Multiply by the natural logarithm of the base."},{"q":"Differentiate log base 5 of x.","o":["1/(x ln 5)","1/x","ln 5/x","x ln 5"],"a":0,"why":"Use change of base."},{"q":"Differentiate x^(5x), x>0.","o":["x^(5x) ln x","x^(5x) × 5(ln x+1)","5x^(5x−1)","x^(5x)"],"a":1,"why":"Take logarithms and differentiate 5x ln x."},{"q":"Differentiate x e^(5x).","o":["e^(5x)","5x e^(5x)","e^(5x)(1+5x)","x e^(5x)"],"a":2,"why":"Apply the product rule."},{"q":"Differentiate ln(x)/x^5, x>0.","o":["1/x^5","(1+5 ln x)/x^6","ln x/x^6","(1−5 ln x)/x^6"],"a":3,"why":"Apply the quotient rule."},{"q":"Differentiate e^(6x).","o":["6e^(6x)","e^(6x)","−6e^(6x)","6x"],"a":0,"why":"Apply the chain rule."},{"q":"Differentiate 6^x.","o":["6^x","6^x ln 6","6^x / ln 6","x^6"],"a":1,"why":"Multiply by the natural logarithm of the base."},{"q":"Differentiate log base 6 of x.","o":["1/x","ln 6/x","1/(x ln 6)","x ln 6"],"a":2,"why":"Use change of base."},{"q":"Differentiate x^(6x), x>0.","o":["x^(6x) ln x","6x^(6x−1)","x^(6x)","x^(6x) × 6(ln x+1)"],"a":3,"why":"Take logarithms and differentiate 6x ln x."},{"q":"Differentiate x e^(6x).","o":["e^(6x)(1+6x)","e^(6x)","6x e^(6x)","x e^(6x)"],"a":0,"why":"Apply the product rule."},{"q":"Differentiate ln(x)/x^6, x>0.","o":["1/x^6","(1−6 ln x)/x^7","(1+6 ln x)/x^7","ln x/x^7"],"a":1,"why":"Apply the quotient rule."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Natural exponential','Arbitrary exponential base','Natural logarithm','Arbitrary logarithm base','Variable power','Product x exp(u)','Quotient ln(u)/x'].forEach((v,i)=>{const o=document.createElement('option');o.value=i;o.textContent=v;mode.append(o)});const fields=[];for(const [name,v,min,max] of [['Inner slope a',2,-5,5],['Inner intercept b',1,-5,5],['Base B',2,0.1,10],['Evaluation x',1,-5,5]]){const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.min=min;i.max=max;i.step='any';i.value=v;l.append(i);root.append(l);fields.push(i)}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};if(!fields.every(f=>f.value.trim()!==''&&Number.isFinite(Number(f.value))&&Number(f.value)>=Number(f.min)&&Number(f.value)<=Number(f.max))){line('Enter finite numbers within the input ranges.');return}const [a,b,B,x]=fields.map(f=>Number(f.value)),k=Number(mode.value),u=z=>a*z+b,valid=z=>(![2,3,4,6].includes(k)||u(z)>0)&&(k!==6||z!==0),names=['exp(u)','B^u','ln(u)','log_B(u)','u^x','x exp(u)','ln(u)/x'],formulas=['a exp(u)','a B^u ln(B)','a/u','a/(u ln(B))','u^x [ln(u)+xa/u]','exp(u)(1+ax)','[xa/u−ln(u)]/x²'];if(k===3&&B===1){line('Logarithm base cannot equal 1.');return}const fn=z=>!valid(z)?NaN:[()=>Math.exp(u(z)),()=>B**u(z),()=>Math.log(u(z)),()=>Math.log(u(z))/Math.log(B),()=>u(z)**z,()=>z*Math.exp(u(z)),()=>Math.log(u(z))/z][k](),df=z=>!valid(z)?NaN:[()=>a*Math.exp(u(z)),()=>a*B**u(z)*Math.log(B),()=>a/u(z),()=>a/(u(z)*Math.log(B)),()=>u(z)**z*(Math.log(u(z))+z*a/u(z)),()=>Math.exp(u(z))*(1+a*z),()=>(z*a/u(z)-Math.log(u(z)))/(z*z)][k]();line('u = '+a+'x + ('+b+'); B = '+B);line('f(x) = '+names[k]);line('Domain: '+([2,3,4,6].includes(k)?'u > 0':'all real x')+(k===6?', x ≠ 0':''));if(!valid(x)){line('Selected point is outside the supported real domain.');return}line('u(x) = '+u(x)+'; u′ = '+a);if(k===4)line('ln y = x ln u; y′/y = ln u + xa/u');if(k===5)line('Product rule: exp(u) + x exp(u) a');if(k===6)line('Quotient rule: (x a/u − ln u)/x²');const y=fn(x),d=df(x);if(!Number.isFinite(y)||!Number.isFinite(d)){line('Result exceeds numerical range.');return}line('Derivative = '+formulas[k]+' = '+d.toPrecision(10));line('Function value = '+y.toPrecision(10));let h=1e-5;if([2,3,4,6].includes(k)&&a!==0)h=Math.min(h,u(x)/(4*Math.abs(a)));if(k===6)h=Math.min(h,Math.abs(x)/4);if(h>0&&x+h!==x&&x-h!==x&&valid(x+h)&&valid(x-h)){const approx=(fn(x+h)-fn(x-h))/(2*h);line('Central difference = '+approx.toPrecision(10));line('Absolute difference = '+Math.abs(approx-d).toExponential(4))}else line('Numerical comparison unavailable near domain boundary.');const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 260');svg.style.width='100%';svg.setAttribute('role','img');svg.setAttribute('aria-label','Function and derivative graph with tangent');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [key,val] of Object.entries(attrs))z.setAttribute(key,val);svg.append(z);return z},span=1.5,pts=Array.from({length:301},(_,i)=>x-span+2*span*i/300),Y=Math.max(1,Math.abs(y),Math.abs(d),...pts.flatMap(z=>[fn(z),df(z)]).filter(Number.isFinite).map(Math.abs)),X=z=>160+(z-x)*140/span,V=z=>130-z*110/Y;el('line',{x1:20,y1:130,x2:300,y2:130,stroke:'#64748b'});el('line',{x1:160,y1:10,x2:160,y2:250,stroke:'#64748b','stroke-dasharray':'4 3'});for(const [fun,color] of [[fn,'#2563eb'],[df,'#9333ea']]){let p=[];const flush=()=>{if(p.length>1)el('polyline',{points:p.join(' '),fill:'none',stroke:color,'stroke-width':2});p=[]};let last=null;for(const z of pts){const v=fun(z);if(!Number.isFinite(v)||(k===6&&last!==null&&last*z<0)){flush();last=z;if(!Number.isFinite(v))continue}p.push(X(z)+','+V(v));last=z}flush()}const dx=Math.min(span,Math.max(0,Y-Math.abs(y))/Math.max(1,Math.abs(d)));el('line',{x1:X(x-dx),y1:V(y-d*dx),x2:X(x+dx),y2:V(y+d*dx),stroke:'#16a34a','stroke-width':2});el('circle',{cx:160,cy:V(y),r:4,fill:'#dc2626'});out.append(svg);line('Blue: function; purple: derivative; green: tangent. Numerical comparison is approximate.')}mode.onchange=draw;root.onchange=draw;$('simCalculate').onclick=draw;draw()}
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
w.SkillUpClass12ExpLog={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
