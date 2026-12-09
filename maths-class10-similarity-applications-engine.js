/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class10-similarity-applications","title":"Similarity applications","chapter":"Triangles","cards":[["Corresponding sides","Similar triangles have equal corresponding angles and proportional sides."],["Perimeters","Perimeter ratio equals corresponding side ratio."],["Areas","Area ratio equals the square of the corresponding side ratio."]]}];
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
function build(id){if(id!=="class10-similarity-applications")throw Error('Unknown topic');return [{"q":"A corresponding side is 1 cm and scale factor is 2. Find the image side.","o":["3","2","4","5"],"a":1,"why":"Correct value: 2. Similar triangles have equal corresponding angles and proportional sides."},{"q":"A triangle perimeter is 3 cm. Find the perimeter at scale factor 3.","o":["10","11","9","12"],"a":2,"why":"Correct value: 9. Perimeter ratio equals corresponding side ratio."},{"q":"A triangle area is 1 cm². Find the area at scale factor 2.","o":["5","6","7","4"],"a":3,"why":"Correct value: 4. Area ratio equals the square of the corresponding side ratio."},{"q":"A corresponding side is 2 cm and scale factor is 2. Find the image side.","o":["5","6","4","7"],"a":2,"why":"Correct value: 4. Similar triangles have equal corresponding angles and proportional sides."},{"q":"A triangle perimeter is 6 cm. Find the perimeter at scale factor 3.","o":["19","20","21","18"],"a":3,"why":"Correct value: 18. Perimeter ratio equals corresponding side ratio."},{"q":"A triangle area is 2 cm². Find the area at scale factor 2.","o":["8","9","10","11"],"a":0,"why":"Correct value: 8. Area ratio equals the square of the corresponding side ratio."},{"q":"A corresponding side is 3 cm and scale factor is 2. Find the image side.","o":["7","8","9","6"],"a":3,"why":"Correct value: 6. Similar triangles have equal corresponding angles and proportional sides."},{"q":"A triangle perimeter is 9 cm. Find the perimeter at scale factor 3.","o":["27","28","29","30"],"a":0,"why":"Correct value: 27. Perimeter ratio equals corresponding side ratio."},{"q":"A triangle area is 3 cm². Find the area at scale factor 2.","o":["13","12","14","15"],"a":1,"why":"Correct value: 12. Area ratio equals the square of the corresponding side ratio."},{"q":"A corresponding side is 4 cm and scale factor is 2. Find the image side.","o":["8","9","10","11"],"a":0,"why":"Correct value: 8. Similar triangles have equal corresponding angles and proportional sides."},{"q":"A triangle perimeter is 12 cm. Find the perimeter at scale factor 3.","o":["37","36","38","39"],"a":1,"why":"Correct value: 36. Perimeter ratio equals corresponding side ratio."},{"q":"A triangle area is 4 cm². Find the area at scale factor 2.","o":["17","18","16","19"],"a":2,"why":"Correct value: 16. Area ratio equals the square of the corresponding side ratio."},{"q":"A corresponding side is 5 cm and scale factor is 2. Find the image side.","o":["11","10","12","13"],"a":1,"why":"Correct value: 10. Similar triangles have equal corresponding angles and proportional sides."},{"q":"A triangle perimeter is 15 cm. Find the perimeter at scale factor 3.","o":["46","47","45","48"],"a":2,"why":"Correct value: 45. Perimeter ratio equals corresponding side ratio."},{"q":"A triangle area is 5 cm². Find the area at scale factor 2.","o":["21","22","23","20"],"a":3,"why":"Correct value: 20. Area ratio equals the square of the corresponding side ratio."},{"q":"A corresponding side is 6 cm and scale factor is 2. Find the image side.","o":["13","14","12","15"],"a":2,"why":"Correct value: 12. Similar triangles have equal corresponding angles and proportional sides."},{"q":"A triangle perimeter is 18 cm. Find the perimeter at scale factor 3.","o":["55","56","57","54"],"a":3,"why":"Correct value: 54. Perimeter ratio equals corresponding side ratio."},{"q":"A triangle area is 6 cm². Find the area at scale factor 2.","o":["24","25","26","27"],"a":0,"why":"Correct value: 24. Area ratio equals the square of the corresponding side ratio."},{"q":"A corresponding side is 7 cm and scale factor is 2. Find the image side.","o":["15","16","17","14"],"a":3,"why":"Correct value: 14. Similar triangles have equal corresponding angles and proportional sides."},{"q":"A triangle perimeter is 21 cm. Find the perimeter at scale factor 3.","o":["63","64","65","66"],"a":0,"why":"Correct value: 63. Perimeter ratio equals corresponding side ratio."},{"q":"A triangle area is 7 cm². Find the area at scale factor 2.","o":["29","28","30","31"],"a":1,"why":"Correct value: 28. Area ratio equals the square of the corresponding side ratio."},{"q":"A corresponding side is 8 cm and scale factor is 2. Find the image side.","o":["16","17","18","19"],"a":0,"why":"Correct value: 16. Similar triangles have equal corresponding angles and proportional sides."},{"q":"A triangle perimeter is 24 cm. Find the perimeter at scale factor 3.","o":["73","72","74","75"],"a":1,"why":"Correct value: 72. Perimeter ratio equals corresponding side ratio."},{"q":"A triangle area is 8 cm². Find the area at scale factor 2.","o":["33","34","32","35"],"a":2,"why":"Correct value: 32. Area ratio equals the square of the corresponding side ratio."},{"q":"A corresponding side is 9 cm and scale factor is 2. Find the image side.","o":["19","18","20","21"],"a":1,"why":"Correct value: 18. Similar triangles have equal corresponding angles and proportional sides."},{"q":"A triangle perimeter is 27 cm. Find the perimeter at scale factor 3.","o":["82","83","81","84"],"a":2,"why":"Correct value: 81. Perimeter ratio equals corresponding side ratio."},{"q":"A triangle area is 9 cm². Find the area at scale factor 2.","o":["37","38","39","36"],"a":3,"why":"Correct value: 36. Area ratio equals the square of the corresponding side ratio."},{"q":"A corresponding side is 10 cm and scale factor is 2. Find the image side.","o":["21","22","20","23"],"a":2,"why":"Correct value: 20. Similar triangles have equal corresponding angles and proportional sides."},{"q":"A triangle perimeter is 30 cm. Find the perimeter at scale factor 3.","o":["91","92","93","90"],"a":3,"why":"Correct value: 90. Perimeter ratio equals corresponding side ratio."},{"q":"A triangle area is 10 cm². Find the area at scale factor 2.","o":["40","41","42","43"],"a":0,"why":"Correct value: 40. Area ratio equals the square of the corresponding side ratio."}];}
function boot(){
 const id=document.body.dataset.topic,cfg=byId[id];
 if(!cfg)throw Error('Unknown topic '+id);
 const questions=build(id),$=x=>document.getElementById(x);
 document.title=cfg.title+' | SkillUp Maths';
 $('title').textContent=cfg.title;$('chapter').textContent='CLASS 10 · '+cfg.chapter;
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();["Missing side","Perimeter","Area"].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});const fields=[["Original measure",5,1,100],["Scale factor",2,1,10]];const inputs=fields.map(([name,value,min,max])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.min=min;i.max=max;i.value=value;l.append(i);root.append(l);return i});function calculate(){const [a,b,c]=inputs.map(i=>Number(i.value)),m=Number(modes.value);if(inputs.some(i=>!i.value.trim()||!Number.isInteger(Number(i.value))||Number(i.value)<Number(i.min)||Number(i.value)>Number(i.max))){out.textContent='Enter valid values.';return}const value=(()=>{return m===2?a*b*b:a*b;})();out.textContent='Result: '+value+'';}root.oninput=calculate;modes.onchange=calculate;$('simCalculate').onclick=calculate;calculate();}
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
