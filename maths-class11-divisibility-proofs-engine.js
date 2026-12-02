/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-divisibility-proofs","title":"Divisibility Proofs","chapter":"Principle of Mathematical Induction","cards":[["Polynomial divisibility","n(n+1) is divisible by 2; n³−n is divisible by 6. Also n(n+1)(n+2) is divisible by 6. Factor consecutive integers or use induction."],["Exponential divisibility","For integer b≥2, bⁿ−1 is divisible by b−1. 3ⁿ−1 is divisible by 2. If 3ᵏ−1=2q, then 3ᵏ⁺¹−1=3(3ᵏ−1)+2=2(3q+1)."],["Modular arithmetic and induction","For positive m, N=mq+r with 0≤r<m. m divides N exactly when N ≡ 0 (mod m). Verify the base case, assume P(k), and express P(k+1) as a multiple of m using the hypothesis."]]}];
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
function build(id){if(id!=="class11-divisibility-proofs")throw Error('Unknown topic');return [{"q":"What is the quotient when 2(2+1) is divided by 2?","o":["3","4","5","2"],"a":0,"why":"Consecutive integers have an even product."},{"q":"What is the quotient when 3^2 − 1 is divided by 2?","o":["5","4","6","3"],"a":1,"why":"3 ≡ 1 (mod 2), so 3^n − 1 is even."},{"q":"What is the quotient when 2³ − 2 is divided by 6?","o":["2","3","1","0"],"a":2,"why":"The product (n−1)n(n+1) contains a multiple of 3 and an even integer."},{"q":"What is the quotient when 3(3+1) is divided by 2?","o":["7","8","5","6"],"a":3,"why":"Consecutive integers have an even product."},{"q":"What is the quotient when 3^3 − 1 is divided by 2?","o":["13","14","15","12"],"a":0,"why":"3 ≡ 1 (mod 2), so 3^n − 1 is even."},{"q":"What is the quotient when 3³ − 3 is divided by 6?","o":["5","4","6","3"],"a":1,"why":"The product (n−1)n(n+1) contains a multiple of 3 and an even integer."},{"q":"What is the quotient when 4(4+1) is divided by 2?","o":["11","12","10","9"],"a":2,"why":"Consecutive integers have an even product."},{"q":"What is the quotient when 3^4 − 1 is divided by 2?","o":["41","42","39","40"],"a":3,"why":"3 ≡ 1 (mod 2), so 3^n − 1 is even."},{"q":"What is the quotient when 4³ − 4 is divided by 6?","o":["10","11","12","9"],"a":0,"why":"The product (n−1)n(n+1) contains a multiple of 3 and an even integer."},{"q":"What is the quotient when 5(5+1) is divided by 2?","o":["16","15","17","14"],"a":1,"why":"Consecutive integers have an even product."},{"q":"What is the quotient when 3^5 − 1 is divided by 2?","o":["122","123","121","120"],"a":2,"why":"3 ≡ 1 (mod 2), so 3^n − 1 is even."},{"q":"What is the quotient when 5³ − 5 is divided by 6?","o":["21","22","19","20"],"a":3,"why":"The product (n−1)n(n+1) contains a multiple of 3 and an even integer."},{"q":"What is the quotient when 6(6+1) is divided by 2?","o":["21","22","23","20"],"a":0,"why":"Consecutive integers have an even product."},{"q":"What is the quotient when 3^6 − 1 is divided by 2?","o":["365","364","366","363"],"a":1,"why":"3 ≡ 1 (mod 2), so 3^n − 1 is even."},{"q":"What is the quotient when 6³ − 6 is divided by 6?","o":["36","37","35","34"],"a":2,"why":"The product (n−1)n(n+1) contains a multiple of 3 and an even integer."},{"q":"What is the quotient when 7(7+1) is divided by 2?","o":["29","30","27","28"],"a":3,"why":"Consecutive integers have an even product."},{"q":"What is the quotient when 3^7 − 1 is divided by 2?","o":["1093","1094","1095","1092"],"a":0,"why":"3 ≡ 1 (mod 2), so 3^n − 1 is even."},{"q":"What is the quotient when 7³ − 7 is divided by 6?","o":["57","56","58","55"],"a":1,"why":"The product (n−1)n(n+1) contains a multiple of 3 and an even integer."},{"q":"What is the quotient when 8(8+1) is divided by 2?","o":["37","38","36","35"],"a":2,"why":"Consecutive integers have an even product."},{"q":"What is the quotient when 3^8 − 1 is divided by 2?","o":["3281","3282","3279","3280"],"a":3,"why":"3 ≡ 1 (mod 2), so 3^n − 1 is even."},{"q":"What is the quotient when 8³ − 8 is divided by 6?","o":["84","85","86","83"],"a":0,"why":"The product (n−1)n(n+1) contains a multiple of 3 and an even integer."},{"q":"What is the quotient when 9(9+1) is divided by 2?","o":["46","45","47","44"],"a":1,"why":"Consecutive integers have an even product."},{"q":"What is the quotient when 3^9 − 1 is divided by 2?","o":["9842","9843","9841","9840"],"a":2,"why":"3 ≡ 1 (mod 2), so 3^n − 1 is even."},{"q":"What is the quotient when 9³ − 9 is divided by 6?","o":["121","122","119","120"],"a":3,"why":"The product (n−1)n(n+1) contains a multiple of 3 and an even integer."},{"q":"What is the quotient when 10(10+1) is divided by 2?","o":["55","56","57","54"],"a":0,"why":"Consecutive integers have an even product."},{"q":"What is the quotient when 3^10 − 1 is divided by 2?","o":["29525","29524","29526","29523"],"a":1,"why":"3 ≡ 1 (mod 2), so 3^n − 1 is even."},{"q":"What is the quotient when 10³ − 10 is divided by 6?","o":["166","167","165","164"],"a":2,"why":"The product (n−1)n(n+1) contains a multiple of 3 and an even integer."},{"q":"What is the quotient when 11(11+1) is divided by 2?","o":["67","68","65","66"],"a":3,"why":"Consecutive integers have an even product."},{"q":"What is the quotient when 3^11 − 1 is divided by 2?","o":["88573","88574","88575","88572"],"a":0,"why":"3 ≡ 1 (mod 2), so 3^n − 1 is even."},{"q":"What is the quotient when 11³ − 11 is divided by 6?","o":["221","220","222","219"],"a":1,"why":"The product (n−1)n(n+1) contains a multiple of 3 and an even integer."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();const fields=[];for(const [name,value] of [['Induction index k (1–50)',5],['Power base b (2–20)',5],['Custom modulus (1–1000)',4]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.step=1;input.value=value;label.append(input);root.append(label);fields.push(input)}['n(n+1) divisible by 2','3ⁿ−1 divisible by 2','n³−n divisible by 6','bⁿ−1 divisible by b−1','n(n+1)(n+2) divisible by 6','Custom modular check: bⁿ−1'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});function calculate(){out.replaceChildren();const [k,b,mod]=fields.map(x=>Number(x.value)),m=Number(modes.value);if(fields.some(x=>!x.value.trim())||!Number.isInteger(k)||k<1||k>50||!Number.isInteger(b)||b<2||b>20||!Number.isInteger(mod)||mod<1||mod>1000){out.textContent='Enter integer k from 1 to 50, b from 2 to 20 and modulus from 1 to 1000.';return}const B=BigInt(b),F=n=>{const N=BigInt(n);return [N*(N+1n),3n**N-1n,N**3n-N,B**N-1n,N*(N+1n)*(N+2n),B**N-1n][m]},d=[2n,2n,6n,B-1n,6n,BigInt(mod)][m],proof=['F(k+1)=F(k)+2(k+1)=2(q+k+1)','F(k+1)=3F(k)+2=2(3q+1)','F(k+1)=F(k)+3k(k+1)=6[q+k(k+1)/2], since k(k+1) is even','F(k+1)=bF(k)+(b−1)=(b−1)(bq+1)','F(k+1)=F(k)+3(k+1)(k+2)=6[q+(k+1)(k+2)/2], since consecutive integers have even product'][m],division=n=>{const v=F(n);return 'F('+n+') = '+v+' = '+d+' × '+(v/d)+' + '+(v%d)+'; quotient '+(v/d)+', remainder '+(v%d)},rows=m===5?[['Modular check',division(k)],['Next index',division(k+1)],['Interpretation','A zero remainder establishes divisibility at that index only. For all positive n, bⁿ−1 is divisible by the selected modulus exactly when the modulus divides b−1 (base case and recurrence). Here b−1 mod m = '+((B-1n)%d)]]:[['1. Base case',division(1)],['2. Induction hypothesis','Assume F(k) = '+d+'q for an arbitrary positive integer k and integer q. '+division(k)],['3. Symbolic inductive step',proof],['4. Quotient and remainder',division(k+1)],['5. Modular verification','F(k) mod '+d+' = '+F(k)%d+'; F(k+1) mod '+d+' = '+F(k+1)%d],['6. Conclusion','The base case and symbolic step establish divisibility for all positive integers. Numerical checks alone are not proof.']];for(const [name,detail] of rows){const card=document.createElement('div');card.style.cssText='border:1px solid #cbd5e1;border-radius:8px;padding:12px;margin:8px 0;overflow-wrap:anywhere';const p=document.createElement('strong');p.textContent=name;card.append(p);const v=document.createElement('p');v.textContent=detail;card.append(v);out.append(card)}}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11Divisibility={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
