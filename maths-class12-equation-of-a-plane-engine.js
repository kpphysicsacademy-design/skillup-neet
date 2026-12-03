/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-equation-of-a-plane","title":"Equation of a Plane","chapter":"Three Dimensional Geometry","cards":[["Normal and Cartesian forms","A plane through A with nonzero normal N satisfies N·(r−A)=0, or ax+by+cz=d where d=N·A."],["Three points and intercepts","For noncollinear A,B,C use N=(B−A)×(C−A). When all intercepts are finite and nonzero, x/p+y/q+z/r=1."],["Membership and parallelism","A point P belongs when N·P=d. Proportional normals give parallel or coincident planes; compare their constants after scaling."]]}];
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
function build(id){if(id!=="class12-equation-of-a-plane")throw Error('Unknown topic');return [{"q":"Normal to 2x+2y+3z=7?","o":["(2,2,3)","(2,−2,3)","(2,2,−3)","(−2,2,3)"],"a":0,"why":"Read the coefficients."},{"q":"Plane through (2,1,2) normal to x-axis?","o":["y=1","x=2","z=2","x=3"],"a":1,"why":"The x coordinate is fixed."},{"q":"x-intercept of x+2y+3z=2?","o":["0","3","2","4"],"a":2,"why":"Set y=z=0."},{"q":"Does (2,1,1) belong to x+y+z=4?","o":["No","Only if x=0","Undefined","Yes"],"a":3,"why":"Substitution gives the stated constant."},{"q":"Plane through (0,0,2), (1,0,2), (0,1,2)?","o":["z=2","x=0","y=0","z=3"],"a":0,"why":"All three noncollinear points share z."},{"q":"Relationship of x+2y+3z=2 and 2x+4y+6z=5?","o":["Coincident","Distinct parallel","Perpendicular","Intersecting"],"a":1,"why":"Normals are proportional but constants are not."},{"q":"Normal to 3x+2y+3z=7?","o":["(3,−2,3)","(3,2,−3)","(3,2,3)","(−3,2,3)"],"a":2,"why":"Read the coefficients."},{"q":"Plane through (3,1,2) normal to x-axis?","o":["y=1","z=2","x=4","x=3"],"a":3,"why":"The x coordinate is fixed."},{"q":"x-intercept of x+2y+3z=3?","o":["3","0","4","6"],"a":0,"why":"Set y=z=0."},{"q":"Does (3,1,1) belong to x+y+z=5?","o":["No","Yes","Only if x=0","Undefined"],"a":1,"why":"Substitution gives the stated constant."},{"q":"Plane through (0,0,3), (1,0,3), (0,1,3)?","o":["x=0","y=0","z=3","z=4"],"a":2,"why":"All three noncollinear points share z."},{"q":"Relationship of x+2y+3z=3 and 2x+4y+6z=7?","o":["Coincident","Perpendicular","Intersecting","Distinct parallel"],"a":3,"why":"Normals are proportional but constants are not."},{"q":"Normal to 4x+2y+3z=7?","o":["(4,2,3)","(4,−2,3)","(4,2,−3)","(−4,2,3)"],"a":0,"why":"Read the coefficients."},{"q":"Plane through (4,1,2) normal to x-axis?","o":["y=1","x=4","z=2","x=5"],"a":1,"why":"The x coordinate is fixed."},{"q":"x-intercept of x+2y+3z=4?","o":["0","5","4","8"],"a":2,"why":"Set y=z=0."},{"q":"Does (4,1,1) belong to x+y+z=6?","o":["No","Only if x=0","Undefined","Yes"],"a":3,"why":"Substitution gives the stated constant."},{"q":"Plane through (0,0,4), (1,0,4), (0,1,4)?","o":["z=4","x=0","y=0","z=5"],"a":0,"why":"All three noncollinear points share z."},{"q":"Relationship of x+2y+3z=4 and 2x+4y+6z=9?","o":["Coincident","Distinct parallel","Perpendicular","Intersecting"],"a":1,"why":"Normals are proportional but constants are not."},{"q":"Normal to 5x+2y+3z=7?","o":["(5,−2,3)","(5,2,−3)","(5,2,3)","(−5,2,3)"],"a":2,"why":"Read the coefficients."},{"q":"Plane through (5,1,2) normal to x-axis?","o":["y=1","z=2","x=6","x=5"],"a":3,"why":"The x coordinate is fixed."},{"q":"x-intercept of x+2y+3z=5?","o":["5","0","6","10"],"a":0,"why":"Set y=z=0."},{"q":"Does (5,1,1) belong to x+y+z=7?","o":["No","Yes","Only if x=0","Undefined"],"a":1,"why":"Substitution gives the stated constant."},{"q":"Plane through (0,0,5), (1,0,5), (0,1,5)?","o":["x=0","y=0","z=5","z=6"],"a":2,"why":"All three noncollinear points share z."},{"q":"Relationship of x+2y+3z=5 and 2x+4y+6z=11?","o":["Coincident","Perpendicular","Intersecting","Distinct parallel"],"a":3,"why":"Normals are proportional but constants are not."},{"q":"Normal to 6x+2y+3z=7?","o":["(6,2,3)","(6,−2,3)","(6,2,−3)","(−6,2,3)"],"a":0,"why":"Read the coefficients."},{"q":"Plane through (6,1,2) normal to x-axis?","o":["y=1","x=6","z=2","x=7"],"a":1,"why":"The x coordinate is fixed."},{"q":"x-intercept of x+2y+3z=6?","o":["0","7","6","12"],"a":2,"why":"Set y=z=0."},{"q":"Does (6,1,1) belong to x+y+z=8?","o":["No","Only if x=0","Undefined","Yes"],"a":3,"why":"Substitution gives the stated constant."},{"q":"Plane through (0,0,6), (1,0,6), (0,1,6)?","o":["z=6","x=0","y=0","z=7"],"a":0,"why":"All three noncollinear points share z."},{"q":"Relationship of x+2y+3z=6 and 2x+4y+6z=13?","o":["Coincident","Distinct parallel","Perpendicular","Intersecting"],"a":1,"why":"Normals are proportional but constants are not."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Point and normal','Three points','Intercept form','Point membership','Parallel planes'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const m=+mode.value,defs=m===1?[['Ax',0],['Ay',0],['Az',2],['Bx',1],['By',0],['Bz',2],['Cx',0],['Cy',1],['Cz',2]]:m===2?[['x intercept',3],['y intercept',4],['z intercept',2]]:[['Ax',1],['Ay',0],['Az',2],['Nx',1],['Ny',2],['Nz',3],...(m===3?[['Px',1],['Py',0],['Pz',2]]:m===4?[['Mx',2],['My',4],['Mz',6],['Second constant',15]]:[])];fields=defs.map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=v;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)},m=+mode.value,v=fields.map(i=>Number(i.value));if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isFinite(z)&&Math.abs(z)<=100)){line('Enter finite values within ±100.');return}const sub=(a,b)=>a.map((z,i)=>z-b[i]),dot=(a,b)=>a.reduce((s,z,i)=>s+z*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>Math.hypot(...a),fmt=z=>Number(z.toPrecision(9)).toString(),vec=a=>'('+a.map(fmt).join(', ')+')';if(m===2&&v.some(z=>z===0)){line('Intercept form requires nonzero intercepts.');return}const A=m===2?[v[0],0,0]:v.slice(0,3),N=m===1?cross(sub(v.slice(3,6),A),sub(v.slice(6,9),A)):m===2?v.map(z=>1/z):v.slice(3,6),n=norm(N);if(!n||!Number.isFinite(n)){line('Invalid normal or collinear points.');return}const d=dot(N,A);line('Step 1: A='+vec(A)+'; N='+vec(N)+(m===1?' = (B−A)×(C−A)':''));line('Step 2: N·(r−A)=0; d=N·A='+fmt(d));line('Cartesian: '+N.map((z,i)=>'('+fmt(z)+')'+['x','y','z'][i]).join(' + ')+' = '+fmt(d));line('Intercepts: '+N.map(z=>z===0?'not unique':fmt(d/z)).join(', '));if(d!==0&&N.every(z=>z!==0))line('Intercept form: '+N.map((z,i)=>['x','y','z'][i]+'/('+fmt(d/z)+')').join(' + ')+' = 1');line('Anchor residual='+fmt(dot(N,A)-d));if(m===1)line('Other point residuals: '+fmt(dot(N,v.slice(3,6))-d)+', '+fmt(dot(N,v.slice(6,9))-d));if(m===3){const P=v.slice(6),res=dot(N,P)-d;line('Point residual='+fmt(res)+'; distance='+fmt(Math.abs(res)/n));line(Math.abs(res)<=1e-9*n*Math.max(1,norm(P),norm(A))?'On plane within tolerance.':'Off plane.')}if(m===4){const M=v.slice(6,9),e=v[9],nm=norm(M);if(!nm)line('Second plane invalid.');else if(norm(cross(N,M))<=1e-10*n*nm){const k=dot(M,N)/(n*n),gap=Math.abs(e-k*d)/nm;line('Parallel normals; separation='+fmt(gap));line(gap<=1e-9?'Coincident within tolerance.':'Distinct parallel planes.')}else line('Planes intersect.')}const U=N.map(z=>z/n),raw=cross(U,Math.abs(U[0])<.9?[1,0,0]:[0,1,0]),F=raw.map(z=>z/norm(raw)),G=cross(U,F),at=(s,t)=>A.map((z,i)=>z+s*F[i]+t*G[i]),corners=[at(-2,-2),at(2,-2),at(2,2),at(-2,2)],tip=A.map((z,i)=>z+2*U[i]),project=a=>[a[0]-.5*a[2],a[1]+.5*a[2]],center=project(A),xy=a=>{const p=project(a);return [160+24*(p[0]-center[0]),90-24*(p[1]-center[1])]},ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label','Plane patch and normal');function el(tag,attrs,txt){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));if(txt)z.textContent=txt;svg.append(z)}el('polygon',{points:corners.map(a=>xy(a).join(',')).join(' '),fill:'#60a5fa','fill-opacity':.25,stroke:'#2563eb'});const [x,y]=xy(tip);el('line',{x1:160,y1:90,x2:x,y2:y,stroke:'#dc2626','stroke-width':3});el('text',{x:x+5,y:y-5,fill:'#dc2626'},'Normal');el('circle',{cx:160,cy:90,r:4,fill:'#2563eb'});el('text',{x:165,y:105,fill:'#2563eb'},'A');out.append(svg);line('Oblique projection of a finite plane patch; calculations use full 3D coordinates.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12Plane={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
