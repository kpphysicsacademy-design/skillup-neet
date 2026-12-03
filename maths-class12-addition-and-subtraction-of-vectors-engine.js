/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-addition-and-subtraction-of-vectors","title":"Addition and Subtraction of Vectors","chapter":"Vector Algebra","cards":[["Triangle and polygon laws","Place each vector tail at the previous head. The resultant joins the first tail to the final head."],["Parallelogram law","With a common tail, the diagonal represents A+B. Subtraction A−B is addition of −B."],["Component method","Add or subtract corresponding components. Addition is commutative and associative; subtraction generally is neither."]]}];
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
function build(id){if(id!=="class12-addition-and-subtraction-of-vectors")throw Error('Unknown topic');return [{"q":"(2,2)+(1,3)=?","o":["(3,5)","(1,5)","(3,1)","(2,6)"],"a":0,"why":"Add corresponding components."},{"q":"(2,4,2)−(1,2,3)=?","o":["(3,6,5)","(1,2,−1)","(1,2,1)","(2,2,−1)"],"a":1,"why":"Subtract corresponding components."},{"q":"Resultant magnitude of perpendicular vectors of lengths 6 and 8?","o":["14","2","10","8"],"a":2,"why":"Apply Pythagoras."},{"q":"Two opposite vectors have lengths 5 and 2. Resultant magnitude?","o":["7","5","0","3"],"a":3,"why":"Subtract magnitudes."},{"q":"Sum of (2,0), (0,2), (−2,−2)?","o":["(0,0)","(2,2)","(0,2)","(2,0)"],"a":0,"why":"The polygon closes."},{"q":"For A=(2,1), B=(2,0), C=(0,3), find (A+B)+C.","o":["(2,4)","(4,4)","(4,3)","(0,4)"],"a":1,"why":"Addition is associative."},{"q":"(3,2)+(1,3)=?","o":["(2,5)","(4,1)","(4,5)","(3,6)"],"a":2,"why":"Add corresponding components."},{"q":"(3,4,2)−(1,2,3)=?","o":["(4,6,5)","(2,2,1)","(3,2,−1)","(2,2,−1)"],"a":3,"why":"Subtract corresponding components."},{"q":"Resultant magnitude of perpendicular vectors of lengths 9 and 12?","o":["15","21","3","12"],"a":0,"why":"Apply Pythagoras."},{"q":"Two opposite vectors have lengths 6 and 3. Resultant magnitude?","o":["9","3","6","0"],"a":1,"why":"Subtract magnitudes."},{"q":"Sum of (3,0), (0,2), (−3,−2)?","o":["(3,2)","(0,2)","(0,0)","(3,0)"],"a":2,"why":"The polygon closes."},{"q":"For A=(3,1), B=(2,0), C=(0,3), find (A+B)+C.","o":["(3,4)","(5,3)","(1,4)","(5,4)"],"a":3,"why":"Addition is associative."},{"q":"(4,2)+(1,3)=?","o":["(5,5)","(3,5)","(5,1)","(4,6)"],"a":0,"why":"Add corresponding components."},{"q":"(4,4,2)−(1,2,3)=?","o":["(5,6,5)","(3,2,−1)","(3,2,1)","(4,2,−1)"],"a":1,"why":"Subtract corresponding components."},{"q":"Resultant magnitude of perpendicular vectors of lengths 12 and 16?","o":["28","4","20","16"],"a":2,"why":"Apply Pythagoras."},{"q":"Two opposite vectors have lengths 7 and 4. Resultant magnitude?","o":["11","7","0","3"],"a":3,"why":"Subtract magnitudes."},{"q":"Sum of (4,0), (0,2), (−4,−2)?","o":["(0,0)","(4,2)","(0,2)","(4,0)"],"a":0,"why":"The polygon closes."},{"q":"For A=(4,1), B=(2,0), C=(0,3), find (A+B)+C.","o":["(4,4)","(6,4)","(6,3)","(2,4)"],"a":1,"why":"Addition is associative."},{"q":"(5,2)+(1,3)=?","o":["(4,5)","(6,1)","(6,5)","(5,6)"],"a":2,"why":"Add corresponding components."},{"q":"(5,4,2)−(1,2,3)=?","o":["(6,6,5)","(4,2,1)","(5,2,−1)","(4,2,−1)"],"a":3,"why":"Subtract corresponding components."},{"q":"Resultant magnitude of perpendicular vectors of lengths 15 and 20?","o":["25","35","5","20"],"a":0,"why":"Apply Pythagoras."},{"q":"Two opposite vectors have lengths 8 and 5. Resultant magnitude?","o":["13","3","8","0"],"a":1,"why":"Subtract magnitudes."},{"q":"Sum of (5,0), (0,2), (−5,−2)?","o":["(5,2)","(0,2)","(0,0)","(5,0)"],"a":2,"why":"The polygon closes."},{"q":"For A=(5,1), B=(2,0), C=(0,3), find (A+B)+C.","o":["(5,4)","(7,3)","(3,4)","(7,4)"],"a":3,"why":"Addition is associative."},{"q":"(6,2)+(1,3)=?","o":["(7,5)","(5,5)","(7,1)","(6,6)"],"a":0,"why":"Add corresponding components."},{"q":"(6,4,2)−(1,2,3)=?","o":["(7,6,5)","(5,2,−1)","(5,2,1)","(6,2,−1)"],"a":1,"why":"Subtract corresponding components."},{"q":"Resultant magnitude of perpendicular vectors of lengths 18 and 24?","o":["42","6","30","24"],"a":2,"why":"Apply Pythagoras."},{"q":"Two opposite vectors have lengths 9 and 6. Resultant magnitude?","o":["15","9","0","3"],"a":3,"why":"Subtract magnitudes."},{"q":"Sum of (6,0), (0,2), (−6,−2)?","o":["(0,0)","(6,2)","(0,2)","(6,0)"],"a":0,"why":"The polygon closes."},{"q":"For A=(6,1), B=(2,0), C=(0,3), find (A+B)+C.","o":["(6,4)","(8,4)","(8,3)","(4,4)"],"a":1,"why":"Addition is associative."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Triangle law (2D)','Parallelogram law (2D)','Polygon law (2D)','Subtraction (2D)','Addition (3D)','Subtraction (3D)'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const m=Number(mode.value);fields=(m>=4?[['Ax',3],['Ay',1],['Az',2],['Bx',-1],['By',2],['Bz',1]]:m===2?[['Ax',3],['Ay',1],['Bx',-1],['By',2],['Cx',1],['Cy',-2]]:[['Ax',3],['Ay',1],['Bx',-1],['By',2]]).map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=v;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const m=Number(mode.value),v=fields.map(i=>Number(i.value));if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isFinite(z)&&Math.abs(z)<=100)){line('Enter finite coordinates within ±100.');return}const A=m>=4?v.slice(0,3):[v[0],v[1],0],B=m>=4?v.slice(3):[v[2],v[3],0],C=m===2?[v[4],v[5],0]:[0,0,0],O=[0,0,0],add=(a,b)=>a.map((z,i)=>z+b[i]),neg=a=>a.map(z=>-z),sub=m===3||m===5,T=sub?neg(B):B,S=add(A,T),R=add(S,C),norm=a=>Math.hypot(...a),fmt=z=>Number(z.toPrecision(8)).toString(),vec=a=>'('+a.slice(0,m>=4?3:2).map(fmt).join(', ')+')';line('Step 1: A='+vec(A)+'; B='+vec(B)+(m===2?'; C='+vec(C):''));line('Step 2: '+(sub?'A−B=A+(−B)':'Add corresponding components')+'; resultant='+vec(R));line('Step 3: magnitude=√('+R.map(z=>'('+fmt(z)+')²').join('+')+')='+fmt(norm(R)));if(norm(R)){if(m>=4)line('Direction cosines='+vec(R.map(z=>z/norm(R))));else line('Direction from +x axis='+fmt(Math.atan2(R[1],R[0])*180/Math.PI)+'°')}else line('Zero resultant: direction undefined.');line('Commutative addition B+A='+vec(add(B,A))+'; associative A+(B+C)='+vec(add(A,add(B,C))));const project=a=>m>=4?[a[0]-.5*a[2],a[1]+.5*a[2]]:[a[0],a[1]],scale=65/Math.max(1,...[O,A,T,S,R,B].flatMap(a=>project(a).map(Math.abs))),xy=a=>{const p=project(a);return [160+scale*p[0],90-scale*p[1]]},ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label','Vector resultant diagram');function el(tag,attrs,txt){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));if(txt)z.textContent=txt;svg.append(z)}function arrow(a,b,color,label,dash){const [x1,y1]=xy(a),[x2,y2]=xy(b),dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy);el('line',{x1,y1,x2,y2,stroke:color,'stroke-width':2,'stroke-dasharray':dash?'4 3':'none'});if(l>0){const u=dx/l,w=dy/l;el('polyline',{points:(x2-8*u+4*w)+','+(y2-8*w-4*u)+' '+x2+','+y2+' '+(x2-8*u-4*w)+','+(y2-8*w+4*u),fill:'none',stroke:color,'stroke-width':2})}el('text',{x:x2+4,y:y2-4,fill:color,'font-size':11},label)}el('line',{x1:15,x2:305,y1:90,y2:90,stroke:'#94a3b8'});el('line',{x1:160,x2:160,y1:10,y2:170,stroke:'#94a3b8'});arrow(O,A,'#2563eb','A');arrow(A,S,'#16a34a',sub?'−B':'B');if(m===1){arrow(O,B,'#16a34a','B');arrow(B,S,'#2563eb','A',true)}if(m===2)arrow(S,R,'#9333ea','C');arrow(O,R,'#dc2626','R');out.append(svg);line(m>=4?'Oblique projection; calculations use full 3D components.':'Head-to-tail diagram; red arrow is resultant.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12VectorAdd={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
