/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-proving-summation-identities","title":"Proving Summation Identities","chapter":"Principle of Mathematical Induction","cards":[["Natural numbers and squares","Σi = n(n+1)/2; Σi² = n(n+1)(2n+1)/6, with i from 1 to n."],["Sum of cubes","Σi³ = [n(n+1)/2]². Add (k+1)³ to the assumed formula and factor to obtain [(k+1)(k+2)/2]²."],["Arithmetic sequences","For first term a and common difference d, Sₙ = n[2a+(n−1)d]/2. Odd sums are n²; even sums are n(n+1). Geometric sums are a(1−rⁿ)/(1−r) for r≠1, and na for r=1. Verify n=1, assume the formula at k, then add the next term."]]}];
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
function build(id){if(id!=="class11-proving-summation-identities")throw Error('Unknown topic');return [{"q":"Find 1 + 2 + … + 3.","o":["6","7","9","3"],"a":0,"why":"Use n(n+1)/2."},{"q":"Find 1² + 2² + … + 3².","o":["15","14","17","11"],"a":1,"why":"Use n(n+1)(2n+1)/6."},{"q":"Find 1³ + 2³ + … + 3³.","o":["37","39","36","33"],"a":2,"why":"Use [n(n+1)/2]²."},{"q":"Find the sum of the first 3 terms of the arithmetic sequence 3, 7, 11, ….","o":["22","24","18","21"],"a":3,"why":"Use n[2a+(n−1)d]/2 with a=3 and d=4."},{"q":"Find 1 + 2 + … + 4.","o":["10","11","14","6"],"a":0,"why":"Use n(n+1)/2."},{"q":"Find 1² + 2² + … + 4².","o":["31","30","34","26"],"a":1,"why":"Use n(n+1)(2n+1)/6."},{"q":"Find 1³ + 2³ + … + 4³.","o":["101","104","100","96"],"a":2,"why":"Use [n(n+1)/2]²."},{"q":"Find the sum of the first 4 terms of the arithmetic sequence 3, 7, 11, ….","o":["37","40","32","36"],"a":3,"why":"Use n[2a+(n−1)d]/2 with a=3 and d=4."},{"q":"Find 1 + 2 + … + 5.","o":["15","16","20","10"],"a":0,"why":"Use n(n+1)/2."},{"q":"Find 1² + 2² + … + 5².","o":["56","55","60","50"],"a":1,"why":"Use n(n+1)(2n+1)/6."},{"q":"Find 1³ + 2³ + … + 5³.","o":["226","230","225","220"],"a":2,"why":"Use [n(n+1)/2]²."},{"q":"Find the sum of the first 5 terms of the arithmetic sequence 3, 7, 11, ….","o":["56","60","50","55"],"a":3,"why":"Use n[2a+(n−1)d]/2 with a=3 and d=4."},{"q":"Find 1 + 2 + … + 6.","o":["21","22","27","15"],"a":0,"why":"Use n(n+1)/2."},{"q":"Find 1² + 2² + … + 6².","o":["92","91","97","85"],"a":1,"why":"Use n(n+1)(2n+1)/6."},{"q":"Find 1³ + 2³ + … + 6³.","o":["442","447","441","435"],"a":2,"why":"Use [n(n+1)/2]²."},{"q":"Find the sum of the first 6 terms of the arithmetic sequence 3, 7, 11, ….","o":["79","84","72","78"],"a":3,"why":"Use n[2a+(n−1)d]/2 with a=3 and d=4."},{"q":"Find 1 + 2 + … + 7.","o":["28","29","35","21"],"a":0,"why":"Use n(n+1)/2."},{"q":"Find 1² + 2² + … + 7².","o":["141","140","147","133"],"a":1,"why":"Use n(n+1)(2n+1)/6."},{"q":"Find 1³ + 2³ + … + 7³.","o":["785","791","784","777"],"a":2,"why":"Use [n(n+1)/2]²."},{"q":"Find the sum of the first 7 terms of the arithmetic sequence 3, 7, 11, ….","o":["106","112","98","105"],"a":3,"why":"Use n[2a+(n−1)d]/2 with a=3 and d=4."},{"q":"Find 1 + 2 + … + 8.","o":["36","37","44","28"],"a":0,"why":"Use n(n+1)/2."},{"q":"Find 1² + 2² + … + 8².","o":["205","204","212","196"],"a":1,"why":"Use n(n+1)(2n+1)/6."},{"q":"Find 1³ + 2³ + … + 8³.","o":["1297","1304","1296","1288"],"a":2,"why":"Use [n(n+1)/2]²."},{"q":"Find the sum of the first 8 terms of the arithmetic sequence 3, 7, 11, ….","o":["137","144","128","136"],"a":3,"why":"Use n[2a+(n−1)d]/2 with a=3 and d=4."},{"q":"Find 1 + 2 + … + 9.","o":["45","46","54","36"],"a":0,"why":"Use n(n+1)/2."},{"q":"Find 1² + 2² + … + 9².","o":["286","285","294","276"],"a":1,"why":"Use n(n+1)(2n+1)/6."},{"q":"Find 1³ + 2³ + … + 9³.","o":["2026","2034","2025","2016"],"a":2,"why":"Use [n(n+1)/2]²."},{"q":"Find the sum of the first 9 terms of the arithmetic sequence 3, 7, 11, ….","o":["172","180","162","171"],"a":3,"why":"Use n[2a+(n−1)d]/2 with a=3 and d=4."},{"q":"Find 1 + 2 + … + 10.","o":["55","56","65","45"],"a":0,"why":"Use n(n+1)/2."},{"q":"Find 1² + 2² + … + 10².","o":["386","385","395","375"],"a":1,"why":"Use n(n+1)(2n+1)/6."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();for(const [name,value] of [['Induction index k',5],['First term a (AP/GP)',3],['AP common difference d',4],['GP integer ratio r',2]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.step=1;input.value=value;label.append(input);root.append(label)}['Natural numbers','Squares','Cubes','Arithmetic sequence','Odd numbers','Even numbers','Geometric series'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});function calculate(){out.replaceChildren();const inputs=[...root.querySelectorAll('input')],[k,a,d,r]=inputs.map(x=>Number(x.value)),m=Number(modes.value);if(inputs.some(x=>!x.value.trim())||!Number.isInteger(k)||k<1||k>50||![a,d].every(x=>Number.isInteger(x)&&Math.abs(x)<=1000)||!Number.isInteger(r)||Math.abs(r)>10){out.textContent='Enter integer k from 1 to 50, integer a,d within ±1000 and integer r within ±10.';return}const A=BigInt(a),D=BigInt(d),R=BigInt(r),term=n=>{const N=BigInt(n);return [N,N*N,N**3n,A+(N-1n)*D,2n*N-1n,2n*N,A*R**(N-1n)][m]},F=n=>{const N=BigInt(n);return [N*(N+1n)/2n,N*(N+1n)*(2n*N+1n)/6n,(N*(N+1n)/2n)**2n,N*(2n*A+(N-1n)*D)/2n,N*N,N*(N+1n),R===1n?N*A:A*(1n-R**N)/(1n-R)][m]},sum=n=>Array.from({length:n},(_,i)=>term(i+1)).reduce((x,y)=>x+y,0n),formula=['n(n+1)/2','n(n+1)(2n+1)/6','[n(n+1)/2]²','n[2a+(n−1)d]/2','n²','n(n+1)',r===1?'na':'a(1−rⁿ)/(1−r)'][m],proof=['k(k+1)/2 + (k+1) = (k+1)(k+2)/2','k(k+1)(2k+1)/6 + (k+1)² = (k+1)(k+2)(2k+3)/6','[k(k+1)/2]² + (k+1)³ = [(k+1)(k+2)/2]²','k[2a+(k−1)d]/2 + a+kd = (k+1)[2a+kd]/2','k² + (2k+1) = (k+1)²','k(k+1) + 2(k+1) = (k+1)(k+2)',r===1?'ka + a = (k+1)a':'a(1−r^k)/(1−r) + ar^k = a(1−r^(k+1))/(1−r)'][m],hyp=['k(k+1)/2','k(k+1)(2k+1)/6','[k(k+1)/2]²','k[2a+(k−1)d]/2','k²','k(k+1)',r===1?'ka':'a(1−r^k)/(1−r)'][m],rows=[['Formula','S(n) = '+formula],['1. Base case','P(1): '+term(1)+' = '+F(1)],['2. Induction hypothesis','Assume S(k) = '+hyp+' for arbitrary positive k. Example: '+sum(k)+' = '+F(k)],['3. Inductive step',proof+'. Numerical example: '+F(k)+' + ('+term(k+1)+') = '+F(k+1)+'; direct sum = '+sum(k+1)],['4. Numerical verification',sum(k)===F(k)&&sum(k+1)===F(k+1)&&F(k)+term(k+1)===F(k+1)?'Exact integer agreement at k and k+1.':'Mismatch'],['5. Conclusion','The base case and symbolic identity prove the formula for every positive integer. Numerical agreement alone is not proof.']];for(const [name,detail] of rows){const card=document.createElement('div');card.style.cssText='border:1px solid #cbd5e1;border-radius:8px;padding:12px;margin:8px 0;overflow-wrap:anywhere';const p=document.createElement('strong');p.textContent=name;card.append(p);const v=document.createElement('p');v.textContent=detail;card.append(v);out.append(card)}}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11Summation={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
