/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-induction-principle","title":"Induction Principle","chapter":"Principle of Mathematical Induction","cards":[["Base case","Verify P(n₀) at the smallest integer n₀ in the domain."],["Induction hypothesis","Assume P(k) holds for an arbitrary integer k ≥ n₀. This is a temporary assumption, not a proof of every case."],["Inductive step","Use P(k) to prove P(k+1). Together with the base case, this proves P(n) for all integers n ≥ n₀. Checking finitely many examples alone is insufficient."]]}];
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
function build(id){if(id!=="class11-induction-principle")throw Error('Unknown topic');return [{"q":"To prove P(n) for all integers n ≥ 2, which base case is required?","o":["P(2)","P(3)","P(1)","P(4)"],"a":0,"why":"The base case is the smallest integer in the stated domain."},{"q":"For P(n): 1 + 2 + … + n = n(n+1)/2, what is the right-hand side of P(3)?","o":["7","6","9","5"],"a":1,"why":"Substitute the specified integer into n(n+1)/2."},{"q":"Assume P(4) in an induction step with increment 1. Which statement must follow?","o":["P(3)","P(6)","P(5)","P(4)"],"a":2,"why":"The inductive step proves the next case from the assumed current case."},{"q":"To prove P(n) for all integers n ≥ 5, which base case is required?","o":["P(6)","P(4)","P(7)","P(5)"],"a":3,"why":"The base case is the smallest integer in the stated domain."},{"q":"For P(n): 1 + 2 + … + n = n(n+1)/2, what is the right-hand side of P(6)?","o":["21","22","27","20"],"a":0,"why":"Substitute the specified integer into n(n+1)/2."},{"q":"Assume P(7) in an induction step with increment 1. Which statement must follow?","o":["P(6)","P(8)","P(9)","P(7)"],"a":1,"why":"The inductive step proves the next case from the assumed current case."},{"q":"To prove P(n) for all integers n ≥ 8, which base case is required?","o":["P(9)","P(7)","P(8)","P(10)"],"a":2,"why":"The base case is the smallest integer in the stated domain."},{"q":"For P(n): 1 + 2 + … + n = n(n+1)/2, what is the right-hand side of P(9)?","o":["46","54","44","45"],"a":3,"why":"Substitute the specified integer into n(n+1)/2."},{"q":"Assume P(10) in an induction step with increment 1. Which statement must follow?","o":["P(11)","P(9)","P(12)","P(10)"],"a":0,"why":"The inductive step proves the next case from the assumed current case."},{"q":"To prove P(n) for all integers n ≥ 11, which base case is required?","o":["P(12)","P(11)","P(10)","P(13)"],"a":1,"why":"The base case is the smallest integer in the stated domain."},{"q":"For P(n): 1 + 2 + … + n = n(n+1)/2, what is the right-hand side of P(12)?","o":["79","90","78","77"],"a":2,"why":"Substitute the specified integer into n(n+1)/2."},{"q":"Assume P(13) in an induction step with increment 1. Which statement must follow?","o":["P(12)","P(15)","P(13)","P(14)"],"a":3,"why":"The inductive step proves the next case from the assumed current case."},{"q":"To prove P(n) for all integers n ≥ 14, which base case is required?","o":["P(14)","P(15)","P(13)","P(16)"],"a":0,"why":"The base case is the smallest integer in the stated domain."},{"q":"For P(n): 1 + 2 + … + n = n(n+1)/2, what is the right-hand side of P(15)?","o":["121","120","135","119"],"a":1,"why":"Substitute the specified integer into n(n+1)/2."},{"q":"Assume P(16) in an induction step with increment 1. Which statement must follow?","o":["P(15)","P(18)","P(17)","P(16)"],"a":2,"why":"The inductive step proves the next case from the assumed current case."},{"q":"To prove P(n) for all integers n ≥ 17, which base case is required?","o":["P(18)","P(16)","P(19)","P(17)"],"a":3,"why":"The base case is the smallest integer in the stated domain."},{"q":"For P(n): 1 + 2 + … + n = n(n+1)/2, what is the right-hand side of P(18)?","o":["171","172","189","170"],"a":0,"why":"Substitute the specified integer into n(n+1)/2."},{"q":"Assume P(19) in an induction step with increment 1. Which statement must follow?","o":["P(18)","P(20)","P(21)","P(19)"],"a":1,"why":"The inductive step proves the next case from the assumed current case."},{"q":"To prove P(n) for all integers n ≥ 20, which base case is required?","o":["P(21)","P(19)","P(20)","P(22)"],"a":2,"why":"The base case is the smallest integer in the stated domain."},{"q":"For P(n): 1 + 2 + … + n = n(n+1)/2, what is the right-hand side of P(21)?","o":["232","252","230","231"],"a":3,"why":"Substitute the specified integer into n(n+1)/2."},{"q":"Assume P(22) in an induction step with increment 1. Which statement must follow?","o":["P(23)","P(21)","P(24)","P(22)"],"a":0,"why":"The inductive step proves the next case from the assumed current case."},{"q":"To prove P(n) for all integers n ≥ 23, which base case is required?","o":["P(24)","P(23)","P(22)","P(25)"],"a":1,"why":"The base case is the smallest integer in the stated domain."},{"q":"For P(n): 1 + 2 + … + n = n(n+1)/2, what is the right-hand side of P(24)?","o":["301","324","300","299"],"a":2,"why":"Substitute the specified integer into n(n+1)/2."},{"q":"Assume P(25) in an induction step with increment 1. Which statement must follow?","o":["P(24)","P(27)","P(25)","P(26)"],"a":3,"why":"The inductive step proves the next case from the assumed current case."},{"q":"To prove P(n) for all integers n ≥ 26, which base case is required?","o":["P(26)","P(27)","P(25)","P(28)"],"a":0,"why":"The base case is the smallest integer in the stated domain."},{"q":"For P(n): 1 + 2 + … + n = n(n+1)/2, what is the right-hand side of P(27)?","o":["379","378","405","377"],"a":1,"why":"Substitute the specified integer into n(n+1)/2."},{"q":"Assume P(28) in an induction step with increment 1. Which statement must follow?","o":["P(27)","P(30)","P(29)","P(28)"],"a":2,"why":"The inductive step proves the next case from the assumed current case."},{"q":"To prove P(n) for all integers n ≥ 29, which base case is required?","o":["P(30)","P(28)","P(31)","P(29)"],"a":3,"why":"The base case is the smallest integer in the stated domain."},{"q":"For P(n): 1 + 2 + … + n = n(n+1)/2, what is the right-hand side of P(30)?","o":["465","466","495","464"],"a":0,"why":"Substitute the specified integer into n(n+1)/2."},{"q":"Assume P(31) in an induction step with increment 1. Which statement must follow?","o":["P(30)","P(32)","P(33)","P(31)"],"a":1,"why":"The inductive step proves the next case from the assumed current case."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();const label=document.createElement('label'),input=document.createElement('input');label.textContent='Induction index k (1–50)';input.type='number';input.min=1;input.max=50;input.step=1;input.value=5;label.append(input);root.append(label);['Sum of natural numbers','Sum of odd numbers','Sum of even numbers'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});function calculate(){out.replaceChildren();const k=Number(input.value),m=Number(modes.value);if(!Number.isInteger(k)||k<1||k>50){out.textContent='Enter an integer from 1 to 50.';return}const term=n=>[n,2*n-1,2*n][m],F=n=>[n*(n+1)/2,n*n,n*(n+1)][m],sum=n=>Array.from({length:n},(_,i)=>term(i+1)).reduce((a,b)=>a+b,0),formula=['n(n+1)/2','n²','n(n+1)'][m],proof=['k(k+1)/2 + (k+1) = (k+1)(k+2)/2','k² + (2k+1) = (k+1)²','k(k+1) + 2(k+1) = (k+1)(k+2)'][m],rows=[['1. Base case','P(1): '+term(1)+' = '+F(1)],['2. Induction hypothesis','Assume the sum through k equals '+formula.replaceAll('n','k')+'. At k = '+k+': '+sum(k)+' = '+F(k)],['3. Inductive step',proof+'. Numerical example: '+F(k)+' + '+term(k+1)+' = '+F(k+1)+'; actual sum = '+sum(k+1)],['4. Conclusion','The symbolic step and base case establish the formula for every positive integer. Numerical examples alone are not proof.']];for(const [name,detail] of rows){const card=document.createElement('div');card.style.cssText='border:1px solid #cbd5e1;border-radius:8px;padding:12px;margin:8px 0';const p=document.createElement('strong');p.textContent=name;card.append(p);const d=document.createElement('p');d.textContent=detail;card.append(d);out.append(card)}}modes.onchange=calculate;input.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11Induction={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
