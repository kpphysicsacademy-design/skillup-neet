/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-identities","title":"Identities","chapter":"Trigonometric Functions","cards":[["Pythagorean identities","sin² θ + cos² θ = 1; 1 + tan² θ = sec² θ; 1 + cot² θ = cosec² θ, wherever defined."],["Reciprocal identities","sec θ = 1/cos θ; cosec θ = 1/sin θ; cot θ = 1/tan θ wherever both sides are defined."],["Quotient identities","tan θ = sin θ/cos θ; cot θ = cos θ/sin θ. Denominators must be nonzero. Complementary: sin(90°−θ)=cos θ and tan(90°−θ)=cot θ. Negative: sine and tangent are odd, cosine is even. Periodic: sine and cosine repeat every 360°, tangent and cotangent every 180°. Numerical examples illustrate but do not prove identities."]]}];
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
function build(id){if(id!=="class11-identities")throw Error('Unknown topic');return [{"q":"If sin θ = 1/2, find cos² θ.","o":["3/4","1/4","1/2","5/4"],"a":0,"why":"cos² θ = 1 − sin² θ."},{"q":"If cos θ = 1/3, find sec θ.","o":["1/3","3","4","-3"],"a":1,"why":"sec θ is the reciprocal of cos θ."},{"q":"If tan θ = 4, find sec² θ.","o":["16","15","17","18"],"a":2,"why":"sec² θ = 1 + tan² θ."},{"q":"If cot θ = 5, find cosec² θ.","o":["25","24","27","26"],"a":3,"why":"cosec² θ = 1 + cot² θ."},{"q":"If sin θ = 6/√37 and cos θ = 1/√37, find tan θ.","o":["6","1/6","-6","7"],"a":0,"why":"tan θ = sin θ / cos θ."},{"q":"If sin θ = 1/7, find cos² θ.","o":["1/49","48/49","1/7","50/49"],"a":1,"why":"cos² θ = 1 − sin² θ."},{"q":"If cos θ = 1/8, find sec θ.","o":["1/8","9","8","-8"],"a":2,"why":"sec θ is the reciprocal of cos θ."},{"q":"If tan θ = 9, find sec² θ.","o":["81","80","83","82"],"a":3,"why":"sec² θ = 1 + tan² θ."},{"q":"If cot θ = 10, find cosec² θ.","o":["101","100","99","102"],"a":0,"why":"cosec² θ = 1 + cot² θ."},{"q":"If sin θ = 11/√122 and cos θ = 1/√122, find tan θ.","o":["1/11","11","-11","12"],"a":1,"why":"tan θ = sin θ / cos θ."},{"q":"If sin θ = 1/12, find cos² θ.","o":["1/144","1/12","143/144","145/144"],"a":2,"why":"cos² θ = 1 − sin² θ."},{"q":"If cos θ = 1/13, find sec θ.","o":["1/13","14","-13","13"],"a":3,"why":"sec θ is the reciprocal of cos θ."},{"q":"If tan θ = 14, find sec² θ.","o":["197","196","195","198"],"a":0,"why":"sec² θ = 1 + tan² θ."},{"q":"If cot θ = 15, find cosec² θ.","o":["225","226","224","227"],"a":1,"why":"cosec² θ = 1 + cot² θ."},{"q":"If sin θ = 16/√257 and cos θ = 1/√257, find tan θ.","o":["1/16","-16","16","17"],"a":2,"why":"tan θ = sin θ / cos θ."},{"q":"If sin θ = 1/17, find cos² θ.","o":["1/289","1/17","290/289","288/289"],"a":3,"why":"cos² θ = 1 − sin² θ."},{"q":"If cos θ = 1/18, find sec θ.","o":["18","1/18","19","-18"],"a":0,"why":"sec θ is the reciprocal of cos θ."},{"q":"If tan θ = 19, find sec² θ.","o":["361","362","360","363"],"a":1,"why":"sec² θ = 1 + tan² θ."},{"q":"If cot θ = 20, find cosec² θ.","o":["400","399","401","402"],"a":2,"why":"cosec² θ = 1 + cot² θ."},{"q":"If sin θ = 21/√442 and cos θ = 1/√442, find tan θ.","o":["1/21","-21","22","21"],"a":3,"why":"tan θ = sin θ / cos θ."},{"q":"If sin θ = 1/22, find cos² θ.","o":["483/484","1/484","1/22","485/484"],"a":0,"why":"cos² θ = 1 − sin² θ."},{"q":"If cos θ = 1/23, find sec θ.","o":["1/23","23","24","-23"],"a":1,"why":"sec θ is the reciprocal of cos θ."},{"q":"If tan θ = 24, find sec² θ.","o":["576","575","577","578"],"a":2,"why":"sec² θ = 1 + tan² θ."},{"q":"If cot θ = 25, find cosec² θ.","o":["625","624","627","626"],"a":3,"why":"cosec² θ = 1 + cot² θ."},{"q":"If sin θ = 26/√677 and cos θ = 1/√677, find tan θ.","o":["26","1/26","-26","27"],"a":0,"why":"tan θ = sin θ / cos θ."},{"q":"If sin θ = 1/27, find cos² θ.","o":["1/729","728/729","1/27","730/729"],"a":1,"why":"cos² θ = 1 − sin² θ."},{"q":"If cos θ = 1/28, find sec θ.","o":["1/28","29","28","-28"],"a":2,"why":"sec θ is the reciprocal of cos θ."},{"q":"If tan θ = 29, find sec² θ.","o":["841","840","843","842"],"a":3,"why":"sec² θ = 1 + tan² θ."},{"q":"If cot θ = 30, find cosec² θ.","o":["901","900","899","902"],"a":0,"why":"cosec² θ = 1 + cot² θ."},{"q":"If sin θ = 31/√962 and cos θ = 1/√962, find tan θ.","o":["1/31","31","-31","32"],"a":1,"why":"tan θ = sin θ / cos θ."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();const label=document.createElement('label'),input=document.createElement('input');label.textContent='Angle in degrees';input.type='number';input.step='any';input.value=45;label.append(input);root.append(label);['Pythagorean','Reciprocal','Quotient','Complementary angles','Negative angles','Periodic identities'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});function calculate(){out.replaceChildren();const d=Number(input.value);if(!input.value.trim()||!Number.isFinite(d)||Math.abs(d)>1000000){out.textContent='Enter a finite angle with magnitude at most 1000000.';return}const t=d*Math.PI/180,s=Math.sin(t),c=Math.cos(t),div=(a,b)=>Math.abs(b)<1e-9?null:a/b,tan=div(s,c),cot=div(c,s),sec=div(1,c),csc=div(1,s),sq=x=>x===null?null:x*x,plus=x=>x===null?null:1+x,mul=(a,b)=>a===null||b===null?null:a*b,fmt=x=>x===null?'Undefined':String(Number(x.toFixed(6))),rows=[[['sin² θ + cos² θ = 1',s*s+c*c,1],['1 + tan² θ = sec² θ',plus(sq(tan)),sq(sec)],['1 + cot² θ = cosec² θ',plus(sq(cot)),sq(csc)]],[['sin θ × cosec θ = 1',mul(s,csc),1],['cos θ × sec θ = 1',mul(c,sec),1],['tan θ × cot θ = 1',mul(tan,cot),1]],[['tan θ = sin θ / cos θ',Math.abs(c)<1e-9?null:Math.tan(t),tan],['cot θ = cos θ / sin θ',Math.abs(s)<1e-9?null:Math.tan(Math.PI/2-t),cot]],[['sin(90° − θ) = cos θ',Math.sin(Math.PI/2-t),c],['cos(90° − θ) = sin θ',Math.cos(Math.PI/2-t),s],['tan(90° − θ) = cot θ',div(Math.sin(Math.PI/2-t),Math.cos(Math.PI/2-t)),cot],['cot(90° − θ) = tan θ',div(Math.cos(Math.PI/2-t),Math.sin(Math.PI/2-t)),tan],['sec(90° − θ) = cosec θ',div(1,Math.cos(Math.PI/2-t)),csc],['cosec(90° − θ) = sec θ',div(1,Math.sin(Math.PI/2-t)),sec]],[['sin(−θ) = −sin θ',Math.sin(-t),-s],['cos(−θ) = cos θ',Math.cos(-t),c],['tan(−θ) = −tan θ',div(Math.sin(-t),Math.cos(-t)),tan===null?null:-tan],['cot(−θ) = −cot θ',div(Math.cos(-t),Math.sin(-t)),cot===null?null:-cot],['sec(−θ) = sec θ',div(1,Math.cos(-t)),sec],['cosec(−θ) = −cosec θ',div(1,Math.sin(-t)),csc===null?null:-csc]],[['sin(θ + 360°) = sin θ',Math.sin(t+2*Math.PI),s],['cos(θ + 360°) = cos θ',Math.cos(t+2*Math.PI),c],['tan(θ + 180°) = tan θ',div(Math.sin(t+Math.PI),Math.cos(t+Math.PI)),tan],['cot(θ + 180°) = cot θ',div(Math.cos(t+Math.PI),Math.sin(t+Math.PI)),cot],['sec(θ + 360°) = sec θ',div(1,Math.cos(t+2*Math.PI)),sec],['cosec(θ + 360°) = cosec θ',div(1,Math.sin(t+2*Math.PI)),csc]]][Number(modes.value)];for(const [name,l,r] of rows){const card=document.createElement('div');card.style.cssText='border:1px solid #cbd5e1;border-radius:8px;padding:12px;margin:8px 0';const p=document.createElement('strong');p.textContent=name;card.append(p);const detail=document.createElement('p');detail.textContent='LHS = '+fmt(l)+'; RHS = '+fmt(r);card.append(detail);const status=document.createElement('p');status.textContent=l===null||r===null?'Undefined at this angle':Math.abs(l-r)<=1e-7*Math.max(1,Math.abs(l),Math.abs(r))?'Numerically equal':'Numerical mismatch';card.append(status);out.append(card)}const note=document.createElement('p');note.textContent='Numerical agreement illustrates an identity; it is not a general proof.';out.append(note);}modes.onchange=calculate;input.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11Identities={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
