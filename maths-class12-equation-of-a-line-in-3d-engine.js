/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-equation-of-a-line-in-3d","title":"Equation of a Line in 3D","chapter":"Three Dimensional Geometry","cards":[["Vector and parametric forms","r=A+tD, where D is nonzero. Coordinates are x=Ax+ta, y=Ay+tb, z=Az+tc."],["Cartesian form","(x−Ax)/a=(y−Ay)/b=(z−Az)/c for nonzero components. A zero component instead fixes the corresponding coordinate."],["Two points and membership","For distinct A,B use D=B−A. P lies on the line exactly when P−A=tD for a common real t."]]}];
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
function build(id){if(id!=="class12-equation-of-a-line-in-3d")throw Error('Unknown topic');return [{"q":"For r=(1,2,3)+t(2,1,2), find r at t=2.","o":["(5,4,7)","(3,3,5)","(5,2,7)","(4,4,7)"],"a":0,"why":"Substitute t=2."},{"q":"Direction ratios of line through (1,2,3) and (3,4,6)?","o":["(2,-2,3)","(2,2,3)","(4,6,9)","(2,2,-3)"],"a":1,"why":"Subtract first point from second."},{"q":"Which point lies on r=(0,1,2)+t(2,2,1)?","o":["(4,4,4)","(2,5,4)","(4,5,4)","(4,5,3)"],"a":2,"why":"Use t=2 in all coordinates."},{"q":"For x=2+2t, y=3, z=1−t, which coordinate is fixed?","o":["x","z","None","y"],"a":3,"why":"The y direction component is zero."},{"q":"For x=2+3t, y=2+t, z=4t, direction ratios?","o":["(3,1,4)","(1,3,4)","(3,2,4)","(3,1,-4)"],"a":0,"why":"Read coefficients of t."},{"q":"For line r=(2,0,1)+t(0,2,3), which Cartesian condition is correct?","o":["x=0; y/2=(z−1)/3","x=2; y/2=(z−1)/3","x=2; y/3=(z−1)/2","x=2; y/2=z/3"],"a":1,"why":"Zero x component fixes x; equate remaining parameter expressions."},{"q":"For r=(1,2,3)+t(3,1,2), find r at t=2.","o":["(4,3,5)","(7,2,7)","(7,4,7)","(6,4,7)"],"a":2,"why":"Substitute t=2."},{"q":"Direction ratios of line through (1,2,3) and (4,4,6)?","o":["(3,-2,3)","(5,6,9)","(3,2,-3)","(3,2,3)"],"a":3,"why":"Subtract first point from second."},{"q":"Which point lies on r=(0,1,2)+t(3,2,1)?","o":["(6,5,4)","(6,4,4)","(3,5,4)","(6,5,3)"],"a":0,"why":"Use t=2 in all coordinates."},{"q":"For x=3+2t, y=3, z=1−t, which coordinate is fixed?","o":["x","y","z","None"],"a":1,"why":"The y direction component is zero."},{"q":"For x=3+3t, y=2+t, z=4t, direction ratios?","o":["(1,3,4)","(3,2,4)","(3,1,4)","(3,1,-4)"],"a":2,"why":"Read coefficients of t."},{"q":"For line r=(3,0,1)+t(0,2,3), which Cartesian condition is correct?","o":["x=0; y/2=(z−1)/3","x=3; y/3=(z−1)/2","x=3; y/2=z/3","x=3; y/2=(z−1)/3"],"a":3,"why":"Zero x component fixes x; equate remaining parameter expressions."},{"q":"For r=(1,2,3)+t(4,1,2), find r at t=2.","o":["(9,4,7)","(5,3,5)","(9,2,7)","(8,4,7)"],"a":0,"why":"Substitute t=2."},{"q":"Direction ratios of line through (1,2,3) and (5,4,6)?","o":["(4,-2,3)","(4,2,3)","(6,6,9)","(4,2,-3)"],"a":1,"why":"Subtract first point from second."},{"q":"Which point lies on r=(0,1,2)+t(4,2,1)?","o":["(8,4,4)","(4,5,4)","(8,5,4)","(8,5,3)"],"a":2,"why":"Use t=2 in all coordinates."},{"q":"For x=4+2t, y=3, z=1−t, which coordinate is fixed?","o":["x","z","None","y"],"a":3,"why":"The y direction component is zero."},{"q":"For x=4+3t, y=2+t, z=4t, direction ratios?","o":["(3,1,4)","(1,3,4)","(3,2,4)","(3,1,-4)"],"a":0,"why":"Read coefficients of t."},{"q":"For line r=(4,0,1)+t(0,2,3), which Cartesian condition is correct?","o":["x=0; y/2=(z−1)/3","x=4; y/2=(z−1)/3","x=4; y/3=(z−1)/2","x=4; y/2=z/3"],"a":1,"why":"Zero x component fixes x; equate remaining parameter expressions."},{"q":"For r=(1,2,3)+t(5,1,2), find r at t=2.","o":["(6,3,5)","(11,2,7)","(11,4,7)","(10,4,7)"],"a":2,"why":"Substitute t=2."},{"q":"Direction ratios of line through (1,2,3) and (6,4,6)?","o":["(5,-2,3)","(7,6,9)","(5,2,-3)","(5,2,3)"],"a":3,"why":"Subtract first point from second."},{"q":"Which point lies on r=(0,1,2)+t(5,2,1)?","o":["(10,5,4)","(10,4,4)","(5,5,4)","(10,5,3)"],"a":0,"why":"Use t=2 in all coordinates."},{"q":"For x=5+2t, y=3, z=1−t, which coordinate is fixed?","o":["x","y","z","None"],"a":1,"why":"The y direction component is zero."},{"q":"For x=5+3t, y=2+t, z=4t, direction ratios?","o":["(1,3,4)","(3,2,4)","(3,1,4)","(3,1,-4)"],"a":2,"why":"Read coefficients of t."},{"q":"For line r=(5,0,1)+t(0,2,3), which Cartesian condition is correct?","o":["x=0; y/2=(z−1)/3","x=5; y/3=(z−1)/2","x=5; y/2=z/3","x=5; y/2=(z−1)/3"],"a":3,"why":"Zero x component fixes x; equate remaining parameter expressions."},{"q":"For r=(1,2,3)+t(6,1,2), find r at t=2.","o":["(13,4,7)","(7,3,5)","(13,2,7)","(12,4,7)"],"a":0,"why":"Substitute t=2."},{"q":"Direction ratios of line through (1,2,3) and (7,4,6)?","o":["(6,-2,3)","(6,2,3)","(8,6,9)","(6,2,-3)"],"a":1,"why":"Subtract first point from second."},{"q":"Which point lies on r=(0,1,2)+t(6,2,1)?","o":["(12,4,4)","(6,5,4)","(12,5,4)","(12,5,3)"],"a":2,"why":"Use t=2 in all coordinates."},{"q":"For x=6+2t, y=3, z=1−t, which coordinate is fixed?","o":["x","z","None","y"],"a":3,"why":"The y direction component is zero."},{"q":"For x=6+3t, y=2+t, z=4t, direction ratios?","o":["(3,1,4)","(1,3,4)","(3,2,4)","(3,1,-4)"],"a":0,"why":"Read coefficients of t."},{"q":"For line r=(6,0,1)+t(0,2,3), which Cartesian condition is correct?","o":["x=0; y/2=(z−1)/3","x=6; y/2=(z−1)/3","x=6; y/3=(z−1)/2","x=6; y/2=z/3"],"a":1,"why":"Zero x component fixes x; equate remaining parameter expressions."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Point and direction','Through two points','Convert equation forms','Point-on-line verification','Zero direction components'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const m=Number(mode.value);fields=[['Ax',1],['Ay',2],['Az',0],[m===1?'Bx':'Dx',m===1?4:3],[m===1?'By':'Dy',m===4?0:2],[m===1?'Bz':'Dz',1],['Parameter t',2],['Px',7],['Py',6],['Pz',2]].map(([name,v],j)=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=v;l.append(i);root.append(l);if(j>=7&&m!==3)l.hidden=true;return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const m=Number(mode.value),v=fields.map(i=>Number(i.value));if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isFinite(z)&&Math.abs(z)<=100)){line('Enter finite values within ±100.');return}const A=v.slice(0,3),B=v.slice(3,6),D=m===1?B.map((z,i)=>z-A[i]):B,t=v[6],P=v.slice(7),fmt=z=>Number(z.toPrecision(9)).toString(),vec=a=>'('+a.map(fmt).join(', ')+')',at=t=>A.map((z,i)=>z+t*D[i]),Q=at(t),axes=['x','y','z'];if(!Math.hypot(...D)){line('Undefined line: direction vector is zero.');return}line('Step 1: A='+vec(A)+'; D='+vec(D)+(m===1?' = B−A':''));line('Step 2: r='+vec(A)+' + t'+vec(D));line('Parametric: '+axes.map((s,i)=>s+'='+fmt(A[i])+'+t('+fmt(D[i])+')').join('; '));const ratios=axes.filter((s,i)=>D[i]!==0).map(s=>{const i=axes.indexOf(s);return '('+s+'−('+fmt(A[i])+'))/('+fmt(D[i])+')'});line('Cartesian: '+ratios.join(' = ')+' = t; '+axes.filter((s,i)=>D[i]===0).map(s=>s+'='+fmt(A[axes.indexOf(s)])).join('; '));line('Step 3: at t='+t+', r='+vec(Q));if(m===3){const j=D.reduce((k,z,i)=>Math.abs(z)>Math.abs(D[k])?i:k,0),tp=(P[j]-A[j])/D[j],res=Math.hypot(...P.map((z,i)=>z-at(tp)[i]));line('Candidate t='+fmt(tp)+'; reconstructed point='+vec(at(tp)));line('Residual='+fmt(res)+'; '+(res<=1e-9*Math.max(1,Math.hypot(...P),Math.hypot(...A))?'Point lies on line within tolerance.':'Point is off line.'))}const lo=at(Math.min(-2,t-1)),hi=at(Math.max(2,t+1)),pts=[A,Q,lo,hi,...(m===3?[P]:[])],project=a=>[a[0]-.5*a[2],a[1]+.5*a[2]],ps=pts.map(project),xs=ps.map(a=>a[0]),ys=ps.map(a=>a[1]),cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2,scale=130/Math.max(1,Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys)),xy=a=>{const p=project(a);return [160+(p[0]-cx)*scale,90-(p[1]-cy)*scale]},ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label','Spatial line diagram');function el(tag,attrs,txt){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));if(txt)z.textContent=txt;svg.append(z)}const [x1,y1]=xy(lo),[x2,y2]=xy(hi);el('line',{x1,y1,x2,y2,stroke:'#2563eb','stroke-width':3});[[A,'A','#2563eb'],[Q,'r(t)','#16a34a'],...(m===3?[[P,'P','#dc2626']]:[])].forEach(([a,label,color])=>{const [x,y]=xy(a);el('circle',{cx:x,cy:y,r:4,fill:color});el('text',{x:x+6,y:y-7,fill:color,'font-size':12},label)});out.append(svg);line('Oblique projection of a finite portion of the infinite line; calculations use full 3D coordinates.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12Line3D={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
