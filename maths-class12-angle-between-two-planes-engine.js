/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-angle-between-two-planes","title":"Angle Between Two Planes","chapter":"Three Dimensional Geometry","cards":[["Normal vectors","For ax+by+cz=d, the normal is (a,b,c). Vector form is N·r=d."],["Angles","The directed normal angle is arccos(N·M/(|N||M|)). The smaller plane angle uses the absolute cosine; its supplement is 180° minus that angle."],["Special cases","Orthogonal normals give perpendicular planes. Proportional normals give parallel planes; proportional constants with the same factor imply coincidence."]]}];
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
function build(id){if(id!=="class12-angle-between-two-planes")throw Error('Unknown topic');return [{"q":"Normal of 2x+2y−3z=1?","o":["(2,2,−3)","(2,−2,−3)","(2,2,3)","(−2,2,−3)"],"a":0,"why":"Read coefficients."},{"q":"Smaller angle between x=2 and y=1?","o":["0°","90°","45°","60°"],"a":1,"why":"Normals are orthogonal."},{"q":"Relationship of x+2y+3z=2 and 2x+4y+6z=4?","o":["Distinct parallel","Perpendicular","Coincident","Intersecting in a line"],"a":2,"why":"All coefficients and constants scale by two."},{"q":"Relationship of x+2y+3z=2 and 2x+4y+6z=5?","o":["Coincident","Perpendicular","Intersecting in a line","Distinct parallel"],"a":3,"why":"Only normals are proportional."},{"q":"Dot product of normals (2,1,2) and (2,3,1)?","o":["9","7","11","3"],"a":0,"why":"Sum component products."},{"q":"Directed normal angle for (2,0,0) and (−1,1,0)?","o":["45°","135°","90°","180°"],"a":1,"why":"Cosine is −1/√2."},{"q":"Normal of 3x+2y−3z=1?","o":["(3,−2,−3)","(3,2,3)","(3,2,−3)","(−3,2,−3)"],"a":2,"why":"Read coefficients."},{"q":"Smaller angle between x=3 and y=1?","o":["0°","45°","60°","90°"],"a":3,"why":"Normals are orthogonal."},{"q":"Relationship of x+2y+3z=3 and 2x+4y+6z=6?","o":["Coincident","Distinct parallel","Perpendicular","Intersecting in a line"],"a":0,"why":"All coefficients and constants scale by two."},{"q":"Relationship of x+2y+3z=3 and 2x+4y+6z=7?","o":["Coincident","Distinct parallel","Perpendicular","Intersecting in a line"],"a":1,"why":"Only normals are proportional."},{"q":"Dot product of normals (3,1,2) and (2,3,1)?","o":["9","13","11","5"],"a":2,"why":"Sum component products."},{"q":"Directed normal angle for (3,0,0) and (−1,1,0)?","o":["45°","90°","180°","135°"],"a":3,"why":"Cosine is −1/√2."},{"q":"Normal of 4x+2y−3z=1?","o":["(4,2,−3)","(4,−2,−3)","(4,2,3)","(−4,2,−3)"],"a":0,"why":"Read coefficients."},{"q":"Smaller angle between x=4 and y=1?","o":["0°","90°","45°","60°"],"a":1,"why":"Normals are orthogonal."},{"q":"Relationship of x+2y+3z=4 and 2x+4y+6z=8?","o":["Distinct parallel","Perpendicular","Coincident","Intersecting in a line"],"a":2,"why":"All coefficients and constants scale by two."},{"q":"Relationship of x+2y+3z=4 and 2x+4y+6z=9?","o":["Coincident","Perpendicular","Intersecting in a line","Distinct parallel"],"a":3,"why":"Only normals are proportional."},{"q":"Dot product of normals (4,1,2) and (2,3,1)?","o":["13","11","15","7"],"a":0,"why":"Sum component products."},{"q":"Directed normal angle for (4,0,0) and (−1,1,0)?","o":["45°","135°","90°","180°"],"a":1,"why":"Cosine is −1/√2."},{"q":"Normal of 5x+2y−3z=1?","o":["(5,−2,−3)","(5,2,3)","(5,2,−3)","(−5,2,−3)"],"a":2,"why":"Read coefficients."},{"q":"Smaller angle between x=5 and y=1?","o":["0°","45°","60°","90°"],"a":3,"why":"Normals are orthogonal."},{"q":"Relationship of x+2y+3z=5 and 2x+4y+6z=10?","o":["Coincident","Distinct parallel","Perpendicular","Intersecting in a line"],"a":0,"why":"All coefficients and constants scale by two."},{"q":"Relationship of x+2y+3z=5 and 2x+4y+6z=11?","o":["Coincident","Distinct parallel","Perpendicular","Intersecting in a line"],"a":1,"why":"Only normals are proportional."},{"q":"Dot product of normals (5,1,2) and (2,3,1)?","o":["13","17","15","9"],"a":2,"why":"Sum component products."},{"q":"Directed normal angle for (5,0,0) and (−1,1,0)?","o":["45°","90°","180°","135°"],"a":3,"why":"Cosine is −1/√2."},{"q":"Normal of 6x+2y−3z=1?","o":["(6,2,−3)","(6,−2,−3)","(6,2,3)","(−6,2,−3)"],"a":0,"why":"Read coefficients."},{"q":"Smaller angle between x=6 and y=1?","o":["0°","90°","45°","60°"],"a":1,"why":"Normals are orthogonal."},{"q":"Relationship of x+2y+3z=6 and 2x+4y+6z=12?","o":["Distinct parallel","Perpendicular","Coincident","Intersecting in a line"],"a":2,"why":"All coefficients and constants scale by two."},{"q":"Relationship of x+2y+3z=6 and 2x+4y+6z=13?","o":["Coincident","Perpendicular","Intersecting in a line","Distinct parallel"],"a":3,"why":"Only normals are proportional."},{"q":"Dot product of normals (6,1,2) and (2,3,1)?","o":["17","15","19","11"],"a":0,"why":"Sum component products."},{"q":"Directed normal angle for (6,0,0) and (−1,1,0)?","o":["45°","135°","90°","180°"],"a":1,"why":"Cosine is −1/√2."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['General planes','Perpendicular planes','Parallel planes','Coincident planes','Obtuse normal angle'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const m=+mode.value,defs=[[1,2,3,2,2,1,1,3],[1,0,0,1,0,1,0,1],[1,2,3,2,2,4,6,5],[1,2,3,2,2,4,6,4],[1,0,0,0,-1,1,0,0]][m];fields=['a','b','c','d','e','f','g','h'].map((name,j)=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=defs[j];l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)},v=fields.map(i=>Number(i.value));if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isFinite(z)&&Math.abs(z)<=100)){line('Enter finite coefficients within ±100.');return}const N=v.slice(0,3),M=v.slice(4,7),d=v[3],e=v[7],dot=(a,b)=>a.reduce((s,z,i)=>s+z*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>Math.hypot(...a),fmt=z=>Number(z.toPrecision(9)).toString(),vec=a=>'('+a.map(fmt).join(', ')+')',n=norm(N),m=norm(M);if(!n||!m){line('Invalid plane: normal must be nonzero.');return}const U=N.map(z=>z/n),V=M.map(z=>z/m),p=dot(N,M),cos=Math.max(-1,Math.min(1,dot(U,V))),sin=norm(cross(U,V)),angle=Math.atan2(sin,cos)*180/Math.PI,small=Math.atan2(sin,Math.abs(cos))*180/Math.PI;line('Step 1: normals '+vec(N)+' and '+vec(M));line('Cartesian: '+N.map((z,i)=>'('+z+')'+['x','y','z'][i]).join(' + ')+' = '+d+'; '+M.map((z,i)=>'('+z+')'+['x','y','z'][i]).join(' + ')+' = '+e);line('Vector equations: '+vec(N)+'·r='+d+'; '+vec(M)+'·r='+e);line('Step 2: dot product '+N.map((z,i)=>'('+z+')×('+M[i]+')').join(' + ')+' = '+fmt(p));line('Magnitudes '+fmt(n)+' and '+fmt(m));line('Step 3: cosine='+fmt(cos)+'; directed normal angle='+fmt(angle)+'°');line('Smaller plane angle='+fmt(small)+'°; supplement='+fmt(180-small)+'°');line('Independent arccos check='+fmt(Math.acos(Math.abs(cos))*180/Math.PI)+'°');if(sin<=1e-10){const k=dot(M,N)/(n*n),gap=Math.abs(e-k*d)/m;line(gap<=1e-9?'Coincident within tolerance.':'Distinct parallel planes; separation='+fmt(gap))}else line(Math.abs(cos)<=1e-10?'Perpendicular planes.':'Intersecting planes.');const patches=[[U,d/n,'#2563eb'],[V,e/m,'#16a34a']].map(([u,k,color])=>{const A=u.map(z=>z*k),raw=cross(u,Math.abs(u[0])<.9?[1,0,0]:[0,1,0]),F=raw.map(z=>z/norm(raw)),G=cross(u,F),at=(s,t)=>A.map((z,i)=>z+s*F[i]+t*G[i]);return {A,color,tip:A.map((z,i)=>z+2*u[i]),corners:[at(-2,-2),at(2,-2),at(2,2),at(-2,2)]}}),project=a=>[a[0]-.5*a[2],a[1]+.5*a[2]],pts=patches.flatMap(p=>[...p.corners,p.tip]).map(project),xs=pts.map(a=>a[0]),ys=pts.map(a=>a[1]),cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2,scale=130/Math.max(1,Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys)),xy=a=>{const p=project(a);return [160+(p[0]-cx)*scale,90-(p[1]-cy)*scale]},ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label','Two plane patches and normals');function el(tag,attrs,txt){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));if(txt)z.textContent=txt;svg.append(z)}patches.forEach((p,i)=>{el('polygon',{points:p.corners.map(a=>xy(a).join(',')).join(' '),fill:p.color,'fill-opacity':.2,stroke:p.color});const [x1,y1]=xy(p.A),[x2,y2]=xy(p.tip);el('line',{x1,y1,x2,y2,stroke:p.color,'stroke-width':3});el('text',{x:x2+5,y:y2-5,fill:p.color,'font-size':12},'N'+(i+1))});out.append(svg);line('Oblique projection of finite plane patches; angles use full 3D normals.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12PlaneAngle={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
