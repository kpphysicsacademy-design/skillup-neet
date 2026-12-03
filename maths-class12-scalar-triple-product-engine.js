/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-scalar-triple-product","title":"Scalar Triple Product","chapter":"Vector Algebra","cards":[["Scalar triple product","[A B C]=A·(B×C), the determinant with rows A, B, C. It is a signed scalar."],["Permutation and coplanarity","Cyclic permutations preserve the value; swapping two vectors reverses its sign. A zero determinant means the vectors are linearly dependent and coplanar."],["Volumes","The parallelepiped volume is |[A B C]|. The tetrahedron with edges A,B,C from one vertex has one sixth of that volume."]]}];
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
function build(id){if(id!=="class12-scalar-triple-product")throw Error('Unknown topic');return [{"q":"[( 2,0,0 ), (0,2,0), (0,0,3)] = ?","o":["12","-12","6","4"],"a":0,"why":"The determinant is the product of diagonal entries."},{"q":"If [A B C]=2, find [B C A].","o":["-2","2","4","0"],"a":1,"why":"Cyclic permutation preserves the determinant."},{"q":"If [A B C]=2, find [B A C].","o":["2","4","-2","0"],"a":2,"why":"Swapping two rows reverses the sign."},{"q":"Parallelepiped volume if [A B C]=−12?","o":["-12","2","6","12"],"a":3,"why":"Volume is the absolute determinant."},{"q":"Tetrahedron volume if [A B C]=12?","o":["2","12","6","4"],"a":0,"why":"Divide absolute determinant by six."},{"q":"A=(2,1,0), B=(0,2,0), C=(1,3,0). Triple product?","o":["2","0","-2","4"],"a":1,"why":"All vectors lie in the xy-plane."},{"q":"[( 3,0,0 ), (0,2,0), (0,0,3)] = ?","o":["-18","9","18","6"],"a":2,"why":"The determinant is the product of diagonal entries."},{"q":"If [A B C]=3, find [B C A].","o":["-3","6","0","3"],"a":3,"why":"Cyclic permutation preserves the determinant."},{"q":"If [A B C]=3, find [B A C].","o":["-3","3","6","0"],"a":0,"why":"Swapping two rows reverses the sign."},{"q":"Parallelepiped volume if [A B C]=−18?","o":["-18","18","3","9"],"a":1,"why":"Volume is the absolute determinant."},{"q":"Tetrahedron volume if [A B C]=18?","o":["18","9","3","6"],"a":2,"why":"Divide absolute determinant by six."},{"q":"A=(3,1,0), B=(0,2,0), C=(1,3,0). Triple product?","o":["3","-3","6","0"],"a":3,"why":"All vectors lie in the xy-plane."},{"q":"[( 4,0,0 ), (0,2,0), (0,0,3)] = ?","o":["24","-24","12","8"],"a":0,"why":"The determinant is the product of diagonal entries."},{"q":"If [A B C]=4, find [B C A].","o":["-4","4","8","0"],"a":1,"why":"Cyclic permutation preserves the determinant."},{"q":"If [A B C]=4, find [B A C].","o":["4","8","-4","0"],"a":2,"why":"Swapping two rows reverses the sign."},{"q":"Parallelepiped volume if [A B C]=−24?","o":["-24","4","12","24"],"a":3,"why":"Volume is the absolute determinant."},{"q":"Tetrahedron volume if [A B C]=24?","o":["4","24","12","8"],"a":0,"why":"Divide absolute determinant by six."},{"q":"A=(4,1,0), B=(0,2,0), C=(1,3,0). Triple product?","o":["4","0","-4","8"],"a":1,"why":"All vectors lie in the xy-plane."},{"q":"[( 5,0,0 ), (0,2,0), (0,0,3)] = ?","o":["-30","15","30","10"],"a":2,"why":"The determinant is the product of diagonal entries."},{"q":"If [A B C]=5, find [B C A].","o":["-5","10","0","5"],"a":3,"why":"Cyclic permutation preserves the determinant."},{"q":"If [A B C]=5, find [B A C].","o":["-5","5","10","0"],"a":0,"why":"Swapping two rows reverses the sign."},{"q":"Parallelepiped volume if [A B C]=−30?","o":["-30","30","5","15"],"a":1,"why":"Volume is the absolute determinant."},{"q":"Tetrahedron volume if [A B C]=30?","o":["30","15","5","10"],"a":2,"why":"Divide absolute determinant by six."},{"q":"A=(5,1,0), B=(0,2,0), C=(1,3,0). Triple product?","o":["5","-5","10","0"],"a":3,"why":"All vectors lie in the xy-plane."},{"q":"[( 6,0,0 ), (0,2,0), (0,0,3)] = ?","o":["36","-36","18","12"],"a":0,"why":"The determinant is the product of diagonal entries."},{"q":"If [A B C]=6, find [B C A].","o":["-6","6","12","0"],"a":1,"why":"Cyclic permutation preserves the determinant."},{"q":"If [A B C]=6, find [B A C].","o":["6","12","-6","0"],"a":2,"why":"Swapping two rows reverses the sign."},{"q":"Parallelepiped volume if [A B C]=−36?","o":["-36","6","18","36"],"a":3,"why":"Volume is the absolute determinant."},{"q":"Tetrahedron volume if [A B C]=36?","o":["6","36","18","12"],"a":0,"why":"Divide absolute determinant by six."},{"q":"A=(6,1,0), B=(0,2,0), C=(1,3,0). Triple product?","o":["6","0","-6","12"],"a":1,"why":"All vectors lie in the xy-plane."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Determinant','Cyclic permutations and sign','Coplanarity','Parallelepiped volume','Tetrahedron volume'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();fields=[['Ax',3],['Ay',0],['Az',0],['Bx',0],['By',2],['Bz',0],['Cx',1],['Cy',1],['Cz',2]].map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=v;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const m=Number(mode.value),v=fields.map(i=>Number(i.value));if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isFinite(z)&&Math.abs(z)<=100)){line('Enter finite coordinates within ±100.');return}const A=v.slice(0,3),B=v.slice(3,6),C=v.slice(6),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((s,z,i)=>s+z*b[i],0),tr=(a,b,c)=>dot(a,cross(b,c)),add=(a,b)=>a.map((z,i)=>z+b[i]),fmt=z=>Number(z.toPrecision(9)).toString(),vec=a=>'('+a.map(fmt).join(', ')+')',R=cross(B,C),D=tr(A,B,C),det=A[0]*B[1]*C[2]+A[1]*B[2]*C[0]+A[2]*B[0]*C[1]-A[2]*B[1]*C[0]-A[1]*B[0]*C[2]-A[0]*B[2]*C[1];line('Step 1: A='+vec(A)+'; B='+vec(B)+'; C='+vec(C));line('Step 2: B×C='+vec(R));line('Step 3: A·(B×C)='+A.map((z,i)=>'('+z+')×('+R[i]+')').join(' + ')+' = '+fmt(D));line('Six-term determinant='+fmt(det)+'; residual='+fmt(D-det));line('Cyclic: [B C A]='+fmt(tr(B,C,A))+'; [C A B]='+fmt(tr(C,A,B))+'; swapped [B A C]='+fmt(tr(B,A,C)));const tolerance=1e-10*Math.hypot(...A)*Math.hypot(...B)*Math.hypot(...C);line(Math.abs(D)<=tolerance?'Coplanar within numerical tolerance.':'Noncoplanar.');line('Parallelepiped volume='+fmt(Math.abs(D))+'; tetrahedron volume='+fmt(Math.abs(D)/6));const O=[0,0,0],AB=add(A,B),AC=add(A,C),BC=add(B,C),ABC=add(AB,C),pts=[O,A,B,C,AB,AC,BC,ABC],project=a=>[a[0]-.5*a[2],a[1]+.5*a[2]],scale=65/Math.max(1,...pts.flatMap(a=>project(a).map(Math.abs))),xy=a=>{const p=project(a);return [160+scale*p[0],90-scale*p[1]]},ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label','Spatial volume diagram');function el(tag,attrs,txt){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));if(txt)z.textContent=txt;svg.append(z)}function edge(a,b,color,dash){const [x1,y1]=xy(a),[x2,y2]=xy(b);el('line',{x1,y1,x2,y2,stroke:color,'stroke-width':2,'stroke-dasharray':dash?'4 3':'none'})}function face(p){el('polygon',{points:p.map(a=>xy(a).join(',')).join(' '),fill:'#60a5fa','fill-opacity':.12,stroke:'#94a3b8'})}if(m===4){face([O,A,B]);face([A,B,C]);edge(A,C,'#64748b');edge(B,C,'#64748b')}else{face([O,A,AB,B]);face([O,B,BC,C]);face([C,AC,ABC,BC]);[[A,AB],[A,AC],[B,AB],[B,BC],[C,AC],[C,BC],[AB,ABC],[AC,ABC],[BC,ABC]].forEach(([a,b])=>edge(a,b,'#64748b',true))}[[A,'#2563eb','A'],[B,'#16a34a','B'],[C,'#dc2626','C']].forEach(([a,color,label])=>{edge(O,a,color);const [x,y]=xy(a),dx=x-160,dy=y-90,l=Math.hypot(dx,dy);if(l){const u=dx/l,w=dy/l;el('polyline',{points:(x-8*u+4*w)+','+(y-8*w-4*u)+' '+x+','+y+' '+(x-8*u-4*w)+','+(y-8*w+4*u),fill:'none',stroke:color})}el('text',{x:x+5,y:y-5,fill:color,'font-size':11},label)});out.append(svg);line('Oblique spatial projection; volume uses full 3D coordinates.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12Triple={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
