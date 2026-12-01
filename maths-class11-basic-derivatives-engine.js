/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-basic-derivatives","title":"Basic Derivatives","chapter":"Limits and Derivatives","cards":[["Elementary rules","Constants differentiate to zero. The power rule is (xⁿ)'=nxⁿ⁻¹. Differentiate sums and differences term by term; constant factors remain."],["Product, quotient and chain","(uv)'=u'v+uv'; (u/v)'=(u'v−uv')/v² for v≠0; (f(g(x)))'=f'(g(x))g'(x)."],["Trigonometric derivatives","In radians, (sin x)'=cos x, (cos x)'=−sin x, (tan x)'=sec²x where defined. The derivative is the tangent slope."]]}];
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
function build(id){if(id!=="class11-basic-derivatives")throw Error('Unknown topic');return [{"q":"Find the derivative of constant 1.","o":["1","0","2","3"],"a":1,"why":"Constant rule."},{"q":"Find the derivative of x^3 at x=2.","o":["13","14","12","15"],"a":2,"why":"Apply the power rule."},{"q":"Find the derivative of 1x²+x at x=2.","o":["6","7","8","5"],"a":3,"why":"Differentiate each term."},{"q":"Find the derivative of 1x²−x at x=2.","o":["3","4","5","6"],"a":0,"why":"Apply the difference rule."},{"q":"Find the derivative of 1 sin x at x=0.","o":["2","1","3","4"],"a":1,"why":"Constant multiple and cosine at zero."},{"q":"Find the derivative of x(x+1) at x=2.","o":["6","7","5","8"],"a":2,"why":"Product rule gives 2x+k."},{"q":"Find the derivative of x/(x+1) at x=0.","o":["2","3","4","1"],"a":3,"why":"Quotient rule gives k/(x+k)²."},{"q":"Find the derivative of (1x+1)² at x=1.","o":["4","5","6","7"],"a":0,"why":"Chain rule: multiply outer and inner derivatives."},{"q":"Find the derivative of sin(1x) at x=0.","o":["2","1","3","4"],"a":1,"why":"Chain rule gives k cos(kx)."},{"q":"Find the derivative of cos(1x) at x=π/(2×1).","o":["0","1","-1","2"],"a":2,"why":"Derivative is −k sin(kx)."},{"q":"Find the derivative of constant 2.","o":["1","2","0","3"],"a":2,"why":"Constant rule."},{"q":"Find the derivative of x^4 at x=2.","o":["33","34","35","32"],"a":3,"why":"Apply the power rule."},{"q":"Find the derivative of 2x²+x at x=2.","o":["9","10","11","12"],"a":0,"why":"Differentiate each term."},{"q":"Find the derivative of 2x²−x at x=2.","o":["8","7","9","10"],"a":1,"why":"Apply the difference rule."},{"q":"Find the derivative of 2 sin x at x=0.","o":["3","4","2","5"],"a":2,"why":"Constant multiple and cosine at zero."},{"q":"Find the derivative of x(x+2) at x=2.","o":["7","8","9","6"],"a":3,"why":"Product rule gives 2x+k."},{"q":"Find the derivative of x/(x+2) at x=0.","o":["1/2","1.5","2.5","3.5"],"a":0,"why":"Quotient rule gives k/(x+k)²."},{"q":"Find the derivative of (2x+1)² at x=1.","o":["13","12","14","15"],"a":1,"why":"Chain rule: multiply outer and inner derivatives."},{"q":"Find the derivative of sin(2x) at x=0.","o":["3","4","2","5"],"a":2,"why":"Chain rule gives k cos(kx)."},{"q":"Find the derivative of cos(2x) at x=π/(2×2).","o":["-1","0","1","-2"],"a":3,"why":"Derivative is −k sin(kx)."},{"q":"Find the derivative of constant 3.","o":["1","2","3","0"],"a":3,"why":"Constant rule."},{"q":"Find the derivative of x^5 at x=2.","o":["80","81","82","83"],"a":0,"why":"Apply the power rule."},{"q":"Find the derivative of 3x²+x at x=2.","o":["14","13","15","16"],"a":1,"why":"Differentiate each term."},{"q":"Find the derivative of 3x²−x at x=2.","o":["12","13","11","14"],"a":2,"why":"Apply the difference rule."},{"q":"Find the derivative of 3 sin x at x=0.","o":["4","5","6","3"],"a":3,"why":"Constant multiple and cosine at zero."},{"q":"Find the derivative of x(x+3) at x=2.","o":["7","8","9","10"],"a":0,"why":"Product rule gives 2x+k."},{"q":"Find the derivative of x/(x+3) at x=0.","o":["1.3333333333333333","1/3","2.3333333333333335","3.3333333333333335"],"a":1,"why":"Quotient rule gives k/(x+k)²."},{"q":"Find the derivative of (3x+1)² at x=1.","o":["25","26","24","27"],"a":2,"why":"Chain rule: multiply outer and inner derivatives."},{"q":"Find the derivative of sin(3x) at x=0.","o":["4","5","6","3"],"a":3,"why":"Chain rule gives k cos(kx)."},{"q":"Find the derivative of cos(3x) at x=π/(2×3).","o":["-3","-2","-1","0"],"a":0,"why":"Derivative is −k sin(kx)."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();const names=['Constant','Power','Sum','Difference','Constant multiple','Product','Quotient','Chain','Polynomial','Sine','Cosine','Tangent'];names.forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});for(const [name,value,min,max,step] of [['Point x',1,-4,4,.1],['Coefficient k',2,1,5,1],['Power n',3,1,5,1]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.min=min;input.max=max;input.step=step;input.value=value;label.append(input);root.append(label)}const inputs=[...root.querySelectorAll('input')],fmt=v=>Number(v.toPrecision(7)).toString();function calculate(){out.replaceChildren();const [x,k,n]=inputs.map(x=>Number(x.value)),m=Number(modes.value),add=s=>{const q=document.createElement('p');q.textContent=s;q.style.overflowWrap='anywhere';out.append(q)};if(inputs.some(x=>!x.value.trim())||!Number.isFinite(x)||Math.abs(x)>4||!Number.isInteger(k)||k<1||k>5||!Number.isInteger(n)||n<1||n>5){add('Enter values within indicated ranges.');return}const f=[t=>k,t=>t**n,t=>k*t*t+t,t=>k*t*t-t,t=>k*Math.sin(t),t=>t*(t+k),t=>t/(t*t+k),t=>(k*t+1)**n,t=>k*t**3+2*t*t-t+1,t=>Math.sin(k*t),t=>Math.cos(k*t),t=>Math.tan(t)][m],d=[t=>0,t=>n*t**(n-1),t=>2*k*t+1,t=>2*k*t-1,t=>k*Math.cos(t),t=>2*t+k,t=>(k-t*t)/(t*t+k)**2,t=>n*k*(k*t+1)**(n-1),t=>3*k*t*t+4*t-1,t=>k*Math.cos(k*t),t=>-k*Math.sin(k*t),t=>1/Math.cos(t)**2][m],expr=['k','xⁿ','kx²+x','kx²−x','k sin x','x(x+k)','x/(x²+k)','(kx+1)ⁿ','kx³+2x²−x+1','sin(kx)','cos(kx)','tan x'][m],der=['0','nxⁿ⁻¹','2kx+1','2kx−1','k cos x','(x+k)+x = 2x+k','[(x²+k)−2x²]/(x²+k)² = (k−x²)/(x²+k)²','n(kx+1)ⁿ⁻¹ × k','3kx²+4x−1','k cos(kx)','−k sin(kx)','sec² x'][m];if(m===11&&Math.abs(Math.cos(x))<1e-9){add('Tangent undefined at this point.');return}const y=f(x),D=d(x);add('f(x) = '+expr+'; k = '+k+'; n = '+n);add('Rule: '+names[m]);add('Differentiate: f′(x) = '+der);add('Substitute x = '+x+'; f(x) = '+fmt(y)+'; f′(x) = '+fmt(D));add('Tangent: y = '+fmt(y)+' + ('+fmt(D)+')(x − '+x+')');const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 300');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Function derivative and tangent graph');const el=(tag,attrs)=>{const q=document.createElementNS(ns,tag);for(const [key,v] of Object.entries(attrs))q.setAttribute(key,v);svg.append(q);return q},span=2,range=Math.max(2,Math.abs(y),Math.abs(D),Math.abs(f(x-span)),Math.abs(f(x+span)),Math.abs(d(x-span)),Math.abs(d(x+span)),Math.abs(y)+2*Math.abs(D))*1.1,X=t=>170+145*(t-x)/span,Y=t=>150-120*t/range;const defs=el('defs',{}),clip=document.createElementNS(ns,'clipPath');clip.setAttribute('id','basicDerivativeClip');const rect=document.createElementNS(ns,'rect');for(const [key,v] of Object.entries({x:20,y:20,width:300,height:260}))rect.setAttribute(key,v);clip.append(rect);defs.append(clip);for(let i=-4;i<=4;i++){el('line',{x1:X(x+i*span/4),x2:X(x+i*span/4),y1:20,y2:280,stroke:'#94a3b8','stroke-opacity':.25});el('line',{x1:20,x2:320,y1:Y(i*range/4),y2:Y(i*range/4),stroke:'#94a3b8','stroke-opacity':.25})}for(const [fn,color] of [[f,'#2563eb'],[d,'#16a34a']]){let path='',prev=null;for(let i=0;i<=300;i++){const t=x-span+2*span*i/300,w=fn(t);if(!Number.isFinite(w)||Math.abs(w)>range*10){prev=null;continue}path+=(prev===null||(m===11&&Math.cos(prev)*Math.cos(t)<0)?'M':'L')+X(t)+' '+Y(w)+' ';prev=t}el('path',{d:path,fill:'none',stroke:color,'stroke-width':2,'clip-path':'url(#basicDerivativeClip)'})}el('line',{x1:X(x-span),x2:X(x+span),y1:Y(y-D*span),y2:Y(y+D*span),stroke:'#9333ea','stroke-width':2,'stroke-dasharray':'5 3','clip-path':'url(#basicDerivativeClip)'});for(const [w,color] of [[y,'#2563eb'],[D,'#16a34a']])el('circle',{cx:X(x),cy:Y(w),r:4,fill:color});out.append(svg);add('Blue: f(x); green: f′(x); purple dashed: tangent. Angles in radians.');}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11BasicDerivatives={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
