/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-shortest-distance-between-two-lines","title":"Shortest Distance Between Two Lines","chapter":"Three Dimensional Geometry","cards":[["Skew lines","For A+tD and B+sE with nonparallel directions, distance = |(B−A)·(D×E)|/|D×E|. Zero distance means intersection."],["Parallel lines","For nonzero parallel directions use |(B−A)×D|/|D|. Zero distance means coincidence."],["Closest points","Solve (Q−P)·D=(Q−P)·E=0 for P=A+tD and Q=B+sE. The common perpendicular has length |Q−P|. Parallel lines have infinitely many closest pairs."]]}];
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
function build(id){if(id!=="class12-shortest-distance-between-two-lines")throw Error('Unknown topic');return [{"q":"Distance between (t,0,0) and (0,s,2)?","o":["2","0","3","4"],"a":0,"why":"The common perpendicular is along z."},{"q":"Distance between (t,0,0) and (s,2,0)?","o":["0","2","4","6"],"a":1,"why":"Parallel x-directed lines differ by n along y."},{"q":"Distance between (t,0,0) and (2,s,0)?","o":["2","4","0","3"],"a":2,"why":"They intersect at (2,0,0)."},{"q":"Relationship of (t,0,0) and (2+2s,0,0)?","o":["Skew","Distinct parallel","Intersecting at exactly one point","Coincident"],"a":3,"why":"Both describe the entire x-axis."},{"q":"If absolute scalar triple product is 6 and cross product magnitude is 3, distance?","o":["2","6","3","4"],"a":0,"why":"Divide the absolute triple product by cross product magnitude."},{"q":"For parallel lines, |(B−A)×D|=8 and |D|=4. Distance?","o":["8","2","0","4"],"a":1,"why":"Use the parallel-line formula."},{"q":"Distance between (t,0,0) and (0,s,3)?","o":["0","4","3","6"],"a":2,"why":"The common perpendicular is along z."},{"q":"Distance between (t,0,0) and (s,3,0)?","o":["0","5","9","3"],"a":3,"why":"Parallel x-directed lines differ by n along y."},{"q":"Distance between (t,0,0) and (3,s,0)?","o":["0","3","6","4"],"a":0,"why":"They intersect at (3,0,0)."},{"q":"Relationship of (t,0,0) and (3+2s,0,0)?","o":["Skew","Coincident","Distinct parallel","Intersecting at exactly one point"],"a":1,"why":"Both describe the entire x-axis."},{"q":"If absolute scalar triple product is 9 and cross product magnitude is 3, distance?","o":["9","4","3","6"],"a":2,"why":"Divide the absolute triple product by cross product magnitude."},{"q":"For parallel lines, |(B−A)×D|=12 and |D|=4. Distance?","o":["12","0","5","3"],"a":3,"why":"Use the parallel-line formula."},{"q":"Distance between (t,0,0) and (0,s,4)?","o":["4","0","5","8"],"a":0,"why":"The common perpendicular is along z."},{"q":"Distance between (t,0,0) and (s,4,0)?","o":["0","4","6","12"],"a":1,"why":"Parallel x-directed lines differ by n along y."},{"q":"Distance between (t,0,0) and (4,s,0)?","o":["4","8","0","5"],"a":2,"why":"They intersect at (4,0,0)."},{"q":"Relationship of (t,0,0) and (4+2s,0,0)?","o":["Skew","Distinct parallel","Intersecting at exactly one point","Coincident"],"a":3,"why":"Both describe the entire x-axis."},{"q":"If absolute scalar triple product is 12 and cross product magnitude is 3, distance?","o":["4","12","5","8"],"a":0,"why":"Divide the absolute triple product by cross product magnitude."},{"q":"For parallel lines, |(B−A)×D|=16 and |D|=4. Distance?","o":["16","4","0","6"],"a":1,"why":"Use the parallel-line formula."},{"q":"Distance between (t,0,0) and (0,s,5)?","o":["0","6","5","10"],"a":2,"why":"The common perpendicular is along z."},{"q":"Distance between (t,0,0) and (s,5,0)?","o":["0","7","15","5"],"a":3,"why":"Parallel x-directed lines differ by n along y."},{"q":"Distance between (t,0,0) and (5,s,0)?","o":["0","5","10","6"],"a":0,"why":"They intersect at (5,0,0)."},{"q":"Relationship of (t,0,0) and (5+2s,0,0)?","o":["Skew","Coincident","Distinct parallel","Intersecting at exactly one point"],"a":1,"why":"Both describe the entire x-axis."},{"q":"If absolute scalar triple product is 15 and cross product magnitude is 3, distance?","o":["15","6","5","10"],"a":2,"why":"Divide the absolute triple product by cross product magnitude."},{"q":"For parallel lines, |(B−A)×D|=20 and |D|=4. Distance?","o":["20","0","7","5"],"a":3,"why":"Use the parallel-line formula."},{"q":"Distance between (t,0,0) and (0,s,6)?","o":["6","0","7","12"],"a":0,"why":"The common perpendicular is along z."},{"q":"Distance between (t,0,0) and (s,6,0)?","o":["0","6","8","18"],"a":1,"why":"Parallel x-directed lines differ by n along y."},{"q":"Distance between (t,0,0) and (6,s,0)?","o":["6","12","0","7"],"a":2,"why":"They intersect at (6,0,0)."},{"q":"Relationship of (t,0,0) and (6+2s,0,0)?","o":["Skew","Distinct parallel","Intersecting at exactly one point","Coincident"],"a":3,"why":"Both describe the entire x-axis."},{"q":"If absolute scalar triple product is 18 and cross product magnitude is 3, distance?","o":["6","18","7","12"],"a":0,"why":"Divide the absolute triple product by cross product magnitude."},{"q":"For parallel lines, |(B−A)×D|=24 and |D|=4. Distance?","o":["24","6","0","8"],"a":1,"why":"Use the parallel-line formula."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Skew lines','Parallel lines','Intersecting lines','Coincident lines','General equations'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const m=Number(mode.value),v=[0,0,0,1,0,0,0,m===1?3:0,m===0||m===4?2:0,m===1||m===3?1:0,m===1||m===3?0:1,0];fields=['Ax','Ay','Az','Dx','Dy','Dz','Bx','By','Bz','Ex','Ey','Ez'].map((name,j)=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=v[j];l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)},v=fields.map(i=>Number(i.value));if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isFinite(z)&&Math.abs(z)<=100)){line('Enter finite values within ±100.');return}const A=v.slice(0,3),D=v.slice(3,6),B=v.slice(6,9),E=v.slice(9),sub=(a,b)=>a.map((z,i)=>z-b[i]),dot=(a,b)=>a.reduce((s,z,i)=>s+z*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>Math.hypot(...a),at=(a,d,t)=>a.map((z,i)=>z+t*d[i]),fmt=z=>Number(z.toPrecision(9)).toString(),vec=a=>'('+a.map(fmt).join(', ')+')',nd=norm(D),ne=norm(E);if(!nd||!ne){line('Invalid line: directions must be nonzero.');return}const W=sub(B,A),U=D.map(z=>z/nd),V=E.map(z=>z/ne),N=cross(U,V),nn=norm(N),parallel=nn===0;let t,s,dist;line('Step 1: r='+vec(A)+'+t'+vec(D)+'; r='+vec(B)+'+s'+vec(E));function cart(a,d){return ['x','y','z'].map((x,i)=>d[i]===0?x+'='+fmt(a[i]):'('+x+'−('+fmt(a[i])+'))/('+fmt(d[i])+')').filter((x,i)=>d[i]!==0).join(' = ')+'; '+['x','y','z'].filter((x,i)=>d[i]===0).map(x=>x+'='+fmt(a[['x','y','z'].indexOf(x)])).join('; ')}line('Cartesian L1: '+cart(A,D));line('Cartesian L2: '+cart(B,E));line('Step 2: B−A='+vec(W)+'; normalized cross product='+vec(N));if(parallel){t=dot(W,U);s=0;dist=norm(cross(W,U));line('Parallel formula: |(B−A)×U|='+fmt(dist));line('One of infinitely many closest pairs.')}else{const n2=dot(N,N);t=dot(cross(W,V),N)/n2;s=dot(cross(W,U),N)/n2;dist=Math.abs(dot(W,N))/nn;line('Triple product='+fmt(dot(W,N))+'; divide absolute value by '+fmt(nn));if(nn<1e-8)line('Nearly parallel: closest points may be numerically ill-conditioned.')}const P=at(A,U,t),Q=at(B,V,s),R=sub(Q,P),check=norm(R),tol=1e-9*Math.max(1,norm(W));line('Step 3: original parameters t='+fmt(t/nd)+'; s='+fmt(s/ne));line('Closest points P='+vec(P)+'; Q='+vec(Q));line('Distance='+fmt(dist)+'; closest-point check='+fmt(check)+'; difference='+fmt(check-dist));line('Orthogonality residuals: '+fmt(dot(R,U))+', '+fmt(dot(R,V)));line(dist<=tol?(parallel?'Coincident within tolerance':'Intersecting within tolerance'):(parallel?'Distinct parallel':'Skew'));const ends=[at(P,U,-3),at(P,U,3),at(Q,V,-3),at(Q,V,3),P,Q],project=a=>[a[0]-.5*a[2],a[1]+.5*a[2]],ps=ends.map(project),xs=ps.map(a=>a[0]),ys=ps.map(a=>a[1]),cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2,scale=130/Math.max(1,Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys)),xy=a=>{const p=project(a);return [160+(p[0]-cx)*scale,90-(p[1]-cy)*scale]},ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label','Two spatial lines and common perpendicular');function el(tag,attrs,txt){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));if(txt)z.textContent=txt;svg.append(z)}[[ends[0],ends[1],'#2563eb','L1'],[ends[2],ends[3],'#16a34a','L2'],[P,Q,'#dc2626','Distance']].forEach(([a,b,color,label])=>{const [x1,y1]=xy(a),[x2,y2]=xy(b);el('line',{x1,y1,x2,y2,stroke:color,'stroke-width':3});el('text',{x:x2+4,y:y2-5,fill:color,'font-size':11},label)});out.append(svg);line('Oblique projection; calculations use full 3D coordinates.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12LineDistance={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
