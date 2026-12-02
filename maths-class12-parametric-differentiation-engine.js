/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-parametric-differentiation","title":"Parametric Differentiation","chapter":"Continuity and Differentiability","cards":[["Parametric derivatives","If x=X(t), y=Y(t), then dy/dx=Y′(t)/X′(t) when X′(t)≠0."],["Tangent classification","Horizontal: Y′=0 and X′≠0. Vertical: X′=0 and Y′≠0. If both vanish, investigate limiting slopes separately."],["Standard curves","Circle: x=r cos t, y=r sin t. Ellipse: x=a cos t, y=b sin t. Cycloid: x=r(t−sin t), y=r(1−cos t). Angles are in radians."]]}];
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
function build(id){if(id!=="class12-parametric-differentiation")throw Error('Unknown topic');return [{"q":"For x=2t, y=t², find dy/dx.","o":["2t/2","2t","t²/2","2t"],"a":0,"why":"Divide dy/dt by dx/dt."},{"q":"For x=t², y=2t, find dy/dx at t=1.","o":["2","2/2","4","0"],"a":1,"why":"The velocity components are 2 and 2."},{"q":"For x=2 cos t, y=2 sin t, find the tangent at t=0.","o":["Horizontal","Stationary parameter point","Vertical","Slope 1"],"a":2,"why":"dx/dt=0 and dy/dt is nonzero."},{"q":"For x=2 cos t, y=sin t, find dy/dx.","o":["cot(t)/2","−tan(t)/2","−2 cot(t)","−cot(t)/2"],"a":3,"why":"Divide cos t by −2 sin t."},{"q":"For cycloid x=2(t−sin t), y=2(1−cos t), find dx/dt.","o":["2(1−cos t)","2 sin t","2 cos t","2(1+cos t)"],"a":0,"why":"Differentiate with respect to t."},{"q":"For x=2t², y=t³, classify the velocity at t=0.","o":["Only dx/dt zero","Both components zero","Only dy/dt zero","Both components nonzero"],"a":1,"why":"Both derivatives vanish; further tangent analysis is needed."},{"q":"For x=3t, y=t², find dy/dx.","o":["2t","t²/3","2t/3","3t"],"a":2,"why":"Divide dy/dt by dx/dt."},{"q":"For x=t², y=3t, find dy/dx at t=1.","o":["3","6","0","3/2"],"a":3,"why":"The velocity components are 2 and 3."},{"q":"For x=3 cos t, y=3 sin t, find the tangent at t=0.","o":["Vertical","Horizontal","Stationary parameter point","Slope 1"],"a":0,"why":"dx/dt=0 and dy/dt is nonzero."},{"q":"For x=3 cos t, y=sin t, find dy/dx.","o":["cot(t)/3","−cot(t)/3","−tan(t)/3","−3 cot(t)"],"a":1,"why":"Divide cos t by −3 sin t."},{"q":"For cycloid x=3(t−sin t), y=3(1−cos t), find dx/dt.","o":["3 sin t","3 cos t","3(1−cos t)","3(1+cos t)"],"a":2,"why":"Differentiate with respect to t."},{"q":"For x=3t², y=t³, classify the velocity at t=0.","o":["Only dx/dt zero","Only dy/dt zero","Both components nonzero","Both components zero"],"a":3,"why":"Both derivatives vanish; further tangent analysis is needed."},{"q":"For x=4t, y=t², find dy/dx.","o":["2t/4","2t","t²/4","4t"],"a":0,"why":"Divide dy/dt by dx/dt."},{"q":"For x=t², y=4t, find dy/dx at t=1.","o":["4","4/2","8","0"],"a":1,"why":"The velocity components are 2 and 4."},{"q":"For x=4 cos t, y=4 sin t, find the tangent at t=0.","o":["Horizontal","Stationary parameter point","Vertical","Slope 1"],"a":2,"why":"dx/dt=0 and dy/dt is nonzero."},{"q":"For x=4 cos t, y=sin t, find dy/dx.","o":["cot(t)/4","−tan(t)/4","−4 cot(t)","−cot(t)/4"],"a":3,"why":"Divide cos t by −4 sin t."},{"q":"For cycloid x=4(t−sin t), y=4(1−cos t), find dx/dt.","o":["4(1−cos t)","4 sin t","4 cos t","4(1+cos t)"],"a":0,"why":"Differentiate with respect to t."},{"q":"For x=4t², y=t³, classify the velocity at t=0.","o":["Only dx/dt zero","Both components zero","Only dy/dt zero","Both components nonzero"],"a":1,"why":"Both derivatives vanish; further tangent analysis is needed."},{"q":"For x=5t, y=t², find dy/dx.","o":["2t","t²/5","2t/5","5t"],"a":2,"why":"Divide dy/dt by dx/dt."},{"q":"For x=t², y=5t, find dy/dx at t=1.","o":["5","10","0","5/2"],"a":3,"why":"The velocity components are 2 and 5."},{"q":"For x=5 cos t, y=5 sin t, find the tangent at t=0.","o":["Vertical","Horizontal","Stationary parameter point","Slope 1"],"a":0,"why":"dx/dt=0 and dy/dt is nonzero."},{"q":"For x=5 cos t, y=sin t, find dy/dx.","o":["cot(t)/5","−cot(t)/5","−tan(t)/5","−5 cot(t)"],"a":1,"why":"Divide cos t by −5 sin t."},{"q":"For cycloid x=5(t−sin t), y=5(1−cos t), find dx/dt.","o":["5 sin t","5 cos t","5(1−cos t)","5(1+cos t)"],"a":2,"why":"Differentiate with respect to t."},{"q":"For x=5t², y=t³, classify the velocity at t=0.","o":["Only dx/dt zero","Only dy/dt zero","Both components nonzero","Both components zero"],"a":3,"why":"Both derivatives vanish; further tangent analysis is needed."},{"q":"For x=6t, y=t², find dy/dx.","o":["2t/6","2t","t²/6","6t"],"a":0,"why":"Divide dy/dt by dx/dt."},{"q":"For x=t², y=6t, find dy/dx at t=1.","o":["6","6/2","12","0"],"a":1,"why":"The velocity components are 2 and 6."},{"q":"For x=6 cos t, y=6 sin t, find the tangent at t=0.","o":["Horizontal","Stationary parameter point","Vertical","Slope 1"],"a":2,"why":"dx/dt=0 and dy/dt is nonzero."},{"q":"For x=6 cos t, y=sin t, find dy/dx.","o":["cot(t)/6","−tan(t)/6","−6 cot(t)","−cot(t)/6"],"a":3,"why":"Divide cos t by −6 sin t."},{"q":"For cycloid x=6(t−sin t), y=6(1−cos t), find dx/dt.","o":["6(1−cos t)","6 sin t","6 cos t","6(1+cos t)"],"a":0,"why":"Differentiate with respect to t."},{"q":"For x=6t², y=t³, classify the velocity at t=0.","o":["Only dx/dt zero","Both components zero","Only dy/dt zero","Both components nonzero"],"a":1,"why":"Both derivatives vanish; further tangent analysis is needed."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Polynomial parabola','Polynomial cusp','Circle','Ellipse','Cycloid'].forEach((v,i)=>{const o=document.createElement('option');o.value=i;o.textContent=v;mode.append(o)});const fields=[];for(const [name,v,min,max] of [['Coefficient a',2,1,10],['Coefficient b',3,1,10],['Parameter numerator',1,-20,20],['Parameter denominator',2,1,20]]){const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.min=min;i.max=max;i.step=1;i.value=v;l.append(i);root.append(l);fields.push(i)}const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){const z=a%b;a=b;b=z}return a},fmt=(a,b)=>{if(b<0n){a=-a;b=-b}const g=gcd(a,b);return b/g===1n?String(a/g):a/g+'/'+b/g};function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};if(!fields.every(f=>/^-?\\d+$/.test(f.value)&&Number(f.value)>=Number(f.min)&&Number(f.value)<=Number(f.max))){line('Enter integers within the displayed ranges.');return}const [A,B,P,Q]=fields.map(f=>BigInt(f.value)),a=Number(A),b=Number(B),k=Number(mode.value),t=Number(P)/Number(Q),r=k===2?a:b;const curve=z=>k===0?[a*z,b*z*z]:k===1?[a*z*z,b*z*z*z]:k===4?[a*(z-Math.sin(z)),a*(1-Math.cos(z))]:[a*Math.cos(z),r*Math.sin(z)],vel=z=>k===0?[a,2*b*z]:k===1?[2*a*z,3*b*z*z]:k===4?[a*(1-Math.cos(z)),a*Math.sin(z)]:[-a*Math.sin(z),r*Math.cos(z)];const [x,y]=curve(t),[dx,dy]=vel(t),names=['x=at, y=bt²','x=at², y=bt³','x=a cos t, y=a sin t','x=a cos t, y=b sin t','x=a(t−sin t), y=a(1−cos t)'],forms=['dx/dt=a; dy/dt=2bt','dx/dt=2at; dy/dt=3bt²','dx/dt=−a sin t; dy/dt=a cos t','dx/dt=−a sin t; dy/dt=b cos t','dx/dt=a(1−cos t); dy/dt=a sin t'];line(names[k]);line('t = '+fmt(P,Q)+' radians for trigonometric modes');line('Point = ('+x.toPrecision(8)+', '+y.toPrecision(8)+')');line(forms[k]);line('dx/dt = '+dx.toPrecision(9)+'; dy/dt = '+dy.toPrecision(9));const zeroX=k<2?dx===0:Math.abs(dx)<1e-12,zeroY=k<2?dy===0:Math.abs(dy)<1e-12;line(zeroX&&zeroY?'Stationary parameter point: both derivatives vanish; investigate limiting tangent.':zeroX?'Vertical tangent':zeroY?'Horizontal tangent':'Regular tangent');if(!zeroX)line('dy/dx = (dy/dt)/(dx/dt) = '+(dy/dx).toPrecision(10));if(k<2){const xn=k===0?A*Q*Q:2n*A*P*Q,yn=k===0?2n*B*P*Q:3n*B*P*P,den=Q*Q;line('Exact velocity = ('+fmt(xn,den)+', '+fmt(yn,den)+')');if(xn!==0n){const independentN=k===0?2n*B*P:3n*B*P,independentD=k===0?A*Q:2n*A*Q;line('Exact slope = '+fmt(yn,xn));line('Independent simplified derivative = '+fmt(independentN,independentD));line('BigInt cross-product agreement: '+(yn*independentD===xn*independentN))}else if(k===1&&P===0n)line('Limiting slope 3bt/(2a) approaches zero: horizontal cusp tangent.')}else{const h=1e-5,[xp,yp]=curve(t+h),[xm,ym]=curve(t-h),nx=(xp-xm)/(2*h),ny=(yp-ym)/(2*h);line('Numerical velocity = ('+nx.toPrecision(8)+', '+ny.toPrecision(8)+')');line('Velocity error = '+Math.hypot(nx-dx,ny-dy).toExponential(4));if(!zeroX&&Math.abs(nx)>1e-12)line('Numerical slope = '+(ny/nx).toPrecision(8))}const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 280');svg.style.width='100%';svg.setAttribute('role','img');svg.setAttribute('aria-label','Parametric curve and tangent');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [key,val] of Object.entries(attrs))z.setAttribute(key,val);svg.append(z);return z},span=k<2?2:Math.PI,pts=Array.from({length:401},(_,i)=>curve(t-span+2*span*i/400)),S=Math.max(1,...pts.map(p=>Math.max(Math.abs(p[0]-x),Math.abs(p[1]-y)))),X=z=>160+(z-x)*125/S,Y=z=>140-(z-y)*125/S;el('polyline',{points:pts.map(p=>X(p[0])+','+Y(p[1])).join(' '),fill:'none',stroke:'#2563eb','stroke-width':2.5});if(!zeroX||!zeroY){const m=Math.hypot(dx,dy),l=S/3;el('line',{x1:X(x-l*dx/m),y1:Y(y-l*dy/m),x2:X(x+l*dx/m),y2:Y(y+l*dy/m),stroke:'#16a34a','stroke-width':2.5})}el('circle',{cx:160,cy:140,r:5,fill:'#dc2626'});out.append(svg);line('Blue: parametric curve; green: regular tangent; red: selected point. Graph is locally scaled.')}mode.onchange=draw;root.onchange=draw;$('simCalculate').onclick=draw;draw()}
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
w.SkillUpClass12Parametric={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
