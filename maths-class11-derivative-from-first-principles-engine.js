/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-derivative-from-first-principles","title":"Derivative from First Principles","chapter":"Limits and Derivatives","cards":[["Difference quotient","Average rate of change over a nonzero interval h is [f(x+h)−f(x)]/h. Its finite limit as h→0 is the instantaneous rate of change."],["Secant and tangent","A secant joins two points on the graph. As the second point approaches the first, its slope approaches the tangent slope when the derivative exists."],["First-principles examples","Constant: 0; linear ax+b: a; x²: 2x; x³: 3x²; 1/x: −1/x² for x≠0. Expand or combine fractions before taking the limit."]]}];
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
function build(id){if(id!=="class11-derivative-from-first-principles")throw Error('Unknown topic');return [{"q":"Find the derivative of the constant 1.","o":["1","0","2","3"],"a":1,"why":"The difference quotient is zero."},{"q":"Find the derivative of 1x+2.","o":["2","3","1","4"],"a":2,"why":"The difference quotient simplifies to the coefficient of x."},{"q":"Find the derivative of x² at x=1.","o":["3","4","5","2"],"a":3,"why":"The quotient is 2x+h, tending to 2x."},{"q":"Find the derivative of x³ at x=1.","o":["3","4","5","6"],"a":0,"why":"Expand (x+h)³ and divide by h."},{"q":"Find the derivative of 1/x at x=1.","o":["0","−1/1","1","2"],"a":1,"why":"The quotient is −1/[x(x+h)]."},{"q":"Find the secant slope of x² between x=1 and x=3.","o":["5","6","4","7"],"a":2,"why":"The difference quotient is 2x+h with h=2."},{"q":"Find the derivative of the constant 2.","o":["1","2","0","3"],"a":2,"why":"The difference quotient is zero."},{"q":"Find the derivative of 2x+2.","o":["3","4","5","2"],"a":3,"why":"The difference quotient simplifies to the coefficient of x."},{"q":"Find the derivative of x² at x=2.","o":["4","5","6","7"],"a":0,"why":"The quotient is 2x+h, tending to 2x."},{"q":"Find the derivative of x³ at x=2.","o":["13","12","14","15"],"a":1,"why":"Expand (x+h)³ and divide by h."},{"q":"Find the derivative of 1/x at x=2.","o":["0.75","1.75","−1/4","2.75"],"a":2,"why":"The quotient is −1/[x(x+h)]."},{"q":"Find the secant slope of x² between x=2 and x=4.","o":["7","8","9","6"],"a":3,"why":"The difference quotient is 2x+h with h=2."},{"q":"Find the derivative of the constant 3.","o":["1","2","3","0"],"a":3,"why":"The difference quotient is zero."},{"q":"Find the derivative of 3x+2.","o":["3","4","5","6"],"a":0,"why":"The difference quotient simplifies to the coefficient of x."},{"q":"Find the derivative of x² at x=3.","o":["7","6","8","9"],"a":1,"why":"The quotient is 2x+h, tending to 2x."},{"q":"Find the derivative of x³ at x=3.","o":["28","29","27","30"],"a":2,"why":"Expand (x+h)³ and divide by h."},{"q":"Find the derivative of 1/x at x=3.","o":["0.88888889","1.88888889","2.88888889","−1/9"],"a":3,"why":"The quotient is −1/[x(x+h)]."},{"q":"Find the secant slope of x² between x=3 and x=5.","o":["8","9","10","11"],"a":0,"why":"The difference quotient is 2x+h with h=2."},{"q":"Find the derivative of the constant 4.","o":["0","1","2","3"],"a":0,"why":"The difference quotient is zero."},{"q":"Find the derivative of 4x+2.","o":["5","4","6","7"],"a":1,"why":"The difference quotient simplifies to the coefficient of x."},{"q":"Find the derivative of x² at x=4.","o":["9","10","8","11"],"a":2,"why":"The quotient is 2x+h, tending to 2x."},{"q":"Find the derivative of x³ at x=4.","o":["49","50","51","48"],"a":3,"why":"Expand (x+h)³ and divide by h."},{"q":"Find the derivative of 1/x at x=4.","o":["−1/16","0.9375","1.9375","2.9375"],"a":0,"why":"The quotient is −1/[x(x+h)]."},{"q":"Find the secant slope of x² between x=4 and x=6.","o":["11","10","12","13"],"a":1,"why":"The difference quotient is 2x+h with h=2."},{"q":"Find the derivative of the constant 5.","o":["1","0","2","3"],"a":1,"why":"The difference quotient is zero."},{"q":"Find the derivative of 5x+2.","o":["6","7","5","8"],"a":2,"why":"The difference quotient simplifies to the coefficient of x."},{"q":"Find the derivative of x² at x=5.","o":["11","12","13","10"],"a":3,"why":"The quotient is 2x+h, tending to 2x."},{"q":"Find the derivative of x³ at x=5.","o":["75","76","77","78"],"a":0,"why":"Expand (x+h)³ and divide by h."},{"q":"Find the derivative of 1/x at x=5.","o":["0.96","−1/25","1.96","2.96"],"a":1,"why":"The quotient is −1/[x(x+h)]."},{"q":"Find the secant slope of x² between x=5 and x=7.","o":["13","14","12","15"],"a":2,"why":"The difference quotient is 2x+h with h=2."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Constant k','Linear kx+1','Quadratic x²','Cubic x³','Reciprocal 1/x'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});for(const [name,value,min,max,step] of [['Point x',1,-5,5,.25],['Coefficient k',2,-5,5,1],['Interval h',1,-2,2,.05],['Approximation rows',4,1,5,1]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type=name==='Interval h'?'range':'number';input.min=min;input.max=max;input.step=step;input.value=value;label.append(input);root.append(label)}const inputs=[...root.querySelectorAll('input')],fmt=v=>Number(v.toPrecision(8)).toString();function calculate(){out.replaceChildren();const [x,k,h,p]=inputs.map(x=>Number(x.value)),m=Number(modes.value),add=s=>{const q=document.createElement('p');q.textContent=s;q.style.overflowWrap='anywhere';out.append(q)};if(inputs.some(x=>!x.value.trim())||[x,k,h,p].some((v,i)=>!Number.isFinite(v)||v<Number(inputs[i].min)||v>Number(inputs[i].max))||!Number.isInteger(p)||h===0||(m===4&&(x===0||Math.abs(x+h)<1e-10))){add('Choose a nonzero h and valid domain points.');return}const f=[t=>k,t=>k*t+1,t=>t*t,t=>t*t*t,t=>1/t][m],q=t=>[0,k,2*x+t,3*x*x+3*x*t+t*t,-1/(x*(x+t))][m],D=[0,k,2*x,3*x*x,-1/(x*x)][m],S=q(h),y=f(x);add('f(x) = '+['k','kx+1','x²','x³','1/x'][m]+'; x = '+x+'; h = '+h);add('Difference quotient = [f(x+h)−f(x)]/h');add('= ('+fmt(f(x+h))+' − '+fmt(y)+') / '+h+' = '+fmt(S));add('Simplified quotient: '+['0','k','2x+h','3x²+3xh+h²','−1/[x(x+h)]'][m]);add('As h→0, derivative = '+fmt(D));const table=document.createElement('table');table.style.width='100%';const row=values=>{const tr=document.createElement('tr');values.forEach(v=>{const td=document.createElement('td');td.textContent=v;td.style.padding='4px';tr.append(td)});table.append(tr)};row(['h left','Slope','h right','Slope']);for(let i=1;i<=p;i++){const d=10**(-i);row([-d,Number.isFinite(q(-d))?fmt(q(-d)):'undefined',d,Number.isFinite(q(d))?fmt(q(d)):'undefined'])}out.append(table);const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 300');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Function with secant and tangent slopes');const el=(tag,attrs)=>{const q=document.createElementNS(ns,tag);for(const [key,v] of Object.entries(attrs))q.setAttribute(key,v);svg.append(q);return q},span=Math.max(1,Math.abs(h)*1.3),range=Math.max(1,Math.abs(f(x+h)-y),Math.abs(D*span),Math.abs(S*span))*1.4,X=t=>170+145*(t-x)/span,Y=t=>150-120*(t-y)/range;const defs=el('defs',{}),clip=document.createElementNS(ns,'clipPath');clip.setAttribute('id','derivativeClip');const rect=document.createElementNS(ns,'rect');for(const [key,v] of Object.entries({x:20,y:20,width:300,height:260}))rect.setAttribute(key,v);clip.append(rect);defs.append(clip);for(let i=-4;i<=4;i++){el('line',{x1:X(x+i*span/4),x2:X(x+i*span/4),y1:20,y2:280,stroke:'#94a3b8','stroke-opacity':.25});el('line',{x1:20,x2:320,y1:Y(y+i*range/4),y2:Y(y+i*range/4),stroke:'#94a3b8','stroke-opacity':.25})}let path='',prev=null;for(let i=0;i<=300;i++){const t=x-span+2*span*i/300,w=f(t);if(!Number.isFinite(w)||(m===4&&Math.abs(t)<.00001)){prev=null;continue}path+=(prev===null||(m===4&&prev*t<0)?'M':'L')+X(t)+' '+Y(w)+' ';prev=t}el('path',{d:path,fill:'none',stroke:'#2563eb','stroke-width':2,'clip-path':'url(#derivativeClip)'});for(const [s,color,dash] of [[S,'#16a34a','none'],[D,'#9333ea','5 3']])el('line',{x1:X(x-span),x2:X(x+span),y1:Y(y-s*span),y2:Y(y+s*span),stroke:color,'stroke-width':2,'stroke-dasharray':dash,'clip-path':'url(#derivativeClip)'});for(const [t,label] of [[x,'P'],[x+h,'Q']]){el('circle',{cx:X(t),cy:Y(f(t)),r:4,fill:'#d97706'});el('text',{x:X(t)+5,y:Y(f(t))-7,fill:'currentColor','font-size':12}).textContent=label}out.append(svg);add('Blue: function; green: secant; purple dashed: tangent.');}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11FirstPrinciples={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
