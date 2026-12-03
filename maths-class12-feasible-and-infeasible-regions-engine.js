/* SkillUp Mathematics Batch 02: independent Class 12 concept quiz.
   No automatic progress migration or modification to existing topic IDs. */
(function(w){
'use strict';
const configs=[{"id":"class12-feasible-and-infeasible-regions","title":"Feasible and Infeasible Regions","chapter":"Linear Programming","cards":[["Feasible points","A point is feasible only if it satisfies every inequality, including non-negativity."],["Empty and bounded regions","Contradictory constraints can make the intersection empty. A bounded region fits inside a finite rectangle; an unbounded region has a direction of indefinite extension."],["Redundancy","A constraint is redundant if removing it does not change the feasible set. A stronger parallel inequality can make a weaker one redundant."]]}];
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
function build(id){if(id!=="class12-feasible-and-infeasible-regions")throw Error('Unknown topic');return [{"q":"Is (2,1) feasible for x+y≤2, x,y≥0?","o":["No","Yes, interior","Yes, boundary","Cannot determine"],"a":0,"why":"The sum exceeds the limit."},{"q":"Region x+y≤2, x,y≥0 is?","o":["Unbounded","Bounded","Empty","Entire plane"],"a":1,"why":"Both coordinates have finite upper limits."},{"q":"Region x+y≥2, x,y≥0 is?","o":["Bounded","Empty","Unbounded","Single point"],"a":2,"why":"Both coordinates can increase indefinitely."},{"q":"Region x≤2, x≥3 is?","o":["Bounded nonempty","Unbounded nonempty","Single point","Empty"],"a":3,"why":"The inequalities contradict."},{"q":"Given x≤2, which additional constraint is redundant?","o":["x≤3","x≤1","x≥3","y≤2"],"a":0,"why":"The original upper bound implies the weaker one."},{"q":"Is (2,0) feasible for x+y≤2, x,y≥0?","o":["No","Yes, on boundary","Yes, strictly interior","Undefined"],"a":1,"why":"All inequalities hold and two are equalities."},{"q":"Is (3,1) feasible for x+y≤3, x,y≥0?","o":["Yes, interior","Yes, boundary","No","Cannot determine"],"a":2,"why":"The sum exceeds the limit."},{"q":"Region x+y≤3, x,y≥0 is?","o":["Unbounded","Empty","Entire plane","Bounded"],"a":3,"why":"Both coordinates have finite upper limits."},{"q":"Region x+y≥3, x,y≥0 is?","o":["Unbounded","Bounded","Empty","Single point"],"a":0,"why":"Both coordinates can increase indefinitely."},{"q":"Region x≤3, x≥4 is?","o":["Bounded nonempty","Empty","Unbounded nonempty","Single point"],"a":1,"why":"The inequalities contradict."},{"q":"Given x≤3, which additional constraint is redundant?","o":["x≤2","x≥4","x≤4","y≤3"],"a":2,"why":"The original upper bound implies the weaker one."},{"q":"Is (3,0) feasible for x+y≤3, x,y≥0?","o":["No","Yes, strictly interior","Undefined","Yes, on boundary"],"a":3,"why":"All inequalities hold and two are equalities."},{"q":"Is (4,1) feasible for x+y≤4, x,y≥0?","o":["No","Yes, interior","Yes, boundary","Cannot determine"],"a":0,"why":"The sum exceeds the limit."},{"q":"Region x+y≤4, x,y≥0 is?","o":["Unbounded","Bounded","Empty","Entire plane"],"a":1,"why":"Both coordinates have finite upper limits."},{"q":"Region x+y≥4, x,y≥0 is?","o":["Bounded","Empty","Unbounded","Single point"],"a":2,"why":"Both coordinates can increase indefinitely."},{"q":"Region x≤4, x≥5 is?","o":["Bounded nonempty","Unbounded nonempty","Single point","Empty"],"a":3,"why":"The inequalities contradict."},{"q":"Given x≤4, which additional constraint is redundant?","o":["x≤5","x≤3","x≥5","y≤4"],"a":0,"why":"The original upper bound implies the weaker one."},{"q":"Is (4,0) feasible for x+y≤4, x,y≥0?","o":["No","Yes, on boundary","Yes, strictly interior","Undefined"],"a":1,"why":"All inequalities hold and two are equalities."},{"q":"Is (5,1) feasible for x+y≤5, x,y≥0?","o":["Yes, interior","Yes, boundary","No","Cannot determine"],"a":2,"why":"The sum exceeds the limit."},{"q":"Region x+y≤5, x,y≥0 is?","o":["Unbounded","Empty","Entire plane","Bounded"],"a":3,"why":"Both coordinates have finite upper limits."},{"q":"Region x+y≥5, x,y≥0 is?","o":["Unbounded","Bounded","Empty","Single point"],"a":0,"why":"Both coordinates can increase indefinitely."},{"q":"Region x≤5, x≥6 is?","o":["Bounded nonempty","Empty","Unbounded nonempty","Single point"],"a":1,"why":"The inequalities contradict."},{"q":"Given x≤5, which additional constraint is redundant?","o":["x≤4","x≥6","x≤6","y≤5"],"a":2,"why":"The original upper bound implies the weaker one."},{"q":"Is (5,0) feasible for x+y≤5, x,y≥0?","o":["No","Yes, strictly interior","Undefined","Yes, on boundary"],"a":3,"why":"All inequalities hold and two are equalities."},{"q":"Is (6,1) feasible for x+y≤6, x,y≥0?","o":["No","Yes, interior","Yes, boundary","Cannot determine"],"a":0,"why":"The sum exceeds the limit."},{"q":"Region x+y≤6, x,y≥0 is?","o":["Unbounded","Bounded","Empty","Entire plane"],"a":1,"why":"Both coordinates have finite upper limits."},{"q":"Region x+y≥6, x,y≥0 is?","o":["Bounded","Empty","Unbounded","Single point"],"a":2,"why":"Both coordinates can increase indefinitely."},{"q":"Region x≤6, x≥7 is?","o":["Bounded nonempty","Unbounded nonempty","Single point","Empty"],"a":3,"why":"The inequalities contradict."},{"q":"Given x≤6, which additional constraint is redundant?","o":["x≤7","x≤5","x≥7","y≤6"],"a":0,"why":"The original upper bound implies the weaker one."},{"q":"Is (6,0) feasible for x+y≤6, x,y≥0?","o":["No","Yes, on boundary","Yes, strictly interior","Undefined"],"a":1,"why":"All inequalities hold and two are equalities."}];}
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
 function makeSimulator(){const root=$('simFields'),out=$('simOutput'),mode=$('simMode');root.replaceChildren();mode.replaceChildren();['Bounded','Unbounded','Contradictory','Redundant','Test point'].forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s;mode.append(o)});let fields=[];function setup(){root.replaceChildren();const defs=[[1,2,12,2,1,12,1,1],[ -1,-1,-4,1,-1,3,2,2],[1,0,2,-1,0,-3,2,1],[1,1,4,1,1,6,2,1],[1,2,12,2,1,12,4,4]][+mode.value];fields=['a','b','c','d','e','f','Test x','Test y'].map((name,j)=>{const l=document.createElement('label'),i=document.createElement('input');l.textContent=name;i.type='number';i.step='any';i.value=defs[j];l.append(i);root.append(l);return i});draw()}function draw(){out.replaceChildren();const line=s=>{const p=document.createElement('p');p.textContent=s;out.append(p)},v=fields.map(i=>Number(i.value));if(fields.some(i=>!i.value.trim())||!v.every(z=>Number.isFinite(z)&&Math.abs(z)<=100)){line('Enter finite coefficients within ±100.');return}const [a,b,c,d,e,f,x,y]=v,C=[[a,b,c],[d,e,f],[-1,0,0],[0,-1,0]],fmt=z=>Number(z.toPrecision(8)).toString(),ok=(P,S=C)=>S.every(([u,w,k])=>u*P[0]+w*P[1]<=k+1e-8*Math.max(1,Math.abs(k))),vertices=S=>{const pts=[];for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){const [u,w,k]=S[i],[s,t,l]=S[j],det=u*t-w*s;if(!det)continue;const P=[(k*t-w*l)/det,(u*l-k*s)/det];if(P.every(Number.isFinite)&&ok(P,S)&&!pts.some(Q=>Math.hypot(P[0]-Q[0],P[1]-Q[1])<1e-9))pts.push(P)}return pts},rays=S=>[[1,0],[0,1],...S.flatMap(([u,w])=>[[w,-u],[-w,u]])].filter(P=>Math.hypot(...P)>0).map(P=>P.map(z=>z/Math.hypot(...P))).filter(P=>S.every(([u,w])=>u*P[0]+w*P[1]<=1e-10)),pts=vertices(C),rs=rays(C);line('Step 1: '+a+'x+('+b+')y ≤ '+c+'; '+d+'x+('+e+')y ≤ '+f+'; x,y ≥ 0');line('Step 2: test ('+x+', '+y+').');C.forEach(([u,w,k],i)=>line('Constraint '+(i+1)+': '+fmt(u*x+w*y)+' ≤ '+k+' — '+(ok([x,y],[[u,w,k]])?'satisfied':'violated')));line(ok([x,y])?'Test point feasible.':'Test point infeasible.');line('Step 3: feasible intersections: '+(pts.length?pts.map(P=>'('+P.map(fmt).join(', ')+')').join('; '):'none'));line(!pts.length?'Empty feasible region.':rs.length?'Unbounded feasible region.':'Bounded feasible region.');if(pts.length){for(let i=0;i<2;i++){const S=C.filter((_,j)=>j!==i),[u,w,k]=C[i],V=vertices(S),R=rays(S);if(V.length&&V.every(P=>ok(P,[C[i]]))&&R.every(P=>u*P[0]+w*P[1]<=1e-10))line('Constraint '+(i+1)+' is redundant within numerical tolerance.')}if(rs.length)line('Example recession direction: ('+rs[0].map(fmt).join(', ')+')')}const X=Math.max(10,x,...pts.map(P=>P[0]))*1.2,Y=Math.max(10,y,...pts.map(P=>P[1]))*1.2;let count=0;for(let i=0;i<=60;i++)for(let j=0;j<=60;j++)if(ok([X*i/60,Y*j/60]))count++;line('Numerical grid: '+count+' feasible samples; zero samples alone does not prove infeasibility.');let poly=[[0,0],[X,0],[X,Y],[0,Y]];for(const [u,w,k] of C){const next=[];for(let i=0;i<poly.length;i++){const A=poly[i],B=poly[(i+1)%poly.length],fa=u*A[0]+w*A[1]-k,fb=u*B[0]+w*B[1]-k;if(fa<=0)next.push(A);if((fa<=0)!==(fb<=0)){const t=fa/(fa-fb);next.push(A.map((z,j)=>z+t*(B[j]-z)))}}poly=next}const xy=([x,y])=>[30+260*x/X,170-145*y/Y],ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 200');svg.setAttribute('role','img');svg.setAttribute('aria-label','Constraint boundaries and feasible region');function el(tag,attrs,txt){const z=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([key,val])=>z.setAttribute(key,val));if(txt)z.textContent=txt;svg.append(z)}el('path',{d:'M30 25 V170 H290',stroke:'currentColor',fill:'none'});el('text',{x:295,y:175,fill:'currentColor'},'x');el('text',{x:18,y:20,fill:'currentColor'},'y');if(poly.length)el('polygon',{points:poly.map(P=>xy(P).join(',')).join(' '),fill:'#86efac','fill-opacity':.4,stroke:'#16a34a'});C.slice(0,2).forEach(([u,w,k],i)=>{const hits=[];if(w)hits.push([0,k/w],[X,(k-u*X)/w]);if(u)hits.push([k/u,0],[(k-w*Y)/u,Y]);const H=hits.filter(P=>P[0]>=0&&P[0]<=X&&P[1]>=0&&P[1]<=Y);if(H.length>=2){const [x1,y1]=xy(H[0]),[x2,y2]=xy(H[H.length-1]);el('line',{x1,y1,x2,y2,stroke:i?'#9333ea':'#2563eb','stroke-width':2})}});pts.forEach(P=>{const [cx,cy]=xy(P);el('circle',{cx,cy,r:3,fill:'#16a34a'})});if(x>=0&&y>=0){const [cx,cy]=xy([x,y]);el('circle',{cx,cy,r:5,fill:ok([x,y])?'#16a34a':'#dc2626'})}out.append(svg);if(pts.length&&rs.length)line('Unbounded shading is clipped to the graph window.')}mode.onchange=setup;root.onchange=draw;$('simCalculate').onclick=draw;setup()}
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
w.SkillUpClass12LPFeasible={build,boot,topicIds:configs.map(x=>x.id)};
})(window);
