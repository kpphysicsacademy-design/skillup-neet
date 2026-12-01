/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"combination-of-solids","title":"Combination of Solids","chapter":"Surface Areas and Volumes","cards":[["Combined volume","Add the volumes of non-overlapping solids."],["Cylinder and cone","V = πr²h + πr²H/3."],["Cylinder and hemisphere","V = πr²h + 2πr³/3."],["Exposed surface","Exclude joined faces; include exposed bases and curved surfaces."]]}];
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
function build(id){if(id!=='combination-of-solids')throw Error('Unknown topic');const bank=[];for(let i=0;i<30;i++){const k=i%5,r=3+Math.floor(i/5),h=2*r,H=4*r/3;let q,v,ex,unit=' cm³';if(k===0){q='A cylinder of radius '+r+' cm and height '+h+' cm is topped by a hemisphere of the same radius. Find total volume.';v=Math.PI*r*r*h+2*Math.PI*r**3/3;ex='Add cylinder volume and hemisphere volume.';}else if(k===1){q='A cylinder of radius '+r+' cm and height '+h+' cm is topped by a cone of equal radius and height '+h+' cm. Find total volume.';v=4*Math.PI*r*r*h/3;ex='Add cylinder volume and one-third of the equal-base equal-height cylinder volume.';}else if(k===2){q='A cylinder of radius '+r+' cm and height '+h+' cm has a hemisphere attached to each end. Find total volume.';v=Math.PI*r*r*h+4*Math.PI*r**3/3;ex='Two hemispheres form a sphere; add its volume to the cylinder.';}else if(k===3){q='A closed cylinder of radius '+r+' cm and height '+h+' cm has a hemisphere attached over its entire top face. Find exposed surface area.';v=2*Math.PI*r*h+3*Math.PI*r*r;unit=' cm²';ex='Add cylinder curved area, bottom disk and hemisphere curved area; exclude joined faces.';}else{q='A closed cylinder of radius '+r+' cm and height '+h+' cm has a cone of equal radius and slant height '+(2*r)+' cm attached over its entire top face. Find exposed surface area.';v=2*Math.PI*r*h+Math.PI*r*r+Math.PI*r*(2*r);unit=' cm²';ex='Add cylinder curved area, bottom disk and cone curved area; exclude joined faces.';}q+=' Use π and round to 2 decimal places.';const fmt=x=>x.toFixed(2)+unit;bank.push(question(q,fmt(v),[fmt(v+2),fmt(v+5),fmt(v+8)],ex+' The result is '+fmt(v)+'.',i));}return bank;}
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
 function makeSimulator(){const root=$('simFields');root.replaceChildren();const modes=$('simMode');modes.replaceChildren();['Cylinder + hemisphere','Cylinder + cone'].forEach((v,i)=>{const o=document.createElement('option');o.value=String(i);o.textContent=v;modes.append(o)});const fields=['Radius (cm)','Cylinder height (cm)','Cone height (cm)'].map((name,i)=>{const l=document.createElement('label');l.textContent=name;const input=document.createElement('input');input.type='number';input.value=['3','6','4'][i];l.append(input);root.append(l);return {l,input};});const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 300 260');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Schematic side view of combined solids');root.append(svg);function shape(tag,attrs){const el=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,String(v)));svg.append(el);return el;}function calculate(){const cone=modes.value==='1';fields[2].l.hidden=!cone;const [r,h,H]=fields.map(x=>Number(x.input.value));svg.replaceChildren();if(fields.slice(0,cone?3:2).some(x=>!x.input.value.trim()||!Number.isFinite(Number(x.input.value))||Number(x.input.value)<=0)){$('simOutput').textContent='Enter positive finite dimensions.';return;}const scale=Math.min(95/r,200/(h+(cone?H:r))),R=r*scale,L=h*scale,T=(cone?H:r)*scale,x=150,y=20+T;shape('rect',{x:x-R,y,width:2*R,height:L,fill:'#bfdbfe',stroke:'#2563eb'});shape('path',{d:cone?'M '+(x-R)+' '+y+' L '+x+' '+(y-T)+' L '+(x+R)+' '+y+' Z':'M '+(x-R)+' '+y+' A '+R+' '+R+' 0 0 1 '+(x+R)+' '+y+' Z',fill:'#bbf7d0',stroke:'#15803d'});shape('line',{x1:x-R,y1:y,x2:x+R,y2:y,stroke:'currentColor','stroke-dasharray':'4 3'});const volume=Math.PI*r*r*h+(cone?Math.PI*r*r*H/3:2*Math.PI*r**3/3),area=2*Math.PI*r*h+Math.PI*r*r+(cone?Math.PI*r*Math.hypot(r,H):2*Math.PI*r*r);$('simOutput').textContent='Volume = '+volume.toFixed(2)+' cm³; exposed area = '+area.toFixed(2)+' cm²';}modes.onchange=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpCombinationSolids={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
