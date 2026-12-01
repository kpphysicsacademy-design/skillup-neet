/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-empty-finite-and-infinite-sets","title":"Empty, Finite and Infinite Sets","chapter":"Sets","cards":[["Empty set","The empty set ∅ has zero elements; {∅} has one."],["Finite sets","A finite set has nonnegative integer cardinality. Count integers from a to b inclusive using max(0,b−a+1)."],["Infinite sets","The integers are infinite. Even a bounded real interval with distinct endpoints contains infinitely many numbers."]]}];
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
function build(id){if(id!=="class11-empty-finite-and-infinite-sets")throw Error('Unknown topic');return [{"q":"Which symbol represents the empty set?","o":["∅","U","∈","⊂"],"a":0,"why":"The symbol ∅ denotes the empty set."},{"q":"The empty set contains:","o":["One element","No elements","Two elements","Infinitely many elements"],"a":1,"why":"An empty set has no elements."},{"q":"The cardinality of the empty set is:","o":["1","-1","0","∞"],"a":2,"why":"Since ∅ has no elements, its cardinality is 0."},{"q":"Which statement is true?","o":["∅ = {∅}","∅ has one element","{∅} is empty","∅ ⊂ {∅}"],"a":3,"why":"The empty set is a proper subset of the singleton set {∅}."},{"q":"What is the cardinality of {∅}?","o":["1","0","2","Undefined"],"a":0,"why":"The set {∅} contains the empty set as one element, so its cardinality is 1."},{"q":"Which set is empty?","o":["{x ∈ R : x² = 1}","{x ∈ R : x² + 1 = 0}","{x ∈ R : x = 0}","{x ∈ R : x² = 0}"],"a":1,"why":"x² + 1 = 0 has no real solution."},{"q":"Which equation has no real solution?","o":["x² = 4","x² = 0","x² = -4","x + 4 = 0"],"a":2,"why":"A real square cannot be negative, so x² = -4 has no real solution."},{"q":"Which set-builder description gives the empty set?","o":["{x ∈ Z : x² ≥ 0}","{x ∈ Z : x = 0}","{x ∈ Z : x² = 1}","{x ∈ Z : x² < 0}"],"a":3,"why":"No integer has a negative square."},{"q":"Which statement about ∅ and {∅} is correct?","o":["∅ has 0 elements and {∅} has 1 element","They are equal","Both have zero elements","{∅} is empty"],"a":0,"why":"∅ contains nothing, while {∅} contains one element: ∅."},{"q":"Which is the empty set among these?","o":["{x ∈ R : x = x}","{x ∈ R : x > x}","{x ∈ R : x ≥ x}","{x ∈ R : x ≤ x}"],"a":1,"why":"No number is strictly greater than itself."},{"q":"Which is a finite set?","o":["N","Z","{1,2,3,4}","R"],"a":2,"why":"The set {1,2,3,4} contains four elements, so it is finite."},{"q":"The cardinality of {a,b,c,d} is:","o":["3","5","0","4"],"a":3,"why":"There are four distinct elements in the set."},{"q":"Which set is finite?","o":["Set of months in a year","Set of all integers","Set of all real numbers","Set of natural numbers"],"a":0,"why":"There are exactly 12 months in a year."},{"q":"The empty set is:","o":["Infinite","Finite","Neither","Universal"],"a":1,"why":"The empty set has zero elements, and 0 is a finite cardinality."},{"q":"A singleton set is always:","o":["Infinite","Universal","Finite","Neither finite nor infinite"],"a":2,"why":"A singleton has exactly one element, so it is finite."},{"q":"How many elements are in {2,4,6,8,10}?","o":["4","6","10","5"],"a":3,"why":"The set lists five distinct elements."},{"q":"The set of integers from -5 to 5 inclusive contains:","o":["11","10","12","9"],"a":0,"why":"The elements are -5,-4,-3,-2,-1,0,1,2,3,4,5: 11 elements."},{"q":"The set {x ∈ Z : -3 ≤ x ≤ 2} has cardinality:","o":["5","6","7","4"],"a":1,"why":"The integers are -3,-2,-1,0,1,2, giving 6 elements."},{"q":"Which statement is true for a finite set?","o":["Its cardinality must be negative","It must contain at least one element","Its cardinality is a nonnegative integer","It must be infinite"],"a":2,"why":"A finite set has a cardinality that is a nonnegative integer, including zero."},{"q":"Which set has exactly 26 elements?","o":["Months of a year","Days of a week","Prime numbers","English alphabet"],"a":3,"why":"The English alphabet contains 26 letters."},{"q":"An infinite set is a set that has:","o":["Infinitely many elements","Exactly one element","A finite number of elements","No elements"],"a":0,"why":"An infinite set contains endlessly many distinct elements."},{"q":"The set of integers Z is:","o":["Finite","Infinite","Empty","Singleton"],"a":1,"why":"Integers extend indefinitely in both positive and negative directions."},{"q":"The set of real numbers R is:","o":["Finite","Singleton","Infinite","Empty"],"a":2,"why":"There are infinitely many real numbers."},{"q":"The set of even natural numbers is:","o":["Finite","Empty","A singleton","Infinite"],"a":3,"why":"There are infinitely many even natural numbers."},{"q":"Which statement about subsets of infinite sets is true?","o":["An infinite set can have finite subsets","Every subset of an infinite set is infinite","Every infinite set has no subsets","Infinite sets cannot contain finite sets"],"a":0,"why":"An infinite set can contain finite subsets, such as {1,2} within N."},{"q":"Which set is infinite?","o":["{x∈N : x<100}","{x∈N : x is even}","{x∈Z : -5≤x≤5}","{1,2,3,4}"],"a":1,"why":"There are infinitely many even natural numbers."},{"q":"The set of real numbers in the interval [0,1] is:","o":["Finite","Empty","Infinite","A singleton"],"a":2,"why":"Infinitely many real numbers lie between 0 and 1, including the endpoints."},{"q":"The set of integers in the interval [0,1] is:","o":["Infinite","Empty","Uncountable","Finite"],"a":3,"why":"Only 0 and 1 are integers in this interval."},{"q":"The set of all multiples of 0 is:","o":["Finite","Infinite","Empty","Uncountable"],"a":0,"why":"Every multiple of 0 is 0, so the set is {0}, which is finite."},{"q":"Which statement about N is correct?","o":["N has a largest element","N is infinite","N is finite","N has exactly 100 elements"],"a":1,"why":"There is no largest natural number, so N is infinite."}];}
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
 function makeSimulator(){const root=$('simFields');root.replaceChildren();$('simOutput').textContent='';for(const [name,value] of [['Lower integer',2],['Upper integer',5]]){const l=document.createElement('label');l.textContent=name;const i=document.createElement('input');i.type='number';i.step='1';i.value=value;l.append(i);root.append(l)}const m=$('simMode');m.replaceChildren();['Bounded integers','Integers from lower bound onward'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;m.append(o)});$('simCalculate').onclick=()=>{const inputs=[...root.querySelectorAll('input')],[a,b]=inputs.map(i=>Number(i.value));const out=$('simOutput');if(!inputs[0].value.trim()||!Number.isSafeInteger(a)||(m.value==='0'&&(!inputs[1].value.trim()||!Number.isSafeInteger(b)||!Number.isSafeInteger(b-a+1)))){out.textContent='Enter safe integer bounds.';return}out.textContent=m.value==='1'?'Infinite set; cardinality is not finite.':a>b?'Empty set; n(A) = 0':'Finite set; n(A) = '+(b-a+1)};}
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
w.SkillUpClass11SetTypes={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
