/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-section-formula-in-vectors","title":"Section Formula in Vectors","chapter":"Vector Algebra","cards":[["Internal division","For AP:PB=m:n, P=(nA+mB)/(m+n), with positive m,n."],["External division","P=(mB−nA)/(m−n). Equal positive ratios give no finite external point for distinct endpoints."],["Midpoint and verification","M=(A+B)/2. Verify collinearity and AP/PB=m/n using Euclidean distances. Coincident endpoints do not define a distance ratio."]]}];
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
function build(id){if(id!=="class12-section-formula-in-vectors")throw Error('Unknown topic');return [{"q":"Midpoint of (0,0) and (4,4)?","o":["(2,2)","(4,2)","(2,4)","(0,2)"],"a":0,"why":"Average the components."},{"q":"P divides (0,0) to (6,6) internally in ratio 1:2. P=?","o":["(4,4)","(2,2)","(2,4)","(6,2)"],"a":1,"why":"P=A+(B−A)/3."},{"q":"P divides (0,0) to (2,2) externally in ratio 2:1. P=?","o":["(−2,−2)","(2,4)","(4,4)","(4,2)"],"a":2,"why":"P=2B−A."},{"q":"Midpoint of (2,4,6) and (4,0,2)?","o":["(2,2,4)","(3,4,2)","(4,2,4)","(3,2,4)"],"a":3,"why":"Average each of three coordinates."},{"q":"A=(0,0), B=(4,0), P=(2,0). AP:PB?","o":["2:2","2:3","2:1","4:2"],"a":0,"why":"Distances are n and 2."},{"q":"External division of distinct endpoints in ratio 1:1 gives?","o":["Midpoint","No finite point","Origin","Endpoint B"],"a":1,"why":"The denominator m−n is zero."},{"q":"Midpoint of (0,0) and (6,4)?","o":["(6,2)","(3,4)","(3,2)","(0,2)"],"a":2,"why":"Average the components."},{"q":"P divides (0,0) to (9,6) internally in ratio 1:2. P=?","o":["(6,4)","(3,4)","(9,2)","(3,2)"],"a":3,"why":"P=A+(B−A)/3."},{"q":"P divides (0,0) to (3,2) externally in ratio 2:1. P=?","o":["(6,4)","(−3,−2)","(3,4)","(6,2)"],"a":0,"why":"P=2B−A."},{"q":"Midpoint of (2,4,6) and (6,0,2)?","o":["(3,2,4)","(4,2,4)","(4,4,2)","(5,2,4)"],"a":1,"why":"Average each of three coordinates."},{"q":"A=(0,0), B=(5,0), P=(3,0). AP:PB?","o":["2:4","3:1","3:2","5:2"],"a":2,"why":"Distances are n and 2."},{"q":"A=(0,0,0), B=(6,4,6). Which point is on AB?","o":["(3,1,3)","(3,2,4)","(4,2,3)","(3,2,3)"],"a":3,"why":"The midpoint lies on AB."},{"q":"Midpoint of (0,0) and (8,4)?","o":["(4,2)","(8,2)","(4,4)","(0,2)"],"a":0,"why":"Average the components."},{"q":"P divides (0,0) to (12,6) internally in ratio 1:2. P=?","o":["(8,4)","(4,2)","(4,4)","(12,2)"],"a":1,"why":"P=A+(B−A)/3."},{"q":"P divides (0,0) to (4,2) externally in ratio 2:1. P=?","o":["(−4,−2)","(4,4)","(8,4)","(8,2)"],"a":2,"why":"P=2B−A."},{"q":"Midpoint of (2,4,6) and (8,0,2)?","o":["(4,2,4)","(5,4,2)","(6,2,4)","(5,2,4)"],"a":3,"why":"Average each of three coordinates."},{"q":"A=(0,0), B=(6,0), P=(4,0). AP:PB?","o":["4:2","2:5","4:1","6:2"],"a":0,"why":"Distances are n and 2."},{"q":"A=(0,0,0), B=(8,4,6). Which point is on AB?","o":["(4,1,3)","(4,2,3)","(4,2,4)","(5,2,3)"],"a":1,"why":"The midpoint lies on AB."},{"q":"Midpoint of (0,0) and (10,4)?","o":["(10,2)","(5,4)","(5,2)","(0,2)"],"a":2,"why":"Average the components."},{"q":"P divides (0,0) to (15,6) internally in ratio 1:2. P=?","o":["(10,4)","(5,4)","(15,2)","(5,2)"],"a":3,"why":"P=A+(B−A)/3."},{"q":"P divides (0,0) to (5,2) externally in ratio 2:1. P=?","o":["(10,4)","(−5,−2)","(5,4)","(10,2)"],"a":0,"why":"P=2B−A."},{"q":"Midpoint of (2,4,6) and (10,0,2)?","o":["(5,2,4)","(6,2,4)","(6,4,2)","(7,2,4)"],"a":1,"why":"Average each of three coordinates."},{"q":"A=(0,0), B=(7,0), P=(5,0). AP:PB?","o":["2:6","5:1","5:2","7:2"],"a":2,"why":"Distances are n and 2."},{"q":"A=(0,0,0), B=(10,4,6). Which point is on AB?","o":["(5,1,3)","(5,2,4)","(6,2,3)","(5,2,3)"],"a":3,"why":"The midpoint lies on AB."},{"q":"Midpoint of (0,0) and (12,4)?","o":["(6,2)","(12,2)","(6,4)","(0,2)"],"a":0,"why":"Average the components."},{"q":"P divides (0,0) to (18,6) internally in ratio 1:2. P=?","o":["(12,4)","(6,2)","(6,4)","(18,2)"],"a":1,"why":"P=A+(B−A)/3."},{"q":"P divides (0,0) to (6,2) externally in ratio 2:1. P=?","o":["(−6,−2)","(6,4)","(12,4)","(12,2)"],"a":2,"why":"P=2B−A."},{"q":"Midpoint of (2,4,6) and (12,0,2)?","o":["(6,2,4)","(7,4,2)","(8,2,4)","(7,2,4)"],"a":3,"why":"Average each of three coordinates."},{"q":"A=(0,0), B=(8,0), P=(6,0). AP:PB?","o":["6:2","2:7","6:1","8:2"],"a":0,"why":"Distances are n and 2."},{"q":"A=(0,0,0), B=(12,4,6). Which point is on AB?","o":["(6,1,3)","(6,2,3)","(6,2,4)","(7,2,3)"],"a":1,"why":"The midpoint lies on AB."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Internal 2D','External 2D','Midpoint 2D','Internal 3D','External 3D','Midpoint 3D'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const m=Number(mode.value);fields=[['Ax',0],['Ay',1],['Az',0],['Bx',6],['By',4],['Bz',m>=3?3:0],['Ratio m',2],['Ratio n',1]].map(([name,v],j)=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=v;l.append(i);root.append(l);if((m<3&&(j===2||j===5))||(m%3===2&&j>=6))l.hidden=true;return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const modeId=Number(mode.value),v=fields.map(i=>Number(i.value));if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isFinite(z)&&Math.abs(z)<=100)){line('Enter finite values within ±100.');return}const A=v.slice(0,3),B=v.slice(3,6),m=modeId%3===2?1:v[6],n=modeId%3===2?1:v[7],ext=modeId%3===1,den=ext?m-n:m+n,fmt=z=>Number(z.toPrecision(8)).toString(),vec=a=>'('+a.slice(0,modeId<3?2:3).map(fmt).join(', ')+')',dist=(a,b)=>Math.hypot(...a.map((z,i)=>z-b[i]));if(m<=0||n<=0){line('Ratios must be positive.');return}if(!den){line('Undefined external division: m=n, no finite point for distinct endpoints.');return}const P=A.map((z,i)=>(m*B[i]+(ext?-n:n)*z)/den);line('Step 1: A='+vec(A)+'; B='+vec(B)+'; AP:PB='+m+':'+n);line('Step 2: '+(ext?'P=(mB−nA)/(m−n)':'P=(mB+nA)/(m+n)'));line('Step 3: P='+vec(P));const ap=dist(A,P),pb=dist(P,B);line('AP='+fmt(ap)+'; PB='+fmt(pb));line(dist(A,B)===0?'Coincident endpoints: ratio undefined.':pb?'Measured AP/PB='+fmt(ap/pb)+'; expected='+fmt(m/n):'Distance ratio numerically undefined.');line('Collinear by construction: P=A+t(B−A), t='+fmt(m/den));const project=a=>[a[0]-.5*a[2],a[1]+.5*a[2]],ps=[A,B,P].map(project),xs=ps.map(a=>a[0]),ys=ps.map(a=>a[1]),cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2,scale=120/Math.max(1,Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys)),xy=a=>[160+(a[0]-cx)*scale,90-(a[1]-cy)*scale],p=ps.map(xy),ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label','Section formula collinear points');function el(tag,attrs,txt){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));if(txt)z.textContent=txt;svg.append(z)}el('line',{x1:p[0][0],y1:p[0][1],x2:p[2][0],y2:p[2][1],stroke:'#2563eb','stroke-width':3});el('line',{x1:p[2][0],y1:p[2][1],x2:p[1][0],y2:p[1][1],stroke:'#16a34a','stroke-width':2,'stroke-dasharray':ext?'4 3':'none'});p.forEach(([x,y],i)=>{el('circle',{cx:x,cy:y,r:4,fill:['#2563eb','#16a34a','#dc2626'][i]});el('text',{x:x+5,y:y-7,fill:['#2563eb','#16a34a','#dc2626'][i],'font-size':12},['A','B','P'][i])});out.append(svg);line(modeId>=3?'Oblique projection; distances use full 3D coordinates.':'2D section diagram.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12VectorSection={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
