/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-sum-of-n-terms","title":"Sum of n Terms","chapter":"Sequences and Series","cards":[["Summation and partial sums","Σ from k=1 to n of a_k means a_1+…+a_n. S_0=0 and a_n=S_n−S_(n−1)."],["Arithmetic and geometric series","AP: S_n=n[2a+(n−1)d]/2. GP: S_n=a(1−r^n)/(1−r) for r≠1, and na for r=1."],["Unknown counts and applications","Set the appropriate sum formula equal to the target and retain positive integer solutions. Multiple counts can match when terms change sign. Regularly increasing savings form an AP; repeated proportional growth forms a GP."]]}];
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
function build(id){if(id!=="class11-sum-of-n-terms")throw Error('Unknown topic');return [{"q":"Evaluate Σ(k=1 to 5) k.","o":["15","16","14","17"],"a":0,"why":"Use n(n+1)/2."},{"q":"Find the sum of 5 AP terms with a=2, d=3.","o":["41","40","39","42"],"a":1,"why":"Use n[2a+(n−1)d]/2."},{"q":"Find the sum of 5 GP terms with a=2, r=2.","o":["63","61","62","64"],"a":2,"why":"Use a(r^n−1)/(r−1)."},{"q":"An AP has a=2, d=3 and sum 40. How many terms were added?","o":["6","4","7","5"],"a":3,"why":"Solve the sum equation for a positive integer n."},{"q":"If S_k=k², find term 5.","o":["9","10","8","11"],"a":0,"why":"Subtract S_(n−1) from S_n."},{"q":"A worker saves ₹2 on day one and ₹3 more each following day. Total after 5 days?","o":["41","40","39","42"],"a":1,"why":"The savings form an arithmetic series."},{"q":"Evaluate Σ(k=1 to 6) k.","o":["22","20","21","23"],"a":2,"why":"Use n(n+1)/2."},{"q":"Find the sum of 6 AP terms with a=3, d=3.","o":["64","62","65","63"],"a":3,"why":"Use n[2a+(n−1)d]/2."},{"q":"Find the sum of 6 GP terms with a=3, r=2.","o":["189","190","188","191"],"a":0,"why":"Use a(r^n−1)/(r−1)."},{"q":"An AP has a=3, d=3 and sum 63. How many terms were added?","o":["7","6","5","8"],"a":1,"why":"Solve the sum equation for a positive integer n."},{"q":"If S_k=k², find term 6.","o":["12","10","11","13"],"a":2,"why":"Subtract S_(n−1) from S_n."},{"q":"A worker saves ₹3 on day one and ₹3 more each following day. Total after 6 days?","o":["64","62","65","63"],"a":3,"why":"The savings form an arithmetic series."},{"q":"Evaluate Σ(k=1 to 7) k.","o":["28","29","27","30"],"a":0,"why":"Use n(n+1)/2."},{"q":"Find the sum of 7 AP terms with a=4, d=3.","o":["92","91","90","93"],"a":1,"why":"Use n[2a+(n−1)d]/2."},{"q":"Find the sum of 7 GP terms with a=4, r=2.","o":["509","507","508","510"],"a":2,"why":"Use a(r^n−1)/(r−1)."},{"q":"An AP has a=4, d=3 and sum 91. How many terms were added?","o":["8","6","9","7"],"a":3,"why":"Solve the sum equation for a positive integer n."},{"q":"If S_k=k², find term 7.","o":["13","14","12","15"],"a":0,"why":"Subtract S_(n−1) from S_n."},{"q":"A worker saves ₹4 on day one and ₹3 more each following day. Total after 7 days?","o":["92","91","90","93"],"a":1,"why":"The savings form an arithmetic series."},{"q":"Evaluate Σ(k=1 to 8) k.","o":["37","35","36","38"],"a":2,"why":"Use n(n+1)/2."},{"q":"Find the sum of 8 AP terms with a=5, d=3.","o":["125","123","126","124"],"a":3,"why":"Use n[2a+(n−1)d]/2."},{"q":"Find the sum of 8 GP terms with a=5, r=2.","o":["1275","1276","1274","1277"],"a":0,"why":"Use a(r^n−1)/(r−1)."},{"q":"An AP has a=5, d=3 and sum 124. How many terms were added?","o":["9","8","7","10"],"a":1,"why":"Solve the sum equation for a positive integer n."},{"q":"If S_k=k², find term 8.","o":["16","14","15","17"],"a":2,"why":"Subtract S_(n−1) from S_n."},{"q":"A worker saves ₹5 on day one and ₹3 more each following day. Total after 8 days?","o":["125","123","126","124"],"a":3,"why":"The savings form an arithmetic series."},{"q":"Evaluate Σ(k=1 to 9) k.","o":["45","46","44","47"],"a":0,"why":"Use n(n+1)/2."},{"q":"Find the sum of 9 AP terms with a=6, d=3.","o":["163","162","161","164"],"a":1,"why":"Use n[2a+(n−1)d]/2."},{"q":"Find the sum of 9 GP terms with a=6, r=2.","o":["3067","3065","3066","3068"],"a":2,"why":"Use a(r^n−1)/(r−1)."},{"q":"An AP has a=6, d=3 and sum 162. How many terms were added?","o":["10","8","11","9"],"a":3,"why":"Solve the sum equation for a positive integer n."},{"q":"If S_k=k², find term 9.","o":["17","18","16","19"],"a":0,"why":"Subtract S_(n−1) from S_n."},{"q":"A worker saves ₹6 on day one and ₹3 more each following day. Total after 9 days?","o":["163","162","161","164"],"a":1,"why":"The savings form an arithmetic series."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Arithmetic series','Geometric series','Natural number summation','Find AP term count','Find GP term count','Daily savings'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});for(const [name,value,min,max,step] of [['First term a',2,-100,100,0.1],['Difference d / ratio r',3,-10,10,0.1],['Number of terms / search limit',6,1,30,1],['Target sum',57,-1e15,1e15,0.1]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.min=min;input.max=max;input.step=step;input.value=value;label.append(input);root.append(label)}const inputs=[...root.querySelectorAll('input')],fmt=v=>Number(v.toPrecision(10)).toString();function calculate(){out.replaceChildren();const [a,d,n,target]=inputs.map(x=>Number(x.value)),m=Number(modes.value),gp=m===1||m===4,search=m===3||m===4;root.children[0].hidden=root.children[1].hidden=m===2;root.children[3].hidden=!search;if(!Number.isInteger(n)||n<1||n>30||(m!==2&&(!inputs[0].value.trim()||!inputs[1].value.trim()||!Number.isFinite(a)||Math.abs(a)>100||!Number.isFinite(d)||Math.abs(d)>10))||(search&&(!inputs[3].value.trim()||!Number.isFinite(target)||Math.abs(target)>1e15))||(m===5&&(a<0||a+(n-1)*d<0))){out.textContent='Enter valid inputs within the indicated ranges. Savings must be nonnegative.';return}const terms=Array.from({length:n},(_,i)=>m===2?i+1:gp?a*d**i:a+i*d),sums=[0];terms.forEach(v=>sums.push(sums[sums.length-1]+v));const add=s=>{const p=document.createElement('p');p.textContent=s;p.style.overflowWrap='anywhere';out.append(p)};add(m===2?'Σ k, k=1 to '+n:gp?'Σ a × r^(k−1), k=1 to '+n:'Σ [a+(k−1)d], k=1 to '+n);add(m===2?'S = '+n+' × '+(n+1)+' / 2 = '+fmt(sums[n]):gp?(d===1?'S = n × a = '+fmt(sums[n]):'S = '+a+' × (1−('+d+')^'+n+') / (1−('+d+')) = '+fmt(sums[n])):'S = '+n+' × [2 × '+a+' + ('+n+'−1) × ('+d+')] / 2 = '+(m===5?'₹':'')+fmt(sums[n]));if(search){const matches=sums.map((v,i)=>i>0&&Math.abs(v-target)<=1e-9*Math.max(1,Math.abs(target))?i:0).filter(Boolean);add('Search positive integer counts 1 through '+n+' for sum '+target+'.');add(matches.length?'Matching counts (within numerical tolerance): '+matches.join(', '):'No matching count within this search range.')}const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 360 220');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Cumulative partial sum graph');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))z.setAttribute(k,v);svg.append(z);return z},lo=Math.min(...sums),hi=Math.max(...sums),x=i=>30+300*i/n,y=v=>hi===lo?100:180-150*(v-lo)/(hi-lo);el('line',{x1:30,y1:y(0),x2:330,y2:y(0),stroke:'#94a3b8'});el('polyline',{points:sums.map((v,i)=>x(i)+','+y(v)).join(' '),fill:'none',stroke:'#2563eb','stroke-width':2});sums.forEach((v,i)=>{el('circle',{cx:x(i),cy:y(v),r:3,fill:'#2563eb'});if(n<=8||i===0||i===n)el('text',{x:x(i),y:y(v)-8,'text-anchor':'middle','font-size':9,fill:'currentColor'}).textContent=fmt(v)});el('text',{x:180,y:210,'text-anchor':'middle','font-size':11,fill:'currentColor'}).textContent='Number of terms';out.append(svg);const list=document.createElement('div');list.style.display='flex';list.style.flexWrap='wrap';list.style.gap='6px';const detail=document.createElement('p');detail.setAttribute('aria-live','polite');terms.forEach((v,i)=>{const btn=document.createElement('button');btn.type='button';btn.textContent='S'+(i+1)+': '+fmt(sums[i+1]);btn.style.border='1px solid #cbd5e1';btn.style.padding='6px';btn.style.borderRadius='5px';btn.onclick=()=>{detail.textContent='S'+(i+1)+' = '+fmt(sums[i])+' + '+fmt(v)+' = '+fmt(sums[i+1])};list.append(btn)});out.append(list,detail);list.firstChild.click();}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11SumTerms={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
