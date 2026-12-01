/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-set-notation-and-representation","title":"Set Notation and Representation","chapter":"Sets","cards":[["Roster form","List distinct elements inside braces; order and repetition do not change a set."],["Set-builder form","Specify the domain and defining condition: {x ∈ ℤ | 2 ≤ x ≤ 5} = {2, 3, 4, 5}."],["Membership and cardinality","For A = {2, 3, 4, 5}, 3 ∈ A, 6 ∉ A and n(A) = 4. Here N denotes positive integers."]]}];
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
function build(id){if(id!=="class11-set-notation-and-representation")throw Error('Unknown topic');return [{"q":"Which is the roster form of the vowels in the English alphabet?","o":["{a,e,i,o,u}","{vowels}","{a,b,c,d,e}","{1,2,3,4,5}"],"a":0,"why":"Roster form explicitly lists the distinct elements."},{"q":"Which expression is in roster form?","o":["{x | x is even}","{2,4,6,8}","{x | x>0}","{x∈N | x<5}"],"a":1,"why":"The elements are explicitly listed."},{"q":"The natural numbers less than 5, with N={1,2,3,...}, are: (N = {1,2,3,…}.)","o":["{0,1,2,3,4}","{1,2,3,4,5}","{1,2,3,4}","{2,3,4}"],"a":2,"why":"The natural numbers below 5 are 1, 2, 3 and 4."},{"q":"The first five positive odd integers in roster form are:","o":["{0,2,4,6,8}","{1,2,3,4,5}","{3,5,7,9,11}","{1,3,5,7,9}"],"a":3,"why":"These are the first five positive odd integers."},{"q":"The prime numbers less than 10 in roster form are:","o":["{2,3,5,7}","{1,2,3,5,7}","{2,4,6,8}","{3,5,7,9}"],"a":0,"why":"The primes below 10 are 2, 3, 5 and 7."},{"q":"How are repeated elements treated in roster form?","o":["Listed repeatedly","Listed once","Multiplied","Paired"],"a":1,"why":"A set contains distinct elements, so duplicates are listed once."},{"q":"The set {a,e,i,o,u} is in:","o":["Set-builder form","Interval form","Roster form","Matrix form"],"a":2,"why":"Its elements are explicitly listed."},{"q":"The integers from −2 to 2 inclusive in roster form are:","o":["{−2,−1,1,2}","{−1,0,1}","{0,1,2}","{−2,−1,0,1,2}"],"a":3,"why":"All integers from −2 through 2 are listed."},{"q":"The positive divisors of 6 in roster form are:","o":["{1,2,3,6}","{2,3,6}","{1,6}","{1,2,3}"],"a":0,"why":"1, 2, 3 and 6 are the positive divisors of 6."},{"q":"Which pair represents the same set?","o":["{1,2} and {1,2,3}","{1,2,3} and {3,2,1}","{2,4} and {2,6}","{a,b} and {a,c}"],"a":1,"why":"Order does not affect set equality."},{"q":"The positive square numbers less than 20 in roster form are:","o":["{0,1,4,9,16}","{1,4,9,16,25}","{1,4,9,16}","{4,9,16}"],"a":2,"why":"The positive square numbers below 20 are 1, 4, 9 and 16."},{"q":"If A={1,2,3}, which statement is true?","o":["4∈A","{2}∈A","0∈A","2∈A"],"a":3,"why":"2 is explicitly an element of A."},{"q":"The multiples of 5 from 1 to 20 inclusive are:","o":["{5,10,15,20}","{0,5,10,15,20}","{5,10,15}","{1,5,10,15,20}"],"a":0,"why":"These are exactly the multiples of 5 in the stated interval."},{"q":"Which statement about roster form is correct?","o":["It always uses a rule","It lists elements explicitly","It requires duplicates","It represents only infinite sets"],"a":1,"why":"Roster form explicitly lists the distinct elements."},{"q":"Which is the correct set-builder form of {2,4,6,8,10}? (N = {1,2,3,…}.)","o":["{x ∈ N : x is odd and x ≤ 10}","{x ∈ N : x < 10}","{x ∈ N : x is even and 2 ≤ x ≤ 10}","{x ∈ Z : x is prime}"],"a":2,"why":"The listed elements are positive even integers from 2 through 10."},{"q":"What does the condition x² = 9 select from the integers?","o":["{3}","{-3}","{9}","{-3,3}"],"a":3,"why":"Both 3² and (-3)² equal 9, so the integer solutions are -3 and 3."},{"q":"Which set-builder form represents the odd natural numbers less than 10? (N = {1,2,3,…}.)","o":["{x ∈ N : x is odd, x < 10}","{x ∈ N : x is even, x < 10}","{x ∈ N : x ≤ 10}","{x ∈ Z : x > 10}"],"a":0,"why":"The odd natural numbers below 10 are 1, 3, 5, 7, 9."},{"q":"Which roster form corresponds to {x ∈ N : x is a multiple of 3 and x < 10}? (N = {1,2,3,…}.)","o":["{0,3,6,9}","{3,6,9}","{3,6,9,12}","{1,3,6,9}"],"a":1,"why":"Using positive natural numbers, the multiples of 3 below 10 are 3, 6 and 9."},{"q":"Which expression describes the set of all real numbers greater than 2?","o":["{x ∈ R : x < 2}","{x ∈ R : x ≥ 2}","{x ∈ R : x > 2}","{x ∈ R : x = 2}"],"a":2,"why":"The inequality x > 2 exactly describes all real numbers greater than 2."},{"q":"The set {x ∈ Z : x² < 4} is:","o":["{-2,-1,0,1,2}","{0,1}","{-1,1}","{-1,0,1}"],"a":3,"why":"For integers, x² < 4 gives |x| < 2, so x = -1, 0, 1."},{"q":"Which condition represents the set of prime numbers less than 10? (N = {1,2,3,…}.)","o":["{x ∈ N : x is prime and x < 10}","{x ∈ N : x is composite and x < 10}","{x ∈ Z : x is even}","{x ∈ N : x ≤ 10}"],"a":0,"why":"The defining condition is that x is a natural number, prime, and less than 10."},{"q":"Which is the correct set-builder form for the multiples of 5 from 5 through 25? (N = {1,2,3,…}.)","o":["{x ∈ N : 5 < x < 25}","{x ∈ N : 5 divides x, 5 ≤ x ≤ 25}","{x ∈ N : x is odd}","{x ∈ Z : x = 5}"],"a":1,"why":"The condition 5 divides x together with 5 ≤ x ≤ 25 gives 5, 10, 15, 20, 25."},{"q":"Which notation correctly describes all integers that are negative? (N = {1,2,3,…}.)","o":["{x ∈ Z : x > 0}","{x ∈ N : x < 0}","{x ∈ Z : x < 0}","{x ∈ Z : x = 0}"],"a":2,"why":"Negative integers are precisely integers less than zero."},{"q":"Which condition describes the set of real numbers excluding 0?","o":["{x ∈ R : x = 0}","{x ∈ R : x > 0}","{x ∈ R : x < 0}","{x ∈ R : x ≠ 0}"],"a":3,"why":"The condition x ≠ 0 includes every real number except zero."},{"q":"Which set-builder form represents the factors of 12 in N? (N = {1,2,3,…}.)","o":["{x ∈ N : x divides 12}","{x ∈ N : 12 divides x}","{x ∈ Z : x > 12}","{x ∈ N : x is prime}"],"a":0,"why":"A factor x of 12 satisfies x divides 12."},{"q":"The condition {x ∈ Z : 0 < x < 6} gives:","o":["{0,1,2,3,4,5,6}","{1,2,3,4,5}","{0,1,2,3,4,5}","{1,2,3,4,5,6}"],"a":1,"why":"The strict inequalities exclude both 0 and 6, leaving 1 through 5."},{"q":"Which is the set-builder form of the first five positive odd integers? (N = {1,2,3,…}.)","o":["{x ∈ N : x = 2n, 1 ≤ n ≤ 5}","{x ∈ N : x = n + 1, 1 ≤ n ≤ 5}","{x ∈ N : x = 2n - 1, 1 ≤ n ≤ 5}","{x ∈ N : x = 3n, 1 ≤ n ≤ 5}"],"a":2,"why":"Putting n = 1,2,3,4,5 into x = 2n - 1 gives 1,3,5,7,9."},{"q":"In {x ∈ A : P(x)}, what does x ∈ A specify?","o":["The universal condition is ignored","P(x) must be false","A must be empty","The possible elements come from A"],"a":3,"why":"The notation x ∈ A restricts the variable x to elements of the given set A."},{"q":"Which is equivalent to {x ∈ R : x² = 4}?","o":["{-2,2}","{2}","{-2}","{4}"],"a":0,"why":"The real solutions of x² = 4 are x = -2 and x = 2."},{"q":"Which roster set is represented by {x ∈ Z : x is a divisor of 6}?","o":["{1,2,3,6}","{-6,-3,-2,-1,1,2,3,6}","{2,3,6}","{0,1,2,3,6}"],"a":1,"why":"Over the integers, both positive and negative divisors of 6 are included; zero is not a divisor."}];}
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
 function mode(name){state.mode=name;for(const key of ['quiz','learn','simulator']){$(key+'Panel').hidden=key!==name;$('tab'+key).setAttribute('aria-pressed',String(key===name))}if(name==='learn')makeLearn();if(name==='simulator')makeSimulator()}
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
 function makeSimulator(){
 const root=$('simFields');root.replaceChildren();$('simOutput').textContent='';
 for(const [name,value] of [['Lower integer',2],['Upper integer',5],['Test element',3]]){const label=document.createElement('label');label.textContent=name;const input=document.createElement('input');input.type='number';input.step='1';input.value=value;label.append(input);root.append(label)}
 const modes=$('simMode');modes.replaceChildren();['Roster and cardinality','Membership'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});
 $('simCalculate').onclick=()=>{const inputs=[...root.querySelectorAll('input')], [lo,hi,x]=inputs.map(i=>Number(i.value));const out=$('simOutput');if(inputs.some(i=>!i.value.trim()||!Number.isSafeInteger(Number(i.value)))||lo>hi||hi-lo>100){out.textContent='Enter ordered integer bounds spanning at most 100 and an integer test element.';return}out.textContent=modes.value==='1'?x+(x>=lo&&x<=hi?' ∈ A':' ∉ A'):'A = {'+Array.from({length:hi-lo+1},(_,i)=>lo+i).join(', ')+'}; n(A) = '+(hi-lo+1)};
 }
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
w.SkillUpClass11Sets={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
