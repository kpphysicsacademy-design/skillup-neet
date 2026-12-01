/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-special-series","title":"Special Series","chapter":"Sequences and Series","cards":[["Natural, odd and even numbers","Σk=n(n+1)/2; Σ(2k−1)=n²; Σ2k=n(n+1), with k from 1 to n."],["Squares and cubes","Σk²=n(n+1)(2n+1)/6; Σk³=[n(n+1)/2]². The cube sum is the square of the natural number sum."],["Polynomial series and identities","Summation is linear: Σ(Ak³+Bk²+Ck+D)=AΣk³+BΣk²+CΣk+Dn. Partial sums satisfy S_n−S_(n−1)=a_n."]]}];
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
function build(id){if(id!=="class11-special-series")throw Error('Unknown topic');return [{"q":"Find the sum of the first 3 natural numbers.","o":["6","7","5","8"],"a":0,"why":"Use n(n+1)/2."},{"q":"Find the sum of the first 3 positive integer squares.","o":["15","14","13","16"],"a":1,"why":"Use n(n+1)(2n+1)/6."},{"q":"Find the sum of the first 3 positive integer cubes.","o":["37","35","36","38"],"a":2,"why":"Square n(n+1)/2."},{"q":"Find the sum of the first 3 positive odd numbers.","o":["10","8","11","9"],"a":3,"why":"The first n odd numbers sum to n²."},{"q":"Find the sum of the first 3 positive even numbers.","o":["12","13","11","14"],"a":0,"why":"Twice the natural number sum."},{"q":"Evaluate the sum of 2k²+3k+1 for k=1 to 3.","o":["50","49","48","51"],"a":1,"why":"Apply linearity of summation."},{"q":"Find the sum of the first 4 natural numbers.","o":["11","9","10","12"],"a":2,"why":"Use n(n+1)/2."},{"q":"Find the sum of the first 4 positive integer squares.","o":["31","29","32","30"],"a":3,"why":"Use n(n+1)(2n+1)/6."},{"q":"Find the sum of the first 4 positive integer cubes.","o":["100","101","99","102"],"a":0,"why":"Square n(n+1)/2."},{"q":"Find the sum of the first 4 positive odd numbers.","o":["17","16","15","18"],"a":1,"why":"The first n odd numbers sum to n²."},{"q":"Find the sum of the first 4 positive even numbers.","o":["21","19","20","22"],"a":2,"why":"Twice the natural number sum."},{"q":"Evaluate the sum of 2k²+3k+1 for k=1 to 4.","o":["95","93","96","94"],"a":3,"why":"Apply linearity of summation."},{"q":"Find the sum of the first 5 natural numbers.","o":["15","16","14","17"],"a":0,"why":"Use n(n+1)/2."},{"q":"Find the sum of the first 5 positive integer squares.","o":["56","55","54","57"],"a":1,"why":"Use n(n+1)(2n+1)/6."},{"q":"Find the sum of the first 5 positive integer cubes.","o":["226","224","225","227"],"a":2,"why":"Square n(n+1)/2."},{"q":"Find the sum of the first 5 positive odd numbers.","o":["26","24","27","25"],"a":3,"why":"The first n odd numbers sum to n²."},{"q":"Find the sum of the first 5 positive even numbers.","o":["30","31","29","32"],"a":0,"why":"Twice the natural number sum."},{"q":"Evaluate the sum of 2k²+3k+1 for k=1 to 5.","o":["161","160","159","162"],"a":1,"why":"Apply linearity of summation."},{"q":"Find the sum of the first 6 natural numbers.","o":["22","20","21","23"],"a":2,"why":"Use n(n+1)/2."},{"q":"Find the sum of the first 6 positive integer squares.","o":["92","90","93","91"],"a":3,"why":"Use n(n+1)(2n+1)/6."},{"q":"Find the sum of the first 6 positive integer cubes.","o":["441","442","440","443"],"a":0,"why":"Square n(n+1)/2."},{"q":"Find the sum of the first 6 positive odd numbers.","o":["37","36","35","38"],"a":1,"why":"The first n odd numbers sum to n²."},{"q":"Find the sum of the first 6 positive even numbers.","o":["43","41","42","44"],"a":2,"why":"Twice the natural number sum."},{"q":"Evaluate the sum of 2k²+3k+1 for k=1 to 6.","o":["252","250","253","251"],"a":3,"why":"Apply linearity of summation."},{"q":"Find the sum of the first 7 natural numbers.","o":["28","29","27","30"],"a":0,"why":"Use n(n+1)/2."},{"q":"Find the sum of the first 7 positive integer squares.","o":["141","140","139","142"],"a":1,"why":"Use n(n+1)(2n+1)/6."},{"q":"Find the sum of the first 7 positive integer cubes.","o":["785","783","784","786"],"a":2,"why":"Square n(n+1)/2."},{"q":"Find the sum of the first 7 positive odd numbers.","o":["50","48","51","49"],"a":3,"why":"The first n odd numbers sum to n²."},{"q":"Find the sum of the first 7 positive even numbers.","o":["56","57","55","58"],"a":0,"why":"Twice the natural number sum."},{"q":"Evaluate the sum of 2k²+3k+1 for k=1 to 7.","o":["372","371","370","373"],"a":1,"why":"Apply linearity of summation."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Natural numbers','Squares','Cubes','Odd numbers','Even numbers','Polynomial series'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});for(const [name,value,min,max] of [['Number of terms n',5,1,30],['Cubic coefficient A',0,-10,10],['Quadratic coefficient B',2,-10,10],['Linear coefficient C',3,-10,10],['Constant D',1,-10,10]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.min=min;input.max=max;input.step=1;input.value=value;label.append(input);root.append(label)}const inputs=[...root.querySelectorAll('input')];function calculate(){out.replaceChildren();const [n,a,b,c,d]=inputs.map(x=>Number(x.value)),m=Number(modes.value);for(let i=1;i<5;i++)root.children[i].hidden=m!==5;if(!inputs[0].value.trim()||!Number.isInteger(n)||n<1||n>30||(m===5&&(inputs.slice(1).some(x=>!x.value.trim())||![a,b,c,d].every(v=>Number.isInteger(v)&&Math.abs(v)<=10)))){out.textContent='Enter n from 1 to 30 and integer polynomial coefficients from −10 to 10.';return}const N=n*(n+1)/2,Q=n*(n+1)*(2*n+1)/6,R=N*N,terms=Array.from({length:n},(_,i)=>{const k=i+1;return [k,k*k,k**3,2*k-1,2*k,a*k**3+b*k*k+c*k+d][m]}),sums=[0];terms.forEach(v=>sums.push(sums[sums.length-1]+v));const add=s=>{const p=document.createElement('p');p.textContent=s;p.style.overflowWrap='anywhere';out.append(p)};add('Summation from k = 1 to '+n+': '+['k','k²','k³','2k−1','2k',a+'k³ + ('+b+')k² + ('+c+')k + ('+d+')'][m]);add('Step 1: Σk = '+n+' × '+(n+1)+' / 2 = '+N);if(m===1||m===5)add('Σk² = '+n+' × '+(n+1)+' × '+(2*n+1)+' / 6 = '+Q);if(m===2||m===5)add('Σk³ = '+N+'² = '+R);if(m===3)add('Σ(2k−1) = 2 × '+N+' − '+n+' = '+n*n);if(m===4)add('Σ2k = 2 × '+N+' = '+2*N);if(m===5)add('By linearity: '+a+' × '+R+' + ('+b+') × '+Q+' + ('+c+') × '+N+' + ('+d+') × '+n+' = '+sums[n]);add('Final sum = '+sums[n]);const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 360 220');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Cumulative sum graph');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))z.setAttribute(k,v);svg.append(z);return z},lo=Math.min(...sums),hi=Math.max(...sums),x=i=>30+300*i/n,y=v=>hi===lo?100:180-150*(v-lo)/(hi-lo);el('line',{x1:30,y1:y(0),x2:330,y2:y(0),stroke:'#94a3b8'});el('polyline',{points:sums.map((v,i)=>x(i)+','+y(v)).join(' '),fill:'none',stroke:'#2563eb','stroke-width':2});sums.forEach((v,i)=>{el('circle',{cx:x(i),cy:y(v),r:3,fill:'#2563eb'});if(n<=8||i===0||i===n)el('text',{x:x(i),y:y(v)-8,'text-anchor':'middle','font-size':9,fill:'currentColor'}).textContent=v});el('text',{x:180,y:210,'text-anchor':'middle','font-size':11,fill:'currentColor'}).textContent='Number of terms';out.append(svg);const list=document.createElement('div');list.style.display='flex';list.style.flexWrap='wrap';list.style.gap='6px';const detail=document.createElement('p');detail.setAttribute('aria-live','polite');terms.forEach((v,i)=>{const btn=document.createElement('button');btn.type='button';btn.textContent='T'+(i+1)+': '+v;btn.style.border='1px solid #cbd5e1';btn.style.padding='6px';btn.style.borderRadius='5px';btn.onclick=()=>{detail.textContent='S'+(i+1)+' = '+sums[i]+' + ('+v+') = '+sums[i+1]};list.append(btn)});out.append(list,detail);list.firstChild.click();}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11SpecialSeries={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
