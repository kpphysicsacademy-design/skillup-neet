/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-linear-inequalities-in-one-variable","title":"Linear Inequalities in One Variable","chapter":"Linear Inequalities","cards":[["Inequality symbols","< and > exclude equality; ≤ and ≥ include equality. Adding or subtracting the same number preserves the direction."],["Solving linear inequalities","For ax+b ⋚ c, subtract b and divide by a. Reverse the inequality when a<0. If a=0, the statement is either true for all real x or false for every x."],["Intervals and number lines","x<k: (−∞,k); x≤k: (−∞,k]; x>k: (k,∞); x≥k: [k,∞). Open circles exclude endpoints; filled circles include endpoints. Infinity always uses parentheses."]]}];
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
function build(id){if(id!=="class11-linear-inequalities-in-one-variable")throw Error('Unknown topic');return [{"q":"Solve 3x + 1 < 7. Which relation completes x ___ 2?","o":["<","≤",">","≥"],"a":0,"why":"Subtract 1, then divide by 3. Keep the inequality direction because the divisor is positive."},{"q":"Solve -2x + 2 ≤ -2. Which relation completes x ___ 2?","o":["<","≥","≤",">"],"a":1,"why":"Subtract 2, then divide by -2. Reverse the inequality because the divisor is negative."},{"q":"Solve 3x + 3 > 9. Which relation completes x ___ 2?","o":["<","≤",">","≥"],"a":2,"why":"Subtract 3, then divide by 3. Keep the inequality direction because the divisor is positive."},{"q":"Solve -2x + 1 ≥ -3. Which relation completes x ___ 2?","o":["<",">","≥","≤"],"a":3,"why":"Subtract 1, then divide by -2. Reverse the inequality because the divisor is negative."},{"q":"Solve 3x + 2 < 11. Which relation completes x ___ 3?","o":["<","≤",">","≥"],"a":0,"why":"Subtract 2, then divide by 3. Keep the inequality direction because the divisor is positive."},{"q":"Solve -2x + 3 ≤ -3. Which relation completes x ___ 3?","o":["<","≥","≤",">"],"a":1,"why":"Subtract 3, then divide by -2. Reverse the inequality because the divisor is negative."},{"q":"Solve 3x + 1 > 10. Which relation completes x ___ 3?","o":["<","≤",">","≥"],"a":2,"why":"Subtract 1, then divide by 3. Keep the inequality direction because the divisor is positive."},{"q":"Solve -2x + 2 ≥ -4. Which relation completes x ___ 3?","o":["<",">","≥","≤"],"a":3,"why":"Subtract 2, then divide by -2. Reverse the inequality because the divisor is negative."},{"q":"Solve 3x + 3 < 15. Which relation completes x ___ 4?","o":["<","≤",">","≥"],"a":0,"why":"Subtract 3, then divide by 3. Keep the inequality direction because the divisor is positive."},{"q":"Solve -2x + 1 ≤ -7. Which relation completes x ___ 4?","o":["<","≥","≤",">"],"a":1,"why":"Subtract 1, then divide by -2. Reverse the inequality because the divisor is negative."},{"q":"Solve 3x + 2 > 14. Which relation completes x ___ 4?","o":["<","≤",">","≥"],"a":2,"why":"Subtract 2, then divide by 3. Keep the inequality direction because the divisor is positive."},{"q":"Solve -2x + 3 ≥ -5. Which relation completes x ___ 4?","o":["<",">","≥","≤"],"a":3,"why":"Subtract 3, then divide by -2. Reverse the inequality because the divisor is negative."},{"q":"Solve 3x + 1 < 16. Which relation completes x ___ 5?","o":["<","≤",">","≥"],"a":0,"why":"Subtract 1, then divide by 3. Keep the inequality direction because the divisor is positive."},{"q":"Solve -2x + 2 ≤ -8. Which relation completes x ___ 5?","o":["<","≥","≤",">"],"a":1,"why":"Subtract 2, then divide by -2. Reverse the inequality because the divisor is negative."},{"q":"Solve 3x + 3 > 18. Which relation completes x ___ 5?","o":["<","≤",">","≥"],"a":2,"why":"Subtract 3, then divide by 3. Keep the inequality direction because the divisor is positive."},{"q":"Solve -2x + 1 ≥ -9. Which relation completes x ___ 5?","o":["<",">","≥","≤"],"a":3,"why":"Subtract 1, then divide by -2. Reverse the inequality because the divisor is negative."},{"q":"Solve 3x + 2 < 20. Which relation completes x ___ 6?","o":["<","≤",">","≥"],"a":0,"why":"Subtract 2, then divide by 3. Keep the inequality direction because the divisor is positive."},{"q":"Solve -2x + 3 ≤ -9. Which relation completes x ___ 6?","o":["<","≥","≤",">"],"a":1,"why":"Subtract 3, then divide by -2. Reverse the inequality because the divisor is negative."},{"q":"Solve 3x + 1 > 19. Which relation completes x ___ 6?","o":["<","≤",">","≥"],"a":2,"why":"Subtract 1, then divide by 3. Keep the inequality direction because the divisor is positive."},{"q":"Solve -2x + 2 ≥ -10. Which relation completes x ___ 6?","o":["<",">","≥","≤"],"a":3,"why":"Subtract 2, then divide by -2. Reverse the inequality because the divisor is negative."},{"q":"Solve 3x + 3 < 24. Which relation completes x ___ 7?","o":["<","≤",">","≥"],"a":0,"why":"Subtract 3, then divide by 3. Keep the inequality direction because the divisor is positive."},{"q":"Solve -2x + 1 ≤ -13. Which relation completes x ___ 7?","o":["<","≥","≤",">"],"a":1,"why":"Subtract 1, then divide by -2. Reverse the inequality because the divisor is negative."},{"q":"Solve 3x + 2 > 23. Which relation completes x ___ 7?","o":["<","≤",">","≥"],"a":2,"why":"Subtract 2, then divide by 3. Keep the inequality direction because the divisor is positive."},{"q":"Solve -2x + 3 ≥ -11. Which relation completes x ___ 7?","o":["<",">","≥","≤"],"a":3,"why":"Subtract 3, then divide by -2. Reverse the inequality because the divisor is negative."},{"q":"Solve 3x + 1 < 25. Which relation completes x ___ 8?","o":["<","≤",">","≥"],"a":0,"why":"Subtract 1, then divide by 3. Keep the inequality direction because the divisor is positive."},{"q":"Solve -2x + 2 ≤ -14. Which relation completes x ___ 8?","o":["<","≥","≤",">"],"a":1,"why":"Subtract 2, then divide by -2. Reverse the inequality because the divisor is negative."},{"q":"Solve 3x + 3 > 27. Which relation completes x ___ 8?","o":["<","≤",">","≥"],"a":2,"why":"Subtract 3, then divide by 3. Keep the inequality direction because the divisor is positive."},{"q":"Solve -2x + 1 ≥ -15. Which relation completes x ___ 8?","o":["<",">","≥","≤"],"a":3,"why":"Subtract 1, then divide by -2. Reverse the inequality because the divisor is negative."},{"q":"Solve 3x + 2 < 29. Which relation completes x ___ 9?","o":["<","≤",">","≥"],"a":0,"why":"Subtract 2, then divide by 3. Keep the inequality direction because the divisor is positive."},{"q":"Solve -2x + 3 ≤ -15. Which relation completes x ___ 9?","o":["<","≥","≤",">"],"a":1,"why":"Subtract 3, then divide by -2. Reverse the inequality because the divisor is negative."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();for(const [name,value] of [['Coefficient a',-2],['Constant b',3],['Right side c',7]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type='number';input.step='any';input.value=value;label.append(input);root.append(label)}const ops=['<','≤','>','≥'];ops.forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent='ax + b '+name+' c';modes.append(o)});const inputs=[...root.querySelectorAll('input')];function calculate(){out.replaceChildren();const [a,b,c]=inputs.map(x=>Number(x.value)),m=Number(modes.value);if(inputs.some(x=>!x.value.trim())||![a,b,c].every(x=>Number.isFinite(x)&&Math.abs(x)<=10000)){out.textContent='Enter finite coefficients between −10000 and 10000.';return}const f=n=>Number(n.toPrecision(8)),k=a===0?0:(c-b)/a,j=a<0?[2,3,0,1][m]:m,all=a===0&&[b<c,b<=c,b>c,b>=c][m],left=j<2,closed=j%2===1;if(!Number.isFinite(k)){out.textContent='Result exceeds numerical range.';return}const interval=a===0?(all?'(−∞, ∞)':'∅'):left?'(−∞, '+f(k)+(closed?']':')'):(closed?'[':'(')+f(k)+', ∞)';for(const s of ['Original: '+a+'x + ('+b+') '+ops[m]+' '+c,'Subtract b: '+a+'x '+ops[m]+' '+f(c-b),a===0?'Constant inequality is '+(all?'true for all real x':'false for every x'):'Divide by '+a+(a<0?' — reverse the inequality.':' — keep the inequality direction.'),a===0?'Solution: '+(all?'All real numbers':'No solution'):'Solution: x '+ops[j]+' '+f(k),'Interval: '+interval]){const p=document.createElement('p');p.textContent=s;out.append(p)}const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 120');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Number line solution '+interval);const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))z.setAttribute(k,v);svg.append(z);return z};el('line',{x1:15,y1:55,x2:305,y2:55,stroke:'#64748b','stroke-width':1.5});for(let i=-3;i<=3;i++){const x=160+i*40;el('line',{x1:x,y1:50,x2:x,y2:60,stroke:'#64748b'});el('text',{x,y:77,'font-size':10,'text-anchor':'middle',fill:'currentColor'}).textContent=f(k+i*Math.max(1,Math.abs(k)*0.1))}if(a!==0||all){const x1=a===0?15:left?15:160,x2=a===0?305:left?160:305;el('line',{x1,y1:55,x2,y2:55,stroke:'#2563eb','stroke-width':4});if(a===0||left)el('path',{d:'M25 48 L15 55 L25 62',fill:'none',stroke:'#2563eb','stroke-width':3});if(a===0||!left)el('path',{d:'M295 48 L305 55 L295 62',fill:'none',stroke:'#2563eb','stroke-width':3});if(a!==0)el('circle',{cx:160,cy:55,r:6,fill:closed?'#2563eb':'#fff',stroke:'#2563eb','stroke-width':2})}out.append(svg);}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11LinearInequality={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
