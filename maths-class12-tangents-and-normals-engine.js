/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-tangents-and-normals","title":"Tangents and Normals","chapter":"Applications of Derivatives","cards":[["Tangent slope","At (a,f(a)), the tangent slope is f′(a). Its equation is y−f(a)=f′(a)(x−a)."],["Normal slope","The normal is perpendicular to the tangent. For nonzero finite tangent slope m, its slope is −1/m."],["Special tangents","A horizontal tangent has slope zero and vertical normal x=a. A vertical tangent has equation x=a and horizontal normal y=f(a). Parametric curves can be analysed using dx/dt and dy/dt."]]}];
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
function build(id){if(id!=="class12-tangents-and-normals")throw Error('Unknown topic');return [{"q":"Find tangent slope of y=x² at x=1.","o":["2","3","1","-2"],"a":0,"why":"Differentiate: dy/dx=2x."},{"q":"Find normal slope of y=x² at x=1.","o":["1/2","−1/2","2","−2"],"a":1,"why":"Normal slope is the negative reciprocal."},{"q":"Find tangent equation to y=x² at x=1.","o":["y=2x+1","y=−2x+1","y=2x−1","y=3x−1"],"a":2,"why":"Use point-slope form at (1,1)."},{"q":"Find normal equation to y=(x−1)² at its vertex.","o":["y=1","y=0","x=2","x=1"],"a":3,"why":"The tangent is horizontal, so the normal is vertical."},{"q":"Find tangent slope to y=1 sin x at x=0.","o":["1","0","-1","2"],"a":0,"why":"Derivative is 1 cos x."},{"q":"Find tangent equation to x=(y−1)² at (0,1).","o":["y=1","x=0","x=1","y=2"],"a":1,"why":"dx/dy=0 at the vertex; the tangent is vertical."},{"q":"Find tangent slope of y=x² at x=2.","o":["5","3","4","-4"],"a":2,"why":"Differentiate: dy/dx=2x."},{"q":"Find normal slope of y=x² at x=2.","o":["1/4","4","−4","−1/4"],"a":3,"why":"Normal slope is the negative reciprocal."},{"q":"Find tangent equation to y=x² at x=2.","o":["y=4x−4","y=4x+4","y=−4x+4","y=5x−4"],"a":0,"why":"Use point-slope form at (2,4)."},{"q":"Find normal equation to y=(x−2)² at its vertex.","o":["y=2","x=2","y=0","x=3"],"a":1,"why":"The tangent is horizontal, so the normal is vertical."},{"q":"Find tangent slope to y=2 sin x at x=0.","o":["0","-2","2","3"],"a":2,"why":"Derivative is 2 cos x."},{"q":"Find tangent equation to x=(y−2)² at (0,2).","o":["y=2","x=2","y=3","x=0"],"a":3,"why":"dx/dy=0 at the vertex; the tangent is vertical."},{"q":"Find tangent slope of y=x² at x=3.","o":["6","7","5","-6"],"a":0,"why":"Differentiate: dy/dx=2x."},{"q":"Find normal slope of y=x² at x=3.","o":["1/6","−1/6","6","−6"],"a":1,"why":"Normal slope is the negative reciprocal."},{"q":"Find tangent equation to y=x² at x=3.","o":["y=6x+9","y=−6x+9","y=6x−9","y=7x−9"],"a":2,"why":"Use point-slope form at (3,9)."},{"q":"Find normal equation to y=(x−3)² at its vertex.","o":["y=3","y=0","x=4","x=3"],"a":3,"why":"The tangent is horizontal, so the normal is vertical."},{"q":"Find tangent slope to y=3 sin x at x=0.","o":["3","0","-3","4"],"a":0,"why":"Derivative is 3 cos x."},{"q":"Find tangent equation to x=(y−3)² at (0,3).","o":["y=3","x=0","x=3","y=4"],"a":1,"why":"dx/dy=0 at the vertex; the tangent is vertical."},{"q":"Find tangent slope of y=x² at x=4.","o":["9","7","8","-8"],"a":2,"why":"Differentiate: dy/dx=2x."},{"q":"Find normal slope of y=x² at x=4.","o":["1/8","8","−8","−1/8"],"a":3,"why":"Normal slope is the negative reciprocal."},{"q":"Find tangent equation to y=x² at x=4.","o":["y=8x−16","y=8x+16","y=−8x+16","y=9x−16"],"a":0,"why":"Use point-slope form at (4,16)."},{"q":"Find normal equation to y=(x−4)² at its vertex.","o":["y=4","x=4","y=0","x=5"],"a":1,"why":"The tangent is horizontal, so the normal is vertical."},{"q":"Find tangent slope to y=4 sin x at x=0.","o":["0","-4","4","5"],"a":2,"why":"Derivative is 4 cos x."},{"q":"Find tangent equation to x=(y−4)² at (0,4).","o":["y=4","x=4","y=5","x=0"],"a":3,"why":"dx/dy=0 at the vertex; the tangent is vertical."},{"q":"Find tangent slope of y=x² at x=5.","o":["10","11","9","-10"],"a":0,"why":"Differentiate: dy/dx=2x."},{"q":"Find normal slope of y=x² at x=5.","o":["1/10","−1/10","10","−10"],"a":1,"why":"Normal slope is the negative reciprocal."},{"q":"Find tangent equation to y=x² at x=5.","o":["y=10x+25","y=−10x+25","y=10x−25","y=11x−25"],"a":2,"why":"Use point-slope form at (5,25)."},{"q":"Find normal equation to y=(x−5)² at its vertex.","o":["y=5","y=0","x=6","x=5"],"a":3,"why":"The tangent is horizontal, so the normal is vertical."},{"q":"Find tangent slope to y=5 sin x at x=0.","o":["5","0","-5","6"],"a":0,"why":"Derivative is 5 cos x."},{"q":"Find tangent equation to x=(y−5)² at (0,5).","o":["y=5","x=0","x=5","y=6"],"a":1,"why":"dx/dy=0 at the vertex; the tangent is vertical."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Quadratic y=k(x−h)²','Cubic y=k(x−h)³','Sine y=k sin(x−h)','Cosine y=k cos(x−h)','Sideways parabola x=k(y−h)²'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});const fields=[['Coefficient k',1],['Shift h',0],['Curve parameter t',1],['Graph half-width',3]].map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=v;l.append(i);root.append(l);return i});function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const [k,h,t,w]=fields.map(i=>Number(i.value)),m=Number(mode.value);if(fields.some(i=>!i.value.trim())||![k,h,t,w].every(v=>Number.isFinite(v)&&Math.abs(v)<=100)||w<=0||k===0){line('Enter finite values within ±100, nonzero k and positive graph width.');return}const f=u=>k*(m===0||m===4?(u-h)**2:m===1?(u-h)**3:m===2?Math.sin(u-h):Math.cos(u-h)),d=u=>k*(m===0||m===4?2*(u-h):m===1?3*(u-h)**2:m===2?Math.cos(u-h):-Math.sin(u-h)),point=u=>m===4?[f(u),u]:[u,f(u)],p=point(t),raw=d(t),v=m>=2&&m<=3&&Math.abs(raw)<Math.abs(k)*1e-14?0:raw,dx=m===4?v:1,dy=m===4?1:v,fmt=x=>Number(x.toPrecision(8)).toString();line('Differentiate: '+['dy/dx=2k(x−h)','dy/dx=3k(x−h)²','dy/dx=k cos(x−h)','dy/dx=−k sin(x−h)','dx/dy=2k(y−h)'][m]);line('Point = ('+p.map(fmt).join(', ')+'); derivative = '+fmt(v));function equation(x,y){return x===0?'x = '+fmt(p[0]):y===0?'y = '+fmt(p[1]):'y − ('+fmt(p[1])+') = '+fmt(y/x)+' [x − ('+fmt(p[0])+')]'}line('Tangent slope = '+(dx===0?'undefined':fmt(dy/dx)));line('Tangent: '+equation(dx,dy));line('Normal slope = '+(dy===0?'undefined':fmt(-dx/dy)));line('Normal: '+equation(-dy,dx));const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 320');svg.setAttribute('role','img');svg.setAttribute('aria-label','Curve with perpendicular tangent and normal');const pts=Array.from({length:401},(_,i)=>point(t-w+2*w*i/400)),span=Math.max(w,...pts.flatMap(q=>[Math.abs(q[0]-p[0]),Math.abs(q[1]-p[1])]))*1.1,X=x=>160+145*(x-p[0])/span,Y=y=>160-145*(y-p[1])/span;function el(tag,attrs){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));svg.append(z)}el('polyline',{points:pts.map(q=>X(q[0])+','+Y(q[1])).join(' '),fill:'none',stroke:'#2563eb','stroke-width':2});for(const [x,y,color] of [[dx,dy,'#15803d'],[-dy,dx,'#b91c1c']]){const scale=span/Math.hypot(x,y);el('line',{x1:X(p[0]-x*scale),y1:Y(p[1]-y*scale),x2:X(p[0]+x*scale),y2:Y(p[1]+y*scale),stroke:color,'stroke-width':2})}el('circle',{cx:160,cy:160,r:4,fill:'#111827'});out.append(svg);line('Blue: curve; green: tangent; red: normal. Equal axis scale; angles in radians.')}mode.onchange=draw;root.onchange=draw;$('simCalculate').onclick=draw;draw()}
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
w.SkillUpClass12Tangents={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
