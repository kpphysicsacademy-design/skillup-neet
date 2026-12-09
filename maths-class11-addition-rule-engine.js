/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-addition-rule","title":"Addition rule","chapter":"Probability","cards":[["Union","P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."],["Disjoint events","For mutually exclusive events the intersection is zero."],["Counting outcomes","For equally likely outcomes divide the union count by the total number of outcomes."]]}];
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
function build(id){if(id!=="class11-addition-rule")throw Error('Unknown topic');return [{"q":"In 100 equally likely outcomes, A has 11, B has 20, and both have 1. How many outcomes are in A or B?","o":["31","30","32","33"],"a":1,"why":"Correct value: 30. P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."},{"q":"In 100 equally likely outcomes, A has 11, B has 20, and both have 2. How many outcomes are in A or B?","o":["30","31","29","32"],"a":2,"why":"Correct value: 29. P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."},{"q":"In 100 equally likely outcomes, A has 11, B has 20, and both have 3. How many outcomes are in A or B?","o":["29","30","31","28"],"a":3,"why":"Correct value: 28. P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."},{"q":"In 100 equally likely outcomes, A has 12, B has 20, and both have 1. How many outcomes are in A or B?","o":["32","33","31","34"],"a":2,"why":"Correct value: 31. P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."},{"q":"In 100 equally likely outcomes, A has 12, B has 20, and both have 2. How many outcomes are in A or B?","o":["31","32","33","30"],"a":3,"why":"Correct value: 30. P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."},{"q":"In 100 equally likely outcomes, A has 12, B has 20, and both have 3. How many outcomes are in A or B?","o":["29","30","31","32"],"a":0,"why":"Correct value: 29. P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."},{"q":"In 100 equally likely outcomes, A has 13, B has 20, and both have 1. How many outcomes are in A or B?","o":["33","34","35","32"],"a":3,"why":"Correct value: 32. P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."},{"q":"In 100 equally likely outcomes, A has 13, B has 20, and both have 2. How many outcomes are in A or B?","o":["31","32","33","34"],"a":0,"why":"Correct value: 31. P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."},{"q":"In 100 equally likely outcomes, A has 13, B has 20, and both have 3. How many outcomes are in A or B?","o":["31","30","32","33"],"a":1,"why":"Correct value: 30. P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."},{"q":"In 100 equally likely outcomes, A has 14, B has 20, and both have 1. How many outcomes are in A or B?","o":["33","34","35","36"],"a":0,"why":"Correct value: 33. P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."},{"q":"In 100 equally likely outcomes, A has 14, B has 20, and both have 2. How many outcomes are in A or B?","o":["33","32","34","35"],"a":1,"why":"Correct value: 32. P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."},{"q":"In 100 equally likely outcomes, A has 14, B has 20, and both have 3. How many outcomes are in A or B?","o":["32","33","31","34"],"a":2,"why":"Correct value: 31. P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."},{"q":"In 100 equally likely outcomes, A has 15, B has 20, and both have 1. How many outcomes are in A or B?","o":["35","34","36","37"],"a":1,"why":"Correct value: 34. P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."},{"q":"In 100 equally likely outcomes, A has 15, B has 20, and both have 2. How many outcomes are in A or B?","o":["34","35","33","36"],"a":2,"why":"Correct value: 33. P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."},{"q":"In 100 equally likely outcomes, A has 15, B has 20, and both have 3. How many outcomes are in A or B?","o":["33","34","35","32"],"a":3,"why":"Correct value: 32. P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."},{"q":"In 100 equally likely outcomes, A has 16, B has 20, and both have 1. How many outcomes are in A or B?","o":["36","37","35","38"],"a":2,"why":"Correct value: 35. P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."},{"q":"In 100 equally likely outcomes, A has 16, B has 20, and both have 2. How many outcomes are in A or B?","o":["35","36","37","34"],"a":3,"why":"Correct value: 34. P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."},{"q":"In 100 equally likely outcomes, A has 16, B has 20, and both have 3. How many outcomes are in A or B?","o":["33","34","35","36"],"a":0,"why":"Correct value: 33. P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."},{"q":"In 100 equally likely outcomes, A has 17, B has 20, and both have 1. How many outcomes are in A or B?","o":["37","38","39","36"],"a":3,"why":"Correct value: 36. P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."},{"q":"In 100 equally likely outcomes, A has 17, B has 20, and both have 2. How many outcomes are in A or B?","o":["35","36","37","38"],"a":0,"why":"Correct value: 35. P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."},{"q":"In 100 equally likely outcomes, A has 17, B has 20, and both have 3. How many outcomes are in A or B?","o":["35","34","36","37"],"a":1,"why":"Correct value: 34. P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."},{"q":"In 100 equally likely outcomes, A has 18, B has 20, and both have 1. How many outcomes are in A or B?","o":["37","38","39","40"],"a":0,"why":"Correct value: 37. P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."},{"q":"In 100 equally likely outcomes, A has 18, B has 20, and both have 2. How many outcomes are in A or B?","o":["37","36","38","39"],"a":1,"why":"Correct value: 36. P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."},{"q":"In 100 equally likely outcomes, A has 18, B has 20, and both have 3. How many outcomes are in A or B?","o":["36","37","35","38"],"a":2,"why":"Correct value: 35. P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."},{"q":"In 100 equally likely outcomes, A has 19, B has 20, and both have 1. How many outcomes are in A or B?","o":["39","38","40","41"],"a":1,"why":"Correct value: 38. P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."},{"q":"In 100 equally likely outcomes, A has 19, B has 20, and both have 2. How many outcomes are in A or B?","o":["38","39","37","40"],"a":2,"why":"Correct value: 37. P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."},{"q":"In 100 equally likely outcomes, A has 19, B has 20, and both have 3. How many outcomes are in A or B?","o":["37","38","39","36"],"a":3,"why":"Correct value: 36. P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."},{"q":"In 100 equally likely outcomes, A has 20, B has 20, and both have 1. How many outcomes are in A or B?","o":["40","41","39","42"],"a":2,"why":"Correct value: 39. P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."},{"q":"In 100 equally likely outcomes, A has 20, B has 20, and both have 2. How many outcomes are in A or B?","o":["39","40","41","38"],"a":3,"why":"Correct value: 38. P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."},{"q":"In 100 equally likely outcomes, A has 20, B has 20, and both have 3. How many outcomes are in A or B?","o":["37","38","39","40"],"a":0,"why":"Correct value: 37. P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();["Union count"].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});const fields=[["A outcomes",30,0,100],["B outcomes",40,0,100],["Intersection",10,0,100]];const inputs=fields.map(([name,value,min,max])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.min=min;i.max=max;i.value=value;l.append(i);root.append(l);return i});function calculate(){const [a,b,c]=inputs.map(i=>Number(i.value)),m=Number(modes.value);if(inputs.some(i=>!i.value.trim()||!Number.isInteger(Number(i.value))||Number(i.value)<Number(i.min)||Number(i.value)>Number(i.max))||c>Math.min(a,b)||a+b-c>100){out.textContent='Enter valid values.';return}const value=(()=>{return a+b-c;})();out.textContent='Result: '+value+' of 100 outcomes; probability '+(value/100);}root.oninput=calculate;modes.onchange=calculate;$('simCalculate').onclick=calculate;calculate();}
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
