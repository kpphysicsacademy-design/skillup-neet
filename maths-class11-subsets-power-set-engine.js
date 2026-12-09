/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-subsets-power-set","title":"Subsets and power set","chapter":"Sets","cards":[["Subset","Every element of a subset belongs to the original set."],["Power set","The power set contains all subsets, including the empty set and the set itself."],["Counting","An n-element set has 2ⁿ subsets and 2ⁿ−1 proper subsets."]]}];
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
function build(id){if(id!=="class11-subsets-power-set")throw Error('Unknown topic');return [{"q":"How many subsets does a set with 1 elements have?","o":["3","2","4","5"],"a":1,"why":"Correct value: 2. Every element of a subset belongs to the original set."},{"q":"How many proper subsets does a set with 1 elements have?","o":["2","3","1","4"],"a":2,"why":"Correct value: 1. The power set contains all subsets, including the empty set and the set itself."},{"q":"How many nonempty proper subsets does a set with 1 elements have?","o":["1","2","3","0"],"a":3,"why":"Correct value: 0. An n-element set has 2ⁿ subsets and 2ⁿ−1 proper subsets."},{"q":"How many subsets does a set with 2 elements have?","o":["5","6","4","7"],"a":2,"why":"Correct value: 4. Every element of a subset belongs to the original set."},{"q":"How many proper subsets does a set with 2 elements have?","o":["4","5","6","3"],"a":3,"why":"Correct value: 3. The power set contains all subsets, including the empty set and the set itself."},{"q":"How many nonempty proper subsets does a set with 2 elements have?","o":["2","3","4","5"],"a":0,"why":"Correct value: 2. An n-element set has 2ⁿ subsets and 2ⁿ−1 proper subsets."},{"q":"How many subsets does a set with 3 elements have?","o":["9","10","11","8"],"a":3,"why":"Correct value: 8. Every element of a subset belongs to the original set."},{"q":"How many proper subsets does a set with 3 elements have?","o":["7","8","9","10"],"a":0,"why":"Correct value: 7. The power set contains all subsets, including the empty set and the set itself."},{"q":"How many nonempty proper subsets does a set with 3 elements have?","o":["7","6","8","9"],"a":1,"why":"Correct value: 6. An n-element set has 2ⁿ subsets and 2ⁿ−1 proper subsets."},{"q":"How many subsets does a set with 4 elements have?","o":["16","17","18","19"],"a":0,"why":"Correct value: 16. Every element of a subset belongs to the original set."},{"q":"How many proper subsets does a set with 4 elements have?","o":["16","15","17","18"],"a":1,"why":"Correct value: 15. The power set contains all subsets, including the empty set and the set itself."},{"q":"How many nonempty proper subsets does a set with 4 elements have?","o":["15","16","14","17"],"a":2,"why":"Correct value: 14. An n-element set has 2ⁿ subsets and 2ⁿ−1 proper subsets."},{"q":"How many subsets does a set with 5 elements have?","o":["33","32","34","35"],"a":1,"why":"Correct value: 32. Every element of a subset belongs to the original set."},{"q":"How many proper subsets does a set with 5 elements have?","o":["32","33","31","34"],"a":2,"why":"Correct value: 31. The power set contains all subsets, including the empty set and the set itself."},{"q":"How many nonempty proper subsets does a set with 5 elements have?","o":["31","32","33","30"],"a":3,"why":"Correct value: 30. An n-element set has 2ⁿ subsets and 2ⁿ−1 proper subsets."},{"q":"How many subsets does a set with 6 elements have?","o":["65","66","64","67"],"a":2,"why":"Correct value: 64. Every element of a subset belongs to the original set."},{"q":"How many proper subsets does a set with 6 elements have?","o":["64","65","66","63"],"a":3,"why":"Correct value: 63. The power set contains all subsets, including the empty set and the set itself."},{"q":"How many nonempty proper subsets does a set with 6 elements have?","o":["62","63","64","65"],"a":0,"why":"Correct value: 62. An n-element set has 2ⁿ subsets and 2ⁿ−1 proper subsets."},{"q":"How many subsets does a set with 7 elements have?","o":["129","130","131","128"],"a":3,"why":"Correct value: 128. Every element of a subset belongs to the original set."},{"q":"How many proper subsets does a set with 7 elements have?","o":["127","128","129","130"],"a":0,"why":"Correct value: 127. The power set contains all subsets, including the empty set and the set itself."},{"q":"How many nonempty proper subsets does a set with 7 elements have?","o":["127","126","128","129"],"a":1,"why":"Correct value: 126. An n-element set has 2ⁿ subsets and 2ⁿ−1 proper subsets."},{"q":"How many subsets does a set with 8 elements have?","o":["256","257","258","259"],"a":0,"why":"Correct value: 256. Every element of a subset belongs to the original set."},{"q":"How many proper subsets does a set with 8 elements have?","o":["256","255","257","258"],"a":1,"why":"Correct value: 255. The power set contains all subsets, including the empty set and the set itself."},{"q":"How many nonempty proper subsets does a set with 8 elements have?","o":["255","256","254","257"],"a":2,"why":"Correct value: 254. An n-element set has 2ⁿ subsets and 2ⁿ−1 proper subsets."},{"q":"How many subsets does a set with 9 elements have?","o":["513","512","514","515"],"a":1,"why":"Correct value: 512. Every element of a subset belongs to the original set."},{"q":"How many proper subsets does a set with 9 elements have?","o":["512","513","511","514"],"a":2,"why":"Correct value: 511. The power set contains all subsets, including the empty set and the set itself."},{"q":"How many nonempty proper subsets does a set with 9 elements have?","o":["511","512","513","510"],"a":3,"why":"Correct value: 510. An n-element set has 2ⁿ subsets and 2ⁿ−1 proper subsets."},{"q":"How many subsets does a set with 10 elements have?","o":["1025","1026","1024","1027"],"a":2,"why":"Correct value: 1024. Every element of a subset belongs to the original set."},{"q":"How many proper subsets does a set with 10 elements have?","o":["1024","1025","1026","1023"],"a":3,"why":"Correct value: 1023. The power set contains all subsets, including the empty set and the set itself."},{"q":"How many nonempty proper subsets does a set with 10 elements have?","o":["1022","1023","1024","1025"],"a":0,"why":"Correct value: 1022. An n-element set has 2ⁿ subsets and 2ⁿ−1 proper subsets."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();["All subsets","Proper subsets","Nonempty proper subsets"].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});const fields=[["Set size",3,1,10]];const inputs=fields.map(([name,value,min,max])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.min=min;i.max=max;i.value=value;l.append(i);root.append(l);return i});function calculate(){const [a,b,c]=inputs.map(i=>Number(i.value)),m=Number(modes.value);if(inputs.some(i=>!i.value.trim()||!Number.isInteger(Number(i.value))||Number(i.value)<Number(i.min)||Number(i.value)>Number(i.max))){out.textContent='Enter valid values.';return}const value=(()=>{return 2**a-m;})();out.textContent='Result: '+value+'';}root.oninput=calculate;modes.onchange=calculate;$('simCalculate').onclick=calculate;calculate();}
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
