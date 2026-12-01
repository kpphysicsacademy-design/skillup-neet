/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-ordered-pairs-and-cartesian-product","title":"Ordered Pairs and Cartesian Product","chapter":"Relations and Functions","cards":[["Ordered pairs","(a,b) = (c,d) exactly when a = c and b = d. Order matters."],["Cartesian product","A × B = {(a,b): a ∈ A, b ∈ B}. Pair each element of A with every element of B."],["Cardinality and order","For finite sets, n(A × B) = n(A)n(B). If either set is empty, the product is empty. A × B need not equal B × A."]]}];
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
function build(id){if(id!=="class11-ordered-pairs-and-cartesian-product")throw Error('Unknown topic');return [{"q":"If n(A) = 2 and n(B) = 2, find n(A × B).","o":["4","5","3","6"],"a":0,"why":"n(A × B) = 2 × 2 = 4."},{"q":"If (x, 3) = (6, y), find (x, y).","o":["(3, 6)","(6, 3)","(3, 3)","(6, 6)"],"a":1,"why":"Equal ordered pairs have equal corresponding coordinates."},{"q":"Let A = {4, 5} and B = {6, 7}. Which pair belongs to A × B?","o":["(7, 4)","(4, 5)","(4, 7)","(6, 7)"],"a":2,"why":"The first coordinate belongs to A and the second to B."},{"q":"If n(A) = 5 and n(B) = 5, find n(A × B).","o":["26","24","27","25"],"a":3,"why":"n(A × B) = 5 × 5 = 25."},{"q":"If (x, 6) = (9, y), find (x, y).","o":["(9, 6)","(6, 9)","(6, 6)","(9, 9)"],"a":0,"why":"Equal ordered pairs have equal corresponding coordinates."},{"q":"Let A = {7, 8} and B = {9, 10}. Which pair belongs to A × B?","o":["(10, 7)","(7, 10)","(7, 8)","(9, 10)"],"a":1,"why":"The first coordinate belongs to A and the second to B."},{"q":"If n(A) = 4 and n(B) = 8, find n(A × B).","o":["33","31","32","34"],"a":2,"why":"n(A × B) = 4 × 8 = 32."},{"q":"If (x, 9) = (12, y), find (x, y).","o":["(9, 12)","(9, 9)","(12, 12)","(12, 9)"],"a":3,"why":"Equal ordered pairs have equal corresponding coordinates."},{"q":"Let A = {10, 11} and B = {12, 13}. Which pair belongs to A × B?","o":["(10, 13)","(13, 10)","(10, 11)","(12, 13)"],"a":0,"why":"The first coordinate belongs to A and the second to B."},{"q":"If n(A) = 3 and n(B) = 11, find n(A × B).","o":["34","33","32","35"],"a":1,"why":"n(A × B) = 3 × 11 = 33."},{"q":"If (x, 12) = (15, y), find (x, y).","o":["(12, 15)","(12, 12)","(15, 12)","(15, 15)"],"a":2,"why":"Equal ordered pairs have equal corresponding coordinates."},{"q":"Let A = {13, 14} and B = {15, 16}. Which pair belongs to A × B?","o":["(16, 13)","(13, 14)","(15, 16)","(13, 16)"],"a":3,"why":"The first coordinate belongs to A and the second to B."},{"q":"If n(A) = 2 and n(B) = 14, find n(A × B).","o":["28","29","27","30"],"a":0,"why":"n(A × B) = 2 × 14 = 28."},{"q":"If (x, 15) = (18, y), find (x, y).","o":["(15, 18)","(18, 15)","(15, 15)","(18, 18)"],"a":1,"why":"Equal ordered pairs have equal corresponding coordinates."},{"q":"Let A = {16, 17} and B = {18, 19}. Which pair belongs to A × B?","o":["(19, 16)","(16, 17)","(16, 19)","(18, 19)"],"a":2,"why":"The first coordinate belongs to A and the second to B."},{"q":"If n(A) = 5 and n(B) = 17, find n(A × B).","o":["86","84","87","85"],"a":3,"why":"n(A × B) = 5 × 17 = 85."},{"q":"If (x, 18) = (21, y), find (x, y).","o":["(21, 18)","(18, 21)","(18, 18)","(21, 21)"],"a":0,"why":"Equal ordered pairs have equal corresponding coordinates."},{"q":"Let A = {19, 20} and B = {21, 22}. Which pair belongs to A × B?","o":["(22, 19)","(19, 22)","(19, 20)","(21, 22)"],"a":1,"why":"The first coordinate belongs to A and the second to B."},{"q":"If n(A) = 4 and n(B) = 20, find n(A × B).","o":["81","79","80","82"],"a":2,"why":"n(A × B) = 4 × 20 = 80."},{"q":"If (x, 21) = (24, y), find (x, y).","o":["(21, 24)","(21, 21)","(24, 24)","(24, 21)"],"a":3,"why":"Equal ordered pairs have equal corresponding coordinates."},{"q":"Let A = {22, 23} and B = {24, 25}. Which pair belongs to A × B?","o":["(22, 25)","(25, 22)","(22, 23)","(24, 25)"],"a":0,"why":"The first coordinate belongs to A and the second to B."},{"q":"If n(A) = 3 and n(B) = 23, find n(A × B).","o":["70","69","68","71"],"a":1,"why":"n(A × B) = 3 × 23 = 69."},{"q":"If (x, 24) = (27, y), find (x, y).","o":["(24, 27)","(24, 24)","(27, 24)","(27, 27)"],"a":2,"why":"Equal ordered pairs have equal corresponding coordinates."},{"q":"Let A = {25, 26} and B = {27, 28}. Which pair belongs to A × B?","o":["(28, 25)","(25, 26)","(27, 28)","(25, 28)"],"a":3,"why":"The first coordinate belongs to A and the second to B."},{"q":"If n(A) = 2 and n(B) = 26, find n(A × B).","o":["52","53","51","54"],"a":0,"why":"n(A × B) = 2 × 26 = 52."},{"q":"If (x, 27) = (30, y), find (x, y).","o":["(27, 30)","(30, 27)","(27, 27)","(30, 30)"],"a":1,"why":"Equal ordered pairs have equal corresponding coordinates."},{"q":"Let A = {28, 29} and B = {30, 31}. Which pair belongs to A × B?","o":["(31, 28)","(28, 29)","(28, 31)","(30, 31)"],"a":2,"why":"The first coordinate belongs to A and the second to B."},{"q":"If n(A) = 5 and n(B) = 29, find n(A × B).","o":["146","144","147","145"],"a":3,"why":"n(A × B) = 5 × 29 = 145."},{"q":"If (x, 30) = (33, y), find (x, y).","o":["(33, 30)","(30, 33)","(30, 30)","(33, 33)"],"a":0,"why":"Equal ordered pairs have equal corresponding coordinates."},{"q":"Let A = {31, 32} and B = {33, 34}. Which pair belongs to A × B?","o":["(34, 31)","(31, 34)","(31, 32)","(33, 34)"],"a":1,"why":"The first coordinate belongs to A and the second to B."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();for(const [name,value] of [['Set A','1,2'],['Set B','a,b,c']]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.value=value;label.append(input);root.append(label)}['A × B','B × A'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});function calculate(){const [A,B]=[...root.querySelectorAll('input')].map(x=>[...new Set(x.value.split(',').map(s=>s.trim()).filter(Boolean))]);const [X,Y]=Number(modes.value)?[B,A]:[A,B];out.replaceChildren();const p=document.createElement('p');p.textContent='Cardinality = '+X.length+' × '+Y.length+' = '+X.length*Y.length;out.append(p);if(X.length*Y.length>400){const msg=document.createElement('p');msg.textContent='Use smaller sets to display at most 400 ordered pairs.';out.append(msg);return}const pairs=X.flatMap(x=>Y.map(y=>'('+x+', '+y+')'));const result=document.createElement('p');result.style.overflowWrap='anywhere';result.textContent=pairs.length?'{'+pairs.join(', ')+'}':'∅';out.append(result);if(!pairs.length)return;const grid=document.createElement('div');grid.style.display='flex';grid.style.flexWrap='wrap';grid.style.gap='8px';for(const pair of pairs){const cell=document.createElement('span');cell.textContent=pair;cell.style.cssText='border:1px solid #cbd5e1;border-radius:8px;padding:8px;background:#f0fdf4;color:#111827;overflow-wrap:anywhere;max-width:100%';grid.append(cell)}out.append(grid);}modes.onchange=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11Cartesian={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
