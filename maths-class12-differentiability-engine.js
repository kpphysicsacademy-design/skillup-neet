/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-differentiability","title":"Differentiability","chapter":"Continuity and Differentiability","cards":[["First principles","The derivative is the finite two-sided limit of [f(c+h)−f(c)]/h as h approaches zero. Secant slopes approach the tangent slope."],["One-sided derivatives","Differentiability requires continuity and equal finite left and right derivatives. Corners have unequal finite slopes; cusps have opposite infinite slopes; vertical tangents have matching infinite slopes, not finite derivatives."],["Piecewise parameters","At a boundary, first match function values, then match slopes. For ax+b and px+q at c, require a=p and ac+b=pc+q."]]}];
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
function build(id){if(id!=="class12-differentiability")throw Error('Unknown topic');return [{"q":"Find the derivative of x² at x=2.","o":["4","2","5","-4"],"a":0,"why":"The difference quotient is 2x+h."},{"q":"For f(x)=x², c=2 and h=1, find the secant slope.","o":["4","5","3","2"],"a":1,"why":"Expand (c+h)²−c² and divide by h."},{"q":"Classify f(x)=|x−2| at x=2.","o":["Jump discontinuity","Differentiable","Continuous corner","Vertical tangent"],"a":2,"why":"Left slope −1 and right slope +1 differ."},{"q":"Find k for differentiability of k(x−2) on the left and 3(x−2) on the right, with value 0 at the boundary.","o":["0","−3","4","3"],"a":3,"why":"Match the two slopes."},{"q":"Classify f(x)=|x−2|^(2/3) at x=2.","o":["Cusp","Corner with finite slopes","Jump","Finite derivative"],"a":0,"why":"One-sided slopes approach opposite infinities."},{"q":"Classify f(x)=∛(x−2) at x=2.","o":["Finite derivative zero","Vertical tangent","Jump","Corner"],"a":1,"why":"Both one-sided slopes approach positive infinity."},{"q":"Find the derivative of x² at x=3.","o":["3","7","6","-6"],"a":2,"why":"The difference quotient is 2x+h."},{"q":"For f(x)=x², c=3 and h=1, find the secant slope.","o":["6","5","3","7"],"a":3,"why":"Expand (c+h)²−c² and divide by h."},{"q":"Classify f(x)=|x−3| at x=3.","o":["Continuous corner","Jump discontinuity","Differentiable","Vertical tangent"],"a":0,"why":"Left slope −1 and right slope +1 differ."},{"q":"Find k for differentiability of k(x−3) on the left and 3(x−3) on the right, with value 0 at the boundary.","o":["0","3","−3","4"],"a":1,"why":"Match the two slopes."},{"q":"Classify f(x)=|x−3|^(2/3) at x=3.","o":["Corner with finite slopes","Jump","Cusp","Finite derivative"],"a":2,"why":"One-sided slopes approach opposite infinities."},{"q":"Classify f(x)=∛(x−3) at x=3.","o":["Finite derivative zero","Jump","Corner","Vertical tangent"],"a":3,"why":"Both one-sided slopes approach positive infinity."},{"q":"Find the derivative of x² at x=4.","o":["8","4","9","-8"],"a":0,"why":"The difference quotient is 2x+h."},{"q":"For f(x)=x², c=4 and h=1, find the secant slope.","o":["8","9","7","4"],"a":1,"why":"Expand (c+h)²−c² and divide by h."},{"q":"Classify f(x)=|x−4| at x=4.","o":["Jump discontinuity","Differentiable","Continuous corner","Vertical tangent"],"a":2,"why":"Left slope −1 and right slope +1 differ."},{"q":"Find k for differentiability of k(x−4) on the left and 3(x−4) on the right, with value 0 at the boundary.","o":["0","−3","4","3"],"a":3,"why":"Match the two slopes."},{"q":"Classify f(x)=|x−4|^(2/3) at x=4.","o":["Cusp","Corner with finite slopes","Jump","Finite derivative"],"a":0,"why":"One-sided slopes approach opposite infinities."},{"q":"Classify f(x)=∛(x−4) at x=4.","o":["Finite derivative zero","Vertical tangent","Jump","Corner"],"a":1,"why":"Both one-sided slopes approach positive infinity."},{"q":"Find the derivative of x² at x=5.","o":["5","11","10","-10"],"a":2,"why":"The difference quotient is 2x+h."},{"q":"For f(x)=x², c=5 and h=1, find the secant slope.","o":["10","9","5","11"],"a":3,"why":"Expand (c+h)²−c² and divide by h."},{"q":"Classify f(x)=|x−5| at x=5.","o":["Continuous corner","Jump discontinuity","Differentiable","Vertical tangent"],"a":0,"why":"Left slope −1 and right slope +1 differ."},{"q":"Find k for differentiability of k(x−5) on the left and 3(x−5) on the right, with value 0 at the boundary.","o":["0","3","−3","4"],"a":1,"why":"Match the two slopes."},{"q":"Classify f(x)=|x−5|^(2/3) at x=5.","o":["Corner with finite slopes","Jump","Cusp","Finite derivative"],"a":2,"why":"One-sided slopes approach opposite infinities."},{"q":"Classify f(x)=∛(x−5) at x=5.","o":["Finite derivative zero","Jump","Corner","Vertical tangent"],"a":3,"why":"Both one-sided slopes approach positive infinity."},{"q":"Find the derivative of x² at x=6.","o":["12","6","13","-12"],"a":0,"why":"The difference quotient is 2x+h."},{"q":"For f(x)=x², c=6 and h=1, find the secant slope.","o":["12","13","11","6"],"a":1,"why":"Expand (c+h)²−c² and divide by h."},{"q":"Classify f(x)=|x−6| at x=6.","o":["Jump discontinuity","Differentiable","Continuous corner","Vertical tangent"],"a":2,"why":"Left slope −1 and right slope +1 differ."},{"q":"Find k for differentiability of k(x−6) on the left and 3(x−6) on the right, with value 0 at the boundary.","o":["0","−3","4","3"],"a":3,"why":"Match the two slopes."},{"q":"Classify f(x)=|x−6|^(2/3) at x=6.","o":["Cusp","Corner with finite slopes","Jump","Finite derivative"],"a":0,"why":"One-sided slopes approach opposite infinities."},{"q":"Classify f(x)=∛(x−6) at x=6.","o":["Finite derivative zero","Vertical tangent","Jump","Corner"],"a":1,"why":"Both one-sided slopes approach positive infinity."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Quadratic first principles','Piecewise linear','Corner','Cusp','Vertical tangent','Solve slope and intercept'].forEach((v,i)=>{const o=document.createElement('option');o.value=i;o.textContent=v;mode.append(o)});const fields=[];for(const [name,v,min,max] of [['Point c',1,-10,10],['Left slope / quadratic coefficient',2,-10,10],['Left intercept / linear coefficient',1,-10,10],['Right slope',1,-10,10],['Right intercept',2,-10,10],['Boundary value',3,-100,100],['Signed h numerator',1,-10,10],['h denominator',4,1,100]]){const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step=1;i.min=min;i.max=max;i.value=v;l.append(i);root.append(l);fields.push(i)}const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t}return a},fmt=(a,b=1n)=>{if(b<0n){a=-a;b=-b}const g=gcd(a,b);return b/g===1n?String(a/g):a/g+'/'+b/g};function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};if(!fields.every(f=>/^-?\\d+$/.test(f.value)&&Number(f.value)>=Number(f.min)&&Number(f.value)<=Number(f.max))||fields[6].value==='0'){line('Enter integers within the displayed ranges; h must be nonzero.');return}const [c,a,b,p,q,v,H,D]=fields.map(f=>BigInt(f.value)),k=Number(mode.value),h=Number(H)/Number(D),cc=Number(c),aa=Number(a),bb=Number(b),pp=Number(p),qq=Number(q),vv=Number(v);let fn,fc,der=null,kind; if(k===0){fn=x=>aa*x*x+bb*x;fc=fn(cc);const slope=2n*a*c+b,num=slope*D+a*H;der=Number(slope);kind='Differentiable';line('f(c) = '+(a*c*c+b*c));line('Difference quotient = 2ac+b+ah = '+fmt(num,D));line('Left and right derivative = '+slope);line('Exact secant minus derivative = '+fmt(a*H,D));}else if(k===1||k===5){const ls=k===5?p:a,li=k===5?q:b,L=ls*c+li,R=p*c+q,V=k===5?R:v;fn=x=>x<cc?Number(ls)*x+Number(li):x>cc?pp*x+qq:Number(V);fc=Number(V);const continuous=L===R&&R===V;kind=!continuous?'Not continuous; not differentiable':ls!==p?'Corner; not differentiable':'Differentiable';if(continuous&&ls===p)der=Number(ls);if(k===5)line('Required left slope = '+p+'; intercept = '+q+'; boundary value = '+R);line('Left limit = '+L+'; right limit = '+R+'; f(c) = '+V);line('Exact continuity check: '+continuous);if(continuous)line('Left derivative = '+ls+'; right derivative = '+p);else line('Finite two-sided derivative cannot exist.');const m=H<0n?ls:p,z=H<0n?L:R;line('Exact secant slope = '+fmt((z-V)*D+m*H,H));}else{fc=0;fn=k===2?x=>Math.abs(x-cc):k===3?x=>Math.pow(Math.abs(x-cc),2/3):x=>Math.cbrt(x-cc);kind=k===2?'Corner':k===3?'Cusp':'Vertical tangent';line('Continuous at c; no finite derivative.');line(k===2?'Left derivative −1; right derivative +1':k===3?'Left slope −∞; right slope +∞':'Both one-sided slopes +∞');if(k===2)line('Exact secant slope = '+(H<0n?-1:1));}line('Classification: '+kind);const fq=fn(cc+h),sec=(fq-fc)/h;line('h = '+fmt(H,D)+'; numerical secant slope = '+sec.toPrecision(8));const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 260');svg.style.width='100%';svg.setAttribute('role','img');svg.setAttribute('aria-label','Function, secant and tangent graph');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [key,val] of Object.entries(attrs))z.setAttribute(key,val);svg.append(z);return z},span=Math.max(4,Math.abs(h)*1.2),pts=Array.from({length:201},(_,i)=>{const x=cc-span+2*span*i/200;return [x,fn(x)]}),Y=Math.max(1,...pts.map(p=>Math.abs(p[1]-fc)),Math.abs(fq-fc)),X=x=>160+(x-cc)*140/span,yy=y=>130-(y-fc)*110/Y;el('line',{x1:160,y1:8,x2:160,y2:252,stroke:'#64748b','stroke-dasharray':'4 3'});const path=(ps,color)=>el('polyline',{points:ps.map(([x,y])=>X(x)+','+yy(y)).join(' '),fill:'none',stroke:color,'stroke-width':2});if(k===1||k===5){path(pts.filter(p=>p[0]<cc),'#2563eb');path(pts.filter(p=>p[0]>cc),'#2563eb')}else path(pts,'#2563eb');path([[cc,fc],[cc+h,fq]],'#dc2626');if(der!==null){const dx=Math.min(span, Y/Math.max(1,Math.abs(der)));path([[cc-dx,fc-der*dx],[cc+dx,fc+der*dx]],'#16a34a')}else if(k===4)el('line',{x1:160,y1:20,x2:160,y2:240,stroke:'#16a34a','stroke-width':2});for(const [x,y] of [[cc,fc],[cc+h,fq]])el('circle',{cx:X(x),cy:yy(y),r:4,fill:'#dc2626'});out.append(svg);line('Blue: function; red: secant; green: tangent when available. Graph is numerical; integer/rational calculations above are exact where indicated.')}mode.onchange=draw;root.onchange=draw;$('simCalculate').onclick=draw;draw()}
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
w.SkillUpClass12Differentiability={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
