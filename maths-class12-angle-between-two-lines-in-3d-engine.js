/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-angle-between-two-lines-in-3d","title":"Angle Between Two Lines in 3D","chapter":"Three Dimensional Geometry","cards":[["Direction ratios and cosines","Extract direction vectors D,E from vector or Cartesian equations, or subtract endpoints. Normalize by their magnitudes to obtain direction cosines."],["Angle between lines","The angle between directed vectors is arccos(D·E/(|D||E|)). The smaller unoriented line angle is arccos(|D·E|/(|D||E|)); the supplementary angle is 180° minus this."],["Parallel and perpendicular","Nonzero proportional directions are parallel; zero dot product means orthogonal directions. Skew lines can have orthogonal directions without intersecting. Zero direction vectors are invalid."]]}];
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
function build(id){if(id!=="class12-angle-between-two-lines-in-3d")throw Error('Unknown topic');return [{"q":"For unoriented lines, which cosine formula gives the smaller angle?","o":["D·E","|D·E|/(|D||E|)","|D×E|","|D|+|E|"],"a":1,"why":"Absolute value makes the cosine nonnegative."},{"q":"Angle for directions (2,1,0) and (1,−2,0)?","o":["0°","90°","45°","60°"],"a":1,"why":"Their dot product is zero."},{"q":"Directed angle between (2,0,0) and (−1,1,0)?","o":["45°","90°","135°","180°"],"a":2,"why":"Cosine is −1/√2."},{"q":"Direction ratios of line through (1,2,3) and (3,4,6)?","o":["(2,−2,3)","(4,6,9)","(2,2,−3)","(2,2,3)"],"a":3,"why":"Subtract first endpoint from second."},{"q":"Dot product of (2,2,1) and (2,1,3)?","o":["9","7","11","-1"],"a":0,"why":"Sum component products."},{"q":"Direction ratios of (x−1)/2=(y−2)/3=(z−4)/2?","o":["(2,2,3)","(2,3,2)","(2,3,4)","(2,−3,2)"],"a":1,"why":"Read the denominators."},{"q":"If one direction vector is zero, the angle is?","o":["0°","90°","Undefined","180°"],"a":2,"why":"A line requires a nonzero direction."},{"q":"Angle for directions (3,1,0) and (1,−3,0)?","o":["0°","45°","60°","90°"],"a":3,"why":"Their dot product is zero."},{"q":"Directed angle between (3,0,0) and (−1,1,0)?","o":["135°","45°","90°","180°"],"a":0,"why":"Cosine is −1/√2."},{"q":"Direction ratios of line through (1,2,3) and (4,4,6)?","o":["(3,−2,3)","(3,2,3)","(5,6,9)","(3,2,−3)"],"a":1,"why":"Subtract first endpoint from second."},{"q":"Dot product of (3,2,1) and (2,1,3)?","o":["9","13","11","1"],"a":2,"why":"Sum component products."},{"q":"Direction ratios of (x−1)/3=(y−2)/3=(z−4)/2?","o":["(3,2,2)","(3,3,4)","(3,−3,2)","(3,3,2)"],"a":3,"why":"Read the denominators."},{"q":"If the smaller angle between two lines is 35°, its supplementary angle is?","o":["35°","55°","125°","145°"],"a":3,"why":"180°−35°=145°."},{"q":"Angle for directions (4,1,0) and (1,−4,0)?","o":["0°","90°","45°","60°"],"a":1,"why":"Their dot product is zero."},{"q":"Directed angle between (4,0,0) and (−1,1,0)?","o":["45°","90°","135°","180°"],"a":2,"why":"Cosine is −1/√2."},{"q":"Direction ratios of line through (1,2,3) and (5,4,6)?","o":["(4,−2,3)","(6,6,9)","(4,2,−3)","(4,2,3)"],"a":3,"why":"Subtract first endpoint from second."},{"q":"Dot product of (4,2,1) and (2,1,3)?","o":["13","11","15","3"],"a":0,"why":"Sum component products."},{"q":"Direction ratios of (x−1)/4=(y−2)/3=(z−4)/2?","o":["(4,2,3)","(4,3,2)","(4,3,4)","(4,−3,2)"],"a":1,"why":"Read the denominators."},{"q":"Smaller line angle for directions (5,0,0) and (−2,0,0)?","o":["180°","90°","0°","45°"],"a":2,"why":"Opposite directions define parallel lines."},{"q":"Angle for directions (5,1,0) and (1,−5,0)?","o":["0°","45°","60°","90°"],"a":3,"why":"Their dot product is zero."},{"q":"Directed angle between (5,0,0) and (−1,1,0)?","o":["135°","45°","90°","180°"],"a":0,"why":"Cosine is −1/√2."},{"q":"Direction ratios of line through (1,2,3) and (6,4,6)?","o":["(5,−2,3)","(5,2,3)","(7,6,9)","(5,2,−3)"],"a":1,"why":"Subtract first endpoint from second."},{"q":"Dot product of (5,2,1) and (2,1,3)?","o":["13","17","15","5"],"a":2,"why":"Sum component products."},{"q":"Direction ratios of (x−1)/5=(y−2)/3=(z−4)/2?","o":["(5,2,3)","(5,3,4)","(5,−3,2)","(5,3,2)"],"a":3,"why":"Read the denominators."},{"q":"Smaller line angle for directions (6,0,0) and (−2,0,0)?","o":["0°","180°","90°","45°"],"a":0,"why":"Opposite directions define parallel lines."},{"q":"Angle for directions (6,1,0) and (1,−6,0)?","o":["0°","90°","45°","60°"],"a":1,"why":"Their dot product is zero."},{"q":"Directed angle between (6,0,0) and (−1,1,0)?","o":["45°","90°","135°","180°"],"a":2,"why":"Cosine is −1/√2."},{"q":"Direction ratios of line through (1,2,3) and (7,4,6)?","o":["(6,−2,3)","(8,6,9)","(6,2,−3)","(6,2,3)"],"a":3,"why":"Subtract first endpoint from second."},{"q":"Dot product of (6,2,1) and (2,1,3)?","o":["17","15","19","7"],"a":0,"why":"Sum component products."},{"q":"Direction ratios of (x−1)/6=(y−2)/3=(z−4)/2?","o":["(6,2,3)","(6,3,2)","(6,3,4)","(6,−3,2)"],"a":1,"why":"Read the denominators."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Direction ratios','Direction cosines','Vector equations','Cartesian equations','Two points per line'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const m=Number(mode.value),defs=m===4?[['Ax',0],['Ay',0],['Az',0],['Bx',3],['By',2],['Bz',1],['Cx',0],['Cy',1],['Cz',0],['Ex',1],['Ey',4],['Ez',2]]:[['D x',3],['D y',2],['D z',1],['E x',1],['E y',3],['E z',2],...(m===2||m===3?[['A x',0],['A y',0],['A z',0],['B x',0],['B y',1],['B z',0]]:[])];fields=defs.map(([name,v])=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=v;l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)};const m=Number(mode.value),v=fields.map(i=>Number(i.value));if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isFinite(z)&&Math.abs(z)<=100)){line('Enter finite values within ±100.');return}const O=[0,0,0],A=m===4?v.slice(0,3):m===2||m===3?v.slice(6,9):O,B=m===4?v.slice(6,9):m===2||m===3?v.slice(9,12):O,D=m===4?v.slice(3,6).map((z,i)=>z-A[i]):v.slice(0,3),E=m===4?v.slice(9,12).map((z,i)=>z-B[i]):v.slice(3,6),dot=(a,b)=>a.reduce((s,z,i)=>s+z*b[i],0),norm=a=>Math.hypot(...a),fmt=z=>Number(z.toPrecision(9)).toString(),vec=a=>'('+a.map(fmt).join(', ')+')',nd=norm(D),ne=norm(E);if(!nd||!ne){line('Undefined angle: both directions must be nonzero.');return}const U=D.map(z=>z/nd),V=E.map(z=>z/ne),dp=dot(D,E),cos=Math.max(-1,Math.min(1,dot(U,V))),theta=Math.acos(cos)*180/Math.PI,small=Math.acos(Math.abs(cos))*180/Math.PI;line('Step 1: direction ratios D='+vec(D)+'; E='+vec(E));line('Step 2: magnitudes '+fmt(nd)+', '+fmt(ne)+'; direction cosines '+vec(U)+' and '+vec(V));line('Step 3: dot product='+D.map((z,i)=>'('+z+')×('+E[i]+')').join(' + ')+' = '+fmt(dp));line('Directed angle='+fmt(theta)+'°; smaller line angle='+fmt(small)+'°; supplementary angle='+fmt(180-small)+'°');line('Cosine check D·E/(|D||E|)='+fmt(dp/(nd*ne))+'; unit-vector dot='+fmt(cos));line(Math.abs(cos)<=1e-10?'Orthogonal directions (intersection not implied).':Math.abs(1-Math.abs(cos))<=1e-10?'Parallel directions.':'Neither parallel nor orthogonal.');if(m===2||m===3||m===4){const axes=['x','y','z'];function eq(a,d){return axes.filter((s,i)=>d[i]!==0).map(s=>{const i=axes.indexOf(s);return '('+s+'−('+fmt(a[i])+'))/('+fmt(d[i])+')'}).join(' = ')+' = t; '+axes.filter((s,i)=>d[i]===0).map(s=>s+'='+fmt(a[axes.indexOf(s)])).join('; ')}line('Vector lines: r='+vec(A)+'+t'+vec(D)+'; r='+vec(B)+'+s'+vec(E));line('Cartesian L1: '+eq(A,D));line('Cartesian L2: '+eq(B,E).replace(' = t',' = s'))}const at=(a,d,t)=>a.map((z,i)=>z+t*d[i]),ends=[at(A,U,-3),at(A,U,3),at(B,V,-3),at(B,V,3)],project=a=>[a[0]-.5*a[2],a[1]+.5*a[2]],ps=ends.map(project),xs=ps.map(a=>a[0]),ys=ps.map(a=>a[1]),cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2,scale=130/Math.max(1,Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys)),xy=a=>{const p=project(a);return [160+(p[0]-cx)*scale,90-(p[1]-cy)*scale]},ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label','Two spatial lines');function el(tag,attrs,txt){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));if(txt)z.textContent=txt;svg.append(z)}[[ends[0],ends[1],A,'L1','#2563eb'],[ends[2],ends[3],B,'L2','#16a34a']].forEach(([a,b,o,label,color])=>{const [x1,y1]=xy(a),[x2,y2]=xy(b),[x,y]=xy(o);el('line',{x1,y1,x2,y2,stroke:color,'stroke-width':3});el('circle',{cx:x,cy:y,r:3,fill:color});el('text',{x:x2+5,y:y2-6,fill:color,'font-size':12},label)});out.append(svg);line('Oblique projection of finite line segments; displayed angles may differ from true 3D angles.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12LineAngle={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
