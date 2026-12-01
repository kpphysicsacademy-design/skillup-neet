/* SkillUp Mathematics Batch 02: independent Class 10 concept quizzes.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class11-section-formula","title":"Section Formula in 3D","chapter":"Introduction to Three Dimensional Geometry","cards":[["Internal division and midpoint","For AP:PB=m:n, P=(mB+nA)/(m+n), coordinate by coordinate. The midpoint uses m=n=1."],["External division and unknowns","For external division P=(mB−nA)/(m−n), m≠n. To determine a ratio, solve P=A+t(B−A) and check all coordinates. Missing coordinates follow by rearranging the weighted average."],["Centroid and applications","The centroid of triangle ABC is (A+B+C)/3. Section formulas locate points along routes and straight segments in space."]]}];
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
function build(id){if(id!=="class11-section-formula")throw Error('Unknown topic');return [{"q":"Find the x-coordinate of the midpoint of (1,2,3) and (5,4,7).","o":["4","3","5","6"],"a":1,"why":"Average the x-coordinates."},{"q":"Find the y-coordinate dividing (0,0,0) and (3,6,9) internally in ratio 1:2.","o":["3","4","2","5"],"a":2,"why":"Use (my₂+ny₁)/(m+n)."},{"q":"Find the x-coordinate dividing (0,0,0) and (3,2,1) externally in ratio 2:1.","o":["7","8","9","6"],"a":3,"why":"Use (mx₂−nx₁)/(m−n)."},{"q":"The midpoint of (2,1,4) and (6,y,8) has y-coordinate 3. Find y.","o":["5","6","7","8"],"a":0,"why":"Solve (k+y)/2=3k."},{"q":"Find the z-coordinate of the centroid of (1,2,1), (2,3,2), (3,4,6).","o":["4","3","5","6"],"a":1,"why":"Average the three z-coordinates."},{"q":"A point (1,0,0) lies between (0,0,0) and (4,0,0). Find BP/AP.","o":["4","5","3","6"],"a":2,"why":"Distances are 3k and k."},{"q":"Find the x-coordinate of the midpoint of (2,2,3) and (10,4,7).","o":["7","8","6","9"],"a":2,"why":"Average the x-coordinates."},{"q":"Find the y-coordinate dividing (0,0,0) and (3,12,9) internally in ratio 1:2.","o":["5","6","7","4"],"a":3,"why":"Use (my₂+ny₁)/(m+n)."},{"q":"Find the x-coordinate dividing (0,0,0) and (6,2,1) externally in ratio 2:1.","o":["12","13","14","15"],"a":0,"why":"Use (mx₂−nx₁)/(m−n)."},{"q":"The midpoint of (2,2,4) and (6,y,8) has y-coordinate 6. Find y.","o":["11","10","12","13"],"a":1,"why":"Solve (k+y)/2=3k."},{"q":"Find the z-coordinate of the centroid of (1,2,2), (2,3,4), (3,4,12).","o":["7","8","6","9"],"a":2,"why":"Average the three z-coordinates."},{"q":"A point (2,0,0) lies between (0,0,0) and (8,0,0). Find BP/AP.","o":["4","5","6","3"],"a":3,"why":"Distances are 3k and k."},{"q":"Find the x-coordinate of the midpoint of (3,2,3) and (15,4,7).","o":["10","11","12","9"],"a":3,"why":"Average the x-coordinates."},{"q":"Find the y-coordinate dividing (0,0,0) and (3,18,9) internally in ratio 1:2.","o":["6","7","8","9"],"a":0,"why":"Use (my₂+ny₁)/(m+n)."},{"q":"Find the x-coordinate dividing (0,0,0) and (9,2,1) externally in ratio 2:1.","o":["19","18","20","21"],"a":1,"why":"Use (mx₂−nx₁)/(m−n)."},{"q":"The midpoint of (2,3,4) and (6,y,8) has y-coordinate 9. Find y.","o":["16","17","15","18"],"a":2,"why":"Solve (k+y)/2=3k."},{"q":"Find the z-coordinate of the centroid of (1,2,3), (2,3,6), (3,4,18).","o":["10","11","12","9"],"a":3,"why":"Average the three z-coordinates."},{"q":"A point (3,0,0) lies between (0,0,0) and (12,0,0). Find BP/AP.","o":["3","4","5","6"],"a":0,"why":"Distances are 3k and k."},{"q":"Find the x-coordinate of the midpoint of (4,2,3) and (20,4,7).","o":["12","13","14","15"],"a":0,"why":"Average the x-coordinates."},{"q":"Find the y-coordinate dividing (0,0,0) and (3,24,9) internally in ratio 1:2.","o":["9","8","10","11"],"a":1,"why":"Use (my₂+ny₁)/(m+n)."},{"q":"Find the x-coordinate dividing (0,0,0) and (12,2,1) externally in ratio 2:1.","o":["25","26","24","27"],"a":2,"why":"Use (mx₂−nx₁)/(m−n)."},{"q":"The midpoint of (2,4,4) and (6,y,8) has y-coordinate 12. Find y.","o":["21","22","23","20"],"a":3,"why":"Solve (k+y)/2=3k."},{"q":"Find the z-coordinate of the centroid of (1,2,4), (2,3,8), (3,4,24).","o":["12","13","14","15"],"a":0,"why":"Average the three z-coordinates."},{"q":"A point (4,0,0) lies between (0,0,0) and (16,0,0). Find BP/AP.","o":["4","3","5","6"],"a":1,"why":"Distances are 3k and k."},{"q":"Find the x-coordinate of the midpoint of (5,2,3) and (25,4,7).","o":["16","15","17","18"],"a":1,"why":"Average the x-coordinates."},{"q":"Find the y-coordinate dividing (0,0,0) and (3,30,9) internally in ratio 1:2.","o":["11","12","10","13"],"a":2,"why":"Use (my₂+ny₁)/(m+n)."},{"q":"Find the x-coordinate dividing (0,0,0) and (15,2,1) externally in ratio 2:1.","o":["31","32","33","30"],"a":3,"why":"Use (mx₂−nx₁)/(m−n)."},{"q":"The midpoint of (2,5,4) and (6,y,8) has y-coordinate 15. Find y.","o":["25","26","27","28"],"a":0,"why":"Solve (k+y)/2=3k."},{"q":"Find the z-coordinate of the centroid of (1,2,5), (2,3,10), (3,4,30).","o":["16","15","17","18"],"a":1,"why":"Average the three z-coordinates."},{"q":"A point (5,0,0) lies between (0,0,0) and (20,0,0). Find BP/AP.","o":["4","5","3","6"],"a":2,"why":"Distances are 3k and k."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),modes=$('simMode');root.replaceChildren();modes.replaceChildren();['Internal division','External division','Midpoint','Ratio determination (C as P)','Missing Bz (C as P)','Triangle centroid','Route waypoint'].forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;modes.append(o)});for(const [name,value,min,max] of [['Ax',0,-10,10],['Ay',0,-10,10],['Az',0,-10,10],['Bx',6,-10,10],['By',3,-10,10],['Bz',9,-10,10],['Cx',2,-10,10],['Cy',1,-10,10],['Cz',3,-10,10],['Ratio m',1,1,20],['Ratio n',2,1,20],['Rotate azimuth',40,-180,180],['Rotate elevation',25,-85,85]]){const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.type=name.startsWith('Rotate')?'range':'number';input.min=min;input.max=max;input.step=name.startsWith('Rotate')?5:'any';input.value=value;label.append(input);root.append(label)}const inputs=[...root.querySelectorAll('input')],fmt=v=>Number(v.toFixed(5));function calculate(){out.replaceChildren();const v=inputs.map(x=>Number(x.value)),mode=Number(modes.value),add=s=>{const p=document.createElement('p');p.textContent=s;p.style.overflowWrap='anywhere';out.append(p)};if(inputs.some(x=>!x.value.trim())||v.some((x,i)=>!Number.isFinite(x)||x<Number(inputs[i].min)||x>Number(inputs[i].max))){add('Enter values within the indicated ranges.');return}const A=v.slice(0,3),B=v.slice(3,6),C=v.slice(6,9);let m=v[9],n=v[10],P;if(mode===2)m=n=1;if(mode===1&&m===n){add('External division requires m ≠ n.');return}if(mode===3){const d=B.map((x,i)=>x-A[i]),j=d.findIndex(x=>x!==0);if(j<0){add('Distinct endpoints required.');return}const t=(C[j]-A[j])/d[j];if(d.some((x,i)=>Math.abs(A[i]+t*x-C[i])>1e-8)){add('Point is not collinear.');return}P=C;add('t = '+fmt(t)+'; AP:PB = '+fmt(Math.abs(t))+':'+fmt(Math.abs(1-t))+'; '+(t>0&&t<1?'internal':t===0||t===1?'endpoint':'external'));}else if(mode===4){B[2]=((m+n)*C[2]-n*A[2])/m;P=A.map((x,i)=>(m*B[i]+n*x)/(m+n));add('Bz = (('+m+'+'+n+')×'+C[2]+'−'+n+'×'+A[2]+')/'+m+' = '+fmt(B[2]));if(Math.abs(P[0]-C[0])>1e-8||Math.abs(P[1]-C[1])>1e-8)add('Given Cx and Cy are inconsistent with this ratio.');}else if(mode===5){P=A.map((x,i)=>(x+B[i]+C[i])/3);P.forEach((x,i)=>add('Coordinate '+('xyz'[i])+' = ('+A[i]+' + '+B[i]+' + '+C[i]+')/3 = '+fmt(x)));}else{const sign=mode===1?-1:1;P=A.map((x,i)=>(m*B[i]+sign*n*x)/(m+sign*n));P.forEach((x,i)=>add('Coordinate '+('xyz'[i])+' = ('+m+'×'+B[i]+' + ('+sign*n+')×'+A[i]+')/('+m+' + ('+sign*n+')) = '+fmt(x)));}add('P = ('+P.map(fmt).join(', ')+')');if(mode===6)add('Waypoint fraction of route = '+fmt(m/(m+n)));const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 340');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Rotatable 3D section graph');const a=v[11]*Math.PI/180,b=v[12]*Math.PI/180,R=Math.max(12,...[A,B,C,P].flat().map(Math.abs)),scale=85/R,project=([u,w,z])=>[170+scale*(u*Math.cos(a)-w*Math.sin(a)),170-scale*(z*Math.cos(b)-(u*Math.sin(a)+w*Math.cos(a))*Math.sin(b))],el=(tag,attrs)=>{const q=document.createElementNS(ns,tag);for(const [key,val] of Object.entries(attrs))q.setAttribute(key,val);svg.append(q);return q},line=(p,q,color,dash='none')=>{const [x1,y1]=project(p),[x2,y2]=project(q);el('line',{x1,y1,x2,y2,stroke:color,'stroke-width':2,'stroke-dasharray':dash})};for(let i=0;i<3;i++){const u=[0,0,0],w=[0,0,0];u[i]=-R;w[i]=R;line(u,w,'#94a3b8');const q=project(w);el('text',{x:q[0]+5,y:q[1]-5,fill:'currentColor','font-size':12}).textContent='xyz'[i]}line(A,B,'#2563eb');if(mode===5){line(B,C,'#2563eb');line(C,A,'#2563eb');for(const q of [A,B,C])line(q,P,'#16a34a','5 3')}else{line(A,P,'#16a34a','5 3');line(B,P,'#d97706','5 3')}const pts=[[A,'A'],[B,'B'],[P,'P']];if(mode===5)pts.push([C,'C']);for(const [p,label] of pts){const q=project(p);el('circle',{cx:q[0],cy:q[1],r:4,fill:label==='P'?'#d97706':'#2563eb'});el('text',{x:q[0]+6,y:q[1]-6,fill:'currentColor','font-size':11}).textContent=label+' ('+p.map(fmt).join(',')+')'}out.append(svg);}modes.onchange=calculate;root.oninput=calculate;$('simCalculate').onclick=calculate;calculate();}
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
w.SkillUpClass11Section3D={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
