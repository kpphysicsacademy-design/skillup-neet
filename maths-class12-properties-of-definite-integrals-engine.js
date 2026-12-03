/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-properties-of-definite-integrals","title":"Properties of Definite Integrals","chapter":"Integrals","cards":[["Orientation, additivity and linearity","Reverse limits to negate the integral. Split at any intermediate point. Integrate linear combinations term by term."],["Reflection and substitution","On [a,b], substituting t=a+b−x gives the same integral of f(a+b−x). For u=g(x), transform both bounds and include g′(x)."],["Symmetry and periodicity","Even functions integrate to twice the positive half on symmetric intervals; odd functions integrate to zero. A continuous periodic function has the same integral over every full period."]]}];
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
function build(id){if(id!=="class12-properties-of-definite-integrals")throw Error('Unknown topic');return [{"q":"If ∫ from a to b of f is 2, what is ∫ from b to a of f?","o":["-2","2","4","0"],"a":0,"why":"Reversing limits negates the integral."},{"q":"If ∫₀¹ f=2 and ∫₁² f=3, find ∫₀² f.","o":["-1","5","6","-5"],"a":1,"why":"Add adjacent interval integrals."},{"q":"Which substitution proves ∫ from a to b of f(x) equals the integral of f(a+b−x) over the same limits?","o":["u=x+a+b","u=x²","u=a+b−x","u=x−a"],"a":2,"why":"The substitution reverses the bounds and introduces a minus sign, which cancel."},{"q":"If f is even and ∫₀^2 f=3, find its integral on [−2,2].","o":["0","3","−6","6"],"a":3,"why":"Even symmetry doubles the positive half."},{"q":"If f is odd, find its integral on [−2,2].","o":["0","2","-2","4"],"a":0,"why":"Odd symmetry cancels opposite halves."},{"q":"For a continuous function of period 2, ∫₀^2 f=4. Find its integral on [1,3].","o":["0","4","−4","8"],"a":1,"why":"A full-period integral is independent of starting point."},{"q":"If ∫ from a to b of f is 3, what is ∫ from b to a of f?","o":["3","6","-3","0"],"a":2,"why":"Reversing limits negates the integral."},{"q":"If ∫₀¹ f=3 and ∫₁² f=3, find ∫₀² f.","o":["0","9","-6","6"],"a":3,"why":"Add adjacent interval integrals."},{"q":"Under u=x², what are the transformed limits for ∫ from 1 to 3 of 2x f(x²) dx?","o":["1 to 9","1 to 3","2 to 6","0 to 9"],"a":0,"why":"du=2x dx and the bounds are squared."},{"q":"If f is even and ∫₀^3 f=3, find its integral on [−3,3].","o":["0","6","3","−6"],"a":1,"why":"Even symmetry doubles the positive half."},{"q":"If f is odd, find its integral on [−3,3].","o":["3","-3","0","6"],"a":2,"why":"Odd symmetry cancels opposite halves."},{"q":"For a continuous function of period 3, ∫₀^3 f=4. Find its integral on [1,4].","o":["0","−4","8","4"],"a":3,"why":"A full-period integral is independent of starting point."},{"q":"If ∫ from a to b of f is 4, what is ∫ from b to a of f?","o":["-4","4","8","0"],"a":0,"why":"Reversing limits negates the integral."},{"q":"If ∫₀¹ f=4 and ∫₁² f=3, find ∫₀² f.","o":["1","7","12","-7"],"a":1,"why":"Add adjacent interval integrals."},{"q":"If ∫₀¹ f=4, find ∫₀¹ 2f.","o":["4","-8","8","9"],"a":2,"why":"Constant multipliers factor out."},{"q":"If f is even and ∫₀^4 f=3, find its integral on [−4,4].","o":["0","3","−6","6"],"a":3,"why":"Even symmetry doubles the positive half."},{"q":"If f is odd, find its integral on [−4,4].","o":["0","4","-4","8"],"a":0,"why":"Odd symmetry cancels opposite halves."},{"q":"For a continuous function of period 4, ∫₀^4 f=4. Find its integral on [1,5].","o":["0","4","−4","8"],"a":1,"why":"A full-period integral is independent of starting point."},{"q":"If ∫ from a to b of f is 5, what is ∫ from b to a of f?","o":["5","10","-5","0"],"a":2,"why":"Reversing limits negates the integral."},{"q":"If ∫₀¹ f=5 and ∫₁² f=3, find ∫₀² f.","o":["2","15","-8","8"],"a":3,"why":"Add adjacent interval integrals."},{"q":"If ∫₀¹ f=5, find ∫₀¹ 2f.","o":["10","5","-10","11"],"a":0,"why":"Constant multipliers factor out."},{"q":"If f is even and ∫₀^5 f=3, find its integral on [−5,5].","o":["0","6","3","−6"],"a":1,"why":"Even symmetry doubles the positive half."},{"q":"If f is odd, find its integral on [−5,5].","o":["5","-5","0","10"],"a":2,"why":"Odd symmetry cancels opposite halves."},{"q":"For a continuous function of period 5, ∫₀^5 f=4. Find its integral on [1,6].","o":["0","−4","8","4"],"a":3,"why":"A full-period integral is independent of starting point."},{"q":"If ∫ from a to b of f is 6, what is ∫ from b to a of f?","o":["-6","6","12","0"],"a":0,"why":"Reversing limits negates the integral."},{"q":"If ∫₀¹ f=6 and ∫₁² f=3, find ∫₀² f.","o":["3","9","18","-9"],"a":1,"why":"Add adjacent interval integrals."},{"q":"If ∫₀¹ f=6, find ∫₀¹ 2f.","o":["6","-12","12","13"],"a":2,"why":"Constant multipliers factor out."},{"q":"If f is even and ∫₀^6 f=3, find its integral on [−6,6].","o":["0","3","−6","6"],"a":3,"why":"Even symmetry doubles the positive half."},{"q":"If f is odd, find its integral on [−6,6].","o":["0","6","-6","12"],"a":0,"why":"Odd symmetry cancels opposite halves."},{"q":"For a continuous function of period 6, ∫₀^6 f=4. Find its integral on [1,7].","o":["0","4","−4","8"],"a":1,"why":"A full-period integral is independent of starting point."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Reversed limits','Interval additivity','Linearity','Reflection','Even symmetry','Odd symmetry','Periodicity','Substitution'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const m=Number(mode.value),defs=[['Coefficient k',2],['Lower limit / start a',m===7?1:-1],['Upper limit / radius b',2],...(m===1?[['Split point c',0]]:m===2?[['Constant multiplier c',3]]:[])];fields=defs.map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=v;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const m=Number(mode.value),v=fields.map(i=>Number(i.value)),[k,a,b,c]=v;if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isFinite(z)&&Math.abs(z)<=10)||(m===1&&(c<Math.min(a,b)||c>Math.max(a,b)))){line('Use finite values within ±10 and a split point between the bounds.');return}const base=t=>k*t*t+1,P=t=>k*t**3/3+t,I=(l,r)=>P(r)-P(l),fmt=z=>Number(z.toPrecision(10)).toString();let f=base,F=P,L=a,U=b,lhs=I(a,b),rhs=lhs,desc='',steps='';switch(m){case 0:rhs=-I(b,a);desc='∫a→b f = −∫b→a f';steps='Reverse bounds, then negate.';break;case 1:rhs=I(a,c)+I(c,b);desc='∫a→b f = ∫a→c f + ∫c→b f';steps='Split at c='+c+': '+fmt(I(a,c))+' + '+fmt(I(c,b));break;case 2:f=t=>c*base(t)+t;F=t=>c*P(t)+t*t/2;lhs=F(b)-F(a);rhs=c*I(a,b)+(b*b-a*a)/2;desc='Linearity: integrate c f(x)+x term by term';steps='Multiply the base integral by c and add the integral of x.';break;case 3:rhs=P(b)-P(a);desc='Reflection: f(x) and f(a+b−x) have equal integrals';steps='Substitute u=a+b−x; reverse bounds and cancel the minus sign.';break;case 4:L=-Math.abs(b);U=Math.abs(b);lhs=I(L,U);rhs=2*I(0,U);desc='Even symmetry';steps='Double the positive half integral.';break;case 5:L=-Math.abs(b);U=Math.abs(b);f=t=>k*t;F=t=>k*t*t/2;lhs=F(U)-F(L);rhs=0;desc='Odd symmetry';steps='Opposite signed areas cancel.';break;case 6:L=a;U=a+2*Math.PI;f=t=>k*Math.sin(t)+1;F=t=>-k*Math.cos(t)+t;lhs=F(U)-F(L);rhs=2*Math.PI;desc='Periodicity over one period 2π';steps='Compare any full period with [0,2π].';break;case 7:f=t=>2*k*t*(t*t+1);F=t=>k*(t**4/2+t*t);lhs=F(b)-F(a);rhs=k*((b*b+1)**2-(a*a+1)**2)/2;desc='Substitution u=x²+1';steps='du=2x dx; transformed bounds '+fmt(a*a+1)+' to '+fmt(b*b+1);break}function simpson(fn,l,r){const N=400,h=(r-l)/N;let s=fn(l)+fn(r);for(let i=1;i<N;i++)s+=(i%2?4:2)*fn(l+i*h);return s*h/3}const num=simpson(f,L,U),other=m===3?simpson(t=>base(a+b-t),a,b):m===7?simpson(t=>k*t,a*a+1,b*b+1):m===6?simpson(f,0,2*Math.PI):m===0?-simpson(f,b,a):m===1?simpson(f,a,c)+simpson(f,c,b):m===2?c*simpson(base,a,b)+simpson(t=>t,a,b):m===4?2*simpson(f,0,U):0;line('Step 1: '+desc);line('Step 2: '+steps);line('Step 3: antiderivative result '+fmt(lhs)+'; identity result '+fmt(rhs));line('Simpson comparison: '+fmt(num)+' vs '+fmt(other)+'; absolute error from exact='+fmt(Math.abs(num-lhs)));const lo=Math.min(L,U)-1,hi=Math.max(L,U)+1,pts=Array.from({length:401},(_,i)=>lo+(hi-lo)*i/400),ys=pts.map(f),mn=Math.min(0,...ys),mx=Math.max(0,...ys),pad=Math.max((mx-mn)*.1,1e-12),X=t=>20+280*(t-lo)/(hi-lo),Y=z=>160-140*(z-mn+pad)/(mx-mn+2*pad),ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label','Signed integral area');function el(tag,attrs){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));svg.append(z)}const l=Math.min(L,U),r=Math.max(L,U);for(let i=0;i<400&&r>l;i++){const s=l+(r-l)*i/400,t=l+(r-l)*(i+1)/400;el('polygon',{points:[X(s)+','+Y(0),X(s)+','+Y(f(s)),X(t)+','+Y(f(t)),X(t)+','+Y(0)].join(' '),fill:f((s+t)/2)*(U-L)>=0?'#16a34a':'#dc2626','fill-opacity':.25})}el('line',{x1:20,x2:300,y1:Y(0),y2:Y(0),stroke:'#64748b'});el('polyline',{points:pts.map(t=>X(t)+','+Y(f(t))).join(' '),fill:'none',stroke:'#2563eb','stroke-width':2});if(m===3)el('polyline',{points:pts.map(t=>X(t)+','+Y(base(a+b-t))).join(' '),fill:'none',stroke:'#9333ea','stroke-dasharray':'4 3'});out.append(svg);line('Green: positive contribution; red: negative. Purple dashed curve: reflection when selected.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12Properties={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
