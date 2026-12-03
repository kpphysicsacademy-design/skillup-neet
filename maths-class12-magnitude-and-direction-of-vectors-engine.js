/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-magnitude-and-direction-of-vectors","title":"Magnitude and Direction of Vectors","chapter":"Vector Algebra","cards":[["Magnitude","In 2D or 3D, take the square root of the sum of squared components."],["Unit vector","Divide each component by the magnitude of a nonzero vector. The zero vector cannot be normalized."],["Direction","In 2D use atan2(y,x); in 3D direction cosines are x/|v|, y/|v|, z/|v| and their squares sum to one."]]}];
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
function build(id){if(id!=="class12-magnitude-and-direction-of-vectors")throw Error('Unknown topic');return [{"q":"Magnitude of (2, 2, 2)?","o":["2√3","2√2","6","2"],"a":0,"why":"The squared magnitude is 12."},{"q":"Unit vector along (2, −2, 0)?","o":["(1, −1, 0)","(1/√2, −1/√2, 0)","(−1/√2, 1/√2, 0)","(1/2, −1/2, 0)"],"a":1,"why":"Divide each component by the positive magnitude."},{"q":"Direction angle from positive x-axis of (−2, 2)?","o":["45°","225°","135°","315°"],"a":2,"why":"The vector lies in quadrant II with equal absolute components."},{"q":"Cosine of angle with z-axis for (2, 4, 4)?","o":["1/3","2/5","1/2","2/3"],"a":3,"why":"Magnitude is three times the common scale."},{"q":"If v=(2, 0, −2), what is |−3v|?","o":["6√2","2√2","18√2","6"],"a":0,"why":"Magnitude scales by the absolute scalar."},{"q":"For v=(2, 4, 0), what is the direction cosine with x-axis?","o":["2/√5","1/√5","1/5","0"],"a":1,"why":"Divide the x component by the magnitude."},{"q":"Magnitude of (3, 3, 3)?","o":["3√2","9","3√3","3"],"a":2,"why":"The squared magnitude is 27."},{"q":"Unit vector along (3, −3, 0)?","o":["(1, −1, 0)","(−1/√2, 1/√2, 0)","(1/2, −1/2, 0)","(1/√2, −1/√2, 0)"],"a":3,"why":"Divide each component by the positive magnitude."},{"q":"Direction angle from positive x-axis of (−3, 3)?","o":["135°","45°","225°","315°"],"a":0,"why":"The vector lies in quadrant II with equal absolute components."},{"q":"Cosine of angle with z-axis for (3, 6, 6)?","o":["1/3","2/3","2/5","1/2"],"a":1,"why":"Magnitude is three times the common scale."},{"q":"If v=(3, 0, −3), what is |−3v|?","o":["3√2","27√2","9√2","9"],"a":2,"why":"Magnitude scales by the absolute scalar."},{"q":"For v=(3, 6, 0), what is the direction cosine with x-axis?","o":["2/√5","1/5","0","1/√5"],"a":3,"why":"Divide the x component by the magnitude."},{"q":"Magnitude of (4, 4, 4)?","o":["4√3","4√2","12","4"],"a":0,"why":"The squared magnitude is 48."},{"q":"Unit vector along (4, −4, 0)?","o":["(1, −1, 0)","(1/√2, −1/√2, 0)","(−1/√2, 1/√2, 0)","(1/2, −1/2, 0)"],"a":1,"why":"Divide each component by the positive magnitude."},{"q":"Direction angle from positive x-axis of (−4, 4)?","o":["45°","225°","135°","315°"],"a":2,"why":"The vector lies in quadrant II with equal absolute components."},{"q":"Cosine of angle with z-axis for (4, 8, 8)?","o":["1/3","2/5","1/2","2/3"],"a":3,"why":"Magnitude is three times the common scale."},{"q":"If v=(4, 0, −4), what is |−3v|?","o":["12√2","4√2","36√2","12"],"a":0,"why":"Magnitude scales by the absolute scalar."},{"q":"For v=(4, 8, 0), what is the direction cosine with x-axis?","o":["2/√5","1/√5","1/5","0"],"a":1,"why":"Divide the x component by the magnitude."},{"q":"Magnitude of (5, 5, 5)?","o":["5√2","15","5√3","5"],"a":2,"why":"The squared magnitude is 75."},{"q":"Unit vector along (5, −5, 0)?","o":["(1, −1, 0)","(−1/√2, 1/√2, 0)","(1/2, −1/2, 0)","(1/√2, −1/√2, 0)"],"a":3,"why":"Divide each component by the positive magnitude."},{"q":"Direction angle from positive x-axis of (−5, 5)?","o":["135°","45°","225°","315°"],"a":0,"why":"The vector lies in quadrant II with equal absolute components."},{"q":"Cosine of angle with z-axis for (5, 10, 10)?","o":["1/3","2/3","2/5","1/2"],"a":1,"why":"Magnitude is three times the common scale."},{"q":"If v=(5, 0, −5), what is |−3v|?","o":["5√2","45√2","15√2","15"],"a":2,"why":"Magnitude scales by the absolute scalar."},{"q":"For v=(5, 10, 0), what is the direction cosine with x-axis?","o":["2/√5","1/5","0","1/√5"],"a":3,"why":"Divide the x component by the magnitude."},{"q":"Magnitude of (6, 6, 6)?","o":["6√3","6√2","18","6"],"a":0,"why":"The squared magnitude is 108."},{"q":"Unit vector along (6, −6, 0)?","o":["(1, −1, 0)","(1/√2, −1/√2, 0)","(−1/√2, 1/√2, 0)","(1/2, −1/2, 0)"],"a":1,"why":"Divide each component by the positive magnitude."},{"q":"Direction angle from positive x-axis of (−6, 6)?","o":["45°","225°","135°","315°"],"a":2,"why":"The vector lies in quadrant II with equal absolute components."},{"q":"Cosine of angle with z-axis for (6, 12, 12)?","o":["1/3","2/5","1/2","2/3"],"a":3,"why":"Magnitude is three times the common scale."},{"q":"If v=(6, 0, −6), what is |−3v|?","o":["18√2","6√2","54√2","18"],"a":0,"why":"Magnitude scales by the absolute scalar."},{"q":"For v=(6, 12, 0), what is the direction cosine with x-axis?","o":["2/√5","1/√5","1/5","0"],"a":1,"why":"Divide the x component by the magnitude."}];}
function boot(){
 const id=document.body.dataset.topic,cfg=byId[id];
 if(!cfg)throw Error('Unknown topic '+id);
 const questions=build(id),$=x=>document.getElementById(x);
 document.title=cfg.title+' | SkillUp Maths';
 $('title').textContent=cfg.title;$('chapter').textContent='CLASS 12 · '+cfg.chapter;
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['2D vector','3D vector'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();fields=[3,4,2].slice(0,mode.value==='0'?2:3).map((v,j)=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=['x','y','z'][j];i.type='number';i.step=1;i.value=v;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const v=fields.map(i=>Number(i.value));if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isInteger(z)&&Math.abs(z)<=1000)){line('Enter integer components within ±1000.');return}const S=v.reduce((s,x)=>s+x*x,0),mag=Math.sqrt(S);if(!S){line('Magnitude = 0. Direction and normalization are undefined.');return}let k=1;for(let j=2;j*j<=S;j++)if(S%(j*j)===0)k=j;const rem=S/(k*k),rad=rem===1?String(k):(k===1?'':k)+'√'+rem;line('Squared magnitude = '+S+'; exact magnitude = '+rad+'; decimal = '+mag);line('Exact unit vector: ('+v.map(x=>x===0?'0':x+'/'+rad).join(', ')+')');const u=v.map(x=>x/mag);line('Direction cosines: '+u.map(x=>x.toFixed(8)).join(', '));line('Axis angles: '+u.map(x=>(Math.acos(Math.max(-1,Math.min(1,x)))*180/Math.PI).toFixed(4)+'°').join(', '));if(v.length===2)line('Direction from +x: '+((Math.atan2(v[1],v[0])*180/Math.PI+360)%360).toFixed(4)+'°');line('Numerical check: unit magnitude = '+Math.hypot(...u));const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 220');svg.setAttribute('role','img');svg.setAttribute('aria-label',v.length===3?'Oblique projection of 3D vector':'2D vector graph');function el(tag,attrs){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>z.setAttribute(k,v));svg.append(z);return z}const project=([x,y,z=0])=>[x+.45*z,y+.35*z],p=project(v),q=project(u),scale=85/Math.max(1,...p.map(Math.abs),...q.map(Math.abs)),X=x=>160+x*scale,Y=y=>110-y*scale;el('line',{x1:10,y1:110,x2:310,y2:110,stroke:'#64748b'});el('line',{x1:160,y1:10,x2:160,y2:210,stroke:'#64748b'});if(v.length===3)el('line',{x1:55,y1:192,x2:265,y2:28,stroke:'#94a3b8','stroke-dasharray':'4 4'});for(const [t,color] of [[p,'#2563eb'],[q,'#16a34a']]){el('line',{x1:160,y1:110,x2:X(t[0]),y2:Y(t[1]),stroke:color,'stroke-width':3});el('circle',{cx:X(t[0]),cy:Y(t[1]),r:4,fill:color})}out.append(svg);line('Blue: original vector; green: unit vector. 3D uses an oblique projection.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12MagnitudeDirection={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
