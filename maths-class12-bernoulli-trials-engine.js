/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-bernoulli-trials","title":"Bernoulli Trials","chapter":"Probability","cards":[["Bernoulli experiment","A trial has two classified outcomes, success and failure, with probabilities p and 1−p."],["Repeated trials","Bernoulli trials are independent and have the same success probability. Multiply probabilities along a specified sequence."],["Success count","For n independent Bernoulli trials, the success count has mean np and variance np(1−p). A single indicator has mean p and variance p(1−p)."]]}];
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
function build(id){if(id!=="class12-bernoulli-trials")throw Error('Unknown topic');return [{"q":"A Bernoulli trial has success probability 2/10. Failure probability?","o":["8/10","7/10","9/10","0"],"a":0,"why":"Subtract p from one."},{"q":"2 independent fair coin tosses: probability all heads?","o":["1/5","1/4","1/3","1"],"a":1,"why":"Multiply n factors of 1/2."},{"q":"For 2 independent trials with p=1/3, expected successes?","o":["3/3","1/3","2/3","0"],"a":2,"why":"Use np."},{"q":"For 2 independent trials with p=1/2, variance of success count?","o":["3/4","1/4","0","2/4"],"a":3,"why":"Use np(1−p)."},{"q":"A fair 6-sided die is rolled repeatedly. Success means rolling 1. Probability of failure on each roll?","o":["5/6","4/6","1/6","1"],"a":0,"why":"All faces except 1 are failures."},{"q":"A factory independently produces items with defect probability 1/6. Probability of two successive defects?","o":["1/6","1/36","1/37","0"],"a":1,"why":"Multiply independent defect probabilities."},{"q":"A Bernoulli trial has success probability 3/10. Failure probability?","o":["6/10","8/10","7/10","0"],"a":2,"why":"Subtract p from one."},{"q":"3 independent fair coin tosses: probability all heads?","o":["1/9","1/7","1","1/8"],"a":3,"why":"Multiply n factors of 1/2."},{"q":"For 3 independent trials with p=1/3, expected successes?","o":["3/3","4/3","2/3","0"],"a":0,"why":"Use np."},{"q":"For 3 independent trials with p=1/2, variance of success count?","o":["4/4","3/4","2/4","0"],"a":1,"why":"Use np(1−p)."},{"q":"A fair 7-sided die is rolled repeatedly. Success means rolling 1. Probability of failure on each roll?","o":["5/7","1/7","6/7","1"],"a":2,"why":"All faces except 1 are failures."},{"q":"A factory independently produces items with defect probability 1/7. Probability of two successive defects?","o":["1/7","1/50","0","1/49"],"a":3,"why":"Multiply independent defect probabilities."},{"q":"A Bernoulli trial has success probability 4/10. Failure probability?","o":["6/10","5/10","7/10","0"],"a":0,"why":"Subtract p from one."},{"q":"4 independent fair coin tosses: probability all heads?","o":["1/17","1/16","1/15","1"],"a":1,"why":"Multiply n factors of 1/2."},{"q":"For 4 independent trials with p=1/3, expected successes?","o":["5/3","3/3","4/3","0"],"a":2,"why":"Use np."},{"q":"For 4 independent trials with p=1/2, variance of success count?","o":["5/4","3/4","0","4/4"],"a":3,"why":"Use np(1−p)."},{"q":"A fair 8-sided die is rolled repeatedly. Success means rolling 1. Probability of failure on each roll?","o":["7/8","6/8","1/8","1"],"a":0,"why":"All faces except 1 are failures."},{"q":"A factory independently produces items with defect probability 1/8. Probability of two successive defects?","o":["1/8","1/64","1/65","0"],"a":1,"why":"Multiply independent defect probabilities."},{"q":"A Bernoulli trial has success probability 5/10. Failure probability?","o":["4/10","6/10","5/10","0"],"a":2,"why":"Subtract p from one."},{"q":"5 independent fair coin tosses: probability all heads?","o":["1/33","1/31","1","1/32"],"a":3,"why":"Multiply n factors of 1/2."},{"q":"For 5 independent trials with p=1/3, expected successes?","o":["5/3","6/3","4/3","0"],"a":0,"why":"Use np."},{"q":"For 5 independent trials with p=1/2, variance of success count?","o":["6/4","5/4","4/4","0"],"a":1,"why":"Use np(1−p)."},{"q":"A fair 9-sided die is rolled repeatedly. Success means rolling 1. Probability of failure on each roll?","o":["7/9","1/9","8/9","1"],"a":2,"why":"All faces except 1 are failures."},{"q":"A factory independently produces items with defect probability 1/9. Probability of two successive defects?","o":["1/9","1/82","0","1/81"],"a":3,"why":"Multiply independent defect probabilities."},{"q":"A Bernoulli trial has success probability 6/10. Failure probability?","o":["4/10","3/10","5/10","0"],"a":0,"why":"Subtract p from one."},{"q":"6 independent fair coin tosses: probability all heads?","o":["1/65","1/64","1/63","1"],"a":1,"why":"Multiply n factors of 1/2."},{"q":"For 6 independent trials with p=1/3, expected successes?","o":["7/3","5/3","6/3","0"],"a":2,"why":"Use np."},{"q":"For 6 independent trials with p=1/2, variance of success count?","o":["7/4","5/4","0","6/4"],"a":3,"why":"Use np(1−p)."},{"q":"A fair 10-sided die is rolled repeatedly. Success means rolling 1. Probability of failure on each roll?","o":["9/10","8/10","1/10","1"],"a":0,"why":"All faces except 1 are failures."},{"q":"A factory independently produces items with defect probability 1/10. Probability of two successive defects?","o":["1/10","1/100","1/101","0"],"a":1,"why":"Multiply independent defect probabilities."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');mode.replaceChildren();['Single Bernoulli variable','Repeated independent trials','Coins','Dice','Manufacturing defects'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const m=+mode.value;fields=[['Trials',m===0?1:4],['Success weight',[1,3,1,1,2][m]],['Failure weight',[1,7,1,5,98][m]],['Target successes',1]].map(([name,v],j)=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='1';i.value=v;i.disabled=m===0&&j===0;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)},v=fields.map(i=>Number(i.value)),[n,a,b,k]=v;if(fields.some(i=>!i.value.trim())||!v.every(Number.isSafeInteger)||n<1||n>20||a<0||b<0||a>10000||b>10000||a+b===0||k<0||k>n){line('Use 1–20 trials, nonnegative integer weights up to 10000, and target successes from 0 to n.');return}const A=BigInt(a),B=BigInt(b),T=A+B,D=T**BigInt(n),gcd=(x,y)=>y?gcd(y,x%y):x,frac=(x,y)=>{const g=gcd(x,y);return (x/g)+'/'+(y/g)},choose=(n,k)=>{let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z};const rows=Array.from({length:n+1},(_,j)=>choose(n,j)*A**BigInt(j)*B**BigInt(n-j));line('Step 1: p = '+frac(A,T)+'; q = '+frac(B,T)+'; independent trials with constant p.');line('Step 2: a specified sequence of '+k+' successes has probability '+frac(A**BigInt(k)*B**BigInt(n-k),D));line('Step 3: multiply by '+choose(n,k)+' possible sequences: P(X='+k+') = '+frac(rows[k],D));line('Expected successes = '+frac(BigInt(n)*A,T)+'; variance = '+frac(BigInt(n)*A*B,T*T));line('Exact normalization check: '+frac(rows.reduce((s,w)=>s+w,0n),D));const p=a/(a+b),q=1-p;line('Numerical check: '+(Number(choose(n,k))*p**k*q**(n-k)).toPrecision(10));const table=document.createElement('table');rows.forEach((w,j)=>{const tr=document.createElement('tr');[j,frac(w,D),(Number(w)/Number(D)).toPrecision(6)].forEach(s=>{const td=document.createElement('td');td.textContent=s;td.style.padding='4px';tr.append(td)});table.append(tr)});out.append(table);const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 330');svg.setAttribute('role','img');svg.setAttribute('aria-label','Success count distribution and probability tree');function el(tag,attrs,txt){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));if(txt!==undefined)z.textContent=txt;svg.append(z)}const dx=300/rows.length;rows.forEach((w,j)=>{const ht=120*Number(w)/Number(D);el('rect',{x:20+j*dx,y:140-ht,width:dx*.75,height:ht,fill:j===k?'#16a34a':'#64748b'});el('text',{x:20+j*dx,y:155,fill:'currentColor','font-size':10},j)});el('text',{x:20,y:180,fill:'currentColor','font-size':11},'Probability tree (first '+Math.min(n,2)+' trials)');function branch(x,y,z,w,label,color){el('line',{x1:x,y1:y,x2:z,y2:w,stroke:color,'stroke-width':2});el('text',{x:(x+z)/2,y:(y+w)/2-5,fill:'currentColor','font-size':10},label)}branch(15,250,120,215,frac(A,T),'#16a34a');branch(15,250,120,285,frac(B,T),'#64748b');el('text',{x:125,y:215,fill:'currentColor','font-size':10},'S');el('text',{x:125,y:285,fill:'currentColor','font-size':10},'F');if(n>1){[215,285].forEach(y=>{branch(140,y,280,y-17,frac(A,T),'#16a34a');branch(140,y,280,y+17,frac(B,T),'#64748b')})}out.append(svg)}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12Bernoulli={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
