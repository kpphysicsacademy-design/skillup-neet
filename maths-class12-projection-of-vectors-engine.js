/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-projection-of-vectors","title":"Projection of Vectors","chapter":"Vector Algebra","cards":[["Signed scalar projection","A·B/|B| measures the signed component along nonzero B. Negative means opposite direction."],["Vector projection","proj_B A = (A·B/|B|²)B. Reversing B does not change the projected vector."],["Orthogonal remainder","R = A − proj_B A and R·B = 0. A zero target vector has undefined projection."]]}];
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
function build(id){if(id!=="class12-projection-of-vectors")throw Error('Unknown topic');return [{"q":"Signed scalar projection of (−2, 3) onto (3,0)?","o":["-2","2","3","-6"],"a":0,"why":"Divide the dot product by the magnitude of the target."},{"q":"Vector projection of (4,0) onto (1,1)?","o":["(4,0)","(2,2)","(0,4)","(−2,−2)"],"a":1,"why":"The projection multiplier is the dot product divided by 2."},{"q":"Orthogonal remainder of (4,0) after projection onto (1,1)?","o":["(2,2)","(−2,2)","(2,−2)","(0,2)"],"a":2,"why":"Subtract the projection from the original vector."},{"q":"Scalar projection of (2,2,2) onto (1,1,1)?","o":["2√2","6","2","2√3"],"a":3,"why":"The vectors are parallel in the same direction."},{"q":"Projection multiplier of (2,−2,2) onto (1,1,0)?","o":["0","2","-2","2"],"a":0,"why":"Their dot product is zero."},{"q":"Vector projection of (2,3,4) onto (0,0,−2)?","o":["(0,0,−4)","(0,0,4)","(2,0,0)","(0,3,0)"],"a":1,"why":"Projection onto a line is unchanged by reversing the target direction."},{"q":"Signed scalar projection of (−3, 4) onto (3,0)?","o":["3","4","-3","-9"],"a":2,"why":"Divide the dot product by the magnitude of the target."},{"q":"Vector projection of (6,0) onto (1,1)?","o":["(6,0)","(0,6)","(−3,−3)","(3,3)"],"a":3,"why":"The projection multiplier is the dot product divided by 2."},{"q":"Orthogonal remainder of (6,0) after projection onto (1,1)?","o":["(3,−3)","(3,3)","(−3,3)","(0,3)"],"a":0,"why":"Subtract the projection from the original vector."},{"q":"Scalar projection of (3,3,3) onto (1,1,1)?","o":["3√2","3√3","9","3"],"a":1,"why":"The vectors are parallel in the same direction."},{"q":"Projection multiplier of (3,−3,2) onto (1,1,0)?","o":["3","-3","0","2"],"a":2,"why":"Their dot product is zero."},{"q":"Vector projection of (3,4,5) onto (0,0,−2)?","o":["(0,0,−5)","(3,0,0)","(0,4,0)","(0,0,5)"],"a":3,"why":"Projection onto a line is unchanged by reversing the target direction."},{"q":"Signed scalar projection of (−4, 5) onto (3,0)?","o":["-4","4","5","-12"],"a":0,"why":"Divide the dot product by the magnitude of the target."},{"q":"Vector projection of (8,0) onto (1,1)?","o":["(8,0)","(4,4)","(0,8)","(−4,−4)"],"a":1,"why":"The projection multiplier is the dot product divided by 2."},{"q":"Orthogonal remainder of (8,0) after projection onto (1,1)?","o":["(4,4)","(−4,4)","(4,−4)","(0,4)"],"a":2,"why":"Subtract the projection from the original vector."},{"q":"Scalar projection of (4,4,4) onto (1,1,1)?","o":["4√2","12","4","4√3"],"a":3,"why":"The vectors are parallel in the same direction."},{"q":"Projection multiplier of (4,−4,2) onto (1,1,0)?","o":["0","4","-4","2"],"a":0,"why":"Their dot product is zero."},{"q":"Vector projection of (4,5,6) onto (0,0,−2)?","o":["(0,0,−6)","(0,0,6)","(4,0,0)","(0,5,0)"],"a":1,"why":"Projection onto a line is unchanged by reversing the target direction."},{"q":"Signed scalar projection of (−5, 6) onto (3,0)?","o":["5","6","-5","-15"],"a":2,"why":"Divide the dot product by the magnitude of the target."},{"q":"Vector projection of (10,0) onto (1,1)?","o":["(10,0)","(0,10)","(−5,−5)","(5,5)"],"a":3,"why":"The projection multiplier is the dot product divided by 2."},{"q":"Orthogonal remainder of (10,0) after projection onto (1,1)?","o":["(5,−5)","(5,5)","(−5,5)","(0,5)"],"a":0,"why":"Subtract the projection from the original vector."},{"q":"Scalar projection of (5,5,5) onto (1,1,1)?","o":["5√2","5√3","15","5"],"a":1,"why":"The vectors are parallel in the same direction."},{"q":"Projection multiplier of (5,−5,2) onto (1,1,0)?","o":["5","-5","0","2"],"a":2,"why":"Their dot product is zero."},{"q":"Vector projection of (5,6,7) onto (0,0,−2)?","o":["(0,0,−7)","(5,0,0)","(0,6,0)","(0,0,7)"],"a":3,"why":"Projection onto a line is unchanged by reversing the target direction."},{"q":"Signed scalar projection of (−6, 7) onto (3,0)?","o":["-6","6","7","-18"],"a":0,"why":"Divide the dot product by the magnitude of the target."},{"q":"Vector projection of (12,0) onto (1,1)?","o":["(12,0)","(6,6)","(0,12)","(−6,−6)"],"a":1,"why":"The projection multiplier is the dot product divided by 2."},{"q":"Orthogonal remainder of (12,0) after projection onto (1,1)?","o":["(6,6)","(−6,6)","(6,−6)","(0,6)"],"a":2,"why":"Subtract the projection from the original vector."},{"q":"Scalar projection of (6,6,6) onto (1,1,1)?","o":["6√2","18","6","6√3"],"a":3,"why":"The vectors are parallel in the same direction."},{"q":"Projection multiplier of (6,−6,2) onto (1,1,0)?","o":["0","6","-6","2"],"a":0,"why":"Their dot product is zero."},{"q":"Vector projection of (6,7,8) onto (0,0,−2)?","o":["(0,0,−8)","(0,0,8)","(6,0,0)","(0,7,0)"],"a":1,"why":"Projection onto a line is unchanged by reversing the target direction."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');mode.replaceChildren();['2D projection','3D projection','Negative projection','Perpendicular vectors','Parallel vectors'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const v=[[3,4,1,0],[3,4,2,1,2,1],[-3,4,1,0],[2,-2,1,1],[4,6,2,3]][+mode.value],n=v.length/2;fields=v.map((x,j)=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=(j<n?'A':'B')+['x','y','z'][j%n];i.type='number';i.step=1;i.value=x;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const v=fields.map(i=>Number(i.value)),n=v.length/2;if(fields.some(i=>!i.value.trim())||!v.every(x=>Number.isInteger(x)&&Math.abs(x)<=1000)){line('Enter integers within ±1000.');return}const a=v.slice(0,n),b=v.slice(n),D=a.reduce((s,x,i)=>s+x*b[i],0),S=b.reduce((s,x)=>s+x*x,0);if(!S){line('Projection onto a zero vector is undefined.');return}const p=b.map(x=>D*x/S),r=a.map((x,i)=>x-p[i]);line('Dot product = '+D+'; squared target magnitude = '+S);line('Signed scalar projection = '+D+'/√'+S+' ≈ '+D/Math.sqrt(S));line('Projection multiplier = '+frac(D,S));line('Exact vector projection: ('+b.map(x=>frac(D*x,S)).join(', ')+')');line('Exact orthogonal remainder: ('+a.map((x,i)=>frac(x*S-D*b[i],S)).join(', ')+')');line('Exact orthogonality numerator = '+a.reduce((s,x,i)=>s+(x*S-D*b[i])*b[i],0));line('Numerical orthogonality check: '+r.reduce((s,x,i)=>s+x*b[i],0));line(D<0?'Negative signed projection':D===0?'Zero projection':'Positive signed projection');const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 220');svg.setAttribute('role','img');svg.setAttribute('aria-label','Vector projection and orthogonal remainder');const project=([x,y,z=0])=>[x+.45*z,y+.35*z],A=project(a),B=project(b),P=project(p),scale=85/Math.max(1,...[...A,...B,...P].map(Math.abs)),X=x=>160+x*scale,Y=y=>110-y*scale;function el(tag,attrs){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>z.setAttribute(k,v));svg.append(z)}function segment(u,v,color,dash){el('line',{x1:X(u[0]),y1:Y(u[1]),x2:X(v[0]),y2:Y(v[1]),stroke:color,'stroke-width':3,'stroke-dasharray':dash||'none'});el('circle',{cx:X(v[0]),cy:Y(v[1]),r:3,fill:color})}segment([0,0],B,'#64748b');segment([0,0],A,'#2563eb');segment([0,0],P,'#16a34a');segment(P,A,'#dc2626','5 3');out.append(svg);line('Blue: A; gray: B; green: projection; red: orthogonal remainder. 3D uses an oblique projection.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12Projection={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
