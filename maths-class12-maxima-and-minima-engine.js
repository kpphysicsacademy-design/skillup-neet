/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-maxima-and-minima","title":"Maxima and Minima","chapter":"Applications of Derivatives","cards":[["Critical points and first derivative test","Find interior points where f′=0 or is undefined. A change from positive to negative gives a local maximum; negative to positive gives a local minimum."],["Second derivative test","At a stationary point, f″>0 gives a local minimum and f″<0 gives a local maximum. If f″=0 the test is inconclusive."],["Absolute extrema and optimization","For continuous functions on closed intervals compare all critical points and endpoints. Express the objective in one variable using the constraint, determine the feasible domain and compare candidate values."]]}];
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
function build(id){if(id!=="class12-maxima-and-minima")throw Error('Unknown topic');return [{"q":"Find the minimum value of f(x)=(x−1)²+3.","o":["3","2","4","5"],"a":0,"why":"The squared term is nonnegative and vanishes at x=1."},{"q":"Classify x=1 for f(x)=−(x−1)².","o":["Strict local minimum","Strict local maximum","Stationary inflection","Not stationary"],"a":1,"why":"f′=0 and f″=−2."},{"q":"For f(x)=x³−3x, where is the local minimum?","o":["x=−1","x=0","x=1","x=2"],"a":2,"why":"f′=3(x²−1); f″=6x is positive at x=1."},{"q":"Find the absolute maximum of x² on [−1,2].","o":["1","0","9","4"],"a":3,"why":"Compare the endpoints and stationary point x=0."},{"q":"Find the maximum of 1 sin x on [0,π].","o":["1","0","-1","2"],"a":0,"why":"At π/2, sin x=1."},{"q":"A rectangle has perimeter 8 cm. What is its maximum area in cm²?","o":["2","4","8","16"],"a":1,"why":"Area x(4n−x) is maximized when both sides equal 2 cm."},{"q":"Find the minimum value of f(x)=(x−2)²+4.","o":["3","5","4","6"],"a":2,"why":"The squared term is nonnegative and vanishes at x=2."},{"q":"Classify x=2 for f(x)=−(x−2)².","o":["Strict local minimum","Stationary inflection","Not stationary","Strict local maximum"],"a":3,"why":"f′=0 and f″=−2."},{"q":"For f(x)=x³−12x, where is the local minimum?","o":["x=2","x=−2","x=0","x=3"],"a":0,"why":"f′=3(x²−4); f″=6x is positive at x=2."},{"q":"Find the absolute maximum of x² on [−2,3].","o":["4","9","0","16"],"a":1,"why":"Compare the endpoints and stationary point x=0."},{"q":"Find the maximum of 2 sin x on [0,π].","o":["0","-2","2","3"],"a":2,"why":"At π/2, sin x=1."},{"q":"A rectangle has perimeter 16 cm. What is its maximum area in cm²?","o":["8","32","64","16"],"a":3,"why":"Area x(4n−x) is maximized when both sides equal 4 cm."},{"q":"Find the minimum value of f(x)=(x−3)²+5.","o":["5","4","6","7"],"a":0,"why":"The squared term is nonnegative and vanishes at x=3."},{"q":"Classify x=3 for f(x)=−(x−3)².","o":["Strict local minimum","Strict local maximum","Stationary inflection","Not stationary"],"a":1,"why":"f′=0 and f″=−2."},{"q":"For f(x)=x³−27x, where is the local minimum?","o":["x=−3","x=0","x=3","x=4"],"a":2,"why":"f′=3(x²−9); f″=6x is positive at x=3."},{"q":"Find the absolute maximum of x² on [−3,4].","o":["9","0","25","16"],"a":3,"why":"Compare the endpoints and stationary point x=0."},{"q":"Find the maximum of 3 sin x on [0,π].","o":["3","0","-3","4"],"a":0,"why":"At π/2, sin x=1."},{"q":"A rectangle has perimeter 24 cm. What is its maximum area in cm²?","o":["18","36","72","144"],"a":1,"why":"Area x(4n−x) is maximized when both sides equal 6 cm."},{"q":"Find the minimum value of f(x)=(x−4)²+6.","o":["5","7","6","8"],"a":2,"why":"The squared term is nonnegative and vanishes at x=4."},{"q":"Classify x=4 for f(x)=−(x−4)².","o":["Strict local minimum","Stationary inflection","Not stationary","Strict local maximum"],"a":3,"why":"f′=0 and f″=−2."},{"q":"For f(x)=x³−48x, where is the local minimum?","o":["x=4","x=−4","x=0","x=5"],"a":0,"why":"f′=3(x²−16); f″=6x is positive at x=4."},{"q":"Find the absolute maximum of x² on [−4,5].","o":["16","25","0","36"],"a":1,"why":"Compare the endpoints and stationary point x=0."},{"q":"Find the maximum of 4 sin x on [0,π].","o":["0","-4","4","5"],"a":2,"why":"At π/2, sin x=1."},{"q":"A rectangle has perimeter 32 cm. What is its maximum area in cm²?","o":["32","128","256","64"],"a":3,"why":"Area x(4n−x) is maximized when both sides equal 8 cm."},{"q":"Find the minimum value of f(x)=(x−5)²+7.","o":["7","6","8","9"],"a":0,"why":"The squared term is nonnegative and vanishes at x=5."},{"q":"Classify x=5 for f(x)=−(x−5)².","o":["Strict local minimum","Strict local maximum","Stationary inflection","Not stationary"],"a":1,"why":"f′=0 and f″=−2."},{"q":"For f(x)=x³−75x, where is the local minimum?","o":["x=−5","x=0","x=5","x=6"],"a":2,"why":"f′=3(x²−25); f″=6x is positive at x=5."},{"q":"Find the absolute maximum of x² on [−5,6].","o":["25","0","49","36"],"a":3,"why":"Compare the endpoints and stationary point x=0."},{"q":"Find the maximum of 5 sin x on [0,π].","o":["5","0","-5","6"],"a":0,"why":"At π/2, sin x=1."},{"q":"A rectangle has perimeter 40 cm. What is its maximum area in cm²?","o":["50","100","200","400"],"a":1,"why":"Area x(4n−x) is maximized when both sides equal 10 cm."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Quadratic k(x−h)²','Cubic k(x³−3h²x)','Sine k sin(x−h)','Rectangle area x(P/2−x)'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const defs=Number(mode.value)===3?[['Perimeter P',20]]:[['Coefficient k',1],['Parameter h',1],['Left endpoint',-4],['Right endpoint',4]];fields=defs.map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=v;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const m=Number(mode.value),vals=fields.map(i=>Number(i.value));let [k,h,a,b]=vals;if(fields.some(i=>!i.value.trim())||!vals.every(v=>Number.isFinite(v)&&Math.abs(v)<=100)||(m===3?k<=0:k===0||a>=b)){line('Enter finite values within ±100, valid interval and nonzero coefficient or positive perimeter.');return}const P=k;if(m===3){a=0;b=P/2}const f=x=>m===0?k*(x-h)**2:m===1?k*(x**3-3*h*h*x):m===2?k*Math.sin(x-h):x*(P/2-x),d=x=>m===0?2*k*(x-h):m===1?3*k*(x*x-h*h):m===2?k*Math.cos(x-h):P/2-2*x,dd=x=>m===0?2*k:m===1?6*k*x:m===2?-k*Math.sin(x-h):-2;let roots=m===0?[h]:m===1?[-Math.abs(h),Math.abs(h)]:m===3?[P/4]:[];if(m===2){const o=h+Math.PI/2;for(let j=Math.ceil((a-o)/Math.PI);j<=Math.floor((b-o)/Math.PI);j++)roots.push(o+j*Math.PI)}roots=[...new Set(roots)].filter(x=>x>a&&x<b).sort((x,y)=>x-y);const fmt=x=>Number(x.toPrecision(8)).toString(),cuts=[a,...roots,b];line('Step 1: '+['f′=2k(x−h); f″=2k','f′=3k(x²−h²); f″=6kx','f′=k cos(x−h); f″=−k sin(x−h)','A′=P/2−2x; A″=−2'][m]);line('Step 2: interior stationary points: '+(roots.length?roots.map(fmt).join(', '):'none'));roots.forEach((x,i)=>{const l=d((cuts[i]+x)/2),r=d((x+cuts[i+2])/2),kind=l>0&&r<0?'local maximum':l<0&&r>0?'local minimum':'no sign change';line('x='+fmt(x)+': f′ signs '+(l>0?'+':'−')+' to '+(r>0?'+':'−')+' → '+kind+'; f″='+fmt(dd(x))+(dd(x)===0?' (inconclusive)':''))});const values=cuts.map(f),min=Math.min(...values),max=Math.max(...values);line('Step 3: compare endpoints and stationary values: '+cuts.map((x,i)=>'f('+fmt(x)+')='+fmt(values[i])).join('; '));line('Absolute minimum = '+fmt(min)+'; absolute maximum = '+fmt(max));if(m===3)line('Optimal rectangle: '+fmt(P/4)+' × '+fmt(P/4)+'; zero-area endpoints represent degenerate rectangles.');const ns='http://www.w3.org/2000/svg';for(const [fn,label] of [[f,'Objective function'],[d,'First derivative']]){line(label);const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label',label+' with stationary points');const pts=Array.from({length:801},(_,i)=>a+(b-a)*i/800),ys=[...pts.map(fn),...cuts.map(fn)],lo=Math.min(0,...ys),hi=Math.max(0,...ys),pad=Math.max((hi-lo)*.1,1e-12),X=x=>20+280*(x-a)/(b-a),Y=y=>160-140*(y-lo+pad)/(hi-lo+2*pad);const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));svg.append(z)};el('line',{x1:20,y1:Y(0),x2:300,y2:Y(0),stroke:'#94a3b8'});el('polyline',{points:pts.map(x=>X(x)+','+Y(fn(x))).join(' '),fill:'none',stroke:'#2563eb','stroke-width':2});cuts.forEach(x=>el('circle',{cx:X(x),cy:Y(fn(x)),r:4,fill:x===a||x===b?'#64748b':'#dc2626'}));out.append(svg)}line('Red: stationary points; gray: endpoints. Angles in radians.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12Extrema={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
