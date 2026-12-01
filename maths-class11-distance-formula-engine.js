/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-distance-formula","title":"Distance Formula in 3D","chapter":"Introduction to Three Dimensional Geometry","cards":[["Distance and squared distance","For A and B, subtract corresponding coordinates. AB=√(Δx²+Δy²+Δz²). For distance from origin use A=(0,0,0)."],["Missing coordinates and equidistance","Square the distance equation and isolate the unknown squared difference. Both signs may give solutions. Equidistant points satisfy equal squared distances."],["Collinearity and applications","Three points are collinear if the largest pairwise distance equals the sum of the other two. Use the formula for displacement in space."]]}];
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
function build(id){if(id!=="class11-distance-formula")throw Error('Unknown topic');return [{"q":"Find the distance from (0,0,0) to (3,4,0).","o":["6","5","7","8"],"a":1,"why":"Use the square root of the sum of squared coordinates."},{"q":"Find squared distance between (1,2,3) and (2,4,5).","o":["10","11","9","12"],"a":2,"why":"Squared differences sum to k²+4k²+4k²."},{"q":"If (x,0,0) is 1 units from the origin and x>0, find x.","o":["2","3","4","1"],"a":3,"why":"Distance is |x|."},{"q":"Find x if (x,0,0) is equidistant from (0,0,0) and (2,0,0).","o":["1","2","3","4"],"a":0,"why":"Equate squared distances."},{"q":"For collinear A=(0,0,0), B=(1,0,0), C=(3,0,0), find BC.","o":["3","2","4","5"],"a":1,"why":"BC=AC−AB."},{"q":"A drone moves 2 m east, 3 m north and 6 m up. Find displacement in metres.","o":["8","9","7","10"],"a":2,"why":"Apply the 3D distance formula."},{"q":"Find the distance from (0,0,0) to (6,8,0).","o":["11","12","10","13"],"a":2,"why":"Use the square root of the sum of squared coordinates."},{"q":"Find squared distance between (1,2,3) and (3,6,7).","o":["37","38","39","36"],"a":3,"why":"Squared differences sum to k²+4k²+4k²."},{"q":"If (x,0,0) is 2 units from the origin and x>0, find x.","o":["2","3","4","5"],"a":0,"why":"Distance is |x|."},{"q":"Find x if (x,0,0) is equidistant from (0,0,0) and (4,0,0).","o":["3","2","4","5"],"a":1,"why":"Equate squared distances."},{"q":"For collinear A=(0,0,0), B=(2,0,0), C=(6,0,0), find BC.","o":["5","6","4","7"],"a":2,"why":"BC=AC−AB."},{"q":"A drone moves 4 m east, 6 m north and 12 m up. Find displacement in metres.","o":["15","16","17","14"],"a":3,"why":"Apply the 3D distance formula."},{"q":"Find the distance from (0,0,0) to (9,12,0).","o":["16","17","18","15"],"a":3,"why":"Use the square root of the sum of squared coordinates."},{"q":"Find squared distance between (1,2,3) and (4,8,9).","o":["81","82","83","84"],"a":0,"why":"Squared differences sum to k²+4k²+4k²."},{"q":"If (x,0,0) is 3 units from the origin and x>0, find x.","o":["4","3","5","6"],"a":1,"why":"Distance is |x|."},{"q":"Find x if (x,0,0) is equidistant from (0,0,0) and (6,0,0).","o":["4","5","3","6"],"a":2,"why":"Equate squared distances."},{"q":"For collinear A=(0,0,0), B=(3,0,0), C=(9,0,0), find BC.","o":["7","8","9","6"],"a":3,"why":"BC=AC−AB."},{"q":"A drone moves 6 m east, 9 m north and 18 m up. Find displacement in metres.","o":["21","22","23","24"],"a":0,"why":"Apply the 3D distance formula."},{"q":"Find the distance from (0,0,0) to (12,16,0).","o":["20","21","22","23"],"a":0,"why":"Use the square root of the sum of squared coordinates."},{"q":"Find squared distance between (1,2,3) and (5,10,11).","o":["145","144","146","147"],"a":1,"why":"Squared differences sum to k²+4k²+4k²."},{"q":"If (x,0,0) is 4 units from the origin and x>0, find x.","o":["5","6","4","7"],"a":2,"why":"Distance is |x|."},{"q":"Find x if (x,0,0) is equidistant from (0,0,0) and (8,0,0).","o":["5","6","7","4"],"a":3,"why":"Equate squared distances."},{"q":"For collinear A=(0,0,0), B=(4,0,0), C=(12,0,0), find BC.","o":["8","9","10","11"],"a":0,"why":"BC=AC−AB."},{"q":"A drone moves 8 m east, 12 m north and 24 m up. Find displacement in metres.","o":["29","28","30","31"],"a":1,"why":"Apply the 3D distance formula."},{"q":"Find the distance from (0,0,0) to (15,20,0).","o":["26","25","27","28"],"a":1,"why":"Use the square root of the sum of squared coordinates."},{"q":"Find squared distance between (1,2,3) and (6,12,13).","o":["226","227","225","228"],"a":2,"why":"Squared differences sum to k²+4k²+4k²."},{"q":"If (x,0,0) is 5 units from the origin and x>0, find x.","o":["6","7","8","5"],"a":3,"why":"Distance is |x|."},{"q":"Find x if (x,0,0) is equidistant from (0,0,0) and (10,0,0).","o":["5","6","7","8"],"a":0,"why":"Equate squared distances."},{"q":"For collinear A=(0,0,0), B=(5,0,0), C=(15,0,0), find BC.","o":["11","10","12","13"],"a":1,"why":"BC=AC−AB."},{"q":"A drone moves 10 m east, 15 m north and 30 m up. Find displacement in metres.","o":["36","37","35","38"],"a":2,"why":"Apply the 3D distance formula."}];}
function boot(){
 const id=document.body.dataset.topic,cfg=byId[id];
 if(!cfg)throw Error('Unknown topic '+id);
 const questions=build(id),$=x=>document.getElementById(x);
 document.title=cfg.title+' | SkillUp Maths';
 $('title').textContent=cfg.title;$('chapter').textContent='CLASS 11 · '+cfg.chapter;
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Distance between points','Distance from origin','Missing z of B','Equidistance of C','Collinearity','Drone displacement'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});for(const [name,value,min,max] of [['Ax',0,-10,10],['Ay',0,-10,10],['Az',0,-10,10],['Bx',3,-10,10],['By',4,-10,10],['Bz',5,-10,10],['Cx',6,-10,10],['Cy',8,-10,10],['Cz',10,-10,10],['Target distance',10,0,40],['Rotate azimuth',40,-180,180],['Rotate elevation',25,-85,85]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type=name.startsWith('Rotate')?'range':'number';input.min=min;input.max=max;input.step=name.startsWith('Rotate')?5:'any';input.value=value;label.append(input);root.append(label)}const inputs=[...root.querySelectorAll('input')],fmt=v=>Number(v.toFixed(5)),dist=(p,q)=>Math.hypot(...p.map((v,i)=>v-q[i]));function calculate(){out.replaceChildren();const v=inputs.map(x=>Number(x.value)),m=Number(modes.value),add=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};if(inputs.some(x=>!x.value.trim())||v.some((x,i)=>!Number.isFinite(x)||x<Number(inputs[i].min)||x>Number(inputs[i].max))){add('Enter values within the indicated ranges.');return}let A=v.slice(0,3),B=v.slice(3,6),C=v.slice(6,9);if(m===1||m===5)A=[0,0,0];let points=[A,B],labels=['A','B'];if(m===2){const q=v[9]**2-(B[0]-A[0])**2-(B[1]-A[1])**2;add('Squared missing difference = '+fmt(q));if(q<0){add('No real solution');return}const r=Math.sqrt(q);B[2]=A[2]+r;C=[B[0],B[1],A[2]-r];add('Possible Bz = '+fmt(B[2])+' or '+fmt(C[2]));points=[A,B,C];labels=['A','B₁','B₂']}if(m===3||m===4){points.push(C);labels.push('C');const ac=dist(A,C),bc=dist(B,C),ab=dist(A,B);add('AC = '+fmt(ac)+'; BC = '+fmt(bc));if(m===3)add(Math.abs(ac-bc)<1e-8?'C is equidistant':'C is not equidistant');else{const d=[ab,ac,bc].sort((a,b)=>a-b);add('Largest distance = '+fmt(d[2])+'; sum of others = '+fmt(d[0]+d[1]));add(Math.abs(d[2]-d[0]-d[1])<1e-8?'Collinear':'Not collinear')}}const delta=B.map((x,i)=>x-A[i]),sq=delta.reduce((s,x)=>s+x*x,0);add('Coordinate differences: '+delta.map(fmt).join(', '));add('Squared distance = '+delta.map(x=>'('+fmt(x)+')²').join(' + ')+' = '+fmt(sq));add('Distance = √'+fmt(sq)+' = '+fmt(Math.sqrt(sq))+(m===5?' m':''));const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 340');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Rotatable 3D distance graph');const a=v[10]*Math.PI/180,b=v[11]*Math.PI/180,R=Math.max(12,...points.flat().map(Math.abs)),scale=85/R,project=([u,w,z])=>[170+scale*(u*Math.cos(a)-w*Math.sin(a)),170-scale*(z*Math.cos(b)-(u*Math.sin(a)+w*Math.cos(a))*Math.sin(b))],el=(tag,attrs)=>{const q=document.createElementNS(ns,tag);for(const [key,val] of Object.entries(attrs))q.setAttribute(key,val);svg.append(q);return q},line=(p,q,color,dash='none')=>{const [x1,y1]=project(p),[x2,y2]=project(q);el('line',{x1,y1,x2,y2,stroke:color,'stroke-width':2,'stroke-dasharray':dash})};for(let i=0;i<3;i++){const u=[0,0,0],w=[0,0,0];u[i]=-R;w[i]=R;line(u,w,'#94a3b8');const q=project(w);el('text',{x:q[0]+5,y:q[1]-5,fill:'currentColor','font-size':12}).textContent='xyz'[i]}line(A,B,'#2563eb');const U=[B[0],A[1],A[2]],V=[B[0],B[1],A[2]];line(A,U,'#16a34a','5 3');line(U,V,'#16a34a','5 3');line(V,B,'#16a34a','5 3');if(points.length===3){line(A,C,'#9333ea');if(m!==2)line(B,C,'#9333ea')}points.forEach((p,i)=>{const q=project(p);el('circle',{cx:q[0],cy:q[1],r:4,fill:'#2563eb'});el('text',{x:q[0]+6,y:q[1]-6,fill:'currentColor','font-size':11}).textContent=labels[i]+' ('+p.map(fmt).join(',')+')'});out.append(svg);}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11Distance3D={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
