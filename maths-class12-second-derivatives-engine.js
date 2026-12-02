/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-second-derivatives","title":"Second Derivatives","chapter":"Continuity and Differentiability","cards":[["Second derivative","Differentiate y′ again: y″=d²y/dx². For xⁿ, y″=n(n−1)xⁿ⁻²."],["Concavity and inflection","Positive second derivative implies local concavity upward; negative implies downward. An inflection requires a change in concavity, not merely y″=0."],["Implicit and parametric derivatives","For F(x,y)=0, y″=−(Fxx+2Fxy y′+Fyy(y′)²)/Fy. For x=X(t), y=Y(t), y″=(Y″X′−Y′X″)/(X′)³ when X′≠0."]]}];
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
function build(id){if(id!=="class12-second-derivatives")throw Error('Unknown topic');return [{"q":"Find the second derivative of 2x³.","o":["12x","6x²","2x","12x²"],"a":0,"why":"Differentiate twice."},{"q":"Find y″ for y=sin(2x).","o":["4 sin(2x)","−4 sin(2x)","−2 sin(2x)","2 cos(2x)"],"a":1,"why":"Apply the chain rule twice."},{"q":"Find y″ for y=e^(2x).","o":["2e^(2x)","−4e^(2x)","4e^(2x)","e^(2x)"],"a":2,"why":"Each derivative multiplies by 2."},{"q":"Find y″ for y=ln(x+2).","o":["1/(x+2)²","1/(x+2)","−1/(x+2)","−1/(x+2)²"],"a":3,"why":"Differentiate the reciprocal."},{"q":"For x=2t, y=t², find d²y/dx².","o":["2/4","2/2","2t/2","0"],"a":0,"why":"Differentiate dy/dx with respect to t and divide by dx/dt."},{"q":"Where does y=(x−2)³ change concavity?","o":["x=0","x=2","x=3","Never"],"a":1,"why":"The second derivative 6(x−2) changes sign there."},{"q":"Find the second derivative of 3x³.","o":["9x²","3x","18x","18x²"],"a":2,"why":"Differentiate twice."},{"q":"Find y″ for y=sin(3x).","o":["9 sin(3x)","−3 sin(3x)","3 cos(3x)","−9 sin(3x)"],"a":3,"why":"Apply the chain rule twice."},{"q":"Find y″ for y=e^(3x).","o":["9e^(3x)","3e^(3x)","−9e^(3x)","e^(3x)"],"a":0,"why":"Each derivative multiplies by 3."},{"q":"Find y″ for y=ln(x+3).","o":["1/(x+3)²","−1/(x+3)²","1/(x+3)","−1/(x+3)"],"a":1,"why":"Differentiate the reciprocal."},{"q":"For x=3t, y=t², find d²y/dx².","o":["2/3","2t/3","2/9","0"],"a":2,"why":"Differentiate dy/dx with respect to t and divide by dx/dt."},{"q":"Where does y=(x−3)³ change concavity?","o":["x=0","x=4","Never","x=3"],"a":3,"why":"The second derivative 6(x−3) changes sign there."},{"q":"Find the second derivative of 4x³.","o":["24x","12x²","4x","24x²"],"a":0,"why":"Differentiate twice."},{"q":"Find y″ for y=sin(4x).","o":["16 sin(4x)","−16 sin(4x)","−4 sin(4x)","4 cos(4x)"],"a":1,"why":"Apply the chain rule twice."},{"q":"Find y″ for y=e^(4x).","o":["4e^(4x)","−16e^(4x)","16e^(4x)","e^(4x)"],"a":2,"why":"Each derivative multiplies by 4."},{"q":"Find y″ for y=ln(x+4).","o":["1/(x+4)²","1/(x+4)","−1/(x+4)","−1/(x+4)²"],"a":3,"why":"Differentiate the reciprocal."},{"q":"For x=4t, y=t², find d²y/dx².","o":["2/16","2/4","2t/4","0"],"a":0,"why":"Differentiate dy/dx with respect to t and divide by dx/dt."},{"q":"Where does y=(x−4)³ change concavity?","o":["x=0","x=4","x=5","Never"],"a":1,"why":"The second derivative 6(x−4) changes sign there."},{"q":"Find the second derivative of 5x³.","o":["15x²","5x","30x","30x²"],"a":2,"why":"Differentiate twice."},{"q":"Find y″ for y=sin(5x).","o":["25 sin(5x)","−5 sin(5x)","5 cos(5x)","−25 sin(5x)"],"a":3,"why":"Apply the chain rule twice."},{"q":"Find y″ for y=e^(5x).","o":["25e^(5x)","5e^(5x)","−25e^(5x)","e^(5x)"],"a":0,"why":"Each derivative multiplies by 5."},{"q":"Find y″ for y=ln(x+5).","o":["1/(x+5)²","−1/(x+5)²","1/(x+5)","−1/(x+5)"],"a":1,"why":"Differentiate the reciprocal."},{"q":"For x=5t, y=t², find d²y/dx².","o":["2/5","2t/5","2/25","0"],"a":2,"why":"Differentiate dy/dx with respect to t and divide by dx/dt."},{"q":"Where does y=(x−5)³ change concavity?","o":["x=0","x=6","Never","x=5"],"a":3,"why":"The second derivative 6(x−5) changes sign there."},{"q":"Find the second derivative of 6x³.","o":["36x","18x²","6x","36x²"],"a":0,"why":"Differentiate twice."},{"q":"Find y″ for y=sin(6x).","o":["36 sin(6x)","−36 sin(6x)","−6 sin(6x)","6 cos(6x)"],"a":1,"why":"Apply the chain rule twice."},{"q":"Find y″ for y=e^(6x).","o":["6e^(6x)","−36e^(6x)","36e^(6x)","e^(6x)"],"a":2,"why":"Each derivative multiplies by 6."},{"q":"Find y″ for y=ln(x+6).","o":["1/(x+6)²","1/(x+6)","−1/(x+6)","−1/(x+6)²"],"a":3,"why":"Differentiate the reciprocal."},{"q":"For x=6t, y=t², find d²y/dx².","o":["2/36","2/6","2t/6","0"],"a":0,"why":"Differentiate dy/dx with respect to t and divide by dx/dt."},{"q":"Where does y=(x−6)³ change concavity?","o":["x=0","x=6","x=7","Never"],"a":1,"why":"The second derivative 6(x−6) changes sign there."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Cubic polynomial','Sine','Exponential','Logarithm','Implicit circle upper branch','Parametric parabola'].forEach((v,i)=>{const o=document.createElement('option');o.value=i;o.textContent=v;mode.append(o)});const fields=[];for(const [name,v,min,max] of [['Coefficient a',2,1,10],['Coefficient or shift b',1,-10,10],['x numerator',1,-20,20],['x denominator',2,1,20]]){const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.min=min;i.max=max;i.step=1;i.value=v;l.append(i);root.append(l);fields.push(i)}const gcd=(a,b)=>{a=a<0n?-a:a;while(b){const z=a%b;a=b;b=z}return a},fmt=(a,b)=>{const g=gcd(a,b);return b/g===1n?String(a/g):a/g+'/'+b/g};function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};if(!fields.every(f=>/^-?\\d+$/.test(f.value)&&Number(f.value)>=Number(f.min)&&Number(f.value)<=Number(f.max))){line('Enter integers within the displayed ranges.');return}const [A,B,P,Q]=fields.map(f=>BigInt(f.value)),a=Number(A),b=Number(B),x=Number(P)/Number(Q),k=Number(mode.value),valid=z=>k===3?z+b>0:k===4?Math.abs(z)<a:true;const fn=z=>!valid(z)?NaN:[()=>a*(z-b)**3,()=>Math.sin(a*z),()=>Math.exp(a*z),()=>Math.log(z+b),()=>Math.sqrt(a*a-z*z),()=>b*(z/a)**2][k](),d1=z=>!valid(z)?NaN:[()=>3*a*(z-b)**2,()=>a*Math.cos(a*z),()=>a*Math.exp(a*z),()=>1/(z+b),()=>-z/Math.sqrt(a*a-z*z),()=>2*b*z/(a*a)][k](),d2=z=>!valid(z)?NaN:[()=>6*a*(z-b),()=>-a*a*Math.sin(a*z),()=>a*a*Math.exp(a*z),()=>-1/(z+b)**2,()=>-a*a/(a*a-z*z)**1.5,()=>2*b/(a*a)][k]();const names=['a(x−b)³','sin(ax)','exp(ax)','ln(x+b)','x²+y²=a², y>0','x=at, y=bt²'],first=['3a(x−b)²','a cos(ax)','a exp(ax)','1/(x+b)','−x/y','2bt/a'],second=['6a(x−b)','−a² sin(ax)','a² exp(ax)','−1/(x+b)²','−a²/y³','2b/a²'];line('Function: '+names[k]+'; a='+a+'; b='+b);if(!valid(x)){line('Outside differentiable domain of selected branch.');return}line('First derivative: '+first[k]+' = '+d1(x).toPrecision(9));if(k===4)line('Differentiate −x/y: y″=−1/y+xy′/y²=−a²/y³');if(k===5)line('Differentiate 2bt/a with respect to t, then divide by dx/dt=a. Here t=x/a.');const d=d2(x);line('Second derivative: '+second[k]+' = '+d.toPrecision(9));line(d>0?'Concave upward locally':d<0?'Concave downward locally':'Second derivative zero; check sign change');if(k===0){line('Inflection at x=b='+b);const num=6n*A*(P-B*Q),expanded=6n*A*P-6n*A*B*Q;line('Exact rational second derivative: '+fmt(num,Q));line('Expanded polynomial BigInt agreement: '+(num===expanded))}if(k===5)line('Exact rational second derivative: '+fmt(2n*B,A*A));if(k===1)line('Inflection points: x=mπ/a for integer m');let h=1e-4;if(k===3)h=Math.min(h,(x+b)/4);if(k===4)h=Math.min(h,(a-Math.abs(x))/4);if(h>0&&x+h!==x&&x-h!==x&&valid(x+h)&&valid(x-h)){const approx=(fn(x+h)-2*fn(x)+fn(x-h))/(h*h);line('Numerical second difference: '+approx.toPrecision(9));line('Absolute difference: '+Math.abs(approx-d).toExponential(4))}const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 260');svg.style.width='100%';svg.setAttribute('role','img');svg.setAttribute('aria-label','Function, first derivative and second derivative');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [key,val] of Object.entries(attrs))z.setAttribute(key,val);svg.append(z);return z},span=1.5,pts=Array.from({length:301},(_,i)=>x-span+2*span*i/300),S=Math.max(1,...pts.flatMap(z=>[fn(z),d1(z),d2(z)]).filter(Number.isFinite).map(Math.abs)),X=z=>160+(z-x)*140/span,Y=z=>130-z*110/S;el('line',{x1:20,y1:130,x2:300,y2:130,stroke:'#64748b'});for(const [fun,color] of [[fn,'#2563eb'],[d1,'#16a34a'],[d2,'#9333ea']]){let p=[];const flush=()=>{if(p.length>1)el('polyline',{points:p.join(' '),fill:'none',stroke:color,'stroke-width':2});p=[]};for(const z of pts){const v=fun(z);if(!Number.isFinite(v)){flush();continue}p.push(X(z)+','+Y(v))}flush()}el('circle',{cx:160,cy:Y(fn(x)),r:4,fill:'#dc2626'});out.append(svg);line('Blue: function; green: first derivative; purple: second derivative. Graph and numerical comparison are approximate.')}mode.onchange=draw;root.onchange=draw;$('simCalculate').onclick=draw;draw()}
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
w.SkillUpClass12SecondDerivatives={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
