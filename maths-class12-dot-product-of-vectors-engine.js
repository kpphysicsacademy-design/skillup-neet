/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-dot-product-of-vectors","title":"Dot Product of Vectors","chapter":"Vector Algebra","cards":[["Scalar product","A·B=AxBx+AyBy+AzBz=|A||B|cos θ. For nonzero vectors, a zero dot product means perpendicularity."],["Projections","Scalar projection of A on nonzero B is A·B/|B|. Vector projection is (A·B/|B|²)B."],["Properties and work","A·B=B·A and A·(B+C)=A·B+A·C. Work by constant force is F·d, measured in joules."]]}];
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
function build(id){if(id!=="class12-dot-product-of-vectors")throw Error('Unknown topic');return [{"q":"(2,2)·(3,1)=?","o":["8","4","7","10"],"a":0,"why":"Multiply corresponding components and sum."},{"q":"(2,1,2)·(2,3,−1)=?","o":["9","5","3","7"],"a":1,"why":"Sum the three component products."},{"q":"Which vector is perpendicular to (2,1)?","o":["(1,2)","(2,1)","(1,−2)","(0,1)"],"a":2,"why":"The dot product is n−n=0."},{"q":"Vector projection of (3,4) on (2,0)?","o":["(0,4)","(6,0)","(3,4)","(3,0)"],"a":3,"why":"Multiply B by (A·B)/|B|²=6/4."},{"q":"Force (2,2) N moves an object by (3,0) m. Work?","o":["6","2","8","12"],"a":0,"why":"Work is force dot displacement."},{"q":"Vectors of lengths 2 and 4 make angle 60°. Dot product?","o":["8","4","0","-4"],"a":1,"why":"cos 60°=1/2."},{"q":"(3,2)·(3,1)=?","o":["7","8","11","13"],"a":2,"why":"Multiply corresponding components and sum."},{"q":"(3,1,2)·(2,3,−1)=?","o":["11","5","9","7"],"a":3,"why":"Sum the three component products."},{"q":"Which vector is perpendicular to (3,1)?","o":["(1,−3)","(1,3)","(3,1)","(0,1)"],"a":0,"why":"The dot product is n−n=0."},{"q":"Which identity expresses distributivity?","o":["A·(B+C)=A·B+A·C","A·B=A+B","A·B=|A|+|B|","A·(B+C)=A·B−A·C"],"a":0,"why":"Dot product distributes over vector addition."},{"q":"Force (3,2) N moves an object by (3,0) m. Work?","o":["3","11","9","15"],"a":2,"why":"Work is force dot displacement."},{"q":"Vectors of lengths 3 and 4 make angle 60°. Dot product?","o":["12","0","-6","6"],"a":3,"why":"cos 60°=1/2."},{"q":"(4,2)·(3,1)=?","o":["14","10","9","16"],"a":0,"why":"Multiply corresponding components and sum."},{"q":"(4,1,2)·(2,3,−1)=?","o":["13","9","7","11"],"a":1,"why":"Sum the three component products."},{"q":"Which vector is perpendicular to (4,1)?","o":["(1,4)","(4,1)","(1,−4)","(0,1)"],"a":2,"why":"The dot product is n−n=0."},{"q":"Which identity expresses commutativity?","o":["A·B=−B·A","A·B=B·A","A·B=A×B","A·B=|A|"],"a":1,"why":"The component products are commutative."},{"q":"Force (4,2) N moves an object by (3,0) m. Work?","o":["12","4","14","18"],"a":0,"why":"Work is force dot displacement."},{"q":"Vectors of lengths 4 and 4 make angle 60°. Dot product?","o":["16","8","0","-8"],"a":1,"why":"cos 60°=1/2."},{"q":"(5,2)·(3,1)=?","o":["13","10","17","19"],"a":2,"why":"Multiply corresponding components and sum."},{"q":"(5,1,2)·(2,3,−1)=?","o":["15","9","13","11"],"a":3,"why":"Sum the three component products."},{"q":"Which vector is perpendicular to (5,1)?","o":["(1,−5)","(1,5)","(5,1)","(0,1)"],"a":0,"why":"The dot product is n−n=0."},{"q":"Scalar projection of (5,3) on (2,0)?","o":["10","5","3","8"],"a":1,"why":"Divide the dot product by 2."},{"q":"Force (5,2) N moves an object by (3,0) m. Work?","o":["5","17","15","21"],"a":2,"why":"Work is force dot displacement."},{"q":"Vectors of lengths 5 and 4 make angle 60°. Dot product?","o":["20","0","-10","10"],"a":3,"why":"cos 60°=1/2."},{"q":"(6,2)·(3,1)=?","o":["20","16","11","22"],"a":0,"why":"Multiply corresponding components and sum."},{"q":"(6,1,2)·(2,3,−1)=?","o":["17","13","11","15"],"a":1,"why":"Sum the three component products."},{"q":"Which vector is perpendicular to (6,1)?","o":["(1,6)","(6,1)","(1,−6)","(0,1)"],"a":2,"why":"The dot product is n−n=0."},{"q":"Scalar projection of (6,3) on (2,0)?","o":["12","3","9","6"],"a":3,"why":"Divide the dot product by 2."},{"q":"Force (6,2) N moves an object by (3,0) m. Work?","o":["18","6","20","24"],"a":0,"why":"Work is force dot displacement."},{"q":"Vectors of lengths 6 and 4 make angle 60°. Dot product?","o":["24","12","0","-12"],"a":1,"why":"cos 60°=1/2."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['2D dot product','3D dot product','Projection','Work done','Distributive law'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const m=Number(mode.value);fields=[['Ax',3],['Ay',4],['Az',m===0?0:2],['Bx',2],['By',1],['Bz',0],['Cx',1],['Cy',-2],['Cz',1]].map(([name,v],j)=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=v;l.append(i);root.append(l);if((m===0&&(j===2||j===5))||(m!==4&&j>=6))l.hidden=true;return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const m=Number(mode.value),v=fields.map(i=>Number(i.value));if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isFinite(z)&&Math.abs(z)<=100)){line('Enter finite coordinates within ±100.');return}const A=v.slice(0,3),B=v.slice(3,6),C=v.slice(6),dot=(a,b)=>a.reduce((s,z,i)=>s+z*b[i],0),norm=a=>Math.hypot(...a),fmt=z=>Number(z.toPrecision(9)).toString(),vec=a=>'('+a.slice(0,m===0?2:3).map(fmt).join(', ')+')',d=dot(A,B),na=norm(A),nb=norm(B),P=nb?B.map(z=>z*d/(nb*nb)):null;line('Step 1: A='+vec(A)+'; B='+vec(B));line('Step 2: A·B='+A.map((z,i)=>'('+z+')×('+B[i]+')').join(' + ')+' = '+fmt(d));line('Magnitudes: '+fmt(na)+', '+fmt(nb));if(na&&nb){const theta=Math.acos(Math.max(-1,Math.min(1,d/(na*nb))));line('Step 3: angle='+fmt(theta*180/Math.PI)+'°; geometric check='+fmt(na*nb*Math.cos(theta)));line('Perpendicular: '+(Math.abs(d)<=1e-10*na*nb?'yes':'no'))}else line('Angle undefined for zero vector.');line('Commutative check B·A='+fmt(dot(B,A)));if(P){line('Scalar projection of A on B='+fmt(d/nb));line('Vector projection='+vec(P));line('Projection residual dot B='+fmt(dot(A.map((z,i)=>z-P[i]),B)))}else line('Projection onto zero vector is undefined.');if(m===3)line('Work='+fmt(d)+' J (A in newtons, B in metres).');if(m===4){const lhs=dot(A,B.map((z,i)=>z+C[i])),rhs=d+dot(A,C);line('A·(B+C)='+fmt(lhs)+'; A·B+A·C='+fmt(rhs)+'; residual='+fmt(lhs-rhs))}const project=a=>[a[0]-.5*a[2],a[1]+.5*a[2]],scale=65/Math.max(1,...[A,B,P||[0,0,0]].flatMap(a=>project(a).map(Math.abs))),xy=a=>{const p=project(a);return [160+scale*p[0],90-scale*p[1]]},ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label','Dot product vector and projection diagram');function el(tag,attrs,txt){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));if(txt)z.textContent=txt;svg.append(z)}function arrow(a,color,label){const [x,y]=xy(a),dx=x-160,dy=y-90,l=Math.hypot(dx,dy);el('line',{x1:160,y1:90,x2:x,y2:y,stroke:color,'stroke-width':2});if(l){const u=dx/l,w=dy/l;el('polyline',{points:(x-8*u+4*w)+','+(y-8*w-4*u)+' '+x+','+y+' '+(x-8*u-4*w)+','+(y-8*w+4*u),fill:'none',stroke:color})}el('text',{x:x+5,y:y-5,fill:color,'font-size':11},label)}el('line',{x1:15,x2:305,y1:90,y2:90,stroke:'#94a3b8'});el('line',{x1:160,x2:160,y1:10,y2:170,stroke:'#94a3b8'});arrow(A,'#2563eb','A');arrow(B,'#16a34a','B');if(P){arrow(P,'#dc2626','Projection');const [x1,y1]=xy(A),[x2,y2]=xy(P);el('line',{x1,y1,x2,y2,stroke:'#64748b','stroke-dasharray':'4 3'})}out.append(svg);line(m===0?'2D diagram.':'Oblique projection; calculations use full 3D coordinates.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12VectorDot={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
