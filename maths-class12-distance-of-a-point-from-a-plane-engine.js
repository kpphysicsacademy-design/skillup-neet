/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-distance-of-a-point-from-a-plane","title":"Distance of a Point from a Plane","chapter":"Three Dimensional Geometry","cards":[["Distance and sign","For N·r=d, signed distance of P is (N·P−d)/|N|. Perpendicular distance is its absolute value."],["Foot and reflection","Let k=(N·P−d)/|N|². The foot is H=P−kN and reflection is R=P−2kN."],["Parallel planes","For N·r=d and N·r=e, separation is |d−e|/|N|. For proportional normals first normalize their orientation and scale."]]}];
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
function build(id){if(id!=="class12-distance-of-a-point-from-a-plane")throw Error('Unknown topic');return [{"q":"Distance of (2,2,3) from x=0?","o":["2","0","3","4"],"a":0,"why":"Absolute x coordinate."},{"q":"Signed distance of (0,0,−2) from z=0 with normal (0,0,1)?","o":["2","-2","0","-3"],"a":1,"why":"The point is on the negative normal side."},{"q":"Foot of (2,2,3) on y=0?","o":[" (0,2,3)","(2,2,0)","(2,0,3)","(2,0,0)"],"a":2,"why":"Only y changes."},{"q":"Reflection of (1,2,2) across z=0?","o":["(−1,2,2)","(1,−2,2)","(1,2,2)","(1,2,−2)"],"a":3,"why":"Reverse the normal component."},{"q":"Distance between 2x=4 and x=0?","o":["2","0","4","3"],"a":0,"why":"Divide constant difference by normal magnitude."},{"q":"Distance of (2,1,2) from x+y+z=5?","o":["2","0","1","3"],"a":1,"why":"The point satisfies the equation."},{"q":"Distance of (3,2,3) from x=0?","o":["0","4","3","6"],"a":2,"why":"Absolute x coordinate."},{"q":"Signed distance of (0,0,−3) from z=0 with normal (0,0,1)?","o":["3","0","-4","-3"],"a":3,"why":"The point is on the negative normal side."},{"q":"Foot of (3,2,3) on y=0?","o":["(3,0,3)"," (0,2,3)","(3,2,0)","(3,0,0)"],"a":0,"why":"Only y changes."},{"q":"Reflection of (1,2,3) across z=0?","o":["(−1,2,3)","(1,2,−3)","(1,−2,3)","(1,2,3)"],"a":1,"why":"Reverse the normal component."},{"q":"Distance between 2x=6 and x=0?","o":["0","6","3","4"],"a":2,"why":"Divide constant difference by normal magnitude."},{"q":"Distance of (3,1,2) from x+y+z=6?","o":["3","1","4","0"],"a":3,"why":"The point satisfies the equation."},{"q":"Distance of (4,2,3) from x=0?","o":["4","0","5","8"],"a":0,"why":"Absolute x coordinate."},{"q":"Signed distance of (0,0,−4) from z=0 with normal (0,0,1)?","o":["4","-4","0","-5"],"a":1,"why":"The point is on the negative normal side."},{"q":"Foot of (4,2,3) on y=0?","o":[" (0,2,3)","(4,2,0)","(4,0,3)","(4,0,0)"],"a":2,"why":"Only y changes."},{"q":"Reflection of (1,2,4) across z=0?","o":["(−1,2,4)","(1,−2,4)","(1,2,4)","(1,2,−4)"],"a":3,"why":"Reverse the normal component."},{"q":"Distance between 2x=8 and x=0?","o":["4","0","8","5"],"a":0,"why":"Divide constant difference by normal magnitude."},{"q":"Distance of (4,1,2) from x+y+z=7?","o":["4","0","1","5"],"a":1,"why":"The point satisfies the equation."},{"q":"Distance of (5,2,3) from x=0?","o":["0","6","5","10"],"a":2,"why":"Absolute x coordinate."},{"q":"Signed distance of (0,0,−5) from z=0 with normal (0,0,1)?","o":["5","0","-6","-5"],"a":3,"why":"The point is on the negative normal side."},{"q":"Foot of (5,2,3) on y=0?","o":["(5,0,3)"," (0,2,3)","(5,2,0)","(5,0,0)"],"a":0,"why":"Only y changes."},{"q":"Reflection of (1,2,5) across z=0?","o":["(−1,2,5)","(1,2,−5)","(1,−2,5)","(1,2,5)"],"a":1,"why":"Reverse the normal component."},{"q":"Distance between 2x=10 and x=0?","o":["0","10","5","6"],"a":2,"why":"Divide constant difference by normal magnitude."},{"q":"Distance of (5,1,2) from x+y+z=8?","o":["5","1","6","0"],"a":3,"why":"The point satisfies the equation."},{"q":"Distance of (6,2,3) from x=0?","o":["6","0","7","12"],"a":0,"why":"Absolute x coordinate."},{"q":"Signed distance of (0,0,−6) from z=0 with normal (0,0,1)?","o":["6","-6","0","-7"],"a":1,"why":"The point is on the negative normal side."},{"q":"Foot of (6,2,3) on y=0?","o":[" (0,2,3)","(6,2,0)","(6,0,3)","(6,0,0)"],"a":2,"why":"Only y changes."},{"q":"Reflection of (1,2,6) across z=0?","o":["(−1,2,6)","(1,−2,6)","(1,2,6)","(1,2,−6)"],"a":3,"why":"Reverse the normal component."},{"q":"Distance between 2x=12 and x=0?","o":["6","0","12","7"],"a":0,"why":"Divide constant difference by normal magnitude."},{"q":"Distance of (6,1,2) from x+y+z=9?","o":["6","0","1","7"],"a":1,"why":"The point satisfies the equation."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Perpendicular distance','Signed distance','Foot of perpendicular','Reflection','Parallel planes'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const m=+mode.value,defs=[['Px',2],['Py',1],['Pz',3],['Nx',1],['Ny',2],['Nz',2],['Plane constant',4],...(m===4?[['Mx',2],['My',4],['Mz',4],['Second constant',12]]:[])];fields=defs.map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=v;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)},v=fields.map(i=>Number(i.value));if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isFinite(z)&&Math.abs(z)<=100)){line('Enter finite values within ±100.');return}const P=v.slice(0,3),N=v.slice(3,6),d=v[6],dot=(a,b)=>a.reduce((s,z,i)=>s+z*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>Math.hypot(...a),sub=(a,b)=>a.map((z,i)=>z-b[i]),fmt=z=>Number(z.toPrecision(9)).toString(),vec=a=>'('+a.map(fmt).join(', ')+')',n=norm(N);if(!n){line('Invalid plane: normal must be nonzero.');return}const U=N.map(z=>z/n),res=dot(N,P)-d,s=res/n,H=P.map((z,i)=>z-s*U[i]),R=P.map((z,i)=>z-2*s*U[i]);line('Step 1: N='+vec(N)+'; N·r='+d);line('Cartesian: '+N.map((z,i)=>'('+z+')'+['x','y','z'][i]).join(' + ')+' = '+d);line('Step 2: N·P−d='+fmt(res)+'; |N|='+fmt(n));line('Signed distance='+fmt(s)+'; perpendicular distance='+fmt(Math.abs(s)));line('Step 3: H=P−(signed distance)U='+vec(H));line('Reflection R=P−2(signed distance)U='+vec(R));line('Distance check |P−H|='+fmt(norm(sub(P,H)))+'; foot residual='+fmt(dot(N,H)-d));line('Reflection signed distance='+fmt((dot(N,R)-d)/n));line(Math.abs(s)<=1e-9?'Point on plane within tolerance.':'Point off plane.');let second=null;if(+mode.value===4){const M=v.slice(7,10),e=v[10],m=norm(M);if(!m)line('Invalid second plane.');else if(norm(cross(U,M.map(z=>z/m)))>1e-10)line('Planes intersect; minimum separation is zero.');else{const k=dot(U,M),gap=e/k-d/n;line('Parallel separation='+fmt(Math.abs(gap)));line(Math.abs(gap)<=1e-9?'Coincident within tolerance.':'Distinct parallel planes.');second=H.map((z,i)=>z+gap*U[i])}}const raw=cross(U,Math.abs(U[0])<.9?[1,0,0]:[0,1,0]),F=raw.map(z=>z/norm(raw)),G=cross(U,F),patch=C=>[[-2,-2],[2,-2],[2,2],[-2,2]].map(([s,t])=>C.map((z,i)=>z+s*F[i]+t*G[i])),corners=patch(H),other=second?patch(second):[],project=a=>[a[0]-.5*a[2],a[1]+.5*a[2]],pts=[...corners,...other,P,H,R].map(project),xs=pts.map(a=>a[0]),ys=pts.map(a=>a[1]),cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2,scale=130/Math.max(1,Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys)),xy=a=>{const p=project(a);return [160+(p[0]-cx)*scale,90-(p[1]-cy)*scale]},ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label','Plane, point, foot and reflection');function el(tag,attrs,txt){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));if(txt)z.textContent=txt;svg.append(z)}[corners,...(other.length?[other]:[])].forEach((p,i)=>el('polygon',{points:p.map(a=>xy(a).join(',')).join(' '),fill:i?'#86efac':'#60a5fa','fill-opacity':.25,stroke:i?'#16a34a':'#2563eb'}));const [x1,y1]=xy(P),[x2,y2]=xy(R);el('line',{x1,y1,x2,y2,stroke:'#dc2626','stroke-width':2,'stroke-dasharray':'4 2'});[[P,'P'],[H,'H'],[R,'R']].forEach(([a,label])=>{const [x,y]=xy(a);el('circle',{cx:x,cy:y,r:4,fill:'#dc2626'});el('text',{x:x+6,y:y-6,fill:'#dc2626','font-size':12},label)});out.append(svg);line('Oblique projection; calculations use full 3D coordinates.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12PointPlaneDistance={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
