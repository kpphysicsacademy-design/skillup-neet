/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-multiplication-of-a-vector-by-a-scalar","title":"Multiplication of a Vector by a Scalar","chapter":"Vector Algebra","cards":[["Component scaling","Multiply every component by k. The magnitude becomes |k| times the original magnitude."],["Direction and unit vectors","Positive k preserves direction; negative k reverses it. Zero produces the zero vector. Normalize nonzero vectors by dividing by their magnitude."],["Algebraic laws","k(A+B)=kA+kB; (k+l)A=kA+lA; k(lA)=(kl)A. Nonzero scalar multiples are parallel."]]}];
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
function build(id){if(id!=="class12-multiplication-of-a-vector-by-a-scalar")throw Error('Unknown topic');return [{"q":"2(2,−3)=?","o":["(4,−6)","(4,6)","(4,−3)","(2,−6)"],"a":0,"why":"Multiply both components."},{"q":"−2(1,2,−3)=?","o":["(2,4,−6)","(−2,−4,6)","(−2,4,6)","(−2,−4,−6)"],"a":1,"why":"Multiply every component by the negative scalar."},{"q":"If |A|=5, what is |−2A|?","o":["-10","7","10","5"],"a":2,"why":"Magnitude scales by the absolute scalar."},{"q":"What is 0A for any vector A?","o":["A","−A","A/|A|","Zero vector"],"a":3,"why":"All components become zero."},{"q":"For A=(1,2), evaluate 2(3A).","o":["(6,12)","(5,10)","(6,4)","(2,12)"],"a":0,"why":"Multiply scalars first."},{"q":"For A=(1,2), B=(2,1), evaluate 2(A+B).","o":["(2,6)","(6,6)","(6,2)","(7,7)"],"a":1,"why":"Distribute the scalar or add first."},{"q":"3(2,−3)=?","o":["(6,9)","(5,−3)","(6,−9)","(2,−9)"],"a":2,"why":"Multiply both components."},{"q":"−3(1,2,−3)=?","o":["(3,6,−9)","(−3,6,9)","(−3,−6,−9)","(−3,−6,9)"],"a":3,"why":"Multiply every component by the negative scalar."},{"q":"If |A|=5, what is |−3A|?","o":["15","-15","8","5"],"a":0,"why":"Magnitude scales by the absolute scalar."},{"q":"If A is nonzero, what is the direction of −2A?","o":["Same as A","Opposite to A","Perpendicular to A","Undefined"],"a":1,"why":"A negative scalar reverses direction."},{"q":"For A=(1,2), evaluate 3(3A).","o":["(6,12)","(9,6)","(9,18)","(3,18)"],"a":2,"why":"Multiply scalars first."},{"q":"For A=(1,2), B=(2,1), evaluate 3(A+B).","o":["(3,9)","(9,3)","(10,10)","(9,9)"],"a":3,"why":"Distribute the scalar or add first."},{"q":"4(2,−3)=?","o":["(8,−12)","(8,12)","(6,−3)","(2,−12)"],"a":0,"why":"Multiply both components."},{"q":"−4(1,2,−3)=?","o":["(4,8,−12)","(−4,−8,12)","(−4,8,12)","(−4,−8,−12)"],"a":1,"why":"Multiply every component by the negative scalar."},{"q":"If |A|=5, what is |−4A|?","o":["-20","9","20","5"],"a":2,"why":"Magnitude scales by the absolute scalar."},{"q":"If A=(4,0), what is its unit vector?","o":["(0,1)","(−1,0)","(0,0)","(1,0)"],"a":3,"why":"Divide by the positive magnitude."},{"q":"For A=(1,2), evaluate 4(3A).","o":["(12,24)","(7,14)","(12,8)","(4,24)"],"a":0,"why":"Multiply scalars first."},{"q":"For A=(1,2), B=(2,1), evaluate 4(A+B).","o":["(4,12)","(12,12)","(12,4)","(13,13)"],"a":1,"why":"Distribute the scalar or add first."},{"q":"5(2,−3)=?","o":["(10,15)","(7,−3)","(10,−15)","(2,−15)"],"a":2,"why":"Multiply both components."},{"q":"−5(1,2,−3)=?","o":["(5,10,−15)","(−5,10,15)","(−5,−10,−15)","(−5,−10,15)"],"a":3,"why":"Multiply every component by the negative scalar."},{"q":"If |A|=5, what is |−5A|?","o":["25","-25","10","5"],"a":0,"why":"Magnitude scales by the absolute scalar."},{"q":"If A=(5,0), what is its unit vector?","o":["(0,1)","(1,0)","(−1,0)","(0,0)"],"a":1,"why":"Divide by the positive magnitude."},{"q":"For A=(1,2), evaluate 5(3A).","o":["(8,16)","(15,10)","(15,30)","(5,30)"],"a":2,"why":"Multiply scalars first."},{"q":"For A=(1,2), B=(2,1), evaluate 5(A+B).","o":["(5,15)","(15,5)","(16,16)","(15,15)"],"a":3,"why":"Distribute the scalar or add first."},{"q":"6(2,−3)=?","o":["(12,−18)","(12,18)","(8,−3)","(2,−18)"],"a":0,"why":"Multiply both components."},{"q":"−6(1,2,−3)=?","o":["(6,12,−18)","(−6,−12,18)","(−6,12,18)","(−6,−12,−18)"],"a":1,"why":"Multiply every component by the negative scalar."},{"q":"If |A|=5, what is |−6A|?","o":["-30","11","30","5"],"a":2,"why":"Magnitude scales by the absolute scalar."},{"q":"If A=(6,0), what is its unit vector?","o":["(0,1)","(−1,0)","(0,0)","(1,0)"],"a":3,"why":"Divide by the positive magnitude."},{"q":"For A=(1,2), evaluate 6(3A).","o":["(18,36)","(9,18)","(18,12)","(6,36)"],"a":0,"why":"Multiply scalars first."},{"q":"For A=(1,2), B=(2,1), evaluate 6(A+B).","o":["(6,18)","(18,18)","(18,6)","(19,19)"],"a":1,"why":"Distribute the scalar or add first."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['2D scaling','3D scaling','Unit vector','Distributive law','Associative law'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const m=Number(mode.value);fields=[['Ax',3],['Ay',2],['Az',m===1?1:0],['Scalar k',-2],['Scalar l',3],['Bx',1],['By',-1],['Bz',0]].map(([name,v],j)=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=v;l.append(i);root.append(l);if((m===0&&j===2)||(m!==3&&j>=5)||(m!==4&&j===4)||(m===2&&j===3))l.hidden=true;return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const m=Number(mode.value),v=fields.map(i=>Number(i.value));if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isFinite(z)&&Math.abs(z)<=100)){line('Enter finite values within ±100.');return}const A=v.slice(0,3),k=v[3],l=v[4],B=v.slice(5),norm=a=>Math.hypot(...a),mul=(s,a)=>a.map(z=>s*z),add=(a,b)=>a.map((z,i)=>z+b[i]),fmt=z=>Number(z.toPrecision(8)).toString(),vec=a=>'('+a.slice(0,m===0?2:3).map(fmt).join(', ')+')',n=norm(A);if(m===2&&!n){line('Zero vector cannot be normalized.');return}const R=m===2?mul(1/n,A):m===3?mul(k,add(A,B)):m===4?mul(k*l,A):mul(k,A);line('Step 1: A='+vec(A)+'; |A|='+fmt(n));line('Step 2: '+(m===2?'Divide by |A|':m===3?'k(A+B) = kA+kB':m===4?'k(lA) = (kl)A':'Multiply each component by '+k));line('Step 3: result='+vec(R)+'; magnitude='+fmt(norm(R)));if(m===3||m===4){const other=m===3?add(mul(k,A),mul(k,B)):mul(k,mul(l,A));line('Other side='+vec(other)+'; difference magnitude='+fmt(norm(R.map((z,i)=>z-other[i]))))}else{const s=m===2?1/n:k;line('Expected magnitude='+fmt(Math.abs(s)*n)+'; '+(!n||!s?'zero vector: direction undefined':s>0?'same direction':'opposite direction'))}const project=a=>[a[0]-.5*a[2],a[1]+.5*a[2]],scale=65/Math.max(1,...[A,R].flatMap(a=>project(a).map(Math.abs))),xy=a=>{const p=project(a);return [160+scale*p[0],90-scale*p[1]]},ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label','Original and scaled vector');function el(tag,attrs,txt){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));if(txt)z.textContent=txt;svg.append(z)}function arrow(a,color,label){const [x,y]=xy(a),dx=x-160,dy=y-90,d=Math.hypot(dx,dy);el('line',{x1:160,y1:90,x2:x,y2:y,stroke:color,'stroke-width':2});if(d){const u=dx/d,w=dy/d;el('polyline',{points:(x-8*u+4*w)+','+(y-8*w-4*u)+' '+x+','+y+' '+(x-8*u-4*w)+','+(y-8*w+4*u),fill:'none',stroke:color})}el('text',{x:x+4,y:y-4,fill:color,'font-size':11},label)}el('line',{x1:15,x2:305,y1:90,y2:90,stroke:'#94a3b8'});el('line',{x1:160,x2:160,y1:10,y2:170,stroke:'#94a3b8'});arrow(A,'#2563eb','A');arrow(R,'#dc2626','R');out.append(svg);line('Blue: original; red: result. 3D coordinates use oblique projection.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12VectorScale={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
