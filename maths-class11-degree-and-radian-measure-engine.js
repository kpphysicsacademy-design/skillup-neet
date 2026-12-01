/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-degree-and-radian-measure","title":"Degree and Radian Measure","chapter":"Trigonometric Functions","cards":[["Degrees and radians","180° = π radians; 360° = 2π radians."],["Conversion","Degrees × π/180 = radians. Radians × 180/π = degrees."],["Unit circle and arc length","For an angle θ in radians, arc length s = rθ. On a unit circle, the terminal point is (cos θ, sin θ)."]]}];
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
function build(id){if(id!=="class11-degree-and-radian-measure")throw Error('Unknown topic');return [{"q":"Convert 15° to radians.","o":["π/12","π/6","π/4","π/3"],"a":0,"why":"Multiply degrees by π/180 and simplify."},{"q":"Convert 30° to radians.","o":["π/4","π/6","π/3","5π/12"],"a":1,"why":"Multiply degrees by π/180 and simplify."},{"q":"Convert 45° to radians.","o":["π/3","5π/12","π/4","π/2"],"a":2,"why":"Multiply degrees by π/180 and simplify."},{"q":"Convert 60° to radians.","o":["5π/12","π/2","7π/12","π/3"],"a":3,"why":"Multiply degrees by π/180 and simplify."},{"q":"Convert 75° to radians.","o":["5π/12","π/2","7π/12","2π/3"],"a":0,"why":"Multiply degrees by π/180 and simplify."},{"q":"Convert 90° to radians.","o":["7π/12","π/2","2π/3","3π/4"],"a":1,"why":"Multiply degrees by π/180 and simplify."},{"q":"Convert 105° to radians.","o":["2π/3","3π/4","7π/12","5π/6"],"a":2,"why":"Multiply degrees by π/180 and simplify."},{"q":"Convert 120° to radians.","o":["3π/4","5π/6","11π/12","2π/3"],"a":3,"why":"Multiply degrees by π/180 and simplify."},{"q":"Convert 135° to radians.","o":["3π/4","5π/6","11π/12","π"],"a":0,"why":"Multiply degrees by π/180 and simplify."},{"q":"Convert 150° to radians.","o":["11π/12","5π/6","π","13π/12"],"a":1,"why":"Multiply degrees by π/180 and simplify."},{"q":"Convert 165° to radians.","o":["π","13π/12","11π/12","7π/6"],"a":2,"why":"Multiply degrees by π/180 and simplify."},{"q":"Convert 180° to radians.","o":["13π/12","7π/6","5π/4","π"],"a":3,"why":"Multiply degrees by π/180 and simplify."},{"q":"Convert 195° to radians.","o":["13π/12","7π/6","5π/4","4π/3"],"a":0,"why":"Multiply degrees by π/180 and simplify."},{"q":"Convert 210° to radians.","o":["5π/4","7π/6","4π/3","17π/12"],"a":1,"why":"Multiply degrees by π/180 and simplify."},{"q":"Convert 225° to radians.","o":["4π/3","17π/12","5π/4","3π/2"],"a":2,"why":"Multiply degrees by π/180 and simplify."},{"q":"Convert 4π/3 radians to degrees.","o":["255°","225°","270°","240°"],"a":3,"why":"Multiply radians by 180/π."},{"q":"Convert 17π/12 radians to degrees.","o":["255°","270°","240°","285°"],"a":0,"why":"Multiply radians by 180/π."},{"q":"Convert 3π/2 radians to degrees.","o":["285°","270°","255°","300°"],"a":1,"why":"Multiply radians by 180/π."},{"q":"Convert 19π/12 radians to degrees.","o":["300°","270°","285°","315°"],"a":2,"why":"Multiply radians by 180/π."},{"q":"Convert 5π/3 radians to degrees.","o":["315°","285°","330°","300°"],"a":3,"why":"Multiply radians by 180/π."},{"q":"Convert 7π/4 radians to degrees.","o":["315°","330°","300°","345°"],"a":0,"why":"Multiply radians by 180/π."},{"q":"Convert 11π/6 radians to degrees.","o":["345°","330°","315°","360°"],"a":1,"why":"Multiply radians by 180/π."},{"q":"Convert 23π/12 radians to degrees.","o":["360°","330°","345°","375°"],"a":2,"why":"Multiply radians by 180/π."},{"q":"Convert 2π radians to degrees.","o":["375°","345°","390°","360°"],"a":3,"why":"Multiply radians by 180/π."},{"q":"Convert 25π/12 radians to degrees.","o":["375°","390°","360°","405°"],"a":0,"why":"Multiply radians by 180/π."},{"q":"Convert 13π/6 radians to degrees.","o":["405°","390°","375°","420°"],"a":1,"why":"Multiply radians by 180/π."},{"q":"Convert 9π/4 radians to degrees.","o":["420°","390°","405°","435°"],"a":2,"why":"Multiply radians by 180/π."},{"q":"Convert 7π/3 radians to degrees.","o":["435°","405°","450°","420°"],"a":3,"why":"Multiply radians by 180/π."},{"q":"Convert 29π/12 radians to degrees.","o":["435°","450°","420°","465°"],"a":0,"why":"Multiply radians by 180/π."},{"q":"Convert 5π/2 radians to degrees.","o":["465°","450°","435°","480°"],"a":1,"why":"Multiply radians by 180/π."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();const label=document.createElement('label'),input=document.createElement('input');label.textContent='Angle';input.type='number';input.step='any';input.value=60;label.append(input);root.append(label);const radiusLabel=document.createElement('label'),radius=document.createElement('input');radiusLabel.textContent='Circle radius (units)';radius.type='number';radius.min='0';radius.step='any';radius.value='1';radiusLabel.append(radius);root.append(radiusLabel);['Degrees to radians','Radians to degrees'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});function calculate(){const v=Number(input.value);out.replaceChildren();if(!input.value.trim()||!Number.isFinite(v)||Math.abs(v)>1000000){out.textContent='Enter a finite angle with magnitude at most 1000000.';return}const r=Number(modes.value)?v:v*Math.PI/180,d=Number(modes.value)?v*180/Math.PI:v,fmt=x=>Number(x.toFixed(6)),p=document.createElement('p');p.textContent=fmt(d)+'° = '+fmt(r)+' rad = '+fmt(r/Math.PI)+'π rad';out.append(p);const normalized=((d%360)+360)%360,ref=Math.min(normalized%180,180-normalized%180),details=document.createElement('p');details.textContent='Coterminal angle in [0°, 360°): '+fmt(normalized)+'°; reference angle: '+fmt(ref)+'°; revolutions: '+fmt(d/360);out.append(details);const rad=Number(radius.value),arc=document.createElement('p');arc.textContent=!radius.value.trim()||!Number.isFinite(rad)||rad<=0||!Number.isFinite(rad*r)?'Enter a positive finite radius with a finite arc length.':'Arc length s = radius × |θ| = '+fmt(rad*Math.abs(r))+' units; signed angular displacement × radius = '+fmt(rad*r)+' units.';out.append(arc);const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 280');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Unit circle showing terminal angle');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))z.setAttribute(k,v);svg.append(z);return z};const x=160+100*Math.cos(r),y=140-100*Math.sin(r);el('circle',{cx:160,cy:140,r:100,fill:'none',stroke:'currentColor'});el('line',{x1:40,y1:140,x2:280,y2:140,stroke:'currentColor',opacity:.5});el('line',{x1:160,y1:20,x2:160,y2:260,stroke:'currentColor',opacity:.5});el('line',{x1:160,y1:140,x2:x,y2:y,stroke:'#15803d','stroke-width':3});el('circle',{cx:x,cy:y,r:5,fill:'#15803d'});const t=r%(2*Math.PI),ax=160+35*Math.cos(t),ay=140-35*Math.sin(t);if(Math.abs(t)>1e-9)el('path',{d:'M195 140 A35 35 0 '+(Math.abs(t)>Math.PI?1:0)+' '+(t<0?1:0)+' '+ax+' '+ay,fill:'none',stroke:'#2563eb','stroke-width':2});for(const [xx,yy,s] of [[290,144,'x'],[164,16,'y'],[160,275,'Terminal point: ('+fmt(Math.cos(r))+', '+fmt(Math.sin(r))+')']])el('text',{x:xx,y:yy,'text-anchor':'middle','font-size':12,fill:'currentColor'}).textContent=s;out.append(svg);}modes.onchange=calculate;input.oninput=calculate;radius.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11Angles={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
