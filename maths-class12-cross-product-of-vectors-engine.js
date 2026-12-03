/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-cross-product-of-vectors","title":"Cross Product of Vectors","chapter":"Vector Algebra","cards":[["Determinant and direction","A×B=(AyBz−AzBy, AzBx−AxBz, AxBy−AyBx). Curl right-hand fingers from A toward B; thumb points along A×B."],["Magnitude and area","|A×B|=|A||B|sin θ. Parallelogram area is |A×B|; triangle area is half. Parallel vectors have zero cross product."],["Properties and torque","A×B=−B×A; A×(B+C)=A×B+A×C. The result is orthogonal to both inputs. Torque τ=r×F in N·m."]]}];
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
function build(id){if(id!=="class12-cross-product-of-vectors")throw Error('Unknown topic');return [{"q":"(2,0,0)×(0,3,0)=?","o":["(0,0,6)","(0,0,−6)","(6,0,0)","(0,6,0)"],"a":0,"why":"The right-hand rule gives positive z."},{"q":"(0,2,0)×(0,0,2)=?","o":["(−4,0,0)","(4,0,0)","(0,4,0)","(0,0,4)"],"a":1,"why":"j×k=i."},{"q":"Parallelogram area with perpendicular sides 2 and 4?","o":["4","9","8","6"],"a":2,"why":"Magnitude of cross product is product of perpendicular lengths."},{"q":"Triangle area with perpendicular sides 2 and 6?","o":["12","2","7","6"],"a":3,"why":"Half the parallelogram area."},{"q":"Torque magnitude for perpendicular lever arm 2 m and force 5 N?","o":["10","7","11","0"],"a":0,"why":"Torque magnitude is rF sin 90°."},{"q":"Which identity is correct?","o":["A×B=B×A","A×B=−B×A","A×B=A·B","A×B=A+B"],"a":1,"why":"Cross product is anticommutative."},{"q":"(3,0,0)×(0,3,0)=?","o":["(0,0,−9)","(9,0,0)","(0,0,9)","(0,9,0)"],"a":2,"why":"The right-hand rule gives positive z."},{"q":"(0,3,0)×(0,0,2)=?","o":["(−6,0,0)","(0,6,0)","(0,0,6)","(6,0,0)"],"a":3,"why":"j×k=i."},{"q":"Parallelogram area with perpendicular sides 3 and 4?","o":["12","6","13","7"],"a":0,"why":"Magnitude of cross product is product of perpendicular lengths."},{"q":"Triangle area with perpendicular sides 3 and 6?","o":["18","9","3","10"],"a":1,"why":"Half the parallelogram area."},{"q":"Torque magnitude for perpendicular lever arm 3 m and force 5 N?","o":["8","16","15","0"],"a":2,"why":"Torque magnitude is rF sin 90°."},{"q":"Which identity expresses distributivity?","o":["A×(B+C)=A×B+A×C","A×(B+C)=A×B−A×C","A×(B+C)=A+B+C","A×(B+C)=A·B"],"a":0,"why":"Cross product distributes over addition."},{"q":"(4,0,0)×(0,3,0)=?","o":["(0,0,12)","(0,0,−12)","(12,0,0)","(0,12,0)"],"a":0,"why":"The right-hand rule gives positive z."},{"q":"(0,4,0)×(0,0,2)=?","o":["(−8,0,0)","(8,0,0)","(0,8,0)","(0,0,8)"],"a":1,"why":"j×k=i."},{"q":"Parallelogram area with perpendicular sides 4 and 4?","o":["8","17","16","8"],"a":2,"why":"Magnitude of cross product is product of perpendicular lengths."},{"q":"Triangle area with perpendicular sides 4 and 6?","o":["24","4","13","12"],"a":3,"why":"Half the parallelogram area."},{"q":"Torque magnitude for perpendicular lever arm 4 m and force 5 N?","o":["20","9","21","0"],"a":0,"why":"Torque magnitude is rF sin 90°."},{"q":"For nonparallel A and B, A×B is directed how?","o":["Along A","Along B","Perpendicular to both","Along A+B"],"a":2,"why":"The cross product is orthogonal to both inputs."},{"q":"(5,0,0)×(0,3,0)=?","o":["(0,0,−15)","(15,0,0)","(0,0,15)","(0,15,0)"],"a":2,"why":"The right-hand rule gives positive z."},{"q":"(0,5,0)×(0,0,2)=?","o":["(−10,0,0)","(0,10,0)","(0,0,10)","(10,0,0)"],"a":3,"why":"j×k=i."},{"q":"Parallelogram area with perpendicular sides 5 and 4?","o":["20","10","21","9"],"a":0,"why":"Magnitude of cross product is product of perpendicular lengths."},{"q":"Triangle area with perpendicular sides 5 and 6?","o":["30","15","5","16"],"a":1,"why":"Half the parallelogram area."},{"q":"Torque magnitude for perpendicular lever arm 5 m and force 5 N?","o":["10","26","25","0"],"a":2,"why":"Torque magnitude is rF sin 90°."},{"q":"(5,1,0)×(10,2,0)=?","o":["(0,0,5)","(5,1,0)","(0,0,−5)","(0,0,0)"],"a":3,"why":"Parallel vectors have zero cross product."},{"q":"(6,0,0)×(0,3,0)=?","o":["(0,0,18)","(0,0,−18)","(18,0,0)","(0,18,0)"],"a":0,"why":"The right-hand rule gives positive z."},{"q":"(0,6,0)×(0,0,2)=?","o":["(−12,0,0)","(12,0,0)","(0,12,0)","(0,0,12)"],"a":1,"why":"j×k=i."},{"q":"Parallelogram area with perpendicular sides 6 and 4?","o":["12","25","24","10"],"a":2,"why":"Magnitude of cross product is product of perpendicular lengths."},{"q":"Triangle area with perpendicular sides 6 and 6?","o":["36","6","19","18"],"a":3,"why":"Half the parallelogram area."},{"q":"Torque magnitude for perpendicular lever arm 6 m and force 5 N?","o":["30","11","31","0"],"a":0,"why":"Torque magnitude is rF sin 90°."},{"q":"(6,1,0)×(12,2,0)=?","o":["(0,0,6)","(0,0,0)","(6,1,0)","(0,0,−6)"],"a":1,"why":"Parallel vectors have zero cross product."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Cross product and right-hand rule','Parallelogram area','Triangle area','Torque','Distributive law'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();fields=[['Ax',3],['Ay',0],['Az',0],['Bx',0],['By',2],['Bz',0],['Cx',1],['Cy',-2],['Cz',1]].map(([name,v],j)=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=v;l.append(i);root.append(l);if(Number(mode.value)!==4&&j>=6)l.hidden=true;return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const m=Number(mode.value),v=fields.map(i=>Number(i.value));if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isFinite(z)&&Math.abs(z)<=100)){line('Enter finite coordinates within ±100.');return}const A=v.slice(0,3),B=v.slice(3,6),C=v.slice(6),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((s,z,i)=>s+z*b[i],0),norm=a=>Math.hypot(...a),add=(a,b)=>a.map((z,i)=>z+b[i]),fmt=z=>Number(z.toPrecision(9)).toString(),vec=a=>'('+a.map(fmt).join(', ')+')',R=cross(A,B),nr=norm(R),na=norm(A),nb=norm(B);line('Step 1: A='+vec(A)+'; B='+vec(B));line('Step 2: determinant components: ('+A[1]+'×'+B[2]+' − '+A[2]+'×'+B[1]+', '+A[2]+'×'+B[0]+' − '+A[0]+'×'+B[2]+', '+A[0]+'×'+B[1]+' − '+A[1]+'×'+B[0]+')');line('A×B='+vec(R)+'; magnitude='+fmt(nr));line('Step 3: orthogonality checks A·R='+fmt(dot(A,R))+'; B·R='+fmt(dot(B,R)));line('B×A='+vec(cross(B,A))+'; anticommutative residual='+fmt(norm(add(R,cross(B,A)))));if(na&&nb){const theta=Math.atan2(nr,dot(A,B));line('Angle='+fmt(theta*180/Math.PI)+'°; geometric magnitude='+fmt(na*nb*Math.sin(theta)));line(nr<=1e-10*na*nb?'Parallel or antiparallel within tolerance.':'Right-hand rule: curl from A toward B; thumb points along R.')}else line('Angle undefined for zero vector.');line('Parallelogram area='+fmt(nr)+'; triangle area='+fmt(nr/2));if(m===3)line('Torque='+vec(R)+' N·m; magnitude='+fmt(nr)+' N·m (A is lever arm in metres, B force in newtons).');if(m===4){const lhs=cross(A,add(B,C)),rhs=add(R,cross(A,C));line('A×(B+C)='+vec(lhs)+'; A×B+A×C='+vec(rhs)+'; residual='+fmt(norm(lhs.map((z,i)=>z-rhs[i]))))}const project=a=>[a[0]-.5*a[2],a[1]+.5*a[2]],scale=65/Math.max(1,...[A,B,R,add(A,B)].flatMap(a=>project(a).map(Math.abs))),xy=a=>{const p=project(a);return [160+scale*p[0],90-scale*p[1]]},ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label','Cross product oblique vector diagram');function el(tag,attrs,txt){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));if(txt)z.textContent=txt;svg.append(z)}const O=[0,0,0];if(m===1||m===2){el('polygon',{points:(m===1?[O,A,add(A,B),B]:[O,A,B]).map(a=>xy(a).join(',')).join(' '),fill:'#60a5fa','fill-opacity':.2,stroke:'#94a3b8'})}function arrow(a,color,label){const [x,y]=xy(a),dx=x-160,dy=y-90,l=Math.hypot(dx,dy);el('line',{x1:160,y1:90,x2:x,y2:y,stroke:color,'stroke-width':2});if(l){const u=dx/l,w=dy/l;el('polyline',{points:(x-8*u+4*w)+','+(y-8*w-4*u)+' '+x+','+y+' '+(x-8*u-4*w)+','+(y-8*w+4*u),fill:'none',stroke:color})}el('text',{x:x+5,y:y-5,fill:color,'font-size':11},label)}el('line',{x1:15,x2:305,y1:90,y2:90,stroke:'#94a3b8'});el('line',{x1:160,x2:160,y1:10,y2:170,stroke:'#94a3b8'});arrow(A,'#2563eb','A');arrow(B,'#16a34a','B');arrow(R,'#dc2626','A×B');out.append(svg);line('Oblique 3D projection; apparent angles on screen need not equal spatial angles.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12VectorCross={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
