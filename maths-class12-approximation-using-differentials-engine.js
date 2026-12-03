/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-approximation-using-differentials","title":"Approximation Using Differentials","chapter":"Applications of Derivatives","cards":[["Differentials and linear approximation","For differentiable f, dy=f′(a)dx. Estimate f(a+h)≈f(a)+f′(a)h for small h."],["Roots and trigonometry","For square roots use f′(a)=1/(2√a); for cube roots use 1/(3∛a²) at nonzero a. For sin and cos use radians and derivatives cos and −sin."],["Error measures","Absolute error=|exact−approximate|. Relative error=absolute error/|exact|; percentage error=100×relative error. Relative and percentage errors are undefined when exact=0."]]}];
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
function build(id){if(id!=="class12-approximation-using-differentials")throw Error('Unknown topic');return [{"q":"For y=x² at x=2, dx=0.1, find dy.","o":["0.40","0.20","1.00","0.41"],"a":0,"why":"dy=2x dx."},{"q":"Use linear approximation to estimate √4.4.","o":["2.20","2.10","1.90","2.01"],"a":1,"why":"At a=4, add h/(2√a)=0.1."},{"q":"Use linear approximation to estimate ∛9.2.","o":["2.30","1.90","2.10","2.01"],"a":2,"why":"At a=8, add h/(3∛a²)=0.1."},{"q":"Linear approximation of sin(2/100) near zero (radians)?","o":["0","1","-0.02","0.02"],"a":3,"why":"sin 0=0 and cos 0=1."},{"q":"Exact value 20, approximate value 19. Find absolute error.","o":["1","0","2","10"],"a":0,"why":"Take the absolute difference."},{"q":"Exact value 100, approximate value 98. Find percentage error.","o":["0.02%","2%","98%","20%"],"a":1,"why":"Absolute error divided by 100, multiplied by 100%."},{"q":"For y=x² at x=3, dx=0.1, find dy.","o":["0.30","1.50","0.60","0.61"],"a":2,"why":"dy=2x dx."},{"q":"Use linear approximation to estimate √9.6.","o":["3.20","2.90","3.01","3.10"],"a":3,"why":"At a=9, add h/(2√a)=0.1."},{"q":"Use linear approximation to estimate ∛29.7.","o":["3.10","3.30","2.90","3.01"],"a":0,"why":"At a=27, add h/(3∛a²)=0.1."},{"q":"Linear approximation of sin(3/100) near zero (radians)?","o":["0","0.03","1","-0.03"],"a":1,"why":"sin 0=0 and cos 0=1."},{"q":"Exact value 30, approximate value 29. Find absolute error.","o":["0","2","1","10"],"a":2,"why":"Take the absolute difference."},{"q":"Exact value 100, approximate value 97. Find percentage error.","o":["0.03%","97%","30%","3%"],"a":3,"why":"Absolute error divided by 100, multiplied by 100%."},{"q":"For y=x² at x=4, dx=0.1, find dy.","o":["0.80","0.40","2.00","0.81"],"a":0,"why":"dy=2x dx."},{"q":"Use linear approximation to estimate √16.8.","o":["4.20","4.10","3.90","4.01"],"a":1,"why":"At a=16, add h/(2√a)=0.1."},{"q":"Use linear approximation to estimate ∛68.8.","o":["4.30","3.90","4.10","4.01"],"a":2,"why":"At a=64, add h/(3∛a²)=0.1."},{"q":"Linear approximation of sin(4/100) near zero (radians)?","o":["0","1","-0.04","0.04"],"a":3,"why":"sin 0=0 and cos 0=1."},{"q":"Exact value 40, approximate value 39. Find absolute error.","o":["1","0","2","10"],"a":0,"why":"Take the absolute difference."},{"q":"Exact value 100, approximate value 96. Find percentage error.","o":["0.04%","4%","96%","40%"],"a":1,"why":"Absolute error divided by 100, multiplied by 100%."},{"q":"For y=x² at x=5, dx=0.1, find dy.","o":["0.50","2.50","1.00","1.01"],"a":2,"why":"dy=2x dx."},{"q":"Use linear approximation to estimate √26.","o":["5.20","4.90","5.01","5.10"],"a":3,"why":"At a=25, add h/(2√a)=0.1."},{"q":"Use linear approximation to estimate ∛132.5.","o":["5.10","5.30","4.90","5.01"],"a":0,"why":"At a=125, add h/(3∛a²)=0.1."},{"q":"Linear approximation of sin(5/100) near zero (radians)?","o":["0","0.05","1","-0.05"],"a":1,"why":"sin 0=0 and cos 0=1."},{"q":"Exact value 50, approximate value 49. Find absolute error.","o":["0","2","1","10"],"a":2,"why":"Take the absolute difference."},{"q":"Exact value 100, approximate value 95. Find percentage error.","o":["0.05%","95%","50%","5%"],"a":3,"why":"Absolute error divided by 100, multiplied by 100%."},{"q":"For y=x² at x=6, dx=0.1, find dy.","o":["1.20","0.60","3.00","1.21"],"a":0,"why":"dy=2x dx."},{"q":"Use linear approximation to estimate √37.2.","o":["6.20","6.10","5.90","6.01"],"a":1,"why":"At a=36, add h/(2√a)=0.1."},{"q":"Use linear approximation to estimate ∛226.8.","o":["6.30","5.90","6.10","6.01"],"a":2,"why":"At a=216, add h/(3∛a²)=0.1."},{"q":"Linear approximation of sin(6/100) near zero (radians)?","o":["0","1","-0.06","0.06"],"a":3,"why":"sin 0=0 and cos 0=1."},{"q":"Exact value 60, approximate value 59. Find absolute error.","o":["1","0","2","10"],"a":0,"why":"Take the absolute difference."},{"q":"Exact value 100, approximate value 94. Find percentage error.","o":["0.06%","6%","94%","60%"],"a":1,"why":"Absolute error divided by 100, multiplied by 100%."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Square root','Cube root','Sine (radians)','Cosine (radians)','Square'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const m=Number(mode.value);fields=[['Base a',[4,8,0,0,2][m]],['Change h',.1]].map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=v;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const [a,h]=fields.map(i=>Number(i.value)),m=Number(mode.value),x=a+h;if(fields.some(i=>!i.value.trim())||![a,h].every(v=>Number.isFinite(v)&&Math.abs(v)<=10000)||(m===0&&(a<=0||x<0))||(m===1&&a===0)){line('Enter finite values within ±10000. Square-root base must be positive and target nonnegative; cube-root base must be nonzero.');return}const f=[Math.sqrt,Math.cbrt,Math.sin,Math.cos,u=>u*u][m],s=[()=>1/(2*Math.sqrt(a)),()=>1/(3*Math.cbrt(a)**2),()=>Math.cos(a),()=>-Math.sin(a),()=>2*a][m](),base=f(a),dy=s*h,L=u=>base+s*(u-a),approx=L(x),exact=f(x),err=Math.abs(exact-approx),fmt=v=>Number(v.toPrecision(10)).toString();line('Step 1: f′(a) = '+fmt(s)+' using '+['1/(2√a)','1/(3(∛a)²)','cos a','−sin a','2a'][m]);line('Step 2: dy = '+fmt(s)+' × '+fmt(h)+' = '+fmt(dy));line('Step 3: f(a+h) ≈ '+fmt(base)+' + ('+fmt(dy)+') = '+fmt(approx));line('Reference value f('+fmt(x)+') = '+fmt(exact));line('Absolute error = '+fmt(err));line('Relative error = '+(exact===0?'undefined':fmt(err/Math.abs(exact))));line('Percentage error = '+(exact===0?'undefined':fmt(100*err/Math.abs(exact))+'%'));const width=Math.max(Math.abs(h)*1.5,Math.abs(a)*.05,.1),lo=m===0?Math.max(0,Math.min(a,x)-width):Math.min(a,x)-width,hi=Math.max(a,x)+width,pts=Array.from({length:401},(_,i)=>lo+(hi-lo)*i/400),ys=pts.flatMap(u=>[f(u),L(u)]),mn=Math.min(...ys),mx=Math.max(...ys),pad=Math.max((mx-mn)*.1,1e-12),X=u=>20+280*(u-lo)/(hi-lo),Y=v=>160-140*(v-mn+pad)/(mx-mn+2*pad),ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label','Function and tangent approximation graph');function el(tag,attrs){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));svg.append(z)}for(const [fn,color] of [[f,'#2563eb'],[L,'#15803d']])el('polyline',{points:pts.map(u=>X(u)+','+Y(fn(u))).join(' '),fill:'none',stroke:color,'stroke-width':2});el('line',{x1:X(x),y1:Y(exact),x2:X(x),y2:Y(approx),stroke:'#dc2626','stroke-width':2});for(const [u,v,color] of [[a,base,'#111827'],[x,exact,'#2563eb'],[x,approx,'#15803d']])el('circle',{cx:X(u),cy:Y(v),r:3,fill:color});out.append(svg);line('Blue: function; green: tangent; red: absolute error. Reference values use floating-point arithmetic.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12Approximation={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
