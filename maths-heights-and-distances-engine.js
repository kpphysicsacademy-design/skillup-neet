/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"heights-and-distances","title":"Heights and Distances","chapter":"Applications of Trigonometry","cards":[["Height and distance","For level ground, tan θ = vertical height above eye level / horizontal distance."],["Finding height","Height above eye level = distance × tan θ. Add observer eye height if given."],["Finding distance","Horizontal distance = vertical height difference / tan θ."],["Shadow and sight line","A vertical object and its horizontal shadow form a right triangle. The sight line is the hypotenuse."]]}];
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
function build(id){if(id!=='heights-and-distances')throw Error('Unknown topic');const bank=[];for(let i=0;i<30;i++){const k=i%5,n=6+2*Math.floor(i/5),ang=[30,45,60][Math.floor(i/5)%3],t=Math.tan(ang*Math.PI/180);let q,v,ex;if(k===0){q='A vertical tower is '+n+' m horizontally from a ground-level observer. Its angle of elevation is '+ang+'°. Find its height to 2 decimal places.';v=n*t;ex='Height = horizontal distance × tan '+ang+'°.';}else if(k===1){q='A vertical pole is '+n+' m tall. The Sun elevation is '+ang+'°. Find its shadow length on level ground to 2 decimal places.';v=n/t;ex='Shadow length = pole height / tan '+ang+'°.';}else if(k===2){q='An observer whose eyes are 1.5 m above level ground stands '+n+' m from a building. The angle of elevation to its top is '+ang+'°. Find the building height to 2 decimal places.';v=1.5+n*t;ex='Building height = eye height + distance × tan '+ang+'°.';}else if(k===3){q='A vertical cliff is '+n+' m high. A boat on the same horizontal level as its base is seen at an angle of depression of '+ang+'°. Find the horizontal distance to the boat to 2 decimal places.';v=n/t;ex='Angle of depression equals the angle of elevation; distance = height / tan '+ang+'°.';}else{q='A taut straight kite string is '+n+' m long and makes an angle of '+ang+'° with the horizontal. Find the kite height above the string holder to 2 decimal places.';v=n*Math.sin(ang*Math.PI/180);ex='Vertical height = string length × sin '+ang+'°.';}const fmt=x=>x.toFixed(2)+' m';bank.push(question(q,fmt(v),[fmt(v+2),fmt(v+4),fmt(v+6)],ex+' The result is '+fmt(v)+'.',i));}return bank;}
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
  if(!state.locked)return;
  state.index++;saveAttempt();
  if(state.index<active.length){render();return}
  state.finished=true;clearAttempt();$('quizQuestions').hidden=true;$('completion').hidden=false;$('bar').style.width='100%';$('progress').setAttribute('aria-valuenow','100');
  $('questionCount').textContent='Quiz complete';$('numericProgress').textContent=active.length+' / '+active.length;
  $('score').textContent=state.score+' / '+active.length;
  $('completionNote').textContent=state.partial?'Practice only — full quiz progress unchanged.':'Full attempt completed. Sign in to save your result.';
  $('retryWrong').hidden=state.wrong.length===0;
  if(!state.partial){if(authOk()&&adapter){const save=adapter;save($('completion'),state.score,active.length,false)}else $('completionNote').textContent='Progress service unavailable; result not confirmed saved.'}
 });
 function restart(onlyWrong){
  const previous=state.wrong.slice();state.partial=onlyWrong;state.finished=false;state.answers=[];state.index=0;state.chosen=null;state.locked=false;state.score=0;state.streak=0;state.wrong=[];active=onlyWrong?previous:original.slice();
  $('completion').hidden=true;$('quizQuestions').hidden=false;render();saveAttempt();mode('quiz')
 }
 $('retryAll').addEventListener('click',()=>restart(false));$('retryWrong').addEventListener('click',()=>restart(true));
 function makeSimulator(){const root=$('simFields');root.replaceChildren();$('simOutput').textContent='';const modes=$('simMode');modes.replaceChildren();['Find height','Find horizontal distance'].forEach((v,i)=>{const o=document.createElement('option');o.value=String(i);o.textContent=v;modes.append(o)});const label=document.createElement('label'),name=document.createElement('span');name.textContent='Horizontal distance (m)';label.append(name);const inp=document.createElement('input');inp.type='number';inp.min='0';inp.value='20';label.append(inp);root.append(label);const al=document.createElement('label');al.textContent='Elevation angle (degrees)';const angle=document.createElement('input');angle.type='number';angle.value='30';al.append(angle);root.append(al);modes.onchange=()=>{name.textContent=modes.value==='0'?'Horizontal distance (m)':'Vertical height difference (m)';$('simOutput').textContent='';};$('simCalculate').onclick=()=>{const n=Number(inp.value),a=Number(angle.value);if(!inp.value.trim()||!angle.value.trim()||!Number.isFinite(n)||!Number.isFinite(a)||n<=0||a<=0||a>=90){$('simOutput').textContent='Enter a positive length and an acute angle.';return;}const t=Math.tan(a*Math.PI/180),v=modes.value==='0'?n*t:n/t;$('simOutput').textContent=(modes.value==='0'?'Height above eye level = ':'Horizontal distance = ')+v.toFixed(2)+' m';};}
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
w.SkillUpHeightsDistances={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
