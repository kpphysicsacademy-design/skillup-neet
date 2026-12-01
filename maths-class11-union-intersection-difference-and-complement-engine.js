/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-union-intersection-difference-and-complement","title":"Union, Intersection, Difference and Complement","chapter":"Sets","cards":[["Union and intersection","A ∪ B contains elements in either set. A ∩ B contains elements common to both."],["Set difference","A − B contains elements of A that are not in B. Order matters."],["Complement","Relative to U, Aᶜ = U − A. A and its complement are disjoint."]]}];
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
function build(id){if(id!=="class11-union-intersection-difference-and-complement")throw Error('Unknown topic');return [{"q":"Let U = {1, 2, 3, 4, 5, 6}, A = {1, 2, 3}, B = {3, 4, 5}. Find A ∪ B.","o":["{1, 2, 3, 4, 5}","{3}","{1, 2}","{4, 5}"],"a":0,"why":"Union includes every element in either set."},{"q":"Let U = {2, 3, 4, 5, 6, 7}, A = {2, 3, 4}, B = {4, 5, 6}. Find A ∩ B.","o":["{2, 3, 4, 5, 6}","{4}","{2, 3}","{5, 6}"],"a":1,"why":"Intersection contains only common elements."},{"q":"Let U = {3, 4, 5, 6, 7, 8}, A = {3, 4, 5}, B = {5, 6, 7}. Find A − B.","o":["{3, 4, 5, 6, 7}","{5}","{3, 4}","{6, 7}"],"a":2,"why":"A − B contains elements in A but not B."},{"q":"Let U = {4, 5, 6, 7, 8, 9}, A = {4, 5, 6}, B = {6, 7, 8}. Find B − A.","o":["{4, 5, 6, 7, 8}","{6}","{4, 5}","{7, 8}"],"a":3,"why":"B − A contains elements in B but not A."},{"q":"Let U = {5, 6, 7, 8, 9, 10}, A = {5, 6, 7}, B = {7, 8, 9}. Find Aᶜ.","o":["{8, 9, 10}","{5, 6, 7, 8, 9}","{7}","{5, 6}"],"a":0,"why":"Complement contains elements of U not in A."},{"q":"Let U = {6, 7, 8, 9, 10, 11}, A = {6, 7, 8}, B = {8, 9, 10}. Find A ∪ B.","o":["{8}","{6, 7, 8, 9, 10}","{6, 7}","{9, 10}"],"a":1,"why":"Union includes every element in either set."},{"q":"Let U = {7, 8, 9, 10, 11, 12}, A = {7, 8, 9}, B = {9, 10, 11}. Find A ∩ B.","o":["{7, 8, 9, 10, 11}","{7, 8}","{9}","{10, 11}"],"a":2,"why":"Intersection contains only common elements."},{"q":"Let U = {8, 9, 10, 11, 12, 13}, A = {8, 9, 10}, B = {10, 11, 12}. Find A − B.","o":["{8, 9, 10, 11, 12}","{10}","{11, 12}","{8, 9}"],"a":3,"why":"A − B contains elements in A but not B."},{"q":"Let U = {9, 10, 11, 12, 13, 14}, A = {9, 10, 11}, B = {11, 12, 13}. Find B − A.","o":["{12, 13}","{9, 10, 11, 12, 13}","{11}","{9, 10}"],"a":0,"why":"B − A contains elements in B but not A."},{"q":"Let U = {10, 11, 12, 13, 14, 15}, A = {10, 11, 12}, B = {12, 13, 14}. Find Aᶜ.","o":["{10, 11, 12, 13, 14}","{13, 14, 15}","{12}","{10, 11}"],"a":1,"why":"Complement contains elements of U not in A."},{"q":"Let U = {11, 12, 13, 14, 15, 16}, A = {11, 12, 13}, B = {13, 14, 15}. Find A ∪ B.","o":["{13}","{11, 12}","{11, 12, 13, 14, 15}","{14, 15}"],"a":2,"why":"Union includes every element in either set."},{"q":"Let U = {12, 13, 14, 15, 16, 17}, A = {12, 13, 14}, B = {14, 15, 16}. Find A ∩ B.","o":["{12, 13, 14, 15, 16}","{12, 13}","{15, 16}","{14}"],"a":3,"why":"Intersection contains only common elements."},{"q":"Let U = {13, 14, 15, 16, 17, 18}, A = {13, 14, 15}, B = {15, 16, 17}. Find A − B.","o":["{13, 14}","{13, 14, 15, 16, 17}","{15}","{16, 17}"],"a":0,"why":"A − B contains elements in A but not B."},{"q":"Let U = {14, 15, 16, 17, 18, 19}, A = {14, 15, 16}, B = {16, 17, 18}. Find B − A.","o":["{14, 15, 16, 17, 18}","{17, 18}","{16}","{14, 15}"],"a":1,"why":"B − A contains elements in B but not A."},{"q":"Let U = {15, 16, 17, 18, 19, 20}, A = {15, 16, 17}, B = {17, 18, 19}. Find Aᶜ.","o":["{15, 16, 17, 18, 19}","{17}","{18, 19, 20}","{15, 16}"],"a":2,"why":"Complement contains elements of U not in A."},{"q":"Let U = {16, 17, 18, 19, 20, 21}, A = {16, 17, 18}, B = {18, 19, 20}. Find A ∪ B.","o":["{18}","{16, 17}","{19, 20}","{16, 17, 18, 19, 20}"],"a":3,"why":"Union includes every element in either set."},{"q":"Let U = {17, 18, 19, 20, 21, 22}, A = {17, 18, 19}, B = {19, 20, 21}. Find A ∩ B.","o":["{19}","{17, 18, 19, 20, 21}","{17, 18}","{20, 21}"],"a":0,"why":"Intersection contains only common elements."},{"q":"Let U = {18, 19, 20, 21, 22, 23}, A = {18, 19, 20}, B = {20, 21, 22}. Find A − B.","o":["{18, 19, 20, 21, 22}","{18, 19}","{20}","{21, 22}"],"a":1,"why":"A − B contains elements in A but not B."},{"q":"Let U = {19, 20, 21, 22, 23, 24}, A = {19, 20, 21}, B = {21, 22, 23}. Find B − A.","o":["{19, 20, 21, 22, 23}","{21}","{22, 23}","{19, 20}"],"a":2,"why":"B − A contains elements in B but not A."},{"q":"Let U = {20, 21, 22, 23, 24, 25}, A = {20, 21, 22}, B = {22, 23, 24}. Find Aᶜ.","o":["{20, 21, 22, 23, 24}","{22}","{20, 21}","{23, 24, 25}"],"a":3,"why":"Complement contains elements of U not in A."},{"q":"Let U = {21, 22, 23, 24, 25, 26}, A = {21, 22, 23}, B = {23, 24, 25}. Find A ∪ B.","o":["{21, 22, 23, 24, 25}","{23}","{21, 22}","{24, 25}"],"a":0,"why":"Union includes every element in either set."},{"q":"Let U = {22, 23, 24, 25, 26, 27}, A = {22, 23, 24}, B = {24, 25, 26}. Find A ∩ B.","o":["{22, 23, 24, 25, 26}","{24}","{22, 23}","{25, 26}"],"a":1,"why":"Intersection contains only common elements."},{"q":"Let U = {23, 24, 25, 26, 27, 28}, A = {23, 24, 25}, B = {25, 26, 27}. Find A − B.","o":["{23, 24, 25, 26, 27}","{25}","{23, 24}","{26, 27}"],"a":2,"why":"A − B contains elements in A but not B."},{"q":"Let U = {24, 25, 26, 27, 28, 29}, A = {24, 25, 26}, B = {26, 27, 28}. Find B − A.","o":["{24, 25, 26, 27, 28}","{26}","{24, 25}","{27, 28}"],"a":3,"why":"B − A contains elements in B but not A."},{"q":"Let U = {25, 26, 27, 28, 29, 30}, A = {25, 26, 27}, B = {27, 28, 29}. Find Aᶜ.","o":["{28, 29, 30}","{25, 26, 27, 28, 29}","{27}","{25, 26}"],"a":0,"why":"Complement contains elements of U not in A."},{"q":"Let U = {26, 27, 28, 29, 30, 31}, A = {26, 27, 28}, B = {28, 29, 30}. Find A ∪ B.","o":["{28}","{26, 27, 28, 29, 30}","{26, 27}","{29, 30}"],"a":1,"why":"Union includes every element in either set."},{"q":"Let U = {27, 28, 29, 30, 31, 32}, A = {27, 28, 29}, B = {29, 30, 31}. Find A ∩ B.","o":["{27, 28, 29, 30, 31}","{27, 28}","{29}","{30, 31}"],"a":2,"why":"Intersection contains only common elements."},{"q":"Let U = {28, 29, 30, 31, 32, 33}, A = {28, 29, 30}, B = {30, 31, 32}. Find A − B.","o":["{28, 29, 30, 31, 32}","{30}","{31, 32}","{28, 29}"],"a":3,"why":"A − B contains elements in A but not B."},{"q":"Let U = {29, 30, 31, 32, 33, 34}, A = {29, 30, 31}, B = {31, 32, 33}. Find B − A.","o":["{32, 33}","{29, 30, 31, 32, 33}","{31}","{29, 30}"],"a":0,"why":"B − A contains elements in B but not A."},{"q":"Let U = {30, 31, 32, 33, 34, 35}, A = {30, 31, 32}, B = {32, 33, 34}. Find Aᶜ.","o":["{30, 31, 32, 33, 34}","{33, 34, 35}","{32}","{30, 31}"],"a":1,"why":"Complement contains elements of U not in A."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();for(const [name,value] of [['Universal set','1,2,3,4,5,6'],['Set A','1,2,3'],['Set B','3,4,5']]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.value=value;label.append(input);root.append(label)}['Union','Intersection','A − B','B − A','Complement of A','Complement of B'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});function calculate(){const [U,A,B]=[...root.querySelectorAll('input')].map(x=>[...new Set(x.value.split(',').map(s=>s.trim()).filter(Boolean))]);if([...A,...B].some(x=>!U.includes(x))){out.textContent='A and B must be subsets of U.';return}const results=[[...new Set([...A,...B])],A.filter(x=>B.includes(x)),A.filter(x=>!B.includes(x)),B.filter(x=>!A.includes(x)),U.filter(x=>!A.includes(x)),U.filter(x=>!B.includes(x))];const r=results[Number(modes.value)];out.textContent=r.length?'{'+r.join(', ')+'}':'∅';}modes.onchange=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11SetOperations={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
