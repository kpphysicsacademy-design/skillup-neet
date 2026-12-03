/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-introduction-to-vectors-and-scalars","title":"Introduction to Vectors and Scalars","chapter":"Vector Algebra","cards":[["Scalars and vectors","Scalars have magnitude only; vectors have magnitude and direction. The zero vector has no unique direction."],["Components and magnitude","For a=(x,y,z), |a|=√(x²+y²+z²). The position vector of P is OP; AB=B−A."],["Unit and parallel vectors","For nonzero a, a/|a| is a unit vector. Equal vectors have identical components; negative vectors have opposite components. Nonzero parallel vectors are scalar multiples."]]}];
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
function build(id){if(id!=="class12-introduction-to-vectors-and-scalars")throw Error('Unknown topic');return [{"q":"Magnitude of (6,8)?","o":["10","6","8","14"],"a":0,"why":"Use the Pythagorean formula."},{"q":"Which is a scalar?","o":["Mass","Velocity","Displacement","Force"],"a":0,"why":"Mass has magnitude only."},{"q":"Unit vector along (2,0,0)?","o":["(0,1,0)","(−1,0,0)","(1,0,0)","(0,0,0)"],"a":2,"why":"Divide by magnitude n."},{"q":"Negative of (2,2,−1)?","o":["(2,−2,1)","(−2,2,−1)","(2,2,−1)","(−2,−2,1)"],"a":3,"why":"Negate every component."},{"q":"Which nonzero vector is parallel to (2,1,0)?","o":["(4,2,0)","(4,1,0)","(2,1,1)","(0,1,0)"],"a":0,"why":"The correct vector is twice the given vector."},{"q":"For A(1,2,3) and B(3,2,3), what is AB?","o":["(3,0,0)","(2,0,0)","(−2,0,0)","(2,2,3)"],"a":1,"why":"Subtract A from B."},{"q":"Magnitude of (9,12)?","o":["9","12","15","21"],"a":2,"why":"Use the Pythagorean formula."},{"q":"Which is a vector?","o":["Time","Acceleration","Temperature","Energy"],"a":1,"why":"Acceleration has direction."},{"q":"Unit vector along (3,0,0)?","o":["(1,0,0)","(0,1,0)","(−1,0,0)","(0,0,0)"],"a":0,"why":"Divide by magnitude n."},{"q":"Negative of (3,2,−1)?","o":["(3,−2,1)","(−3,−2,1)","(−3,2,−1)","(3,2,−1)"],"a":1,"why":"Negate every component."},{"q":"Which nonzero vector is parallel to (3,1,0)?","o":["(6,1,0)","(3,1,1)","(6,2,0)","(0,1,0)"],"a":2,"why":"The correct vector is twice the given vector."},{"q":"For A(1,2,3) and B(4,2,3), what is AB?","o":["(4,0,0)","(−3,0,0)","(3,2,3)","(3,0,0)"],"a":3,"why":"Subtract A from B."},{"q":"Magnitude of (12,16)?","o":["20","12","16","28"],"a":0,"why":"Use the Pythagorean formula."},{"q":"Magnitude of the zero vector?","o":["1","Undefined","0","−1"],"a":2,"why":"All components vanish."},{"q":"Unit vector along (4,0,0)?","o":["(0,1,0)","(−1,0,0)","(1,0,0)","(0,0,0)"],"a":2,"why":"Divide by magnitude n."},{"q":"Negative of (4,2,−1)?","o":["(4,−2,1)","(−4,2,−1)","(4,2,−1)","(−4,−2,1)"],"a":3,"why":"Negate every component."},{"q":"Which nonzero vector is parallel to (4,1,0)?","o":["(8,2,0)","(8,1,0)","(4,1,1)","(0,1,0)"],"a":0,"why":"The correct vector is twice the given vector."},{"q":"For A(1,2,3) and B(5,2,3), what is AB?","o":["(5,0,0)","(4,0,0)","(−4,0,0)","(4,2,3)"],"a":1,"why":"Subtract A from B."},{"q":"Magnitude of (15,20)?","o":["15","20","25","35"],"a":2,"why":"Use the Pythagorean formula."},{"q":"When are two vectors equal?","o":["Equal magnitude only","Same origin only","Opposite directions","Identical components"],"a":3,"why":"Both magnitude and direction must agree."},{"q":"Unit vector along (5,0,0)?","o":["(1,0,0)","(0,1,0)","(−1,0,0)","(0,0,0)"],"a":0,"why":"Divide by magnitude n."},{"q":"Negative of (5,2,−1)?","o":["(5,−2,1)","(−5,−2,1)","(−5,2,−1)","(5,2,−1)"],"a":1,"why":"Negate every component."},{"q":"Which nonzero vector is parallel to (5,1,0)?","o":["(10,1,0)","(5,1,1)","(10,2,0)","(0,1,0)"],"a":2,"why":"The correct vector is twice the given vector."},{"q":"For A(1,2,3) and B(6,2,3), what is AB?","o":["(6,0,0)","(−5,0,0)","(5,2,3)","(5,0,0)"],"a":3,"why":"Subtract A from B."},{"q":"Magnitude of (18,24)?","o":["30","18","24","42"],"a":0,"why":"Use the Pythagorean formula."},{"q":"Three points are collinear when their displacement vectors are what?","o":["Linearly dependent","Always perpendicular","Always unit vectors","Always equal"],"a":0,"why":"Their displacement vectors lie on one line."},{"q":"Unit vector along (6,0,0)?","o":["(0,1,0)","(−1,0,0)","(1,0,0)","(0,0,0)"],"a":2,"why":"Divide by magnitude n."},{"q":"Negative of (6,2,−1)?","o":["(6,−2,1)","(−6,2,−1)","(6,2,−1)","(−6,−2,1)"],"a":3,"why":"Negate every component."},{"q":"Which nonzero vector is parallel to (6,1,0)?","o":["(12,2,0)","(12,1,0)","(6,1,1)","(0,1,0)"],"a":0,"why":"The correct vector is twice the given vector."},{"q":"For A(1,2,3) and B(7,2,3), what is AB?","o":["(7,0,0)","(6,0,0)","(−6,0,0)","(6,2,3)"],"a":1,"why":"Subtract A from B."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['2D components','3D components (isometric projection)','Position and displacement vectors'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const m=Number(mode.value);fields=(m===0?[['Ax',3],['Ay',4],['Bx',-2],['By',1]]:[['Ax',3],['Ay',4],['Az',2],['Bx',-2],['By',1],['Bz',3]]).map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=v;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const m=Number(mode.value),v=fields.map(i=>Number(i.value));if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isFinite(z)&&Math.abs(z)<=100)){line('Enter finite coordinates within ±100.');return}const A=m===0?[v[0],v[1],0]:v.slice(0,3),B=m===0?[v[2],v[3],0]:v.slice(3),D=B.map((z,i)=>z-A[i]),norm=a=>Math.hypot(...a),fmt=z=>Number(z.toPrecision(8)).toString(),vec=a=>'('+a.slice(0,m===0?2:3).map(fmt).join(', ')+')',na=norm(A),nb=norm(B),cross=[A[1]*B[2]-A[2]*B[1],A[2]*B[0]-A[0]*B[2],A[0]*B[1]-A[1]*B[0]],dot=A.reduce((s,z,i)=>s+z*B[i],0);line('Step 1: A='+vec(A)+'; B='+vec(B));line('Step 2: |A|=√('+A.map(z=>'('+z+')²').join('+')+')='+fmt(na)+'; |B|='+fmt(nb));line('Step 3: unit A = '+(na?vec(A.map(z=>z/na)):'undefined (zero vector)')+'; negative A='+vec(A.map(z=>-z)));line('Displacement AB=B−A='+vec(D)+'; magnitude='+fmt(norm(D)));line('Equal: '+(A.every((z,i)=>z===B[i])?'yes':'no')+'; negatives: '+(A.every((z,i)=>z===-B[i])?'yes':'no'));line('Parallel: '+(!na||!nb?'direction undefined for zero vector':norm(cross)<=1e-10*na*nb?'yes':'no'));if(na&&nb)line('Angle between vectors='+fmt(Math.acos(Math.max(-1,Math.min(1,dot/(na*nb))))*180/Math.PI)+'°');if(m===0&&na)line('Direction of A from positive x-axis='+fmt(Math.atan2(A[1],A[0])*180/Math.PI)+'°');const project=a=>m===0?[a[0],a[1]]:[a[0]-.5*a[2],a[1]+.5*a[2]],O=[0,0,0],all=[O,A,B,...[[1,0,0],[0,1,0],[0,0,1]]],scale=65/Math.max(1,...all.flatMap(a=>project(a).map(Math.abs))),xy=a=>{const p=project(a);return [160+scale*p[0],90-scale*p[1]]},ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label','Vector diagram');function el(tag,attrs,txt){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));if(txt)z.textContent=txt;svg.append(z)}function arrow(a,b,color,label){const [x1,y1]=xy(a),[x2,y2]=xy(b),dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy);el('line',{x1,y1,x2,y2,stroke:color,'stroke-width':2});if(l>0){const u=dx/l,w=dy/l;el('polyline',{points:(x2-8*u+4*w)+','+(y2-8*w-4*u)+' '+x2+','+y2+' '+(x2-8*u-4*w)+','+(y2-8*w+4*u),fill:'none',stroke:color,'stroke-width':2})}el('text',{x:x2+4,y:y2-4,fill:color,'font-size':11},label)}el('line',{x1:15,x2:305,y1:90,y2:90,stroke:'#94a3b8'});el('line',{x1:160,x2:160,y1:10,y2:170,stroke:'#94a3b8'});if(m!==0)el('line',{x1:90,x2:230,y1:20,y2:160,stroke:'#94a3b8'});arrow(O,A,'#2563eb','A');arrow(O,B,'#16a34a','B');arrow(A,B,'#dc2626','AB');out.append(svg);line(m===0?'2D coordinate diagram.':'Oblique 2D projection of 3D vectors; calculations use full 3D coordinates.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12VectorsIntro={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
