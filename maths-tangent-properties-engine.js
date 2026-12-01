/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"tangent-properties","title":"Tangent Properties","chapter":"Circles","cards":[["Equal tangents","PA = PB for tangents from external point P."],["Angles","For centre O and contact points A and B, ∠APB + ∠AOB = 180°."],["Angle bisector","OP bisects ∠APB and the smaller central angle ∠AOB."],["Tangent counts","Inside: zero; on circle: one; outside: two."]]}];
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
function build(id){if(id!=='tangent-properties')throw Error('Unknown topic');const bank=[];for(let i=0;i<30;i++){const k=i%5,n=20+10*Math.floor(i/5);let q,v,ex,wrong,unit='°';if(k===0){q='PA and PB are tangents to a circle with centre O. If the smaller central angle AOB is '+n+'°, find angle APB.';v=180-n;ex='The two right angles at the contact points make the central angle and external angle supplementary.';wrong=[v-10,v+10,v-20];}else if(k===1){q='Tangents PA and PB meet at P with angle APB = '+n+'°. Find angle APO, where O is the centre.';v=n/2;ex='The congruent right triangles OAP and OBP show that OP bisects angle APB.';wrong=[n,n/2+5,n/2-5];}else if(k===2){q='A circle has radius '+n+' cm. A point lies '+(n-1)+' cm from its centre. How many tangents can be drawn through that point?';v=0;unit='';ex='A point strictly inside a circle has no tangent through it.';wrong=[1,2,3];}else if(k===3){q='A circle has radius '+n+' cm. A point lies exactly '+n+' cm from its centre. How many tangents can be drawn through that point?';v=1;unit='';ex='A point on the circle has exactly one tangent, perpendicular to its radius.';wrong=[0,2,3];}else{q='A circle has radius '+n+' cm. A point lies '+(n+1)+' cm from its centre. How many tangents can be drawn through that point?';v=2;unit='';ex='An external point has exactly two tangents to a circle.';wrong=[0,1,3];}const fmt=x=>String(x)+unit;bank.push(question(q,fmt(v),wrong.map(fmt),ex+' The answer is '+fmt(v)+'.',i));}return bank;}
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
 function makeSimulator(){const root=$('simFields');root.replaceChildren();$('simOutput').textContent='';const modes=$('simMode');modes.replaceChildren();['Tangent length','Centre distance'].forEach((v,i)=>{const o=document.createElement('option');o.value=String(i);o.textContent=v;modes.append(o)});const labels=['Radius (cm)','Centre distance (cm)'];const fields=labels.map((name,i)=>{const l=document.createElement('label'),t=document.createElement('span');t.textContent=name;l.append(t);const input=document.createElement('input');input.type='number';input.min='0';input.value=i?'10':'6';l.append(input);root.append(l);return {input,t};});const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 220');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Circle with two tangent segments from an external point');root.append(svg);function shape(tag,attrs){const el=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,String(v)));svg.append(el);return el;}modes.onchange=()=>{fields[1].t.textContent=modes.value==='0'?'Centre distance (cm)':'Tangent length (cm)';};$('simCalculate').onclick=()=>{const [r,n]=fields.map(x=>Number(x.input.value));svg.replaceChildren();if(fields.some(x=>!x.input.value.trim())||!Number.isFinite(r)||!Number.isFinite(n)||r<=0||n<=0||(modes.value==='0'&&n<=r)){$('simOutput').textContent='Enter positive lengths; centre distance must exceed radius.';return;}const d=modes.value==='0'?n:Math.hypot(r,n),t=Math.sqrt((d-r)*(d+r)),scale=Math.min(85/r,180/d),R=r*scale,D=d*scale,ox=100,oy=110,px=ox+D,x=ox+R*R/D,y=R*Math.sqrt(1-(R/D)**2);shape('circle',{cx:ox,cy:oy,r:R,fill:'none',stroke:'currentColor','stroke-width':2});for(const yy of [oy-y,oy+y]){shape('line',{x1:ox,y1:oy,x2:x,y2:yy,stroke:'#64748b','stroke-dasharray':'4 3'});shape('line',{x1:px,y1:oy,x2:x,y2:yy,stroke:'#15803d','stroke-width':2});shape('circle',{cx:x,cy:yy,r:3,fill:'currentColor'});}shape('circle',{cx:px,cy:oy,r:3,fill:'currentColor'});shape('circle',{cx:ox,cy:oy,r:3,fill:'currentColor'});for(const [tx,ty,label] of [[ox-10,oy+16,'O'],[px+5,oy+16,'P'],[x,oy-y-7,'A'],[x,oy+y+14,'B']])shape('text',{x:tx,y:ty,fill:'currentColor','font-size':12}).textContent=label;$('simOutput').textContent=(modes.value==='0'?'Tangent length = '+t.toFixed(2):'Centre distance = '+d.toFixed(2))+' cm';};$('simCalculate').onclick();}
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
w.SkillUpTangentProperties={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
