/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-integration-by-parts","title":"Integration by Parts","chapter":"Integrals","cards":[["Integration by parts","∫u dv=uv−∫v du, derived from the product rule."],["ILATE selection","Inverse trigonometric, logarithmic, algebraic, trigonometric, exponential is a heuristic for choosing u; choose dv that is easy to integrate."],["Repeated integration","Repeat until the polynomial derivative vanishes. For logarithms use dv=dx and respect x>0 for ln x. Add C and differentiate to verify."]]}];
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
function build(id){if(id!=="class12-integration-by-parts")throw Error('Unknown topic');return [{"q":"Integrate 2x e^x.","o":["2e^x(x−1)+C","2e^x(x+1)+C","2xe^x+C","2e^x+C"],"a":0,"why":"Choose u=x and dv=e^x dx."},{"q":"Integrate 2x cos x.","o":["2(x sin x−cos x)+C","2(x sin x+cos x)+C","2x sin x+C","2(x cos x+sin x)+C"],"a":1,"why":"Choose u=x and v=sin x."},{"q":"Integrate 2x sin x.","o":["2(sin x+x cos x)+C","2x cos x+C","2(sin x−x cos x)+C","2(cos x−x sin x)+C"],"a":2,"why":"Choose u=x and v=−cos x."},{"q":"Integrate 2 ln x for x>0.","o":["2x ln x+C","2(x ln x+x)+C","2/x+C","2(x ln x−x)+C"],"a":3,"why":"Choose u=ln x and dv=dx."},{"q":"Integrate 2x²e^x.","o":["2e^x(x²−2x+2)+C","2e^x(x²+2x+2)+C","2e^x(x²−2x)+C","2x²e^x+C"],"a":0,"why":"Apply parts twice."},{"q":"Using ILATE for ∫x^2 ln x dx, which u is preferred?","o":["x^2","ln x","1","x^2 ln x"],"a":1,"why":"Logarithmic functions precede algebraic functions in ILATE."},{"q":"Integrate 3x e^x.","o":["3e^x(x+1)+C","3xe^x+C","3e^x(x−1)+C","3e^x+C"],"a":2,"why":"Choose u=x and dv=e^x dx."},{"q":"Integrate 3x cos x.","o":["3(x sin x−cos x)+C","3x sin x+C","3(x cos x+sin x)+C","3(x sin x+cos x)+C"],"a":3,"why":"Choose u=x and v=sin x."},{"q":"Integrate 3x sin x.","o":["3(sin x−x cos x)+C","3(sin x+x cos x)+C","3x cos x+C","3(cos x−x sin x)+C"],"a":0,"why":"Choose u=x and v=−cos x."},{"q":"Integrate 3 ln x for x>0.","o":["3x ln x+C","3(x ln x−x)+C","3(x ln x+x)+C","3/x+C"],"a":1,"why":"Choose u=ln x and dv=dx."},{"q":"Integrate 3x²e^x.","o":["3e^x(x²+2x+2)+C","3e^x(x²−2x)+C","3e^x(x²−2x+2)+C","3x²e^x+C"],"a":2,"why":"Apply parts twice."},{"q":"Using ILATE for ∫x^3 ln x dx, which u is preferred?","o":["x^3","1","x^3 ln x","ln x"],"a":3,"why":"Logarithmic functions precede algebraic functions in ILATE."},{"q":"Integrate 4x e^x.","o":["4e^x(x−1)+C","4e^x(x+1)+C","4xe^x+C","4e^x+C"],"a":0,"why":"Choose u=x and dv=e^x dx."},{"q":"Integrate 4x cos x.","o":["4(x sin x−cos x)+C","4(x sin x+cos x)+C","4x sin x+C","4(x cos x+sin x)+C"],"a":1,"why":"Choose u=x and v=sin x."},{"q":"Integrate 4x sin x.","o":["4(sin x+x cos x)+C","4x cos x+C","4(sin x−x cos x)+C","4(cos x−x sin x)+C"],"a":2,"why":"Choose u=x and v=−cos x."},{"q":"Integrate 4 ln x for x>0.","o":["4x ln x+C","4(x ln x+x)+C","4/x+C","4(x ln x−x)+C"],"a":3,"why":"Choose u=ln x and dv=dx."},{"q":"Integrate 4x²e^x.","o":["4e^x(x²−2x+2)+C","4e^x(x²+2x+2)+C","4e^x(x²−2x)+C","4x²e^x+C"],"a":0,"why":"Apply parts twice."},{"q":"Using ILATE for ∫x^4 ln x dx, which u is preferred?","o":["x^4","ln x","1","x^4 ln x"],"a":1,"why":"Logarithmic functions precede algebraic functions in ILATE."},{"q":"Integrate 5x e^x.","o":["5e^x(x+1)+C","5xe^x+C","5e^x(x−1)+C","5e^x+C"],"a":2,"why":"Choose u=x and dv=e^x dx."},{"q":"Integrate 5x cos x.","o":["5(x sin x−cos x)+C","5x sin x+C","5(x cos x+sin x)+C","5(x sin x+cos x)+C"],"a":3,"why":"Choose u=x and v=sin x."},{"q":"Integrate 5x sin x.","o":["5(sin x−x cos x)+C","5(sin x+x cos x)+C","5x cos x+C","5(cos x−x sin x)+C"],"a":0,"why":"Choose u=x and v=−cos x."},{"q":"Integrate 5 ln x for x>0.","o":["5x ln x+C","5(x ln x−x)+C","5(x ln x+x)+C","5/x+C"],"a":1,"why":"Choose u=ln x and dv=dx."},{"q":"Integrate 5x²e^x.","o":["5e^x(x²+2x+2)+C","5e^x(x²−2x)+C","5e^x(x²−2x+2)+C","5x²e^x+C"],"a":2,"why":"Apply parts twice."},{"q":"Using ILATE for ∫x^5 ln x dx, which u is preferred?","o":["x^5","1","x^5 ln x","ln x"],"a":3,"why":"Logarithmic functions precede algebraic functions in ILATE."},{"q":"Integrate 6x e^x.","o":["6e^x(x−1)+C","6e^x(x+1)+C","6xe^x+C","6e^x+C"],"a":0,"why":"Choose u=x and dv=e^x dx."},{"q":"Integrate 6x cos x.","o":["6(x sin x−cos x)+C","6(x sin x+cos x)+C","6x sin x+C","6(x cos x+sin x)+C"],"a":1,"why":"Choose u=x and v=sin x."},{"q":"Integrate 6x sin x.","o":["6(sin x+x cos x)+C","6x cos x+C","6(sin x−x cos x)+C","6(cos x−x sin x)+C"],"a":2,"why":"Choose u=x and v=−cos x."},{"q":"Integrate 6 ln x for x>0.","o":["6x ln x+C","6(x ln x+x)+C","6/x+C","6(x ln x−x)+C"],"a":3,"why":"Choose u=ln x and dv=dx."},{"q":"Integrate 6x²e^x.","o":["6e^x(x²−2x+2)+C","6e^x(x²+2x+2)+C","6e^x(x²−2x)+C","6x²e^x+C"],"a":0,"why":"Apply parts twice."},{"q":"Using ILATE for ∫x^6 ln x dx, which u is preferred?","o":["x^6","ln x","1","x^6 ln x"],"a":1,"why":"Logarithmic functions precede algebraic functions in ILATE."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['x e^(ax)','x sin(ax)','x cos(ax)','ln x','x² e^(ax)'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();fields=[['Multiplier k',2],['Frequency / exponent a',1],['Evaluate at x',1],['Constant C',0]].map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=v;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const m=Number(mode.value),v=fields.map(i=>Number(i.value)),[k,a,x,C]=v;if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isFinite(z)&&Math.abs(z)<=10)||(m!==3&&Math.abs(a)<.01)||(m===3&&x<=0)){line('Use finite values within ±10, |a| ≥ 0.01 for product modes, and x>0 for logarithms.');return}const f=t=>k*[()=>t*Math.exp(a*t),()=>t*Math.sin(a*t),()=>t*Math.cos(a*t),()=>Math.log(t),()=>t*t*Math.exp(a*t)][m](),F=t=>C+k*[()=>Math.exp(a*t)*(t/a-1/a**2),()=>-t*Math.cos(a*t)/a+Math.sin(a*t)/a**2,()=>t*Math.sin(a*t)/a+Math.cos(a*t)/a**2,()=>t*Math.log(t)-t,()=>Math.exp(a*t)*(t*t/a-2*t/a**2+2/a**3)][m](),fmt=z=>Number(z.toPrecision(9)).toString();line('Step 1: factor out k='+k+'; choose u='+['x','x','x','ln x','x²'][m]+' and dv='+['e^(ax) dx','sin(ax) dx','cos(ax) dx','dx','e^(ax) dx'][m]);line('Step 2: du='+['dx','dx','dx','dx/x','2x dx'][m]+', v='+['e^(ax)/a','−cos(ax)/a','sin(ax)/a','x','e^(ax)/a'][m]);line('Step 3: apply ∫u dv=uv−∫v du.'+(m===4?' Repeat for the remaining x e^(ax) integral.':''));line('F(x)=k × ['+['e^(ax)(x/a−1/a²)','−x cos(ax)/a+sin(ax)/a²','x sin(ax)/a+cos(ax)/a²','x ln x−x','e^(ax)(x²/a−2x/a²+2/a³)'][m]+']+C');line('F('+x+')='+fmt(F(x))+'; integrand='+fmt(f(x)));const h=m===3?Math.min(1e-5,x/4):1e-5,num=(F(x+h)-F(x-h))/(2*h);line('Numerical derivative='+fmt(num)+'; absolute difference='+fmt(Math.abs(num-f(x))));const lo=m===3?Math.max(x/10,x-2):x-2,hi=x+2,pts=Array.from({length:401},(_,i)=>lo+(hi-lo)*i/400),ns='http://www.w3.org/2000/svg';for(const [fn,label,color] of [[f,'Integrand','#2563eb'],[F,'Antiderivative','#15803d']]){line(label);const ys=pts.map(fn),mn=Math.min(...ys),mx=Math.max(...ys),pad=Math.max((mx-mn)*.1,1e-12),X=t=>20+280*(t-lo)/(hi-lo),Y=z=>160-140*(z-mn+pad)/(mx-mn+2*pad),svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label',label);const p=document.createElementNS(ns,'polyline');p.setAttribute('points',pts.map(t=>X(t)+','+Y(fn(t))).join(' '));p.setAttribute('fill','none');p.setAttribute('stroke',color);p.setAttribute('stroke-width','2');svg.append(p);out.append(svg)}}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12Parts={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
