/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-unit-circle-and-signs","title":"Unit Circle and Signs","chapter":"Trigonometric Functions","cards":[["Unit circle","The terminal point for angle θ is (cos θ, sin θ). Tangent is sin θ / cos θ when cosine is nonzero."],["ASTC signs","Quadrant I: all positive. II: sine positive. III: tangent positive. IV: cosine positive."],["Axes and reference angles","On axes, sine or cosine may be zero; tangent is undefined when cosine is zero. Reduce angles modulo 360° to locate the terminal side."]]}];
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
function build(id){if(id!=="class11-unit-circle-and-signs")throw Error('Unknown topic');return [{"q":"Which quadrant contains the terminal side of 15°?","o":["I","II","III","IV"],"a":0,"why":"Reduce the angle modulo 360° and identify its quadrant."},{"q":"What is the sign of sine at 45°?","o":["Negative","Positive","Zero","Undefined"],"a":1,"why":"ASTC: all positive in I, sine in II, tangent in III, cosine in IV."},{"q":"What is the sign of sine at 75°?","o":["Negative","Zero","Positive","Undefined"],"a":2,"why":"ASTC: all positive in I, sine in II, tangent in III, cosine in IV."},{"q":"Which quadrant contains the terminal side of 105°?","o":["I","III","IV","II"],"a":3,"why":"Reduce the angle modulo 360° and identify its quadrant."},{"q":"What is the sign of cosine at 135°?","o":["Negative","Positive","Zero","Undefined"],"a":0,"why":"ASTC: all positive in I, sine in II, tangent in III, cosine in IV."},{"q":"What is the sign of cosine at 165°?","o":["Positive","Negative","Zero","Undefined"],"a":1,"why":"ASTC: all positive in I, sine in II, tangent in III, cosine in IV."},{"q":"Which quadrant contains the terminal side of 195°?","o":["I","II","III","IV"],"a":2,"why":"Reduce the angle modulo 360° and identify its quadrant."},{"q":"What is the sign of cosine at 225°?","o":["Positive","Zero","Undefined","Negative"],"a":3,"why":"ASTC: all positive in I, sine in II, tangent in III, cosine in IV."},{"q":"What is the sign of tangent at 255°?","o":["Positive","Negative","Zero","Undefined"],"a":0,"why":"ASTC: all positive in I, sine in II, tangent in III, cosine in IV."},{"q":"Which quadrant contains the terminal side of 285°?","o":["I","IV","II","III"],"a":1,"why":"Reduce the angle modulo 360° and identify its quadrant."},{"q":"What is the sign of tangent at 315°?","o":["Positive","Zero","Negative","Undefined"],"a":2,"why":"ASTC: all positive in I, sine in II, tangent in III, cosine in IV."},{"q":"What is the sign of tangent at 345°?","o":["Positive","Zero","Undefined","Negative"],"a":3,"why":"ASTC: all positive in I, sine in II, tangent in III, cosine in IV."},{"q":"Which quadrant contains the terminal side of 375°?","o":["I","II","III","IV"],"a":0,"why":"Reduce the angle modulo 360° and identify its quadrant."},{"q":"What is the sign of sine at 405°?","o":["Negative","Positive","Zero","Undefined"],"a":1,"why":"ASTC: all positive in I, sine in II, tangent in III, cosine in IV."},{"q":"What is the sign of sine at 435°?","o":["Negative","Zero","Positive","Undefined"],"a":2,"why":"ASTC: all positive in I, sine in II, tangent in III, cosine in IV."},{"q":"Which quadrant contains the terminal side of 465°?","o":["I","III","IV","II"],"a":3,"why":"Reduce the angle modulo 360° and identify its quadrant."},{"q":"What is the sign of cosine at 495°?","o":["Negative","Positive","Zero","Undefined"],"a":0,"why":"ASTC: all positive in I, sine in II, tangent in III, cosine in IV."},{"q":"What is the sign of cosine at 525°?","o":["Positive","Negative","Zero","Undefined"],"a":1,"why":"ASTC: all positive in I, sine in II, tangent in III, cosine in IV."},{"q":"Which quadrant contains the terminal side of 555°?","o":["I","II","III","IV"],"a":2,"why":"Reduce the angle modulo 360° and identify its quadrant."},{"q":"What is the sign of cosine at 585°?","o":["Positive","Zero","Undefined","Negative"],"a":3,"why":"ASTC: all positive in I, sine in II, tangent in III, cosine in IV."},{"q":"What is the sign of tangent at 615°?","o":["Positive","Negative","Zero","Undefined"],"a":0,"why":"ASTC: all positive in I, sine in II, tangent in III, cosine in IV."},{"q":"Which quadrant contains the terminal side of 645°?","o":["I","IV","II","III"],"a":1,"why":"Reduce the angle modulo 360° and identify its quadrant."},{"q":"What is the sign of tangent at 675°?","o":["Positive","Zero","Negative","Undefined"],"a":2,"why":"ASTC: all positive in I, sine in II, tangent in III, cosine in IV."},{"q":"What is the sign of tangent at 705°?","o":["Positive","Zero","Undefined","Negative"],"a":3,"why":"ASTC: all positive in I, sine in II, tangent in III, cosine in IV."},{"q":"Which quadrant contains the terminal side of 735°?","o":["I","II","III","IV"],"a":0,"why":"Reduce the angle modulo 360° and identify its quadrant."},{"q":"What is the sign of sine at 765°?","o":["Negative","Positive","Zero","Undefined"],"a":1,"why":"ASTC: all positive in I, sine in II, tangent in III, cosine in IV."},{"q":"What is the sign of sine at 795°?","o":["Negative","Zero","Positive","Undefined"],"a":2,"why":"ASTC: all positive in I, sine in II, tangent in III, cosine in IV."},{"q":"Which quadrant contains the terminal side of 825°?","o":["I","III","IV","II"],"a":3,"why":"Reduce the angle modulo 360° and identify its quadrant."},{"q":"What is the sign of cosine at 855°?","o":["Negative","Positive","Zero","Undefined"],"a":0,"why":"ASTC: all positive in I, sine in II, tangent in III, cosine in IV."},{"q":"What is the sign of cosine at 885°?","o":["Positive","Negative","Zero","Undefined"],"a":1,"why":"ASTC: all positive in I, sine in II, tangent in III, cosine in IV."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();const label=document.createElement('label'),input=document.createElement('input');label.textContent='Angle';input.type='number';input.step='any';input.value=60;label.append(input);root.append(label);const presetLabel=document.createElement('label'),preset=document.createElement('select');presetLabel.textContent='Standard angle';for(const a of ['',0,30,45,60,90,120,135,150,180,210,225,240,270,300,315,330,360]){const o=document.createElement('option');o.value=String(a);o.textContent=a===''?'Choose an angle':a+'°';preset.append(o)}presetLabel.append(preset);root.append(presetLabel);preset.onchange=()=>{if(preset.value==='')return;modes.value='0';input.value=preset.value;calculate()};['Degrees to radians','Radians to degrees'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});function calculate(){const v=Number(input.value);out.replaceChildren();if(!input.value.trim()||!Number.isFinite(v)||Math.abs(v)>1000000){out.textContent='Enter a finite angle with magnitude at most 1000000.';return}const r=Number(modes.value)?v:v*Math.PI/180,d=Number(modes.value)?v*180/Math.PI:v,fmt=x=>Number(x.toFixed(6)),p=document.createElement('p');p.textContent=fmt(d)+'° = '+fmt(r)+' rad = '+fmt(r/Math.PI)+'π rad';out.append(p);const norm=((d%360)+360)%360,s=Math.sin(r),co=Math.cos(r),zero=x=>Math.abs(x)<1e-9,axis=zero(s)||zero(co),quad=Math.floor(norm/90),info=document.createElement('p');info.textContent=(axis?'On an axis':'Quadrant '+['I','II','III','IV'][quad]+' — '+['All positive','Sine positive','Tangent positive','Cosine positive'][quad])+'; sin = '+fmt(s)+'; cos = '+fmt(co)+'; tan = '+(zero(co)?'Undefined':fmt(s/co));out.append(info);const ref=Math.min(norm%180,180-norm%180),sign=v=>zero(v)?'0':v>0?'+':'−',details=document.createElement('p');details.textContent='Reference angle: '+fmt(ref)+'°; signs: sin '+sign(s)+', cos '+sign(co)+', tan '+(zero(co)?'undefined':sign(s/co));out.append(details);const exact=document.createElement('p'),standard=[[0,'0','1','0'],[30,'1/2','√3/2','1/√3'],[45,'√2/2','√2/2','1'],[60,'√3/2','1/2','√3'],[90,'1','0','undefined']].find(a=>Math.abs(a[0]-ref)<1e-8);if(standard){const signed=(v,n)=>v==='0'||v==='undefined'?v:(n<0?'−':'')+v;exact.textContent='Exact values: sin = '+signed(standard[1],s)+'; cos = '+signed(standard[2],co)+'; tan = '+signed(standard[3],s/co);out.append(exact)}const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 280');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Unit circle showing terminal angle');const el=(tag,attrs)=>{const z=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))z.setAttribute(k,v);svg.append(z);return z};for(const [xx,yy,t] of [[225,65,'I: All'],[95,65,'II: Sin'],[95,220,'III: Tan'],[225,220,'IV: Cos']])el('text',{x:xx,y:yy,'text-anchor':'middle','font-size':12,fill:'currentColor'}).textContent=t;const x=160+100*Math.cos(r),y=140-100*Math.sin(r);el('circle',{cx:160,cy:140,r:100,fill:'none',stroke:'currentColor'});el('line',{x1:40,y1:140,x2:280,y2:140,stroke:'currentColor',opacity:.5});el('line',{x1:160,y1:20,x2:160,y2:260,stroke:'currentColor',opacity:.5});el('line',{x1:160,y1:140,x2:x,y2:y,stroke:'#15803d','stroke-width':3});el('circle',{cx:x,cy:y,r:5,fill:'#15803d'});const t=r%(2*Math.PI),ax=160+35*Math.cos(t),ay=140-35*Math.sin(t);if(Math.abs(t)>1e-9)el('path',{d:'M195 140 A35 35 0 '+(Math.abs(t)>Math.PI?1:0)+' '+(t<0?1:0)+' '+ax+' '+ay,fill:'none',stroke:'#2563eb','stroke-width':2});for(const [xx,yy,s] of [[290,144,'x'],[164,16,'y'],[160,275,'Terminal point: ('+fmt(Math.cos(r))+', '+fmt(Math.sin(r))+')']])el('text',{x:xx,y:yy,'text-anchor':'middle','font-size':12,fill:'currentColor'}).textContent=s;out.append(svg);}modes.onchange=calculate;input.oninput=()=>{preset.value='';calculate()};$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11UnitCircle={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
