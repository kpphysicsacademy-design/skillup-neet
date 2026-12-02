/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-increasing-and-decreasing-functions","title":"Increasing and Decreasing Functions","chapter":"Applications of Derivatives","cards":[["Derivative sign","On an interval, f′>0 implies strict increase and f′<0 implies strict decrease. Isolated zero derivatives need not prevent strict monotonicity."],["Critical points","Find points where f′=0 or is undefined within the domain. Split the domain there and test the sign of f′ on each interval."],["Polynomial and trigonometric functions","Factor polynomial derivatives or solve trigonometric derivative equations. For sin x, the derivative is cos x; use its sign on each interval."]]}];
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
function build(id){if(id!=="class12-increasing-and-decreasing-functions")throw Error('Unknown topic');return [{"q":"Where is f(x)=(x−1)² strictly increasing?","o":["(1,∞)","(−∞,1)","(−∞,∞)","(0,1)"],"a":0,"why":"f′=2(x−1) is positive to the right of 1."},{"q":"Where is f(x)=−(x−1)² strictly increasing?","o":["(1,∞)","(−∞,1)","(−∞,∞)","(1,2)"],"a":1,"why":"The derivative is positive to the left of the vertex."},{"q":"Find the stationary points of f(x)=x³−3x.","o":["x=±2","x=0","x=±1","x=±3"],"a":2,"why":"Solve 3x²−3=0."},{"q":"Where is f(x)=x³−3x strictly decreasing?","o":["(1,∞)","(−∞,−1)","(−∞,∞)","(−1,1)"],"a":3,"why":"The derivative is negative between its two roots."},{"q":"On which interval is f(x)=1 sin x strictly increasing?","o":["(−π/2,π/2)","(π/2,3π/2)","(π,3π/2)","(−π,−π/2)"],"a":0,"why":"The derivative is a positive multiple of cos x."},{"q":"On which interval is f(x)=1 cos x strictly decreasing?","o":["(−π,0)","(0,π)","(π,2π)","(−2π,−π)"],"a":1,"why":"The derivative is a negative multiple of sin x."},{"q":"Where is f(x)=(x−2)² strictly increasing?","o":["(−∞,2)","(−∞,∞)","(2,∞)","(1,2)"],"a":2,"why":"f′=2(x−2) is positive to the right of 2."},{"q":"Where is f(x)=−(x−2)² strictly increasing?","o":["(2,∞)","(−∞,∞)","(2,3)","(−∞,2)"],"a":3,"why":"The derivative is positive to the left of the vertex."},{"q":"Find the stationary points of f(x)=x³−12x.","o":["x=±2","x=±3","x=0","x=±4"],"a":0,"why":"Solve 3x²−12=0."},{"q":"Where is f(x)=x³−12x strictly decreasing?","o":["(2,∞)","(−2,2)","(−∞,−2)","(−∞,∞)"],"a":1,"why":"The derivative is negative between its two roots."},{"q":"On which interval is f(x)=2 sin x strictly increasing?","o":["(π/2,3π/2)","(π,3π/2)","(−π/2,π/2)","(−π,−π/2)"],"a":2,"why":"The derivative is a positive multiple of cos x."},{"q":"On which interval is f(x)=2 cos x strictly decreasing?","o":["(−π,0)","(π,2π)","(−2π,−π)","(0,π)"],"a":3,"why":"The derivative is a negative multiple of sin x."},{"q":"Where is f(x)=(x−3)² strictly increasing?","o":["(3,∞)","(−∞,3)","(−∞,∞)","(2,3)"],"a":0,"why":"f′=2(x−3) is positive to the right of 3."},{"q":"Where is f(x)=−(x−3)² strictly increasing?","o":["(3,∞)","(−∞,3)","(−∞,∞)","(3,4)"],"a":1,"why":"The derivative is positive to the left of the vertex."},{"q":"Find the stationary points of f(x)=x³−27x.","o":["x=±4","x=0","x=±3","x=±5"],"a":2,"why":"Solve 3x²−27=0."},{"q":"Where is f(x)=x³−27x strictly decreasing?","o":["(3,∞)","(−∞,−3)","(−∞,∞)","(−3,3)"],"a":3,"why":"The derivative is negative between its two roots."},{"q":"On which interval is f(x)=3 sin x strictly increasing?","o":["(−π/2,π/2)","(π/2,3π/2)","(π,3π/2)","(−π,−π/2)"],"a":0,"why":"The derivative is a positive multiple of cos x."},{"q":"On which interval is f(x)=3 cos x strictly decreasing?","o":["(−π,0)","(0,π)","(π,2π)","(−2π,−π)"],"a":1,"why":"The derivative is a negative multiple of sin x."},{"q":"Where is f(x)=(x−4)² strictly increasing?","o":["(−∞,4)","(−∞,∞)","(4,∞)","(3,4)"],"a":2,"why":"f′=2(x−4) is positive to the right of 4."},{"q":"Where is f(x)=−(x−4)² strictly increasing?","o":["(4,∞)","(−∞,∞)","(4,5)","(−∞,4)"],"a":3,"why":"The derivative is positive to the left of the vertex."},{"q":"Find the stationary points of f(x)=x³−48x.","o":["x=±4","x=±5","x=0","x=±6"],"a":0,"why":"Solve 3x²−48=0."},{"q":"Where is f(x)=x³−48x strictly decreasing?","o":["(4,∞)","(−4,4)","(−∞,−4)","(−∞,∞)"],"a":1,"why":"The derivative is negative between its two roots."},{"q":"On which interval is f(x)=4 sin x strictly increasing?","o":["(π/2,3π/2)","(π,3π/2)","(−π/2,π/2)","(−π,−π/2)"],"a":2,"why":"The derivative is a positive multiple of cos x."},{"q":"On which interval is f(x)=4 cos x strictly decreasing?","o":["(−π,0)","(π,2π)","(−2π,−π)","(0,π)"],"a":3,"why":"The derivative is a negative multiple of sin x."},{"q":"Where is f(x)=(x−5)² strictly increasing?","o":["(5,∞)","(−∞,5)","(−∞,∞)","(4,5)"],"a":0,"why":"f′=2(x−5) is positive to the right of 5."},{"q":"Where is f(x)=−(x−5)² strictly increasing?","o":["(5,∞)","(−∞,5)","(−∞,∞)","(5,6)"],"a":1,"why":"The derivative is positive to the left of the vertex."},{"q":"Find the stationary points of f(x)=x³−75x.","o":["x=±6","x=0","x=±5","x=±7"],"a":2,"why":"Solve 3x²−75=0."},{"q":"Where is f(x)=x³−75x strictly decreasing?","o":["(5,∞)","(−∞,−5)","(−∞,∞)","(−5,5)"],"a":3,"why":"The derivative is negative between its two roots."},{"q":"On which interval is f(x)=5 sin x strictly increasing?","o":["(−π/2,π/2)","(π/2,3π/2)","(π,3π/2)","(−π,−π/2)"],"a":0,"why":"The derivative is a positive multiple of cos x."},{"q":"On which interval is f(x)=5 cos x strictly decreasing?","o":["(−π,0)","(0,π)","(π,2π)","(−2π,−π)"],"a":1,"why":"The derivative is a negative multiple of sin x."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Quadratic k(x−h)²','Cubic k(x³−3h²x)','Sine k sin(x−h)','Cosine k cos(x−h)'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});const fields=[['Coefficient k',1],['Parameter h',1],['Left endpoint',-6],['Right endpoint',6]].map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=v;l.append(i);root.append(l);return i});function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const [k,h,a,b]=fields.map(i=>Number(i.value)),m=Number(mode.value);if(fields.some(i=>!i.value.trim())||![k,h,a,b].every(v=>Number.isFinite(v)&&Math.abs(v)<=100)||a>=b||k===0){line('Enter finite values within ±100, a < b, and nonzero k.');return}const f=x=>k*(m===0?(x-h)**2:m===1?x**3-3*h*h*x:m===2?Math.sin(x-h):Math.cos(x-h)),d=x=>k*(m===0?2*(x-h):m===1?3*(x*x-h*h):m===2?Math.cos(x-h):-Math.sin(x-h));let roots=m===0?[h]:m===1?[-Math.abs(h),Math.abs(h)]:[];if(m>=2){const offset=h+(m===2?Math.PI/2:0);for(let j=Math.ceil((a-offset)/Math.PI);j<=Math.floor((b-offset)/Math.PI);j++)roots.push(offset+j*Math.PI)}roots=[...new Set(roots)].filter(x=>x>a&&x<b).sort((x,y)=>x-y);const fmt=x=>Number(x.toPrecision(7)).toString();line('Differentiate: '+['f′=2k(x−h)','f′=3k(x²−h²)','f′=k cos(x−h)','f′=−k sin(x−h)'][m]);line('Solve f′=0: '+(roots.length?roots.map(fmt).join(', '):'No interior stationary points'));const cuts=[a,...roots,b];for(let i=0;i<cuts.length-1;i++){const l=cuts[i],r=cuts[i+1],mid=(l+r)/2,v=d(mid);line('('+fmt(l)+', '+fmt(r)+'): f′('+fmt(mid)+') = '+fmt(v)+' → '+(v>0?'Increasing':v<0?'Decreasing':'Zero derivative at sample'))}const ns='http://www.w3.org/2000/svg';for(const [fn,label] of [[f,'Function'],[d,'Derivative']]){line(label);const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label',label+' graph with stationary points');const pts=Array.from({length:801},(_,i)=>a+(b-a)*i/800),ys=pts.map(fn),lo=Math.min(0,...ys),hi=Math.max(0,...ys),pad=Math.max((hi-lo)*.1,1e-12),X=x=>20+280*(x-a)/(b-a),Y=y=>160-140*(y-lo+pad)/(hi-lo+2*pad);const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));svg.append(z)};el('line',{x1:20,y1:Y(0),x2:300,y2:Y(0),stroke:'#94a3b8'});for(let i=0;i<cuts.length-1;i++){const l=cuts[i],r=cuts[i+1],xs=Array.from({length:Math.max(20,Math.ceil(800*(r-l)/(b-a)))+1},(_,j)=>l+(r-l)*j/Math.max(20,Math.ceil(800*(r-l)/(b-a))));el('polyline',{points:xs.map(x=>X(x)+','+Y(fn(x))).join(' '),fill:'none',stroke:d((l+r)/2)>0?'#15803d':'#b91c1c','stroke-width':2})}roots.forEach(x=>el('circle',{cx:X(x),cy:Y(fn(x)),r:3,fill:'#2563eb'}));out.append(svg)}line('Green: increasing; red: decreasing; blue: stationary point. Angles in radians.')}mode.onchange=draw;root.onchange=draw;$('simCalculate').onclick=draw;draw()}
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
w.SkillUpClass12Monotonicity={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
