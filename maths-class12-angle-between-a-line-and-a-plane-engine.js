/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-angle-between-a-line-and-a-plane","title":"Angle Between a Line and a Plane","chapter":"Three Dimensional Geometry","cards":[["Direction and normal","For line r=A+tD and plane N·r=d, use nonzero D and N. Cartesian line denominators give direction ratios; plane coefficients give normal."],["Angle formula","sin θ=|D·N|/(|D||N|). The smaller angle θ is between 0° and 90° and complements the acute angle between D and N."],["Intersection","Substitute the line into the plane: t=(d−N·A)/(N·D). If denominator is zero, the line is contained when numerator is zero, otherwise disjoint parallel."]]}];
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
function build(id){if(id!=="class12-angle-between-a-line-and-a-plane")throw Error('Unknown topic');return [{"q":"Angle between direction (2,0,0) and plane z=1?","o":["0°","90°","45°","60°"],"a":0,"why":"Direction is orthogonal to plane normal."},{"q":"Angle between direction (0,0,2) and plane z=1?","o":["0°","90°","30°","45°"],"a":1,"why":"Direction is parallel to normal."},{"q":"Line r=(0,0,0)+t(1,0,1) meets z=2 at?","o":["(2,2,0)","(0,0,2)","(2,0,2)","(3,0,2)"],"a":2,"why":"Set t equal to plane height."},{"q":"Relationship of line (t,0,2) and plane z=2?","o":["Disjoint parallel","Perpendicular","Unique intersection","Contained"],"a":3,"why":"Every point satisfies the plane equation."},{"q":"Relationship of line (t,0,2) and plane z=3?","o":["Disjoint parallel","Contained","Perpendicular","Unique intersection"],"a":0,"why":"Constant z differs from plane height."},{"q":"Angle between direction (2,0,2) and plane z=0?","o":["0°","45°","90°","30°"],"a":1,"why":"Absolute normalized dot product is 1/√2."},{"q":"Angle between direction (3,0,0) and plane z=1?","o":["90°","45°","0°","60°"],"a":2,"why":"Direction is orthogonal to plane normal."},{"q":"Angle between direction (0,0,3) and plane z=1?","o":["0°","30°","45°","90°"],"a":3,"why":"Direction is parallel to normal."},{"q":"Line r=(0,0,0)+t(1,0,1) meets z=3 at?","o":["(3,0,3)","(3,3,0)","(0,0,3)","(4,0,3)"],"a":0,"why":"Set t equal to plane height."},{"q":"Relationship of line (t,0,3) and plane z=3?","o":["Disjoint parallel","Contained","Perpendicular","Unique intersection"],"a":1,"why":"Every point satisfies the plane equation."},{"q":"Relationship of line (t,0,3) and plane z=4?","o":["Contained","Perpendicular","Disjoint parallel","Unique intersection"],"a":2,"why":"Constant z differs from plane height."},{"q":"Angle between direction (3,0,3) and plane z=0?","o":["0°","90°","30°","45°"],"a":3,"why":"Absolute normalized dot product is 1/√2."},{"q":"Angle between direction (4,0,0) and plane z=1?","o":["0°","90°","45°","60°"],"a":0,"why":"Direction is orthogonal to plane normal."},{"q":"Angle between direction (0,0,4) and plane z=1?","o":["0°","90°","30°","45°"],"a":1,"why":"Direction is parallel to normal."},{"q":"Line r=(0,0,0)+t(1,0,1) meets z=4 at?","o":["(4,4,0)","(0,0,4)","(4,0,4)","(5,0,4)"],"a":2,"why":"Set t equal to plane height."},{"q":"Relationship of line (t,0,4) and plane z=4?","o":["Disjoint parallel","Perpendicular","Unique intersection","Contained"],"a":3,"why":"Every point satisfies the plane equation."},{"q":"Relationship of line (t,0,4) and plane z=5?","o":["Disjoint parallel","Contained","Perpendicular","Unique intersection"],"a":0,"why":"Constant z differs from plane height."},{"q":"Angle between direction (4,0,4) and plane z=0?","o":["0°","45°","90°","30°"],"a":1,"why":"Absolute normalized dot product is 1/√2."},{"q":"Angle between direction (5,0,0) and plane z=1?","o":["90°","45°","0°","60°"],"a":2,"why":"Direction is orthogonal to plane normal."},{"q":"Angle between direction (0,0,5) and plane z=1?","o":["0°","30°","45°","90°"],"a":3,"why":"Direction is parallel to normal."},{"q":"Line r=(0,0,0)+t(1,0,1) meets z=5 at?","o":["(5,0,5)","(5,5,0)","(0,0,5)","(6,0,5)"],"a":0,"why":"Set t equal to plane height."},{"q":"Relationship of line (t,0,5) and plane z=5?","o":["Disjoint parallel","Contained","Perpendicular","Unique intersection"],"a":1,"why":"Every point satisfies the plane equation."},{"q":"Relationship of line (t,0,5) and plane z=6?","o":["Contained","Perpendicular","Disjoint parallel","Unique intersection"],"a":2,"why":"Constant z differs from plane height."},{"q":"Angle between direction (5,0,5) and plane z=0?","o":["0°","90°","30°","45°"],"a":3,"why":"Absolute normalized dot product is 1/√2."},{"q":"Angle between direction (6,0,0) and plane z=1?","o":["0°","90°","45°","60°"],"a":0,"why":"Direction is orthogonal to plane normal."},{"q":"Angle between direction (0,0,6) and plane z=1?","o":["0°","90°","30°","45°"],"a":1,"why":"Direction is parallel to normal."},{"q":"Line r=(0,0,0)+t(1,0,1) meets z=6 at?","o":["(6,6,0)","(0,0,6)","(6,0,6)","(7,0,6)"],"a":2,"why":"Set t equal to plane height."},{"q":"Relationship of line (t,0,6) and plane z=6?","o":["Disjoint parallel","Perpendicular","Unique intersection","Contained"],"a":3,"why":"Every point satisfies the plane equation."},{"q":"Relationship of line (t,0,6) and plane z=7?","o":["Disjoint parallel","Contained","Perpendicular","Unique intersection"],"a":0,"why":"Constant z differs from plane height."},{"q":"Angle between direction (6,0,6) and plane z=0?","o":["0°","45°","90°","30°"],"a":1,"why":"Absolute normalized dot product is 1/√2."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['General intersection','Parallel disjoint','Perpendicular','Contained line','Complementary angles'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const m=+mode.value,defs=[[0,0,0,1,2,1,0,0,1,2],[0,0,0,1,0,0,0,0,1,2],[0,0,0,0,0,1,0,0,1,2],[0,0,2,1,0,0,0,0,1,2],[0,0,0,1,0,1,0,0,1,0]][m];fields=['Ax','Ay','Az','Dx','Dy','Dz','Nx','Ny','Nz','Plane constant'].map((name,j)=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=defs[j];l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)},v=fields.map(i=>Number(i.value));if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isFinite(z)&&Math.abs(z)<=100)){line('Enter finite values within ±100.');return}const A=v.slice(0,3),D=v.slice(3,6),N=v.slice(6,9),d=v[9],dot=(a,b)=>a.reduce((s,z,i)=>s+z*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>Math.hypot(...a),fmt=z=>Number(z.toPrecision(9)).toString(),vec=a=>'('+a.map(fmt).join(', ')+')',nd=norm(D),nn=norm(N);if(!nd||!nn){line('Invalid direction or normal.');return}const U=D.map(z=>z/nd),V=N.map(z=>z/nn),dp=dot(D,N),sin=Math.min(1,Math.abs(dot(U,V))),theta=Math.asin(sin)*180/Math.PI,num=d-dot(N,A),at=t=>A.map((z,i)=>z+t*D[i]);line('Step 1: r='+vec(A)+'+t'+vec(D)+'; '+vec(N)+'·r='+d);line('Cartesian plane: '+N.map((z,i)=>'('+z+')'+['x','y','z'][i]).join(' + ')+' = '+d);line('Cartesian line: '+['x','y','z'].filter((x,i)=>D[i]!==0).map(x=>{const i=['x','y','z'].indexOf(x);return '('+x+'−('+A[i]+'))/('+D[i]+')'}).join(' = ')+' = t; '+['x','y','z'].filter((x,i)=>D[i]===0).map(x=>x+'='+A[['x','y','z'].indexOf(x)]).join('; '));line('Step 2: D·N='+fmt(dp)+'; magnitudes '+fmt(nd)+', '+fmt(nn));line('Step 3: sin θ='+fmt(sin)+'; θ='+fmt(theta)+'°; complementary angle='+fmt(90-theta)+'°');line('Angle check via atan2='+fmt(Math.atan2(sin,norm(cross(U,V)))*180/Math.PI)+'°');let P=null;if(dp===0){line(Math.abs(num)<=1e-9*nn*Math.max(1,norm(A))?'Contained within tolerance.':'Disjoint parallel.')}else{const t=num/dp;P=at(t);line('Intersection t='+fmt(num)+'/'+fmt(dp)+'='+fmt(t)+'; P='+vec(P));line('Plane residual='+fmt(dot(N,P)-d));if(Math.abs(1-sin)<=1e-10)line('Perpendicular line and plane.');if(sin<1e-8)line('Nearly parallel: intersection may be ill-conditioned.')}const C=P||A.map((z,i)=>z+num/nn*V[i]),raw=cross(V,Math.abs(V[0])<.9?[1,0,0]:[0,1,0]),F=raw.map(z=>z/norm(raw)),G=cross(V,F),patch=(s,t)=>C.map((z,i)=>z+s*F[i]+t*G[i]),corners=[patch(-2,-2),patch(2,-2),patch(2,2),patch(-2,2)],base=P||A,L=[base.map((z,i)=>z-3*U[i]),base.map((z,i)=>z+3*U[i])],tip=C.map((z,i)=>z+2*V[i]),project=a=>[a[0]-.5*a[2],a[1]+.5*a[2]],pts=[...corners,...L,tip].map(project),xs=pts.map(a=>a[0]),ys=pts.map(a=>a[1]),cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2,scale=130/Math.max(1,Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys)),xy=a=>{const p=project(a);return [160+(p[0]-cx)*scale,90-(p[1]-cy)*scale]},ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label','Line and plane spatial diagram');function el(tag,attrs,txt){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));if(txt)z.textContent=txt;svg.append(z)}el('polygon',{points:corners.map(a=>xy(a).join(',')).join(' '),fill:'#60a5fa','fill-opacity':.25,stroke:'#2563eb'});[[L[0],L[1],'#16a34a','Line'],[C,tip,'#dc2626','Normal']].forEach(([a,b,color,label])=>{const [x1,y1]=xy(a),[x2,y2]=xy(b);el('line',{x1,y1,x2,y2,stroke:color,'stroke-width':3});el('text',{x:x2+5,y:y2-5,fill:color,'font-size':11},label)});if(P){const [x,y]=xy(P);el('circle',{cx:x,cy:y,r:4,fill:'#111827'})}out.append(svg);line('Oblique projection; calculations use full 3D coordinates.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12LinePlaneAngle={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
