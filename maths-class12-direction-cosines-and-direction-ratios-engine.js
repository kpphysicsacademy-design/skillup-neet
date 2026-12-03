/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-direction-cosines-and-direction-ratios","title":"Direction Cosines and Direction Ratios","chapter":"Three Dimensional Geometry","cards":[["Direction ratios and cosines","For nonzero direction ratios (a,b,c), divide by √(a²+b²+c²) to obtain direction cosines (l,m,n). Positive multiples preserve orientation; negative multiples reverse it."],["Direction angles","l=cos α, m=cos β, n=cos γ, where angles are measured from positive coordinate axes. l²+m²+n²=1."],["Direction between points","For directed AB, ratios are (Bx−Ax, By−Ay, Bz−Az). Coincident points have no defined direction."]]}];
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
function build(id){if(id!=="class12-direction-cosines-and-direction-ratios")throw Error('Unknown topic');return [{"q":"Which identity holds for direction cosines?","o":["l+m+n=1","l²+m²+n²=1","lmn=1","l²+m²+n²=0"],"a":1,"why":"A unit vector has squared magnitude one."},{"q":"Direction cosines of (6,8,0)?","o":["(4/5,3/5,0)","(3/5,4/5,0)","(3/7,4/7,0)","(−3/5,−4/5,0)"],"a":1,"why":"Magnitude is 10."},{"q":"Direction ratios of AB for A=(1,2,3), B=(3,4,2)?","o":["(−2,−2,1)","(4,6,5)","(2,2,−1)","(2,2,1)"],"a":2,"why":"Subtract A from B."},{"q":"Which is a positive proportional triple to (2,1,2)?","o":["(4,1,2)","(2,2,4)","(−2,1,2)","(4,2,4)"],"a":3,"why":"Multiply every component by two."},{"q":"Angle with positive y-axis for (0,−2,0)?","o":["180°","0°","90°","45°"],"a":0,"why":"The direction is negative y."},{"q":"Magnitude of direction ratios (2,4,4)?","o":["10","6","4","8"],"a":1,"why":"Square and sum to obtain 9n²."},{"q":"Direction cosines of a zero vector are?","o":["(0,0,0)","(1,1,1)","Undefined","(1,0,0)"],"a":2,"why":"Normalization requires nonzero magnitude."},{"q":"Direction cosines of (9,12,0)?","o":["(4/5,3/5,0)","(3/7,4/7,0)","(−3/5,−4/5,0)","(3/5,4/5,0)"],"a":3,"why":"Magnitude is 15."},{"q":"Direction ratios of AB for A=(1,2,3), B=(4,4,2)?","o":["(3,2,−1)","(−3,−2,1)","(5,6,5)","(3,2,1)"],"a":0,"why":"Subtract A from B."},{"q":"Which is a positive proportional triple to (3,1,2)?","o":["(6,1,2)","(6,2,4)","(3,2,4)","(−3,1,2)"],"a":1,"why":"Multiply every component by two."},{"q":"Angle with positive y-axis for (0,−3,0)?","o":["0°","90°","180°","45°"],"a":2,"why":"The direction is negative y."},{"q":"Magnitude of direction ratios (3,6,6)?","o":["15","6","12","9"],"a":3,"why":"Square and sum to obtain 9n²."},{"q":"If l=0, the angle with positive x-axis is?","o":["0°","45°","180°","90°"],"a":3,"why":"cos 90°=0."},{"q":"Direction cosines of (12,16,0)?","o":["(4/5,3/5,0)","(3/5,4/5,0)","(3/7,4/7,0)","(−3/5,−4/5,0)"],"a":1,"why":"Magnitude is 20."},{"q":"Direction ratios of AB for A=(1,2,3), B=(5,4,2)?","o":["(−4,−2,1)","(6,6,5)","(4,2,−1)","(4,2,1)"],"a":2,"why":"Subtract A from B."},{"q":"Which is a positive proportional triple to (4,1,2)?","o":["(8,1,2)","(4,2,4)","(−4,1,2)","(8,2,4)"],"a":3,"why":"Multiply every component by two."},{"q":"Angle with positive y-axis for (0,−4,0)?","o":["180°","0°","90°","45°"],"a":0,"why":"The direction is negative y."},{"q":"Magnitude of direction ratios (4,8,8)?","o":["20","12","8","16"],"a":1,"why":"Square and sum to obtain 9n²."},{"q":"Direction cosines of (5,0,0)?","o":["(0,1,0)","(−1,0,0)","(1,0,0)","(0,0,1)"],"a":2,"why":"Normalize the positive x direction."},{"q":"Direction cosines of (15,20,0)?","o":["(4/5,3/5,0)","(3/7,4/7,0)","(−3/5,−4/5,0)","(3/5,4/5,0)"],"a":3,"why":"Magnitude is 25."},{"q":"Direction ratios of AB for A=(1,2,3), B=(6,4,2)?","o":["(5,2,−1)","(−5,−2,1)","(7,6,5)","(5,2,1)"],"a":0,"why":"Subtract A from B."},{"q":"Which is a positive proportional triple to (5,1,2)?","o":["(10,1,2)","(10,2,4)","(5,2,4)","(−5,1,2)"],"a":1,"why":"Multiply every component by two."},{"q":"Angle with positive y-axis for (0,−5,0)?","o":["0°","90°","180°","45°"],"a":2,"why":"The direction is negative y."},{"q":"Magnitude of direction ratios (5,10,10)?","o":["25","10","20","15"],"a":3,"why":"Square and sum to obtain 9n²."},{"q":"Direction cosines of (6,0,0)?","o":["(1,0,0)","(0,1,0)","(−1,0,0)","(0,0,1)"],"a":0,"why":"Normalize the positive x direction."},{"q":"Direction cosines of (18,24,0)?","o":["(4/5,3/5,0)","(3/5,4/5,0)","(3/7,4/7,0)","(−3/5,−4/5,0)"],"a":1,"why":"Magnitude is 30."},{"q":"Direction ratios of AB for A=(1,2,3), B=(7,4,2)?","o":["(−6,−2,1)","(8,6,5)","(6,2,−1)","(6,2,1)"],"a":2,"why":"Subtract A from B."},{"q":"Which is a positive proportional triple to (6,1,2)?","o":["(12,1,2)","(6,2,4)","(−6,1,2)","(12,2,4)"],"a":3,"why":"Multiply every component by two."},{"q":"Angle with positive y-axis for (0,−6,0)?","o":["180°","0°","90°","45°"],"a":0,"why":"The direction is negative y."},{"q":"Magnitude of direction ratios (6,12,12)?","o":["30","18","12","24"],"a":1,"why":"Square and sum to obtain 9n²."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Normalize direction ratios','Direction angles','Direction between two points','Proportional ratios','Coordinate axes'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const m=Number(mode.value);fields=(m===2?[['Ax',1],['Ay',2],['Az',0],['Bx',4],['By',6],['Bz',2]]:[['a',m===4?1:3],['b',m===4?0:4],['c',m===4?0:2],...(m===3?[['Scale k',2]]:[])]).map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=v;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const m=Number(mode.value),v=fields.map(i=>Number(i.value));if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isFinite(z)&&Math.abs(z)<=100)){line('Enter finite values within ±100.');return}const A=m===2?v.slice(0,3):[0,0,0],B=m===2?v.slice(3,6):v.slice(0,3),D=B.map((z,i)=>z-A[i]),norm=a=>Math.hypot(...a),fmt=z=>Number(z.toPrecision(9)).toString(),vec=a=>'('+a.map(fmt).join(', ')+')',n=norm(D);line('Step 1: '+(m===2?'B−A='+vec(B)+'−'+vec(A)+' = ':'Direction ratios = ')+vec(D));line('Step 2: magnitude=√('+D.map(z=>'('+z+')²').join('+')+')='+fmt(n));if(!n){line('Zero direction: cosines and angles undefined.');return}const U=D.map(z=>z/n);line('Step 3: divide each ratio by magnitude: '+vec(U));line('Direction angles α, β, γ = '+U.map(z=>fmt(Math.acos(Math.max(-1,Math.min(1,z)))*180/Math.PI)+'°').join(', '));const sum=U.reduce((s,z)=>s+z*z,0);line('l²+m²+n²='+fmt(sum)+'; residual='+fmt(sum-1));if(m===3){const k=v[3],R=D.map(z=>k*z);line('Scaled ratios='+vec(R));line(k===0?'Zero scale: direction undefined.':k>0?'Same oriented direction.':'Opposite oriented direction.');if(k)line('Scaled direction cosines='+vec(R.map(z=>z/norm(R))))}const project=a=>[a[0]-.5*a[2],a[1]+.5*a[2]],scale=65/Math.max(1,...[A,B,D,U].flatMap(a=>project(a).map(Math.abs))),xy=a=>{const p=project(a);return [160+scale*p[0],90-scale*p[1]]},ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label','Direction vector spatial diagram');function el(tag,attrs,txt){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));if(txt)z.textContent=txt;svg.append(z)}function arrow(a,b,color,label){const [x1,y1]=xy(a),[x2,y2]=xy(b),dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy);el('line',{x1,y1,x2,y2,stroke:color,'stroke-width':2});if(l){const u=dx/l,w=dy/l;el('polyline',{points:(x2-8*u+4*w)+','+(y2-8*w-4*u)+' '+x2+','+y2+' '+(x2-8*u-4*w)+','+(y2-8*w+4*u),fill:'none',stroke:color})}el('text',{x:x2+5,y:y2-5,fill:color,'font-size':11},label)}el('line',{x1:15,x2:305,y1:90,y2:90,stroke:'#94a3b8'});el('line',{x1:160,x2:160,y1:10,y2:170,stroke:'#94a3b8'});el('line',{x1:90,y1:20,x2:230,y2:160,stroke:'#94a3b8'});arrow(A,B,'#2563eb',m===2?'AB':'D');arrow([0,0,0],U,'#dc2626','Unit');out.append(svg);line('Oblique projection; direction angles use full 3D coordinates.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12Direction={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
