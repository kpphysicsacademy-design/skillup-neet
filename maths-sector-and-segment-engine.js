/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"sector-and-segment","title":"Sector and Segment","chapter":"Areas Related to Circles","cards":[["Sector area","A = θπr²/360 for θ in degrees."],["Arc length","L = θπr/180."],["Minor segment","For 0° < θ ≤ 180°, segment area = sector area − r² sin θ/2."],["Major segment","Subtract the minor segment area from πr²."]]}];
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
function build(id){if(id!=='sector-and-segment')throw Error('Unknown topic');const bank=[];for(let i=0;i<30;i++){const k=i%5,r=4+2*Math.floor(i/5),theta=[60,90,120][Math.floor(i/5)%3],rad=theta*Math.PI/180;let q,v,ex,unit=' cm²';const base='For a circle of radius '+r+' cm and central angle '+theta+'°, ';if(k===0){q=base+'find the sector area to 2 decimal places using π.';v=r*r*rad/2;ex='Sector area = θπr²/360.';}else if(k===1){q=base+'find the minor arc length to 2 decimal places using π.';v=r*rad;unit=' cm';ex='Arc length = θπr/180.';}else if(k===2){q=base+'find the minor segment area to 2 decimal places using π.';v=r*r*(rad-Math.sin(rad))/2;ex='Subtract the triangle area from the sector area.';}else if(k===3){q=base+'find the major segment area to 2 decimal places using π.';v=Math.PI*r*r-r*r*(rad-Math.sin(rad))/2;ex='Major segment area = circle area minus minor segment area.';}else{q=base+'find the major sector area to 2 decimal places using π.';v=Math.PI*r*r-r*r*rad/2;ex='Major sector angle is 360° minus the given central angle.';}const fmt=x=>x.toFixed(2)+unit;bank.push(question(q,fmt(v),[fmt(v+1),fmt(v+3),fmt(v+5)],ex+' The result is '+fmt(v)+'.',i));}return bank;}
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
 function makeSimulator(){const root=$('simFields');root.replaceChildren();const modes=$('simMode');modes.replaceChildren();['Sector and arc','Minor and major segment'].forEach((v,i)=>{const o=document.createElement('option');o.value=String(i);o.textContent=v;modes.append(o)});const fields=['Radius (cm)','Central angle (degrees)'].map((name,i)=>{const l=document.createElement('label');l.textContent=name;const input=document.createElement('input');input.type='number';input.value=i?'90':'6';l.append(input);root.append(l);return input;});const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 240 220');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Circle showing selected sector or segment');root.append(svg);function shape(tag,attrs){const el=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,String(v)));svg.append(el);return el;}function calculate(){const [r,t]=fields.map(x=>Number(x.value));svg.replaceChildren();if(fields.some(x=>!x.value.trim())||!Number.isFinite(r)||!Number.isFinite(t)||r<=0||t<=0||t>180){$('simOutput').textContent='Enter positive radius and angle greater than 0° and at most 180°.';return;}const rad=t*Math.PI/180,R=80,cx=120,cy=110,x=cx+R*Math.cos(rad),y=cy-R*Math.sin(rad),arc='M '+(cx+R)+' '+cy+' A '+R+' '+R+' 0 0 0 '+x+' '+y;shape('circle',{cx,cy,r:R,fill:'none',stroke:'currentColor','stroke-width':2});shape('path',{d:arc+(modes.value==='0'?' L '+cx+' '+cy:'')+' Z',fill:'#93c5fd',stroke:'#2563eb','stroke-width':2});shape('path',{d:'M '+(cx+R)+' '+cy+' L '+cx+' '+cy+' L '+x+' '+y,fill:'none',stroke:'currentColor','stroke-dasharray':'4 3'});const sector=r*r*rad/2,minor=r*r*(rad-Math.sin(rad))/2;$('simOutput').textContent=modes.value==='0'?'Sector area = '+sector.toFixed(2)+' cm²; arc length = '+(r*rad).toFixed(2)+' cm':'Minor segment = '+minor.toFixed(2)+' cm²; major segment = '+(Math.PI*r*r-minor).toFixed(2)+' cm²';}$('simCalculate').onclick=calculate;modes.onchange=calculate;calculate();}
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
w.SkillUpSectorSegment={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
